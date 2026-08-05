import { Sun, Moon, Monitor } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

const cycle: Record<"light" | "dark" | "system", "light" | "dark" | "system"> = {
  light: "system",
  dark: "light",
  system: "dark",
};

const icons = {
  light: Sun,
  dark: Moon,
  system: Monitor,
};

const labels = {
  light: "Switch to system theme",
  dark: "Switch to light mode",
  system: "Switch to dark mode",
};


export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const Icon = icons[theme];

  return (
    <button
      type="button"
      onClick={() => setTheme(cycle[theme])}
      aria-label={labels[theme]}
      title={labels[theme]}
      className="inline-flex items-center justify-center rounded-full p-2 text-foreground/70 hover:text-foreground hover:bg-muted transition-colors"
    >
      <Icon className="w-5 h-5" />
    </button>
  );
}
