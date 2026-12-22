const WA_NUMBER = "526675415087";

const PERFUMES = [
  {
    id: "devos",
    brand: "L'BEL",
    name: "Devos Magnetic Seduction",
    size: "100 ml · Familia maderosa · Concentración alta",
    oldPrice: "$950",
    price: "$460",
    desc: "Notas maderosas de ciprés combinadas con sensuales acordes cítricos de bergamota.",
    bottle: "assets/perfumes/devos_bottle.jpg",
    infoImg: "assets/perfumes/devos_info.jpg",
    dupeImg: "assets/perfumes/devos_dupe.jpg"
  },
  {
    id: "bleu_glacial",
    brand: "L'BEL",
    name: "Bleu Glacial",
    size: "100 ml · Alta concentración",
    oldPrice: "$900",
    price: "$450",
    desc: "Fragancia fresca y de larga duración con menta helada y pino de Siberia.",
    bottle: "assets/perfumes/bleu_glacial_bottle.jpg",
    infoImg: "assets/perfumes/bleu_glacial_info.jpg",
    dupeImg: "assets/perfumes/bleu_glacial_dupe.jpg"
  },
  {
    id: "kromo_black",
    brand: "Ésika",
    name: "Kromo Black",
    size: "90 ml · Muy alta concentración",
    oldPrice: "$900",
    price: "$450",
    desc: "Aroma oriental especiado con acordes minerales, especias y madera de Guaiac.",
    bottle: "assets/perfumes/kromo_black_bottle.jpg",
    infoImg: "assets/perfumes/kromo_black_info.jpg",
    dupeImg: "assets/perfumes/kromo_black_dupe.jpg"
  },
  {
    id: "uno",
    brand: "Ésika",
    name: "Uno",
    size: "90 ml · Muy alta concentración",
    oldPrice: "$900",
    price: "$450",
    desc: "Aroma herbal con frescas notas de gin-tonic y aceite de Davana.",
    bottle: "assets/perfumes/uno_bottle.jpg",
    infoImg: "assets/perfumes/uno_info.jpg",
    dupeImg: "assets/perfumes/uno_dupe.jpg"
  },
  {
    id: "live_adventure",
    brand: "L'BEL",
    name: "Live Adventure",
    size: "100 ml · Muy alta concentración",
    oldPrice: "$800",
    price: "$400",
    desc: "Nuez moscada y acordes frutales con gran frescura e intensidad.",
    bottle: "assets/perfumes/live_adventure_bottle.jpg",
    infoImg: "assets/perfumes/live_adventure_info.jpg",
    dupeImg: "assets/perfumes/live_adventure_dupe.jpg"
  },
  {
    id: "bleu_intense",
    brand: "L'BEL",
    name: "Bleu Intense",
    size: "100 ml · Fresco herbal",
    oldPrice: "$850",
    price: "$400",
    desc: "Aroma herbal con Tecnología Living Sea Shore, cardamomo y anís estrella.",
    bottle: "assets/perfumes/bleu_intense_bottle.jpg",
    infoImg: "assets/perfumes/bleu_intense_info.jpg",
    dupeImg: "assets/perfumes/bleu_intense_dupe.jpg"
  },
  {
    id: "magnat",
    brand: "Ésika",
    name: "Magnat",
    size: "90 ml · Muy alta concentración",
    oldPrice: "$900",
    price: "$450",
    desc: "Aroma maderoso con exclusivas notas de cuero italiano y ciprés.",
    bottle: "assets/perfumes/magnat_bottle.jpg",
    infoImg: "assets/perfumes/magnat_info.jpg",
    dupeImg: "assets/perfumes/magnat_dupe.jpg"
  },
  {
    id: "empire",
    brand: "L'BEL",
    name: "Empire",
    size: "Herbal aromático · Muy alta concentración",
    oldPrice: "",
    price: "$450",
    desc: "Frescos acordes cítricos de bergamota con musgo de roble y cuero.",
    bottle: "assets/perfumes/empire_bottle.jpg",
    infoImg: "assets/perfumes/empire_info.jpg",
    dupeImg: "assets/perfumes/empire_dupe.jpg"
  }
];

