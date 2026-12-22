import { useGallery } from "../context/GalleryContext";
import SmartImage from "../components/SmartImage";
import { usePageMeta } from "../utils/usePageMeta";
import { FaEnvelope, FaInstagram, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";
import { buildWhatsAppLink } from "../utils/whatsapp";

const BIO =
  "Soy director audiovisual y creo contenido orgánico para marcas de moda y medicina estética. Colaboro con agencias y marcas en producción continua, con una metodología ágil y un enfoque estético que da consistencia visual y alta calidad a cada proyecto.";

function getInstagramHandle(url) {
  if (!url) {
    return "";
  }

  try {
    const parsed = new URL(url.startsWith("http") ? url : `https://${url}`);
    const handle = parsed.pathname.split("/").filter(Boolean)[0];
    return handle ? `@${handle.replace(/^@/, "")}` : "";
  } catch {
    return "";
  }
}

function formatPhone(phone) {
  const digits = (phone || "").replace(/\D/g, "");

  if (digits.length === 12 && digits.startsWith("57")) {
    return `+57 ${digits.slice(2, 5)} ${digits.slice(5, 8)} ${digits.slice(8)}`;
  }

  return phone || "";
}

function ContactRow({ icon, label, href, value, iconWrapperClassName = "bg-white/10 text-white" }) {
  if (!value) {
    return null;
  }

  const external = href?.startsWith("http");

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="group flex w-full min-w-0 items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 transition-colors hover:border-white/20 hover:bg-white/[0.07]"
    >
      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconWrapperClassName}`}>
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-neutral-500">{label}</p>
        <p className="mt-0.5 break-words text-sm text-white group-hover:text-amber-100 sm:text-base">{value}</p>
      </div>
    </a>
  );
}

function Contact() {
  usePageMeta({
    title: "Contacto | Fabián Hernández, director audiovisual en Medellín",
    description: "Escríbame por WhatsApp y le respondo con una propuesta de video y fotografía para su marca de moda o medicina estética.",
    path: "/Contact",
  });
  const { contact } = useGallery();
  const contactPhotoUrl = contact?.photoUrl || "/FaVisual.svg";
  const whatsappHref = buildWhatsAppLink(
    contact?.whatsapp,
    "Hola, vi su trabajo en la web y quiero contarle mi proyecto."
  );
  const instagramHandle = getInstagramHandle(contact?.instagram);

  return (
    <section className="min-h-screen w-full max-w-full overflow-x-hidden px-3 py-16 text-white sm:px-4 md:px-8 lg:ml-auto lg:w-11/12 lg:px-16">
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="relative w-full max-w-full overflow-hidden rounded-[1.6rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.07),rgba(255,255,255,0.02))] shadow-[0_35px_90px_rgba(0,0,0,0.35)] md:rounded-[2.5rem]"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(251,191,36,0.12),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(249,115,22,0.12),transparent_36%)]" />
          <div className="pointer-events-none absolute -left-16 top-10 h-52 w-52 rounded-full bg-amber-400/15 blur-3xl" />
          <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />
          <div className="pointer-events-none absolute inset-y-8 left-1/2 hidden w-px -translate-x-1/2 bg-white/10 lg:block" />

          <div className="grid lg:grid-cols-2">
            <div className="relative flex min-w-0 flex-col justify-center p-5 sm:p-8 md:p-12 lg:p-14 xl:p-16">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="h-24 w-24 shrink-0 rounded-full border border-white/15 bg-white/5 p-1 shadow-[0_18px_45px_rgba(0,0,0,0.35)] sm:h-28 sm:w-28">
                  <SmartImage
                    src={contactPhotoUrl}
                    widths={[240, 400]}
                    sizes="112px"
                    alt="Fabián Hernández"
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h1 className="break-words text-[2rem] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-4xl md:text-5xl">
                    Fabián Hernández
                  </h1>
                  <p className="mt-2 text-sm text-amber-200/80 sm:text-base">
                    Director audiovisual · FA Visual
                  </p>
                </div>
              </div>

              <p className="mt-7 max-w-xl break-words text-sm leading-7 text-neutral-300 sm:mt-8 sm:text-base sm:leading-8">
                {BIO}
              </p>

              <div className="mt-8 inline-flex w-fit max-w-full items-center gap-3 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs text-neutral-400 sm:text-sm">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(74,222,128,0.8)]" />
                <span>Disponible para nuevos proyectos</span>
              </div>
            </div>

            <div className="relative min-w-0 p-5 sm:p-8 md:p-12 lg:p-14 xl:p-16">
              <div className="rounded-[1.75rem] border border-white/10 bg-black/20 p-5 backdrop-blur-sm sm:rounded-[2rem] sm:p-6 md:p-8">
                <h2 className="text-xl font-semibold text-white sm:text-2xl">Cuénteme su idea</h2>
                <p className="mt-2 text-sm leading-6 text-neutral-400">
                  Escríbame por WhatsApp y le respondo con una propuesta pensada para su marca.
                </p>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-6 flex w-full items-center justify-between gap-4 rounded-[1.5rem] border border-amber-300/25 bg-[linear-gradient(135deg,rgba(251,191,36,0.2),rgba(249,115,22,0.12))] p-4 shadow-[0_18px_40px_rgba(249,115,22,0.12)] transition-transform duration-300 hover:-translate-y-0.5 sm:p-5"
                >
                  <span className="flex min-w-0 items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-emerald-500 shadow-lg sm:h-14 sm:w-14">
                      <FaWhatsapp className="text-2xl" />
                    </span>
                    <span className="min-w-0 text-base font-semibold text-white sm:text-lg">
                      Agende su sesión
                    </span>
                  </span>
                  <span className="shrink-0 text-lg text-white/80 transition-transform group-hover:translate-x-1">→</span>
                </a>

                <div className="mt-6 grid gap-3">
                  <ContactRow
                    icon={<FaEnvelope />}
                    label="Correo"
                    href={`mailto:${contact?.email}`}
                    value={contact?.email}
                  />
                  <ContactRow
                    icon={<FaPhoneAlt />}
                    label="Teléfono"
                    href={`tel:${contact?.phone}`}
                    value={formatPhone(contact?.phone)}
                  />
                  <ContactRow
                    icon={<FaInstagram />}
                    label="Instagram"
                    href={contact?.instagram}
                    value={instagramHandle}
                    iconWrapperClassName="bg-pink-400/15 text-pink-300"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
