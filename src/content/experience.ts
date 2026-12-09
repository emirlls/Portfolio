import type { ExperienceEntry, Localized } from "./types";

const intern: Localized = { tr: "Backend Developer Stajyeri", en: "Backend Developer Intern" };

export const experience: ExperienceEntry[] = [
    {
        role: { tr: "Backend Developer", en: "Backend Developer" },
        company: { tr: "Piton Technology, Eskişehir", en: "Piton Technology, Eskişehir" },
        period: { tr: "Temmuz 2024 – Kasım 2026", en: "July 2024 – November 2026" },
        highlights: {
            tr: [
                "Akıllı şehir, CBS ve ödeme sistemleri için ölçeklenebilir web uygulamaları tasarladım.",
                ".NET Core, EF Core, ABP Framework ve Clean Architecture ile yanıt sürelerini %40 iyileştirdim.",
                "Redis önbellekleme ve Elasticsearch ile arama ve okuma performansını artırdım.",
                "RabbitMQ ile günde on binlerce mesaj işleyen asenkron pipeline'lar kurdum.",
                "DDD ve Repository Pattern ile sürdürülebilir kod tabanları oluşturdum."
            ],
            en: [
                "Designed scalable web applications for smart city, GIS and payment systems.",
                "Improved response times by 40% with .NET Core, EF Core, ABP Framework and Clean Architecture.",
                "Raised search and read performance with Redis caching and Elasticsearch.",
                "Built asynchronous RabbitMQ pipelines that process tens of thousands of messages a day.",
                "Kept codebases maintainable with DDD and the Repository pattern."
            ]
        }
    },
    {
        role: intern,
        company: { tr: "Piton Technology, Eskişehir", en: "Piton Technology, Eskişehir" },
        period: { tr: "Mayıs 2024 – Temmuz 2024", en: "May 2024 – July 2024" },
        highlights: {
            tr: [
                ".NET Core, ABP Framework, SQL Server, Redis ve Elasticsearch ile modüler ve güvenli bir banka yönetim sistemi geliştirdim.",
                "Banka işlemlerinin yönetimini kolaylaştıran bir yönetim paneli geliştirdim."
            ],
            en: [
                "Built a modular, secure bank management system with .NET Core, ABP Framework, SQL Server, Redis and Elasticsearch.",
                "Built an admin panel that makes bank transactions easier to manage."
            ]
        }
    },
    {
        role: intern,
        company: { tr: "Metasoft, Eskişehir", en: "Metasoft, Eskişehir" },
        period: { tr: "Ocak 2024 – Şubat 2024", en: "January 2024 – February 2024" },
        highlights: {
            tr: [
                ".NET Core, SQL, HTML, CSS ve JavaScript ile bir değerlendirme portalı geliştirdim.",
                "Müşteri geri bildirimlerini analiz ederek sistem iyileştirmeleri önerdim."
            ],
            en: [
                "Built a rating portal with .NET Core, SQL, HTML, CSS and JavaScript.",
                "Analysed customer feedback and proposed system improvements."
            ]
        }
    },
    {
        role: intern,
        company: { tr: "Selçuk Üniversitesi, Konya", en: "Selçuk University, Konya" },
        period: { tr: "Ocak 2023 – Şubat 2023", en: "January 2023 – February 2023" },
        highlights: {
            tr: [".NET Core ve SQL ile kapsamlı bir araç kiralama uygulaması geliştirdim."],
            en: ["Built a full car rental application with .NET Core and SQL."]
        }
    }
];
