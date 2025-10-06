import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { IngredientSelector } from "@/components/IngredientSelector";
import { RecipeCard, type Recipe } from "@/components/RecipeCard";
import { RecipeDetailModal } from "@/components/RecipeDetailModal";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wine, Save, Sparkles, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";

const MY_BAR_STORAGE_KEY = 'stir-and-serve-my-bar';

export default function MyBar() {
  const [barIngredients, setBarIngredients] = useState<string[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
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

  const generateMutation = useMutation({
    mutationFn: async (ingredients: string[]) => {
      const response = await apiRequest("/api/recipes/generate", {
        method: "POST",
        body: JSON.stringify({ ingredients }),
        headers: { "Content-Type": "application/json" },
      });
      const data = await response.json() as { recipes: Recipe[] };
      return data;
    },
    onSuccess: (data) => {
      setRecipes(data.recipes);
      toast({
        title: "Recipes generated!",
        description: `Found ${data.recipes.length} cocktail${data.recipes.length !== 1 ? 's' : ''} you can make.`,
      });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error generating recipes",
        description: error.message,
        variant: "destructive",
      });
    },
  });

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

  const handleGenerateRecipes = () => {
    if (barIngredients.length === 0) {
      toast({
        title: "No ingredients in your bar",
        description: "Please add at least one ingredient to your bar.",
        variant: "destructive",
      });
      return;
    }
    generateMutation.mutate(barIngredients);
  };

  return (
    <div className="min-h-screen pt-16">
      <Header />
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
          <div className="mb-8 flex items-center justify-center">
            <Button 
              size="lg"
              onClick={handleGenerateRecipes}
              disabled={generateMutation.isPending}
              data-testid="button-generate-bar-recipes"
            >
              {generateMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Generating Recipes...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Find Recipes for My Bar
                </>
              )}
            </Button>
          </div>
        )}

        {recipes.length > 0 && (
          <div className="mb-8">
            <h2 className="text-3xl font-serif font-semibold mb-2">
              Cocktails You Can Make
            </h2>
            <p className="text-muted-foreground">
              {recipes.length} cocktail{recipes.length !== 1 ? 's' : ''} available with your bar ingredients
            </p>
          </div>
        )}

        {recipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>
        ) : barIngredients.length === 0 ? (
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
        ) : null}
      </div>

      <RecipeDetailModal
        recipe={selectedRecipe}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </div>
  );
}
