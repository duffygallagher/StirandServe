import { useState } from 'react';
import { RecipeDetailModal } from '../RecipeDetailModal';
import { Button } from '@/components/ui/button';
import mojitoImage from '@assets/stock_images/mojito_cocktail_with_4f7f06ea.jpg';

export default function RecipeDetailModalExample() {
  const [open, setOpen] = useState(false);
  
  const recipe = {
    id: '2',
    name: 'Mojito',
    description: 'A refreshing Cuban highball with white rum, lime, mint, sugar, and soda water.',
    image: mojitoImage,
    difficulty: 'Easy' as const,
    prepTime: '5 min',
    ingredients: [
      { name: 'White Rum', amount: '2 oz' },
      { name: 'Fresh Lime Juice', amount: '1 oz' },
      { name: 'Simple Syrup', amount: '0.5 oz' },
      { name: 'Fresh Mint Leaves', amount: '8-10 leaves' },
      { name: 'Soda Water', amount: '2 oz' }
    ],
    instructions: [
      'Muddle mint leaves and simple syrup in a glass',
      'Add lime juice and rum',
      'Fill glass with ice',
      'Top with soda water and stir gently',
      'Garnish with mint sprig and lime wheel'
    ]
  };
  
  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)}>Open Recipe Modal</Button>
      <RecipeDetailModal 
        recipe={recipe}
        open={open}
        onOpenChange={setOpen}
      />
    </div>
  );
}
