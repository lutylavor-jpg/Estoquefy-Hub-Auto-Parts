
import React from 'react';
import { WHO_WE_ARE_TOPICS, DETAILED_BENEFITS } from '../constants';

interface WhoWeAreProps {
  onContactClick: () => void;
}

const WhoWeAre: React.FC<WhoWeAreProps> = ({ onContactClick }) => {
  return (
    <section className="py-24 bg-white overflow-hidden" id="quem-somos">
      <div className="max-w-7xl mx-auto px-4">
        {/* Seção Sobre */}
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-32">
          <div className="space-y-8">
            <div className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-xs font-black uppercase tracking-widest">
              Nossa Trajetória
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-blue-950 leading-tight">
              Quem Somos: Tecnologia que Gera <span className="text-blue-600">Resultados</span>
            </h2>
            
            <div className="grid gap-6 pt-4">
              {WHO_WE_ARE_TOPICS.map((topic, index) => (
                <div key={index} className="flex items-start space-x-4 group">
                  <div className="mt-1.5 flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center group-hover:bg-green-500 transition-colors shadow-sm">
                    <i className="fas fa-check text-[12px] text-green-600 group-hover:text-white transition-colors"></i>
                  </div>
                  <p className="text-slate-700 text-base md:text-lg font-semibold leading-relaxed group-hover:text-blue-900 transition-colors italic tracking-tight">
                    {topic}
                  </p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative mt-8 lg:mt-0">
            <div className="absolute -inset-4 bg-blue-600/5 rounded-[3rem] -rotate-3"></div>
            <img 
              src="https://images.unsplash.com/photo-1616401784845-180882ba9ba8?q=80&w=1000&auto=format&fit=crop" 
              alt="Fluxo de Venda e Logística E-commerce" 
              className="relative rounded-[2.5rem] shadow-2xl object-cover h-[650px] w-full"
            />
            <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white p-8 rounded-3xl shadow-xl hidden md:block border-4 border-white">
              <p className="text-4xl font-black italic tracking-tighter">100k+</p>
              <p className="text-[10px] font-black uppercase tracking-widest opacity-80 mt-1">Produtos Ativos</p>
            </div>
          </div>
        </div>

        {/* Quadro de Destaque Estratégico */}
        <div className="mb-20 relative group">
          <div className="absolute inset-0 bg-blue-900 rounded-[3rem] -rotate-1 group-hover:rotate-0 transition-transform duration-500"></div>
          <div className="relative flex flex-col lg:flex-row items-center bg-white border-2 border-yellow-400 rounded-[3rem] overflow-hidden shadow-2xl">
            <div className="lg:w-1/3 h-64 lg:h-auto overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop" 
                alt="Sucesso em Vendas Online" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:w-2/3 p-10 lg:p-16 space-y-6">
              <div className="inline-block px-4 py-1.5 bg-yellow-400 text-blue-900 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
                Destaque Estratégico
              </div>
              <h3 className="text-2xl md:text-3xl font-black text-blue-900 leading-tight tracking-tighter italic">
                "Encurte a sua jornada de aprendizagem e atuação nos marketplaces com peças de reposição originais. Seja parceiro de quem já possui alta relevância nas plataformas de vendas."
              </h3>
              <div className="pt-4 border-t border-slate-100">
                <p className="text-sm font-black text-blue-900 uppercase tracking-widest">Lutyane Lavôr</p>
                <p className="text-xs text-slate-500 font-bold uppercase">Co-fundador do Centro de Peças Automotivas Estoquefy e da RM Peças Automotivas</p>
              </div>
            </div>
          </div>
        </div>

        {/* Grade de Benefícios */}
        <div className="space-y-16">
          <div className="text-center space-y-4">
            <h3 className="text-sm font-black text-blue-600 uppercase tracking-[0.3em]">Por que ser parceiro?</h3>
            <h4 className="text-3xl md:text-5xl font-black text-blue-950 tracking-tighter">Benefícios que aceleram sua liquidez</h4>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {DETAILED_BENEFITS.filter(b => b.title !== 'Atalho Estratégico').map((benefit, idx) => (
              <div 
                key={idx} 
                className="group p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-blue-600 hover:border-blue-700 hover:-translate-y-2 transition-all duration-300 shadow-sm hover:shadow-2xl hover:shadow-blue-200 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 mb-6 bg-white rounded-2xl flex items-center justify-center text-blue-600 text-2xl shadow-md group-hover:scale-110 group-hover:bg-blue-50 transition-all duration-300">
                  <i className={benefit.icon}></i>
                </div>
                <h4 className="text-lg font-black text-blue-950 mb-3 group-hover:text-white transition-colors tracking-tight">{benefit.title}</h4>
                <p className="text-sm text-slate-500 leading-relaxed group-hover:text-blue-50 transition-colors line-clamp-4 font-medium">{benefit.text}</p>
              </div>
            ))}
          </div>
          
          <div className="max-w-5xl mx-auto bg-slate-900 rounded-[4rem] p-12 md:p-16 text-center relative overflow-hidden shadow-2xl mt-12 border-4 border-slate-800 flex flex-col items-center space-y-12">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
            <p className="relative z-10 text-4xl md:text-6xl font-black text-white italic leading-[1.1] max-w-4xl mx-auto tracking-tighter">
              "Maximizar o lucro não é apenas vender, é vender certo para quem já acredita na nossa reputação avaliada em todos os canais de vendas"
            </p>
            
            {/* Botão com fonte aumentada proporcionalmente */}
            <div className="relative z-10">
              <button 
                onClick={onContactClick}
                className="group relative inline-flex items-center justify-center px-12 py-6 font-black text-white uppercase tracking-[0.2em] transition-all duration-500 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl shadow-[0_0_30px_rgba(37,99,235,0.4)] hover:shadow-[0_0_50px_rgba(6,182,212,0.6)] hover:scale-105 active:scale-95 text-2xl"
              >
                <span className="relative flex items-center space-x-4">
                  <span>Quero maximizar meus lucros</span>
                  <i className="fas fa-chart-line text-xl transition-transform group-hover:translate-x-1"></i>
                </span>
                <div className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
