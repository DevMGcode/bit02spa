import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/images/logo.png';
import type { AuthProps, UsuarioRegistrado } from '../types';

interface LoginForm {
  correo:    string;
  contrasena: string;
}

const PaginaIniciarSesion = ({ setLogueado }: AuthProps) => {
  const [back, setBack] = useState<UsuarioRegistrado | null>(null);
  const [form, setForm] = useState<LoginForm>({ correo: '', contrasena: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const raw = localStorage.getItem('backend');
    const backend = raw ? (JSON.parse(raw) as UsuarioRegistrado) : null;
    if (backend) setBack(backend);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (!form.correo || !form.contrasena) {
      setError('Todos los campos son obligatorios.');
      return;
    }
    if (!back) {
      setError('No existe una cuenta registrada. Por favor regístrate primero.');
      return;
    }
    if (form.correo === back.correo && form.contrasena === back.contrasena) {
      localStorage.setItem('token', JSON.stringify({ name: back.nombre }));
      setLogueado(true);
      navigate('/privado');
    } else {
      setError('Correo o contraseña incorrectos. Inténtalo de nuevo.');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card aura-gold">
        <div className="auth-logo">
          <img src={logo} alt="Bendita Joya" />
        </div>

        <h1 className="auth-title">Bienvenido de vuelta</h1>
        <p className="auth-subtitle">Accede a tu cuenta para comprar</p>

        {error && <div className="alert alert-error">{error}</div>}

        {!back && (
          <div className="alert alert-info">
            Aún no tienes una cuenta registrada en este dispositivo.
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="correo">Correo electrónico</label>
            <input
              id="correo"
              name="correo"
              type="email"
              className="form-input"
              placeholder="tu@correo.com"
              value={form.correo}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="contrasena">Contraseña</label>
            <input
              id="contrasena"
              name="contrasena"
              type="password"
              className="form-input"
              placeholder="Tu contraseña"
              value={form.contrasena}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn-primary" style={{ marginTop: '.8rem' }}>
            Iniciar sesión
          </button>
        </form>

        <div className="auth-footer">
          ¿No tienes cuenta?{' '}
          <Link to="/registro">Regístrate gratis</Link>
        </div>
      </div>
    </div>
  );
};

export default PaginaIniciarSesion;
