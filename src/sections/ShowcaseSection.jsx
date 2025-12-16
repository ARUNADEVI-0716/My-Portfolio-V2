import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const AppShowcase = () => {
    const sectionRef = useRef(null);
    const resumeRef = useRef(null);
    const portfolioRef = useRef(null);

    useGSAP(() => {
        // Fade-in for whole section
        gsap.fromTo(
            sectionRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 1.5 }
        );

        // Animate projects on scroll
        const cards = [resumeRef.current, portfolioRef.current];

        cards.forEach((card, index) => {
            gsap.fromTo(
                card,
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    delay: 0.3 * index,
                    scrollTrigger: {
                        trigger: card,
                        start: "top bottom-=100",
                    },
                }
            );
        });
    }, []);

    return (
        <div id="work" ref={sectionRef} className="app-showcase">
            <div className="w-full">
                <div className="showcaselayout">

                    {/* PROJECT 1 – AI Resume Analyzer */}
                    <div ref={resumeRef} className="first-project-wrapper">
                        <div className="image-wrapper">
                            <img
                                src="/images/project1.png"
                                alt="AI Resume Analyzer"
                            />
                        </div>
                        <div className="text-content">
                            <h2>
                                AI Resume Analyzer – Smart Resume Screening
                            </h2>
                            <p className="text-white-50 md:text-xl">
                                An AI-powered web application that analyzes resumes,
                                extracts skills, gives ATS-style ratings, and provides
                                intelligent feedback for job applications.
                            </p>
                        </div>
                    </div>

                    {/* PROJECT 2 – 3D Portfolio */}
                    <div className="project-list-wrapper overflow-hidden">
                        <div className="project" ref={portfolioRef}>
                            <div className="image-wrapper bg-[#FFEFD5]">
                                <img
                                    src="/images/project2.png"
                                    alt="Interactive 3D Portfolio Website"
                                />
                            </div>
                            <h2>Interactive 3D Portfolio Website</h2>
                            <p className="text-white-50 mt-2">
                                A modern 3D portfolio built with React, Three.js,
                                GSAP animations, and smooth scrolling to showcase
                                projects in an immersive way.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default AppShowcase;
