import { processingData } from "./ultils/contributionPage.js";
import { renderDonorInformation } from "./ultils/contributionPage.js";
import { downloadReceipt } from "./ultils/contributionPage.js";

const btnContribution = document.getElementById("btn-contribution-donation");
const form = document.getElementById("form");
const optionIntitution = document.querySelector("#opcao-instituto");
const areaBodyModal = document.getElementById("body-modal");
const btnReceipt = document.getElementById("btn-contribution-receipt");
const btnDonation = document.getElementById("btn-contribution-donation");
const btnDownload = document.getElementById("btn_modal");

form.addEventListener("submit", (e) => e.preventDefault());

processingData(btnContribution, form, btnReceipt, btnDonation);

const opt = localStorage.getItem("servicesForVolunteers");
const arrayOpt = JSON.parse(opt);

if (arrayOpt && Array.isArray(arrayOpt)) {
  arrayOpt.map((el, index) => {
    const option = document.createElement("option");
    option.innerText = el.nameProject;
    optionIntitution.appendChild(option);
  });
}

btnReceipt.addEventListener("click", () => {
  let latestInfos = null;

  try {
    latestInfos = JSON.parse(localStorage.getItem("info-donation"));
  } catch {
    localStorage.removeItem("info-donation");
  }

  renderDonorInformation(areaBodyModal, latestInfos);
});

btnDownload.addEventListener("click", () => {
  let latestInfos = null;

  try {
    latestInfos = JSON.parse(localStorage.getItem("info-donation"));
  } catch {
    localStorage.removeItem("info-donation");
  }

  downloadReceipt(latestInfos);
});
