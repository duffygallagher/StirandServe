import { useState, useRef } from "react";
import { Hero } from "@/components/Hero";
import { IngredientSelector } from "@/components/IngredientSelector";
import { RecipeCard, type Recipe } from "@/components/RecipeCard";
import { RecipeDetailModal } from "@/components/RecipeDetailModal";
import { EmptyState } from "@/components/EmptyState";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2 } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";


export default function Home() {
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const selectorRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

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

  const handleGetStarted = () => {
    selectorRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleViewDetails = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    setModalOpen(true);
  };

  const handleGenerateRecipes = () => {
    if (selectedIngredients.length === 0) {
      toast({
        title: "No ingredients selected",
        description: "Please select at least one ingredient to generate recipes.",
        variant: "destructive",
      });
      return;
    }
    generateMutation.mutate(selectedIngredients);
  };

  return (
    <div className="min-h-screen">
      <Header />

      <div className="pt-16">
        <Hero onGetStarted={handleGetStarted} />

        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
          <div ref={selectorRef} className="mb-8">
            <IngredientSelector
              selectedIngredients={selectedIngredients}
              onIngredientsChange={setSelectedIngredients}
            />
          </div>

          {selectedIngredients.length > 0 && (
            <div className="mb-8 flex items-center justify-center">
              <Button 
                size="lg"
                onClick={handleGenerateRecipes}
                disabled={generateMutation.isPending}
                data-testid="button-generate-recipes"
              >
                {generateMutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Generating Recipes...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-5 w-5" />
                    Generate Cocktail Recipes
                  </>
                )}
              </Button>
            </div>
          )}

          {recipes.length > 0 && (
            <div className="mb-8">
              <h2 className="text-3xl font-serif font-semibold mb-2">
                Your Cocktail Recipes
              </h2>
              <p className="text-muted-foreground">
                {recipes.length} cocktail{recipes.length !== 1 ? 's' : ''} created just for you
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
          ) : selectedIngredients.length === 0 ? (
            <EmptyState />
          ) : null}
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
