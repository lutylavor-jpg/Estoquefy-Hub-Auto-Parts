
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MarketplaceBanner from './components/MarketplaceBanner';
import BrandsSection from './components/BrandsSection';
import WhoWeAre from './components/WhoWeAre';
import BenefitsSection from './components/BenefitsSection';
import ExpertiseBanner from './components/ExpertiseBanner';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import RegistrationModal from './components/RegistrationModal';
import LoginModal from './components/LoginModal';
import AdminArea from './components/AdminArea';
import UserDashboard from './components/UserDashboard';
import ContactModal from './components/ContactModal';
import { User, ContactMessage } from './types';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isRegModalOpen, setIsRegModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isShowingAdmin, setIsShowingAdmin] = useState(false);

  const [users, setUsers] = useState<User[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  useEffect(() => {
    // Mensagens de exemplo iniciais
    setMessages([{ 
      id: 1, 
      nome: 'João Exemplo', 
      email: 'joao@concessionaria.com', 
      whatsapp: '11933440066', 
      message: 'Tenho interesse em subir meu estoque incremental.', 
      read: false, 
      replied: false,
      date: '27/10/2023' 
    }]);
  }, []);

  const handleRegister = (newUser: User) => {
    if (users.find(u => u.cnpj === newUser.cnpj)) {
      alert('CNPJ já cadastrado em nossa base!');
      return false;
    }
    setUsers([...users, newUser]);
    // Notificar área administrativa
    setMessages(prev => [...prev, {
      id: Date.now(),
      nome: 'Sistema Estoquefy',
      email: 'cadastro@estoquefy.com',
      whatsapp: '',
      message: `Novo usuário aguardando aprovação: ${newUser.razaoSocial} (${newUser.id})`,
      read: false,
      replied: false,
      date: new Date().toLocaleDateString('pt-BR')
    }]);
    return true;
  };

  const handleLogin = (id: string, pass: string) => {
    const user = users.find(u => (u.id === id || u.cnpj.replace(/\D/g, '') === id.replace(/\D/g, '')));
    if (user) {
      if (user.status === 'ativo') {
        setCurrentUser(user);
        setIsLoginModalOpen(false);
      } else {
        alert('Usuário cadastrado com sucesso aguarde a ativação de sua conta em até 24 horas');
      }
    } else {
      alert('Usuário ou senha inválida');
    }
  };

  const handleAdminLogin = () => {
    setIsAdmin(true);
    setIsShowingAdmin(true);
    setIsLoginModalOpen(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsAdmin(false);
    setIsShowingAdmin(false);
  };

  // Mensagens que não foram lidas e respondidas
  const pendingCount = messages.filter(m => !m.read || !m.replied).length;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header 
        onLoginClick={() => setIsLoginModalOpen(true)}
        onRegClick={() => setIsRegModalOpen(true)}
        onAdminClick={() => setIsLoginModalOpen(true)}
        onContactClick={() => setIsContactModalOpen(true)}
        currentUser={currentUser}
        isAdmin={isAdmin}
        onLogout={handleLogout}
        messageCount={pendingCount}
      />

      <main className="flex-grow">
        {isShowingAdmin ? (
          <AdminArea 
            users={users} 
            setUsers={setUsers}
            messages={messages} 
            setMessages={setMessages} 
            onExit={() => setIsShowingAdmin(false)} 
          />
        ) : currentUser ? (
          <UserDashboard 
            user={currentUser} 
            onUpdateUser={(updated) => {
              setCurrentUser(updated);
              setUsers(users.map(u => u.id === updated.id ? updated : u));
            }}
          />
        ) : (
          <>
            <Hero 
              onRegClick={() => setIsRegModalOpen(true)} 
              onLoginClick={() => setIsLoginModalOpen(true)} 
              onContactClick={() => setIsContactModalOpen(true)}
            />
            
            <WhoWeAre onContactClick={() => setIsContactModalOpen(true)} />
            <BenefitsSection onContactClick={() => setIsContactModalOpen(true)} />
            <ExpertiseBanner onContactClick={() => setIsContactModalOpen(true)} />
            <MarketplaceBanner />
            
            <BrandsSection 
              currentUser={currentUser} 
              onLoginClick={() => setIsLoginModalOpen(true)} 
            />
            <Testimonials />
            
            <section className="py-20 bg-blue-600 text-white text-center">
              <div className="max-w-4xl mx-auto px-4 space-y-8">
                <h3 className="text-5xl font-black uppercase tracking-tighter">Seja parceiro e tenha relevância em todos os canais de vendas!</h3>
                <p className="text-xl font-medium opacity-90 italic">Garantimos a saúde de nossas contas e a liquidez absoluta do seu estoque.</p>
                <button onClick={() => setIsRegModalOpen(true)} className="bg-white text-blue-600 px-12 py-5 rounded-2xl font-black text-2xl animate-flash shadow-2xl uppercase tracking-widest">QUERO SER PARCEIRO</button>
              </div>
            </section>
          </>
        )}
      </main>

      <Footer 
        onContactClick={() => setIsContactModalOpen(true)} 
        onSellerClick={() => setIsLoginModalOpen(true)}
      />

      {isRegModalOpen && <RegistrationModal onClose={() => setIsRegModalOpen(false)} onRegister={handleRegister} />}
      {isLoginModalOpen && <LoginModal onClose={() => setIsLoginModalOpen(false)} onLogin={handleLogin} onAdminLogin={handleAdminLogin} />}
      {isContactModalOpen && (
        <ContactModal 
          onClose={() => setIsContactModalOpen(false)} 
          onSend={(msg) => setMessages([...messages, { ...msg, id: Date.now(), read: false, replied: false, date: new Date().toLocaleDateString('pt-BR') }])}
        />
      )}
    </div>
  );
};

export default App;
