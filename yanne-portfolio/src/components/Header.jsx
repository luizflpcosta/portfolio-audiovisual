import React from 'react';
import { Button } from './Button';

export function Header() {
  const navItems = ['Sobre', 'Serviços', 'Portfólio', 'Resultados', 'Depoimentos', 'Contato'];

  return (
    <header className="flex items-center justify-between px-8 py-6 w-full max-w-7xl mx-auto">
      <div className="text-white text-2xl font-bold tracking-tight">
        Yanne.
      </div>

      <nav className="hidden md:flex space-x-8">
        {navItems.map((item) => (
          <a 
            key={item} 
            href={`#${item.toLowerCase()}`} 
            className="text-gray-300 hover:text-white transition-colors text-sm font-light"
          >
            {item}
          </a>
        ))}
      </nav>

      <Button variant="primary" className="text-sm px-5 py-1.5 hidden sm:block">
        Fale Comigo
      </Button>
    </header>
  );
}