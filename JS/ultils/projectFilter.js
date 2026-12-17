// Remove acentos e transforma o texto em uma chave simples para comparacoes consistentes.
export const normalizarTipoAtendimento = (tipo) =>
  String(tipo ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, " ");

// Aplica o estado visual e de acessibilidade ao filtro atualmente selecionado.
const atualizarFiltroAtivo = (filtros, filtroSelecionado) => {
  filtros.forEach((filtro) => {
    const estaSelecionado = filtro === filtroSelecionado;
    filtro.classList.toggle("active", estaSelecionado);
    filtro.setAttribute("aria-pressed", String(estaSelecionado));
  });
};

// Mostra todos os cards ou apenas os cards cujo tipo coincide com o filtro.
const aplicarFiltro = (tipoSelecionado) => {
  const cards = document.querySelectorAll(".area-card-project .card-project");
  const tipoNormalizado = normalizarTipoAtendimento(tipoSelecionado);
  const mostrarTodos = tipoNormalizado === "todos";

  cards.forEach((card) => {
    const tipoCard = normalizarTipoAtendimento(card.dataset.tipo);
    card.hidden = !mostrarTodos && tipoCard !== tipoNormalizado;
  });
};

// Inicializa clique e teclado para os botoes separados dos cards de projetos.
export const inicializarFiltroProjetos = () => {
  const filtros = Array.from(
    document.querySelectorAll(".area-projects [data-filtro]"),
  );

  if (filtros.length === 0) return;

  // Executa o filtro inicial para garantir um estado consistente ao carregar a pagina.
  aplicarFiltro("todos");

  filtros.forEach((filtro) => {
    const selecionarFiltro = () => {
      atualizarFiltroAtivo(filtros, filtro);
      aplicarFiltro(filtro.dataset.filtro);
    };

    // Permite ativar o filtro com mouse ou toque.
    filtro.addEventListener("click", selecionarFiltro);

    // Mantem os botoes DIV acessiveis ao permitir ativacao por teclado.
    filtro.addEventListener("keydown", (evento) => {
      if (evento.key === "Enter" || evento.key === " ") {
        evento.preventDefault();
        selecionarFiltro();
      }
    });
  });
};
