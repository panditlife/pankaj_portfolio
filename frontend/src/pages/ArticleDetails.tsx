import { useParams, Link } from 'react-router'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'

import 'highlight.js/styles/github-dark.css'

import { articles } from '../data/articles'
import NotFound from './NotFound'

function ArticleDetails() {

    const { slug } = useParams()

    const article = articles.find(
        item => item.slug === slug
    )

    if (!article) {
        return <NotFound />
    }

    return (
        <section className="max-w-4xl mx-auto px-8 py-16">

            <Link to="/blog" className="text-cyan-400">
                ← Back to Blog
            </Link>

            <p className="text-cyan-400 mt-8 mb-3">
                {article.category}
            </p>

            <h1 className="text-4xl font-bold mb-4">
                {article.title}
            </h1>

            <p className="text-slate-400 mb-10">
                {article.date} · {article.readingTime} min read
            </p>

            <article className="prose prose-invert max-w-none">

                <Markdown
                    remarkPlugins={[remarkGfm]}
                    rehypePlugins={[rehypeHighlight]}
                >
                    {article.content}
                </Markdown>

            </article>

        </section>
    )
}

export default ArticleDetails