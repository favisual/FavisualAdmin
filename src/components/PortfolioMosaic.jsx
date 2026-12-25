import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaArrowLeft, FaArrowRight, FaLink, FaPlay, FaWhatsapp } from "react-icons/fa";
import { useGallery } from "../context/GalleryContext";
import SmartImage from "./SmartImage";
import { buildWhatsAppLink } from "../utils/whatsapp";
import { playableVideo } from "../utils/videos";

const COLUMNS = 4;

// Mezcla las categorías pieza por pieza para que moda y medicina
// aparezcan juntas desde la primera fila.
function interleave(groups) {
  const merged = [];
  const longest = Math.max(0, ...groups.map((group) => group.items.length));

  for (let i = 0; i < longest; i += 1) {
    groups.forEach((group) => {
      const item = group.items[i];
      if (item) {
        merged.push({
          ...item,
          categorySlug: group.slug,
          categoryName: group.name,
          categoryCover: group.cover,
        });
      }
    });
  }

  return merged;
}

// Simula cómo el navegador acomoda las piezas (grid denso) y cuenta los huecos
// que quedan, para elegir una combinación de tamaños sin espacios vacíos.
function countHoles(sizes, columns) {
  const rows = [];
  const fits = (r, c, w, h) => {
    if (c + w > columns) return false;
    for (let y = r; y < r + h; y += 1) {
      for (let x = c; x < c + w; x += 1) {
        if (rows[y]?.[x]) return false;
      }
    }
    return true;
  };

  sizes.forEach(({ w, h }) => {
    const width = Math.min(w, columns);
    let placed = false;
    for (let r = 0; !placed; r += 1) {
      for (let c = 0; c < columns && !placed; c += 1) {
        if (fits(r, c, width, h)) {
          for (let y = r; y < r + h; y += 1) {
            rows[y] = rows[y] || Array(columns).fill(false);
            for (let x = c; x < c + width; x += 1) rows[y][x] = true;
          }
          placed = true;
        }
      }
    }
  });

  return rows.reduce((total, row) => total + row.filter((cell) => !cell).length, 0);
}

const SPAN_CLASSES = {
  big: "col-span-2 row-span-2",
  tall: "row-span-2",
  wide: "col-span-2",
};
const SPAN_SIZES = {
  big: { w: 2, h: 2 },
  tall: { w: 1, h: 2 },
  wide: { w: 2, h: 1 },
  one: { w: 1, h: 1 },
};

function buildLayout(count, big, tall, wide) {
  const kinds = Array(count).fill("one");
  const spread = (amount, kind, offset) => {
    for (let i = 0; i < amount; i += 1) {
      const free = kinds.map((_, index) => index).filter((index) => kinds[index] === "one");
      if (!free.length) return;
      const step = Math.max(1, Math.floor(free.length / (amount - i + 1)));
      kinds[free[Math.min(step + offset - 1, free.length - 1)]] = kind;
    }
  };

  for (let i = 0; i < big; i += 1) {
    kinds[Math.min(i === 0 ? 0 : Math.floor((count / big) * i) + 1, count - 1)] = "big";
  }
  spread(tall, "tall", 1);
  spread(wide, "wide", 2);

  return kinds;
}

// Todos los reels son verticales, así que se prefieren las piezas altas (1x2)
// a las anchas, y se elige la combinación que deja el mosaico sin huecos.
function chooseSpans(count) {
  const spans = Array(count).fill("");

  if (count < 3) {
    return spans;
  }

  let best = null;

  for (let big = 0; big <= 3; big += 1) {
    for (let tall = 0; tall <= 5; tall += 1) {
      for (let wide = 0; wide <= 3; wide += 1) {
        if (big + tall + wide > count || (count >= 4 && big === 0)) continue;

        const kinds = buildLayout(count, big, tall, wide);
        const sizes = kinds.map((kind) => SPAN_SIZES[kind]);

        if (countHoles(sizes, COLUMNS) === 0 && countHoles(sizes, 2) === 0) {
          const cost = big * 1.5 + (big > 2 ? 4 : 0) + tall * 0.8 + wide * 4;
          if (!best || cost < best.cost) {
            best = { kinds, cost };
          }
        }
      }
    }
  }

  if (!best) {
    return spans;
  }

  return best.kinds.map((kind) => SPAN_CLASSES[kind] || "");
}

