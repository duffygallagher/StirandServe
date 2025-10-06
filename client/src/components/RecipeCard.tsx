import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart, Clock, ChefHat } from "lucide-react";
import { useState } from "react";
import type { Recipe as BaseRecipe } from "@shared/schema";

export interface Recipe extends BaseRecipe {
  image?: string;
  matchedIngredients?: number;
  totalIngredients?: number;
}

interface RecipeCardProps {
  recipe: Recipe;
  onViewDetails: (recipe: Recipe) => void;
}

const FAVORITES_STORAGE_KEY = 'stir-and-serve-favorites';

export function RecipeCard({ recipe, onViewDetails }: RecipeCardProps) {
  const [favorite, setFavorite] = useState(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
      if (saved) {
        const favorites = JSON.parse(saved) as string[];
        return favorites.includes(recipe.id);
      }
    } catch (e) {
      console.error('Failed to load favorites:', e);
    }
    return false;
  });

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newFavoriteState = !favorite;
    setFavorite(newFavoriteState);
    
    try {
      const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
      let favorites: string[] = saved ? JSON.parse(saved) : [];
      
      if (newFavoriteState) {
        if (!favorites.includes(recipe.id)) {
          favorites.push(recipe.id);
        }
      } else {
        favorites = favorites.filter(id => id !== recipe.id);
      }
      
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch (e) {
      console.error('Failed to save favorite:', e);
    }
  };

  const matchPercentage = recipe.matchedIngredients && recipe.totalIngredients
    ? Math.round((recipe.matchedIngredients / recipe.totalIngredients) * 100)
    : 100;

  // Use a placeholder image if none provided
  const displayImage = recipe.image || `https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&h=600&fit=crop`;

  return (
    <Card 
      className="overflow-hidden hover-elevate cursor-pointer group"
      onClick={() => onViewDetails(recipe)}
      data-testid={`card-recipe-${recipe.id}`}
    >
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={displayImage} 
          alt={recipe.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute top-3 right-3">
          <Button
            size="icon"
            variant="secondary"
            className="h-8 w-8 rounded-full"
            onClick={handleFavoriteClick}
            data-testid={`button-favorite-${recipe.id}`}
          >
            <Heart className={`h-4 w-4 ${favorite ? 'fill-current' : ''}`} />
          </Button>
        </div>
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="font-serif text-xl font-semibold text-white mb-1">
            {recipe.name}
          </h3>
        </div>
      </div>
      
      <div className="p-4 space-y-3">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {recipe.description}
        </p>
        
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary" className="text-xs">
            <ChefHat className="h-3 w-3 mr-1" />
            {recipe.difficulty}
          </Badge>
          <Badge variant="secondary" className="text-xs">
            <Clock className="h-3 w-3 mr-1" />
            {recipe.prepTime}
          </Badge>
          {recipe.matchedIngredients !== undefined && recipe.totalIngredients !== undefined && (
            <Badge 
              variant={matchPercentage === 100 ? "default" : "outline"}
              className="text-xs"
            >
              {recipe.matchedIngredients}/{recipe.totalIngredients} ingredients
            </Badge>
          )}
        </div>
      </div>
    </Card>
  );
}
