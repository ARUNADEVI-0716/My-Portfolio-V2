import { professionalLinks } from "../constants";

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <nav className="socials" aria-label="Professional links">
                    {professionalLinks.map(({ name, imgPath, url }) => {
                        const external = !url.startsWith("mailto:");
                        return (
                            <a key={name} href={url} className="icon" title={name}
                                aria-label={external ? `${name} (opens in a new tab)` : name}
                                target={external ? "_blank" : undefined}
                                rel={external ? "noopener noreferrer" : undefined}>
                                {imgPath ? (
                                    <img src={imgPath} alt="" width="20" height="20" />
                                ) : (
                                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                                        <rect x="3" y="5" width="18" height="14" rx="2" />
                                        <path d="m4 7 8 6 8-6" />
                                    </svg>
                                )}
                            </a>
                        );
                    })}
                </nav>

                <div className="flex flex-col justify-center">
                    <p className="text-center md:text-end">
                        © {new Date().getFullYear()} Arunadevi M. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
