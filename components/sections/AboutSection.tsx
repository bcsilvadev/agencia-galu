
'use client';
import React from 'react';
import { Card } from '../ui/Card';

export function AboutSection({ stats }: { stats?: { partnersCount: number; projectsCount: number } }) {
    const { partnersCount = 0, projectsCount = 0 } = stats || {};

    return (
        <section id="about" className="py-24">
            <figure className="overflow-hidden text-right">
                <img src="/equipe.webp" className="object-cover inline-block" alt="Sobre a Galu Studios" />
            </figure>
        </section >
    );
}
