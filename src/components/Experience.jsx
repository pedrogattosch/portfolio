import { Fragment } from "react";
import { useLanguage } from "../hooks/useLanguage";
import Section from "./ui/Section";
import { cardClass } from "./ui/styles";

// eslint-disable-next-line react-refresh/only-export-components
export const experiences = {
  pt: [
    {
      company: "Inside Sistemas",
      role: "Analista de IA júnior III",
      start: "Jul/2026",
      end: "Atual",
      location: "Toledo, PR",
      featured: true,
      items: [
        {
          text: "Criei o Data Hub, portal com 6 módulos usado por gerentes, gestores, analistas e desenvolvedores, que acompanha 1.335 clientes e +40 mil atividades, dispara campanhas de e-mail e WhatsApp e tem +3.300 acessos por mês.",
          highlights: [
            "6 módulos",
            "1.335 clientes",
            "+40 mil atividades",
            "+3.300 acessos por mês",
          ],
        },
        {
          text: "Implementei 5 agentes autônomos para o suporte, entre eles o ticket-watcher, que reduziu a mediana de resolução de chamados de 23 horas para 18 horas (-22%), o ticket-resolve, que comentou +800 chamados e enviou +400 respostas públicas ao cliente, e o sentinela, que analisou +22 mil ações de atendimento.",
          highlights: [
            "5 agentes autônomos",
            "23 horas para 18 horas (-22%)",
            "+800 chamados",
            "+400 respostas públicas",
            "+22 mil ações de atendimento",
          ],
        },
        {
          text: "Contribuí com o IA Hub, hub de chatbots dos produtos da Inside Sistemas com LLMs e RAG, reduzindo o tempo de resposta de 147 s para 27,8 s (-81%) e os erros de 4,8% para 0,3% e elevando a satisfação com as respostas de 71% para 85%.",
          highlights: ["147 s para 27,8 s (-81%)", "4,8% para 0,3%", "71% para 85%"],
        },
      ],
    },
    {
      company: "Inside Sistemas",
      role: "Analista de suporte estagiário",
      start: "Fev/2026",
      end: "Jun/2026",
      location: "Toledo, PR",
      items: [
        {
          text: "Reestruturei a documentação técnica dos sistemas da Inside, atualizando +250 artigos da base de conhecimento.",
          highlights: ["+250 artigos"],
        },
      ],
    },
    {
      company: "Exército Brasileiro",
      hideOnResume: true,
      role: "Soldado",
      start: "Mar/2024",
      end: "Jan/2025",
      location: "Cascavel, PR",
      items: [
        {
          text: "Prestei suporte técnico e fiz a manutenção de equipamentos e sistemas de informática, garantindo o funcionamento dos recursos tecnológicos da unidade militar.",
        },
      ],
    },
  ],
  en: [
    {
      company: "Inside Sistemas",
      role: "Junior AI Analyst III",
      start: "Jul/2026",
      end: "Present",
      location: "Toledo, PR, Brazil",
      featured: true,
      items: [
        {
          text: "Built Data Hub, a 6-module internal portal used by managers, analysts, and developers that tracks 1,335 clients and more than 40,000 activities, runs email and WhatsApp campaigns, and gets more than 3,300 visits per month.",
          highlights: [
            "6-module",
            "1,335 clients",
            "more than 40,000 activities",
            "more than 3,300 visits per month",
          ],
        },
        {
          text: "Implemented 5 autonomous agents for customer support, including ticket-watcher, which reduced the median ticket resolution time from 23 to 18 hours (-22%), ticket-resolve, which commented on more than 800 tickets and sent more than 400 public replies to customers, and sentinela, which analyzed more than 22,000 support actions.",
          highlights: [
            "5 autonomous agents",
            "23 to 18 hours (-22%)",
            "more than 800 tickets",
            "more than 400 public replies",
            "more than 22,000 support actions",
          ],
        },
        {
          text: "Contributed to IA Hub, an LLM and RAG chatbot hub for Inside Sistemas' products, cutting the response time from 147 s to 27.8 s (-81%) and the error rate from 4.8% to 0.3%, and raising answer satisfaction from 71% to 85%.",
          highlights: ["147 s to 27.8 s (-81%)", "4.8% to 0.3%", "71% to 85%"],
        },
      ],
    },
    {
      company: "Inside Sistemas",
      role: "Support Analyst Intern",
      start: "Feb/2026",
      end: "Jun/2026",
      location: "Toledo, PR, Brazil",
      items: [
        {
          text: "Restructured the technical documentation of Inside's systems, updating more than 250 knowledge base articles.",
          highlights: ["more than 250 knowledge base articles"],
        },
      ],
    },
    {
      company: "Brazilian Army",
      hideOnResume: true,
      role: "Soldier",
      start: "Mar/2024",
      end: "Jan/2025",
      location: "Cascavel, PR, Brazil",
      items: [
        {
          text: "Provided technical support and maintenance for IT equipment and systems, helping ensure the operation of the unit's technology resources.",
        },
      ],
    },
  ],
};

const capitalize = (value) => value.charAt(0).toUpperCase() + value.slice(1);
const formatPeriod = ({ start, end }) =>
  `${capitalize(start)} -\n${capitalize(end)}`;

function Experience() {
  const { lang } = useLanguage();
  return (
    <Section
      id="experiencia"
      title={lang === "pt" ? "Experiência" : "Experience"}
      index="01"
    >
      <div className="grid items-start gap-x-7 gap-y-6 md:grid-cols-[180px_minmax(0,1fr)] md:gap-y-5">
        {experiences[lang].map((item) => (
          <Fragment key={item.role}>
            <div className="whitespace-normal font-mono text-xs font-medium leading-[1.7] text-faint md:whitespace-pre-line md:pt-5">
              {formatPeriod(item)}
            </div>
            <article
              className={`${cardClass} px-[22px] py-5 ${item.featured ? "border-[var(--accent-border)] bg-[var(--accent-bg)]" : ""}`}
            >
              <div className="flex flex-col gap-0.5 md:flex-row md:flex-wrap md:items-baseline md:justify-between md:gap-4">
                <h3
                  className={`text-lg font-semibold ${item.featured ? "text-accentSoft" : ""}`}
                >
                  {item.role}
                </h3>
                <span className="font-mono text-xs font-medium text-faint">
                  {item.company}
                </span>
              </div>
              <ul className="mt-3.5 list-disc pl-[18px] text-sm leading-[1.75] text-muted">
                {item.items.map(({ text }) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            </article>
          </Fragment>
        ))}
      </div>
    </Section>
  );
}
export default Experience;
