export const LOCALES = ["tr", "en"] as const;
export type Locale = (typeof LOCALES)[number];

/** A value written once per supported language. */
export type Localized<T = string> = Record<Locale, T>;

export interface Fact {
    label: Localized;
    value: Localized;
}

export interface Profile {
    name: string;
    email: string;
    photo: string;
    role: Localized;
    pitch: Localized;
    about: Localized<string[]>;
    facts: Fact[];
    links: SocialLink[];
}

export interface SocialLink {
    label: string;
    href: string;
}

export interface SkillGroup {
    name: Localized;
    items: string[];
}

export interface ExperienceEntry {
    role: Localized;
    company: Localized;
    period: Localized;
    highlights: Localized<string[]>;
}

export interface Screenshot {
    /** File name without extension under images/projects/<project id>/. */
    file: string;
    caption: Localized;
}

export interface ProjectLink {
    label: Localized;
    href: string;
}

export interface Project {
    id: string;
    name: string;
    summary: Localized;
    description: Localized;
    stack: string[];
    links: ProjectLink[];
    screenshots: Screenshot[];
    /** One line of pseudo-code shown on the cover when there are no screenshots. */
    signature: string;
    featured?: boolean;
}
