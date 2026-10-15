import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import { serviceCategories } from "@/data/servicesData";
import { notFound } from "next/navigation";
import { generateDynamicMetadata, constructMetadata } from "@/libs/seo";
import getALlServices from "@/libs/getALlServices";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { generateSubServiceSchema } from "@/data/schema";
import Blogs2 from "@/components/sections/blogs/Blogs2";
import { getBlogCategoryForEntity } from "@/utils/blogCategoryMapping";

// Import Templates
import AIServiceTemplate from "@/components/templates/services/AIServiceTemplate";
import StaffingServiceTemplate from "@/components/templates/services/StaffingServiceTemplate";
import DefaultServiceTemplate from "@/components/templates/services/DefaultServiceTemplate";
import CyberSecurityServiceTemplate from "@/components/templates/services/CyberSecurityServiceTemplate";
import ModernServiceTemplate from "@/components/templates/services/ModernServiceTemplate";
import DigitalEngineeringServiceTemplate from "@/components/templates/services/DigitalEngineeringServiceTemplate";
import ResourceAugmentationTemplate from "@/components/templates/services/ResourceAugmentationTemplate";
import SubBranchAugmentationTemplate from "@/components/v2/authentic/SubBranchAugmentationTemplate";
import { subBranchDataV2 } from "@/data/v2/subBranchDataV2";

// Map category IDs to their specific template components
const TEMPLATE_MAP = {
    'ai-allied-services': ModernServiceTemplate,
    'digital-engineering': DigitalEngineeringServiceTemplate,
    'digital-engineering-solutions': DigitalEngineeringServiceTemplate,
    'it-professional-staffing': StaffingServiceTemplate,
    'cybersecurity-services': CyberSecurityServiceTemplate,
    'data-analytics': ModernServiceTemplate,
    'digital-marketing': ModernServiceTemplate,
};

export async function generateMetadata({ params }) {
    const { id: rawId, slug: rawSlug } = await params;
    const id = rawId ? rawId.replace(/\/$/, "").toLowerCase() : "";
    const slug = rawSlug ? rawSlug.replace(/\/$/, "").toLowerCase() : "";

    const branch = subBranchDataV2[slug];
    if (branch && (id === "resource-augmentation" || id === "resource-augmentation-2")) {
        return constructMetadata({
            title: `${branch.title} | Resource Augmentation | enfycon`,
            description: branch.desc,
            pathname: `/services/resource-augmentation/${slug}`,
        });
    }

    return generateDynamicMetadata({
        params,
        items: getALlServices(),
        resourceName: "Service",
        idParser: (id) => id.replace(/\/$/, "").toLowerCase(),
        keywordContext: (item) => {
            const challenges = item.challenges?.map(c => `${c.title} ${c.desc}`).join(" ") || "";
            const keyBenefits = item.keyBenefits?.map(b => `${b.title} ${b.desc}`).join(" ") || "";
            const faqs = item.faqs?.map(f => `${f.question} ${f.answer}`).join(" ") || "";
            const whyenfycon = item.whyenfycon?.join(" ") || "";
            return `${item.title} ${item.desc} ${item.overview || ""} ${challenges} ${keyBenefits} ${faqs} ${whyenfycon}`;
        },
        idParamName: "slug",
        basePath: `/services/${id}`,
    });
}

export default async function ServiceDetails({ params }) {
    // 'id' here corresponds to the Category ID (first segment)
    // 'slug' corresponds to the Service ID (second segment)
    const { id: rawId, slug: rawSlug } = await params;
    const id = rawId.replace(/\/$/, "").toLowerCase();
    const slug = rawSlug.replace(/\/$/, "").toLowerCase();

    // Validate Category (id matches id or aliasId)
    const categoryData = serviceCategories.find(c =>
        c.id.toLowerCase() === id || (c.aliasId && c.aliasId.toLowerCase() === id)
    );

    if (!categoryData) {
        notFound();
    }

    // Validate Service within Category (matches id or aliasId)
    const serviceData = categoryData.services.find(s =>
        s.id.toLowerCase() === slug || (s.aliasId && s.aliasId.toLowerCase() === slug)
    );

    if (!serviceData && !subBranchDataV2[slug]) {
        notFound();
    }

    const isResourceAugmentationSubBranch =
        (categoryData.id === "resource-augmentation" || categoryData.aliasId === "resource-augmentation-2") &&
        subBranchDataV2[slug];

    const isResourceAugmentationLegacy =
        slug === "resource-augmentation" ||
        slug === "global-engineering" ||
        (serviceData && (serviceData.id === "resource-augmentation" || serviceData.aliasId === "global-engineering"));

    const blogCategory =
        slug === "global-tech"
            ? "digital-engineering"
            : slug === "uae-workforce"
            ? "staffing"
            : slug === "global-non-tech"
            ? "digital-marketing"
            : getBlogCategoryForEntity('service', categoryData.id);

    return (
        <div>
            {serviceData && (
                <SchemaMarkup schema={generateSubServiceSchema(categoryData, serviceData)} />
            )}
            <BackToTop />
            <Header />

            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <main>
                        <HeaderSpace />
                        {isResourceAugmentationSubBranch ? (
                            <SubBranchAugmentationTemplate data={subBranchDataV2[slug]} currentSlug={slug} />
                        ) : isResourceAugmentationLegacy ? (
                            <ResourceAugmentationTemplate serviceSlug={serviceData?.id || slug} />
                        ) : (
                            (() => {
                                const TemplateComponent = TEMPLATE_MAP[categoryData.id.toLowerCase()] || TEMPLATE_MAP[id] || DefaultServiceTemplate;
                                return <TemplateComponent serviceSlug={serviceData?.id || slug} />;
                            })()
                        )}
                        <Blogs2
                            categoryName={blogCategory}
                            title="Related Articles"
                            subtitle="Expert Insights"
                            description="Deep dive into technologies and strategies."
                        />
                    </main>
                    <Footer2 />
                </div>
            </div>

            <ClientWrapper />
        </div>
    );
}

export async function generateStaticParams() {
    const params = [];
    serviceCategories.forEach(category => {
        category.services.forEach(service => {
            params.push({
                id: category.id,
                slug: service.id
            });
            if (category.aliasId) {
                params.push({
                    id: category.aliasId,
                    slug: service.id
                });
            }
            if (service.aliasId) {
                params.push({
                    id: category.id,
                    slug: service.aliasId
                });
            }
        });
    });

    // Explicitly guarantee static params for Resource Augmentation sub-branches
    const raSlugs = ["global-tech", "global-non-tech", "uae-workforce"];
    raSlugs.forEach(slug => {
        params.push({ id: "resource-augmentation", slug });
        params.push({ id: "resource-augmentation-2", slug });
    });

    return params;
}
