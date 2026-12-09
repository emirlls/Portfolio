import { profile } from "../../content/profile";
import { ui } from "../../content/ui";
import { useLanguage } from "../../i18n/LanguageContext";
import { asset } from "../../lib/asset";
import { Section } from "../ui/Section";
import "./About.css";

export function About() {
    const { t } = useLanguage();
    const [lead, ...paragraphs] = t(profile.about);

    return (
        <Section id="about" title={t(ui.sections.about)}>
            <div className="about">
                <div className="about__text">
                    <p className="about__lead">{lead}</p>
                    {paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                    ))}
                </div>

                <aside className="about__aside">
                    <img
                        className="about__photo"
                        src={asset(profile.photo)}
                        alt={t(ui.about.photoAlt)}
                        width="640"
                        height="802"
                        loading="lazy"
                        decoding="async"
                    />
                    <dl className="facts">
                        {profile.facts.map((fact) => (
                            <div className="facts__row" key={fact.label.en}>
                                <dt>{t(fact.label)}</dt>
                                <dd>{t(fact.value)}</dd>
                            </div>
                        ))}
                    </dl>
                </aside>
            </div>
        </Section>
    );
}
