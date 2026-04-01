import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import PhilosophySection from "@/components/sections/about/PhilosophySection";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import { constructMetadata } from "@/libs/seo";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { PHILOSOPHY_PAGE_SCHEMA, getUnifiedSchema } from "@/data/schema";
import FullScreenHero from "@/components/sections/hero/FullScreenHero";

export const metadata = constructMetadata({
    title: "Our Philosophy - enfycon",
    description: "Rooted in thought, driven by discipline. Discover the principles that guide enfycon's approach to technology and transformation.",
});

export default function PhilosophyPage() {
    const heroData = {
        title: "The enfycon Philosophy",
        text: "Rooted in timeless wisdom, architected for modern corporate excellence. Discover the principles that drive our innovation and discipline.",
        breadcrums: [
            { label: "Home", link: "/" },
            { label: "About Us", link: "/about" },
            { label: "Philosophy", link: "/philosophy" },
        ],
        image: "/images/philosophy/hero-bg.png" // I'll save the generated image here
    };

    return (
        <div>
            <SchemaMarkup schema={getUnifiedSchema(PHILOSOPHY_PAGE_SCHEMA)} />
            <BackToTop />
            <Header />
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <main>
                        <HeaderSpace />
                        <FullScreenHero
                            title={heroData.title}
                            text={heroData.text}
                            breadcrums={heroData.breadcrums}
                            image={heroData.image}
                        />
                        < PhilosophySection />
                    </main>
                    <Footer2 />
                </div>
            </div>
            <ClientWrapper />
        </div>
    );
}
