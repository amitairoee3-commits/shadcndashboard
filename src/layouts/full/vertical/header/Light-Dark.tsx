import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "src/context/shadcntheme/ThemeContext";

const LightDark = () => {
  const { theme: activeMode, setTheme: setActiveMode } = useTheme();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const toggleTheme = async () => {
    const toggleMode = () => {
      setActiveMode(activeMode === "light" ? "dark" : "light");
    };

    if (!(document as any).startViewTransition) {
      toggleMode();
      return;
    }

    const transition = (document as any).startViewTransition(() => {
      toggleMode();
    });

    await transition.ready;

    document.documentElement.animate(
      {
        clipPath: ["inset(0 0 100% 0)", "inset(0)"],
      },
      {
        duration: 800,
        easing: "ease-in-out",
        pseudoElement: "::view-transition-new(root)",
      }
    );
  };

  if (!isMounted) {
    // Render nothing on the server to avoid hydration mismatch
    return null;
  }

  return (
    <div>
      {/* Theme Toggle */}
      {activeMode === "light" ? (
        <Button
          variant="ghost"
          aria-label="Switch to dark mode"
          className=" h-10 w-10  hover:bg-primary/5  rounded-full cursor-pointer"
          onClick={toggleTheme}
        >
          <Moon className="size-5" aria-hidden="true" />
        </Button>
      ) : (
        // Dark Mode Button
        <Button
          variant="ghost"
          aria-label={activeMode === "dark" ? "Switch to light mode" : "Toggle color theme"}
          className=" h-10 w-10  hover:bg-primary/5  rounded-full cursor-pointer"
          onClick={toggleTheme}
        >
          <Sun className="size-5" aria-hidden="true" />
        </Button>
      )}
    </div>
  );
};

export default LightDark;


