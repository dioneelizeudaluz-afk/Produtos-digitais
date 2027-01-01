import CheckoutButton from './CheckoutButton';

export default function OfferBlock() {
  return (
    <section id="oferta" className="section offer-section">
      <div className="container">
        <div className="offer-card promo-card">
          <span className="offer-ribbon promo-ribbon">DESCONTO ESPECIAL SÓ HOJE!</span>
          <h3 className="offer-title">10 Álbuns de Memórias do Bebé</h3>
          <div className="offer-price-row">
            <span className="offer-price-old">4,97 €</span>
            <span className="offer-price">1,99 €</span>
          </div>
          <p className="offer-note">Pagamento único. Sem mensalidades.</p>
          <p className="offer-subtitle">
            Aproveite esta oportunidade para guardar as memórias mais preciosas do seu bebé.
          </p>
          <CheckoutButton size="lg" full>QUERO OS MEUS 10 ÁLBUNS</CheckoutButton>
        </div>
      </div>
    </section>
  );
}
