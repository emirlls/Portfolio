/**
 * Translations.
 * Turkish is the source language and lives in index.html itself, so only the
 * English strings are kept here, plus Turkish strings that never appear as
 * page text (such as labels that change at runtime). Keys match the elements' data-i18n attribute.
 */
const TRANSLATIONS = Object.freeze({
    tr: {
        "theme.toDark": "Koyu temaya geç",
        "theme.toLight": "Açık temaya geç"
    },
    en: {
        "meta.title": "Emir Leylek | .NET Backend Developer",
        "meta.description": "Emir Leylek: a software engineer building scalable backend systems with .NET and ABP Framework.",

        skip: "Skip to content",
        "nav.menu": "Menu",
        "nav.label": "Main menu",
        "theme.toDark": "Switch to dark theme",
        "theme.toLight": "Switch to light theme",
        "nav.about": "About",
        "nav.skills": "Skills",
        "nav.experience": "Experience",
        "nav.projects": "Projects",
        "nav.contact": "Contact",

        "hero.role": ".NET backend developer, Eskişehir",
        "hero.pitch": "I write fast, readable and long-lived backend services. I model the domain with DDD and scale the system with caches and message queues.",
        "hero.ctaProjects": "See projects",
        "hero.ctaMail": "Send an email",
        "hero.traceCaption": "One request through VitalLink: authentication, cache, query, event.",

        "about.title": "About",
        "about.p1": "I studied Computer Engineering at Eskişehir Osmangazi University. From July 2024 to November 2026 I worked as a backend developer at Piton Technology on smart city, geographic information and payment systems.",
        "about.p2": ".NET and ABP Framework are at the core of my work. I model the domain with Domain-Driven Design, then speed it up and scale it with Redis, Elasticsearch and RabbitMQ. I care that a service still reads easily two years after it ships, not only that it works today.",
        "about.p3": "Lately I build products on locally hosted language models. In CareerPilot I set up resume analysis and job matching with Ollama and pgvector, so no data leaves the server. On the client side I use React and TypeScript, and Flutter for mobile.",
        "about.factLast": "Last role",
        "about.factEducation": "Education",
        "about.factEducationValue": "ESOGU, Computer Engineering",
        "about.factLocation": "Location",
        "about.factLocationValue": "Eskişehir, Türkiye",
        "about.factFocus": "Focus",
        "about.factFocusValue": "Modular monoliths, multi-tenant SaaS, local LLMs",

        "skills.title": "Skills",
        "skills.data": "Data",
        "skills.architecture": "Architecture",
        "skills.messaging": "Messaging",
        "skills.ai": "AI",
        "skills.client": "Web and mobile",
        "skills.tools": "Tooling",

        "experience.title": "Experience",
        "experience.intern": "Backend Developer Intern",
        "city.eskisehir": "Eskişehir",
        "experience.piton.date": "July 2024 – November 2026",
        "experience.piton.p1": "Designed scalable web applications for smart city, GIS and payment systems.",
        "experience.piton.p2": "Improved response times by 40% with .NET Core, EF Core, ABP Framework and Clean Architecture.",
        "experience.piton.p3": "Raised search and read performance with Redis caching and Elasticsearch.",
        "experience.piton.p4": "Built asynchronous RabbitMQ pipelines that process tens of thousands of messages a day.",
        "experience.piton.p5": "Kept codebases maintainable with DDD and the Repository pattern.",
        "experience.pitonIntern.date": "May 2024 – July 2024",
        "experience.pitonIntern.p1": "Built a modular, secure bank management system with .NET Core, ABP Framework, SQL Server, Redis and Elasticsearch.",
        "experience.pitonIntern.p2": "Built an admin panel that makes bank transactions easier to manage.",
        "experience.metasoft.date": "January 2024 – February 2024",
        "experience.metasoft.p1": "Built a rating portal with .NET Core, SQL, HTML, CSS and JavaScript.",
        "experience.metasoft.p2": "Analysed customer feedback and proposed system improvements.",
        "experience.selcuk.date": "January 2023 – February 2023",
        "experience.selcuk.company": "Selçuk University, Konya",
        "experience.selcuk.p1": "Built a full car rental application with .NET Core and SQL.",

        "projects.title": "Projects",
        "projects.ui": "Web client",
        "projects.mobile": "Mobile",
        "projects.visitSite": "Open the site",
        "projects.careerpilot.summary": "An AI-assisted recruitment and career platform that connects companies with job seekers.",
        "projects.careerpilot.desc": "It extracts skills and experience from resumes, scores fit with a job out of 100 and explains why, and offers a RAG-based career assistant and candidate scoring. Every model runs locally; no data is sent to an external AI API.",
        "projects.careerpilot.p1": "Multi-tenant modular monolith on ABP 10.3",
        "projects.careerpilot.p2": "A person makes the decision; every assessment comes with its reasoning",
        "projects.careerpilot.p3": "TR/EN client with live updates over Server-Sent Events",
        "projects.squadforge.desc": "Team management for amateur football squads. Players join through an invite link, the pitch is arranged by drag and drop on real formations, and teammates vote on each other's skills. It suggests the best starting eleven for whoever shows up that evening using the Hungarian algorithm.",
        "projects.unseal.desc": "A social platform built as a digital time capsule. Photos, videos, voice notes and text stay sealed in capsules until a chosen date.",
        "projects.katkat.desc": "A multi-tenant SaaS for apartment and residential complex management. It combines shared-space booking, help between neighbours and emergency flows with gamification.",
        "projects.vitallink.desc": "An event-driven backend that speeds up blood and platelet donation. It matches donors with people in need by location, and rate limiting protects its endpoints.",

        "contact.title": "Contact",
        "contact.lead": "Write to me about a project, a job opportunity or just a backend conversation.",

        "footer.top": "Back to top"
    }
});
