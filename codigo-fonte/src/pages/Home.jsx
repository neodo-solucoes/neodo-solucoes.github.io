import Hero from '../components/Hero.jsx';
import Section from '../components/Section.jsx';
import Grid from '../components/Grid.jsx';
import PhotoCard from '../components/PhotoCard.jsx';
import Carrossel from '../components/Carrossel.jsx';
import Steps from '../components/Steps.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Button from '../components/Button.jsx';
import { img } from '../config/imagens.js';
import { segmentos } from './_shared.js';
import { competencias, servicos } from './_servicos.js';

// Foto de fundo de cada área no carrossel.
const fotosAreas = {
  'Engenharia': img.heroSobre,
  'Automação industrial': img.heroIndustria,
  'Segurança e adequação': img.exPaineis,
  'Automação para negócios': img.heroNegocios,
  'Automação residencial': img.heroResidencial,
};

export default function Home() {
  return (
    <>
      <Hero image={img.heroHome}
        title={<>Soluções inteligentes <span className="destaque">para sua necessidade.</span></>}
        text="Engenharia e tecnologia integradas para transformar desafios em soluções eficientes, conectadas e seguras.">
        <Button href="#competencias">Conheça nossas soluções</Button>
        <Button to="/contato" variant="contorno">Falar com a NEODO</Button>
      </Hero>

      <Section id="onde-atuamos" title="Onde atuamos" description="Soluções de engenharia e tecnologia que geram eficiência, segurança e valor em diferentes contextos.">
        <Grid>{segmentos.map((s, i) => <PhotoCard key={s.title} index={i} {...s} />)}</Grid>
      </Section>

      <Section id="competencias" title="Áreas de atuação" description="Engenharia e tecnologia integradas para desenvolver soluções eficientes, seguras e inteligentes.">
        <Carrossel itens={competencias.map(([, title, text]) => ({ title, text, image: fotosAreas[title], servicos: servicos[title] }))} />
      </Section>

      <Section id="como-trabalhamos" title="Como trabalhamos" description="Um processo estruturado, do entendimento da demanda ao suporte contínuo, com foco em resultado para o seu negócio.">
        <Steps items={[
          { icon: 'search', title: 'Diagnóstico', text: 'Entendemos sua demanda, processos e objetivos.' },
          { icon: 'layers', title: 'Projeto', text: 'Desenhamos a melhor solução técnica e tecnológica.' },
          { icon: 'cpu', title: 'Desenvolvimento', text: 'Desenvolvemos hardware, firmware, software e painéis, com testes antes da entrega.' },
          { icon: 'gear', title: 'Implementação', text: 'Instalamos, configuramos, integramos e comissionamos a solução.' },
          { icon: 'headset', title: 'Suporte', text: 'Acompanhamos, mantemos e evoluímos a solução.' },
        ]} />
      </Section>

      <CtaBand title={<>Traga sua demanda.<br />A <span className="destaque">NEODO</span> transforma em solução.</>} />
    </>
  );
}
