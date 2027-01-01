import CheckoutButton from './CheckoutButton';

export default function OfferBlock() {
  return (
    <section id="oferta" className="section offer-section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Oferta especial</span>
          <h2 className="section-title">GARANTA JÁ OS SEUS <span className="yellow">10 ÁLBUNS</span></h2>
        </div>
        <div className="offer-card promo-card">
          <span className="offer-ribbon promo-ribbon">DESCONTO ESPECIAL SÓ HOJE!</span>
          <h3 className="offer-title">10 Álbuns de Memórias do Bebé</h3>
          <div className="offer-price-row">
            <span className="offer-price-old">4,97 €</span>
            <span className="offer-price">1,99 €</span>
          </div>
          <p className="promo-line">Aproveite hoje por apenas <strong>1,99 €!</strong></p>
          <p className="offer-note">Pagamento único. Sem mensalidades.</p>
          <ul className="offer-list">
            <li><span className="check">✓</span> 10 modelos de álbuns de bebé</li>
            <li><span className="check">✓</span> Preparados para impressão</li>
            <li><span className="check">✓</span> Espaços para fotografias</li>
            <li><span className="check">✓</span> Paga uma única vez, para sempre</li>
          </ul>
          <CheckoutButton size="lg" full>QUERO OS MEUS 10 ÁLBUNS</CheckoutButton>
        </div>
      </div>
    </section>
  );
}
