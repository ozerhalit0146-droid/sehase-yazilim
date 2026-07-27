const records = [
  {
    id: "nova",
    name: "Nova Cafe",
    contact: "Ayşe Demir",
    need: "QR menü + sipariş paneli",
    status: "Aktif",
    owner: "Halit Özer",
    date: "10 Temmuz 2026",
    amount: "₺38.000",
    progress: 68,
    note: "Menü görselleri alındı. Masa siparişi ekranı test ediliyor.",
  },
  {
    id: "mira",
    name: "Mira Klinik",
    contact: "Dr. Mert Kaya",
    need: "Randevu ve kayıt takip paneli",
    status: "Teklif",
    owner: "Senanur Aksakallı",
    date: "9 Temmuz 2026",
    amount: "₺52.000",
    progress: 34,
    note: "Randevu akışı ve SMS bilgilendirme kapsamı için teklif revizesi bekleniyor.",
  },
  {
    id: "atlas",
    name: "Atlas Lojistik",
    contact: "Operasyon Birimi",
    need: "Saha personeli mobil takip",
    status: "Aktif",
    owner: "Nevin Sema Alpaslan",
    date: "8 Temmuz 2026",
    amount: "₺74.000",
    progress: 81,
    note: "Görev ekranı tamamlandı. Yönetici rapor ekranları kontrol ediliyor.",
  },
  {
    id: "vera",
    name: "Vera Güzellik",
    contact: "Elif Şahin",
    need: "Tanıtım sitesi + randevu formu",
    status: "Yeni",
    owner: "Sehase Ekibi",
    date: "Bugün",
    amount: "₺24.000",
    progress: 12,
    note: "İlk görüşme planlandı. Hizmet listesi ve marka görselleri istenecek.",
  },
  {
    id: "orion",
    name: "Orion Market",
    contact: "Satış Ekibi",
    need: "E-ticaret ve ödeme sistemi",
    status: "Tamamlandı",
    owner: "Halit Özer",
    date: "3 Temmuz 2026",
    amount: "₺61.000",
    progress: 100,
    note: "Ürün yönetimi, sepet ve ödeme akışı teslim edildi. Destek süreci başladı.",
  },
];

const recordList = document.querySelector(".record-list");
const filterTabs = document.querySelectorAll("[data-filter]");
const detailName = document.querySelector(".detail-name");
const detailStatus = document.querySelector(".detail-status");
const detailNeed = document.querySelector(".detail-need");
const detailOwner = document.querySelector(".detail-owner");
const detailDate = document.querySelector(".detail-date");
const detailProgress = document.querySelector(".detail-progress");
const detailProgressText = document.querySelector(".detail-progress-text");
const detailNote = document.querySelector(".detail-note");

const statusClass = (status) =>
  `status-${status
    .toLocaleLowerCase("tr-TR")
    .replace("ı", "i")
    .replace("ş", "s")
    .replace("ç", "c")
    .replace("ğ", "g")
    .replace("ü", "u")
    .replace("ö", "o")}`;

const renderRecords = (filter = "all", selectedId = records[0].id) => {
  const visibleRecords = filter === "all" ? records : records.filter((record) => record.status === filter);

  recordList.innerHTML = visibleRecords
    .map(
      (record) => `
        <button class="record-row ${record.id === selectedId ? "active" : ""}" type="button" data-record-id="${record.id}">
          <span class="record-main">
            <strong>${record.name}</strong>
            <span>${record.contact}</span>
          </span>
          <span class="record-meta">
            <strong>${record.need}</strong>
            <span>${record.date}</span>
          </span>
          <span class="status-pill ${statusClass(record.status)}">${record.status}</span>
          <strong class="amount">${record.amount}</strong>
        </button>
      `
    )
    .join("");

  const selectedRecord = visibleRecords.find((record) => record.id === selectedId) || visibleRecords[0];
  if (selectedRecord) {
    updateDetail(selectedRecord);
  }
};

const updateDetail = (record) => {
  detailName.textContent = record.name;
  detailStatus.textContent = record.status;
  detailStatus.className = `detail-status ${statusClass(record.status)}`;
  detailNeed.textContent = record.need;
  detailOwner.textContent = record.owner;
  detailDate.textContent = record.date;
  detailProgress.style.width = `${record.progress}%`;
  detailProgressText.textContent = `%${record.progress}`;
  detailNote.textContent = record.note;
};

filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    filterTabs.forEach((item) => item.classList.toggle("active", item === tab));
    renderRecords(tab.dataset.filter);
  });
});

recordList.addEventListener("click", (event) => {
  const row = event.target.closest("[data-record-id]");
  if (!row) {
    return;
  }

  const record = records.find((item) => item.id === row.dataset.recordId);
  document.querySelectorAll(".record-row").forEach((item) => item.classList.toggle("active", item === row));
  updateDetail(record);
});

renderRecords();
