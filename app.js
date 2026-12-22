
const THANK_YOU_URL = "https://chiro-tiktok.github.io/CHIRO-TIKTOK2/";
const PAYPAL_BASE_URL = "https://paypal.me/SCRIPT4GAME";

const products = [
  {
    id: "gilla-1",
    name: "GILLA 1",
    image: "gilla-1.webp",
    description: "DUP/FLY/LONG-ARMS/X-RAY/BE-THE-MONSTER-EVERYTIME",
    plans: [
      { name: "1 DAY", price: 1.99 },
      { name: "1 WEEK", price: 5.99, oldPrice: 13.93 },
      { name: "LIFETIME", price: 49.99, oldPrice: 124.99 }
    ]
  },
  {
    id: "gilla-2",
    name: "GILLA 2",
    image: "gilla-2.webp",
    description: "GIFT-INFINITY-BOLTS/ALL-MENU",
    plans: []
  },
  {
    id: "gilla-3",
    name: "GILLA 3",
    image: "gilla-3.webp",
    description: "SCRIPT GILLA 3",
    plans: [
      { name: "1 DAY", price: 0.99 },
      { name: "1 WEEK", price: 3.99, oldPrice: 6.93 },
      { name: "LIFETIME", price: 28.99, oldPrice: 98.99 }
    ]
  },
  {
    id: "gilla-3-bundle",
    name: "GILLA 3 — 2 SCRIPTS IN 1 MENU",
    image: "gilla-3.webp",
    description: "THE 2 SCRIPT IN 1 MENU",
    plans: [
      { name: "1 DAY", price: 7.99 },
      { name: "1 WEEK", price: 44.99, oldPrice: 55.93 },
      { name: "LIFETIME", price: 249.99, oldPrice: 454.99 }
    ]
  }
];

const questLinks = [
  {
    name: "QUEST 1",
    url: "https://www.tiktok.com/@whydoyoucare209/video/7720955274286222623?q"
  },
  {
    name: "QUEST 2",
    url: "https://www.tiktok.com/@dawleming/video/7721794124625530125?q"
  }
];

const app = document.querySelector("#app");

function formatPrice(price) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR"
  }).format(price);
}

function createProductCard(product) {
  const plansHTML = product.plans.length
    ? product.plans.map(plan => `
        <div class="plan">
          <div class="plan-info">
            <strong>${plan.name}</strong>
            ${plan.oldPrice ? `<del>${formatPrice(plan.oldPrice)}</del>` : ""}
          </div>
          <div class="plan-buy">
            <strong>${formatPrice(plan.price)}</strong>
            <button
              class="buy-button"
              data-product="${product.id}"
              data-plan="${plan.name}"
              data-price="${plan.price}"
            >
              BUY
            </button>
          </div>
        </div>
      `).join("")
    : `<p class="price-undetermined">Prix à définir</p>`;

  return `
    <article class="product-card">
      <div class="product-image">
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
        >
      </div>

      <div class="product-content">
        <h2>${product.name}</h2>
        <p class="product-description">${product.description}</p>
        <div class="plans">
          ${plansHTML}
        </div>
      </div>
    </article>
  `;
}

function createQuestSection() {
  return `
    <section class="quest-section">
      <h2>COMPLETE YOUR QUEST</h2>
      <p>Consulte les liens ci-dessous pour découvrir les quêtes.</p>
      <div class="quest-links">
        ${questLinks.map(quest => `
          <a
            href="${quest.url}"
            target="_blank"
            rel="noopener noreferrer"
            class="quest-button"
          >
            ${quest.name}
          </a>
        `).join("")}
      </div>
    </section>
  `;
}

function renderApp() {
  if (!app) {
    console.error('Élément "#app" introuvable dans index.html.');
    return;
  }

  app.innerHTML = `
    <header class="site-header">
      <a href="#" class="logo">CHIRO<span>.</span></a>
      <span class="header-label">SCRIPT SHOP</span>
    </header>

    <main>
      <section class="hero">
        <p class="eyebrow">WELCOME TO CHIRO</p>
        <h1>CHOOSE YOUR<br> <span>SCRIPT.</span></h1>
        <p class="hero-description">
          Découvre les scripts disponibles et sélectionne ton offre.
        </p>
      </section>

      <section class="products-section">
        <div class="section-heading">
          <h2>OUR PRODUCTS</h2>
          <span>${products.length} PRODUCTS</span>
        </div>

        <div class="products-grid">
          ${products.map(createProductCard).join("")}
        </div>
      </section>

      ${createQuestSection()}
    </main>

    <footer class="site-footer">
      <a href="https://www.tiktok.com/@project_chiro"
         target="_blank"
         rel="noopener noreferrer">
        TIKTOK @PROJECT_CHIRO
      </a>
      <p>© ${new Date().getFullYear()} CHIRO. ALL RIGHTS RESERVED.</p>
    </footer>
  `;

  app.querySelectorAll(".buy-button").forEach(button => {
    button.addEventListener("click", () => {
      const price = Number(button.dataset.price);
      const productName = button.dataset.product;
      const planName = button.dataset.plan;

      if (!Number.isFinite(price) || price <= 0) {
        alert("Prix invalide.");
        return;
      }

      const confirmed = confirm(
        `Tu vas acheter ${productName.toUpperCase()} — ${planName} pour ${formatPrice(price)}.\n\nContinuer vers PayPal ?`
      );

      if (!confirmed) return;

      /*
       * PayPal.me ouvre le paiement.
       * La page de remerciement n'est PAS automatiquement
       * déclenchée par une confirmation réelle du paiement.
       */
      const paypalUrl =
        `${PAYPAL_BASE_URL}/${price.toFixed(2)}EUR`;

      window.open(paypalUrl, "_blank", "noopener,noreferrer");

      const goToThanks = confirm(
        "Après ton paiement, veux-tu ouvrir la page de remerciement ?"
      );

      if (goToThanks) {
        window.location.href = THANK_YOU_URL;
      }
    });
  });
}

renderApp();
