import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { useGallery } from "../context/GalleryContext";
import { buildWhatsAppLink } from "../utils/whatsapp";

// Rutas donde no tiene sentido mostrarlo.
const HIDDEN_PATHS = ["/admin", "/login", "/contact"];

// Botón fijo de WhatsApp para celular y tableta. En computador ya existe la
// barra lateral con los íconos de contacto.
export default function FloatingWhatsApp() {
  const { contact } = useGallery();
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (HIDDEN_PATHS.includes(pathname.toLowerCase())) {
    return null;
  }

  const href = buildWhatsAppLink(
    contact?.whatsapp,
    "Hola, vi su trabajo en la web y quiero contarle mi proyecto.",
  );

  return (
    <AnimatePresence>
      {visible ? (
        <motion.a
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label="Escribir por WhatsApp"
          initial={{ opacity: 0, scale: 0.8, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 12 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-amber-200/40 bg-[linear-gradient(135deg,rgba(255,248,235,0.97),rgba(245,196,108,0.95))] text-emerald-600 shadow-[0_14px_36px_rgba(0,0,0,0.45)] transition-transform hover:scale-105 lg:hidden"
        >
          <FaWhatsapp className="text-3xl" aria-hidden="true" />
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
