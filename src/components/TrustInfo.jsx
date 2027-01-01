const INFO = [
  { icon: '📦', title: 'Produto digital', desc: 'Recebe os ficheiros em formato digital. Não há envio físico.' },
  { icon: '💳', title: 'Pagamento único', desc: 'Paga 1,99 € uma única vez. Sem mensalidades.' },
  { icon: '⚡', title: 'Acesso após compra', desc: 'O acesso ao material é disponibilizado após a confirmação do pagamento.' },
  { icon: '💬', title: 'Apoio ao cliente', desc: 'Em caso de dúvida, pode contactar-nos por e-mail.' }
];

export default function TrustInfo() {
  return (
    <section className="section trust-section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Informações importantes</span>
          <h2 className="section-title">SOBRE A SUA <span className="yellow">COMPRA</span></h2>
        </div>
        <div className="trust-grid">
          {INFO.map((item, i) => (
            <div key={i} className="trust-card">
              <div className="trust-icon">{item.icon}</div>
              <h3 className="trust-title">{item.title}</h3>
              <p className="trust-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
