import { Link } from 'react-router'

function Lab() {

    const experiments = [
        {
            title: "Linear Regression Visualizer",
            description: "Explore the behaviour of a linear model.",
            category: "Machine Learning",
            path: "/lab/linear-regression"
        }
    ]

    return (
        <section className="px-8 md:px-24 py-16">

            <h1 className="text-4xl font-bold mb-4">
                Experimental Lab
            </h1>

            <p className="text-slate-400 mb-10">
                Learn by interacting with intelligent systems.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {experiments.map(experiment => (
                    <article
                        key={experiment.path}
                        className="bg-slate-900 border
                                   border-slate-800 rounded-xl p-6"
                    >
                        <p className="text-cyan-400 text-sm mb-3">
                            {experiment.category}
                        </p>

                        <h2 className="text-2xl font-bold mb-3">
                            {experiment.title}
                        </h2>

                        <p className="text-slate-400 mb-6">
                            {experiment.description}
                        </p>

                        <Link
                            to={experiment.path}
                            className="text-cyan-400"
                        >
                            Launch Experiment →
                        </Link>

                    </article>
                ))}

            </div>

        </section>
    )
}

export default Lab