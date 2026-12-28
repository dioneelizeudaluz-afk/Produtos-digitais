const STEPS = [
  { n: '1', title: 'Adquira os seus 10 modelos', desc: 'Faça a compra por 4,97 € e receba os 10 álbuns de memórias do bebé.' },
  { n: '2', title: 'Prepare e imprima os álbuns', desc: 'Imprima os modelos que quiser, em casa ou numa gráfica da sua confiança.' },
  { n: '3', title: 'Coloque as fotografias', desc: 'Cole as fotografias, escreva as legendas e guarde as memórias do seu bebé.' }
];

export default function HowItWorks() {
  return (
    <section className="section" style={{ background: '#FAFCFF' }}>
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Como funciona</span>
          <h2 className="section-title">EM TRÊS PASSOS SIMPLES, TEM UM <span className="yellow">ÁLBUM PARA TODA A VIDA</span></h2>
        </div>
        <div className="steps">
          {STEPS.map((s, i) => (
            <div key={i} className="step-card">
              <div className="step-num">{s.n}</div>
              <h3 className="step-title">{s.title}</h3>
              <p className="step-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
