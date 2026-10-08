import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import BlogHeroEnterprise from "@/components/sections/blogs/BlogHeroEnterprise";
import PublicationSections from "@/components/sections/publications/PublicationPageSections";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import BackToTop from "@/components/shared/others/BackToTop";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import { constructMetadata } from "@/libs/seo";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { PUBLICATIONS_PAGE_SCHEMA, getUnifiedSchema } from "@/data/schema";

export const metadata = constructMetadata({
    title: "Publications | enfycon",
    description: "Explore our latest blogs, white papers, newsletters, and case studies.",
    image: "/images/bg/service-banner.jpg",
    pathname: "/publications",
});

export default function PublicationsPage() {
    // Custom breadcrumbs for the hero
    const breadcrumbs = (
        <>
            <span className="mx-2">&gt;</span>
            <span style={{ color: "#4facfe" }}>Publications</span>
        </>
    );

    return (
        <div>
            <SchemaMarkup schema={getUnifiedSchema(PUBLICATIONS_PAGE_SCHEMA)} />
            <BackToTop />
            <Header/>
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <main>
                        <HeaderSpace/>

                        <BlogHeroEnterprise
                            customTitle="Resources & Publications"
                            breadcrumbOverride={breadcrumbs}
                            backgroundOverride="/images/bg/service-banner.jpg"
                        />

                        <PublicationSections />
                    </main>
                    <Footer2/>
                </div>
            </div>
            <ClientWrapper />
        </div>
    );
}
