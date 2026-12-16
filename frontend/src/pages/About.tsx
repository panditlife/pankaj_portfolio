function About() {
    return (
        <section className="px-8 md:px-24 py-16">

            <h1 className="text-4xl font-bold mb-6">
                About Me
            </h1>

            <p className="text-slate-400 max-w-3xl mb-8">
                I am Pankaj Pandit, a developer focused on
                artificial intelligence, machine learning,
                data engineering and backend systems.
            </p>

            <h2 className="text-2xl font-bold mb-4">
                Education
            </h2>

            <p className="text-slate-400 mb-8">
                BE Computer Science
                | PGP Artificial Intelligence and Machine Learning
            </p>

            <h2 className="text-2xl font-bold mb-4">
                Technical Skills
            </h2>

            <div className="flex flex-wrap gap-3">

                {[
                    "Python", "FastAPI", "PostgreSQL",
                    "Machine Learning", "React",
                    "Docker", "Generative AI"
                ].map(skill => (
                    <span
                        key={skill}
                        className="bg-slate-800 px-4 py-2 rounded-lg"
                    >
                        {skill}
                    </span>
                ))}

            </div>

        </section>
    )
}

export default About