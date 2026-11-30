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

// Case details: Show details växlar mellan State=Closed och State=Open
document.querySelectorAll("[data-case-details]").forEach((details) => {
  const toggle = details.querySelector("[data-case-toggle]");
  if (!toggle) return;

  toggle.addEventListener("click", () => {
    const before = toggle.getBoundingClientRect();
    const open = !details.classList.contains("is-open");
    details.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Figma: Smart animate, Ease out, 300 ms. Knappen glider från sin gamla plats och storlek
    // (högerkanten följs, eftersom knappen står till höger) och innehållet tonas in.
    const after = toggle.getBoundingClientRect();
    const dx = before.right - after.right;
    const dy = before.top - after.top;
    const timing = { duration: 300, easing: "ease-out" };

    toggle.animate(
      [
        { transform: `translate(${dx}px, ${dy}px)`, width: `${before.width}px` },
        { transform: "none", width: `${after.width}px` },
      ],
      timing
    );
    toggle.querySelectorAll(":scope > :not(.visually-hidden)").forEach((part) => {
      part.animate([{ opacity: 0 }, { opacity: 1 }], timing);
    });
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

// Filmerna (case-korten och case-sidorna) spelas i loop utan ljud. Vid "minska rörelse" står de still på en bildruta.
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const caseVideos = document.querySelectorAll("video[autoplay]");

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

// MIRA: telefonbilden på mobil. Går att svepa i sidled och rullar långsamt fram och tillbaka.
// Stannar en stund när man själv rör den. Vid "minska rörelse" rullar den inte av sig själv.
document.querySelectorAll("[data-phone-roll]").forEach((roll) => {
  const track = roll.querySelector(".phone-roll__track");
  const speed = 24; // px per sekund
  let pos = 0;
  let direction = 1;
  let last = 0;
  let pausedUntil = 0;
  let visible = false;
  let frame = null;

  const maxScroll = () => track.scrollWidth - track.clientWidth;

  // Den vita toningen till vänster tonas in när bilden har rullat bort sin egen toning
  const updateFade = () => {
    const fade = Math.min(1, track.scrollLeft / (track.clientWidth * 0.36));
    roll.style.setProperty("--roll-fade", fade.toFixed(3));
  };

  // Går bara att nå med tangentbordet när bilden faktiskt kan rulla (mobil)
  const updateFocus = () => {
    if (maxScroll() > 0) track.tabIndex = 0;
    else track.removeAttribute("tabindex");
  };

  const step = (now) => {
    frame = null;
    if (!visible || reducedMotion.matches || maxScroll() <= 0) {
      last = 0;
      return;
    }
    if (now < pausedUntil || !last) {
      pos = track.scrollLeft; // fortsätt där man släppte
    } else {
      const max = maxScroll();
      pos += direction * speed * ((now - last) / 1000);
      if (pos >= max || pos <= 0) {
        pos = Math.min(Math.max(pos, 0), max);
        direction = pos > 0 ? -1 : 1;
        pausedUntil = now + 1500; // vila vid kanterna
      }
      track.scrollLeft = pos;
    }
    last = now;
    frame = requestAnimationFrame(step);
  };

  const start = () => {
    if (!frame) frame = requestAnimationFrame(step);
  };

  const pause = () => {
    pausedUntil = performance.now() + 4000;
  };

  ["pointerdown", "touchstart", "touchmove", "wheel", "keydown"].forEach((type) => {
    track.addEventListener(type, pause, { passive: true });
  });
  track.addEventListener("scroll", updateFade, { passive: true });

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
  }).observe(roll);

  window.addEventListener("resize", () => {
    updateFocus();
    start();
  });
  reducedMotion.addEventListener("change", start);

  updateFocus();
  updateFade();
});
