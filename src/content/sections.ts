import type { Localized } from "./types";
import { ui } from "./ui";

export interface SectionLink {
    id: string;
    title: Localized;
}

/** Page sections in order; the header navigation is built from this list. */
export const sections: readonly SectionLink[] = [
    { id: "about", title: ui.sections.about },
    { id: "skills", title: ui.sections.skills },
    { id: "experience", title: ui.sections.experience },
    { id: "projects", title: ui.sections.projects },
    { id: "contact", title: ui.sections.contact }
];

export const sectionIds = sections.map((section) => section.id);
