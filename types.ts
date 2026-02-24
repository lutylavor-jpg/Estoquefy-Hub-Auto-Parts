
export interface StockItem {
  ref: string;
  desc: string;
  qtd: number;
  custo: number;
  venda: number;
}

export interface StockHistory {
  id: number;
  date: string;
  time: string;
  type: 'Geral' | 'Incremental';
  fileName: string;
  summary: string;
  items: StockItem[];
  totalValue: number;
  totalItems: number;
}

export interface DocumentUpload {
  id: number;
  date: string;
  time: string;
  type: 'Nota Fiscal' | 'Boleto';
  fileName: string;
  userCnpj?: string;
  userFantasia?: string;
}

export interface User {
  id: string; // CNPJ#DN
  cnpj: string;
  razaoSocial: string;
  ie: string;
  nomeFantasia: string;
  dn: string;
  token: string;
  registrationDate: string;
  address: {
    cep: string;
    logradouro: string;
    bairro: string;
    cidade: string;
    estado: string;
    numero: string;
    complemento?: string;
  };
  phones: {
    fixoDDD: string;
    fixo: string;
    celularTecnicoDDD: string;
    celularTecnico: string;
    celularGestorDDD: string;
    celularGestor: string;
  };
  gestorEstoque: {
    nome: string;
    email: string;
  };
  gestorPecas: {
    nome: string;
    email: string;
  };
  montadora: string;
  status: 'pendente' | 'ativo' | 'bloqueado';
  uploadCount: number;
  history: StockHistory[];
  documents: DocumentUpload[];
}

export interface ContactMessage {
  id: number;
  nome: string;
  email: string;
  whatsapp: string;
  message: string;
  read: boolean;
  replied: boolean;
  date: string;
}
