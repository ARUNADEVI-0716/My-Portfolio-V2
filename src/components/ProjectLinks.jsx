export default function ProjectLinks({ project }) {
    return (
        <>
            {project.repo && (
                <a className="project-link" href={project.repo} target="_blank" rel="noopener noreferrer">
                    GitHub <span aria-hidden="true">↗</span>
                </a>
            )}
            {project.demo && (
                <a className="project-link" href={project.demo} target="_blank" rel="noopener noreferrer">
                    Live Demo <span aria-hidden="true">↗</span>
                </a>
            )}
        </>
    );
}
