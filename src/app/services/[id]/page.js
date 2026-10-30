import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import Contact2 from "@/components/sections/contacts/Contact2";
import HeroInner from "@/components/sections/hero/HeroInner";
import BranchShowcase from "@/components/sections/services/BranchShowcase";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import { serviceCategories } from "@/data/servicesData";
import { constructMetadata } from "@/libs/seo";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { getServiceSchema, getUnifiedSchema } from "@/data/schema";
import { redirect } from "next/navigation";
import getALlServices from "@/libs/getALlServices";

export async function generateStaticParams() {
    const categories = serviceCategories.map((category) => ({
        id: category.id,
    }));
    const services = getALlServices().map((service) => ({
        id: service.id,
    }));
    return [...categories, ...services];
}

export async function generateMetadata({ params }) {
    const { id: rawId } = await params;
    const id = rawId.replace(/\/$/, "").toLowerCase();
    const targetId = id === 'it-professional-staffing' ? 'digital-engineering-solutions' : id;
    let category = serviceCategories.find(c => c.id.toLowerCase() === targetId || (c.aliasId && c.aliasId.toLowerCase() === targetId));

    if (!category) {
        const service = getALlServices().find(s => s.id.toLowerCase() === id || (s.aliasId && s.aliasId.toLowerCase() === id));
        if (service) {
            category = serviceCategories.find(c => c.id === service.categoryId);
        }
    }

    if (!category) {
        return constructMetadata({
            title: "Service Category - enfycon",
            description: "Discover our specialized services.",
            pathname: `/services/${id}`,
        });
    }

    return constructMetadata({
        title: category.metaTitle || `${category.name} - Services - enfycon`,
        description: category.metaDescription || category.desc || "Discover our specialized services.",
        pathname: `/services/${category.id}`,
    });
}

export default async function ServiceCategoryPage({ params }) {
    const { id: rawId } = await params;
    const id = rawId.replace(/\/$/, "").toLowerCase();
    const targetId = id === 'it-professional-staffing' ? 'digital-engineering-solutions' : id;
    const category = serviceCategories.find(c => c.id.toLowerCase() === targetId || (c.aliasId && c.aliasId.toLowerCase() === targetId));

    if (!category) {
        const service = getALlServices().find(s => s.id.toLowerCase() === id || (s.aliasId && s.aliasId.toLowerCase() === id));
        if (service) {
            redirect(`/services/${service.categoryId}/${service.id}`);
        }
    }

    // Fallback title if category not found (though generateStaticParams handles valid paths)
    const pageTitle = category ? category.name : "Services";
    const pageText = category ? (category.desc || category.title) : "Explore our specialized services.";
    const breadcrums = [
        { name: "Services", path: "/services" },
        { name: pageTitle, path: `/services/${id}` }
    ];

    const schema = getServiceSchema(id);

    return (
        <div>
            <SchemaMarkup schema={getUnifiedSchema(schema)} />
            <BackToTop />
            <Header />
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <main>
                        <HeaderSpace />
                        <HeroInner 
                            title={pageTitle} 
                            text={pageText} 
                            breadcrums={breadcrums} 
                            image={category ? (category.img || category.img4) : undefined} 
                        />
                        <BranchShowcase category={category} />
                        <Contact2 />
                    </main>
                    <Footer2 />
                </div>
            </div>

            <ClientWrapper />
        </div>
    );
}
