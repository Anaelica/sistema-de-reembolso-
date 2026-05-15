const STORAGE_KEY = "solicitacoes";

export function getSolicitacoes() {
  const data = localStorage.getItem(STORAGE_KEY);

  return data ? JSON.parse(data) : [];
}

export function saveSolicitacoes(solicitacoes) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(solicitacoes)
  );
}