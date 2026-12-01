
// =====================================
// MENU MOBILE
// =====================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});


// =====================================
// BARRES DE COMPETENCES
// =====================================

const bars = document.querySelectorAll(".progress-bar");

const barObserver = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.style.width =
        entry.target.dataset.level + "%";

    }

  });

}, { threshold: 0.3 });

bars.forEach(bar => barObserver.observe(bar));


// =====================================
// ANIMATION DES SECTIONS
// =====================================

const revealObserver = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("visible");

    }

  });

}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => {
  revealObserver.observe(el);
});


// =====================================
// GRAPHIQUE RADAR
// =====================================

const canvas = document.getElementById("skillsChart");
const ctx = canvas.getContext("2d");

function drawRadar() {

  const width = canvas.clientWidth || 400;
  const height = 340;

  const ratio = window.devicePixelRatio || 1;

  canvas.width = width * ratio;
  canvas.height = height * ratio;

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  const cx = width / 2;
  const cy = height / 2;

  const radius = Math.min(width * 0.32, 110);

  const labels = [
    "Web",
    "Programmation",
    "Bases de données",
    "Réseaux",
    "Systèmes",
    "Administration"
  ];

  const values = [85, 75, 75, 85, 80, 75];

  const count = values.length;

  ctx.clearRect(0, 0, width, height);


  // GRILLE

  for (let level = 1; level <= 4; level++) {

    ctx.beginPath();

    for (let i = 0; i < count; i++) {

      const angle =
        -Math.PI / 2 + i * 2 * Math.PI / count;

      const r = radius * level / 4;

      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;

      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }

    }

    ctx.closePath();

    ctx.strokeStyle = "rgba(255,255,255,.15)";
    ctx.stroke();

  }


  // AXES ET LABELS

  labels.forEach((label, i) => {

    const angle =
      -Math.PI / 2 + i * 2 * Math.PI / count;

    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;

    ctx.beginPath();

    ctx.moveTo(cx, cy);
    ctx.lineTo(x, y);

    ctx.strokeStyle = "rgba(255,255,255,.15)";
    ctx.stroke();

    ctx.fillStyle = "#b8c5da";
    ctx.font = "11px Arial";
    ctx.textAlign = "center";

    const labelX =
      cx + Math.cos(angle) * (radius + 23);

    const labelY =
      cy + Math.sin(angle) * (radius + 23);

    ctx.fillText(label, labelX, labelY);

  });


  // DONNEES DU GRAPHIQUE

  ctx.beginPath();

  values.forEach((value, i) => {

    const angle =
      -Math.PI / 2 + i * 2 * Math.PI / count;

    const r = radius * value / 100;

    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;

    if (i === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }

  });

  ctx.closePath();

  ctx.fillStyle = "rgba(139,92,246,.3)";
  ctx.fill();

  ctx.strokeStyle = "#22d3ee";
  ctx.lineWidth = 2;

  ctx.stroke();


  // POINTS

  values.forEach((value, i) => {

    const angle =
      -Math.PI / 2 + i * 2 * Math.PI / count;

    const r = radius * value / 100;

    ctx.beginPath();

    ctx.arc(
      cx + Math.cos(angle) * r,
      cy + Math.sin(angle) * r,
      4,
      0,
      Math.PI * 2
    );

    ctx.fillStyle = "#22d3ee";
    ctx.fill();

  });

}

drawRadar();

window.addEventListener("resize", drawRadar);


// =====================================
// ANNEE AUTOMATIQUE
// =====================================

document.getElementById("year").textContent =
  new Date().getFullYear();


// =====================================
// FORMULAIRE DE CONTACT
// =====================================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", event => {

  event.preventDefault();

  document.getElementById("formMessage").textContent =
    "Formulaire de démonstration : configure un service d'envoi d'emails pour recevoir les messages.";

  contactForm.reset();

});
