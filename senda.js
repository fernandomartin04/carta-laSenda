'use strict';

const menuPage = document.body.dataset.page === 'menu';
const localFile = location.protocol === 'file:';
const root = menuPage ? '../' : './';
const languages = ['es', 'en', 'fr'];
const links = {
  instagram: 'https://www.instagram.com/la.senda.bar/',
  tiktok: 'https://www.tiktok.com/@la.senda.bar',
  phone: 'tel:+34676739274',
  map: 'https://www.google.com/maps/dir/?api=1&destination=Plaza+Antonio+Martelo+11%2C+41008+Sevilla%2C+Espa%C3%B1a',
  reviews: 'https://www.google.com/maps/search/?api=1&query=La+Senda+Bar%2C+Plaza+Antonio+Martelo+11%2C+Sevilla'
};
const icons = {
  phone: '<path d="M7.7 3H4a1.6 1.6 0 0 0-1.6 1.8A19.2 19.2 0 0 0 19.2 21.6 1.6 1.6 0 0 0 21 20v-3.7l-4.8-2.1-2.1 2.2a15.4 15.4 0 0 1-6.5-6.5l2.2-2.1Z"/>',
  arrow: '<path d="M3 12h17m-7-7 7 7-7 7"/>',
  external: '<path d="M5 19 19 5M6 5h13v13"/>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
  globe: '<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  menu: '<path d="M2 6h20M2 12h20M2 18h20"/>',
  sections: '<path d="M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1"/>',
  empezar: '<path d="m3 21 4-4m10-10 4-4m-9 9 1-1"/><circle cx="9" cy="15" r="3.5"/><circle cx="15" cy="9" r="3.5"/>',
  panes: '<path d="M3 13a9 8 0 0 1 18 0v1H3zM3 18h18M6 14l5 4 5-4M9 6l1 3m4-3 1 3"/>',
  sierra: '<path d="M3 12 16 4q5 2 5 8v7H3zM3 12h18"/><circle cx="9" cy="15.5" r="1"/><path d="M16 16h.1M15 9h.1"/>',
  vitrina: '<path d="M2 12h20q-1 6-7 7H9q-6-1-7-7Zm3 0a3 3 0 0 1 3-5 4 4 0 0 1 8 0 3 3 0 0 1 3 5M9 20h6"/>',
  perol: '<path d="M5 11h14v6q0 3-3 3H8q-3 0-3-3zM2 12h3m14 0h3M4 8h16m-10 0V5h4v3"/>',
  bebidas: '<path d="M5 4h11v15q0 2-2 2H7q-2 0-2-2zM5 8h11m0 1h3a2 2 0 0 1 2 2v3q0 2-2 2h-3M9 12v5m3-5v5"/>',
  close: '<path d="M5 5l14 14m0-14L5 19"/>',
  more: '<path d="m9 5 7 7-7 7"/>',
  talk: '<path d="M21 11.6a9 9 0 0 1-13.2 8L3 21l1.4-4.8A9 9 0 1 1 21 11.6z"/><path d="M8 11.8h.1m3.9 0h.1m3.9 0h.1"/>',
  camera: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.1"/>',
  clock: '<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/>'
};

