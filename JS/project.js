import { renderizarCards } from "./ultils/projectPage.js";
import { objectDefault, userLoggedName } from "./ultils/homePage.js";

const servicesForVolunteers = objectDefault();

const btnMenus = document.querySelectorAll(".card-project");
const areaCardProject = document.querySelector(".area-card-project");
const areaModal = document.getElementById("area-modal");
const modalTitle = document.getElementById("exampleModalLabel");
const nameUserLogged = document.getElementById("nameUserLogged");
const btnLogout = document.getElementById("logout");

btnMenus.forEach((element) => {
  element.addEventListener("click", () => {
    btnMenus.forEach((el) => el.classList.remove("active"));
    element.classList.add("active");
  });
});

// Mantém o clique (active) funcionando nos cards antigos e nos novos
if (areaCardProject) {
  areaCardProject.addEventListener("click", (e) => {
    const cardClicado = e.target.closest(".card-project");
    if (cardClicado) {
      const todosCards = areaCardProject.querySelectorAll(".card-project");
      todosCards.forEach((el) => el.classList.remove("active"));
      cardClicado.classList.add("active");
    }
  });
}

renderizarCards(areaCardProject);

const normalizarTexto = (texto) =>
  texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

const encontrarServico = (tituloProjeto) => {
  const tituloNormalizado = normalizarTexto(tituloProjeto);

  const servicoPorNome = servicesForVolunteers.find((servico) => {
    const nomeNormalizado = normalizarTexto(servico.nameProject);
    return (
      nomeNormalizado.includes(tituloNormalizado) ||
      tituloNormalizado.includes(normalizarTexto(servico.nameProject))
    );
  });

  if (servicoPorNome) return servicoPorNome;

  return servicesForVolunteers.find((servico) => {
    const palavrasProjeto = tituloNormalizado.split(/\s+/);
    const nomeNormalizado = normalizarTexto(servico.nameProject);
    return palavrasProjeto.some(
      (palavra) => palavra.length > 3 && nomeNormalizado.includes(palavra),
    );
  });
};

if (areaCardProject && areaModal) {
  areaCardProject
    .querySelectorAll(".btn_link_volunteering")
    .forEach((botao) => {
      botao.dataset.bsToggle = "modal";
      botao.dataset.bsTarget = "#exampleModalToggle";
    });

  areaCardProject.addEventListener("click", (event) => {
    const botaoVoluntariado = event.target.closest(".btn_link_volunteering");
    if (!botaoVoluntariado) return;

    const card = botaoVoluntariado.closest(".card-project");
    const tituloProjeto =
      card?.querySelector("h3")?.textContent?.trim() || "Projeto";
    const servico = encontrarServico(tituloProjeto);

    areaModal.replaceChildren();

    const details = document.createElement("details");
    details.classList.add("project-accordion");
    details.open = true;

    const summary = document.createElement("summary");
    summary.textContent = servico?.service || "Oportunidade de voluntariado";

    const description = document.createElement("p");
    description.textContent =
      servico?.description ||
      "Entre em contato com o projeto para conhecer as atividades disponíveis.";

    details.append(summary, description);
    areaModal.append(details);

    if (modalTitle) {
      modalTitle.textContent = servico?.nameProject || tituloProjeto;
    }
  });
}

btnLogout.addEventListener("click", () => {
  sessionStorage.removeItem("userActive");
  location.href = "./index.html";
});

userLoggedName(nameUserLogged);
