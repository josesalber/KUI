/* ══ Integraciones — port de @reui/c-carousel-6 (shadcn) ═════════
   El sitio no tiene build step, asi que se usa el mismo motor que
   el Carousel de shadcn (Embla, via CDN) con las mismas opciones:
   align "center" + loop, y botones anterior/siguiente.
   Logos en assets/, con el nombre indicado en `file`. Si falta un
   archivo se muestra el nombre. `zoom` compensa margenes internos. */
(function () {
  const { useCallback, useEffect, useRef, useState } = React;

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
    const viewport = useRef(null);
    const api = useRef(null);

    useEffect(() => {
      if (!viewport.current || !window.EmblaCarousel) return;
      api.current = window.EmblaCarousel(viewport.current, { align: "center", loop: true });
      return () => { api.current.destroy(); api.current = null; };
    }, []);

    const move = useCallback((dir) => {
      if (api.current) {
        if (dir < 0) api.current.scrollPrev(); else api.current.scrollNext();
      } else if (viewport.current) {
        viewport.current.scrollBy({ left: dir * 240, behavior: "smooth" });
      }
    }, []);

    const onKey = (e) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); e.stopPropagation(); move(-1); }
      if (e.key === "ArrowRight") { e.preventDefault(); e.stopPropagation(); move(1); }
    };

    return (
      <section className="ig" id="integraciones" aria-labelledby="ig-title">
        <div className="container">
          <div className="ig-head">
            <h2 className="ig-title" id="ig-title">Nuestras <em>integraciones</em></h2>
            <p>Cobra pensiones con Culqi: tarjetas y Yape. Conecta tus clases y tu facturación.</p>
          </div>

          <div className="ig-carousel" role="region" aria-roledescription="carrusel" aria-label="Integraciones de KUI" onKeyDown={onKey}>
            <button type="button" className="ig-arrow" onClick={() => move(-1)} aria-label="Integración anterior">‹</button>
            <div className={`ig-viewport ${window.EmblaCarousel ? "" : "is-native"}`} ref={viewport}>
              <ul className="ig-track" data-no-translate="true">
                {ITEMS.map((it) => (
                  <li className="ig-slide" key={it.file}>
                    <div className="ig-card"><Logo name={it.name} file={it.file} zoom={it.zoom} /></div>
                  </li>
                ))}
              </ul>
            </div>
            <button type="button" className="ig-arrow" onClick={() => move(1)} aria-label="Integración siguiente">›</button>
          </div>
        </div>
      </section>
    );
  }

  window.IntegrationsCarousel = IntegrationsCarousel;
})();
