import { RecipeCard } from '../RecipeCard';
import margaritaImage from '@assets/stock_images/classic_margarita_co_70d0855e.jpg';

export default function RecipeCardExample() {
  const recipe = {
    id: '1',
    name: 'Classic Margarita',
    description: 'A refreshing blend of tequila, lime juice, and orange liqueur served in a salt-rimmed glass.',
    image: margaritaImage,
    difficulty: 'Easy' as const,
    prepTime: '5 min',
    ingredients: [
      { name: 'Tequila', amount: '2 oz' },
      { name: 'Lime juice', amount: '1 oz' },
      { name: 'Triple sec', amount: '1 oz' }
    ],
    instructions: ['Combine ingredients', 'Shake with ice', 'Strain into glass'],
    matchedIngredients: 3,
    totalIngredients: 3
  };
  
  return (
    <div className="max-w-sm p-4">
      <RecipeCard 
        recipe={recipe}
        onViewDetails={(r) => console.log('View details:', r.name)}
        onToggleFavorite={(id) => console.log('Toggle favorite:', id)}
      />
    </div>
  );
}
