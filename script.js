// JAVASCRIPT DEL PROYECTO
// Aquí están las funciones que hacen que algunos elementos respondan al usuario.

// 1. BUSCADOR Y FILTRO: muestra solo las tarjetas que coinciden con lo escrito y el rol elegido.
const heroSearch = document.getElementById("heroSearch");
const roleFilter = document.getElementById("roleFilter");
const heroItems = document.querySelectorAll(".hero-item");
const noResults = document.getElementById("noResults");

function filterHeroes() {
  const searchText = heroSearch.value.trim().toLowerCase();
  const selectedRole = roleFilter.value;
  let visibleCount = 0;

  heroItems.forEach((item) => {
    const name = item.dataset.name.toLowerCase();
    const role = item.dataset.role;
    const matchesName = name.includes(searchText);
    const matchesRole = selectedRole === "Todos" || role === selectedRole;

    if (matchesName && matchesRole) {
      item.classList.remove("d-none");
      visibleCount++;
    } else {
      item.classList.add("d-none");
    }
  });

  // Si no hay tarjetas visibles, se muestra este aviso.
  noResults.classList.toggle("d-none", visibleCount !== 0);
}

heroSearch.addEventListener("input", filterHeroes);
roleFilter.addEventListener("change", filterHeroes);

// 2. VENTANA DE INFORMACIÓN: reutiliza el mismo modal para héroes, roles y objetos.
const modalElement = document.getElementById("infoModal");
const infoModal = new bootstrap.Modal(modalElement);

function showInformation(title, subtitle, description) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalSubtitle").textContent = subtitle;
  document.getElementById("modalDescription").textContent = description;
  infoModal.show();
}

// Al pulsar "Más información" toma los datos guardados en el botón de cada héroe.
document.querySelectorAll(".details-btn").forEach((button) => {
  button.addEventListener("click", () => {
    showInformation(button.dataset.name, button.dataset.role, button.dataset.description);
  });
});

// Los botones de roles y objetos también usan la misma ventana.
document.querySelectorAll(".info-trigger").forEach((button) => {
  button.addEventListener("click", () => {
    showInformation(button.dataset.title, button.dataset.subtitle, button.dataset.description);
  });
});

// 3. RANGOS: cambia el texto del banner cuando se selecciona una insignia.
const rankButtons = document.querySelectorAll(".rank-option");
rankButtons.forEach((button) => {
  button.addEventListener("click", () => {
    rankButtons.forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
    document.getElementById("rankTitle").textContent = button.dataset.rank;
    document.getElementById("rankDescription").textContent = button.dataset.description;
  });
});

// 4. EFECTOS VISUALES: permite activar o desactivar las animaciones de la página.
const effectsToggle = document.getElementById("effectsToggle");
effectsToggle.addEventListener("click", () => {
  const effectsAreOff = document.body.classList.toggle("effects-off");
  effectsToggle.classList.toggle("is-off", effectsAreOff);
  effectsToggle.setAttribute("aria-pressed", String(!effectsAreOff));
  effectsToggle.querySelector("span").textContent = effectsAreOff ? "Efectos apagados" : "Efectos";
  effectsToggle.querySelector("i").className = effectsAreOff ? "bi bi-pause-circle" : "bi bi-stars";
});

// 5. MENÚ MÓVIL: al tocar un enlace, el menú se cierra automáticamente.
const mobileMenu = document.getElementById("menuPrincipal");
document.querySelectorAll(".navbar .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    if (mobileMenu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(mobileMenu).hide();
    }
  });
});
