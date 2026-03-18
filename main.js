// Year
const y = document.getElementById("year");
if (y) y.textContent = String(new Date().getFullYear());

// Quote form submit
const form = document.querySelector(".form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = form.querySelector("button[type='submit']");
    if (!btn) return;
    const orig = btn.textContent;
    btn.disabled = true;
    btn.textContent = "Thanks! We'll call you within 24 hours.";
    btn.style.opacity = ".7";
    setTimeout(() => {
      btn.disabled = false;
      btn.textContent = orig;
      btn.style.opacity = "1";
      form.reset();
    }, 4000);
  });
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const t = document.querySelector(a.getAttribute("href"));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: "smooth" }); }
  });
});

// Reveal on scroll
const els = document.querySelectorAll(".section");
if ("IntersectionObserver" in window) {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("visible"); obs.unobserve(en.target); }
    });
  }, { threshold: 0.06 });
  els.forEach((s) => { s.classList.add("reveal"); obs.observe(s); });
}
