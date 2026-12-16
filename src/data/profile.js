// Everything about the person. Reference codes (A1, E1, D1 ...) are what cross-references link to.
// **double asterisks** mark emphasised phrases; a phrase containing a digit is shown highlighted.

const profile = {
    name: 'Aakash Pawar',
    title: 'Full-stack software engineer',
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL'],
    location: 'Vadodara, India',
    email: 'aakashpawar496@gmail.com',
    resumeUrl: '/assets/AakashPawar_Resume.pdf',

    navigation: [
        { name: 'Experience', href: '#experience' },
        { name: 'Projects', href: '#projects' },
        { name: 'Skills', href: '#skills' },
        { name: 'Education', href: '#education' },
        { name: 'Recognition', href: '#recognition' },
        { name: 'Contact', href: '#contact' },
    ],

    description:
        'Associate Software Developer at Healthark, shipping production platforms for SaaS and life-science clients with React, FastAPI and PostgreSQL.',

    // `refs` are the codes of the records that back the claim.
    features: [
        {
            code: 'A1',
            text: 'Front-end bundle **68% smaller** through code splitting and lazy loading',
            refs: ['P2'],
        },
        {
            code: 'A2',
            text: 'Database round trips cut by **60%** on key endpoints',
            refs: ['P1'],
        },
        {
            code: 'A3',
            text: 'Session revocation, refresh-token rotation, CSRF protection and RBAC',
            refs: ['E1'],
        },
        {
            code: 'A4',
            text: 'About **1,650 automated tests** in GitHub Actions CI',
            refs: ['P2'],
        },
        {
            code: 'A5',
            text: 'Retrieval-augmented chat over PDF, Word and PowerPoint files',
            refs: ['P3'],
        },
    ],

    // Figure 1. Values are indexed to 100 before the change: only the percentages are known, not absolute sizes.
    performance: [
        { label: 'Initial JavaScript', before: 100, after: 32, ref: 'P2' },
        { label: 'Database round trips', before: 100, after: 40, ref: 'P1' },
    ],

    experience: [
        {
            code: 'E1',
            role: 'Associate Software Developer',
            company: 'Healthark',
            period: 'January 2026 – present',
            summary:
                'Develops full-stack features across multiple production platforms for SaaS and life-science clients, on React, FastAPI and PostgreSQL.',
            rows: [
                {
                    area: 'Front-end performance',
                    work: 'Code splitting and lazy loading',
                    outcome: 'Bundle **68% smaller**',
                },
                {
                    area: 'API traffic',
                    work: 'TanStack Query',
                    outcome: 'Duplicate API calls removed',
                },
                {
                    area: 'Database and API',
                    work: 'Server-side pagination and gzip compression added',
                    outcome: 'N+1 queries removed',
                },
                {
                    area: 'Authentication',
                    work: 'JWT session revocation, refresh-token rotation, CSRF protection and login throttling',
                    outcome: 'Fixes shipped for a security audit',
                },
                {
                    area: 'Sign-in and access',
                    work: 'Google SSO and role-based access control (RBAC)',
                    outcome: 'Data access hardened',
                },
                {
                    area: 'Testing and CI',
                    work: 'pytest, Vitest and GitHub Actions CI set up',
                    outcome: 'About **1,650 automated tests**',
                },
            ],
        },
    ],

    education: [
        {
            code: 'D1',
            degree: 'Master of Computer Applications (MCA)',
            school: 'The Maharaja Sayajirao University of Baroda',
            period: 'August 2024 – May 2026',
        },
        {
            code: 'D2',
            degree: 'Bachelor of Computer Applications (BCA)',
            school: 'The Maharaja Sayajirao University of Baroda',
            period: 'July 2021 – May 2024',
        },
    ],

    socialLinks: [
        { name: 'LinkedIn', href: 'https://www.linkedin.com/in/aakash-pawar/', handle: 'linkedin.com/in/aakash-pawar' },
        { name: 'GitHub', href: 'https://github.com/aakashpawar49', handle: 'github.com/aakashpawar49' },
    ],
    contactBlurb: 'Open to conversations about full-time roles, contract work and project enquiries.',
    locationNote: 'Available for remote collaboration.',
};

export default profile;
