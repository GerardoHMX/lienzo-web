# Genera index.html: los tiempos se escriben en golpes de la música (115 por minuto)
# Español: python3 build.py · Inglés: python3 build.py en (sale en ../1-tu-pagina-en)
import re,sys,os;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','comun'))
from lib import idioma,credito,bio,MARCA_EN,LLAMADA_EN,BIO,BIO_EN
L,D,x=idioma(__file__)
DOM=x('tunegocio.es','yourbusiness.com');MARCA=x(('Tu web','a precio de','estudiante'),MARCA_EN);LLAMADA=x('Pide tu presupuesto',LLAMADA_EN);CRED=credito(L,'Disco con Tutti')
FONDO=r'<div (?:id="[^"]*" )?class="fondo[^"]*"(?: style="[^"]*")?></div>'
def centrar(html,dy):
    fondos=''.join(re.findall(FONDO,html)); resto=re.sub(FONDO,'',html)
    return f'{fondos}<div class="cont" style="top:{dy}px">{resto}</div>'
B=60/115
t=lambda b:round(b*B,3)
DUR=t(48)
P={'sorprendido':(434,1196,900),'pensando':(419,1199,900),'alegria':(972,1158,900),'movil':(759,1191,800),'brazo-extendido':(607,1288,960),'senalando-arriba':(588,1245,820),'pulgar-arriba':(486,1200,900),'saludo':(676,1192,700)}
def pose(i,n,cx,bottom,h=None):
    w,hh,d=P[n]; h=h or d; ww=round(w*h/hh); return f'<img id="{i}" class="pose" src="assets/poses/{n}.svg" alt="" style="left:{round(cx-ww/2)}px;top:{bottom-h}px;width:{ww}px;height:{h}px">'
DY={'s1':-117,'s2':-60,'s3':-150,'s4':-130,'s5':-137,'s6':-130}
def sec(i,a,b,html,z):
    html=centrar(html,DY[i]); return f'<section id="{i}" class="clip esc" data-start="{t(a)}" data-duration="{round((DUR if b==48 else t(b+1))-t(a),3)}" data-track-index="{1+z%2}" data-track-kind="graphics" data-beat style="z-index:{z}">{html}</section>\n'
