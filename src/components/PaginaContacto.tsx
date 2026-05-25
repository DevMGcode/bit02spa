import { useState } from 'react';
import clsx from 'clsx';
import styles from './PaginaContacto.module.css';

interface ContactForm {
  nombre:  string;
  email:   string;
  asunto:  string;
  mensaje: string;
}

const PaginaContacto = () => {
  const [form, setForm] = useState<ContactForm>({ nombre: '', email: '', asunto: '', mensaje: '' });
  const [enviado, setEnviado] = useState(false);
  const [error,   setError]   = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (!form.nombre || !form.email || !form.mensaje) {
      setError('Por favor, completa todos los campos requeridos.');
      return;
    }
    setError('');
    setEnviado(true);
    setForm({ nombre: '', email: '', asunto: '', mensaje: '' });
  };

  return (
    <>
      {/* Banner principal */}
      <section className="page-hero">
        <div className="page-hero__glow" />
        <span className="section-eyebrow section-eyebrow--gold">Estamos para ti</span>
        <h1 className="section-title section-title--light">
          Contáctanos y<br />
          <em className="text-shimmer">te asesoramos</em>
        </h1>
        <p className="page-hero__subtitle">
          Cuéntanos sobre tu proyecto o consulta. Nuestro equipo responde en menos de 24 horas.
        </p>
      </section>

      {/* Layout en dos columnas: info + formulario */}
      <section className="section">
        <div className="section-inner">
          <div className={styles.contactLayout}>

            {/* Columna izquierda: datos de contacto */}
            <div>
              <h2 className={styles.contactInfoTitle}>
                Hablemos de tu<br />
                <em className={styles.contactInfoEm}>joya perfecta</em>
              </h2>
              <p className={styles.contactInfoDesc}>
                Ya sea que busques un diseño personalizado, quieras conocer nuestras colecciones
                o necesites agendar una cita, estamos felices de acompañarte.
              </p>

              {[
                { icon:'◉', label:'Ubicación', value:'Centro comercial Unicentro, Cali - Colombia' },
                { icon:'☏', label:'Teléfono',  value:'+57 (1) 321 456 7890' },
                { icon:'✉', label:'Email',     value:'hola@benditajoya.com.co' },
                { icon:'◷', label:'Horario',   value:'Lun – Sáb: 9:00 am – 7:00 pm' },
              ].map(({ icon, label, value }) => (
                <div className={styles.contactDetail} key={label}>
                  <div className={styles.contactDetailIcon}>{icon}</div>
                  <div className={styles.contactDetailText}>
                    <h4>{label}</h4>
                    <p>{value}</p>
                  </div>
                </div>
              ))}

              <div className={styles.contactSocial}>
                <p className={styles.contactSocialLabel}>Síguenos</p>
                <div className={styles.contactSocialBadges}>
                  {['Instagram', 'Facebook', 'YouTube'].map((s) => (
                    <span key={s} className={styles.socialBadge}>{s}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Columna derecha: formulario */}
            <div className={styles.contactFormCard}>
              {enviado ? (
                <div className={styles.contactSuccess}>
                  <div className={styles.contactSuccessIcon}>✉</div>
                  <h3 className={styles.contactSuccessTitle}>¡Mensaje enviado!</h3>
                  <p className={styles.contactSuccessDesc}>
                    Gracias por contactarnos. Uno de nuestros asesores se pondrá en contacto
                    contigo en las próximas horas.
                  </p>
                  <button
                    className={clsx('btn-primary', styles.contactSuccessBtn)}
                    onClick={() => setEnviado(false)}
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h3 className={styles.contactFormTitle}>Envíanos un mensaje</h3>

                  {error && <div className="alert alert-error">{error}</div>}

                  <div className={styles.contactFormGrid}>
                    <div className="form-group">
                      <label className="form-label" htmlFor="nombre">Nombre *</label>
                      <input id="nombre" name="nombre" type="text" className="form-input"
                        placeholder="Tu nombre" value={form.nombre} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="email">Email *</label>
                      <input id="email" name="email" type="email" className="form-input"
                        placeholder="tu@email.com" value={form.email} onChange={handleChange} required />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="asunto">Asunto</label>
                    <input id="asunto" name="asunto" type="text" className="form-input"
                      placeholder="Ej: Diseño de anillo de compromiso"
                      value={form.asunto} onChange={handleChange} />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="mensaje">Mensaje *</label>
                    <textarea id="mensaje" name="mensaje" className="form-textarea"
                      placeholder="Cuéntanos sobre lo que buscas..."
                      value={form.mensaje} onChange={handleChange} required />
                  </div>

                  <button type="submit" className="btn-primary">
                    Enviar mensaje ✦
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PaginaContacto;
