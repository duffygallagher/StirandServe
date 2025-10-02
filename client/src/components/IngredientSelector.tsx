import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Wine, Droplet, Apple, Flower, X, Search } from "lucide-react";
import { Card } from "@/components/ui/card";

const INGREDIENTS = {
  spirits: ["Vodka", "Rum", "Tequila", "Gin", "Whiskey", "Bourbon", "Brandy", "Cognac"],
  mixers: ["Tonic Water", "Soda Water", "Ginger Beer", "Cola", "Lemon-Lime Soda", "Cranberry Juice", "Orange Juice", "Pineapple Juice"],
  fresh: ["Lime", "Lemon", "Orange", "Mint", "Basil", "Cucumber", "Ginger", "Strawberries", "Blueberries"],
  garnishes: ["Simple Syrup", "Grenadine", "Angostura Bitters", "Triple Sec", "Vermouth", "Salt", "Sugar", "Olives"]
};

const CATEGORIES = [
  { key: "spirits", label: "Spirits", icon: Wine },
  { key: "mixers", label: "Mixers", icon: Droplet },
  { key: "fresh", label: "Fresh", icon: Apple },
  { key: "garnishes", label: "Extras", icon: Flower }
] as const;

interface IngredientSelectorProps {
  selectedIngredients: string[];
  onIngredientsChange: (ingredients: string[]) => void;
}

export function IngredientSelector({ selectedIngredients, onIngredientsChange }: IngredientSelectorProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<keyof typeof INGREDIENTS | "all">("all");

  const toggleIngredient = (ingredient: string) => {
    if (selectedIngredients.includes(ingredient)) {
      onIngredientsChange(selectedIngredients.filter(i => i !== ingredient));
    } else {
      onIngredientsChange([...selectedIngredients, ingredient]);
    }
  };

  const clearAll = () => {
    onIngredientsChange([]);
  };

  const filteredIngredients = Object.entries(INGREDIENTS).reduce((acc, [category, items]) => {
    if (activeCategory !== "all" && category !== activeCategory) return acc;
    const filtered = items.filter(item =>
      item.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (filtered.length > 0) {
      acc[category as keyof typeof INGREDIENTS] = filtered;
    }
    return acc;
  }, {} as Partial<typeof INGREDIENTS>);

  return (
    <Card className="p-6">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-serif font-semibold">Select Your Ingredients</h2>
          {selectedIngredients.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAll}
              data-testid="button-clear-all"
            >
              Clear All ({selectedIngredients.length})
            </Button>
          )}
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search ingredients..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
            data-testid="input-search-ingredients"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            variant={activeCategory === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveCategory("all")}
            data-testid="button-category-all"
          >
            All
          </Button>
          {CATEGORIES.map(({ key, label, icon: Icon }) => (
            <Button
              key={key}
              variant={activeCategory === key ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(key)}
              data-testid={`button-category-${key}`}
            >
              <Icon className="h-4 w-4 mr-2" />
              {label}
            </Button>
          ))}
        </div>

        <div className="space-y-6">
          {Object.entries(filteredIngredients).map(([category, items]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase mb-3">
                {CATEGORIES.find(c => c.key === category)?.label || category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((ingredient) => {
                  const isSelected = selectedIngredients.includes(ingredient);
                  return (
                    <Badge
                      key={ingredient}
                      variant={isSelected ? "default" : "outline"}
                      className="cursor-pointer text-sm px-3 py-1.5 hover-elevate active-elevate-2"
                      onClick={() => toggleIngredient(ingredient)}
                      data-testid={`badge-ingredient-${ingredient.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {ingredient}
                      {isSelected && <X className="ml-1 h-3 w-3" />}
                    </Badge>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {Object.keys(filteredIngredients).length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            No ingredients found matching "{searchQuery}"
          </div>
        )}
      </div>
    </Card>
  );
}
