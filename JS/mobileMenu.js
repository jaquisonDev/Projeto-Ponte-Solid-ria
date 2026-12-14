const menuHamburguer = document.querySelector(".menu-hamburguer");
const listMenuMobile = document.getElementById("list-menu-mobile");

if (menuHamburguer && listMenuMobile) {
  menuHamburguer.setAttribute("role", "button");
  menuHamburguer.setAttribute("tabindex", "0");
  menuHamburguer.setAttribute("aria-expanded", "false");
  menuHamburguer.setAttribute("aria-controls", "list-menu-mobile");

  const toggleMenu = () => {
    const isOpen = listMenuMobile.style.display === "block";

    listMenuMobile.style.display = isOpen ? "none" : "block";
    menuHamburguer.setAttribute("aria-expanded", String(!isOpen));
  };

  menuHamburguer.addEventListener("click", toggleMenu);
  menuHamburguer.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleMenu();
    }
  });
}
