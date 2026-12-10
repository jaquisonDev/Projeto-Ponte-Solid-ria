import { renderAccordion } from "./ultils/volunteeringPage.js";

const areaCardProject = document.querySelector(".area-card-project");
const areaModal = document.getElementById("area-modal");
const modalTitle = document.getElementById("exampleModalLabel");

renderAccordion(areaCardProject, areaModal, modalTitle);
