import { useEffect, useState } from "react";

// Fica true na primeira vez que o elemento entra na tela, ou se a página já abriu abaixo dele.
function useInView(ref, threshold = 0.4) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || inView) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && entry.boundingClientRect.top >= 0) return;
        setInView(true);
        observer.disconnect();
      },
      { threshold }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, threshold, inView]);

  return inView;
}

export default useInView;
