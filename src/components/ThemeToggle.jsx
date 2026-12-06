import { useLanguage } from "../hooks/useLanguage";
import { useTheme } from "../hooks/useTheme";
import { iconButtonClass } from "./ui/styles";

const content = {
  pt: {
    dark: "Ativar modo claro",
    light: "Ativar modo escuro",
  },
  en: {
    dark: "Switch to light mode",
    light: "Switch to dark mode",
  },
};

function ThemeToggle() {
  const { lang } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label={content[lang][theme]}
      title={content[lang][theme]}
      className={iconButtonClass}
    >
      <svg key={theme} className="theme-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {theme === "dark" ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        )}
      </svg>
    </button>
  );
}

export default ThemeToggle;
