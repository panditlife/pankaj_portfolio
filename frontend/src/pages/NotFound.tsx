import { Link } from 'react-router'

function NotFound() {
    return (
        <section className="min-h-[70vh] flex flex-col
                            items-center justify-center gap-6">

            <h1 className="text-8xl font-bold text-cyan-400">
                404
            </h1>

            <h2 className="text-2xl font-bold">
                Page Not Found
            </h2>

            <p className="text-slate-400">
                The page you are looking for does not exist.
            </p>

            <Link
                to="/"
                className="bg-cyan-400 text-slate-950
                           px-6 py-3 rounded-lg"
            >
                Return Home
            </Link>

        </section>
    )
}

export default NotFound