import React from 'react';

// Subcomponente para os cards de destaque, mantendo o código limpa
const InfoCard = ({ icon, title, subtitle }) => (
  <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center transition-transform hover:-translate-y-1">
    <div className="mb-2 text-purple-500">
      {icon}
    </div>
    <h4 className="font-semibold text-gray-900 text-sm">{title}</h4>
    <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
  </div>
);

export function Sobre() {
  return (
    // Fundo bege super claro
    <section id="sobre" className="w-full bg-[#fdfaf8] py-20 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Cabeçalho da Seção */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">Sobre Mim</h2>
          {/* Tracinho com gradiente */}
          <div className="w-16 h-1 mt-2 mx-auto rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>
        </div>

        {/* Layout de duas colunas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Coluna da Esquerda: Imagem com Efeito de Brilho (Glow) */}
          <div className="relative flex justify-center">
            {/* O elemento absoluto abaixo cria o brilho difuso atrás da imagem */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 blur-3xl opacity-30 rounded-3xl transform scale-95"></div>
            
            <img 
              src="https://images.unsplash.com/photo-1554046920-90dc20696342?q=80&w=800&auto=format&fit=crop" 
              alt="Yanne segurando uma câmera" 
              className="relative z-10 w-full max-w-sm rounded-2xl object-cover shadow-2xl"
            />
          </div>

          {/* Coluna da Direita: Textos e Cards */}
          <div className="flex flex-col justify-center">
            <p className="text-gray-600 mb-6 leading-relaxed">
              Sou criadora de conteúdo audiovisual com mais de 3 anos de experiência em transformar marcas em histórias visuais autênticas e impactantes.
            </p>
            <p className="text-gray-600 mb-10 leading-relaxed">
              Minha jornada começou com a paixão por capturar momentos e evoluiu para uma carreira dedicada a criar narrativas que não apenas atraem olhares, mas conquistam corações e geram resultados reais.
            </p>

            {/* Grid dos Cards de Informação */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <InfoCard 
                title="Criatividade" 
                subtitle="Autêntica" 
                icon={
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="url(#grad1)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <defs>
                      <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#a855f7" />
                        <stop offset="100%" stopColor="#ec4899" />
                      </linearGradient>
                    </defs>
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                    <path d="M12 22V12"></path>
                    <path d="M12 12 3.5 7.5"></path>
                    <path d="m12 12 8.5-4.5"></path>
                  </svg>
                }
              />
              <InfoCard 
                title="Paixão" 
                subtitle="Por histórias" 
                icon={
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="url(#grad2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <defs>
                      <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#ec4899" />
                        <stop offset="100%" stopColor="#f43f5e" />
                      </linearGradient>
                    </defs>
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
                  </svg>
                }
              />
              <InfoCard 
                title="Resultados" 
                subtitle="Comprovados" 
                icon={
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="url(#grad3)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <defs>
                      <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#f97316" />
                        <stop offset="100%" stopColor="#ef4444" />
                      </linearGradient>
                    </defs>
                    <circle cx="12" cy="12" r="10"></circle>
                    <circle cx="12" cy="12" r="6"></circle>
                    <circle cx="12" cy="12" r="2"></circle>
                  </svg>
                }
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}