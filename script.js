const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Reveal content as it enters the viewport.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

// Lightweight animated starfield; pauses when the tab is hidden.
const canvas = document.getElementById("starfield");
if (canvas && canvas.getContext && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const ctx = canvas.getContext("2d");
  let stars = [];
  let width = 0, height = 0, frame = 0;

  function resizeStarfield() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({ length: Math.min(110, Math.floor(width * height / 8500)) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.35 + 0.25,
      a: Math.random() * 0.55 + 0.2,
      s: Math.random() * 0.18 + 0.035
    }));
  }

  function drawStarfield() {
    if (document.hidden) {
      frame = requestAnimationFrame(drawStarfield);
      return;
    }
    ctx.clearRect(0, 0, width, height);
    stars.forEach((star) => {
      star.y -= star.s;
      if (star.y < -3) { star.y = height + 3; star.x = Math.random() * width; }
      const pulse = 0.7 + Math.sin(Date.now() * 0.001 + star.x) * 0.3;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(164, 220, 255, ${star.a * pulse})`;
      ctx.fill();
    });
    frame = requestAnimationFrame(drawStarfield);
  }

  resizeStarfield();
  drawStarfield();
  window.addEventListener("resize", resizeStarfield, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && !frame) drawStarfield();
  });
}

// Subtle pointer tilt on service cards for devices with a fine pointer.
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.querySelectorAll(".service-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-7px) perspective(700px) rotateX(${-y * 3}deg) rotateY(${x * 3}deg)`;
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });
}
