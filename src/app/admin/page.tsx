
export default function AdminDashboard() {
    return (
        <section className="space-y-6">
            <div>
                <p className="text-sm tracking-widest text-purple-400">
                    OVERVIEW
                </p>

                <h1 className="mt-2 text-3xl font-bold text-white">
                    Dashboard
                </h1>

                <p className="mt-2 text-gray-400">
                    Welcome back, Administrator.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                    <p className="text-sm text-gray-400">Total Projects</p>
                    <h2 className="mt-3 text-3xl font-bold text-white">0</h2>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                    <p className="text-sm text-gray-400">Total Skills</p>
                    <h2 className="mt-3 text-3xl font-bold text-white">0</h2>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                    <p className="text-sm text-gray-400">Messages</p>
                    <h2 className="mt-3 text-3xl font-bold text-white">0</h2>
                </div>
            </div>
        </section>
    );
}
