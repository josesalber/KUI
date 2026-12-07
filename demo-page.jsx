/* global React, Reveal */

/* ============================================================
   PruebaKui — página de demo
   - Ventana de navegador con una captura de la plataforma
     (image-slot id="demo-platform", assets/demo-platform.png)
   - No se publican accesos: la persona pide su demo por WhatsApp
   ============================================================ */

const DEMO_WHATSAPP =
  "https://wa.me/51992915126?text=" +
  encodeURIComponent("Hola KUI, quiero una demo de la plataforma para mi institución.");

function PruebaKui() {
  return (
    <main className="demo-page">
      <section className="section demo-hero is-page-top">
        <div className="container">
          <Reveal className="demo-head">
            <div className="demo-badge mono">
              <span className="demo-badge-dot" aria-hidden="true" />
              Demo en vivo
            </div>
            <h1 className="demo-title">
              Prueba <em>KUI</em><br />sin instalar nada.
            </h1>
            <p className="demo-desc">
              Conoce la plataforma real con datos de ejemplo. Escríbenos y te
              mostramos cómo funcionaría en tu institución.
            </p>
          </Reveal>

          {/* Browser window mockup */}
          <Reveal className="demo-window">
            <div className="demo-window-bar">
              <div className="demo-window-dots" aria-hidden="true">
                <span style={{ background: "#ff5f57" }} />
                <span style={{ background: "#febc2e" }} />
                <span style={{ background: "#28c840" }} />
              </div>
              <div className="demo-window-url mono">
                <svg viewBox="0 0 16 16" fill="none" width="12" height="12" aria-hidden="true">
                  <rect x="3.5" y="7" width="9" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
                  <path d="M5.5 7V5a2.5 2.5 0 015 0v2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                </svg>
                colegiokui.com
              </div>
              <a className="demo-window-open" href={DEMO_WHATSAPP} target="_blank" rel="noreferrer">
                Pedir demo
                <svg viewBox="0 0 16 16" fill="none" width="13" height="13">
                  <path d="M6 3h7v7M13 3L5 11M4 6v7h7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
            <a className="demo-window-screen" href={DEMO_WHATSAPP} target="_blank" rel="noreferrer" data-no-translate="true" aria-label="Pedir una demo por WhatsApp">
              <image-slot
                id="demo-platform"
                src="assets/demo-platform.png"
                placeholder="Captura de la plataforma KUI"
                fit="cover"
                position="50% 0%"
                shape="rect"
                radius="0"
              ></image-slot>
              <span className="demo-window-overlay" aria-hidden="true">
                <span className="demo-window-play">
                  <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
                    <path d="M6 3h7v7M13 3L5 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M4 8v9a2 2 0 002 2h9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="demo-window-overlay-txt">Pedir demo por WhatsApp</span>
              </span>
            </a>
          </Reveal>

          {/* Contacto */}
          <Reveal className="demo-contact">
            <h2 className="demo-contact-title">Pide tu demo gratis</h2>
            <p className="demo-contact-sub">
              Escríbenos por WhatsApp. En 20 minutos te mostramos la plataforma
              con los roles de tu institución.
            </p>
            <a className="demo-contact-btn" href={DEMO_WHATSAPP} target="_blank" rel="noreferrer">
              Escribir por WhatsApp
            </a>
            <p className="demo-contact-note mono">992 915 126 · lunes a viernes, de 8:00 a 18:00</p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

Object.assign(window, { PruebaKui });
