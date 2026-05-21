/* Shared JS for rendering products, cart, wishlist and checkout via WhatsApp */
const DEFAULT_PRODUCTS = [
  {id:'p1',name:'Blue For Men',brand:'11 Parfumerie Styler',subtitle:'Aromatique • Aquatique',price:2000,images:['Parfum_BLUE_for_men_Categorie_Aromatique_Aquatique_Genre_Homme--2000FR.jfif'],category:'Homme',tags:['Frais','Aquatique'],description:'Un parfum frais et moderne, idéal pour l\'été.',notes:'Agrumes, Musc, Ambre'},
  {id:'p2',name:'Black Berry',brand:'11 Parfumerie Styler',subtitle:'Fruité • Gourmand',price:3500,images:['Parfum_Black_Berry_Categorie_Fruite_Gourmand_Genre_MIX--3500FR.jfif'],category:'Mix',tags:['Sucré','Fruité'],description:'Gourmand et enveloppant, pour les soirées.',notes:'Baies, Vanille, Bois'},
  {id:'p3',name:'RED ROSE Women',brand:'11 Parfumerie Styler',subtitle:'Floral • Rose',price:4000,images:['Parfum_RED_ROSE_Women_Categorie_Floral_Rose_Genre_Femme--4000FR.jfif'],category:'Femme',tags:['Floral','Rose'],description:'Rose veloutée et élégante.',notes:'Rose, Musc, Ambre'},
  {id:'p4',name:'Kiss',brand:'11 Parfumerie Styler',subtitle:'Fruité • Sucré',price:4000,images:['Parfum_Kiss_Categorie_Fruite_Sucre_Genre_Femme--4000fr.jfif'],category:'Femme',tags:['Sucré'],description:'Une gourmandise raffinée.',notes:'Fruits, Caramel'},
  {id:'p5',name:'Monogotas Mora',brand:'11 Parfumerie Styler',subtitle:'Fruité',price:3000,images:['Parfum_Monogotas_Mora_Categorie_Fruite_Genre_Mixte--3000FR.jfif'],category:'Mix',tags:['Fruité'],description:'Fruité et léger.',notes:'Mûre, Ambre'},
  {id:'p6',name:'Eternal Kiss',brand:'11 Parfumerie Styler',subtitle:'Aquatique • Frais',price:3500,images:['Parfum_Eternal_Kiss_Categorie_Aquatique_Frais_Genre_Mixte--3500FR.jfif'],category:'Mix',tags:['Frais'],description:'Frais et sophistiqué.',notes:'Océan, Musc'},
  {id:'p7',name:'Acqua Di Plush Silver',brand:'11 Parfumerie Styler',subtitle:'Frais • Boisé',price:4500,images:['Parfum_Acqua_Di_Plush_Silver_Categorie_Frais_Boise_Genre_Homme--4500FR.jfif'],category:'Homme',tags:['Frais','Boisé'],description:'Un parfum boisé et rafraîchissant pour lui.',notes:'Agrumes, Bois, Ambre'},
  {id:'p8',name:'Be Très Mora',brand:'11 Parfumerie Styler',subtitle:'Fruité • Sucré',price:4000,images:['Parfum_Be_Tres_Mora_Categorie_Fruite_Sucre_Genre_Mixte--4000FR.jfif'],category:'Mix',tags:['Sucré','Fruité'],description:'Une gourmandise féminine et moderne.',notes:'Fruits rouges, Caramel'},
  {id:'p9',name:'Bozzs Orange',brand:'11 Parfumerie Styler',subtitle:'Oriental • Fruité',price:3000,images:['Parfum_Bozzs_Orange_Categorie_Oriental_Fruite_Genre_Homme--3000FR.jfif'],category:'Homme',tags:['Oriental','Fruité'],description:'Épices et agrumes pour une signature vibrante.',notes:'Orange, Épices, Ambre'},
  {id:'p10',name:'Chichi Pour Femme',brand:'11 Parfumerie Styler',subtitle:'Floral • Poudre',price:3500,images:['Parfum_Chichi_Pour_Femme_Categorie_Floral_Poudre_Genre_Femme--3500fr.jfif'],category:'Femme',tags:['Floral','Poudre'],description:'Douceur poudrée et féminité élégante.',notes:'Iris, Vanille, Musc'},
  {id:'p11',name:'CIO',brand:'11 Parfumerie Styler',subtitle:'Oriental • Boisé',price:3500,images:['Parfum_CIO_Categorie_Oriental_boise_Genre_Homme--3500FR.jfif'],category:'Homme',tags:['Oriental','Boisé'],description:'Un parfum puissant et élégant pour homme.',notes:'Bois, Épices, Ambre'},
  {id:'p12',name:'Genie Ford Soleil Blanc',brand:'11 Parfumerie Styler',subtitle:'Oriental • Floral',price:4000,images:['Parfum_Genie_Ford_Soleil_Blanc_Categorie_Oriental_Floral_Genre_Mixte--4000fr.jfif'],category:'Mix',tags:['Oriental','Floral'],description:'Une fragrance lumineuse et mystérieuse.',notes:'Fleur d\'oranger, Ambre, Vanille'},
  {id:'p13',name:'H&S Violet',brand:'11 Parfumerie Styler',subtitle:'Floral • Boisé',price:4000,images:['Parfum_H&S_violet_Categorie_Floral_Boise_Genre_Mixte--4000FR.jfif'],category:'Mix',tags:['Floral','Boisé'],description:'Un mélange floral sophistiqué et boisé.',notes:'Violet, Bois, Ambre'},
  {id:'p14',name:'Infinite Bloom',brand:'11 Parfumerie Styler',subtitle:'Floral • Frais',price:3000,images:['Parfum_Infinite_Bloom_Categorie_Floral_Frais_Genre_Femme-3000FR.jfif'],category:'Femme',tags:['Floral','Frais'],description:'Une floraison fraîche et légère.',notes:'Fleur blanche, Musc'},
  {id:'p15',name:'Interesting She Glamour',brand:'11 Parfumerie Styler',subtitle:'Chypre • Floral',price:4000,images:['Parfum_Interesting_She_Glamour_Categorie_Chypre_Floral_Genre_Femme--4000FR.jfif'],category:'Femme',tags:['Chypre','Floral'],description:'Chypre glamour et notes florales riches.',notes:'Patchouli, Rose, Musc'},
  {id:'p16',name:'Monogotas Coco',brand:'11 Parfumerie Styler',subtitle:'Gourmand • Exotique',price:3500,images:['Parfum_Monogotas_Coco_Categorie_Gourmand_Exotique_Genre_Mixte-3500FR.jfif'],category:'Mix',tags:['Gourmand','Exotique'],description:'Notes exotiques et vanillées, très moderne.',notes:'Noix de coco, Vanille, Ambre'},
  {id:'p17',name:'Monogotas Mora Intense',brand:'11 Parfumerie Styler',subtitle:'Fruité • Velouté',price:3500,images:['Parfum_Monogotas_Mora_Categorie_Fruite_Genre_Mixte--3500FR.jfif'],category:'Mix',tags:['Fruité'],description:'Une version plus riche et intense de Mora.',notes:'Mûre, Bois, Musc'},
  {id:'p18',name:'Olumapea Blossom',brand:'11 Parfumerie Styler',subtitle:'Floral • Frais',price:4000,images:['Parfum_Olumapea_Blossom_Categorie_Floral_Frais_Genre_Femme--4000fr.jfif'],category:'Femme',tags:['Floral','Frais'],description:'Un bouquet floral frais et délicat.',notes:'Jasmin, Musc, Éclat blanc'},
  {id:'p19',name:'Oniro',brand:'11 Parfumerie Styler',subtitle:'Oriental • Floral',price:3500,images:['Parfum_Oniro_Categorie_Oriental_Floral_Genre_Mixte--3500FR.jfif'],category:'Mix',tags:['Oriental','Floral'],description:'Un oriental floral séduisant et raffiné.',notes:'Fleur d\'oranger, Ambre, Vanille'},
  {id:'p20',name:'Rifaaqat Imperio',brand:'11 Parfumerie Styler',subtitle:'Ambre • Épique',price:3000,images:['Parfum_Rifaaqat_Imperio_Catégorie_Ambre_Épique_Genre_Mixte--3000fr.jfif'],category:'Mix',tags:['Ambre','Epicé'],description:'Puissance orientale et chaleur épicée.',notes:'Ambre, Bois, Épices'},
  {id:'p21',name:'XEXPLORE',brand:'11 Parfumerie Styler',subtitle:'Boisé • Aromatique',price:3000,images:['Parfum_XEXPLORE_Categorie_Boise_Aromatique_Genre_Homme--3000FR.jfif'],category:'Homme',tags:['Boisé','Aromatique'],description:'Puissance boisée pour un homme affirmé.',notes:'Cèdre, Poivre, Ambre'},
  {id:'p22',name:'Yellow Pineapple',brand:'11 Parfumerie Styler',subtitle:'Fruité • Tropical',price:3500,images:['Parfum_Yellow_Pineapple_Categorie_Fruite_Tropical_Genre_Femme--3500FR.jfif'],category:'Femme',tags:['Fruité','Tropical'],description:'Un accord tropical vibrant et joyeux.',notes:'Ananas, Fruits doux, Musc'}
];
const DEFAULT_CATEGORIES = ['Homme','Femme','Mix'];

