const U=id=>`https://images.unsplash.com/${id}?w=800&q=80&auto=format&fit=crop`;
const PRODUCTS=[
{id:1,name:"NovaBeat ANC Headphones",cat:"Audio",icon:"🎧",img:U("photo-1505740420928-5e560c06d30e"),price:6499,old:9999,rating:4.9,reviews:2314,grad:"linear-gradient(135deg,#ddd6fe,#f5d0fe)",specs:["ANC Pro","40h Battery","Bluetooth 5.3","Fast Charge"]},
{id:2,name:"PulseFit Smart Watch S2",cat:"Wearables",icon:"⌚",img:U("photo-1523275335684-37898b6baf30"),price:3499,old:5499,rating:4.8,reviews:1876,grad:"linear-gradient(135deg,#e0e7ff,#ddd6fe)",specs:["AMOLED Display","Heart + SpO2","BT Calling","7-Day Battery"]},
{id:3,name:"AirPods-style Earbuds Pro",cat:"Audio",icon:"🎵",img:U("photo-1590658268037-6bf12165a8df"),price:2499,old:3999,rating:4.7,reviews:3421,grad:"linear-gradient(135deg,#fce7f3,#ede9fe)",specs:["ENC Mic","32h Case","IPX5","Touch Control"]},
{id:4,name:"ProStrike Game Controller",cat:"Gaming",icon:"🎮",img:U("photo-1606144042614-b2417e99c4e3"),price:4299,old:5999,rating:4.9,reviews:1204,grad:"linear-gradient(135deg,#ddd6fe,#bfdbfe)",specs:["Zero Lag","Hall Sticks","40h Battery","PC + Mobile"]},
{id:5,name:"BoomBox Bluetooth Speaker",cat:"Audio",icon:"🔊",img:U("photo-1608043152269-423dbba4e7e1"),price:3899,old:5799,rating:4.8,reviews:987,grad:"linear-gradient(135deg,#f5d0fe,#fecdd3)",specs:["24W Bass","IPX7","18h Play","TWS Pair"]},
{id:6,name:"MechaRGB Keyboard K87",cat:"Gaming",icon:"⌨️",img:U("photo-1587829741301-dc798b83add3"),price:4599,old:6999,rating:4.8,reviews:764,grad:"linear-gradient(135deg,#e9d5ff,#ddd6fe)",specs:["Hot-Swap","RGB","Tri-Mode","PBT Keycaps"]},
{id:7,name:"Viper Gaming Mouse",cat:"Gaming",icon:"🖱️",img:U("photo-1527864550417-7fd91fc51a46"),price:1899,old:2999,rating:4.7,reviews:1533,grad:"linear-gradient(135deg,#ddd6fe,#fce7f3)",specs:["26K DPI","58g Light","Wireless","1000Hz"]},
{id:8,name:"SkyHawk 4K Drone",cat:"Camera",icon:"🛸",img:U("photo-1473968512647-3e447244af8f"),price:18999,old:25999,rating:4.9,reviews:432,grad:"linear-gradient(135deg,#bfdbfe,#ddd6fe)",specs:["4K Camera","3-Axis Gimbal","34min Flight","GPS Return"]},
{id:9,name:"Lumina Mirrorless Camera",cat:"Camera",icon:"📷",img:U("photo-1516035069371-29a1b244cc32"),price:68500,old:82000,rating:5.0,reviews:318,grad:"linear-gradient(135deg,#e7e5e4,#ddd6fe)",specs:["24.2MP","4K Video","IBIS","Wi-Fi Share"]},
{id:10,name:"TurboCharge Power Bank 20K",cat:"Accessories",icon:"🔋",img:U("photo-1609091839311-d5365f9ff1c5"),price:1699,old:2599,rating:4.7,reviews:2890,grad:"linear-gradient(135deg,#fef3c7,#fde68a)",specs:["20000mAh","22.5W Fast","Type-C PD","LED Display"]},
{id:11,name:"VisionVR Headset X1",cat:"Gaming",icon:"🥽",img:U("photo-1622979135225-d2ba269cf1ac"),price:34999,old:44999,rating:4.8,reviews:256,grad:"linear-gradient(135deg,#ddd6fe,#c7d2fe)",specs:["4K Per Eye","120Hz","Inside-Out","256GB"]},
{id:12,name:"StudioGold Headphones",cat:"Audio",icon:"🎧",img:U("photo-1546435770-a3e426bf472b"),price:8999,old:12999,rating:4.9,reviews:678,grad:"linear-gradient(135deg,#fef3c7,#f5d0fe)",specs:["Hi-Res Audio","Memory Foam","60h Battery","Multipoint"]},
{id:13,name:"Chrono Smart Watch Ultra",cat:"Wearables",icon:"⌚",img:U("photo-1546868871-7041f2a55e12"),price:5999,old:8999,rating:4.8,reviews:1102,grad:"linear-gradient(135deg,#e0e7ff,#fce7f3)",specs:["1.96\" AMOLED","GPS","5ATM","Always-On"]},
{id:14,name:"BassDrop Headphones",cat:"Audio",icon:"🎧",img:U("photo-1583394838336-acd977736f90"),price:3299,old:4999,rating:4.6,reviews:1945,grad:"linear-gradient(135deg,#fecdd3,#ddd6fe)",specs:["Deep Bass","Foldable","35h Battery","AUX + BT"]},
{id:15,name:"UltraView Monitor 27\"",cat:"Accessories",icon:"🖥️",img:U("photo-1527443224154-c4a3942d3acf"),price:24999,old:31999,rating:4.8,reviews:521,grad:"linear-gradient(135deg,#bfdbfe,#e9d5ff)",specs:["QHD IPS","165Hz","1ms","HDR400"]},
{id:16,name:"RetroCam Instant Camera",cat:"Camera",icon:"📸",img:U("photo-1526170375885-4d8ecf77b99f"),price:9499,old:11999,rating:4.7,reviews:389,grad:"linear-gradient(135deg,#fce7f3,#fef3c7)",specs:["Instant Print","Selfie Mirror","Auto Exposure","10 Films Free"]},
{id:17,name:"Nebula RGB Keyboard",cat:"Gaming",icon:"⌨️",img:U("photo-1618384887929-16ec33fab9ef"),price:5299,old:7499,rating:4.8,reviews:642,grad:"linear-gradient(135deg,#ddd6fe,#fbcfe8)",specs:["Gasket Mount","Knob Control","South-Facing RGB","Tri-Mode"]},
{id:18,name:"Gadget Hub Organizer Kit",cat:"Accessories",icon:"🧰",img:U("photo-1550009158-9ebf69173e03"),price:1299,old:1999,rating:4.6,reviews:876,grad:"linear-gradient(135deg,#e9d5ff,#fef3c7)",specs:["7-in-1 Hub","USB-C PD","HDMI 4K","Aluminium"]},
{id:19,name:"Creator Laptop Stand Pro",cat:"Accessories",icon:"💻",img:U("photo-1593642632823-8f785ba67e45"),price:2199,old:3299,rating:4.7,reviews:733,grad:"linear-gradient(135deg,#e0e7ff,#ddd6fe)",specs:["Aluminium","6 Angles","Foldable","Cooling Vents"]},
{id:20,name:"Galaxy Smartphone X14",cat:"Accessories",icon:"📱",img:U("photo-1511707171634-5f897ff02aa9"),price:32999,old:39999,rating:4.8,reviews:1567,grad:"linear-gradient(135deg,#c7d2fe,#f5d0fe)",specs:["120Hz AMOLED","108MP Camera","5000mAh","5G Ready"]},
{id:21,name:"Smart Glasses Audio",cat:"Wearables",icon:"🕶️",img:U("photo-1572635196237-14b3f281503f"),price:7499,old:10999,rating:4.6,reviews:298,grad:"linear-gradient(135deg,#fef3c7,#ddd6fe)",specs:["Open-Ear Audio","UV400","Voice Assistant","8h Battery"]},
{id:22,name:"Tech Backpack Anti-Theft",cat:"Accessories",icon:"🎒",img:U("photo-1553062407-98eeb64c6a62"),price:2799,old:4199,rating:4.8,reviews:1240,grad:"linear-gradient(135deg,#ddd6fe,#bfdbfe)",specs:["Laptop 15.6\"","USB Port","Waterproof","Anti-Theft"]},
{id:23,name:"Pro Lens Kit 50mm",cat:"Camera",icon:"🔭",img:U("photo-1617005082133-548c4dd27f35"),price:15499,old:19999,rating:4.9,reviews:187,grad:"linear-gradient(135deg,#e7e5e4,#e9d5ff)",specs:["f/1.8 Aperture","Auto Focus","Metal Mount","Bokeh King"]},
{id:24,name:"Circuit Dev Board Kit",cat:"Accessories",icon:"🔌",img:U("photo-1498049794561-7780e7231661"),price:3499,old:4799,rating:4.7,reviews:456,grad:"linear-gradient(135deg,#bbf7d0,#ddd6fe)",specs:["Wi-Fi + BT","Sensors Kit","USB-C","Learn IoT"]},
];
const CATS=[["All","✦"],["Audio","🎧"],["Wearables","⌚"],["Gaming","🎮"],["Camera","📷"],["Accessories","🔋"]];
const fmt=n=>"৳"+n.toLocaleString("en-IN");
let activeCat="All",query="",sort="featured";
const cart=new Map(),wishlist=new Set();
const $=s=>document.querySelector(s);
const grid=$("#productGrid");

