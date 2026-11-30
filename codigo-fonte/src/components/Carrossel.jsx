import { useRef, useState } from 'react';
import Icon from './Icon.jsx';
import Button from './Button.jsx';

// Carrossel das áreas de atuação. A área em destaque ocupa o fundo; as próximas aparecem
// como miniaturas à direita. "Ver serviços" abre a lista de serviços da área em destaque.
// itens: [{ title, text, image: { src, alt }, servicos: [] }]
export default function Carrossel({ itens }) {
  // A ordem gira como no modelo original: o item na posição 2 é o que está em destaque.
  const [ordem, setOrdem] = useState(() => {
    const idx = itens.map((_, i) => i);
    return [idx[idx.length - 1], ...idx.slice(0, -1)];
  });
  const janela = useRef(null);
  const ativo = itens[ordem[1]];

  const proximo = () => setOrdem((o) => [...o.slice(1), o[0]]);
  const anterior = () => setOrdem((o) => [o[o.length - 1], ...o.slice(0, -1)]);

  return (
    <div className="carrossel" role="region" aria-roledescription="carrossel" aria-label="Áreas de atuação">
      <div className="carrossel__trilho">
        {ordem.map((i, pos) => {
          const item = itens[i];
          return (
            <div key={item.title} className="carrossel__item" style={{ backgroundImage: `url(${item.image.src})` }}
              role={pos === 1 ? 'group' : undefined} aria-hidden={pos === 1 ? undefined : true}
              aria-label={pos === 1 ? `${item.title}, ${i + 1} de ${itens.length}` : undefined}>
              <div className="carrossel__conteudo">
                <h3 className="carrossel__nome">{item.title}</h3>
                <p className="carrossel__texto">{item.text}</p>
                <Button type="button" className="carrossel__botao" onClick={() => janela.current?.showModal()} tabIndex={pos === 1 ? 0 : -1}>Ver serviços</Button>
              </div>
              {pos > 1 && <span className="carrossel__rotulo">{item.title}</span>}
            </div>
          );
        })}
      </div>

      <div className="carrossel__controles">
        <button type="button" className="carrossel__seta carrossel__seta--anterior" onClick={anterior} aria-label="Área anterior"><Icon name="arrow" size={20} strokeWidth={2.2} /></button>
        <button type="button" className="carrossel__seta" onClick={proximo} aria-label="Próxima área"><Icon name="arrow" size={20} strokeWidth={2.2} /></button>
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
    </div>
  );
}
