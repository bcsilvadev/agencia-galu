'use client';

import React from 'react';

const services = [
  {
    title: 'MÍDIAS DE IMPACTO',
    icon: '/Phone-hand Icon.png',
    description: (
      <>
        Transforme sua rede social em um <strong>canal de vendas.</strong><br />
        <strong>Ações que impactam</strong> de verdade.
      </>
    ),
    link: '#',
  },
  {
    title: 'MARCAS QUE MARCAM',
    icon: '/Writing Icon.png',
    description: (
      <>
        De <em>conceito ao lançamento</em>, criamos marcas que <strong>se destacam e vendem</strong> mais.
      </>
    ),
    link: '#',
  },
  {
    title: 'ADS QUE CONVERTEM',
    icon: '/Siren Icon.png',
    description: (
      <>
        Para <strong>impulsionar as ações</strong> e <strong>melhorar a conversão</strong> do seu negócio.
      </>
    ),
    link: '#',
  },
  {
    title: 'WEBDESIGN ÚNICO',
    icon: '/Website Icon.png',
    description: (
      <>
        Sites e Apps que <strong>fluem melhor</strong> para seu negócio.
      </>
    ),
    link: '#',
  }
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24">
      <div className="container mx-auto px-4">
        <h3 className="text-white text-center mb-16 lowercase">
          <span className="font-akceler-light">Um <span className="font-akceler-bold">duo criativo</span>, que <span className="font-akceler-bold text-neon">conhece, vive e respira</span> marketing ativo. São <span className="font-akceler-bold text-neon">10 anos</span> <span className="font-akceler-bold">de experiência</span>, muitas ações criadas e inúmeras
            vizualizações geradas. Essa é a vida de <span className="font-akceler-bold text-neon">Gabriel e Yuri</span>, idealizadores da <span className="font-akceler-bold">Galu Studios</span>, um lugar de <span className="font-akceler-bold text-neon">muitas soluções criativas</span>
            <span className="font-akceler-bold">pensadas em </span><span className="font-akceler-bold text-neon">impacto, performance e propósito.</span></span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-card rounded-[2rem] p-8 flex flex-col items-center text-center transition-colors duration-300 hover:bg-neon cursor-pointer border border-white/5"
            >
              <div className="mb-6 h-20 w-20 relative transition-all duration-300 group-hover:invert group-hover:brightness-0">
                <img
                  src={service.icon}
                  alt={service.title}
                  className="w-full h-full object-contain"
                />
              </div>

              <h3 className="text-2xl font-display font-bold text-neon mb-4 transition-colors duration-300 group-hover:text-background uppercase tracking-wide">
                {service.title}
              </h3>

              <p className="text-foreground/80 text-sm mb-8 transition-colors duration-300 group-hover:text-background/90 group-hover:font-medium leading-relaxed">
                {service.description}
              </p>

              <a
                href={service.link}
                className="text-neon text-sm font-bold mt-auto inline-flex items-center transition-colors duration-300 group-hover:text-background"
              >
                Veja mais
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
