import { profile } from "../../content/profile";
import { ui } from "../../content/ui";
import { useLanguage } from "../../i18n/LanguageContext";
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
