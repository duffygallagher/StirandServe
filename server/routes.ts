import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateCocktailRecipes } from "./openai";
import { generateRecipeRequestSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";
import { setupAuth, isAuthenticated } from "./replitAuth";

export async function registerRoutes(app: Express): Promise<Server> {
  await setupAuth(app);

  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  app.post("/api/recipes/generate", isAuthenticated, async (req: any, res) => {
    try {
      const validation = generateRecipeRequestSchema.safeParse(req.body);
      
      if (!validation.success) {
        return res.status(400).json({ 
          error: fromZodError(validation.error).toString() 
        });
      }

      const { ingredients } = validation.data;

      if (!process.env.OPENAI_API_KEY) {
        return res.status(500).json({ 
          error: "OpenAI API key not configured. Please add OPENAI_API_KEY to your environment variables." 
        });
      }

      const userId = req.user.claims.sub;
      const recipes = await generateCocktailRecipes(ingredients);
      
      const savedRecipes = await Promise.all(
        recipes.map(recipe => storage.saveRecipe({
          ...recipe,
          userId,
          ingredients: recipe.ingredients as any,
          instructions: recipe.instructions as any,
        }))
      );

      res.json({ recipes: savedRecipes });
    } catch (error) {
      console.error("Error in /api/recipes/generate:", error);
      res.status(500).json({ 
        error: error instanceof Error ? error.message : "Failed to generate recipes" 
      });
    }
  });

  app.get("/api/recipes", isAuthenticated, async (_req, res) => {
    try {
      const recipes = await storage.getAllRecipes();
      res.json({ recipes });
    } catch (error) {
      console.error("Error in /api/recipes:", error);
      res.status(500).json({ 
        error: "Failed to retrieve recipes" 
      });
    }
  });

  app.get("/api/recipes/user/:userId", isAuthenticated, async (req: any, res) => {
    try {
      const requestingUserId = req.user.claims.sub;
      const targetUserId = req.params.userId;
      
      if (requestingUserId !== targetUserId) {
        return res.status(403).json({ 
          error: "You can only view your own recipes" 
        });
      }

      const recipes = await storage.getRecipesByUser(targetUserId);
      res.json({ recipes });
    } catch (error) {
      console.error("Error in /api/recipes/user/:userId:", error);
      res.status(500).json({ 
        error: "Failed to retrieve user recipes" 
      });
    }
  });

  app.get("/api/recipes/:id", isAuthenticated, async (req, res) => {
    try {
      const recipe = await storage.getRecipe(req.params.id);
      
      if (!recipe) {
        return res.status(404).json({ error: "Recipe not found" });
      }

      res.json({ recipe });
    } catch (error) {
      console.error("Error in /api/recipes/:id:", error);
      res.status(500).json({ 
        error: "Failed to retrieve recipe" 
      });
    }
  });

  app.delete("/api/recipes/:id", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const recipe = await storage.getRecipe(req.params.id);
      
      if (!recipe) {
        return res.status(404).json({ error: "Recipe not found" });
      }

      if (recipe.userId !== userId) {
        return res.status(403).json({ 
          error: "You can only delete your own recipes" 
        });
      }

      const deleted = await storage.deleteRecipe(req.params.id);
      
      if (!deleted) {
        return res.status(404).json({ error: "Recipe not found" });
      }

      res.json({ success: true });
    } catch (error) {
      console.error("Error in /api/recipes/:id:", error);
      res.status(500).json({ 
        error: "Failed to delete recipe" 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
