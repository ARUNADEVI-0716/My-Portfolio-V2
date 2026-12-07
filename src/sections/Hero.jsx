import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import AnimatedCounter from "../components/AnimatedCounter";
import Button from "../components/Button";
import { resumeUrl, words } from "../constants";
import HeroExperience from "../components/models/hero_models/HeroExperience";

const Hero = () => {
    useGSAP(() => {
        gsap.fromTo(
            ".hero-text h1",
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.2, duration: 1, ease: "power2.inOut" }
        );
    });

    return (
        <section id="hero" className="relative overflow-hidden">
            <div className="absolute top-0 left-0 z-10">
                <img src="/images/bg.png" alt="" />
            </div>

            <div className="hero-layout profile-layout">
                {/* LEFT: Hero Content */}
                <header className="flex flex-col justify-center md:w-full w-screen md:px-20 px-5">
                    <div className="flex flex-col gap-7">
                        <div className="hero-text">
                            <h1>
                                Shaping
                                <span className="slide">
                  <span className="wrapper">
                    {words.map((word, index) => (
                        <span
                            key={index}
                            className="flex items-center md:gap-3 gap-1 pb-2"
                        >
                        <img
                            src={word.imgPath}
                            alt="person"
                            className="xl:size-12 md:size-10 size-7 md:p-2 p-1 rounded-full bg-white-50"
                        />
                        <span>{word.text}</span>
                      </span>
                    ))}
                  </span>
                </span>
                            </h1>
                            <h1>into Real Projects</h1>
                            <h1>that Deliver Results</h1>
                        </div>

                        <div className="profile-intro relative z-10 max-w-xl space-y-3 text-white-50">
                            <p className="font-semibold md:text-xl">
                                I’m Arunadevi M. My focus is software engineering, artificial intelligence and machine learning.
                            </p>
                            <p>
                                I’m a computer science and engineering undergraduate who enjoys building intelligent
                                systems and practical software. My experience spans machine learning, generative AI,
                                full-stack development and applied research.
                            </p>
                            <p className="text-sm">
                                B.E. Computer Science and Engineering · Sri Venkateswara College of Engineering
                                <br />CGPA 9.3/10 · Expected graduation May 2028
                            </p>
                        </div>

                        <div className="relative z-20 flex flex-col items-start gap-3">
                            <Button
                                text="See My Work"
                                className="md:w-80 md:h-16 w-60 h-12"
                                id="counter"
                            />
                            <div className="flex flex-wrap gap-2" aria-label="Résumé actions" role="group">
                                <a href={resumeUrl} download className="project-link">Download résumé</a>
                                <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="project-link">
                                    View résumé <span aria-hidden="true">↗</span>
                                    <span className="sr-only"> (opens in a new tab)</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </header>

                {/* RIGHT: 3D Model or Visual */}
                <figure>
                    <div className="hero-3d-layout">
                        <HeroExperience />
                    </div>
                </figure>
            </div>

            <AnimatedCounter />
        </section>
    );
};

export default Hero;
