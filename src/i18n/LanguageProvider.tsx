import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { LOCALES, type Locale, type Localized } from "../content/types";
import { ui } from "../content/ui";
import { readStorage, writeStorage } from "../lib/storage";
import { LanguageContext } from "./LanguageContext";

const STORAGE_KEY = "portfolio-lang";

function isLocale(value: unknown): value is Locale {
    return LOCALES.includes(value as Locale);
}

function initialLocale(): Locale {
    const saved = readStorage(STORAGE_KEY);
    if (isLocale(saved)) return saved;
    return navigator.language.toLowerCase().startsWith("tr") ? "tr" : "en";
}

/** Keeps the document's lang, title and description in step with the locale. */
function syncDocument(locale: Locale) {
    document.documentElement.lang = locale;
    document.title = ui.meta.title[locale];
    document.querySelector('meta[name="description"]')?.setAttribute("content", ui.meta.description[locale]);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [locale, setLocale] = useState<Locale>(initialLocale);

    useEffect(() => {
        syncDocument(locale);
        writeStorage(STORAGE_KEY, locale);
    }, [locale]);

    const t = useCallback(<T,>(value: Localized<T>): T => value[locale], [locale]);

    const value = useMemo(() => ({ locale, setLocale, t }), [locale, t]);

    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
