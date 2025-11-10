import { useState, useEffect } from "react";
import { Search, Bell } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { useAuth } from "@/contexts/auth-context/use-auth";
import { cn } from "@/lib/utils";
import { UserMenu } from "./UserMenu";
import { SearchOverlay } from "./SearchOverlay";

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out",
          isScrolled
            ? "h-16 bg-background/95 backdrop-blur-xs"
            : "h-24 bg-linear-to-b from-background/80 to-transparent"
        )}
      >
        <div className="h-full px-4 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <Link to="/">
              <h1
                className={cn(
                  "font-bold text-primary transition-all duration-300",
                  isScrolled ? "text-2xl" : "text-3xl"
                )}
              >
                STREAMIFY
              </h1>
            </Link>

            {/* Navigation */}
            {user && (
              <nav className="hidden md:flex items-center gap-6">
                <Link
                  to="/"
                  className={cn(
                    "text-sm font-medium transition-colors",
                    isActive("/")
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  Home
                </Link>
                <Link
                  to="/tv-shows"
                  className={cn(
                    "text-sm transition-colors",
                    isActive("/tv-shows")
                      ? "text-foreground font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  TV Shows
                </Link>
                <Link
                  to="/movies"
                  className={cn(
                    "text-sm transition-colors",
                    isActive("/movies")
                      ? "text-foreground font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  Movies
                </Link>
                <Link
                  to="/new-popular"
                  className={cn(
                    "text-sm transition-colors",
                    isActive("/new-popular")
                      ? "text-foreground font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  New & Popular
                </Link>
                <Link
                  to="/my-list"
                  className={cn(
                    "text-sm transition-colors",
                    isActive("/my-list")
                      ? "text-foreground font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  My List
                </Link>
                <Link
                  to="/search"
                  className={cn(
                    "text-sm transition-colors",
                    isActive("/search")
                      ? "text-foreground font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  Search
                </Link>
              </nav>
            )}
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <button
                  onClick={() => navigate("/search")}
                  aria-label="Search"
                  className="p-2 hover:bg-muted/50 rounded-sm transition-colors"
                >
                  <Search className="w-5 h-5" />
                </button>
                <button
                  aria-label="Notifications"
                  className="p-2 hover:bg-muted/50 rounded-sm transition-colors hidden md:block"
                >
                  <Bell className="w-5 h-5" />
                </button>
                <UserMenu />
              </>
            ) : (
              <Link
                to="/auth"
                className="px-6 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors font-medium"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </header>

      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};
