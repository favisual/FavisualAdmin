import BrandLogosSection from "../components/BrandLogosSection";
import Hero from "../components/Hero";
import ParallaxFrame from "../components/ParallaxFrame";
import PortfolioMosaic from "../components/PortfolioMosaic";
import ServiceCards from "../components/ServiceCards";

function Home() {
    return (
        <>
            <Hero />
            <PortfolioMosaic />
            <ParallaxFrame />
            <BrandLogosSection />
            <ServiceCards />
        </>
    )
}

export default Home
