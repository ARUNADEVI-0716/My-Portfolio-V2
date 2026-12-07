import ProjectLinks from "./ProjectLinks";

export default function ProjectCard({ project, onOpen }) {
    const cover = project.gallery?.[0];

    return (
        <article className="project-card card-border flex h-full flex-col overflow-hidden rounded-xl">
            {cover && (
                <div className="aspect-video overflow-hidden bg-black">
                    <img className="h-full w-full object-contain transition-transform duration-300 motion-safe:hover:scale-[1.025]"
                        src={`/projects/${project.id}/${cover.file ?? "cover.webp"}`} alt={cover.alt}
                        loading="lazy" decoding="async" />
                </div>
            )}
            <div className="flex flex-1 flex-col gap-3 p-5">
                <p className="text-sm font-medium text-blue-50">{project.category}</p>
                <h4 className="text-xl font-semibold">{project.title}</h4>
                <p className="text-white-50">{project.summary}</p>
                <p className="text-sm text-white-50">{project.stack.join(" · ")}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-3">
                    <button className="project-link bg-white-50 !text-black" type="button"
                        onClick={(event) => onOpen(project, event.currentTarget)}>
                        Read Case Study<span className="sr-only"> for {project.title}</span>
                    </button>
                    <ProjectLinks project={project} />
                </div>
            </div>
        </article>
    );
}
