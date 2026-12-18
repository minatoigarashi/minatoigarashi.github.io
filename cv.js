(() => {
  document.getElementById("print")?.addEventListener("click", () => window.print());

  const links = [...document.querySelectorAll(".toc-top")];
  const sections = links.map((a) => document.querySelector(a.getAttribute("href")));
  let ticking = false;

  const markActive = () => {
    ticking = false;
    const offset = window.innerHeight * 0.3;
    let current = 0;
    sections.forEach((s, i) => {
      if (s && s.getBoundingClientRect().top <= offset) current = i;
    });
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) current = sections.length - 1;
    links.forEach((a, i) => a.classList.toggle("active", i === current));
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(markActive);
    }
  }, { passive: true });
  markActive();
})();
