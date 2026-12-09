import { createContext, useContext } from "react";
import type { Locale, Localized } from "../content/types";

export interface LanguageContextValue {
    locale: Locale;
    setLocale: (locale: Locale) => void;
    /** Picks the current language's version of a localized value. */
    t: <T>(value: Localized<T>) => T;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage(): LanguageContextValue {
    const context = useContext(LanguageContext);
    if (!context) throw new Error("useLanguage must be used inside <LanguageProvider>.");
    return context;
}
