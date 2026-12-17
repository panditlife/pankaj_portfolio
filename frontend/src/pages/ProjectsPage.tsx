import Projects from '../components/Projects'
import SEO from '../components/SEO'

function ProjectsPage() {
    return (
        <>
            <SEO
                title="Engineering Projects"
                description="Explore my artificial intelligence,
                machine learning and data engineering projects."
            />

            <Projects />
        </>
    )
}

export default ProjectsPage