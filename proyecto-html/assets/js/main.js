document.addEventListener("DOMContentLoaded", () => {
  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
  }

  // Ejemplo: resaltar enlace activo segan hash
  function updateActiveLink() {
    const currentHash = window.location.hash || "#inicio";
    document.querySelectorAll('.menu a').forEach((link) => {
      if (link instanceof HTMLAnchorElement) {
        const isActive = link.getAttribute('href') === currentHash;
        link.style.color = isActive ? 'var(--color-primary)' : 'var(--color-text)';
      }
    });
  }

  window.addEventListener('hashchange', updateActiveLink);
  updateActiveLink();
});

