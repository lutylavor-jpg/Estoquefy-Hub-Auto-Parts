
import React, { useState } from 'react';
import { User, ContactMessage, DocumentUpload } from '../types';
import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Legend } from 'recharts';
import { formatCurrency, downloadCSV } from '../utils';

interface AdminAreaProps {
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  messages: ContactMessage[];
  setMessages: React.Dispatch<React.SetStateAction<ContactMessage[]>>;
  onExit: () => void;
}

const AdminArea: React.FC<AdminAreaProps> = ({ users, setUsers, messages, setMessages, onExit }) => {
  const [tab, setTab] = useState<'users' | 'bi' | 'messages' | 'repository' | 'documents'>('users');
  const [editingUser, setEditingUser] = useState<User | null>(null);

  // Dados para Inteligência de Negócios (B.I.)
  const biDataStockValue = users.map(u => ({
    name: u.nomeFantasia,
    value: u.history.reduce((acc, h) => acc + h.totalValue, 0)
  })).sort((a, b) => b.value - a.value).slice(0, 5);

  const biDataVolume = users.map(u => ({
    name: u.nomeFantasia,
    volume: u.history.reduce((acc, h) => acc + h.totalItems, 0)
  })).sort((a, b) => b.volume - a.volume).slice(0, 5);

  const biDataEngagement = users.map(u => ({
    name: u.nomeFantasia,
    uploads: u.uploadCount
  })).sort((a, b) => b.uploads - a.uploads).slice(0, 5);

  const handleHomologate = (user: User) => {
    setUsers(users.map(u => u.id === user.id ? { ...u, status: 'ativo' } : u));
    const msg = `Olá! Seu cadastro na Estoquefy (${user.nomeFantasia}) foi homologado! Boas vendas!`;
    window.open(`https://wa.me/55${user.phones.celularGestorDDD}${user.phones.celularGestor.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleToggleStatus = (user: User) => {
    const newStatus = user.status === 'ativo' ? 'bloqueado' : 'ativo';
    const actionLabel = newStatus === 'ativo' ? 'reativado' : 'pausado';
    if (window.confirm(`Deseja realmente definir o status de ${user.nomeFantasia} como ${actionLabel.toUpperCase()}?`)) {
      setUsers(users.map(u => u.id === user.id ? { ...u, status: newStatus } : u));
    }
  };

  const deleteUser = (id: string) => {
    if (window.confirm('ATENÇÃO: Deseja excluir este parceiro permanentemente? Esta ação não pode ser desfeita.')) {
      setUsers(prev => prev.filter(u => u.id !== id));
    }
  };

  const exportAllUsers = () => {
    const data = users.map(u => ({
      Nome: u.nomeFantasia,
      CNPJ: u.cnpj,
      Token: u.token,
      Cadastro: u.registrationDate,
      Status: u.status
    }));
    downloadCSV(data, 'estoquefy_parceiros_completo.csv');
    alert('Listagem geral de usuários exportada com sucesso.');
  };

  const allDocuments = users.flatMap(u => 
    (u.documents || []).map(d => ({ ...d, userCnpj: u.cnpj, userFantasia: u.nomeFantasia }))
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const COLORS = ['#2563eb', '#0891b2', '#059669', '#d97706', '#dc2626'];

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div className="flex items-center space-x-5">
            <div className="w-14 h-14 bg-blue-900 text-white rounded-2xl flex items-center justify-center text-3xl shadow-xl"><i className="fas fa-user-shield"></i></div>
            <div>
              <h1 className="text-3xl font-black text-blue-950 tracking-tight italic uppercase">Controle do Vendedor</h1>
              <p className="text-slate-400 font-medium text-xs tracking-widest uppercase">Inteligência de Mercado Estoquefy</p>
            </div>
          </div>
          <div className="flex space-x-4">
            <button onClick={exportAllUsers} className="bg-blue-900 text-white px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-800 transition shadow-xl"><i className="fas fa-file-export mr-2"></i> Relatório Geral (Tokens)</button>
            <button onClick={onExit} className="bg-red-50 text-red-600 px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-red-100 transition shadow-sm">Sair do Painel</button>
          </div>
        </div>

        <nav className="flex flex-wrap gap-2 mb-12 bg-white p-3 rounded-[2rem] shadow-sm border border-slate-100 inline-flex">
          <button onClick={() => setTab('users')} className={`px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${tab === 'users' ? 'bg-blue-600 text-white shadow-xl' : 'text-slate-500 hover:bg-slate-50'}`}>Parceiros</button>
          <button onClick={() => setTab('bi')} className={`px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${tab === 'bi' ? 'bg-blue-600 text-white shadow-xl' : 'text-slate-500 hover:bg-slate-50'}`}>I.N. & Rentabilidade</button>
          <button onClick={() => setTab('messages')} className={`px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${tab === 'messages' ? 'bg-blue-600 text-white shadow-xl' : 'text-slate-500 hover:bg-slate-50'}`}>Mensagens</button>
          <button onClick={() => setTab('repository')} className={`px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${tab === 'repository' ? 'bg-blue-600 text-white shadow-xl' : 'text-slate-500 hover:bg-slate-50'}`}>Estoque (Planilhas)</button>
          <button onClick={() => setTab('documents')} className={`px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${tab === 'documents' ? 'bg-blue-600 text-white shadow-xl' : 'text-slate-500 hover:bg-slate-50'}`}>NF's e Boletos</button>
        </nav>

        {tab === 'bi' && (
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-6">
              <h3 className="font-black text-blue-900 uppercase text-xs tracking-widest border-b pb-4">Top 5 Valor em Estoque (R$)</h3>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={biDataStockValue}>
                    <XAxis dataKey="name" fontSize={10} fontStyle="bold" />
                    <YAxis fontSize={10} />
                    <Tooltip />
                    <Bar dataKey="value" fill="#2563eb" radius={[10, 10, 0, 0]}>
                      {biDataStockValue.map((_, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-6">
              <h3 className="font-black text-blue-900 uppercase text-xs tracking-widest border-b pb-4">Distribuição por Volume (Itens)</h3>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={biDataVolume} dataKey="volume" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#8884d8" label>
                      {biDataVolume.map((_, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm col-span-full space-y-6">
              <h3 className="font-black text-blue-900 uppercase text-xs tracking-widest border-b pb-4">Frequência de Atualização (Envios)</h3>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart layout="vertical" data={biDataEngagement}>
                    <XAxis type="number" fontSize={10} />
                    <YAxis dataKey="name" type="category" fontSize={10} width={100} />
                    <Tooltip />
                    <Bar dataKey="uploads" fill="#0891b2" radius={[0, 10, 10, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {tab === 'users' && (
          <div className="bg-white rounded-[3rem] shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-8 border-b bg-slate-50 flex items-center justify-between">
              <h3 className="font-black text-blue-900 uppercase text-[10px] tracking-widest">Base de Parceiros Homologados</h3>
              <div className="flex items-center space-x-3 bg-blue-100 px-4 py-2 rounded-xl text-blue-600 font-black text-[10px] uppercase">
                <i className="fas fa-users"></i>
                <span>Total: {users.length}</span>
              </div>
            </div>
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-[9px] uppercase font-black text-slate-400 border-b tracking-widest">
                <tr><th className="px-8 py-5">Parceiro / Cadastro</th><th className="px-8 py-5">DN / Token</th><th className="px-8 py-5">Status</th><th className="px-8 py-5 text-right">Controle</th></tr>
              </thead>
              <tbody className="divide-y text-sm">
                {users.map(u => (
                  <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-8 py-5">
                      <div className="font-black text-blue-950 uppercase">{u.nomeFantasia}</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase">{u.registrationDate}</div>
                    </td>
                    <td className="px-8 py-5">
                      <div className="text-[10px] font-black text-slate-400">DN: <span className="text-blue-900">{u.dn}</span></div>
                      <div className="text-base font-black text-blue-600 tracking-widest">{u.token}</div>
                    </td>
                    <td className="px-8 py-5">
                      <span className={`px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                        u.status === 'ativo' ? 'bg-green-100 text-green-600' : 
                        u.status === 'bloqueado' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'
                      }`}>
                        {u.status === 'pendente' ? 'AGUARDANDO' : u.status === 'ativo' ? 'ATIVO' : 'PAUSADO'}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-right space-x-4">
                      {u.status === 'pendente' ? (
                        <button onClick={() => handleHomologate(u)} className="bg-green-600 text-white px-5 py-2.5 rounded-xl font-black text-[10px] uppercase shadow-lg shadow-green-100 hover:bg-green-700">Homologar</button>
                      ) : (
                        <button 
                          onClick={() => handleToggleStatus(u)} 
                          className={`px-4 py-2.5 rounded-xl font-black text-[10px] uppercase transition-all shadow-md ${
                            u.status === 'ativo' ? 'bg-orange-500 text-white hover:bg-orange-600' : 'bg-green-600 text-white hover:bg-green-700'
                          }`}
                        >
                          {u.status === 'ativo' ? 'Pausar' : 'Reativar'}
                        </button>
                      )}
                      <button onClick={() => deleteUser(u.id)} className="bg-red-50 text-red-600 p-2.5 rounded-xl hover:bg-red-600 hover:text-white transition-all shadow-sm" title="Excluir Definitivamente">
                        <i className="fas fa-trash-alt"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'documents' && (
          <div className="bg-white rounded-[3rem] shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-8 border-b bg-slate-50 flex items-center justify-between">
              <h3 className="font-black text-blue-900 uppercase text-[10px] tracking-widest">Registro de Documentos Recebidos</h3>
            </div>
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-[9px] uppercase font-black text-slate-400 border-b">
                <tr><th className="px-8 py-4">Data/Hora</th><th className="px-8 py-4">Parceiro</th><th className="px-8 py-4">Tipo</th><th className="px-8 py-4">Arquivo</th><th className="px-8 py-4 text-right">Ação</th></tr>
              </thead>
              <tbody className="divide-y text-sm">
                {allDocuments.map((doc, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors">
                    <td className="px-8 py-4 font-bold">{doc.date} <span className="text-slate-300 font-normal">{doc.time}</span></td>
                    <td className="px-8 py-4 font-black text-blue-950 uppercase">{doc.userFantasia}</td>
                    <td className="px-8 py-4"><span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase ${doc.type === 'Nota Fiscal' ? 'bg-purple-100 text-purple-600' : 'bg-orange-100 text-orange-600'}`}>{doc.type}</span></td>
                    <td className="px-8 py-4 text-slate-500 italic font-medium">{doc.fileName}</td>
                    <td className="px-8 py-4 text-right">
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-xl font-black text-[9px] uppercase shadow-lg shadow-blue-100"><i className="fas fa-download mr-1"></i> Baixar</button>
                    </td>
                  </tr>
                ))}
                {!allDocuments.length && <tr><td colSpan={5} className="p-20 text-center text-slate-400 italic">Nenhum documento recebido.</td></tr>}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminArea;
