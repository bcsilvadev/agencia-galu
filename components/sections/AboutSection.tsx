
'use client';
import React from 'react';
import { Card } from '../ui/Card';

export function AboutSection({ stats }: { stats?: { partnersCount: number; projectsCount: number } }) {
    const { partnersCount = 0, projectsCount = 0 } = stats || {};

    return (
        <section className="py-24 bg-card">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <figure className="">
                        <img src="/ideias.webp" className="w-200 object-scale-down object-left" alt="Sobre a Galu Studios" />
                    </figure>
                    <figure className="overflow-hidden">
                        <img src="/equipe.webp" className="h-200 object-scale-down object-none" alt="Sobre a Galu Studios" />
                    </figure>
                </div>
            </div>
        </section >
    );
}
