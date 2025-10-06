import OpenAI from "openai";
import type { Recipe } from "@shared/schema";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
// Initialize only if API key is present to prevent server crashes
const openai = process.env.OPENAI_API_KEY 
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

export async function generateCocktailRecipes(
  ingredients: string[]
): Promise<Recipe[]> {
  if (!openai) {
    throw new Error("OpenAI client not initialized. Please set OPENAI_API_KEY environment variable.");
  }

  const prompt = `You are an expert mixologist. Given the following ingredients, create 3-5 unique cocktail recipes that use some or all of these ingredients:

Ingredients: ${ingredients.join(", ")}

For each cocktail recipe, provide:
1. A creative name
2. A brief description (1-2 sentences)
3. Difficulty level (Easy, Medium, or Hard)
4. Preparation time (e.g., "5 min", "10 min")
5. Complete list of ingredients with specific measurements
6. Step-by-step instructions
7. Optional: garnish suggestions
8. Optional: recommended glassware

Prioritize recipes that:
- Use multiple ingredients from the list
- Are practical and achievable at home
- Include both classic and creative options
- Have clear, easy-to-follow instructions

Return the recipes as a JSON array with this structure:
{
  "recipes": [
    {
      "name": "Recipe Name",
      "description": "Brief description",
      "difficulty": "Easy" | "Medium" | "Hard",
      "prepTime": "X min",
      "ingredients": [
        { "name": "ingredient", "amount": "measurement" }
      ],
      "instructions": ["step 1", "step 2", ...],
      "garnish": "optional garnish description",
      "glassware": "optional glassware recommendation"
    }
  ]
}`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content:
            "You are an expert mixologist who creates amazing cocktail recipes. Always respond with valid JSON in the specified format.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      response_format: { type: "json_object" },
    });

    const content = response.choices[0].message.content;
    if (!content) {
      throw new Error("No response from OpenAI");
    }

    const result = JSON.parse(content);
    
    // Add unique IDs to each recipe
    const recipes: Recipe[] = result.recipes.map((recipe: any) => ({
      ...recipe,
      id: Math.random().toString(36).substr(2, 9),
    }));

    return recipes;
  } catch (error) {
    console.error("Error generating cocktail recipes:", error);
    throw new Error(
      `Failed to generate cocktail recipes: ${error instanceof Error ? error.message : "Unknown error"}`
    );
  }
}
