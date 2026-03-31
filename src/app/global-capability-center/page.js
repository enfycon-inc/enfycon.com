// import React from "react";
// import Header from "@/components/layout/header/Header";
// import HeaderSpace from "@/components/shared/others/HeaderSpace";
// import BackToTop from "@/components/shared/others/BackToTop";
// import Footer2 from "@/components/layout/footer/Footer2";
// import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
// import SchemaMarkup from "@/components/shared/SchemaMarkup";
// import { getUnifiedSchema, GCC_PAGE_SCHEMA } from "@/data/schema";
// import { constructMetadata } from "@/libs/seo";

// // New Premium GCC Solutions Components (PDF Pages 8–17)
// import GccHero from "@/components/gcc-solutions/GccHero";
// import GccHub from "@/components/gcc-solutions/GccHub";
// import GccMarket from "@/components/gcc-solutions/GccMarket";
// import GccSolutionOverview from "@/components/gcc-solutions/GccSolutionOverview";
// import GccServices from "@/components/gcc-solutions/GccServices";
// import GccCallToAction from "@/components/gcc-solutions/GccCallToAction";

// export const metadata = constructMetadata({
//   title: "GCC Solutions & Coworking in Bhubaneswar | enfycon",
//   description: "enfycon is Odisha's premier GCC enablement partner — offering 40,000 sq. ft. of premium coworking space, enterprise IT, cybersecurity, and talent solutions in Bhubaneswar.",
//   image: "/images/gcc/gcc-office-hero.png",
// });

// export default function GCCPage() {
//   return (
//     <div className="bg-white">
//       <SchemaMarkup schema={getUnifiedSchema(GCC_PAGE_SCHEMA)} />
//       <BackToTop />
//       <Header />

//       <div id="smooth-wrapper">
//         <div id="smooth-content">
//           <main className="overflow-x-hidden">
//             <HeaderSpace />

//             {/* Page 8 — About enfycon: A Partner in Innovation & Growth */}
//             <GccHero />

//             {/* Pages 9–10 — Bhubaneswar: A Rising GCC Hub */}
//             <GccHub />

//             {/* Pages 11–12 — Market Analysis, Competitive Landscape & Target Segments */}
//             <GccMarket />

//             {/* Pages 13–14 — Proposed Solution: Workspace + Technology + Talent */}
//             <GccSolutionOverview />

//             {/* Pages 14–16 — Integrated Service Ecosystem & Revenue Model */}
//             <GccServices />

//             {/* Pages 16–17 — Risk Mitigation, Conclusion & CTA */}
//             <GccCallToAction />

//           </main>
//           <Footer2 />
//         </div>
//       </div>

//       <ClientWrapper />
//     </div>
//   );
// }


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
