/** Interface copy that is not part of the portfolio content itself. */
export const ui = {
    meta: {
        title: {
            tr: "Emir Leylek | .NET Backend Developer",
            en: "Emir Leylek | .NET Backend Developer"
        },
        description: {
            tr: "Emir Leylek: .NET ve ABP Framework ile ölçeklenebilir backend sistemleri geliştiren yazılım mühendisi.",
            en: "Emir Leylek: a software engineer building scalable backend systems with .NET and ABP Framework."
        }
    },
    skipToContent: { tr: "İçeriğe geç", en: "Skip to content" },
    nav: {
        label: { tr: "Ana menü", en: "Main menu" },
        menu: { tr: "Menü", en: "Menu" },
        backToTop: { tr: "Başa dön", en: "Back to top" },
        language: { tr: "Dil", en: "Language" }
    },
    sections: {
        about: { tr: "Hakkımda", en: "About" },
        skills: { tr: "Yetenekler", en: "Skills" },
        experience: { tr: "Deneyim", en: "Experience" },
        projects: { tr: "Projeler", en: "Projects" },
        contact: { tr: "İletişim", en: "Contact" }
    },
    theme: {
        toDark: { tr: "Koyu temaya geç", en: "Switch to dark theme" },
        toLight: { tr: "Açık temaya geç", en: "Switch to light theme" }
    },
    hero: {
        seeProjects: { tr: "Projeleri incele", en: "See projects" },
        sendEmail: { tr: "E-posta gönder", en: "Send an email" },
        traceCaption: {
            tr: "VitalLink'te bir isteğin yolculuğu: kimlik doğrulama, önbellek, sorgu, olay.",
            en: "One request through VitalLink: authentication, cache, query, event."
        }
    },
    about: {
        photoAlt: { tr: "Emir Leylek'in portresi", en: "Portrait of Emir Leylek" }
    },
    projects: {
        intro: {
            tr: "Son dönemde geliştirdiğim ürünler. Ekran görüntülerine tıklayarak büyütebilirsiniz.",
            en: "Products I have built recently. Click a screenshot to enlarge it."
        },
        privateRepo: { tr: "Kaynak kodu gizli", en: "Private repository" }
    },
    gallery: {
        close: { tr: "Kapat", en: "Close" },
        previous: { tr: "Önceki görüntü", en: "Previous screenshot" },
        next: { tr: "Sonraki görüntü", en: "Next screenshot" }
    },
    contact: {
        lead: {
            tr: "Bir proje, iş fırsatı ya da backend üzerine bir sohbet için yazabilirsiniz.",
            en: "Write to me about a project, a job opportunity or just a backend conversation."
        }
    }
} as const;