const IMPRESIONES_GALLERY = [
  { src: "assets/impresiones/lona_jtexpress.jpg", title: "Lona en estructura — J&T Express", cat: "lonas" },
  { src: "assets/impresiones/lona_xportgym.jpg", title: "Lona en fachada — Xport Gym", cat: "lonas" },
  { src: "assets/impresiones/lona_tamales.jpg", title: "Lona exterior para toldo — Tamales El Gordo", cat: "lonas" },
  { src: "assets/impresiones/lonas_floreria.jpg", title: "Lonas con ojillos — Florería Flor de Lis", cat: "lonas" },
  { src: "assets/impresiones/lona_navidad.jpg", title: "Lona de fondo navideña", cat: "lonas" },
  { src: "assets/impresiones/arana_danoninos.jpg", title: "Araña publicitaria — Danoninos", cat: "aranas" },
  { src: "assets/impresiones/aranas_varias.jpg", title: "Arañas publicitarias — Varios diseños", cat: "aranas" },
  { src: "assets/impresiones/arana_secret.jpg", title: "Araña publicitaria — Secret Store", cat: "aranas" },
  { src: "assets/impresiones/arana_beauty.jpg", title: "Araña publicitaria — Beauty Studio", cat: "aranas" },
  { src: "assets/impresiones/arana_myaglow.jpg", title: "Araña publicitaria — Mya Glow", cat: "aranas" },
  { src: "assets/impresiones/coroplas_jack.jpg", title: "Figuras grandes en coroplas — Jack y Cascanueces", cat: "coroplas" },
  { src: "assets/impresiones/coroplas_cascanueces.jpg", title: "Vinil en coroplas — Cascanueces", cat: "coroplas" },
  { src: "assets/impresiones/coroplas_nopal.jpg", title: "Figuras en coroplas — Nopal y monito", cat: "coroplas" },
  { src: "assets/impresiones/vinil_acctrendy.jpg", title: "Vinil en exhibidor — AccTrendy", cat: "coroplas" },
  { src: "assets/impresiones/caballete_trajes.jpg", title: "Caballete / silueta — Renta de trajes", cat: "caballetes" },
  { src: "assets/impresiones/caballete_uniformes.jpg", title: "Caballete con base — Uniformes escolares", cat: "caballetes" },
  { src: "assets/impresiones/microperforado_barber.jpg", title: "Microperforado en ventanal — New Style", cat: "microperforado" },
  { src: "assets/impresiones/tarjetas_carwash.jpg", title: "Tarjetas de presentación y lealtad", cat: "tarjetas" }
];

