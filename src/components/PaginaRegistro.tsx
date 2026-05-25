import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/images/logo.png';
import type { AuthProps } from '../types';

interface RegistroForm {
  nombre:    string;
  correo:    string;
  contrasena: string;
  confirmar: string;
}

const PaginaRegistro = ({ setLogueado }: AuthProps) => {
  const [form, setForm] = useState<RegistroForm>({ nombre: '', correo: '', contrasena: '', confirmar: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (!form.nombre || !form.correo || !form.contrasena) {
      setError('Todos los campos son obligatorios.');
      return;
    }
    if (form.contrasena !== form.confirmar) {
      setError('Las contraseñas no coinciden.');
      return;
    }
    if (form.contrasena.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    setError('');
    const { confirmar: _confirmar, ...usuario } = form;
    localStorage.setItem('backend', JSON.stringify(usuario));
    localStorage.setItem('token', JSON.stringify({ name: form.nombre }));
    setLogueado(true);
    navigate('/privado');
  };

  return (
    <div className="auth-page">
      <div className="auth-card aura-gold">
        <div className="auth-logo">
          <img src={logo} alt="Bendita Joya" />
        </div>

        <h1 className="auth-title">Crear cuenta</h1>
        <p className="auth-subtitle">Únete y accede a beneficios exclusivos</p>

        {error && <div className="alert alert-error">{error}</div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="nombre">Nombre completo</label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              className="form-input"
              placeholder="Tu nombre"
              value={form.nombre}
              onChange={handleChange}
              required
            />
          </div>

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
              placeholder="Mínimo 6 caracteres"
              value={form.contrasena}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="confirmar">Confirmar contraseña</label>
            <input
              id="confirmar"
              name="confirmar"
              type="password"
              className="form-input"
              placeholder="Repite tu contraseña"
              value={form.confirmar}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn-primary btn-gold" style={{ marginTop: '.8rem' }}>
            Crear mi cuenta ✦
          </button>
        </form>

        <div className="auth-footer">
          ¿Ya tienes cuenta?{' '}
          <Link to="/iniciar-sesion">Iniciar sesión</Link>
        </div>
      </div>
    </div>
  );
};

export default PaginaRegistro;
