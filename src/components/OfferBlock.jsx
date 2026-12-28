import CheckoutButton from './CheckoutButton';

export default function OfferBlock() {
  return (
    <section id="oferta" className="section offer-section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Oferta especial</span>
          <h2 className="section-title">GARANTA JÁ OS SEUS <span className="yellow">10 ÁLBUNS</span></h2>
        </div>
        <div className="offer-card">
          <span className="offer-ribbon">Oferta de hoje</span>
          <h3 className="offer-title">10 Álbuns de Memórias do Bebé</h3>
          <div className="offer-price-row">
            <span className="offer-price">4,97 €</span>
          </div>
          <p className="offer-note">Pagamento único. Sem mensalidades.</p>
          <ul className="offer-list">
            <li><span className="check">✓</span> 10 modelos de álbuns de bebé</li>
            <li><span className="check">✓</span> Preparados para impressão</li>
            <li><span className="check">✓</span> Espaços para fotografias</li>
            <li><span className="check">✓</span> Paga uma única vez, para sempre</li>
          </ul>
          <CheckoutButton size="lg" full>QUERO GARANTIR OS MEUS ÁLBUNS</CheckoutButton>
        </div>
      </div>
    </section>
  );
}