function icon(name) {
  return `<svg aria-hidden="true" class="icon ${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
}

const requested = new URLSearchParams(location.search).get('lang');
let lang = languages.includes(requested) ? requested : 'es';
const t = (...texts) => texts[languages.indexOf(lang)];
const translate = value => Array.isArray(value) ? t(...value) : value;
const price = item => item.price.toFixed(2).replace('.', lang === 'en' ? '.' : ',') + ' €';
const photo = name => root + 'img/' + name + '.webp';
const products = categories.flatMap(section => section.items);

function urlFor(menu, anchor = '') {
  const page = menu ? root + 'carta/' : root;
  return page + (localFile ? 'index.html' : '') + (lang === 'es' ? '' : '?lang=' + lang) + anchor;
}

function brand() {
  return `<a class="brand" href="${urlFor(false)}" aria-label="La Senda · ${t('Inicio','Home','Accueil')}">
    <img width="30" height="56" alt="" src="${root}img/senda.svg">
    <span>LA SENDA<small>BAR ABACERÍA</small></span></a>`;
}

function reserveButton() {
  return `<button type="button" class="btn reserve" data-open="book">
    ${icon('phone')}${t('Reservar', 'Book a table', 'Réserver')}</button>`;
}

function directions() {
  return `<a class="text-link" href="${links.map}">${icon('pin')}${t('Cómo llegar', 'Directions', 'Itinéraire')}</a>`;
}

function navigation() {
  return `<a href="${urlFor(menuPage ? false : true)}">${menuPage
    ? t('Inicio', 'Home', 'Accueil') : t('La carta', 'Menu', 'La carte')}</a>
    <a href="${menuPage ? urlFor(false, '#bar') : '#bar'}">${t('El bar', 'Our bar', 'Le bar')}</a>
    <a href="${menuPage ? urlFor(false, '#visita') : '#visita'}">${t('Horario y ubicación', 'Hours & location', 'Horaires et accès')}</a>`;
}

function header() {
  const language = t('Idioma', 'Language', 'Langue');
  return `<a class="skip" href="#main">${t('Saltar al contenido','Skip to content','Aller au contenu')}</a>
    <header><div class="wrap top">
      ${brand()}
      <nav class="desktop">${navigation()}</nav>
      <div class="tools">
        <label class="language">
          ${icon('globe')}${lang.toUpperCase()}${icon('down')}
          <select aria-label="${language}" id="language">
            ${['Español','English','Français'].map((name, i) =>
              `<option lang="${languages[i]}" value="${languages[i]}" ${lang === languages[i] ? 'selected' : ''}>${name}</option>`
            ).join('')}
          </select>
        </label>
        ${reserveButton()}
        <button type="button" class="hamburger" data-open="nav" aria-label="${t('Menú','Menu','Menu')}">${icon('menu')}</button>
      </div>
    </div></header>`;
}

function dishPhoto(item, view) {
  if (!item.photo) return '';
  if (item.photoPending) {
    if (view === 'row') return '';
    return `<small class="photo-pending">${t('Imagen pendiente', 'Photo coming soon', 'Photo à venir')}</small>`;
  }
  return view === 'detail'
    ? `<img class="detail" src="${photo(item.photo)}" alt="">`
    : `<img loading="lazy" src="${photo(item.photo)}" alt="">`;
}

function home() {
  const favorites = ['brioche', 'ensaladilla', 'papas', 'chicharron'].map(name =>
    products.find(item => item.photo === name));
  return `<main id="main">
    <section class="wrap hero">
      <div class="intro">
        <p class="eyebrow">Plaza Antonio Martelo, 11 · Sevilla</p>
        <h1>${t('Una cortada', 'A cold beer', 'Une bière')}<br>
          <em>${t('al sol.', 'in the sun.', 'au soleil.')}</em>
          <img class="sun" src="${root}img/sol.svg" alt="">
        </h1>
        <p class="lead">${t('Cerveza bien fría, tapas para compartir y toda la tarde por delante.',
          'A table in the square, tapas to share and the whole afternoon ahead.',
          'Des tapas à partager en terrasse et tout l’après-midi devant soi.')}</p>
        <div class="actions">
          <a class="btn primary" href="${urlFor(true)}">${t('Ver carta', 'View menu', 'Voir la carte')}${icon('arrow')}</a>
          ${directions()}
        </div>
      </div>
      <div class="arch">
        <img class="beer" src="${photo('cortada')}" width="836" height="966" fetchpriority="high"
          alt="${t('Una clienta sonríe con la carta de La Senda en la terraza', 'A guest smiling with the La Senda menu on the terrace', 'Une cliente souriante avec la carte de La Senda en terrasse')}">
        <img class="seal" src="${root}img/sello.svg" alt="">
      </div>
    </section>
    <div class="tiles"></div>
    <section class="wrap favorites">
      <div class="section-title">
        <h2>${t('Los favoritos <em>de la casa</em>', 'House <em>favourites</em>', 'Les favoris <em>de la maison</em>')}</h2>
        <a class="text-link" href="${urlFor(true)}">${t('Ver carta completa','Full menu','Toute la carte')}${icon('arrow')}</a>
      </div>
      <div class="dishes">${favorites.map(item => `<button class="dish" data-item="${products.indexOf(item)}">
        ${dishPhoto(item, 'favorite')}
        <span>${translate(item.name)}</span><strong>${price(item)}</strong>${icon('arrow')}
      </button>`).join('')}</div>
    </section>
    <section id="bar"><div class="wrap story">
      <div class="pictures">
        <img loading="lazy" width="946" height="1034" src="${photo('plaza')}" alt="${t('La plaza al mediodía','The square at midday','La place à midi')}">
        <img loading="lazy" width="706" height="728" src="${photo('fachada')}" alt="${t('La fachada al anochecer','La Senda at dusk','La Senda au crépuscule')}">
      </div>
      <div>
        <p class="eyebrow">${t('El bar', 'Our bar', 'Le bar')}</p>
        <h2>${t('La vida <em>en la plaza</em>', 'Life <em>in the square</em>', 'La vie <em>sur la place</em>')}</h2>
        <p>${t('Desde octubre de 2025 servimos cortadas en la plaza Antonio Martelo. Hay quien viene a por una, pide una ensaladilla y acaba echando la tarde con la mesa de al lado.',
          'We’ve been pouring cortadas, our small draught beers, on Plaza Antonio Martelo since October 2025. You pop in for one, order an ensaladilla and spend the afternoon chatting with the next table.',
          'Depuis octobre 2025, on sert des cortadas, nos petites bières pression, place Antonio Martelo. On passe pour un verre, on commande une ensaladilla et on finit par passer l’après-midi avec les voisins de table.')}</p>
        <p>${t('Si vienes el fin de semana, echa un ojo a la pizarra. Ahí apuntamos lo que hay fuera de carta.',
          'Here at the weekend? Check the chalkboard for our specials.',
          'Le week-end, jetez un œil à l’ardoise pour découvrir les suggestions du moment.')}</p>
        <a class="text-link" href="${links.instagram}">${icon('camera')}@la.senda.bar ${icon('external')}</a>
      </div>
    </div></section>
  </main>`;
}

function menu() {
  const hint = t('Toca un plato para consultar los alérgenos.', 'Tap a dish for allergen information.', 'Touchez un plat pour consulter les allergènes.');
  const jump = t('Ir a una sección', 'Jump to a section', 'Aller à une rubrique');
  return `<main id="main">
    <div class="menu-head wrap">
      <h1>${t('La carta', 'Menu', 'La carte')}</h1>
      <p>${hint}</p>
    </div>
    <div class="jump"><details class="menu-width" id="jump">
      <summary>${icon('sections')}${jump}${icon('down')}</summary>
      <nav aria-label="${jump}">
        ${categories.map(group => `<button type="button" data-section="${group.id}">
          ${icon(group.id)}<span>${translate(group.title)}</span>${icon('more')}
        </button>`).join('')}
      </nav>
    </details></div>
    <div class="menu-width catalog">
      ${categories.map(group => `<section id="${group.id}" tabindex="-1">
        <h2>${translate(group.title)}</h2>
        ${group.items.map(dishRow).join('')}
      </section>`).join('')}
    </div>
  </main>`;
}

function dishRow(item) {
  const extra = [translate(item.description), translate(item.portion)].filter(Boolean).join(' · ');
  const info = `<span class="item-info">${translate(item.name)}${extra ? `<small>${extra}</small>` : ''}</span>
    <strong>${price(item)}</strong>`;
  if (!item.notes) return `<div class="row drink">${info}</div>`;
  return `<button type="button" class="row" data-item="${products.indexOf(item)}">
    ${dishPhoto(item, 'row')}
    ${info}${icon('more')}</button>`;
}

function dishDetails(item) {
  return `${dishPhoto(item, 'detail')}
    <div class="inside">
      <h2 id="modal-title">${translate(item.name)}</h2>
      ${item.description ? `<p>${translate(item.description)}</p>` : ''}
      <p class="amount">${item.portion ? translate(item.portion) + ' · ' : ''}${price(item)}</p>
      <h3>${t('Alérgenos y otras menciones', 'Allergens and other information', 'Allergènes et autres mentions')}</h3>
      <ul class="mentions">${item.notes.map(note => `<li>${translate(notes[note])}</li>`).join('')}</ul>
      ${item.check ? `<p class="warning">${t('Información incompleta. Confirma los ingredientes y alérgenos con el equipo antes de pedir.',
        'Some information is missing. Please check ingredients and allergens with our team before ordering.',
        'Informations incomplètes. Vérifiez les ingrédients et allergènes auprès de l’équipe avant de commander.')}</p>` : ''}
    </div>`;
}

function booking() {
  const message = t('¡Buenas! Me gustaría reservar una mesa para ___ personas, el día ___ a las ___. ¿Tenéis disponibilidad?',
    'Hi! Could I book a table for ___ people on ___ at ___? Is there availability?',
    'Bonjour ! Avez-vous une table pour ___ personnes le ___ à ___ ?');
  const whatsapp = 'https://wa.me/34676739274?text=' + encodeURIComponent(message);
  return `<div class="inside">
    <h2 id="modal-title">${t('Reservar mesa', 'Book a table', 'Réserver une table')}</h2>
    <p>${t('Llámanos o escríbenos y te confirmamos si hay mesa.',
      'Call or message us and we’ll confirm availability.',
      'Appelez-nous ou écrivez-nous pour vérifier les disponibilités.')}</p>
    <div class="contacts">
      <a class="btn" href="${links.phone}">${icon('phone')}${t('Llamar', 'Call', 'Appeler')} · +34 676 73 92 74</a>
      <a href="${whatsapp}">${icon('talk')}WhatsApp ${icon('external')}</a>
      <a href="${links.instagram}">${icon('camera')}Instagram ${icon('external')}</a>
    </div>
  </div>`;
}

function footer() {
  return `<footer id="visita">
    <div class="wrap visit">
      <section>
        <h2>${t('Ven a vernos', 'Come visit us', 'Venez nous voir')}</h2>
        <p>Plaza Antonio Martelo, 11<br>41008 Sevilla</p>
        ${directions()}
      </section>
      <section>
        <h3>${icon('clock')}${t('Horario', 'Opening hours', 'Horaires')}</h3>
        <dl>
          <dt>${t('Lunes a jueves', 'Mon – Thu', 'Lun – Jeu')}</dt><dd>12:00 – 16:00<br>20:00 – 00:00</dd>
          <dt>${t('Viernes y sábado', 'Fri & Sat', 'Ven et Sam')}</dt><dd>12:00 – 01:00</dd>
          <dt>${t('Domingo', 'Sun', 'Dim')}</dt><dd>12:00 – 20:00</dd>
        </dl>
      </section>
      <section>
        <h3>${t('Reservas', 'Bookings', 'Réservations')}</h3>
        <a class="number" href="${links.phone}">+34 676 73 92 74</a>
        ${reserveButton()}
      </section>
    </div>
    <div class="wrap review">
      <span>${t('¿Qué tal se está en la plaza?', 'How was your visit?', 'Un bon moment en terrasse ?')}</span>
      <a class="text-link" href="${links.reviews}">${t('Leer o dejar una reseña en Google', 'Read or write a Google review', 'Lire ou laisser un avis sur Google')} ${icon('external')}</a>
    </div>
    <div class="wrap end">
      ${brand()}
      <a href="${links.instagram}">Instagram ${icon('external')}</a>
      <a href="${links.tiktok}">TikTok ${icon('external')}</a>
    </div>
  </footer>`;
}

function render() {
  document.documentElement.lang = lang;
  document.title = (menuPage ? t('Carta', 'Menu', 'Carte') + ' · ' : '') + 'La Senda · Bar Abacería · Sevilla';
  document.body.innerHTML = header() + (menuPage ? menu() : home()) + footer() +
    '<dialog aria-labelledby="modal-title"></dialog>';
  if (menuPage) setupSectionPicker();
}

function setupSectionPicker() {
  const picker = document.getElementById('jump');
  const list = picker.querySelector('nav');
  picker.addEventListener('toggle', () => {
    if (!picker.open) return;
    if (!list.contains(document.activeElement)) list.scrollTop = 0;
    if (list.getBoundingClientRect().bottom > window.innerHeight - 12) {
      picker.parentElement.scrollIntoView({block: 'start'});
    }
  });
  list.addEventListener('click', event => {
    const option = event.target.closest('[data-section]');
    if (!option) return;
    picker.open = false;
    const section = document.getElementById(option.dataset.section);
    section.focus({preventScroll: true});
    section.scrollIntoView();
  });
  picker.addEventListener('keydown', event => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    picker.open = true;
    const options = Array.from(list.children);
    const index = options.indexOf(event.target);
    const next = event.key === 'ArrowDown' ? index + 1 : Math.max(0, index) - 1;
    options.at(next % options.length).focus();
  });
}

function closePickerOutside(event) {
  const picker = document.querySelector('#jump[open]');
  if (picker && !picker.contains(event.target)) picker.open = false;
}
document.addEventListener('click', closePickerOutside);
document.addEventListener('focusin', closePickerOutside);
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const picker = document.querySelector('#jump[open]');
  if (!picker) return;
  picker.open = false;
  picker.querySelector('summary').focus({preventScroll: true});
});

function openPanel(content) {
  const panel = document.querySelector('dialog');
  panel.innerHTML = `<div class="panel">
    <button class="dismiss" aria-label="${t('Cerrar', 'Close', 'Fermer')}" autofocus>${icon('close')}</button>
    ${content}</div>`;
  panel.showModal();
  panel.scrollTop = 0;
}

document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-item], [data-open]');
  if (trigger) {
    if (trigger.dataset.open === 'book') {
      openPanel(booking());
    } else if (trigger.dataset.open === 'nav') {
      openPanel(`<div class="inside"><h2 id="modal-title">La Senda</h2><nav>${navigation()}</nav></div>`);
    } else {
      openPanel(dishDetails(products[trigger.dataset.item]));
    }
  } else if (event.target.matches('dialog') || event.target.closest('.dismiss, dialog nav a')) {
    document.querySelector('dialog').close();
  }
});

document.addEventListener('change', event => {
  const select = event.target;
  if (select.id === 'language') {
    const at = document.documentElement.scrollTop;
    lang = select.value;
    const url = new URL(location.href);
    url.searchParams.set('lang', lang);
    if (!localFile) history.replaceState(null, '', url);
    render();
    document.getElementById('language').focus({preventScroll: true});
    window.scrollTo(0, at);
  }
});

render();
if (location.hash) {
  document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
