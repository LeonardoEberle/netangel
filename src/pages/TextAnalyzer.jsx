// KAN-11 — Detector de Padrões de Texto
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { analyzeText } from '../utils/analyzeText';
import './AnalyzerPage.css';

export default function TextAnalyzer() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) {
      setError('Por favor, cole uma mensagem antes de analisar.');
      return;
    }
    if (trimmed.length < 10) {
      setError('A mensagem é muito curta para ser analisada.');
      return;
    }
    setError('');
    setLoading(true);

    setTimeout(() => {
      const result = analyzeText(trimmed);
      setLoading(false);
      navigate('/resultado', {
        state: {
          type: 'texto',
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
          <span className="analyzer-icon" aria-hidden="true">🔍</span>
          <h1>Detector de Padrões de Texto</h1>
          <p>Cole uma mensagem suspeita recebida por e-mail, SMS ou WhatsApp. O sistema identifica padrões de engenharia social.</p>
        </div>

        <form className="analyzer-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="text-input" className="form-label">
            Mensagem suspeita
          </label>
          <textarea
            id="text-input"
            className="form-textarea"
            placeholder="Cole aqui a mensagem que você recebeu..."
            value={text}
            onChange={e => setText(e.target.value)}
            rows={6}
            aria-describedby={error ? 'text-error' : 'text-hint'}
            aria-invalid={!!error}
          />
          <p id="text-hint" className="form-hint">
            {text.length} caracteres
          </p>
          {error && (
            <p id="text-error" className="form-error" role="alert">{error}</p>
          )}
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            aria-busy={loading}
          >
            {loading ? 'Analisando...' : 'Analisar mensagem'}
          </button>
        </form>

        <div className="analyzer-tips">
          <h2>O que identificamos</h2>
          <ul>
            <li>⏰ Gatilhos de urgência ("aja agora", "prazo final")</li>
            <li>😨 Gatilhos de medo ("conta suspensa", "processo judicial")</li>
            <li>💰 Gatilhos de ganância ("você ganhou", "prêmio")</li>
            <li>🎣 Padrões de phishing ("clique aqui", "confirme seus dados")</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
