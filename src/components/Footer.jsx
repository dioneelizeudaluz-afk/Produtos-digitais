export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-title">10 Álbuns de Memórias do Bebé</p>
        <p>Produto digital · Pagamento único de 1,99 € · Oferta só hoje</p>
        <p>Contacto: <a href="mailto:apoio@exemplo.pt">apoio@exemplo.pt</a></p>
        <p>© {year} · Todos os direitos reservados</p>
      </div>
    </footer>
  );
}