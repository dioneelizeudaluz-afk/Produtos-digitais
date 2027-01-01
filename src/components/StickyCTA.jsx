import CheckoutButton from './CheckoutButton';

export default function StickyCTA() {
  return (
    <div className="sticky-cta">
      <div className="sticky-info">
        <p className="sticky-label">Oferta só hoje</p>
        <p className="sticky-price">
          <span className="sticky-old">4,97 €</span> 1,99 €
        </p>
      </div>
      <CheckoutButton size="sm">QUERO AGORA</CheckoutButton>
    </div>
  );
}