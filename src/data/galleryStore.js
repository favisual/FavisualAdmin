import { useEffect, useState } from "react";

const STORAGE_KEY = "favisual.gallery.store";
const STORAGE_EVENT = "favisual-gallery-updated";

const MEDIA_URL = "https://ogcgribzelyntfhzoswi.supabase.co/storage/v1/object/public/media";

// Copia del contenido real. Solo se usa mientras carga la página o si falla la conexión.
// Lo que se publica se administra desde el panel.
const defaultGalleryStore = {
  categories: [
    {
      id: "moda",
      name: "Moda & Lifestyle",
      slug: "f",
      cover: "/images/portafolio/portada-moda.jpg",
      description: "Video y fotografía para marcas de moda.",
      items: [
        {
          id: "costera",
          type: "video",
          src: `${MEDIA_URL}/f/videos/1775145680147-Co-modo--cla-sico-y-de-esos-que-siempre-quedan-bien--Un-vestido-de-ban-o-pensado-para-ajustarse-per.MP4`,
          thumbnail: "/images/portafolio/costera.jpg",
          title: "Costera",
        },
        {
          id: "bless",
          type: "video",
          src: `${MEDIA_URL}/f/videos/1775173092077-bless.mp4`,
          thumbnail: "/images/portafolio/bless.jpg",
          title: "Bless",
        },
        {
          id: "iwa",
          type: "video",
          src: `${MEDIA_URL}/f/videos/1775174285688-iwa2.mp4`,
          thumbnail: "/images/portafolio/iwa.jpg",
          title: "IWA Lingerie",
        },
        {
          id: "tulia-1",
          type: "video",
          src: `${MEDIA_URL}/f/videos/1775175613947-7.mp4`,
          thumbnail: "/images/portafolio/tulia-1.jpg",
          title: "Tulia Boots",
        },
        {
          id: "peach",
          type: "video",
          src: `${MEDIA_URL}/f/videos/1775145600369-MOOD--asi--se-sienten-los-di-as-con-Peach-----_-----peachswimwear.co.MP4`,
          thumbnail: "/images/portafolio/peach.jpg",
          title: "Peach",
        },
        { id: "milagros", type: "image", src: "/images/portafolio/milagros.jpg", title: "Milagros" },
        {
          id: "saint-theory",
          type: "video",
          src: `${MEDIA_URL}/f/videos/1797453239672-vidseo-saint-theory-3.MP4`,
          thumbnail: "/images/portafolio/saint-theory.jpg",
          title: "Saint Theory",
        },
        {
          id: "tulia-2",
          type: "video",
          src: `${MEDIA_URL}/f/videos/1797452960351-IMG_8590.MOV`,
          thumbnail: "/images/portafolio/tulia-2.jpg",
          title: "Tulia Boots",
        },
        {
          id: "accesorios",
          type: "video",
          src: `${MEDIA_URL}/f/videos/1778690107741-accesorios.mp4`,
          thumbnail: "/images/portafolio/accesorios.jpg",
          title: "Accesorios",
        },
      ],
    },
    {
      id: "medicina",
      name: "Medicina & Estética",
      slug: "m",
      cover: "/images/portafolio/portada-medicina.jpg",
      description: "Video y fotografía para médicos, clínicas y marcas de estética.",
      items: [
        {
          id: "juan-pablo",
          type: "video",
          src: `${MEDIA_URL}/m/videos/1785690616851-Cirugia-Dr-Juan-Pablo.mp4`,
          thumbnail: "/images/portafolio/juan-pablo.jpg",
          title: "Dr. Juan Pablo",
        },
        {
          id: "beauty",
          type: "video",
          src: `${MEDIA_URL}/m/videos/1785691112827-BEAUTY-5.mp4`,
          thumbnail: "/images/portafolio/beauty.jpg",
          title: "Beauty Department",
        },
        {
          id: "caro-1",
          type: "video",
          src: `${MEDIA_URL}/m/videos/1797450886151-WhatsApp-Video-2026-12-16-at-14.53.47.mp4`,
          thumbnail: "/images/portafolio/caro-1.jpg",
          title: "Caro Mejía, dermatóloga",
        },
        {
          id: "ruiz",
          type: "video",
          src: `${MEDIA_URL}/m/videos/1797451417252-doc-2.mp4`,
          thumbnail: "/images/portafolio/ruiz.jpg",
          title: "Dr. Fernando Ruiz",
        },
        {
          id: "valeria-1",
          type: "video",
          src: `${MEDIA_URL}/m/videos/1797451741999-Dra-MS-7.mp4`,
          thumbnail: "/images/portafolio/valeria-1.jpg",
          title: "Dra. Valeria, medicina estética",
        },
        {
          id: "caro-2",
          type: "video",
          src: `${MEDIA_URL}/m/videos/1785691769843-doc-caro-mejia.mp4`,
          thumbnail: "/images/portafolio/caro-2.jpg",
          title: "Caro Mejía",
        },
        {
          id: "penagos",
          type: "video",
          src: `${MEDIA_URL}/m/videos/1797572145177-Diego-penagos.mp4`,
          thumbnail: "/images/portafolio/penagos.jpg",
          title: "Dr. Diego Penagos",
        },
        {
          id: "dani-1",
          type: "video",
          src: `${MEDIA_URL}/m/videos/1797452217458-Dani-arrollave-1-.mp4`,
          thumbnail: "/images/portafolio/dani-1.jpg",
          title: "Dr. Dani Arroyave",
        },
        {
          id: "valeria-2",
          type: "video",
          src: `${MEDIA_URL}/m/videos/1797451792426-DRA-MS-8.mp4`,
          thumbnail: "/images/portafolio/valeria-2.jpg",
          title: "Dra. Valeria, medicina estética",
        },
        {
          id: "dani-2",
          type: "video",
          src: `${MEDIA_URL}/m/videos/1797452246164-Dani-arrollave-2.mp4`,
          thumbnail: "/images/portafolio/dani-2.jpg",
          title: "Dr. Dani Arroyave",
        },
      ],
    },
  ],
  packages: [],
  contact: {
    title: "Contacto",
    intro: "Hablemos de su proyecto, sus paquetes o la producción visual que necesita.",
    photoUrl: "",
    email: "f1andresf2@gmail.com",
    phone: "+57 3188165194",
    whatsapp: "https://wa.me/573188165194",
    instagram: "https://www.instagram.com/fa.visual/",
    facebook: "https://www.facebook.com/profile.php?id=100078317348367",
    ctaLabel: "Escribenos",
  },
  homeSettings: {
    hero: {
      title: "Agende su sesión de contenido",
      ctaLabel: "Ahora",
      ctaHref: "/contacto",
      secondaryCtaLabel: "Ver categorías",
      secondaryCtaHref: "/categories",
      mediaType: "sequence",
      image: "/images/hero-bg01.webp",
      images: ["/images/hero-bg01.webp", "/images/hero-bg02.webp"],
      video: "",
    },
    categories: {
      title: "Explore el trabajo por línea visual",
    },
    brandLogos: {
      title: "Marcas con las que he trabajado",
      intro: "Logos de marcas, clientes o proyectos que puedes destacar como referencia visual.",
      logos: [],
    },
    parallax: {
      title: "Captura momentos inolvidables",
      intro: "Fotografia profesional para marcas, eventos y personas que buscan calidad.",
      ctaLabel: "Agende su sesión",
      ctaHref: "/contacto",
      image: "/images/portafolio/parallax.jpg",
    },
    packageCta: {
      title: "Arme su paquete conmigo",
      intro:
        "Creamos una propuesta visual a su medida para que su marca mantenga una imagen clara, elegante y coherente.",
      ctaLabel: "Quiero mi paquete",
      ctaHref: "/contacto",
    },
  },
};

