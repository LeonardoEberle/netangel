// KAN-7 — Analisador de URL
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { analyzeUrl } from '../utils/analyzeUrl';
import './AnalyzerPage.css';

export default function UrlAnalyzer() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = url.trim();
    if (!trimmed) {
      setError('Por favor, insira uma URL antes de analisar.');
      return;
    }
    setError('');
    setLoading(true);

    // Simula um pequeno delay de "processamento"
    setTimeout(() => {
      const result = analyzeUrl(trimmed);
      setLoading(false);
      navigate('/resultado', {
        state: {
          type: 'url',
          input: trimmed,
          result
        }
      });
    }, 800);
  }

  return (
    <main className="analyzer-page">
      <div className="analyzer-card">
        <div className="analyzer-header">
          <span className="analyzer-icon" aria-hidden="true">🔗</span>
          <h1>Analisador de URL</h1>
          <p>Cole uma URL e receba uma avaliação de confiabilidade. Verificamos HTTPS, domínio suspeito e padrões de phishing.</p>
        </div>

        <form className="analyzer-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="url-input" className="form-label">
            URL para analisar
          </label>
          <div className="input-row">
            <input
              id="url-input"
              type="url"
              className="form-input"
              placeholder="https://exemplo.com/pagina"
              value={url}
              onChange={e => setUrl(e.target.value)}
              aria-describedby={error ? 'url-error' : undefined}
              aria-invalid={!!error}
              autoComplete="url"
            />
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
              aria-busy={loading}
            >
              {loading ? 'Analisando...' : 'Analisar'}
            </button>
          </div>
          {error && (
            <p id="url-error" className="form-error" role="alert">{error}</p>
          )}
        </form>

        <div className="analyzer-tips">
          <h2>O que verificamos</h2>
          <ul>
            <li>✅ Uso de HTTPS (conexão criptografada)</li>
            <li>🔍 Palavras suspeitas no domínio</li>
            <li>🌐 Extensões de domínio de alto risco</li>
            <li>📏 Comprimento e estrutura incomuns na URL</li>
            <li>🔢 Uso de endereço IP no lugar de domínio</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
