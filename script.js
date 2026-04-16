/* =============================================
MKUDRO — script.js
Designed by Mate Gaprindashvili, Kutaisi
============================================= */

/* ── MENU DATA ── */
const menuData = {
  starters: [
    {
      name: "Lobiani",
      desc: "Warm flatbread filled with spiced kidney beans and fresh herbs. A Kutaisi staple.",
      price: "₾8",
      emoji: "🫓",
      tag: "veg",
      tagLabel: "Vegetarian"
    },
    {
      name: "Pkhali Trio",
      desc: "Three colourful bites of spinach, beet, and green bean pâté topped with walnuts.",
      price: "₾10",
      emoji: "🌿",
      tag: "veg",
      tagLabel: "Vegetarian"
    },
    {
      name: "Badrijani Nigvzit",
      desc: "Crispy fried aubergine rolls stuffed with walnut and garlic paste.",
      price: "₾9",
      emoji: "🍆",
      tag: "veg",
      tagLabel: "Vegetarian"
    },
    {
      name: "Sulguni on Bread",
      desc: "Fresh Imeretian sulguni cheese grilled over wood fire, served on warm shoti bread.",
      price: "₾11",
      emoji: "🧀",
      tag: "veg",
      tagLabel: "Vegetarian"
    }
  ],

  mains: [
    {
      name: "Khinkali",
      desc: "Hand-folded Georgian soup dumplings filled with spiced beef & pork. Served 5 per portion.",
      price: "₾14",
      emoji: "🥟",
      tag: "meat",
      tagLabel: "Meat"
    },
    {
      name: "Adjarian Khachapuri",
      desc: "Boat-shaped bread filled with melted cheese, topped with a runny egg and butter.",
      price: "₾16",
      emoji: "🛶",
      tag: "veg",
      tagLabel: "Vegetarian"
    },
    {
      name: "Chakhokhbili",
      desc: "Slow-braised chicken in rich tomato and herb sauce with bell pepper and fenugreek.",
      price: "₾20",
      emoji: "🍲",
      tag: "meat",
      tagLabel: "Meat"
    },
    {
      name: "Mtsvadi",
      desc: "Traditional Georgian pork skewers marinated in pomegranate juice, grilled over coals.",
      price: "₾22",
      emoji: "🍢",
      tag: "meat",
      tagLabel: "Meat"
    }
  ],

  drinks: [
    {
      name: "Rkatsiteli Wine",
      desc: "A glass of amber Rkatsiteli from the Imereti region — earthy, dry, unforgettable.",
      price: "₾12",
      emoji: "🍷",
      tag: "drink",
      tagLabel: "Drink"
    },
    {
      name: "Tarragon Lemonade",
      desc: "Georgian classic: vivid green lemonade flavoured with fresh tarragon. Naturally sweet.",
      price: "₾6",
      emoji: "🍋",
      tag: "drink",
      tagLabel: "Drink"
    },
    {
      name: "Chacha Shot",
      desc: "House Georgian grape brandy. Strong, smooth, and deeply traditional.",
      price: "₾7",
      emoji: "🥃",
      tag: "drink",
      tagLabel: "Drink"
    },
    {
      name: "Georgian Coffee",
      desc: "Bold brewed coffee served in a copper cezve with lokum on the side.",
      price: "₾5",
      emoji: "☕",
      tag: "drink",
      tagLabel: "Drink"
    }
  ],

  desserts: [
    {
      name: "Churchkhela",
      desc: "Candle-shaped walnut and hazelnut candy coated in thick grape must. A Kutaisi classic.",
      price: "₾7",
      emoji: "🕯",
      tag: "sweet",
      tagLabel: "Sweet"
    },
    {
      name: "Pelamushi",
      desc: "Thick grape & walnut pudding, deeply fragrant with cinnamon and clove.",
      price: "₾8",
      emoji: "🍮",
      tag: "sweet",
      tagLabel: "Sweet"
    },
    {
      name: "Honey Gozinaki",
      desc: "Crispy walnut brittle caramelised in local mountain honey. New Year’s treat year-round.",
      price: "₾9",
      emoji: "🍯",
      tag: "sweet",
      tagLabel: "Sweet"
    },
    {
      name: "Baklava Georgian",
      desc: "Layered filo pastry with mixed nuts, soaked in rose water and Georgian honey syrup.",
      price: "₾10",
      emoji: "🫓",
      tag: "sweet",
      tagLabel: "Sweet"
    }
  ]
};

/* ── RENDER MENU ── */
function renderMenu(category) {
  const grid = document.getElementById('menuGrid');
  const items = menuData[category];
  grid.innerHTML = '';

  items.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'menu-card';
    card.style.animationDelay = `${i * 0.08}s`;

    card.innerHTML = `
      <div class="menu-card-img-placeholder">${item.emoji}</div>
      <div class="menu-card-body">
        <div class="menu-card-name">${item.name}</div>
        <div class="menu-card-desc">${item.desc}</div>
        <div class="menu-card-footer">
          <span class="menu-card-price">${item.price}</span>
          <span class="menu-card-tag tag-${item.tag}">${item.tagLabel}</span>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });
}

/* ── MENU TABS ── */
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderMenu(btn.dataset.cat);
  });
});

renderMenu('starters');

/* ── NAVBAR SCROLL ── */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

/* ── HAMBURGER MENU ── */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ── GALLERY LIGHTBOX ── */
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbClose = document.getElementById('lbClose');

document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const url = item.style.backgroundImage.replace(/url\(["']?(.+?)["']?\)/, '$1');
    lbImg.src = url;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

lbClose.addEventListener('click', closeLb);

lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLb();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLb();
});

function closeLb() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

/* ── CONTACT FORM ── */
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('fname').value.trim();
  const email = document.getElementById('femail').value.trim();
  const msg = document.getElementById('fmsg').value.trim();

  if (!name || !email || !msg) {
    alert('Please fill in your name, email, and message.');
    return;
  }

  const success = document.getElementById('formSuccess');
  success.style.display = 'block';

  this.reset();

  setTimeout(() => {
    success.style.display = 'none';
  }, 5000);
});

/* ── SCROLL REVEAL ── */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  '.menu-section, .gallery-section, .about-section, .contact-section'
).forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  observer.observe(el);
});

/* ── ACTIVE NAV HIGHLIGHT ── */
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.style.color =
      link.getAttribute('href') === `#${current}`
        ? 'var(--gold)'
        : '';
  });
});