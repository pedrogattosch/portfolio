import { useLanguage } from "../hooks/useLanguage";
import Section from "./ui/Section";
import { emphasisClass, monoMetaClass } from "./ui/styles";

// eslint-disable-next-line react-refresh/only-export-components
export const educations = {
  pt: {
    institution: "UTFPR",
    degree: "Engenharia de computação",
    start: "Mar/2023",
    end: "Jul/2028 (previsão)",
    location: "Toledo, PR",
    period: "mar. 2023 – jul. 2028 (previsão)",
  },
  en: {
    institution: "UTFPR",
    degree: "Computer Engineering",
    start: "Mar/2023",
    end: "Jul/2028 (expected)",
    location: "Toledo, PR, Brazil",
    period: "Mar 2023 – Jul 2028 (expected)",
  },
};

function Education() {
  const { lang } = useLanguage();
  const education = educations[lang];
  return (
    <Section
      id="formacao"
      title={
        <>
          {lang === "pt" ? "Formação " : "Academic "}
          <span className={emphasisClass}>{lang === "pt" ? "acadêmica" : "background"}</span>
        </>
      }
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-y border-line py-[22px]">
        <div className="flex flex-col gap-1">
          <h3 className="text-[19px] font-semibold">{education.degree}</h3>
          <span className="text-[15.5px] text-muted">{education.institution} · {education.location}</span>
        </div>
        <span className={monoMetaClass}>{education.period}</span>
      </div>
    </Section>
  );
}

export default Education;
