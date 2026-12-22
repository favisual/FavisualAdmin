import { useEffect, useRef, useState } from "react";

// Solo celulares en vertical: en tableta y computador el video vertical se
// recortaría demasiado.
const QUERY = "(max-width: 767px) and (orientation: portrait)";

export function useMobileHero() {
    const [isMobile, setIsMobile] = useState(() => window.matchMedia(QUERY).matches);
    const [failed, setFailed] = useState(false);
    const [muted, setMuted] = useState(true);
    const videoRef = useRef(null);

    useEffect(() => {
        const media = window.matchMedia(QUERY);
        const update = () => {
            setIsMobile(media.matches);
            setMuted(true);
        };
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
        active: isMobile && !failed,
        videoRef,
        muted,
        toggleSound,
        onError: () => setFailed(true),
    };
}