nav=lambda u:f'<div class="barra"><i></i><i></i><i></i><span>{u}</span></div>'
proy=[(x('hojea-0 hojea-1','hojea-0-en hojea-1-en'),'Hojea','hojea.lienzoweb',2),(x('torneo-0 torneo-1','torneo-0-en torneo-1-en'),x('Torneo Al-Ándalus','Al-Ándalus Tournament'),'torneoescolar',2),('lab-0 lab-1',x('Laboratorio virtual','Virtual laboratory'),'laboratoriovirtual',2),('tierra-0',x('Historia de nuestro planeta','History of our planet'),'erasdelatierra',1)]
body=''
body+=sec('s1',0,8,'<div class="fondo azul"></div><h1 id="t1" class="tit blanco">'+x('¿Tu negocio<br>aún no<br>tiene web?','No website<br>for your<br>business?')+'</h1><div id="v1" class="ven" style="top:700px;height:660px">'+nav(DOM)+'<div class="vacia"><b>404</b><span>'+x('Aquí no hay nada','Nothing here')+'</span></div></div><div id="q1" class="bloque coral">'+x('¿Muy cara?','Too pricey?')+'</div><div id="q2" class="bloque amarillo">'+x('¿Muy difícil?','Too hard?')+'</div>'+pose('m1','sorprendido',700,1850)+pose('m2','pensando',700,1850),1)
body+=sec('s2',8,12,'<div id="f2" class="fondo amarilloF"></div><h1 class="tit grande"'+x('',' style="font-size:92px"')+f'><span id="t2a">{MARCA[0]}</span><br><span id="t2b">{MARCA[1]}</span><br><span id="t2c">{MARCA[2]}</span></h1>'+pose('m3','alegria',540,1730,960),2)
pv=''.join(f'<div id="p{k}" class="ven foto" style="top:470px;height:940px">{nav(n)}<div class="pag"><div id="pi{k}">'+''.join(f'<img src="assets/img/{i}.jpg" alt="">' for i in f.split())+f'</div></div></div>' for k,(f,n,u,c) in enumerate(proy))
body+=sec('s3',12,28,''.join(f'<div id="g{k}" class="fondo" style="background:{c}"></div>' for k,c in enumerate(['#2b44ff','#ff5a4e','#eef0ff','#ffd23f']))+'<h2 id="t3" class="tit medio">'+x('Proyectos reales','Real projects')+'</h2>'+pv+pose('m4','movil',690,1890,560)+pose('m5','brazo-extendido',720,1895,640),3)
body+=sec('s4',28,36,'<div class="fondo coralF"></div><div id="g4" class="fondo azul"></div><p id="t4a" class="tit blanco" style="top:300px;font-size:92px">'+x('Desde','From')+'</p><p id="num" class="blanco">'+x('<span id="n">0</span> €','€<span id="n">0</span>')+'</p><p id="t4c" class="sub blanco" style="top:800px">'+x('Web personal o CV','Personal site or CV')+'</p>'+pose('m6','senalando-arriba',500,1880,900),4)
body+=sec('s5',36,40,'<div class="fondo" style="background:#eef0ff"></div><h2 id="t5" class="tit" style="font-size:96px">'+x('Hecha a<br>tu medida','Tailored<br>to you')+'</h2><div id="v5" class="ven" style="top:590px;height:800px">'+nav(DOM)+'<div id="web"><div class="w-n"><b>'+x('Tu negocio','Your business')+'</b><i></i><i></i></div><div class="w-h"><b>'+x('Hola,<br>soy yo','Hi, it’s<br>me')+'</b><span></span></div><div class="w-c"><i></i><i></i><i></i></div></div></div>'+pose('m7','pulgar-arriba',720,1890,620),5)
W='<svg id="logo" viewBox="4 1.5 27 27" aria-hidden="true"><path id="w" d="M6 12 10.4 25 15 16 19.6 25 24 12" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path id="r1" d="M21.5 8 23.5 3.5" stroke="#ff8500" stroke-width="2.7" stroke-linecap="round"/><path id="r2" d="M26.4 9.6 29.5 7.8" stroke="#ff8500" stroke-width="2.7" stroke-linecap="round"/></svg>'
body+=sec('s6',40,48,'<div id="g6" class="fondo" style="background:#015273"></div>'+W+'<p id="t6" class="blanco marca">'+'<br>'.join(f'<span>{m}</span>' for m in MARCA)+'</p><p id="cta" data-var-text="llamada">'+LLAMADA+'</p>'+bio(x(BIO,BIO_EN))+'<p id="cred" data-var-text="credito">'+CRED+'</p>'+pose('m8','saludo',540,1890,520),6)
au=f'<audio id="musica" class="clip" src="assets/bgm/disco-con-tutti.mp3" data-start="0" data-duration="{DUR}" data-track-index="8" data-volume="1" data-fade-out="1.4"></audio>\n'
def sfx(i,f,b,lead,dur,vol,ms=0): return f'<audio id="{i}" class="clip" src="assets/sfx/{f}.mp3" data-start="{max(0,round(t(b)+.033-lead,3))}" data-duration="{dur}" data-media-start="{ms}" data-track-index="{9 if len(sfxs)%2==0 else 10}" data-volume="{vol}"></audio>\n'
sfxs=[]
for a in [('caida1','impact-bass-1',4,.051,.7,.17),('caida2','impact-bass-2',6,.025,.7,.17),('salto','whoosh',8,.135,.55,.6),('paso1','whoosh-short',12,.135,.55,.45),('paso2','whoosh',16,.135,.55,.4),('paso3','whoosh-short',20,.135,.55,.45),('paso4','whoosh',24,.135,.55,.4),('subida','riser',28,.033,2.05,.2,1.385),('precio','impact-bass-1',32,.051,.9,.24),('cambio1','click-soft',37,.055,.35,.8),('cambio2','click',38,.055,.35,.7),('cambio3','click-soft',39,.055,.35,.8),('logo-cae','impact-bass-2',41,.025,.8,.18),('destello1','pop',41.5,.117,.6,.6),('destello2','pop',42,.117,.6,.55),('brillo','sparkle',44,.025,1.6,.55)]:
    sfxs.append(sfx(*a))
