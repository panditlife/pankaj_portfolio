function Navbar() {
    return (
        <nav className="flex flex-wrap items-center
                        justify-between px-8 py-6
                        border-b border-slate-800">

            <h2 className="text-2xl font-bold text-cyan-400">
                PP.
            </h2>

            <div className="flex flex-wrap gap-6 text-slate-300">
                <a href="#home" className="hover:text-cyan-400">
                    Home
                </a>
                <a href="#about" className="hover:text-cyan-400">
                    About
                </a>
                <a href="#projects" className="hover:text-cyan-400">
                    Projects
                </a>
                <a href="#blog" className="hover:text-cyan-400">
                    Blog
                </a>
                <a href="#lab" className="hover:text-cyan-400">
                    Lab
                </a>
            </div>

        </nav>
    )
}

export default Navbar