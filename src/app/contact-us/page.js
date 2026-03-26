import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import HeroInner from "@/components/sections/hero/HeroInner";
import LocationSection from "@/components/sections/contacts/LocationSection";
import ContactFormCustom from "@/components/sections/contacts/ContactFormCustom";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";

import { constructMetadata } from "@/libs/seo";
import Contact2 from "@/components/sections/contacts/Contact2";
import PhilosophySection from "@/components/sections/about/PhilosophySection";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { CONTACT_PAGE_SCHEMA, getUnifiedSchema } from "@/data/schema";

export const metadata = constructMetadata({
    title: "Get Expert IT & AI Consultation | enfycon Contact",
    description: "Get in touch with enfycon. Our global presence ensures local excellence in delivering top-notch solutions.",
    image: "/images/bg/service-banner.jpg",
});

export default function ContactUs() {
    return (
        <div>
            <SchemaMarkup schema={getUnifiedSchema(CONTACT_PAGE_SCHEMA)} />
            <BackToTop />
            <Header />

            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <main>
                        <HeaderSpace />
                        <PhilosophySection />
                        <Contact2 />
                        {/* <HeroInner title={"Contact Us"} text={"Contact Us"} /> */}

                        <LocationSection />

                        {/* <ContactFormCustom /> */}
                    </main>
                    <Footer2 />
                </div>
            </div>
            <ClientWrapper />
        </div>
    );
}
