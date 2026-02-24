
import React from 'react';
import { DETAILED_BENEFITS } from '../constants';

interface BenefitsSectionProps {
  onContactClick: () => void;
}

const BenefitsSection: React.FC<BenefitsSectionProps> = ({ onContactClick }) => {
  return (
    <div className="py-24 bg-white" id="beneficios">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-sm font-black text-blue-600 uppercase tracking-[0.3em]">Benefícios da Parceria</h2>
          <h3 className="text-4xl md:text-5xl font-black text-blue-950">Seja parceiro e tenha relevância em todos os canais de vendas!</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {DETAILED_BENEFITS.map((benefit, idx) => (
            <div 
              key={idx} 
              className="group p-8 bg-slate-50 border border-slate-100 rounded-3xl hover:bg-blue-600 hover:border-blue-700 hover:-translate-y-2 transition-all duration-300 shadow-sm hover:shadow-2xl hover:shadow-blue-200"
            >
              <div className="w-16 h-16 mb-6 bg-white rounded-2xl flex items-center justify-center text-blue-600 text-2xl shadow-sm group-hover:scale-110 transition-transform">
                <i className={benefit.icon}></i>
              </div>
              <h4 className="text-lg font-black text-blue-950 mb-3 group-hover:text-white transition-colors">{benefit.title}</h4>
              <p className="text-sm text-slate-600 leading-relaxed group-hover:text-blue-50 transition-colors">{benefit.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-blue-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl flex flex-col items-center space-y-10">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
          
          <p className="relative z-10 text-2xl md:text-5xl font-black text-white italic leading-tight max-w-5xl tracking-tighter">
            "Encurte a jornada de experiência do cliente com a nossa equipe especializada."
          </p>

          <button 
            onClick={onContactClick}
            className="relative z-10 group bg-white text-blue-950 px-12 py-6 rounded-2xl font-black text-2xl md:text-3xl hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 active:scale-95 uppercase tracking-tighter shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex items-center space-x-4 border-b-8 border-slate-200 hover:border-white"
          >
            <span>Quero encurtar</span>
            <i className="fas fa-bolt text-yellow-500 animate-pulse"></i>
          </button>

          <div className="relative z-10 flex items-center space-x-2 text-blue-300/50 text-xs font-bold uppercase tracking-widest">
            <i className="fas fa-lock"></i>
            <span>Conexão Segura com Especialistas</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BenefitsSection;
