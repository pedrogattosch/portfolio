import { useLanguage } from "../hooks/useLanguage";
import { contentClass } from "./ui/styles";

function Footer() {
  const { lang } = useLanguage();
  return (
    <footer className={`${contentClass} flex flex-wrap justify-between gap-2 pb-10 pt-14 font-mono text-[12.5px] text-faint`}>
      <span>@pedrogattosch</span>
      <span>{lang === "pt" ? "Toledo, PR · Brasil" : "Toledo, PR · Brazil"}</span>
    </footer>
  );
}

export default Footer;
