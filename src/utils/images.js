// Pide a Netlify una versión reducida de la imagen. El archivo original no cambia.
// En desarrollo local ese servicio no existe, así que se usa la imagen original.
const OPTIMIZE = import.meta.env.PROD;

export function resizedImage(src, width) {
  if (!OPTIMIZE || !src || /\.svg($|\?)/i.test(src) || /^(data|blob):/.test(src)) {
    return src;
  }
  return `/.netlify/images?url=${encodeURIComponent(src)}&w=${width}&q=75`;
}
