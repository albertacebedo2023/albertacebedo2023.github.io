/* ==========================================================
   PORTAFOLIO INTERACTIVO - ALBERT STEVE
   Categorías, subpestañas, lightbox con zoom, carrusel, 360° y menú móvil
   ========================================================== */

const projects = {
  ilustracion: {
    title: "Ilustración & personajes",
    description: "Archivo visual de personajes, universos y narrativas ilustradas.",
    works: [
      ["Operaciones especiales", "Concept art · Character Design", "../assets/illustration/soldado.webp"],
      ["Vein", "Digital Art · Colaboración", "../assets/illustration/vein.webp"],
      ["Santa Marta", "Digital Art · Colaboración", "../assets/illustration/santamarta.webp"],
      ["Sarah", "Digital Art · Character Design", "../assets/illustration/sarah.webp"],
      ["Fenamu", "Digital Art · Colaboración", "../assets/illustration/fenamu.webp"],
      ["Caine", "Digital Art · Fan Art", "../assets/illustration/caine.webp"],
      ["Pokémon", "Fan art · Ilustración tradicional", "../assets/illustration/pokemon.webp"],
      ["Irio", "Diseño de personaje", "../assets/illustration/irio.webp"],
      ["Heimerdinger", "Fan art · Ilustración tradicional", "../assets/illustration/heimerdinger.webp"]
    ]
  },

  "3d": {
    title: "Modelado y animación 3D",
    description: "Formas, materiales y movimiento para construir objetos y personajes con presencia.",
    subcategories: {
      sketchfab: {
        title: "Modelos 3D (Sketchfab)",
        icon: "🧊",
        works: [
          [
            "Sci-Fi Trooper",
            "Modelado 3D  & texturas · Maya",
            "../assets/3D/Trooper12.jpg",
            "333bb80a2a154ffc8e649a0ecaa91f3b",
            "Modelo 3D de mi interpretacion de un soldado futurista usando de referencia a los Clone Troopers de Star Wars y los Spartans de Halo."
          ],
          [
            "Sci-Fi Trooper II",
            "Modelado 3D  & texturas · Maya",
            "../assets/3D/Trooper23.png",
            "a41bbf7c85194be09f6ad20f0936d4ab",
            "Modelo 3D de mi interpretacion de un soldado futurista usando de referencia a los Clone Troopers de Star Wars y los Spartans de Halo."
          ],
          [
            "Guerrero Güecha",
            "Modelado 3D  & texturas · Maya",
            "../assets/3D/guecha2.png",
            "ceb3eb6df70b4a1a94aafa97b84738de",
            "Modelo 3D de mi interpretacion de un Guerrero Güecha, guerreros de elite de la cultura Muisca - Colombia."
          ],
          [
            "Chaman",
            "Modelado 3D  & texturas · Maya",
            "../assets/3D/Chaman.png",
            "8ba0981357364899b2ded4eff617c60d",
            "Modelo 3D de mi interpretacion de un Chaman de la cultura Muisca - Colombia."
          ],
          [
            "Darck Dragon",
            "Modelado 3D  & texturas · Maya",
            "../assets/3d/DD.png",
            "b0367251c0c74d9697ad285427fbfbf2",
            "Modelo 3D de mi interpretación de un guerrero oscuro con forma de dragón."
          ]
        ]
      },
      animacion: {
        title: "Animación 3D",
        icon: "🎬",
        works: [
          [
            "Expociocion Armadura MK II",
            "Animación 3D",
            "../assets/Animaciones/Animacion1.png",
            "../assets/Animaciones/Animacion1.mp4",
            "Estudio de movimiento, física y ritmo en animación 3D."
          ],
          [
            "Gamer promedio",
            "Animación 3D",
            "../assets/Animaciones/Animacion2.png",
            "../assets/Animaciones/Animacion2.mp4",
            "Estudio de movimiento, física y ritmo en animación 3D."
          ]
        ]
      }
    }
  },

  interactivo: {
    title: "Experiencias 360° & Videojuegos",
    description: "Narrativas inmersivas 360° en YouTube y sistemas interactivos en Unity.",
    subcategories: {
      fulldome: {
        title: "Experiencias Inmersivas 360°",
        icon: "🌐",
        works: [
          [
            "Chiribiquete: El rugido del jaguar - Ciudad",
            "Experiencia 360° · YouTube",
            "../assets/Videos360/Chiri_Ciudad.0001.png",
            "https://youtu.be/oIsYPZttuBI",
            "Proyección inmersiva diseñada en Unreal Engine 5.8. Obra: Chiribiquete: El rugido del jaguar - Escena de la ciudad."
          ],
          [
            "Chiribiquete: El rugido del jaguar - Cueva",
            "Experiencia 360° · YouTube",
            "../assets/Videos360/Chiri_Cueva_1.0000.png",
            "https://youtu.be/4J-4krtK0vI",
            "Proyección inmersiva diseñada en Unreal Engine 5.8. Obra: Chiribiquete: El rugido del jaguar - Escena de la cueva."
          ],
          [
            "Chiribiquete: El rugido del jaguar - Viaje Tortuga",
            "Experiencia 360° · YouTube",
            "../assets/Videos360/Chiri_Tortuga.0000.png",
            "https://youtu.be/ot2E0tQLkeo",
            "Proyección inmersiva diseñada en Unreal Engine 5.8. Obra: Chiribiquete: El rugido del jaguar - Escena de la Tortuga."
          ],
          [
            "Chiribiquete: El rugido del jaguar - Otro Mundo",
            "Experiencia 360° · YouTube",
            "../assets/Videos360/OtherWorld.0000.png",
            "https://youtu.be/y79ePCArK2o",
            "Proyección inmersiva diseñada en Unreal Engine 5.8. Obra: Chiribiquete: El rugido del jaguar - Escena del Otro Mundo."
          ],
          [
            "Chiribiquete: El rugido del jaguar - Rendón",
            "Experiencia 360° · YouTube",
            "../assets/Videos360/Chiri_Fuego.6513.png",
            "https://youtu.be/1HE2nAdQemE",
            "Proyección inmersiva diseñada en Unreal Engine 5.8. Obra: Chiribiquete: El rugido del jaguar - Escena de Rendón."
          ]
        ]
      },
      videojuegos: {
        title: "Videojuegos",
        icon: "🎮",
        works: [
          [
            "Wu Wei: Souls Of Clay",
            "Tras quinientos años de paz, el Vacío regresa. El último Soldado de Terracota deberá reunir cuatro reliquias para detenerlo y descubrir el verdadero valor de la vida.",
            "../assets/illustration/Wu Wei.jpg",
            "../assets/illustration/Wu Wei.jpg",
            "Unity 2022",
            "Plataformero",
            "Windows",
            "Prototipo",
            "Tras quinientos años de paz, el Vacío regresa bajo el mando de Wuwei para consumir el mundo. El último Soldado de Terracota debe reunir cuatro reliquias, liberar pueblos sometidos y enfrentar al enemigo. Guiado por Lián, descubrirá que proteger la vida implica aceptar tanto el sufrimiento como la esperanza.",
            [
              "Líder de Proyecto",
              "Programación",
              "Arte"
            ],
            "Jugar en Itch.io",
            "https://diegoferbz.itch.io/wuwei"
          ],
          [
            "Memorias Pasadas",
            "Entorno VR para Spatial inspirado en la cultura tairona, donde los estudiantes conocen seis personajes representativos y exploran su sociedad antes de la llegada española.",
            "../assets/illustration/MemoriasPasadas.jpg",
            "../assets/illustration/MemoriasPasadas.jpg",
            "Unity 2022",
            "VR",
            "Spatial",
            "Publicado",
            "Entorno de realidad virtual para Spatial inspirado en la cultura tairona y la Ciudad Perdida. Su objetivo es complementar las clases de historia mediante una experiencia inmersiva en la que los estudiantes conocen seis personajes representativos de la sociedad tairona y comprenden cómo vivían antes de la llegada de los españoles.",
            [
              "Programación",
              "Arte",
              "Modelado 3D",
              "Escenario"
            ],
            "Explorar en Spatial",
            "https://www.spatial.io/s/Memorias-Pasadas-69cedda17a3e760e1279d557?share=5839679443308794575"
          ]
        ]
      }
    }
  }
};

