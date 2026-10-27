

import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import GCCLandingContent from "@/components/sections/gcc/GCCLandingContent";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import { constructMetadata } from "@/libs/seo";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { GCC_PAGE_SCHEMA, getUnifiedSchema } from "@/data/schema";

import { notFound } from "next/navigation";
import { SHOW_GCC_SOLUTIONS } from "@/config/siteConfig";

export const metadata = constructMetadata({
    title: "Global Capability Center (GCC) Setup in India | enfycon",
    description: "Build, operate, and scale your Global Capability Center (GCC) in India in 2-4 weeks with enfycon's turnkey infrastructure, talent, and compliance frameworks.",
    image: "/images/gcc/enfycon.jpg",
    pathname: "/global-capability-center",
});

export default function GCCPage() {
    if (!SHOW_GCC_SOLUTIONS) {
        notFound();
    }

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
