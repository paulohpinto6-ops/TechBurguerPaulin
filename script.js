const products=[
{id:1,name:"TechBurger Classic",category:"Clássicos",price:28.90,img:"assets/classic.jpg",desc:"Blend 150g, queijo cheddar, alface, tomate, cebola caramelizada"},
{id:2,name:"Double Stack",category:"Especiais",price:38.90,img:"assets/double.jpg",desc:"Dois blends 120g, queijo americano duplo, bacon crocante, molho especial",badge:"Mais Vendido"},
{id:3,name:"Smash Burger",category:"Especiais",price:34.50,img:"assets/smash.jpg",desc:"Blend 180g smash, gruyère, picles artesanal, mostarda dijon",badge:"Novo",badgeClass:"purple"},
{id:4,name:"Veggie Tech",category:"Vegano",price:31.90,img:"assets/veggie.jpg",desc:"Blend de grão-de-bico, queijo vegano, rúcula, tomate seco, pesto",badge:"Vegano",badgeClass:"green"},
{id:5,name:"Bacon Lovers",category:"Clássicos",price:36.90,img:"assets/bacon.jpg",desc:"Blend 150g, bacon defumado, cheddar, cebola crispy, molho barbecue"},
{id:6,name:"Combo Tech",category:"Combos",price:44.90,img:"assets/combo.jpg",desc:"TechBurger Classic + fritas crocantes + refrigerante 400ml",badge:"Combo"}
];
let currentCategory="Todos",cart=[],modalProduct=null;
const grid=document.getElementById("productGrid");
function money(v){return v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});}
function render(){
  const list=currentCategory==="Todos"?products:products.filter(p=>p.category===currentCategory);
  grid.innerHTML=list.map(p=>`<article class="product-card">
    <div class="product-image-wrap"><img class="product-image" src="${p.img}" alt="${p.name}">${p.badge?`<span class="badge ${p.badgeClass||""}">${p.badge}</span>`:""}</div>
    <div class="product-info"><h3 class="product-title">${p.name}</h3><p class="product-desc">${p.desc}</p>
      <div class="product-bottom"><strong class="price">${money(p.price)}</strong><div class="actions">
        <button class="small-btn customize" data-id="${p.id}">Personalizar</button><button class="small-btn add-btn add" data-id="${p.id}">Adicionar</button>
      </div></div>
    </div></article>`).join("");
  document.querySelectorAll(".add").forEach(b=>b.onclick=()=>addToCart(Number(b.dataset.id)));
  document.querySelectorAll(".customize").forEach(b=>b.onclick=()=>openModal(Number(b.dataset.id)));
}
document.querySelectorAll(".category").forEach(b=>b.onclick=()=>{document.querySelectorAll(".category").forEach(x=>x.classList.remove("active"));b.classList.add("active");currentCategory=b.dataset.category;render()});
function addToCart(id){const p=products.find(x=>x.id===id);cart.push(p);updateCart();showToast(`${p.name} adicionado!`)}
function updateCart(){
 document.getElementById("cartCount").textContent=cart.length;
 document.getElementById("cartButton").classList.toggle("has-items",cart.length>0);
 const box=document.getElementById("cartItems");
 box.innerHTML=cart.length?cart.map((p,i)=>`<div class="cart-line"><span>${i+1}. ${p.name}</span><b>${money(p.price)}</b></div>`).join(""):`<div class="empty">Seu carrinho está vazio.</div>`;
 document.getElementById("cartTotal").textContent=money(cart.reduce((s,p)=>s+p.price,0));
}
function openModal(id){const p=products.find(x=>x.id===id);modalProduct=p;document.getElementById("modalImage").src=p.img;document.getElementById("modalImage").alt=p.name;document.getElementById("modalTitle").textContent=p.name;document.getElementById("modalDesc").textContent=p.desc;document.getElementById("modalPrice").textContent=money(p.price);document.getElementById("modalBackdrop").classList.add("open")}
document.getElementById("closeModal").onclick=()=>document.getElementById("modalBackdrop").classList.remove("open");
document.getElementById("modalBackdrop").onclick=e=>{if(e.target.id==="modalBackdrop")e.currentTarget.classList.remove("open")};
document.getElementById("modalAdd").onclick=()=>{if(modalProduct)addToCart(modalProduct.id);document.getElementById("modalBackdrop").classList.remove("open")};
document.getElementById("cartButton").onclick=()=>document.getElementById("cartPanel").classList.add("open");
document.getElementById("closeCart").onclick=()=>document.getElementById("cartPanel").classList.remove("open");
document.getElementById("checkout").onclick=()=>{if(!cart.length)return showToast("Adicione um produto ao carrinho.");showToast("Pedido encaminhado para pagamento!");};
function showToast(t){const x=document.getElementById("toast");x.textContent=t;x.classList.add("show");setTimeout(()=>x.classList.remove("show"),1800)}
const views={cliente:"clienteView",cozinha:"cozinhaView",dashboard:"dashboardView",relatorios:"relatoriosView"};
document.querySelectorAll(".nav-tab").forEach(btn=>btn.onclick=()=>{document.querySelectorAll(".nav-tab").forEach(x=>x.classList.remove("active"));btn.classList.add("active");Object.values(views).forEach(id=>document.getElementById(id).style.display="none");document.getElementById(views[btn.dataset.view]).style.display=btn.dataset.view==="cliente"?"block":"block";});
render();updateCart();