// Ensure window fallbacks exist
window.PRODUCTS = window.PRODUCTS || DEFAULT_PRODUCTS;
window.CATEGORIES = window.CATEGORIES || DEFAULT_CATEGORIES;

// Build ACTIVE_PRODUCTS by merging available sources and removing duplicates by id.
// Preference: items from `PRODUCTS` (external data.js) override defaults when ids collide.
const _sources = [];
if(typeof PRODUCTS !== 'undefined' && Array.isArray(PRODUCTS)) _sources.push({list:PRODUCTS, priority:2});
if(window.PRODUCTS && Array.isArray(window.PRODUCTS)) _sources.push({list:window.PRODUCTS, priority:1});
_sources.push({list:DEFAULT_PRODUCTS, priority:0});

const merged = {};
_sources.sort((a,b)=>a.priority-b.priority).forEach(src=>{
  src.list.forEach(item=>{
    if(!item || !item.id) return;
    // higher priority sources overwrite lower priority entries
    merged[item.id] = Object.assign({}, merged[item.id] || {}, item);
  });
});
const ACTIVE_PRODUCTS = Object.values(merged);

const ACTIVE_CATEGORIES = (typeof CATEGORIES !== 'undefined' && Array.isArray(CATEGORIES) && CATEGORIES.length>0) ? CATEGORIES : ((window.CATEGORIES && Array.isArray(window.CATEGORIES) && window.CATEGORIES.length>0) ? window.CATEGORIES : DEFAULT_CATEGORIES);

