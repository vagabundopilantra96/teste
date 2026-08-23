// ----------------------------------------------------
// 1. Referências aos elementos da página
// ----------------------------------------------------
const listaReceitasEl = document.getElementById("lista-receitas");
const campoBuscaEl = document.getElementById("campo-busca");
const filtrosEl = document.getElementById("filtros");
const mensagemVaziaEl = document.getElementById("mensagem-vazio");

const modalFundoEl = document.getElementById("modal-fundo");
const modalConteudoEl = document.getElementById("modal-conteudo");
const fecharModalEl = document.getElementById("fechar-modal");

// Guarda qual categoria está selecionada no momento ("Todas" = sem filtro)
let categoriaAtual = "Todas";

// ----------------------------------------------------
// 2. Criar os botões de categoria automaticamente
// ----------------------------------------------------
function montarFiltros() {
  const categorias = ["Todas", ...new Set(receitas.map((r) => r.categoria))];

  filtrosEl.innerHTML = categorias
    .map(
      (cat) =>
        `<button class="botao-filtro ${cat === categoriaAtual ? "ativo" : ""}" data-categoria="${cat}">
          ${cat}
        </button>`
    )
    .join("");

  // Adiciona o clique em cada botão
  document.querySelectorAll(".botao-filtro").forEach((botao) => {
    botao.addEventListener("click", () => {
      categoriaAtual = botao.dataset.categoria;
      montarFiltros(); // redesenha os botões para marcar o ativo
      renderizarReceitas();
    });
  });
}

// ----------------------------------------------------
// 3. Filtrar receitas com base na busca + categoria
// ----------------------------------------------------
function filtrarReceitas() {
  const termo = campoBuscaEl.value.trim().toLowerCase();

  return receitas.filter((receita) => {
    const combinaCategoria =
      categoriaAtual === "Todas" || receita.categoria === categoriaAtual;

    const combinaBusca =
      receita.titulo.toLowerCase().includes(termo) ||
      receita.ingredientes.some((ing) => ing.toLowerCase().includes(termo));

    return combinaCategoria && combinaBusca;
  });
}

// ----------------------------------------------------
// 4. Desenhar os cards de receita na tela
// ----------------------------------------------------
function renderizarReceitas() {
  const receitasFiltradas = filtrarReceitas();

  mensagemVaziaEl.hidden = receitasFiltradas.length !== 0;

  listaReceitasEl.innerHTML = receitasFiltradas
    .map(
      (receita) => `
      <article class="card-receita" data-id="${receita.id}">
        <img src="${receita.imagem}" alt="${receita.titulo}" loading="lazy" />
        <div class="card-info">
          <span class="card-categoria">${receita.categoria}</span>
          <h2>${receita.titulo}</h2>
          <p class="card-tempo">⏱ ${receita.tempoMinutos} min</p>
        </div>
      </article>
    `
    )
    .join("");

  // Adiciona o clique em cada card para abrir o modal de detalhes
  document.querySelectorAll(".card-receita").forEach((card) => {
    card.addEventListener("click", () => {
      const id = Number(card.dataset.id);
      abrirModal(id);
    });
  });
}

// ----------------------------------------------------
// 5. Modal com os detalhes da receita
// ----------------------------------------------------
function abrirModal(id) {
  const receita = receitas.find((r) => r.id === id);
  if (!receita) return;

  modalConteudoEl.innerHTML = `
    <img src="${receita.imagem}" alt="${receita.titulo}" class="modal-imagem" />
    <span class="card-categoria">${receita.categoria}</span>
    <h2>${receita.titulo}</h2>
    <p class="card-tempo">⏱ ${receita.tempoMinutos} min</p>

    <h3>Ingredientes</h3>
    <ul>
      ${receita.ingredientes.map((ing) => `<li>${ing}</li>`).join("")}
    </ul>

    <h3>Modo de preparo</h3>
    <ol>
      ${receita.modoPreparo.map((passo) => `<li>${passo}</li>`).join("")}
    </ol>
  `;

  modalFundoEl.hidden = false;
}

function fecharModal() {
  modalFundoEl.hidden = true;
}

fecharModalEl.addEventListener("click", fecharModal);
modalFundoEl.addEventListener("click", (evento) => {
  // fecha o modal só se clicar no fundo escuro, não dentro da caixa
  if (evento.target === modalFundoEl) fecharModal();
});

// ----------------------------------------------------
// 6. Busca em tempo real
// ----------------------------------------------------
campoBuscaEl.addEventListener("input", renderizarReceitas);

// ----------------------------------------------------
// 7. Inicialização
// ----------------------------------------------------
montarFiltros();
renderizarReceitas();
