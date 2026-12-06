import { useLanguage } from "../hooks/useLanguage";
import Section from "./ui/Section";
import { ghostActionClass } from "./ui/styles";

const aquametriaHref = "https://start-farm.vercel.app/";
const financeAppProjectHref = "https://finance-app-site.vercel.app/";
const githubHref = "https://github.com/pedrogattosch?tab=repositories";const orquestraHref = "https://orquestra-code.vercel.app/";

const orquestraContent = {
  pt: {
    description: "Aplicativo desktop com uma tela infinita onde cada terminal é um bloco que se arrasta, redimensiona e liga a outros por setas, para acompanhar vários agentes de código (Claude Code, Codex, etc.) ao mesmo tempo, organizados em sessões.",
    previewAlt: "Tela do Orquestra com três terminais de agentes ligados por setas de comando e dependência.",
    projectLabel: "Ver projeto ↗",
  },
  en: {
    description: "Desktop app with an infinite canvas where each terminal is a block you drag, resize and connect to others with arrows, to follow several coding agents (Claude Code, Codex, etc.) at once, organized into sessions.",
    previewAlt: "Orquestra canvas with three agent terminals linked by command and dependency arrows.",
    projectLabel: "View project ↗",
  },
};

const financeAppContent = {
  pt: {
    description: "Aplicativo de finanças pessoais para registrar receitas e despesas, acompanhar o orçamento diário e importar extratos PDF, CSV ou OFX com conferência antes de salvar.",
    previewAlt: "Montagem do FinanceApp em telas de computador e celular, com saldo, orçamento e lançamentos.",
    projectLabel: "Ver projeto ↗",
  },
  en: {
    description: "Personal finance app to track income and expenses, follow a daily budget, and review PDF, CSV, or OFX statements before importing them.",
    previewAlt: "FinanceApp desktop and mobile mockup showing balances, budget, and transactions.",
    projectLabel: "View project ↗",
  },
};

// eslint-disable-next-line react-refresh/only-export-components
export const featuredProject = {
  pt: {
    title: "Aquametria",
    badges: ["Cofundador · jun. a set. 2026", "MVP campeão · Start Farm 2026"],
    href: aquametriaHref,
    items: [
      {
        text: "Cofundei a Aquametria, incubada na SprinT da UTFPR e originada do MVP campeão do Start Farm 2026, onde atuei nas decisões técnicas e de negócio até set. 2026.",
        highlights: ["MVP campeão do Start Farm 2026"],
      },
      {
        text: "Fui responsável pelo desenvolvimento da solução para substituir uma biometria manual realizada a cada 7 a 15 dias por acompanhamento mais frequente da biomassa, reduzindo esforço operacional e apoiando decisões de arraçoamento.",
        highlights: ["7 a 15 dias"],
      },
    ],
  },
  en: {
    title: "Aquametria",
    badges: ["Co-founder · Jun. to Sep. 2026", "Winning MVP · Start Farm 2026"],
    href: aquametriaHref,
    items: [
      {
        text: "Co-founded Aquametria, incubated at UTFPR's SprinT and born from the winning MVP at Start Farm 2026, working on technical and business decisions until Sep. 2026.",
        highlights: ["winning MVP at Start Farm 2026"],
      },
      {
        text: "Was responsible for developing a solution to replace a manual biometric assessment performed every 7 to 15 days with more frequent biomass monitoring, reducing operational effort and supporting feeding decisions.",
        highlights: ["7 to 15 days"],
      },
    ],
  },
};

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

const secondaryProjects = [
  {
    pt: [
      "Sistema de controle de fluxo da Usina do Conhecimento",
      "Sistema de visão computacional para contagem de pessoas em Raspberry Pi, com processamento em Python e OpenCV e visualização dos dados em tempo real.",
    ],
    en: [
      "Usina do Conhecimento flow control system",
      "Computer vision system for people counting on Raspberry Pi, with Python and OpenCV processing and real-time data visualization.",
    ],
    stack: "Python · OpenCV · Raspberry Pi · Picamera2",
    href: "https://github.com/pedrogattosch/usina",
  },
  {
    pt: [
      "Modelagem do crescimento populacional de Toledo-PR",
      "Modelagem matemática e análise de dados para projeção do crescimento populacional de Toledo-PR utilizando o modelo logístico de Verhulst.",
    ],
    en: [
      "Population growth modeling for Toledo-PR",
      "Mathematical modeling and data analysis to project population growth in Toledo-PR using the Verhulst logistic model.",
    ],
    stack: "Python · Pandas · NumPy · Matplotlib · SciPy",
    href: "https://github.com/pedrogattosch/populacao-toledo",
  },
];

