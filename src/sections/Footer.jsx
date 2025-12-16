import { socialImgs } from "../constants";

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="flex flex-col justify-center">
                    <p>Terms & Conditions</p>
                </div>

                <div className="socials flex gap-4">
                    {socialImgs.map((socialImg, index) => (
                        <a
                            key={index}
                            href={socialImg.url}           // link to your social profile
                            target="_blank"                // open in new tab
                            rel="noopener noreferrer"      // security best practice
                            className="icon"
                        >
                            <img src={socialImg.imgPath} alt={socialImg.name} />
                        </a>
                    ))}
                </div>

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
