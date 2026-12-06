const projects = {
  ilustracion: {
    title: "Ilustración & personajes",
    description: "Archivo visual de personajes, universos y narrativas ilustradas.",
    works: [
      ["Operaciones especiales", "Concept art · Character Design", "../assets/illustration/soldado.webp"],
      ["Vein", "Digital Art · Colaboración", "../assets/illustration/vein.webp"],
      ["Santa Marta", "Digital Art · Colaboración", "../assets/illustration/santamarta.webp"],
      ["Sarah", "Digital Art · Character Design", "../assets/illustration/sarah.webp"],
      ["Fenamu", "Digital Art · Colaboraciòn", "../assets/illustration/fenamu.webp"],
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
        title: "Modelos 3D",
        icon: "🧊",
        works: [
          ["Sci-Fi Trooper", "Modelado 3D · Texturas", "../assets/3D/Trooper12.jpg", "333bb80a2a154ffc8e649a0ecaa91f3b"],
          ["Sci-Fi Trooper Spec Ops", "Modelado 3D · Texturas", "../assets/3D/Trooper23.png", "a41bbf7c85194be09f6ad20f0936d4ab"],
          ["Güecha", "Modelado 3D · Texturas · Animaciòn", "../assets/3D/guecha2.png", "ceb3eb6df70b4a1a94aafa97b84738de"],
          ["Chamán", "Modelado 3D · Texturas · Animaciòn", "../assets/3D/Chaman.png", "8ba0981357364899b2ded4eff617c60d"]
        ]
      },
      animacion: {
        title: "Animaciones",
        icon: "🎬",
        works: [
          ["Materia en movimiento", "Animación 3D", "../assets/Animaciones/Animacion1.png", "https://www.youtube.com/embed/HcgeKYI1ZE4"],
          ["Materia en movimiento", "Animación 3D", "../assets/Animaciones/Animacion2.png", "https://www.youtube.com/embed/GL2eROrhKvo"]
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
            "Video 360° · YouTube",
            "../assets/Videos360/Chiri_Ciudad.0001.png",
            "https://youtu.be/1HE2nAdQemE"
          ],
          [
            "Chiribiquete: El rugido del jaguar - Cueva",
            "Video 360° · YouTube",
            "../assets/Videos360/Chiri_Cueva_1.0000.png",
            "https://youtu.be/y79ePCArK2o"
          ],
          [
            "Chiribiquete: El rugido del jaguar - Viaje Tortuga",
            "Video 360° · YouTube",
            "../assets/Videos360/Chiri_Tortuga.0000.png",
            "https://youtu.be/oIsYPZttuBI"
          ],
          [
            "Chiribiquete: El rugido del jaguar - Otro Mundo",
            "Video 360° · YouTube",
            "../assets/Videos360/OtherWorld.0000.png",
            "https://youtu.be/ot2E0tQLkeo"
          ],
          [
            "Chiribiquete: El rugido del jaguar - Rendón",
            "Video 360° · YouTube",
            "../assets/Videos360/Chiri_Fuego.6513.png",
            "https://youtu.be/4J-4krtK0vI"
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

function extractYouTubeId(urlOrId) {
  if (!urlOrId) return "";
  if (/^[a-zA-Z0-9_-]{11}$/.test(urlOrId.trim())) {
    return urlOrId.trim();
  }
  const embedMatch = urlOrId.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]+)/);
  if (embedMatch && embedMatch[1]) return embedMatch[1];

  const shortMatch = urlOrId.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
  if (shortMatch && shortMatch[1]) return shortMatch[1];

  const watchMatch = urlOrId.match(/[?&]v=([a-zA-Z0-9_-]+)/);
  if (watchMatch && watchMatch[1]) return watchMatch[1];

  return "";
}

function getYouTubeEmbedUrl(urlOrId, autoPlay = false) {
  const id = extractYouTubeId(urlOrId);
  if (!id) return urlOrId;
  const params = new URLSearchParams();
  if (autoPlay) params.set("autoplay", "1");
  params.set("rel", "0");
  return `https://www.youtube.com/embed/${id}?${params.toString()}`;
}

function getYouTubeWatchUrl(urlOrId) {
  const id = extractYouTubeId(urlOrId);
  if (id) return `https://youtu.be/${id}`;
  return urlOrId || "https://www.youtube.com";
}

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

let currentKey = "ilustracion";
let currentSubKey = null;
let currentIndex = 0;
let zoom = 1;

function renderProjectsNav() {
  projectsNav.innerHTML = Object.entries(projects).map(([key, data]) => `
    <button type="button" class="project-card ${key === currentKey ? "is-active" : ""}" data-key="${key}">
      <h3>${data.title}</h3>
      <p>${data.description}</p>
    </button>
  `).join("");
}

function renderGallery(key) {
  currentKey = key;
  const currentCategory = projects[key];
  galleryTitle.textContent = currentCategory.title;
  galleryDescription.textContent = currentCategory.description;

  let activeWorks = [];

  if (currentCategory.subcategories) {
    if (!currentSubKey || !currentCategory.subcategories[currentSubKey]) {
      currentSubKey = Object.keys(currentCategory.subcategories)[0];
    }

    subTabsContainer.innerHTML = `
      <div class="sub-tabs">
        ${Object.entries(currentCategory.subcategories).map(([subKey, subData]) => `
          <button type="button" class="sub-tab-btn ${subKey === currentSubKey ? "is-active" : ""}" data-subkey="${subKey}">
            ${subData.icon ? `<span class="sub-tab-icon">${subData.icon}</span>` : ""}
            <span>${subData.title}</span>
          </button>
        `).join("")}
      </div>
    `;
    activeWorks = currentCategory.subcategories[currentSubKey].works;
  } else {
    subTabsContainer.innerHTML = "";
    currentSubKey = null;
    activeWorks = currentCategory.works;
  }

  galleryGrid.innerHTML = activeWorks.map((work, index) => {
    let badgeText = "Ver detalle ↗";
    if (key === "3d") {
      badgeText = currentSubKey === "sketchfab" ? "Ver modelo 3D ↗" : "Ver animación ↗";
    } else if (key === "interactivo") {
      badgeText = currentSubKey === "fulldome" ? "Ver 360° en YouTube ↗" : "Ver proyecto ↗";
    }

    return `
      <article class="work-card" data-index="${index}">
        <div class="work-image">
          <img src="${work[2]}" alt="${work[0]}" loading="lazy" />
          <i>${badgeText}</i>
        </div>
        <div class="work-text">
          <div class="work-info">
            <h3>${work[0]}</h3>
            <p>${work[1]}</p>
          </div>
          <span class="work-index">#0${index + 1}</span>
        </div>
      </article>
    `;
  }).join("");

  renderProjectsNav();
}

projectsNav.addEventListener("click", event => {
  const card = event.target.closest("[data-key]");
  if (!card) return;
  renderGallery(card.dataset.key);
});

subTabsContainer.addEventListener("click", event => {
  const btn = event.target.closest("[data-subkey]");
  if (!btn) return;
  currentSubKey = btn.dataset.subkey;
  renderGallery(currentKey);
});

function getActiveWorkList() {
  if (projects[currentKey].subcategories) {
    return projects[currentKey].subcategories[currentSubKey].works;
  }
  return projects[currentKey].works;
}

galleryGrid.addEventListener("click", event => {
  const card = event.target.closest(".work-card");
  if (!card) return;
  currentIndex = Number(card.dataset.index);

  // Redirección directa a YouTube para Experiencias Inmersivas 360°
  if (currentKey === "interactivo" && currentSubKey === "fulldome") {
    const work = getActiveWorkList()[currentIndex];
    const youtubeUrl = getYouTubeWatchUrl(work[3]);
    window.open(youtubeUrl, "_blank", "noopener,noreferrer");
    return;
  }

  openLightbox();
});

function openLightbox() {
  lightbox.showModal();
  updateLightboxContent();
  zoom = 1;
  updateZoom();
}

function updateLightboxContent() {
  const workList = getActiveWorkList();
  const work = workList[currentIndex];

  lightboxTitle.textContent = work[0];
  lightboxMeta.textContent = work[1];
  lightboxDescription.textContent = "";
  document.querySelector("#image-counter").textContent = `${currentIndex + 1} / ${workList.length}`;

  if (currentKey === "3d" && currentSubKey === "sketchfab") {
    lightboxControlsGroup.style.display = "none";
    lightboxMediaWrapper.innerHTML = `
      <iframe title="${work[0]}" src="https://sketchfab.com/models/${work[3]}/embed" 
        style="width: 100%; height: 100%; border: none;" allow="autoplay; fullscreen; xr-spatial-tracking" 
        xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share>
      </iframe>
    `;
  } else if (currentKey === "3d" && currentSubKey === "animacion") {
    lightboxControlsGroup.style.display = "none";
    const embedSrc = getYouTubeEmbedUrl(work[3], true);
    lightboxMediaWrapper.innerHTML = `
      <iframe
          src="${embedSrc}"
          title="${work[0]}"
          style="width: 100%; height: 100%; border: none; border-radius: 12px;"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen>
      </iframe>
    `;
  } else if (currentKey === "interactivo" && currentSubKey === "videojuegos") {
    lightboxControlsGroup.style.display = "none";
    lightboxMediaWrapper.innerHTML = `
      <div class="game-view">
        <img
          src="${work[3]}"
          class="game-banner"
          alt="${work[0]}"
        >
      </div>`;
    lightboxMeta.innerHTML = `
      <strong>Motor:</strong> ${work[4]}<br>
      <strong>Género:</strong> ${work[5]}<br>
      <strong>Plataforma:</strong> ${work[6]}<br>
      <strong>Estado:</strong> ${work[7]}`;
    lightboxDescription.innerHTML = `
      <p>${work[8]}</p>
      <br>
      <strong>Mi rol</strong>
      <ul>
        ${work[9].map(r => `<li>${r}</li>`).join("")}
      </ul>
      <br>
      <a
        href="${work[11]}"
        target="_blank"
        rel="noopener noreferrer"
        class="game-button">
        ${work[10]} ↗
      </a>`;
  } else {
    lightboxControlsGroup.style.display = "flex";
    lightboxMediaWrapper.innerHTML = `<img id="lightbox-image" src="${work[2]}" alt="${work[0]}" style="max-width: 100%; max-height: 100%; object-fit: contain; cursor: grab;" />`;
    lightboxDescription.textContent = "Exploración visual enfocada en la atmósfera, el volumen y la narrativa del personaje.";
  }
}

const updateZoom = () => {
  const img = document.querySelector("#lightbox-image");
  if (img) {
    img.style.transform = `scale(${zoom})`;
    if (zoomResetBtn) {
      zoomResetBtn.textContent = `${Math.round(zoom * 100)}%`;
    }
  }
};

document.querySelector("#next-work").addEventListener("click", () => {
  const workList = getActiveWorkList();
  currentIndex = (currentIndex + 1) % workList.length;
  zoom = 1;
  updateLightboxContent();
  updateZoom();
});

document.querySelector("#previous-work").addEventListener("click", () => {
  const workList = getActiveWorkList();
  currentIndex = (currentIndex - 1 + workList.length) % workList.length;
  zoom = 1;
  updateLightboxContent();
  updateZoom();
});

document.querySelector("#zoom-in").addEventListener("click", () => {
  zoom = Math.min(3, zoom + 0.25);
  updateZoom();
});

document.querySelector("#zoom-out").addEventListener("click", () => {
  zoom = Math.max(0.75, zoom - 0.25);
  updateZoom();
});

if (zoomResetBtn) {
  zoomResetBtn.addEventListener("click", () => {
    zoom = 1;
    const img = document.querySelector("#lightbox-image");
    if (img) img.style.transformOrigin = "center";
    updateZoom();
  });
}

lightboxStage.addEventListener("wheel", event => {
  if (currentKey === "3d" || (currentKey === "interactivo" && currentSubKey === "fulldome")) return;
  event.preventDefault();
  zoom = Math.min(3, Math.max(0.75, zoom + (event.deltaY < 0 ? 0.15 : -0.15)));
  updateZoom();
}, { passive: false });

lightboxStage.addEventListener("pointermove", event => {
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

closeLightboxBtn.addEventListener("click", () => {
  lightbox.close();
  lightboxMediaWrapper.innerHTML = "";
});

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) {
    lightbox.close();
    lightboxMediaWrapper.innerHTML = "";
  }
});

