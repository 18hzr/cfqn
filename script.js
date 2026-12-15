// светлячки
var f=document.getElementById("flies");
if(f){for(var i=0;i<18;i++){var s=document.createElement("span");
s.style.left=Math.random()*100+"%";s.style.top=(40+Math.random()*60)+"%";
s.style.animationDuration=(6+Math.random()*8)+"s";s.style.animationDelay=(Math.random()*8)+"s";f.appendChild(s);}}
// корзина
var count=0;try{count=parseInt(localStorage.getItem("cart")||"0")||0;}catch(e){}
var cc=document.getElementById("cartCount");
function show(){if(cc)cc.textContent=count;}
function toast(t){var el=document.getElementById("toast");el.textContent=t;el.classList.add("show");setTimeout(function(){el.classList.remove("show");},2200);}
show();
document.querySelectorAll(".buy").forEach(function(b){b.onclick=function(){
count++;try{localStorage.setItem("cart",count);}catch(e){}show();toast("🐸 «"+b.dataset.name+"» в корзине!");};});
// фильтр каталога
var fb=document.querySelectorAll(".filters button");
fb.forEach(function(b){b.onclick=function(){
fb.forEach(function(x){x.classList.remove("on");});b.classList.add("on");
document.querySelectorAll(".card[data-cat]").forEach(function(c){
c.classList.toggle("hide",b.dataset.f!=="all"&&c.dataset.cat!==b.dataset.f);});};});
// промокод
var p=document.getElementById("promo");
if(p){p.onclick=function(){try{navigator.clipboard.writeText("БОЛОТО10");}catch(e){}toast("Промокод БОЛОТО10 скопирован!");};}
// форма
var fm=document.getElementById("msgform");
if(fm){fm.onsubmit=function(e){e.preventDefault();toast("Спасибо! Сова-почтальон уже летит 🦉");fm.reset();};}
var y=document.getElementById("year");if(y){y.textContent=new Date().getFullYear();}