function Tile({ item, index, span, canHover, dimmed, onOpen, onHoverStart, onHoverEnd }) {
  const isVideo = item.type === "video";
  const poster = isVideo ? item.thumbnail || item.categoryCover : item.src;

  return (
    <motion.button
      type="button"
      className={`group relative overflow-hidden rounded-[1.4rem] bg-neutral-950 text-left transition-opacity duration-300 ${
        dimmed ? "opacity-40" : ""
      } ${span}`}
      initial={{ opacity: 0, y: 22, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.5), ease: "easeOut" }}
      onMouseEnter={(event) => canHover && onHoverStart(index, event.currentTarget)}
      onMouseLeave={() => canHover && onHoverEnd()}
      onFocus={(event) => canHover && onHoverStart(index, event.currentTarget)}
      onBlur={() => canHover && onHoverEnd()}
      onClick={() => onOpen(index)}
      aria-label={`${isVideo ? "Ver reel" : "Ver foto"}${item.title ? `: ${item.title}` : ""} (${item.categoryName})`}
    >
      <SmartImage
        src={poster || "/images/portafolio/parallax.jpg"}
        sizes={span.includes("col-span-2") ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 1024px) 320px, 50vw"}
        loading="lazy"
        className="h-full w-full object-cover object-[50%_28%]"
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />

      {isVideo ? (
        <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white backdrop-blur-md">
          <FaPlay className="ml-0.5 text-[11px]" aria-hidden="true" />
        </span>
      ) : null}

      <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-md">
        <p className="text-[10px] uppercase tracking-[0.12em] text-white/60 sm:tracking-[0.3em]">{item.categoryName}</p>
        {item.title ? (
          <p className="mt-1 line-clamp-2 text-sm capitalize tracking-wide text-white">{item.title}</p>
        ) : null}
      </div>
    </motion.button>
  );
}

