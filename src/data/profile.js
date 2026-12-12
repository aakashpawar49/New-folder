// src/data/profile.js

const profile = {
    name: 'Aakash Pawar',
    initials: 'AP',
    role: 'Associate Software Developer | Full-Stack & AI',
    location: 'Vadodara, India',
    email: 'aakashpawar496@gmail.com',
    phone: '+91 94094 94849',
    resumeUrl: '/assets/AakashPawar_Resume.pdf',
    availability: 'Always up for new challenges.',

    navigation: [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Projects', href: '#projects' },
        { name: 'Achievements', href: '#achievements' },
        { name: 'Contact', href: '#contact' },
    ],

    hero: {
        greeting: "Hi, I'm Aakash 👋",
        headline: 'Full-stack engineer building AI-integrated platforms for SaaS and life-science teams.',
        // Word(s) from the headline rendered in the italic accent style.
        headlineAccent: 'AI-integrated',
        subheadline:
            'React and FastAPI developer focused on fast interfaces, secure authentication, and delivery backed by tests.',
        keywords: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'TanStack Query', 'Azure', 'AI Integration'],
    },

    about: {
        title: 'About me & core skills',
        titleAccent: 'core skills',
        description:
            'Full-stack developer across React, FastAPI and PostgreSQL, happiest when the improvement is measurable.',
        // **double asterisks** mark highlighted phrases in the scroll-reveal statement.
        statement:
            'Associate Software Developer at **Healthark**, shipping production platforms for **SaaS and life-science clients** with **React, FastAPI and PostgreSQL**. Most of my work lands where users feel it: a **68% smaller front-end bundle**, duplicate and **N+1 queries removed**, and authentication hardened with **session revocation, refresh-token rotation and RBAC** — all kept honest by around **1,650 automated tests** running in CI.',
    },

    highlights: [
        { label: '68%', caption: 'Smaller front-end bundle' },
        { label: '1650', caption: 'Automated tests in CI' },
        { label: '02', caption: 'Hackathon podium finishes' },
    ],

    socialLinks: [
        { name: 'LinkedIn', href: 'https://www.linkedin.com/in/aakash-pawar/', icon: 'Linkedin' },
        { name: 'GitHub', href: 'https://github.com/aakashpawar49', icon: 'Github' },
    ],
    contactBlurb:
        "Let's connect! I'm always open to discussing product architecture, performance work, or new development opportunities.",
    locationNote:
        'Currently based in Vadodara, India, and available for remote collaboration.',
};

export default profile;
