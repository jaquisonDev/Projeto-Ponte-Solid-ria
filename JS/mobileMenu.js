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

const accountMenu = document.getElementById("account-menu");
const accountMenuToggle = accountMenu
  ? accountMenu.querySelector(".account-menu-toggle")
  : null;
const accountMenuMedia = window.matchMedia("(max-width: 1024px)");

if (accountMenu && accountMenuToggle) {
  const updateAccountMenuState = () => {
    accountMenuToggle.setAttribute(
      "aria-expanded",
      String(accountMenu.open),
    );
  };

  const syncAccountMenu = () => {
    accountMenu.open = false;
    updateAccountMenuState();
  };

  accountMenu.addEventListener("toggle", updateAccountMenuState);
  accountMenu.addEventListener("click", (event) => {
    if (!accountMenuMedia.matches && event.target.closest("summary")) {
      event.preventDefault();
    }
  });
  document.addEventListener("click", (event) => {
    if (
      accountMenuMedia.matches &&
      accountMenu.open &&
      !accountMenu.contains(event.target)
    ) {
      accountMenu.open = false;
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && accountMenuMedia.matches && accountMenu.open) {
      accountMenu.open = false;
      accountMenuToggle.focus();
    }
  });
  accountMenuMedia.addEventListener("change", syncAccountMenu);
  syncAccountMenu();
}

const mobileLogout = document.getElementById("logout-mobile");

if (mobileLogout) {
  mobileLogout.addEventListener("click", () => {
    sessionStorage.removeItem("userActive");
    location.href = "./index.html";
  });
}
