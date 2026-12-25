// Va en la carpeta que se sube a Cloudflare Pages, junto a los videos.
// Pages entrega siempre el archivo completo, pero Safari (iPhone) exige pedir
// el video por partes. Este archivo responde esas partes.

function parseRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/.exec((header || "").trim());
  if (!match || (!match[1] && !match[2])) return null;

  if (!match[1]) {
    const length = Number(match[2]);
    return length ? { start: Math.max(0, size - length), end: size - 1 } : "invalid";
  }

  const start = Number(match[1]);
  const end = match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  if (start >= size) return "invalid";
  return end < start ? null : { start, end };
}

export default {
  async fetch(request, env) {
    if (!new URL(request.url).pathname.endsWith(".mp4")) {
      return env.ASSETS.fetch(request);
    }
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response(null, { status: 405, headers: { allow: "GET, HEAD" } });
    }

    const asset = await env.ASSETS.fetch(new Request(request.url));
    // Si el archivo no existe, Pages puede responder con una página en vez de un error.
    if (!asset.ok || (asset.headers.get("content-type") || "").includes("text/html")) {
      return new Response("Video no encontrado", { status: 404 });
    }

    const body = await asset.arrayBuffer();
    const size = body.byteLength;
    const isHead = request.method === "HEAD";
    const headers = new Headers({
      "content-type": "video/mp4",
      "accept-ranges": "bytes",
      "cache-control": "public, max-age=2592000",
    });
    const range = parseRange(request.headers.get("range"), size);

    if (range === "invalid") {
      headers.set("content-range", `bytes */${size}`);
      return new Response(null, { status: 416, headers });
    }
    if (!range) {
      headers.set("content-length", String(size));
      return new Response(isHead ? null : body, { status: 200, headers });
    }

    headers.set("content-range", `bytes ${range.start}-${range.end}/${size}`);
    headers.set("content-length", String(range.end - range.start + 1));
    return new Response(isHead ? null : body.slice(range.start, range.end + 1), { status: 206, headers });
  },
};
