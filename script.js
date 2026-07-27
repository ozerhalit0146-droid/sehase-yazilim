const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const demoTabs = document.querySelectorAll(".demo-tab");
const demoViews = document.querySelectorAll(".demo-view");
const categoryTabs = document.querySelectorAll(".category-tab");
const productGrid = document.querySelector(".product-grid");
const cartItems = document.querySelector(".cart-items");
const cartEmpty = document.querySelector(".cart-empty");
const totalEl = document.querySelector(".total");
const checkoutButton = document.querySelector(".checkout-button");
const materialOptions = document.querySelectorAll(".material-option");
const selectedMaterial = document.querySelector(".selected-material");
const selectedTime = document.querySelector(".selected-time");
const contactForm = document.querySelector(".contact-form");
const formStatus = document.querySelector(".form-status");
const cookieButton = document.querySelector(".cookie-button");
const cookiePanel = document.querySelector(".cookie-panel");
const cookieClose = document.querySelector(".cookie-close");
const cookieSave = document.querySelector(".cookie-save");

const products = [
  {
    id: "burger",
    name: "Dana Burger",
    category: "food",
    price: 260,
    description: "Cheddar, özel sos ve patates eşliğinde.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "pizza",
    name: "Napoliten Pizza",
    category: "food",
    price: 310,
    description: "Mozzarella, fesleğen ve taş fırın hamuru.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "latte",
    name: "Latte",
    category: "drink",
    price: 95,
    description: "Taze espresso ve ipeksi süt köpüğü.",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "lemonade",
    name: "Limonata",
    category: "drink",
    price: 85,
    description: "Nane, buz ve taze limon karışımı.",
    image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "cake",
    name: "Çikolatalı Pasta",
    category: "dessert",
    price: 155,
    description: "Yoğun çikolata kreması ve yumuşak kek.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "icecream",
    name: "Dondurma Kup",
    category: "dessert",
    price: 130,
    description: "Vanilya, çilek ve çıtır parçacıklar.",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=700&q=80",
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
        <article class="product-card">
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
          <div class="product-body">
            <div class="product-meta">
              <h3>${product.name}</h3>
              <strong class="product-price">${formatPrice(product.price)}</strong>
            </div>
            <p>${product.description}</p>
            <button class="button primary" type="button" data-product-id="${product.id}">
              Sepete ekle
            </button>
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
        <div class="cart-item">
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

const addToCart = (productId) => {
  const product = products.find((item) => item.id === productId);
  const currentItem = cart.get(productId);

  cart.set(productId, {
    ...product,
    quantity: currentItem ? currentItem.quantity + 1 : 1,
  });

  renderCart();
};

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Menüyü kapat" : "Menüyü aç");
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Menüyü aç");
    }
  });
}

demoTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const demoName = tab.dataset.demo;

    demoTabs.forEach((item) => item.classList.toggle("active", item === tab));
    demoViews.forEach((view) => {
      view.classList.toggle("active", view.dataset.demoView === demoName);
    });
  });
});

categoryTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    categoryTabs.forEach((item) => item.classList.toggle("active", item === tab));
    renderProducts(tab.dataset.category);
  });
});

if (productGrid) {
  productGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-product-id]");

    if (button) {
      addToCart(button.dataset.productId);
    }
  });
}

if (checkoutButton && totalEl) {
  checkoutButton.addEventListener("click", () => {
    const total = totalEl.textContent;
    checkoutButton.textContent = total === "₺0" ? "Önce ürün ekle" : `${total} ödeme akışına hazır`;

    window.setTimeout(() => {
      checkoutButton.textContent = "Ödeme ekranını göster";
    }, 2200);
  });
}

materialOptions.forEach((option) => {
  option.addEventListener("click", () => {
    materialOptions.forEach((item) => item.classList.toggle("active", item === option));
    selectedMaterial.textContent = option.dataset.material;
    selectedTime.textContent = `Tahmini fiziksel teslim: ${option.dataset.time}`;
  });
});

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get("name")).trim();
    const email = String(formData.get("email")).trim();
    const need = String(formData.get("need")).trim();
    const message = String(formData.get("message")).trim();

    formStatus.classList.remove("error");

    if (!name || !email || !need || !message) {
      formStatus.textContent = "Lütfen tüm alanları doldur.";
      formStatus.classList.add("error");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formStatus.textContent = "Geçerli bir e-posta adresi yaz.";
      formStatus.classList.add("error");
      return;
    }

    const submitButton = contactForm.querySelector("button[type='submit']");
    const originalButtonText = submitButton ? submitButton.textContent : "";

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Gönderiliyor...";
    }

    fetch(contactForm.action, {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Form gönderilemedi");
        }

        formStatus.textContent =
          "Mesajınız bize ulaştı. En kısa sürede size dönüş sağlayacağız.";
        contactForm.reset();
      })
      .catch(() => {
        formStatus.textContent =
          "Mesaj gönderilirken bir sorun oluştu. Lütfen daha sonra tekrar deneyin.";
        formStatus.classList.add("error");
      })
      .finally(() => {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = originalButtonText;
        }
      });
  });
}

if (cookieButton && cookiePanel) {
  cookieButton.addEventListener("click", () => {
    const isOpen = cookiePanel.classList.toggle("is-open");
    cookiePanel.setAttribute("aria-hidden", String(!isOpen));
  });
}

if (cookieClose && cookiePanel) {
  cookieClose.addEventListener("click", () => {
    cookiePanel.classList.remove("is-open");
    cookiePanel.setAttribute("aria-hidden", "true");
  });
}

if (cookieSave && cookiePanel && cookieButton) {
  cookieSave.addEventListener("click", () => {
    cookiePanel.classList.remove("is-open");
    cookiePanel.setAttribute("aria-hidden", "true");
    cookieButton.textContent = "Çerez Tercihleri Kaydedildi";
  });
}

if (productGrid) {
  renderProducts();
}
renderCart();
