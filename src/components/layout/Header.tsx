import { useEffect, useRef, useState } from "react";
import { LOCALES } from "../../content/types";
import { sectionIds, sections } from "../../content/sections";
import { ui } from "../../content/ui";
import { useActiveSection } from "../../hooks/useActiveSection";
import { useScrolled } from "../../hooks/useScrolled";
import { useLanguage } from "../../i18n/LanguageContext";
import { useTheme } from "../../theme/useTheme";
import { MoonIcon, SunIcon } from "../ui/icons";
import "./Header.css";

export function Header() {
    const { locale, setLocale, t } = useLanguage();
    const { theme, toggleTheme } = useTheme();
    const activeSection = useActiveSection(sectionIds);
    const scrolled = useScrolled();
    const [menuOpen, setMenuOpen] = useState(false);
    const menuButton = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!menuOpen) return;

        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key !== "Escape") return;
            setMenuOpen(false);
            menuButton.current?.focus();
        };

        document.addEventListener("keydown", closeOnEscape);
        return () => document.removeEventListener("keydown", closeOnEscape);
    }, [menuOpen]);

    const themeLabel = t(theme === "dark" ? ui.theme.toLight : ui.theme.toDark);

    return (
        <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
            <nav className="nav container" aria-label={t(ui.nav.label)}>
                <a className="nav__brand" href="#top" aria-label={t(ui.nav.backToTop)}>
                    EL
                </a>

                <div className={menuOpen ? "nav__menu is-open" : "nav__menu"} id="nav-menu">
                    <ul className="nav__links">
                        {sections.map((section) => (
                            <li key={section.id}>
                                <a
                                    href={`#${section.id}`}
                                    aria-current={activeSection === section.id ? "true" : undefined}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    {t(section.title)}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="nav__controls">
                    <div className="lang-switch" role="group" aria-label={t(ui.nav.language)}>
                        {LOCALES.map((option) => (
                            <button
                                key={option}
                                type="button"
                                aria-pressed={locale === option}
                                onClick={() => setLocale(option)}
                            >
                                {option.toUpperCase()}
                            </button>
                        ))}
                    </div>

                    <button
                        className="icon-button theme-toggle"
                        type="button"
                        aria-label={themeLabel}
                        title={themeLabel}
                        onClick={toggleTheme}
                    >
                        <MoonIcon className="theme-toggle__moon" />
                        <SunIcon className="theme-toggle__sun" />
                    </button>

                    <button
                        ref={menuButton}
                        className="icon-button nav__toggle"
                        type="button"
                        aria-expanded={menuOpen}
                        aria-controls="nav-menu"
                        aria-label={t(ui.nav.menu)}
                        onClick={() => setMenuOpen((open) => !open)}
                    >
                        <span className="nav__toggle-bar" aria-hidden="true" />
                    </button>
                </div>
            </nav>
        </header>
    );
}
