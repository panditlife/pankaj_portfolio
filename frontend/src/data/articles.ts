import type { Article } from '../types/article'

import restApiContent from
    '../content/blog/understanding-rest-apis.md?raw'

export const articles: Article[] = [
    {
        slug: "understanding-rest-apis",
        title: "Understanding REST APIs",
        description: "REST API fundamentals using Python and FastAPI.",
        date: "2026-12-17",
        category: "Backend Engineering",
        readingTime: 2,
        content: restApiContent
    }
]