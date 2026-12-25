# Video 3: el trato y el servicio. Aurea Carmina, 115 golpes por minuto; los tiempos van en golpes.
# Cada escena es una columna centrada: título arriba, ilustración en medio y mascota abajo.
import sys,os,math;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','comun'))
from lib import *
# Español: python3 build.py · Inglés: python3 build.py en (sale en ../3-el-trato-en)
L,D,x=idioma(__file__)
if L=='en': MINI=MINI_EN
DOM=x('tunegocio.es','yourbusiness.com')
TU,YO=x(('Tú','Yo'),('You','Me'))
f=Film(115,64);t=f.t
poses=['brazo-extendido','senalando-arriba','movil','trato-cerrado','regalo','senalando-derecha','pulgar-arriba','confianza']
preparar(D,poses,['whoosh','whoosh-short','pop','click-soft','key-press','impact-bass-1','riser','click'])
PIES=1720
def venn(i,cy,r,x1,x2,txt1,txt2,lens,fs):
    d=x2-x1;mx=(x1+x2)/2;h=math.sqrt(r*r-(d/2)**2)
    return (f'<svg id="{i}" class="venn" viewBox="0 0 1080 1920"><g id="{i}a"><circle cx="{x1}" cy="{cy}" r="{r}" fill="#2b44ff"/><text x="{x1-r*.5:.0f}" y="{cy+34}" text-anchor="middle" class="vt">{txt1}</text></g>'
            f'<g id="{i}b"><circle cx="{x2}" cy="{cy}" r="{r}" fill="#ff5a4e"/><text x="{x2+r*.5:.0f}" y="{cy+34}" text-anchor="middle" class="vt">{txt2}</text></g>'
            f'<g id="{i}l"><path d="M{mx:.0f} {cy-h:.1f} A{r} {r} 0 0 1 {mx:.0f} {cy+h:.1f} A{r} {r} 0 0 1 {mx:.0f} {cy-h:.1f}Z" fill="#ffd23f" stroke="#121429" stroke-width="5"/><text x="{mx:.0f}" y="{cy+fs*.36:.0f}" text-anchor="middle" class="vl" style="font-size:{fs}px">{lens}</text></g></svg>')
cen=lambda i,txt,top,fs,extra='':f'<h2 id="{i}" class="tit cen{extra}" style="top:{top}px;font-size:{fs}px">{txt}</h2>'
# 1. la propuesta
f.sec('s1',0,4,'<div class="fondo azul"></div>'+cen('t1',x('<span>Te propongo</span><br><span>un trato</span>','<span>Let’s make</span><br><span>a deal</span>'),250,104,' blanco')+pose('m1','brazo-extendido',540,PIES,1080),1,0)
# 2. tú y yo: dos círculos
f.sec('s2',4,12,'<div class="fondo" style="background:#fff"></div><h2 id="t2a" class="tit cen" style="top:230px;font-size:78px">'+x('<span style="color:#2b44ff">Tú</span> necesitas<br>una web','<span style="color:#2b44ff">You</span> need<br>a website')+'</h2><h2 id="t2b" class="tit cen" style="top:230px;font-size:78px">'+x('<span style="color:#ff5a4e">Yo</span>, proyectos<br>reales','<span style="color:#ff5a4e">I</span> need<br>real projects')+'</h2>'
      +venn('v2',760,250,290,790,TU,YO,'',40).replace('<g id="v2l">','<g id="v2l" style="display:none">')+pose('m2a','senalando-arriba',540,PIES,640)+pose('m2b','movil',540,PIES,600),2,0)
