const foods = [
 {id:1,name:"پیتزا مخصوص",category:"پیتزا",description:"پنیر کش‌دار، قارچ، فلفل دلمه‌ای و مواد تازه",price:250000,emoji:"🍕",tag:"محبوب"},
 {id:2,name:"پیتزا پپرونی",category:"پیتزا",description:"پپرونی خوش‌طعم با پنیر فراوان",price:280000,emoji:"🍕",tag:"پرطرفدار"},
 {id:3,name:"همبرگر مخصوص",category:"برگر",description:"گوشت، کاهو، گوجه و سس مخصوص",price:180000,emoji:"🍔",tag:"پیشنهاد ما"},
 {id:4,name:"چیزبرگر",category:"برگر",description:"همبرگر آبدار با پنیر و سبزیجات تازه",price:210000,emoji:"🍔",tag:""},
 {id:5,name:"مرغ سوخاری",category:"سوخاری",description:"مرغ سوخاری ترد با ادویه مخصوص",price:220000,emoji:"🍗",tag:"محبوب"},
 {id:6,name:"فیله سوخاری",category:"سوخاری",description:"فیله مرغ ترد و تازه",price:195000,emoji:"🍗",tag:""},
 {id:7,name:"سیب‌زمینی سرخ‌کرده",category:"سوخاری",description:"سیب‌زمینی طلایی با سس دلخواه",price:95000,emoji:"🍟",tag:""},
 {id:8,name:"نوشابه",category:"نوشیدنی",description:"نوشیدنی خنک برای کنار غذای شما",price:35000,emoji:"🥤",tag:""},
 {id:9,name:"دوغ",category:"نوشیدنی",description:"دوغ خنک و خوش‌طعم",price:30000,emoji:"🥛",tag:""}
];
let cart = [];
let activeCategory = "همه";
const $ = id => document.getElementById(id);
const money = n => new Intl.NumberFormat("fa-IR").format(n) + " تومان";
function renderFoods(){
 const query = $("searchInput").value.trim().toLowerCase();
 const filtered = foods.filter(f => (activeCategory==="همه" || f.category===activeCategory) && (f.name.toLowerCase().includes(query) || f.description.toLowerCase().includes(query)));
 $("foodGrid").innerHTML = filtered.map(f => `<article class="food-card"><div class="food-picture"><span>${f.emoji}</span>${f.tag?`<span class="food-tag">${f.tag}</span>`:""}</div><div class="food-info"><h3>${f.name}</h3><p>${f.description}</p><div class="food-bottom"><span class="price">${money(f.price)}</span><button class="add-btn" data-add="${f.id}">+ افزودن به سبد</button></div></div></article>`).join("");
 $("emptyState").hidden = filtered.length !== 0;
}
function renderCart(){
 const count = cart.reduce((sum,item)=>sum+item.qty,0);
 const total = cart.reduce((sum,item)=>sum+item.price*item.qty,0);
 $("cartCount").textContent = new Intl.NumberFormat("fa-IR").format(count);
 $("cartTotal").textContent = money(total);
 $("checkoutTotal").textContent = money(total);
 $("cartItems").innerHTML = cart.length ? cart.map(item=>`<div class="cart-item"><div class="cart-emoji">${item.emoji}</div><div><h4>${item.name}</h4><small>${money(item.price)}</small><div class="qty"><button data-minus="${item.id}" aria-label="کم کردن">−</button><b>${new Intl.NumberFormat("fa-IR").format(item.qty)}</b><button data-plus="${item.id}" aria-label="زیاد کردن">+</button></div></div><button class="remove-btn" data-remove="${item.id}">حذف</button></div>`).join("") : `<div class="empty-state">🛒<br>سبد خریدت هنوز خالیه.<br>از منو غذای مورد علاقه‌ات رو انتخاب کن.</div>`;
 $("checkoutBtn").disabled = cart.length===0;
 $("checkoutBtn").style.opacity = cart.length===0 ? ".5" : "1";
}
function toast(message){$("toast").textContent=message;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2200)}
function openCart(){$("cartDrawer").classList.add("open");$("overlay").classList.add("show")}
function closeCart(){$("cartDrawer").classList.remove("open");$("overlay").classList.remove("show")}
function closeModal(){$("checkoutModal").classList.remove("show");$("overlay").classList.remove("show")}
$("filters").addEventListener("click",e=>{const btn=e.target.closest("[data-category]");if(!btn)return;activeCategory=btn.dataset.category;document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===btn));renderFoods()});
$("searchInput").addEventListener("input",renderFoods);
$("foodGrid").addEventListener("click",e=>{const btn=e.target.closest("[data-add]");if(!btn)return;const id=Number(btn.dataset.add);const found=cart.find(x=>x.id===id);if(found)found.qty++;else cart.push({...foods.find(x=>x.id===id),qty:1});renderCart();toast("به سبد خرید اضافه شد")});
$("cartItems").addEventListener("click",e=>{const plus=e.target.closest("[data-plus]"),minus=e.target.closest("[data-minus]"),remove=e.target.closest("[data-remove]");if(plus){const x=cart.find(i=>i.id===Number(plus.dataset.plus));x.qty++}if(minus){const x=cart.find(i=>i.id===Number(minus.dataset.minus));x.qty--;if(x.qty<=0)cart=cart.filter(i=>i.id!==x.id)}if(remove)cart=cart.filter(i=>i.id!==Number(remove.dataset.remove));renderCart()});
$("openCart").addEventListener("click",openCart);$("closeCart").addEventListener("click",closeCart);$("continueShopping").addEventListener("click",closeCart);$("overlay").addEventListener("click",()=>{closeCart();closeModal()});
$("checkoutBtn").addEventListener("click",()=>{if(!cart.length)return;closeCart();$("checkoutModal").classList.add("show");$("overlay").classList.add("show")});
$("closeModal").addEventListener("click",closeModal);
$("checkoutForm").addEventListener("submit",e=>{e.preventDefault();const payment=e.target.elements.payment.value;if(payment.includes("آنلاین")){toast("پرداخت آنلاین هنوز فعال نیست؛ روش پرداخت دیگری انتخاب کن.");return}const data=Object.fromEntries(new FormData(e.target).entries());const order={...data,items:cart.map(i=>({name:i.name,qty:i.qty,price:i.price})),total:cart.reduce((s,i)=>s+i.price*i.qty,0),createdAt:new Date().toISOString()};try{const old=JSON.parse(localStorage.getItem("restaurantOrders")||"[]");old.push(order);localStorage.setItem("restaurantOrders",JSON.stringify(old))}catch(err){/* ذخیره محلی در بعضی مرورگرها ممکن است غیرفعال باشد */}cart=[];renderCart();e.target.reset();closeModal();toast("سفارش نمایشی ثبت شد. این سفارش به رستوران ارسال نشده است.")});
renderFoods();renderCart();