// Referencias del DOM para galería y lightbox
const projectsNav = document.querySelector("#projects-nav");
const galleryGrid = document.querySelector("#gallery-grid");
const galleryTitle = document.querySelector("#gallery-title");
const galleryDescription = document.querySelector("#gallery-description");
const subTabsContainer = document.querySelector("#sub-tabs-container");

const lightbox = document.querySelector("#lightbox");
const lightboxStage = document.querySelector("#lightbox-stage");
const lightboxMediaWrapper = document.querySelector("#lightbox-media-wrapper");
const lightboxTitle = document.querySelector("#lightbox-title");
const lightboxMeta = document.querySelector("#lightbox-meta");
const lightboxDescription = document.querySelector(".lightbox-desc");
const closeLightboxBtn = document.querySelector(".lightbox-close");
const zoomResetBtn = document.querySelector("#zoom-reset");
const lightboxControlsGroup = document.querySelector("#lightbox-controls-group");
const nextWorkBtn = document.querySelector("#next-work");
const prevWorkBtn = document.querySelector("#previous-work");
const zoomInBtn = document.querySelector("#zoom-in");
const zoomOutBtn = document.querySelector("#zoom-out");
const imageCounter = document.querySelector("#image-counter");

// Estado de navegación y zoom
let currentKey = "ilustracion";
let currentSubKey = null;
let currentIndex = 0;
let zoom = 1;
let isMobileCatOpen = false;

