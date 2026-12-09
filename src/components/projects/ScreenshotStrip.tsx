import type { Project } from "../../content/types";
import { useLanguage } from "../../i18n/LanguageContext";
import { screenshotUrl } from "../../lib/asset";
import "./ScreenshotStrip.css";

interface ScreenshotStripProps {
    project: Project;
    onOpen: (index: number) => void;
}

/** Thumbnails of the screenshots after the cover; each opens the lightbox at its position. */
export function ScreenshotStrip({ project, onOpen }: ScreenshotStripProps) {
    const { t } = useLanguage();

    return (
        <ul className="strip">
            {project.screenshots.slice(1).map((shot, index) => (
                <li key={shot.file}>
                    <button className="strip__item" type="button" onClick={() => onOpen(index + 1)}>
                        <img
                            src={screenshotUrl(project.id, shot.file, "thumb")}
                            alt=""
                            width="640"
                            height="400"
                            loading="lazy"
                            decoding="async"
                        />
                        <span className="strip__caption">{t(shot.caption)}</span>
                    </button>
                </li>
            ))}
        </ul>
    );
}
