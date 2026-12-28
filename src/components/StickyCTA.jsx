import CheckoutButton from './CheckoutButton';

export default function StickyCTA() {
  return (
    <div className="sticky-cta">
      <div className="sticky-info">
        <p className="sticky-label">Oferta</p>
        <p className="sticky-price">4,97 €</p>
      </div>
      <CheckoutButton size="sm">QUERO AGORA</CheckoutButton>
    </div>
  );
}
