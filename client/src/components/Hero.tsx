import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import heroImage from "@assets/stock_images/vibrant_colorful_coc_f98bf15c.jpg";

interface HeroProps {
  onGetStarted: () => void;
}

export function Hero({ onGetStarted }: HeroProps) {
  return (
    <div className="relative min-h-[600px] lg:min-h-[700px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
        <h1 className="font-serif text-5xl lg:text-7xl font-bold text-white mb-6">
          Mix Magic from Your Kitchen
        </h1>
        <p className="text-xl lg:text-2xl text-white/90 mb-8 max-w-2xl mx-auto">
          Discover amazing cocktail recipes using ingredients you already have at home
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button 
            size="lg" 
            className="text-lg px-8"
            onClick={onGetStarted}
            data-testid="button-get-started"
          >
            <Sparkles className="mr-2 h-5 w-5" />
            Start Creating
          </Button>
        </div>
        <div className="mt-12 flex items-center justify-center gap-8 text-white/80 text-sm">
          <div>
            <span className="font-semibold text-white text-lg">500+</span> recipes
          </div>
          <div className="h-4 w-px bg-white/30" />
          <div>
            <span className="font-semibold text-white text-lg">300+</span> ingredients
          </div>
          <div className="h-4 w-px bg-white/30" />
          <div>
            <span className="font-semibold text-white text-lg">AI-Powered</span>
          </div>
        </div>
      </div>
    </div>
  );
}
