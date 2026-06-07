import './RiskBadge.css';

const config = {
  baixo:  { label: 'Risco Baixo',  emoji: '✅', className: 'risk-low' },
  médio:  { label: 'Risco Médio',  emoji: '⚠️', className: 'risk-medium' },
  alto:   { label: 'Risco Alto',   emoji: '🚨', className: 'risk-high' },
};

export default function RiskBadge({ level }) {
  const cfg = config[level] || config.baixo;
  return (
    <span className={`risk-badge ${cfg.className}`} role="status" aria-label={cfg.label}>
      <span aria-hidden="true">{cfg.emoji}</span> {cfg.label}
    </span>
  );
}
