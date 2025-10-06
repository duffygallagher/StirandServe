import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Header } from "@/components/Header";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { RecipeCard, type Recipe } from "@/components/RecipeCard";
import { RecipeDetailModal } from "@/components/RecipeDetailModal";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import type { User } from "@shared/schema";

export default function Profile() {
  const { toast } = useToast();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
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

  const { data: recipesData, isLoading: recipesLoading } = useQuery<{ recipes: Recipe[] }>({
    queryKey: ["/api/recipes/user", (user as User)?.id],
    enabled: !!user,
  });

  const handleViewDetails = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    setModalOpen(true);
  };

  if (authLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" data-testid="loader-auth" />
      </div>
    );
  }

  const typedUser = user as User;
  const recipes = recipesData?.recipes || [];

  return (
    <div className="min-h-screen pt-16">
      <Header />
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
        <Card className="p-8 mb-8">
          <div className="flex items-center gap-6">
            <Avatar className="h-24 w-24">
              <AvatarImage src={typedUser.profileImageUrl || undefined} className="object-cover" />
              <AvatarFallback className="text-2xl">
                {typedUser.firstName?.[0] || typedUser.email?.[0]?.toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="font-serif text-3xl font-bold mb-2" data-testid="text-user-name">
                {typedUser.firstName && typedUser.lastName
                  ? `${typedUser.firstName} ${typedUser.lastName}`
                  : typedUser.email || "User"}
              </h1>
              <p className="text-muted-foreground" data-testid="text-user-email">
                {typedUser.email}
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                {recipes.length} {recipes.length === 1 ? "recipe" : "recipes"} created
              </p>
            </div>
          </div>
        </Card>

        <div className="mb-6">
          <h2 className="font-serif text-2xl font-semibold">My Recipes</h2>
          <p className="text-muted-foreground">Your created cocktail recipes</p>
        </div>

        {recipesLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" data-testid="loader-recipes" />
          </div>
        ) : recipes.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground text-lg">
              You haven't created any recipes yet. Start by discovering recipes on the home page!
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onViewDetails={handleViewDetails}
              />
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
