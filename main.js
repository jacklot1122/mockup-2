// Year
const y = document.getElementById("year");
if (y) y.textContent = String(new Date().getFullYear());

// Quote form submit (contact page)
const form = document.getElementById("quoteForm");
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

// Reveal on scroll
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("visible"); obs.unobserve(en.target); }
    });
  }, { threshold: 0.06 });
  revealEls.forEach((el) => obs.observe(el));
}
