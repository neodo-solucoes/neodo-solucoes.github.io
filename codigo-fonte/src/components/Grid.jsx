// Grade responsiva. min: largura mínima de cada coluna (px).
export default function Grid({ min = 300, gap = 22, className = '', children }) {
  return <div className={`grade ${className}`.trim()} style={{ '--min': `${min}px`, '--gap': `${gap}px` }}>{children}</div>;
}
