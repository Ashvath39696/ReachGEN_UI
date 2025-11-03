import { Link, useLocation } from "wouter";
import { Brain, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

export default function Navigation() {
  const [location] = useLocation();
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialTheme = savedTheme || (prefersDark ? "dark" : "light");
    setTheme(initialTheme);
    document.documentElement.classList.toggle("dark", initialTheme === "dark");
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  const isActive = (path: string) => location === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="flex items-center justify-between h-16">
          <Link href="/" data-testid="link-home">
            <div className="flex items-center gap-2 hover-elevate px-3 py-2 rounded-lg cursor-pointer">
              <Brain className="w-6 h-6 text-primary" />
              <span className="text-xl font-semibold">ReachGen</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/" data-testid="link-nav-home">
              <span className={`text-sm font-medium cursor-pointer hover:text-primary transition-colors ${
                isActive("/") ? "text-primary" : "text-foreground"
              }`}>
                Home
              </span>
            </Link>
            <Link href="/agents" data-testid="link-nav-agents">
              <span className={`text-sm font-medium cursor-pointer hover:text-primary transition-colors ${
                isActive("/agents") ? "text-primary" : "text-foreground"
              }`}>
                Run Agents
              </span>
            </Link>
            <Link href="/evaluation" data-testid="link-nav-evaluation">
              <span className={`text-sm font-medium cursor-pointer hover:text-primary transition-colors ${
                isActive("/evaluation") ? "text-primary" : "text-foreground"
              }`}>
                Evaluation UI
              </span>
            </Link>
          </div>

          <Button
            size="icon"
            variant="ghost"
            onClick={toggleTheme}
            data-testid="button-theme-toggle"
          >
            {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </Button>
        </div>
      </div>
    </nav>
  );
}
