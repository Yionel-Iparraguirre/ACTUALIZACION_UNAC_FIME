const SITE = {
  upg: [
    ["Proposito", "pages/upg/index.html#proposito"],
    ["Modelo Educativo", "pages/upg/index.html#modelo"],
    ["Prestigio", "pages/upg/index.html#prestigio"],
    ["Mensaje del Director", "pages/upg/index.html#mensaje"],
    ["Consejo Directivo", "pages/upg/index.html#consejo"],
    ["Gestion Integrada", "pages/upg/index.html#gestion"]
  ],
  programs: [
    {
      id: "mantenimiento",
      title: "Maestria en Gerencia de Mantenimiento",
      image: "curso1.jpg",
      duration: "10 meses",
      modality: "Presencial",
      start: "Julio 2026",
      investment: "S/ 44,000",
      summary: "Forma especialistas capaces de dirigir estrategias de mantenimiento, confiabilidad operacional y mejora continua en organizaciones industriales.",
      audience: "Profesionales de ingenieria, operaciones, mantenimiento y gestion industrial que buscan asumir roles directivos.",
      teachers: ["Mg. Jorge Ilquimiche Melly", "Dra. Beatrice Avolio", "Mg. Carlos Bazan"],
      levels: ["Gestion de activos y confiabilidad", "Planeamiento y control del mantenimiento", "Costos, riesgos y seguridad", "Proyecto aplicado de mejora"]
    },
    {
      id: "proyectos",
      title: "Maestria en Gerencia de Proyectos",
      image: "curso2.png",
      duration: "12 meses",
      modality: "Semipresencial",
      start: "Agosto 2026",
      investment: "S/ 42,000",
      summary: "Integra herramientas de direccion de proyectos, analitica, liderazgo y control para ejecutar iniciativas de alto impacto.",
      audience: "Profesionales responsables de proyectos publicos, privados, industriales o de transformacion digital.",
      teachers: ["Mg. Jorge Ilquimiche Melly", "Mg. Carlos Bazan", "Mg. Gunther Buschbeck"],
      levels: ["Fundamentos de gestion de proyectos", "Planificacion, alcance y costos", "Riesgos, adquisiciones y calidad", "Portafolios y proyecto integrador"]
    },
    {
      id: "energia",
      title: "Maestria en Gerencia de la Energia",
      image: "curso3.jpg",
      duration: "10 meses",
      modality: "Presencial",
      start: "Setiembre 2026",
      investment: "S/ 45,000",
      summary: "Prepara lideres para gestionar proyectos energeticos, eficiencia, sostenibilidad y transicion hacia fuentes renovables.",
      audience: "Ingenieros y gestores vinculados a energia, servicios, industria, sostenibilidad y regulacion.",
      teachers: ["Mg. Jorge Ilquimiche Melly", "Dra. Beatrice Avolio", "Mg. Gunther Buschbeck"],
      levels: ["Mercados y regulacion energetica", "Eficiencia y auditoria energetica", "Energias renovables", "Gestion estrategica de proyectos energeticos"]
    },
    {
      id: "activos",
      title: "Doctorado en Gestion de Activos y Mantenimiento",
      image: "curso4.png",
      duration: "24 meses",
      modality: "Presencial",
      start: "Octubre 2026",
      investment: "Consultar",
      summary: "Desarrolla investigacion aplicada para resolver problemas complejos de gestion de activos, mantenimiento y productividad.",
      audience: "Magisteres, investigadores y directivos con experiencia en activos fisicos, operaciones o mantenimiento.",
      teachers: ["Dr. Jorge Ilquimiche Melly", "Dra. Beatrice Avolio", "Dr. Carlos Bazan"],
      levels: ["Seminario de investigacion", "Modelos avanzados de gestion de activos", "Analitica y confiabilidad", "Tesis doctoral"]
    }
  ]
};

function rootPath() {
  return document.body.dataset.root || "";
}

function pathTo(url) {
  if (url.startsWith("http") || url.startsWith("#")) return url;
  return `${rootPath()}${url}`;
}

function currentPage() {
  return document.body.dataset.page || "";
}

