import BrandLogosSection from "../components/BrandLogosSection";
import ExperienceStats from "../components/ExperienceStats";
import Hero from "../components/Hero";
import ParallaxFrame from "../components/ParallaxFrame";
import PortfolioMosaic from "../components/PortfolioMosaic";
import ServiceCards from "../components/ServiceCards";
import { usePageMeta } from "../utils/usePageMeta";

function Home() {
    usePageMeta({
        title: "FA Visual | Video y fotografía para moda y medicina estética en Medellín",
        description: "Director audiovisual en Medellín. Reels, video y fotografía para marcas de moda y medicina estética. Vea el portafolio y escríbame por WhatsApp.",
        path: "/",
    });

    return (
        <>
            <Hero />
            <PortfolioMosaic />
            <ParallaxFrame />
            <ExperienceStats />
            <BrandLogosSection />
            <ServiceCards />
        </>
    )
}

export default Home
