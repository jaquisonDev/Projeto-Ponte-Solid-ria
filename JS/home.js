import { dados } from "./ultils/homePage.js";
import { objectDefault } from "./ultils/homePage.js";
import { userLoggedName } from "./ultils/homePage.js";

const form = document.getElementById("formModal");
const button = document.getElementById("btn_modal");
const formError = document.getElementById("form-error");
const nameUserLogged = document.getElementById("nameUserLogged");
const btnLogout = document.getElementById("logout");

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
  if (!form.reportValidity()) return;

  formError.hidden = true;
  button.disabled = true;

  try {
    const data = new FormData(form);
    const arquivo = data.get("file");
    const title = data.get("name_institution");
    const titleBadge = data.get("tipo_do_assunto");
    const descricao = data.get("description");
    const rawInstitutionLink = String(data.get("institution_link") || "").trim();
    let institutionLink = "";

    if (rawInstitutionLink) {
      try {
        const parsedLink = new URL(rawInstitutionLink);
        if (!["http:", "https:"].includes(parsedLink.protocol)) {
          throw new TypeError("O link precisa usar HTTP ou HTTPS.");
        }
        institutionLink = parsedLink.href;
      } catch {
        formError.textContent =
          "Informe um link válido começando com http:// ou https://.";
        formError.hidden = false;
        return;
      }
    }

    const imagem =
      arquivo instanceof File && arquivo.size > 0
        ? await readFileAsDataUrl(arquivo)
        : "";

    dados(imagem, titleBadge, title, descricao, institutionLink);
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

const logout = () => {
  sessionStorage.removeItem("userActive");
  location.href = "./index.html";
};

btnLogout.addEventListener("click", logout);

userLoggedName(nameUserLogged);

objectDefault();
