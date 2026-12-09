import type { Project } from "../../content/types";
import { useLanguage } from "../../i18n/LanguageContext";
import { screenshotUrl } from "../../lib/asset";
import { ExpandIcon } from "../ui/icons";
import "./ProjectCover.css";

interface ProjectCoverProps {
    project: Project;
    onOpen: () => void;
}

/**
 * The card's visual: the first screenshot when there is one, otherwise a
 * typographic cover built from the project's signature line.
 */
export function ProjectCover({ project, onOpen }: ProjectCoverProps) {
    const { t } = useLanguage();
    const [first] = project.screenshots;

    if (!first) {
        return (
            <div className="cover cover--signature" aria-hidden="true">
                <span className="cover__monogram">{project.name.slice(0, 2)}</span>
                <code className="cover__signature">{project.signature}</code>
            </div>
        );
    }

    return (
        <button className="cover cover--image" type="button" onClick={onOpen}>
            <img
                src={screenshotUrl(project.id, first.file, project.featured ? "full" : "thumb")}
                alt={`${project.name}: ${t(first.caption)}`}
                width="1600"
                height="1000"
                loading="lazy"
                decoding="async"
            />
            <span className="cover__expand" aria-hidden="true">
                <ExpandIcon width="16" height="16" />
            </span>
        </button>
    );
}