const budgetBars = [35, 52, 43, 66, 49, 78, 59, 90, 68, 100, 76, 86];

function FinanceAppPreview({ alt }) {
  return (
    <figure className="finance-preview" role="img" aria-label={alt}>
      <div className="finance-preview__desktop" aria-hidden="true">
        <div className="finance-preview__browser"><span>● ● ●</span><span>FinanceApp</span></div>
        <div className="finance-preview__workspace">
          <div className="finance-preview__sidebar">
            <span className="finance-preview__brand"><span className="finance-preview__logo">$</span> FinanceApp</span>
            <span className="finance-preview__nav finance-preview__nav--active">▦ <span>Visão geral</span></span>
            <span className="finance-preview__nav">☷ <span>Lançamentos</span></span>
            <span className="finance-preview__nav">▤ <span>Orçamento diário</span></span>
          </div>
          <div className="finance-preview__dashboard">
            <div className="finance-preview__heading"><strong>Visão geral</strong><span>Outubro ▾</span></div>
            <div className="finance-preview__balance"><span>Saldo do mês</span><strong>R$ 4.280,50</strong></div>
            <div className="finance-preview__stats"><span>↙ Receitas <strong>R$ 6.400,00</strong></span><span>↗ Despesas <strong>R$ 2.119,50</strong></span></div>
            <div className="finance-preview__chart"><span>Orçamento diário</span><div>{budgetBars.map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div></div>
          </div>
        </div>
      </div>
      <div className="finance-preview__phone" aria-hidden="true">
        <div className="finance-preview__phone-top"><span className="finance-preview__logo">$</span><span>FinanceApp</span><span>•••</span></div>
        <span className="finance-preview__phone-label">Orçamento diário</span>
        <strong className="finance-preview__phone-amount">R$ 138,08</strong>
        <span className="finance-preview__phone-subtitle">disponível para hoje</span>
        <div className="finance-preview__phone-progress"><span /></div>
        <div className="finance-preview__phone-entry"><span>Mercado</span><strong>− R$ 86,90</strong></div>
        <div className="finance-preview__phone-entry"><span>Receita</span><strong>+ R$ 320,00</strong></div>
      </div>
    </figure>
  );
}

function OrquestraTerminal({ variant, status, agent, folder, lines }) {
  return (
    <div className={`orquestra-preview__term orquestra-preview__term--${variant}`}>
      <div className="orquestra-preview__term-head">
        <i className={`orquestra-preview__status orquestra-preview__status--${status}`} />
        <strong>{agent}</strong>
        <span>{folder}</span>
      </div>
      <div className="orquestra-preview__term-body">
        {lines.map((line) => <p key={line}>{line}</p>)}
      </div>
    </div>
  );
}

function OrquestraPreview({ alt }) {
  return (
    <figure className="orquestra-preview" role="img" aria-label={alt}>
      <div className="orquestra-preview__stage" aria-hidden="true">
        <svg className="orquestra-preview__arrows" viewBox="0 0 160 100">
          <defs>
            <marker id="orq-cmd" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#3B5BDB" /></marker>
            <marker id="orq-dep" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#B7791F" /></marker>
          </defs>
          <g className="orquestra-preview__arrows-wide">
            <path d="M66 30 C78 30 82 27 92 27" stroke="#3B5BDB" strokeWidth=".8" fill="none" markerEnd="url(#orq-cmd)" />
            <path d="M123 52 C123 68 119 77 112 77" stroke="#B7791F" strokeWidth=".8" strokeDasharray="2 1.5" fill="none" markerEnd="url(#orq-dep)" />
          </g>
          <g className="orquestra-preview__arrows-narrow">
            <path d="M74 27 C79 27 80 24 85 24" stroke="#3B5BDB" strokeWidth=".8" fill="none" markerEnd="url(#orq-cmd)" />
            <path d="M130 53 C130 69 126 79 117 79" stroke="#B7791F" strokeWidth=".8" strokeDasharray="2 1.5" fill="none" markerEnd="url(#orq-dep)" />
          </g>
        </svg>
        <OrquestraTerminal variant="a" status="ok" agent="claude" folder="portfolio" lines={["> ajustar cards", "✓ Projects.jsx", "● rodando testes…"]} />
        <OrquestraTerminal variant="b" status="ok" agent="codex" folder="api" lines={["> criar rota /lotes", "✓ 3 arquivos", "✓ testes ok"]} />
        <OrquestraTerminal variant="c" status="idle" agent="claude" folder="docs" lines={["aguardando api…"]} />
      </div>
    </figure>
  );
}

function Projects() {
  const { lang } = useLanguage();
  const featured = featuredProject[lang];
  const financeApp = financeAppContent[lang];
  const orquestra = orquestraContent[lang];

  return (
    <Section
      id="projetos"
      title={lang === "pt" ? "Projetos" : "Projects"}
      index="02"
      action={
        <a
          href={githubHref}
          target="_blank"
          rel="noreferrer"
          className={ghostActionClass}
        >
          {lang === "pt" ? "Ver todos os projetos ↗" : "View all projects ↗"}
        </a>
      }
    >
      <div className="grid gap-4">
        <article className="rounded-[14px] border border-[var(--accent-border)] bg-[var(--accent-bg)] px-[26px] py-7 md:px-8 md:py-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <h3 className="text-[24px] font-semibold tracking-[-.02em] text-accentSoft md:text-[28px]">
                {featured.title}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {featured.badges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-[var(--accent-border)] bg-chip px-3 py-1 font-mono text-[10.5px] text-accentSoft"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
            <a
              href={featured.href}
              target="_blank"
              rel="noreferrer"
              className={`${ghostActionClass} shrink-0 self-start`}
            >
              {lang === "pt" ? "Ver projeto ↗" : "View project ↗"}
            </a>
          </div>
          <ul className="mt-5 max-w-[92ch] list-disc space-y-2 pl-[18px] text-sm leading-[1.75] text-muted">
            {featured.items.map(({ text }) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </article>
        <article className="grid overflow-hidden rounded-[14px] border border-line bg-panel lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col items-start justify-between gap-8 px-[26px] py-7 md:px-8 md:py-8">
            <div>
              <h3 className="text-[24px] font-semibold tracking-[-.02em] md:text-[28px]">FinanceApp</h3>
              <p className="mt-4 max-w-[52ch] text-sm leading-[1.75] text-muted">{financeApp.description}</p>
              <p className="mt-5 font-mono text-[11.5px] leading-relaxed text-faint">React · TypeScript · FastAPI · PostgreSQL</p>
            </div>
            <a href={financeAppProjectHref} target="_blank" rel="noreferrer" className={ghostActionClass}>
              {financeApp.projectLabel}
            </a>
          </div>
          <FinanceAppPreview alt={financeApp.previewAlt} />
        </article>
        <article className="grid overflow-hidden rounded-[14px] border border-line bg-panel lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col items-start justify-between gap-8 px-[26px] py-7 md:px-8 md:py-8">
            <div>
              <h3 className="text-[24px] font-semibold tracking-[-.02em] md:text-[28px]">Orquestra</h3>
              <p className="mt-4 max-w-[52ch] text-sm leading-[1.75] text-muted">{orquestra.description}</p>
              <p className="mt-5 font-mono text-[11.5px] leading-relaxed text-faint">Electron · Node.js · xterm.js · node-pty · WebSocket</p>
            </div>
            <a href={orquestraHref} target="_blank" rel="noreferrer" className={ghostActionClass}>
              {orquestra.projectLabel}
            </a>
          </div>
          <OrquestraPreview alt={orquestra.previewAlt} />
        </article>
        <div className="grid overflow-hidden rounded-[14px] border border-line bg-line md:grid-cols-2 md:gap-px">
          {secondaryProjects.map((project) => {
            const [title, description] = project[lang];
            return (
              <article
                key={project.href}
                className="flex min-h-0 flex-col justify-between border-b border-line bg-panel px-[26px] py-6 last:border-b-0 md:min-h-64 md:border-0"
              >
                <div>
                  <h3 className="text-[19px] font-semibold">{title}</h3>
                  <p className="mt-3 text-sm leading-[1.7] text-muted">
                    {description}
                  </p>
                  <p className="mt-4 font-mono text-[11.5px] leading-relaxed text-faint">
                    {project.stack}
                  </p>
                </div>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`${ghostActionClass} mt-6 self-start`}
                >
                  {lang === "pt" ? "Ver projeto ↗" : "View project ↗"}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

export default Projects;
