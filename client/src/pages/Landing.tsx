import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Wine, Sparkles, Users, ChefHat } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen">
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wine className="h-6 w-6 text-primary" />
            <span className="font-serif text-xl font-semibold">Stir & Serve</span>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Button onClick={handleLogin} data-testid="button-login">
              Log In
            </Button>
          </div>
        </div>
      </header>

      <div className="pt-16">
        <section className="relative min-h-[500px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20" />
          <div className="relative z-10 text-center px-4 py-20">
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6">
              Discover Your Perfect
              <br />
              Cocktail
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Create amazing cocktails with AI, share your creations, and explore what others are making
            </p>
            <Button size="lg" onClick={handleLogin} data-testid="button-get-started">
              Get Started
            </Button>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold">AI-Powered Recipes</h3>
              </div>
              <p className="text-muted-foreground">
                Get personalized cocktail recipes based on the ingredients you have at home
              </p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg bg-secondary/10">
                  <Users className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-serif text-xl font-semibold">Share & Connect</h3>
              </div>
              <p className="text-muted-foreground">
                Share your favorite recipes and discover what other mixologists are creating
              </p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg bg-accent/10">
                  <ChefHat className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-serif text-xl font-semibold">Build Your Bar</h3>
              </div>
              <p className="text-muted-foreground">
                Save your home bar inventory and get recipes tailored to what you have
              </p>
            </Card>
          </div>
        </section>

        <section className="bg-muted/30 py-20">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="font-serif text-4xl font-bold mb-6">Ready to mix it up?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join our community of cocktail enthusiasts and start creating today
            </p>
            <Button size="lg" onClick={handleLogin} data-testid="button-join">
              Join Now
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
