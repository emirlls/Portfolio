/* global TRANSLATIONS */
(() => {
    "use strict";

    const SOURCE_LANG = "tr";
    const LANG_STORAGE_KEY = "portfolio-lang";
    const THEME_STORAGE_KEY = "portfolio-theme";
    const LANGUAGE_CHANGED = "portfolio:languagechange";

    /* ----------------------------------------------------------------------
       Language
       Turkish text is read from the page once; other languages come from
       TRANSLATIONS. Text uses data-i18n, aria-labels use data-i18n-label.
       ---------------------------------------------------------------------- */
    const I18n = {
        current: SOURCE_LANG,
        textElements: [],
        labelElements: [],
        metaDescription: document.querySelector('meta[name="description"]'),
        sourceText: new Map(),
        sourceLabels: new Map(),

        init() {
            this.textElements = [...document.querySelectorAll("[data-i18n]")];
            this.labelElements = [...document.querySelectorAll("[data-i18n-label]")];
            this.captureSource();

            document.querySelectorAll("[data-lang]").forEach((button) => {
                button.addEventListener("click", () => this.apply(button.dataset.lang));
            });

            this.apply(this.preferredLanguage());
        },

        captureSource() {
            this.textElements.forEach((el) => this.sourceText.set(el, el.textContent));
            this.labelElements.forEach((el) => this.sourceLabels.set(el, el.getAttribute("aria-label")));
            this.sourceText.set("meta.title", document.title);
            this.sourceText.set("meta.description", this.metaDescription.content);
        },

        preferredLanguage() {
            const saved = localStorage.getItem(LANG_STORAGE_KEY);
            if (saved === SOURCE_LANG || saved === "en") return saved;
            return navigator.language.toLowerCase().startsWith("tr") ? "tr" : "en";
        },

        /** Returns the string for key in the current language, or the fallback. */
        t(key, fallback = key) {
            return TRANSLATIONS[this.current]?.[key] ?? fallback;
        },

        apply(lang) {
            this.current = lang;

            this.textElements.forEach((el) => {
                el.textContent = this.t(el.dataset.i18n, this.sourceText.get(el));
            });
            this.labelElements.forEach((el) => {
                el.setAttribute("aria-label", this.t(el.dataset.i18nLabel, this.sourceLabels.get(el)));
            });

            document.title = this.t("meta.title", this.sourceText.get("meta.title"));
            this.metaDescription.content = this.t("meta.description", this.sourceText.get("meta.description"));
            document.documentElement.lang = lang;

            document.querySelectorAll("[data-lang]").forEach((button) => {
                button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
            });

            localStorage.setItem(LANG_STORAGE_KEY, lang);
            document.dispatchEvent(new CustomEvent(LANGUAGE_CHANGED));
        }
    };

    /* ----------------------------------------------------------------------
       Theme
       The initial theme is set by an inline script in <head> to avoid a flash.
       ---------------------------------------------------------------------- */
    const Theme = {
        root: document.documentElement,
        toggle: document.querySelector(".theme-toggle"),
        themeColor: document.querySelector('meta[name="theme-color"]'),

        init() {
            this.toggle.addEventListener("click", () => {
                this.apply(this.current() === "dark" ? "light" : "dark", { persist: true });
            });
            document.addEventListener(LANGUAGE_CHANGED, () => this.updateLabel());
            this.apply(this.current());
        },

        current() {
            return this.root.dataset.theme === "dark" ? "dark" : "light";
        },

        apply(theme, { persist = false } = {}) {
            this.root.dataset.theme = theme;
            if (persist) localStorage.setItem(THEME_STORAGE_KEY, theme);

            const background = getComputedStyle(this.root).getPropertyValue("--color-bg").trim();
            this.themeColor.content = background;
            this.updateLabel();
        },

        updateLabel() {
            const key = this.current() === "dark" ? "theme.toLight" : "theme.toDark";
            this.toggle.dataset.i18nLabel = key;
            this.toggle.setAttribute("aria-label", I18n.t(key));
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
            const linkBySection = new Map(this.links.map((link) => [link.hash.slice(1), link]));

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

            // The hero has no nav link: observing it clears the mark at the top.
            ["top", ...linkBySection.keys()].forEach((id) => {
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
    I18n.init();
    Theme.init();
    Navigation.init();
})();
