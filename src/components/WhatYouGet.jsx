const ITEMS = [
  { icon: '📚', title: '10 modelos exclusivos', desc: 'Dez capas diferentes, cada uma com o seu tema e estilo.' },
  { icon: '🖼️', title: 'Espaços para fotografias', desc: 'Páginas para colar as fotografias e registar cada momento.' },
  { icon: '🖨️', title: 'Prontos a imprimir', desc: 'Ficheiros digitais preparados para imprimir em casa ou numa gráfica.' },
  { icon: '📖', title: 'Monte o seu livro', desc: 'Imprima, preencha e crie o seu próprio álbum de recordações.' }
];

export default function WhatYouGet() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">O que vai receber</span>
          <h2 className="section-title">TUDO O QUE PRECISA PARA <span className="green">GUARDAR AS MEMÓRIAS</span></h2>
        </div>
        <div className="get-grid">
          {ITEMS.map((item, i) => (
            <div key={i} className="get-card">
              <div className="get-icon">{item.icon}</div>
              <h3 className="get-title">{item.title}</h3>
              <p className="get-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
