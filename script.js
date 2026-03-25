function setMode(mode) {
  const text = document.getElementById("modeText");
  const buttons = document.querySelectorAll(".mode-btn");

  buttons.forEach((btn) => btn.classList.remove("active"));

  if (mode === "creative") {
    text.innerText =
      "I build digital experiences where creativity, intelligent logic, and real-world problem solving come together in a meaningful way.";
    buttons[0].classList.add("active");
  } else if (mode === "technical") {
    text.innerText =
      "I approach building like a system designer — analyzing patterns, solving problems, refining structure, and turning ideas into functional digital solutions.";
    buttons[1].classList.add("active");
  }
}

const sections = document.querySelectorAll(".section");

sections.forEach((section, index) => {
  if (index % 2 === 0) {
    section.classList.add("slide-left");
  } else {
    section.classList.add("slide-right");
  }
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.18,
  }
);

sections.forEach((section) => observer.observe(section));