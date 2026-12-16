import { Link } from 'react-router'

function Footer() {
    return (
        <footer className="border-t border-slate-800
                           px-8 py-8 text-slate-400">

            <div className="flex flex-wrap justify-between gap-4">

                <p>
                    © {new Date().getFullYear()} Pankaj Pandit.
                    All rights reserved.
                </p>

                <div className="flex gap-6">
                    <Link to="/about">About</Link>
                    <Link to="/projects">Projects</Link>
                    <Link to="/contact">Contact</Link>
                </div>

            </div>

        </footer>
    )
}

export default Footer