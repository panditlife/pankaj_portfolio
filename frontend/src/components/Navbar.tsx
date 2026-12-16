import { NavLink } from 'react-router'

function Navbar() {

    const links = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Projects", path: "/projects" },
        { name: "Blog", path: "/blog" },
        { name: "Lab", path: "/lab" },
        { name: "Resume", path: "/resume" },
        { name: "Contact", path: "/contact" }
    ]

    return (
        <nav className="flex flex-wrap items-center
                        justify-between px-8 py-6
                        border-b border-slate-800 gap-6">

            <NavLink
                to="/"
                className="text-2xl font-bold text-cyan-400"
            >
                PP.
            </NavLink>

            <div className="flex flex-wrap gap-6">

                {links.map(link => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        end={link.path === "/"}
                        className={({ isActive }) =>
                            isActive
                                ? "text-cyan-400 font-semibold"
                                : "text-slate-400 hover:text-white"
                        }
                    >
                        {link.name}
                    </NavLink>
                ))}

            </div>
        </nav>
    )
}

export default Navbar