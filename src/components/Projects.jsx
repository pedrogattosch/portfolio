import { useLanguage } from "../hooks/useLanguage";
import Section from "./ui/Section";
import { linkClass, monoMetaClass } from "./ui/styles";

const aquametriaHref = "https://start-farm.vercel.app/";
const githubHref = "https://github.com/pedrogattosch?tab=repositories";
const orquestraHref = "https://orquestra-code.vercel.app/";

const orquestra = {
  pt: {
    description: "App desktop com uma tela infinita para acompanhar vários agentes de código, como o Claude Code e o Codex, cada um no seu worktree. Já conduzi +10 agentes em paralelo com ele.",
  },
  en: {
    description: "Desktop app with an infinite canvas to follow several coding agents, such as Claude Code and Codex, each on its own worktree. I have run 10+ agents in parallel with it.",
  },
};

const projects = [
  {
    title: "Aquametria",
    href: aquametriaHref,
    pt: "MVP campeão do Start Farm 2026: um painel de monitoramento de tilápias que troca a biometria manual, feita a cada 7 a 15 dias, por um acompanhamento mais frequente da biomassa. Virou startup incubada na SprinT da UTFPR.",
    en: "Winning MVP at Start Farm 2026: a tilapia monitoring dashboard that replaces manual biometric assessment every 7 to 15 days with more frequent biomass tracking. It became a startup incubated at UTFPR's SprinT.",
    stack: "React · TypeScript · Vite · Recharts",
  },
  {
    title: "FinanceApp",
    href: "https://finance-app-site.vercel.app/",
    pt: "Finanças pessoais com orçamento diário e importação de extratos PDF, CSV ou OFX, conferidos antes de salvar.",
    en: "Personal finance with a daily budget and PDF, CSV, or OFX statement import, reviewed before saving.",
    stack: "React · TypeScript · FastAPI · PostgreSQL",
  },
  {
    title: "Usina do Conhecimento",
    href: "https://github.com/pedrogattosch/usina",
    code: true,
    pt: "Visão computacional para contar pessoas num Raspberry Pi, com os dados em tempo real.",
    en: "Computer vision to count people on a Raspberry Pi, with real-time data.",
    stack: "Python · OpenCV · Raspberry Pi · Picamera2",
  },
  {
    title: "População de Toledo-PR",
    titleEn: "Population growth modeling for Toledo-PR",
    href: "https://github.com/pedrogattosch/populacao-toledo",
    code: true,
    pt: "Projeção do crescimento populacional da cidade com o modelo logístico de Verhulst.",
    en: "Population growth projection for the city using the Verhulst logistic model.",
    stack: "Python · Pandas · NumPy · Matplotlib · SciPy",
  },
];

// eslint-disable-next-line react-refresh/only-export-components
export const resumeProjects = {
  pt: [
    {
      title: "Orquestra",
      href: orquestraHref,
      items: [
        {
          text: "Desenvolvi um app desktop para Ubuntu e Windows que reúne agentes de código numa tela infinita, cada um no seu worktree, com o qual já conduzi +10 agentes em paralelo.",
          highlights: ["+10 agentes em paralelo"],
        },
      ],
    },
    {
      title: "Aquametria",
      href: aquametriaHref,
      items: [
        {
          text: "Cofundei a startup, incubada na SprinT da UTFPR e originada do MVP campeão do Start Farm 2026, e construí a solução que troca a biometria manual feita a cada 7 a 15 dias por um acompanhamento mais frequente da biomassa.",
          highlights: ["MVP campeão do Start Farm 2026"],
        },
      ],
    },
  ],
  en: [
    {
      title: "Orquestra",
      href: orquestraHref,
      items: [
        {
          text: "Developed a desktop app for Ubuntu and Windows that brings coding agents onto an infinite canvas, each on its own worktree, which I have used to run more than 10 agents in parallel.",
          highlights: ["more than 10 agents in parallel"],
        },
      ],
    },
    {
      title: "Aquametria",
      href: aquametriaHref,
      items: [
        {
          text: "Co-founded the startup, incubated at UTFPR's SprinT and born from the winning MVP at Start Farm 2026, and engineered the solution that replaces manual biometric assessment every 7 to 15 days with more frequent biomass monitoring.",
          highlights: ["winning MVP at Start Farm 2026"],
        },
      ],
    },
  ],
};

function Arrow() {
  return (
    <span aria-hidden="true" className="ml-1 inline-block transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
      ↗
    </span>
  );
}

function Projects() {
  const { lang } = useLanguage();
  const pt = lang === "pt";
  const featured = orquestra[lang];
  const projectLabel = pt ? "ver projeto" : "view project";
  const codeLabel = pt ? "ver código" : "view code";

  return (
    <Section
      id="projetos"
      title={pt ? "Projetos" : "Projects"}
      action={
        <a href={githubHref} target="_blank" rel="noreferrer" className={`${linkClass} py-2.5`}>
          {pt ? "todos no GitHub ↗" : "all on GitHub ↗"}
        </a>
      }
    >
      <article className="group mb-2 flex flex-col gap-3.5 rounded-2xl border border-line bg-surface p-7 transition-colors duration-200 hover:border-lineStrong">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-2xl font-semibold tracking-[-.02em]">Orquestra</h3>
          <a href={orquestraHref} target="_blank" rel="noreferrer" className={`${linkClass} py-2 group-hover:text-text`}>{projectLabel}<Arrow /></a>
        </div>
        <p className="text-base leading-relaxed text-muted">{featured.description}</p>
        <span className={monoMetaClass}>Electron · Node.js · xterm.js · node-pty</span>
      </article>
      <div>
        {projects.map((project) => (
          <article key={project.title} className="group -mx-3 flex flex-col gap-1.5 border-b border-line px-4 py-6 transition-colors duration-200 hover:bg-surface">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[19px] font-semibold tracking-[-.01em]">{lang === "en" && project.titleEn ? project.titleEn : project.title}</h3>
              <a href={project.href} target="_blank" rel="noreferrer" className={`${linkClass} py-1.5 group-hover:text-text`}>
                {project.code ? codeLabel : projectLabel}
                <Arrow />
              </a>
            </div>
            <p className="text-[15.5px] leading-relaxed text-muted">{project[lang]}</p>
            <span className={monoMetaClass}>{project.stack}</span>
          </article>
        ))}
      </div>
    </Section>
  );
}

export default Projects;
