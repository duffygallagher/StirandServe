import { Wine, Sparkles } from "lucide-react";

export function EmptyState() {
  return (
    <div className="text-center py-16 px-4">
      <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-primary/10 mb-6">
        <Wine className="h-10 w-10 text-primary" />
      </div>
      <h3 className="text-2xl font-serif font-semibold mb-3">
        Ready to Mix?
      </h3>
      <p className="text-muted-foreground max-w-md mx-auto mb-6">
        Select ingredients above to discover amazing cocktail recipes you can make right now
      </p>
      <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground">
        <Sparkles className="h-4 w-4" />
        <span>Popular picks: Vodka, Lime, Simple Syrup, Mint</span>
      </div>
    </div>
  );
}
