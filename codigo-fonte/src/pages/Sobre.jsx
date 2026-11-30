import Hero from '../components/Hero.jsx';
import Section from '../components/Section.jsx';
import Grid from '../components/Grid.jsx';
import PhotoCard from '../components/PhotoCard.jsx';
import Faq from '../components/Faq.jsx';
import Button from '../components/Button.jsx';
import { img } from '../config/imagens.js';

const diferenciais = [
  ['network', 'Visão integrada', 'Atuação multidisciplinar, da infraestrutura ao software e à inteligência artificial.', 'difVisao'],
  ['sliders', 'Solução sob medida', 'Projetos personalizados, alinhados aos objetivos e à realidade de cada cliente.', 'difSobMedida'],
  ['cpu', 'Tecnologia atual', 'Uso de tecnologias consolidadas e emergentes, com foco em confiabilidade e escalabilidade.', 'difTecnologia'],
  ['chartup', 'Foco em resultado', 'Soluções que aumentam a eficiência, a segurança, a produtividade e o valor do negócio.', 'difResultado'],
];

export default function Sobre() {
  return (
    <>
      <Hero image={img.heroSobre}
        title="Quem somos"
        text="A NEODO Soluções Inteligentes é uma empresa de engenharia e tecnologia focada em transformar desafios complexos em soluções concretas.">
        <Button href="/#competencias">Conheça nossas soluções</Button>
        <Button to="/contato" variant="contorno">Entrar em contato</Button>
      </Hero>
      <Section id="diferenciais" title="Diferenciais" description="O que nos torna um parceiro estratégico em engenharia e tecnologia.">
        <Grid min={250} gap={18}>{diferenciais.map(([icon, title, text, foto], i) => <PhotoCard key={title} index={i} icon={icon} title={title} text={text} image={img[foto]} />)}</Grid>
      </Section>
      <Section id="perguntas" title="Perguntas frequentes" description="Tire suas principais dúvidas sobre a NEODO, nossa atuação e forma de trabalho.">
        <Faq items={[
          ['O que a NEODO faz?', 'Desenvolvemos soluções de engenharia e tecnologia que unem elétrica, eletrônica, automação, software e inteligência artificial, do diagnóstico ao suporte depois da entrega.'],
          ['Em quais setores a NEODO atua?', 'Indústria, residências e negócios, como escritórios, comércios e serviços.'],
          ['A NEODO desenvolve soluções personalizadas?', 'Sim. Cada solução é projetada a partir do problema e dos objetivos do cliente.'],
          ['Como funciona o processo de um projeto?', 'Diagnóstico, projeto, execução e evolução contínua. Escopo e prazos são definidos com o cliente antes do início da execução.'],
          ['A NEODO oferece suporte após a implantação?', 'Sim. Acompanhamos a solução, fazemos a manutenção e a evoluímos conforme novas necessidades.'],
        ]} />
      </Section>
    </>
  );
}
