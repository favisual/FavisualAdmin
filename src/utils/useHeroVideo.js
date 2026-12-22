import { useEffect, useRef, useState } from "react";

// Pantalla ancha: computador, televisor o tableta y celular acostados.
const WIDE_QUERY = "(min-aspect-ratio: 1/1)";

export function useHeroVideo() {
    const [wide, setWide] = useState(() => window.matchMedia(WIDE_QUERY).matches);
    const [failed, setFailed] = useState(false);
    const [muted, setMuted] = useState(true);
    const videoRef = useRef(null);

    useEffect(() => {
        const media = window.matchMedia(WIDE_QUERY);
        const update = () => setWide(media.matches);
        media.addEventListener("change", update);
        return () => media.removeEventListener("change", update);
    }, []);

    const toggleSound = () => {
        const next = !muted;
        const video = videoRef.current;
        // Se cambia aquí mismo, dentro del toque, porque iPhone lo exige.
        if (video) {
            video.muted = next;
            video.play().catch(() => {});
        }
        setMuted(next);
    };

    return {
        active: !failed,
        wide: wide && !failed,
        videoRef,
        muted,
        toggleSound,
        onError: () => setFailed(true),
    };
}
