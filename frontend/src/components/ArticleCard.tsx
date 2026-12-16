import { Link } from 'react-router'
import type { Article } from '../types/article'

function ArticleCard({ article }: { article: Article }) {
    return (
        <article className="bg-slate-900 border
                            border-slate-800 rounded-xl
                            p-6 hover:border-cyan-400 transition">

            <p className="text-cyan-400 text-sm mb-3">
                {article.category}
            </p>

            <h2 className="text-2xl font-bold mb-3">
                {article.title}
            </h2>

            <p className="text-slate-400 mb-4">
                {article.description}
            </p>

            <div className="flex gap-4 text-sm text-slate-500">
                <span>{article.date}</span>
                <span>{article.readingTime} min read</span>
            </div>

            <Link
                to={`/blog/${article.slug}`}
                className="inline-block mt-6 text-cyan-400"
            >
                Read Article →
            </Link>

        </article>
    )
}

export default ArticleCard