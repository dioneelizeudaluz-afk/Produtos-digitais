import CheckoutButton from './CheckoutButton';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-single">
          <p className="hero-badge">🔥 DESCONTO ESPECIAL SÓ HOJE!</p>
          <h1 className="hero-title">
            As primeiras memórias do seu bebé merecem um <span className="hl-yellow">lugar especial.</span>
          </h1>
          <p className="hero-subtitle">
            10 modelos exclusivos de álbuns para guardar os momentos mais importantes do seu bebé — prontos a imprimir e a montar em casa.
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
          <div>
            <CheckoutButton size="lg">QUERO OS MEUS 10 ÁLBUNS</CheckoutButton>
          </div>
        </div>
      </div>
    </section>
  );
}
