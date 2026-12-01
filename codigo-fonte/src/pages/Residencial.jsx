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
  [img.areaResidencial, 'home', 'Automação de iluminação, cortinas, portões e equipamentos', 'Acionamento por horário, sensores ou aplicativo, de acordo com a rotina da casa.'],
  [img.heroResidencial, 'message', 'Controle de ambientes por aplicativo e comandos de voz', 'Luzes, climatização e cenas controladas pelo celular ou por assistente de voz.'],
  [img.featResidencial, 'shield', 'Câmeras, sensores e alertas no celular', 'Acompanhe a casa de onde estiver, com alertas quando algo acontecer.'],
  [img.areaResidencial, 'network', 'Integração de dispositivos e sistemas residenciais', 'Dispositivos de marcas diferentes funcionando juntos num só sistema.'],
  [img.heroResidencial, 'zap', 'Instalações e adequações elétricas relacionadas à automação', 'Circuitos e quadros preparados para receber a automação com segurança.'],
];

export default function Residencial() {
  return (
    <>
      <Hero image={img.heroResidencial}
        title={<>Tecnologia e conforto para a sua <span className="destaque">casa.</span></>}
        text="Instalações elétricas, automação, segurança e controle por voz, projetados para a sua rotina.">
        <Button href={site.whatsapp} icon="whatsapp" arrow={false}>Falar pelo WhatsApp</Button>
        <Button href="#solucoes" variant="contorno">Ver soluções</Button>
      </Hero>
      <Section id="solucoes" title="Soluções">
        <Grid>{solucoes.map(([image, icon, title, text], i) => <PhotoCard key={title} index={i} image={image} icon={icon} title={title} text={text} to="/contato" />)}</Grid>
      </Section>
      <CtaBand title={<>Sua casa mais <span className="destaque">segura</span>,<br />confortável e conectada.</>} label="Falar pelo WhatsApp" href={site.whatsapp} />
    </>
  );
}