function getActiveWorkList() {
  if (projects[currentKey]?.subcategories && currentSubKey) {
    return projects[currentKey].subcategories[currentSubKey].works;
  }
  return projects[currentKey]?.works || [];
}

function syncMobileCatDropdownState() {
  if (!projectsNav) return;
  projectsNav.classList.toggle("is-open", isMobileCatOpen);
  const dropdownBtn = projectsNav.querySelector("#mobile-cat-dropdown-btn");
  if (dropdownBtn) {
    dropdownBtn.setAttribute("aria-expanded", String(isMobileCatOpen));
  }
}

function renderProjectsNav() {
  if (!projectsNav) return;
  const activeTitle = projects[currentKey]?.title || "Categorías";

  const dropdownTrigger = `
    <button
      type="button"
      class="mobile-cat-dropdown-btn"
      id="mobile-cat-dropdown-btn"
      aria-expanded="${String(isMobileCatOpen)}"
      aria-label="Cambiar categoría de proyectos">
      <span class="mobile-cat-dropdown-label">
        <span class="mobile-cat-dropdown-kicker">Categoría activa</span>
        <span class="mobile-cat-dropdown-current">${activeTitle}</span>
      </span>
      <span class="mobile-cat-dropdown-chevron" aria-hidden="true">▾</span>
    </button>
  `;

  const cardsHtml = Object.entries(projects)
    .map(
      ([key, data]) => `
        <button type="button" class="project-card ${key === currentKey ? "is-active" : ""}" data-key="${key}">
          <h3>${data.title}</h3>
          <p>${data.description}</p>
        </button>
      `
    )
    .join("");

  projectsNav.innerHTML = dropdownTrigger + cardsHtml;
  syncMobileCatDropdownState();
}

function renderSubTabs(currentCategory) {
  if (!subTabsContainer) return;
  if (!currentCategory.subcategories) {
    subTabsContainer.innerHTML = "";
    currentSubKey = null;
    return;
  }

  if (!currentSubKey || !currentCategory.subcategories[currentSubKey]) {
    currentSubKey = Object.keys(currentCategory.subcategories)[0];
  }

  subTabsContainer.innerHTML = `
    <div class="sub-tabs" role="tablist">
      ${Object.entries(currentCategory.subcategories)
        .map(
          ([subKey, subData]) => `
            <button
              type="button"
              role="tab"
              aria-selected="${subKey === currentSubKey}"
              class="sub-tab-btn ${subKey === currentSubKey ? "is-active" : ""}"
              data-subkey="${subKey}">
              ${subData.icon ? `<span class="sub-tab-icon" aria-hidden="true">${subData.icon}</span>` : ""}
              <span>${subData.title}</span>
            </button>
          `
        )
        .join("")}
    </div>
  `;
}

