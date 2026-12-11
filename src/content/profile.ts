import type { Profile } from "./types";

export const profile: Profile = {
    name: "Emir Leylek",
    email: "emrlylk4225@gmail.com",
    photo: "images/profile.webp",
    role: {
        tr: ".NET Backend Mühendisi",
        en: ".NET Backend Engineer"
    },
    pitch: {
        tr: ".NET Core, EF Core, ABP Framework, PostgreSQL, Redis, RabbitMQ, SignalR ve Elasticsearch kullanarak ölçeklenebilir dağıtık sistemler geliştirme konusunda uygulamalı deneyime sahip Backend Mühendisiyim. Clean Architecture, Domain-Driven Design (DDD) ve Event-Driven mimari prensiplerini uygulayarak kurumsal ulaşım, akıllı şehir ve bankacılık platformlarında çalıştım.",
        en: "Backend Engineer with hands-on experience building scalable distributed systems using .NET Core, EF Core, ABP Framework, PostgreSQL, Redis, RabbitMQ, SignalR and Elasticsearch. Experienced in enterprise-grade transportation, smart city and banking platforms while applying Clean Architecture, Domain-Driven Design (DDD) and event-driven architecture principles."
    },
    about: {
        tr: [
            "Eskişehir Osmangazi Üniversitesi Bilgisayar Mühendisliği mezunuyum. Bugüne kadar akıllı şehirler, coğrafi bilgi sistemleri ve ödeme sistemleri üzerinde backend geliştiricisi olarak çalıştım.",
            "İşimin merkezinde .NET ve ABP Framework var. Alanı Domain-Driven Design ile modelliyor; Redis, Elasticsearch ve RabbitMQ ile hızlandırıp ölçekliyorum. Bir servisin bugün çalışması kadar iki yıl sonra da kolayca okunabilmesini önemsiyorum.",
            "AI Native yazılım geliştirme yaklaşımını benimseyerek, yapay zekâyı hem geliştirme süreçlerime hem de ürün mimarilerine entegre ediyorum. LLM, RAG ve AI iş akışları üzerine çalışarak bağımsız ve ölçeklenebilir AI destekli ürünler geliştiriyorum."
        ],
        en: [
            "I studied Computer Engineering at Eskişehir Osmangazi University. From July 2024 to November 2026 I worked as a backend developer at Piton Technology on smart city, geographic information and payment systems.",
            ".NET and ABP Framework are at the core of my work. I model the domain with Domain-Driven Design, then speed it up and scale it with Redis, Elasticsearch and RabbitMQ. I care that a service still reads easily two years after it ships, not only that it works today.",
            "Lately I build products on locally hosted language models. In CareerPilot I set up resume analysis and job matching with Ollama and pgvector, so no data leaves the server. On the client side I use React and TypeScript, and Flutter for mobile."
        ]
    },
    facts: [
        {
            label: { tr: "Eğitim", en: "Education" },
            value: { tr: "ESOGÜ, Bilgisayar Mühendisliği", en: "ESOGU, Computer Engineering" }
        },
        {
            label: { tr: "Son pozisyon", en: "Last role" },
            value: { tr: "Backend Developer, Piton Technology", en: "Backend Developer, Piton Technology" }
        },
        {
            label: { tr: "Konum", en: "Location" },
            value: { tr: "Eskişehir, Türkiye", en: "Eskişehir, Türkiye" }
        },
        {
            label: { tr: "Odak", en: "Focus" },
            value: {
                tr: "Microservice, multi-tenant SaaS, yerel LLM",
                en: "Microservice, multi-tenant SaaS, local LLMs"
            }
        }
    ],
    links: [
        { label: "LinkedIn", href: "https://linkedin.com/in/emir-leylek-0a679a193/" },
        { label: "GitHub", href: "https://github.com/emirlls" }
    ]
};
