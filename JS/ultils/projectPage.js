import { lerDados } from "./homePage.js";

// ------------------------------------------Logica da pagina de projetos para renderização------------------------------------------
const data = lerDados();

export const badgeImagesObject = {
  criancas_e_adolescentes: "./images/crianca.png",
  criancas: "./images/crianca.png",
  assistencia_social: "./images/assistencia_social.png",
  assistencia: "./images/assistencia_social.png",
  inclusao_social: "./images/inclusao_social.png",
  inclusao: "./images/inclusao_social.png",
  saude: "./images/saude.png",
};

export const getBadgeImage = (title) => {
  if (!title) return null;

  const normalizedTitle = title
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^\w]+/g, "_");

  return badgeImagesObject[normalizedTitle] ?? null;
};

export const renderizarCards = (areaCardProject) => {
  if (areaCardProject && Array.isArray(data) && data.length > 0) {
    // Sem innerHTML = "" -> os cards do HTML permanecem intactos!

    data.forEach((item) => {
      const divCardProject = document.createElement("div");
      divCardProject.classList.add("card-project");

      // Guarda o tipo de atendimento no card para que ele possa ser filtrado.
      divCardProject.dataset.tipo = item.assunto ?? item.titleBadge ?? "";

      const divAreaImg = document.createElement("div");
      divAreaImg.classList.add("area-img");

      const imgAreaImage = document.createElement("img");
      imgAreaImage.src = item.imagem;
      imgAreaImage.alt = item.nome ?? item.title ?? "";

      const divAreaContentCard = document.createElement("div");
      divAreaContentCard.classList.add("area-card-content");

      const spanBadge = document.createElement("span");
      spanBadge.classList.add("area-card-project_badge");

      const divAreaBadge = document.createElement("div");
      divAreaBadge.classList.add("area-badge");

      const imgBadge = document.createElement("img");
      imgBadge.classList.add("instituto-maos");
      const badgeTitle = item.assunto ?? item.titleBadge ?? "";
      const badgeImage = getBadgeImage(badgeTitle);
      if (badgeImage) {
        imgBadge.src = badgeImage;
        imgBadge.alt = badgeTitle;
      } else {
        imgBadge.hidden = true;
      }

      const pBadgeTitle = document.createElement("p");
      pBadgeTitle.textContent = badgeTitle;

      const aDonation = document.createElement("a");
      aDonation.href = "./contribution.html";
      aDonation.textContent = "Faça sua doação";

      const h3Title = document.createElement("h3");
      h3Title.textContent = item.title;

      const pDescription = document.createElement("p");
      pDescription.classList.add("description-card");
      pDescription.textContent = item.descricao ?? "";

      const projectLink =
        typeof item.link === "string" ? item.link.trim() : "";
      const aLinkCard = projectLink ? document.createElement("a") : null;
      if (aLinkCard) {
        aLinkCard.classList.add("btn-link");
        aLinkCard.textContent = "Projeto";
        aLinkCard.href = projectLink;
        aLinkCard.target = "_blank";
        aLinkCard.rel = "noopener noreferrer";
      }

      const imageLink = document.createElement("img");
      imageLink.classList.add("image-link");
      imageLink.src = "./images/Arrow-button.png";
      imageLink.alt = "";

      const divAreaButton = document.createElement("div");
      divAreaButton.classList.add("area-button");

      const buttonVolunteering = document.createElement("button");
      buttonVolunteering.type = "button";
      buttonVolunteering.textContent = "Voluntariado";
      buttonVolunteering.classList.add("btn_link_volunteering");
      buttonVolunteering.dataset.bsToggle = "modal";
      buttonVolunteering.dataset.bsTarget = "#exampleModalToggle";

      const imageHeart = document.createElement("img");
      imageHeart.src = "./images/heart_white.png";
      imageHeart.alt = "imagem coração";

      // Montando a estrutura interna do novo card
      divAreaImg.appendChild(imgAreaImage);
      spanBadge.append(imgBadge, pBadgeTitle);
      divAreaBadge.append(spanBadge, aDonation);
      if (aLinkCard) {
        aLinkCard.appendChild(imageLink);
      }
      buttonVolunteering.appendChild(imageHeart);

      if (aLinkCard) {
        divAreaButton.appendChild(aLinkCard);
      }
      divAreaButton.appendChild(buttonVolunteering);
      divAreaContentCard.append(
        divAreaBadge,
        h3Title,
        pDescription,
        divAreaButton,
      );
      divCardProject.append(divAreaImg, divAreaContentCard);

      // Acrescenta o novo card logo após os cards que já existiam no HTML
      areaCardProject.appendChild(divCardProject);
    });
  }
};

// ------------------------------------------Logica da pagina de projetos para renderização dinamica------------------------------------------
