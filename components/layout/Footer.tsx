
import React from 'react';
import { Instagram, Linkedin, MessageCircle } from 'lucide-react';

import { getSiteSettings } from '@/lib/fetch-content';

export async function Footer() {
    const settings = await getSiteSettings();
    const whatsappLink = settings.whatsapp ? `https://wa.me/${settings.whatsapp}` : '#';
    const instagramLink = settings.instagram || '#';
    const linkedinLink = settings.linkedin || '#';

    return (
        <footer className="bg-card w-full border-t border-white/10 pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="mb-12 flex flex-col items-center justify-between gap-8 md:flex-row">
                    <div>
                        <h2 className="font-display text-4xl uppercase text-white">
                            Impacto <span className="text-neon">Galu</span>
                        </h2>
                        <p className="mt-2 max-w-sm text-gray-400">
                            Ideias que cantam mais alto. Transformando marcas com design agressivo e estratégias ousadas.
                        </p>
                    </div>

                    <div className="flex gap-4">
                        <a href={instagramLink} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 hover:bg-neon hover:text-black transition-colors">
                            <Instagram size={20} />
                        </a>
                        <a href={linkedinLink} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 hover:bg-neon hover:text-black transition-colors">
                            <Linkedin size={20} />
                        </a>
                        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 hover:bg-neon hover:text-black transition-colors">
                            <MessageCircle size={20} />
                        </a>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 text-center text-sm text-gray-600">
                    © {new Date().getFullYear()} Galu Studios. Todos os direitos reservados.
                </div>
            </div>
        </footer>
    );
}
