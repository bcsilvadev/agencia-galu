
import React from 'react';
import Link from 'next/link';
import { Button } from '../ui/Button';

export function Navbar() {
    return (
        <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/80 backdrop-blur-sm">
            <div className="container mx-auto flex h-20 items-center justify-between px-4">
                <Link href="/" className="font-display text-2xl uppercase tracking-wider text-white">
                    <span className="text-neon">Galu</span> Studios
                </Link>

                <div className="hidden items-center gap-8 md:flex">
                    <Link href="#portfolio" className="text-sm font-medium uppercase tracking-wide text-gray-400 hover:text-white transition-colors">
                        Portfolio
                    </Link>
                    <Link href="#partners" className="text-sm font-medium uppercase tracking-wide text-gray-400 hover:text-white transition-colors">
                        Parceiros
                    </Link>
                    <Link href="#contact" className="text-sm font-medium uppercase tracking-wide text-gray-400 hover:text-white transition-colors">
                        Contato
                    </Link>
                    <Button variant="primary" size="sm">
                        Fale Conosco
                    </Button>
                </div>
            </div>
        </nav>
    );
}
