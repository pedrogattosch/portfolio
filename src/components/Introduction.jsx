import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../hooks/useLanguage";
import { askPortfolio } from "../services/chat";
import { prefersReducedMotion } from "../utils/motion";

const content = {
  pt: {
    title: "Olá, mundo!",
    before: "Bem-vindo ao meu portfólio. Eu sou o ",
    after: ", pode perguntar qualquer coisa aqui embaixo que eu te respondo.",
    placeholder: "Pergunte qualquer coisa sobre mim",
    examples: [
      "Pergunte qualquer coisa sobre mim",
      "O que é o Orquestra?",
      "Quais resultados os agentes trouxeram?",
      "O que você estuda na UTFPR?",
    ],
    label: "Sua pergunta",
    send: "Enviar pergunta",
    typing: "Digitando",
    note: "As respostas vêm do meu currículo, projetos e posts.",
    next: "Ir para a trajetória",
    suggestions: [
      "Quem é você?",
      "Que agentes você colocou em produção?",
      "Qual seu projeto favorito?",
      "Que tecnologias você usa?",
    ],
  },
  en: {
    title: "Hello, world!",
    before: "Welcome to my portfolio. I'm ",
    after: ", ask me anything below and I'll answer.",
    placeholder: "Ask me anything",
    examples: [
      "Ask me anything",
      "What is Orquestra?",
      "What results did the agents bring?",
      "What do you study at UTFPR?",
    ],
    label: "Your question",
    send: "Send question",
    typing: "Typing",
    note: "Answers come from my resume, projects and posts.",
    next: "Go to my journey",
    suggestions: [
      "Who are you?",
      "Which agents did you put into production?",
      "What is your favorite project?",
      "Which technologies do you use?",
    ],
  },
};

const TYPING_DELAY = 700;
const CHARS_PER_TICK = 3;

// Digita e apaga exemplos de pergunta no campo vazio.
function useTypedPlaceholder(examples, fallback) {
  const [text, setText] = useState(fallback);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setText(fallback);
      return;
    }
    let timer;
    let index = 0;
    let length = examples[0].length;
    let deleting = false;
    const step = () => {
      const example = examples[index];
      if (!deleting && length === example.length) {
        deleting = true;
        timer = setTimeout(step, 2200);
        return;
      }
      if (deleting && length === 0) {
        deleting = false;
        index = (index + 1) % examples.length;
        timer = setTimeout(step, 300);
        return;
      }
      length += deleting ? -1 : 1;
      setText(examples[index].slice(0, length));
      timer = setTimeout(step, deleting ? 25 : 55);
    };
    setText(examples[0]);
    timer = setTimeout(step, 2200);
    return () => clearTimeout(timer);
  }, [examples, fallback]);

  return text;
}

function Avatar() {
  return (
    <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-lineStrong font-mono text-xs">
      P
    </span>
  );
}

