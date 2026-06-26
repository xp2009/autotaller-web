function Hero() {
  return (
    <section className="hero-taller">
      <div className="hero-body">
        <div className="hero-label">
          <span className="label-dot"></span>
          Taller Mecánico Profesional
        </div>

        <h1 className="hero-title">
          Tu vehículo en<br />
          <em>manos expertas</em>
        </h1>

        <p className="hero-sub">
          Reparación, mantenimiento y diagnosis avanzada.<br />
          Más de 20 años cuidando tu coche con honestidad y precisión.
        </p>

        <div className="hero-actions">
          <a href="#" className="btn-primary">Pedir Cita Ahora</a>
          <a href="#" className="btn-ghost">Ver Servicios</a>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">+2.000</span>
            <span className="stat-label">Clientes satisfechos</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-number">20 años</span>
            <span className="stat-label">De experiencia</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-number">100%</span>
            <span className="stat-label">Garantía en piezas</span>
          </div>
        </div>
      </div>

      <div className="hero-bg-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
    </section>
  )
}

export default Hero
