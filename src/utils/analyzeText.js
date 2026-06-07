// Utilitário central de análise de texto baseado no dicionário de gatilhos
import { triggers, categoryLabels } from '../data/triggers';

/**
 * Analisa um texto e retorna os gatilhos encontrados, categorias e nível de risco.
 * @param {string} text
 * @returns {{ found: Array, riskLevel: string, riskScore: number, categories: string[] }}
 */
export function analyzeText(text) {
  if (!text || text.trim().length === 0) {
    return { found: [], riskLevel: "baixo", riskScore: 0, categories: [] };
  }

  const lowerText = text.toLowerCase();
  const found = [];
  const categoriesHit = new Set();

  for (const [category, words] of Object.entries(triggers)) {
    for (const word of words) {
      if (lowerText.includes(word.toLowerCase())) {
        found.push({ word, category, label: categoryLabels[category] });
        categoriesHit.add(category);
      }
    }
  }

  const score = found.length;
  let riskLevel = "baixo";
  if (score >= 5) riskLevel = "alto";
  else if (score >= 2) riskLevel = "médio";

  return {
    found,
    riskLevel,
    riskScore: score,
    categories: [...categoriesHit]
  };
}
