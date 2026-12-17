import Hero from '../components/Hero'
import Projects from '../components/Projects'
import SEO from '../components/SEO'

function Home() {
    return (
        <>
            <SEO
                title="AI/ML Engineer & Systems Builder"
                description="Building intelligent systems using AI,
                machine learning and data engineering."
            />

            <Hero />
            <Projects />
        </>
    )
}

export default Home