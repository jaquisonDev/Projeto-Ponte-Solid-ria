import { processingData } from "./ultils/contributionPage.js";
import { renderDonorInformation } from "./ultils/contributionPage.js";

const btnContribution = document.getElementById("btn-contribution");
const form = document.getElementById("form");
const optionIntitution = document.querySelector("#opcao-instituto");
const areaBodyModal = document.getElementById("body-modal");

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

const divNameDonor = document.createElement("div");
const divDataNasc = document.createElement("div");
const typeContribution = document.createElement("div");
const institutionSelected = document.createElement("div");
const valueDonation = document.createElement("div");

const infos = localStorage.getItem("info-donation");
const datas = JSON.parse(infos);

console.log(datas);

// divNameDonor.innerHTML = `<strong>${}</strong>`;

renderDonorInformation(areaBodyModal);
