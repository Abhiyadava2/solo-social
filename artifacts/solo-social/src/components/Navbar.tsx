import { Link, useLocation } from "wouter";
import { useAuth, useLogoutAction } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const { isAuthenticated, isLoading } = useAuth();
  const logout = useLogoutAction();
  const [location] = useLocation();

  return (
    <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/">
          <span className="font-bold text-lg tracking-tight text-foreground cursor-pointer select-none">
            Solo Social
          </span>
        </Link>

        <nav className="flex items-center gap-1">
          <Link href="/feed">
            <Button
              variant="ghost"
              size="sm"
              data-testid="nav-feed"
              className={location === "/feed" ? "text-foreground" : "text-muted-foreground"}
            >
              Feed
            </Button>
          </Link>

          {!isLoading && isAuthenticated && (
            <>
              <Link href="/dashboard">
                <Button
                  variant="ghost"
                  size="sm"
                  data-testid="nav-dashboard"
                  className={location === "/dashboard" ? "text-foreground" : "text-muted-foreground"}
                >
                  Dashboard
                </Button>
              </Link>
              <Link href="/settings">
                <Button
                  variant="ghost"
                  size="sm"
                  data-testid="nav-settings"
                  className={location === "/settings" ? "text-foreground" : "text-muted-foreground"}
                >
                  Settings
                </Button>
              </Link>
              <Button
                variant="outline"
                size="sm"
                data-testid="button-logout"
                onClick={logout}
                className="ml-2"
              >
                Log out
              </Button>
            </>
          )}

          {!isLoading && !isAuthenticated && (
            <>
              <Link href="/login">
                <Button variant="ghost" size="sm" data-testid="nav-login">
                  Log in
                </Button>
              </Link>
              <Link href="/signup">
                <Button size="sm" data-testid="nav-signup">
                  Sign up
                </Button>
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