const MOMENTS_GALLERY = [
  { src: "assets/moments/charola_gomitas.jpg", title: "Charola candy / de gomitas", cat: "charolas" },
  { src: "assets/moments/hw_padre.jpg", title: "Hot Wheels personalizado — Día del Padre", cat: "hotwheels" },
  { src: "assets/moments/hw_cumple.jpg", title: "Hot Wheels personalizado — Cumpleaños", cat: "hotwheels" },
  { src: "assets/moments/hw_pareja.jpg", title: "Hot Wheels personalizado — Pareja", cat: "hotwheels" },
  { src: "assets/moments/vasos_colores.jpg", title: "Vasos en variedad de colores", cat: "eventos" },
  { src: "assets/moments/pastel_toppers.jpg", title: "Decoraciones personalizadas para pastel", cat: "eventos" },
  { src: "assets/moments/lona_cumple18.jpg", title: "Lona collage de cumpleaños + stickers", cat: "eventos" },
  { src: "assets/moments/bolsa_dulces_1.jpg", title: "Bolsa de dulces individual", cat: "bolsas" },
  { src: "assets/moments/bolsa_dulces_2.jpg", title: "Bolsa de dulces para fiesta", cat: "bolsas" },
  { src: "assets/moments/bolsas_dulces_lote.jpg", title: "Bolsas de dulces por pedido", cat: "bolsas" },
  { src: "assets/moments/bolsas_dulces_duo.jpg", title: "Dúo de bolsas de dulces", cat: "bolsas" },
  { src: "assets/moments/bolsas_dulces_duo2.jpg", title: "Bolsas de dulces personalizadas", cat: "bolsas" },
  { src: "assets/moments/portaplatos_merry.jpg", title: "Portaplatos Merry Christmas", cat: "mesa" },
  { src: "assets/moments/portaplatos_eduardito.jpg", title: "Portaplatos personalizado con nombre", cat: "mesa" },
  { src: "assets/moments/mantel_brunch.jpg", title: "Mantelito / tarjeta Christmas Brunch", cat: "mesa" },
  { src: "assets/moments/mantel_posada.jpg", title: "Mantelito / tarjeta Posada 2026", cat: "mesa" },
  { src: "assets/moments/etiquetas_navidad_1.jpg", title: "Etiquetas Merry Christmas con nombre", cat: "etiquetas" },
  { src: "assets/moments/etiquetas_navidad_2.jpg", title: "Etiquetas personalizadas navideñas", cat: "etiquetas" },
  { src: "assets/moments/etiquetas_welcome2027.jpg", title: "Tarjetas Welcome 2027", cat: "etiquetas" },
  { src: "assets/moments/etiquetas_osito.jpg", title: "Tarjetas Merry Christmas osito", cat: "etiquetas" },
  { src: "assets/moments/etiquetas_bienvenido2027.jpg", title: "Tarjetas Bienvenido 2027", cat: "etiquetas" },
  { src: "assets/moments/etiquetas_nombres_rosa.jpg", title: "Etiquetas navideñas rayadas con nombre", cat: "etiquetas" },
  { src: "assets/moments/stickers_recortados.jpg", title: "Stickers recortados personalizados", cat: "stickers" },
  { src: "assets/moments/stickers_duendes_1.jpg", title: "Planilla stickers de duendes", cat: "stickers" },
  { src: "assets/moments/stickers_duendes_2.jpg", title: "Stickers personalizados de duendes", cat: "stickers" },
  { src: "assets/moments/stickers_grinch.jpg", title: "Stickers duendes y Grinchmas", cat: "stickers" },
  { src: "assets/moments/stickers_navidad_planilla.jpg", title: "Planilla stickers navideños", cat: "stickers" },
  { src: "assets/moments/stickers_mini_2027.jpg", title: "Mini stickers Navidad y 2027", cat: "stickers" },
  { src: "assets/moments/stickers_circulares_1.jpg", title: "Stickers circulares Feliz Navidad 2026", cat: "stickers" },
  { src: "assets/moments/stickers_circulares_2.jpg", title: "Stickers circulares Cascanueces", cat: "stickers" },
  { src: "assets/moments/stickers_circulares_3.jpg", title: "Stickers circulares moño rojo", cat: "stickers" },
  { src: "assets/moments/stickers_circulares_4.jpg", title: "Stickers circulares con nombre", cat: "stickers" },
  { src: "assets/moments/stickers_circulares_5.jpg", title: "Stickers circulares Santa Claus", cat: "stickers" },
  { src: "assets/moments/stickers_circulares_6.jpg", title: "Stickers Merry Christmas con nombres", cat: "stickers" },
  { src: "assets/moments/stickers_santa_verde.jpg", title: "Stickers Santa verde y dorado 2026", cat: "stickers" },
  { src: "assets/moments/stickers_happy_new_year.jpg", title: "Stickers Happy New Year", cat: "stickers" }
];

// Navegación entre vistas
function switchView(viewName) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-link[data-view]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.view === viewName);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-view]");
  if (trigger) {
    e.preventDefault();
    switchView(trigger.dataset.view);
  }
  const closeBtn = e.target.closest("[data-close]");
  if (closeBtn) {
    closeModal(closeBtn.dataset.close);
  }
});

// Accesibilidad Enter/Space en tarjetas de división
document.querySelectorAll(".division-card").forEach(card => {
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      switchView(card.dataset.view);
    }
  });
});

