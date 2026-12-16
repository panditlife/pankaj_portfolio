import { Routes, Route } from 'react-router'

import Navbar from './components/Navbar'

import Home from './pages/Home'
import About from './pages/About'
import ProjectsPage from './pages/ProjectsPage'
import ProjectDetails from './pages/ProjectDetails'
import Blog from './pages/Blog'
import Lab from './pages/Lab'
import Resume from './pages/Resume'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

import './App.css'
import Footer from './components/Footer'

function App() {
    return (
        <>
            <Navbar />

            <main>
                <Routes>

                    <Route path="/" element={<Home />} />

                    <Route path="/about" element={<About />} />

                    <Route
                        path="/projects"
                        element={<ProjectsPage />}
                    />

                    <Route
                        path="/projects/:id"
                        element={<ProjectDetails />}
                    />

                    <Route path="/blog" element={<Blog />} />

                    <Route path="/lab" element={<Lab />} />

                    <Route path="/resume" element={<Resume />} />

                    <Route path="/contact" element={<Contact />} />

                    <Route path="*" element={<NotFound />} />

                </Routes>
            </main>
            <>
            <Navbar />

                <main className="min-h-[80vh]">
                <Routes>
                  {/* Your existing routes */}
                </Routes>
                </main>

            <Footer />
        </>
        </>
    )
}

export default App