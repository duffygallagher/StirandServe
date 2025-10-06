import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Wine, LogOut } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import type { User } from "@shared/schema";

export function Header() {
  const [location] = useLocation();
  const { user, isAuthenticated } = useAuth();
  const typedUser = user as User | undefined;

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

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
            <Link href="/community">
              <div 
                className={`px-4 py-2 rounded-md text-sm font-medium hover-elevate active-elevate-2 cursor-pointer ${
                  location === "/community" ? "bg-accent" : ""
                }`}
                data-testid="link-community"
              >
                Community
              </div>
            </Link>
            <Link href="/profile">
              <div 
                className={`px-4 py-2 rounded-md text-sm font-medium hover-elevate active-elevate-2 cursor-pointer ${
                  location === "/profile" ? "bg-accent" : ""
                }`}
                data-testid="link-profile"
              >
                My Profile
              </div>
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            {isAuthenticated && typedUser && (
              <Link href="/profile">
                <Avatar className="h-8 w-8 cursor-pointer hover-elevate rounded-full" data-testid="avatar-user">
                  <AvatarImage src={typedUser.profileImageUrl || undefined} className="object-cover" />
                  <AvatarFallback>
                    {typedUser.firstName?.[0] || typedUser.email?.[0]?.toUpperCase() || "U"}
                  </AvatarFallback>
                </Avatar>
              </Link>
            )}
            <ThemeToggle />
            {isAuthenticated && (
              <Button variant="ghost" size="icon" onClick={handleLogout} data-testid="button-logout">
                <LogOut className="h-5 w-5" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
