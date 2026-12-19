export default function Skills(){
    return(
        <section id="skills" className="px-8 py-24 md:px-16">
            <div className="mx-auto max-w-6xl">
              
                {/*Section Heading*/}
                <div className="mb-12">
                    <p className="mb-3 text-sm tracking-[0.3em] text-purple-400">
                        WHAT I WORK WITH
                    </p>
                    <h2 className="text-4xl font-bold text-white md:text-5xl">
                        My Technical Skills.
                    </h2>
                    <p className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        Technologies and tools I'm learning and using to Build
                        practical solutions.
                    </p>
                </div>

                {/*Skills Grid*/}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8">
                        <p className="mb-5 text-sm text-purple-400">
                            01/ FRONTEND DEVELOPMENT
                        </p>
                        <div className="flex flex-wrap gap-3">
                            {["HTML","CSS","JavaScript","TypeScript","React","Next.js","Tailwind CSS",].map((skill) =>(
                                <span key={skill} className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm text-gray-300">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                    {/*Backend*/}
                    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8">
                        <p className="mb-5 text-sm text-blue-400">
                            02 / BACKEND & DATABASE
                        </p>
                        <div className="flex flex-wrap gap-3">
                            {["Node.js","Supabase","PostgreSQL","SQL","REST APIs"].map((skill) =>(
                                <span key={skill} className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm text-gray-300">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/*IT support*/}
                    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8">
                        <p className="mb-5 text-sm text-purple-400">
                            03 / IT SUPPORT
                        </p>
                        <div className="flex flex-wrap gap-3">
                            {["Windows Torubleshooting","Hardware Support","Networking","Printer Support","Microsoft 365","SAP"].map((skill) => (
                               <span key={skill} className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm text-gray-300">
                                    {skill}
                               </span> 
                            ))}
                        </div>
                    </div>
                    {/*Tools*/}
                    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8">
                        <p className="mb-5 text-sm text-blue-400">
                            04 / TOOLS & TECHNOLOGIES
                        </p>
                        <div className="flex flex-wrap gap-3">
                            {["Git","VS Code","Figma","vercel"].map((skill) => (
                                <span key={skill} className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm text-gray-300">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}