const STORAGE_CART = 'shop_cart_v1';
const STORAGE_WL = 'shop_wl_v1';

function qs(s){return document.querySelector(s)}
function qsa(s){return Array.from(document.querySelectorAll(s))}

function formatPrice(v){
  const amount = Number(v) || 0;
  return amount.toLocaleString('fr-FR') + ' FR';
}

function getCart(){return JSON.parse(localStorage.getItem(STORAGE_CART) || '[]')}
function saveCart(c){localStorage.setItem(STORAGE_CART, JSON.stringify(c));updateCartCount()}
function getWL(){return JSON.parse(localStorage.getItem(STORAGE_WL) || '[]')}
function saveWL(w){localStorage.setItem(STORAGE_WL, JSON.stringify(w));}

function updateCartCount(){
  const count = getCart().reduce((s,i)=>s+i.qty,0);
  qsa('#cartCount,#cartCount2,#cartCount3').forEach(el=>{if(el) el.textContent = count})
  qsa('a.cart-float').forEach(el=>{el.dataset.count = count})
}

function randomInt(min, max){ return Math.floor(Math.random() * (max - min + 1)) + min; }
function initHeroStats(){
  const visitorEl = qs('#visitorCount');
  const purchaseEl = qs('#purchaseCount');
  if(!visitorEl || !purchaseEl) return;
  let visitors = randomInt(88, 110);
  let purchases = randomInt(38, 52);
  const updateStats = () => {
    visitors = Math.max(45, Math.min(180, visitors + randomInt(-3, 5)));
    purchases = Math.max(20, Math.min(70, purchases + randomInt(-2, 3)));
    visitorEl.textContent = visitors;
    purchaseEl.textContent = purchases;
  }
  updateStats();
  setInterval(updateStats, 4500);
}

