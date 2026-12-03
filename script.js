// Twinkling Treats website interactions. Update the two settings below before publishing.
const BUSINESS_WHATSAPP = "917709546605"; // Example format: 919876543210 (country code + number, digits only)
const INSTAGRAM_URL = "https://www.instagram.com/twinklingtreats.official/";

const products = [
{id:1,name:"Chocolate Truffle Cake",category:"Cakes",emoji:"🎂",desc:"A rich, chocolatey celebration favourite.",tag:"Bestseller"},
{id:2,name:"Pistachio Cake",category:"Cakes",emoji:"🍰",desc:"A delicate nutty treat for special moments.",tag:"Customer favourite"},
{id:3,name:"Rasmalai Cake",category:"Cakes",emoji:"🧁",desc:"A festive fusion of creamy, fragrant flavours.",tag:"Special"},
{id:4,name:"Fudgy Chocolate Brownie",category:"Brownies",emoji:"🍫",desc:"Deep cocoa flavour with a soft, fudgy centre.",tag:"Rich & fudgy"},
{id:5,name:"Classic Walnut Brownie",category:"Brownies",emoji:"🍪",desc:"A chocolate bite with a little crunch.",tag:""},
{id:6,name:"Ragi Crunch Cookies",category:"Cookies",emoji:"🥠",desc:"A crisp tea-time companion with a wholesome twist.",tag:"Tea-time"},
{id:7,name:"Choco Chip Cookies",category:"Cookies",emoji:"🍪",desc:"Golden, buttery cookies dotted with chocolate.",tag:""},
{id:8,name:"Handcrafted Chocolates",category:"Chocolates",emoji:"🍬",desc:"Little handmade bites, lovely for gifting.",tag:"Gift idea"}
];
const reviews=[
{quote:"The cake was beautiful, fresh and absolutely delicious. Everyone loved it!",author:"A happy customer"},
{quote:"Such lovely presentation and attention to detail. Will definitely order again.",author:"A happy customer"},
{quote:"A perfect treat for our celebration. You can feel the care in every bite.",author:"A happy customer"}
];
let cart=[],reviewIndex=0,toastTimer;
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2300)}
function validWhatsApp(){return /^\\d{10,15}$/.test(BUSINESS_WHATSAPP)}
function sendWhatsApp(msg){if(!validWhatsApp()){toast("Add your WhatsApp number in script.js first.");return}window.open("https://wa.me/"+BUSINESS_WHATSAPP+"?text="+encodeURIComponent(msg),"_blank","noopener")}
function renderProducts(filter="All"){
 const list=filter==="All"?products:products.filter(p=>p.category===filter);
 $("#productGrid").innerHTML=list.map(p=>`<article class="product"><div class="product-art">${p.emoji}${p.tag?`<small>${p.tag}</small>`:""}</div><div class="product-info"><h3>${p.name}</h3><p>${p.desc}</p><div class="product-bottom"><span class="price">Price on enquiry</span><button class="add" data-add="${p.id}">Add to bag +</button></div></div></article>`).join("");
}
function renderCart(){
 $("#count").textContent=cart.reduce((n,p)=>n+p.qty,0);
 if(!cart.length){$("#bagItems").innerHTML='<p class="empty">Your bag is waiting for something sweet. Add a treat to get started ♡</p>';$("#bagSummary").textContent="Your bag is waiting for something sweet.";$("#checkout").disabled=true;$("#checkout").style.opacity=".5";return}
 $("#bagItems").innerHTML=cart.map(p=>`<div class="bag-line"><div class="bag-emoji">${p.emoji}</div><div><h4>${p.name}</h4><small>Price confirmed on enquiry</small><div class="qty"><button data-qty="${p.id}" data-delta="-1">−</button><span>${p.qty}</span><button data-qty="${p.id}" data-delta="1">+</button></div></div><button class="remove" data-remove="${p.id}">Remove</button></div>`).join("");
 $("#bagSummary").textContent=cart.reduce((n,p)=>n+p.qty,0)+" item(s) selected · Pricing and availability will be confirmed.";
 $("#checkout").disabled=false;$("#checkout").style.opacity="1";
}
function addProduct(id){const p=products.find(x=>x.id===Number(id));if(!p)return;const found=cart.find(x=>x.id===p.id);if(found)found.qty++;else cart.push({...p,qty:1});renderCart();toast(p.name+" added to your bag")}
function openBag(){$("#drawer").classList.add("open");$("#shade").classList.add("show");$("#drawer").setAttribute("aria-hidden","false")}
function closeBag(){$("#drawer").classList.remove("open");$("#shade").classList.remove("show");$("#drawer").setAttribute("aria-hidden","true")}
$("#filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;$$("[data-filter]").forEach(x=>x.classList.toggle("active",x===b));renderProducts(b.dataset.filter)});
$("#productGrid").addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b)addProduct(b.dataset.add)});
$("#openBag").addEventListener("click",openBag);$("#closeBag").addEventListener("click",closeBag);$("#shade").addEventListener("click",closeBag);
$("#bagItems").addEventListener("click",e=>{const q=e.target.closest("[data-qty]"),r=e.target.closest("[data-remove]");if(q){const p=cart.find(x=>x.id===Number(q.dataset.qty));p.qty+=Number(q.dataset.delta);if(p.qty<1)cart=cart.filter(x=>x.id!==p.id);renderCart()}if(r){cart=cart.filter(x=>x.id!==Number(r.dataset.remove));renderCart()}});
$("#checkout").addEventListener("click",()=>{if(!cart.length)return;const lines=cart.map(p=>`• ${p.name} × ${p.qty}`).join("\\n");sendWhatsApp("Hello Twinkling Treats! I'd like to enquire about an order:\\n\\n"+lines+"\\n\\nPlease share pricing and availability. Thank you!")});
function formData(form){return Object.fromEntries(new FormData(form).entries())}
$("#cakeForm").addEventListener("submit",e=>{e.preventDefault();const d=formData(e.currentTarget);sendWhatsApp(`Hello Twinkling Treats! Custom cake enquiry:\\nName: ${d.name}\\nOccasion: ${d.occasion}\\nFlavour: ${d.flavour||"Not decided"}\\nWeight: ${d.weight||"Not decided"}\\nDetails: ${d.details||"To discuss"}`)});
$("#contactForm").addEventListener("submit",e=>{e.preventDefault();const d=formData(e.currentTarget);sendWhatsApp(`Hello Twinkling Treats! Website enquiry:\\nName: ${d.name}\\nContact: ${d.contact}\\nTopic: ${d.topic}\\nMessage: ${d.message}`)});
$("#career").addEventListener("click",()=>sendWhatsApp("Hello Twinkling Treats! I am interested in career or collaboration opportunities. Please share more details."));
function drawReview(){const r=reviews[reviewIndex];$("#quote").textContent="“"+r.quote+"”";$("#author").textContent="— "+r.author;$("#dots").innerHTML=reviews.map((_,i)=>`<button class="${i===reviewIndex?"active":""}" data-review="${i}" aria-label="Show review ${i+1}"></button>`).join("")}
function stepReview(n){reviewIndex=(reviewIndex+n+reviews.length)%reviews.length;drawReview()}
$("#prev").addEventListener("click",()=>stepReview(-1));$("#next").addEventListener("click",()=>stepReview(1));$("#dots").addEventListener("click",e=>{const b=e.target.closest("[data-review]");if(b){reviewIndex=Number(b.dataset.review);drawReview()}});
$("#menu").addEventListener("click",()=>{$("#nav").classList.toggle("open");$("#menu").textContent=$("#nav").classList.contains("open")?"×":"☰"});
$("#nav").addEventListener("click",e=>{if(e.target.closest("a")){$("#nav").classList.remove("open");$("#menu").textContent="☰"}});
$("#year").textContent=new Date().getFullYear();$("#instagram").href=INSTAGRAM_URL;
$("#instagram").textContent=INSTAGRAM_URL.includes("YOUR_INSTAGRAM")?"@YOUR_INSTAGRAM_HANDLE ↗":"Visit our Instagram ↗";
$("#waFloat").href=validWhatsApp()?"https://wa.me/"+BUSINESS_WHATSAPP:"#contact";
$("#waFloat").addEventListener("click",e=>{if(!validWhatsApp()){e.preventDefault();toast("Add your WhatsApp number in script.js to activate chat.")}});
renderProducts();renderCart();drawReview();
