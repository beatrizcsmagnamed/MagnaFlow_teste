export type MaintenanceStatus = 'entrada' | 'avaliacao' | 'aprovação' | 'manutencao' | 'revisao' | 'aguardando_coleta' | 'finalizado';

export interface Equipment {
  id: string;
  name: string;
  NS: string;
  category: 'fleximag' | 'oxymag' | 'ventmeter' | 'digivent';
  lastMaintenance: Date;
  status: 'em_dia' | 'em_manutencao' | 'precisa_manutencao';
  maintenanceStep?: MaintenanceStatus;
  rating?: number;
  comment?: string;
  image?: string;
}

export interface CatalogProduct {
  id: string;
  name: string;
  category: 'fleximag' | 'oxymag' | 'ventmeter' | 'digivent';
  description: string;
  image: string;
}

const now = new Date();
const oneYearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());

export const equipments: Equipment[] = [
  { id: '1', name: 'Fleximag Plus', NS: '2548', category: 'fleximag', lastMaintenance: new Date(2025, 8, 15), status: 'em_dia' },
  { id: '2', name: 'Oxymag Max', NS: '2549', category: 'oxymag', lastMaintenance: new Date(2025, 10, 1), status: 'em_dia' },
  { id: '3', name: 'Ventmeter', NS: '2550', category: 'ventmeter', lastMaintenance: new Date(2025, 6, 20), status: 'em_dia' },

  { id: '4', name: 'Fleximag Max', NS: '2551', category: 'fleximag', lastMaintenance: new Date(2025, 2, 10), status: 'em_manutencao', maintenanceStep: 'manutencao' },
  { id: '5', name: 'Oxymag Agile', NS: '2552', category: 'oxymag', lastMaintenance: new Date(2025, 4, 5), status: 'em_manutencao', maintenanceStep: 'avaliacao' },
  { id: '6', name: 'Ventmeter', NS: '2553', category: 'ventmeter', lastMaintenance: new Date(2025, 1, 18), status: 'em_manutencao', maintenanceStep: 'aguardando_coleta' },

  { id: '7', name: 'Fleximag Plus', NS: '2554', category: 'fleximag', lastMaintenance: new Date(2024, 6, 1), status: 'precisa_manutencao' },
  { id: '8', name: 'Oxymag Max', NS: '2555', category: 'oxymag', lastMaintenance: new Date(2024, 9, 12), status: 'precisa_manutencao' },
  { id: '9', name: 'Ventmeter', NS: '2556', category: 'ventmeter', lastMaintenance: new Date(2024, 3, 25), status: 'precisa_manutencao' },
];

export const finishedEquipments: (Equipment & { rating: number })[] = [
  { id: '10', name: 'Fleximag Max', NS: '2558', category: 'fleximag', lastMaintenance: new Date(2026, 2, 10), status: 'em_dia', rating: 5 },
  { id: '11', name: 'Oxymag Agile', NS: '2559', category: 'oxymag', lastMaintenance: new Date(2026, 2, 5), status: 'em_dia', rating: 4 },
  { id: '12', name: 'Ventmeter', NS: '2557', category: 'ventmeter', lastMaintenance: new Date(2026, 1, 28), status: 'em_dia', rating: 3 },
];

// src/data/mockData.ts

export interface CatalogProduct {
  id: string;
  name: string;
  category: 'fleximag' | 'oxymag' | 'ventmeter' | 'digivent';
  description: string;
  image: string;
  link: string;
}