function renderCategories(containerId){
  const el = qs('#'+containerId);
  if(!el) return;
  el.innerHTML = '';
  const categories = ACTIVE_CATEGORIES || DEFAULT_CATEGORIES;
  const buttons = ['Tous', 'Nouveautés', ...categories];
  buttons.forEach(c=>{
    const btn = document.createElement('button');
    btn.className = 'filter-chip';
    btn.textContent = c;
    btn.onclick = ()=>{
      qsa(`#${containerId} .filter-chip`).forEach(item=>item.classList.remove('active'));
      btn.classList.add('active');
      if(c === 'Tous'){
        if(containerId === 'shopCategories') renderGrid(ACTIVE_PRODUCTS,'shopGrid');
        if(containerId === 'categoriesContainer') renderGrid(ACTIVE_PRODUCTS,'productsGrid');
        return;
      }
      if(c === 'Nouveautés'){
        if(containerId === 'shopCategories'){
          renderNewArrivals();
          const latest = [...ACTIVE_PRODUCTS].slice(-6).reverse().map(p=>({ ...p, newArrival: true }));
          renderGrid(latest,'shopGrid');
          return;
        }
        window.location.href = 'shop.html?view=news';
        return;
      }
      if(containerId === 'shopCategories'){
        const filtered = ACTIVE_PRODUCTS.filter(p=>p.category.toLowerCase() === c.toLowerCase() || p.tags.map(t=>t.toLowerCase()).includes(c.toLowerCase()));
        renderGrid(filtered,'shopGrid');
        return;
      }
      window.location.href = `category.html?name=${encodeURIComponent(c)}`;
    }
    el.appendChild(btn);
  })
  const firstChip = el.querySelector('.filter-chip');
  if(firstChip) firstChip.classList.add('active');
}

function renderProductCard(p,container){
  const div = document.createElement('div');
  div.className = 'product-card';
  const badge = p.newArrival ? `<span class="badge-new">Nouveau</span>` : '';
  const tags = Array.isArray(p.tags) ? p.tags.slice(0,3).map(tag => `<span class="text-[10px] uppercase tracking-[0.12em] text-gray-500 mr-1">${tag}</span>`).join('') : '';
  div.innerHTML = `
    <a href="product.html?id=${p.id}" class="block">
      <img src="${encodeURIComponent(p.images[0])}" alt="${p.name}" class="w-full object-cover rounded-t-[20px]">
      <div class="product-card-content">
        <div class="flex items-start justify-between gap-3">
          <div>
            <div class="product-card-title">${p.name}</div>
            <div class="product-card-meta">${p.subtitle}</div>
            <div class="product-card-meta">${p.brand} • ${p.category}</div>
          </div>
          ${badge}
        </div>
        <div class="mt-3">${tags}</div>
      </div>
    </a>
      <div class="product-card-price-row">
      <div>
        <div class="text-[13px] text-gray-500">Prix</div>
        <div class="text-sm font-semibold">${formatPrice(p.price)}</div>
      </div>
      <div class="product-card-actions">
        <button class="addBtn" data-id="${p.id}">Acheter</button>
      </div>
    </div>
  `;
  container.appendChild(div);
}

function renderGrid(products,containerId){
  const el = qs('#'+containerId);
  if(!el) return;
  el.innerHTML = '';
  if(!products.length){
    el.innerHTML = '<div class="text-sm text-gray-500">Aucun produit à afficher.</div>';
    return;
  }
  products.forEach(p=>renderProductCard(p,el));
  // attach handlers
  qsa('.addBtn').forEach(b=>{
    b.onclick = (e)=>{e.preventDefault(); addToCart(b.dataset.id,1, b)}
  })
  // favourites removed: no handlers attached
}

function renderFooterCategories(){
  const el = qs('#footerCategories');
  if(!el) return;
  el.innerHTML = '';
  const buttons = ['Tous','Homme','Femme','Mix'];
  buttons.forEach(c=>{
    const btn = document.createElement('button');
    btn.className = 'filter-chip';
    btn.textContent = c;
    btn.onclick = () => {
      qsa('#footerCategories .filter-chip').forEach(item=>item.classList.remove('active'));
      btn.classList.add('active');
      if(c === 'Tous'){
        renderGrid(ACTIVE_PRODUCTS,'productsGrid');
        return;
      }
      const filtered = ACTIVE_PRODUCTS.filter(p=>p.category.toLowerCase() === c.toLowerCase());
      renderGrid(filtered,'productsGrid');
    };
    el.appendChild(btn);
  });
  const firstChip = el.querySelector('.filter-chip');
  if(firstChip) firstChip.classList.add('active');
}

