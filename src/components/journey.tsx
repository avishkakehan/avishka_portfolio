export default function Journey(){
    return(
        <section id="journey" className="px-8 py-24 md-16">
            <div className="mx-auto max-w-6xl">
                
                {/*section heading*/}
                
                <div className="mb-12">
                    <p className="mb-3 text-sm tracking-[0.3em] text-purple-400">
                        MY BACKGROUND
                    </p>
                    <h2 className="text-4xl font-bold text-white md:text-5xl">
                        MY Journey
                    </h2>
                    <p className="mt-4 max-w-xl text-gray-400">
                        My professional experience and educational journey 
                        as I continue growing in trechnology.
                    </p>
                </div>

                {/*Bento cards*/}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {/*Experience card*/}
                    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 transition hover:border-purple-500/40">
                        <div className="mb-8 flex items-center justify-between">
                            <p className="text-sm text-purple-400">
                                01 / EXPERIENCE
                            </p>
                            <span className="rounded-xl bg-purple-500/10 p-3">
                                <span className="text-xl">💼</span>
                            </span>
                        </div>
                        <h3 className="text-2xl font-semibold text-white">
                            IT Intern
                        </h3>
                        <p className="mt-2 text-purple-300">
                            Sterling Steels Pvt Ltd
                        </p>
                        <p className="mt-5 leading-7 text-grey-400">
                            Gaining practical experience in IT support,
                            Hardware troubleshooting, Networking, Software support
                            and enterprise system
                        </p>
                        <div className="mt-6 flex flex-wrap gap-2">
                            {["IT Support","Networking","Hardware","SAP"].map((skill) => (
                                <span
                                    key={skill}
                                    className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-300">
                                        {skill}
                                    </span>
                            ))}
                        </div>
                    </div>
                    {/*Education card*/}
                    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 transition hover:border-blue-500/40">
                        <div className="mb-8 flex items-center justify-between">
                            <p className="text-sm text-blue-400">
                                02 / EDUCATION
                            </p>
                            <span className="rounded-xl bg-blue-500/10 p-3">
                                <span className="text-xl">🎓</span>
                            </span>
                        </div>
                        <h3 className="text-2xl font-semibold text-white">
                            Diploma in IT
                        </h3>
                        <p className="mt-2 text-blue-300">
                            Esoft Metro Campus
                        </p>
                        <p className="mt-5 leading-7 text-gray-400">
                            Developing foundational knowledge in information 
                            technology, programming, databases and software development.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-2">
                            {["Programming","Database","Web ddevelopment","IT","Fundamentals"].map((skill) => (
                                <span
                                    key = {skill}
                                    className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-300">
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