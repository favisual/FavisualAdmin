import { useEffect, useRef, useState } from "react";

// Cifras de trayectoria. Son estimaciones conservadoras: quedan por debajo de lo
// real a propósito (7 años con dos agencias a la vez, unas 40 marcas atendidas y
// una parte de los videos grabados por el equipo). Se cambian aquí.
const STATS = [
  { value: 7, prefix: "", label: "años produciendo contenido" },
  { value: 40, prefix: "+", label: "marcas atendidas" },
  { value: 10000, prefix: "+", label: "videos producidos" },
];

const DURATION = 1800;

function formatNumber(value) {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

const easeOut = (t) => 1 - Math.pow(1 - t, 4);

// Cuenta de 0 al valor final cuando el bloque entra en pantalla (una sola vez).
function useCountUp(targets) {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let observer = null;

    const run = () => {
      if (reduced) {
        setProgress(1);
        return;
      }
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / DURATION);
        setProgress(easeOut(t));
        if (t < 1) frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);
    };

    if (typeof IntersectionObserver === "undefined") {
      setProgress(1);
      return undefined;
    }

    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(element);

    return () => {
      observer?.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return { ref, values: targets.map((target) => target * progress) };
}

export default function ExperienceStats() {
  const { ref, values } = useCountUp(STATS.map((stat) => stat.value));

  return (
    <section className="relative overflow-hidden bg-neutral-950 py-16 text-white md:py-24">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400/[0.06] blur-3xl" />

      <div className="relative mx-auto w-full max-w-7xl px-4">
        <p className="max-w-xl text-lg leading-8 text-neutral-300 md:text-xl">
          Siete años detrás de la cámara, produciendo contenido de forma continua para agencias y marcas.
        </p>

        <dl ref={ref} className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-0 md:mt-14">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex flex-col-reverse sm:px-8 ${index === 0 ? "sm:pl-0" : "sm:border-l sm:border-amber-200/20"}`}
            >
              <dt className="mt-2 text-sm text-neutral-400 md:text-base">{stat.label}</dt>
              <dd className="text-5xl font-semibold tracking-tight text-white md:text-7xl">
                <span aria-label={`${stat.prefix}${formatNumber(stat.value)}`}>
                  {stat.prefix}
                  {formatNumber(values[index])}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
