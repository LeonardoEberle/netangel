// KAN-9 — Landing Page (sem login)
import { Link } from 'react-router-dom';
import './LandingPage.css';

const features = [
  {
    icon: '🔗',
    title: 'Analisador de URL',
    description: 'Cole um link e descubra se o site é seguro antes de acessá-lo. Verificamos HTTPS, domínio e padrões de phishing.',
    to: '/analisar-url'
  },
  {
    icon: '🔍',
    title: 'Detector de Padrões de Texto',
    description: 'Cole uma mensagem suspeita e identificamos gatilhos emocionais de urgência, medo e ganância usados em golpes.',
    to: '/analisar-texto'
  },
  {
    icon: '🖼️',
    title: 'Análise de Imagem (OCR)',
    description: 'Envie um print de tela. Extraímos o texto automaticamente e verificamos se há indícios de golpe.',
    to: '/upload'
  },
];

export default function LandingPage() {
  return (
    <main className="landing">
      {/* Hero */}
      <section className="landing-hero" aria-labelledby="hero-heading">
        <div className="landing-hero-badge">🛡️ Proteção digital acessível a todos</div>
        <h1 id="hero-heading">
          Identifique golpes virtuais<br />
          <span className="landing-accent">antes que seja tarde</span>
        </h1>
        <p className="landing-hero-sub">
          O NetAngel analisa URLs, mensagens e imagens para detectar sinais de fraude
          usando inteligência de padrões — sem precisar criar conta.
        </p>
        <div className="landing-hero-actions">
          <Link to="/analisar-url" className="btn btn-primary">
            Analisar uma URL
          </Link>
          <Link to="/analisar-texto" className="btn btn-secondary">
            Analisar uma mensagem
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="landing-features" aria-labelledby="features-heading">
        <h2 id="features-heading" className="landing-section-title">
          O que o NetAngel faz por você
        </h2>
        <div className="features-grid">
          {features.map(f => (
            <Link key={f.to} to={f.to} className="feature-card" aria-label={`Acessar: ${f.title}`}>
              <span className="feature-icon" aria-hidden="true">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.description}</p>
              <span className="feature-cta">Usar agora →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Como funciona */}
      <section className="landing-how" aria-labelledby="how-heading">
        <h2 id="how-heading" className="landing-section-title">Como funciona</h2>
        <ol className="how-steps">
          <li>
            <span className="how-step-num" aria-hidden="true">1</span>
            <div>
              <strong>Envie o conteúdo suspeito</strong>
              <p>Cole a URL, texto da mensagem ou faça upload de um print.</p>
            </div>
          </li>
          <li>
            <span className="how-step-num" aria-hidden="true">2</span>
            <div>
              <strong>Analisamos automaticamente</strong>
              <p>O sistema verifica padrões de golpe conhecidos no conteúdo.</p>
            </div>
          </li>
          <li>
            <span className="how-step-num" aria-hidden="true">3</span>
            <div>
              <strong>Receba o resultado claro</strong>
              <p>Veja o nível de risco, os motivos detectados e o que fazer.</p>
            </div>
          </li>
        </ol>
      </section>

      {/* Aviso */}
      <section className="landing-notice" aria-label="Aviso sobre ameaças digitais">
        <div className="notice-box">
          <span className="notice-icon" aria-hidden="true">⚠️</span>
          <div>
            <strong>Sabia que golpes digitais exploram suas emoções?</strong>
            <p>
              Mensagens com urgência, medo ou promessas de prêmio são táticas de
              engenharia social. O NetAngel te ajuda a identificá-las antes de agir.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
