import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Header } from "@/components/Header";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { RecipeCard, type Recipe } from "@/components/RecipeCard";
import { RecipeDetailModal } from "@/components/RecipeDetailModal";
import { Loader2 } from "lucide-react";
import type { User } from "@shared/schema";

interface RecipeWithUser extends Recipe {
  user?: User;
}

export default function Community() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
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
  }, [isAuthenticated, authLoading, toast]);

  const { data: recipesData, isLoading: recipesLoading } = useQuery<{ recipes: RecipeWithUser[] }>({
    queryKey: ["/api/recipes"],
    enabled: isAuthenticated,
  });

  const handleViewDetails = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    setModalOpen(true);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" data-testid="loader-auth" />
      </div>
    );
  }

  const recipes = recipesData?.recipes || [];

  return (
    <div className="min-h-screen pt-16">
      <Header />
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-bold mb-2">Community</h1>
          <p className="text-lg text-muted-foreground">
            Discover what other mixologists are creating
          </p>
        </div>

        {recipesLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" data-testid="loader-recipes" />
          </div>
        ) : recipes.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground text-lg">
              No recipes have been created yet. Be the first to share your creation!
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipes.map((recipe) => (
              <div key={recipe.id} className="space-y-3">
                <RecipeCard
                  recipe={recipe}
                  onViewDetails={handleViewDetails}
                />
                {recipe.user && (
                  <div className="flex items-center gap-2 px-2">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={recipe.user.profileImageUrl || undefined} className="object-cover" />
                      <AvatarFallback className="text-xs">
                        {recipe.user.firstName?.[0] || recipe.user.email?.[0]?.toUpperCase() || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm text-muted-foreground">
                      by {recipe.user.firstName && recipe.user.lastName
                        ? `${recipe.user.firstName} ${recipe.user.lastName}`
                        : recipe.user.email || "Anonymous"}
                    </span>
                  </div>
                )}
              </div>
            ))}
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
