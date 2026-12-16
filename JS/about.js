import { userLoggedName } from "./ultils/homePage.js";

const nameUserLogged = document.getElementById("nameUserLogged");
const btnLogout = document.getElementById("logout");

btnLogout.addEventListener("click", () => {
  sessionStorage.removeItem("userActive");
  location.href = "./index.html";
});

userLoggedName(nameUserLogged);
