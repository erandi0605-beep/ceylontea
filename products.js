var cart = [];
try {
  cart = JSON.parse(localStorage.getItem('ceylonTeaCart')) || [];
} catch (e) {
  cart = [];
}

const cartCount = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const cartItemsList = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart');
const clearCartBtn = document.getElementById('clear-cart');

function updateCartUI() {
  if (cartCount) cartCount.textContent = cart.length;
  if (!cartItemsList || !cartTotal) return;

  cartItemsList.innerHTML = '';
  var total = 0;

  if (cart.length === 0) {
    cartItemsList.innerHTML = '<li style="color:#666;">Your cart is empty.</li>';
  } else {
    cart.forEach((item, index) => {
      total += item.price;
      const li = document.createElement('li');
      li.style.cssText = 'display:flex; justify-content:space-between; margin-bottom:6px; font-size:14px;';
      li.innerHTML = `
        <span>${item.name} - LKR ${item.price.toLocaleString()}</span>
        <button type="button" onclick="removeItem(${index})" style="background:none; border:none; color:red; cursor:pointer;">x</button>
      `;
      cartItemsList.appendChild(li);
    });
  }

  cartTotal.textContent = total.toLocaleString();
  localStorage.setItem('ceylonTeaCart', JSON.stringify(cart));
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCartUI();
}

document.querySelectorAll('.card .price').forEach(priceBtn => {
  priceBtn.style.cursor = 'pointer';
  priceBtn.title = 'Click to add to cart';

  priceBtn.addEventListener('click', function () {
    const card = this.closest('.card');
    if (!card) return;
    const productName = card.querySelector('h3')?.textContent.trim() || 'Product';
    const priceValue = parseInt(this.textContent.replace(/[^0-9]/g, ''), 10) || 0;

    cart.push({ name: productName, price: priceValue });
    updateCartUI();

    const originalText = this.textContent;
    this.textContent = 'Added ✓';
    setTimeout(() => {
      this.textContent = originalText;
    }, 800);
  });
});

if (cartBtn && cartModal) {
  cartBtn.addEventListener('click', function (e) {
    e.preventDefault();
    cartModal.style.display = cartModal.style.display === 'none' ? 'block' : 'none';
  });
}

if (closeCartBtn && cartModal) {
  closeCartBtn.addEventListener('click', function () {
    cartModal.style.display = 'none';
  });
}

if (clearCartBtn) {
  clearCartBtn.addEventListener('click', function () {
    cart = [];
    updateCartUI();
  });
}

updateCartUI();