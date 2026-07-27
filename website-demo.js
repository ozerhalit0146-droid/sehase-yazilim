const productsGrid = document.querySelector(".shop-products");
const cartEmpty = document.querySelector(".shop-cart-empty");
const cartItems = document.querySelector(".shop-cart-items");
const totalValue = document.querySelector(".shop-total strong");

const products = [
  {
    id: "lamp",
    name: "Seramik Masa Lambası",
    price: 1450,
    description: "El işçiliği seramik gövde, sıcak ışık.",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "chair",
    name: "Minimal Berjer",
    price: 6200,
    description: "Keten dokulu kumaş ve ergonomik oturum.",
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "table",
    name: "Ahşap Yan Sehpa",
    price: 2850,
    description: "Doğal meşe kaplama, modern çizgi.",
    image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "vase",
    name: "Dekoratif Vazo",
    price: 980,
    description: "Mat yüzey, salon ve ofis kullanımı.",
    image: "https://images.unsplash.com/photo-1612196808214-b7e239e5f739?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "sofa",
    name: "Modüler Kanepe",
    price: 18400,
    description: "Ölçüye göre üretim ve kumaş seçimi.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "rug",
    name: "Dokuma Halı",
    price: 3900,
    description: "Yumuşak doku, modern desen.",
    image: "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=800&q=80",
  },
];

const cart = new Map();

const formatPrice = (price) =>
  new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(price);

const renderProducts = () => {
  productsGrid.innerHTML = products
    .map(
      (product) => `
        <article class="shop-product">
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
          <div class="shop-product-body">
            <div class="shop-product-top">
              <h3>${product.name}</h3>
              <strong>${formatPrice(product.price)}</strong>
            </div>
            <p>${product.description}</p>
            <button type="button" data-product-id="${product.id}">Sepete ekle</button>
          </div>
        </article>
      `
    )
    .join("");
};

const renderCart = () => {
  const items = Array.from(cart.values());
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  cartEmpty.classList.toggle("is-hidden", items.length > 0);
  cartItems.innerHTML = items
    .map(
      (item) => `
        <div class="shop-cart-item">
          <div>
            <strong>${item.name}</strong>
            <span>${item.quantity} adet</span>
          </div>
          <strong>${formatPrice(item.price * item.quantity)}</strong>
        </div>
      `
    )
    .join("");
  totalValue.textContent = formatPrice(total);
};

productsGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-product-id]");

  if (!button) {
    return;
  }

  const product = products.find((item) => item.id === button.dataset.productId);
  const current = cart.get(product.id);
  cart.set(product.id, {
    ...product,
    quantity: current ? current.quantity + 1 : 1,
  });
  renderCart();
});

renderProducts();
renderCart();
