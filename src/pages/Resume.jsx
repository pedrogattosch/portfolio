import { useEffect } from "react";
import { Link } from "react-router-dom";
import { experiences } from "../components/Experience";
import { resumeProjects } from "../components/Projects";
import { technologyCategories } from "../components/Technologies";
import { useLanguage } from "../hooks/useLanguage";
import "./Resume.css";

const fileName = "curriculo_pedro_miguel";

const summaries = {
  pt: {
    text: "Analista de IA focado em Python, LLMs, RAG e agentes autônomos. Reduzi a mediana de 1ª resposta dos chamados de 2h14 para 1h20 (-40%) com agentes, criei o Data Hub, portal que acompanha +40 mil atividades de 1.335 clientes, e contribuí para elevar a satisfação com o IA HUB de 71% para 85%. Cofundei a Aquametria, MVP campeão do Start Farm 2026.",
    highlights: [
      "2h14 para 1h20 (-40%)",
      "+40 mil atividades",
      "1.335 clientes",
      "71% para 85%",
      "MVP campeão do Start Farm 2026",
    ],
  },
  en: {
    text: "AI analyst focused on Python, LLMs, RAG, and AI agents. I cut the median first response time from 2h14 to 1h20 (-40%) with agents, built Data Hub, a portal tracking more than 40,000 activities for 1,335 clients, and helped raise IA HUB's answer satisfaction from 71% to 85%. Co-founded Aquametria, winning MVP at Start Farm 2026.",
    highlights: [
      "2h14 to 1h20 (-40%)",
      "more than 40,000 activities",
      "1,335 clients",
      "71% to 85%",
      "winning MVP at Start Farm 2026",
    ],
  },
};

const educations = {
  pt: {
    institution: "UTFPR",
    degree: "Engenharia de Computação",
    start: "Mar/2023",
    end: "Jul/2028 (previsão)",
    location: "Toledo, PR",
  },
  en: {
    institution: "UTFPR",
    degree: "Computer Engineering",
    start: "Mar/2023",
    end: "Jul/2028 (expected)",
    location: "Toledo, PR, Brazil",
  },
};

const certifications = {
  pt: [
    "Python Essentials 1 e 2 - Cisco",
    "Machine Learning with Python - freeCodeCamp",
    "Bootcamp de Aprendizado de Máquina - LAMIA/UTFPR",
  ],
  en: [
    "Python Essentials 1 and 2 - Cisco",
    "Machine Learning with Python - freeCodeCamp",
    "Machine Learning Bootcamp - LAMIA/UTFPR",
  ],
};

const contactLines = [
  ["pedrogattosch@gmail.com", "(45) 99154-4402", "Toledo, PR"],
  [
    "pedrogattosch.vercel.app",
    "github.com/pedrogattosch",
    "linkedin.com/in/pedrogattosch",
  ],
];

const titles = {
  pt: {
    summary: "RESUMO PROFISSIONAL",
    experience: "EXPERIÊNCIA PROFISSIONAL",
    projects: "PROJETOS",
    education: "FORMAÇÃO ACADÊMICA",
    skills: "HABILIDADES TÉCNICAS",
    certifications: "CERTIFICAÇÕES",
    languages: "IDIOMAS",
  },
  en: {
    summary: "PROFESSIONAL SUMMARY",
    experience: "PROFESSIONAL EXPERIENCE",
    projects: "PROJECTS",
    education: "ACADEMIC BACKGROUND",
    skills: "TECHNICAL SKILLS",
    certifications: "CERTIFICATIONS",
    languages: "LANGUAGES",
  },
};

const textClass = "text-[12.5px] leading-[1.5]";
const blockClass = "cv-block mb-2.5";

const BlockTitle = ({ children }) => (
  <h2 className="mb-1.5 text-[11.5px] font-bold">{children}</h2>
);
// O "•" vai como texto, não como marcador do CSS, para aparecer na extração do PDF.
const BulletList = ({ items, className }) => (
  <ul className={`${className} ${textClass}`}>
    {items.map((item) => (
      <li key={item.text} className="flex gap-1.5">
        <span>•</span>
        <span>
          <HighlightedText content={item} />
        </span>
      </li>
    ))}
  </ul>
);
const formatMeta = ({ start, end, location }) =>
  `${start} - ${end} | ${location}`;

