import { useState } from 'react';

const FAQS = [
  { q: 'O que está incluído na compra?', a: 'Recebe um conjunto de 10 álbuns de memórias do bebé, com estilos diferentes, prontos para imprimir e preencher com as fotografias do seu bebé.' },
  { q: 'Quantos modelos de álbuns vou receber?', a: 'Recebe 10 modelos diferentes, cada um com o seu próprio tema e estilo.' },
  { q: 'Os álbuns estão preparados para impressão?', a: 'Sim. Os modelos foram preparados para serem impressos, em casa ou numa gráfica.' },
  { q: 'Posso colocar as minhas próprias fotografias?', a: 'Sim. Os álbuns têm espaços destinados às fotografias, para que possa colar as suas imagens e criar os seus próprios livros de recordações.' },
  { q: 'Quanto custa o conjunto?', a: 'O conjunto completo custa 4,97 €, em pagamento único, sem mensalidades.' }
];

export default function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Perguntas frequentes</span>
          <h2 className="section-title">DÚVIDAS? TEMOS <span className="pink">RESPOSTAS</span></h2>
        </div>
        <div className="faq-list">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="faq-item">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="faq-q"
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  <span className={`faq-plus ${isOpen ? 'open' : ''}`}>+</span>
                </button>
                <div className={`faq-a ${isOpen ? 'open' : ''}`}>
                  <p>{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
