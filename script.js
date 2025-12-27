const sections = document.querySelectorAll(".year");
const toggleBtn = document.getElementById("toggleBtn");

let highlightEnabled = false;

/* Scroll reveal animation */
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.15 }
);

sections.forEach(section => observer.observe(section));

/* Highlight toggle */
toggleBtn.addEventListener("click", () => {
  highlightEnabled = !highlightEnabled;

  sections.forEach(section => {
    section.classList.toggle("highlight", highlightEnabled);
  });
});
