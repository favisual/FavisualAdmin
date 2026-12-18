import { useGallery } from "../context/GalleryContext";

function getLogoLabel(url, index) {
  if (!url) {
    return `Marca ${index + 1}`;
  }

  try {
    const parsedUrl = new URL(url, "https://example.com");
    const fileName = parsedUrl.pathname.split("/").filter(Boolean).pop() || "";
    const baseName = fileName.replace(/\.[^.]+$/, "");
    const readableName = decodeURIComponent(baseName)
      .replace(/[-_]+/g, " ")
      .replace(/^\d+\s*/, "")
      .replace(/^logo\s+/i, "")
      .replace(/\s+/g, " ")
      .trim();

    // Las capturas de pantalla no traen el nombre de la marca: mejor un texto neutro.
    if (!readableName || /captura de pantalla|screenshot/i.test(readableName)) {
      return "Marca cliente de FA Visual";
    }

    return `Logo de ${readableName.replace(/\b\p{L}/gu, (letter) => letter.toUpperCase())}`;
  } catch {
    return `Marca ${index + 1}`;
  }
}

const MIN_ITEMS_PER_HALF = 20;

// Repite los logos hasta llenar el ancho y deja la lista lista para un bucle continuo.
function buildHalf(logos, offset = 0) {
  const rotated = logos.map((_, i) => logos[(i + offset) % logos.length]);
  const half = [];
  while (half.length < MIN_ITEMS_PER_HALF) {
    half.push(...rotated);
  }
  return half;
}

function MarqueeRow({ logos, reverse = false, offset = 0, label }) {
  const half = buildHalf(logos, offset);
  const duration = Math.max(40, half.length * 4);

  return (
    <div className="brand-marquee relative overflow-hidden" aria-label={label}>
      <div
        className={`brand-marquee-track flex w-max items-center ${reverse ? "brand-marquee-reverse" : ""}`}
        style={{ animationDuration: `${duration}s` }}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center gap-8 pr-8 md:gap-12 md:pr-12" aria-hidden={copy === 1}>
            {half.map((logo, index) => (
              <div
                key={`${copy}-${index}`}
                className="brand-logo group flex h-14 w-14 shrink-0 items-center justify-center rounded-full md:h-16 md:w-16"
              >
                <img
                  src={logo}
                  alt={copy === 0 ? getLogoLabel(logo, index) : ""}
                  className="h-full w-full rounded-full object-cover"
                  loading="lazy"
                  draggable="false"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function BrandLogosSection() {
  const { homeSettings } = useGallery();
  const brandLogos = homeSettings?.brandLogos;
  const logos = Array.isArray(brandLogos?.logos) ? brandLogos.logos.filter(Boolean) : [];

  if (!logos.length) {
    return null;
  }

  const title = brandLogos?.title || "Marcas con las que he trabajado";

  return (
    <section className="relative overflow-hidden bg-neutral-950 py-16 text-white md:py-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-48 w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400/[0.07] blur-3xl" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-200/25 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-amber-200/25 to-transparent" />

      <div className="relative mx-auto mb-10 w-full max-w-7xl px-4 md:mb-12">
        <h2 className="max-w-xl text-2xl font-semibold leading-tight md:text-4xl">{title}</h2>
      </div>

      <div className="brand-marquee-mask relative space-y-6 md:space-y-8">
        <MarqueeRow logos={logos} label="Marcas" />
        <MarqueeRow logos={logos} reverse offset={Math.floor(logos.length / 2)} label="Marcas" />
      </div>
    </section>
  );
}
