const projects = [
    {
        number:"01",
        title:"IT Knowledge Base",
        category:"Knowledge Management",
        description:"A knowledge Management platform designed to organize Daily it issues.",
        technologies:["Next.js","TypeScript","Supabase","Tailwind CSS"],
    },
    {
        number:"02",
        title:"IT Knowledge Base",
        category:"Knowledge Management",
        description:"A knowledge Management platform designed to organize Daily it issues.",
        technologies:["Next.js","TypeScript","Supabase","Tailwind CSS"],
    },
    {
        number:"03",
        title:"IT Knowledge Base",
        category:"Knowledge Management",
        description:"A knowledge Management platform designed to organize Daily it issues.",
        technologies:["Next.js","TypeScript","Supabase","Tailwind CSS"],
    },
];

export default function Projects(){
    return(
        <section id="projects" className="px-8 py-24 md:px-16">
            <div className="mx-auto max-w-6xl">
                <div className="mb-12">
                    <p className="mb-3 text-sm tracking-[0.3em] text-purple-400">
                        MY SECERET WORK
                    </p>
                    <h2 className="text-4xl font-bold text-white md:text-5xl">
                        Featured Projects.
                    </h2>
                    <p className="mt-4 max-w-xl text-gray-400">
                        A collection of projects where I turn ideas into practical solutions.
                    </p>
                </div>
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {projects.map((project) => (
                        <div
                            key = {project.number}
                            className="rounded-3xl border border-white/10 bg-white-[0.04] p-8 transition hover:border-purple-500/40">
                                <p className="mb-5 text-sm text-purple-400">
                                    {project.number} / {project.category}
                                </p>
                                <h3 className="text-2xl font-semibold text-white">
                                    {project.title}
                                </h3>
                                <p className="mt-4 leading-7 text-gray-400">
                                    {project.description}
                                </p>
                                <div className="mt-6 flex flex-wrap gap-2">
                                    {project.technologies.map((technology) =>  (
                                        <span
                                            key = {technology}
                                            className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-300">
                                                {technology}
                                            </span>
                                    ))}
                                </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}