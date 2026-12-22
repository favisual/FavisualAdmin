# Cambios de esta versión

Base: el repositorio FavisualAdmin. No se tocó la base de datos ni el panel `/admin`.

## Qué cambió

- **Inicio (hero):**
  - El botón principal ahora es "Escríbeme ahora" y abre WhatsApp con un mensaje ya escrito. Usa el número guardado en el panel (Contacto) y, si no hay uno válido, el 573188165194.
  - "Mi Trabajo" baja con deslizamiento suave al portafolio.
  - Se agregó una línea que explica qué hace: dirección audiovisual y fotografía para moda y medicina estética en Medellín.
- **Portafolio en mosaico** (`src/components/PortfolioMosaic.jsx`):
  - Reemplaza las dos tarjetas de categoría. Muestra las piezas reales de todas las categorías cargadas en el panel, mezcladas para que moda y medicina aparezcan juntas.
  - Filtros por categoría. Una categoría sin piezas no aparece.
  - Los reels se reproducen al pasar el cursor; al tocar una pieza se abre en grande, con flechas y un botón "Quiero algo así" que abre WhatsApp.
  - El tamaño de las piezas se ajusta solo para que la última fila quede completa con cualquier cantidad.
  - Gastronomía no aparece porque no está cargada en la base de datos. Si la carga desde el panel, aparece sola.
- **Trabajo a tu medida** (`src/components/ServiceCards.jsx`):
  - Reemplaza las tarjetas de paquetes y la sección "Arma tu paquete". Sin precios.
  - Tres tarjetas por tipo de servicio (contenido continuo, lanzamientos y campañas, proyecto puntual). Cada botón abre WhatsApp con un mensaje distinto.
  - Los textos de esta sección están escritos en el código, no se editan desde el panel.

## Qué quedó sin usar

Los archivos `CardsCategories.jsx`, `PriceCards.jsx` y `PackageCTASection.jsx` siguen en el proyecto pero ya no se muestran en el inicio. La sección de paquetes del panel `/admin` sigue existiendo, pero ya no afecta la página.

## Cómo aplicarlos

Este paquete trae solo los archivos que cambiaron, con sus mismas rutas. Cópielos sobre su copia del proyecto (FavisualAdmin) y acepte reemplazar:

- `src/components/Hero.jsx` (reemplaza)
- `src/pages/Home.jsx` (reemplaza)
- `src/components/PortfolioMosaic.jsx` (nuevo)
- `src/components/ServiceCards.jsx` (nuevo)
- `src/utils/whatsapp.js` (nuevo, crear la carpeta `utils` si no existe)

## Para probarla

```bash
npm install
npm run dev
```

Necesita su archivo `.env` con `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`, igual que la versión anterior. Si `npm install` muestra un error de dependencias, use `npm install --legacy-peer-deps`.

## Segunda ronda de cambios

- Se quitó el enlace "Ver todas las categorías" del mosaico (llevaba a una página vacía).
- Cierre de la página: nuevo texto ("Quiero mi marca así") y botón "Cuéntame tu proyecto" que abre WhatsApp. Los textos ahora están en el código; la imagen de fondo sigue viniendo del panel.
- Marcas: franja con dos filas de logos pequeños en movimiento. Los logos y su orden se siguen editando desde el panel /admin (un enlace por línea; el orden de la lista es el orden en pantalla).
- Contacto: página simplificada, un solo botón de WhatsApp, correo, teléfono e Instagram. Se quitaron Facebook, las etiquetas técnicas y la nota del paquete. El nombre y la presentación ahora están en el código.

## Tercera ronda: videos verticales

- Al pasar el cursor sobre una pieza del mosaico, se abre sobre la cuadrícula en su proporción real (los reels son 9:16), sin recortes, y el video se reproduce. Las demás piezas se atenúan. Al sacar el cursor se cierra; al hacer clic se abre en pantalla completa.
- La proporción se lee del propio video, así que también funciona con videos que no sean exactamente 9:16 y con fotos.
- En el estado normal del mosaico se usan más piezas altas (1x2) y se evitan las anchas, que recortaban los videos verticales. El mosaico se acomoda sin huecos con cualquier cantidad de piezas.
- En celular no cambia: tocar una pieza la abre en pantalla completa.

## Cuarta ronda: detalles de la primera impresión

- El enlace "Admin" ya no aparece en el menú, en el menú del celular ni en el pie de página. El panel sigue entrando por la dirección /admin.
- Pie de página nuevo: texto en español, año automático, botones de WhatsApp e Instagram.
- Botón flotante de WhatsApp en celular y tableta (aparece al bajar un poco; no aparece en /Contact, /admin ni /login). En computador se mantiene la barra lateral.
- Vista previa al compartir el enlace (WhatsApp, Instagram, Facebook, Google): título, descripción, imagen 1200x630 (public/og-image.jpg), idioma español y datos del negocio para buscadores. Asume que el dominio es https://favisual.co; si es otro, hay que cambiarlo en index.html.

## Quinta ronda: trayectoria

- Nueva franja de cifras antes de los logos: "7 años produciendo contenido", "+40 marcas atendidas", "+10.000 videos producidos". Los números cuentan hacia arriba una sola vez al llegar a ella (sin animación si el dispositivo pide menos movimiento).
- Son estimaciones conservadoras a propósito: 7 años con dos agencias a la vez, unas 42 marcas en promedio, unos 10 videos mensuales por marca y una parte grabada por el equipo. Para cambiarlas, editar la lista STATS al inicio de src/components/ExperienceStats.jsx.

## Sexta ronda: peso, portada y Google

- Imágenes: Netlify entrega una versión reducida de cada foto (`netlify.toml`, `src/utils/images.js`, `src/components/SmartImage.jsx`). Los originales no cambian y las fotos nuevas del panel también se reducen solas. Si falla, se muestra la original.
- Portada: nuevo titular "Contenido que se ve como lo que su marca vale". Si se escribe otro título en /admin, ese manda.
- Cifras fijas (sin conteo), una sola fila de logos y un color por servicio (zafiro, champán y amatista).
- Mensajes de WhatsApp en "usted".
- Google: título y descripción por página, `robots.txt`, `sitemap.xml` y página de error propia.

## Séptima ronda: el mismo video en toda la portada

- La portada muestra `public/videos/hero-celular-v1.mp4` en todas las pantallas, con botón "Activar sonido". Arranca en silencio porque los navegadores lo exigen, y se pausa al bajar.
- En pantallas altas (celular, tableta vertical) llena la portada. En pantallas anchas se ve completo a la derecha, con el texto a la izquierda y el mismo video desenfocado de fondo.
- El video o la imagen de portada del panel /admin queda como respaldo: solo aparece si este video no carga.
- Para cambiarlo: subir otro archivo vertical con nombre nuevo y actualizar las rutas en `src/components/HeroVideo.jsx`.
