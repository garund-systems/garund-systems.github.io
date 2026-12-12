document.addEventListener("DOMContentLoaded", () => {
  // 1. Theme toggle
  const html = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");

  const syncIcon = (theme) => {
    if (!themeIcon) return;
    themeIcon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  };

  syncIcon(html.getAttribute("data-theme"));

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
      html.setAttribute("data-theme", next);
      localStorage.setItem("garund-theme", next);
      syncIcon(next);
    });
  }

  // 2. Mobile nav menu
  const menuBtn = document.getElementById("nav-menu-btn");
  const navLinks = document.getElementById("nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 3. Home Page Tabs (Blog vs Proyectos)
  const sectionTabs = document.querySelectorAll(".section-tab");
  const tabPanels = document.querySelectorAll(".tab-panel");
  const viewAllLink = document.getElementById("tab-view-all-link");

  if (sectionTabs.length && tabPanels.length) {
    sectionTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const targetId = tab.getAttribute("data-tab");

        sectionTabs.forEach((t) => {
          const isActive = t === tab;
          t.classList.toggle("active", isActive);
          t.setAttribute("aria-selected", String(isActive));
        });

        tabPanels.forEach((panel) => {
          const match = panel.id === targetId;
          panel.classList.toggle("active", match);
          panel.hidden = !match;
        });

        if (viewAllLink) {
          if (targetId === "tab-proyectos") {
            const base = viewAllLink.getAttribute("href").replace(/\/(blog|proyectos)\/?$/, "");
            viewAllLink.setAttribute("href", base + "/proyectos/");
            viewAllLink.innerHTML = 'Ver todos los Proyectos <i class="fa-solid fa-arrow-right"></i>';
          } else {
            const base = viewAllLink.getAttribute("href").replace(/\/(blog|proyectos)\/?$/, "");
            viewAllLink.setAttribute("href", base + "/blog/");
            viewAllLink.innerHTML = 'Ver todo el Blog <i class="fa-solid fa-arrow-right"></i>';
          }
        }
      });
    });
  }

  // 4. Category filter on Blog and Proyectos pages
  const filterBtns = document.querySelectorAll(".filter-btn");
  const postCards = document.querySelectorAll(".post-card");

  if (filterBtns.length && postCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const target = btn.getAttribute("data-filter");
        postCards.forEach((card) => {
          const cats = (card.getAttribute("data-categories") || "").toLowerCase();
          if (target === "all" || cats.includes(target.toLowerCase())) {
            card.classList.remove("hidden");
          } else {
            card.classList.add("hidden");
          }
        });
      });
    });
  }
});
