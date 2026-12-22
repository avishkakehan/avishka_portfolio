export default function Contact () {
    return(
        <section id="contact" className="px-8 py-24 md:px-16">
            <div className="mx-auto max-w-6xl">
                {/*Heading*/}
                <div className="mb-12">
                    <p className="mb-13 text-sm tracking-[0.3em] text-purple-400">
                        GET IN TOUCH
                    </p>
                    <h2 className="text-4xl font-bold text-white md:text-5xl">
                        Let's Connect
                    </h2>
                    <p className="mt-4 max-w-xl text-gray-400">
                        Have a project, opportunity or just want to say hello?
                        I'd love to hear from you .
                    </p>
                </div>
                {/*Contact Grid*/}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {/*Contact Information*/}
                    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8">
                        <p className="mb-6 text-sm text-purple-400">
                            LET's TALK
                        </p>
                        <h3 className="text-3xl font-semibold text-white">
                            Have something in mind ?
                        </h3>
                        <p className="mt-5 leading-8 text-gray-400">
                            I'm always interested in learning new things,
                            connecting with people and exploring opportunities
                            in technology and software development.
                        </p>
                        <div className="mt-10">
                            <p className="text-sm text-gray-500">EMAIL ME</p>
                            <a 
                                href="mailto:kehanavishka@gmail.com"
                                className="mt-2 inline-block text-white transition hover:text-purple-400">
                                    kehanavishka@gmail.com
                                </a>
                        </div>
                        <div className="mt-8">
                            <p className="text-sm text-gray-500">SOCIAL LINK</p>
                            <div className="mt-4 flex gap-5 text-sm text-gray-300">
                                <a href="https://github.com/avishkakehan">GitHub</a>
                                <a href="https://www.linkedin.com/in/avishka-kehan-579608397/">LinkedIn</a>
                            </div>

                        </div>
                    </div>
                    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8">
                        <p className="mb-6 text-sm text-blue-400">
                            SEND A MESSAGE
                        </p>
                        <form className="space-y-5">
                            <div>
                                <label className="mb-2 block text-sm text-gray-300">
                                    Your Name
                                </label>
                                <input 
                                    type="text"
                                    placeholder="Enter Your Name"
                                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white
                                    outline-none transition placeholder:text-gray-600 focus:border-purple-500"/>
                            </div>
                            <div>
                                <label className="mb-2 block text-sm text-gray-300">
                                    Your Email
                                </label>
                                <input
                                    type="tetx"
                                    placeholder="Enter Your Email"
                                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none 
                                    transition placeholder:text-gray-600 focus:border-purple-500" />
                            </div>
                            <div>
                                <label className="mb-2 block text-sm text-gray-300">
                                    Subject
                                </label>
                                <input
                                    type="text"
                                    placeholder="Message Subject"
                                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none 
                                    transition placeholder:text-gray-600 focus:border-purple-500" />
                            </div>
                            <div>
                                <label className="mb-2 block text-sm text-gray-300">
                                    Message
                                </label>
                                <textarea
                                    rows={4}
                                    placeholder="Write Your message. . ."
                                    className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none 
                                    transition placeholder:text-gray-600 focus:border-purple-500"/>

                            </div>
                            <button
                                type="button"
                                className="w-full rounded-xl bg-purple-600 px-6 py-3 
                                font-medium text-white transition hover:bg-purple-500">
                                    Send Message
                                </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}