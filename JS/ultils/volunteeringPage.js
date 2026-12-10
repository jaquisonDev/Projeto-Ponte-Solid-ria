export const servicesVolunteeringInstitution = [
  {
    id: 1,
    service: "Apoio Educacional",
    descriptionService: `Você tem vontade de transformar vidas por meio da educação e da inclusão? A APAE de [Cidade] está buscando voluntários para atuar no apoio educacional junto aos nossos alunos!
        Como você vai ajudar:
        • Auxiliar nas atividades pedagógicas e recreativas em sala de aula.
        • Apoiar os professores no acompanhamento individual dos estudantes.
        • Incentivar a autonomia, a socialização e o desenvolvimento de cada aluno.
        O que buscamos:
        • Empatia, paciência, carinho e compromisso.
        • Disponibilidade de [inserir horas] por semana, no período da [manhã/tarde].
        • Não é necessário ter formação na área (estudantes de Pedagogia, Psicopedagogia ou áreas afins são muito bem-vindos, mas qualquer pessoa com vontade de somar pode participar!).
        Local: [Endereço da APAE]`,
  },
  {
    id: 2,
    service: "Apoio em Saúde",
    descriptionService: `Você atua na área da saúde ou quer ajudar a cuidar de quem mais precisa? 
    A AATAE está buscando pessoas voluntárias para fortalecer nossa rede de apoio, prevenção e atendimento aos pacientes oncológicos e seus familiares em Jequié.
    Como você vai ajudar:
    • Apoiar nas ações de orientação, prevenção e feiras de saúde na comunidade.
    • Auxiliar no acolhimento e acompanhamento dos pacientes e familiares.
    • Contribuir com atendimentos ou suporte na sua área (enfermagem, nutrição, psicologia, fisioterapia, farmácia, estudantes da área ou apoio geral na triagem e recepção).`,
  },
  {
    id: 3,
    service: "Distribuição de Alimentos",
    descriptionService: `Você acredita que ninguém deveria dormir com fome? 
    O Instituto Prato Cheio está buscando voluntários para ajudar na arrecadação, montagem e entrega de cestas básicas e refeições para famílias em situação de vulnerabilidade.
    Como você vai ajudar:
    • Separar, conferir e organizar os alimentos doados.
    • Montar cestas básicas ou marmitas solidárias.
    • Ajudar na entrega e no acolhimento das famílias atendidas.`,
  },
  {
    id: 4,
    service: "Atividades Sociais",
    descriptionService: `Você gosta de trabalhar com pessoas e quer ajudar a fortalecer vínculos na comunidade? O Instituto Laços está buscando voluntários para apoiar nossas oficinas, eventos e atividades sociais com crianças, jovens e idosos!
    Como você vai ajudar:
    • Apoiar na organização e condução de oficinas culturais, esportivas ou recreativas.
    • Ajudar na realização de rodas de conversa, passeios e eventos comunitários.
    • Promover a integração, o acolhimento e o bem-estar dos participantes.`,
  },
];

export const renderAccordion = (areaCardProject, areaModal, modalTitle) => {
  if (areaCardProject && areaModal) {
    areaCardProject.addEventListener("click", (event) => {
      const button = event.target.closest("#btn-link");
      if (!button) return;

      const card = button.closest(".card-project");
      const title = card?.querySelector("h3")?.textContent?.trim();
      if (!title) return;

      const normalize = (text) =>
        text
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .toLowerCase()
          .trim();
      const opportunity = servicesVolunteeringInstitution.find(
        (item) => normalize(item.service) === normalize(title),
      );

      const details = document.createElement("details");
      details.classList.add("project-accordion");
      details.open = true;

      const summary = document.createElement("summary");
      summary.textContent = "Detalhes da oportunidade";

      const descriptionText = document.createElement("p");
      descriptionText.textContent =
        opportunity?.descriptionService ??
        "As informações desta oportunidade ainda não estão disponíveis.";

      details.append(summary, descriptionText);
      areaModal.replaceChildren(details);
      if (modalTitle) {
        modalTitle.textContent = opportunity?.service ?? title;
      }
    });
  }
};
