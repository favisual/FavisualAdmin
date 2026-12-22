import { Link } from "react-router-dom";
import { usePageMeta } from "../utils/usePageMeta";

export default function NotFound() {
  usePageMeta({
    title: "Página no encontrada | FA Visual",
    description: "Esta página no existe.",
    path: "/",
    noindex: true,
  });

  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center text-white">
      <h1 className="text-3xl font-semibold md:text-5xl">Esta página no existe</h1>
      <p className="mt-4 text-neutral-400">El enlace puede estar mal escrito o haber cambiado.</p>
      <Link to="/" className="mt-8 rounded-full bg-white px-6 py-3 font-semibold text-neutral-950">
        Ver el portafolio
      </Link>
    </section>
  );
}
