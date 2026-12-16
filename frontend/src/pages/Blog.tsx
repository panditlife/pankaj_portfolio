import { articles } from '../data/articles'
import ArticleCard from '../components/ArticleCard'

function Blog() {
    return (
        <section className="px-8 md:px-24 py-16">

            <h1 className="text-4xl font-bold mb-4">
                Technical Blog
            </h1>

            <p className="text-slate-400 mb-10">
                Documenting what I learn and build.
            </p>

            <div className="grid grid-cols-1
                            md:grid-cols-2 gap-6">

                {articles.map(article => (
                    <ArticleCard
                        key={article.slug}
                        article={article}
                    />
                ))}

            </div>

        </section>
    )
}

export default Blog