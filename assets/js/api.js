// Lê vagas direto do Google Sheets (CSV publicado)
async function fetchVagas() {
  try {
    // 👉 Aqui você cola o link que copiou do Sheets (aquele que termina em ?output=csv)
    const response = await fetch("https://docs.google.com/spreadsheets/d/e/2PACX-1vRBchMG99MO1RHbwVaPNYMLo63AaHykpqdOoE7P8qqkoinnkxuKUuCJXQUswpSD51cnojTsP0bFTCJu/pub?output=csv");
    const data = await response.text();

    // Converte CSV em JSON
    const linhas = data.split("\n").map(l => l.split(","));
    const headers = linhas[0]; // primeira linha = nomes das colunas
    const vagas = linhas.slice(1).map(row => {
      let vaga = {};
      headers.forEach((h, i) => {
        vaga[h.trim()] = row[i] ? row[i].trim() : "";
      });
      return vaga;
    });

    return vagas;
  } catch (error) {
    console.error("Erro ao carregar vagas:", error);
    return [];
  }
}
