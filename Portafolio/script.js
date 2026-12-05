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
          // Formato: [Título, Descripción/Técnica, Miniatura web, ID de Sketchfab embed]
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
          ["Materia en movimiento", "Animación 3D", "../assets/Animaciones/Animacion2.png", "https://www.youtube.com/embed/GL2eROrhKvo?autoplay=1&rel=0"]
        ]
      }
    }
  },
  interactivo: {
    title: "Experiencias 360° & Videojuegos",
    description: "Narrativas inmersivas equirrectangulares para Full Dome y sistemas interactivos en Unity.",
    subcategories: {
      fulldome: {
        title: "Experiencias Inmersivas 360°",
        icon: "🌐",
        works: [
          // Formato: [Título, Subtítulo/Técnica, Ruta Miniatura, Ruta Video Equirrectangular .mp4, Descripción detallada]
          [
            "Chiribiquete: El rugido del jaguar - Ciudad",
            "Video 360° Equirrectangular · Full Dome",
            "../assets/Videos360/Chiri_Ciudad.0001.png",
            "../assets/Videos360/Ciudad.mp4",
            "Proyección inmersiva diseñada en Unreal Engine 5.8 para proyección en domo. Obra: Chiribiquete: El rugido del jaguar - Escena de la ciudad"
          ],
          [
            "Chiribiquete: El rugido del jaguar - Cueva",
            "Video 360° Equirrectangular · Full Dome",
            "../assets/Videos360/Chiri_Cueva_1.0000.png",
            "../assets/Videos360/Cueva.mp4",
            "Proyección inmersiva diseñada en Unreal Engine 5.8 para proyección en domo. Obra: Chiribiquete: El rugido del jaguar - Escena de la cueva"
          ],
          [
            "Chiribiquete: El rugido del jaguar - Viaje Tortuga",
            "Video 360° Equirrectangular · Full Dome",
            "../assets/Videos360/Chiri_Tortuga.0000.png",
            "../assets/Videos360/Tortuga.mp4",
            "Proyección inmersiva diseñada en Unreal Engine 5.8 para proyección en domo. Obra: Chiribiquete: El rugido del jaguar - Escena de la Tortuga"
          ],
          [
            "Chiribiquete: El rugido del jaguar - Otro Mundo",
            "Video 360° Equirrectangular · Full Dome",
            "../assets/Videos360/OtherWorld.0000.png",
            "../assets/Videos360/OtherWorld.mp4",
            "Proyección inmersiva diseñada en Unreal Engine 5.8 para proyección en domo. Obra: Chiribiquete: El rugido del jaguar - Escena del Otro Mundo"
          ],
          [
            "Chiribiquete: El rugido del jaguar - Rendón",
            "Video 360° Equirrectangular · Full Dome",
            "../assets/Videos360/Chiri_Fuego.6513.png",
            "../assets/Videos360/Rendon.mp4",
            "Proyección inmersiva diseñada en Unreal Engine 5.8 para proyección en domo. Obra: Chiribiquete: El rugido del jaguar - Escena de Rendón"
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
let currentSubKey = null; // Para manejar subpestañas en 3D e Interactivo
let currentIndex = 0;
let zoom = 1;

// Referencia para limpiar el reproductor 360° al cerrar o cambiar de obra
let activeVRCleanup = null;

function destroyActiveVR() {
  if (typeof activeVRCleanup === "function") {
    activeVRCleanup();
    activeVRCleanup = null;
  }
}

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

  // Si la categoría tiene subpestañas (como Modelado y animación 3D o Experiencias 360° & Videojuegos)
  if (currentCategory.subcategories) {
    if (!currentSubKey || !currentCategory.subcategories[currentSubKey]) {
      currentSubKey = Object.keys(currentCategory.subcategories)[0];
    }

    // Renderizar botones vistosos de subpestañas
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
      badgeText = currentSubKey === "fulldome" ? "Explorar en 360° ↻" : "Ver proyecto ↗";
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

// Evento para cambiar de categoría principal
projectsNav.addEventListener("click", event => {
  const card = event.target.closest("[data-key]");
  if (!card) return;
  renderGallery(card.dataset.key);
});

// Evento para cambiar de subpestaña
subTabsContainer.addEventListener("click", event => {
  const btn = event.target.closest("[data-subkey]");
  if (!btn) return;
  currentSubKey = btn.dataset.subkey;
  renderGallery(currentKey);
});

galleryGrid.addEventListener("click", event => {
  const card = event.target.closest(".work-card");
  if (!card) return;
  currentIndex = Number(card.dataset.index);
  openLightbox();
});

function openLightbox() {
  lightbox.showModal();
  updateLightboxContent();
  zoom = 1;
  updateZoom();
}

function getActiveWorkList() {
  if (projects[currentKey].subcategories) {
    return projects[currentKey].subcategories[currentSubKey].works;
  }
  return projects[currentKey].works;
}

/* =====================================================
   MOTOR DE REPRODUCTOR 360° EQUIRRECTANGULAR (THREE.JS)
===================================================== */
function mount360VideoPlayer(container, videoSrc) {
  destroyActiveVR();

  container.innerHTML = `
    <div class="vr-player-wrapper" id="vr-wrapper">
      <div class="vr-hint-badge"><span>360°</span> Arrastra para mirar · Rueda para zoom</div>
      <div class="vr-controls-bar" id="vr-controls">
        <button type="button" class="vr-btn" id="vr-play-btn">❚❚ Pausar</button>
        <input type="range" class="vr-progress" id="vr-progress" min="0" max="100" value="0" step="0.1" />
        <span class="vr-time" id="vr-time">0:00 / 0:00</span>
        <button type="button" class="vr-btn" id="vr-mute-btn">🔊</button>
        <button type="button" class="vr-btn" id="vr-center-btn" title="Centrar vista">⌖</button>
        <button type="button" class="vr-btn" id="vr-fs-btn" title="Pantalla completa">⛶</button>
      </div>
    </div>
  `;

  const wrapper = container.querySelector("#vr-wrapper");
  const controlsBar = container.querySelector("#vr-controls");
  const playBtn = container.querySelector("#vr-play-btn");
  const progressBar = container.querySelector("#vr-progress");
  const timeLabel = container.querySelector("#vr-time");
  const muteBtn = container.querySelector("#vr-mute-btn");
  const centerBtn = container.querySelector("#vr-center-btn");
  const fsBtn = container.querySelector("#vr-fs-btn");

  // Evitar que los clics en la barra de controles muevan la cámara
  controlsBar.addEventListener("pointerdown", e => e.stopPropagation());

  // Elemento video HTML5
  const video = document.createElement("video");
  video.src = videoSrc;
  video.crossOrigin = "anonymous";
  video.loop = true;
  video.playsInline = true;
  video.autoplay = true;

  // Escena Three.js
  const scene = new THREE.Scene();
  const width = wrapper.clientWidth || 640;
  const height = wrapper.clientHeight || 480;

  const camera = new THREE.PerspectiveCamera(75, width / height, 1, 1100);
  camera.target = new THREE.Vector3(0, 0, 0);

  // Esfera invertida (-1 en X para proyectar por dentro)
  const geometry = new THREE.SphereGeometry(500, 60, 40);
  geometry.scale(-1, 1, 1);

  const texture = new THREE.VideoTexture(video);
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.format = THREE.RGBFormat;

  const material = new THREE.MeshBasicMaterial({ map: texture });
  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.setSize(width, height);
  wrapper.insertBefore(renderer.domElement, controlsBar);

  // Variables de rotación y zoom (FOV)
  let isUserInteracting = false;
  let onPointerDownPointerX = 0;
  let onPointerDownPointerY = 0;
  let lon = 0;
  let onPointerDownLon = 0;
  let lat = 0;
  let onPointerDownLat = 0;
  let animationFrameId = null;

  const onPointerDown = (event) => {
    if (event.isPrimary === false) return;
    isUserInteracting = true;
    onPointerDownPointerX = event.clientX;
    onPointerDownPointerY = event.clientY;
    onPointerDownLon = lon;
    onPointerDownLat = lat;
  };

  const onPointerMove = (event) => {
    if (event.isPrimary === false || !isUserInteracting) return;
    lon = (onPointerDownPointerX - event.clientX) * 0.15 + onPointerDownLon;
    lat = (event.clientY - onPointerDownPointerY) * 0.15 + onPointerDownLat;
  };

  const onPointerUp = () => {
    isUserInteracting = false;
  };

  const onWheel = (event) => {
    event.preventDefault();
    const fov = camera.fov + event.deltaY * 0.04;
    camera.fov = THREE.MathUtils.clamp(fov, 35, 100);
    camera.updateProjectionMatrix();
  };

  const onResize = () => {
    if (!wrapper.clientWidth || !wrapper.clientHeight) return;
    camera.aspect = wrapper.clientWidth / wrapper.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(wrapper.clientWidth, wrapper.clientHeight);
  };

  wrapper.addEventListener("pointerdown", onPointerDown);
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);
  wrapper.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("resize", onResize);

  // Formatear tiempo mm:ss
  const formatTime = (sec) => {
    if (!isFinite(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  video.addEventListener("timeupdate", () => {
    if (video.duration) {
      progressBar.value = (video.currentTime / video.duration) * 100;
      timeLabel.textContent = `${formatTime(video.currentTime)} / ${formatTime(video.duration)}`;
    }
  });

  progressBar.addEventListener("input", () => {
    if (video.duration) {
      video.currentTime = (progressBar.value / 100) * video.duration;
    }
  });

  playBtn.addEventListener("click", () => {
    if (video.paused) {
      video.play();
      playBtn.textContent = "❚❚ Pausar";
    } else {
      video.pause();
      playBtn.textContent = "▶ Reproducir";
    }
  });

  muteBtn.addEventListener("click", () => {
    video.muted = !video.muted;
    muteBtn.textContent = video.muted ? "🔇" : "🔊";
  });

  centerBtn.addEventListener("click", () => {
    lon = 0;
    lat = 0;
    camera.fov = 75;
    camera.updateProjectionMatrix();
  });

  fsBtn.addEventListener("click", () => {
    if (!document.fullscreenElement) {
      wrapper.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  });

  video.play().catch(() => {
    playBtn.textContent = "▶ Reproducir";
  });

  const animate = () => {
    animationFrameId = requestAnimationFrame(animate);
    lat = Math.max(-85, Math.min(85, lat));
    const phi = THREE.MathUtils.degToRad(90 - lat);
    const theta = THREE.MathUtils.degToRad(lon);

    camera.target.x = 500 * Math.sin(phi) * Math.cos(theta);
    camera.target.y = 500 * Math.cos(phi);
    camera.target.z = 500 * Math.sin(phi) * Math.sin(theta);

    camera.lookAt(camera.target);
    renderer.render(scene, camera);
  };
  animate();

  // Función de limpieza al cerrar
  activeVRCleanup = () => {
    cancelAnimationFrame(animationFrameId);
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", onPointerUp);
    window.removeEventListener("resize", onResize);
    video.pause();
    video.src = "";
    video.load();
    geometry.dispose();
    material.dispose();
    texture.dispose();
    renderer.dispose();
  };
}

function updateLightboxContent() {
  destroyActiveVR();

  const workList = getActiveWorkList();
  const work = workList[currentIndex];

  lightboxTitle.textContent = work[0];
  lightboxMeta.textContent = work[1];
  lightboxDescription.textContent = "";
  document.querySelector("#image-counter").textContent = `${currentIndex + 1} / ${workList.length}`;

  // 1. Categoría 3D - Sketchfab
  if (currentKey === "3d" && currentSubKey === "sketchfab") {
    lightboxControlsGroup.style.display = "none"; // Ocultar zoom de imagen estática
    lightboxMediaWrapper.innerHTML = `
      <iframe title="${work[0]}" src="https://sketchfab.com/models/${work[3]}/embed" 
        style="width: 100%; height: 100%; border: none;" allow="autoplay; fullscreen; xr-spatial-tracking" 
        xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share>
      </iframe>
    `;
  }
  // 2. Categoría 3D - Animación (YouTube)
  else if (currentKey === "3d" && currentSubKey === "animacion") {
    lightboxControlsGroup.style.display = "none";
    lightboxMediaWrapper.innerHTML = `
      <iframe
          src="${work[3]}?autoplay=1&rel=0"
          title="${work[0]}"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen>
      </iframe>
    `;
  }
  // 3. Categoría Interactivo - Experiencias Inmersivas 360° / Full Dome (Video Equirrectangular Local)
  else if (currentKey === "interactivo" && currentSubKey === "fulldome") {
    lightboxControlsGroup.style.display = "none";
    lightboxDescription.innerHTML = `
      <p>${work[4] || "Experiencia audiovisual equirrectangular 360°."}</p>
      <br>
      <strong>Controles del visor:</strong>
      <ul>
        <li><strong>Clic + Arrastrar:</strong> Rotar cámara 360°</li>
        <li><strong>Rueda del mouse:</strong> Acercar / Alejar (FOV)</li>
        <li><strong>Botón ⌖:</strong> Centrar vista inicial</li>
      </ul>
    `;
    mount360VideoPlayer(lightboxMediaWrapper, work[3]);
  }
  // 4. Categoría Interactivo - Videojuegos
  else if (currentKey === "interactivo" && currentSubKey === "videojuegos") {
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
        class="game-button">
        ${work[10]} ↗
      </a>`;
  }
  // 5. Ilustración (Imágenes con Lightbox y Zoom)
  else {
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
  if (currentKey === "3d" || (currentKey === "interactivo" && currentSubKey === "fulldome")) return; // Evitar zoom de rueda si es visor 3D/360°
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
  destroyActiveVR();
  lightbox.close();
  lightboxMediaWrapper.innerHTML = ""; // Limpiar iframe/video al cerrar para detener reproducción de audio/memoria
});

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) {
    destroyActiveVR();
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
    }, 4500); // Cambia cada 4.5 segundos si el cursor no está encima
  }

  function stopAutoSlide() {
    if (autoSlideTimer) {
      clearInterval(autoSlideTimer);
      autoSlideTimer = null;
    }
  }

  // Pausar cuando el cursor entra y reanudar cuando sale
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