function renderHomeNewArrivals(){
  const latest = [...ACTIVE_PRODUCTS].slice(-6).reverse().map(p=>({ ...p, newArrival:true }));
  renderGrid(latest,'homeNewArrivals');
}

function renderNewArrivals(){
  const el = qs('#newArrivals');
  if(!el) return;
  const latest = [...ACTIVE_PRODUCTS].slice(-6).reverse().map(p=>({ ...p, newArrival: true }));
  renderGrid(latest,'newArrivals');
}

function addToCart(id, qty=1, btn){
  const cart = getCart();
  const item = cart.find(i=>i.id===id);
  if(item) item.qty += qty; else cart.push({id,qty});
  saveCart(cart);
  animateAdd(btn);
}

function animateAdd(btn){
  try{
    const rect = btn.getBoundingClientRect();
    const dot = document.createElement('div'); dot.className='fly-dot'; document.body.appendChild(dot);
    dot.style.left = (rect.left + rect.width/2)+'px'; dot.style.top = (rect.top + rect.height/2)+'px';
    const target = document.querySelector('a[href="cart.html"]') || document.querySelector('a[href="cart.html"]');
    const tx = window.innerWidth - 40; const ty = window.innerHeight - 40;
    dot.animate([{transform:'translate(0,0)',opacity:1},{transform:`translate(${tx-rect.left}px,${ty-rect.top}px)`,opacity:0}],{duration:700,easing:'cubic-bezier(.2,.8,.2,1)'}).onfinish = ()=>{dot.remove();}
  }catch(e){console.warn(e)}
}

function toggleWL(id, btn){
  const wl = getWL();
  const idx = wl.indexOf(id);
  if(idx===-1){wl.push(id); btn.classList.add('text-black')}else{wl.splice(idx,1); btn.classList.remove('text-black')}
  saveWL(wl);
}

function initHome(){
  renderCategories('categoriesContainer');
  renderHomeNewArrivals();
  renderGrid(ACTIVE_PRODUCTS,'productsGrid');
  renderFooterCategories();
  qs('#searchInput')?.addEventListener('input', (e)=>{
    const q = e.target.value.toLowerCase();
    const filtered = ACTIVE_PRODUCTS.filter(p=>p.name.toLowerCase().includes(q) || p.subtitle.toLowerCase().includes(q));
    renderGrid(filtered,'productsGrid');
  })
}

function initShop(){
  renderCategories('shopCategories');
  const params = new URLSearchParams(window.location.search);
  const view = params.get('view');
  const latest = [...ACTIVE_PRODUCTS].slice(-6).reverse().map(p=>({ ...p, newArrival: true }));
  const reversed = [...ACTIVE_PRODUCTS].reverse();
  const shopCountEl = qs('#shopCount');
  if(shopCountEl) shopCountEl.textContent = `${ACTIVE_PRODUCTS.length} parfums disponibles`;
  if(view === 'news'){
    renderNewArrivals();
    renderGrid(latest,'shopGrid');
  } else {
    renderNewArrivals();
    renderGrid(reversed,'shopGrid');
  }
  qs('#shopSearch')?.addEventListener('input', e=>{
    const q = e.target.value.toLowerCase();
    renderGrid(ACTIVE_PRODUCTS.filter(p=>p.name.toLowerCase().includes(q)||p.subtitle.toLowerCase().includes(q)),'shopGrid');
  })
  qs('#sortSelect')?.addEventListener('change', e=>{
    const v = e.target.value;
    let arr = [...ACTIVE_PRODUCTS];
    if(v==='price-asc') arr.sort((a,b)=>a.price-b.price);
    if(v==='price-desc') arr.sort((a,b)=>b.price-a.price);
    renderGrid(arr,'shopGrid');
  })
}

