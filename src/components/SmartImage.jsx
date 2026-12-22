import { useState } from "react";
import { resizedImage } from "../utils/images";

// Imagen en el tamaño que necesita la pantalla. Si la versión reducida falla,
// muestra la original para que nunca quede un hueco.
export default function SmartImage({ src, widths = [400, 640, 960], sizes = "100vw", alt = "", ...props }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const largest = widths[widths.length - 1];
  const resized = resizedImage(src, largest);

  if (failedSrc === src || resized === src) {
    return <img {...props} src={src} alt={alt} />;
  }

  return (
    <img
      {...props}
      sizes={sizes}
      srcSet={widths.map((width) => `${resizedImage(src, width)} ${width}w`).join(", ")}
      src={resized}
      alt={alt}
      onError={() => setFailedSrc(src)}
    />
  );
}
