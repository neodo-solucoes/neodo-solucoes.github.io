import Hero from '../components/Hero.jsx';
import Section from '../components/Section.jsx';
import Grid from '../components/Grid.jsx';
import PhotoCard from '../components/PhotoCard.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Button from '../components/Button.jsx';
import { img } from '../config/imagens.js';

// Um card por serviço das áreas Engenharia, Automação industrial e Segurança e adequação
// (os mesmos serviços das janelas da Home). Para trocar a foto de um card, troque img.xxx.
const solucoes = [
  // Engenharia
  [img.areaEngenharia, 'layers', 'Projetos em engenharia eletrotécnica', 'Estudos, dimensionamento e projetos elétricos para indústrias e instalações de grande porte.'],
  [img.indIntegracao, 'zap', 'Projetos de instalações elétricas', 'Projetos de força, iluminação e distribuição, com segurança e conformidade com as normas.'],
  [img.indRetrofit, 'gear', 'Instalação, reforma e manutenção elétrica', 'Execução, modernização e manutenção de instalações elétricas industriais.'],
  [img.exPaineis, 'box', 'Montagem e adequação de quadros elétricos', 'Montagem de quadros novos e adequação dos existentes, organizados e identificados.'],
  [img.indAtivos, 'network', 'Soluções técnicas em infraestrutura elétrica', 'Diagnóstico e soluções para a infraestrutura elétrica da planta.'],
  // Automação industrial
  [img.indAutomacao, 'code', 'Programação de CLPs', 'Lógicas de controle para máquinas e processos, do zero ou a partir de sistemas existentes.'],
  [img.indDashboards, 'bars', 'IHMs e sistemas supervisórios (SCADA)', 'Telas de operação e supervisão para acompanhar e comandar a produção.'],
  [img.indIntegracao, 'sliders', 'Projeto e montagem de painéis de automação', 'Painéis de comando e automação projetados e montados sob medida.'],
  [img.difTecnologia, 'cpu', 'Desenvolvimento de hardware, firmware e eletrônica embarcada', 'Placas, firmware e dispositivos eletrônicos para controle e aquisição de dados.'],
  [img.indIot, 'radio', 'Integração de sensores, máquinas e equipamentos', 'Conexão entre sensores, máquinas e sistemas para a operação trabalhar em conjunto.'],
  [img.indAnalise, 'chartup', 'Aquisição, gerenciamento e monitoramento de dados', 'Coleta, organização e acompanhamento dos dados da operação.'],
  [img.indRetrofit, 'refresh', 'Retrofit e modernização de máquinas', 'Modernização de máquinas e sistemas, com ganho de desempenho, segurança e vida útil.'],
  [img.areaIndustrial, 'arm', 'Controle e otimização de processos', 'Ajustes de controle que aumentam a produtividade e reduzem perdas.'],
  [img.indLinha, 'search', 'Rastreabilidade da produção', 'Registro e histórico de cada etapa do processo produtivo.'],
  [img.indAtivos, 'scan', 'Monitoramento remoto e medição de grandezas', 'Medição de energia, temperatura, vibração e outras grandezas, com acesso a distância.'],
  [img.indDashboards, 'bars', 'Painéis com indicadores em tempo real', 'Indicadores de produção e desempenho atualizados em tempo real.'],
  [img.indIot, 'network', 'Conectividade industrial e IoT', 'Equipamentos conectados e dados da operação disponíveis onde forem necessários.'],
  // Segurança e adequação
  [img.areaSeguranca, 'file', 'Laudos técnicos de instalações, máquinas e equipamentos', 'Inspeções e laudos que documentam as condições de segurança da operação.'],
  [img.exPaineis, 'zap', 'Adequação à NR-10: prontuário, diagramas e sinalização', 'Documentação, diagramas e sinalização das instalações elétricas conforme a NR-10.'],
  [img.areaIndustrial, 'gear', 'Avaliação e adequação de máquinas e equipamentos à NR-12', 'Avaliação de riscos e adequação de máquinas e equipamentos à NR-12.'],
  [img.areaSeguranca, 'shield', 'Avaliação e adequação de atividades em altura à NR-35', 'Avaliação e adequação das atividades em altura conforme a NR-35.'],
  [img.areaSeguranca, 'check', 'Auditorias internas de segurança do trabalho', 'Verificação da conformidade com as normas e plano de ação para os pontos encontrados.'],
  [img.areaSeguranca, 'headset', 'Treinamentos e capacitação profissional em segurança do trabalho', 'Treinamentos de NR-10, NR-12 e NR-35 para as equipes.'],
];

export default function Industria() {
  return (
    <>
      <Hero image={img.heroIndustria}
        title={<>Automação e tecnologia para a sua <span className="destaque">indústria.</span></>}
        text="Mais produtividade, mais controle e decisões orientadas por dados.">
        <Button to="/contato">Solicitar proposta</Button>
        <Button href="#solucoes" variant="contorno">Ver soluções industriais</Button>
      </Hero>
      <Section id="solucoes" title="Soluções">
        <Grid>{solucoes.map(([image, icon, title, text], i) => <PhotoCard key={title} index={i} image={image} icon={icon} title={title} text={text} to="/contato" />)}</Grid>
      </Section>
      <CtaBand title={<>Modernize a sua indústria<br />com a <span className="destaque">NEODO.</span></>} />
    </>
  );
}
