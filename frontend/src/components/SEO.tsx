import { useEffect } from 'react'

interface SEOProps {
    title: string
    description: string
}

function SEO({ title, description }: SEOProps) {

    useEffect(() => {

        document.title = `${title} | Pankaj Pandit`

        const meta = document.querySelector(
            'meta[name="description"]'
        )

        if (meta) {
            meta.setAttribute("content", description)
        }

    }, [title, description])

    return null
}

export default SEO