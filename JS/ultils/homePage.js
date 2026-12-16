export const objectDefault = () => {
  const servicesForVolunteers = [
    {
      id: 1,
      nameProject: "Projeto Instituito Mãos",
      service: "Apoio a crianças e adolescentes",
      description:
        "Atividades de apoio educacional, recreativo e emocional para crianças e adolescentes em situação de vulnerabilidade.",
    },
    {
      id: 2,
      nameProject: "Projeto AATAE",
      service: "Assistência a idosos com CA",
      description:
        "Programas de suporte e cuidados para idosos com câncer, incluindo acompanhamento médico, psicológico e social.",
    },
    {
      id: 3,
      nameProject: "Projeto Ilis",
      service: "Inclusão de pessoas com deficiência",
      description:
        "Atividades de inclusão, suporte e assistência a pessoas com deficiência em diversas áreas.",
    },
    {
      id: 4,
      nameProject: "Projeto APAE",
      service: "Inclusão social e educacional",
      description:
        "Programas de inclusão social e educacional para pessoas com deficiência intelectual e múltipla, promovendo autonomia e qualidade de vida.",
    },
  ];

  localStorage.setItem(
    "servicesForVolunteers",
    JSON.stringify(servicesForVolunteers),
  );

  const object = localStorage.getItem("servicesForVolunteers");

  return JSON.parse(object);
};

export const getProjects = () => {
  const storedProjects = localStorage.getItem("projects");
  if (storedProjects) {
    return JSON.parse(storedProjects);
  }
  localStorage.setItem("projects", JSON.stringify(projects));
  return projects;
};

// ----------------Logica da pagina de cadastro de projetos no local storage de forma dinamica-------------------

export const dados = (imagem, titleBadge, title, descricao, link) => {
  let id = Date.now();
  const institution = {
    id,
    imagem,
    titleBadge,
    title,
    descricao,
    link,
  };

  const dadosSalvosRecuperados = lerDados();

  dadosSalvosRecuperados.push(institution);

  localStorage.setItem("info", JSON.stringify(dadosSalvosRecuperados));
};

export const lerDados = () => {
  const dadosString = localStorage.getItem("info");

  if (!dadosString) {
    return [];
  }

  try {
    const dadosParseados = JSON.parse(dadosString);
    // Garante que é um array. Se for um objeto solto, coloca dentro de um array [dadosParseados]
    return Array.isArray(dadosParseados) ? dadosParseados : [dadosParseados];
  } catch (erro) {
    console.error("Erro ao ler JSON do localStorage:", erro);
    return [];
  }
};

export const userLoggedName = (nameUserLogged) => {
  const user = JSON.parse(sessionStorage.getItem("userActive"));
  const loggedName = user?.user?.trim() || "";
  const nameElements = [
    nameUserLogged,
    document.getElementById("nameUserLoggedMobile"),
  ];

  console.log(user);

  nameElements.forEach((element) => {
    if (!element) return;

    element.replaceChildren();
    if (!loggedName) return;

    const strong = document.createElement("strong");
    strong.textContent = loggedName;
    element.append(strong);
  });
};
