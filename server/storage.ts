import { type Recipe } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  saveRecipe(recipe: Recipe): Promise<Recipe>;
  getRecipe(id: string): Promise<Recipe | undefined>;
  getAllRecipes(): Promise<Recipe[]>;
  deleteRecipe(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private recipes: Map<string, Recipe>;

  constructor() {
    this.recipes = new Map();
  }

  async saveRecipe(recipe: Recipe): Promise<Recipe> {
    const id = recipe.id || randomUUID();
    const recipeWithId = { ...recipe, id };
    this.recipes.set(id, recipeWithId);
    return recipeWithId;
  }

  async getRecipe(id: string): Promise<Recipe | undefined> {
    return this.recipes.get(id);
  }

  async getAllRecipes(): Promise<Recipe[]> {
    return Array.from(this.recipes.values());
  }

  async deleteRecipe(id: string): Promise<boolean> {
    return this.recipes.delete(id);
  }
}

export const storage = new MemStorage();
