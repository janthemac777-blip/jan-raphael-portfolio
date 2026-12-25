const projects = [
  { name: "Geovision", meta: "Thesis • AI • Geotagging" },
  { name: "GatherED", meta: "Web App • React • PayPal" },
  { name: "Robotic Arm", meta: "Arduino • C++ • Microprocessor" },
  { name: "Virtual Networking Lab", meta: "VirtualBox • Windows • Ubuntu" }
];

let activeProject = 0;
const nameEl = document.getElementById("featured-name");
const metaEl = document.getElementById("featured-meta");
const dots = [...document.querySelectorAll("#carousel-dots button")];

function showProject(index) {
  activeProject = (index + projects.length) % projects.length;
  nameEl.textContent = projects[activeProject].name;
  metaEl.textContent = projects[activeProject].meta;
  dots.forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === activeProject));
}

document.getElementById("prev-project").addEventListener("click", () => showProject(activeProject - 1));
document.getElementById("next-project").addEventListener("click", () => showProject(activeProject + 1));
dots.forEach(dot => dot.addEventListener("click", () => showProject(Number(dot.dataset.project))));

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const sections = [...document.querySelectorAll("main section[id], main article[id]")];
const navAnchors = [...document.querySelectorAll(".nav-links a")];
const observer = new IntersectionObserver(entries => {
  const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.interactionRatio - a.interactionRatio)[0];
  if (!visible) return;
  navAnchors.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`);
  });
}, { rootMargin: "-20% 0px -65%", threshold: [0.1, 0.25] });
sections.forEach(section => observer.observe(section));
