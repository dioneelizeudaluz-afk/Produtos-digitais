import { useEffect, useState } from 'react';

const NAMES = [
  'Carlos Martins',
  'Ana Rodrigues',
  'João Silva',
  'Maria Fernandes',
  'Pedro Costa',
  'Sofia Almeida',
  'Ricardo Pereira',
  'Beatriz Santos',
  'Tiago Oliveira',
  'Catarina Lopes',
  'Miguel Carvalho',
  'Inês Sousa',
  'Rui Mendes',
  'Patrícia Gomes',
  'André Ribeiro'
];

const INTERVAL = 13000;
const VISIBLE_TIME = 6000;

export default function SocialProofToast() {
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let hideTimeout;

    const show = () => {
      setIndex((prev) => (prev + 1) % NAMES.length);
      setVisible(true);
      hideTimeout = setTimeout(() => setVisible(false), VISIBLE_TIME);
    };

    const firstTimeout = setTimeout(show, 4000);
    const intervalId = setInterval(show, INTERVAL);

    return () => {
      clearTimeout(firstTimeout);
      clearTimeout(hideTimeout);
      clearInterval(intervalId);
    };
  }, []);

  const name = NAMES[index];

  return (
    <div
      className={`social-toast ${visible ? 'show' : ''}`}
      role="status"
      aria-live="polite"
    >
      <div className="social-toast-icon">✓</div>
      <div className="social-toast-text">
        <strong>{name}</strong> acabou de comprar
        <span>10 Álbuns de Memórias do Bebé</span>
      </div>
    </div>
  );
}
