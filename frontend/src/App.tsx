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
import ArticleDetails from './pages/ArticleDetails'
import LinearRegression from './experiments/linear-regression/LinearRegression'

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

                    <Route
                          path="/blog/:slug"
                            element={<ArticleDetails />}
                    />
                    <Route
                          path="/lab/linear-regression"
                          element={<LinearRegression />}
                    />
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