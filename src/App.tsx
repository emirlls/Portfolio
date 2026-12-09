import { Footer } from "./components/layout/Footer";
import { Header } from "./components/layout/Header";
import { About } from "./components/sections/About";
import { Contact } from "./components/sections/Contact";
import { Experience } from "./components/sections/Experience";
import { Hero } from "./components/sections/Hero";
import { Projects } from "./components/sections/Projects";
import { Skills } from "./components/sections/Skills";
import { ui } from "./content/ui";
import { useLanguage } from "./i18n/LanguageContext";

export function App() {
    const { t } = useLanguage();

    return (
        <>
            <a className="skip-link" href="#main">
                {t(ui.skipToContent)}
            </a>
            <Header />
            <main id="main">
                <Hero />
                <About />
                <Skills />
                <Experience />
                <Projects />
                <Contact />
            </main>
            <Footer />
        </>
    );
}
