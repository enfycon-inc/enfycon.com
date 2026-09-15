import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import Blogs2 from "@/components/sections/blogs/Blogs2";
import { getBlogCategoryForEntity } from "@/utils/blogCategoryMapping";
import ResourceAugmentationTemplate from "@/components/templates/services/ResourceAugmentationTemplate";

export const dynamic = "force-dynamic";
export const dynamicParams = true;

export async function generateStaticParams() {
    return [
        { id: "digital-engineering", slug: "resource-augmentation", subslug: "us-technology-resource-augmentation" },
        { id: "digital-engineering", slug: "resource-augmentation", subslug: "domestic-resource-augmentation" },
        { id: "digital-engineering", slug: "resource-augmentation", subslug: "offshore-dedicated-resources" }
    ];
}

export async function generateMetadata({ params }) {
    const { subslug: rawSubslug } = await params;
    const subslug = rawSubslug?.replace(/\/$/, "").toLowerCase();

    let modelTitle = "Resource Augmentation Model";
    if (subslug?.includes("us-technology")) modelTitle = "US Technology Resource Augmentation";
    if (subslug?.includes("domestic")) modelTitle = "Domestic Resource Augmentation";
    if (subslug?.includes("offshore")) modelTitle = "Offshore Dedicated Resources";

    return {
        title: `${modelTitle} | Digital Engineering | enfycon`,
        description: "Explore enfycon's Resource Augmentation models designed to scale your technical capacity and accelerate delivery."
    };
}

export default async function SubServiceNestedDetails({ params }) {
    const { subslug: rawSubslug } = await params;
    const subslug = rawSubslug?.replace(/\/$/, "").toLowerCase();
    const blogCategory = getBlogCategoryForEntity('service', 'digital-engineering');

    return (
        <div>
            <BackToTop />
            <Header />
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <main>
                        <HeaderSpace />
                        <ResourceAugmentationTemplate serviceSlug={subslug || "resource-augmentation"} />
                        <Blogs2
                            categoryName={blogCategory}
                            title="Related Articles"
                            subtitle="Expert Insights"
                        />
                    </main>
                    <Footer2 />
                </div>
            </div>
            <ClientWrapper />
        </div>
    );
}
