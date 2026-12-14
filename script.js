/* ==========================================================================
   ZURICROWN HAIR — INTERACTIVE STOREFRONT SCRIPT
   Beginner Tip: Update WHATSAPP_NUMBER and WIGS below to customize your shop!
   ========================================================================== */

// 1. STORE CONFIGURATION
// Enter your WhatsApp number in international format WITHOUT the "+" sign.
// Example for Nigeria (0803 123 4567): "2348031234567"
const WHATSAPP_NUMBER = '2348000000000';

// 2. WIG PRODUCT CATALOG (Prices in Nigerian Naira ₦)
const WIGS = [
  {
    id: 'eko-bone-straight',
    name: 'Eko Royal Bone Straight',
    category: 'straight',
    categoryLabel: 'Bone Straight',
    tag: 'Best Seller',
    image: 'assets/images/wig-bone-straight.jpg',
    specs: '13x4 HD Frontal • 200% Density • Vietnamese Raw',
    description:
      'Ultra-silky, single-donor Vietnamese bone straight hair with mirror-like luster. Pre-plucked hairline, lightly bleached knots, and glueless elastic band.',
    lengths: [
      { label: '18"', price: 185000 },
      { label: '22"', price: 215000 },
      { label: '26"', price: 255000 },
      { label: '30"', price: 295000 }
    ],
    defaultLengthIndex: 2
  },
  {
    id: 'lagos-honey-wave',
    name: 'Lagos Honey Piano Wave',
    category: 'wave',
    categoryLabel: 'Body Wave',
    tag: 'Luxury Pick',
    image: 'assets/images/wig-honey-blonde.jpg',
    specs: '13x4 HD Frontal • 180% Density • Custom Colour',
    description:
      'Dimensional chocolate-to-honey-blonde highlights melted seamlessly from natural dark roots. Soft bouncy S-waves that hold curls effortlessly.',
    lengths: [
      { label: '18"', price: 195000 },
      { label: '22"', price: 225000 },
      { label: '24"', price: 248000 },
      { label: '28"', price: 285000 }
    ],
    defaultLengthIndex: 2
  },
  {
    id: 'lekki-deep-curly',
    name: 'Lekki Deep Water Wave',
    category: 'curly',
    categoryLabel: 'Deep Curly',
    tag: 'Fan Favorite',
    image: 'assets/images/wig-deep-wave.jpg',
    specs: '13x4 HD Frontal • 200% Density • Virgin Hair',
    description:
      'Lush, defined water-wave curls that stay bouncy wet or dry. Minimal tangling and full volume from crown to ends—made for Lagos humidity.',
    lengths: [
      { label: '16"', price: 155000 },
      { label: '20"', price: 185000 },
      { label: '22"', price: 205000 },
      { label: '26"', price: 240000 }
    ],
    defaultLengthIndex: 2
  },
  {
    id: 'ikoyi-blunt-bob',
    name: 'Ikoyi Glass Blunt Bob',
    category: 'bob',
    categoryLabel: 'Bobs & Pixie',
    tag: 'Glueless Ready',
    image: 'assets/images/wig-blunt-bob.jpg',
    specs: '5x5 HD Closure • 180% Density • Super Double Drawn',
    description:
      'Razor-sharp, boss-chic blunt cut bob with glass-like shine. Slip on in 30 seconds with zero glue required—perfect for boardrooms and brunch.',
    lengths: [
      { label: '10"', price: 118000 },
      { label: '12"', price: 132000 },
      { label: '14"', price: 148000 }
    ],
    defaultLengthIndex: 1
  },
  {
    id: 'abuja-pixie-curl',
    name: 'Abuja Tapered Pixie Curls',
    category: 'bob',
    categoryLabel: 'Bobs & Pixie',
    tag: 'New Arrival',
    image: 'assets/images/wig-pixie-curl.jpg',
    specs: '4x4 HD Closure • 150% Density • Lightweight Cap',
    description:
      'Playful, face-framing tapered curls cut and styled by our Lagos master stylists. Breathable, featherlight, and ready to wear out of the box.',
    lengths: [
      { label: '8"', price: 95000 },
      { label: '10"', price: 108000 },
      { label: '12"', price: 122000 }
    ],
    defaultLengthIndex: 1
  },
  {
    id: 'victoria-raw-straight',
    name: 'Victoria Raw Silk Frontal',
    category: 'straight',
    categoryLabel: 'Bone Straight',
    tag: 'Signature Unit',
    image: 'assets/images/about-crown.jpg',
    specs: '13x6 HD Frontal • 220% Density • Raw Donor Hair',
    description:
      'Our fullest red-carpet straight unit with deep 13x6 parting freedom and ultra-thick ends. Can be curled, flat-ironed, or dyed up to blonde.',
    lengths: [
      { label: '22"', price: 235000 },
      { label: '26"', price: 270000 },
      { label: '30"', price: 315000 }
    ],
    defaultLengthIndex: 1
  }
];

