import { useState, useEffect } from "react";
import { IngredientSelector } from "@/components/IngredientSelector";
import { RecipeCard, type Recipe } from "@/components/RecipeCard";
import { RecipeDetailModal } from "@/components/RecipeDetailModal";
import { EmptyState } from "@/components/EmptyState";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wine, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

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

const MY_BAR_STORAGE_KEY = 'stir-and-serve-my-bar';

export default function MyBar() {
  const [barIngredients, setBarIngredients] = useState<string[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const saved = localStorage.getItem(MY_BAR_STORAGE_KEY);
    if (saved) {
      try {
        setBarIngredients(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load bar ingredients:', e);
      }
    }
  }, []);

  const handleSaveBar = () => {
    localStorage.setItem(MY_BAR_STORAGE_KEY, JSON.stringify(barIngredients));
    toast({
      title: "Bar saved!",
      description: `Saved ${barIngredients.length} ingredient${barIngredients.length !== 1 ? 's' : ''} to your bar.`,
    });
  };

  const handleViewDetails = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    setModalOpen(true);
  };

  //todo: remove mock functionality - filter based on actual ingredients
  const availableRecipes = barIngredients.length > 0 ? MOCK_RECIPES : [];

  return (
    <div className="min-h-screen pt-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Wine className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-serif font-bold">My Bar</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Save the ingredients you always have on hand and discover what you can make
          </p>
        </div>

        <Card className="p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">My Ingredients</h2>
            {barIngredients.length > 0 && (
              <Button
                onClick={handleSaveBar}
                data-testid="button-save-bar"
              >
                <Save className="h-4 w-4 mr-2" />
                Save Bar
              </Button>
            )}
          </div>
          
          <IngredientSelector
            selectedIngredients={barIngredients}
            onIngredientsChange={setBarIngredients}
          />
        </Card>

        {barIngredients.length > 0 && (
          <div className="mb-8">
            <h2 className="text-3xl font-serif font-semibold mb-2">
              Cocktails You Can Make
            </h2>
            <p className="text-muted-foreground">
              {availableRecipes.length} cocktail{availableRecipes.length !== 1 ? 's' : ''} available with your ingredients
            </p>
          </div>
        )}

        {availableRecipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>
        ) : barIngredients.length > 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground">
              No recipes found with these ingredients. Try adding more!
            </p>
          </div>
        ) : (
          <div className="text-center py-16 px-4">
            <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-primary/10 mb-6">
              <Wine className="h-10 w-10 text-primary" />
            </div>
            <h3 className="text-2xl font-serif font-semibold mb-3">
              Build Your Bar
            </h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              Add ingredients you always have at home to see what cocktails you can make anytime
            </p>
          </div>
        )}
      </div>

      <RecipeDetailModal
        recipe={selectedRecipe}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </div>
  );
}
