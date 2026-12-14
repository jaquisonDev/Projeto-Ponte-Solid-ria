export const processingData = (btnContribution, form) => {
  btnContribution.addEventListener("click", () => {
    const datas = new FormData(form);

    const name = datas.get("nome");
    const dataNasc = datas.get("nasc");
    const typeOptionsDonations = datas.get("opcao-valor-doacao");
    const institutionSelected = datas.get("opcao-instituto");
    const valueDonation = datas.get("valor-contribuicao");

    const donationInfo = [
      {
        name,
        dataNasc,
        typeOptionsDonations,
        institutionSelected,
        valueDonation,
      },
    ];

    localStorage.setItem("info-donation", JSON.stringify(donationInfo));
  });
};

export const renderDonorInformation = (areaBodyModal) => {};
