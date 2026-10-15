// Data repository for the 3 Resource Augmentation Sub-Branches (V2)
// 100% aligned with the structure and layout of ResourceAugmentationTemplate

export const subBranchDataV2 = {
    "global-tech": {
        id: "global-tech",
        slug: "global-tech",
        title: "Global Tech Augmentation",
        shortTitle: "Tech Augmentation",
        tagline: "Elite Engineering Capacity. Zero Recruitment Friction.",
        desc: "Deploy pre-vetted senior software engineers, cloud architects, AI/ML practitioners, and cybersecurity specialists into your development sprints within 24 to 48 hours.",
        catchyTitle: "Scale Your Technical Velocity with the World's Top 3% Engineers.",
        img: "/images/service/global-tech-hero.jpg",
        img4: "/images/service/global-tech-hero.jpg",
        breadcrums: [
            { name: "Services", path: "/services" },
            { name: "Resource Augmentation", path: "/services/resource-augmentation" },
            { name: "Global Tech Augmentation", path: "/services/resource-augmentation/global-tech" }
        ],
        overview: "Modern digital acceleration demands agile engineering capability, not protracted hiring cycles.\n\nWhether you are scaling an enterprise product, migrating core infrastructure to multi-cloud, or building proprietary Generative AI architectures, finding certified talent with production experience can stall release roadmaps.\n\nEnfycon’s Global Tech Augmentation bridges this gap. We supply senior software engineers, architects, and DevOps leads vetted through rigorous multi-stage coding evaluations and system design interviews.\n\nOur engineers integrate directly into your Jira boards, GitHub repositories, and daily standups—matching your timezone with 4 to 8 hours of daily overlap and adhering to your security and IP protocols from Day 1.",
        
        modelsTitle: "Specialized Tech Augmentation Models",
        modelsSubtitle: "From individual senior specialists to turnkey autonomous engineering pods, choose the delivery model calibrated to your technical roadmap.",
        models: [
            {
                id: "dedicated-engineers",
                number: "01",
                title: "Individual Senior Specialists",
                tagline: "Targeted Expertise. Immediate Sprint Impact.",
                description: "Embed pre-vetted senior developers and specialized architects into your existing squads. Ideal for overcoming skill bottlenecks in modern stacks, accelerating backlog burn-down, or mastering complex architectural refactors.",
                bestFor: "Teams with strong technical management seeking specialized contributors in Full-Stack, AI/ML, Cloud, or DevOps.",
                items: [
                    "Full-Stack: React, Next.js, Node.js, Go, Python, Java",
                    "Cloud & DevOps: AWS, Azure, GCP, Kubernetes, Terraform",
                    "Data & AI: Databricks, Snowflake, PyTorch, LangChain",
                    "Cybersecurity: AppSec, Pen Testing, SOC Operations"
                ],
                specs: [
                    { label: "Deployment SLA", val: "24–48 Hours", icon: "fa-solid fa-bolt" },
                    { label: "Timezone Overlap", val: "4–8 Hours (US/EU/APAC)", icon: null },
                    { label: "Engagement Type", val: "Contract / C2H / Direct", icon: null }
                ],
                highlights: [
                    "Top 3% vetting: LeetCode hard + architecture challenges",
                    "Direct PR contributions within first 48 hours",
                    "Zero long-term lock-in; scale up or down monthly",
                    "100% IP assignment and NDA compliance guaranteed"
                ],
                icon: "fa-regular fa-code",
                image: "/images/service/us-it-staffing.png",
                route: "/contact-us"
            },
            {
                id: "engineering-pods",
                number: "02",
                title: "Autonomous Engineering Pods",
                tagline: "Turnkey Delivery Squads. Rapid Feature Velocity.",
                description: "Deploy a complete, high-performance product squad comprising a Technical Lead, Full-Stack Engineers, DevOps/SRE, and QA Automation specialists managed under your product vision.",
                bestFor: "Organizations launching new digital products, greenfield initiatives, or high-priority feature sets with tight release deadlines.",
                items: [
                    "Tech Lead / Architect (Governance & Architecture)",
                    "3–6 Senior Full-Stack & Backend Developers",
                    "Dedicated DevOps & CI/CD Automation Specialist",
                    "Full-Cycle QA Automation Engineer (Playwright/Cypress)"
                ],
                specs: [
                    { label: "Deployment SLA", val: "1–2 Weeks", icon: "fa-solid fa-bolt" },
                    { label: "Timezone Overlap", val: "Full Working Day Overlap", icon: null },
                    { label: "Engagement Type", val: "Dedicated Pod / Sprint-Based", icon: null }
                ],
                highlights: [
                    "Pre-synchronized team with established delivery rituals",
                    "Continuous CI/CD and automated test coverage setup",
                    "Product Owner maintains 100% roadmap prioritization",
                    "Measurable sprint velocity metrics delivered weekly"
                ],
                icon: "fa-regular fa-cubes",
                image: "/images/service/domestic-it-staffing.png",
                route: "/contact-us"
            },
            {
                id: "offshore-gcc",
                number: "03",
                title: "Global Capability Centers (GCC)",
                tagline: "Dedicated Offshore R&D. Enterprise Scalability.",
                description: "Establish your dedicated offshore technology center in India with Enfycon managing talent acquisition, state-of-the-art infrastructure, legal compliance, and IT security while you control tech direction.",
                bestFor: "Enterprises seeking a sustainable 40–60% cost optimization while scaling 20+ engineering personnel under unified corporate culture.",
                items: [
                    "Dedicated secure facility and custom workstations",
                    "Turnkey payroll, benefits, and local statutory compliance",
                    "SOC 2 and ISO 27001 physical & network security",
                    "Long-term career pathways ensuring >92% retention"
                ],
                specs: [
                    { label: "Deployment SLA", val: "3–4 Weeks", icon: "fa-solid fa-bolt" },
                    { label: "Timezone Overlap", val: "Blended (Follow-the-Sun)", icon: null },
                    { label: "Engagement Type", val: "Long-Term Dedicated GCC", icon: null }
                ],
                highlights: [
                    "Over 50% cost savings compared to US/EU domestic hiring",
                    "Seamless transition to Build-Operate-Transfer (BOT)",
                    "Unified engineering standards and continuous training",
                    "Zero administrative or local compliance overhead"
                ],
                icon: "fa-regular fa-globe",
                image: "/images/service/offshore-dedicated-teams.png",
                route: "/contact-us"
            }
        ],

        comparison: {
            summary: "Traditional IT staffing focuses on keyword-matched resumes, resulting in lengthy trial-and-error interview loops. Enfycon's Tech Augmentation delivers production-ready engineering capacity pre-screened on live repositories.",
            traditional: {
                title: "Traditional IT Staffing",
                focus: "Keyword-based resume matching through generalist recruiters, resulting in high interview drop-off and unpredictable coding ability.",
                steps: [
                    "Open Requisition",
                    "Job Board Posting",
                    "Resume Filtering",
                    "Multiple Interview Rounds",
                    "Offer Negotiations",
                    "60–90 Day Notice"
                ]
            },
            augmentation: {
                title: "Enfycon Tech Augmentation",
                focus: "Hands-on technical assessment by principal architects, delivering pre-tested engineers ready for immediate commit-level productivity.",
                steps: [
                    "Architecture Audit",
                    "Curated Top 3% Pool",
                    "Technical Code Vetting",
                    "Single Final Client Call",
                    "Day-1 Onboarding",
                    "Sprint Contribution"
                ]
            }
        },

        frameworkTitle: "The Enfycon Technical Augmentation Lifecycle",
        frameworkSubtitle: "A proven, systematic 6-stage engineering onboarding process ensuring high velocity and zero disruption.",
        frameworkStages: [
            {
                step: "01",
                navTitle: "AUDIT",
                title: "Technical Discovery & Stack Audit",
                subtitle: "Architecture & Sprint Capacity Scoping",
                timeframe: "Day 1",
                desc: "We analyze your tech stack, codebase maturity, CI/CD pipeline, and sprint burn-rate to map out exact technical competencies and seniority levels.",
                activities: [
                    "Review system architecture diagrams & repositories",
                    "Audit current team velocity and technical debt hotspots",
                    "Define required timezone overlap & collaboration tooling"
                ],
                deliverable: "Engineering Competency Blueprint",
                deliverableDetail: "Validated and signed off before talent querying."
            },
            {
                step: "02",
                navTitle: "MATCH",
                title: "Curated Talent Pool Querying",
                subtitle: "Automated & Architect-Led Shortlisting",
                timeframe: "< 24 Hours",
                desc: "We query our internal network of over 10,000 pre-screened senior engineers, matching candidate commit histories and domain familiarity with your requirements.",
                activities: [
                    "Filter by stack proficiency (React, Node, Go, AWS, Kubernetes)",
                    "Verify real-world production experience & GitHub contributions",
                    "Pre-confirm availability, timezone willingness & compensation"
                ],
                deliverable: "Curated 3-Candidate Shortlist",
                deliverableDetail: "Delivered within 24–48 hours of requirement confirmation."
            },
            {
                step: "03",
                navTitle: "VET",
                title: "Rigorous Technical Vetting",
                subtitle: "Live Coding & Architecture Assessment",
                timeframe: "Day 2",
                desc: "Every candidate undergoes a mandatory 90-minute live coding challenge, system design defense, and communicative English proficiency evaluation.",
                activities: [
                    "Algorithmic problem-solving & data structure checks",
                    "System design: microservices, concurrency & caching",
                    "Clean code, test coverage, and documentation standards"
                ],
                deliverable: "Technical Vetting & Scorecard Report",
                deliverableDetail: "Includes candidate recording, code submission, and score."
            },
            {
                step: "04",
                navTitle: "SELECT",
                title: "Client Technical Review",
                subtitle: "Final Conversation & Chemistry Check",
                timeframe: "Days 2–3",
                desc: "Your engineering lead conducts a targeted 30–45 minute conversation to confirm cultural alignment and technical comfort before welcoming the engineer.",
                activities: [
                    "Direct peer-to-peer technical discussion",
                    "Review specific past projects and architectural decisions",
                    "Mutual confirmation of sprint expectations and working style"
                ],
                deliverable: "Mutual Engagement Confirmation",
                deliverableDetail: "Candidate locked in with guaranteed Day-1 start."
            },
            {
                step: "05",
                navTitle: "PROVISION",
                title: "Zero-Trust Provisioning & Day-1 Setup",
                subtitle: "Frictionless Tooling & Environment Access",
                timeframe: "Day 3–4",
                desc: "We ensure full NDA and IP assignment execution, secure hardware provisioning, SSO credentials, and repository access so Day 1 is productive.",
                activities: [
                    "Secure VPN, GitHub/GitLab, and Jira onboarding",
                    "Strict IP protection, bilateral NDA, and background checks",
                    "First pull request submitted within the initial 48 hours"
                ],
                deliverable: "Day-1 Active Sprint Deployment",
                deliverableDetail: "Full environment integration verified."
            },
            {
                step: "06",
                navTitle: "GOVERN",
                title: "Velocity Governance & Scaling",
                subtitle: "Continuous Performance Monitoring",
                timeframe: "Ongoing",
                desc: "Our Technical Delivery Manager tracks sprint velocity, PR turnaround times, and team satisfaction, facilitating instant scaling as milestones change.",
                activities: [
                    "Bi-weekly sprint retrospectives and feedback loops",
                    "Continuous professional development & stack certifications",
                    "Seamless addition of engineers as project scope grows"
                ],
                deliverable: "Sprint Velocity & Performance Dashboard",
                deliverableDetail: "Real-time metrics provided monthly."
            }
        ],

        challenges: [
            {
                title: "Prolonged Recruitment Cycles",
                desc: "Enterprise tech vacancies average 68 days to fill domestically, causing missed sprint deadlines, delayed releases, and product roadmap churn.",
                icon: "fa-regular fa-clock"
            },
            {
                title: "Skyrocketing Domestic Costs",
                desc: "High local salaries, benefits, and agency recruiting fees make expanding internal engineering capacity cost-prohibitive for fast-growing initiatives.",
                icon: "fa-regular fa-dollar-sign"
            },
            {
                title: "Unpredictable Candidate Quality",
                desc: "Resumes often exaggerate stack proficiency, resulting in costly onboarding failures and substandard code that introduces critical technical debt.",
                icon: "fa-regular fa-shield-exclamation"
            },
            {
                title: "Timezone & Communication Lag",
                desc: "Unstructured offshore freelancing often fails due to zero working overlap, poor English fluency, and lack of accountability to agile sprint ceremonies.",
                icon: "fa-regular fa-globe"
            },
            {
                title: "Critical Architecture & Security Debt",
                desc: "Rushing releases without senior code reviews and architectural oversight introduces severe vulnerabilities and scalability bottlenecks.",
                icon: "fa-regular fa-shield-halved"
            },
            {
                title: "Key-Person Dependency & Churn",
                desc: "Losing a solo full-stack or DevOps specialist halts sprint momentum, while knowledge silos create dangerous single points of failure.",
                icon: "fa-regular fa-user-gear"
            }
        ],

        keyBenefitsDescription: "Evaluate whether your organization faces these high-priority technological scenarios requiring immediate, high-velocity engineering firepower.",
        keyBenefits: [
            {
                title: "Urgent Product Roadmap Deadlines",
                icon: "fa-regular fa-rocket",
                items: [
                    "Critical feature releases with impending deadlines requiring immediate senior engineering capacity without hiring delays."
                ]
            },
            {
                title: "Legacy Stack Modernization & Cloud",
                icon: "fa-regular fa-cloud",
                items: [
                    "Migrate monolithic architectures to cloud-native microservices, Kubernetes containers, and Terraform Infrastructure as Code."
                ]
            },
            {
                title: "Generative AI & Data Pipeline Buildout",
                icon: "fa-regular fa-brain",
                items: [
                    "Integrate LLMs, vector search, and production data pipelines with Databricks, Snowflake, and automated CI/CD."
                ]
            },
            {
                title: "Specialized Skill Gaps on Demand",
                icon: "fa-regular fa-key",
                items: [
                    "Access specialized expertise in cybersecurity, cryptography, or niche stacks for 3–6 months without permanent hiring overhead."
                ]
            },
            {
                title: "Global 24/7 Follow-the-Sun SRE",
                icon: "fa-regular fa-server",
                items: [
                    "Ensure around-the-clock site reliability engineering, production monitoring, and zero-downtime maintenance across timezones."
                ]
            },
            {
                title: "Elastic Budget & Headcount Flexibility",
                icon: "fa-regular fa-chart-line",
                items: [
                    "Scale engineering squads up or down on demand with predictable monthly operational expenses (OpEx) and zero severance risk."
                ]
            }
        ],

        whyUsItems: [
            {
                title: "Top 3% Vetted Talent",
                desc: "Every engineer passes our rigorous multi-stage technical screening, including live coding, system design, and algorithmic problem-solving before you interview them.",
                icon: "fa-solid fa-code-check"
            },
            {
                title: "48-Hour Shortlist Guarantee",
                desc: "We deliver matched candidate profiles within 24 to 48 hours of requirement scoping, eliminating the standard multi-month agency lag.",
                icon: "fa-solid fa-bolt-lightning"
            },
            {
                title: "4–8 Hours Timezone Overlap",
                desc: "Our engineers adjust their schedules to provide direct overlap with US (EST/PST), European, or GCC business hours for daily syncs and real-time pair programming.",
                icon: "fa-solid fa-clock-rotate-left"
            },
            {
                title: "Zero-Risk 2-Week Trial",
                desc: "Begin with a 2-week risk-free trial. If an engineer doesn't meet your performance standards, we replace them immediately at zero additional cost.",
                icon: "fa-solid fa-shield-halved"
            },
            {
                title: "Direct Repository Integration",
                desc: "Our engineers commit code directly to your GitHub/GitLab repositories with strict IP protection, bilateral NDAs, and automated CI/CD checks.",
                icon: "fa-solid fa-code-branch"
            },
            {
                title: "Elastic Scaling Flexibility",
                desc: "Scale engineering capacity up or down according to roadmap milestones with transparent monthly billing and zero severance liabilities.",
                icon: "fa-solid fa-sliders"
            }
        ],

        faqs: [
            {
                question: "How quickly can an augmented software engineer start on our project?",
                answer: "We provide vetted candidate profiles within 24 to 48 hours. Once you interview and select the candidate, onboarding and Day-1 tooling provisioning typically takes 2 to 4 business days."
            },
            {
                question: "How do you evaluate and vet candidate technical competence?",
                answer: "Our vetting protocol is led by Principal Architects and includes 3 stages: (1) In-depth resume and GitHub commit verification, (2) 90-minute live algorithmic and stack-specific coding exam, and (3) System design and communication evaluation."
            },
            {
                question: "Will augmented engineers adapt to our time zone and daily ceremonies?",
                answer: "Yes. All augmented engineers commit to a minimum of 4 to 8 hours of working overlap with your primary timezone, ensuring they actively participate in your daily standups, sprint planning, and ad-hoc Slack/Teams discussions."
            },
            {
                question: "Who retains ownership of the code and intellectual property?",
                answer: "You do. 100% of all intellectual property, source code, documentation, and work product belongs exclusively to your company under strictly enforced bilateral NDAs and assignment contracts."
            },
            {
                question: "What happens if an engineer isn't the right fit for our squad?",
                answer: "We offer a 2-week risk-free trial period. If you feel a candidate is not matching your velocity or technical standards, notify us and we will replace the engineer immediately without disrupting your billing."
            },
            {
                question: "Can we transition augmented engineers to full-time direct employees?",
                answer: "Yes. We offer transparent Contract-to-Hire (C2H) conversion pathways after a specified engagement duration, allowing you to permanently hire engineers who have proven their value on your codebase."
            }
        ],

        cta: {
            title: "Ready to Supercharge Your Engineering Velocity?",
            desc: "Stop letting hiring friction delay critical software milestones. Access pre-screened senior engineers ready to contribute to your codebase this week.",
            btnText: "Request Tech Talent Shortlist",
            btnLink: "/contact-us"
        }
    },

    "global-non-tech": {
        id: "global-non-tech",
        slug: "global-non-tech",
        title: "Global Non-Tech Augmentation",
        shortTitle: "Non-Tech Augmentation",
        tagline: "Agile Leadership. User Experience. Operational Velocity.",
        desc: "Strengthen your digital product squads with experienced Product Managers, Scrum Masters, UI/UX Designers, Business Analysts, and Growth Operations professionals.",
        catchyTitle: "Elevate Product Execution with World-Class Agile & Design Talent.",
        img: "/images/service/global-non-tech-hero.jpg",
        img4: "/images/service/global-non-tech-hero.jpg",
        breadcrums: [
            { name: "Services", path: "/services" },
            { name: "Resource Augmentation", path: "/services/resource-augmentation" },
            { name: "Global Non-Tech Augmentation", path: "/services/resource-augmentation/global-non-tech" }
        ],
        overview: "World-class engineering requires equally world-class product leadership and design execution.\n\nGreat code without clear product requirements, streamlined sprint orchestration, or intuitive user journeys often results in delayed launches and missed user adoption. Building internal product teams, however, is time-consuming and rigid.\n\nEnfycon’s Global Non-Tech Augmentation embeds senior digital product managers, certified scrum masters, design system architects, and technical business analysts directly into your organization.\n\nOur practitioners bring cross-industry domain experience, working seamlessly within your Jira, Figma, Miro, and Notion workspaces to define PRDs, refine sprint backlogs, conduct user research, and ensure cross-functional execution.",

        modelsTitle: "Tailored Product & Design Augmentation Models",
        modelsSubtitle: "From individual sprint leads to integrated product-design pods, find the operational talent your enterprise roadmap requires.",
        models: [
            {
                id: "product-leads",
                number: "01",
                title: "Embedded Product & Agile Leads",
                tagline: "Strategic Roadmap Ownership. Sprint Discipline.",
                description: "Integrate seasoned Product Managers and Certified Scrum Masters into your squads. They bridge executive vision with development execution, writing granular user stories and orchestrating agile ceremonies.",
                bestFor: "Organizations with development squads lacking dedicated product leadership, clear user acceptance criteria, or structured sprint rituals.",
                items: [
                    "Technical Product Managers (TPMs)",
                    "Certified Scrum Masters (CSM / PSM)",
                    "Agile Coaches & Release Train Engineers",
                    "Jira, Confluence & Linear Workspace Architects"
                ],
                specs: [
                    { label: "Deployment SLA", val: "48–72 Hours", icon: "fa-solid fa-bolt" },
                    { label: "Timezone Overlap", val: "Full Working Day Overlap", icon: null },
                    { label: "Engagement Type", val: "Fractional or Full-Time", icon: null }
                ],
                highlights: [
                    "Expertise in SaaS, FinTech, eCommerce, and Enterprise Health",
                    "Granular PRDs, user stories, and acceptance criteria",
                    "Sprint velocity tracking and dependency management",
                    "Direct alignment with engineering leads and stakeholders"
                ],
                icon: "fa-regular fa-clipboard-check",
                image: "/images/service/us-it-staffing.png",
                route: "/contact-us"
            },
            {
                id: "design-specialists",
                number: "02",
                title: "UI/UX & Product Design Specialists",
                tagline: "Human-Centered Design. Scalable Systems.",
                description: "Deploy senior product designers who conduct user research, craft clickable high-fidelity prototypes, and build scalable Figma design systems for rapid developer handoff.",
                bestFor: "Teams launching new mobile/web applications or redesigning complex enterprise dashboards requiring modern UX benchmarks.",
                items: [
                    "Senior UI/UX & Interaction Designers",
                    "Figma Design System & Token Specialists",
                    "UX Researchers & Usability Testers",
                    "Wireframing, Prototyping & Micro-interactions"
                ],
                specs: [
                    { label: "Deployment SLA", val: "1–2 Weeks", icon: "fa-solid fa-bolt" },
                    { label: "Timezone Overlap", val: "4–6 Hours Collaborative", icon: null },
                    { label: "Engagement Type", val: "Project-Based or Retainer", icon: null }
                ],
                highlights: [
                    "Production-ready design tokens matching React/CSS",
                    "WCAG 2.1 AA accessibility compliance built-in",
                    "Interactive prototypes for immediate user validation",
                    "Seamless Figma-to-code handoff specifications"
                ],
                icon: "fa-regular fa-pen-nib",
                image: "/images/service/domestic-it-staffing.png",
                route: "/contact-us"
            },
            {
                id: "operations-ba",
                number: "03",
                title: "Business Analysts & Knowledge Ops",
                tagline: "Process Clarity. Comprehensive Documentation.",
                description: "Strengthen project governance with Technical Business Analysts, API Documentation Specialists, and Growth Operations professionals who eliminate communication ambiguity.",
                bestFor: "Enterprises facing complex regulatory requirements, enterprise integrations, or knowledge silos across distributed squads.",
                items: [
                    "Technical Business Analysts (BAs)",
                    "Developer Documentation & Technical Writers",
                    "Growth Operations & Customer Success Leads",
                    "Compliance & Regulatory Process Specialists"
                ],
                specs: [
                    { label: "Deployment SLA", val: "1–2 Weeks", icon: "fa-solid fa-bolt" },
                    { label: "Timezone Overlap", val: "Local / Regional Overlap", icon: null },
                    { label: "Engagement Type", val: "Sprint or Dedicated Pod", icon: null }
                ],
                highlights: [
                    "API reference guides and SDK developer portals",
                    "Process flowcharts, BPMN diagrams, and SLA documentation",
                    "Enterprise customer onboarding and training playbooks",
                    "Zero communication gap between business and technology"
                ],
                icon: "fa-regular fa-chart-pie",
                image: "/images/service/offshore-dedicated-teams.png",
                route: "/contact-us"
            }
        ],

        comparison: {
            summary: "Traditional creative agencies operate as external black boxes delivering static decks and mockups. Enfycon's Non-Tech Augmentation places practitioners directly into your daily sprint workflows for continuous accountability.",
            traditional: {
                title: "Traditional Consultancy / Agency",
                focus: "Detached consultants delivering theoretical presentations, high hourly retainer markups, and zero ongoing sprint accountability.",
                steps: [
                    "Lengthy RFP Scoping",
                    "Static Discovery Workshops",
                    "Isolated Deliverable Creation",
                    "Big Reveal Presentation",
                    "Developer Handoff Friction",
                    "Consultants Depart"
                ]
            },
            augmentation: {
                title: "Enfycon Non-Tech Augmentation",
                focus: "Hands-on practitioners working directly inside your Slack, Jira, and Figma squads, accountable for daily velocity and feature adoption.",
                steps: [
                    "Role & Gap Identification",
                    "Pre-Vetted Portfolio Matching",
                    "Direct Culture Interview",
                    "Day-1 Tooling Integration",
                    "Sprint Backlog Ownership",
                    "Continuous Value Delivery"
                ]
            }
        },

        frameworkTitle: "The Non-Tech Delivery & Integration Framework",
        frameworkSubtitle: "How we embed high-caliber product managers, designers, and analysts into your existing team structure.",
        frameworkStages: [
            {
                step: "01",
                navTitle: "ALIGN",
                title: "Product Gap & Methodology Audit",
                subtitle: "Identifying Process & Leadership Bottlenecks",
                timeframe: "Days 1–2",
                desc: "We analyze your product delivery cycle, sprint ceremonies, backlog clarity, and design-to-development handoffs to pinpoint exact skill requirements.",
                activities: [
                    "Audit current Jira backlog, user stories, and epic roadmaps",
                    "Evaluate design file consistency and developer handoff friction",
                    "Define required domain fluency (e.g., FinTech, SaaS, Healthcare)"
                ],
                deliverable: "Product Operations Assessment",
                deliverableDetail: "Identifies required profiles and working hours."
            },
            {
                step: "02",
                navTitle: "MATCH",
                title: "Portfolio & Case Study Screening",
                subtitle: "Curated Talent with Proven Domain Wins",
                timeframe: "< 48 Hours",
                desc: "We review candidate portfolios, real-world case studies, PRDs, and Figma design systems to present professionals with relevant vertical experience.",
                activities: [
                    "Screen live Figma design systems and UX artifacts",
                    "Verify past product outcomes, retention gains, and revenue impact",
                    "Ensure high English proficiency and cross-functional leadership"
                ],
                deliverable: "Curated Candidate Dossiers",
                deliverableDetail: "Includes portfolio links, case studies, and scorecards."
            },
            {
                step: "03",
                navTitle: "SELECT",
                title: "Practical Scenario Evaluation",
                subtitle: "Real-World Problem-Solving Defense",
                timeframe: "Days 3–4",
                desc: "Candidates participate in a practical scenario assessment—such as prioritizing a mock backlog or critiquing a user onboarding journey.",
                activities: [
                    "45-minute structured interview with your internal leadership",
                    "Scenario-based problem solving and agile decision defense",
                    "Direct evaluation of stakeholder management style"
                ],
                deliverable: "Candidate Selection & Approval",
                deliverableDetail: "Mutual agreement on starting date and objectives."
            },
            {
                step: "04",
                navTitle: "ONBOARD",
                title: "Workspace & Ceremony Integration",
                subtitle: "Frictionless Day-1 Cultural Plug-in",
                timeframe: "Week 1",
                desc: "The specialist is provisioned in your Slack, Teams, Jira, Miro, and Figma workspaces, attending sprint ceremonies from Day 1.",
                activities: [
                    "Execute bilateral NDAs, security clearances, and IP deeds",
                    "Tooling access setup (Figma, Jira, Notion, Confluence)",
                    "Introductory 1:1 sessions with engineering and business leads"
                ],
                deliverable: "Full Workspace Activation",
                deliverableDetail: "Immediate participation in upcoming sprint."
            },
            {
                step: "05",
                navTitle: "EXECUTE",
                title: "Roadmap Acceleration & Backlog Refinement",
                subtitle: "Tangible Sprint Execution",
                timeframe: "Weeks 1–4",
                desc: "Your augmented product lead or designer immediately starts refining epics, producing wireframes, and driving sprint velocity forward.",
                activities: [
                    "Weekly sprint planning, backlog grooming, and standups",
                    "Rapid design iteration and usability testing cycles",
                    "Clarifying acceptance criteria for development engineers"
                ],
                deliverable: "Continuous Sprint Deliverables",
                deliverableDetail: "PRDs, Figma files, and tested user stories."
            },
            {
                step: "06",
                navTitle: "SCALE",
                title: "Flexible Retainer & Capacity Governance",
                subtitle: "Long-Term Retention & Headcount Agility",
                timeframe: "Ongoing",
                desc: "We oversee talent satisfaction, facilitate knowledge documentation, and allow you to scale non-tech headcount up or down smoothly.",
                activities: [
                    "Quarterly performance reviews with client leadership",
                    "Smooth transition between fractional and full-time allocations",
                    "Centralized documentation ensuring zero knowledge loss"
                ],
                deliverable: "Quarterly Impact & Velocity Summary",
                deliverableDetail: "Delivered to senior management."
            }
        ],

        challenges: [
            {
                title: "Ambiguous Product Roadmaps",
                desc: "Engineering teams build features that don't match market needs when user stories lack precise acceptance criteria and UX research.",
                icon: "fa-regular fa-map"
            },
            {
                title: "Design-to-Dev Handoff Bottlenecks",
                desc: "Static graphic mockups with no scalable design tokens cause frontend developers to guess styling, introducing massive visual inconsistency.",
                icon: "fa-regular fa-palette"
            },
            {
                title: "Scrum Ceremony Breakdown",
                desc: "Without experienced agile practitioners, standups devolve into status reports, sprint estimations fail, and releases slip month after month.",
                icon: "fa-regular fa-users-slash"
            },
            {
                title: "High Agency Markups & Overhead",
                desc: "Traditional design and management consultancies bill excessive hourly retainers without committing to the daily success of your engineering sprints.",
                icon: "fa-regular fa-money-bill-trend-up"
            },
            {
                title: "Stakeholder & Engineering Disconnect",
                desc: "Product requirements lost in translation between executive vision and daily sprint tasks, causing misaligned release goals and wasted engineering hours.",
                icon: "fa-regular fa-comments"
            },
            {
                title: "Inconsistent UX & Usability Debt",
                desc: "Without unified Figma design systems and dedicated UX governance, customer-facing interfaces suffer from disjointed workflows and user drop-off.",
                icon: "fa-regular fa-layer-group"
            }
        ],

        keyBenefitsDescription: "Non-tech augmentation is critical when organizations need to unblock product velocity, refine user experiences, or maintain rigorous documentation.",
        keyBenefits: [
            {
                title: "Engineering Backlog Overload",
                icon: "fa-regular fa-list-check",
                items: [
                    "Developers are blocked on user stories and specs, requiring an experienced Technical PM to prioritize and unblock sprint delivery."
                ]
            },
            {
                title: "Modern UI/UX Redesign Initiatives",
                icon: "fa-regular fa-pen-ruler",
                items: [
                    "Your product requires component-driven Figma design systems and intuitive user flows to accelerate customer adoption."
                ]
            },
            {
                title: "Scaling Distributed Agile Squads",
                icon: "fa-regular fa-arrows-split-up-and-left",
                items: [
                    "Multiple remote squads require Certified Scrum Masters to eliminate dependencies and ensure consistent sprint velocity."
                ]
            },
            {
                title: "Technical Writing & Developer Docs",
                icon: "fa-regular fa-book",
                items: [
                    "You need comprehensive API documentation, architecture decision records (ADRs), or clear customer onboarding playbooks."
                ]
            },
            {
                title: "Fractional Product Leadership",
                icon: "fa-regular fa-chess-knight",
                items: [
                    "Access senior product management expertise to shape roadmaps and strategy without full-time executive overhead."
                ]
            },
            {
                title: "Enterprise Compliance & Process Audit",
                icon: "fa-regular fa-file-shield",
                items: [
                    "Document end-to-end workflows, regulatory standards, and standard operating procedures for certification audits."
                ]
            }
        ],

        whyUsItems: [
            {
                title: "Domain-Specialized Leads",
                desc: "Our product managers and designers bring verified expertise in FinTech, Healthcare, Enterprise B2B SaaS, and Logistics.",
                icon: "fa-solid fa-briefcase"
            },
            {
                title: "Figma-to-Code Mastery",
                desc: "Our designers build directly with tokens, Auto Layout, and component variables that translate 1:1 into React and Tailwind code.",
                icon: "fa-solid fa-shapes"
            },
            {
                title: "Deep Tooling Integration",
                desc: "We embed inside your Jira, Slack, Miro, Linear, and Notion environments without demanding changes to your preferred toolchain.",
                icon: "fa-solid fa-puzzle-piece"
            },
            {
                title: "Agile Certified Practitioners",
                desc: "Every Scrum Master and PM holds industry credentials (CSM, CSPO, PSM, SAFe) and has managed real high-velocity release cycles.",
                icon: "fa-solid fa-award"
            },
            {
                title: "Rapid Sprint Onboarding",
                desc: "Our non-technical practitioners are fully provisioned and participate in your backlog groomings and ceremonies within 48 hours.",
                icon: "fa-solid fa-bolt-lightning"
            },
            {
                title: "Outcome & Velocity Governance",
                desc: "We track sprint velocity, ticket completion rates, and stakeholder satisfaction with weekly retrospectives and transparent reporting.",
                icon: "fa-solid fa-chart-line"
            }
        ],

        faqs: [
            {
                question: "What non-technical roles can Enfycon provide through augmentation?",
                answer: "We augment Product Managers (Technical and Growth), Product Owners, Certified Scrum Masters, Agile Coaches, UI/UX Designers, Design System Specialists, User Researchers, Technical Business Analysts, and Technical Writers."
            },
            {
                question: "Can augmented product managers write technical specifications?",
                answer: "Yes. Our Technical Product Managers (TPMs) have software engineering backgrounds and excel at defining API contracts, data models, acceptance criteria, and architecture sequence diagrams."
            },
            {
                question: "How do your designers collaborate with our existing engineers?",
                answer: "Our designers build using production design tokens, component libraries, and interactive Figma prototypes. They participate in sprint demos and conduct design-QA on pull requests to ensure pixel-perfect fidelity."
            },
            {
                question: "Can we hire non-tech specialists on a fractional basis?",
                answer: "Yes. We offer fractional allocations (e.g., 20 hours/week) for specialized roles like UX Researchers, Design System Architects, or Agile Coaches who may not require full 40-hour weekly capacity."
            },
            {
                question: "How do you evaluate candidate portfolios and communication?",
                answer: "We assess real-world case studies, PRD samples, and live Figma files. In addition, all non-tech candidates undergo rigorous communication and stakeholder defense interviews to verify executive presence."
            },
            {
                question: "What tools do augmented team members use?",
                answer: "They seamlessly integrate into your current toolchain, whether it's Jira, Linear, Confluence, Figma, Miro, Slack, Asana, Notion, or ClickUp."
            }
        ],

        cta: {
            title: "Ready to Accelerate Product Execution?",
            desc: "Bridge the gap between vision and engineering reality. Add seasoned product managers, scrum masters, and UX designers to your squad this week.",
            btnText: "Request Non-Tech Talent Shortlist",
            btnLink: "/contact-us"
        }
    },

    "uae-workforce": {
        id: "uae-workforce",
        slug: "uae-workforce",
        title: "UAE Workforce Solutions",
        shortTitle: "UAE Workforce",
        tagline: "Turnkey UAE Talent. Full MOHRE & WPS Compliance.",
        desc: "Deploy on-the-ground technical and corporate specialists across Dubai and Abu Dhabi with turnkey visa sponsorship, MOHRE compliance, and Wages Protection System (WPS) payroll management.",
        catchyTitle: "Scale Your UAE Operations with On-Demand Local & Expat Talent.",
        img: "/images/service/uae-workforce-hero.jpg",
        img4: "/images/service/uae-workforce-hero.jpg",
        breadcrums: [
            { name: "Services", path: "/services" },
            { name: "Resource Augmentation", path: "/services/resource-augmentation" },
            { name: "UAE Workforce Solutions", path: "/services/resource-augmentation/uae-workforce" }
        ],
        overview: "Expanding operations across the United Arab Emirates requires specialized talent combined with flawless local regulatory compliance.\n\nFrom Dubai International Financial Centre (DIFC) and Abu Dhabi Global Market (ADGM) to mainland commercial hubs, organizations face unique staffing complexities—including MOHRE labor quotas, Wages Protection System (WPS) administration, Golden and Green Visa processing, and end-of-service gratuity liabilities.\n\nEnfycon’s UAE Workforce Solutions offers an enterprise-grade Employer of Record (EOR) and talent augmentation framework tailored specifically for the GCC market.\n\nWe provide on-site and hybrid specialists in Software Engineering, Cloud Architecture, Banking & FinTech, Energy & Utilities, and Corporate Operations—taking on full legal, payroll, and visa sponsorship responsibilities while you focus on business execution.",

        modelsTitle: "Flexible UAE Engagement Models",
        modelsSubtitle: "Choose the workforce deployment structure that aligns with your operational license, budget, and physical presence in the UAE.",
        models: [
            {
                id: "onsite-uae",
                number: "01",
                title: "On-Site UAE Contractors",
                tagline: "Local Presence. Immediate Facility Deployment.",
                description: "Deploy skilled technology and corporate specialists directly onto your client premises or corporate headquarters in Dubai, Abu Dhabi, or Sharjah under Enfycon’s compliant visa sponsorship.",
                bestFor: "Enterprises with high on-premises security requirements, defense/government mandates, or executives needing in-person collaboration.",
                items: [
                    "On-site Software & Systems Engineers",
                    "Enterprise ERP Specialists (SAP, Oracle, Dynamics 365)",
                    "Cybersecurity & Infrastructure Specialists",
                    "Bilingual Arabic/English Project Managers"
                ],
                specs: [
                    { label: "Deployment SLA", val: "1–2 Weeks", icon: "fa-solid fa-bolt" },
                    { label: "Timezone Overlap", val: "100% UAE (GST / UTC+4)", icon: null },
                    { label: "Engagement Type", val: "On-Site Contractor / EOR", icon: null }
                ],
                highlights: [
                    "Full MOHRE labor contract execution & compliance",
                    "Turnkey UAE residency visa & Emirates ID processing",
                    "WPS-compliant monthly payroll and gratuity provisioning",
                    "Comprehensive DHA / DOH compliant health insurance"
                ],
                icon: "fa-regular fa-building",
                image: "/images/service/us-it-staffing.png",
                route: "/contact-us"
            },
            {
                id: "gcc-hybrid",
                number: "02",
                title: "GCC Hybrid Delivery Squads",
                tagline: "Local Leadership. Cost-Optimized Scale.",
                description: "Combine an on-ground UAE Technical Lead or Engagement Manager in Dubai with a dedicated nearshore engineering pod in India, optimizing budget by 40–50% while maintaining daily local touchpoints.",
                bestFor: "UAE organizations looking to scale development capacity rapidly without paying premium local salaries for entire development teams.",
                items: [
                    "On-ground UAE Solution Architect / Lead (Dubai-based)",
                    "Nearshore Full-Stack Engineers & QA Squads",
                    "Aligned with UAE business week (Monday to Friday)",
                    "Quarterly in-person team workshops in Dubai/Abu Dhabi"
                ],
                specs: [
                    { label: "Deployment SLA", val: "2–3 Weeks", icon: "fa-solid fa-bolt" },
                    { label: "Timezone Overlap", val: "1.5 Hr Offset (Seamless Collaboration)", icon: null },
                    { label: "Engagement Type", val: "Hybrid Squad / Managed Pod", icon: null }
                ],
                highlights: [
                    "Local point of contact for in-person steering committees",
                    "40–50% cost reduction compared to all-local hiring",
                    "Seamless alignment with UAE holiday & working calendars",
                    "Turnkey travel and mission visas for sprint milestones"
                ],
                icon: "fa-regular fa-city",
                image: "/images/service/domestic-it-staffing.png",
                route: "/contact-us"
            },
            {
                id: "uae-eor-payroll",
                number: "03",
                title: "Turnkey UAE EOR & Payroll Administration",
                tagline: "Zero Local Entity Required. Total Legal Shield.",
                description: "Hire and pay talent in the UAE without establishing a costly local commercial entity. Enfycon acts as the Employer of Record (EOR), handling employment contracts, visas, health coverage, and taxes.",
                bestFor: "Global multinational corporations entering the Middle East market seeking to test expansion before committing to formal entity incorporation.",
                items: [
                    "Full legal employer liability and contract governance",
                    "Wages Protection System (WPS) bank file submission",
                    "Golden Visa, Green Visa & Freelance Permit facilitation",
                    "Statutory end-of-service benefits (EOSB) administration"
                ],
                specs: [
                    { label: "Deployment SLA", val: "3–5 Days for EOR", icon: "fa-solid fa-bolt" },
                    { label: "Timezone Overlap", val: "Full Regional Support", icon: null },
                    { label: "Engagement Type", val: "Employer of Record (EOR)", icon: null }
                ],
                highlights: [
                    "Hire across Mainland, DIFC, ADGM, or Free Zones",
                    "Complete adherence to UAE Federal Labour Law No. 33",
                    "Eliminates expensive corporate setup costs ($20k+ saved)",
                    "Dedicated HR account manager based in Dubai"
                ],
                icon: "fa-regular fa-passport",
                image: "/images/service/offshore-dedicated-teams.png",
                route: "/contact-us"
            }
        ],

        comparison: {
            summary: "Navigating UAE labor laws, visa quotas, and MOHRE compliance internally requires months of legal overhead. Enfycon provides immediate, legally shielded staffing without administrative friction.",
            traditional: {
                title: "Direct Internal UAE Hiring",
                focus: "Requires company trade license, labor file quotas, bank guarantees, health insurance contracts, and high long-term severance liabilities.",
                steps: [
                    "Quota Application",
                    "Trade License Approvals",
                    "Offer & MOHRE Contract",
                    "Entry Permit & Medical Test",
                    "Emirates ID & Visa Stamping",
                    "WPS Banking Setup"
                ]
            },
            augmentation: {
                title: "Enfycon UAE Workforce Solutions",
                focus: "Instant deployment under Enfycon's existing licensed UAE infrastructure with 100% legal, payroll, and visa management included.",
                steps: [
                    "Talent & Role Scoping",
                    "Pre-Screened Shortlist",
                    "Contract Confirmation",
                    "Immediate EOR Sponsorship",
                    "WPS Payroll Enrolled",
                    "Day-1 On-Site Arrival"
                ]
            }
        },

        frameworkTitle: "The UAE Workforce Deployment & Compliance Lifecycle",
        frameworkSubtitle: "A structured, legally verified deployment roadmap adhering strictly to UAE Federal Decree Law No. 33 of 2021.",
        frameworkStages: [
            {
                step: "01",
                navTitle: "DISCOVERY",
                title: "Jurisdiction & Role Assessment",
                subtitle: "Mainland vs Free Zone Compliance Scoping",
                timeframe: "Days 1–2",
                desc: "We analyze your project scope, physical work location (Mainland, DIFC, ADGM, or Free Zone), required security clearances, and duration.",
                activities: [
                    "Identify jurisdiction requirements (Mainland MOHRE vs Free Zone Authority)",
                    "Define required skill sets, seniority, and language preferences (Arabic/English)",
                    "Determine optimal deployment model (On-site Contractor vs EOR)"
                ],
                deliverable: "UAE Workforce Feasibility Report",
                deliverableDetail: "Confirms legal structure and payroll roadmap."
            },
            {
                step: "02",
                navTitle: "SOURCE",
                title: "Local & International Talent Querying",
                subtitle: "Curated Vetted UAE & Global Candidates",
                timeframe: "< 48 Hours",
                desc: "We query our active pool of pre-screened professionals residing in the UAE (immediate NOC availability) as well as global talent open to relocation.",
                activities: [
                    "Filter candidates with valid UAE residence or visit visas",
                    "Verify past experience with regional banking, government, or tech entities",
                    "Pre-vet compensation benchmarks in AED according to market rates"
                ],
                deliverable: "Curated 3-Candidate UAE Shortlist",
                deliverableDetail: "Delivered within 48 hours."
            },
            {
                step: "03",
                navTitle: "VET",
                title: "Technical & Background Clearance",
                subtitle: "Degree Attestation & Security Verification",
                timeframe: "Days 3–5",
                desc: "Candidates complete rigorous technical assessments and background screenings, including MoFA degree attestation verification where required.",
                activities: [
                    "Technical competency & communication interview",
                    "Criminal background clearance & credential verification",
                    "Coordination of client interview with short-listed professionals"
                ],
                deliverable: "Verified Candidate Dossier",
                deliverableDetail: "Ready for employment offer."
            },
            {
                step: "04",
                navTitle: "VISA",
                title: "Visa Sponsorship & MOHRE Registration",
                subtitle: "Turnkey Government & Medical Facilitation",
                timeframe: "Days 5–10",
                desc: "Enfycon handles the entry permit, VIP medical screening, Emirates ID biometrics, MOHRE contract registration, and residency visa stamping.",
                activities: [
                    "MOHRE electronic work permit submission and approval",
                    "VIP medical fitness test and biometrics appointment coordination",
                    "Issuance of compliant health insurance policy (DHA / DOH / MOHAP)"
                ],
                deliverable: "Active UAE Work Permit & Emirates ID",
                deliverableDetail: "100% legally authorized to work."
            },
            {
                step: "05",
                navTitle: "DEPLOY",
                title: "WPS Enrollment & Day-1 Deployment",
                subtitle: "On-Site Arrival & Corporate Tooling Access",
                timeframe: "Day 10",
                desc: "The specialist arrives at your Dubai or Abu Dhabi office with all legal clearances in place, enrolled in the central UAE Wages Protection System.",
                activities: [
                    "Execution of client NDA and IP assignment agreements",
                    "WPS bank salary transfer setup with Central Bank of the UAE compliance",
                    "Handover of corporate assets and workspace orientation"
                ],
                deliverable: "Day-1 Active On-Site Contribution",
                deliverableDetail: "Immediate sprint participation."
            },
            {
                step: "06",
                navTitle: "MANAGE",
                title: "Ongoing Payroll, HR & Gratuity Governance",
                subtitle: "Zero Client Administrative Burden",
                timeframe: "Ongoing",
                desc: "Enfycon administers monthly WPS salary transfers, expense claims, leave management, visa renewals, and statutory end-of-service gratuity calculations.",
                activities: [
                    "Monthly WPS automated payroll generation and compliance reporting",
                    "End-of-Service Gratuity (EOSG) accrual tracking under UAE Labour Law",
                    "Annual visa renewals and insurance policy maintenance"
                ],
                deliverable: "Monthly Payroll & HR Compliance Dossier",
                deliverableDetail: "Complete peace of mind for leadership."
            }
        ],

        challenges: [
            {
                title: "Complex MOHRE Labor Regulations",
                desc: "Staying abreast of Emiratisation quotas, mainland versus free zone rules, and shifting labor decree requirements creates significant legal exposure.",
                icon: "fa-regular fa-scale-balanced"
            },
            {
                title: "High Setup Costs for Legal Entities",
                desc: "Incorporating a commercial entity in Dubai or Abu Dhabi costs over $20,000 in government fees, lease commitments, and bank account setup delays.",
                icon: "fa-regular fa-landmark"
            },
            {
                title: "WPS Payroll & Gratuity Liability",
                desc: "Failure to comply with the Central Bank of the UAE's Wages Protection System incurs heavy fines and company file freezes, along with complex severance math.",
                icon: "fa-regular fa-file-invoice-dollar"
            },
            {
                title: "Local Talent Scarcity & Premium",
                desc: "Finding senior software architects or bilingual fintech engineers locally in the UAE often results in protracted agency searches with inflated fee structures.",
                icon: "fa-regular fa-user-xmark"
            },
            {
                title: "Protracted Visa & Relocation Delays",
                desc: "Processing entry permits, medical screenings, and residency visas independently takes weeks through standard bureaucracy, stalling critical project milestones.",
                icon: "fa-regular fa-passport"
            },
            {
                title: "Bilingual Communication Barriers",
                desc: "Navigating regional government authorities and multi-cultural enterprise stakeholders requires fluent Arabic/English skills that generic staffing cannot guarantee.",
                icon: "fa-regular fa-language"
            }
        ],

        keyBenefitsDescription: "UAE Workforce Solutions is the ideal model for international enterprises and local regional leaders facing these operational priorities.",
        keyBenefits: [
            {
                title: "Immediate Presence Without Entity Setup",
                icon: "fa-regular fa-rocket",
                items: [
                    "Deploy on-the-ground staff in Dubai and Abu Dhabi immediately with Enfycon acting as your licensed Employer of Record (EOR)."
                ]
            },
            {
                title: "Full MOHRE & UAE Labour Law Compliance",
                icon: "fa-regular fa-shield-check",
                items: [
                    "100% adherence to UAE Federal Labour Law No. 33 of 2021, eliminating regulatory fines, disputes, and compliance overhead."
                ]
            },
            {
                title: "Wages Protection System (WPS) Management",
                icon: "fa-regular fa-building-columns",
                items: [
                    "Automated monthly salary disbursement through Central Bank-approved channels with full statutory end-of-service gratuity escrow."
                ]
            },
            {
                title: "Turnkey Visa & Residency Facilitation",
                icon: "fa-regular fa-id-card",
                items: [
                    "Fast-track processing for UAE Residence Visas, Emirates IDs, Golden Visas, Green Visas, and mandatory DHA/DOH health insurance."
                ]
            },
            {
                title: "Bilingual English & Arabic Capability",
                icon: "fa-regular fa-language",
                items: [
                    "Access professionals fluent in both Arabic and English, essential for regional government and enterprise stakeholder collaboration."
                ]
            },
            {
                title: "Hybrid GCC Cost Optimization",
                icon: "fa-regular fa-chart-pie",
                items: [
                    "Pair an on-ground Dubai lead with nearshore offshore delivery squads in India to optimize technology costs by up to 50%."
                ]
            }
        ],

        whyUsItems: [
            {
                title: "Licensed UAE Operations",
                desc: "We operate with fully compliant corporate licensing across the UAE, enabling rapid on-ground deployment in Dubai, Abu Dhabi, and beyond.",
                icon: "fa-solid fa-certificate"
            },
            {
                title: "100% WPS & MOHRE Compliance",
                desc: "Every contract and salary payment complies with Central Bank and Ministry of Human Resources regulations, shielding you from legal risk.",
                icon: "fa-solid fa-shield-check"
            },
            {
                title: "Rapid Visa & Relocation Support",
                desc: "Our dedicated government relations team in Dubai handles visas, medical tests, Emirates IDs, and family sponsorship smoothly.",
                icon: "fa-solid fa-passport"
            },
            {
                title: "Hybrid Nearshore Synergy",
                desc: "Combine local UAE leadership with offshore development centers in India for the ultimate balance of physical presence and cost efficiency.",
                icon: "fa-solid fa-network-wired"
            },
            {
                title: "Statutory Gratuity Governance",
                desc: "We administer mandatory end-of-service benefits (EOSB) and medical coverage in complete alignment with UAE Federal Labour Law No. 33.",
                icon: "fa-solid fa-scale-balanced"
            },
            {
                title: "Local UAE Touchpoints",
                desc: "Our on-ground Dubai and Abu Dhabi management team provides direct in-person coordination, facility onboarding, and dedicated account oversight.",
                icon: "fa-solid fa-handshake"
            }
        ],

        faqs: [
            {
                question: "Do we need a registered legal entity in the UAE to hire staff through Enfycon?",
                answer: "No. Enfycon acts as your Employer of Record (EOR). We sponsor the employee's UAE residency visa, execute the MOHRE labor contract, and manage monthly WPS payroll, allowing you to operate immediately without local incorporation."
            },
            {
                question: "How does payroll work with the UAE Wages Protection System (WPS)?",
                answer: "As an authorized employer, Enfycon generates the official Salary Information File (SIF) and disburses monthly salaries through UAE Central Bank-approved banking partners, ensuring 100% WPS compliance and avoiding Ministry penalties."
            },
            {
                question: "Can you provide on-site technical contractors in both Dubai and Abu Dhabi?",
                answer: "Yes. We deploy professionals across all seven emirates, with primary hubs in Dubai (including DIFC, Internet City, and Mainland) and Abu Dhabi (including ADGM and Mainland)."
            },
            {
                question: "How is End-of-Service Gratuity (EOSG) handled?",
                answer: "We calculate and provision End-of-Service Benefits according to UAE Federal Decree Law No. 33 of 2021. When a contract concludes, Enfycon manages the final settlement and statutory payout without unexpected liabilities for your company."
            },
            {
                question: "Can Enfycon assist candidates with the UAE Golden Visa or Green Visa?",
                answer: "Yes. For senior software engineers, data scientists, and executives who meet the UAE government criteria, our Government Relations Officers (GRO) assist with the nomination, application, and Golden Visa issuance process."
            },
            {
                question: "What is the typical timeframe to deploy a contractor in the UAE?",
                answer: "For candidates already residing in the UAE with immediate availability, deployment takes 3 to 7 business days. For candidates relocating from abroad, the entry permit and visa stamping process takes approximately 10 to 14 business days."
            }
        ],

        cta: {
            title: "Ready to Scale Your UAE Operations?",
            desc: "Expand across Dubai and Abu Dhabi with turnkey staffing, full MOHRE compliance, and zero entity overhead. Let's discuss your workforce requirements today.",
            btnText: "Schedule a UAE Consultation",
            btnLink: "/contact-us"
        }
    }
};
