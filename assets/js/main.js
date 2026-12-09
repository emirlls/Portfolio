/* global TRANSLATIONS */
(() => {
    "use strict";

    const SOURCE_LANG = "tr";
    const STORAGE_KEY = "portfolio-lang";

    /* ----------------------------------------------------------------------
       Language
       ---------------------------------------------------------------------- */
    const LanguageSwitcher = {
        elements: [],
        metaDescription: document.querySelector('meta[name="description"]'),
        sourceStrings: new Map(),

        init() {
            this.elements = [...document.querySelectorAll("[data-i18n]")];
            this.captureSourceStrings();

            document.querySelectorAll("[data-lang]").forEach((button) => {
                button.addEventListener("click", () => this.apply(button.dataset.lang));
            });

            this.apply(this.preferredLanguage());
        },

        captureSourceStrings() {
            this.elements.forEach((el) => this.sourceStrings.set(el, el.textContent));
            this.sourceStrings.set("meta.title", document.title);
            this.sourceStrings.set("meta.description", this.metaDescription.content);
        },

        preferredLanguage() {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved === SOURCE_LANG || saved in TRANSLATIONS) return saved;
            return navigator.language.toLowerCase().startsWith("tr") ? "tr" : "en";
        },

        translate(key, fallback, lang) {
            if (lang === SOURCE_LANG) return fallback;
            return TRANSLATIONS[lang]?.[key] ?? fallback;
        },

        apply(lang) {
            this.elements.forEach((el) => {
                el.textContent = this.translate(el.dataset.i18n, this.sourceStrings.get(el), lang);
            });

            document.title = this.translate("meta.title", this.sourceStrings.get("meta.title"), lang);
            this.metaDescription.content = this.translate(
                "meta.description",
                this.sourceStrings.get("meta.description"),
                lang
            );
            document.documentElement.lang = lang;

            document.querySelectorAll("[data-lang]").forEach((button) => {
                button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
            });

            localStorage.setItem(STORAGE_KEY, lang);
        }
    };

    /* ----------------------------------------------------------------------
       Navigation
       ---------------------------------------------------------------------- */
    const Navigation = {
        header: document.querySelector(".site-header"),
        toggle: document.querySelector(".nav__toggle"),
        menu: document.getElementById("nav-menu"),
        links: [...document.querySelectorAll(".nav__links a")],

        init() {
            this.toggle.addEventListener("click", () => this.setOpen(!this.isOpen()));
            this.links.forEach((link) => link.addEventListener("click", () => this.setOpen(false)));
            document.addEventListener("keydown", (event) => {
                if (event.key === "Escape" && this.isOpen()) {
                    this.setOpen(false);
                    this.toggle.focus();
                }
            });

            this.watchScroll();
            this.watchSections();
        },

        isOpen() {
            return this.toggle.getAttribute("aria-expanded") === "true";
        },

        setOpen(open) {
            this.toggle.setAttribute("aria-expanded", String(open));
            this.menu.classList.toggle("is-open", open);
        },

        watchScroll() {
            const update = () => this.header.classList.toggle("is-scrolled", window.scrollY > 8);
            update();
            window.addEventListener("scroll", update, { passive: true });
        },

        /** Marks the nav link of the section currently in view. */
        watchSections() {
            const linkBySection = new Map(
                this.links.map((link) => [link.hash.slice(1), link])
            );

            const observer = new IntersectionObserver(
                (entries) => {
                    entries
                        .filter((entry) => entry.isIntersecting)
                        .forEach((entry) => {
                            this.links.forEach((link) => link.removeAttribute("aria-current"));
                            linkBySection.get(entry.target.id)?.setAttribute("aria-current", "true");
                        });
                },
                { rootMargin: "-45% 0px -50% 0px" }
            );

            linkBySection.forEach((_, id) => {
                const section = document.getElementById(id);
                if (section) observer.observe(section);
            });
        }
    };

    /* ----------------------------------------------------------------------
       Small page details
       ---------------------------------------------------------------------- */
    function indexTraceLines() {
        document.querySelectorAll(".trace__lines li").forEach((line, index) => {
            line.style.setProperty("--line-index", index);
        });
    }

    function setCurrentYear() {
        document.getElementById("year").textContent = new Date().getFullYear();
    }

    indexTraceLines();
    setCurrentYear();
    LanguageSwitcher.init();
    Navigation.init();
})();
