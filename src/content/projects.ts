import type { Localized, Project } from "./types";

const backend: Localized = { tr: "Backend", en: "Backend" };
const webClient: Localized = { tr: "Arayüz", en: "Web client" };
const mobile: Localized = { tr: "Mobil", en: "Mobile" };
const github: Localized = { tr: "GitHub", en: "GitHub" };

const repo = (name: string) => `https://github.com/emirlls/${name}`;

/**
 * Projects in display order. To add screenshots to a project, put
 * <file>.webp (up to 1600px) and <file>-thumb.webp (960×600) under
 * public/images/projects/<id>/ and list them in its `screenshots`.
 * Projects without screenshots show their signature line as the cover.
 */
export const projects: Project[] = [
    {
        id: "careerpilot",
        name: "CareerPilot",
        featured: true,
        summary: {
            tr: "Şirketlerle iş arayanları buluşturan, yapay zekâ destekli işe alım ve kariyer platformu.",
            en: "An AI-assisted recruitment and career platform that connects companies with job seekers."
        },
        description: {
            tr: "CV'den yetenek ve deneyim çıkarıyor, ilanlara uygunluğu 100 üzerinden gerekçeleriyle puanlıyor, RAG tabanlı bir kariyer asistanı ve aday puanlama sunuyor. Tüm modeller yerelde çalışıyor; hiçbir veri dış bir yapay zekâ API'sine gitmiyor.",
            en: "It extracts skills and experience from resumes, scores fit with a job out of 100 and explains why, and offers a RAG-based career assistant and candidate scoring. Every model runs locally; no data is sent to an external AI API."
        },
        stack: [".NET 10", "ABP 10.3", "PostgreSQL + pgvector", "FastAPI", "Ollama (Qwen3)", "React 19", "SSE"],
        links: [
            { label: backend, href: repo("career-pilot") },
            { label: webClient, href: repo("career-pilot-ui") }
        ],
        signature: "match(resume, opening).score // 86",
        screenshots: [
            { file: "landing", caption: { tr: "Karşılama sayfası", en: "Landing page" } },
            { file: "overview", caption: { tr: "Aday paneli", en: "Job seeker dashboard" } },
            { file: "match-report", caption: { tr: "Gerekçeli eşleşme raporu", en: "Explained match report" } },
            { file: "resume-analysis", caption: { tr: "CV analizi", en: "Resume analysis" } },
            { file: "interview-practice", caption: { tr: "Mülakat provası", en: "Interview practice" } },
            { file: "company-pipeline", caption: { tr: "Şirket aday hattı", en: "Company hiring pipeline" } },
            { file: "career-assistant", caption: { tr: "Kaynak gösteren kariyer asistanı", en: "Career assistant with sources" } }
        ]
    },
    {
        id: "squadforge",
        name: "SquadForge",
        summary: {
            tr: "Halı saha takımları için takım yönetimi.",
            en: "Team management for amateur football squads."
        },
        description: {
            tr: "Davet linkiyle kadro kuruluyor, gerçek dizilişlerle saha sürükle-bırak diziliyor, yetenek puanlarını takım arkadaşları oyluyor. O akşam gelenlere göre en iyi ilk 11'i Macar algoritmasıyla öneriyor.",
            en: "Players join through an invite link, the pitch is arranged by drag and drop on real formations, and teammates vote on each other's skills. It suggests the best starting eleven for whoever shows up using the Hungarian algorithm."
        },
        stack: ["ABP 10.3", "PostgreSQL", "SignalR", "MinIO", "React 19"],
        links: [
            { label: backend, href: repo("squadforge-admin-api") },
            { label: webClient, href: repo("squadforge-ui") }
        ],
        signature: "lineup.suggest(tonight) // hungarian",
        screenshots: [
            { file: "player-card", caption: { tr: "Oylarla şekillenen oyuncu kartı", en: "Player card shaped by votes" } },
            { file: "lineup", caption: { tr: "Sürükle-bırak diziliş", en: "Drag-and-drop lineup" } },
            { file: "squad", caption: { tr: "Takım kadrosu", en: "Team squad" } },
            { file: "predictions", caption: { tr: "Skor tahminleri ve puan tablosu", en: "Score predictions and leaderboard" } },
            { file: "profile", caption: { tr: "Yetenek radarıyla profil", en: "Profile with skill radar" } },
            { file: "job-board", caption: { tr: "Oyuncu arayan takımların ilan panosu", en: "Board of teams looking for players" } },
            { file: "overview", caption: { tr: "Tanıtım görseli", en: "Overview" } }
        ]
    },
    {
        id: "unseal",
        name: "Unseal",
        summary: {
            tr: "Dijital zaman kapsülü olarak tasarlanmış bir sosyal medya platformu.",
            en: "A social platform built as a digital time capsule."
        },
        description: {
            tr: "Fotoğraf, video, ses ve metinler, belirlenen tarihe kadar mühürlü kapsüllerde saklanıyor. Hassas içerik bağlantıları Data Protection API ile şifreleniyor.",
            en: "Photos, videos, voice notes and text stay sealed in capsules until a chosen date. Links to sensitive content are encrypted with the Data Protection API."
        },
        stack: [".NET 10", "ABP", "Elasticsearch", "RabbitMQ", "Redis", "SignalR"],
        links: [
            { label: backend, href: repo("unseal") },
            { label: webClient, href: repo("unseal-ui") }
        ],
        signature: "capsule.sealUntil(\"2030-01-01\")",
        screenshots: [
            { file: "feed", caption: { tr: "Kapsül akışı", en: "Capsule feed" } },
            { file: "new-capsule", caption: { tr: "Konumlu yeni kapsül", en: "New capsule with location" } },
            { file: "capsule-detail", caption: { tr: "Açılmış kapsül ve yorumlar", en: "Opened capsule with comments" } },
            { file: "profile", caption: { tr: "Profil ve kapsül arşivi", en: "Profile and capsule archive" } },
            { file: "qr-code", caption: { tr: "Kapsül QR kodu", en: "Capsule QR code" } },
            { file: "sign-in", caption: { tr: "Giriş", en: "Sign in" } }
        ]
    },
    {
        id: "vitallink",
        name: "VitalLink",
        summary: {
            tr: "Kan ve trombosit bağışını hızlandıran olay güdümlü bir backend.",
            en: "An event-driven backend that speeds up blood and platelet donation."
        },
        description: {
            tr: "Bağışçıları ihtiyaç sahipleriyle konuma göre eşleştiriyor. Kimlik doğrulama OpenIddict ile, uç noktalar rate limiting ile korunuyor.",
            en: "It matches donors with people in need by location. OpenIddict handles authentication and rate limiting protects the endpoints."
        },
        stack: [".NET 10", "ABP", "DDD", "OpenIddict", "Event Bus"],
        links: [{ label: github, href: repo("VitalLink") }],
        signature: "donors.nearby(radius: 5km)",
        screenshots: [
            { file: "mobile", caption: { tr: "Yakındaki acil kan ihtiyacı bildirimleri", en: "Nearby urgent blood requests" } },
            { file: "web-dashboard", caption: { tr: "Web paneli", en: "Web dashboard" } }
        ]
    },
    {
        id: "katkat",
        name: "KatKat",
        summary: {
            tr: "Apartman ve site yönetimi için multi-tenant bir SaaS.",
            en: "A multi-tenant SaaS for apartment and residential complex management."
        },
        description: {
            tr: "Ortak alan rezervasyonu, komşular arası yardımlaşma ve acil durum akışlarını oyunlaştırmayla birleştiriyor. Web arayüzü SignalR ile canlı güncelleniyor.",
            en: "It combines shared-space booking, help between neighbours and emergency flows with gamification. The web client updates live over SignalR."
        },
        stack: [".NET 10", "ABP", "PostgreSQL", "SignalR", "React", "Flutter"],
        links: [
            { label: backend, href: repo("KatKat") },
            { label: webClient, href: repo("KatKat-UI") },
            { label: mobile, href: repo("KatKat-Mobile") }
        ],
        signature: "tenant.reserve(\"meeting-room\")",
        screenshots: [
            { file: "leaderboard", caption: { tr: "KatKat Score liderlik tablosu", en: "KatKat Score leaderboard" } },
            { file: "neighbor-requests", caption: { tr: "Komşu yardımlaşma talepleri", en: "Neighbour help requests" } },
            { file: "issues", caption: { tr: "Arıza bildirimi ve takibi", en: "Issue reporting and tracking" } },
            { file: "expenses", caption: { tr: "Ortak giderler ve daire payları", en: "Shared expenses and flat shares" } },
            { file: "reservations", caption: { tr: "Otopark ve ortak alan rezervasyonu", en: "Parking and common area booking" } },
            { file: "sos", caption: { tr: "SOS ve canlı kat matrisi", en: "SOS and live floor matrix" } }
        ]
    }
];
