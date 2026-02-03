
'use client';
import React from 'react';

export function PartnerTicker({ partners = [] }: { partners?: any[] }) {
    if (partners.length === 0) return null;

    return (
        <section id="partners" className="py-12 bg-neon border-y border-black">
            <div className="overflow-hidden whitespace-nowrap flex">
                <div className="flex animate-marquee min-w-full">
                    {partners.map((partner, i) => (
                        <div key={`${partner.id}-${i}`} className="mx-8 flex items-center justify-center min-w-[150px]">
                            {partner.logo_url ? (
                                <img
                                    src={partner.logo_url}
                                    alt={partner.name || 'Partner'}
                                    className="h-12 w-auto object-contain grayscale hover:grayscale-0 transition-all"
                                />
                            ) : (
                                <span className="font-display text-2xl uppercase text-black font-bold tracking-tighter">
                                    {partner.name}
                                </span>
                            )}
                        </div>
                    ))}
                </div>
                <div className="flex animate-marquee min-w-full" aria-hidden="true">
                    {partners.map((partner, i) => (
                        <div key={`${partner.id}-duplicate-${i}`} className="mx-8 flex items-center justify-center min-w-[150px]">
                            {partner.logo_url ? (
                                <img
                                    src={partner.logo_url}
                                    alt={partner.name || 'Partner'}
                                    className="h-12 w-auto object-contain grayscale hover:grayscale-0 transition-all"
                                />
                            ) : (
                                <span className="font-display text-2xl uppercase text-black font-bold tracking-tighter">
                                    {partner.name}
                                </span>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
