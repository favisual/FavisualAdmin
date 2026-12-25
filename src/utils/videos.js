// Copias livianas de los videos, alojadas en Cloudflare Pages (sin cobro por tráfico).
// Ver cloudflare-videos/_worker.js.
const VIDEOS_URL = "https://favisual-videos.pages.dev";

// Archivo original en Supabase -> copia en Cloudflare. Lo que no esté aquí
// (por ejemplo, un video nuevo subido desde el panel) se sigue leyendo de su dirección original.
const COPIES = {
  "1775145680147": "costera.mp4",
  "1775173092077": "bless.mp4",
  "1775174285688": "iwa.mp4",
  "1775175613947": "tulia-1.mp4",
  "1775145600369": "peach.mp4",
  "1785691112827": "beauty.mp4",
  "1797451417252": "ruiz.mp4",
  "1797451741999": "valeria-1.mp4",
  "1797572145177": "penagos.mp4",
  "1797452217458": "dani-1.mp4",
  "1797451792426": "valeria-2.mp4",
  "1797452246164": "dani-2.mp4",
  "1797453239672": "saint-theory.mp4",
  "1797452960351": "tulia-2.mp4",
  "1785690616851": "juan-pablo.mp4",
  "1797450886151": "caro-1.mp4",
};

export function playableVideo(src) {
  const uploadId = /\/media\/[^/]+\/videos\/(\d+)-/.exec(src || "")?.[1];
  const copy = COPIES[uploadId];
  return copy ? `${VIDEOS_URL}/${copy}` : src;
}
