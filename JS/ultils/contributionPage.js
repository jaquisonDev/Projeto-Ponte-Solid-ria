export const processingData = (
  btnContribution,
  form,
  btnReceipt,
  btnDonation,
) => {
  btnContribution.addEventListener("click", () => {
    const datas = new FormData(form);

    const name = datas.get("nome")?.trim() || "";
    const dateNasc = datas.get("nasc") || "";
    const typeOptionsDonations = datas.get("opcao-valor-doacao") || "";
    const institutionSelected = datas.get("opcao-instituto") || "";
    const valueDonation = datas.get("valor-contribuicao") || "";

    const DateBrazilian = dateNasc
      ? dateNasc.split("-").reverse().join("/")
      : "";

    const regexName = /^[A-Za-zÀ-ÿ\s]+$/;
    const regexDataNasc =
      /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/([0-9]{4})$/;

    const isValidName = regexName.test(name);
    const isValidData = regexDataNasc.test(DateBrazilian);

    // Verificar se a data realmente existe
    const [dia, mes, ano] = DateBrazilian.split("/").map(Number);

    const dataReal = new Date(ano, mes - 1, dia);

    const isRealDate =
      dataReal.getFullYear() === ano &&
      dataReal.getMonth() === mes - 1 &&
      dataReal.getDate() === dia;

    // Validar valor da contribuição
    const numericDonation = Number(valueDonation);

    const valueDonationConvert = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(numericDonation);

    const isValidDonation =
      valueDonation.trim() !== "" &&
      Number.isFinite(numericDonation) &&
      numericDonation > 0;

    if (
      isValidName &&
      isValidData &&
      isRealDate &&
      typeOptionsDonations !== "" &&
      institutionSelected !== "" &&
      isValidDonation
    ) {
      const donationInfo = {
        name,
        DateBrazilian,
        typeOptionsDonations,
        institutionSelected,
        valueDonation: valueDonationConvert,
      };

      localStorage.setItem("info-donation", JSON.stringify(donationInfo));

      form.reset();
      btnReceipt.style.display = "block";
      btnDonation.style.display = "none";
    } else {
      alert("Preencha corretamente as informações. Verifique.");
      btnReceipt.style.display = "none";
      // btnDonation.style.display = "flex";
    }
  });
};

export const renderDonorInformation = (areaBodyModal, infos) => {
  areaBodyModal.replaceChildren();

  if (!infos) {
    areaBodyModal.textContent = "Nenhuma doação encontrada.";
    return;
  }

  const divNameDonor = document.createElement("div");
  const divDataNasc = document.createElement("div");
  const typeContribution = document.createElement("div");
  const institutionSelected = document.createElement("div");
  const valueDonation = document.createElement("div");

  divNameDonor.textContent = `Nome do doador: -------> ${infos.name}`;
  divDataNasc.textContent = `Data de Nasc.: -------> ${infos.DateBrazilian}`;
  typeContribution.textContent = `Tipo pagamento: -------> ${infos.typeOptionsDonations}`;
  institutionSelected.textContent = `Instituição Selecionada: -------> ${infos.institutionSelected}`;
  valueDonation.textContent = `Valor da doação R$: -------> ${infos.valueDonation}`;

  areaBodyModal.append(
    divNameDonor,
    divDataNasc,
    typeContribution,
    institutionSelected,
    valueDonation,
  );
};

export const downloadReceipt = (infos) => {
  if (!infos) {
    alert("Realize uma doação antes de baixar o recibo.");
    return;
  }

  const escapeHtml = (value) =>
    String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");

  const name = escapeHtml(infos.name);
  const birthDate = escapeHtml(infos.DateBrazilian);
  const paymentType = escapeHtml(infos.typeOptionsDonations);
  const institution = escapeHtml(infos.institutionSelected);
  const donationValue = escapeHtml(infos.valueDonation);

  const receipt = `
<!doctype html>
<html lang="pt-br">
  <head>
    <meta charset="UTF-8" />
    <title>Recibo de doação</title>
    <style>
      body { font-family: Arial, sans-serif; background: #f4f6f8; padding: 40px; }
      .receipt { max-width: 520px; margin: auto; background: white; border: 1px solid #d7dde5; border-radius: 10px; padding: 32px; }
      h1 { color: #0093a0; }
      p { border-bottom: 1px solid #eef1f4; padding: 10px 0; }
      strong { color: #001c57; }
    </style>
  </head>
  <body>
    <article class="receipt">
      <h1>Recibo de doação</h1>
      <p>Nome do doador: <strong>${name}</strong></p>
      <p>Data de nascimento: <strong>${birthDate}</strong></p>
      <p>Tipo de pagamento: <strong>${paymentType}</strong></p>
      <p>Instituição selecionada: <strong>${institution}</strong></p>
      <p>Valor da doação: <strong>R$ ${donationValue}</strong></p>
    </article>
  </body>
</html>`;

  const blob = new Blob([receipt], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "recibo-doacao.html";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
};
