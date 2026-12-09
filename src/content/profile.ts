import type { Profile } from "./types";

export const profile: Profile = {
    name: "Emir Leylek",
    email: "emrlylk4225@gmail.com",
    photo: "images/profile.webp",
    role: {
        tr: ".NET backend geliştiricisi, Eskişehir",
        en: ".NET backend developer, Eskişehir"
    },
    pitch: {
        tr: "Hızlı, okunabilir ve uzun ömürlü backend servisleri yazıyorum. Alanı DDD ile modelliyor, sistemi önbellek ve mesaj kuyruklarıyla ölçekliyorum.",
        en: "I write fast, readable and long-lived backend services. I model the domain with DDD and scale the system with caches and message queues."
    },
    about: {
        tr: [
            "Eskişehir Osmangazi Üniversitesi Bilgisayar Mühendisliği mezunuyum. Temmuz 2024'ten Kasım 2026'ya kadar Piton Technology'de akıllı şehir, coğrafi bilgi ve ödeme sistemleri üzerinde backend geliştiricisi olarak çalıştım.",
            "İşimin merkezinde .NET ve ABP Framework var. Alanı Domain-Driven Design ile modelliyor; Redis, Elasticsearch ve RabbitMQ ile hızlandırıp ölçekliyorum. Bir servisin bugün çalışması kadar iki yıl sonra da kolayca okunabilmesini önemsiyorum.",
            "Son dönemde yerelde çalışan dil modelleriyle ürünler geliştiriyorum. CareerPilot'ta Ollama ve pgvector ile verinin dışarı çıkmadığı bir CV analizi ve iş eşleştirme altyapısı kurdum. Arayüzde React ve TypeScript, mobilde Flutter kullanıyorum."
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
                tr: "Modüler monolit, multi-tenant SaaS, yerel LLM",
                en: "Modular monoliths, multi-tenant SaaS, local LLMs"
            }
        }
    ],
    links: [
        { label: "LinkedIn", href: "https://linkedin.com/in/emir-leylek-0a679a193/" },
        { label: "GitHub", href: "https://github.com/emirlls" }
    ]
};