// Render galerías con filtros
function renderGallery(containerId, items, filter = "todos") {
  const grid = document.getElementById(containerId);
  if (!grid) return;
  const filtered = filter === "todos" ? items : items.filter(i => i.cat === filter);
  grid.innerHTML = filtered.map(item => `
    <figure class="gallery-card" onclick="openLightbox('${item.src}', '${item.title.replace(/'/g, "\'")}')">
      <img src="${item.src}" alt="${item.title}" loading="lazy" />
      <figcaption class="g-cap">${item.title}</figcaption>
    </figure>
  `).join("");
}

function setupFilterBar(barId, containerId, items) {
  const bar = document.getElementById(barId);
  if (!bar) return;
  bar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    bar.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderGallery(containerId, items, btn.dataset.cat);
  });
}

// Render catálogo limpio de perfumes
function renderPerfumes() {
  const grid = document.getElementById("perfumes-grid");
  if (!grid) return;
  grid.innerHTML = PERFUMES.map(p => `
    <article class="perfume-card" onclick="openPerfume('${p.id}')">
      <div class="perfume-stage">
        <img src="${p.bottle}" alt="${p.name}" loading="lazy" />
      </div>
      <span class="perfume-brand">${p.brand}</span>
      <h3 class="perfume-name">${p.name}</h3>
      <div class="perfume-prices">
        ${p.oldPrice ? `<span class="old">${p.oldPrice}</span>` : ""}
        <span class="now">${p.price}</span>
      </div>
      <span class="perfume-tap">Ver detalles y dupes →</span>
    </article>
  `).join("");
}

// Modal Perfume
let currentPerfume = null;
function openPerfume(id) {
  const p = PERFUMES.find(x => x.id === id);
  if (!p) return;
  currentPerfume = p;

  document.getElementById("pmBrand").textContent = p.brand;
  document.getElementById("pmTitle").textContent = p.name;
  document.getElementById("pmOldPrice").textContent = p.oldPrice || "";
  document.getElementById("pmPrice").textContent = p.price;
  document.getElementById("pmMeta").textContent = p.size;
  document.getElementById("pmDesc").textContent = p.desc;
  document.getElementById("pmImage").src = p.infoImg;
  document.getElementById("pmImage").alt = `Ficha ${p.name}`;

  const msg = encodeURIComponent(`Hola DayFer, me interesa el perfume ${p.name} (${p.price}). ¿Sigue disponible?`);
  document.getElementById("pmWaBtn").href = `https://wa.me/${WA_NUMBER}?text=${msg}`;

  document.querySelectorAll(".pm-tab").forEach(t => t.classList.toggle("active", t.dataset.tab === "info"));
  openModal("perfumeModal");
}

document.querySelectorAll(".pm-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    if (!currentPerfume) return;
    document.querySelectorAll(".pm-tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById("pmImage").src = tab.dataset.tab === "info" ? currentPerfume.infoImg : currentPerfume.dupeImg;
  });
});

// Lightbox
function openLightbox(src, caption) {
  document.getElementById("lbImage").src = src;
  document.getElementById("lbImage").alt = caption;
  document.getElementById("lbCaption").textContent = caption;
  const msg = encodeURIComponent(`Hola DayFer, quiero cotizar algo similar a: ${caption}.`);
  document.getElementById("lbWaBtn").href = `https://wa.me/${WA_NUMBER}?text=${msg}`;
  openModal("lightboxModal");
}

function openModal(id) {
  const m = document.getElementById(id);
  if (!m) return;
  m.classList.add("open");
  m.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  const m = document.getElementById(id);
  if (!m) return;
  m.classList.remove("open");
  m.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal("perfumeModal");
    closeModal("lightboxModal");
  }
});

// Inicializar
renderGallery("gallery-impresiones", IMPRESIONES_GALLERY);
setupFilterBar("filter-impresiones", "gallery-impresiones", IMPRESIONES_GALLERY);
renderGallery("gallery-moments", MOMENTS_GALLERY);
setupFilterBar("filter-moments", "gallery-moments", MOMENTS_GALLERY);
renderPerfumes();
