
import React from 'react';
import { User } from '../types';

interface HeaderProps {
  onLoginClick: () => void;
  onRegClick: () => void;
  onAdminClick: () => void;
  onContactClick: () => void;
  currentUser: User | null;
  isAdmin: boolean;
  onLogout: () => void;
  messageCount: number;
}

const Header: React.FC<HeaderProps> = ({ 
  onLoginClick, onRegClick, onAdminClick, onContactClick, currentUser, isAdmin, onLogout, messageCount 
}) => {
  return (
    <div className="flex flex-col w-full sticky top-0 z-[60]">
      <header className="bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm h-20">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <span className="text-2xl font-black tracking-tighter uppercase text-blue-950">
              estoque<span className="text-blue-600">fy</span>
            </span>
          </div>

          <nav className="flex items-center space-x-4">
            {!currentUser && !isAdmin ? (
              <>
                <button 
                  onClick={onLoginClick}
                  className="px-5 py-2.5 text-blue-900 font-black text-[10px] uppercase tracking-widest hover:text-blue-600 transition-colors"
                >
                  Já sou cadastrado
                </button>
                <button 
                  onClick={onRegClick}
                  className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-black text-[10px] shadow-lg hover:bg-blue-500 transition-all uppercase tracking-widest"
                >
                  Novo usuário
                </button>
                <button 
                  onClick={onContactClick}
                  className="px-5 py-2.5 border-2 border-slate-100 text-slate-600 rounded-xl font-black text-[10px] hover:bg-slate-50 transition-all uppercase tracking-widest flex items-center space-x-2"
                >
                  <i className="fas fa-comments text-blue-500"></i>
                  <span>Fale Conosco</span>
                </button>
              </>
            ) : (
              <>
                {currentUser && (
                  <div className="flex items-center space-x-6">
                    <div className="text-right">
                      <p className="text-[10px] font-bold text-slate-400 uppercase leading-none">Parceiro</p>
                      <p className="text-sm font-black text-blue-900 leading-none mt-1">{currentUser.nomeFantasia}</p>
                    </div>
                    <button onClick={onLogout} className="text-red-500 hover:text-red-700 text-[10px] font-black uppercase">Sair</button>
                  </div>
                )}

                {isAdmin && (
                  <div className="flex items-center space-x-6">
                     <div className="text-right">
                      <p className="text-[10px] font-bold text-yellow-600 uppercase leading-none">Administrador</p>
                      <p className="text-sm font-black text-blue-900 leading-none mt-1">Estoquefy ADM</p>
                    </div>
                    <button onClick={onLogout} className="text-red-500 hover:text-red-700 text-[10px] font-black uppercase">Sair</button>
                  </div>
                )}
              </>
            )}
          </nav>
        </div>
      </header>
    </div>
  );
};

export default Header;
