import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateCocktailRecipes } from "./openai";
import { generateRecipeRequestSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  // Generate cocktail recipes using AI
  app.post("/api/recipes/generate", async (req, res) => {
    try {
      const validation = generateRecipeRequestSchema.safeParse(req.body);
      
      if (!validation.success) {
        return res.status(400).json({ 
          error: fromZodError(validation.error).toString() 
        });
      }

      const { ingredients } = validation.data;

      // Check if OpenAI API key is configured
      if (!process.env.OPENAI_API_KEY) {
        return res.status(500).json({ 
          error: "OpenAI API key not configured. Please add OPENAI_API_KEY to your environment variables." 
        });
      }

      const recipes = await generateCocktailRecipes(ingredients);
      
      // Save generated recipes to storage
      const savedRecipes = await Promise.all(
        recipes.map(recipe => storage.saveRecipe(recipe))
      );

      res.json({ recipes: savedRecipes });
    } catch (error) {
      console.error("Error in /api/recipes/generate:", error);
      res.status(500).json({ 
        error: error instanceof Error ? error.message : "Failed to generate recipes" 
      });
    }
  });

  // Get all saved recipes
  app.get("/api/recipes", async (_req, res) => {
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

  // Get a specific recipe
  app.get("/api/recipes/:id", async (req, res) => {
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

  // Delete a recipe
  app.delete("/api/recipes/:id", async (req, res) => {
    try {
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
