import { cn } from "../../utils/cn";
import { contentClass, sectionTitleClass } from "./styles";

function Section({ id, title, action, className, children }) {
  return (
    <section id={id} className={cn(contentClass, "reveal scroll-mt-20 pt-[120px]", className)}>
      <div className="mb-10 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className={sectionTitleClass}>{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export default Section;
