import { useParams, Link } from 'react-router'
import { projects } from '../data/projects'
import NotFound from './NotFound'

function ProjectDetails() {

    const { id } = useParams()

    const project = projects.find(
        item => item.id === Number(id)
    )

    if (!project) {
        return <NotFound />
    }

    return (
        <section className="px-8 md:px-24 py-16">

            <Link
                to="/projects"
                className="text-cyan-400"
            >
                ← Back to Projects
            </Link>

            <h1 className="text-4xl font-bold mt-8 mb-6">
                {project.title}
            </h1>

            <p className="text-slate-400 mb-8">
                {project.description}
            </p>

            <h2 className="text-2xl font-bold mb-4">
                Technology Stack
            </h2>

            <div className="flex flex-wrap gap-3 mb-8">
                {project.technologies.map(tech => (
                    <span
                        key={tech}
                        className="bg-slate-800 px-4 py-2 rounded-lg"
                    >
                        {tech}
                    </span>
                ))}
            </div>

            <h2 className="text-2xl font-bold mb-4">
                Development Status
            </h2>

            <p className="text-cyan-400">
                {project.status}
            </p>

        </section>
    )
}

export default ProjectDetails