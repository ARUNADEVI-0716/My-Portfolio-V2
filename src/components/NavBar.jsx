import { useEffect, useRef, useState } from "react";
import { navLinks } from "../constants";

const sectionLinks = ["#hero", ...navLinks.map(({ link }) => link), "#contact"];

export default function NavBar() {
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState("#hero");
    const menu = useRef(null);
    const menuToggle = useRef(null);

    useEffect(() => {
        const sections = sectionLinks.map((link) => document.querySelector(link)).filter(Boolean);
        let frame = 0;
        const update = () => {
            frame = 0;
            setScrolled(window.scrollY > 10);
            const current = sections.findLast((section) => section.getBoundingClientRect().top <= 112);
            const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
            setActive(atEnd ? "#contact" : current ? `#${current.id}` : "#hero");
        };
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };
        update();
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
        };
    }, []);

    const closeMenu = () => {
        menu.current.open = false;
        menuToggle.current.focus({ preventScroll: true });
    };
    const current = (link) => active === link ? "location" : undefined;

    return (
        <header className={`navbar ${scrolled ? "scrolled" : "not-scrolled"}`}>
            <a className="skip-link" href="#main-content">Skip to content</a>
            <div className="inner">
                <a href="#hero" className="logo" aria-current={current("#hero")}>Arunadevi M</a>

                <nav className="desktop" aria-label="Portfolio sections">
                    <ul>
                        {navLinks.map(({ link, name }) => (
                            <li key={link} className="group">
                                <a href={link} aria-current={current(link)}>
                                    <span>{name}</span>
                                    <span className="underline" aria-hidden="true" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <details ref={menu} className="mobile-nav relative xl:hidden"
                    onKeyDown={(event) => {
                        if (event.key !== "Escape" || !menu.current.open) return;
                        event.preventDefault();
                        closeMenu();
                    }}>
                    <summary ref={menuToggle} className="cursor-pointer rounded-md px-2 py-2 hover:text-white">
                        Sections <span aria-hidden="true">▾</span>
                    </summary>
                    <nav aria-label="Portfolio sections" className="card-border absolute left-1/2 z-10 mt-2 w-40 -translate-x-1/2 rounded-lg p-1">
                        <ul>
                            {navLinks.map(({ link, name }) => (
                                <li key={link}>
                                    <a href={link} aria-current={current(link)}
                                        className="block rounded-md px-3 py-2 hover:bg-white/10" onClick={closeMenu}>
                                        {name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </details>

                <a href="#contact" className="contact-btn group" aria-current={current("#contact")}>
                    <span className="inner">Contact me</span>
                </a>
            </div>
        </header>
    );
}
