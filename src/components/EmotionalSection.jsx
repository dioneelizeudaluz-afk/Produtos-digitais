export default function EmotionalSection() {
  return (
    <section className="section emotional text-center">
      <div className="container">
        <span className="eyebrow">Um dia, vão valer ouro</span>
        <h2 className="emotional-title">
          OS PRIMEIROS MOMENTOS NÃO VOLTAM. AS <span className="pink">RECORDAÇÕES</span> PODEM FICAR PARA SEMPRE.
        </h2>
        <p className="emotional-text">
          O primeiro sorriso. A primeira noite em casa. Os dedinhos que agarram os seus. São momentos que passam num instante e que merecem mais do que ficar perdidos num telemóvel cheio de fotografias esquecidas.
        </p>
        <p className="emotional-text">
          Com estes álbuns, cada fotografia ganha um lugar especial. Pode imprimir, colar, escrever e folhear. Um livro feito por si, com a história do seu bebé.
        </p>
        <div className="emotional-photos">
          <img src="https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=500&auto=format&fit=crop" alt="Bebé" width="500" height="333" loading="lazy" decoding="async" />
          <img src="https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=500&auto=format&fit=crop" alt="Família" width="500" height="333" loading="lazy" decoding="async" />
          <img src="https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?q=80&w=500&auto=format&fit=crop" alt="Momentos" width="500" height="333" loading="lazy" decoding="async" />
        </div>
      </div>
    </section>
  );
}