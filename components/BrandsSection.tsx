
import React from 'react';
import { BRANDS } from '../constants';
import { User } from '../types';

interface BrandsSectionProps {
  currentUser: User | null;
  onLoginClick: () => void;
}

const BrandsSection: React.FC<BrandsSectionProps> = ({ currentUser, onLoginClick }) => {
  const downloadBrandCatalog = (brand: string) => {
    if (!currentUser) {
      alert('Para acessar os catálogos técnicos por marca, realize o login em sua conta de parceiro.');
      onLoginClick();
      return;
    }
    alert(`Gerando catálogo PDF para ${brand}...\n\nColunas: Cod, Desc, Qtd, Venda.\n(Simulação de Download)`);
  };

  const handleGlobalDownload = () => {
    if (!currentUser) {
      alert('Acesso Restrito: Faça login para baixar o estoque geral consolidado de todos os parceiros.');
      onLoginClick();
      return;
    }
    alert(`Preparando download do Catálogo Geral de Parceiros...\n\nFormato: PDF\nO arquivo consolidado está sendo gerado.`);
  };

  return (
    <section className="py-12 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-12">
          <div className="bg-blue-950 rounded-3xl p-6 relative overflow-hidden shadow-xl border border-blue-800">
            <div className="relative z-10 flex flex-col md:flex-row gap-6 items-center justify-between">
              <div className="flex flex-col space-y-1">
                <div className="inline-flex items-center space-x-2 text-cyan-400 text-[8px] font-black uppercase tracking-widest">
                  <i className="fas fa-shield-alt"></i>
                  <span>Acesso Exclusivo Parceiros</span>
                </div>
                <h2 className="text-xl md:text-2xl font-black text-white tracking-tighter uppercase">
                  Estoque Geral <span className="text-cyan-400">Consolidado</span>
                </h2>
                <p className="text-blue-300/60 text-[11px] font-medium leading-none">
                  Marca, Código, Descrição e Valor de todos os itens do hub.
                </p>
              </div>

              <div className="flex items-center space-x-6">
                <button 
                  onClick={handleGlobalDownload}
                  className="bg-white hover:bg-cyan-50 text-blue-950 px-6 py-3 rounded-xl font-black text-xs shadow-lg transition-all hover:scale-105 flex items-center space-x-3 uppercase border-2 border-transparent hover:border-red-500"
                >
                  <div className="flex items-center justify-center w-7 h-7 bg-red-600 rounded shadow-md text-white">
                    <i className="fas fa-file-pdf text-sm"></i>
                  </div>
                  <span>Baixar Catálogo Geral (.PDF)</span>
                </button>
                <div className="hidden sm:flex items-center space-x-1.5 text-[8px] font-bold text-blue-400 uppercase tracking-widest border-l border-blue-800 pl-6">
                  <i className="fas fa-lock"></i>
                  <span>Login Obrigatório</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6">
          <div className="space-y-1">
            <h3 className="text-[9px] font-black text-blue-600 uppercase tracking-[0.3em]">Nossas Montadoras</h3>
            <h2 className="text-xl font-black text-blue-900 tracking-tighter">+20 Marcas Oficiais</h2>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {BRANDS.map((brand, idx) => (
            <div 
              key={idx} 
              onClick={() => downloadBrandCatalog(brand.name)}
              className="group cursor-pointer border border-slate-100 p-3 rounded-xl flex flex-col items-center justify-center space-y-2 hover:shadow-md hover:border-blue-200 transition-all bg-white"
            >
              <div className="w-10 h-10 flex items-center justify-center p-1 grayscale group-hover:grayscale-0 transition-all">
                <img src={brand.logo} alt={brand.name} className="max-w-full max-h-full object-contain" />
              </div>
              <span className="text-[8px] font-black text-slate-400 group-hover:text-blue-900 uppercase tracking-widest">{brand.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandsSection;
