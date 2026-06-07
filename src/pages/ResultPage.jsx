// KAN-8 — Tela de Resultado
import { useLocation, useNavigate, Link } from 'react-router-dom';
import RiskBadge from '../components/RiskBadge';
import { categoryColors, categoryLabels } from '../data/triggers';
import './ResultPage.css';

const suggestions = {
  alto: [
    'Não clique em nenhum link presente nessa mensagem ou página.',
    'Não forneça dados pessoais, senhas ou informações bancárias.',
    'Se veio por e-mail, marque como spam/phishing.',
    'Alerte amigos e familiares sobre esse conteúdo.',
    'Se já forneceu dados, entre em contato com seu banco imediatamente.',
  ],
  médio: [
    'Tenha cautela. Verifique a procedência do remetente antes de agir.',
    'Não clique em links sem confirmar o endereço completo.',
    'Desconfie de qualquer pedido de dados pessoais ou financeiros.',
  ],
  baixo: [
    'Nenhum padrão de golpe evidente foi detectado.',
    'Mesmo assim, sempre verifique o remetente e o contexto da mensagem.',
  ],
};

const typeLabels = {
  url: '🔗 URL analisada',
  texto: '💬 Mensagem analisada',
  imagem: '🖼️ Texto extraído da imagem',
};

const backPaths = {
  url: '/analisar-url',
  texto: '/analisar-texto',
  imagem: '/upload',
};

export default function ResultPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  // Se alguém acessar a rota direto sem state, redireciona
  if (!state || !state.result) {
    return (
      <main className="result-page">
        <div className="result-card result-empty">
          <p>Nenhum resultado para exibir.</p>
          <Link to="/" className="btn btn-secondary">Voltar ao início</Link>
        </div>
      </main>
    );
  }

  const { type, input, result, fileName } = state;
  const { riskLevel, found, reasons, isHttps, domain, riskScore, categories } = result;

  const isUrl = type === 'url';
  const sgs = suggestions[riskLevel] || suggestions.baixo;
  const backPath = backPaths[type] || '/';

  return (
    <main className="result-page">
      <div className="result-card">
        {/* Header */}
        <div className="result-header">
          <h1>Resultado da Análise</h1>
          <RiskBadge level={riskLevel} />
        </div>

        {/* Input summary */}
        <div className="result-input-summary">
          <span className="result-input-label">{typeLabels[type] || 'Conteúdo analisado'}</span>
          {fileName && <span className="result-filename">📎 {fileName}</span>}
          <p className="result-input-text">{input}</p>
        </div>

        {/* URL specific info */}
        {isUrl && (
          <div className="result-url-info">
            <div className={`result-info-item ${isHttps ? 'info-ok' : 'info-bad'}`}>
              <span>{isHttps ? '🔒' : '⚠️'}</span>
              <span>{isHttps ? 'Conexão HTTPS (criptografada)' : 'Sem HTTPS — conexão insegura'}</span>
            </div>
            {domain && (
              <div className="result-info-item info-neutral">
                <span>🌐</span>
                <span>Domínio: <strong>{domain}</strong></span>
              </div>
            )}
          </div>
        )}

        {/* Motivos / gatilhos encontrados */}
        <div className="result-section">
          <h2>
            {isUrl ? 'Indicadores encontrados' : `Gatilhos detectados (${found?.length ?? 0})`}
          </h2>

          {isUrl ? (
            <ul className="result-reasons">
              {reasons?.map((r, i) => (
                <li key={i} className="reason-item">{r}</li>
              ))}
            </ul>
          ) : found && found.length > 0 ? (
            <div className="triggers-list">
              {categories.map(cat => {
                const items = found.filter(f => f.category === cat);
                if (items.length === 0) return null;
                return (
                  <div key={cat} className="trigger-group">
                    <span
                      className="trigger-category"
                      style={{ background: categoryColors[cat] + '22', color: categoryColors[cat] }}
                    >
                      {categoryLabels[cat]}
                    </span>
                    <div className="trigger-words">
                      {items.map((item, i) => (
                        <span key={i} className="trigger-word">"{item.word}"</span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="no-triggers">Nenhum gatilho suspeito identificado no texto.</p>
          )}
        </div>

        {/* Sugestões de ação */}
        <div className={`result-suggestions result-suggestions--${riskLevel}`}>
          <h2>O que fazer</h2>
          <ul>
            {sgs.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        </div>

        {/* Ações */}
        <div className="result-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate(backPath)}
          >
            ← Analisar outro conteúdo
          </button>
          <Link to="/" className="btn btn-secondary">
            🏠 Início
          </Link>
        </div>
      </div>
    </main>
  );
}
