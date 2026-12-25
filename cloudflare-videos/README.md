# Videos de la web en Cloudflare Pages

Los videos pesados no se guardan en este repositorio. Se suben a mano a un proyecto
de Cloudflare Pages llamado `favisual-videos`, junto con `_worker.js`.

- `_worker.js` es necesario: sin él los videos pueden no abrir en iPhone.
- Cada video debe pesar menos de 25 MB (H.264, 720x1280, unos 1,8 Mbps como máximo).
- Al agregar un video, hay que volver a subir la carpeta completa y sumar el nombre en
  `src/utils/videos.js`.
