export default function Hero() {
    return (
        <section className="relative flex min-h-[80vh] flex-col justify-center px-8 md:px-16">
            <div className="absolute left-1/2 top-1/2 -z-0 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/20 blur-[120px]" />
            <div className="relative z-10 max-w-4xl">
                <p className="mb-5 text-sm font-medium tracking-[0.3em] text-purple-400">
                    HELLO, I'M AVISHKA
                </p>
                <h1 className="text-5xl font-bold leading-tight text-white md:text-7xl">
                    Building Digital
                    <span className="block bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-trasnparent">
                        Experiences.
                    </span>
                </h1>

                <p className="mt-7 max-w-xl text-lg leading-8 text-gray-400">
                    IT enthusiast and aspiring software developer
                    passionate about technology, problem-solving
                    and building useful digital solutions.
                </p>

                <div className="mt-9 flex flex-wrap gap-4">
                    <a
                        href="#projects"
                        className="rounded-full bg-purple-600 px-7 py-3 font-medium text-white transition hover:bg-purple-500">
                        Explore My Work
                    </a>
                    <a
                        href="#contact"
                        className="rounded-full border border-white/20 px-7 py-3 text-white transition hover:bg-white/10">
                        Contact Me
                    </a>

                </div>
            </div>

        </section>
    );
}