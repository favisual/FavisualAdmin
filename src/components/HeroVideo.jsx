import { useEffect, useRef } from "react";
import { FaVolumeMute, FaVolumeUp } from "react-icons/fa";

// Video vertical de la portada, el mismo en todas las pantallas. Para
// cambiarlo, subir el archivo a public/videos con un nombre nuevo (v2, v3...)
// y actualizar estas dos rutas.
const VIDEO = "/videos/hero-celular-v1.mp4";
const POSTER = "/videos/hero-celular-v1.jpg";

// En pantallas altas (celular, tableta vertical) llena la portada. En pantallas
// anchas se ve completo a la derecha y su propia imagen, desenfocada, llena el
// fondo. Los celulares y navegadores solo dejan arrancar un video sin sonido:
// por eso empieza en silencio.
export function HeroVideo({ videoRef, wide, muted, onError }) {
    const backdropRef = useRef(null);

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

    // El fondo sale del mismo video reducido a unos pocos puntos y ampliado: se
    // ve desenfocado sin usar el filtro blur, que traba los equipos modestos.
    // Cada cuadro se mezcla con el anterior para que los cortes no parpadeen.
    useEffect(() => {
        const video = videoRef.current;
        const context = backdropRef.current?.getContext("2d");
        if (!wide || !video || !context) {
            return undefined;
        }

        const tiny = document.createElement("canvas");
        tiny.width = 6;
        tiny.height = 10;
        const tinyContext = tiny.getContext("2d");
        context.imageSmoothingQuality = "high";

        let frame;
        const draw = () => {
            if (video.readyState >= 2) {
                tinyContext.drawImage(video, 0, 0, 6, 10);
                context.globalAlpha = 0.35;
                context.drawImage(tiny, 0, 0, 72, 120);
            }
            frame = requestAnimationFrame(draw);
        };
        draw();
        return () => cancelAnimationFrame(frame);
    }, [videoRef, wide]);

    return (
        <div className="absolute inset-0 overflow-hidden bg-neutral-950">
            {wide ? (
                <canvas
                    ref={backdropRef}
                    width="72"
                    height="120"
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full scale-110 object-cover opacity-55"
                />
            ) : null}
            <video
                ref={videoRef}
                src={VIDEO}
                poster={POSTER}
                autoPlay
                muted={muted}
                loop
                playsInline
                onError={onError}
                className={wide
                    ? "absolute top-0 right-[8%] h-full w-auto aspect-[9/16] object-cover [mask-image:linear-gradient(90deg,transparent,#000_9%,#000_91%,transparent)]"
                    : "absolute top-0 left-0 w-full h-full object-cover object-center"}
            />
        </div>
    );
}

export function SoundButton({ muted, onToggle }) {
    const Icon = muted ? FaVolumeMute : FaVolumeUp;
    return (
        <button
            type="button"
            onClick={onToggle}
            className="inline-flex w-fit cursor-pointer items-center gap-2 self-start rounded-full border border-white/20 bg-black/30 px-4 py-2 text-sm text-white backdrop-blur-md transition duration-300 hover:bg-white/10"
        >
            <Icon aria-hidden="true" />
            <span>{muted ? "Activar sonido" : "Silenciar"}</span>
        </button>
    );
}
