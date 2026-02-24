
import React, { useState } from 'react';
import { User, StockItem, StockHistory, DocumentUpload } from '../types';
import { formatCurrency, downloadCSV } from '../utils';

interface UserDashboardProps {
  user: User;
  onUpdateUser: (user: User) => void;
}

const UserDashboard: React.FC<UserDashboardProps> = ({ user, onUpdateUser }) => {
  const [isWarningOpen, setIsWarningOpen] = useState(false);
  const [isCaptchaOpen, setIsCaptchaOpen] = useState(false);
  const [captchaValue, setCaptchaValue] = useState('');
  const [tokenInput, setTokenInput] = useState('');
  const [agreedToOverwrite, setAgreedToOverwrite] = useState(false);
  
  const [docType, setDocType] = useState<'Nota Fiscal' | 'Boleto'>('Nota Fiscal');
  const [isDocModalOpen, setIsDocModalOpen] = useState(false);
  const [uploadPendingType, setUploadPendingType] = useState<'Geral' | 'Incremental' | null>(null);

  const downloadTemplate = () => {
    const template = [{ ref: 'REF-001', desc: 'Amortecedor Dianteiro', qtd: 10, custo: 150.00, venda: 250.00 }];
    downloadCSV(template, 'estoquefy_modelo.csv');
  };

  const processUpload = (type: 'Geral' | 'Incremental') => {
    if (type === 'Incremental' && user.uploadCount === 0) {
      alert('Atenção: Até o momento não temos seu estoque geral em nossa base de dados. Favor escolha a opção Estoque Geral.');
      return;
    }
    setUploadPendingType(type);
    if (type === 'Incremental') setIsWarningOpen(true);
    else setIsCaptchaOpen(true);
  };

  const finalizeUpload = () => {
    if (tokenInput !== user.token) {
      alert('Token de segurança inválido! Verifique o token fornecido em seu cadastro.');
      return;
    }

    const type = uploadPendingType || 'Geral';
    const newItems: StockItem[] = [{ ref: 'REF-' + Math.floor(Math.random() * 100), desc: 'Peça Nova ' + Date.now(), qtd: 5, custo: 100, venda: 200 }];
    const newEntry: StockHistory = {
      id: user.uploadCount + 1,
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
      type: type,
      fileName: `estoque_${type.toLowerCase()}_${Date.now()}.csv`,
      summary: `${newItems.length} itens processados com sucesso`,
      items: newItems,
      totalValue: 1000,
      totalItems: 5
    };
    onUpdateUser({ ...user, uploadCount: user.uploadCount + 1, history: [newEntry, ...user.history] });
    alert(`Sucesso! Planilha processada. Você já enviou ${user.uploadCount + 1} planilhas.`);
    setIsWarningOpen(false); setIsCaptchaOpen(false); setCaptchaValue(''); setTokenInput(''); setAgreedToOverwrite(false); setUploadPendingType(null);
  };

  const handleDocumentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tokenInput !== user.token) {
      alert('Token de segurança incorreto!');
      return;
    }

    const newDoc: DocumentUpload = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
      type: docType,
      fileName: `doc_${docType.toLowerCase().replace(' ', '_')}_${Date.now()}.pdf`
    };
    onUpdateUser({ ...user, documents: [newDoc, ...(user.documents || [])] });
    alert(`${docType} enviada com sucesso para o vendedor.`);
    setIsDocModalOpen(false);
    setTokenInput('');
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="bg-blue-900 text-white py-4">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center animate-pulse"><i className="fas fa-sync-alt"></i></div>
            <p className="text-xs font-bold uppercase tracking-widest">Ciclo Operacional: <span className="text-cyan-400">Ativo</span></p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100">
              <div className="flex flex-col md:flex-row justify-between mb-10 items-start md:items-center gap-6">
                <div>
                  <h2 className="text-3xl font-black text-blue-900 italic uppercase tracking-tighter">Gestão de Estoque</h2>
                  <p className="text-slate-400 font-medium text-xs">Sincronize seus itens com o centro nacional</p>
                </div>
                <div className="flex space-x-3">
                  <button onClick={() => setIsDocModalOpen(true)} className="bg-blue-100 text-blue-600 px-6 py-3 rounded-2xl font-black text-[10px] uppercase hover:bg-blue-200 transition-all border border-blue-200"><i className="fas fa-file-invoice mr-2"></i> Enviar NF / Boleto</button>
                  <button onClick={downloadTemplate} className="bg-slate-50 text-slate-500 px-6 py-3 rounded-2xl font-black text-[10px] border border-slate-200 uppercase"><i className="fas fa-download mr-2"></i> Planilha Modelo</button>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="p-10 border-4 border-dashed border-slate-100 rounded-[2.5rem] hover:border-blue-400 transition-all text-center group">
                  <i className="fas fa-cloud-upload-alt text-blue-600 text-4xl mb-6 group-hover:scale-110 transition-transform"></i>
                  <h3 className="font-black text-blue-950 text-xs uppercase mb-6 tracking-widest">Estoque Geral (Completo)</h3>
                  <button onClick={() => processUpload('Geral')} className="w-full bg-blue-900 text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-blue-100">Enviar Planilha</button>
                </div>
                <div className="p-10 border-4 border-dashed border-slate-100 rounded-[2.5rem] hover:border-green-400 transition-all text-center group">
                  <i className="fas fa-plus-circle text-green-600 text-4xl mb-6 group-hover:scale-110 transition-transform"></i>
                  <h3 className="font-black text-blue-950 text-xs uppercase mb-6 tracking-widest">Estoque Incremental</h3>
                  <button onClick={() => processUpload('Incremental')} className="w-full bg-green-600 text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-green-100">Adicionar Itens</button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[3rem] shadow-sm border border-slate-100 overflow-hidden">
              <div className="p-8 border-b bg-slate-50/50 flex items-center justify-between">
                <h3 className="font-black text-blue-900 text-[10px] uppercase tracking-[0.2em]">Itens Sincronizados Recentemente</h3>
              </div>
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-[10px] uppercase font-black text-slate-400 border-b">
                  <tr><th className="px-8 py-4">Ref</th><th className="px-8 py-4">Descrição</th><th className="px-8 py-4">Qtd</th><th className="px-8 py-4 text-right">Preço</th></tr>
                </thead>
                <tbody className="divide-y text-sm font-medium">
                  {user.history[0]?.items.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 transition-colors">
                      <td className="px-8 py-4 font-mono font-bold text-blue-600 text-xs">{item.ref}</td>
                      <td className="px-8 py-4 font-black text-slate-700 uppercase italic">{item.desc}</td>
                      <td className="px-8 py-4"><span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg font-black text-xs">{item.qtd}</span></td>
                      <td className="px-8 py-4 text-right font-black text-blue-900">{formatCurrency(item.venda)}</td>
                    </tr>
                  ))}
                  {!user.history[0] && <tr><td colSpan={4} className="p-20 text-center text-slate-400 italic">Nenhum estoque enviado ainda.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100">
              <h3 className="text-xs font-black text-blue-950 uppercase mb-8 flex items-center space-x-3 border-b pb-4"><i className="fas fa-file-pdf text-red-500"></i><span>Documentos Digitais</span></h3>
              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                {user.documents?.map((doc, idx) => (
                  <div key={idx} className="p-5 bg-slate-50 rounded-[1.5rem] border border-slate-100 group hover:border-blue-300 transition-all">
                    <div className="flex justify-between items-start mb-2">
                      <span className={`text-[8px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${doc.type === 'Nota Fiscal' ? 'bg-purple-100 text-purple-600' : 'bg-orange-100 text-orange-600'}`}>{doc.type}</span>
                      <span className="text-[8px] text-slate-400 font-bold">{doc.date}</span>
                    </div>
                    <p className="text-[10px] font-black text-blue-950 truncate group-hover:text-blue-600 transition-colors">{doc.fileName}</p>
                  </div>
                ))}
                {!user.documents?.length && <p className="text-[10px] text-slate-400 italic text-center py-10 font-medium">Nenhum documento anexado.</p>}
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-blue-900 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform"></div>
               <h4 className="text-[10px] font-black uppercase opacity-60 tracking-widest mb-2">Engajamento</h4>
               <p className="text-3xl font-black mb-8 tracking-tighter">Centro Estoquefy</p>
               <div className="space-y-2">
                <div className="flex justify-between text-[8px] font-black uppercase tracking-widest">
                  <span>Confiabilidade</span>
                  <span>{user.uploadCount > 5 ? '98%' : '85%'}</span>
                </div>
                <div className="h-2.5 bg-white/20 rounded-full overflow-hidden"><div className={`h-full bg-cyan-400 rounded-full shadow-[0_0_15px_rgba(34,211,238,0.6)]`} style={{width: `${Math.min(user.uploadCount * 20, 100)}%`}}></div></div>
               </div>
            </div>
          </div>
        </div>
      </div>

      {isDocModalOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-blue-900/60 backdrop-blur-md">
          <div className="bg-white w-full max-w-md rounded-[2.5rem] p-12 space-y-8 shadow-2xl relative">
            <button onClick={() => setIsDocModalOpen(false)} className="absolute top-8 right-8 text-slate-300"><i className="fas fa-times-circle text-2xl"></i></button>
            <h2 className="text-2xl font-black text-blue-900 uppercase italic tracking-tighter">Enviar Documento</h2>
            <form onSubmit={handleDocumentSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tipo</label>
                <select required className="w-full border-2 border-slate-100 rounded-xl p-4 text-sm font-bold bg-white" value={docType} onChange={e => setDocType(e.target.value as any)}>
                  <option value="Nota Fiscal">Nota Fiscal</option>
                  <option value="Boleto">Boleto</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Arquivo (PDF)</label>
                <input required type="file" accept=".pdf" className="w-full border-2 border-dashed rounded-xl p-8 text-center text-[10px] font-black uppercase" />
              </div>
              <div className="space-y-2 bg-yellow-50 p-6 rounded-2xl border border-yellow-100">
                <label className="text-[10px] font-black text-yellow-700 uppercase tracking-widest">Token de Segurança (Cadastro) *</label>
                <input required type="text" placeholder="INSIRA SEU TOKEN" className="w-full border-2 border-yellow-200 rounded-xl p-4 text-center text-xl font-black tracking-widest uppercase focus:border-blue-600 outline-none" value={tokenInput} onChange={e => setTokenInput(e.target.value.toUpperCase())} />
              </div>
              <button type="submit" className="w-full bg-blue-900 text-white py-5 rounded-2xl font-black uppercase shadow-xl hover:bg-blue-800 transition transform active:scale-95">Validar e Enviar</button>
            </form>
          </div>
        </div>
      )}

      {isCaptchaOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-blue-900/80 backdrop-blur-md">
          <div className="bg-white w-full max-w-md rounded-[3rem] p-12 space-y-10 text-center shadow-2xl">
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-blue-950 uppercase italic tracking-tighter">Validação de Envio</h3>
              <p className="text-xs text-slate-400 font-medium">Complete as etapas de segurança abaixo</p>
            </div>
            
            <div className="space-y-4">
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Passo 1: Código de Verificação</p>
                <div className="bg-white py-4 rounded-2xl text-2xl font-black tracking-[0.4em] text-blue-600 border-2 border-blue-50 mb-4">ESTQ-2023</div>
                <input type="text" placeholder="CÓDIGO" className="w-full border-2 rounded-2xl p-4 text-center text-xl font-black uppercase outline-none focus:border-blue-600" value={captchaValue} onChange={e => setCaptchaValue(e.target.value.toUpperCase())} />
              </div>

              <div className="bg-yellow-50 p-6 rounded-3xl border border-yellow-100">
                <p className="text-[10px] font-black text-yellow-700 uppercase tracking-widest mb-3">Passo 2: Seu Token Pessoal</p>
                <input type="text" placeholder="TOKEN DE 8 DÍGITOS" className="w-full border-2 border-yellow-200 rounded-2xl p-4 text-center text-xl font-black tracking-widest uppercase outline-none focus:border-blue-600" value={tokenInput} onChange={e => setTokenInput(e.target.value.toUpperCase())} />
              </div>
            </div>

            <button disabled={captchaValue !== 'ESTQ-2023' || tokenInput.length < 4} onClick={finalizeUpload} className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl disabled:opacity-30 hover:scale-105 transition-all">Sincronizar Estoque</button>
            <button onClick={() => setIsCaptchaOpen(false)} className="text-slate-400 font-black text-[10px] uppercase hover:text-red-500">Cancelar operação</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
