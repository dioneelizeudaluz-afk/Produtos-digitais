import CheckoutButton from './CheckoutButton';

const ALBUMS = [
  {
    title: 'Meu Primeiro Ano',
    subtitle: 'Do nascimento até 1 ano',
    theme: 'cream',
    art: 'bear-crown'
  },
  {
    title: 'Meu Bebé',
    subtitle: 'Momentos especiais para recordar',
    theme: 'blue-check',
    art: 'baby-sleep'
  },
  {
    title: 'Minha Princesa',
    subtitle: 'Recordações doces e inesquecíveis',
    theme: 'pink',
    art: 'baby-bunny'
  },
  {
    title: 'Pequenos Passos',
    subtitle: 'Descobrindo o mundo',
    theme: 'mint',
    art: 'footprints'
  },
  {
    title: 'Meu Crescimento',
    subtitle: 'Cada fase, um novo sorriso',
    theme: 'beige',
    art: 'baby-crawl'
  },
  {
    title: 'Sonhos e Conquistas',
    subtitle: 'Para sonhar sempre mais',
    theme: 'lilac',
    art: 'balloon-bear'
  },
  {
    title: 'Primeiras Descobertas',
    subtitle: 'Cada dia, uma nova aventura',
    theme: 'sky',
    art: 'baby-stars'
  },
  {
    title: 'Doce Sorriso',
    subtitle: 'Os sorrisos que ficam no coração',
    theme: 'peach',
    art: 'baby-smile'
  },
  {
    title: 'Abraços de Amor',
    subtitle: 'Momentos em família',
    theme: 'rose',
    art: 'hearts'
  },
  {
    title: 'Para Sempre Nós',
    subtitle: 'As memórias mais queridas',
    theme: 'cream-pink',
    art: 'moon-stars'
  }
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
            <article key={i} className={`model-card book-card theme-${album.theme}`}>
              <div className="book-3d">
                <div className="book-cover">
                  <div className="book-spine" />
                  <div className="book-page-edge" />
                  <div className="book-content">
                    <AlbumArt type={album.art} />
                    <div className="book-text">
                      <h3 className="book-title">{album.title}</h3>
                      <span className="book-heart">♡</span>
                      <p className="book-subtitle">{album.subtitle}</p>
                    </div>
                    <span className="book-badge">ÁLBUM DO BEBÉ</span>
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

function AlbumArt({ type }) {
  switch (type) {
    case 'bear-crown':
      return (
        <div className="art art-bear">
          <span className="crown">👑</span>
          <div className="teddy">
            <span className="ear left" />
            <span className="ear right" />
            <span className="face">
              <span className="eye left" />
              <span className="eye right" />
              <span className="nose" />
              <span className="smile" />
            </span>
            <span className="star-hold">⭐</span>
          </div>
          <span className="dot d1" /><span className="dot d2" /><span className="dot d3" />
        </div>
      );
    case 'baby-sleep':
      return (
        <div className="art art-sleep">
          <div className="cloud">
            <span className="crown small">👑</span>
          </div>
          <div className="baby-bundle">
            <span className="hair" />
            <span className="face">
              <span className="eye closed" />
              <span className="eye closed right" />
              <span className="cheek left" />
              <span className="cheek right" />
              <span className="smile" />
            </span>
            <span className="teddy-small">🧸</span>
          </div>
          <span className="heart h1">💙</span>
          <span className="heart h2">💙</span>
        </div>
      );
    case 'baby-bunny':
      return (
        <div className="art art-bunny">
          <span className="bow">🎀</span>
          <div className="baby-girl">
            <span className="headband" />
            <span className="face">
              <span className="eye closed" />
              <span className="eye closed right" />
              <span className="cheek left" />
              <span className="cheek right" />
              <span className="smile" />
            </span>
            <span className="bunny">🐰</span>
          </div>
          <span className="heart pink h1">💗</span>
          <span className="heart pink h2">💗</span>
          <span className="heart pink h3">💗</span>
        </div>
      );
    case 'footprints':
      return (
        <div className="art art-feet">
          <span className="leaf l1">🌿</span>
          <span className="leaf l2">🌿</span>
          <div className="feet">
            <span className="foot blue" />
            <span className="heart-mid">💚</span>
            <span className="foot pink" />
          </div>
        </div>
      );
    case 'baby-crawl':
      return (
        <div className="art art-crawl">
          <span className="crown small">👑</span>
          <div className="baby-crawl-fig">
            <span className="face">
              <span className="eye" /><span className="eye right" />
              <span className="cheek left" /><span className="cheek right" />
              <span className="smile" />
            </span>
            <span className="body" />
          </div>
          <span className="star s1">⭐</span>
          <span className="star s2">⭐</span>
        </div>
      );
    case 'balloon-bear':
      return (
        <div className="art art-balloon">
          <div className="balloon">
            <span className="stripe s1" />
            <span className="stripe s2" />
            <span className="stripe s3" />
          </div>
          <div className="basket">
            <span className="teddy-mini">🧸</span>
          </div>
          <span className="cloud c1" />
          <span className="cloud c2" />
          <span className="star s1">⭐</span>
          <span className="star s2">⭐</span>
          <span className="heart h1">💜</span>
        </div>
      );
    case 'baby-stars':
      return (
        <div className="art art-stars">
          <div className="moon">🌙</div>
          <span className="star s1">⭐</span>
          <span className="star s2">✨</span>
          <span className="star s3">⭐</span>
          <span className="cloud-mini c1" />
        </div>
      );
    case 'baby-smile':
      return (
        <div className="art art-smile">
          <div className="smile-face">
            <span className="eye" /><span className="eye right" />
            <span className="cheek left" /><span className="cheek right" />
            <span className="smile-big" />
          </div>
          <span className="heart h1">💛</span>
          <span className="heart h2">💛</span>
        </div>
      );
    case 'hearts':
      return (
        <div className="art art-hearts">
          <span className="big-heart">💖</span>
          <span className="small-heart h1">💗</span>
          <span className="small-heart h2">💗</span>
          <span className="small-heart h3">💗</span>
        </div>
      );
    case 'moon-stars':
    default:
      return (
        <div className="art art-moon">
          <div className="moon-big">🌙</div>
          <span className="star s1">⭐</span>
          <span className="star s2">✨</span>
          <span className="cloud-mini c1" />
          <span className="cloud-mini c2" />
        </div>
      );
  }
}
