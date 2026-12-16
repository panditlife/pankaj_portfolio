import { useState } from 'react'
import ProjectCard from './ProjectCard'
import { projects } from '../data/projects'

function Projects() {

    const [category, setCategory] = useState("All")

    const categories = [
        "All",
        "Machine Learning",
        "Generative AI",
        "Data Engineering"
    ]

    const filteredProjects = category === "All"
        ? projects
        : projects.filter(
            project => project.category === category
        )

    return (
        <section id="projects" className="px-8 md:px-24 py-16">

            <h2 className="text-3xl font-bold mb-8">
                Featured Projects
            </h2>

            <div className="flex flex-wrap gap-3 mb-8">

                {categories.map((item) => (
                    <button
                        key={item}
                        onClick={() => setCategory(item)}
                        className={`px-4 py-2 rounded-lg transition
                            ${category === item
                                ? "bg-cyan-400 text-slate-950"
                                : "bg-slate-800 text-slate-300"
                            }`}
                    >
                        {item}
                    </button>
                ))}

            </div>

            <div className="grid grid-cols-1
                            md:grid-cols-2
                            lg:grid-cols-3 gap-6">

                {filteredProjects.map((project) => (
                    <ProjectCard
                        key={project.id}
                        project={project}
                    />
                ))}

            </div>

        </section>
    )
}

export default Projects