function getCardActionLabel(key, subKey) {
  if (key === "interactivo" && subKey === "fulldome") return "Ver en YouTube 360° ↗";
  if (key === "interactivo" && subKey === "videojuegos") return "Ver proyecto ↗";
  if (key === "3d" && subKey === "sketchfab") return "Ver modelo 3D ↗";
  if (key === "3d" && subKey === "animacion") return "Ver animación ↗";
  return "Ver detalle ↗";
}

function renderGallery(key) {
  currentKey = key;
  const currentCategory = projects[key];
  if (!currentCategory || !galleryGrid) return;

  if (galleryTitle) galleryTitle.textContent = currentCategory.title;
  if (galleryDescription) galleryDescription.textContent = currentCategory.description;

  renderSubTabs(currentCategory);
  renderProjectsNav();

  const activeWorks = getActiveWorkList();
  const actionLabel = getCardActionLabel(currentKey, currentSubKey);

  galleryGrid.innerHTML = activeWorks
    .map(
      (work, index) => `
        <article class="work-card" data-index="${index}">
          <div class="work-image">
            <img src="${work[2]}" alt="${work[0]}" loading="lazy" />
            <i>${actionLabel}</i>
          </div>
          <div class="work-text">
            <div class="work-info">
              <h3>${work[0]}</h3>
              <p>${work[1]}</p>
            </div>
            <span class="work-index">#0${index + 1}</span>
          </div>
        </article>
      `
    )
    .join("");
}

function updateZoom() {
  const img = document.querySelector("#lightbox-image");
  if (img) {
    img.style.transform = `scale(${zoom})`;
    if (zoomResetBtn) {
      zoomResetBtn.textContent = `${Math.round(zoom * 100)}%`;
    }
  }
}

function resetZoomState() {
  zoom = 1;
  const img = document.querySelector("#lightbox-image");
  if (img) {
    img.style.transformOrigin = "center";
  }
  updateZoom();
}

function clearLightboxMedia() {
  if (lightboxMediaWrapper) {
    lightboxMediaWrapper.innerHTML = "";
  }
}

function updateLightboxContent() {
  const workList = getActiveWorkList();
  const work = workList[currentIndex];
  if (!work) return;

  clearLightboxMedia();
  if (lightboxTitle) lightboxTitle.textContent = work[0];
  if (lightboxMeta) lightboxMeta.textContent = work[1];
  if (lightboxDescription) lightboxDescription.textContent = "";
  if (imageCounter) imageCounter.textContent = `${currentIndex + 1} / ${workList.length}`;

  if (currentKey === "3d" && currentSubKey === "sketchfab") {
    if (lightboxControlsGroup) lightboxControlsGroup.style.display = "none";
    lightboxMediaWrapper.innerHTML = `
      <iframe
        title="${work[0]}"
        src="https://sketchfab.com/models/${work[3]}/embed"
        style="width: 100%; height: 100%; border: none;"
        allow="autoplay; fullscreen; xr-spatial-tracking"
        xr-spatial-tracking
        execution-while-out-of-viewport
        execution-while-not-rendered
        web-share>
      </iframe>
    `;
    if (lightboxDescription) {
      lightboxDescription.textContent =
        work[4] || "Modelo tridimensional interactivo embebido desde Sketchfab.";
    }
  } else if (currentKey === "3d" && currentSubKey === "animacion") {
    if (lightboxControlsGroup) lightboxControlsGroup.style.display = "none";
    lightboxMediaWrapper.innerHTML = `
      <video controls autoplay style="max-width: 100%; max-height: 100%; border-radius: 6px;">
        <source src="${work[3]}" type="video/mp4">
        Tu navegador no soporta la reproducción de video.
      </video>
    `;
    if (lightboxDescription) {
      lightboxDescription.textContent =
        work[4] || "Secuencia animada producida en flujo 3D.";
    }
  } else if (currentKey === "interactivo" && currentSubKey === "videojuegos") {
    if (lightboxControlsGroup) lightboxControlsGroup.style.display = "none";
    lightboxMediaWrapper.innerHTML = `
      <div class="game-view">
        <img src="${work[3]}" class="game-banner" alt="${work[0]}">
      </div>
    `;
    if (lightboxMeta) {
      lightboxMeta.innerHTML = `
        <strong>Motor:</strong> ${work[4]}<br>
        <strong>Género:</strong> ${work[5]}<br>
        <strong>Plataforma:</strong> ${work[6]}<br>
        <strong>Estado:</strong> ${work[7]}
      `;
    }
    if (lightboxDescription) {
      lightboxDescription.innerHTML = `
        <p>${work[8]}</p>
        <br>
        <strong>Mi rol</strong>
        <ul>
          ${work[9].map((r) => `<li>${r}</li>`).join("")}
        </ul>
        <br>
        <a href="${work[11]}" target="_blank" rel="noopener noreferrer" class="game-button">
          ${work[10]} ↗
        </a>
      `;
    }
  } else {
    if (lightboxControlsGroup) lightboxControlsGroup.style.display = "flex";
    lightboxMediaWrapper.innerHTML = `
      <img
        id="lightbox-image"
        src="${work[2]}"
        alt="${work[0]}"
        style="max-width: 100%; max-height: 100%; object-fit: contain; cursor: grab;"
      />
    `;
    if (lightboxDescription) {
      lightboxDescription.textContent =
        work[4] ||
        "Exploración visual enfocada en la atmósfera, el volumen y la narrativa del personaje.";
    }
  }
}

