// نافذه تسجيل الخروج
function openLogout(){
    document.getElementById("logoutModal").style.display="flex";
}

function closeLogout(){
    document.getElementById("logoutModal").style.display="none";
}

function logout(){
    window.location.href="logout-success.html";
}

window.onclick=function(event){
    let modal=document.getElementById("logoutModal");
    if(event.target==modal){
        modal.style.display="none";
    }
}

// البحث عن المجوهرات
const search = document.getElementById("searchInput");
const cards = document.querySelectorAll(".card");
if(search){
search.addEventListener("keyup",()=>{
let value = search.value.toLowerCase();
cards.forEach(card=>{
let title = card.querySelector("h3").textContent.toLowerCase();
if(title.includes(value)){
card.style.display="block";
}else{
card.style.display="none";}
 });
   });
    }

// المفضله
const hearts=document.querySelectorAll(".fa-heart");
hearts.forEach(heart=>{
heart.addEventListener("click",()=>{
heart.classList.toggle("fa-solid");
// اعطينا الاكتف ستايل 
heart.classList.toggle("active");
});
});

// عداد السلة
const cartIcon =document.querySelector(".cart-icon span");
let cart =JSON.parse(localStorage.getItem("cart")) || [];
updateCartCount();
// تحديث  عداد السله     
function updateCartCount(){
let total=0;
cart.forEach(item=>{total += item.quantity;});
cartIcon.innerHTML=total;

// إخفاء الدائرة إذا كانت فارغة
if(total===0){
    cartIcon.style.display="none";
}else{
    cartIcon.style.display="flex";}
}

// اضافه للسله
document.querySelectorAll(".add-cart").forEach(btn=>{
btn.addEventListener("click",function(){
let card=this.closest(".card");
let product={
name:card.querySelector("h3").innerText,
price:parseFloat(
card.querySelector(".price")
.innerText
.replace("SAR","")
.replace(/,/g,'')
),
image:card.querySelector("img").src,
quantity:1
};
let existing=cart.find(item=>item.name===product.name
);
if(existing){
existing.quantity++;
}else{
cart.push(product);
}
saveCart();});
});

// البحث في السلة
const search1 = document.querySelector(".cart-search input");
if(search1){
search1.addEventListener("keyup",()=>{
let value=search1.value.toLowerCase();
document.querySelectorAll(".cart-item").forEach(item=>{
let title=item.querySelector("h3")
.textContent.toLowerCase();
if(title.includes(value)){
item.style.display="flex";
}else{
item.style.display="none";}
 });
   });
     }

function saveEvents(){
// زيادة
document.querySelectorAll(".plus").forEach(btn=>{btn.onclick=function(){
let id=this.dataset.id;
cart[id].quantity++;
updateCartCount();
saveCart();};
});
// نقصان
document.querySelectorAll(".minus").forEach(btn=>{btn.onclick=function(){
let id=this.dataset.id;
if(
cart[id].quantity>1){
cart[id].quantity--;
updateCartCount();
saveCart();}};
});
// حذف
document.querySelectorAll(".delete").forEach(btn=>{btn.onclick=function(){
let id=this.dataset.id;
cart.splice(id,1);
updateCartCount();
saveCart();};
});
}

function saveCart(){
localStorage.setItem("cart",JSON.stringify(cart));
updateCartCount();
if(typeof displayCart==="function"){
displayCart();
}}

const cartTable=document.querySelector(".cart-table");
if(cartTable){
displayCart();
}

// عرض  السلة  
function displayCart(){
document.querySelectorAll(".cart-item").forEach(item=>item.remove());
let total=0;
cart.forEach((product,index)=>{
let amount=product.price*product.quantity;
total+=amount;
cartTable.innerHTML+=`
<div class="cart-item">
<div class="item">
<img src="${product.image}">
<div>
<h3>${product.name}</h3>
</div>
</div>
<div class="quantity">
<button class="minus"
data-id="${index}">
-
</button>
<span class="quantity1">
${product.quantity}
</span>
<button class="plus"
data-id="${index}">
+
</button>
</div>
<span class="price">
${product.price.toLocaleString('en-US')} SAR
</span>
<span class="amount">
${amount.toLocaleString('en-US')} SAR
</span>
<i class="fas fa-trash delete"
data-id="${index}">
</i>
</div>
`;});
document.querySelector(".cart-footer h2").innerHTML=`Total:${total.toLocaleString('en-US')}SAR`;
saveEvents();
}

// جزء الدفع
const checkout=document.querySelector(".checkout-btn");
checkout.onclick=function(){alert("Thank you for your purchase!");}

