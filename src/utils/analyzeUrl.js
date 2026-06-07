// Utilitário de análise de URL — KAN-7
// Verifica HTTPS, domínios suspeitos, padrões de phishing e retorna nível de risco.

const suspiciousKeywords = [
  "login", "conta", "seguro", "verify", "update", "confirm", "secure",
  "bank", "paypal", "itau", "bradesco", "santander", "caixa", "bb",
  "nubank", "inter", "receita", "sefaz", "detran", "correios",
  "free", "gratis", "premio", "ganhou", "sorteio", "click"
];

const suspiciousTlds = [
  ".xyz", ".top", ".click", ".tk", ".ml", ".ga", ".cf", ".gq",
  ".work", ".loan", ".win", ".bid", ".webcam", ".country"
];

const suspiciousPatterns = [
  /\d{4,}/, // muitos números no domínio
  /(-{2,})/, // múltiplos hífens
  /(secure|login|verify|update|confirm|account).*\.(com|net|org|br)/i,
];

/**
 * Analisa uma URL e retorna avaliação de risco
 * @param {string} url
 * @returns {{ riskLevel: string, reasons: string[], isHttps: boolean, domain: string }}
 */
export function analyzeUrl(url) {
  const reasons = [];
  let riskScore = 0;

  let parsedUrl;
  try {
    // Adiciona protocolo se não tiver para conseguir fazer o parse
    const toparse = url.startsWith("http") ? url : "https://" + url;
    parsedUrl = new URL(toparse);
  } catch {
    return {
      riskLevel: "alto",
      reasons: ["URL inválida ou malformada."],
      isHttps: false,
      domain: url
    };
  }

  const isHttps = parsedUrl.protocol === "https:";
  const domain = parsedUrl.hostname;
  const fullUrl = parsedUrl.toString().toLowerCase();

  // Verificação de HTTPS
  if (!isHttps) {
    reasons.push("Não utiliza HTTPS — conexão não criptografada.");
    riskScore += 3;
  }

  // TLD suspeito
  const matchedTld = suspiciousTlds.find(tld => domain.endsWith(tld));
  if (matchedTld) {
    reasons.push(`Domínio com extensão suspeita: "${matchedTld}".`);
    riskScore += 3;
  }

  // Palavras-chave suspeitas no domínio
  const matchedKeywords = suspiciousKeywords.filter(kw => domain.includes(kw));
  if (matchedKeywords.length > 0) {
    reasons.push(`Palavras suspeitas no domínio: ${matchedKeywords.join(", ")}.`);
    riskScore += matchedKeywords.length * 2;
  }

  // Padrões suspeitos no domínio
  for (const pattern of suspiciousPatterns) {
    if (pattern.test(domain)) {
      reasons.push("Domínio com padrão suspeito (números excessivos ou hífens múltiplos).");
      riskScore += 2;
      break;
    }
  }

  // URL muito longa
  if (fullUrl.length > 100) {
    reasons.push("URL excessivamente longa — comum em links de phishing.");
    riskScore += 2;
  }

  // IP no lugar de domínio
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(domain)) {
    reasons.push("URL aponta para um endereço IP diretamente — altamente suspeito.");
    riskScore += 5;
  }

  let riskLevel = "baixo";
  if (riskScore >= 5) riskLevel = "alto";
  else if (riskScore >= 2) riskLevel = "médio";

  if (reasons.length === 0) {
    reasons.push("Nenhum indicador de risco encontrado.");
  }

  return { riskLevel, reasons, isHttps, domain, riskScore };
}
