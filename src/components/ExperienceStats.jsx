// Cifras de trayectoria. Son estimaciones conservadoras: quedan por debajo de lo
// real a propósito (7 años con dos agencias a la vez, unas 40 marcas atendidas y
// una parte de los videos grabados por el equipo). Se cambian aquí.
const STATS = [
  { value: 7, prefix: "", label: "años produciendo contenido" },
  { value: 40, prefix: "+", label: "marcas atendidas" },
  { value: 10000, prefix: "+", label: "videos producidos" },
];

function formatNumber(value) {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export default function ExperienceStats() {
  return (
    <section className="relative overflow-hidden bg-neutral-950 py-16 text-white md:py-24">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400/[0.06] blur-3xl" />

      <div className="relative mx-auto w-full max-w-7xl px-4">
        <p className="max-w-xl text-lg leading-8 text-neutral-300 md:text-xl">
          Siete años detrás de la cámara, produciendo contenido de forma continua para agencias y marcas.
        </p>

        <dl className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-0 md:mt-14">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex flex-col-reverse sm:px-8 ${index === 0 ? "sm:pl-0" : "sm:border-l sm:border-amber-200/20"}`}
            >
              <dt className="mt-2 text-sm text-neutral-400 md:text-base">{stat.label}</dt>
              <dd className="text-5xl font-semibold tracking-tight text-white md:text-7xl">
                {stat.prefix}{formatNumber(stat.value)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
