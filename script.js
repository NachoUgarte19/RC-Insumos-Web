/* =========================================
   RC Insumos — script.js
   ========================================= */

// -------------------------------------------------------
// 1. SMOOTH SCROLL para enlaces internos (#sección)
// -------------------------------------------------------
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80, // compensa la navbar fija
        behavior: "smooth",
      });
    }
  });
});

// -------------------------------------------------------
// 2. SCROLL — navbar + nav activo + parallax hero
//    CORRECCIÓN: se unificaron los dos listeners de scroll en uno solo.
// -------------------------------------------------------
window.addEventListener("scroll", () => {
  const navbar   = document.querySelector(".navbar");
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  const parallax = document.querySelector(".hero-parallax");

  // Efecto de navbar al hacer scroll
  navbar.classList.toggle("scrolled", window.scrollY > 50);

  // Parallax suave del fondo del hero
  if (parallax) {
    parallax.style.transform = `translateY(${window.pageYOffset * 0.3}px)`;
  }

  // Resalta el link del nav correspondiente a la sección visible
  let current = "";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 100) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

// -------------------------------------------------------
// 3. ANIMACIONES AL HACER SCROLL (Intersection Observer)
// -------------------------------------------------------
const animateObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animated");
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
);

document.querySelectorAll(".animate-on-scroll").forEach((el) => {
  animateObserver.observe(el);
});

// -------------------------------------------------------
// 4. CONTADOR ANIMADO DE ESTADÍSTICAS
// -------------------------------------------------------
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.querySelectorAll(".stat-number").forEach((counter) => {
        const target    = parseInt(counter.getAttribute("data-target"), 10);
        const duration  = 2000;
        const increment = target / (duration / 16);
        let current     = 0;

        const updateCounter = () => {
          current += increment;
          if (current < target) {
            counter.textContent = Math.floor(current).toLocaleString("es-AR");
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target.toLocaleString("es-AR");
          }
        };

        updateCounter();
      });

      counterObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.5 }
);

const statsSection = document.querySelector(".stats-section");
if (statsSection) counterObserver.observe(statsSection);

// -------------------------------------------------------
// 5. VER MÁS / VER MENOS PRODUCTOS
//    CORRECCIÓN: se usa una variable de estado booleano en lugar de leer
//    el display actual en cada llamada, evitando inconsistencias.
// -------------------------------------------------------
let productosVisibles = false;

function toggleProductos() {
  const productos = document.querySelectorAll(".producto-adicional");
  const btn       = document.getElementById("verMasBtn");

  productosVisibles = !productosVisibles;

  productos.forEach((producto) => {
    producto.style.display = productosVisibles ? "block" : "none";

    // CORRECCIÓN: re-observar los nuevos elementos para que disparen la animación
    if (productosVisibles) {
      producto.classList.remove("animated");
      animateObserver.observe(producto.querySelector(".card") || producto);
    }
  });

  btn.innerHTML = productosVisibles
    ? '<i class="fas fa-chevron-up me-2" aria-hidden="true"></i>Ver menos productos'
    : '<i class="fas fa-chevron-down me-2" aria-hidden="true"></i>Ver más productos';
}

// -------------------------------------------------------
// 6. MODAL DE ZOOM PARA IMÁGENES
// -------------------------------------------------------
function openZoom(imageSrc, imageAlt) {
  const modal      = document.getElementById("zoomModal");
  const zoomImage  = document.getElementById("zoomImage");
  const zoomAltEl  = document.getElementById("zoomAlt");

  zoomImage.src           = imageSrc;
  zoomImage.alt           = imageAlt;
  zoomAltEl.textContent   = imageAlt;
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeZoom(event) {
  const modal = document.getElementById("zoomModal");
  // Cierra si se llamó sin evento (botón ×) o si el click fue en el fondo del modal
  if (!event || event.target === modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "auto";
  }
}

// Cierre con tecla Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const modal = document.getElementById("zoomModal");
    if (modal.classList.contains("active")) {
      modal.classList.remove("active");
      document.body.style.overflow = "auto";
    }
  }
});

// -------------------------------------------------------
// 7. INICIALIZACIÓN AL CARGAR EL DOM
//    CORRECCIÓN: ScrollSpy se inicializa UNA SOLA VEZ aquí.
//    Se eliminó el atributo data-bs-spy del <body> en el HTML
//    para evitar la doble instancia.
// -------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {

  // ScrollSpy manual (única instancia)
  if (window.bootstrap && window.bootstrap.ScrollSpy) {
    new bootstrap.ScrollSpy(document.body, {
      target: "#navbarNav",
      offset: 110,
    });
  }

  // Autoplay del carrusel de testimonios
  const testimonialEl = document.getElementById("testimonialCarousel");
  if (testimonialEl && window.bootstrap && window.bootstrap.Carousel) {
    new bootstrap.Carousel(testimonialEl, { interval: 5000, wrap: true });
  }

  // Ícono inicial del botón "Ver más"
  const verMasBtn = document.getElementById("verMasBtn");
  if (verMasBtn) {
    verMasBtn.innerHTML =
      '<i class="fas fa-chevron-down me-2" aria-hidden="true"></i>Ver más productos';
  }
});