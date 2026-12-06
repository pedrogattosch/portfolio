import { useEffect, useRef, useState } from "react";
import useInView from "../../hooks/useInView";
import { prefersReducedMotion } from "../../utils/motion";

const DURATION = 1200;

// Separa "+3.300" em prefixo, número e sufixo, respeitando a pontuação de cada idioma.
function parseMetric(value, lang) {
  const match = value.match(/[\d.,]+/);
  if (!match) return null;
  const raw = match[0];
  const decimalMark = lang === "pt" ? "," : ".";
  const groupMark = lang === "pt" ? "." : ",";
  const [, fraction = ""] = raw.split(decimalMark);
  return {
    prefix: value.slice(0, match.index),
    suffix: value.slice(match.index + raw.length),
    number: Number(raw.split(groupMark).join("").replace(decimalMark, ".")),
    format: new Intl.NumberFormat(lang === "pt" ? "pt-BR" : "en-US", {
      minimumFractionDigits: fraction.length,
      maximumFractionDigits: fraction.length,
    }),
  };
}

function CountUp({ value, lang }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  const metric = parseMetric(value, lang);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) {
      setProgress(1);
      return;
    }
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / DURATION);
      setProgress(1 - Math.pow(1 - t, 3));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView]);

  if (!metric) return value;
  const shown = progress === 1 ? value : `${metric.prefix}${metric.format.format(metric.number * progress)}${metric.suffix}`;

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden="true">{shown}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}

export default CountUp;
