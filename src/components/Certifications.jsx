import { useLanguage } from "../hooks/useLanguage";
import Section from "./ui/Section";
import { linkClass, monoMetaClass } from "./ui/styles";

const certificates = [
  { title: { pt: "Bootcamp de Aprendizado de Máquina", en: "Machine Learning Bootcamp" }, provider: "LAMIA" },
  { title: "Machine Learning with Python", provider: "freeCodeCamp", href: "https://www.freecodecamp.org/certification/fccdfba9584-cb95-4efa-8072-dc4ac32eb2b6/machine-learning-with-python-v7" },
  { title: "Python Essentials 2", provider: "Cisco Networking Academy", href: "https://www.credly.com/badges/dcec3e6c-c9a8-467e-9d69-d54904df97fb/linked_in_profile" },
  { title: "Python Essentials 1", provider: "Cisco Networking Academy", href: "https://www.credly.com/badges/087b5de7-6835-4f8e-9863-f39217dbec37/linked_in_profile" },
];

function Certifications() {
  const { lang } = useLanguage();
  return (
    <Section id="certificados" title={lang === "pt" ? "Certificados" : "Certificates"}>
      <div>
        {certificates.map(({ title, provider, href }) => (
          <div key={provider + (title.pt ?? title)} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-line py-[18px]">
            <div className="flex flex-col gap-1">
              <h3 className="text-[17px] font-semibold">{typeof title === "string" ? title : title[lang]}</h3>
              <span className={monoMetaClass}>{provider}</span>
            </div>
            {href ? (
              <a href={href} target="_blank" rel="noreferrer" className={`${linkClass} py-2.5`}>
                {lang === "pt" ? "ver ↗" : "view ↗"}
              </a>
            ) : null}
          </div>
        ))}
      </div>
    </Section>
  );
}

export default Certifications;