function stars(r){const f=Math.round(r);return "★".repeat(f)+"☆".repeat(5-f)}
function renderCats(){
  $("#catRow").innerHTML=CATS.slice(1).map(([c,i])=>{
    const n=PRODUCTS.filter(p=>p.cat===c).length;
    return `<button class="cat-card ${activeCat===c?"active":""}" data-cat="${c}"><span>${i}</span><strong>${c}</strong><small>${n} gadgets</small></button>`}).join("");
  $("#filterRow").innerHTML=CATS.map(([c])=>`<button class="chip ${activeCat===c?"active":""}" data-cat="${c}">${c}</button>`).join("");
  document.querySelectorAll("[data-cat]").forEach(b=>b.onclick=()=>{activeCat=b.dataset.cat;renderCats();render()});
}
function visible(){
  let list=PRODUCTS.filter(p=>(activeCat==="All"||p.cat===activeCat)&&(p.name+" "+p.cat).toLowerCase().includes(query));
  if(sort==="price-low")list.sort((a,b)=>a.price-b.price);
  if(sort==="price-high")list.sort((a,b)=>b.price-a.price);
  if(sort==="rating")list.sort((a,b)=>b.rating-a.rating);
  if(sort==="discount")list.sort((a,b)=>(b.old-b.price)/b.old-(a.old-a.price)/a.old);
  return list;
}
function render(){
  const list=visible();
  $("#emptyMsg").hidden=list.length>0;
  grid.innerHTML=list.map((p,i)=>{
    const off=Math.round((p.old-p.price)/p.old*100);
    return `<article class="card tilt" style="animation-delay:${i*0.05}s">
      <div class="card-art" style="background:${p.grad}">
        <span class="off">-${off}%</span>
        <button class="heart ${wishlist.has(p.id)?"on":""}" data-wish="${p.id}" aria-label="Wishlist">${wishlist.has(p.id)?"♥":"♡"}</button>
        <b>${p.icon}</b>
        <img class="card-img" src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.remove()">
        <span class="shine"></span>
      </div>
      <div class="card-body">
        <small>${p.cat}</small>
        <h3 data-quick="${p.id}">${p.name}</h3>
        <div class="stars">${stars(p.rating)} <span>${p.rating} (${p.reviews.toLocaleString()})</span></div>
        <div class="price"><strong>${fmt(p.price)}</strong><s>${fmt(p.old)}</s></div>
        <div class="card-actions">
          <button class="btn btn-ghost" data-quick="${p.id}">Quick View</button>
          <button class="btn btn-primary" data-add="${p.id}">Add to Cart</button>
        </div>
      </div></article>`}).join("");
  bindCards();initTilt();
}
function bindCards(){
  document.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>addToCart(+b.dataset.add));
  document.querySelectorAll("[data-wish]").forEach(b=>b.onclick=()=>{
    const id=+b.dataset.wish;
    wishlist.has(id)?wishlist.delete(id):wishlist.add(id);
    toast(wishlist.has(id)?"Added to wishlist ♥":"Removed from wishlist");
    updateBadges();render();
  });
  document.querySelectorAll("[data-quick]").forEach(el=>el.onclick=()=>quickView(+el.dataset.quick));
}
function initTilt(){
  if(!matchMedia("(hover:hover) and (pointer:fine)").matches)return;
  document.querySelectorAll(".tilt").forEach(card=>{
    card.onmousemove=e=>{
      const r=card.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      card.style.transform=`perspective(800px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-6px)`;
    };
    card.onmouseleave=()=>card.style.transform="";
  });
}
function quickView(id){
  const p=PRODUCTS.find(x=>x.id===id),off=Math.round((p.old-p.price)/p.old*100);
  $("#quickContent").innerHTML=`
    <div class="quick-art" style="background:${p.grad}"><b>${p.icon}</b>
      <img class="card-img" src="${p.img}" alt="${p.name}" onerror="this.remove()"><span class="shine"></span></div>
    <small class="eyebrow">${p.cat} · -${off}% OFF</small>
    <h2>${p.name}</h2>
    <div class="stars">${stars(p.rating)} <span>${p.rating} · ${p.reviews.toLocaleString()} reviews</span></div>
    <div class="spec">${p.specs.map(s=>`<span>${s}</span>`).join("")}</div>
    <div class="price"><strong>${fmt(p.price)}</strong><s>${fmt(p.old)}</s></div>
    <button class="btn btn-primary btn-block" id="quickAdd">Add to Cart 🛒</button>`;
  openModal("#quickModal");
  $("#quickAdd").onclick=()=>{addToCart(id);closeAll()};
}
function addToCart(id){
  cart.set(id,(cart.get(id)||0)+1);
  updateBadges();renderCart();
  const btn=$("#cartBtn");btn.classList.remove("bounce");void btn.offsetWidth;btn.classList.add("bounce");
  toast(PRODUCTS.find(p=>p.id===id).name+" added to cart 🛒");
}
function cartTotals(){
  let sub=0,count=0;
  cart.forEach((q,id)=>{sub+=PRODUCTS.find(p=>p.id===id).price*q;count+=q});
  const delivery=sub===0?0:(sub>=3000?0:120);
  return{sub,delivery,total:sub+delivery,count};
}
function renderCart(){
  const box=$("#cartItems"),t=cartTotals();
  if(t.count===0){box.innerHTML=`<p class="empty">Your cart is empty 🛒<br>Add some gadgets!</p>`}
  else box.innerHTML=[...cart].map(([id,q])=>{
    const p=PRODUCTS.find(x=>x.id===id);
    return `<div class="cart-item">
      <div class="thumb" style="background:${p.grad}">${p.icon}<img class="card-img" src="${p.img}" alt="" onerror="this.remove()"></div>
      <div><h4>${p.name}</h4><span class="unit">${fmt(p.price)} each</span>
        <div class="qty"><button data-dec="${id}">−</button><strong>${q}</strong><button data-inc="${id}">+</button></div>
      </div>
      <div style="margin-left:auto;text-align:right"><strong>${fmt(p.price*q)}</strong><br>
      <button class="remove" data-remove="${id}" aria-label="Remove">🗑</button></div>
    </div>`}).join("");
  $("#subTotal").textContent=fmt(t.sub);
  $("#deliveryFee").textContent=t.delivery===0?(t.sub?"FREE":"৳0"):fmt(t.delivery);
  $("#grandTotal").textContent=fmt(t.total);
  $("#cartCount").textContent=t.count?`(${t.count})`:"";
  box.querySelectorAll("[data-inc]").forEach(b=>b.onclick=()=>{cart.set(+b.dataset.inc,cart.get(+b.dataset.inc)+1);syncCart()});
  box.querySelectorAll("[data-dec]").forEach(b=>b.onclick=()=>{const id=+b.dataset.dec,q=cart.get(id)-1;q<=0?cart.delete(id):cart.set(id,q);syncCart()});
  box.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{cart.delete(+b.dataset.remove);syncCart()});
}
function syncCart(){updateBadges();renderCart()}
function updateBadges(){
  $("#cartBadge").textContent=cartTotals().count;
  $("#wishBadge").textContent=wishlist.size;
}
function openModal(sel){closeAll(true);$(sel).classList.add("open");$("#overlay").classList.add("show")}
function closeAll(keepOverlay){
  document.querySelectorAll(".modal.open").forEach(m=>m.classList.remove("open"));
  $("#cartDrawer").classList.remove("open");
  if(!keepOverlay)$("#overlay").classList.remove("show");
}
let toastTimer;
function toast(msg){
  const t=$("#toast");t.textContent=msg;t.classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2400);
}
/* events */
$("#cartBtn").onclick=()=>{renderCart();$("#cartDrawer").classList.add("open");$("#overlay").classList.add("show")};
$("#wishBtn").onclick=()=>toast(wishlist.size?`You have ${wishlist.size} gadget(s) in wishlist ♥`:"Wishlist is empty — tap ♡ on a gadget");
$("#overlay").onclick=()=>closeAll();
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>closeAll());
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeAll()});
$("#searchBtn").onclick=()=>{$("#searchBar").classList.toggle("open");$("#searchInput").focus()};
$("#searchInput").oninput=e=>{query=e.target.value.trim().toLowerCase();render()};
$("#sortSelect").onchange=e=>{sort=e.target.value;render()};
$("#navToggle").onclick=()=>$("#navLinks").classList.toggle("open");
document.querySelectorAll(".nav-links a").forEach(a=>a.onclick=()=>{
  document.querySelectorAll(".nav-links a").forEach(x=>x.classList.remove("active"));
  a.classList.add("active");$("#navLinks").classList.remove("open");
});
function payable(){
  const t=cartTotals(),pay=document.querySelector('input[name=pay]:checked').value;
  return pay==="bKash"?Math.round(t.total*0.9):t.total;
}
$("#checkoutBtn").onclick=()=>{
  if(cartTotals().count===0)return toast("Cart is empty — add a gadget first");
  $("#checkoutForm").hidden=false;$("#orderSuccess").hidden=true;
  $("#coTotal").textContent=fmt(payable());
  openModal("#checkoutModal");
};
document.querySelectorAll('input[name=pay]').forEach(r=>r.onchange=()=>$("#coTotal").textContent=fmt(payable()));
$("#checkoutForm").onsubmit=e=>{
  e.preventDefault();
  const name=$("#coName").value.trim(),pay=document.querySelector('input[name=pay]:checked').value;
  const orderId="GK"+Date.now().toString(36).toUpperCase().slice(-6);
  const total=payable();
  $("#checkoutForm").hidden=true;
  const s=$("#orderSuccess");s.hidden=false;
  s.innerHTML=`<div class="success"><div class="big">🎉</div><h2>Order Placed!</h2>
    <p>Thank you, <strong>${name}</strong>!<br>Order ID: <strong>${orderId}</strong><br>
    Payment: ${pay} · Payable: <strong>${fmt(total)}</strong><br>
    Delivery within 2–3 days. We will call to confirm.</p>
    <button class="btn btn-primary" onclick="document.querySelectorAll('.modal.open').forEach(m=>m.classList.remove('open'));document.getElementById('overlay').classList.remove('show')">Continue Shopping</button></div>`;
  cart.clear();syncCart();
};
/* scroll reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".feature,.cat-card,.deal,.creator,.section-head").forEach(el=>{el.classList.add("reveal");io.observe(el)});
renderCats();render();renderCart();updateBadges();

/* dark / light mode */
(function(){
  const btn=document.getElementById("themeToggle");
  function apply(t){
    if(t==="dark")document.documentElement.dataset.theme="dark";
    else delete document.documentElement.dataset.theme;
    btn.textContent=t==="dark"?"☀":"☾";
    btn.setAttribute("aria-label",t==="dark"?"Switch to light mode":"Switch to dark mode");
    try{localStorage.setItem("gadgetkart-theme",t)}catch(e){}
  }
  apply(document.documentElement.dataset.theme==="dark"?"dark":"light");
  btn.onclick=()=>apply(document.documentElement.dataset.theme==="dark"?"light":"dark");
})();

