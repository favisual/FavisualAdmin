import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { useGallery } from "../context/GalleryContext";
import { buildWhatsAppLink } from "../utils/whatsapp";
import { useHeroVideo } from "../utils/useHeroVideo";
import { HeroVideo, SoundButton } from "./HeroVideo";

const HERO_WHATSAPP_MESSAGE =
    "Hola, vi su trabajo en la web y quiero agendar una sesión de contenido para mi marca.";

const HEADLINE = "Contenido que se ve como lo que su marca vale";
const OLD_HEADLINE = "Agende su sesión de contenido";

function scrollToPortfolio(event) {
    const target = document.getElementById("portafolio");
    if (!target) {
        return;
    }
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Hero() {
    const { homeSettings, contact, loading } = useGallery();
    const heroVideo = useHeroVideo();
    const whatsappHref = buildWhatsAppLink(contact?.whatsapp, HERO_WHATSAPP_MESSAGE);
    const hero = homeSettings?.hero;
    const images = hero?.images?.length ? hero.images : [hero?.image].filter(Boolean);
    const [index, setIndex] = useState(0);
    const mediaType = hero?.mediaType === "video"
        ? "video"
        : hero?.mediaType === "image"
            ? "image"
            : "sequence";
    const activeImage = mediaType === "sequence"
        ? images[index] || hero?.image
        : hero?.image || images[0];

    useEffect(() => {
        if (mediaType !== "sequence" || images.length <= 1) {
            return undefined;
        }

        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % images.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [images, mediaType]);

    useEffect(() => {
        setIndex(0);
    }, [mediaType, hero?.image, hero?.video, images.length]);

    // El título del panel /admin tiene prioridad, salvo que siga siendo el anterior.
    const savedTitle = hero?.title?.trim();
    const headline = savedTitle && savedTitle !== OLD_HEADLINE ? savedTitle : HEADLINE;
    const secondaryCtaLabel = hero?.secondaryCtaLabel?.trim();

    return (
        <>
            <div className="relative h-screen overflow-hidden -mt-36 lg:-mt-34">
                {heroVideo.active ? (
                    <HeroVideo
                        videoRef={heroVideo.videoRef}
                        wide={heroVideo.wide}
                        muted={heroVideo.muted}
                        onError={heroVideo.onError}
                    />
                ) : !loading && mediaType === "video" && hero?.video ? (
                    <video
                        key={hero.video}
                        src={hero.video}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="absolute top-0 left-0 w-full h-full object-cover object-center"
                    />
                ) : !loading && activeImage ? (
                    <AnimatePresence mode="wait">
                        <motion.img
                            key={activeImage}
                            src={activeImage}
                            alt={hero?.title || "Hero"}
                            initial={{ scale: 1.2, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ duration: 0.8 }}
                            className="absolute top-0 left-0 w-full h-full object-cover object-top "
                        />
                    </AnimatePresence>
                ) : (
                    <div className="absolute inset-0 bg-neutral-950" />
                )}
                <div
                    className={`absolute inset-0 ${heroVideo.wide
                        ? "bg-[linear-gradient(90deg,rgba(18,18,18,0.72)_0%,rgba(18,18,18,0.50)_42%,rgba(18,18,18,0.05)_66%),linear-gradient(180deg,rgba(18,18,18,0.35)_0%,transparent_22%)]"
                        : "bg-[linear-gradient(180deg,rgba(18,18,18,0.20)_0%,rgba(18,18,18,0.50)_45%,rgba(18,18,18,0.70)_100%)]"}`}
                />

                <div className={`absolute inset-0 ml-auto flex w-11/12 ${heroVideo.wide ? "items-center justify-start [@media(max-height:500px)]:items-end [@media(max-height:500px)]:py-2" : "items-end justify-center"} py-24 text-white sm:py-28 lg:w-11/12 lg:py-36`}>
                    <div className="grid w-full max-w-sm gap-4 [@media(max-height:500px)]:gap-2.5 sm:max-w-lg lg:w-2/5 lg:max-w-none">
                        {!loading ? (
                            <>
                                <motion.h1
                                    className="text-balance text-3xl leading-tight sm:text-4xl lg:text-5xl [@media(max-height:500px)]:text-2xl"
                                    initial={{ opacity: 0, y: 18 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.7, ease: "easeOut" }}
                                >
                                    {headline}
                                </motion.h1>
                                <p className="max-w-md pr-5 text-sm leading-6 text-white sm:pr-0 sm:text-base">
                                    Dirección audiovisual y fotografía para marcas de moda y
                                    medicina estética en Medellín.
                                </p>
                                <div className="flex flex-wrap items-center gap-3">
                                    <a
                                        href={whatsappHref}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="group relative inline-flex w-fit items-center gap-2.5 self-start overflow-hidden rounded-full border border-amber-200/40 bg-[linear-gradient(135deg,rgba(255,248,235,0.96),rgba(245,196,108,0.92))] px-6 py-2.5 text-base font-semibold text-neutral-950 shadow-[0_18px_45px_rgba(191,134,37,0.28)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_55px_rgba(191,134,37,0.36)] sm:gap-3 sm:px-8 sm:py-3 sm:text-xl"
                                    >
                                        <span className="absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.45),transparent)] translate-x-[-120%] transition duration-700 group-hover:translate-x-[120%]" />
                                        <FaWhatsapp className="relative text-xl sm:text-2xl" aria-hidden="true" />
                                        <span className="relative">Agende su sesión</span>
                                    </a>
                                    <a
                                        href="#portafolio"
                                        onClick={scrollToPortfolio}
                                        className="inline-flex w-fit items-center gap-2 self-start rounded-full border border-white/20 bg-black/20 px-6 py-2.5 text-base font-semibold text-white backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/10 sm:px-8 sm:py-3 sm:text-lg"
                                    >
                                        <span>{secondaryCtaLabel || "Mi trabajo"}</span>
                                        <span className="text-sm text-white/75" aria-hidden="true">↓</span>
                                    </a>
                                </div>
                                {heroVideo.active ? (
                                    <SoundButton muted={heroVideo.muted} onToggle={heroVideo.toggleSound} />
                                ) : null}
                            </>
                        ) : null}
                    </div>
                </div>

            </div>
        </>
    );
}

export default Hero
