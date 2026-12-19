export default function BentoGrid(){
    return(
        <section id="about" className="px-8 py-24 md:px-16">
            <div className="mx-auto max-w-6xl">
                <div className="mb-12">
                    <p className="mb-3 text-sm tracking-[0.3em] text-purple-400">
                        GET TO KNOW ME
                    </p>
                    <h2 className="text-4xl font-bold  text-white md:text-5xl">
                        Beyond the code.
                    </h2>
                    <p className="mt-4 max-w-xl text-gray-400">
                        A little introduction to my journey, interests and passion for technology.
                    </p>
                </div>
                
                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                    {/* About me section*/}
                    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 transition hover:border-purple-500/40 md:col-span-2">
                        <p className="mb-5 text-sm text-purple-400">
                            01 / ABOUT ME
                        </p>
                        <h3 className="text-2xl font-semibold text-white">
                            Hello, I'm Avishka.
                        </h3>
                        <p className="mt-4 leading-8 text-gray-400">
                            I'm an IT enthusiast currently working as an
                            IT Intern at Sterling Steels. I enjoy solving
                            technical problems, exploring new technologies
                            and developing practical software solutions.
                        </p>
                    </div>
                    {/*Current Focus*/}
                    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 transition hover:border-blue-500/40">
                        <p className="mb-5 text-sm text-blue-400">
                            02 / CURRENT FOCUS
                        </p>
                        <h3 className="text-2xl font-semibold text-white">
                            Always learning
                        </h3>
                        <ul className="mt-5 space-y-3 text-sm text-gray-400">
                            <li>- Web Development</li>
                            <li>- JavaScript & TypeScript</li>
                            <li>- Next.js & React</li>
                            <li>- Database Development</li>
                        </ul>
                    </div>
                    {/*My Mindset*/}
                    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 transition hover:border-purple-500/40 md:col-span-3">
                        <p className="mb-5 text-sm text-purple-400">
                            03 / MY MINDSET
                        </p>
                        <h3 className="text-2xl font-semibold text-white">
                            Learn. Build. Improve.
                        </h3>
                        <p className="mt-4 max-w-2xl leading-8 text-gray-400">
                            I believe the best way to learn technology is by building real projects,
                            experimenting with ideas and continuously improving my skills.
                        </p>
                    </div>

                </div>
            </div>
        </section>
    );
}