export const catalogProducts: CatalogProduct[] = [
  {
    id: 'c1',
    name: 'Fleximag Plus',
    category: 'fleximag',
    description: 'Ventilador pulmonar de alta performance com modos avançados, monitoramento em tempo real e interface touchscreen. Indicado para uso neonatal, pediátrico e adulto.',
    image: '/Fleximag_Plus.png',
    link: 'https://www.inovacoesmagnamed.com.br/fleximagplus',
  },
  {
    id: 'c2',
    name: 'Fleximag Max',
    category: 'fleximag',
    description: 'Ventilador pulmonar de alta performance com modos ventilatórios avançados, monitoramento contínuo e interface touchscreen. Indicado para uso neonatal, pediátrico e adulto.',
    image: '/Fleximag_Max.png',
    link: 'https://www.inovacoesmagnamed.com.br/fleximag',
  },
  {
    id: 'c3',
    name: 'Fleximag 300',
    category: 'fleximag',
    description: 'Ventilador pulmonar com modos essenciais, monitoramento contínuo e interface intuitiva. Indicado para uso neonatal, pediátrico e adulto.',
    image: '/Fleximag_300.png',
    link: 'https://www.magnaflow.com.br/produtos/fleximag-300',
  },
  {
    id: 'c4',
    name: 'Fleximag 500',
    category: 'fleximag',
    description: 'Ventilador pulmonar com modos ventilatórios intermediários, monitoramento contínuo e interface intuitiva. Indicado para uso neonatal, pediátrico e adulto.',
    image: '/Fleximag_500.png',
    link: 'https://www.magnaflow.com.br/produtos/fleximag-500',
  },
  {
    id: 'c5',
    name: 'Fleximag 700',
    category: 'fleximag',
    description: 'Ventilador pulmonar com modos avançados, monitoramento em tempo real e alta precisão no suporte respiratório. Indicado para uso neonatal, pediátrico e adulto.',
    image: '/Fleximag_700.png',
    link: 'https://www.magnaflow.com.br/produtos/fleximag-700',
  },
  {
    id: 'c6',
    name: 'Oxymag',
    category: 'oxymag',
    description: 'Ventilador pulmonar portátil para suporte respiratório em situações de transporte e emergência, com operação simples e eficiente.',
    image: '/Oxymag.png',
    link: 'https://www.inovacoesmagnamed.com.br/oxymag',
  },
  {
    id: 'c7',
    name: 'Oxymag Agile',
    category: 'oxymag',
    description: 'Ventilador pulmonar portátil com design leve e ágil, ideal para transporte intra-hospitalar e atendimento emergencial.',
    image: '/Oxymag_Agile.png',
    link: 'https://www.inovacoesmagnamed.com.br/oxymag-agile',
  },
  {
    id: 'c8',
    name: 'Oxymag Max',
    category: 'oxymag',
    description: 'Ventilador portátil de alto desempenho, com maior precisão e confiabilidade para suporte respiratório em transporte e emergência.',
    image: '/Oxymag_Max.png',
    link: 'https://www.inovacoesmagnamed.com.br/oxymag-max',
  },
  {
    id: 'c9',
    name: 'VentMeter',
    category: 'ventmeter',
    description: 'Monitor respiratório para medição e análise de parâmetros ventilatórios, garantindo controle e segurança no suporte respiratório.',
    image: '/Ventmeter.jpg',
    link: 'https://www.inovacoesmagnamed.com.br/ventmeter',
  },
  {
    id: 'c10',
    name: 'Digivent',
    category: 'digivent',
    description: 'Sistema digital avançado para monitoramento e gerenciamento de ventilação, oferecendo precisão e controle em tempo real.',
    image: '/Digivent.png',
    link: 'https://www.magnaflow.com.br/produtos/oxymag-vet',
  },
];
export const maintenanceSteps: { key: MaintenanceStatus; label: string }[] = [
  { key: 'entrada', label: 'Aguardando entrada' },
  { key: 'avaliacao', label: 'Avaliação' },
  { key: 'aprovação', label: 'Aguardando aprovação do cliente' },
  { key: 'manutencao', label: 'Manutenção' },
  { key: 'revisao', label: 'Teste de Qualidade' },
  { key: 'aguardando_coleta', label: 'Aguardando Coleta' },
  { key: 'finalizado', label: 'Finalizado' },
];


