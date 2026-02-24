
import React from 'react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-blue-950 mb-4">O que dizem nossos parceiros</h2>
          <p className="text-slate-500 font-medium">Resultados reais de quem já transformou sua operação conosco.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow relative">
              <div className="absolute top-8 right-8 text-blue-100 text-6xl font-serif">"</div>
              <p className="text-slate-600 italic mb-6 relative z-10 leading-relaxed min-h-[80px]">
                {t.text}
              </p>
              <div className="flex items-center space-x-4 border-t border-slate-50 pt-6">
                <div className="w-14 h-14 rounded-full overflow-hidden shadow-md border-2 border-blue-100">
                  <img 
                    src={t.image} 
                    alt={t.name} 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback to initial if image fails
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      target.parentElement!.classList.add('flex', 'items-center', 'justify-center', 'bg-blue-100', 'text-blue-600', 'font-black');
                      target.parentElement!.innerText = t.name.charAt(0);
                    }}
                  />
                </div>
                <div>
                  <p className="font-black text-blue-950 leading-none text-lg">{t.name}</p>
                  <p className="text-xs font-bold text-blue-600 uppercase mt-1.5 tracking-wider">{t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
