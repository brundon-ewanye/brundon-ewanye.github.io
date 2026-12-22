(function(){
var root=document.documentElement,tg=document.getElementById("theme");
function setT(t){if(t==="light"){root.setAttribute("data-theme","light");tg.textContent="☾"}else{root.setAttribute("data-theme","dark");tg.textContent="☀"}}
try{var s=localStorage.getItem("theme");if(s)setT(s)}catch(e){}
tg.addEventListener("click",function(){var n=root.getAttribute("data-theme")==="dark"?"light":"dark";setT(n);try{localStorage.setItem("theme",n)}catch(e){}});
var dd=document.querySelector(".dd"),b=document.getElementById("ddb");
b.addEventListener("click",function(e){e.stopPropagation();var o=dd.classList.toggle("open");b.setAttribute("aria-expanded",o)});
document.addEventListener("click",function(){dd.classList.remove("open")});
document.querySelectorAll(".menu a").forEach(function(a){a.addEventListener("click",function(){dd.classList.remove("open")})});
document.querySelectorAll(".skill, .pj").forEach(function(c){
 function t(e){if(e.target.closest("a"))return;var o=c.classList.toggle("open");c.setAttribute("aria-expanded",o)}
 c.addEventListener("click",t);
 c.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();t(e)}});
});
var secs=[].slice.call(document.querySelectorAll("section")),cnt=document.getElementById("cnt");
function upd(){var y=window.scrollY+window.innerHeight*0.4,i=0;secs.forEach(function(s,k){if(s.offsetTop<=y)i=k});
 cnt.textContent=("0"+(i+1)).slice(-2)+" / "+("0"+secs.length).slice(-2)}
window.addEventListener("scroll",upd,{passive:true});upd();
})();
