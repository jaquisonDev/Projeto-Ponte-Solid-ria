const form = document.getElementById("form");
const formModal = document.getElementById("formModal");
const btnLogar = document.getElementById("btn-logar");
const btnModal = document.getElementById("btnModal");
const msgSuccess = document.getElementById("msgSuccess");

form.addEventListener("submit", (e) => e.preventDefault());
formModal.addEventListener("submit", (e) => e.preventDefault());

let userList = JSON.parse(sessionStorage.getItem("logged")) || [];

btnModal.addEventListener("click", () => {
  const infos = new FormData(formModal);

  const userOrEmail = infos.get("user-email");
  const userType = infos.get("user-type");
  const userPassword = infos.get("password");

  if (!userOrEmail || !userType || !userPassword) {
    alert("Preencha todos os campos");
    return;
  }

  userList.push({
    user: userOrEmail,
    accountType: userType,
    passwords: userPassword,
  });

  sessionStorage.setItem("logged", JSON.stringify(userList));

  formModal.reset();
  msgSuccess.style.display = "flex";
  setTimeout(() => {
    msgSuccess.style.display = "none";
  }, 5000);
});

btnLogar.addEventListener("click", () => {
  const infos = new FormData(form);

  const userOrEmail = infos.get("user-email");
  const userType = infos.get("user-type");
  const userPassword = infos.get("password");

  const userLogged = JSON.parse(sessionStorage.getItem("logged")) || [];

  console.log(userOrEmail);
  console.log(userType);
  console.log(userPassword);
  console.log(userLogged);

  const userFound = userLogged.find(
    (info) =>
      userOrEmail === info.user &&
      userType === info.accountType &&
      userPassword === info.passwords,
  );

  console.log(userFound);

  const existsUserName = userFound.find((info) => {
    if (userOrEmail === info.user) true;
    else false;
  });

  console.log(existsUserName);

  if (userFound) {
    sessionStorage.setItem("userActive", JSON.stringify(userFound));
    location.href = "home.html";
    return;
  }

  alert("Opa! Você ainda não tem cadastro :(... Faça seu cadastro!");
});
