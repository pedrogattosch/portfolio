import { Link } from "react-router-dom";
import { useLanguage } from "../hooks/useLanguage";
import Section from "./ui/Section";
import { emphasisClass, primaryActionClass, secondaryActionClass } from "./ui/styles";

function Contact() {
  const { lang } = useLanguage();
  const pt = lang === "pt";

  return (
    <Section
      id="contato"
      title={
        <>
          {pt ? "Vamos " : "Let's "}
          <span className={emphasisClass}>{pt ? "conversar" : "talk"}</span>?
        </>
      }
    >
      <div className="flex flex-wrap gap-2.5">
        <a href="https://www.linkedin.com/in/pedrogattosch/" target="_blank" rel="noreferrer" className={primaryActionClass}>LinkedIn ↗</a>
        <a href="https://github.com/pedrogattosch" target="_blank" rel="noreferrer" className={secondaryActionClass}>GitHub ↗</a>
        <Link to="/curriculo" className={secondaryActionClass}>{pt ? "Currículo" : "Resume"}</Link>
      </div>
    </Section>
  );
}

export default Contact;
