
import React, { useState, useMemo } from 'react';
import { User } from '../types';
import { validateCNPJ, formatCNPJ, toTitleCase, formatCell, generateSecurityToken } from '../utils';
import { MONTADORAS_CADASTRO } from '../constants';

interface RegistrationModalProps {
  onClose: () => void;
  onRegister: (user: User) => boolean;
}

const RegistrationModal: React.FC<RegistrationModalProps> = ({ onClose, onRegister }) => {
  const [step, setStep] = useState(1);
  const [generatedToken, setGeneratedToken] = useState('');
  const [formData, setFormData] = useState<any>({
    cnpj: '', razaoSocial: '', ie: '', nomeFantasia: '', dn: '',
    cep: '', logradouro: '', bairro: '', cidade: '', estado: '', numero: '', complemento: '',
    telefoneFixoDDD: '', telefoneFixo: '',
    respTecNome: '', respTecEmail: '', respTecDDD: '', respTecCel: '',
    gestorNome: '', gestorEmail: '', gestorDDD: '', gestorCel: '',
    montadora: '', password: '', confirmPassword: '', agreed: false
  });

  // Validação em tempo real para retorno visual
  const isCnpjValid = useMemo(() => {
    const cleanCnpj = formData.cnpj.replace(/\D/g, '');
    if (cleanCnpj.length < 14) return null;
    return validateCNPJ(formData.cnpj);
  }, [formData.cnpj]);

  const handleInputChange = (field: string, value: string, shouldFormat: boolean = true) => {
    let finalValue = value;

    // Lógica de Preenchimento Automático para Testes
    if (field === 'dn' && value === '0000') {
      setFormData({
        ...formData,
        dn: '0000',
        razaoSocial: 'CONCESSIONARIA DE TESTES E TECNOLOGIA LTDA',
        cnpj: '11.222.333/0001-81', // CNPJ Válido para o algoritmo
        ie: '123.456.789',
        nomeFantasia: 'ESTOQUEFY UNIDADE TESTE',
        montadora: 'Volkswagen',
        cep: '01001-000',
        logradouro: 'Praça da Sé',
        numero: '100',
        bairro: 'Sé',
        cidade: 'São Paulo',
        estado: 'SP',
        telefoneFixoDDD: '11',
        telefoneFixo: '3333-4444',
        respTecNome: 'João Desenvolvedor',
        respTecEmail: 'desenvolvedor@estoquefy.com.br',
        respTecDDD: '11',
        respTecCel: '99999-8888',
        gestorNome: 'Maria Testes',
        gestorEmail: 'testes@estoquefy.com.br',
        gestorDDD: '11',
        gestorCel: '97777-6666',
        password: 'SenhaSegura123',
        confirmPassword: 'SenhaSegura123'
      });
      return;
    }
    
    if (field === 'cnpj') {
      finalValue = formatCNPJ(value);
    } else if (field.includes('Cel') || field === 'telefoneFixo') {
      const digits = value.replace(/\D/g, '');
      if (digits.length <= 8 && field === 'telefoneFixo') {
        finalValue = digits.replace(/(\d{4})(\d{4})/, '$1-$2');
      } else {
        finalValue = formatCell(value);
      }
    } else if (shouldFormat && typeof value === 'string') {
      const sensitiveFields = ['password', 'confirmPassword', 'respTecEmail', 'gestorEmail', 'dn', 'ie'];
      if (!sensitiveFields.includes(field)) {
        finalValue = toTitleCase(value);
      }
    }
    setFormData({ ...formData, [field]: finalValue });
  };

  const handleCEPChange = async (cep: string) => {
    const cleanCEP = cep.replace(/\D/g, '').substring(0, 8);
    setFormData({ ...formData, cep: cleanCEP });
    if (cleanCEP.length === 8) {
      try {
        const res = await fetch(`https://viacep.com.br/ws/${cleanCEP}/json/`);
        const data = await res.json();
        if (!data.erro) {
          setFormData(prev => ({
            ...prev,
            logradouro: toTitleCase(data.logradouro),
            bairro: toTitleCase(data.bairro),
            cidade: toTitleCase(data.localidade),
            estado: data.uf.toUpperCase()
          }));
        }
      } catch (e) { console.error(e); }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateCNPJ(formData.cnpj)) {
      alert('ERRO DE VALIDAÇÃO: O CNPJ informado é inválido ou falso. Por favor, informe um CNPJ válido de acordo com as normas da Receita Federal para prosseguir.');
      return;
    }

    const requiredFields = Object.keys(formData).filter(k => k !== 'complemento' && k !== 'agreed');
    for (let field of requiredFields) {
      if (!formData[field]) {
        alert(`O campo ${field} é de preenchimento obrigatório!`);
        return;
      }
    }

    if (formData.password !== formData.confirmPassword) return alert('As senhas não coincidem!');
    if (formData.password.length < 8) return alert('A senha deve conter no mínimo 8 caracteres!');

    // Regra do Token: CNPJ + # + DN
    const token = generateSecurityToken(formData.cnpj, formData.dn);
    setGeneratedToken(token);

    const newUser: User = {
      id: token, 
      cnpj: formData.cnpj,
      razaoSocial: formData.razaoSocial,
      ie: formData.ie,
      nomeFantasia: formData.nomeFantasia,
      dn: formData.dn,
      token: token,
      registrationDate: new Date().toLocaleDateString('pt-BR'),
      address: {
        cep: formData.cep, logradouro: formData.logradouro, bairro: formData.bairro,
        cidade: formData.cidade, estado: formData.estado, numero: formData.numero,
        complemento: formData.complemento
      },
      phones: {
        fixoDDD: formData.telefoneFixoDDD,
        fixo: formData.telefoneFixo,
        celularTecnicoDDD: formData.respTecDDD,
        celularTecnico: formData.respTecCel,
        celularGestorDDD: formData.gestorDDD,
        celularGestor: formData.gestorCel
      },
      gestorEstoque: { nome: formData.respTecNome, email: formData.respTecEmail },
      gestorPecas: { nome: formData.gestorNome, email: formData.gestorEmail },
      montadora: formData.montadora,
      status: 'pendente',
      uploadCount: 0,
      history: [],
      documents: []
    };

    if (onRegister(newUser)) {
      setStep(3);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-blue-900/60 backdrop-blur-md overflow-y-auto">
      <div className="bg-white w-full max-w-4xl rounded-[2.5rem] shadow-2xl relative overflow-hidden my-auto">
        {step < 3 && (
          <button onClick={onClose} className="absolute top-8 right-8 text-slate-400 hover:text-blue-600 transition-colors">
            <i className="fas fa-times-circle text-3xl"></i>
          </button>
        )}

        <div className="p-12">
          {step === 1 && (
            <div className="space-y-8 text-center max-w-2xl mx-auto">
              <h2 className="text-4xl font-black text-blue-900 tracking-tighter uppercase italic">Novo Parceiro</h2>
              <div className="bg-slate-50 border p-8 h-80 overflow-y-auto rounded-3xl text-left text-sm text-slate-600 leading-relaxed font-medium">
                <h3 className="font-black text-blue-900 mb-4 uppercase tracking-widest">Termos e Condições</h3>
                <p className="mb-4">Ao se cadastrar na plataforma Estoquefy, você concorda que:</p>
                <p className="mb-4">1. Todos os dados de estoque fornecidos são de responsabilidade do parceiro.</p>
                <p className="mb-4">2. Um <strong>Token de Segurança (CNPJ#DN)</strong> será utilizado obrigatoriamente para validar qualquer envio de arquivo (planilha ou documentos).</p>
                <p className="mb-4">3. A homologação do cadastro leva até 24 horas.</p>
                <p className="font-bold text-red-600">4. O sistema valida rigorosamente a autenticidade do CNPJ informado via algoritmo oficial de construção.</p>
              </div>
              <div className="flex items-center justify-center space-x-3 bg-blue-50 p-6 rounded-2xl border border-blue-100">
                <input type="checkbox" id="agreed" checked={formData.agreed} onChange={e => setFormData({...formData, agreed: e.target.checked})} className="w-6 h-6 accent-blue-600" />
                <label htmlFor="agreed" className="text-sm font-black text-blue-900 uppercase">Li e aceito as condições</label>
              </div>
              <button disabled={!formData.agreed} onClick={() => setStep(2)} className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-sm uppercase tracking-widest disabled:opacity-30 shadow-xl shadow-blue-200">Próximo passo</button>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmit} className="space-y-10">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Razão Social *</label>
                  <input required className="w-full border-2 rounded-xl p-3 text-sm focus:border-blue-600 outline-none" value={formData.razaoSocial} onChange={e => handleInputChange('razaoSocial', e.target.value)} />
                </div>
                
                <div className="space-y-2 relative">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">CNPJ (Válido) *</label>
                  <div className="relative">
                    <input 
                      required 
                      placeholder="00.000.000/0000-00" 
                      className={`w-full border-2 rounded-xl p-3 text-sm outline-none transition-colors ${
                        isCnpjValid === true ? 'border-green-500 bg-green-50' : 
                        isCnpjValid === false ? 'border-red-500 bg-red-50' : 'border-slate-100'
                      }`} 
                      value={formData.cnpj} 
                      onChange={e => handleInputChange('cnpj', e.target.value, false)} 
                    />
                    {isCnpjValid !== null && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        {isCnpjValid ? (
                          <i className="fas fa-check-circle text-green-500 text-lg"></i>
                        ) : (
                          <i className="fas fa-exclamation-triangle text-red-500 text-lg"></i>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">IE *</label>
                  <input required className="w-full border-2 rounded-xl p-3 text-sm focus:border-blue-600 outline-none" value={formData.ie} onChange={e => handleInputChange('ie', e.target.value, false)} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nome Fantasia *</label>
                  <input required className="w-full border-2 rounded-xl p-3 text-sm focus:border-blue-600 outline-none" value={formData.nomeFantasia} onChange={e => handleInputChange('nomeFantasia', e.target.value)} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">DN * (0000 para teste)</label>
                  <input required placeholder="Ex: 2133" className="w-full border-2 rounded-xl p-3 text-sm focus:border-blue-600 outline-none bg-blue-50/50" value={formData.dn} onChange={e => handleInputChange('dn', e.target.value, false)} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Montadora *</label>
                  <select required className="w-full border-2 rounded-xl p-3 text-sm focus:border-blue-600 outline-none bg-white" value={formData.montadora} onChange={e => handleInputChange('montadora', e.target.value)}>
                    <option value="">Selecione...</option>
                    {MONTADORAS_CADASTRO.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
                
                <div className="space-y-2 col-span-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Telefone Fixo *</label>
                  <div className="flex gap-2">
                    <input required placeholder="DDD" className="w-16 border-2 rounded-xl p-3 text-sm focus:border-blue-600 outline-none" maxLength={2} value={formData.telefoneFixoDDD} onChange={e => handleInputChange('telefoneFixoDDD', e.target.value, false)} />
                    <input required placeholder="Número" className="flex-grow border-2 rounded-xl p-3 text-sm focus:border-blue-600 outline-none" value={formData.telefoneFixo} onChange={e => handleInputChange('telefoneFixo', e.target.value, false)} />
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 grid md:grid-cols-4 gap-6">
                <div className="col-span-full font-black text-blue-900 uppercase text-xs tracking-widest mb-2 flex items-center space-x-2"><i className="fas fa-map-marker-alt"></i><span>Localização</span></div>
                <input required placeholder="CEP *" className="border-2 rounded-xl p-3 text-sm" value={formData.cep} onChange={e => handleCEPChange(e.target.value)} />
                <input required placeholder="Logradouro *" className="md:col-span-2 border-2 rounded-xl p-3 text-sm bg-white/50" value={formData.logradouro} readOnly />
                <input required placeholder="Nº *" className="border-2 rounded-xl p-3 text-sm" value={formData.numero} onChange={e => handleInputChange('numero', e.target.value, false)} />
                <input placeholder="Complemento (Opcional)" className="md:col-span-2 border-2 rounded-xl p-3 text-sm" value={formData.complemento} onChange={e => handleInputChange('complemento', e.target.value)} />
                <input required placeholder="Bairro *" className="border-2 rounded-xl p-3 text-sm bg-white/50" value={formData.bairro} readOnly />
                <input required placeholder="Cidade *" className="border-2 rounded-xl p-3 text-sm bg-white/50" value={formData.cidade} readOnly />
              </div>

              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-6">
                  <h3 className="font-black text-blue-900 uppercase text-xs tracking-widest border-b pb-2">Gestor do Estoque</h3>
                  <input required placeholder="Nome Completo *" className="w-full border-2 rounded-xl p-3 text-sm" value={formData.respTecNome} onChange={e => handleInputChange('respTecNome', e.target.value)} />
                  <input required type="email" placeholder="E-mail Corporativo *" className="w-full border-2 rounded-xl p-3 text-sm" value={formData.respTecEmail} onChange={e => handleInputChange('respTecEmail', e.target.value, false)} />
                  <div className="flex gap-2">
                    <input required placeholder="DDD *" className="w-16 border-2 rounded-xl p-3 text-sm" maxLength={2} value={formData.respTecDDD} onChange={e => handleInputChange('respTecDDD', e.target.value, false)} />
                    <input required placeholder="Celular *" className="flex-grow border-2 rounded-xl p-3 text-sm" value={formData.respTecCel} onChange={e => handleInputChange('respTecCel', e.target.value, false)} />
                  </div>
                </div>
                <div className="space-y-6">
                  <h3 className="font-black text-blue-900 uppercase text-xs tracking-widest border-b pb-2">Gestor de Peças</h3>
                  <input required placeholder="Nome Completo *" className="w-full border-2 rounded-xl p-3 text-sm" value={formData.gestorNome} onChange={e => handleInputChange('gestorNome', e.target.value)} />
                  <input required type="email" placeholder="E-mail Corporativo *" className="w-full border-2 rounded-xl p-3 text-sm" value={formData.gestorEmail} onChange={e => handleInputChange('gestorEmail', e.target.value, false)} />
                  <div className="flex gap-2">
                    <input required placeholder="DDD *" className="w-16 border-2 rounded-xl p-3 text-sm" maxLength={2} value={formData.gestorDDD} onChange={e => handleInputChange('gestorDDD', e.target.value, false)} />
                    <input required placeholder="Celular *" className="flex-grow border-2 rounded-xl p-3 text-sm" value={formData.gestorCel} onChange={e => handleInputChange('gestorCel', e.target.value, false)} />
                  </div>
                </div>
              </div>

              <div className="bg-blue-900 p-8 rounded-[2.5rem] grid md:grid-cols-2 gap-6 text-white">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest opacity-60">Senha de Acesso *</label>
                  <input required type="password" placeholder="Mínimo 8 dígitos" className="w-full bg-white/10 border border-white/20 rounded-xl p-3 text-sm outline-none focus:bg-white/20" value={formData.password} onChange={e => handleInputChange('password', e.target.value, false)} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest opacity-60">Confirmação *</label>
                  <input required type="password" placeholder="Repita sua senha" className="w-full bg-white/10 border border-white/20 rounded-xl p-3 text-sm outline-none focus:bg-white/20" value={formData.confirmPassword} onChange={e => handleInputChange('confirmPassword', e.target.value, false)} />
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-blue-600 text-white py-6 rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-2xl hover:bg-blue-700 transition transform active:scale-95"
              >
                Finalizar Cadastro
              </button>
            </form>
          )}

          {step === 3 && (
            <div className="text-center py-16 space-y-10 max-w-xl mx-auto">
              <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto text-4xl shadow-inner animate-bounce">
                <i className="fas fa-check-circle"></i>
              </div>
              
              <div className="space-y-4">
                <h2 className="text-3xl font-black text-blue-900 uppercase italic tracking-tighter">Agradecemos o seu cadastro!</h2>
                <p className="text-slate-600 font-semibold leading-relaxed">
                  Suas informações foram enviadas com sucesso para nossa central.
                </p>
                <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl">
                  <p className="text-sm text-blue-900 font-black uppercase tracking-widest">
                    <i className="fas fa-clock mr-2"></i> Prazo de Homologação: até 24 horas
                  </p>
                </div>
              </div>

              <div className="bg-yellow-50 border-2 border-dashed border-yellow-300 p-8 rounded-[2.5rem] space-y-6 shadow-sm">
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-yellow-700 uppercase tracking-[0.2em]">Seu Token de Segurança Estruturado</p>
                  <div className="p-6 bg-white/80 backdrop-blur-sm rounded-2xl border-2 border-yellow-200 shadow-inner">
                    <p className="text-3xl md:text-4xl font-black text-blue-950 font-mono tracking-tight break-all">
                      {generatedToken}
                    </p>
                  </div>
                  <p className="text-[10px] font-bold text-slate-400 mt-2 uppercase tracking-widest">(CNPJ + # + DN)</p>
                </div>
                <div className="p-5 bg-white rounded-xl border border-yellow-200">
                  <p className="text-[11px] font-black text-red-600 uppercase leading-tight">
                    <i className="fas fa-exclamation-triangle mr-1"></i> ATENÇÃO: UTILIZE ESTE CÓDIGO! <br/>
                    Ele será obrigatório para o envio de planilhas de estoque, notas fiscais e boletos futuramente.
                  </p>
                </div>
              </div>

              <button 
                onClick={onClose} 
                className="w-full bg-blue-900 text-white py-6 rounded-2xl font-black uppercase text-sm tracking-[0.3em] shadow-2xl hover:bg-blue-950 transition-all hover:scale-105 active:scale-95"
              >
                Ok, Entendi
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RegistrationModal;