function renderHeader() {
  const target = document.querySelector("[data-component='header']");
  if (!target) return;

  const page = currentPage();
  const programLinks = SITE.programs.map((program) => (
    `<a href="${pathTo(`pages/programas/detalle.html?program=${program.id}`)}">${program.title}</a>`
  )).join("");
  const upgLinks = SITE.upg.map(([label, url]) => `<a href="${pathTo(url)}">${label}</a>`).join("");

  target.innerHTML = `
    <header class="site-header" id="siteHeader">
      <div class="header-inner">
        <a class="brand" href="${pathTo("index.html")}" aria-label="Inicio UPG FIME">
          <img src="${pathTo("assets/img/logo2.png")}" alt="Facultad de Ingenieria Mecanica y de Energia - UNAC">
        </a>
        <button class="nav-toggle" type="button" aria-label="Abrir menu" aria-controls="mainNav" aria-expanded="false"><span></span></button>
        <nav class="main-nav" id="mainNav" aria-label="Navegacion principal">
          <div class="nav-item">
            <a class="nav-link has-menu ${page === "upg" ? "is-active" : ""}" href="${pathTo("pages/upg/index.html")}">UPG FIME</a>
            <div class="dropdown-menu">${upgLinks}</div>
          </div>
          <div class="nav-item">
            <a class="nav-link has-menu ${page === "programas" ? "is-active" : ""}" href="${pathTo("pages/programas/index.html")}">Programas Academicos</a>
            <div class="dropdown-menu">${programLinks}</div>
          </div>
          <div class="nav-item"><a class="nav-link ${page === "flujo" ? "is-active" : ""}" href="${pathTo("pages/flujo-admision.html")}">Flujo de admision</a></div>
          <div class="nav-item"><a class="nav-link ${page === "matricula" ? "is-active" : ""}" href="${pathTo("pages/matricula.html")}">Matricula</a></div>
        </nav>
        <div class="header-actions">
          <a class="btn ${page === "admision" ? "btn-primary" : ""}" href="${pathTo("pages/admision/index.html")}">Admision</a>
          <a class="btn ${page === "contacto" ? "btn-primary" : ""}" href="${pathTo("pages/contacto.html")}">Contactanos</a>
        </div>
      </div>
    </header>
  `;
}

