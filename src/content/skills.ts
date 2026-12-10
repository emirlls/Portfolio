import type { SkillGroup } from "./types";

export const skillGroups: SkillGroup[] = [
    {
        name: { tr: "Backend", en: "Backend" },
        items: ["C#", ".NET 10", "ASP.NET Core", "ABP Framework", "EF Core", "Dapper", "OpenIddict"]
    },
    {
        name: { tr: "Veri", en: "Data" },
        items: ["PostgreSQL", "pgvector", "MSSQL", "Redis", "Elasticsearch", "MinIO"]
    },
    {
        name: { tr: "Mimari", en: "Architecture" },
        items: [
            "Domain-Driven Design",
            "Clean Architecture",
            "Modular Monolith",
            "Microservices",
            "Multi-tenancy",
            "Event-Driven Design"
        ]
    },
    {
        name: { tr: "Mesajlaşma", en: "Messaging" },
        items: ["RabbitMQ", "Distributed Event Bus", "Server-Sent Events", "SignalR", "gRPC", "MQTT"]
    },
    {
        name: { tr: "Yapay zekâ", en: "AI" },
        items: ["Ollama", "FastAPI", "RAG", "Embeddings", "Python"]
    },
    {
        name: { tr: "Arayüz ve mobil", en: "Web and mobile" },
        items: ["React", "TypeScript", "Vite", "TanStack Query", "Tailwind CSS", "Flutter"]
    },
    {
        name: { tr: "Araçlar", en: "Tooling" },
        items: ["Docker", "Git", "CI/CD", "Jenkins", "Agile"]
    }
];
