import SEO from '../components/SEO'

function Resume() {

    return (
        <section className="px-8 md:px-24 py-16">

            <SEO
                title="Resume"
                description="Professional qualifications,
                education and engineering experience."
            />

            <h1 className="text-4xl font-bold mb-6">
                Professional Resume
            </h1>

            <p className="text-slate-400 mb-8">
                Artificial Intelligence, Machine Learning,
                Data Engineering and Backend Development.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">

                <a
                    href="/documents/pankaj-pandit-resume.pdf"
                    download
                    className="bg-cyan-400 text-slate-950
                               px-6 py-3 rounded-lg font-semibold"
                >
                    Download Resume
                </a>

                <a
                    href="/documents/pankaj-pandit-resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-slate-600
                               px-6 py-3 rounded-lg"
                >
                    Open PDF
                </a>

            </div>

            <iframe
                src="/documents/pankaj-pandit-resume.pdf"
                title="Pankaj Pandit Professional Resume"
                className="w-full h-[900px] border
                           border-slate-800 rounded-xl"
            />

        </section>
    )
}

export default Resume