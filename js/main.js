/* Centraliza aquí el número de WhatsApp del negocio (solo dígitos y código de país). */
const whatsappNumber = '573185887065';
const whatsappMessage = 'Hola, quiero pedir un detalle HJ&S. ¿Me ayudan a elegirlo?';
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

document.querySelectorAll('.wa-link').forEach(link => link.href = whatsappUrl);

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', isOpen);
  menuButton.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

/* Catálogo: cada entrada corresponde a una foto de la carpeta /images. */
const products = [
  ['arreglogirasol.jpg', 'Arreglo de girasoles', 'Un detalle luminoso para alegrar cualquier ocasión.'],
  ['ramogrande1.jpg', 'Ramo grande', 'Flores protagonistas para una sorpresa inolvidable.'],
  ['ramogrande2.jpg', 'Ramo grande especial', 'Una creación floral hecha para impresionar.'],
  ['ramocumple.jpg', 'Ramo de cumpleaños', 'La manera más bonita de decir: feliz vuelta al sol.'],
  ['ramocumple2.jpg', 'Cumpleaños especial', 'Color, alegría y un mensaje preparado para celebrar.'],
  ['rosascorazon.jpg', 'Corazón de rosas', 'Un mensaje de amor que no necesita explicación.'],
  ['coraznflores.jpg', 'Corazón floral', 'Flores y detalles para una ocasión muy especial.'],
  ['rosa.jpg', 'Rosa especial', 'Un gesto delicado que se queda en la memoria.'],
  ['tresgirasoles.jpg', 'Tres girasoles', 'Un pequeño rayo de sol para regalar alegría.'],
  ['girasolpequeño.jpg', 'Girasol pequeño', 'Una sorpresa sencilla, cálida y llena de luz.'],
  ['girasol grande.jpg', 'Girasol grande', 'Una pieza vibrante para iluminar el día de alguien.'],
  ['cajadecorada.jpg', 'Caja decorada', 'Un detalle personalizado listo para emocionar.'],
  ['cajadecorada2.jpg', 'Caja decorada especial', 'Una presentación que convierte el regalo en experiencia.'],
  ['cajamadre.jpg', 'Detalle para mamá', 'Gracias, amor y flores en una sola sorpresa.'],
  ['regalo.png', 'Regalo personalizado', 'Una idea única creada especialmente para esa persona.'],
  ['sixpack.jpeg', 'Six pack sorpresa', 'Un detalle original para celebrar a su manera.'],
  ['chocolatehombre.jpg', 'Chocolate especial', 'Un detalle pensado para él, con mucho estilo.'],
  ['osopolicia.jpg', 'Oso policía', 'Un personaje encantador para un regalo fuera de serie.'],
  ['botiquin1.jpg', 'Botiquín de amor', 'Un regalo creativo preparado para cuidar y sonreír.'],
  ['desayuno.jpg', 'Desayuno sorpresa', 'Empieza su día con una razón extra para sonreír.'],
  ['desayuno2.jpg', 'Desayuno especial', 'Buenos días convertidos en un recuerdo precioso.'],
  ['desayuno3.jpg', 'Desayuno personalizado', 'Sabores, flores y mensajes hechos a su medida.'],
  ['desayuno4.jpg', 'Desayuno floral', 'Una mañana bonita comienza con un detalle así.'],
  ['desayuno5.jpg', 'Desayuno premium', 'Una experiencia completa para celebrar desde temprano.'],
  ['felizcumple3.jpg', 'Feliz cumpleaños', 'Todo listo para celebrar su día como se merece.'],
  ['detalle1.webp', 'Detalle HJ&S', 'Una sorpresa preparada para crear un momento especial.'],
  ['flor1.jpg', 'Arreglo floral', 'Flores frescas combinadas con delicadeza.'],
  ['flor2.jpg', 'Arreglo floral especial', 'Un diseño natural hecho para sorprender.'],
  ['flor3.jpg', 'Flores para regalar', 'Un detalle elegante que habla desde el corazón.']
];

const productGrid = document.querySelector('.product-grid');
productGrid.innerHTML = products.map(([file, name, description], index) => {
  const image = `images/${encodeURI(file)}`;
  const offset = index % 3 === 1 ? ' offset' : '';
  return `<article class="product-card${offset} reveal">
    <button class="image-button" data-image="${image}" data-alt="${name}">
      <img src="${image}" alt="${name}" loading="lazy"><span>Ver detalle +</span>
    </button>
    <div class="product-info"><div><h3>${name}</h3><p>${description}</p></div>
      <a class="round-link wa-link" href="${whatsappUrl}" aria-label="Cotizar ${name}">↗</a>
    </div>
  </article>`;
}).join('');

const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(element => observer.observe(element));

const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('img');
document.querySelectorAll('.image-button').forEach(button => button.addEventListener('click', () => {
  lightboxImage.src = button.dataset.image;
  lightboxImage.alt = button.dataset.alt;
  lightbox.showModal();
}));
document.querySelector('.close-lightbox').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
