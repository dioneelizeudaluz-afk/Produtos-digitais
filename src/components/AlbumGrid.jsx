import CheckoutButton from './CheckoutButton';

const ALBUMS = [
  { title: 'Doce Espera', img: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=500&auto=format&fit=crop', color: '#CFE4F0' },
  { title: 'Primeiro Olhar', img: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=500&auto=format&fit=crop', color: '#F7D9DD' },
  { title: 'Pequenos Passos', img: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=500&auto=format&fit=crop', color: '#F3E9DC' },
  { title: 'Sorriso de Anjo', img: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=500&auto=format&fit=crop', color: '#E6F1F8' },
  { title: 'Boa Noite, Bebé', img: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=500&auto=format&fit=crop', color: '#FBEAEC' },
  { title: 'Primeiro Banho', img: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?q=80&w=500&auto=format&fit=crop', color: '#CFE4F0' },
  { title: 'Família Cresce', img: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=500&auto=format&fit=crop', color: '#F7D9DD' },
  { title: 'Primeiras Papinhas', img: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=500&auto=format&fit=crop', color: '#F3E9DC' },
  { title: 'Brincar e Crescer', img: 'https://images.unsplash.com/photo-1535905557558-afc4877a26fc?q=80&w=500&auto=format&fit=crop', color: '#E6F1F8' },
  { title: 'Para Sempre Nós', img: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=500&auto=format&fit=crop', color: '#FBEAEC' }
];

export default function AlbumGrid() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">10 Modelos Exclusivos</span>
          <h2 className="section-title">10 MODELOS PARA GUARDAR AS <span className="yellow">MEMÓRIAS</span> MAIS ESPECIAIS</h2>
          <p className="section-sub">
            Cada modelo tem um tema e um estilo próprios, pensados para acompanhar diferentes fases do crescimento do seu bebé.
          </p>
        </div>
        <div className="models-grid">
          {ALBUMS.map((album, i) => (
            <article key={i} className="model-card">
              <div className="book-3d" style={{ '--book-bg': album.color }}>
                <div className="book-cover">
                  <img src={album.img} alt={album.title} loading="lazy" />
                  <div className="book-cover-overlay" />
                  <div className="book-cover-label">
                    <span className="book-cover-title">{album.title}</span>
                    <span className="book-cover-sub">Álbum do Bebé</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="text-center" style={{ marginTop: 32 }}>
          <CheckoutButton size="md">QUERO OS MEUS 10 ÁLBUNS</CheckoutButton>
        </div>
      </div>
    </section>
  );
}