// Al pasar el cursor, la pieza se abre sobre la cuadrícula con su proporción
// real (los reels son verticales, 9:16) para verse completa y sin recortes.
function HoverPreview({ item, from, target, aspect, onAspect, onOpen, onEnter, onLeave }) {
  const [ready, setReady] = useState(false);
  const isVideo = item.type === "video";
  const poster = isVideo ? item.thumbnail || item.categoryCover : item.src;

  return (
    <motion.div
      className="absolute z-30 cursor-pointer overflow-hidden bg-black shadow-[0_30px_80px_rgba(0,0,0,0.6)] ring-1 ring-amber-200/40"
      initial={{ ...from, borderRadius: 22, opacity: 0.9 }}
      animate={{ ...target, borderRadius: 22, opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onClick={onOpen}
      role="presentation"
      data-testid="hover-preview"
      data-aspect={aspect.toFixed(3)}
    >
      <SmartImage
        src={poster || "/images/portafolio/parallax.jpg"}
        sizes="560px"
        className="absolute inset-0 h-full w-full object-contain"
        onLoad={(event) => {
          if (!isVideo) onAspect(event.currentTarget.naturalWidth / event.currentTarget.naturalHeight);
        }}
      />

      {isVideo ? (
        <video
          src={playableVideo(item.src)}
          muted
          loop
          autoPlay
          playsInline
          preload="auto"
          onLoadedMetadata={(event) => {
            const { videoWidth, videoHeight } = event.currentTarget;
            if (videoWidth && videoHeight) onAspect(videoWidth / videoHeight);
          }}
          onLoadedData={() => setReady(true)}
          style={{ opacity: ready ? 1 : 0 }}
          className="absolute inset-0 h-full w-full object-contain transition-opacity duration-300"
        />
      ) : null}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-4 pt-10">
        <p className="text-[10px] uppercase tracking-[0.3em] text-white/60">{item.categoryName}</p>
        {item.title ? <p className="mt-1 truncate text-sm capitalize text-white">{item.title}</p> : null}
      </div>
    </motion.div>
  );
}

export function Lightbox({ items, index, onClose, onMove, whatsapp, shareUrl }) {
  const item = index === null ? null : items[index];
  const [copiedUrl, setCopiedUrl] = useState("");

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedUrl(shareUrl);
    } catch {
      window.prompt("Copie este enlace:", shareUrl);
    }
  };

  useEffect(() => {
    if (!item) {
      return undefined;
    }

    const onKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onMove(1);
      if (event.key === "ArrowLeft") onMove(-1);
    };
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [item, onClose, onMove]);

  const message = item
    ? `Hola, vi su trabajo de ${item.categoryName} en la web y quiero algo así para mi marca.`
    : "";

  return (
    <AnimatePresence>
      {item ? (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Vista ampliada"
        >
          <div
            className="flex max-h-full w-full max-w-md flex-col items-center gap-4"
            onClick={(event) => event.stopPropagation()}
          >
            {item.type === "video" ? (
              <video
                key={item.id}
                src={playableVideo(item.src)}
                poster={item.thumbnail || undefined}
                className="max-h-[72vh] w-auto max-w-full rounded-2xl shadow-2xl"
                controls
                autoPlay
                playsInline
              />
            ) : (
              <SmartImage
                key={item.id}
                src={item.src}
                widths={[960, 1600]}
                sizes="(min-width: 768px) 800px, 100vw"
                alt={item.title || item.categoryName}
                className="max-h-[72vh] w-auto max-w-full rounded-2xl shadow-2xl"
              />
            )}

            <div className="flex w-full items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/50">
                  {item.categoryName}
                </p>
                {item.title ? (
                  <p className="truncate text-sm capitalize text-white">{item.title}</p>
                ) : null}
              </div>
              <a
                href={buildWhatsAppLink(whatsapp, message)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[linear-gradient(135deg,rgba(255,248,235,0.96),rgba(245,196,108,0.92))] px-5 py-2.5 text-sm font-semibold text-neutral-950 transition hover:-translate-y-0.5"
              >
                <FaWhatsapp aria-hidden="true" />
                Quiero algo así
              </a>
            </div>
            {shareUrl ? (
              <button
                type="button"
                onClick={copyLink}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/20"
              >
                <FaLink aria-hidden="true" />
                <span aria-live="polite">{copiedUrl === shareUrl ? "Enlace copiado" : "Copiar enlace de este video"}</span>
              </button>
            ) : null}
          </div>

          {items.length > 1 ? (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onMove(-1);
                }}
                className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20 md:left-8"
                aria-label="Pieza anterior"
              >
                <FaArrowLeft />
              </button>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onMove(1);
                }}
                className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20 md:right-8"
                aria-label="Pieza siguiente"
              >
                <FaArrowRight />
              </button>
            </>
          ) : null}

          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/20"
          >
            Cerrar
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function PortfolioMosaic() {
  const { categories, homeSettings, contact, loading } = useGallery();
  const [filter, setFilter] = useState("todo");
  const [openIndex, setOpenIndex] = useState(null);
  const [hover, setHover] = useState(null);
  const [aspects, setAspects] = useState({});
  const gridRef = useRef(null);
  const intentTimer = useRef(null);
  const leaveTimer = useRef(null);
  const [canHover] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches,
  );

  const groups = useMemo(
    () => categories.filter((category) => category.items?.length),
    [categories],
  );

  const visibleItems = useMemo(() => {
    if (filter === "todo") {
      return interleave(groups);
    }
    const group = groups.find((category) => category.slug === filter);
    return group ? interleave([group]) : [];
  }, [filter, groups]);

  const spans = useMemo(() => chooseSpans(visibleItems.length), [visibleItems.length]);

  const move = useCallback(
    (step) => {
      setOpenIndex((current) =>
        current === null ? current : (current + step + visibleItems.length) % visibleItems.length,
      );
    },
    [visibleItems.length],
  );
  const close = useCallback(() => setOpenIndex(null), []);

  const clearTimers = useCallback(() => {
    window.clearTimeout(intentTimer.current);
    window.clearTimeout(leaveTimer.current);
  }, []);

  const hoverEnd = useCallback(() => {
    window.clearTimeout(intentTimer.current);
    window.clearTimeout(leaveTimer.current);
    leaveTimer.current = window.setTimeout(() => setHover(null), 140);
  }, []);

  const hoverStart = useCallback(
    (index, element) => {
      window.clearTimeout(leaveTimer.current);
      window.clearTimeout(intentTimer.current);
      intentTimer.current = window.setTimeout(
        () => {
          const grid = gridRef.current;
          if (!grid || !element?.isConnected) return;
          setHover({
            index,
            tile: element.getBoundingClientRect(),
            grid: grid.getBoundingClientRect(),
          });
        },
        hover ? 90 : 180,
      );
    },
    [hover],
  );

  const keepHover = useCallback(() => {
    window.clearTimeout(leaveTimer.current);
    window.clearTimeout(intentTimer.current);
  }, []);

  useEffect(() => {
    setOpenIndex(null);
    setHover(null);
    clearTimers();
  }, [filter, clearTimers]);

  useEffect(() => {
    if (!hover) return undefined;
    const reset = () => setHover(null);
    window.addEventListener("scroll", reset, { passive: true });
    window.addEventListener("resize", reset);
    return () => {
      window.removeEventListener("scroll", reset);
      window.removeEventListener("resize", reset);
    };
  }, [hover]);

  useEffect(() => clearTimers, [clearTimers]);

  const hoverItem = hover ? visibleItems[hover.index] : null;
  const hoverAspect = hoverItem ? aspects[hoverItem.id] || (hoverItem.type === "video" ? 9 / 16 : 4 / 5) : 9 / 16;

  // Tamaño y posición de la pieza abierta, relativos a la cuadrícula.
  const hoverBox = useMemo(() => {
    if (!hover || !hoverItem) return null;
    const maxH = Math.min(window.innerHeight * 0.84, 780);
    const maxW = Math.min(hover.grid.width * 0.5, 560);
    let height = maxH;
    let width = height * hoverAspect;
    if (width > maxW) {
      width = maxW;
      height = width / hoverAspect;
    }
    const centerX = hover.tile.left + hover.tile.width / 2 - hover.grid.left;
    const centerY = hover.tile.top + hover.tile.height / 2 - hover.grid.top;
    const left = Math.min(Math.max(centerX - width / 2, 0), Math.max(0, hover.grid.width - width));
    const viewTop = -hover.grid.top + 16;
    const viewBottom = window.innerHeight - hover.grid.top - 16;
    const top = Math.min(Math.max(centerY - height / 2, viewTop), Math.max(viewTop, viewBottom - height));
    return {
      from: {
        left: hover.tile.left - hover.grid.left,
        top: hover.tile.top - hover.grid.top,
        width: hover.tile.width,
        height: hover.tile.height,
      },
      target: { left, top, width, height },
    };
  }, [hover, hoverItem, hoverAspect]);

  const title = homeSettings?.categories?.title?.trim() || "Mi trabajo";

  if (!loading && groups.length === 0) {
    return null;
  }

  return (
    <section id="portafolio" className="bg-neutral-900">
      <div className="mx-auto w-full max-w-7xl px-4 py-24 md:py-28">
        <div className="mb-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.35em] text-neutral-500">Portafolio</p>
            <h2 className="max-w-2xl text-3xl font-semibold text-white md:text-5xl">{title}</h2>
            <p className="mt-4 max-w-xl text-neutral-400">
              {canHover
                ? "Reels y fotografía de marcas reales. Pase el cursor sobre un reel para verlo en movimiento y en su formato real, o haga clic para verlo en pantalla completa."
                : "Reels y fotografía de marcas reales. Toque cualquier pieza para verla completa."}
            </p>
          </div>

          {groups.length > 1 ? (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar portafolio">
              {[{ slug: "todo", name: "Todo" }, ...groups].map((option) => {
                const active = filter === option.slug;
                return (
                  <button
                    key={option.slug}
                    type="button"
                    onClick={() => setFilter(option.slug)}
                    aria-pressed={active}
                    className={`rounded-full border px-4 py-2 text-sm transition duration-300 md:px-5 md:py-2.5 ${
                      active
                        ? "border-white bg-white font-semibold text-neutral-950"
                        : "border-white/10 bg-white/5 text-white hover:bg-white/10"
                    }`}
                  >
                    {option.name}
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        {loading ? (
          <div className="grid auto-rows-[240px] grid-cols-2 gap-3 sm:auto-rows-[300px] md:gap-4 lg:auto-rows-[380px] lg:grid-cols-4">
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} className="animate-pulse rounded-[1.4rem] bg-white/5" />
            ))}
          </div>
        ) : (
          <div
            key={filter}
            ref={gridRef}
            className="relative grid auto-rows-[240px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[300px] md:gap-4 lg:auto-rows-[380px] lg:grid-cols-4"
          >
            {visibleItems.map((item, index) => (
              <Tile
                key={item.id}
                item={item}
                index={index}
                span={spans[index]}
                canHover={canHover}
                dimmed={Boolean(hover) && hover.index !== index}
                onOpen={setOpenIndex}
                onHoverStart={hoverStart}
                onHoverEnd={hoverEnd}
              />
            ))}

            <AnimatePresence>
              {hoverItem && hoverBox ? (
                <HoverPreview
                  key={hoverItem.id}
                  item={hoverItem}
                  from={hoverBox.from}
                  target={hoverBox.target}
                  aspect={hoverAspect}
                  onAspect={(value) =>
                    setAspects((current) =>
                      Math.abs((current[hoverItem.id] || 0) - value) < 0.001
                        ? current
                        : { ...current, [hoverItem.id]: value },
                    )
                  }
                  onOpen={() => setOpenIndex(hover.index)}
                  onEnter={keepHover}
                  onLeave={hoverEnd}
                />
              ) : null}
            </AnimatePresence>
          </div>
        )}
      </div>

      <Lightbox
        items={visibleItems}
        index={openIndex}
        onClose={close}
        onMove={move}
        whatsapp={contact?.whatsapp}
      />
    </section>
  );
}

export default PortfolioMosaic;