# 3. ganamos los dos: los círculos chocan y el centro amarillo dice «Ganamos»
f.sec('s3',12,20,'<div class="fondo suave"></div>'+cen('t3',x('<span>Ganamos</span><br><span>los dos</span>','<span>We both</span><br><span>win</span>'),230,100)+venn('v3',820,300,400,680,TU,YO,x('Ganamos','Win-win'),40)+pose('m3','trato-cerrado',1080-ancho('trato-cerrado',620)/2,PIES+20,620),3,0)
# 4. el regalo
f.sec('s4',20,24,'<div class="fondo suave"></div>'+cen('t4',x('¿Qué te llevas?','What do you get?'),260,92)+pose('m4','regalo',540,PIES,1100),4,0)
# 5. cuatro ventajas, cada una con su título, su ilustración y su mascota
items=[(x('Diseño a tu medida','Designed just for you'),f'<div id="dw" class="ven" style="left:190px;top:520px;width:700px;height:470px">{nav(DOM)}{MINI}</div><div id="paleta">'+''.join(f'<i style="background:{c}"></i>' for c in ['#2b44ff','#ff5a4e','#1f7a40','#121429'])+'</div>','senalando-derecha'),
 (x('Perfecta en el teléfono','Perfect on mobile'),f'<div id="tel3" class="dev3">{MINI}</div>','movil'),
 (x('Lista para Google','Ready for Google'),'<div id="busca"><p id="caja"><span id="esc">'+x('pastelería cerca de mí','cake shop near me')+'</span></p><div id="res"><small>'+DOM+'</small><b>'+x('Tu negocio · Tartas por encargo','Your business · Cakes')+'</b><span>'+x('Encarga tu tarta y recógela en la tienda','Order your cake and pick it up in store')+'</span></div></div>','senalando-arriba'),
 (x('3 meses de garantía','3-month guarantee'),f'<div id="vg" class="ven" style="left:190px;top:520px;width:700px;height:560px">{nav(DOM)}{MINI}</div><div id="sello"><b>3</b>{x("meses de<br>garantía","months of<br>guarantee")}</div>','pulgar-arriba')]
html='<div class="fondo suave"></div>'
for k,(tx,vis,po) in enumerate(items): html+=f'<div id="it{k}" class="item">{cen("",tx,250,84)}{vis}{pose(f"mi{k}",po,540,PIES,560)}</div>'
f.sec('s5',24,40,html,5,0)
# 6. y 100 % tuya: se retira la firma
f.sec('s6',40,48,'<div class="fondo" style="background:#121429"></div>'+cen('t60',x('<span>Y 100 %</span> <span>tuya</span>','<span>100%</span> <span>yours</span>'),240,100,' blanco')+'<p id="t60b" class="sub cen blanco" style="top:370px">'+x('al completar el pago','once paid in full')+'</p>'+f'<div id="v6" class="ven" style="left:160px;top:490px;width:760px;height:560px">{nav(DOM)}{MINI}<p id="firma">{x("Hecha por Tu web a precio de estudiante","Made by Your website at a student price")}</p></div>'+pose('m6','confianza',540,PIES,620),6,0)
# 7. ¿trato hecho?
f.sec('s7',48,56,'<div class="fondo amarilloF"></div>'+cen('t7',x('<span>¿Trato</span> <span>hecho?</span>','<span>Is it</span> <span>a deal?</span>'),250,x(100,92))+venn('v7',800,280,390,690,TU,YO,x('¡Sí!','Yes!'),64)+pose('m7','trato-cerrado',1080-ancho('trato-cerrado',620)/2,PIES+20,620),7,0)
CRED=credito(L,'Aurea Carmina')
jsfin=f.cierre(56,CRED,*x((),(MARCA_EN,LLAMADA_EN,BIO_EN)))
for a in [('golpe1','impact-bass-1',1,.8,.18),('tu','whoosh',4,.55,.45),('yo','whoosh-short',8,.55,.45),('choque','impact-bass-1',12,.9,.24),('lente','pop',12.5,.5,.4),
 ('regalo','whoosh-short',20,.55,.4),('abre','pop',24,.5,.5)]+[(f'it{k}','whoosh-short' if k%2 else 'whoosh',24+k*4,.55,.35) for k in range(1,4)]+[
 (f'color{k}','click-soft',25+k,.35,.7) for k in range(3)]+[('tel','pop',29,.5,.4)]+[(f'tecla{k}','key-press',32.5+k*.2,.25,.5) for k in range(5)]+[('resultado','pop',33.75,.5,.45),('sello','impact-bass-1',37,.8,.22),
 ('tuya','whoosh',40,.55,.35),('firma','click',43,.35,.6),('vuelve','whoosh',48,.55,.4),('sube','riser',50,2.05,.2,1.385),('trato','impact-bass-1',52,.9,.22),('si','pop',52.5,.5,.45)]: f.son(*a)
