import type { Localized, Project } from "./types";

const backend: Localized = { tr: "Backend", en: "Backend" };
const webClient: Localized = { tr: "Arayüz", en: "Web client" };
const mobile: Localized = { tr: "Mobil", en: "Mobile" };
const github: Localized = { tr: "GitHub", en: "GitHub" };
const liveSite: Localized = { tr: "Canlı site", en: "Live site" };

const repo = (name: string) => `https://github.com/emirlls/${name}`;

/**
 * Projects in display order. To add screenshots to a project, put
 * <file>.webp (up to 1600px) and <file>-thumb.webp (960×600) under
 * public/images/projects/<id>/ and list them in its `screenshots`.
 * Projects without screenshots show their signature line as the cover.
 */
export const projects: Project[] = [
    {
        id: "embarance",
        name: "Embarance",
        featured: true,
        summary: {
            tr: "Sigorta şirketlerinin hasar dosyalarını okuyan, eksik belge ve tutarsızlıkları işaretleyen çok kiracılı hasar operasyon platformu.",
            en: "A multi-tenant claim operations platform for insurers that reads claim files and flags missing documents and inconsistencies."
        },
        description: {
            tr: "Kaza tespit tutanağı, ruhsat, poliçe ve fatura gibi belgelerden plaka, tarih ve tutar gibi alanları yerel bir LLM ile çıkarıyor; her değeri okunduğu sayfa ve metinle birlikte gösteriyor. Eksik belgeleri ve belgeler arasında farklı çıkan değerleri bulup önem ve SLA'ya göre bir inceleme kuyruğuna alıyor. Son kararı her zaman bir kişi veriyor: alanlar onaylanıyor, düzeltiliyor ya da reddediliyor. Kurum bazlı roller, denetim kaydı ve hiçbir verinin dışarı gitmediği yerel yapay zekâ var.",
            en: "It extracts fields such as plate, dates and amounts from accident reports, registrations, policies and invoices with a local LLM, and shows each value with the page and text it was read from. Missing documents and values that differ between documents go into a review queue ordered by severity and SLA. A person always makes the final call: every field is approved, corrected or rejected. Per-organization roles, an audit log, and local AI that sends no data outside."
        },
        stack: [".NET 10", "ABP 10.3", "PostgreSQL", "RabbitMQ", "FastAPI", "Tesseract OCR", "Ollama (Qwen3)", "React 19"],
        links: [
            { label: liveSite, href: "https://embarance.emirleylek.com.tr/" },
            { label: backend, href: repo("embarance-api") },
            { label: webClient, href: repo("embarance-ui") }
        ],
        signature: "claim.documents.missing // 2",
        screenshots: [
            { file: "dashboard", caption: { tr: "Hasar operasyonları paneli", en: "Claim operations dashboard" } },
            { file: "claims", caption: { tr: "Hasar dosyaları ve SLA", en: "Claim files and SLA" } },
            { file: "claim-overview", caption: { tr: "Kaynaklı dosya özeti", en: "Claim overview with sources" } },
            { file: "document-review", caption: { tr: "Okunan alanlarla belge incelemesi", en: "Document review with read fields" } },
            { file: "inconsistencies", caption: { tr: "Belgeler arası tutarsızlıklar", en: "Inconsistencies between documents" } },
            { file: "review-queue", caption: { tr: "Önem ve SLA'ya göre inceleme kuyruğu", en: "Review queue by severity and SLA" } },
            { file: "dashboard-dark", caption: { tr: "Koyu tema", en: "Dark theme" } }
        ]
    },
    {
        id: "termorai",
        name: "Termorai",
        summary: {
            tr: "Sözleşmeleri okuyan, riskleri işaretleyen ve yükümlülükleri takip eden çok kiracılı sözleşme zekâsı platformu.",
            en: "A multi-tenant contract intelligence platform that reads contracts, flags risks and tracks obligations."
        },
        description: {
            tr: "PDF ve DOCX sözleşmelerden taraflar, tarihler, yenileme ve ödeme gibi alanları sayfa atıflı kanıtıyla çıkarıyor; yapılandırılabilir kurallarla risk bulguları üretiyor, sürümleri karşılaştırıyor ve yükümlülük takvimi tutuyor. Hibrit arama ve yalnızca belge metninden kaynak göstererek yanıt veren bir asistan var. Yapay zekâ yerelde çalışıyor ve her değer insan onayına kadar öneri olarak kalıyor.",
            en: "It extracts fields such as parties, dates, renewal and payment from PDF and DOCX contracts, each with page-cited evidence; produces risk findings from configurable rules, compares versions and keeps an obligation calendar. Hybrid search and an assistant that answers only from the document text, citing its sources. The AI runs locally and every value stays a suggestion until a person approves it."
        },
        stack: [".NET 10", "ABP 10.3", "PostgreSQL + pgvector", "FastAPI", "Ollama (Qwen3)", "React 19", "TanStack Query", "SSE"],
        links: [
            { label: liveSite, href: "https://termorai.emirleylek.com.tr/" },
            { label: backend, href: repo("termorai") },
            { label: webClient, href: repo("termorai-ui") }
        ],
        signature: "extract(contract).renewal // p. 4",
        screenshots: [
            { file: "overview", caption: { tr: "Çalışma alanı özeti", en: "Workspace overview" } },
            { file: "extracted-fields", caption: { tr: "Kanıtıyla çıkarılan alanlar", en: "Extracted fields with evidence" } },
            { file: "evidence-viewer", caption: { tr: "Metinde vurgulanan kanıt", en: "Evidence highlighted in the text" } },
            { file: "risk-findings", caption: { tr: "Risk bulguları", en: "Risk findings" } },
            { file: "obligation-calendar", caption: { tr: "Yükümlülük takvimi", en: "Obligation calendar" } },
            { file: "documents", caption: { tr: "Belgeler ve işleme hattı", en: "Documents and processing pipeline" } },
            { file: "assistant", caption: { tr: "Kaynak gösteren sözleşme asistanı", en: "Contract assistant with sources" } }
        ]
    },
    {
        id: "careerpilot",
        name: "CareerPilot",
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
            { label: liveSite, href: "https://careerpilot.com.tr/" },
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
        id: "sinyalio",
        name: "Sinyalio",
        summary: {
            tr: "Vatandaşların çevresindeki sorunları haritada bildirdiği ve benzer bildirimlerin ortak sinyallerde birleştiği platform.",
            en: "A civic platform where people report local problems on a map and similar reports merge into shared signals."
        },
        description: {
            tr: "Aynı kategoride, yakın konum ve zamandaki bildirimler PostGIS mesafe sorgusu ve pg_trgm benzerliğiyle tek bir sinyalde toplanıyor. Otomatik tarama, moderasyon kuyruğu, katılım oyları, takip bildirimleri ve SSE ile canlı güncelleme var.",
            en: "Reports in the same category, close in place and time, are merged into one signal with PostGIS distance queries and pg_trgm similarity. Automatic screening, a moderation queue, participation votes, follow notifications and live updates over SSE."
        },
        stack: [".NET 10", "ABP 10.3", "PostgreSQL + PostGIS", "OpenIddict", "React 19", "MapLibre", "SSE"],
        links: [
            { label: liveSite, href: "https://sinyalio.emirleylek.com.tr/" },
            { label: backend, href: repo("sinyalio") },
            { label: webClient, href: repo("sinyalio-ui") }
        ],
        signature: "signal.reports.count // 14",
        screenshots: [
            { file: "home", caption: { tr: "Şehir haritası ve son sinyaller", en: "City map and latest signals" } },
            { file: "explore", caption: { tr: "Keşfet haritası", en: "Explore map" } },
            { file: "explore-heat", caption: { tr: "Isı haritası görünümü", en: "Heat map view" } },
            { file: "signal", caption: { tr: "Sinyal detayı ve katılım", en: "Signal detail and participation" } },
            { file: "new-report", caption: { tr: "Sorun bildirme", en: "Reporting a problem" } },
            { file: "following", caption: { tr: "Takip edilen sinyaller", en: "Followed signals" } },
            { file: "moderation", caption: { tr: "Moderasyon kuyruğu", en: "Moderation queue" } },
            { file: "admin-dashboard", caption: { tr: "Platform paneli", en: "Platform dashboard" } },
            { file: "mobile-signal", caption: { tr: "Mobil sinyal detayı", en: "Signal detail on mobile" } }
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
            { label: liveSite, href: "https://squadforge.com.tr/" },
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
    }
];
