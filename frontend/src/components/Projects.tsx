import ProjectCard from './ProjectCard'

function Projects() {
    return (
        <section id="projects" className="px-8 md:px-24 py-16">

            <h2 className="text-3xl font-bold mb-8">
                Featured Projects
            </h2>

            <div className="grid grid-cols-1
                            md:grid-cols-2
                            lg:grid-cols-3 gap-6">

                <ProjectCard
                    title="Real Estate Intelligence Engine"
                    description="Data-driven real estate market analysis."
                    technology="Python · FastAPI · PostgreSQL · ML"
                />

                <ProjectCard
                    title="Jugnu"
                    description="AI-powered student mentorship platform."
                    technology="React · FastAPI · RAG"
                />

                <ProjectCard
                    title="Production RAG System"
                    description="An experimental document intelligence system."
                    technology="Python · LLM · Vector Database"
                />

            </div>
        </section>
    )
}

export default Projects