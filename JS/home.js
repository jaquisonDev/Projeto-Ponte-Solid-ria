import { dados } from "./ultils/homePage.js";
import { objectDefault } from "./ultils/homePage.js";
import { userLoggedName } from "./ultils/homePage.js";

const form = document.getElementById("formModal");
const button = document.getElementById("btn_modal");
const formError = document.getElementById("form-error");
const nameUserLogged = document.getElementById("nameUserLogged");
const nameUserLoggedMobile = document.getElementById("nameUserLoggedMobile");
const btnLogout = document.getElementById("logout");
const btnLogoutMobile = document.getElementById("logout-mobile");
const accountMenu = document.getElementById("account-menu");
const accountMenuToggle = accountMenu
  ? accountMenu.querySelector("summary")
  : null;
const accountMenuMedia = window.matchMedia("(max-width: 1024px)");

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

const logout = () => {
  sessionStorage.removeItem("userActive");
  location.href = "./index.html";
};

btnLogout.addEventListener("click", logout);
btnLogoutMobile.addEventListener("click", logout);

if (accountMenu && accountMenuToggle) {
  const updateAccountMenuState = () => {
    accountMenuToggle.setAttribute(
      "aria-expanded",
      String(accountMenu.open),
    );
  };

  const syncAccountMenu = () => {
    accountMenu.open = !accountMenuMedia.matches;
    updateAccountMenuState();
  };

  accountMenu.addEventListener("toggle", updateAccountMenuState);
  accountMenu.addEventListener("click", (event) => {
    if (!accountMenuMedia.matches && event.target.closest("summary")) {
      event.preventDefault();
    }
  });
  document.addEventListener("click", (event) => {
    if (
      accountMenuMedia.matches &&
      accountMenu.open &&
      !accountMenu.contains(event.target)
    ) {
      accountMenu.open = false;
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && accountMenuMedia.matches && accountMenu.open) {
      accountMenu.open = false;
      accountMenuToggle.focus();
    }
  });
  accountMenuMedia.addEventListener("change", syncAccountMenu);
  syncAccountMenu();
}

userLoggedName(nameUserLogged);
userLoggedName(nameUserLoggedMobile);

objectDefault();
