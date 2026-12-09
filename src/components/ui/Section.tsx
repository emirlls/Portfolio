import type { ReactNode } from "react";
import "./Section.css";

interface SectionProps {
    id: string;
    title: string;
    children: ReactNode;
}

/** A page section: title in the left column, content in the right. */
export function Section({ id, title, children }: SectionProps) {
    const titleId = `${id}-title`;

    return (
        <section className="section container" id={id} aria-labelledby={titleId}>
            <h2 className="section__title" id={titleId}>
                {title}
            </h2>
            <div className="section__content">{children}</div>
        </section>
    );
}
