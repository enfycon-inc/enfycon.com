
import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import { serviceCategories } from "@/data/servicesData";
import { notFound } from "next/navigation";
import { generateDynamicMetadata } from "@/libs/seo";
import getALlServices from "@/libs/getALlServices";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { generateSubServiceSchema } from "@/data/schema";

// Import Templates
import AIServiceTemplate from "@/components/templates/services/AIServiceTemplate";
import StaffingServiceTemplate from "@/components/templates/services/StaffingServiceTemplate";
import DefaultServiceTemplate from "@/components/templates/services/DefaultServiceTemplate";
import CyberSecurityServiceTemplate from "@/components/templates/services/CyberSecurityServiceTemplate";
import ModernServiceTemplate from "@/components/templates/services/ModernServiceTemplate";
import DigitalEngineeringServiceTemplate from "@/components/templates/services/DigitalEngineeringServiceTemplate";
import ResourceAugmentationTemplate from "@/components/templates/services/ResourceAugmentationTemplate";

const items = getALlServices();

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
        idParamName: "slug"
    });
}

import Blogs2 from "@/components/sections/blogs/Blogs2";
import { getBlogCategoryForEntity } from "@/utils/blogCategoryMapping";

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
    let serviceData = categoryData.services.find(s =>
        s.id.toLowerCase() === slug || (s.aliasId && s.aliasId.toLowerCase() === slug)
    );

    if (!serviceData && (
        slug === "us-technology-resource-augmentation" ||
        slug === "domestic-resource-augmentation" ||
        slug === "offshore-dedicated-resources" ||
        slug === "us-it-staffing" ||
        slug === "domestic-it-staffing" ||
        slug === "offshore-dedicated-teams"
    )) {
        serviceData = categoryData.services.find(s => s.id === "resource-augmentation");
    }

    if (!serviceData) {
        notFound();
    }

    const isResourceAugmentation =
        slug === "resource-augmentation" ||
        slug === "global-engineering" ||
        serviceData.id === "resource-augmentation" ||
        serviceData.aliasId === "global-engineering" ||
        slug === "onshore-engineering" ||
        slug === "us-technology-resource-augmentation" ||
        slug === "domestic-resource-augmentation" ||
        slug === "offshore-dedicated-resources" ||
        slug === "us-it-staffing" ||
        slug === "domestic-it-staffing" ||
        slug === "offshore-dedicated-teams";

    // Select the appropriate template based on the category ID (or aliasId)
    const TemplateComponent = isResourceAugmentation
        ? ResourceAugmentationTemplate
        : (TEMPLATE_MAP[categoryData.id.toLowerCase()] || TEMPLATE_MAP[id] || DefaultServiceTemplate);

    const blogCategory = getBlogCategoryForEntity('service', categoryData.id);

    return (
        <div>
            <SchemaMarkup schema={generateSubServiceSchema(categoryData, serviceData)} />
            <BackToTop />
            <Header />

            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <main>
                        <HeaderSpace />
                        {/* Render the selected template, passing the service slug */}
                        <TemplateComponent serviceSlug={serviceData.id} />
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
    return params;
}
