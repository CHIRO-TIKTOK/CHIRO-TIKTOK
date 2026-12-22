const PAYPAL_BASE = "https://paypal.me/SCRIPT4GAME";

const products = [
  {
    name: "GILLA",
    image: "assets/gilla-1.webp",
    description: "DUP / FLY / LONG-ARMS / X-RAY / BE THE MONSTER EVERYTIME",
    tags: ["DUP", "FLY", "LONG-ARMS", "X-RAY"],
    plans: [
      { label: "1 jour", price: "1,99 €", amount: "1.99" },
      { label: "1 semaine", price: "5,99 €", old: "13,93 €", amount: "5.99" },
      { label: "Lifetime", price: "49,99 €", old: "124,99 €", amount: "49.99" }
    ]
  },
  {
    name: "GILLA 2",
    image: "assets/gilla-2.webp",
    description: "GIFT-INFINITY-BOLTS / ALL-MENU",
    tags: ["GIFT-INFINITY-BOLTS", "ALL-MENU"],
    plans: []
  },
  {
    name: "GILLA 3",
    image: "assets/gilla-3.webp",
    description: "Script GILLA 3.",
    tags: ["GILLA 3"],
    plans: [
      { label: "1 jour", price: "0,99 €", amount: "0.99" },
      { label: "1 semaine", price: "3,99 €", old: "6,93 €", amount: "3.99" },
      { label: "Lifetime", price: "28,99 €", old: "98,99 €", amount: "28.99" }
    ]
  },
  {
    name: "GILLA 3 — THE 2 SCRIPTS IN 1 MENU",
    image: "assets/gilla-3.webp",
    description: "Les deux scripts réunis dans un seul menu.",
    tags: ["2 SCRIPTS", "1 MENU"],
    plans: [
      { label: "1 jour", price: "7,99 €", amount: "7.99" },
      { label: "1 semaine", price: "44,99 €", old: "55,93 €", amount: "44.99" },
      { label: "Lifetime", price: "249,99 €", old: "454,99 €", amount: "249.99" }
    ]
  }
];

const container = document.querySelector("#products");

products.forEach((product) => {
  const card = document.createElement("article");
  card.className = "product";

  const image = document.createElement("img");
  image.src = product.image;
  image.alt = `Illustration ${product.name}`;
  image.loading = "lazy";

  image.onerror = () => {
    image.removeAttribute("src");
    image.alt = "Ajoute l'image du produit dans le dossier assets.";
    image.style.display = "none";
  };

  card.appendChild(image);

  const title = document.createElement("h3");
  title.textContent = product.name;
  card.appendChild(title);

  const description = document.createElement("p");
  description.className = "desc";
  description.textContent = product.description;
  card.appendChild(description);

  const tags = document.createElement("div");
  tags.className = "features";

  product.tags.forEach((tag) => {
    const badge = document.createElement("span");
    badge.textContent = tag;
    tags.appendChild(badge);
  });

  card.appendChild(tags);

  const plans = document.createElement("div");
  plans.className = "plans";

  if (product.plans.length === 0) {
    const pending = document.createElement("div");
    pending.className = "plan";
    pending.textContent = "Prix à définir";
    plans.appendChild(pending);
  } else {
    product.plans.forEach((plan) => {
      const row = document.createElement("div");
      row.className = "plan";

      const label = document.createElement("span");
      label.textContent = plan.label;

      const price = document.createElement("span");

      if (plan.old) {
        const old = document.createElement("del");
        old.className = "old";
        old.textContent = plan.old;
        price.appendChild(old);
      }

      const current = document.createElement("b");
      current.textContent = plan.price;
      price.appendChild(current);

      const choose = document.createElement("a");
      choose.href = `${PAYPAL_BASE}/${plan.amount}EUR`;
      choose.target = "_blank";
      choose.rel = "noopener noreferrer";
      choose.textContent = "Choisir ↗";
      choose.style.cssText =
        "color:#c6a8ff;font-size:11px;font-weight:700;white-space:nowrap";

      row.append(label, price, choose);
      plans.appendChild(row);
    });
  }

  card.appendChild(plans);
  container.appendChild(card);
});

document.querySelector("#year").textContent = new Date().getFullYear();