function openLightbox() {
  if (!lightbox) return;
  updateLightboxContent();
  resetZoomState();
  lightbox.showModal();
}

function closeLightbox() {
  if (!lightbox) return;
  clearLightboxMedia();
  lightbox.close();
}

// Eventos de categorías, subpestañas y tarjetas
if (projectsNav) {
  projectsNav.addEventListener("click", (event) => {
    const dropdownBtn = event.target.closest("#mobile-cat-dropdown-btn");
    if (dropdownBtn) {
      event.stopPropagation();
      isMobileCatOpen = !isMobileCatOpen;
      syncMobileCatDropdownState();
      return;
    }

    const card = event.target.closest("[data-key]");
    if (!card) return;
    currentSubKey = null;
    isMobileCatOpen = false;
    renderGallery(card.dataset.key);

    if (window.innerWidth <= 768) {
      const targetSection = document.querySelector("#proyectos") || projectsNav;
      const headerHeight = document.querySelector(".site-header")?.offsetHeight || 66;
      const topPos =
        targetSection.getBoundingClientRect().top + window.scrollY - headerHeight - 8;
      window.scrollTo({ top: Math.max(0, topPos), behavior: "smooth" });
    }
  });

  document.addEventListener("click", (event) => {
    if (isMobileCatOpen && !projectsNav.contains(event.target)) {
      isMobileCatOpen = false;
      syncMobileCatDropdownState();
    }
  });
}

if (subTabsContainer) {
  subTabsContainer.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-subkey]");
    if (!btn) return;
    currentSubKey = btn.dataset.subkey;
    renderGallery(currentKey);
  });
}

if (galleryGrid) {
  galleryGrid.addEventListener("click", (event) => {
    const card = event.target.closest(".work-card");
    if (!card) return;
    currentIndex = Number(card.dataset.index);

    // En Experiencias Inmersivas 360°, abrir directamente el vínculo de YouTube
    if (currentKey === "interactivo" && currentSubKey === "fulldome") {
      const workList = getActiveWorkList();
      const work = workList[currentIndex];
      if (work && work[3]) {
        window.open(work[3], "_blank", "noopener,noreferrer");
      }
      return;
    }

    openLightbox();
  });
}

// Navegación dentro del Lightbox
if (nextWorkBtn) {
  nextWorkBtn.addEventListener("click", () => {
    const workList = getActiveWorkList();
    if (!workList.length) return;
    currentIndex = (currentIndex + 1) % workList.length;
    updateLightboxContent();
    resetZoomState();
  });
}

if (prevWorkBtn) {
  prevWorkBtn.addEventListener("click", () => {
    const workList = getActiveWorkList();
    if (!workList.length) return;
    currentIndex = (currentIndex - 1 + workList.length) % workList.length;
    updateLightboxContent();
    resetZoomState();
  });
}

// Controles de zoom en imagen del Lightbox
if (zoomInBtn) {
  zoomInBtn.addEventListener("click", () => {
    zoom = Math.min(3, zoom + 0.25);
    updateZoom();
  });
}

