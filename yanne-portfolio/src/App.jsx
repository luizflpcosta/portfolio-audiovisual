import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Sobre } from './components/Sobre';

function App() {
  return (
    <div className="font-sans">
      
      {/* Container da Primeira Seção (Escura com Imagem) */}
      <div 
        className="min-h-screen bg-cover bg-center bg-no-repeat relative flex flex-col"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=2000&auto=format&fit=crop")' 
        }}
      >
        <div className="absolute inset-0 bg-black/65"></div>
        <div className="relative z-10 flex flex-col flex-1">
          <Header />
          <Hero />
        </div>
      </div>

      {/* Nova Seção: Sobre Mim */}
      <Sobre />

    </div>
  );
}

export default App;