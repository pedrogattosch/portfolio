// Respostas fixas por palavra-chave. Para ligar um modelo com RAG, troque o
// corpo de askPortfolio por uma chamada à API mantendo a mesma assinatura.
const answers = {
  pt: [
    {
      keywords: ["agente", "produção", "producao", "inside", "trabalh", "métrica", "metrica", "resultado"],
      text: "Coloquei 5 agentes autônomos em produção no suporte da Inside Sistemas.\nO ticket-watcher reduziu a mediana de resolução de chamados de 23 h para 18 h (-22%). O ticket-resolve já comentou +800 chamados e enviou +400 respostas ao cliente.",
    },
    {
      keywords: ["orquestra", "projeto", "construiu", "aquametria"],
      text: "O projeto de que mais gosto é o Orquestra: um app desktop que coloca vários agentes de código numa tela infinita, cada um no seu worktree. Já conduzi +10 agentes em paralelo com ele.\nTem também a Aquametria, MVP campeão do Start Farm 2026. Os dois estão mais abaixo.",
    },
    {
      keywords: ["tecnolog", "stack", "linguag", "python", "ferrament", "habilidade"],
      text: "No dia a dia: Python, LLMs, RAG, MCP e embeddings.\nPara produto: React, TypeScript, FastAPI e PostgreSQL. E muito Claude Code e Codex.",
    },
    {
      keywords: ["quem", "sobre", "formação", "formacao", "estuda", "faculdade", "utfpr"],
      text: "Sou o Pedro Miguel, de Toledo-PR. Sou analista de IA na Inside Sistemas e estudo engenharia de computação na UTFPR, com formatura prevista para 2028. Comecei no front-end e hoje trabalho com LLMs, RAG e agentes.",
    },
    {
      keywords: ["contato", "linkedin", "email", "e-mail", "contratar", "currículo", "curriculo"],
      text: "O melhor caminho é o LinkedIn: @pedrogattosch. O currículo e os links estão no fim da página.",
    },
  ],
  en: [
    {
      keywords: ["agent", "production", "inside", "work", "metric", "result"],
      text: "I put 5 autonomous agents into production for customer support at Inside Sistemas.\nticket-watcher cut the median ticket resolution time from 23 h to 18 h (-22%). ticket-resolve has commented on 800+ tickets and sent 400+ replies to customers.",
    },
    {
      keywords: ["orquestra", "project", "built", "aquametria"],
      text: "My favorite project is Orquestra: a desktop app that puts several coding agents on an infinite canvas, each on its own worktree. I have run 10+ agents in parallel with it.\nThere is also Aquametria, the winning MVP at Start Farm 2026. Both are further down the page.",
    },
    {
      keywords: ["tech", "stack", "language", "python", "tool", "skill"],
      text: "Day to day: Python, LLMs, RAG, MCP and embeddings.\nFor products: React, TypeScript, FastAPI and PostgreSQL. And a lot of Claude Code and Codex.",
    },
    {
      keywords: ["who", "about", "education", "study", "college", "university", "utfpr"],
      text: "I'm Pedro Miguel, from Toledo, Brazil. I'm an AI analyst at Inside Sistemas and study computer engineering at UTFPR, graduating in 2028. I started with front-end and now work with LLMs, RAG and agents.",
    },
    {
      keywords: ["contact", "linkedin", "email", "e-mail", "hire", "resume"],
      text: "LinkedIn is the best way: @pedrogattosch. The resume and links are at the end of the page.",
    },
  ],
};

const fallback = {
  pt: "Essa eu ainda não sei responder.\nEm breve um modelo com RAG sobre meu currículo, projetos e posts vai responder qualquer pergunta. Enquanto isso, role a página.",
  en: "I can't answer that one yet.\nSoon a model with RAG over my resume, projects and posts will answer any question. Meanwhile, scroll down the page.",
};

export async function askPortfolio(question, lang) {
  const normalized = question.toLowerCase();
  const match = answers[lang].find(({ keywords }) =>
    keywords.some((keyword) => normalized.includes(keyword))
  );
  return match ? match.text : fallback[lang];
}
