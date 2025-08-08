// Data de início do namoro: 21/12/2024 00:00:00 (horário local)
const startDate = new Date(2024, 11, 21, 0, 0, 0);

function updateCounter() {
  const now = new Date();

  // 1) Anos completos
  let years = now.getFullYear() - startDate.getFullYear();
  let anchor = new Date(startDate);
  anchor.setFullYear(startDate.getFullYear() + years);
  if (anchor > now) {
    years -= 1;
    anchor.setFullYear(anchor.getFullYear() - 1);
  }

  // 2) Meses completos a partir do anchor
  let months = 0;
  while (true) {
    const next = new Date(anchor);
    next.setMonth(next.getMonth() + 1);
    if (next <= now) {
      anchor = next;
      months += 1;
    } else {
      break;
    }
  }

  // 3) Dias completos a partir do anchor
  let days = 0;
  while (true) {
    const next = new Date(anchor);
    next.setDate(next.getDate() + 1);
    if (next <= now) {
      anchor = next;
      days += 1;
    } else {
      break;
    }
  }

  // 4) Resto em horas/minutos/segundos
  const remainderMs = now - anchor;
  const hours = Math.floor(remainderMs / (1000 * 60 * 60));
  const minutes = Math.floor((remainderMs / (1000 * 60)) % 60);
  const seconds = Math.floor((remainderMs / 1000) % 60);

  setText("years", years);
  setText("months", months);
  setText("days", days);
  setText("hours", pad(hours));
  setText("minutes", pad(minutes));
  setText("seconds", pad(seconds));
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}
function pad(n) { return String(n).padStart(2, "0"); }

// Botão back-to-top e navegação suave
function setupUX() {
  const toTop = document.querySelector(".to-top");
  const reveal = () => {
    if (window.scrollY > 240) toTop.classList.add("show");
    else toTop.classList.remove("show");
  };
  window.addEventListener("scroll", reveal, { passive: true });
  reveal();
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateCounter();
  setInterval(updateCounter, 1000);
  setupUX();
});


