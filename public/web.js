/* Común a index.html y inspirate.html: menú, aparición de bloques y barra de lectura */
{
document.documentElement.classList.add('js');
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});document.querySelectorAll('.rv').forEach(el=>io.observe(el))}
else document.querySelectorAll('.rv').forEach(el=>el.classList.add('in'));

/* menú en pantallas pequeñas */
const mb=document.getElementById('mb'),menu=document.getElementById('menu');
const openMenu=on=>{menu.classList.toggle('on',on);mb.setAttribute('aria-expanded',on)};
mb.addEventListener('click',()=>openMenu(!menu.classList.contains('on')));
menu.addEventListener('click',e=>{if(e.target.closest('.lk'))openMenu(false)});
document.addEventListener('click',e=>{if(!e.target.closest('nav,.shm'))openMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('on')){openMenu(false);mb.focus()}});

/* barra de lectura */
const bar=document.getElementById('bar');let q=false;
const paint=()=>{q=false;bar.style.transform=`scaleX(${Math.min(1,Math.max(0,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))).toFixed(4)})`};
addEventListener('scroll',()=>{if(!q){q=true;requestAnimationFrame(paint)}},{passive:true});paint();
}
