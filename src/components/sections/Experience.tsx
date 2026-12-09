import { experience } from "../../content/experience";
import { ui } from "../../content/ui";
import { useLanguage } from "../../i18n/LanguageContext";
import { Section } from "../ui/Section";
import "./Experience.css";

export function Experience() {
    const { t } = useLanguage();

    return (
        <Section id="experience" title={t(ui.sections.experience)}>
            <ol className="timeline">
                {experience.map((entry) => (
                    <li className="timeline__item" key={entry.period.en}>
                        <p className="timeline__date">{t(entry.period)}</p>
                        <div className="timeline__body">
                            <h3 className="timeline__role">{t(entry.role)}</h3>
                            <p className="timeline__company">{t(entry.company)}</p>
                            <ul className="timeline__points">
                                {t(entry.highlights).map((highlight) => (
                                    <li key={highlight}>{highlight}</li>
                                ))}
                            </ul>
                        </div>
                    </li>
                ))}
            </ol>
        </Section>
    );
}
