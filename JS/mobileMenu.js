const menuHamburguer = document.querySelector(".menu-hamburguer");
const listMenuMobile = document.getElementById("list-menu-mobile");

if (menuHamburguer && listMenuMobile) {
  const menuMobile = menuHamburguer.closest(".menu-mobile");

  menuHamburguer.setAttribute("tabindex", "0");
  menuHamburguer.setAttribute("aria-expanded", "false");
  menuHamburguer.setAttribute("aria-controls", "list-menu-mobile");

  const toggleMenu = () => {
    const isOpen = listMenuMobile.style.display === "block";

    listMenuMobile.style.display = isOpen ? "none" : "block";
    menuHamburguer.setAttribute("aria-expanded", String(!isOpen));
  };

  menuHamburguer.addEventListener("click", toggleMenu);

  document.addEventListener("click", (event) => {
    if (
      listMenuMobile.style.display === "block" &&
      menuMobile &&
      !menuMobile.contains(event.target)
    ) {
      listMenuMobile.style.display = "none";
      menuHamburguer.setAttribute("aria-expanded", "false");
    }
  });
}
