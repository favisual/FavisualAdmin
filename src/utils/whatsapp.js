// Número de respaldo por si la base de datos no responde o trae el número de ejemplo.
const FALLBACK_WHATSAPP = "https://wa.me/573188165194";
const PLACEHOLDER_DIGITS = "573000000000";

function resolveBase(contactWhatsapp) {
  const raw = (contactWhatsapp || "").trim();
  const digits = raw.replace(/\D/g, "");

  if (!digits || digits === PLACEHOLDER_DIGITS) {
    return FALLBACK_WHATSAPP;
  }

  return raw;
}

// Devuelve un enlace de WhatsApp con el mensaje ya escrito.
export function buildWhatsAppLink(contactWhatsapp, message) {
  const base = resolveBase(contactWhatsapp);
  const normalized =
    base.startsWith("http://") || base.startsWith("https://")
      ? base
      : base.startsWith("wa.me/") || base.startsWith("api.whatsapp.com/")
        ? `https://${base}`
        : "";

  if (normalized) {
    try {
      const url = new URL(normalized);
      url.searchParams.set("text", message);
      return url.toString();
    } catch {
      // Si no es una URL válida, se intenta con el número.
    }
  }

  const digits = base.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
