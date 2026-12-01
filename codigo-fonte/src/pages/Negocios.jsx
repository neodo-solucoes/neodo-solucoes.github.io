import Hero from '../components/Hero.jsx';
import Section from '../components/Section.jsx';
import Grid from '../components/Grid.jsx';
import PhotoCard from '../components/PhotoCard.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Button from '../components/Button.jsx';
import { img } from '../config/imagens.js';
import { site } from '../config/site.js';

// Um card por serviço (os mesmos serviços da janela da Home). Para trocar a foto de um card, troque img.xxx.
const solucoes = [
  [img.heroNegocios, 'message', 'Automação de atendimento em canais digitais', 'Atendimento automático no WhatsApp e no site, com passagem para a equipe quando preciso.'],
  [img.areaNegocios, 'refresh', 'Automação de rotinas administrativas e operacionais', 'Tarefas repetitivas feitas automaticamente, sem digitação nem retrabalho.'],
  [img.contatoNotebook, 'network', 'Integração entre sistemas e plataformas utilizados pela empresa', 'Sistemas, planilhas e plataformas trocando dados entre si.'],
  [img.areaNegocios, 'layers', 'Automação de fluxos de trabalho e processos internos', 'Etapas de aprovação, cadastro e comunicação organizadas e automatizadas.'],
  [img.featNegocios, 'code', 'Sistemas sob medida para apoiar a operação do negócio', 'Sistemas web e aplicativos feitos para o processo da sua empresa.'],
  [img.segNegocios, 'shield', 'Monitoramento, câmeras e alertas de segurança', 'Câmeras e sensores com acesso remoto e alertas no celular.'],
];

export default function Negocios() {
  return (
    <>
      <Hero image={img.heroNegocios}
        title={<>Tecnologia sob medida para o seu <span className="destaque">negócio.</span></>}
        text="Software, integrações, inteligência artificial e infraestrutura para escritórios, comércios e serviços.">
        <Button href={site.whatsapp} icon="whatsapp" arrow={false}>Falar pelo WhatsApp</Button>
        <Button href="#solucoes" variant="contorno">Ver soluções</Button>
      </Hero>
      <Section id="solucoes" title="Soluções">
        <Grid>{solucoes.map(([image, icon, title, text], i) => <PhotoCard key={title} index={i} image={image} icon={icon} title={title} text={text} to="/contato" />)}</Grid>
      </Section>
      <CtaBand title={<>Coloque a tecnologia para<br />trabalhar pelo seu <span className="destaque">negócio.</span></>} label="Falar pelo WhatsApp" href={site.whatsapp} />
    </>
  );
}