function initCategory(){
  const params = new URLSearchParams(location.search);
  const name = params.get('name') || 'Catégorie';
  qs('#categoryTitle').textContent = name;
  qs('#categoryBannerTitle').textContent = name;
  qs('#categoryBannerSub').textContent = "Collection " + name;
  const filtered = ACTIVE_PRODUCTS.filter(p=>p.category.toLowerCase()===name.toLowerCase() || p.tags.map(t=>t.toLowerCase()).includes(name.toLowerCase()));
  renderGrid(filtered.length?filtered:ACTIVE_PRODUCTS,'categoryGrid');
}

function initProduct(){
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  const p = ACTIVE_PRODUCTS.find(x=>x.id===id) || ACTIVE_PRODUCTS[0];
  const out = document.createElement('div'); out.className='product-overlay';
  out.innerHTML = `
    <div style=\"display:flex;gap:12px;flex-direction:column\">
      <div style=\"position:relative\">
        <img src=\"${encodeURIComponent(p.images[0])}\" class=\"main-img\"> 
      </div>
      <h2 class=\"mt-3 font-playfair text-lg\">${p.name}</h2>
      <div class=\"text-sm text-gray-600\">${p.brand}</div>
      <p class=\"mt-2 text-sm text-gray-700\">${p.description}</p>
      <div class=\"mt-3 flex items-center justify-between\">
        <div class=\"font-semibold text-lg\">${formatPrice(p.price)}</div>
        <div class=\"flex items-center gap-2\">
          <input id=\"qtyInput\" type=\"number\" value=\"1\" min=\"1\" class=\"w-16 p-2 rounded-xl border text-center\">
        </div>
      </div>
      <div class=\"mt-3\">
        <button id=\"addToCartBtn\" class=\"w-full p-3 bg-[color:var(--accent)] text-white rounded-xl\">Acheter</button>
      </div>
      <div class=\"mt-3 text-sm text-gray-600\"><strong>Notes:</strong> ${p.notes}</div>
    </div>
  `;
  qs('#productDetail').appendChild(out);
  qs('#addToCartBtn').onclick = ()=>{ addToCart(p.id, parseInt(qs('#qtyInput').value||1)); }
    // Removed favToggle button and its click handler
}

function renderCartPage(){
  const cart = getCart();
  const list = qs('#cartList'); if(!list) return; list.innerHTML='';
  let total=0;
  cart.forEach(item=>{
    const p = ACTIVE_PRODUCTS.find(x=>x.id===item.id);
    const div = document.createElement('div'); div.className='bg-white p-3 rounded-xl flex gap-3 items-center';
    div.innerHTML = `<img src=\"${encodeURIComponent(p.images[0])}\" class=\"w-16 h-16 object-cover rounded-lg\"><div class=\"flex-1\"><div class=\"font-semibold\">${p.name}</div><div class=\"text-sm text-gray-600\">${formatPrice(p.price)} x ${item.qty}</div></div><div><button class='inc' data-id='${p.id}'>+</button> <button class='dec' data-id='${p.id}'>-</button> <button class='rem' data-id='${p.id}'>Suppr</button></div>`;
    list.appendChild(div);
    total += p.price * item.qty;
  });
  qs('#cartTotal').textContent = formatPrice(total);
  // handlers
  qsa('.inc').forEach(b=>b.onclick=()=>{ changeQty(b.dataset.id,1)});
  qsa('.dec').forEach(b=>b.onclick=()=>{ changeQty(b.dataset.id,-1)});
  qsa('.rem').forEach(b=>b.onclick=()=>{ removeItem(b.dataset.id)});
  qs('#toCheckout')?.setAttribute('href','checkout.html');
}

function changeQty(id,delta){
  const cart = getCart(); const item = cart.find(i=>i.id===id);
  if(!item) return; item.qty += delta; if(item.qty<1) item.qty=1; saveCart(cart); renderCartPage();
}
function removeItem(id){ let cart=getCart(); cart = cart.filter(i=>i.id!==id); saveCart(cart); renderCartPage(); }

