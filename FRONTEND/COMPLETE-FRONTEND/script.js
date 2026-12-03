const products = [
  {id:1,name:'Everyday Backpack',category:'Lifestyle',price:1299,icon:'🎒'},
  {id:2,name:'Wireless Headphones',category:'Tech',price:2499,icon:'🎧'},
  {id:3,name:'Classic Sneakers',category:'Fashion',price:1899,icon:'👟'},
  {id:4,name:'Smart Watch',category:'Tech',price:3299,icon:'⌚'},
  {id:5,name:'Cotton T-Shirt',category:'Fashion',price:699,icon:'👕'},
  {id:6,name:'Desk Lamp',category:'Lifestyle',price:999,icon:'💡'},
  {id:7,name:'Bluetooth Speaker',category:'Tech',price:1599,icon:'🔊'},
  {id:8,name:'Sunglasses',category:'Fashion',price:899,icon:'🕶️'}
];
let cart = [];
let selectedCategory = 'All';
const grid = document.getElementById('productGrid');
const money = value => '₹' + value.toLocaleString('en-IN');
function renderProducts(){
  const term = document.getElementById('searchInput').value.trim().toLowerCase();
  const filtered = products.filter(p => (selectedCategory === 'All' || p.category === selectedCategory) && p.name.toLowerCase().includes(term));
  grid.innerHTML = filtered.length ? filtered.map(p => `<article class="product"><div class="product-art">${p.icon}</div><div class="product-info"><span class="tag">${p.category}</span><h3>${p.name}</h3><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add" data-add="${p.id}">Add to cart</button></div></div></article>`).join('') : '<p>No products found. Try another search.</p>';
}
function renderCart(){
  const count = cart.reduce((sum,item) => sum + item.qty,0);
  const total = cart.reduce((sum,item) => sum + item.price * item.qty,0);
  document.getElementById('cartCount').textContent = count;
  document.getElementById('cartTotal').textContent = money(total);
  document.getElementById('cartItems').innerHTML = cart.length ? cart.map(item => `<div class="cart-row"><div><strong>${item.name}</strong><small>${money(item.price)} × ${item.qty}</small></div><button class="remove" data-remove="${item.id}">Remove</button></div>`).join('') : '<p>Your cart is empty.</p>';
}
grid.addEventListener('click',e=>{const button=e.target.closest('[data-add]');if(!button)return;const product=products.find(p=>p.id===Number(button.dataset.add));const existing=cart.find(item=>item.id===product.id);if(existing)existing.qty++;else cart.push({...product,qty:1});renderCart();button.textContent='Added ✓';setTimeout(()=>button.textContent='Add to cart',900)});
document.getElementById('cartItems').addEventListener('click',e=>{const button=e.target.closest('[data-remove]');if(!button)return;cart=cart.filter(item=>item.id!==Number(button.dataset.remove));renderCart()});
document.getElementById('filters').addEventListener('click',e=>{const button=e.target.closest('[data-category]');if(!button)return;selectedCategory=button.dataset.category;document.querySelectorAll('.filters button').forEach(b=>b.classList.toggle('active',b===button));renderProducts()});
document.getElementById('searchInput').addEventListener('input',renderProducts);
const panel=document.getElementById('cartPanel'),overlay=document.getElementById('overlay');function openCart(){panel.classList.add('open');overlay.classList.add('show')}function closeCart(){panel.classList.remove('open');overlay.classList.remove('show')}
document.getElementById('cartBtn').addEventListener('click',openCart);document.getElementById('closeCart').addEventListener('click',closeCart);overlay.addEventListener('click',closeCart);
document.getElementById('checkoutBtn').addEventListener('click',()=>alert(cart.length?'Demo checkout: your cart is ready!':'Your cart is empty. Add a product first.'));
document.getElementById('menuBtn').addEventListener('click',()=>document.getElementById('nav').classList.toggle('show'));
document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>document.getElementById('nav').classList.remove('show')));
document.getElementById('contactForm').addEventListener('submit',e=>{e.preventDefault();const name=document.getElementById('name').value.trim();const email=document.getElementById('email').value.trim();const message=document.getElementById('message').value.trim();const status=document.getElementById('formStatus');if(!name||!email||!message){status.style.color='#b33';status.textContent='Please fill in all fields.';return}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){status.style.color='#b33';status.textContent='Please enter a valid email address.';return}status.style.color='var(--green)';status.textContent=`Thank you, ${name}! Your demo message has been submitted.`;e.target.reset()});
document.getElementById('year').textContent=new Date().getFullYear();renderProducts();renderCart();
