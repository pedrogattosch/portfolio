import { useLanguage } from "../hooks/useLanguage";
import Section from "./ui/Section";
import { monoMetaClass } from "./ui/styles";

// eslint-disable-next-line react-refresh/only-export-components
export const technologyCategories = [
  {
    label: { pt: "IA & Dados", en: "AI & Data" },
    skills: {
      pt: ["Python", "LLMs", "RAG", "Agentes autônomos", "MCP", "Embeddings", "Pandas", "NumPy"],
      en: ["Python", "LLMs", "RAG", "Autonomous agents", "MCP", "Embeddings", "Pandas", "NumPy"],
    },
  },
  {
    label: { pt: "Front-end", en: "Front-end" },
    skills: ["React", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    label: { pt: "Back-end", en: "Back-end" },
    skills: {
      pt: ["FastAPI", "SQLAlchemy", "Node.js", "APIs REST"],
      en: ["FastAPI", "SQLAlchemy", "Node.js", "REST APIs"],
    },
  },
  {
    label: { pt: "Banco de dados", en: "Databases" },
    skills: ["PostgreSQL", "SQL Server", "SQLite"],
  },
  {
    label: { pt: "Ferramentas", en: "Tools" },
    skills: ["Git", "GitHub Actions", "Docker", "Postman", "Claude Code", "Codex"],
  },
];

function Technologies() {
  const { lang } = useLanguage();
  return (
    <Section id="habilidades" title={lang === "pt" ? "Habilidades" : "Skills"}>
      <dl>
        {technologyCategories.map(({ label, skills }) => (
          <div key={label.pt} className="flex flex-wrap gap-x-8 gap-y-2 border-t border-line py-[18px]">
            <dt className={`${monoMetaClass} basis-[150px] leading-[1.9]`}>{label[lang].toLowerCase()}</dt>
            <dd className="min-w-0 flex-[1_1_360px] text-base leading-[1.75] text-soft">
              {(Array.isArray(skills) ? skills : skills[lang]).join(" · ")}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
export default Technologies;
