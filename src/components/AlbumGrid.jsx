import CheckoutButton from './CheckoutButton';

const ALBUMS = [
  { title: 'Doce Espera', desc: 'Para a gravidez e os primeiros dias', color: '#CFE4F0' },
  { title: 'Primeiro Olhar', desc: 'Para o nascimento e o primeiro ultrassom', color: '#F7D9DD' },
  { title: 'Pequenos Passos', desc: 'Para as primeiras descobertas', color: '#F3E9DC' },
  { title: 'Sorriso de Anjo', desc: 'Para os sorrisos mais doces', color: '#E6F1F8' },
  { title: 'Boa Noite, Bebé', desc: 'Para as sestas e os sonhos', color: '#FBEAEC' },
  { title: 'Primeiro Banho', desc: 'Para as rotinas mais ternas', color: '#CFE4F0' },
  { title: 'Família Cresce', desc: 'Para os abraços e as visitas', color: '#F7D9DD' },
  { title: 'Primeiras Papinhas', desc: 'Para as primeiras refeições', color: '#F3E9DC' },
  { title: 'Brincar e Crescer', desc: 'Para as gargalhadas e os brinquedos', color: '#E6F1F8' },
  { title: 'Para Sempre Nós', desc: 'Para fechar com as memórias mais queridas', color: '#FBEAEC' }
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
            <article key={i} className="model-card album-plain" style={{ background: album.color }}>
              <span className="album-index">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="album-title">{album.title}</h3>
              <p className="album-desc">{album.desc}</p>
              <span className="album-tag">Álbum do Bebé</span>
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