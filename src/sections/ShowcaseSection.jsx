import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ProjectCard from "../components/ProjectCard";
import ProjectCaseStudy from "../components/ProjectCaseStudy";
import { projects } from "../constants/projects";

gsap.registerPlugin(ScrollTrigger);

const [featuredProjects, additionalProjects] = [projects.slice(0, 3), projects.slice(3)];

export default function ShowcaseSection() {
    const section = useRef(null);
    const opener = useRef(null);
    const [selected, setSelected] = useState(null);

    useGSAP(() => {
        const media = gsap.matchMedia();
        media.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.fromTo(section.current, { opacity: 0 }, { opacity: 1, duration: 1.5 });
            gsap.utils.toArray(".project-card", section.current).forEach((card, index) => {
                gsap.fromTo(card, { y: 50, opacity: 0 }, {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    delay: 0.12 * (index % 3),
                    scrollTrigger: { trigger: card, start: "top bottom-=70", once: true },
                });
            });
        });
        return () => media.revert();
    }, { scope: section });

    function openProject(project, button) {
        opener.current = button;
        setSelected(project);
    }

    return (
        <section id="work" ref={section} className="app-showcase scroll-mt-20" aria-labelledby="projects-title">
            <div className="w-full min-w-0 space-y-10">
                <div className="space-y-4">
                    <h2 id="projects-title" className="text-3xl font-semibold md:text-5xl">Projects</h2>
                    <h3 className="text-xl font-semibold md:text-2xl">Featured projects</h3>
                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {featuredProjects.map((project) => <ProjectCard key={project.id} project={project} onOpen={openProject} />)}
                    </div>
                </div>
                <div className="space-y-4">
                    <h3 className="text-xl font-semibold md:text-2xl">Additional projects</h3>
                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                        {additionalProjects.map((project) => <ProjectCard key={project.id} project={project} onOpen={openProject} />)}
                    </div>
                </div>
                <ProjectCaseStudy project={selected} onClose={() => {
                    setSelected(null);
                    opener.current?.focus({ preventScroll: true });
                }} />
            </div>
        </section>
    );
}
