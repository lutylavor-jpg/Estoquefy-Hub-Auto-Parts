
import React from 'react';

const MARKETPLACES = [
  { name: 'Mercado Livre', logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b3/Logo_Mercado_Livre.svg', url: 'https://www.mercadolivre.com.br' },
  { name: 'Shopee', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fe/Shopee.svg', url: 'https://shopee.com.br' },
  { name: 'Amazon', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg', url: 'https://www.amazon.com.br' },
  { name: 'Magalu', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a2/Logo_Magalu.svg', url: 'https://www.magazineluiza.com.br' },
  { name: 'Americanas', logo: 'https://upload.wikimedia.org/wikipedia/commons/e/ec/Logo_Americanas.svg', url: 'https://www.americanas.com.br' },
  { name: 'OLX', logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/OLX_logo.svg', url: 'https://www.olx.com.br' },
  { name: 'Olist', logo: 'https://logodownload.org/wp-content/uploads/2019/08/olist-logo.png', url: 'https://olist.com' },
  { name: 'PraKaranga', logo: 'https://prakaranga.com.br/wp-content/uploads/2021/11/Logo_prakaranga_horizontal.png', url: 'https://prakaranga.com.br' },
  { name: 'Ponto Frio', logo: 'https://logodownload.org/wp-content/uploads/2014/05/ponto-logo.png', url: 'https://www.pontofrio.com.br' },
  { name: 'Shoptime', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/ab/Shoptime_Logo.png', url: 'https://www.shoptime.com.br' },
  { name: 'Casas Bahia', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/41/Casas_Bahia_logo.svg', url: 'https://www.casasbahia.com.br' },
  { name: 'Submarino', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/aa/Logo_Submarino.png', url: 'https://www.submarino.com.br' },
  { name: 'Extra', logo: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Logo_extra_2013.png', url: 'https://www.extra.com.br' },
  { name: 'Carrefour', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/5b/Carrefour_logo.svg', url: 'https://www.carrefour.com.br' },
  { name: 'Canal da Peça', logo: 'https://static.canaldapeca.com.br/img/logo-canaldapeca.svg', url: 'https://www.canaldapeca.com.br' }
];

const MarketplaceBanner: React.FC = () => {
  return (
    <div className="w-full bg-slate-50 border-y border-slate-100 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          
          {/* Texto e Medidor de Reputação */}
          <div className="lg:w-2/5 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 text-3xl shadow-sm border border-green-200">
                  <i className="fas fa-trophy"></i>
                </div>
                <h3 className="text-3xl md:text-4xl font-black text-blue-950 tracking-tighter leading-tight">
                  Estamos em todas as plataformas com índices e reputação excelente
                </h3>
              </div>
              
              <p className="text-slate-500 font-medium text-lg leading-relaxed">
                Nossa operação é pautada pela excelência logística e técnica, garantindo a medalha de melhor vendedor em todos os canais de venda nacionais, como <span className="text-blue-900 font-bold">Mercado Livre, Shopee e Amazon</span>. Clique nos logotipos para conferir as plataformas.
              </p>
            </div>

            {/* Termômetro de Reputação */}
            <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 space-y-5">
              <div className="flex justify-between items-end mb-2">
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Nível de Desempenho</span>
                  <span className="text-blue-950 font-black text-lg">Saúde da Conta</span>
                </div>
                <div className="text-right">
                  <span className="text-green-600 font-black text-xl uppercase tracking-tighter">100% Excelente</span>
                </div>
              </div>
              <div className="h-5 w-full bg-slate-100 rounded-full overflow-hidden flex p-1 border border-slate-50 relative">
                <div className="h-full bg-red-400 w-[10%] rounded-l-full"></div>
                <div className="h-full bg-orange-400 w-[15%]"></div>
                <div className="h-full bg-yellow-400 w-[25%]"></div>
                <div className="h-full bg-green-400 w-[50%] rounded-r-full shadow-[0_0_15px_rgba(74,222,128,0.6)] flex items-center justify-end pr-2 transition-all duration-1000">
                  <div className="w-3 h-3 bg-white rounded-full animate-ping opacity-75"></div>
                  <div className="w-2 h-2 bg-white rounded-full absolute"></div>
                </div>
              </div>
              <div className="flex justify-between text-[9px] font-black text-slate-400 uppercase tracking-widest">
                <span>Risco</span>
                <span>Atenção</span>
                <span>Bom</span>
                <span className="text-green-500">Líder Platina</span>
              </div>
            </div>
          </div>

          {/* Grade de Logotipos */}
          <div className="lg:w-3/5 w-full">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {MARKETPLACES.map((mp, idx) => (
                <a 
                  key={idx} 
                  href={mp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white h-28 p-4 rounded-2xl border border-slate-100 flex flex-col items-center justify-center space-y-3 hover:shadow-xl hover:border-blue-200 transition-all group relative overflow-hidden"
                >
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <i className="fas fa-external-link-alt text-blue-400 text-[8px]"></i>
                  </div>
                  <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <i className="fas fa-certificate text-green-500 text-[10px] animate-pulse"></i>
                  </div>
                  <div className="h-12 w-full flex items-center justify-center p-1 grayscale group-hover:grayscale-0 transition-all duration-500">
                    <img 
                      src={mp.logo} 
                      alt={mp.name} 
                      className="max-h-full max-w-full object-contain"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        target.parentElement!.innerHTML = `<span class="text-[8px] font-black uppercase text-slate-300">${mp.name}</span>`;
                      }}
                    />
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full group-hover:animate-pulse"></div>
                    <span className="text-[8px] font-black uppercase tracking-[0.15em] text-slate-300 group-hover:text-blue-900 transition-colors">
                      Oficial
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default MarketplaceBanner;
