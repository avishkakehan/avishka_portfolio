"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    FolderKanban,
    Code2,
    GraduationCap,
    Award,
    MessageSquare,
    Settings,
    UserRound,
} from "lucide-react";

const navItems = [
    {name:"Dashboard", href:"/admin", icon:LayoutDashboard},
    {name:"Projects", href:"/admin/projects",icon: FolderKanban},
    {name:"Skills", href:"/admin/skills",icon: Code2},
    {name:"Journey", href:"/admin/journey",icon:GraduationCap},
    {name:"Certificates", href:"/admin/certifications", icon:Award},
    {name:"Messages", href:"/admin/messages",icon: MessageSquare},
    {name:"Settings", href:"/admin/settings",icon: Settings},
];

export default function AdminNavbar() {
    const pathname = usePathname();
    return (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#08080c]/95 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
                {/*logo*/}
                <Link href="/admin" className="shrink-0">
                    <h2 className="text-xl font-bold text-white">
                        Avishka <span className="text-purple-400">.</span>
                    </h2>
                    <p className="text-[10px] tracking-[0.2em] text-gray-500">
                        Admin Panel
                    </p>
                </Link>
                {/*Navigation*/}
                <nav className="flex flex-1 items-center justify-center gap-1 overflow-x-auto">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const active = pathname === item.href;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-sm transition ${
                                    active 
                                        ? "bg-purple-500/15 text-purple-300"
                                        : "text-gray-400 hover:bg-white/5 hover:text-white"
                                }`}
                            >
                                <Icon size={16} />
                                <span>{item.name}</span>
                            </Link>
                        );
                    })}
                </nav>
                {/*Admin profile*/}
                <div className="flex shrink-0 items-center gap-3">
                    <div className="hidden text-right sm:block">
                        <p className="text-sm font-medium text-white">Administrator</p>
                        <p className="text-xs text-gray-500">Portfolio Admin</p>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-purple-500/30 bg-purple-500/10">
                        <UserRound size = {19} className="text-purple-300" />
                    </div>
                </div>
            </div>
        </header>
    );
}