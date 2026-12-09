import { skillGroups } from "../../content/skills";
import { ui } from "../../content/ui";
import { useLanguage } from "../../i18n/LanguageContext";
import { Section } from "../ui/Section";
import { TagList } from "../ui/TagList";
import "./Skills.css";

export function Skills() {
    const { t } = useLanguage();

    return (
        <Section id="skills" title={t(ui.sections.skills)}>
            <dl className="skills">
                {skillGroups.map((group) => (
                    <div className="skills__row" key={group.name.en}>
                        <dt>{t(group.name)}</dt>
                        <dd>
                            <TagList items={group.items} />
                        </dd>
                    </div>
                ))}
            </dl>
        </Section>
    );
}