function Introduction() {
  const { lang } = useLanguage();
  const copy = content[lang];
  const placeholder = useTypedPlaceholder(copy.examples, copy.placeholder);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState([]);
  const [announcement, setAnnouncement] = useState("");
  const busyRef = useRef(false);
  const timerRef = useRef(null);
  const chatRef = useRef(null);

  useEffect(() => () => clearInterval(timerRef.current), []);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages]);

  async function ask(question) {
    const text = question.trim();
    if (!text || busyRef.current) return;
    busyRef.current = true;
    setDraft("");
    setMessages((current) => [...current, { from: "user", text }, { from: "bot", text: "", typing: true }]);

    const [answer] = await Promise.all([
      askPortfolio(text, lang),
      new Promise((resolve) => setTimeout(resolve, TYPING_DELAY)),
    ]);

    // Mostra a resposta aos poucos, como nos chats de IA.
    let shown = 0;
    timerRef.current = setInterval(() => {
      shown = Math.min(answer.length, shown + CHARS_PER_TICK);
      setMessages((current) => [...current.slice(0, -1), { from: "bot", text: answer.slice(0, shown) }]);
      if (shown >= answer.length) {
        clearInterval(timerRef.current);
        busyRef.current = false;
        setAnnouncement(answer);
      }
    }, 16);
  }

  function handleSubmit(event) {
    event.preventDefault();
    ask(draft);
  }

  const empty = messages.length === 0;

  return (
    <section className="flex min-h-[calc(100vh-64px)] flex-col justify-center px-6 pb-16 pt-10">
      <div className="mx-auto flex w-full max-w-content flex-col gap-7">
        {empty ? (
          <div className="fade-up flex flex-col items-center gap-4 text-center">
            <h1 className="text-[clamp(40px,6vw,64px)] font-semibold leading-[1.05] tracking-[-.04em]">
              {copy.title}
            </h1>
            <p className="max-w-[48ch] text-lg leading-relaxed text-muted">
              {copy.before}
              <span className="font-em italic">Pedro Miguel</span>
              {copy.after}
            </p>
          </div>
        ) : (
          <div ref={chatRef} className="flex max-h-[52vh] flex-col gap-[22px] overflow-y-auto px-0.5 py-1">
            {messages.map((message, index) =>
              message.from === "user" ? (
                <div key={index} className="fade-up max-w-[80%] self-end rounded-[18px] bg-bubble px-[18px] py-3 text-base leading-normal">
                  {message.text}
                </div>
              ) : (
                <div key={index} className="fade-up flex max-w-[92%] items-start gap-3.5 self-start">
                  <Avatar />
                  {message.typing ? (
                    <span role="status" aria-label={copy.typing} className="flex h-7 items-center gap-[5px]">
                      {[0, 0.15, 0.3].map((delay) => (
                        <span key={delay} className="typing-dot h-1.5 w-1.5 rounded-full bg-muted" style={{ animationDelay: `${delay}s` }} />
                      ))}
                    </span>
                  ) : (
                    <p className="whitespace-pre-line pt-0.5 text-base leading-[1.7] text-soft">{message.text}</p>
                  )}
                </div>
              )
            )}
          </div>
        )}

        {/* Só a resposta completa é lida pelo leitor de tela, não cada pedaço que aparece. */}
        <p aria-live="polite" className="sr-only">{announcement}</p>

        <form onSubmit={handleSubmit} className="fade-up delay-1 flex items-center gap-2.5 rounded-[26px] border border-lineStrong bg-field py-2.5 pl-[22px] pr-2.5">
          <label htmlFor="pergunta" className="sr-only">{copy.label}</label>
          <input
            id="pergunta"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder={placeholder}
            autoComplete="off"
            className="min-h-11 min-w-0 flex-1 bg-transparent text-base text-text outline-none placeholder:text-faint"
          />
          <button
            type="submit"
            aria-label={copy.send}
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-btn text-btnText transition-opacity ${draft.trim() ? "opacity-100" : "opacity-[.35]"}`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 19V5" />
              <path d="M5 12l7-7 7 7" />
            </svg>
          </button>
        </form>

        {empty ? (
          <div className="fade-up delay-2 -mt-2 flex flex-wrap justify-center gap-2">
            {copy.suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => ask(suggestion)}
                className="min-h-10 rounded-full border border-lineStrong px-4 py-2 text-sm text-muted transition hover:bg-surface hover:text-text"
              >
                {suggestion}
              </button>
            ))}
          </div>
        ) : null}

        <p className="fade-up delay-3 -mt-2 text-center text-[13px] text-faint">{copy.note}</p>
      </div>
      <a href="#trajetoria" aria-label={copy.next} className="mt-14 flex h-11 w-11 items-center justify-center self-center text-faint transition hover:text-text">
        <svg className="bob" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 5v14" />
          <path d="M19 12l-7 7-7-7" />
        </svg>
      </a>
    </section>
  );
}

export default Introduction;
