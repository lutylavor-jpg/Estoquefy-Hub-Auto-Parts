
import React from 'react';

interface FooterProps {
  onContactClick: () => void;
  onSellerClick?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onContactClick, onSellerClick }) => {
  const defaultMessage = encodeURIComponent("Olá, gostaria de saber um pouco mais sobre a Estoquefy.");

  return (
    <footer className="bg-blue-950 text-white pt-20 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-white/10 pb-16 mb-12">
        <div className="space-y-6">
          <div className="flex items-center">
            <div className="flex items-center">
              <span className="text-3xl font-black tracking-tighter uppercase text-white">
                estoque<span className="text-blue-500">fy</span>
              </span>
            </div>
          </div>
          <p className="text-blue-200 text-sm leading-relaxed max-w-xs">
            Centro inteligente para intermediação de peças originais. 
            Líder em tecnologia e liquidez para o setor automotivo.
          </p>
          
          <div className="flex items-center space-x-3 pt-2">
            <div className="bg-white/5 border border-white/10 rounded-lg p-2 flex flex-col items-center justify-center w-16 h-16 group hover:border-blue-500 transition-colors">
              <i className="fas fa-shield-alt text-blue-400 text-lg mb-1"></i>
              <span className="text-[7px] font-black uppercase text-blue-300 text-center leading-none">SSL<br/>SEGURO</span>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-lg p-2 flex flex-col items-center justify-center w-16 h-16 group hover:border-green-500 transition-colors">
              <i className="fas fa-user-lock text-green-400 text-lg mb-1"></i>
              <span className="text-[7px] font-black uppercase text-green-300 text-center leading-none">LGPD<br/>PRONTO</span>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-lg p-2 flex flex-col items-center justify-center w-16 h-16 group hover:border-cyan-500 transition-colors">
              <i className="fas fa-check-double text-cyan-400 text-lg mb-1"></i>
              <span className="text-[7px] font-black uppercase text-cyan-300 text-center leading-none">SITE<br/>VERIFICADO</span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="font-black uppercase tracking-widest text-blue-400 text-xs">Privacidade & LGPD</h4>
          <div className="space-y-4">
            <p className="text-[11px] text-blue-200/80 leading-relaxed font-medium">
              A <span className="text-white font-black">Estoquefy</span> atua em total conformidade com a <span className="text-blue-400 font-black">Lei Geral de Proteção de Dados (LGPD)</span>. Seus dados de estoque e cadastrais são criptografados e utilizados exclusivamente para o processamento de vendas no centro.
            </p>
            <div className="flex items-center space-x-2 text-[10px] font-bold text-blue-300/60 uppercase">
              <i className="fas fa-fingerprint text-blue-500"></i>
              <span>Proteção de dados biométricos e digitais</span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="font-black uppercase tracking-widest text-blue-400 text-xs">Atendimento & Suporte</h4>
          <div className="space-y-4">
            <div className="flex flex-col space-y-3">
              <a 
                href={`https://wa.me/5585998078268?text=${defaultMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 bg-green-500/10 p-3 rounded-xl border border-green-500/20 hover:bg-green-500/20 transition group"
              >
                <i className="fab fa-whatsapp text-green-400 text-xl group-hover:scale-110 transition-transform"></i>
                <div className="flex flex-col leading-none">
                  <span className="text-[8px] font-black uppercase text-green-600 mb-1">Unidade CE</span>
                  <span className="text-[11px] font-black text-green-400">(85) 99807-8268</span>
                </div>
              </a>
              <a 
                href={`https://wa.me/5511933440066?text=${defaultMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 bg-green-500/10 p-3 rounded-xl border border-green-500/20 hover:bg-green-500/20 transition group"
              >
                <i className="fab fa-whatsapp text-green-400 text-xl group-hover:scale-110 transition-transform"></i>
                <div className="flex flex-col leading-none">
                  <span className="text-[8px] font-black uppercase text-green-600 mb-1">Unidade SP</span>
                  <span className="text-[11px] font-black text-green-400">(11) 93344-0066</span>
                </div>
              </a>
              <a 
                href="mailto:lutyane@rmautoparts.com.br" 
                className="flex items-center space-x-3 bg-blue-500/10 p-3 rounded-xl border border-blue-500/20 hover:bg-blue-500/20 transition group"
              >
                <i className="fas fa-envelope text-blue-400 text-xl group-hover:scale-110 transition-transform"></i>
                <div className="flex flex-col leading-none">
                  <span className="text-[8px] font-black uppercase text-blue-500 mb-1">E-mail Administrativo</span>
                  <span className="text-[10px] font-black text-blue-400 truncate w-32">lutyane@rmautoparts.com.br</span>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="font-black uppercase tracking-widest text-blue-400 text-xs">Nossa Visão</h4>
          <p className="text-sm italic text-blue-200 leading-relaxed border-l-4 border-yellow-400 pl-4 py-1">
            "Girar estoque maximizando resultados, é o nosso DNA."
          </p>
          <div className="flex space-x-3 pt-2">
            <a href="#" className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center hover:bg-blue-600 transition border border-white/5"><i className="fab fa-instagram text-sm"></i></a>
            <a href="#" className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center hover:bg-blue-600 transition border border-white/5"><i className="fab fa-linkedin-in text-sm"></i></a>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-[9px] font-black uppercase tracking-[0.2em] text-blue-500/60">
        <div className="flex flex-col md:flex-row items-center md:space-x-4">
          <div className="flex items-center space-x-4">
            <span>© 2023 Estoquefy Ltda.</span>
            <span className="hidden md:inline">•</span>
            <span>Ambiente 100% Seguro</span>
          </div>
          <div className="mt-2 md:mt-0">
             <button 
              onClick={onSellerClick}
              className="hover:text-blue-400 transition-colors uppercase font-black"
             >
               Área do Vendedor
             </button>
          </div>
        </div>
        <div className="mt-4 md:mt-0 flex items-center space-x-1">
          <span>Desenvolvido por</span>
          <span className="text-blue-400">Divisão de Tecnologia Estoquefy</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
