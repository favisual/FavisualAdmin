import { useEffect } from "react";

const SITE = "https://favisual.co";

function setAttribute(selector, attribute, value) {
  document.querySelector(selector)?.setAttribute(attribute, value);
}

// Título, descripción y dirección propios de cada página para Google.
export function usePageMeta({ title, description, path, noindex = false }) {
  useEffect(() => {
    document.title = title;
    setAttribute('meta[name="description"]', "content", description);
    setAttribute('link[rel="canonical"]', "href", `${SITE}${path}`);

    if (!noindex) return undefined;
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);
    return () => robots.remove();
  }, [title, description, path, noindex]);
}
