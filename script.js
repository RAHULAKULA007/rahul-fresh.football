// Rahul Akula portfolio interactions — no libraries or build step required.
document.addEventListener("DOMContentLoaded", () => {
  const progress = document.getElementById("scrollProgress");
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  // Reading progress indicator
  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const amount = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    if (progress) progress.style.width = `${amount}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // Mobile navigation
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const open = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.textContent = open ? "×" : "☰";
    });
    mainNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });
  }

  // Scroll reveals; content remains visible if IntersectionObserver is unavailable.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  // Interactive 4-3-3 formation
  const players = document.querySelectorAll(".player-dot");
  const title = document.getElementById("competencyTitle");
  const detail = document.getElementById("competencyText");
  const number = document.getElementById("competencyNumber");

  players.forEach(player => {
    player.addEventListener("click", () => {
      players.forEach(item => {
        item.classList.remove("active");
        item.setAttribute("aria-pressed", "false");
      });
      player.classList.add("active");
      player.setAttribute("aria-pressed", "true");
      title.textContent = player.dataset.name || "TEAM CONTRIBUTION";
      detail.textContent = player.dataset.detail || "A competency that contributes to the team.";
      number.textContent = player.querySelector("b").textContent;
    });
  });

  // Default selected player
  const defaultPlayer = document.querySelector(".p-m2");
  if (defaultPlayer) {
    defaultPlayer.classList.add("active");
    defaultPlayer.setAttribute("aria-pressed", "true");
  }



  // One recurring football travels across the full portfolio as the visitor scrolls.
  const scrollBall = document.getElementById("scrollBall");
  if (scrollBall && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const pathStops = [
      { id: "home", x: 82, y: 72 },
      { id: "about", x: 18, y: 66 },
      { id: "journey", x: 78, y: 76 },
      { id: "formation", x: 25, y: 72 },
      { id: "football", x: 82, y: 68 },
      { id: "work", x: 22, y: 74 },
      { id: "contact", x: 78, y: 69 }
    ];
    const stops = pathStops.map(stop => ({ ...stop, element: document.getElementById(stop.id) })).filter(stop => stop.element);
    let ballFrame = false;
    const moveScrollBall = () => {
      if (ballFrame) return;
      ballFrame = true;
      window.requestAnimationFrame(() => {
        const scrollY = window.scrollY + window.innerHeight * 0.45;
        let left = 75, top = 72, t = 0, nextIndex = stops.findIndex(stop => stop.element.offsetTop > scrollY);
        if (nextIndex < 0) nextIndex = stops.length - 1;
        if (stops.length) {
          const previous = stops[Math.max(0, nextIndex - 1)];
          const next = stops[nextIndex];
          const fromY = previous.element.offsetTop, toY = next.element.offsetTop;
          t = fromY === toY ? 0 : Math.max(0, Math.min(1, (scrollY - fromY) / (toY - fromY)));
          left = previous.x + (next.x - previous.x) * t;
          top = previous.y + (next.y - previous.y) * t - Math.sin(t * Math.PI) * 12;
        }
        const spin = window.scrollY * 0.42;
        const bob = Math.sin(window.scrollY * 0.006) * 4;
        scrollBall.style.left = `${left}%`;
        scrollBall.style.top = `${top + bob}%`;
        scrollBall.style.transform = `translate(-50%, -50%) rotate(${spin}deg) scale(${1 + Math.sin(t * Math.PI) * .13})`;
        scrollBall.classList.toggle("is-near-section", t > .25 && t < .8);
        ballFrame = false;
      });
    };
    window.addEventListener("scroll", moveScrollBall, { passive: true });
    window.addEventListener("resize", moveScrollBall);
    moveScrollBall();
  }
});
