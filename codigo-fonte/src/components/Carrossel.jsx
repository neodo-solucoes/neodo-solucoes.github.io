import { useRef, useState } from 'react';
import Icon from './Icon.jsx';
import Button from './Button.jsx';

// Seção em carrossel, de ponta a ponta como a capa do site. A foto da área em destaque
// cobre a seção inteira; à direita, duas miniaturas: a área que está em destaque e a próxima.
// itens: [{ title, text, image: { src, alt, posicao }, servicos: [] }]
export default function Carrossel({ id, title, description, itens }) {
  const [atual, setAtual] = useState(0);
  const janela = useRef(null);
  const total = itens.length;
  const ativo = itens[atual];
  const seguinte = (atual + 1) % total;

  const proximo = () => setAtual((a) => (a + 1) % total);
  const anterior = () => setAtual((a) => (a - 1 + total) % total);

  return (
    <section className="carrossel" id={id} aria-labelledby={`${id}-titulo`} aria-roledescription="carrossel">
      <div className="carrossel__fundos" aria-hidden="true">
        {itens.map((item, i) => (
          <div key={item.title} className={`carrossel__fundo ${i === atual ? 'carrossel__fundo--ativo' : ''}`}
            style={{ backgroundImage: `url(${item.image.src})`, backgroundPosition: item.image.posicao || 'center' }} />
        ))}
      </div>

      <div className="container carrossel__container">
        <div className="secao__topo carrossel__topo">
          <div>
            <div className="barra" />
            <h2 id={`${id}-titulo`} className="secao__titulo">{title}</h2>
          </div>
          {description && <p className="secao__descricao">{description}</p>}
        </div>

        <div className="carrossel__palco">
          <div className="carrossel__conteudo" key={ativo.title} aria-live="polite">
            <h3 className="carrossel__nome">{ativo.title}</h3>
            <p className="carrossel__texto">{ativo.text}</p>
            <Button type="button" className="carrossel__botao" onClick={() => janela.current?.showModal()}>Ver serviços</Button>
          </div>

          <div className="carrossel__miniaturas" key={`m-${atual}`}>
            {[atual, seguinte].map((i, pos) => (
              <button key={itens[i].title} type="button" className={`carrossel__mini ${pos === 0 ? 'carrossel__mini--ativa' : ''}`}
                style={{ backgroundImage: `url(${itens[i].image.src})`, backgroundPosition: itens[i].image.posicao || 'center' }}
                onClick={pos === 0 ? undefined : proximo} aria-current={pos === 0 ? 'true' : undefined}
                aria-label={pos === 0 ? `${itens[i].title} (em destaque)` : `Ver ${itens[i].title}`}>
                <span className="carrossel__rotulo">{itens[i].title}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="carrossel__controles">
          <button type="button" className="carrossel__seta carrossel__seta--anterior" onClick={anterior} aria-label="Área anterior"><Icon name="arrow" size={20} strokeWidth={2.2} /></button>
          <button type="button" className="carrossel__seta" onClick={proximo} aria-label="Próxima área"><Icon name="arrow" size={20} strokeWidth={2.2} /></button>
          <span className="carrossel__contador">{atual + 1} / {total}</span>
        </div>
      </div>

      <dialog ref={janela} className="servicos" aria-label={`Serviços de ${ativo.title}`}
        onClick={(e) => { if (e.target === e.currentTarget) janela.current?.close(); }}>
        <div className="servicos__caixa">
          <div className="servicos__topo">
            <h3 className="servicos__titulo">{ativo.title}</h3>
            <button type="button" className="servicos__fechar" onClick={() => janela.current?.close()} aria-label="Fechar">×</button>
          </div>
          <ul className="servicos__lista">
            {ativo.servicos.map((s) => <li key={s}><Icon name="check" size={18} strokeWidth={2.4} />{s}</li>)}
          </ul>
          <div className="servicos__acoes"><Button to="/contato">Solicitar proposta</Button></div>
        </div>
      </dialog>
    </section>
  );
}
