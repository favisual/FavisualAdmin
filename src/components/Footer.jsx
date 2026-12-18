import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { useGallery } from "../context/GalleryContext";
import { buildWhatsAppLink } from "../utils/whatsapp";

function Footer() {
	const { contact } = useGallery();
	const whatsappHref = buildWhatsAppLink(
		contact?.whatsapp,
		"Hola, vi tu trabajo en la web y quiero contarte mi proyecto.",
	);
	const year = new Date().getFullYear();

	return (
		<footer className="bg-neutral-900 pb-24 pt-12 text-white lg:pb-12">
			<div className="mx-auto max-w-7xl px-4">
				<div className="flex flex-col items-center text-center">
					<img src="/FaVisual.svg" alt="FA Visual" className="mb-5 h-12" />
					<p className="max-w-md text-sm leading-6 text-neutral-400">
						Video y fotografía para marcas de moda y medicina estética en Medellín.
					</p>

					<div className="mt-6 flex flex-wrap items-center justify-center gap-3">
						<a
							href={whatsappHref}
							target="_blank"
							rel="noreferrer"
							className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm text-white transition-colors hover:bg-white/10"
						>
							<FaWhatsapp className="text-emerald-300" aria-hidden="true" />
							WhatsApp
						</a>
						{contact?.instagram ? (
							<a
								href={contact.instagram}
								target="_blank"
								rel="noreferrer"
								className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm text-white transition-colors hover:bg-white/10"
							>
								<FaInstagram className="text-pink-300" aria-hidden="true" />
								Instagram
							</a>
						) : null}
					</div>

					<p className="mt-8 text-xs text-neutral-500">© {year} FA Visual · Medellín, Colombia</p>
				</div>
			</div>
		</footer>
	);
}

export default Footer;
