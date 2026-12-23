import { useParams, useSearchParams } from "react-router-dom";
import { useCallback, useEffect, useMemo, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { findCategoryBySlug } from "../data/galleryStore";
import { Lightbox } from "../components/PortfolioMosaic";
import SmartImage from "../components/SmartImage";
import { buildWhatsAppLink } from "../utils/whatsapp";
import { usePageMeta } from "../utils/usePageMeta";
import { useGallery } from "../context/GalleryContext";

// Ícono de Play en SVG para superponer sobre los thumbnails de video
const PlayIcon = () => (
    <svg className="absolute w-12 h-12 text-white/80 drop-shadow-md" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm14.024-.983a1.125 1.125 0 010 1.966l-5.603 3.113A1.125 1.125 0 019 15.113V8.887c0-.857.921-1.4 1.671-.983l5.603 3.113z" clipRule="evenodd" />
    </svg>
);

const ITEMS_PER_PAGE = 12;

// Textos propios de cada categoría. Las que no están aquí usan el nombre y la
// descripción que se escriben en el panel.
const CATEGORY_COPY = {
    m: {
        headline: "Que sus pacientes conozcan su trabajo antes de la consulta",
        intro: "Videos para médicos, clínicas y marcas de estética en Medellín. Me encargo de la idea, la grabación y la edición; usted recibe todo listo para publicar.",
        message: "Hola, vi sus videos de medicina y estética y quiero contarle mi proyecto.",
        closing: "¿Hablamos de los videos de su consultorio?",
    },
};

// Identificador corto y legible para compartir una sola pieza: dr-juan-pablo-8ed3
function itemKey(item) {
    const slug = (item.title || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
    return [slug, String(item.id).slice(0, 4)].filter(Boolean).join("-");
}

function WhatsAppButton({ href, children }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-[linear-gradient(135deg,rgba(255,248,235,0.96),rgba(245,196,108,0.92))] px-7 py-3.5 text-base font-semibold text-neutral-950 transition hover:-translate-y-0.5"
        >
            <FaWhatsapp className="text-xl" aria-hidden="true" />
            {children}
        </a>
    );
}

function buildVisiblePages(totalPages, currentPage) {
    if (totalPages <= 5) {
        return Array.from({ length: totalPages }, (_, index) => index + 1);
    }

    if (currentPage <= 3) {
        return [1, 2, 3, 4, totalPages];
    }

    if (currentPage >= totalPages - 2) {
        return [1, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    }

    return [1, currentPage - 1, currentPage, currentPage + 1, totalPages];
}


function CategoryGallery() {
    const { categorySlug } = useParams();
    const { categories, contact, loading } = useGallery();
    const category = findCategoryBySlug(categories, categorySlug);
    const name = category?.name || "Portafolio";
    usePageMeta({
        title: `${name}: video y fotografía en Medellín | FA Visual`,
        description: category?.description || "Video y fotografía para marcas en Medellín. Vea el portafolio de FA Visual.",
        path: `/categories/${categorySlug}`,
        noindex: !loading && !category,
    });
    const mediaItems = useMemo(
        () => (category?.items || []).map((item) => ({
            ...item,
            categoryName: category.name,
            categoryCover: category.cover,
        })),
        [category]
    );
    const copy = CATEGORY_COPY[categorySlug];
    const whatsappLink = buildWhatsAppLink(
        contact?.whatsapp,
        copy?.message || `Hola, vi su trabajo de ${name} en la web y quiero contarle mi proyecto.`
    );
    const [currentPage, setCurrentPage] = useState(1);

    // La pieza abierta vive en la dirección (?video=...), así cada una se puede compartir.
    const [searchParams, setSearchParams] = useSearchParams();
    const openKey = searchParams.get("video");
    const foundIndex = openKey ? mediaItems.findIndex((item) => itemKey(item) === openKey) : -1;
    const openIndex = foundIndex === -1 ? null : foundIndex;
    const shareUrl = openIndex === null
        ? ""
        : `${window.location.origin}/categories/${categorySlug}?video=${openKey}`;

    const totalPages = Math.max(1, Math.ceil(mediaItems.length / ITEMS_PER_PAGE));
    const pageItems = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        return mediaItems.slice(startIndex, startIndex + ITEMS_PER_PAGE);
    }, [currentPage, mediaItems]);
    const visiblePages = useMemo(
        () => buildVisiblePages(totalPages, currentPage),
        [currentPage, totalPages]
    );

    useEffect(() => {
        setCurrentPage(1);
    }, [categorySlug]);

    useEffect(() => {
        if (currentPage > totalPages) {
            setCurrentPage(totalPages);
        }
    }, [currentPage, totalPages]);

    const openItem = (item) => setSearchParams({ video: itemKey(item) });

    const closeModal = useCallback(() => {
        setSearchParams({}, { replace: true });
    }, [setSearchParams]);

    const moveModal = useCallback((step) => {
        if (openIndex === null) return;
        const next = (openIndex + step + mediaItems.length) % mediaItems.length;
        setSearchParams({ video: itemKey(mediaItems[next]) }, { replace: true });
    }, [mediaItems, openIndex, setSearchParams]);

    return (
        <>
            <div>
                <header className="mx-auto mb-12 max-w-3xl px-4 text-center">
                    {copy ? (
                        <p className="mb-4 text-xs uppercase tracking-[0.25em] text-amber-200/80">{name}</p>
                    ) : null}
                    <h1 className="text-balance text-3xl font-semibold leading-tight text-white md:text-5xl">
                        {copy?.headline || category?.name || (loading ? "Portafolio" : "Categoría no encontrada")}
                    </h1>
                    {copy || category?.description ? (
                        <p className="mx-auto mt-5 max-w-2xl text-pretty text-neutral-300 md:text-lg">
                            {copy?.intro || category.description}
                        </p>
                    ) : null}
                    {category ? (
                        <div className="mt-7">
                            <WhatsAppButton href={whatsappLink}>Escríbame por WhatsApp</WhatsAppButton>
                        </div>
                    ) : null}
                </header>
                {loading ? (
                    <p className="text-center text-neutral-400">Cargando galería...</p>
                ) : null}
                {!loading && !category ? (
                    <p className="text-center text-neutral-400">Esta categoría todavía no existe.</p>
                ) : null}
                {!loading && category && mediaItems.length === 0 ? (
                    <p className="text-center text-neutral-400 mb-8">Todavía no hay fotos o videos cargados aquí.</p>
                ) : null}
                {!loading && totalPages > 1 ? (
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 px-4">
                        <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-neutral-300">
                            <span className="text-white font-medium">
                                Página {currentPage}
                            </span>
                            <span className="text-neutral-500">/</span>
                            <span>{totalPages}</span>
                            <span className="hidden sm:inline text-neutral-500">•</span>
                            <span>
                                {mediaItems.length} elementos
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                                disabled={currentPage === 1}
                                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed hover:bg-white/10"
                            >
                                Anterior
                            </button>
                            <button
                                type="button"
                                onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                                disabled={currentPage === totalPages}
                                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed hover:bg-white/10"
                            >
                                Siguiente
                            </button>
                        </div>
                    </div>
                ) : null}
                {/* Filas centradas: si la última no se llena, no quedan huecos a un lado. */}
                <div className="flex flex-wrap justify-center gap-3 md:gap-4 [--cols:2] sm:[--cols:3] md:[--cols:4] xl:[--cols:5] [--gap:0.75rem] md:[--gap:1rem]">
                    {pageItems.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => openItem(item)}
                            aria-label={`${item.type === "video" ? "Ver video" : "Ver foto"}${item.title ? `: ${item.title}` : ""}`}
                            className="group relative aspect-[9/16] w-[calc((100%-(var(--cols)-1)*var(--gap))/var(--cols)-0.5px)] overflow-hidden rounded-2xl bg-neutral-950 text-left"
                        >
                            <SmartImage
                                src={(item.type === "video" ? item.thumbnail || item.categoryCover : item.src) || "/images/portafolio/parallax.jpg"}
                                alt=""
                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                sizes="(min-width: 1280px) 18vw, (min-width: 768px) 22vw, 45vw"
                                loading="lazy"
                            />
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                            {item.type === "video" ? (
                                <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                                    <PlayIcon />
                                </span>
                            ) : null}
                            {item.title ? (
                                <span className="absolute inset-x-3 bottom-3 block text-sm font-medium leading-snug text-white first-letter:uppercase md:text-base">
                                    {item.title}
                                </span>
                            ) : null}
                        </button>
                    ))}
                </div>
                {!loading && totalPages > 1 ? (
                    <div className="flex flex-wrap items-center justify-center gap-3 mt-10 px-4">
                        {visiblePages.map((pageNumber, index) => {
                            const previousPage = visiblePages[index - 1];
                            const showDivider = previousPage && pageNumber - previousPage > 1;

                            return (
                                <div key={pageNumber} className="contents">
                                    {showDivider ? (
                                        <span className="text-neutral-500 px-1">...</span>
                                    ) : null}
                                    <button
                                        type="button"
                                        onClick={() => setCurrentPage(pageNumber)}
                                        className={`min-w-11 rounded-full px-4 py-2 text-sm transition-all ${
                                            currentPage === pageNumber
                                                ? "bg-white text-neutral-950 font-semibold shadow-lg"
                                                : "border border-white/10 bg-white/5 text-white hover:bg-white/10"
                                        }`}
                                    >
                                        {pageNumber}
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                ) : null}
                {category ? (
                    <section className="mx-auto mb-8 mt-16 max-w-2xl px-4 text-center">
                        <h2 className="mb-6 text-balance text-2xl font-semibold text-white md:text-3xl">
                            {copy?.closing || "¿Hablamos de su proyecto?"}
                        </h2>
                        <WhatsAppButton href={whatsappLink}>Escríbame por WhatsApp</WhatsAppButton>
                    </section>
                ) : null}
            </div>

            <Lightbox
                items={mediaItems}
                index={openIndex}
                onClose={closeModal}
                onMove={moveModal}
                whatsapp={contact?.whatsapp}
                shareUrl={shareUrl}
            />
        </>
    );
}

export default CategoryGallery;
