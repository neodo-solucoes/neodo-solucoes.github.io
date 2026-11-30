import { img } from '../config/imagens.js';

// Conteúdo reaproveitado em mais de uma página.
export const segmentos = [
  { image: img.segIndustria, title: 'Indústria', text: 'Automação industrial, gestão de dados, laudos técnicos e adequação às Normas Regulamentadoras (NRs).', icon: 'factory', to: '/industria' },
  { image: img.segNegocios, title: 'Negócios', text: 'Automação de atendimento, integração de sistemas e otimização de processos e rotinas.', icon: 'briefcase', to: '/negocios' },
  { image: img.segResidencial, title: 'Residencial', text: 'Automação residencial, controle inteligente de ambientes e soluções de segurança.', icon: 'home', to: '/residencial' },
];
