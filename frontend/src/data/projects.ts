import type { Project } from '../types/project'

export const projects: Project[] = [
    {
        id: 1,
        title: "Real Estate Intelligence Engine",
        description: "Data-driven real estate market analysis.",
        technologies: ["Python", "FastAPI", "PostgreSQL", "ML"],
        category: "Machine Learning",
        status: "In Progress"
    },
    {
        id: 2,
        title: "Jugnu",
        description: "AI-powered student mentorship platform.",
        technologies: ["React", "FastAPI", "RAG"],
        category: "Generative AI",
        status: "Prototype"
    },
    {
        id: 3,
        title: "Production RAG System",
        description: "An intelligent document retrieval system.",
        technologies: ["Python", "LLM", "Vector Database"],
        category: "Generative AI",
        status: "Planned"
    },
    {
        id: 4,
        title: "Modern Data Platform",
        description: "A scalable data processing pipeline.",
        technologies: ["Kafka", "Spark", "Airflow"],
        category: "Data Engineering",
        status: "Planned"
    }
]