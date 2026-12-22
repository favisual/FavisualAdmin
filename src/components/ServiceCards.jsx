import { FaWhatsapp } from "react-icons/fa";
import logo from "../assets/FaVisual.svg";
import { useGallery } from "../context/GalleryContext";
import { buildWhatsAppLink } from "../utils/whatsapp";

const services = [
  {
    id: "continuo",
    theme: "sapphire",
    tag: "Mensual",
    title: "Contenido continuo",
    featured: false,
    description:
      "Para marcas que quieren verse constantes y profesionales todo el mes, sin tener que pensar en la producción.",
    features: [
      "Estrategia y guiones para cada mes",
      "Rodajes planeados con dirección en set",
      "Edición y colorización de cada pieza",
      "Reporte mensual",
    ],
    button: "Agende su sesión",
    message: "Hola, me interesa un plan de contenido continuo para mi marca. ¿Podemos conversar?",
  },
  {
    id: "campanas",
    theme: "champagne",
    tag: "Campaña",
    title: "Lanzamientos y campañas",
    featured: true,
    description:
      "Para el momento en que su marca necesita impacto: una colección, una apertura o un servicio nuevo.",
    features: [
      "Concepto creativo y referentes visuales",
      "Fotografía y video con un mismo criterio",
      "Dirección de modelos y talentos",
      "Piezas listas para publicar y pautar",
    ],
    button: "Agende su sesión",
    message: "Hola, quiero producir un lanzamiento o campaña para mi marca. ¿Podemos conversar?",
  },
  {
    id: "puntual",
    theme: "amethyst",
    tag: "Puntual",
    title: "Proyecto puntual",
    featured: false,
    description:
      "Para quien necesita una pieza o una sesión específica, con la misma dirección y la misma calidad.",
    features: [
      "Una sesión de fotos o un reel",
      "Dirección de arte y luz en set",
      "Retoque y color profesional",
      "Entrega lista para sus redes",
    ],
    button: "Agende su sesión",
    message: "Hola, tengo un proyecto puntual de foto o video y quiero cotizarlo. ¿Podemos conversar?",
  },
];

// Un color por servicio para diferenciarlos, en tonos de joya: zafiro, champán y amatista.
const themes = {
  sapphire: {
    card: "border-[#8FB4DC]/30 bg-[radial-gradient(circle_at_top,rgba(62,111,168,0.42),rgba(12,16,24,0.97)_52%,rgba(10,10,10,0.98))]",
    accent: "from-[#E3EEFA] via-[#A9C7E8] to-[#5F8FC4]",
    label: "text-[#A9C7E8]",
    tag: "border-[#8FB4DC]/35 bg-[#8FB4DC]/10 text-[#C9DDF2]",
    glow: "shadow-[0_30px_90px_rgba(62,111,168,0.24)]",
  },
  champagne: {
    card: "border-[#E8C078]/30 bg-[radial-gradient(circle_at_top,rgba(232,192,120,0.30),rgba(20,16,10,0.97)_50%,rgba(10,10,10,0.98))]",
    accent: "from-[#FFF8EB] via-[#F0D29A] to-[#D9A651]",
    label: "text-[#E8C078]",
    tag: "border-[#E8C078]/35 bg-[#E8C078]/10 text-[#F3DDB3]",
    glow: "shadow-[0_30px_90px_rgba(232,192,120,0.20)]",
  },
  amethyst: {
    card: "border-[#B79AD9]/30 bg-[radial-gradient(circle_at_top,rgba(118,79,163,0.42),rgba(18,13,24,0.97)_52%,rgba(10,10,10,0.98))]",
    accent: "from-[#F1E8FA] via-[#CDB4E8] to-[#9168C0]",
    label: "text-[#CDB4E8]",
    tag: "border-[#B79AD9]/35 bg-[#B79AD9]/10 text-[#E0D0F2]",
    glow: "shadow-[0_30px_90px_rgba(118,79,163,0.24)]",
  },
};

const steps = [
  "Me escribe por WhatsApp y me cuenta qué necesita.",
  "Armamos juntos una propuesta a la medida de su marca.",
  "Planeamos, producimos y entregamos.",
];

