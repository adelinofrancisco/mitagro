import React from 'react';

export default function PageHeader({ title, subtitle, breadcrumb, bgImage = '/galeria/cebola-colheita.jpg' }) {
  return (
    <div className="relative bg-agro-950 text-white pt-32 pb-20 overflow-hidden">
      {/* Background Image with Cinematic Overlay */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={bgImage}
          alt=""
          className="w-full h-full object-cover scale-105 opacity-25 filter blur-[1px]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-agro-950 via-agro-950/80 to-agro-950/40" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title & Subtitle */}
        <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-white uppercase tracking-[0.01em] leading-tight max-w-3xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
