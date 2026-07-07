const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/PASTE-YOUR-GOOGLE-FORM-LINK-HERE/viewform";

const products = [
  {name:"Tirzepatide", strength:"15mg", category:"Weight Loss", price:380},
  {name:"Tirzepatide", strength:"30mg", category:"Weight Loss", price:510},
  {name:"Retatrutide", strength:"30mg", category:"Weight Loss", price:820},
  {name:"Cagrilintide", strength:"5mg", category:"Weight Loss", price:520},
  {name:"GHK-Cu", strength:"100mg", category:"Skin & Glow", price:260},
  {name:"SNAP-8", strength:"10mg", category:"Skin & Glow", price:360},
  {name:"KPV", strength:"10mg", category:"Recovery", price:360},
  {name:"BPC-157 + TB-500", strength:"10mg", category:"Recovery", price:650},
  {name:"NAD+", strength:"500mg", category:"Wellness", price:580},
  {name:"MOTS-C", strength:"40mg", category:"Wellness", price:700},
  {name:"Lipo-C B12", strength:"10ml", category:"Wellness", price:480},
  {name:"Bac Water", strength:"5ml", category:"Supplies", price:90}
];

let selectedCategory = "All";
let cart = JSON.parse(localStorage.getItem("gpcCart") || "[]");
const peso = n => "₱" + n.toLocaleString("en-PH");

function renderCategories(){
  const cats=["All",...new Set(products.map(p=>p.category))];
  document.getElementById("categories").innerHTML=cats.map(c=>`<button class="chip ${c===selectedCategory?'active':''}" onclick="setCategory('${c}')">${c}</button>`).join("");
}
function setCategory(c){selectedCategory=c;renderCategories();renderProducts();}
function renderProducts(){
  const q=document.getElementById("search").value.toLowerCase();
  const filtered=products.filter(p=>(selectedCategory==="All"||p.category===selectedCategory)&&`${p.name} ${p.strength} ${p.category}`.toLowerCase().includes(q));
  document.getElementById("products").innerHTML=filtered.map((p,i)=>`<article class="product"><div class="vial">💉</div><span class="tag">${p.category}</span><h3>${p.name}</h3><p>${p.strength}</p><div class="price">${peso(p.price)}</div><div class="qty"><input id="qty-${i}" type="number" min="1" value="1"><button class="btn" onclick='addToCart(${JSON.stringify(p)}, document.getElementById("qty-${i}").value)'>Add</button></div></article>`).join("")||"<p>No products found.</p>";
}
function addToCart(p,qty){qty=Math.max(1,parseInt(qty||1));const key=p.name+p.strength;const existing=cart.find(x=>x.key===key);if(existing)existing.qty+=qty;else cart.push({...p,key,qty});saveCart();}
function removeItem(key){cart=cart.filter(x=>x.key!==key);saveCart();}
function saveCart(){localStorage.setItem("gpcCart",JSON.stringify(cart));renderCart();}
function renderCart(){
  const box=document.getElementById("cartItems");
  if(!cart.length){box.innerHTML="<p>Your cart is empty.</p>";} else {box.innerHTML=cart.map(x=>`<div class="cart-item"><div><b>${x.name}</b><br><small>${x.strength} × ${x.qty}</small></div><div><b>${peso(x.price*x.qty)}</b><br><button class="clear" onclick="removeItem('${x.key}')">Remove</button></div></div>`).join("");}
  document.getElementById("cartTotal").textContent=peso(cart.reduce((s,x)=>s+x.price*x.qty,0));
}
document.getElementById("search").addEventListener("input",renderProducts);
document.getElementById("clearBtn").onclick=()=>{cart=[];saveCart();};
document.getElementById("orderBtn").onclick=()=>{
  const summary=cart.map(x=>`${x.name} ${x.strength} x${x.qty} = ${peso(x.price*x.qty)}`).join("%0A");
  if(!cart.length) return alert("Please add items to cart first.");
  if(GOOGLE_FORM_URL.includes("PASTE-YOUR")) return alert("Paste your Google Form link in script.js first.\n\nCart summary:\n"+decodeURIComponent(summary));
  window.open(GOOGLE_FORM_URL+"?usp=pp_url&entry.000000="+summary,"_blank");
};
function countdown(){
  const end=new Date("2026-07-12T23:59:00+08:00").getTime(); const now=Date.now(); const d=end-now;
  if(d<=0){document.getElementById("countdown").textContent="Closed";return;}
  const days=Math.floor(d/86400000), hrs=Math.floor(d%86400000/3600000), mins=Math.floor(d%3600000/60000);
  document.getElementById("countdown").textContent=`${days}d ${hrs}h ${mins}m`;
}
renderCategories();renderProducts();renderCart();countdown();setInterval(countdown,60000);
