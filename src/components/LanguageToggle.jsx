import { useLanguage } from "../hooks/useLanguage";
import { iconButtonClass } from "./ui/styles";

function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  return (
    <button onClick={() => setLang(lang === "pt" ? "en" : "pt")} className={`${iconButtonClass} font-mono text-[11.5px]`} aria-label="Alternar idioma">
      {lang.toUpperCase()}
    </button>
  );
}

export default LanguageToggle;
