type ProjectProps = {
    title: string
    description: string
    technology: string
}

function ProjectCard({
    title,
    description,
    technology
}: ProjectProps) {
    return (
        <article className="bg-slate-900 border
                            border-slate-800 rounded-xl
                            p-6 hover:border-cyan-400
                            transition">

            <h3 className="text-xl font-bold mb-3">
                {title}
            </h3>

            <p className="text-slate-400 mb-4">
                {description}
            </p>

            <p className="text-cyan-400 text-sm">
                {technology}
            </p>

        </article>
    )
}

export default ProjectCard