const ITEMS = [
  { icon: '📚', title: '10 álbuns diferentes', desc: 'Dez variedades de álbuns de bebé, cada uma com o seu estilo próprio.' },
  { icon: '🖨️', title: 'Prontos para imprimir', desc: 'Modelos preparados para impressão, simples de usar em casa ou numa gráfica.' },
  { icon: '🖼️', title: 'Espaços para fotografias', desc: 'Páginas pensadas para receber as fotografias e legendas dos momentos especiais.' },
  { icon: '📖', title: 'Livros de recordações', desc: 'Monte os seus próprios livros e guarde as memórias do crescimento do seu bebé.' }
];

export default function WhatYouGet() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">O que vai receber</span>
          <h2 className="section-title">TUDO O QUE PRECISA PARA COMEÇAR A <span className="green">GUARDAR MEMÓRIAS</span></h2>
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
