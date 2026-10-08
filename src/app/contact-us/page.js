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
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { CONTACT_PAGE_SCHEMA, getUnifiedSchema } from "@/data/schema";

export const metadata = constructMetadata({
    title: "Contact enfycon | Global Technology & Consulting Inquiries",
    description: "Get in touch with enfycon's technology consulting teams across the US and India. Connect for enterprise AI, GCC setup, or digital engineering inquiries.",
    image: "/images/bg/service-banner.jpg",
    pathname: "/contact-us",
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
                        <Contact2 isH1={true} />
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
