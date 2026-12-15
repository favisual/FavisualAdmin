import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { FaArrowLeft, FaArrowRight, FaPlay, FaWhatsapp } from "react-icons/fa";
import { useGallery } from "../context/GalleryContext";
import { buildWhatsAppLink } from "../utils/whatsapp";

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

// Elige cuántas piezas grandes (2x2) y anchas (2x1) hacen falta para que la
// última fila del mosaico quede completa sin importar cuántas piezas haya.
function chooseSpans(count) {
  const spans = Array(count).fill("");

  if (count < 3) {
    return spans;
  }

  let best = null;

  for (let big = 0; big <= 3; big += 1) {
    for (let wide = 0; wide <= 4; wide += 1) {
      const cells = count + big * 3 + wide;
      const needsBig = count >= 4 && big === 0;

      if (cells % COLUMNS === 0 && !needsBig && big + wide <= count) {
        const cost = big * 1.5 + wide;
        if (!best || cost < best.cost) {
          best = { big, wide, cost };
        }
      }
    }
  }

  if (!best) {
    return spans;
  }

  const taken = new Set();
  const bigIndexes = Array.from({ length: best.big }, (_, i) =>
    i === 0 ? 0 : Math.floor((count / best.big) * i) + 1,
  );

  bigIndexes.forEach((index) => {
    const safe = Math.min(index, count - 1);
    spans[safe] = "col-span-2 row-span-2";
    taken.add(safe);
  });

  const free = spans.map((_, index) => index).filter((index) => !taken.has(index));
  const step = Math.max(1, Math.floor(free.length / (best.wide + 1)));

  for (let i = 1; i <= best.wide; i += 1) {
    const index = free[Math.min(i * step, free.length - 1)];
    if (index !== undefined && !spans[index]) {
      spans[index] = "col-span-2";
    }
  }

  return spans;
}

function Tile({ item, index, span, canHover, onOpen }) {
  const [hovered, setHovered] = useState(false);
  const isVideo = item.type === "video";
  const poster = isVideo ? item.thumbnail || item.categoryCover : item.src;

  return (
    <motion.button
      type="button"
      className={`group relative overflow-hidden rounded-[1.4rem] bg-neutral-950 text-left ${span}`}
      initial={{ opacity: 0, y: 22, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.5), ease: "easeOut" }}
      onMouseEnter={() => canHover && setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => canHover && setHovered(true)}
      onBlur={() => setHovered(false)}
      onClick={() => onOpen(index)}
      aria-label={`${isVideo ? "Ver reel" : "Ver foto"}${item.title ? `: ${item.title}` : ""} (${item.categoryName})`}
    >
      <img
        src={poster || "/images/Otras.jpg"}
        alt=""
        loading="lazy"
        className="h-full w-full object-cover object-[50%_28%] transition-transform duration-700 group-hover:scale-105"
      />

      {isVideo && hovered ? (
        <motion.video
          src={item.src}
          muted
          loop
          autoPlay
          playsInline
          preload="auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : null}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

      {isVideo ? (
        <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white backdrop-blur-md">
          <FaPlay className="ml-0.5 text-[11px]" aria-hidden="true" />
        </span>
      ) : null}

      <div className="absolute inset-x-3 bottom-3 translate-y-1 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 opacity-0 backdrop-blur-md transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 max-md:translate-y-0 max-md:opacity-100">
        <p className="text-[10px] uppercase tracking-[0.3em] text-white/60">{item.categoryName}</p>
        {item.title ? (
          <p className="mt-1 truncate text-sm capitalize tracking-wide text-white">{item.title}</p>
        ) : null}
      </div>
    </motion.button>
  );
}

function Lightbox({ items, index, onClose, onMove, whatsapp }) {
  const item = index === null ? null : items[index];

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
    ? `Hola, vi tu trabajo de ${item.categoryName} en la web y quiero algo así para mi marca.`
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
                src={item.src}
                poster={item.thumbnail || undefined}
                className="max-h-[72vh] w-auto max-w-full rounded-2xl shadow-2xl"
                controls
                autoPlay
                playsInline
              />
            ) : (
              <img
                key={item.id}
                src={item.src}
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

  useEffect(() => {
    setOpenIndex(null);
  }, [filter]);

  const activeGroup = groups.find((category) => category.slug === filter);
  const title = homeSettings?.categories?.title?.trim() || "Mi Trabajo";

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
                ? "Reels y fotografía de marcas reales. Pasa el cursor sobre un reel para verlo en movimiento o haz clic en cualquier pieza para verla completa."
                : "Reels y fotografía de marcas reales. Toca cualquier pieza para verla completa."}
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
            className="grid auto-rows-[240px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[300px] md:gap-4 lg:auto-rows-[380px] lg:grid-cols-4"
          >
            {visibleItems.map((item, index) => (
              <Tile
                key={item.id}
                item={item}
                index={index}
                span={spans[index]}
                canHover={canHover}
                onOpen={setOpenIndex}
              />
            ))}
          </div>
        )}

        {!loading ? (
          <div className="mt-8 flex justify-end">
            <NavLink
              to={activeGroup ? `/categories/${activeGroup.slug}` : "/categories"}
              className="text-sm tracking-wide text-neutral-400 transition hover:text-white"
            >
              {activeGroup ? `Ver toda la galería de ${activeGroup.name}` : "Ver todas las categorías"} →
            </NavLink>
          </div>
        ) : null}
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
