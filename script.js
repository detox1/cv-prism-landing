(function () {
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.15 }
  );

  reveals.forEach((node) => observer.observe(node));

  // Expand the <details> expander inside the target section when a nav link is clicked
  document.querySelectorAll('.top-nav a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      const targetId = link.getAttribute('href').slice(1);
      const section = document.getElementById(targetId);
      if (!section) return;
      const details = section.querySelector('details.expander');
      if (details && !details.open) {
        details.open = true;
      }
    });
  });
})();
