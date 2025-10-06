import { z } from "zod";

export const recipeIngredientSchema = z.object({
  name: z.string(),
  amount: z.string(),
});

export const recipeSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  difficulty: z.enum(["Easy", "Medium", "Hard"]),
  prepTime: z.string(),
  ingredients: z.array(recipeIngredientSchema),
  instructions: z.array(z.string()),
  garnish: z.string().optional(),
  glassware: z.string().optional(),
});

export const generateRecipeRequestSchema = z.object({
  ingredients: z.array(z.string()).min(1, "At least one ingredient is required"),
});

export type RecipeIngredient = z.infer<typeof recipeIngredientSchema>;
export type Recipe = z.infer<typeof recipeSchema>;
export type GenerateRecipeRequest = z.infer<typeof generateRecipeRequestSchema>;