function Resume() {
  const { lang } = useLanguage();
  const pt = lang === "pt";
  const title = titles[lang];
  const education = educations[lang];
  const experienceList = experiences[lang].filter((item) => !item.hideOnResume);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = fileName;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="cv-page min-h-screen bg-white font-sans text-[#111]">
      <div className="cv-bar mx-auto grid w-[8.5in] max-w-full gap-2.5 bg-white px-4 pb-1 pt-4 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:px-0">
        <button
          onClick={() => window.print()}
          className="w-full rounded-md border border-white/15 bg-[#111] px-[18px] py-2.5 text-[13.5px] font-medium text-white sm:w-auto"
        >
          {pt ? "salvar currículo" : "save resume"}
        </button>
        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <ResumeLanguageToggle lang={lang} />
          <Link to="/" className="text-[13px] text-[#111]">
            ← {pt ? "voltar ao site" : "back to site"}
          </Link>
        </div>
      </div>
      <div className="cv-sheet">
        <h1 className="text-[27px] font-bold leading-[1.15] tracking-[-.01em]">
          Pedro Miguel Gatto Schardong
        </h1>
        <div className="mt-1 text-[13px]">
          {pt
            ? "Analista de IA | Engenharia de Computação (UTFPR)"
            : "AI Analyst | Computer Engineering (UTFPR)"}
        </div>
        <div className="mt-1 text-[12px] leading-[1.5]">
          {contactLines.map((line) => (
            <div key={line[0]}>{line.join(" | ")}</div>
          ))}
        </div>
        <div className="my-3 h-0.5 bg-[#111]" />
        <div className="cv-content">
          <section>
            <BlockTitle>{title.summary}</BlockTitle>
            <p className={`${blockClass} ${textClass}`}>
              <HighlightedText content={summaries[lang]} />
            </p>
          </section>
          <section>
            <BlockTitle>{title.experience}</BlockTitle>
            {experienceList.map((item) => (
              <ResumeEntry
                key={`${item.company}-${item.role}`}
                company={item.company}
                role={item.role}
                meta={formatMeta(item)}
                bullets={item.items}
              />
            ))}
          </section>
          <section>
            <BlockTitle>{title.projects}</BlockTitle>
            {resumeProjects[lang].map((project) => (
              <Project key={project.title} {...project} />
            ))}
          </section>
          <section>
            <BlockTitle>{title.education}</BlockTitle>
            <ResumeEntry
              company={education.institution}
              role={education.degree}
              meta={formatMeta(education)}
            />
          </section>
          <section>
            <BlockTitle>{title.skills}</BlockTitle>
            <ul className={`${blockClass} ${textClass}`}>
              {technologyCategories.map(({ label, skills }) => (
                <li key={label.pt}>
                  <strong>{label[lang]}:</strong>{" "}
                  {(Array.isArray(skills) ? skills : skills[lang]).join(", ")}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <BlockTitle>{title.certifications}</BlockTitle>
            <ul className={`${blockClass} ${textClass}`}>
              {certifications[lang].map((certification) => (
                <li key={certification}>{certification}</li>
              ))}
            </ul>
          </section>
          <section>
            <BlockTitle>{title.languages}</BlockTitle>
            <p className={textClass}>
              {pt ? "Inglês - Avançado" : "English - Advanced"}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

function ResumeLanguageToggle({ lang }) {
  const { setLang } = useLanguage();
  return (
    <button
      onClick={() => setLang(lang === "pt" ? "en" : "pt")}
      className="h-9 rounded-lg border border-[#111] bg-white px-2.5 text-[11px] text-[#111]"
      aria-label={lang === "pt" ? "Alternar idioma" : "Switch language"}
    >
      {lang.toUpperCase()}
    </button>
  );
}

function ResumeEntry({ company, role, meta, bullets = [] }) {
  return (
    <article className={blockClass}>
      <h3 className="text-[13.5px] font-semibold leading-[1.3]">
        {company} | {role}
      </h3>
      <p className="text-[12px] leading-[1.3]">{meta}</p>
      {bullets.length > 0 ? (
        <BulletList items={bullets} className="mt-1" />
      ) : null}
    </article>
  );
}
function Project({ title, href, items }) {
  const { hostname, pathname } = new URL(href);
  const linkLabel = `${hostname}${pathname}`.replace(/\/$/, "");

  return (
    <article className={blockClass}>
      <h3 className="text-[13.5px] font-semibold leading-[1.3]">
        {title}{" "}
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="text-[12.5px] font-normal underline underline-offset-2"
        >
          ({linkLabel})
        </a>
      </h3>
      <BulletList items={items} className="mt-0.5" />
    </article>
  );
}
function HighlightedText({ content }) {
  const { text, highlights = [] } = content;
  const parts = [];
  let cursor = 0;

  highlights.forEach((highlight) => {
    const start = text.indexOf(highlight, cursor);
    if (start === -1) return;
    parts.push(text.slice(cursor, start));
    parts.push(<strong key={`${highlight}-${start}`}>{highlight}</strong>);
    cursor = start + highlight.length;
  });

  parts.push(text.slice(cursor));
  return parts;
}
export default Resume;
