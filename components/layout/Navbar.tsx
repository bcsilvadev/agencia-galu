'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export function Navbar() {
    const [activeSection, setActiveSection] = useState('');

    useEffect(() => {
        const handleScroll = () => {
            const sections = ['about', 'portfolio', 'impact', 'contact'];
            let current = '';
            // Determine which section is currently active based on scroll position
            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    // If the top of the section is near the top of the viewport
                    if (rect.top <= 150) {
                        current = section;
                    }
                }
            }
            if (current) {
                setActiveSection(current);
            }
        };
        window.addEventListener('scroll', handleScroll);
        // Trigger once on mount
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { name: 'A Galu', href: '#about', id: 'about' },
        { name: 'O que fazemos', href: '#portfolio', id: 'portfolio' },
        { name: 'Impacto Galu', href: '#impact', id: 'impact' },
        { name: 'Contato', href: '#contact', id: 'contact' },
    ];

    return (
        <div className="fixed top-6 left-0 right-0 z-50 flex justify-center pointer-events-none">
            <nav className="pointer-events-auto bg-neon rounded-full px-3 py-2 flex items-center gap-2 shadow-lg">
                <Link href="/" className="px-4 py-2 font-display text-xl uppercase tracking-wider text-black font-bold mr-2 hidden">
                    Galu
                </Link>

                <div className="hidden md:flex items-center gap-1">
                    {navItems.map((item) => {
                        const isActive = activeSection === item.id;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                onClick={() => setActiveSection(item.id)}
                                className={`px-4 py-2 text-sm font-medium uppercase tracking-wide transition-all rounded-full ${isActive
                                    ? 'bg-[#6b7a00] text-white'
                                    : 'text-black hover:bg-black/10'
                                    }`}
                            >
                                {item.name}
                            </Link>
                        );
                    })}
                </div>
            </nav>
        </div>
    );
}
