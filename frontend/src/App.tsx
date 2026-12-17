import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router'
import ScrollToTop from './components/ScrollToTop'


import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Loading from './components/Loading'
import Home from './pages/Home'

import './App.css'

const About = lazy(() => import('./pages/About'))

const ProjectsPage = lazy(
    () => import('./pages/ProjectsPage')
)

const ProjectDetails = lazy(
    () => import('./pages/ProjectDetails')
)

const Blog = lazy(() => import('./pages/Blog'))

const ArticleDetails = lazy(
    () => import('./pages/ArticleDetails')
)

const Lab = lazy(() => import('./pages/Lab'))

const Resume = lazy(() => import('./pages/Resume'))

const Contact = lazy(() => import('./pages/Contact'))

const NotFound = lazy(() => import('./pages/NotFound'))

const LinearRegression = lazy(
    () => import(
        './experiments/linear-regression/LinearRegression'
    )
)

function App() {
    return (
        <>
            <ScrollToTop/>
            <Navbar />

            <main className="min-h-[80vh]">

                <Suspense fallback={<Loading />}>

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

                        <Route
                            path="/blog/:slug"
                            element={<ArticleDetails />}
                        />

                        <Route path="/lab" element={<Lab />} />

                        <Route
                            path="/lab/linear-regression"
                            element={<LinearRegression />}
                        />

                        <Route
                            path="/resume"
                            element={<Resume />}
                        />

                        <Route
                            path="/contact"
                            element={<Contact />}
                        />

                        <Route path="*" element={<NotFound />} />

                    </Routes>

                </Suspense>

            </main>

            <Footer />
        </>
    )
}

export default App