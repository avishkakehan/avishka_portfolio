import { Certificate } from "crypto";

const certifications = [
    {
        number:"01",
        title:"certifications coming soon",
        organization:"Currently developing my skills",
        description:"I'm continuously learning and working towards professional certifications in IT and software development.",
        status:"IN PROGRESS",
    },
];

export default function Certifications(){
    return(
        <section id="certifications" className="px-8 py-24 md:px-16">
            <div className="mx-auto max-w-6xl">
                {/*Heading*/}

                <div className="mb-12">
                    <p className="mb-3 text-sm tracking-[0.3em] text-purple-400">
                        LEARNING & ACHIEVEMENTS
                    </p>
                    <h2 className="text-4xl font-bold text-white md:text-5xl">
                        Certifications.
                    </h2>
                    <p className="mt-4 max-w-xl text-gray-400">
                        Qualifications, courses and milestones from my learning journey.
                    </p>
                </div>

                {/*Certifications card*/}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {certifications.map((certificate) => (
                        <div
                            key={certificate.number}
                            className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 transition hover:border-purple-500/40">
                            <div className="mb-6 flex items-center justify-between">
                                <span className="text-sm text-purple-400">
                                    {certificate.number} / ACHIEVEMENT
                                </span>
                                <span className="text-2xl">🏆</span>
                            </div>  
                            <h3 className="text-2xl font-semibold text-white">
                                {certificate.title}
                            </h3>

                            <p className="mt-2 text-purple-300">
                                {certificate.organization}
                            </p>

                            <p className="mt-4 leading-7 text-gray-400">
                                {certificate.description}
                            </p> 
                            <span className="mt-6 inline-block rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-xs text-blue-300">
                                {certificate.status}
                            </span>
                        </div> 
                    ))}
                </div>
            </div>
        </section>
    );
}