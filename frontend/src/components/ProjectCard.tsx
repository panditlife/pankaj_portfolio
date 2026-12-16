import type { Project } from '../types/project'
import { Link } from 'react-router'

function ProjectCard({ project }: { project: Project }) {
    return (
        <article className="bg-slate-900 border
                            border-slate-800 rounded-xl p-6
                            hover:border-cyan-400 transition">

            <div className="flex justify-between gap-3 mb-4">
                <span className="text-cyan-400 text-xs">
                    {project.category}
                </span>

                <span className="text-slate-400 text-xs">
                    {project.status}
                </span>
            </div>

            <h3 className="text-xl font-bold mb-3">
                {project.title}
            </h3>

            <p className="text-slate-400 mb-5">
                {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                    <span
                        key={tech}
                        className="bg-slate-800 px-3
                                   py-1 rounded-full text-xs"
                    >
                        {tech}
                    </span>
                ))}
            </div>
            
            <Link
                to={`/projects/${project.id}`}
                className="inline-block mt-6 text-cyan-400
                    hover:text-cyan-300"
            >
                View Project →
            </Link>

        </article>
    )
}

export default ProjectCard