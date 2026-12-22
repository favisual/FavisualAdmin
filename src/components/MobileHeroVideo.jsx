import { useEffect } from "react";
import { FaVolumeMute, FaVolumeUp } from "react-icons/fa";

// Video vertical de la portada en celular. Para cambiarlo, subir el archivo a
// public/videos con un nombre nuevo (v2, v3...) y actualizar estas dos rutas.
const VIDEO = "/videos/hero-celular-v1.mp4";
const POSTER = "/videos/hero-celular-v1.jpg";

// Los celulares solo dejan arrancar solo un video sin sonido, por eso empieza
// en silencio y el visitante decide si lo activa.
export function MobileHeroVideo({ videoRef, muted, onError }) {
    // Al bajar por la página el video se pausa: así no gasta batería ni sigue
    // sonando fuera de la vista.
    useEffect(() => {
        const video = videoRef.current;
        if (!video || typeof IntersectionObserver === "undefined") {
            return undefined;
        }

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                video.play().catch(() => {});
            } else {
                video.pause();
            }
        }, { threshold: 0.15 });
        observer.observe(video);
        return () => observer.disconnect();
    }, [videoRef]);

    return (
        <video
            ref={videoRef}
            src={VIDEO}
            poster={POSTER}
            autoPlay
            muted={muted}
            loop
            playsInline
            onError={onError}
            className="absolute top-0 left-0 w-full h-full object-cover object-center"
        />
    );
}

export function SoundButton({ muted, onToggle }) {
    const Icon = muted ? FaVolumeMute : FaVolumeUp;
    return (
        <button
            type="button"
            onClick={onToggle}
            className="inline-flex w-fit items-center gap-2 self-start rounded-full border border-white/20 bg-black/30 px-4 py-2 text-sm text-white backdrop-blur-md transition duration-300 hover:bg-white/10"
        >
            <Icon aria-hidden="true" />
            <span>{muted ? "Activar sonido" : "Silenciar"}</span>
        </button>
    );
}
