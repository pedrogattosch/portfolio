import { Link } from "react-router-dom";
import { useLanguage } from "../hooks/useLanguage";
import LanguageToggle from "./LanguageToggle";
import ThemeToggle from "./ThemeToggle";
import Logo from "./ui/Logo";
import { linkClass, shellClass } from "./ui/styles";

const content = {
  pt: { experiencia: "experiência", projetos: "projetos", formacao: "formação", curriculo: "currículo" },
  en: { experiencia: "experience", projetos: "projects", formacao: "education", curriculo: "resume" },
};

function Header() {
  const { lang } = useLanguage();
  const copy = content[lang];
  const items = [
    ["#experiencia", copy.experiencia],
    ["#projetos", copy.projetos],
    ["#formacao", copy.formacao],
  ];

  return (
    <header className="sticky top-0 z-40 bg-[color-mix(in_srgb,var(--bg)_86%,transparent)] backdrop-blur-[10px]">
      <div className={`${shellClass} flex items-center justify-between gap-4 py-2.5`}>
        <a href="#" className="flex min-h-11 shrink-0 items-center gap-2.5 text-base font-semibold tracking-[-.01em]">
          <Logo className="h-[26px] w-[26px]" />
          <span className="max-[420px]:sr-only">Pedro Miguel</span>
        </a>
        <div className="flex items-center gap-2 sm:gap-5">
          <nav aria-label={lang === "pt" ? "Seções" : "Sections"} className="hidden items-center gap-5 md:flex">
            {items.map(([href, label]) => (
              <a key={href} href={href} className={linkClass}>{label}</a>
            ))}
          </nav>
          <Link to="/curriculo" className={`${linkClass} px-1`}>{copy.curriculo}</Link>
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

export default Header;