css='''
@font-face{font-family:Unbounded;font-weight:800;src:url(assets/fonts/unbounded-latin-800-normal.woff2) format("woff2")}
@font-face{font-family:InterWeb;font-weight:600;src:url(assets/fonts/inter-latin-600-normal.woff2) format("woff2")}
@font-face{font-family:InterWeb;font-weight:700;src:url(assets/fonts/inter-latin-700-normal.woff2) format("woff2")}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden;background:#2b44ff}
#root{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:InterWeb;color:#121429}
.esc,.fondo{position:absolute;inset:0;overflow:hidden}
.azul{background:#2b44ff}.amarilloF{background:#ffd23f}.coralF{background:#ff5a4e}
.blanco{color:#fff}
.tit{position:absolute;left:120px;top:304px;font:800 100px/1.06 Unbounded;letter-spacing:-.02em;white-space:nowrap}
.tit span{display:inline-block}
.grande{font-size:110px}.medio{font-size:72px;top:340px}
.sub{position:absolute;left:120px;font:700 56px/1.2 InterWeb;white-space:nowrap}
.pose{position:absolute;transform-origin:50% 100%}#m2,#m5,#g1,#g2,#g3{opacity:0}
.ven{position:absolute;left:100px;width:860px;border-radius:30px;background:#fff;overflow:hidden;border:6px solid #121429}
.barra{position:relative;z-index:2;height:78px;display:flex;align-items:center;gap:14px;padding:0 28px;background:#fff;border-bottom:6px solid #121429}
.barra i{width:24px;height:24px;border-radius:50%;background:#ff5a4e}.barra i:nth-child(2){background:#ffd23f}.barra i:nth-child(3){background:#2b44ff}
.barra span{margin-left:14px;font:700 34px/1 InterWeb;color:#121429;white-space:nowrap}
.vacia{padding:70px 60px}.vacia b{display:block;font:800 170px/1 Unbounded;color:#8b90b8;letter-spacing:-.03em}.vacia span{font:700 44px/1.3 InterWeb;color:#50536e}
.bloque{position:absolute;left:112px;padding:34px 44px 38px;border-radius:26px;border:6px solid #121429;font:800 84px/1 Unbounded;letter-spacing:-.02em;white-space:nowrap;color:#121429}
.bloque.coral{background:#ff5a4e;top:322px}.bloque.amarillo{background:#ffd23f;top:496px}
.pag{position:absolute;left:0;right:0;top:84px;bottom:0;overflow:hidden}.pag img{display:block;width:100%;height:auto}
#num{position:absolute;left:112px;top:420px;font:800 268px/1.2 Unbounded;letter-spacing:-.04em;white-space:nowrap;transform-origin:0 60%;font-variant-numeric:tabular-nums}
#web{position:absolute;left:0;right:0;top:78px;bottom:0;padding:34px;background:var(--a);--a:#fff;--b:#2b44ff;--c:#ffd23f;--d:#121429;--r:28px;color:var(--d)}
.w-n{display:flex;align-items:center;gap:22px;height:60px}.w-n b{flex:1;font:700 40px/1 InterWeb}.w-n i{width:90px;height:16px;border-radius:9px;background:var(--d);opacity:.35}
.w-h{margin-top:20px;height:330px;border-radius:var(--r);background:var(--b);padding:44px;color:#fff}.w-h b{display:block;font:800 76px/1.05 Unbounded;color:var(--h,#fff)}.w-h span{display:block;width:230px;height:62px;border-radius:var(--r);background:var(--c);margin-top:28px}
.w-c{display:flex;gap:24px;margin-top:26px}.w-c i{flex:1;height:200px;border-radius:var(--r);background:var(--c)}.w-c i:nth-child(2){background:var(--b)}
#logo{position:absolute;left:320px;top:290px;width:440px;height:440px;overflow:visible}
.marca{position:absolute;left:0;right:0;top:748px;text-align:center;font:800 80px/1.06 Unbounded;letter-spacing:-.02em}.marca span{display:inline-block}
#cta{position:absolute;left:0;right:0;margin:0 auto;width:fit-content;top:1034px;padding:22px 40px 24px;border-radius:99px;background:#ffd23f;color:#121429;font:700 46px/1 InterWeb;white-space:nowrap;transform-origin:50% 50%}
.cont{position:absolute;left:0;right:0;height:1920px}
#bio{position:absolute;left:0;right:0;top:1146px;text-align:center;font:700 40px/1.15 InterWeb;color:#fff;white-space:nowrap}#bio b{color:#ffd23f}
#cred{position:absolute;left:190px;top:1206px;width:700px;text-align:center;font:600 28px/1.3 InterWeb;color:#fff}
'''
js='''
const B=60/115,t=b=>b*B,tl=gsap.timeline({paused:true});
const hop=(s,b,h=46)=>{tl.to(s,{scaleY:.9,scaleX:1.06,duration:.09,ease:'power2.out'},t(b)-.09).to(s,{y:-h,scaleY:1.05,scaleX:.97,duration:.15,ease:'power2.out'},t(b)).to(s,{y:0,scaleY:1,scaleX:1,duration:.17,ease:'power2.in'},t(b)+.15)};
const pulso=(s,a,z)=>{for(let b=a;b<z;b++)tl.to(s,{scaleY:.965,scaleX:1.018,duration:.07,ease:'power2.out'},t(b)).to(s,{scaleY:1,scaleX:1,duration:.22,ease:'power2.out'},t(b)+.07)};
const golpe=(s,b,d=16)=>tl.to(s,{y:d,duration:.05,ease:'none'},t(b)).to(s,{y:0,duration:.45,ease:'elastic.out(1,.4)'},t(b)+.05);
// 1. la página que no existe
gsap.set(['#q1','#q2'],{y:-900});
hop('#m1',1,70);pulso('#m1',2,4);golpe('#v1',1,14);
tl.to('#t1',{x:-1000,duration:.26,ease:'power3.in'},t(4)-.32);
[['#q1',4,-3],['#q2',6,2.5]].forEach(([s,b,r])=>{tl.fromTo(s,{y:-900,rotation:r*4},{y:0,rotation:r,duration:.24,ease:'power3.in'},t(b)-.24);golpe('#v1',b,26)});
tl.set('#m1',{opacity:0},t(4)).set('#m2',{opacity:1},t(4)).fromTo('#m2',{scaleY:.72,scaleX:1.14},{scaleY:1,scaleX:1,duration:.5,ease:'elastic.out(1,.45)',immediateRender:false},t(4))
  .fromTo('#m2',{scaleY:.8,scaleX:1.1},{scaleY:1,scaleX:1,duration:.45,ease:'elastic.out(1,.45)',immediateRender:false},t(6));
tl.to('#m2',{scaleY:.8,scaleX:1.1,duration:.2,ease:'power2.inOut'},t(8)-.22);
// 2. el salto: las dos preguntas salen volando
tl.to('#q1',{x:-1200,y:-300,rotation:-50,duration:.3,ease:'power2.out'},t(8)).to('#q2',{x:1200,y:-200,rotation:50,duration:.3,ease:'power2.out'},t(8)).to('#v1',{y:1500,rotation:12,duration:.34,ease:'power2.in'},t(8)).to('#m2',{opacity:0,duration:.01},t(8));
tl.fromTo('#f2',{clipPath:'circle(0px at 700px 1300px)'},{clipPath:'circle(1700px at 700px 1300px)',duration:.32,ease:'power2.in'},t(8));
tl.fromTo('#m3',{y:900,scale:.8,rotation:-8},{y:-150,scale:1,rotation:4,duration:.4,ease:'power3.out'},t(8)).to('#m3',{y:0,rotation:0,duration:.34,ease:'power2.in'},t(9)-.06);
hop('#m3',10,50);hop('#m3',11,50);
[['#t2a',8.4,-700,0],['#t2b',9,900,0],['#t2c',10,0,-700]].forEach(([s,b,x,y])=>tl.fromTo(s,{x,y},{x:0,y:0,duration:.3,ease:'power4.out'},t(b)-.06));
// 3. proyectos reales: uno por compás, cada uno entra por un lado
tl.fromTo('#g0',{yPercent:100},{yPercent:0,duration:.28,ease:'power3.inOut'},t(12)-0);
tl.fromTo('#t3',{opacity:0,color:'#fff'},{opacity:1,duration:.12},t(12)+.2);
const de=[{x:0,y:2000},{x:1200,y:0},{x:0,y:-2000},{x:-1200,y:0}];
for(let k=0;k<4;k++){const b=12+k*4,s='#p'+k,g='#g'+k;
  if(k){const o=de[k],q=o.x?(o.x>0?'inset(0 0 0 100%)':'inset(0 100% 0 0)'):'inset(0 0 100% 0)';tl.set(g,{opacity:1},t(b)-.1).fromTo(g,{clipPath:q},{clipPath:'inset(0 0% 0 0%)',duration:.3,ease:'power3.inOut',immediateRender:false},t(b)-.1).set('#t3',{color:['','#121429','#121429','#121429'][k]},t(b)+.05)}
  tl.fromTo(s,{...de[k],rotation:k%2?5:-3},{x:0,y:0,rotation:0,duration:.42,ease:'power4.out'},t(b)-.08);
  if(k<3)tl.to(s,{x:-de[k+1].x,y:-de[k+1].y,duration:.24,ease:'power3.in'},t(b+4)-.24);
  if(k<3)tl.to('#pi'+k,{yPercent:-50,duration:.5,ease:'power3.inOut'},t(b+2)-.1);
  else tl.fromTo('#pi3',{scale:1},{scale:1.16,transformOrigin:'50% 80%',duration:.5,ease:'power3.inOut'},t(b+2)-.1)}
tl.fromTo('#m4',{y:900},{y:0,duration:.4,ease:'back.out(1.5)'},t(12)+.1);
[14,15,16,18].forEach(b=>hop('#m4',b,40));tl.set('#m4',{opacity:0},t(20)).set('#m5',{opacity:1},t(20));hop('#m5',20,90);[22,24,26].forEach(b=>hop('#m5',b,50));
// 4. desde 60 €
tl.fromTo('#s4 .coralF',{yPercent:-100},{yPercent:0,duration:.26,ease:'power3.out'},t(28)).set('#g4',{clipPath:'circle(0px at 450px 600px)'},0)
  .fromTo('#t4a',{x:-800},{x:0,duration:.34,ease:'power4.out'},t(28)+.08).fromTo('#num',{x:1100},{x:0,duration:.34,ease:'power4.out'},t(28)+.14)
  .to('#n',{textContent:60,snap:{textContent:1},duration:t(3.6),ease:'power2.in'},t(28.4))
  .to('#num',{scale:.9,duration:t(1),ease:'power2.in'},t(31)).set('#num',{scale:1.16},t(32)).to('#num',{scale:1,duration:.5,ease:'elastic.out(1,.45)'},t(32)+.03)
  .to('#g4',{clipPath:'circle(1900px at 450px 600px)',duration:.34,ease:'power2.out'},t(32))
  .fromTo('#t4c',{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',duration:.3,ease:'power3.out'},t(33)-.05)
  .fromTo('#m6',{y:1100},{y:0,duration:.4,ease:'back.out(1.4)'},t(29)-.1);
hop('#m6',32,110);[34,35].forEach(b=>hop('#m6',b,60));
// 5. hecha a tu medida: cambia de estilo en cada golpe
tl.fromTo('#s5',{x:1080},{x:0,duration:.28,ease:'power3.out'},t(36)-.0).fromTo('#v5',{y:200,rotation:4},{y:0,rotation:0,duration:.45,ease:'power4.out'},t(36)+.04).fromTo('#m7',{y:1100},{y:0,duration:.4,ease:'back.out(1.4)'},t(36)+.15);
[[37,'#fff4e8','#c0643a','#2a1d14','#2a1d14','0px'],[38,'#121429','#ff5a4e','#ffd23f','#ffffff','99px'],[39,'#e9f7df','#1f7a40','#ff8500','#0f3d1e','44px']].forEach(([b,a,c,d,e,r])=>{tl.set('#web',{'--a':a,'--b':c,'--c':d,'--d':e,'--r':r},t(b));tl.fromTo('#web',{scale:1.05},{scale:1,duration:.3,ease:'power3.out',immediateRender:false},t(b));hop('#m7',b,36)});
// 6. cierre
tl.fromTo('#g6',{clipPath:'circle(0px at 500px 1000px)'},{clipPath:'circle(1700px at 500px 1000px)',duration:.3,ease:'power2.in'},t(40)-.0)
  .fromTo('#logo',{y:-900},{y:0,duration:.3,ease:'power3.in'},t(41)-.3).to('#logo',{scaleY:.82,scaleX:1.1,transformOrigin:'50% 88%',duration:.06},t(41)).to('#logo',{scaleY:1,scaleX:1,duration:.5,ease:'elastic.out(1,.4)'},t(41)+.06);
[['#r1',41.5],['#r2',42]].forEach(([s,b])=>tl.fromTo(s,{scale:0,transformOrigin:'0% 100%'},{scale:1,duration:.4,ease:'back.out(2.6)'},t(b)));
tl.fromTo('#t6 span',{opacity:0,filter:'blur(8px)'},{opacity:1,filter:'blur(0px)',duration:.16,stagger:t(.5),ease:'power2.out'},t(42.5))
  .fromTo('#m8',{y:900},{y:0,duration:.42,ease:'back.out(1.1)'},t(43)-.1).fromTo('#cta',{scaleX:0},{scaleX:1,duration:.3,ease:'back.out(1.6)'},t(44)-.05).fromTo('#bio',{opacity:0,y:24},{opacity:1,y:0,duration:.25,ease:'power2.out'},t(44.5)).fromTo('#cred',{opacity:0},{opacity:1,duration:.3},t(41.8));
hop('#m8',44,30);hop('#m8',46,30);
window.__timelines=window.__timelines||{};window.__timelines.main=tl;
'''
open(D+'/index.html','w').write(f'''<!doctype html>
<html lang="{L}" data-composition-variables='[{{"id":"llamada","type":"string","label":"Llamada final","default":"{LLAMADA}"}},{{"id":"credito","type":"string","label":"Crédito de la música","default":"{CRED}"}}]'>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=1080, height=1920">
<title>{x('Tu página a precio de estudiante','Your website at a student price')}</title>
<script src="assets/gsap.min.js"></script>
<style>{css}</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{DUR}" data-width="1080" data-height="1920">
{body}{au}{''.join(sfxs)}</div>
<script>{js}</script>
</body>
</html>
''')
print('duración',DUR)