const fallbackClone = () => JSON.parse(JSON.stringify(defaultGalleryStore));

export function slugifyCategoryName(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeMediaItem(item, index) {
  const normalizedType = item.type === "video" ? "video" : "image";

  return {
    id: item.id || `media-${index + 1}`,
    type: normalizedType,
    src: item.src || "",
    thumbnail: item.thumbnail || "",
    title: item.title || "",
  };
}

function normalizePackage(item, index) {
  return {
    id: item.id || `package-${index + 1}`,
    title: item.title?.trim() || `pack ${index + 1}`,
    theme: item.theme || "cyan",
    isFeatured: Boolean(item.isFeatured),
    features: Array.isArray(item.features) ? item.features.filter(Boolean) : [],
    priceIndividual: item.priceIndividual || "",
    pricePlan: item.pricePlan || "",
    pricePlanLabel: item.pricePlanLabel || "Precio plan mensual",
    pricePlanNote:
      item.pricePlanNote ||
      "Ideal para marcas que quieren mantener una imagen constante y profesional.",
    priceUnico: item.priceUnico || "",
    buttonText: item.buttonText || "Comencemos",
  };
}

function normalizeHomeSettings(homeSettings) {
  const defaults = fallbackClone().homeSettings;
  const hero = homeSettings?.hero || {};
  const categories = homeSettings?.categories || {};
  const brandLogos = homeSettings?.brandLogos || {};
  const parallax = homeSettings?.parallax || {};
  const packageCta = homeSettings?.packageCta || {};
  const normalizedImages = Array.isArray(hero.images)
    ? hero.images.map((item) => item?.trim()).filter(Boolean)
    : [];
  const normalizedBrandLogos = Array.isArray(brandLogos.logos)
    ? brandLogos.logos.map((item) => item?.trim()).filter(Boolean)
    : [];

  return {
    hero: {
      title: hero.title || defaults.hero.title,
      ctaLabel: hero.ctaLabel || defaults.hero.ctaLabel,
      ctaHref: hero.ctaHref || defaults.hero.ctaHref,
      secondaryCtaLabel: hero.secondaryCtaLabel || defaults.hero.secondaryCtaLabel,
      secondaryCtaHref: hero.secondaryCtaHref || defaults.hero.secondaryCtaHref,
      mediaType: ["image", "sequence", "video"].includes(hero.mediaType)
        ? hero.mediaType
        : defaults.hero.mediaType,
      image: hero.image || defaults.hero.image,
      images: normalizedImages.length ? normalizedImages : defaults.hero.images,
      video: hero.video || "",
    },
    categories: {
      title: categories.title || defaults.categories.title,
    },
    brandLogos: {
      title: brandLogos.title || defaults.brandLogos.title,
      intro: brandLogos.intro || defaults.brandLogos.intro,
      logos: normalizedBrandLogos.length ? normalizedBrandLogos : defaults.brandLogos.logos,
    },
    parallax: {
      title: parallax.title || defaults.parallax.title,
      intro: parallax.intro || defaults.parallax.intro,
      ctaLabel: parallax.ctaLabel || defaults.parallax.ctaLabel,
      ctaHref: parallax.ctaHref || defaults.parallax.ctaHref,
      image: parallax.image || defaults.parallax.image,
    },
    packageCta: {
      title: packageCta.title || defaults.packageCta.title,
      intro: packageCta.intro || defaults.packageCta.intro,
      ctaLabel: packageCta.ctaLabel || defaults.packageCta.ctaLabel,
      ctaHref: packageCta.ctaHref || defaults.packageCta.ctaHref,
    },
  };
}

function normalizeCategory(category, index) {
  const fallbackName = category.name?.trim() || `Categoria ${index + 1}`;
  const slug = category.slug?.trim() || slugifyCategoryName(fallbackName);

  return {
    id: category.id || slug || `category-${index + 1}`,
    name: fallbackName,
    slug,
    cover: category.cover || "",
    description: category.description || "",
    items: Array.isArray(category.items)
      ? category.items.map((item, itemIndex) => normalizeMediaItem(item, itemIndex))
      : [],
  };
}

function normalizeStore(store) {
  if (!store || !Array.isArray(store.categories)) {
    return fallbackClone();
  }

  return {
    categories: store.categories.map((category, index) => normalizeCategory(category, index)),
    packages: Array.isArray(store.packages)
      ? store.packages.map((item, index) => normalizePackage(item, index))
      : fallbackClone().packages,
    contact: {
      ...fallbackClone().contact,
      ...(store.contact || {}),
    },
    homeSettings: normalizeHomeSettings(store.homeSettings),
  };
}

export function getDefaultGalleryStore() {
  return fallbackClone();
}

export function getGalleryStore() {
  if (typeof window === "undefined") {
    return fallbackClone();
  }

  const saved = window.localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    return fallbackClone();
  }

  try {
    return normalizeStore(JSON.parse(saved));
  } catch {
    return fallbackClone();
  }
}

export function saveGalleryStore(store) {
  if (typeof window === "undefined") {
    return normalizeStore(store);
  }

  const normalized = normalizeStore(store);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
  window.dispatchEvent(new Event(STORAGE_EVENT));
  return normalized;
}

export function resetGalleryStore() {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new Event(STORAGE_EVENT));
  }

  return fallbackClone();
}

export function useGalleryStore() {
  const [store, setStore] = useState(() => getGalleryStore());

  useEffect(() => {
    const syncStore = () => {
      setStore(getGalleryStore());
    };

    window.addEventListener("storage", syncStore);
    window.addEventListener(STORAGE_EVENT, syncStore);

    return () => {
      window.removeEventListener("storage", syncStore);
      window.removeEventListener(STORAGE_EVENT, syncStore);
    };
  }, []);

  return store;
}

export function findCategoryBySlug(categories, slug) {
  return categories.find((category) => category.slug === slug);
}
