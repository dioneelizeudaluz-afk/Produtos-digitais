import CheckoutButton from './CheckoutButton';

export default function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="container">
        <h2 className="final-title">
          AS MEMÓRIAS DO SEU BEBÉ MERECEM UM <span className="yellow">LUGAR ESPECIAL.</span>
        </h2>
        <p className="final-sub">
          Não deixe que as primeiras fotografias fiquem esquecidas no telemóvel. Dê-lhes um lugar especial — num álbum feito por si, para guardar para sempre.
        </p>
        <p className="promo-line">Hoje por apenas <strong>1,99 €!</strong></p>
        <CheckoutButton size="lg">QUERO OS MEUS 10 ÁLBUNS</CheckoutButton>
      </div>
    </section>
  );
}
