// Fields:
//   code         reference code shown beside the project and used by cross-references (#P1 ...)
//   isMajor      true = full project sheet, false = row in the "Other projects" table
//   githubLink   single repository; or `repos: [{ label, href }]` for several
//   privateRepos true = repositories are private: links are hidden and a "Private codebase" note shows
//   liveLink     public demo URL or null
//   diagram      block diagram for a project sheet: `tiers` read left to right, each with one or more
//                `nodes`; `boundary` names what the whole system runs on. Only list what the project used.
const projectsData = [
    // -----------------------------------------------------
    // Healthark client work: multi-tenant pricing SaaS
    // -----------------------------------------------------
    {
        id: 7,
        code: 'P1',
        title: 'Multi-Tenant Pricing Tool',
        summary:
            'Six-role pricing SaaS for a US data intelligence company: tenant onboarding and branding, a versioned pricing configurator, a requestor wizard and an approver review workflow.',
        details: [
            'Co-built the platform on **React, TypeScript and FastAPI** over **PostgreSQL**, deployed to **Azure** behind a CI/CD pipeline.',
            'Engineered cookie-based **JWT authentication** with refresh-token rotation and rate limiting across six distinct roles.',
            'Designed an append-only **audit trail** with faceted filters and UTC CSV export, and cut database round trips by **60%** on key endpoints.',
        ],
        tech: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Azure', 'CI/CD'],
        diagram: {
            tiers: [
                {
                    label: 'Client',
                    nodes: [{ name: 'React · TypeScript', note: 'Configurator, requestor wizard, approver review' }],
                },
                {
                    label: 'API',
                    nodes: [{ name: 'FastAPI', note: 'Cookie-based JWT, refresh-token rotation, rate limiting' }],
                },
                {
                    label: 'Data',
                    nodes: [{ name: 'PostgreSQL', note: 'Append-only audit trail' }],
                },
            ],
            boundary: 'Azure · CI/CD pipeline',
        },
        privateRepos: true,
        liveLink: null,
        isMajor: true,
    },
    // -----------------------------------------------------
    // Healthark client work: organisation-wide HR platform
    // -----------------------------------------------------
    {
        id: 8,
        code: 'P2',
        title: 'Performance Management System',
        summary:
            'Organisation-wide HR platform covering goals, reviews, 360° feedback, HR reporting and notifications, rebuilt for speed and security.',
        details: [
            'Built the modules end to end with **React, TypeScript and TanStack Query** against a **FastAPI** API on **PostgreSQL** with Alembic migrations.',
            'Cut initial JavaScript by **68%** through code splitting and lazy loading, removed duplicate and **N+1 queries**, and added pagination, gzip and debounced autosave.',
            'Hardened the platform with **Google SSO**, session revocation, login throttling, and Excel formula-injection and XSS defences, behind a CI pipeline of about **1,650 tests**.',
        ],
        tech: ['React', 'TypeScript', 'TanStack Query', 'FastAPI', 'PostgreSQL', 'Alembic', 'pytest'],
        diagram: {
            tiers: [
                {
                    label: 'Client',
                    nodes: [
                        { name: 'React · TypeScript', note: 'Goals, reviews, 360° feedback, HR reporting' },
                        { name: 'TanStack Query', note: 'Duplicate API calls removed' },
                    ],
                },
                {
                    label: 'API',
                    nodes: [{ name: 'FastAPI', note: 'Google SSO, session revocation, login throttling' }],
                },
                {
                    label: 'Data',
                    nodes: [{ name: 'PostgreSQL', note: 'Alembic migrations' }],
                },
            ],
            boundary: 'CI pipeline · about 1,650 tests',
        },
        privateRepos: true,
        liveLink: null,
        isMajor: true,
    },
    // -----------------------------------------------------
    // Healthark: agentic AI assistant and employee engagement hub
    // -----------------------------------------------------
    {
        id: 9,
        code: 'P3',
        title: 'Hi-Curie — Agentic AI Assistant',
        summary:
            'Employee-engagement hub and AI assistant: a coin economy, social feed, sports league and event RSVPs, with retrieval-augmented chat over the company’s own documents.',
        details: [
            'Led the full-stack build on **React, TypeScript and FastAPI**, cutting Firestore round trips, pooling clients and moving blocking I/O off the event loop.',
            'Built **RAG** over uploaded PDF, Word and PowerPoint files: per-file **Pinecone** namespaces with TTL, **Celery** cleanup jobs, retrieval guardrails and Voyage reranking.',
            'Added LLM tools that act for the user — Keka HR leave requests from natural language, plus brand-asset and file-library retrieval inside the chat.',
        ],
        tech: ['React', 'TypeScript', 'FastAPI', 'LangGraph', 'OpenAI', 'Pinecone', 'Celery', 'Redis', 'Azure'],
        diagram: {
            tiers: [
                {
                    label: 'Client',
                    nodes: [{ name: 'React · TypeScript', note: 'Engagement hub, admin console, chat' }],
                },
                {
                    label: 'API',
                    nodes: [
                        { name: 'FastAPI', note: 'Pooled clients, non-blocking I/O' },
                        { name: 'LangGraph · OpenAI', note: 'Agent with LLM tools' },
                    ],
                },
                {
                    label: 'Data and services',
                    nodes: [
                        { name: 'Firestore', note: 'Round trips reduced' },
                        { name: 'Pinecone', note: 'Per-file namespaces with TTL' },
                        { name: 'Celery · Redis', note: 'Cleanup jobs' },
                        { name: 'Keka HR', note: 'Leave requests' },
                    ],
                },
            ],
            boundary: 'Azure',
        },
        privateRepos: true,
        liveLink: null,
        isMajor: true,
    },
    // -----------------------------------------------------
    // Stravn Clothing: API + storefront + mobile app
    // -----------------------------------------------------
    {
        id: 6,
        code: 'P4',
        title: 'Stravn Clothing — D2C E-Commerce Platform',
        summary:
            'Complete commerce system for an Indian direct-to-consumer clothing brand: a REST API and a Next.js storefront with a role-based admin panel, with a mobile app in planning on the same API.',
        details: [
            'Designed an **Express 5 + TypeScript** REST API on **PostgreSQL** (Prisma, Supabase): catalog, inventory that can never go negative, checkout with 15-minute stock holds, coupons, gift cards and GST.',
            'Integrated **Razorpay** UPI-first payments with webhook and background reconciliation, refunds and RTO, behind five staff roles and an audit log of every admin change.',
            'Built the **Next.js 16** storefront and admin panel (typo-tolerant search, SEO, consent and data erasure); a **React Native + Expo** app is in planning on the same API.',
        ],
        tech: ['TypeScript', 'Express 5', 'Prisma', 'PostgreSQL', 'Next.js 16', 'Razorpay', 'Cloudinary', 'React Native'],
        diagram: {
            tiers: [
                {
                    label: 'Clients',
                    nodes: [
                        { name: 'Next.js 16', note: 'Storefront and admin panel' },
                        { name: 'React Native · Expo', note: 'Mobile app, in planning' },
                    ],
                },
                {
                    label: 'API',
                    nodes: [{ name: 'Express 5 · TypeScript', note: 'REST: catalog, inventory, checkout' }],
                },
                {
                    label: 'Data and services',
                    nodes: [
                        { name: 'PostgreSQL', note: 'Prisma, Supabase' },
                        { name: 'Razorpay', note: 'Payments, webhooks' },
                        { name: 'Cloudinary', note: 'Images and video' },
                    ],
                },
            ],
            boundary: null,
        },
        repos: [
            { label: 'API', href: 'https://github.com/aakashpawar49/stravn-clothing-be' },
            { label: 'Storefront', href: 'https://github.com/aakashpawar49/stravn-clothing-fe' },
            { label: 'Mobile app (in planning)', href: 'https://github.com/aakashpawar49/stravn-clothing-mobile' },
        ],
        privateRepos: true,
        liveLink: null,
        isMajor: true,
    },
    // -----------------------------------------------------
    // Personal projects
    // -----------------------------------------------------
    {
        id: 1,
        code: 'P5',
        title: 'AI Interview Platform',
        summary:
            'Interview-preparation app that generates question sets and coaching prompts with the Gemini API, returned as structured JSON for the interface.',
        tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Gemini API'],
        githubLink: 'https://github.com/aakashpawar49/Interview-Platform',
        liveLink: 'https://interview-platform-orpin-one.vercel.app/',
        isMajor: false,
    },
    {
        id: 3,
        code: 'P6',
        title: 'Shopper',
        summary:
            'E-commerce store with token-based authentication, role-based access, Stripe payments and a GitHub Actions pipeline.',
        tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Stripe'],
        githubLink: 'https://github.com/aakashpawar49/Shopper',
        liveLink: 'https://shopper-ochre.vercel.app/',
        isMajor: false,
    },
    {
        id: 4,
        code: 'P7',
        title: 'Medical Chatbot',
        summary:
            'Retrieval-augmented chatbot over PDF documents: text chunked, embedded into Pinecone or FAISS, and answered by a Hugging Face model.',
        tech: ['Python', 'Streamlit', 'LangChain', 'Pinecone', 'FAISS', 'Hugging Face'],
        githubLink: 'https://github.com/aakashpawar49/Medical-Chatbot-Generative-AI',
        liveLink: null,
        isMajor: false,
    },
    {
        id: 2,
        code: 'P8',
        title: 'LabAdmin',
        summary:
            'Laboratory management system: an ASP.NET Core Web API with JWT and role-based access, a ticket lifecycle with audit logs and SLA tracking, and a React dashboard.',
        tech: ['React', 'ASP.NET Core', 'MySQL', 'JWT'],
        githubLink: 'https://github.com/aakashpawar49/LabAdmin',
        liveLink: null,
        isMajor: false,
    },
    {
        id: 5,
        code: 'P9',
        title: 'Chess Engine',
        summary: 'Chess game in Python and Pygame with full rule validation and a minimax opponent.',
        tech: ['Python', 'Pygame', 'Minimax'],
        githubLink: 'https://github.com/aakashpawar49/Chess-Engine',
        liveLink: null,
        isMajor: false,
    },
];

export default projectsData;
