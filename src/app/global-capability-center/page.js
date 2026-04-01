

import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import GCCLandingContent from "@/components/sections/gcc/GCCLandingContent";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import { constructMetadata } from "@/libs/seo";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { GCC_PAGE_SCHEMA, getUnifiedSchema } from "@/data/schema";

export const metadata = constructMetadata({
    title: "Global Capability Center (GCC) in India | enfycon",
    description: "Build and scale your GCC in India in 2-4 weeks with enfycon's managed infrastructure, hiring, and operations support.",
    image: "/images/gcc/enfycon.jpg",
});

export default function GCCPage() {
    return (
        <div>
            <SchemaMarkup schema={getUnifiedSchema(GCC_PAGE_SCHEMA)} />
            <BackToTop />
            <Header />
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <HeaderSpace />
                    <GCCLandingContent />
                    <Footer2 />
                </div>
            </div>
            <ClientWrapper />
        </div>
    );
}
