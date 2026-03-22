
'use client';
import React from 'react';
import { Card } from '../ui/Card';
import { motion } from 'framer-motion';

const projects = [
    { id: 1, title: 'Impacto Galu', category: 'Branding', size: 'large' },
    { id: 2, title: 'Neon Vibe', category: 'Social Media', size: 'small' },
    { id: 3, title: 'Tech Future', category: 'Web Design', size: 'small' },
    { id: 4, title: 'Urban Style', category: 'Photography', size: 'medium' },
    { id: 5, title: 'Sound Waves', category: 'Video', size: 'medium' },
];

export function PortfolioGrid({ items = [] }: { items?: any[] }) {
    if (items.length === 0) return null;

    return (
        <section id="portfolio" className="py-24">
            <div className="container mx-auto px-4">
                <div className="mb-16 flex items-end justify-center">
                    <div>
                        <h2 className="font-display uppercase">
                            <span className="text-neon font-round8 text-6xl md:text-9xl"><i className="font-cadillac pr-4">I</i>mpacto</span>
                            <span className="text-white font-round8 text-6xl md:text-9xl"><i className="font-cadillac pr-4">G</i>alo</span>
                        </h2>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
                    {items.map((project, index) => {
                        // Simple pattern: First item is large, others standard
                        const isLarge = index === 0;

                        return (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className={`group relative overflow-hidden rounded-xl border border-white/5 bg-zinc-900 ${isLarge ? 'md:col-span-2 md:row-span-2' : ''
                                    }`}
                            >
                                <div className="absolute inset-0 bg-neutral-800 transition-transform duration-500 group-hover:scale-110">
                                    {project.image_url && (
                                        <div
                                            className="w-full h-full bg-cover bg-center"
                                            style={{ backgroundImage: `url(${project.image_url})` }}
                                        />
                                    )}
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-end p-8">
                                    <h3 className="text-white font-display text-3xl uppercase mb-2">
                                        {project.title}
                                    </h3>
                                    {project.description && (
                                        <p className="text-gray-300 text-sm line-clamp-2">
                                            {project.description}
                                        </p>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                <h3 className="font-display text-center text-neon mt-32 uppercase">
                    <span className="font-round8 text-5xl md:text-8xl"><i className="text-white font-cadillac text-shadow-lg">C</i>Urtiu?</span>
                    <span className="font-round8 text-5xl md:text-8xl"><i className="text-white font-cadillac text-shadow-lg">V</i>amos</span>
                    <span className="font-round8 text-5xl md:text-8xl"><i className="text-white font-cadillac text-shadow-lg">I</i>mpactar</span>
                    <br />
                    <span className="text-white text-5xl md:text-8xl">Juntos</span>
                </h3>
            </div>
        </section>
    );
}
