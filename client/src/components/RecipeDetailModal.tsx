import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, ChefHat, Heart, Share2 } from "lucide-react";
import { useState } from "react";
import type { Recipe } from "./RecipeCard";

interface RecipeDetailModalProps {
  recipe: Recipe | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function RecipeDetailModal({ recipe, open, onOpenChange }: RecipeDetailModalProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  if (!recipe) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-serif text-3xl">{recipe.name}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="relative aspect-video rounded-lg overflow-hidden">
            <img 
              src={recipe.image} 
              alt={recipe.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="secondary">
              <ChefHat className="h-4 w-4 mr-1" />
              {recipe.difficulty}
            </Badge>
            <Badge variant="secondary">
              <Clock className="h-4 w-4 mr-1" />
              {recipe.prepTime}
            </Badge>
            <div className="ml-auto flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsFavorite(!isFavorite)}
                data-testid="button-modal-favorite"
              >
                <Heart className={`h-4 w-4 mr-2 ${isFavorite ? 'fill-current' : ''}`} />
                Save
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => console.log('Share recipe')}
                data-testid="button-share"
              >
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </div>

          <div>
            <p className="text-muted-foreground">{recipe.description}</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">Ingredients</h3>
            <ul className="space-y-2">
              {recipe.ingredients.map((ingredient, index) => (
                <li 
                  key={index}
                  className="flex items-center gap-3 p-2 rounded hover-elevate"
                  data-testid={`ingredient-${index}`}
                >
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  <span className="font-medium">{ingredient.amount}</span>
                  <span>{ingredient.name}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">Instructions</h3>
            <ol className="space-y-3">
              {recipe.instructions.map((instruction, index) => (
                <li 
                  key={index}
                  className="flex gap-4 p-3 rounded hover-elevate"
                  data-testid={`instruction-${index}`}
                >
                  <span className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-primary text-primary-foreground font-semibold">
                    {index + 1}
                  </span>
                  <span className="flex-1 pt-1">{instruction}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
