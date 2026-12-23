import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { useGallery } from "../context/GalleryContext";
import SmartImage from "./SmartImage";
import { buildWhatsAppLink } from "../utils/whatsapp";

export default function ParallaxFrame() {
  const { homeSettings, contact } = useGallery();
  const parallax = homeSettings?.parallax;
  const whatsappHref = buildWhatsAppLink(
    contact?.whatsapp,
    "Hola, vi su trabajo en la web y quiero contarle mi proyecto."
  );
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Imagen se desplaza suavemente: de 0 a 80px en scroll
  const yImage = useTransform(scrollYProgress, [0, 1], [0, 80]);

  // Texto entra desde abajo y sale hacia arriba
  const yText = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const opacityText = useTransform(scrollYProgress, [0.05, 0.25, 0.75, 1], [0, 1, 1, 0]);

  return (
    <section ref={ref} className="relative max-h-screen w-full overflow-hidden bg-neutral-800">
      {/* Imagen con parallax */}
      <motion.div style={{ y: yImage }} className="absolute inset-0">
        <SmartImage
          widths={[640, 1080, 1920]}
          loading="lazy"
          src={parallax?.image || "/images/portafolio/parallax.jpg"}
          alt="Marca de medicina estética"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Capa oscura */}
      <div className="absolute inset-0 bg-black/40 z-10"></div>

      {/* Texto con parallax */}
      <motion.div
        style={{ y: yText, opacity: opacityText }}
        className="relative z-20 flex flex-col items-center justify-center min-h-screen text-center text-white px-14"
      >
        <h2 className="text-4xl md:text-6xl font-bold drop-shadow-lg mb-6">
          Quiero mi marca así
        </h2>
        <p className="text-lg md:text-xl mb-8 drop-shadow-md max-w-xl">
          Video y fotografía para marcas de moda y medicina estética, de la idea a la entrega.
        </p>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-neutral-200 transition"
        >
          <FaWhatsapp className="text-emerald-600" />
          Agende su sesión
        </a>
      </motion.div>
    </section>
  );
}
