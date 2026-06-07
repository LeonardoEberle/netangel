// KAN-5 — Dicionário de Gatilhos
// Lista configurável de palavras e expressões associadas a golpes,
// categorizada por tipo de golpe.

export const triggers = {
  urgencia: [
    "urgente", "imediato", "agora", "último prazo", "expira hoje",
    "oferta por tempo limitado", "não perca", "só hoje", "em breve acaba",
    "corra", "prazo final", "limitado", "restam poucas vagas", "aja agora",
    "responda já", "antes que acabe", "promoção relâmpago", "oferta especial",
    "ação necessária", "necessário agir", "tempo esgotando",
    "última chance", "últimas unidades", "encerramento hoje",
    "resposta imediata", "regularize agora", "evite bloqueio",
    "não ignore", "atenção imediata", "prazo expirado"
  ],
  medo: [
    "conta suspensa", "acesso bloqueado", "atividade suspeita", "senha comprometida",
    "você foi hackeado", "vírus detectado", "perda de dados", "processo judicial",
    "dívida pendente", "ação legal", "cancelamento imediato", "irregularidade",
    "fraude identificada", "CPF irregular", "bloqueio judicial", "multa",
    "cadastro negativo", "negativado",
    "tentativa de invasão", "conta comprometida", "movimentação suspeita",
    "acesso não autorizado", "sua conta será encerrada",
    "problema de segurança", "risco de bloqueio", "pendência financeira",
    "nome protestado", "restrição no CPF", "cobrança judicial",
    "mandado judicial", "investigação em andamento"
  ],
  ganancia: [
    "você ganhou", "parabéns", "prêmio", "sorteado", "dinheiro fácil",
    "renda extra", "investimento garantido", "lucro certo", "sem risco",
    "retorno de 100%", "oportunidade única", "milionário", "riqueza rápida",
    "bônus especial", "desconto exclusivo", "cashback", "reembolso",
    "vale-presente", "gift card",
    "saque disponível", "saldo disponível", "crédito liberado",
    "dinheiro na hora", "ganhos garantidos", "alta rentabilidade",
    "retorno imediato", "pix premiado", "premiação exclusiva",
    "benefício liberado", "valor a receber", "herança",
    "loteria", "sorteio exclusivo", "renda passiva"
    
  ],
  phishing: [
    "clique aqui", "acesse o link", "confirme seus dados", "atualize seu cadastro",
    "verifique sua conta", "login necessário", "autenticação pendente",
    "confirme sua identidade", "dados bancários", "número do cartão",
    "código de segurança", "senha temporária", "token", "código de verificação",
    "redefinir senha", "validar conta", "sincronizar conta",
    "atualização obrigatória", "confirmar acesso", "faça login",
    "verificação necessária", "acesse sua conta",
    "informações cadastrais", "dados pessoais",
    "documento em anexo", "baixar anexo", "abrir arquivo",
    "escaneie o qr code", "qr code", "pix copia e cola"
  ]
};

export const categoryLabels = {
  urgencia: "Urgência",
  medo: "Medo",
  ganancia: "Ganância",
  phishing: "Phishing / Roubo de Dados"
};

export const categoryColors = {
  urgencia: "#f59e0b",
  medo: "#ef4444",
  ganancia: "#10b981",
  phishing: "#8b5cf6"
};