/* v3 premium micro-interactions */
(function(){
  const fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* nav shadow on scroll */
  const nav=document.querySelector(".nav-wrap");
  const onScroll=()=>nav.classList.toggle("scrolled",scrollY>24);
  addEventListener("scroll",onScroll,{passive:true});onScroll();
  /* hero mouse parallax */
  const hero=document.querySelector(".hero"),visual=document.querySelector(".hero-visual");
  if(fine&&!reduced&&hero&&visual){
    hero.addEventListener("mousemove",e=>{
      const r=hero.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      visual.style.transform=`translate(${x*14}px,${y*10}px)`;
      visual.querySelectorAll(".float-chip").forEach((c,i)=>{
        c.style.translate=`${x*(10+i*7)}px ${y*(8+i*5)}px`;
      });
    });
    hero.addEventListener("mouseleave",()=>{
      visual.style.transform="";
      visual.querySelectorAll(".float-chip").forEach(c=>c.style.translate="");
    });
    visual.style.transition="transform .35s cubic-bezier(.22,.9,.28,1)";
  }
  /* count-up hero stats */
  document.querySelectorAll(".hero-stats strong").forEach(el=>{
    const m=el.textContent.match(/^([\d.]+)(.*)$/);if(!m||reduced)return;
    const target=parseFloat(m[1]),suffix=m[2],dec=m[1].includes(".")?1:0,t0=performance.now();
    const tick=t=>{const p=Math.min((t-t0)/1300,1),e=1-Math.pow(1-p,3);
      el.textContent=(target*e).toFixed(dec)+suffix;
      if(p<1)requestAnimationFrame(tick)};
    requestAnimationFrame(tick);
  });
  /* reveal stagger */
  document.querySelectorAll(".feature,.cat-card").forEach((el,i)=>el.style.setProperty("--rd",(i%6)*0.07+"s"));
})();
