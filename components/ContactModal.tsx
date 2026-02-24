
import React, { useState } from 'react';

interface ContactModalProps {
  onClose: () => void;
  onSend: (msg: { nome: string; email: string; whatsapp: string; message: string }) => void;
}

const ContactModal: React.FC<ContactModalProps> = ({ onClose, onSend }) => {
  const [formData, setFormData] = useState({ nome: '', email: '', whatsapp: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSend(formData);
    alert('Mensagem enviada com sucesso! Nossa equipe entrará em contato em breve via WhatsApp ou E-mail.');
    onClose();
  };

  const adminEmail = "lutyane@rmautoparts.com.br";
  const wa1 = "5585998078268";
  const wa2 = "5511933440066";
  const rawMessage = "Olá, gostaria de Saber um pouco mais sobre a Estoquefy.";
  const defaultMessage = encodeURIComponent(rawMessage);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-blue-900/60 backdrop-blur-md overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl p-8 md:p-12 relative my-auto">
        <button onClick={onClose} className="absolute top-6 right-6 text-slate-300 hover:text-blue-600 transition-colors">
          <i className="fas fa-times-circle text-3xl"></i>
        </button>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Canais Diretos */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-black text-blue-950 tracking-tighter uppercase mb-2">Fale conosco</h2>
              <p className="text-sm text-slate-500 font-medium">Escolha o canal de sua preferência para um atendimento imediato.</p>
            </div>

            <div className="space-y-4">
              <a 
                href={`https://wa.me/${wa1}?text=${defaultMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 bg-green-50 p-5 rounded-2xl border border-green-100 hover:bg-green-100 transition group"
              >
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center text-white text-2xl shadow-lg shadow-green-200 group-hover:scale-110 transition-transform">
                  <i className="fab fa-whatsapp"></i>
                </div>
                <div>
                  <p className="text-[10px] font-black text-green-600 tracking-widest">Unidade Ceará</p>
                  <p className="text-sm font-black text-slate-800">(85) 99807-8268</p>
                </div>
              </a>

              <a 
                href={`https://wa.me/${wa2}?text=${defaultMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 bg-green-50 p-5 rounded-2xl border border-green-100 hover:bg-green-100 transition group"
              >
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center text-white text-2xl shadow-lg shadow-green-200 group-hover:scale-110 transition-transform">
                  <i className="fab fa-whatsapp"></i>
                </div>
                <div>
                  <p className="text-[10px] font-black text-green-600 tracking-widest">Unidade São Paulo</p>
                  <p className="text-sm font-black text-slate-800">(11) 93344-0066</p>
                </div>
              </a>

              <a 
                href={`mailto:${adminEmail}?subject=Contato via Estoquefy&body=${defaultMessage}`}
                className="flex items-center space-x-4 bg-blue-50 p-5 rounded-2xl border border-blue-100 hover:bg-blue-100 transition group"
              >
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white text-2xl shadow-lg shadow-blue-200 group-hover:scale-110 transition-transform">
                  <i className="fas fa-envelope-open-text"></i>
                </div>
                <div>
                  <p className="text-[10px] font-black text-blue-600 tracking-widest">E-mail administrativo</p>
                  <p className="text-xs font-black text-slate-800 truncate max-w-[180px] lowercase">{adminEmail}</p>
                </div>
              </a>
            </div>
          </div>

          {/* Formulário */}
          <div className="bg-slate-50 p-6 md:p-8 rounded-[2rem] border border-slate-100">
            <h3 className="text-lg font-black text-blue-900 mb-1 tracking-tight">Deixe sua mensagem</h3>
            <p className="text-[10px] text-blue-600 font-bold tracking-wide mb-6">
              que responderemos em seu whatsapp ou via email
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 tracking-widest">Nome completo</label>
                <input required className="w-full border-none bg-white rounded-xl p-3 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none text-sm" value={formData.nome} onChange={e => setFormData({...formData, nome: e.target.value})} />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 tracking-widest">E-mail de contato</label>
                <input required type="email" className="w-full border-none bg-white rounded-xl p-3 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none text-sm" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 tracking-widest">Whatsapp</label>
                <input required className="w-full border-none bg-white rounded-xl p-3 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none text-sm" value={formData.whatsapp} onChange={e => setFormData({...formData, whatsapp: e.target.value})} />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 tracking-widest">Mensagem</label>
                <textarea required className="w-full border-none bg-white rounded-xl p-3 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none text-sm h-24 resize-none" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} />
              </div>
              <button type="submit" className="w-full bg-blue-900 text-white py-4 rounded-xl font-black uppercase tracking-widest text-xs shadow-xl hover:bg-blue-800 transition transform active:scale-95 mt-4">
                Enviar solicitação
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactModal;
