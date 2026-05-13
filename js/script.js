document.addEventListener("DOMContentLoaded", function () {
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  if (!burger || !nav) return;

  function toggle() {
    const open = nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  burger.addEventListener("click", toggle);
  burger.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  });

  // Close menu when clicking a link
  nav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      if (nav.classList.contains("is-open")) toggle();
    })
  );
});
