import { dados } from "./ultils/homePage.js";
import { objectDefault } from "./ultils/homePage.js";

const form = document.getElementById("formModal");
const button = document.getElementById("btn_modal");

button.addEventListener("click", () => {
  const data = new FormData(form);

  const arquivo = data.get("file");
  const title = data.get("name_institution");
  const titleBadge = data.get("tipo_do_assunto");
  const descricao = data.get("description");

  const imagem = arquivo && arquivo.name ? `./images/${arquivo.name}` : "";

  dados(imagem, titleBadge, title, descricao);
  form.reset();
  console.log(localStorage.getItem("info"));

  location.href = "./projects.html";
});

objectDefault();
