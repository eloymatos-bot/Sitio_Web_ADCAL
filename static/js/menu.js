// Inicio: Script del menú principal
document.addEventListener("DOMContentLoaded", () => {
  const menuContainer = document.querySelector(".menu-container");
  const menuList = document.getElementById("menuList");
  const menuButton = document.getElementById("menuButton");

  if (menuContainer && menuList && menuButton) {
    const setState = (open) => {
      menuList.classList.toggle("is-open", open);
      menuButton.setAttribute("aria-expanded", String(open));
    };

    setState(false);

    menuButton.addEventListener("click", () => {
      const isOpen = menuList.classList.contains("is-open");
      setState(!isOpen);
    });

    document.addEventListener("click", (event) => {
      if (!menuContainer.contains(event.target)) {
        setState(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setState(false);
    });
  }
});
// Fin: Script del menú principal


// Inicio: Script del menú de idiomas
document.addEventListener("DOMContentLoaded", () => {
  const langContainer = document.querySelector(".lang-container");
  const langList = document.getElementById("langList");
  const langButton = document.getElementById("langButton");
  const langText = document.getElementById("langText");
  const langOptions = document.querySelectorAll(".lang-option");

  // Actualizar la selección visual en el menú desplegable
  const updateLangUI = (lang) => {
    langOptions.forEach(opt => {
      if (opt.getAttribute("data-lang") === lang) {
        opt.classList.remove("bg-transparent", "hover:bg-gray-300");
        opt.classList.add("bg-gray-200");
      } else {
        opt.classList.remove("bg-gray-200");
        opt.classList.add("bg-transparent", "hover:bg-gray-300");
      }
    });
  };

  // Escuchar cambios de idioma para actualizar la UI del selector
  window.addEventListener('languageChanged', () => {
    const currentLang = localStorage.getItem("selectedLang") || "es";
    updateLangUI(currentLang);
  });

  // Aplicar idioma guardado al iniciar
  const savedLang = localStorage.getItem("selectedLang") || "es";
  updateLangUI(savedLang);

  if (langContainer && langList && langButton) {
    const setState = (open) => {
      langList.classList.toggle("is-open", open);
      langButton.setAttribute("aria-expanded", String(open));
    };

    setState(false);

    langButton.addEventListener("click", () => {
      const isOpen = langList.classList.contains("is-open");
      setState(!isOpen);
    });

    langOptions.forEach(option => {
      option.addEventListener("click", (e) => {
        const selectedLang = e.target.getAttribute("data-lang");
        if (window.setLanguage) window.setLanguage(selectedLang);
        setState(false);
      });
    });

    document.addEventListener("click", (event) => {
      if (!langContainer.contains(event.target)) {
        setState(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setState(false);
    });
  }
});
// Fin: Script del menú de idiomas
