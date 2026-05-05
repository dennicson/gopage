const fallbackContent = {
  brand: {
    headline:
      "A vitrine digital que o pequeno negocio precisa para ser encontrado, gerar confianca e receber mais contatos.",
    description:
      "Criamos paginas profissionais, rapidas e bonitas no celular para pequenos empreendedores apresentarem seus servicos, trabalhos, localizacao e canais de atendimento em um unico link."
  },
  heroStats: [
    { value: "24h", label: "sua empresa visivel todos os dias" },
    { value: "1 link", label: "para reunir servicos, fotos e contato" },
    { value: "100%", label: "pensado para celular" }
  ],
  benefits: [
    {
      title: "Mais confianca",
      text: "Uma pagina propria mostra que a empresa existe, se organiza e esta preparada para atender bem."
    },
    {
      title: "Mais visibilidade",
      text: "O cliente consegue encontrar informacoes importantes antes de chamar no WhatsApp ou visitar o negocio."
    },
    {
      title: "Contato mais facil",
      text: "Botoes, mapa, telefone, redes sociais e formulario ficam reunidos em um caminho simples."
    },
    {
      title: "Apresentacao profissional",
      text: "Produtos, servicos, fotos e depoimentos ficam organizados em uma vitrine bonita e objetiva."
    }
  ],
  losses: [
    "Clientes que pesquisam antes de comprar",
    "Orcamentos de pessoas que querem praticidade",
    "Credibilidade diante de concorrentes mais digitais",
    "Vendas vindas de campanhas e indicacoes por link",
    "Uma vitrine aberta mesmo fora do horario comercial"
  ]
};

async function loadContent() {
  try {
    const response = await fetch("conteudo.json");
    if (!response.ok) throw new Error("Conteudo local indisponivel");
    return await response.json();
  } catch (error) {
    return fallbackContent;
  }
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function renderStats(items) {
  const container = document.querySelector("#hero-stats");
  container.innerHTML = "";
  items.forEach((item) => {
    const card = createElement("article", "stat");
    card.append(createElement("strong", "", item.value));
    card.append(createElement("span", "", item.label));
    container.append(card);
  });
}

function renderBenefits(items) {
  const container = document.querySelector("#benefit-grid");
  container.innerHTML = "";
  items.forEach((item) => {
    const card = createElement("article", "benefit-card");
    card.append(createElement("h3", "", item.title));
    card.append(createElement("p", "", item.text));
    container.append(card);
  });
}

function renderLosses(items) {
  const container = document.querySelector("#loss-list");
  container.innerHTML = "";
  items.forEach((item) => container.append(createElement("li", "", item)));
}

loadContent().then((content) => {
  document.querySelector("#hero-description").textContent = content.brand.headline;
  renderStats(content.heroStats);
  renderBenefits(content.benefits);
  renderLosses(content.losses);
});