function ServiceCard({ service, whatsapp }) {
  const theme = themes[service.theme];
  const href = buildWhatsAppLink(whatsapp, service.message);

  return (
    <article
      className={`relative flex h-full flex-col overflow-hidden rounded-[2rem] border px-6 py-6 text-white ${theme.card} ${theme.glow} ${
        service.featured ? "lg:-translate-y-4 lg:scale-[1.03]" : ""
      }`}
    >
      {service.featured ? (
        <>
          <div className="pointer-events-none absolute -inset-[1px] rounded-[2rem] bg-[linear-gradient(110deg,rgba(255,255,255,0.12)_0%,rgba(255,233,220,0.98)_16%,rgba(232,192,120,0.84)_30%,rgba(255,252,248,0.96)_46%,rgba(251,191,36,0.94)_60%,rgba(232,192,120,0.9)_74%,rgba(255,214,205,0.98)_86%,rgba(255,255,255,0.12)_100%)] bg-[length:220%_220%] animate-[premiumBorder_4.2s_ease-in-out_infinite]" />
          <div className="pointer-events-none absolute inset-[1px] rounded-[calc(2rem-1px)] bg-[linear-gradient(180deg,rgba(9,9,11,0.82),rgba(9,9,11,0.95))]" />
        </>
      ) : null}

      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className={`absolute inset-x-10 top-0 h-24 rounded-full bg-gradient-to-r ${theme.accent} blur-3xl`} />
      </div>

      <div className="relative flex h-full flex-col">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
              <img className="w-9" src={logo} alt="FA Visual" />
            </div>
            <div>
              <p className={`text-[11px] uppercase tracking-[0.35em] ${theme.label}`}>Servicio</p>
              <h3 className="mt-2 text-2xl font-semibold leading-none">{service.title}</h3>
            </div>
          </div>
          <span className={`shrink-0 rounded-full border px-3 py-1 text-[11px] uppercase tracking-[0.3em] ${theme.tag}`}>
            {service.tag}
          </span>
        </div>

        <div className="mt-6 rounded-[1.6rem] border border-white/10 bg-black/25 px-5 py-5 backdrop-blur-sm">
          <p className="text-[11px] uppercase tracking-[0.32em] text-white/45">Propuesta a su medida</p>
          <p className="mt-3 text-sm leading-6 text-white/75">{service.description}</p>
        </div>

        <div className="mt-6 flex-1 rounded-[1.6rem] border border-white/10 bg-black/20 px-5 py-5">
          <p className="text-[11px] uppercase tracking-[0.32em] text-white/45">Incluye</p>
          <ul className="mt-4 space-y-3">
            {service.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-sm text-white/88">
                <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-r ${theme.accent}`} />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className={`group mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r px-6 py-3.5 text-base font-semibold text-neutral-950 transition duration-300 hover:-translate-y-0.5 ${theme.accent}`}
        >
          <FaWhatsapp className="text-xl" aria-hidden="true" />
          <span>{service.button}</span>
        </a>
      </div>
    </article>
  );
}

export default function ServiceCards() {
  const { contact } = useGallery();
  const whatsapp = contact?.whatsapp;

  return (
    <section
      id="servicios"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#0a0a0a_0%,#111111_35%,#0b0b0b_100%)] py-28 text-white"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[8%] top-20 h-56 w-56 rounded-full bg-amber-400/12 blur-3xl" />
        <div className="absolute right-[7%] top-36 h-64 w-64 rounded-full bg-amber-300/10 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.4em] text-white/45">Trabajo a su medida</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">
              Cada marca es distinta, cada propuesta también.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/62">
              No manejo tarifas fijas. Me cuenta qué necesita, cuánto contenido busca y para qué,
              y armamos una propuesta pensada para su marca.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm">
            <p className="text-[11px] uppercase tracking-[0.34em] text-white/45">Cómo funciona</p>
            <ol className="mt-4 space-y-3">
              {steps.map((step, index) => (
                <li key={step} className="flex items-start gap-3 text-sm text-white/70">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/15 text-xs text-white/80">
                    {index + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="-mx-4 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0">
          {services.map((service) => (
            <div key={service.id} className="w-[86%] shrink-0 snap-center sm:w-[60%] lg:w-auto">
              <ServiceCard service={service} whatsapp={whatsapp} />
            </div>
          ))}
        </div>

        <div className="mt-14 overflow-hidden rounded-[2.5rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.07),rgba(255,255,255,0.02),rgba(251,191,36,0.12))] p-7 md:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <h3 className="text-2xl font-semibold md:text-3xl">¿Su proyecto no encaja en ninguno?</h3>
              <p className="mt-3 text-white/65">
                Cuéntemelo igual. Lo armamos desde cero, con el formato y el tiempo que su marca necesita.
              </p>
            </div>
            <a
              href={buildWhatsAppLink(
                whatsapp,
                "Hola, tengo un proyecto distinto y quiero contarle qué necesito.",
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-neutral-950 transition duration-300 hover:-translate-y-0.5 hover:bg-amber-100"
            >
              <FaWhatsapp className="text-lg" aria-hidden="true" />
              Agende su sesión
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
