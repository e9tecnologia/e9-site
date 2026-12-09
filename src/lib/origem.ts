// De onde a pessoa veio. Fica só no navegador (sessionStorage, sem cookie)
// e só chega à E9 se ela enviar o formulário.
export type Origem = {
  fonte?: string;
  meio?: string;
  campanha?: string;
  entrada?: string;
  referencia?: string;
};

const CHAVE = "e9-origem";

function origemAtual(): Origem {
  const q = new URLSearchParams(window.location.search);
  let referencia = "";
  try {
    const host = document.referrer ? new URL(document.referrer).hostname : "";
    if (host && host !== window.location.hostname) referencia = host;
  } catch {
    // referrer inválido: segue sem ele
  }
  return {
    fonte: q.get("utm_source") ?? "",
    meio: q.get("utm_medium") ?? "",
    campanha: q.get("utm_campaign") ?? "",
    entrada: window.location.pathname,
    referencia,
  };
}

// Guarda só a primeira página da visita.
export function registrarOrigem(): void {
  try {
    if (!sessionStorage.getItem(CHAVE)) {
      sessionStorage.setItem(CHAVE, JSON.stringify(origemAtual()));
    }
  } catch {
    // navegador sem armazenamento: o formulário funciona sem a origem
  }
}

export function lerOrigem(): Origem {
  try {
    return JSON.parse(sessionStorage.getItem(CHAVE) ?? "{}");
  } catch {
    return {};
  }
}