// ==========================================================================
// HELPER FUNCTIONS
// ==========================================================================

/**
 * Formats a number into Nigerian Naira currency (e.g. ₦185,000)
 */
function formatNaira(amount) {
  return '\u20A6' + new Intl.NumberFormat('en-NG').format(amount);
}

/**
 * Builds a clean WhatsApp click-to-chat URL with an encoded order message
 */
function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// ==========================================================================
// DOM ELEMENTS & STATE
// ==========================================================================
const productGrid = document.getElementById('productGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const sortSelect = document.getElementById('sortSelect');
const siteHeader = document.getElementById('siteHeader');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileDrawer = document.getElementById('mobileDrawer');

// Modal elements
const productModal = document.getElementById('productModal');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalImage = document.getElementById('modalImage');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalPrice = document.getElementById('modalPrice');
const modalDescription = document.getElementById('modalDescription');
const modalSpecs = document.getElementById('modalSpecs');
const modalLengthSelect = document.getElementById('modalLengthSelect');
const modalLaceSelect = document.getElementById('modalLaceSelect');
const modalWhatsappBtn = document.getElementById('modalWhatsappBtn');

let activeFilter = 'all';
let activeSort = 'featured';
let activeModalWig = null;

// ==========================================================================
// RENDER PRODUCT GALLERY
// ==========================================================================
function getFilteredAndSortedWigs() {
  const filtered =
    activeFilter === 'all'
      ? [...WIGS]
      : WIGS.filter((wig) => wig.category === activeFilter);

  if (activeSort === 'price-asc') {
    filtered.sort(
      (a, b) =>
        a.lengths[a.defaultLengthIndex].price -
        b.lengths[b.defaultLengthIndex].price
    );
  } else if (activeSort === 'price-desc') {
    filtered.sort(
      (a, b) =>
        b.lengths[b.defaultLengthIndex].price -
        a.lengths[a.defaultLengthIndex].price
    );
  }

  return filtered;
}

function renderProducts() {
  if (!productGrid) return;

  const wigsToShow = getFilteredAndSortedWigs();
  productGrid.innerHTML = '';

  wigsToShow.forEach((wig) => {
    const defaultLength = wig.lengths[wig.defaultLengthIndex];

    const card = document.createElement('article');
    card.className = 'product-card';

    const lengthOptionsHtml = wig.lengths
      .map(
        (len, index) =>
          `<option value="${index}" ${
            index === wig.defaultLengthIndex ? 'selected' : ''
          }>${len.label} — ${formatNaira(len.price)}</option>`
      )
      .join('');

    const initialWaMessage = `Hello ZuriCrown Hair! I would like to order the *${wig.name}* (${defaultLength.label}) priced at ${formatNaira(defaultLength.price)}.`;

    card.innerHTML = `
      <div class="product-media">
        <img src="${wig.image}" alt="${wig.name} luxury wig" class="product-image" loading="lazy" />
        <span class="product-tag">${wig.tag}</span>
        <button type="button" class="product-quick-btn" data-wig-id="${wig.id}">
          Customize &amp; View
        </button>
      </div>
      <div class="product-body">
        <span class="product-meta">${wig.categoryLabel}</span>
        <h3 class="product-title">${wig.name}</h3>
        <p class="product-specs">${wig.specs}</p>

        <div class="product-length-row">
          <label class="product-length-label" for="len-${wig.id}">Length:</label>
          <select id="len-${wig.id}" class="product-length-select" aria-label="Select length for ${wig.name}">
            ${lengthOptionsHtml}
          </select>
        </div>

        <div class="product-footer">
          <div class="product-price-wrap">
            <span class="product-price" data-price-display>${formatNaira(defaultLength.price)}</span>
            <span class="product-lace-note">Ready to wear</span>
          </div>
          <a
            href="${buildWhatsAppUrl(initialWaMessage)}"
            class="btn btn-gold btn-sm"
            data-wa-order-btn
            target="_blank"
            rel="noopener noreferrer"
          >
            Order on WhatsApp
          </a>
        </div>
      </div>
    `;

    // Update price & WhatsApp link when user changes length on the card
    const lengthSelect = card.querySelector('.product-length-select');
    const priceDisplay = card.querySelector('[data-price-display]');
    const waOrderBtn = card.querySelector('[data-wa-order-btn]');

    lengthSelect.addEventListener('change', (e) => {
      const selectedOption = wig.lengths[Number(e.target.value)];
      priceDisplay.textContent = formatNaira(selectedOption.price);
      const updatedMessage = `Hello ZuriCrown Hair! I would like to order the *${wig.name}* (${selectedOption.label}) priced at ${formatNaira(selectedOption.price)}.`;
      waOrderBtn.href = buildWhatsAppUrl(updatedMessage);
    });

    // Open Quick-View Modal
    const quickBtn = card.querySelector('.product-quick-btn');
    quickBtn.addEventListener('click', () => openProductModal(wig, Number(lengthSelect.value)));

    productGrid.appendChild(card);
  });
}

// ==========================================================================
// QUICK-VIEW MODAL LOGIC
// ==========================================================================
function updateModalOrderDetails() {
  if (!activeModalWig) return;

  const selectedLength = activeModalWig.lengths[Number(modalLengthSelect.value)];
  const laceChoice = modalLaceSelect.value;
  const laceUpcharge = laceChoice.includes('15,000') ? 15000 : 0;
  const finalPrice = selectedLength.price + laceUpcharge;

  modalPrice.textContent = formatNaira(finalPrice);

  const waMessage =
    `Hello ZuriCrown Hair! I would like to order:\n` +
    `• Wig: *${activeModalWig.name}*\n` +
    `• Length: ${selectedLength.label}\n` +
    `• Lace: ${laceChoice}\n` +
    `• Total Price: ${formatNaira(finalPrice)}\n` +
    `Please confirm availability and delivery details.`;

  modalWhatsappBtn.href = buildWhatsAppUrl(waMessage);
}

function openProductModal(wig, lengthIndex = wig.defaultLengthIndex) {
  activeModalWig = wig;

  modalImage.src = wig.image;
  modalImage.alt = `${wig.name} luxury wig`;
  modalCategory.textContent = wig.categoryLabel;
  modalTitle.textContent = wig.name;
  modalDescription.textContent = wig.description;

  modalSpecs.innerHTML = wig.specs
    .split('•')
    .map((spec) => `<span class="spec-chip">${spec.trim()}</span>`)
    .join('');

  modalLengthSelect.innerHTML = wig.lengths
    .map(
      (len, index) =>
        `<option value="${index}" ${index === lengthIndex ? 'selected' : ''}>${len.label} (${formatNaira(len.price)})</option>`
    )
    .join('');

  modalLaceSelect.selectedIndex = 0;
  updateModalOrderDetails();

  productModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  productModal.hidden = true;
  document.body.style.overflow = '';
  activeModalWig = null;
}

if (modalLengthSelect && modalLaceSelect) {
  modalLengthSelect.addEventListener('change', updateModalOrderDetails);
  modalLaceSelect.addEventListener('change', updateModalOrderDetails);
}

if (modalCloseBtn) {
  modalCloseBtn.addEventListener('click', closeProductModal);
}

if (productModal) {
  productModal.addEventListener('click', (e) => {
    if (e.target === productModal) {
      closeProductModal();
    }
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && productModal && !productModal.hidden) {
    closeProductModal();
  }
});

// ==========================================================================
// FILTER, SORT & GENERAL WHATSAPP LINKS
// ==========================================================================
filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    activeFilter = btn.dataset.filter;
    renderProducts();
  });
});

if (sortSelect) {
  sortSelect.addEventListener('change', (e) => {
    activeSort = e.target.value;
    renderProducts();
  });
}

function bindGeneralWhatsAppLinks() {
  const generalLinks = document.querySelectorAll('.js-whatsapp-general');
  generalLinks.forEach((link) => {
    const message =
      link.dataset.message ||
      'Hello ZuriCrown Hair! I would like to inquire about your luxury wigs.';
    link.href = buildWhatsAppUrl(message);
  });
}

// ==========================================================================
// NAVIGATION, SCROLL REVEAL & FOOTER YEAR
// ==========================================================================
if (mobileMenuBtn && mobileDrawer) {
  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    mobileMenuBtn.classList.toggle('open', isOpen);
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
  });

  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      mobileMenuBtn.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      mobileDrawer.setAttribute('aria-hidden', 'true');
    });
  });
}

window.addEventListener('scroll', () => {
  if (!siteHeader) return;
  siteHeader.classList.toggle('scrolled', window.scrollY > 24);
});

// Subtle Scroll Reveal Animation
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => observer.observe(el));
}

// Initialize Website
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  bindGeneralWhatsAppLinks();
  renderProducts();
  initScrollReveal();
});