function renderFooter() {
  const target = document.querySelector("[data-component='footer']");
  if (!target) return;
  target.innerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <h3>UPG FIME UNAC</h3>
            <p>Unidad de Posgrado de la Facultad de Ingenieria Mecanica y de Energia. Informacion academica, admision y orientacion para postulantes.</p>
          </div>
          <div>
            <h4>Accesos</h4>
            <a href="${pathTo("pages/programas/index.html")}">Encuentra tu programa</a>
            <a href="${pathTo("pages/admision/journey.html")}">Journey del postulante</a>
            <a href="${pathTo("pages/admision/faq.html")}">Preguntas frecuentes</a>
          </div>
          <div>
            <h4>Contacto</h4>
            <p>Callao, Peru</p>
            <p>posgrado.fime@unac.edu.pe</p>
            <p>Atencion: lunes a viernes</p>
          </div>
        </div>
        <div class="footer-bottom">© <span id="year"></span> Universidad Nacional del Callao - UPG FIME. Proyecto web academico.</div>
      </div>
    </footer>
  `;
  document.getElementById("year").textContent = new Date().getFullYear();
}

function initHeader() {
  const header = document.getElementById("siteHeader");
  const toggle = document.querySelector(".nav-toggle");
  if (!header || !toggle) return;
  toggle.addEventListener("click", () => {
    const open = header.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

function initCarousel() {
  const slides = [...document.querySelectorAll(".hero-slide")];
  if (slides.length < 2) return;
  let index = 0;
  window.setInterval(() => {
    slides[index].classList.remove("is-active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("is-active");
  }, 5200);
}

function programCard(program) {
  return `
    <a class="card program-card" href="${pathTo(`pages/programas/detalle.html?program=${program.id}`)}">
      <img src="${pathTo(`assets/img/${program.image}`)}" alt="${program.title}">
      <div class="program-card-body">
        <div class="program-meta">
          <span class="tag">${program.modality}</span>
          <span class="tag">${program.duration}</span>
        </div>
        <h3>${program.title}</h3>
        <p>${program.summary}</p>
        <span class="button">Ver programa</span>
      </div>
    </a>
  `;
}

function renderProgramCards() {
  document.querySelectorAll("[data-program-cards]").forEach((target) => {
    const limit = Number(target.dataset.limit || SITE.programs.length);
    target.innerHTML = SITE.programs.slice(0, limit).map(programCard).join("");
  });
}

function selectedProgram() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("program") || "mantenimiento";
  return SITE.programs.find((program) => program.id === id) || SITE.programs[0];
}

function renderProgramDetail() {
  const target = document.querySelector("[data-program-detail]");
  if (!target) return;
  const program = selectedProgram();
  document.title = `${program.title} | UPG FIME UNAC`;
  document.querySelectorAll("[data-program-title]").forEach((node) => {
    node.textContent = program.title;
  });
  document.querySelectorAll("[data-program-summary]").forEach((node) => {
    node.textContent = program.summary;
  });
  document.querySelectorAll("[data-program-image]").forEach((node) => {
    node.setAttribute("src", pathTo(`assets/img/${program.image}`));
    node.setAttribute("alt", program.title);
  });

  target.innerHTML = `
    <div class="tabs" role="tablist">
      <button class="tab-button is-active" type="button" data-tab="programa">El programa</button>
      <button class="tab-button" type="button" data-tab="docentes">Plana docente</button>
      <button class="tab-button" type="button" data-tab="plan">Plan academico</button>
      <button class="tab-button" type="button" data-tab="postular">Como postular</button>
      <button class="tab-button" type="button" data-open-modal>Solicita informacion</button>
    </div>
    <section class="tab-panel is-active" id="programa">
      <div class="grid grid-2">
        <img src="${pathTo(`assets/img/${program.image}`)}" alt="${program.title}">
        <div>
          <p class="eyebrow">Programa activo</p>
          <h2 class="section-title">${program.title}</h2>
          <p>${program.summary}</p>
          <ul class="info-list">
            <li><strong>Inauguracion:</strong> ${program.start}</li>
            <li><strong>Duracion:</strong> ${program.duration}</li>
            <li><strong>Modalidad:</strong> ${program.modality}</li>
            <li><strong>Inversion:</strong> ${program.investment}</li>
            <li><strong>Dirigido a:</strong> ${program.audience}</li>
          </ul>
        </div>
      </div>
    </section>
    <section class="tab-panel" id="docentes">
      <div class="section-head">
        <div>
          <p class="eyebrow">Plana docente</p>
          <h2 class="section-title">Profesores del programa</h2>
        </div>
      </div>
      <div class="accordion">
        ${program.teachers.map((teacher, index) => accordionItem(`teacher-${index}`, teacher, "Docente con experiencia academica y profesional en gestion, investigacion aplicada y direccion de proyectos de ingenieria.")).join("")}
      </div>
    </section>
    <section class="tab-panel" id="plan">
      <div class="grid grid-2">
        <img src="${pathTo("assets/img/slide2.jpg")}" alt="Plan academico">
        <div>
          <p class="eyebrow">Plan academico</p>
          <h2 class="section-title">Cursos de la maestria</h2>
          <p>Los ciclos se presentan como base editable para que el equipo academico complete creditos, horas y sumillas oficiales.</p>
        </div>
      </div>
      <div class="accordion">
        ${program.levels.map((level, index) => accordionItem(`level-${index}`, `Nivel ${index + 1}: ${level}`, "Contenido referencial del ciclo academico, competencias esperadas, evaluaciones y entregables del modulo.")).join("")}
      </div>
    </section>
    <section class="tab-panel" id="postular">
      <div class="grid grid-2">
        <div>
          <p class="eyebrow">Informacion adicional</p>
          <h2 class="section-title">Requisitos de admision</h2>
          <p>El proceso se revisa aproximadamente en dos semanas, siempre que el postulante entregue los documentos solicitados por la Unidad de Posgrado.</p>
        </div>
        <div class="accordion">
          ${accordionItem("req", "Requisitos", "Grado academico de bachiller, documento de identidad, ficha de inscripcion y pago por derecho de admision.")}
          ${accordionItem("exo", "Exoneracion del examen de admision", "Pueden solicitar evaluacion especial los postulantes con alto rendimiento o convenios vigentes, segun normativa institucional.")}
          ${accordionItem("doc", "Documentos necesarios", "Copia de grado, certificados, CV documentado, fotografia y constancia de pago.")}
          ${accordionItem("cond", "Condiciones", "Los precios, fechas y condiciones estan sujetos a aprobacion oficial de la universidad.")}
        </div>
      </div>
    </section>
  `;
}

function accordionItem(id, title, body) {
  return `
    <div class="accordion-item">
      <button class="accordion-button" type="button" aria-expanded="false" aria-controls="${id}">${title}</button>
      <div class="accordion-panel" id="${id}">${body}</div>
    </div>
  `;
}

function initTabs() {
  document.addEventListener("click", (event) => {
    const button = event.target.closest(".tab-button[data-tab]");
    if (!button) return;
    const wrapper = button.closest("[data-program-detail]") || document;
    wrapper.querySelectorAll(".tab-button[data-tab]").forEach((node) => node.classList.remove("is-active"));
    wrapper.querySelectorAll(".tab-panel").forEach((node) => node.classList.remove("is-active"));
    button.classList.add("is-active");
    const panel = wrapper.querySelector(`#${button.dataset.tab}`);
    if (panel) panel.classList.add("is-active");
  });
}

function initAccordions() {
  document.addEventListener("click", (event) => {
    const button = event.target.closest(".accordion-button");
    if (!button) return;
    const panel = button.nextElementSibling;
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isOpen));
    if (panel) panel.classList.toggle("is-open", !isOpen);
  });
}

function initModal() {
  const modal = document.querySelector("[data-modal]");
  if (!modal) return;
  document.addEventListener("click", (event) => {
    if (event.target.closest("[data-open-modal]")) {
      modal.classList.add("is-open");
    }
    if (event.target.closest("[data-close-modal]") || event.target === modal) {
      modal.classList.remove("is-open");
    }
  });
}

function initForms() {
  document.addEventListener("submit", (event) => {
    const form = event.target.closest("[data-lead-form]");
    if (!form) return;
    event.preventDefault();
    const message = form.querySelector("[data-form-message]");
    if (message) {
      message.textContent = "Solicitud registrada en modo demostracion. Conecta este formulario a tu backend institucional cuando pases a produccion.";
      message.className = "notice";
    }
    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
  initHeader();
  initCarousel();
  renderProgramCards();
  renderProgramDetail();
  initTabs();
  initAccordions();
  initModal();
  initForms();
});
