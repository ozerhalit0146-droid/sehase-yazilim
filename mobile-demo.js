const tabButtons = document.querySelectorAll(".app-tabs button");
const views = document.querySelectorAll(".screen-view");

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.dataset.target;

    tabButtons.forEach((item) => item.classList.toggle("active", item === button));
    views.forEach((view) => {
      view.classList.toggle("active", view.dataset.view === target);
    });
  });
});
