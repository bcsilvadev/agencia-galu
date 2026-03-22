
'use client';
import React from 'react';
import { Button } from '../ui/Button';
import { motion } from 'framer-motion';

export function HeroCarousel({ items = [] }: { items?: any[] }) {
    const activeItem = items.length > 0 ? items[0] : null;
    const bgImage = activeItem ? activeItem.image_url : null;
    const title = activeItem ? activeItem.title : "Ideias que Cantam Mais Alto";

    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {bgImage && (
                <div
                    className="absolute inset-0 bg-cover xs:bg-contain bg-center bg-no-repeat"
                    style={{ backgroundImage: `url(${bgImage})` }}
                />
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50 hidden" />

            <div className="container relative z-10 px-4 text-center hidden">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <p className="mb-4 text-lg font-medium text-neon tracking-widest uppercase">
                        Conte com
                    </p>
                    <h1 className="font-display text-6xl md:text-8xl lg:text-9xl uppercase leading-none text-white mix-blend-difference">
                        {title}
                    </h1>
                    <p className="mt-8 max-w-2xl mx-auto text-gray-400 text-lg">
                        Transformamos marcas em experiências inesquecíveis. Design, estratégia e performance em sintonia.
                    </p>

                    <div className="mt-12 flex flex-col md:flex-row gap-6 justify-center">
                        <Button size="lg">Conheça Nossos Projetos</Button>
                        <Button variant="outline" size="lg">Entre em Contato</Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
