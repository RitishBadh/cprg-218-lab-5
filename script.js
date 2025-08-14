
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('show');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
}


const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}


const mainImg = document.getElementById('mainProductImage');
document.querySelectorAll('.thumb').forEach(btn => {
  btn.addEventListener('click', () => {
    const src = btn.getAttribute('data-src');
    if (mainImg && src) {
      mainImg.src = src;
      mainImg.alt = 'Selected product preview';
     
      btn.focus();
    }
  });
});

document.getElementById('getOutfit').addEventListener('click', () => {
  fetch('https://api.unsplash.com/photos/random?query=fashion&client_id=Wl0DVQpFtcfOHjtdm2BAIcDw-z7ofQnCbL8BL0JQOdU')
    .then(response => response.json())
    .then(data => {
      const img = document.getElementById('outfitImage');
      img.src = data.urls.regular;
      img.alt = data.alt_description || "Random outfit inspiration";
    })
    .catch(error => console.error('Error fetching image:', error));
});

// Price Calculator
const prices = {
  hoodie: { small: 45, medium: 50, large: 55 },
  tshirt: { small: 20, medium: 25, large: 30 },
  cap:    { small: 15, medium: 15, large: 18 }
};
const productSel = document.getElementById('product');
const sizeSel = document.getElementById('size');
const qtyInput = document.getElementById('qty');
const priceEl = document.getElementById('price');
const calcForm = document.getElementById('calcForm');

function updatePrice(){
  const p = productSel?.value;
  const s = sizeSel?.value;
  const q = Math.max(1, parseInt(qtyInput?.value || '1', 10));
  if (p && s && prices[p] && prices[p][s] !== undefined) {
    const total = prices[p][s] * q;
    priceEl.textContent = `$${total.toFixed(2)}`;
  } else {
    priceEl.textContent = '$0.00';
  }
}

[productSel, sizeSel, qtyInput].forEach(el => el && el.addEventListener('input', updatePrice));
calcForm && calcForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Demo only: item added to cart .');
});


const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
contactForm && contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(contactForm);
  const required = ['name','email','topic','message'];
  for (const k of required) {
    if (!data.get(k)) {
      formStatus.textContent = 'Please fill out all fields.';
      return;
    }
  }
  formStatus.textContent = 'Thanks! Your message has been received .';
  contactForm.reset();
});


updatePrice();
