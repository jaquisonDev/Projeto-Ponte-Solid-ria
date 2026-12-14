import { dados } from "./ultils/homePage.js";
import { objectDefault } from "./ultils/homePage.js";

const form = document.getElementById("formModal");
const button = document.getElementById("btn_modal");
const formError = document.getElementById("form-error");
const menuHamburguer = document.querySelector(".menu-hamburguer");
const listMenuMobile = document.getElementById("list-menu-mobile");

const readFileAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.addEventListener(
      "load",
      () => {
        if (typeof reader.result !== "string") {
          reject(new Error("Não foi possível ler a imagem selecionada."));
          return;
        }

        resolve(reader.result);
      },
      { once: true },
    );
    reader.addEventListener(
      "error",
      () => reject(reader.error ?? new Error("Não foi possível ler a imagem.")),
      { once: true },
    );

    reader.readAsDataURL(file);
  });

button.addEventListener("click", async (event) => {
  event.preventDefault();
  formError.hidden = true;
  button.disabled = true;

  try {
    const data = new FormData(form);
    const arquivo = data.get("file");
    const title = data.get("name_institution");
    const titleBadge = data.get("tipo_do_assunto");
    const descricao = data.get("description");
    const imagem =
      arquivo instanceof File && arquivo.size > 0
        ? await readFileAsDataUrl(arquivo)
        : "";

    dados(imagem, titleBadge, title, descricao);
    form.reset();
    location.href = "./projects.html";
  } catch (error) {
    console.error("Erro ao cadastrar a instituição:", error);
    formError.textContent =
      "Não foi possível carregar ou salvar a imagem. Verifique o arquivo e o espaço disponível no navegador e tente novamente.";
    formError.hidden = false;
  } finally {
    button.disabled = false;
  }
});

menuHamburguer.addEventListener("click", () => {
  // alert("Você clicou no menu hamburguer");
  listMenuMobile.style.display = "block";
});

objectDefault();
