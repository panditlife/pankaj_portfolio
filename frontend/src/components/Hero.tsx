import { Link } from 'react-router'

function Hero() {
    return (
        <section
            id="home"
            className="min-h-[80vh] flex flex-col
                       justify-center px-8 md:px-24 py-16"
        >
            <p className="text-cyan-400 tracking-widest mb-4">
                AI/ML ENGINEER & SYSTEMS BUILDER
            </p>

            <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Building intelligent systems
                <br />
                for real-world problems.
            </h1>

            <p className="text-slate-400 text-lg max-w-2xl mb-8">
                I'm Pankaj Pandit. I build applications
                at the intersection of artificial intelligence,
                data engineering and software development.
            </p>

            <div className="flex gap-4 flex-wrap">
                <Link
                    to="/projects"
                    className="bg-cyan-400 text-slate-950
                        px-6 py-3 rounded-lg font-semibold"
                >
                    Explore Projects
                </Link>

                <a
                    href="#about"
                    className="border border-slate-600
                               px-6 py-3 rounded-lg
                               hover:bg-slate-800 transition"
                >
                    About Me
                </a>
            </div>
        </section>
    )
}

export default Hero