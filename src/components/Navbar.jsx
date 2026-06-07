import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const { pathname } = useLocation();

  const links = [
    { to: '/', label: 'Início' },
    { to: '/analisar-url', label: 'Analisar URL' },
    { to: '/analisar-texto', label: 'Analisar Texto' },
    { to: '/upload', label: 'Enviar Imagem' },
  ];

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand" aria-label="NetAngel - Página inicial">
        <span className="navbar-logo" aria-hidden="true">🛡️</span>
        <span>NetAngel</span>
      </Link>
      <ul className="navbar-links" role="list">
        {links.map(link => (
          <li key={link.to}>
            <Link
              to={link.to}
              className={`navbar-link ${pathname === link.to ? 'active' : ''}`}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