function initCheckout(){
  const form = qs('#checkoutForm');
  qs('#whatsappOrder').onclick = ()=>{
    const data = new FormData(form);
    const name = data.get('name')||''; const phone = data.get('phone')||''; const address = data.get('address')||''; const quartier = data.get('quartier')||''; const ville = data.get('ville')||''; const msg = data.get('message')||'';
    const cart = getCart(); if(cart.length===0){alert('Votre panier est vide'); return}
    let total=0; let prodLines = cart.map(it=>{ const p=ACTIVE_PRODUCTS.find(x=>x.id===it.id); total += p.price*it.qty; return `${p.name} x ${it.qty} (${formatPrice(p.price)})`}).join('%0A');
    const text = `Bonjour%20%F0%9F%8C%B8%0ACommande%20depuis%20site%20%3A%2011%20Parfumerie%20Styler%0A%0AProduits%20:%20%0A${encodeURIComponent(prodLines)}%0A%0ATotal%20:%20${encodeURIComponent(formatPrice(total))}%0A%0AClient%20:%20${encodeURIComponent(name)}%0AT%C3%A9l%C3%A9phone%20:%20${encodeURIComponent(phone)}%0AAdresse%20:%20${encodeURIComponent(address+' - '+quartier+' - '+ville)}%0A%0AMessage%20:%20${encodeURIComponent(msg)}`;
    const wa = `https://wa.me/2250151288805?text=${text}`;
    window.location.href = wa;
  }
}

// Init on DOMContentLoaded choose page by presence of elements
document.addEventListener('DOMContentLoaded', ()=>{
  updateCartCount();
  
  // Carousel hero
  const carousel = qs('#carouselHero');
  const indicators = qsa('.indicator');
  const images = qsa('.carousel-img');
  
  if(carousel && indicators.length && images.length){
    let currentSlide = 0;
    const totalSlides = images.length || 0;
    
    const updateCarousel = () => {
      indicators.forEach((ind, i) => ind.classList.toggle('active', i === currentSlide));
      images.forEach((img, i) => {
        img.style.opacity = i === currentSlide ? '1' : '0.6';
        img.style.transform = i === currentSlide ? 'scale(1.05)' : 'scale(1)';
      });
    };
    
    const nextSlide = () => {
      currentSlide = (currentSlide + 1) % totalSlides;
      updateCarousel();
    };
    
    indicators.forEach((ind, i) => {
      ind.onclick = () => {
        currentSlide = i;
        updateCarousel();
      };
    });
    
    images.forEach((img, i) => {
      img.onclick = () => {
        currentSlide = i;
        updateCarousel();
      };
    });
    
    // Auto-advance every 5 seconds if multiple slides
    if(totalSlides > 1){
      setInterval(nextSlide, 5000);
    }
    
    updateCarousel();
  }
  
  // Debug: log loaded products count and source
  try{
    const source = (typeof PRODUCTS !== 'undefined') ? 'data.js (PRODUCTS)' : (window.PRODUCTS ? 'window.PRODUCTS' : 'DEFAULT_PRODUCTS');
    const count = (typeof PRODUCTS !== 'undefined') ? PRODUCTS.length : (window.PRODUCTS ? window.PRODUCTS.length : (typeof DEFAULT_PRODUCTS !== 'undefined' ? DEFAULT_PRODUCTS.length : 0));
    console.info('[shop-debug] product source:', source, 'count=', count);
  }catch(e){console.warn('[shop-debug] cannot determine product source', e)}

  // Image existence check for debugging (logs missing files)
  function checkImages(products){
    const missing = [];
    let checked = 0;
    products.forEach(p=>{
      const src = p.images && p.images[0];
      if(!src){ checked++; return; }
      const img = new Image();
      img.onload = ()=>{ checked++; if(checked===products.length){ if(missing.length) console.warn('[shop-debug] missing images:', missing); else console.info('[shop-debug] all product images loaded successfully'); } };
      img.onerror = ()=>{ missing.push(src); checked++; if(checked===products.length){ console.warn('[shop-debug] missing images:', missing); } };
      img.src = encodeURIComponent(src);
    });
  }

  // Run inits
  if(qs('#productsGrid')) initHome();
  if(qs('#shopGrid')){
    initShop();
    try{ checkImages(ACTIVE_PRODUCTS); }catch(e){console.warn('[shop-debug] image check failed',e)}
  }
  if(qs('#categoryGrid')) initCategory();
  if(qs('#productDetail')) initProduct();
  initHeroStats();
  if(qs('#cartList')) renderCartPage();
  if(qs('#checkoutForm')) initCheckout();
  // common
});
