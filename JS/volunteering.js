import { userLoggedName } from "./ultils/homePage.js";
import { renderAccordion } from "./ultils/volunteeringPage.js";

const areaCardProject = document.querySelector(".area-card-project");
const areaModal = document.getElementById("area-modal");
const modalTitle = document.getElementById("exampleModalLabel");
const form = document.getElementById("form");
const nameUserLogged = document.getElementById("nameUserLogged");
const btnLogout = document.getElementById("logout");

renderAccordion(areaCardProject, areaModal, modalTitle);

form.addEventListener("submit", (e) => e.preventDefault());

btnLogout.addEventListener("click", () => {
  sessionStorage.removeItem("userActive");
  location.href = "./index.html";
});

userLoggedName(nameUserLogged);
