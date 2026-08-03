/* ============================================================
   HJYS DETALLITOS — script.js
   Funcionalidades: cursor, loader, navbar, filtros, modal, reveal
   ============================================================ */

'use strict';

/* ── Loader ──────────────────────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
  }, 1500);
});

/* ── Custom Cursor (solo desktop) ──────────────────────────── */
const cursor    = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');

if (cursor && cursorRing && window.matchMedia('(hover: hover)').matches) {
  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
  });

  function animateCursorRing() {
    ringX += (mouseX - ringX) * 0.13;
    ringY += (mouseY - ringY) * 0.13;
    cursorRing.style.transform = `translate(${ringX - 18}px, ${ringY - 18}px)`;
    requestAnimationFrame(animateCursorRing);
  }
  animateCursorRing();

  const hoverTargets = document.querySelectorAll(
    'a, button, .cat-card, .product-card, .gallery-item, .tab-btn, .promo-card'
  );
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => cursorRing.classList.add('hovered'));
    el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovered'));
  });
}

/* ── Navbar ──────────────────────────────────────────────────── */
const navbar     = document.getElementById('navbar');
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

window.addEventListener('scroll', () => {
  if (!navbar) return;
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  // Cerrar al hacer click en link del menú móvil
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* ── Scroll Reveal ───────────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -48px 0px' });
revealEls.forEach(el => revealObs.observe(el));

/* ── Hero parallax suave ─────────────────────────────────────── */
const heroContent = document.querySelector('.hero-content');
window.addEventListener('scroll', () => {
  if (!heroContent || window.innerWidth < 768) return;
  const scrollY = window.pageYOffset;
  if (scrollY < window.innerHeight) {
    heroContent.style.transform = `translateY(${scrollY * 0.18}px)`;
  }
}, { passive: true });

/* ── Productos: datos ─────────────────────────────────────────── */
// Número de WhatsApp (solo dígitos, sin +)
const WA_NUMBER = '573185887065';

const PRODUCTS = [
  {
    id: 1,
    name: '🌹 Ramo de Cumpleaños',
    category: 'rosas',
    badge: 'Más pedido',
    badgeClass: '',
    price: 50000,
    image: 'p1',
    imageSrc: 'images/ramogrande1.jpg',
    desc: '24 rosas rojas premium con baby\'s breath y lazo satinado. Perfecto para expresar amor eterno en cualquier ocasión.',
    waMsg: 'Hola! Quiero el Ramo de Cumpleaños 🌹 (24 rosas rojas premium) — $50.000 COP'
  },
  {
    id: 2,
    name: '🥞 Desayuno Sorpresa Personalizado',
    category: 'desayunos',
    badge: 'Nuevo',
    badgeClass: 'gold',
    price: 70000,
    image: 'p9',
    imageSrc: 'images/desayuno5.jpg',
    desc: 'Desayuno completo y personalizado, con frutas, acompañamientos, jugo natural y tarjeta dedicatoria. Incluye decoración especial.',
    waMsg: 'Hola! Quiero el Desayuno Sorpresa Personalizado 🥞 — $70.000 COP'
  },
  {
    id: 3,
    name: '🌻 Girasol Grande',
    category: 'flores',
    badge: 'Nuevo',
    badgeClass: 'gold',
    price: 35000,
    image: 'p10',
    imageSrc: 'images/girasol grande.jpg',
    desc: 'Girasol de tallo largo, fresco y vibrante, presentado con follaje natural y papel kraft artesanal.',
    waMsg: 'Hola! Quiero el Girasol Grande 🌻 — $35.000 COP'
  },
  {
    id: 4,
    name: '💌 Caja "6 Razones para Amarte"',
    category: 'personalizados',
    badge: 'Nuevo',
    badgeClass: 'gold',
    price: 45000,
    image: 'p2',
    imageSrc: 'images/sixpack.jpeg',
    desc: 'Caja especial con 6 compartimentos, cada uno con un mensaje personalizado y un detalle sorpresa. ¡Única e irrepetible!',
    waMsg: 'Hola! Quiero la Caja "6 Razones para Amarte" 💌 — $45.000 COP'
  },
  {
    id: 5,
    name: '❤️ Corazón Grande Floral',
    category: 'flores',
    badge: 'Premium',
    badgeClass: 'dark',
    price: 75000,
    image: 'p3',
    imageSrc: 'images/coraznflores.jpg',
    desc: 'Arreglo floral en forma de corazón elaborado con rosas y flores mixtas de temporada. Un gesto de amor que impacta a primera vista.',
    waMsg: 'Hola! Quiero el Corazón Grande Floral ❤️ — $75.000 COP'
  },
  {
    id: 6,
    name: '🌻 Arreglo de Girasoles y Rosas',
    category: 'flores',
    badge: 'Especial',
    badgeClass: '',
    price: 75000,
    image: 'p4',
    imageSrc: 'images/arreglogirasol.jpg',
    desc: 'Combinación perfecta de girasoles y rosas en un arreglo exuberante. Alegría y amor en un solo regalo.',
    waMsg: 'Hola! Quiero el Arreglo de Girasoles y Rosas 🌻 — $75.000 COP'
  },
  {
    id: 7,
    name: '🎁 Caja Decorada Para Mamá',
    category: 'personalizados',
    badge: '',
    badgeClass: '',
    price: 75000,
    image: 'p5',
    imageSrc: 'images/cajamadre.jpg',
    desc: 'Caja decorada con detalles especiales para mamá: flores, chocolates, mensaje y más. Totalmente personalizable.',
    waMsg: 'Hola! Quiero la Caja Decorada Para Mamá 🎁 — $75.000 COP'
  },
  {
    id: 8,
    name: '🌹 Flor Especial',
    category: 'rosas',
    badge: 'Limitado',
    badgeClass: '',
    price: 35000,
    image: 'p6',
    imageSrc: 'images/rosascorazon.jpg',
    desc: 'Arreglo especial de rosas en forma de corazón, presentado en caja elegante con mensaje personalizado.',
    waMsg: 'Hola! Quiero la Flor Especial 🌹 — $35.000 COP'
  },
  {
    id: 9,
    name: '🧸 Peluche Policía',
    category: 'personalizados',
    badge: '',
    badgeClass: '',
    price: 25000,
    image: 'p7',
    imageSrc: 'images/osopolicia.jpg',
    desc: 'Adorable peluche temático policía, suave y de alta calidad. Ideal para acompañar cualquier regalo o sorpresa especial.',
    waMsg: 'Hola! Quiero el Peluche Policía 🧸 — $25.000 COP'
  },
  {
    id: 10,
    name: '❤️ Botiquín de Amor',
    category: 'personalizados',
    badge: '',
    badgeClass: '',
    price: 35000,
    image: 'p8',
    imageSrc: 'images/botiquin1.jpg',
    desc: 'Kit de amor en caja tipo botiquín: chocolates, notas, dulces y detalles que curan el corazón. Regalo original y creativo.',
    waMsg: 'Hola! Quiero el Botiquín de Amor ❤️ — $35.000 COP'
  },
  {
    id: 11,
    name: '🎓Regalo Graduacion',
    category: 'personalizados',
    badge: '',
    badgeClass: '',
    price: 35000,
    image: 'p8',
    imageSrc: 'images/cajadecorada.jpg',
    desc: 'Kit de amor en caja tipo botiquín: chocolates, notas, dulces y detalles que curan el corazón. Regalo original y creativo.',
    waMsg: 'Hola! Quiero el Regalo de Graduación 🎓 — $35.000 COP'
  }
];

/* ── Renderizar productos ─────────────────────────────────────── */
function buildProductCard(product) {
  const waLink = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(product.waMsg)}`;
  const badgeHTML = product.badge
    ? `<div class="product-badge ${product.badgeClass}">${product.badge}</div>`
    : '';

  return `
    <div class="product-card reveal" data-category="${product.category}" data-id="${product.id}">
      <div class="product-img-wrap">
        <div class="product-img-bg" style="background-image:url('${product.imageSrc}')"></div>
        ${badgeHTML}
        <button class="product-quick" aria-label="Ver producto">Ver producto</button>
      </div>
      <div class="product-body">
        <h3 class="product-name">${product.name}</h3>
        <p class="product-desc">${product.desc}</p>
        <div class="product-footer">
          <div class="product-price">
            $${product.price.toLocaleString('es-CO')}
            <span class="currency">COP</span>
          </div>
          <a href="${waLink}" target="_blank" rel="noopener" class="btn-wa" onclick="event.stopPropagation()">
            ${WA_SVG}
            Pedir
          </a>
        </div>
      </div>
    </div>`;
}

const WA_SVG = `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
</svg>`;

// Insertar tarjetas en el grid
const productsGrid = document.getElementById('productsGrid');
if (productsGrid) {
  productsGrid.innerHTML = PRODUCTS.map(buildProductCard).join('');

  // Re-observar nuevas tarjetas para reveal
  productsGrid.querySelectorAll('.reveal').forEach((el, i) => {
    el.classList.add(`reveal-d${(i % 4) + 1}`);
    revealObs.observe(el);
  });

  // Re-aplicar hover al cursor en nuevos elementos
  productsGrid.querySelectorAll('.product-card, .btn-wa').forEach(el => {
    el.addEventListener('mouseenter', () => cursorRing && cursorRing.classList.add('hovered'));
    el.addEventListener('mouseleave', () => cursorRing && cursorRing.classList.remove('hovered'));
  });
}

/* ── Filtro por tabs ─────────────────────────────────────────── */
const tabBtns = document.querySelectorAll('.tab-btn');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    const cards  = document.querySelectorAll('.product-card');

    cards.forEach(card => {
      const cat = card.dataset.category;
      const show = filter === 'todos' || cat === filter;

      if (show) {
        card.style.display = '';
        // Re-trigger reveal suave
        card.classList.remove('visible');
        void card.offsetWidth; // reflow
        card.classList.add('visible');
      } else {
        card.style.display = 'none';
      }
    });
  });
});

/* ── Filtro desde categorías ────────────────────────────────── */
document.querySelectorAll('.cat-filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const cat = btn.dataset.cat;
    // Hacer scroll a la sección de productos
    const prodSection = document.getElementById('productos');
    if (prodSection) {
      prodSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    // Activar el tab correcto después de un pequeño delay
    setTimeout(() => {
      const matchTab = [...tabBtns].find(t => t.dataset.filter === cat);
      if (matchTab) matchTab.click();
    }, 600);
  });
});

/* ── Modal de producto ───────────────────────────────────────── */
const modalOverlay = document.getElementById('modalOverlay');
const modalImg     = document.getElementById('modalImg');
const modalCat     = document.getElementById('modalCat');
const modalName    = document.getElementById('modalName');
const modalDesc    = document.getElementById('modalDesc');
const modalPrice   = document.getElementById('modalPrice');
const modalWaBtn   = document.getElementById('modalWaBtn');

function openModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product || !modalOverlay) return;

  modalImg.style.backgroundImage  = `url('${product.imageSrc}')`;
  modalCat.textContent             = product.category.charAt(0).toUpperCase() + product.category.slice(1);
  modalName.textContent            = product.name;
  modalDesc.textContent            = product.desc;
  modalPrice.innerHTML             = `$${product.price.toLocaleString('es-CO')}<small>COP</small>`;
  modalWaBtn.href                  = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(product.waMsg)}`;

  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  if (!modalOverlay) return;
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

// Delegación de clicks en tarjetas de producto
document.addEventListener('click', e => {
  const card = e.target.closest('.product-card');
  // Si el click fue en el botón "Pedir" de WA, no abrir modal
  if (e.target.closest('.btn-wa')) return;
  if (card) {
    const id = parseInt(card.dataset.id, 10);
    openModal(id);
    return;
  }
  // Cerrar si click fuera del modal
  if (e.target === modalOverlay) {
    closeModal();
  }
});

// Botón cerrar
document.querySelectorAll('.btn-close-modal, .modal-close-x').forEach(btn => {
  btn.addEventListener('click', closeModal);
});

// Cerrar con Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

/* ── Smooth nav links ────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
