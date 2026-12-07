import { useState, useEffect } from "react";

import { navLinks } from "../constants";

const NavBar = () => {
    // track if the user has scrolled down the page
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        // create an event listener for when the user scrolls
        const handleScroll = () => {
            // check if the user has scrolled down at least 10px
            // if so, set the state to true
            const isScrolled = window.scrollY > 10;
            setScrolled(isScrolled);
        };

        // add the event listener to the window
        window.addEventListener("scroll", handleScroll);

        // cleanup the event listener when the component is unmounted
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className={`navbar ${scrolled ? "scrolled" : "not-scrolled"}`}>
            <div className="inner">
                <a href="#hero" className="logo">
                    Arunadevi M
                </a>

                <nav className="desktop">
                    <ul>
                        {navLinks.map(({ link, name }) => (
                            <li key={name} className="group">
                                <a href={link}>
                                    <span>{name}</span>
                                    <span className="underline" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <details className="relative text-sm text-white-50 lg:hidden">
                    <summary className="cursor-pointer rounded-md px-2 py-2 hover:text-white">Sections</summary>
                    <nav aria-label="Portfolio sections" className="card-border absolute left-1/2 z-10 mt-2 w-40 -translate-x-1/2 rounded-lg p-1">
                        <ul>
                            {navLinks.map(({ link, name }) => (
                                <li key={link}>
                                    <a href={link} className="block rounded-md px-3 py-2 hover:bg-white/10"
                                        onClick={(event) => {
                                            const menu = event.currentTarget.closest("details");
                                            menu.open = false;
                                            menu.querySelector("summary").focus({ preventScroll: true });
                                        }}>
                                        {name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </details>

                <a href="#contact" className="contact-btn group">
                    <div className="inner max-sm:!px-3">
                        <span>Contact me</span>
                    </div>
                </a>
            </div>
        </header>
    );
}

export default NavBar;
