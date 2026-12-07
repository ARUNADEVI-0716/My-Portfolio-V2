import { useEffect, useRef } from "react";
import ProjectGallery from "./ProjectGallery";
import ProjectLinks from "./ProjectLinks";

export default function ProjectCaseStudy({ project, onClose }) {
    const dialog = useRef(null);
    const heading = useRef(null);

    useEffect(() => {
        if (!project) return;
        const page = document.documentElement;
        const previousOverflow = page.style.overflow;
        if (!dialog.current.open) dialog.current.showModal();
        page.style.overflow = "hidden";
        heading.current.focus({ preventScroll: true });
        return () => { page.style.overflow = previousOverflow; };
    }, [project]);

    return (
        <dialog ref={dialog} className="project-dialog w-[min(94vw,54rem)]"
            aria-labelledby="case-study-title" onClose={onClose}>
            {project && (
                <>
                    <div className="sticky top-0 z-10 flex justify-end border-b border-white/10 bg-black-100 px-5 py-3">
                        <button className="project-link" type="button" onClick={() => dialog.current.close()}>
                            Close case study
                        </button>
                    </div>
                    <article className="space-y-8 p-5 md:p-8">
                        <header className="space-y-3">
                            <p className="text-sm text-blue-50">{project.category}</p>
                            <h2 id="case-study-title" ref={heading} tabIndex={-1}
                                className="text-2xl font-semibold md:text-4xl">{project.title}</h2>
                            <p className="text-white-50">{project.summary}</p>
                            <p className="text-sm text-white-50">{project.stack.join(" · ")}</p>
                            <div className="flex flex-wrap gap-2"><ProjectLinks project={project} /></div>
                        </header>
                        {project.flow?.length > 0 && (
                            <section className="!w-full space-y-3" aria-labelledby="project-flow-title">
                                <h3 id="project-flow-title" className="text-xl font-semibold">Architecture and data flow</h3>
                                <ol className="project-flow">
                                    {project.flow.map((step) => <li key={step}>{step}</li>)}
                                </ol>
                            </section>
                        )}
                        {project.sections.map(([title, content]) => (
                            <section key={title} className="!w-full space-y-2">
                                <h3 className="text-xl font-semibold">{title}</h3>
                                {Array.isArray(content) ? (
                                    <ul className="list-disc space-y-2 pl-5 text-white-50">
                                        {content.map((line) => <li key={line}>{line}</li>)}
                                    </ul>
                                ) : <p className="leading-relaxed text-white-50">{content}</p>}
                            </section>
                        ))}
                        <ProjectGallery key={project.id} project={project} />
                    </article>
                </>
            )}
        </dialog>
    );
}
