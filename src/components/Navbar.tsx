import { Moon, Sun, Flame } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router";

const NavBar = () => {
  
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group cursor-pointer">
          <div className="bg-foreground text-background p-1.5 rounded-md group-hover:bg-accent transition-colors duration-300">
            <Flame size={18} strokeWidth={2.5} />
          </div>
          <span className="font-mono font-extrabold text-2xl -tracking-wid">
            Vanish
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="rounded-full text-muted-foreground hover:text-foreground cursor-pointer"
            data-testid="button-theme-toggle"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <Link to="/create">
            <button
              className="font-medium px-5 py-2 bg-accent text-accent-foreground hover:bg-accent/90 transition-colors rounded-md cursor-pointer"
              data-testid="button-create-note-nav"
            >
              Create Note
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
