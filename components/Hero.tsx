
import React from 'react';

interface HeroProps {
  onRegClick: () => void;
  onLoginClick: () => void;
  onContactClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onRegClick, onLoginClick, onContactClick }) => {
  return (
    <section className="relative min-h-[480px] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1597766353939-9d6614467008?q=80&w=2000&auto=format&fit=crop" 
          alt="Peças Automotivas de Reposição" 
          className="w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-blue-950/95 to-blue-900/60"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500/15 via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 w-full py-16">
        <div className="text-white grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-12 space-y-10">
            <div className="inline-flex items-center space-x-3 bg-blue-600/30 backdrop-blur-md border border-blue-400/30 px-5 py-2 rounded-full shadow-lg">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
              </span>
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-cyan-50">
                especialista em vendas online de peças automotivas de baixo giro (obsoletas)
              </p>
            </div>
            
            <div className="flex flex-col space-y-3">
              <h1 className="flex flex-col">
                <span className="text-xl md:text-3xl font-light uppercase tracking-[0.4em] text-blue-200/80 mb-2">
                  Girar estoque
                </span>
                <span className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.9] text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-cyan-300">
                  Maximizando <br className="hidden md:block" /> Resultados
                </span>
                <div className="flex items-center space-x-6 mt-8">
                  <div className="h-1 w-16 bg-gradient-to-r from-cyan-500 to-transparent"></div>
                  <span className="bg-blue-600 px-8 py-3 rounded-2xl text-lg md:text-2xl font-black uppercase tracking-[0.15em] italic shadow-[0_15px_40px_rgba(37,99,235,0.6)] border border-blue-400/40 transform -skew-x-6">
                    é o nosso DNA
                  </span>
                </div>
              </h1>
            </div>
            
            <p className="text-sm md:text-lg text-blue-100/70 max-w-2xl leading-relaxed font-medium">
              Transformamos prateleiras paradas em liquidez imediata. <br className="hidden md:block" />
              Inteligência técnica para conectar seu estoque aos maiores marketplaces do país.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
