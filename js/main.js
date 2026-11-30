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

// Case details: Read more växlar mellan State=Closed och State=Open
document.querySelectorAll("[data-case-details]").forEach((details) => {
  const toggle = details.querySelector("[data-case-toggle]");
  if (!toggle) return;

  toggle.addEventListener("click", () => {
    const open = !details.classList.contains("is-open");
    details.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });
});

// Kopiera e-postadressen till urklipp och visa "Kopierat!" bredvid knappen
const copyButton = document.querySelector("[data-copy-email]");
const copyStatus = document.querySelector("[data-copy-status]");

if (copyButton && copyStatus) {
  let hideTimer;

  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    // Reserv för äldre webbläsare och sidor som öppnas direkt från disk
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "absolute";
    field.style.left = "-9999px";
    document.body.append(field);
    field.select();
    const ok = document.execCommand("copy");
    field.remove();
    if (!ok) throw new Error("Copy failed");
  };

  copyButton.addEventListener("click", async () => {
    const email = copyButton.dataset.copyEmail;
    try {
      await copyText(email);
      copyStatus.textContent = "Kopierat!";
    } catch {
      copyStatus.textContent = email;
    }
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      copyStatus.textContent = "";
    }, 3000);
  });
}

// Case-filmerna spelas i loop utan ljud. Vid "minska rörelse" står de still på en bildruta.
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const caseVideos = document.querySelectorAll(".case-card video");

const updateVideos = () => {
  caseVideos.forEach((video) => {
    if (reducedMotion.matches) {
      video.pause();
      // Filmer utan stillbild visar en bildruta från mitten (Stitches börjar helt vitt)
      if (!video.poster) {
        const showMiddle = () => { video.currentTime = video.duration / 2; };
        if (video.readyState >= 1) showMiddle();
        else video.addEventListener("loadedmetadata", showMiddle, { once: true });
      }
    } else {
      video.play().catch(() => {});
    }
  });
};

updateVideos();
reducedMotion.addEventListener("change", updateVideos);
