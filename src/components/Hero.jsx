import CheckoutButton from './CheckoutButton';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-single">
          <p className="hero-badge">🔥 DESCONTO ESPECIAL SÓ HOJE!</p>
          <h1 className="hero-title">
            10 ÁLBUNS DE <span className="hl-yellow">MEMÓRIAS</span> <span className="hl-pink">DO BEBÉ</span>
          </h1>
          <p className="hero-subtitle">
            Os primeiros momentos passam depressa. Guarde cada sorriso, descoberta e conquista em álbuns especiais que poderá recordar para sempre.
          </p>
          <div className="hero-visual">
            <img
              src="/images/albuns-bebe-capa.jpg"
              alt="10 Álbuns de Memórias do Bebé"
              width="1536"
              height="1024"
              loading="eager"
              decoding="sync"
              fetchpriority="high"
            />
          </div>
          <div className="hero-price-pill promo">
            <span className="price-old">4,97 €</span>
            <span className="price">1,99 €</span>
            <span className="note">Pagamento único</span>
          </div>
          <p className="promo-line">Aproveite hoje por apenas <strong>1,99 €!</strong></p>
          <div>
            <CheckoutButton size="lg">QUERO OS MEUS 10 ÁLBUNS</CheckoutButton>
          </div>
        </div>
      </div>
    </section>
  );
}
