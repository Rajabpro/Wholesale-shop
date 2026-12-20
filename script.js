/* Daily Needs Mart — script.js (small, plain JavaScript) */

// 1. Mobile menu open/close
const menuBtn = document.getElementById('menu-toggle');
const nav = document.getElementById('main-nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}));

// 2. Product filter (All / Best Deals / each category)
const filterButtons = document.querySelectorAll('.filter');
const products = document.querySelectorAll('.product');
const noResults = document.getElementById('no-results');
const searchInput = document.getElementById('search-input');

function filterProducts(category) {
  searchInput.value = '';
  let shown = 0;
  products.forEach(p => {
    const match = category === 'all' || (category === 'deals' ? p.dataset.deal === '1' : p.dataset.category === category);
    p.hidden = !match;
    if (match) shown++;
  });
  noResults.hidden = shown > 0;
  filterButtons.forEach(b => b.classList.toggle('active', b.dataset.filter === category));
}
filterButtons.forEach(b => b.addEventListener('click', () => filterProducts(b.dataset.filter)));
// Category cards, promo banners and menu links with data-filter apply a filter before scrolling
document.querySelectorAll('a[data-filter]').forEach(a =>
  a.addEventListener('click', () => filterProducts(a.dataset.filter)));

// 3. Search by product name
function search() {
  const q = searchInput.value.trim().toLowerCase();
  let shown = 0;
  products.forEach(p => {
    const match = p.querySelector('h3').textContent.toLowerCase().includes(q);
    p.hidden = !match;
    if (match) shown++;
  });
  noResults.hidden = shown > 0;
  filterButtons.forEach(b => b.classList.toggle('active', q === '' && b.dataset.filter === 'all'));
}
searchInput.addEventListener('input', search);
document.getElementById('search-form').addEventListener('submit', e => {
  e.preventDefault();
  search();
  document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
});

// 4. Retail / Wholesale price switch
const fmt = n => 'UGX ' + Number(n).toLocaleString('en-US');
const modeButtons = document.querySelectorAll('.mode');
const modeNote = document.getElementById('mode-note');
function setMode(mode) {
  products.forEach(p => {
    const now = p.querySelector('.now');
    const old = p.querySelector('.old');
    const unit = p.querySelector('.unit');
    if (mode === 'wholesale') {
      now.textContent = fmt(p.dataset.wholesale);
      old.textContent = fmt(p.dataset.retail);
      unit.textContent = 'Wholesale, min. ' + p.dataset.min + ' (' + p.dataset.unit.toLowerCase() + ')';
    } else {
      now.textContent = fmt(p.dataset.retail);
      old.textContent = p.dataset.old > 0 ? fmt(p.dataset.old) : '';
      unit.textContent = p.dataset.unit;
    }
  });
  modeButtons.forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
  modeNote.textContent = mode === 'wholesale'
    ? 'Showing wholesale prices. Each price applies when you buy the minimum quantity shown.'
    : 'Showing retail prices (buy any quantity).';
}
modeButtons.forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));

// 5. Add to cart: updates the counter
const cartCount = document.getElementById('cart-count');
let count = 0;
document.querySelectorAll('.add-to-cart').forEach(btn => btn.addEventListener('click', () => {
  cartCount.textContent = ++count;
  const old = btn.innerHTML;
  btn.textContent = 'Added ✓';
  setTimeout(() => (btn.innerHTML = old), 1200);
}));

// 6. Highlight the menu link of the section being viewed
const links = document.querySelectorAll('.main-nav a');
const ids = ['home', 'categories', 'shop', 'wholesale', 'about', 'contact'];
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id && !l.dataset.filter));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
ids.forEach(id => observer.observe(document.getElementById(id)));

// 7. Footer year
document.getElementById('year').textContent = new Date().getFullYear();
