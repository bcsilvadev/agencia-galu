'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export function Navbar() {
    const [activeSection, setActiveSection] = useState('');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const sections = ['about', 'services', 'impact', 'contact'];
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
        { name: 'O que fazemos', href: '#services', id: 'services' },
        { name: 'Impacto Galu', href: '#impact', id: 'impact' },
        { name: 'Contato', href: '#contact', id: 'contact' },
    ];

    return (
        <div className="fixed top-6 left-0 right-0 z-50 flex justify-center pointer-events-none px-4">
            <nav className={`pointer-events-auto bg-neon px-3 py-2 flex flex-col shadow-lg transition-all duration-300 ${
                isMobileMenuOpen ? 'rounded-[32px] w-full max-w-sm' : 'rounded-full w-auto max-w-full'
            }`}>
                <div className="flex items-center justify-between gap-2">
                    <Link href="/" className="px-4 py-2 font-display text-xl uppercase tracking-wider text-black font-bold mr-2 whitespace-nowrap" onClick={() => setIsMobileMenuOpen(false)}>
                        Galu
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-1">
                        {navItems.map((item) => {
                            const isActive = activeSection === item.id;
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => setActiveSection(item.id)}
                                    className={`px-4 py-2 tracking-wide transition-all rounded-full whitespace-nowrap ${isActive
                                        ? 'bg-[#6b7a00] text-white'
                                        : 'text-black hover:bg-black/10'
                                        }`}
                                >
                                    {item.name}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Mobile Toggle Button */}
                    <button
                        className="md:hidden p-2 text-black hover:bg-black/10 rounded-full transition-colors"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden flex flex-col items-center gap-2 mt-4 pb-2 px-2 animate-in fade-in slide-in-from-top-4 duration-300">
                        {navItems.map((item) => {
                            const isActive = activeSection === item.id;
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => {
                                        setActiveSection(item.id);
                                        setIsMobileMenuOpen(false);
                                    }}
                                    className={`w-full text-center px-4 py-3 tracking-wide transition-all rounded-[16px] ${
                                        isActive
                                            ? 'bg-[#6b7a00] text-white'
                                            : 'text-black hover:bg-black/10'
                                    }`}
                                >
                                    {item.name}
                                </Link>
                            );
                        })}
                    </div>
                )}
            </nav>
        </div>
    );
}

