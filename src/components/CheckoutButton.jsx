const CHECKOUT_URL = 'https://checkout.escalepay.com/4489924';

export default function CheckoutButton({ children, size = 'md', full = false }) {
  const sizeClass = size === 'lg' ? 'btn-lg' : size === 'sm' ? 'btn-sm' : 'btn-md';
  return (
    <a
      href={CHECKOUT_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-buy ${sizeClass} ${full ? 'btn-full' : ''}`}
    >
      {children}
    </a>
  );
}

export { CHECKOUT_URL };
