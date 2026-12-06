import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../hooks/useLanguage";
import { prefersReducedMotion } from "../utils/motion";
import Section from "./ui/Section";

const events = {
  pt: [
    [
      "Ago. 2026",
      "Cofundei a Aquametria após o MVP da equipe conquistar o primeiro lugar no Start Farm 2026. A empresa foi posteriormente incubada na SprinT da UTFPR para desenvolver soluções voltadas à aquicultura.",
    ],
    [
      "Jul. 2026",
      "Fui efetivado na Inside Sistemas para trabalhar com desenvolvimento de inteligência artificial, criando automações, agentes e dashboards para apoiar processos e decisões.",
    ],
    [
      "Fev. 2026",
      "Iniciei minha trajetória na Inside Sistemas no suporte técnico, aprofundando meu conhecimento sobre ERP, regras de negócio e necessidades dos usuários.",
    ],
    [
      "Mar. 2024",
      "Atuei na seção de informática do Exército Brasileiro. A experiência fortaleceu minha disciplina, resiliência e atuação sob pressão.",
    ],
    [
      "Mar. 2023",
      "Ingressei em engenharia de computação na UTFPR e comecei meus estudos em programação pelo front-end, consolidando minha base técnica.",
    ],
  ],
  en: [
    [
      "Aug. 2026",
      "I co-founded Aquametria after our team's MVP won first place at Start Farm 2026. The company was later incubated at UTFPR's SprinT to develop technology solutions for aquaculture.",
    ],
    [
      "Jul. 2026",
      "I was hired by Inside Sistemas as a junior AI analyst, building automations, agents, and dashboards to support processes and decision-making.",
    ],
    [
      "Feb. 2026",
      "I joined Inside Sistemas in technical support, deepening my understanding of ERP systems, business rules, and user needs.",
    ],
    [
      "Mar. 2024",
      "I worked in the Brazilian Army IT department. The experience strengthened my discipline, resilience, and ability to perform under pressure.",
    ],
    [
      "Mar. 2023",
      "I started computer engineering at UTFPR and began studying programming through front-end development, building my technical foundation.",
    ],
  ],
};
// Ponto da tela em que a linha "alcança" o conteúdo, em fração da altura da janela.
const TRIGGER = 0.6;

function AboutMe() {
  const { lang } = useLanguage();
  const items = events[lang];
  const listRef = useRef(null);
  const dotRefs = useRef([]);
  const [line, setLine] = useState({ top: 0, total: 0, filled: 0, dots: [] });

  // A linha cresce conforme a página rola e acende cada ponto que alcança.
  useEffect(() => {
    let frame = null;
    const update = () => {
      frame = null;
      const list = listRef.current;
      const dots = dotRefs.current.filter(Boolean);
      if (!list || dots.length === 0) return;
      const listTop = list.getBoundingClientRect().top;
      const centers = dots.map((dot) => {
        const rect = dot.getBoundingClientRect();
        return rect.top + rect.height / 2 - listTop;
      });
      const top = centers[0];
      const total = centers[centers.length - 1] - top;
      const reached = window.innerHeight * TRIGGER - (listTop + top);
      const filled = prefersReducedMotion() ? total : Math.min(total, Math.max(0, reached));
      setLine({ top, total, filled, dots: centers.map((center) => center - top <= filled + 0.5) });
    };
    const schedule = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [lang]);

  return (
    <Section id="trajetoria" title={lang === "pt" ? "Trajetória" : "Journey"}>
      <ol ref={listRef} className="relative">
        <span aria-hidden="true" className="absolute left-[5px] w-px bg-lineStrong" style={{ top: line.top, height: line.total }} />
        <span aria-hidden="true" className="absolute left-[5px] w-px bg-text" style={{ top: line.top, height: line.filled }} />
        {items.map(([date, text], index) => (
          <li key={date} className="relative flex gap-5">
            <span
              ref={(element) => (dotRefs.current[index] = element)}
              aria-hidden="true"
              className={`mt-[7px] h-[11px] w-[11px] shrink-0 rounded-full border-[1.5px] transition-colors duration-300 ${line.dots[index] ? "border-text bg-text" : "border-lineStrong bg-bg"}`}
            />
            <div className="flex min-w-0 flex-1 flex-col gap-1 pb-7">
              <span className="font-mono text-[12.5px] leading-[1.9] text-faint">{date}</span>
              <p className="text-[16.5px] leading-relaxed text-soft">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
export default AboutMe;