if (zoomOutBtn) {
  zoomOutBtn.addEventListener("click", () => {
    zoom = Math.max(0.75, zoom - 0.25);
    updateZoom();
  });
}

if (zoomResetBtn) {
  zoomResetBtn.addEventListener("click", () => {
    resetZoomState();
  });
}

if (lightboxStage) {
  lightboxStage.addEventListener(
    "wheel",
    (event) => {
      if (currentKey === "3d" || (currentKey === "interactivo" && currentSubKey === "videojuegos")) {
        return;
      }
      event.preventDefault();
      zoom = Math.min(3, Math.max(0.75, zoom + (event.deltaY < 0 ? 0.15 : -0.15)));
      updateZoom();
    },
    { passive: false }
  );

  lightboxStage.addEventListener("pointermove", (event) => {
    const img = document.querySelector("#lightbox-image");
    if (!img) return;
    if (zoom > 1) {
      const rect = img.getBoundingClientRect();
      const x = Math.min(100, Math.max(0, ((event.clientX - rect.left) / rect.width) * 100));
      const y = Math.min(100, Math.max(0, ((event.clientY - rect.top) / rect.height) * 100));
      img.style.transformOrigin = `${x}% ${y}%`;
    } else {
      img.style.transformOrigin = "center";
    }
  });

  lightboxStage.addEventListener("pointerleave", () => {
    const img = document.querySelector("#lightbox-image");
    if (img) img.style.transformOrigin = "center";
  });
}

if (closeLightboxBtn) {
  closeLightboxBtn.addEventListener("click", closeLightbox);
}

if (lightbox) {
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
}

// Carrusel de certificados con pausa al pasar el cursor (hover) y menú hamburguesa móvil
document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.getElementById("cert-carousel");
  if (carousel) {
    const slides = Array.from(carousel.querySelectorAll(".cert-slide"));
    const dots = Array.from(carousel.querySelectorAll(".cert-dot"));
    const prevBtn = carousel.querySelector(".cert-arrow.prev");
    const nextBtn = carousel.querySelector(".cert-arrow.next");

    if (slides.length) {
      let certIndex = 0;
      let autoTimer = null;
      const intervalMs = 4500;

      function showCert(index) {
        certIndex = (index + slides.length) % slides.length;
        slides.forEach((slide, i) => {
          slide.classList.toggle("is-active", i === certIndex);
        });
        dots.forEach((dot, i) => {
          dot.classList.toggle("is-active", i === certIndex);
          dot.setAttribute("aria-selected", String(i === certIndex));
        });
      }

      function startAuto() {
        stopAuto();
        autoTimer = window.setInterval(() => {
          showCert(certIndex + 1);
        }, intervalMs);
      }

      function stopAuto() {
        if (autoTimer) {
          window.clearInterval(autoTimer);
          autoTimer = null;
        }
      }

      if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          showCert(certIndex - 1);
          startAuto();
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          showCert(certIndex + 1);
          startAuto();
        });
      }

      dots.forEach((dot, idx) => {
        dot.addEventListener("click", () => {
          showCert(idx);
          startAuto();
        });
      });

      carousel.addEventListener("mouseenter", stopAuto);
      carousel.addEventListener("mouseleave", startAuto);

      showCert(0);
      startAuto();
    }
  }

  // Toggle del menú hamburguesa en móvil (<= 768px)
  const header = document.querySelector(".site-header");
  const toggleBtn = document.getElementById("menu-toggle-btn");

  if (header && toggleBtn) {
    function setMenuOpen(isOpen) {
      header.classList.toggle("is-menu-open", isOpen);
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      toggleBtn.setAttribute(
        "aria-label",
        isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
      );
    }

    toggleBtn.addEventListener("click", () => {
      const nextState = !header.classList.contains("is-menu-open");
      setMenuOpen(nextState);
    });

    header.querySelectorAll("nav a, .header-actions a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) {
        setMenuOpen(false);
        isMobileCatOpen = false;
        syncMobileCatDropdownState();
      }
    });
  }
});

// Renderizado inicial de la galería
renderProjectsNav();
renderGallery("ilustracion");