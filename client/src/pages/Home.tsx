import { useState, useRef } from "react";
import { Hero } from "@/components/Hero";
import { IngredientSelector } from "@/components/IngredientSelector";
import { RecipeCard, type Recipe } from "@/components/RecipeCard";
import { RecipeDetailModal } from "@/components/RecipeDetailModal";
import { EmptyState } from "@/components/EmptyState";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Wine } from "lucide-react";

import margaritaImage from "@assets/stock_images/classic_margarita_co_70d0855e.jpg";
import mojitoImage from "@assets/stock_images/mojito_cocktail_with_4f7f06ea.jpg";
import maiTaiImage from "@assets/stock_images/tropical_mai_tai_coc_6d6095db.jpg";
import cosmopolitanImage from "@assets/stock_images/cosmopolitan_pink_co_88d6ae64.jpg";
import oldFashionedImage from "@assets/stock_images/whiskey_old_fashione_c81ddd91.jpg";

//todo: remove mock functionality
const MOCK_RECIPES: Recipe[] = [
  {
    id: "1",
    name: "Classic Margarita",
    description: "A refreshing blend of tequila, lime juice, and orange liqueur served in a salt-rimmed glass.",
    image: margaritaImage,
    difficulty: "Easy",
    prepTime: "5 min",
    ingredients: [
      { name: "Tequila", amount: "2 oz" },
      { name: "Fresh Lime Juice", amount: "1 oz" },
      { name: "Triple Sec", amount: "0.5 oz" },
      { name: "Salt", amount: "for rim" }
    ],
    instructions: [
      "Rim a chilled glass with salt",
      "Add tequila, lime juice, and triple sec to a shaker with ice",
      "Shake vigorously for 10-15 seconds",
      "Strain into the prepared glass over fresh ice",
      "Garnish with a lime wheel"
    ],
    matchedIngredients: 3,
    totalIngredients: 4
  },
  {
    id: "2",
    name: "Mojito",
    description: "A refreshing Cuban highball with white rum, lime, mint, sugar, and soda water.",
    image: mojitoImage,
    difficulty: "Easy",
    prepTime: "5 min",
    ingredients: [
      { name: "White Rum", amount: "2 oz" },
      { name: "Fresh Lime Juice", amount: "1 oz" },
      { name: "Simple Syrup", amount: "0.5 oz" },
      { name: "Fresh Mint Leaves", amount: "8-10 leaves" },
      { name: "Soda Water", amount: "2 oz" }
    ],
    instructions: [
      "Muddle mint leaves and simple syrup in a glass",
      "Add lime juice and rum",
      "Fill glass with ice",
      "Top with soda water and stir gently",
      "Garnish with mint sprig and lime wheel"
    ],
    matchedIngredients: 4,
    totalIngredients: 5
  },
  {
    id: "3",
    name: "Mai Tai",
    description: "A tropical Polynesian-style cocktail with rum, orange liqueur, and fresh lime.",
    image: maiTaiImage,
    difficulty: "Medium",
    prepTime: "7 min",
    ingredients: [
      { name: "White Rum", amount: "1.5 oz" },
      { name: "Dark Rum", amount: "0.5 oz" },
      { name: "Orange Liqueur", amount: "0.5 oz" },
      { name: "Fresh Lime Juice", amount: "0.75 oz" },
      { name: "Simple Syrup", amount: "0.5 oz" }
    ],
    instructions: [
      "Add white rum, orange liqueur, lime juice, and simple syrup to shaker with ice",
      "Shake well until chilled",
      "Strain into a rocks glass filled with crushed ice",
      "Float dark rum on top",
      "Garnish with mint sprig and lime wheel"
    ],
    matchedIngredients: 4,
    totalIngredients: 5
  },
  {
    id: "4",
    name: "Cosmopolitan",
    description: "An elegant pink cocktail with vodka, cranberry juice, lime, and orange liqueur.",
    image: cosmopolitanImage,
    difficulty: "Easy",
    prepTime: "5 min",
    ingredients: [
      { name: "Vodka", amount: "1.5 oz" },
      { name: "Triple Sec", amount: "0.5 oz" },
      { name: "Cranberry Juice", amount: "1 oz" },
      { name: "Fresh Lime Juice", amount: "0.5 oz" }
    ],
    instructions: [
      "Add all ingredients to a shaker with ice",
      "Shake vigorously for 10 seconds",
      "Strain into a chilled martini glass",
      "Garnish with an orange twist or lime wheel"
    ],
    matchedIngredients: 4,
    totalIngredients: 4
  },
  {
    id: "5",
    name: "Old Fashioned",
    description: "A timeless whiskey cocktail with bitters, sugar, and a citrus twist.",
    image: oldFashionedImage,
    difficulty: "Easy",
    prepTime: "5 min",
    ingredients: [
      { name: "Bourbon or Whiskey", amount: "2 oz" },
      { name: "Simple Syrup", amount: "0.25 oz" },
      { name: "Angostura Bitters", amount: "2-3 dashes" },
      { name: "Orange Peel", amount: "1 twist" }
    ],
    instructions: [
      "Add simple syrup and bitters to a rocks glass",
      "Add a large ice cube",
      "Pour whiskey over ice and stir gently",
      "Express orange peel oils over the drink and drop it in",
      "Optionally garnish with a cherry"
    ],
    matchedIngredients: 3,
    totalIngredients: 4
  }
];

export default function Home() {
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const selectorRef = useRef<HTMLDivElement>(null);

  const handleGetStarted = () => {
    selectorRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleViewDetails = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    setModalOpen(true);
  };

  //todo: remove mock functionality - filter based on actual ingredients
  const filteredRecipes = selectedIngredients.length > 0 
    ? MOCK_RECIPES 
    : [];

  return (
    <div className="min-h-screen">
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wine className="h-6 w-6 text-primary" />
            <span className="font-serif text-xl font-semibold">Cocktail Creator</span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <div className="pt-16">
        <Hero onGetStarted={handleGetStarted} />

        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
          <div ref={selectorRef} className="mb-12">
            <IngredientSelector
              selectedIngredients={selectedIngredients}
              onIngredientsChange={setSelectedIngredients}
            />
          </div>

          {selectedIngredients.length > 0 && (
            <div className="mb-8">
              <h2 className="text-3xl font-serif font-semibold mb-2">
                Recipes You Can Make
              </h2>
              <p className="text-muted-foreground">
                Found {filteredRecipes.length} cocktail{filteredRecipes.length !== 1 ? 's' : ''} with your ingredients
              </p>
            </div>
          )}

          {filteredRecipes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRecipes.map((recipe) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </div>
          ) : selectedIngredients.length > 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground">
                No recipes found with these ingredients. Try adding more!
              </p>
            </div>
          ) : (
            <EmptyState />
          )}
        </div>
      </div>

      <RecipeDetailModal
        recipe={selectedRecipe}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </div>
  );
}
