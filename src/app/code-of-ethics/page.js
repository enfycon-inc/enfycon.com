import React from "react";
import "./ethics.css";

// Layout Components
import Header from "@/components/layout/header/Header";
import Footer2 from "@/components/layout/footer/Footer2";
import BackToTop from "@/components/shared/others/BackToTop";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import HeaderSpace from "@/components/shared/others/HeaderSpace";

// Modular Components
import EthicsHero from "./_components/EthicsHero";
import EthosPillars from "./_components/EthosPillars";
import EthicalStandards from "./_components/EthicalStandards";
import CommitmentPledge from "./_components/CommitmentPledge";

import { constructMetadata } from "@/libs/seo";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { ETHICS_PAGE_SCHEMA, getUnifiedSchema } from "@/data/schema";

export const metadata = constructMetadata({
    title: "Code of Business Conduct and Ethics | enfycon",
    description: "Our Code of Ethics serves as a guiding star to ethical business conduct. Discover our commitment to excellence, integrity, and accountability.",
    pathname: "/code-of-ethics",
});

const CodeOfEthicsPage = () => {
    const ethosValues = [
        {
            letter: "E",
            title: "Excellence in Execution",
            desc: "Striving for the highest quality benchmarks in every digital solution we engineer.",
            icon: "fa-solid fa-award",
        },
        {
            letter: "T",
            title: "Trust & Transparency",
            desc: "Building radical transparency and reliable partnerships across global borders.",
            icon: "fa-solid fa-handshake-simple",
        },
        {
            letter: "H",
            title: "Honesty & Accountability",
            desc: "Conducting every interaction with unwavering moral clarity and truth.",
            icon: "fa-solid fa-scale-balanced",
        },
        {
            letter: "O",
            title: "Ownership & Integrity",
            desc: "Taking full accountability for our impact on clients, society, and the future.",
            icon: "fa-solid fa-fingerprint",
        },
        {
            letter: "S",
            title: "Sustainable Global Impact",
            desc: "Innovating responsibly to create a lasting, positive footprint on the world.",
            icon: "fa-solid fa-leaf",
        },
    ];

    const ethicsSections = [
        {
            id: "integrity",
            title: "1. Doing the Right Thing",
            desc: "We always act with honesty. We do not tolerate any bad behavior and we protect those who speak up when they see something wrong.",
            image: "/images/ethics/ethics-human.png"
        },
        {
            id: "workplace",
            title: "2. Good Workplace Culture",
            desc: "We provide a safe and friendly office for everyone. We treat all people equally and give everyone a fair chance to grow.",
            image: "/images/ethics/culture-human.png"
        },
        {
            id: "assets",
            title: "3. Protecting Our Tools and Data",
            desc: "We take good care of the company's equipment and information. We keep our clients' data private and safe.",
            image: "/images/ethics/security-human.png"
        },
        {
            id: "ip",
            title: "4. Using Technology Correcty",
            desc: "We respect the work of others. We use software and tools properly and follow the rules when creating new things.",
            image: "/images/ethics/ip-human.png"
        },
        {
            id: "business",
            title: "5. Working with Partners",
            desc: "We work with our partners and vendors in an open way. We only work with people who share our values.",
            image: "/images/ethics/external-human.png"
        },
        {
            id: "legal",
            title: "6. Following the Laws",
            desc: "We follow all laws and rules. We never accept bribes or do anything illegal to get ahead in business.",
            image: "/images/ethics/legal-human.png"
        },
        {
            id: "conflict",
            title: "7. Avoiding Conflicts",
            desc: "We are honest about our personal interests. We make sure our personal lives don't interfere with our work at enfycon.",
            image: "/images/ethics/conflict-human.png"
        },
        {
            id: "reporting",
            title: "8. Speaking Up",
            desc: "We encourage everyone to speak up if they see a problem. We keep reports private and never punish anyone for being honest.",
            image: "/images/ethics/reporting-human.png"
        },
        {
            id: "leadership",
            title: "9. Leading by Example",
            desc: "Our leaders show us the right way to behave. They help us solve problems and make sure we all follow these rules.",
            image: "/images/ethics/leadership-human.png"
        },
        {
            id: "social",
            title: "10. Helping the Community",
            desc: "We use technology for good things. We handle our work in a way that helps the planet and the people around us.",
            image: "/images/ethics/social-human.png"
        }
    ];

    return (
        <div className="ethics-page-wrapper">
            <SchemaMarkup schema={getUnifiedSchema(ETHICS_PAGE_SCHEMA)} />
            <BackToTop />
            <Header />
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <main>
                        <HeaderSpace />

                        <EthicsHero
                            title={<>Our Simple Guide to Professional & <span className="text-grad-eth">Business Ethics</span></>}
                            subtitle="Trust and Honesty at Work"
                            desc="At enfycon, our rules are simple: we promise to treat our people, our partners, and the world with the highest level of honesty and respect every day."
                            image="/images/ethics/laptop_ethics_hero.png"
                        />

                        <EthosPillars
                            values={ethosValues}
                        />

                        <EthicalStandards
                            sections={ethicsSections}
                            title="Code of Conduct Standards"
                            subtitle="Official Policy Guidelines"
                        />

                        <CommitmentPledge 
                            title="A Pledge to Integrity"
                            desc="Every member of the enfycon family is unified by these principles. We lead with honesty, act with transparency, and prioritize ethics over profit—every single day."
                            image="/images/ethics/ethics-commitment-bg.png"
                        />
                    </main>
                    <Footer2 />
                </div>
            </div>
            <ClientWrapper />
        </div>
    );
};

export default CodeOfEthicsPage;
