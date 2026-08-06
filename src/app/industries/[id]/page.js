import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import IndustryDetailsMain from "@/components/layout/main/IndustryDetailsMain";
import Cta from "@/components/sections/cta/Cta";
import BackToTop from "@/components/shared/others/BackToTop";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import { industriesData } from "@/data/industriesData";
import { notFound } from "next/navigation";

const items = industriesData;

import { constructMetadata, generateDynamicMetadata } from "@/libs/seo";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { generateIndustrySchema, getUnifiedSchema } from "@/data/schema";

export async function generateMetadata({ params }) {
    return generateDynamicMetadata({
        params,
        items,
        resourceName: "Industry",
        keywordContext: (item) => {
            const longDesc = item.longDesc?.join(" ") || "";
            const challenges = item.challenges?.map(c => `${c.title} ${c.desc}`).join(" ") || "";
            const benefits = item.benefits?.map(b => `${b.title} ${b.desc}`).join(" ") || "";
            const solutions = item.solutions?.map(s => `${s.title} ${s.desc}`).join(" ") || "";
            return `${item.title} ${item.desc} ${longDesc} ${challenges} ${benefits} ${solutions}`;
        }
    });
}

import Blogs2 from "@/components/sections/blogs/Blogs2";
import { getBlogCategoryForEntity } from "@/utils/blogCategoryMapping";

export default async function IndustryDetails({ params }) {
    const { id } = await params;

    // Check using string, aliasId, or aliases comparison
    const isExistItem = items?.find(({ id: id1, aliasId, aliases }) => 
        id1 === id || aliasId === id || (aliases && aliases.includes(id))
    );

    if (!isExistItem) {
        notFound();
    }

    const blogCategory = getBlogCategoryForEntity('industry', isExistItem.id);

    const schema = generateIndustrySchema(isExistItem);

    return (
        <div>
            <SchemaMarkup schema={getUnifiedSchema(schema)} />
            <BackToTop />
            <Header />

            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <HeaderSpace />
                    <main>
                        <IndustryDetailsMain currentItemId={isExistItem.id} />
                        <Blogs2
                            categoryName={blogCategory}
                            title="Industry Insights"
                            subtitle="Latest Trends"
                            description="Stay ahead with our latest research and case studies."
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
    const paramsList = [];
    items?.forEach(item => {
        paramsList.push({ id: item.id.toString() });
        if (item.aliasId) paramsList.push({ id: item.aliasId.toString() });
        if (item.aliases) {
            item.aliases.forEach(alias => {
                paramsList.push({ id: alias.toString() });
            });
        }
    });

    // Remove duplicates
    const uniqueParams = Array.from(new Set(paramsList.map(p => p.id))).map(id => ({ id }));
    return uniqueParams;
}
