import { ThemeToggle } from "@/components/ThemeToggle";
import { Wine } from "lucide-react";
import { Link, useLocation } from "wouter";

export function Header() {
  const [location] = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/">
          <div className="flex items-center gap-2 hover-elevate px-2 py-1 rounded-md -ml-2 cursor-pointer" data-testid="link-home">
            <Wine className="h-6 w-6 text-primary" />
            <span className="font-serif text-xl font-semibold">Stir & Serve</span>
          </div>
        </Link>
        <div className="flex items-center gap-4">
          <nav className="flex items-center gap-1">
            <Link href="/">
              <div 
                className={`px-4 py-2 rounded-md text-sm font-medium hover-elevate active-elevate-2 cursor-pointer ${
                  location === "/" ? "bg-accent" : ""
                }`}
                data-testid="link-discover"
              >
                Discover
              </div>
            </Link>
            <Link href="/my-bar">
              <div 
                className={`px-4 py-2 rounded-md text-sm font-medium hover-elevate active-elevate-2 cursor-pointer ${
                  location === "/my-bar" ? "bg-accent" : ""
                }`}
                data-testid="link-my-bar"
              >
                My Bar
              </div>
            </Link>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
