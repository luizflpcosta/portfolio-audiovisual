import React from 'react';
import { Button } from './Button';

export function Hero() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto w-full">
      <div className="mb-6 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-gray-200 text-sm font-medium">
        Audiovisual & Social Media
      </div>

      <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
        Yanne Santana
      </h1>

      <p className="text-xl md:text-2xl text-gray-300 font-light mb-10 max-w-2xl leading-relaxed">
        Transformo ideias em <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">narrativas visuais</span> que conectam, engajam e geram resultados
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <Button variant="primary" className="px-8 py-3">
          Ver Portfólio
        </Button>
        <Button variant="outline" className="px-8 py-3">
          Entre em Contato
        </Button>
      </div>
    </main>
  );
}