import CheckoutButton from './CheckoutButton';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <p className="hero-badge">✨ Oferta de hoje · 4,97 €</p>
            <h1 className="hero-title">
              10 ÁLBUNS DE <span className="hl-yellow">MEMÓRIAS</span> <span className="hl-pink">DO BEBÉ</span>
            </h1>
            <p className="hero-subtitle">
              Os primeiros momentos passam depressa. Guarde cada sorriso, descoberta e conquista em álbuns especiais que poderá recordar para sempre.
            </p>
            <div className="hero-price-pill">
              <span className="price">4,97 €</span>
              <span className="note">Pagamento único</span>
            </div>
            <div>
              <CheckoutButton size="lg">QUERO OS MEUS 10 ÁLBUNS</CheckoutButton>
            </div>
          </div>
          <div className="hero-visual">
            <img
              src="https://images.unsplash.com/photo-1544126592-807ade215a0b?q=80&w=1200&auto=format&fit=crop"
              alt="Bebé sorridente"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
