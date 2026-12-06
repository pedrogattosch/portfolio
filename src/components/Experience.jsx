import { useLanguage } from "../hooks/useLanguage";
import CountUp from "./ui/CountUp";
import Section from "./ui/Section";
import { emphasisClass, monoMetaClass } from "./ui/styles";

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
          title: "Data Hub",
          summary: "Criei o Data Hub, portal com 6 módulos usado por gerentes, gestores, analistas e desenvolvedores, que acompanha os clientes e as atividades e dispara campanhas de e-mail e WhatsApp.",
          metrics: [{ value: "1.335", label: "clientes acompanhados" }, { value: "+40 mil", label: "atividades registradas" }, { value: "+3.300", label: "acessos por mês" }],
          text: "Criei o Data Hub, portal com 6 módulos usado por gerentes, gestores, analistas e desenvolvedores, que acompanha 1.335 clientes e +40 mil atividades, dispara campanhas de e-mail e WhatsApp e tem +3.300 acessos por mês.",
          highlights: [
            "6 módulos",
            "1.335 clientes",
            "+40 mil atividades",
            "+3.300 acessos por mês",
          ],
        },
        {
          title: "Inside Agents",
          summary: "Implementei 5 agentes autônomos para o suporte, entre eles o ticket-watcher, que acompanha os chamados, o ticket-resolve, que comenta e responde ao cliente, e o sentinela, que analisou +22 mil ações de atendimento.",
          metrics: [{ value: "-40%", label: "na 1ª resposta dos chamados (2h14 → 1h20)" }, { value: "-22%", label: "na resolução de chamados (23 h → 18 h)" }, { value: "+800", label: "chamados comentados e +400 respostas ao cliente" }],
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
          title: "IA Hub",
          summary: "Contribuí com o IA Hub, hub de chatbots dos produtos da Inside Sistemas com LLMs e RAG, deixando as respostas mais rápidas, com menos erros e mais bem avaliadas.",
          metrics: [{ value: "-81%", label: "no tempo de resposta (147 s → 27,8 s)" }, { value: "0,3%", label: "de erros, antes 4,8%" }, { value: "85%", label: "de satisfação com as respostas, antes 71%" }],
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
          title: "Data Hub",
          summary: "Built Data Hub, a 6-module portal used by managers, analysts, and developers that tracks clients and activities and runs email and WhatsApp campaigns.",
          metrics: [{ value: "1,335", label: "clients tracked" }, { value: "40,000+", label: "activities logged" }, { value: "3,300+", label: "visits per month" }],
          text: "Built Data Hub, a 6-module internal portal used by managers, analysts, and developers that tracks 1,335 clients and more than 40,000 activities, runs email and WhatsApp campaigns, and gets more than 3,300 visits per month.",
          highlights: [
            "6-module",
            "1,335 clients",
            "more than 40,000 activities",
            "more than 3,300 visits per month",
          ],
        },
        {
          title: "Inside Agents",
          summary: "Implemented 5 autonomous agents for customer support, including ticket-watcher, which tracks tickets, ticket-resolve, which comments and replies to customers, and sentinela, which analyzed more than 22,000 support actions.",
          metrics: [{ value: "-40%", label: "in first ticket response (2h14 → 1h20)" }, { value: "-22%", label: "in ticket resolution (23 h → 18 h)" }, { value: "800+", label: "tickets commented and 400+ customer replies" }],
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
          title: "IA Hub",
          summary: "Contributed to IA Hub, an LLM and RAG chatbot hub for Inside Sistemas' products, making answers faster, more accurate, and better rated.",
          metrics: [{ value: "-81%", label: "in response time (147 s → 27.8 s)" }, { value: "0.3%", label: "error rate, down from 4.8%" }, { value: "85%", label: "answer satisfaction, up from 71%" }],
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

const formatDate = (value, lang) => {
  const [month, year] = value.split("/");
  if (!year) return lang === "pt" ? value.toLowerCase() : value;
  return lang === "pt" ? `${month.toLowerCase()}. ${year}` : `${month} ${year}`;
};
const formatPeriod = ({ start, end }, lang) =>
  `${formatDate(start, lang)} – ${formatDate(end, lang)}`;

function Experience() {
  const { lang } = useLanguage();
  return (
    <Section
      id="experiencia"
      title={
        <>
          {lang === "pt" ? "Experiência " : "Professional "}
          <span className={emphasisClass}>{lang === "pt" ? "profissional" : "experience"}</span>
        </>
      }
    >
      <div className="flex flex-col gap-12">
        {experiences[lang].map((item) => (
          <article key={item.role} className="flex flex-col gap-6 border-t border-line pt-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <div className="flex flex-col gap-1">
                <h3 className={`${item.featured ? "text-[22px]" : "text-xl"} font-semibold tracking-[-.02em]`}>{item.role}</h3>
                <span className="text-[15.5px] text-muted">{item.company} · {item.location}</span>
              </div>
              <span className={monoMetaClass}>{formatPeriod(item, lang)}</span>
            </div>
            {item.featured
              ? item.items.map((block) => (
                  <div key={block.title} className="flex flex-col gap-[18px] rounded-2xl border border-line bg-surface p-6">
                    <div className="flex flex-col gap-1.5">
                      <h4 className="text-lg font-semibold">{block.title}</h4>
                      <p className="text-[15.5px] leading-relaxed text-muted">{block.summary}</p>
                    </div>
                    <dl className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-4">
                      {block.metrics.map(({ value, label }) => (
                        <div key={value} className="flex flex-col gap-1">
                          <dt className="text-[30px] font-normal leading-[1.05] tracking-[-.03em]"><CountUp value={value} lang={lang} /></dt>
                          <dd className="text-[13.5px] leading-snug text-muted">{label}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))
              : item.items.map(({ text }) => (
                  <p key={text} className="-mt-2 text-[15.5px] leading-relaxed text-muted">{text}</p>
                ))}
          </article>
        ))}
      </div>
    </Section>
  );
}
export default Experience;
