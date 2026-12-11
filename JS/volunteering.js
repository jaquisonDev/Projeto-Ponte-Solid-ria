import { renderAccordion } from "./ultils/volunteeringPage.js";

const areaCardProject = document.querySelector(".area-card-project");
const areaModal = document.getElementById("area-modal");
const modalTitle = document.getElementById("exampleModalLabel");
const btnModalForm = document.getElementById("btn-modal-form");
const form = document.getElementById("form");

renderAccordion(areaCardProject, areaModal, modalTitle);

form.addEventListener("submit", (e) => e.preventDefault());

btnModalForm.addEventListener("click", () => {
  const data = new FormData(form);
  const email = data.get("email");
});
