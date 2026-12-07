import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import AnimatedCounter from "../components/AnimatedCounter";
import Button from "../components/Button";
import { resumeUrl, words } from "../constants";
import SceneViewport from "../components/SceneViewport";
import HeroExperience from "../components/models/hero_models/HeroExperience";

const Hero = () => {
    useGSAP(() => {
        const media = gsap.matchMedia();
        media.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.fromTo(
                ".hero-text .hero-line",
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.2, duration: 1, ease: "power2.inOut" }
            );
        });
        return () => media.revert();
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
                        <h1 className="hero-text" aria-label="Shaping ideas into real projects that deliver results">
                            <span className="hero-line">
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
                            alt=""
                            className="xl:size-12 md:size-10 size-7 md:p-2 p-1 rounded-full bg-white-50"
                        />
                        <span>{word.text}</span>
                      </span>
                    ))}
                  </span>
                </span>
                            </span>
                            <span className="hero-line">into Real Projects</span>
                            <span className="hero-line">that Deliver Results</span>
                        </h1>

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
                                href="#work"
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
                    <SceneViewport className="hero-3d-layout" eager>
                        {(frameloop) => <HeroExperience frameloop={frameloop} />}
                    </SceneViewport>
                </figure>
            </div>

            <AnimatedCounter />
        </section>
    );
};

export default Hero;
