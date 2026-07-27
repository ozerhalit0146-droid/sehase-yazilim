const categoryButtons = document.querySelectorAll(".qr-category");
const productGrid = document.querySelector(".qr-product-grid");
const cartItems = document.querySelector(".qr-cart-items");
const cartEmpty = document.querySelector(".qr-cart-empty");
const totalEl = document.querySelector(".qr-total");
const sendOrderButton = document.querySelector(".send-order");
const serviceButtons = document.querySelectorAll(".service-choice button");

const products = [
  {
    id: "burger",
    name: "Dana Burger",
    category: "food",
    tag: "Yemek",
    price: 260,
    description: "Cheddar, karamelize soğan, özel sos ve çıtır patates.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "pizza",
    name: "Napoliten Pizza",
    category: "food",
    tag: "Yemek",
    price: 310,
    description: "Mozzarella, domates sosu, fesleğen ve taş fırın hamuru.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "steak",
    name: "Izgara Bonfile",
    category: "special",
    tag: "Videolu öneri",
    price: 520,
    description: "Patates püresi, köz sebze ve demi glace sos ile servis edilir.",
    image: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "salad",
    name: "Akdeniz Salata",
    category: "food",
    tag: "Hafif",
    price: 190,
    description: "Mevsim yeşillikleri, zeytin, peynir ve nar ekşili sos.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "latte",
    name: "Latte",
    category: "drink",
    tag: "İçecek",
    price: 95,
    description: "Taze espresso ve ipeksi süt köpüğü.",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "lemonade",
    name: "Ev Yapımı Limonata",
    category: "drink",
    tag: "İçecek",
    price: 85,
    description: "Taze limon, nane ve buzla ferah içim.",
    image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "cake",
    name: "Çikolatalı Pasta",
    category: "dessert",
    tag: "Tatlı",
    price: 155,
    description: "Yoğun çikolata kreması ve yumuşak kek katmanları.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "icecream",
    name: "Dondurma Kup",
    category: "dessert",
    tag: "Tatlı",
    price: 130,
    description: "Vanilya, çilek, çikolata ve çıtır parçacıklar.",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80",
  },
];

const cart = new Map();

const formatPrice = (price) =>
  new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(price);

const renderProducts = (category = "all") => {
  const visibleProducts =
    category === "all" ? products : products.filter((product) => product.category === category);

  productGrid.innerHTML = visibleProducts
    .map(
      (product) => `
        <article class="qr-product">
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
          <div class="qr-product-body">
            <span class="product-tag">${product.tag}</span>
            <div class="qr-product-top">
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
        <div class="qr-cart-item">
          <div>
            <strong>${item.name}</strong>
            <span>${item.quantity} adet</span>
          </div>
          <strong>${formatPrice(item.price * item.quantity)}</strong>
        </div>
      `
    )
    .join("");

  totalEl.textContent = formatPrice(total);
};

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    categoryButtons.forEach((item) => item.classList.toggle("active", item === button));
    renderProducts(button.dataset.category);
  });
});

serviceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    serviceButtons.forEach((item) => item.classList.toggle("active", item === button));
  });
});

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-product-id]");

  if (!button) {
    return;
  }

  const product = products.find((item) => item.id === button.dataset.productId);
  const currentItem = cart.get(product.id);

  cart.set(product.id, {
    ...product,
    quantity: currentItem ? currentItem.quantity + 1 : 1,
  });

  renderCart();
});

sendOrderButton.addEventListener("click", () => {
  const total = totalEl.textContent;
  sendOrderButton.textContent = total === "₺0" ? "Önce ürün ekle" : "Demo sipariş hazır";

  window.setTimeout(() => {
    sendOrderButton.textContent = "Garsona ilet";
  }, 2200);
});

renderProducts();
renderCart();
