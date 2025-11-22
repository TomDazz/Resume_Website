// Set current year in footer
document.addEventListener("DOMContentLoaded", () => {
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  const navLinks = document.querySelectorAll(".nav-links a");

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#")) return;

      const targetId = href.slice(1);
      const targetEl = document.getElementById(targetId);

      // Remove previous glow from all nav links
      navLinks.forEach(l => l.classList.remove("nav-glow"));

      // Add glow to the clicked nav link
      link.classList.add("nav-glow");

      // If the target element can glow, add the glow class
      if (targetEl && targetEl.classList.contains("highlight-target")) {
        targetEl.classList.add("glow");

        // Remove glow after a short delay
        setTimeout(() => {
          targetEl.classList.remove("glow");
          link.classList.remove("nav-glow");
        }, 900);
      } else {
        // Still remove the nav glow if no target highlight
        setTimeout(() => {
          link.classList.remove("nav-glow");
        }, 900);
      }
    });
  });
});
