
'use client';
import React from 'react';
import { Card } from '../ui/Card';

export function AboutSection({ stats }: { stats?: { partnersCount: number; projectsCount: number } }) {
    const { partnersCount = 0, projectsCount = 0 } = stats || {};

    return (
        <section className="py-24 bg-zinc-950">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div className="relative">
                        <div className="absolute -inset-4 bg-neon/20 blur-xl rounded-full" />
                        <div className="relative aspect-square bg-neutral-900 rounded-2xl overflow-hidden border border-white/10">
                            {/* Image placeholder */}
                            <div className="w-full h-full flex items-center justify-center text-gray-700 font-display text-4xl">
                                FOTO EQUIPE
                            </div>
                        </div>
                    </div>

                    <div>
                        <h2 className="font-display text-4xl uppercase text-white mb-6">
                            Nossa <span className="text-neon">Missão</span>
                        </h2>
                        <div className="space-y-6 text-gray-400 text-lg">
                            <p>
                                A Galu Studios nasceu da vontade de fazer diferente. Não somos apenas uma agência, somos parceiros de crescimento.
                            </p>
                            <p>
                                Acreditamos que design não é apenas estética, é estratégia. Cada pixel, cada linha de código, cada campanha é pensada para gerar impacto real e mensurável.
                            </p>
                            <div className="grid grid-cols-2 gap-6 mt-8">
                                <div>
                                    <h3 className="text-3xl font-display text-white mb-2">+{projectsCount}</h3>
                                    <p className="text-sm uppercase tracking-wide">Projetos Entregues</p>
                                </div>
                                <div>
                                    <h3 className="text-3xl font-display text-white mb-2">+{partnersCount}</h3>
                                    <p className="text-sm uppercase tracking-wide">Parceiros Oficiais</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
