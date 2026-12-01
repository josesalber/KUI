/* ══ Integraciones — cinta de logos en movimiento continuo ══════
   Animacion CSS (sin librerias): la lista se pinta dos veces y se
   desplaza -50%, asi el bucle no tiene saltos. Se pausa al pasar el
   cursor o al mantener presionado.
   Logos en assets/, con el nombre indicado en `file`. Si falta un
   archivo se muestra el nombre. `zoom` compensa margenes internos. */
(function () {
  const { useState } = React;

  const ITEMS = [
    { name: "Culqi", file: "qulqi.png" },
    { name: "Yape", file: "yape.png" },
    { name: "Visa", file: "visa.png" },
    { name: "Mastercard", file: "mastercard.png" },
    { name: "SUNAT", file: "sunat.png" },
    { name: "Google Meet", file: "meet.png", zoom: 1.4 },
  ];

  function Logo({ name, file, zoom }) {
    const [failed, setFailed] = useState(false);
    if (failed) return <span className="ig-name">{name}</span>;
    return (
      <img
        className="ig-logo"
        src={`assets/${file}`}
        style={zoom ? { transform: `scale(${zoom})` } : undefined}
        alt={name}
        width="160"
        height="90"
        loading="lazy"
        decoding="async"
        draggable="false"
        onError={() => setFailed(true)}
      />
    );
  }

  function IntegrationsCarousel() {
    // La segunda copia es decorativa: se oculta a lectores de pantalla.
    const group = (copy) => (
      <ul className="ig-group" aria-hidden={copy ? "true" : undefined} data-no-translate="true">
        {ITEMS.map((it) => (
          <li className="ig-item" key={it.file}><Logo name={it.name} file={it.file} zoom={it.zoom} /></li>
        ))}
      </ul>
    );

    return (
      <section className="ig" id="integraciones" aria-labelledby="ig-title">
        <div className="container">
          <div className="ig-head">
            <h2 className="ig-title" id="ig-title">Nuestras <em>integraciones</em></h2>
            <p>Cobra pensiones con Culqi: tarjetas y Yape. Conecta tus clases y tu facturación.</p>
          </div>

          <div className="ig-marquee">
            <div className="ig-track">
              {group(false)}
              {group(true)}
            </div>
          </div>
        </div>
      </section>
    );
  }

  window.IntegrationsCarousel = IntegrationsCarousel;
})();