/* =====================================================
   LÓGICA DEL CARRUSEL DE CERTIFICADOS (Pausa con Hover)
===================================================== */
function initCertCarousel() {
  const carousel = document.querySelector("#cert-carousel");
  if (!carousel) return;

  const slides = carousel.querySelectorAll(".cert-slide");
  const dots = carousel.querySelectorAll(".cert-dot");
  const prevBtn = carousel.querySelector("#cert-prev");
  const nextBtn = carousel.querySelector("#cert-next");

  let certIndex = 0;
  let autoSlideTimer = null;
  let isHovered = false;

  function showSlide(index) {
    certIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("is-active", i === certIndex));
    dots.forEach((dot, i) => dot.classList.toggle("is-active", i === certIndex));
  }

  function startAutoSlide() {
    stopAutoSlide();
    autoSlideTimer = setInterval(() => {
      if (!isHovered) {
        showSlide(certIndex + 1);
      }
    }, 4500);
  }

  function stopAutoSlide() {
    if (autoSlideTimer) {
      clearInterval(autoSlideTimer);
      autoSlideTimer = null;
    }
  }

  carousel.addEventListener("mouseenter", () => {
    isHovered = true;
  });

  carousel.addEventListener("mouseleave", () => {
    isHovered = false;
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      showSlide(certIndex - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      showSlide(certIndex + 1);
    });
  }

  dots.forEach(dot => {
    dot.addEventListener("click", () => {
      showSlide(Number(dot.dataset.slide));
    });
  });

  startAutoSlide();
}

initCertCarousel();
renderGallery("ilustracion");