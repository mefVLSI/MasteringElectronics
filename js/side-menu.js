// js/side-menu.js
(function () {
  // 1. ESTRUCTURA CENTRALIZADA DEL MENÚ (Edita solo aquí para actualizar todo el sitio)
  const MENU_CONFIG = {
    home: {
      title: "Página de inicio",
      path: "index.html",
      num: "H"
    },
    groups: [
      {
        id: "grupo-basicos",
        title: "1. Conocimientos electrónicos básicos",
        items: [
          {
            num: "1.1",
            title: "El multímetro - Medición de señales",
            path: "electronics_basic/lab_multi_1.html"
          },
          {
            num: "1.2",
            title: "El osciloscopio - Visualizar señales",
            path: "electronics_basic/lab_interact_osc_1.html"
          },
          {
            num: "1.3",
            title: "Resistencias y código de colores",
            path: "electronics_basic/lab_resist_1.html"
          },
          {
            num: "1.4",
            title: "Capacitores, carga RC y reactancia",
            path: "electronics_basic/lab_cap_1.html"
          },
          {
            num: "1.5",
            title: "Bobinas, inductancia RL y reactancia",
            path: "electronics_basic/lab_bob_1.html"
          }
        ]
      },
      {
        id: "grupo-dea",
        title: "2. Diseño Electrónico Analógico",
        items: [
          {
            num: "2.1",
            title: "El diodo, la válvula unidireccional de la electricidad",
            path: "dea/lab_diodo_1.html"
          },
          {
            num: "2.2",
            title: 'LEDs - "Diodos Luminosos"',
            path: "dea/led_1.html"
          },
          {
            num: "2.3",
            title: "El transistor BJT como interruptor de estado sólido",
            path: "dea/bjt_DC_1.html"
          }
        ]
      },
      {
        id: "grupo-dsd",
        title: "5. Procesamiento digital de señales",
        items: [
          {
            num: "5.1",
            title: "Señales: conceptos, parámetros e importancia",
            path: "dsd/signals_base.html"
          },
          {
            num: "5.2",
            title: "Señales discretas y muestreo",
            path: "dsd/signals_discrete.html"
          },
          {
            num: "5.3",
            title: "Periodicidad y rango de frecuencias en señales discretas",
            path: "dsd/signals_period.html"
          },
          {
            num: "5.4",
            title: "Transformada de Fourier: del tiempo a la frecuencia",
            path: "dsd/fourier_continuo.html"
          }
        ]
      }
    ]
  };

  // 2. DETECTAR RUTA RELATIVA Y PÁGINA ACTUAL
  const currentPathname = window.location.pathname.replace(/\\/g, "/");
  // Si estamos dentro de una subcarpeta (ej. /electronics_basic/, /dea/ o /dsd/), subimos un nivel con "../"
  const isSubfolder =
    currentPathname.includes("/electronics_basic/") ||
    currentPathname.includes("/dea/") ||
    currentPathname.includes("/dsd/");
  const prefix = isSubfolder ? "../" : "";

  function isCurrentPage(itemPath) {
    return currentPathname.endsWith("/" + itemPath) || currentPathname === itemPath;
  }

  // 3. INYECTAR ESTILOS PARA LOS GRUPOS DESPLEGABLES
  const style = document.createElement("style");
  style.textContent = `
    .side-group-toggle {
      width: 100%;
      background: none;
      border: none;
      padding: 6px 4px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      cursor: pointer;
      text-align: left;
      color: inherit;
      font: inherit;
    }
    .side-group-toggle:hover .side-group-title {
      color: var(--teal, #147a74);
    }
    .side-group-chevron {
      font-size: 11px;
      transition: transform 0.25s ease;
      color: var(--muted, #64748b);
    }
    .side-group.expanded .side-group-chevron {
      transform: rotate(180deg);
    }
    .side-group-content {
      display: none;
      margin-top: 6px;
    }
    .side-group.expanded .side-group-content {
      display: flex;
      flex-direction: column;
    }
  `;
  document.head.appendChild(style);

  // 4. RENDERIZAR EL MENÚ EN EL CONTENEDOR <aside id="side-panel">
  function renderSideMenu() {
    const aside = document.getElementById("side-panel");
    if (!aside) return;

    const homeActive = isCurrentPage(MENU_CONFIG.home.path);

    let groupsHTML = MENU_CONFIG.groups
      .map((group) => {
        // Verificar si alguna página de este grupo es la página actual
        const hasActiveItem = group.items.some((item) => isCurrentPage(item.path));

        const itemsHTML = group.items
          .map((item) => {
            const active = isCurrentPage(item.path);
            return `
              <a href="${prefix}${item.path}" class="side-page-link ${active ? "current" : ""}" ${active ? 'aria-current="page"' : ""}>
                <span class="side-num">${item.num}</span>
                <div class="side-page-text">
                  <p class="side-page-title">${item.title}</p>
                </div>
                <span class="side-arrow">${active ? "●" : "↗"}</span>
              </a>
            `;
          })
          .join("");

        return `
          <div class="side-group ${hasActiveItem ? "expanded" : ""}" id="${group.id}">
            <button type="button" class="side-group-toggle" aria-expanded="${hasActiveItem}">
              <span class="side-group-title" style="margin-bottom:0">${group.title}</span>
              <span class="side-group-chevron">▼</span>
            </button>
            <nav class="side-page-list side-group-content">
              ${itemsHTML}
            </nav>
          </div>
        `;
      })
      .join("");

    aside.innerHTML = `
      <div class="side-panel-inner">
        <div class="side-mobile-head">
          <span>Navegación</span>
          <button type="button" onclick="toggleSidebar()" aria-label="Cerrar navegación" style="background:none;border:0;font-size:18px;color:var(--heading-color)">✕</button>
        </div>

        <nav class="side-page-list">
          <a href="${prefix}${MENU_CONFIG.home.path}" class="side-page-link ${homeActive ? "current" : ""}" ${homeActive ? 'aria-current="page"' : ""}>
            <span class="side-num">${MENU_CONFIG.home.num}</span>
            <div class="side-page-text">
              <p class="side-page-title">${MENU_CONFIG.home.title}</p>
            </div>
            <span class="side-arrow">${homeActive ? "●" : "↗"}</span>
          </a>
        </nav>

        ${groupsHTML}
      </div>

      <div class="side-panel-footer">
        <a href="${prefix}${MENU_CONFIG.home.path}">← Volver a Inicio</a>
      </div>
    `;

    // 5. EVENTOS DE CLIC PARA ABRIR / CERRAR GRUPOS
    aside.querySelectorAll(".side-group-toggle").forEach((btn) => {
      btn.addEventListener("click", function () {
        const groupDiv = this.closest(".side-group");
        const isExpanded = groupDiv.classList.toggle("expanded");
        this.setAttribute("aria-expanded", isExpanded);
      });
    });
  }

  // Ejecutar cuando el DOM esté listo.
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderSideMenu);
  } else {
    renderSideMenu();
  }
})();