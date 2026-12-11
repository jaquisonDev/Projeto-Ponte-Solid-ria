import { processingData } from "./ultils/contributionPage.js";

const btnContribution = document.getElementById("btn-contribution");
const form = document.getElementById("form");
const optionIntitution = document.querySelector("#opcao-instituto");

form.addEventListener("submit", (e) => e.preventDefault());

processingData(btnContribution, form, optionIntitution);

const opt = localStorage.getItem("servicesForVolunteers");
const arrayOpt = JSON.parse(opt);

if (arrayOpt && Array.isArray(arrayOpt)) {
  arrayOpt.map((el, index) => {
    const option = document.createElement("option");
    option.innerText = el.nameProject;
    optionIntitution.appendChild(option);
  });
}
