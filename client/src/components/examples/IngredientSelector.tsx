import { useState } from 'react';
import { IngredientSelector } from '../IngredientSelector';

export default function IngredientSelectorExample() {
  const [selected, setSelected] = useState<string[]>(['Vodka', 'Lime', 'Simple Syrup']);
  
  return (
    <div className="p-4">
      <IngredientSelector 
        selectedIngredients={selected}
        onIngredientsChange={setSelected}
      />
    </div>
  );
}
