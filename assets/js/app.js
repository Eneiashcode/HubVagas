// Renderiza vagas na tela
async function renderVagas() {
  const vagas = await fetchVagas();
  const jobsContainer = document.getElementById("jobs");
  const searchInput = document.getElementById("search");
  const filterArea = document.getElementById("filterArea");
  const filterCidade = document.getElementById("filterCidade");

  function renderList() {
    const search = searchInput.value.toLowerCase();
    const area = filterArea.value;
    const cidade = filterCidade.value;

    jobsContainer.innerHTML = "";

    vagas
      .filter(v =>
        (v["Título da Vaga"] && v["Título da Vaga"].toLowerCase().includes(search)) ||
        (v["Empresa"] && v["Empresa"].toLowerCase().includes(search)) ||
        (v["Descrição curta"] && v["Descrição curta"].toLowerCase().includes(search))
      )
      .filter(v => (area ? v["Área"] === area : true))
      .filter(v => (cidade ? v["Local/Modelo de trabalho"].includes(cidade) : true))
      .forEach(vaga => {
        const card = document.createElement("div");
        card.className = "job-card";

        card.innerHTML = `
          <div class="job-title">${vaga["Título da Vaga"]}</div>
          <div class="job-info">🏦 Empresa: ${vaga["Empresa"]}</div>
          <div class="job-info">📍 Local: ${vaga["Local/Modelo de trabalho"]}</div>
          <div class="job-info">📅 Publicada em: ${vaga["Data da publicação"]}</div>
          <div class="job-info">🔗 <a href="${vaga["Link oficial ou contato"]}" target="_blank">Ver mais</a></div>

          ${vaga["Área"] ? `<div class="job-info">📂 Área: ${vaga["Área"]}</div>` : ""}
          ${vaga["Nível"] ? `<div class="job-info">📈 Nível: ${vaga["Nível"]}</div>` : ""}
          ${vaga["Descrição curta"] ? `<div class="job-info">📝 ${vaga["Descrição curta"]}</div>` : ""}
          ${vaga["Faixa salarial/benefícios"] ? `<div class="job-info">💰 ${vaga["Faixa salarial/benefícios"]}</div>` : ""}

          ${vaga["Endosso ( ex: Nome do recrutador que confirmou)"] ? `
          <div class="endorsement">
            ✅ <strong>Vaga Confirmada</strong><br>
            👤 ${vaga["Endosso ( ex: Nome do recrutador que confirmou)"]}
          </div>` : ""}
        `;

        jobsContainer.appendChild(card);
      });
  }

  searchInput.addEventListener("input", renderList);
  filterArea.addEventListener("change", renderList);
  filterCidade.addEventListener("change", renderList);

  renderList();
}

// Inicializa
renderVagas();
