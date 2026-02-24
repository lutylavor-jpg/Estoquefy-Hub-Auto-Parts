
import React, { useState } from 'react';

interface LoginModalProps {
  onClose: () => void;
  onLogin: (id: string, pass: string) => void;
  onAdminLogin: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ onClose, onLogin, onAdminLogin }) => {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validar contra credenciais administrativas estritas: estoquefyadm / adminestoquefy
    if (user === 'estoquefyadm') {
      if (pass === 'adminestoquefy') {
        onAdminLogin();
      } else {
        alert('Senha de administrador inválida');
      }
    } else {
      onLogin(user, pass);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-blue-900/40 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl relative p-8">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
          <i className="fas fa-times text-xl"></i>
        </button>

        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-blue-900 uppercase tracking-tighter italic">Acessar Sistema</h2>
          <p className="text-slate-500 font-medium text-sm">Insira suas credenciais de parceiro ou acesso administrativo.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Usuário / CNPJ</label>
            <input 
              required
              autoFocus
              className="w-full border-2 border-slate-100 rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" 
              value={user}
              onChange={e => setUser(e.target.value)}
              placeholder="Digite seu usuário"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Senha</label>
            <input 
              required
              type="password"
              className="w-full border-2 border-slate-100 rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" 
              value={pass}
              onChange={e => setPass(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <button type="submit" className="w-full bg-blue-600 text-white py-4 rounded-xl font-black uppercase tracking-widest shadow-lg hover:bg-blue-700 transition transform active:scale-95 mt-2">
            Entrar no Sistema
          </button>
        </form>

        <div className="mt-10 text-center space-y-4">
          <div className="h-px bg-slate-100 w-full"></div>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
            Segurança Garantida Estoquefy
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
