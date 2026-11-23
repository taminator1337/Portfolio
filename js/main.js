// Mobilmenyn: växlar mellan Open=False ("Meny") och Open=True ("Stäng")
const header = document.querySelector("[data-nav]");

if (header) {
  const toggle = header.querySelector("[data-nav-toggle]");
  const links = header.querySelectorAll(".site-nav__link");

  const setOpen = (open) => {
    header.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Stäng" : "Meny";
  };

  toggle.addEventListener("click", () => {
    setOpen(!header.classList.contains("is-open"));
  });

  // Stäng när man väljer en länk eller trycker Escape
  links.forEach((link) => link.addEventListener("click", () => setOpen(false)));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
}
