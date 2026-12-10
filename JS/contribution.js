import { processingData } from "./ultils/contributionPage.js";

const btnContribution = document.getElementById("btn-contribution");
const form = document.getElementById("form");

form.addEventListener("submit", (e) => e.preventDefault());

processingData(btnContribution, form);
