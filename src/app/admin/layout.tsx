import AdminNavbar from "@/components/admin/AdminNavbar";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-[#08080c]">
            <AdminNavbar />

            <main className="mx-auto w-full max-w-7xl px-6 py-10">
                {children}
            </main>
        </div>
    );
}