css=x('','.venn .vt{font-size:80px}\n')+'''
.cen{left:0!important;right:0;padding:0 110px;text-align:center;white-space:normal}
.venn{position:absolute;inset:0;width:1080px;height:1920px;overflow:visible}.vt{font:800 96px Unbounded;fill:#fff}.vl{font-family:Unbounded;font-weight:800;fill:#121429}
.item{position:absolute;inset:0}
#paleta{position:absolute;left:0;right:0;top:1030px;display:flex;justify-content:center;gap:30px}#paleta i{width:110px;height:110px;border-radius:50%;border:6px solid #121429}
.dev3{position:absolute;left:375px;top:450px;width:330px;height:660px;border:16px solid #121429;border-radius:54px;overflow:hidden;background:#121429}.dev3 .mini{top:0}
#busca{position:absolute;left:100px;top:540px;width:880px}
#caja{padding:30px 40px;border-radius:99px;background:#fff;border:6px solid #121429;font:700 46px/1.2 InterWeb;white-space:nowrap;overflow:hidden}
#res{margin-top:30px;padding:36px 44px;border-radius:30px;background:#fff;border:6px solid #121429}#res small{font:700 34px/1 InterWeb;color:#1f7a40}#res b{display:block;margin:14px 0;font:800 50px/1.15 Unbounded;color:#2b44ff}#res span{font:600 38px/1.3 InterWeb;color:#50536e}
#sello{position:absolute;left:560px;top:820px;width:380px;height:380px;border-radius:50%;border:14px solid #ff5a4e;color:#ff5a4e;display:grid;place-content:center;text-align:center;font:800 38px/1.15 Unbounded;background:rgba(255,255,255,.94)}#sello b{font-size:150px;line-height:1}
#firma{position:absolute;left:24px;right:24px;bottom:22px;padding:16px 20px;border-radius:14px;background:#121429;color:#fff;font:700 32px/1 InterWeb;white-space:nowrap;text-align:center}
#t2b,#m2b,#v2b,#v3l,#v7l,#it1,#it2,#it3,#mi1,#mi2,#mi3{opacity:0}
'''
js='''
// 1. la propuesta
tl.fromTo('#t1 span',{opacity:0,scale:.6},{opacity:1,scale:1,duration:.34,ease:'back.out(2)',stagger:t(.5)},0);hop('#m1',1,90);pulso('#m1',2,4);
// 2. tú y yo
tl.fromTo('#v2a',{x:-800,rotation:-200,transformOrigin:'290px 760px'},{x:0,rotation:0,duration:.55,ease:'power3.out'},t(4)-.1).fromTo('#t2a',{opacity:0,filter:'blur(8px)'},{opacity:1,filter:'blur(0px)',duration:.16},t(4)+.1)
  .fromTo('#m2a',{y:900},{y:0,duration:.4,ease:'back.out(1.3)'},t(4)+.2).to('#t2a',{opacity:0,duration:.12},t(8)-.12)
  .set('#v2b',{opacity:1},t(8)-.1).fromTo('#v2b',{x:800,rotation:200,transformOrigin:'790px 760px'},{x:0,rotation:0,duration:.55,ease:'power3.out',immediateRender:false},t(8)-.1)
  .set('#t2b',{opacity:1},t(8)+.1).fromTo('#t2b',{filter:'blur(8px)'},{filter:'blur(0px)',duration:.16,immediateRender:false},t(8)+.1);
cambia('#m2a','#m2b',8);golpe('#v2a',6,18);golpe('#v2b',10,18);hop('#m2b',10,40);
// 3. chocan y el centro dice «Ganamos»
tl.fromTo('#v3a',{x:-90},{x:0,duration:.2,ease:'power3.in'},t(12)-.2).fromTo('#v3b',{x:90},{x:0,duration:.2,ease:'power3.in'},t(12)-.2)
  .set('#v3l',{opacity:1},t(12)).fromTo('#v3l',{scale:.3,transformOrigin:'540px 820px'},{scale:1,duration:.45,ease:'back.out(2.2)',immediateRender:false},t(12))
  .fromTo('#t3 span',{opacity:0,scale:.6},{opacity:1,scale:1,duration:.34,ease:'back.out(2)',stagger:t(.5)},t(12)+.1)
  .fromTo('#m3',{x:700},{x:0,duration:.45,ease:'power3.out'},t(14));hop('#m3',16,36);hop('#m3',18,36);golpe('#v3',14,14);
// 4. el regalo
tl.fromTo('#s4',{y:1920},{y:0,duration:.4,ease:'power3.out'},t(20)-.1).fromTo('#t4',{opacity:0,filter:'blur(8px)'},{opacity:1,filter:'blur(0px)',duration:.16},t(20)+.1);
[21,22,23].forEach(b=>tl.to('#m4',{rotation:b%2?-5:5,duration:.08},t(b)).to('#m4',{rotation:0,duration:.3,ease:'elastic.out(1,.4)'},t(b)+.08));
// 5. ventajas
[0,1,2,3].forEach(k=>{const b=24+k*4,dx=k%2?-1080:1080;
  if(k)tl.set(['#it'+k,'#mi'+k],{opacity:1},t(b)-.1);
  tl.fromTo('#it'+k,{x:dx},{x:0,duration:.4,ease:'power4.out',immediateRender:!k},t(b)-.1);
  if(k<3)tl.to('#it'+k,{x:-dx,duration:.3,ease:'power3.in'},t(b+4)-.3)});
tl.fromTo('#s5',{clipPath:'circle(0px at 540px 1000px)'},{clipPath:'circle(1700px at 540px 1000px)',duration:.4,ease:'power2.in'},t(24)-.15);
[['#2b44ff'],['#ff5a4e'],['#1f7a40'],['#121429']];
[[25,'#ff5a4e','#ffd23f','#fff4e8','#2a1d14','0px'],[26,'#1f7a40','#ff8500','#e9f7df','#0f3d1e','44px'],[27,'#ffd23f','#ff5a4e','#121429','#ffffff','99px']].forEach(([b,c,d,a,e,r],k)=>{
  tl.set('#dw .mini',{'--b':c,'--c':d,'--a':a,'--d':e,'--r':r},t(b)).fromTo('#paleta i:nth-child('+(k+2)+')',{scale:1.35},{scale:1,duration:.35,ease:'back.out(2)',immediateRender:false},t(b));hop('#mi0',b,30)});
tl.fromTo('#paleta i',{scale:0},{scale:1,duration:.35,ease:'back.out(2.4)',stagger:.06},t(24)+.2);
tl.fromTo('#tel3',{scale:1.6,y:-60},{scale:1,y:0,duration:.5,ease:'power3.out'},t(29)-.1);hop('#mi1',30,40);
tl.fromTo('#esc',{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',duration:t(1),ease:'steps(22)'},t(32.5)).fromTo('#res',{y:300,opacity:0},{y:0,opacity:1,duration:.4,ease:'power4.out'},t(33.75)-.05);hop('#mi2',34,40);
tl.fromTo('#sello',{scale:2.6,rotation:-30,opacity:0},{scale:1,rotation:-12,opacity:1,duration:.22,ease:'power3.in'},t(37)-.22);golpe('#vg',37,22);hop('#mi3',38,50);
// 6. 100 % tuya
tl.fromTo('#s6',{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',duration:.35,ease:'power3.inOut'},t(40)-.15).fromTo('#t60 span',{opacity:0,scale:.6},{opacity:1,scale:1,duration:.34,ease:'back.out(2)',stagger:t(.5)},t(40)+.1)
  .fromTo('#t60b',{opacity:0},{opacity:1,duration:.2},t(41.5)).fromTo('#v6',{y:900},{y:0,duration:.45,ease:'power4.out'},t(41)-.1)
  .to('#firma',{x:900,rotation:10,duration:.35,ease:'power3.in'},t(44)).fromTo('#m6',{y:900},{y:0,duration:.45,ease:'back.out(1.3)'},t(42));hop('#m6',45,40);
// 7. ¿trato hecho?
tl.fromTo('#s7',{y:-1920},{y:0,duration:.4,ease:'power3.out'},t(48)-.1).fromTo('#t7 span',{opacity:0,scale:.6},{opacity:1,scale:1,duration:.34,ease:'back.out(2)',stagger:t(.5)},t(48)+.2)
  .fromTo('#v7a',{x:-900},{x:-200,duration:.5,ease:'power3.out'},t(49)).fromTo('#v7b',{x:900},{x:200,duration:.5,ease:'power3.out'},t(50))
  .to('#v7a',{x:0,duration:.2,ease:'power3.in'},t(52)-.2).to('#v7b',{x:0,duration:.2,ease:'power3.in'},t(52)-.2)
  .set('#v7l',{opacity:1},t(52)).fromTo('#v7l',{scale:.3,transformOrigin:'540px 800px'},{scale:1,duration:.45,ease:'back.out(2.2)',immediateRender:false},t(52))
  .fromTo('#m7',{x:700},{x:0,duration:.45,ease:'power3.out'},t(51));hop('#m7',53,50);hop('#m7',55,30);
'''
open(D+'/index.html','w').write(escribir(f,x('El trato y el servicio','The deal and the service'),css,js+jsfin,CRED,'aurea-carmina.mp3',llamada=x('Pide tu presupuesto',LLAMADA_EN),lang=L))
print('duración',f.dur)
