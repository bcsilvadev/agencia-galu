
import React from 'react';
import Link from 'next/link';
import { LayoutDashboard, Images, Briefcase, Users, MessageSquare, Settings, LogOut } from 'lucide-react';

export function AdminSidebar() {
    const links = [
        { href: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { href: '/admin/carousel', icon: Images, label: 'Carousel' },
        { href: '/admin/portfolio', icon: Briefcase, label: 'Portfolio' },
        { href: '/admin/partners', icon: Users, label: 'Parceiros' },
        { href: '/admin/inbox', icon: MessageSquare, label: 'Inbox' },
        { href: '/admin/settings', icon: Settings, label: 'Configurações' },
    ];

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 border-r border-white/10 bg-card p-4">
            <div className="mb-8 px-4 flex items-center gap-2">
                <span className="font-display text-xl uppercase tracking-wider text-white">
                    Galu <span className="text-neon">Admin</span>
                </span>
            </div>

            <nav className="space-y-1">
                {links.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-400 transition-colors hover:bg-white/5 hover:text-white"
                    >
                        <link.icon size={20} />
                        {link.label}
                    </Link>
                ))}
            </nav>

            <div className="absolute bottom-4 left-4 right-4">
                <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-red-500 transition-colors hover:bg-white/5">
                    <LogOut size={20} />
                    Sair
                </button>
            </div>
        </aside>
    );
}
