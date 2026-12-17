import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa'
import { Mail } from 'lucide-react'
import SEO from '../components/SEO'

function Contact() {

    const contacts = [
        {
            title: "GitHub",
            description: "Explore my engineering repositories.",
            url: "https://github.com/YOUR_USERNAME",
            icon: Github
        },
        {
            title: "LinkedIn",
            description: "Connect with me professionally.",
            url: "https://linkedin.com/in/YOUR_USERNAME",
            icon: Linkedin
        },
        {
            title: "Email",
            description: "Discuss opportunities and collaborations.",
            url: "mailto:YOUR_EMAIL",
            icon: Mail
        }
    ]

    return (
        <section className="px-8 md:px-24 py-16">

            <SEO
                title="Contact"
                description="Connect with Pankaj Pandit for engineering
                opportunities and collaborations."
            />

            <h1 className="text-4xl font-bold mb-6">
                Let's Connect
            </h1>

            <p className="text-slate-400 mb-10">
                Open to engineering opportunities,
                collaborations and technical discussions.
            </p>

            <div className="grid grid-cols-1
                            md:grid-cols-3 gap-6">

                {contacts.map(contact => {

                    const Icon = contact.icon

                    return (
                        <a
                            key={contact.title}
                            href={contact.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-slate-900 border
                                       border-slate-800 p-6
                                       rounded-xl
                                       hover:border-cyan-400
                                       transition"
                        >
                            <Icon
                                size={32}
                                className="text-cyan-400 mb-4"
                            />

                            <h2 className="text-xl font-bold mb-3">
                                {contact.title}
                            </h2>

                            <p className="text-slate-400">
                                {contact.description}
                            </p>
                        </a>
                    )
                })}

            </div>

        </section>
    )
}

export default Contact