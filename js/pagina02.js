document.addEventListener("DOMContentLoaded", function () {
  const chips = document.querySelectorAll(".chip");
  const cards = document.querySelectorAll(".story");
  const searchInput = document.getElementById("searchInput");
  const counter = document.getElementById("resultsCount");
  const emptyState = document.getElementById("emptyState");
  const grid = document.getElementById("newsGrid");
  const total = cards.length;

  let activeCategory = "todas";
  let searchTerm = "";

  function applyFilters() {
    let visible = 0;
    cards.forEach((card) => {
      const cat = (card.dataset.category || "").toLowerCase();
      const title = card.querySelector("h3").textContent.toLowerCase();
      const deck = card.querySelector("p").textContent.toLowerCase();
      const matchCategory = activeCategory === "todas" || cat === activeCategory;
      const matchSearch =
        searchTerm === "" || title.includes(searchTerm) || deck.includes(searchTerm);
      const show = matchCategory && matchSearch;
      card.style.display = show ? "" : "none";
      if (show) visible++;
    });

    if (counter) counter.textContent = `Mostrando ${visible} de ${total} histórias`;

    if (emptyState && grid) {
      const none = visible === 0;
      emptyState.style.display = none ? "" : "none";
      grid.style.display = none ? "none" : "";
    }
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      activeCategory = (chip.dataset.category || "").toLowerCase();
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchTerm = e.target.value.toLowerCase().trim();
      applyFilters();
    });
  }

  applyFilters();
});
