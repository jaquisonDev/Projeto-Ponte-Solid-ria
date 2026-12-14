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

const infos = localStorage.getItem("info-donation");
const data = JSON.parse(infos);
console.log(data);

data.map((infos) => {
  const divNameDonor = document.createElement("div");
  const divDataNasc = document.createElement("div");
  const typeContribution = document.createElement("div");
  const institutionSelected = document.createElement("div");
  const valueDonation = document.createElement("div");

  divNameDonor.innerHTML = `Nome do doador: <strong>${infos.name}</strong>`;
  divDataNasc.innerHTML = `Data de Nasc.: <strong>${infos.dataNasc}</strong>`;
  typeContribution.innerHTML = `Tipo pagamento: <strong>${infos.typeOptionsDonations}</strong>`;
  institutionSelected.innerHTML = `Instituição Selecionada: <strong>${infos.institutionSelected}</strong>`;
  valueDonation.innerHTML = `Valor da doação R$: <strong>${infos.valueDonation}</strong>`;

  areaBodyModal.append(
    divNameDonor,
    divDataNasc,
    typeContribution,
    institutionSelected,
    valueDonation,
  );
});

renderDonorInformation(areaBodyModal);
