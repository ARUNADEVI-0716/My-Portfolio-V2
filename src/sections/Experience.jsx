import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experience } from "../constants/experience";

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
    const section = useRef(null);

    useGSAP(() => {
        const media = gsap.matchMedia();
        media.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.utils.toArray("[data-experience-card]", section.current).forEach((card) => {
                gsap.from(card, {
                    opacity: 0,
                    y: 28,
                    duration: 0.65,
                    ease: "power2.out",
                    scrollTrigger: { trigger: card, start: "top 90%", once: true },
                });
            });
        });
        return () => media.revert();
    }, { scope: section });

    return (
        <section id="experience" ref={section} className="section-padding scroll-mt-24" aria-labelledby="experience-title">
            <div className="mx-auto max-w-5xl">
                <h2 id="experience-title" className="mb-8 text-3xl font-semibold md:text-5xl">Experience</h2>
                <ol className="ml-1 space-y-5 border-l border-white/20 pl-4 md:pl-7">
                    {experience.map(({ id, company, role, start, end, duration, project, contributions, tags, repository }) => (
                        <li className="relative" key={id}>
                            <span aria-hidden="true" className="absolute top-8 -left-[21px] size-2 rounded-full bg-white-50 md:-left-[33px]" />
                            <article data-experience-card className="card-border rounded-xl p-4 sm:p-6">
                                <header className="flex items-start gap-3 sm:gap-4">
                                    <img src={`/images/experience/${id}.png`} alt="" width="64" height="64"
                                        loading="lazy" decoding="async" className="size-12 shrink-0 rounded-lg bg-white object-contain p-1 sm:size-16" />
                                    <div className="min-w-0">
                                        <h3 className="text-xl font-semibold">{company}</h3>
                                        <p className="text-white-50">{role}</p>
                                        <p className="mt-1 text-sm text-white-50">
                                            <time dateTime={start.date}>{start.label}</time> – <time dateTime={end.date}>{end.label}</time>
                                            {duration && ` · ${duration}`}
                                        </p>
                                    </div>
                                </header>
                                <h4 className="mt-5 font-semibold">{project}</h4>
                                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-white-50">
                                    {contributions.map((point) => <li key={point}>{point}</li>)}
                                </ul>
                                <ul aria-label="Technical areas and tools" className="mt-4 flex flex-wrap gap-2">
                                    {tags.map((tag) => (
                                        <li key={tag} className="rounded-md border border-white/15 px-2.5 py-1 text-sm text-white-50">{tag}</li>
                                    ))}
                                </ul>
                                {repository && (
                                    <a className="project-link mt-4" href={repository} target="_blank" rel="noopener noreferrer">
                                        Wine quality project on GitHub <span aria-hidden="true">↗</span>
                                    </a>
                                )}
                            </article>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
