
import React from 'react';

interface ExpertiseBannerProps {
  onContactClick: () => void;
}

const ExpertiseBanner: React.FC<ExpertiseBannerProps> = ({ onContactClick }) => {
  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Decoração de Fundo */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/10 blur-[120px] -z-0"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-full bg-cyan-500/5 blur-[100px] -z-0"></div>
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-10">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-md">
                <i className="fas fa-microchip text-blue-400 text-xs"></i>
                <span className="text-xs font-black uppercase tracking-[0.3em] text-blue-400">Autoridade Técnica</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black text-white leading-none tracking-tighter italic">
                Conhecemos o que <span className="text-blue-500">vendemos</span> e sabemos como <span className="text-cyan-400">vender.</span>
              </h2>
              <p className="text-slate-400 text-xl font-medium leading-relaxed max-w-xl">
                Não somos apenas um centro de tecnologia. Somos especialistas em peças. Nossa inteligência une o código da montadora à necessidade real do mercado.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl group hover:border-blue-500/50 transition-all">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-5 shadow-lg shadow-blue-900/40">
                  <i className="fas fa-drafting-compass text-white text-xl"></i>
                </div>
                <h4 className="text-white text-xl font-bold mb-3">Domínio EPC</h4>
                <p className="text-slate-500 text-sm leading-relaxed font-medium">
                  Leitura técnica avançada de catálogos originais. Identificamos a peça exata pelo chassi, eliminando erros de compatibilidade.
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl group hover:border-cyan-500/50 transition-all">
                <div className="w-12 h-12 bg-cyan-500 rounded-lg flex items-center justify-center mb-5 shadow-lg shadow-cyan-900/40">
                  <i className="fas fa-chart-line text-white text-xl"></i>
                </div>
                <h4 className="text-white text-xl font-bold mb-3">Precificação Inteligente</h4>
                <p className="text-slate-500 text-sm leading-relaxed font-medium">
                  Algoritmos que analisam a curva de demanda para precificar o item obsoleto ou de giro com a margem máxima de lucro.
                </p>
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-[3rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative bg-slate-900 rounded-[3rem] overflow-hidden border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=1200&auto=format&fit=crop" 
                alt="Precisão do Motor" 
                className="w-full h-[550px] object-cover mix-blend-luminosity hover:mix-blend-normal transition-all duration-700 scale-110 group-hover:scale-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
              
              <div className="absolute top-10 right-10 bg-blue-600/90 backdrop-blur-md px-5 py-2.5 rounded-lg text-white font-black text-xs uppercase tracking-widest shadow-2xl animate-bounce border border-white/20">
                Verificação de Chassi Confirmada
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExpertiseBanner;
