# Video 2: proceso y precios. Ether Disco, 120 golpes por minuto; los tiempos van en golpes.
# Cada escena es una columna centrada: título arriba, ilustración en medio y mascota abajo.
import sys,os;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','comun'))
from lib import *
# Español: python3 build.py · Inglés: python3 build.py en (sale en ../2-proceso-y-precios-en)
L,D,x=idioma(__file__)
MINI=x(MINI.replace('<b>Tu negocio','<b style="line-height:1.35">Tu negocio'),MINI_EN)
DOM=x('tunegocio.es','yourbusiness.com')
f=Film(120,74);t=f.t
poses=['senalando-derecha','perfil','atencion-cliente','pensando','pulgar-arriba','trabajando','alegria','senalando-arriba','relajado']
preparar(D,poses,['whoosh','whoosh-short','pop','click-soft','click','impact-bass-1','riser','notification'])
SUELO=1750  # pies de la mascota en el recorrido
# 1. la pregunta y el camino
f.sec('s1',0,8,'<div class="fondo azul"></div><h1 id="t1" class="tit blanco cen" style="top:210px">'+x('<span>¿Cómo se hace</span><br><span>tu web?</span>','<span>How is your</span><br><span>website made?</span>')+'</h1><svg id="camino" viewBox="0 0 1080 120" preserveAspectRatio="none"><path id="raya" d="M-20 60 H1100" pathLength="100" stroke="#ffd23f" stroke-width="18" stroke-linecap="round" stroke-dasharray="100 120" stroke-dashoffset="110"/></svg><p id="t1b" class="tit blanco cen" style="top:610px;font-size:86px">'+x('En 4 pasos','In 4 steps')+'</p><div id="hitos">'+''.join(f'<b id="h{k}">{k}</b>' for k in range(1,5))+'</div>'+pose('m1','senalando-derecha',540,1660,700),1,0)
# 2. el recorrido: el mundo se desplaza y la mascota camina en el centro
pasos=[(x('Hablamos','We talk'),x('Me cuentas tu idea','You tell me your idea'),'<div class="chat"><p id="c1" class="yo-no">'+x('Hola, tengo una pastelería','Hi, I run a cake shop')+'</p><p id="c2" class="yo">'+x('¿Qué quieres conseguir con la web?','What should your website achieve?')+'</p><p id="c3" class="yo-no">'+x('¡Que me encarguen tartas!','More cake orders!')+'</p></div>'),
 (x('Diseño','I design'),x('Te muestro entre 3 y 5 opciones<br>y eliges una','I show you 3 to 5 options, you pick'),''.join(f'<div id="o{k}" class="ven op" style="left:{l}px">{nav(x("Opción ","Option ")+k.upper())}{MINI}</div>' for k,l in [('a',50),('b',385),('c',720)])),
 (x('Construyo','I build'),x('La pruebo en todas las pantallas','I test it on every screen'),f'<div id="dl" class="dev lap">{MINI}</div><div id="dt" class="dev tab">{MINI}</div><div id="dp" class="dev tel">{MINI}</div>'),
 (x('Lanzamos','We launch'),x('La publico y te enseño a usarla','I publish it and teach you to use it'),f'<div id="cohete" class="ven" style="left:190px;top:620px;width:700px;height:480px">{nav(DOM)}{MINI}</div>')]
mundo=''.join(f'<div class="panel" style="left:{k*1080}px"><b class="num">{k+1}</b><h2 class="tit cen" style="top:296px;font-size:104px">{a}</h2><p class="sub cen" style="top:430px">{b}</p>{c}</div>' for k,(a,b,c) in enumerate(pasos))
f.sec('s2',8,40,'<div class="fondo suave"></div><div id="mundo">'+mundo+f'<svg id="ruta" viewBox="0 0 4320 40" preserveAspectRatio="none"><path d="M0 20 H4320" stroke="#2b44ff" stroke-width="10" stroke-dasharray="26 22"/></svg></div>'+''.join(pose(i,n,540,SUELO+6,h) for i,n,h in [('m2','atencion-cliente',560),('m3','perfil',580),('m4','pensando',580),('m5','pulgar-arriba',580),('m6','trabajando',500),('m7','alegria',540)]),2,0)
# 3. precios: solo cambian las tarjetas; la mascota se queda quieta
precios=[(x('Web personal o CV','Personal site or CV'),'60'),(x('Catálogo o menú digital','Digital catalogue or menu'),'100'),(x('Eventos e inscripciones','Events and registrations'),'150'),(x('Web de empresa','Business website'),'350')]
f.sec('s3',40,58,'<div class="fondo amarilloF"></div><h2 id="t3" class="tit cen" style="top:200px;font-size:96px">'+x('<span>¿Y cuánto</span><br><span>cuesta?</span>','<span>And what</span><br><span>does it cost?</span>')+'</h2>'+''.join(f'<div id="pr{k}" class="precio"><span>{n}</span><small>{x("desde","from")}</small><b>{x(v+" €","€"+v)}</b></div>' for k,(n,v) in enumerate(precios))+pose('m9','senalando-arriba',540,1680,700),3,0)
# 4. a tu ritmo
f.sec('s4',58,66,'<div class="fondo suave"></div><h2 id="t4" class="tit cen" style="top:220px;font-size:76px">'+x('<span>¿No puedes</span><br><span>pagarlo todo</span><br><span>ahora?</span>','<span>Can’t pay</span><br><span>it all</span><br><span>right now?</span>')+'</h2><div id="barra4">'+''.join(f'<i id="q{k}"><b>{k+1}</b></i>' for k in range(6))+'</div><p id="t4b" class="sub cen" style="top:770px"><b style="font-family:Unbounded;font-size:64px;color:#2b44ff">'+x('A tu ritmo</b><br>hasta 6 meses, sin intereses','At your own pace</b><br>up to 6 months, interest-free')+'</p>'+pose('m11','relajado',540,1690,640),4,0)
CRED=credito(L,'Ether Disco')
jsfin=f.cierre(66,CRED,*x((),(MARCA_EN,LLAMADA_EN,BIO_EN)))
for a in [('raya','whoosh',2,.55,.5),('p1','pop',4,.5,.35),('p2','pop',5,.5,.32),('p3','pop',6,.5,.35),('p4','pop',7,.5,.32),
 ('paso1','whoosh-short',8,.55,.45),('chat1','notification',9,.6,.35),('chat2','notification',10.5,.6,.3),('chat3','notification',12,.6,.35),
 ('paso2','whoosh',16,.55,.45),('opcion','click',20,.35,.7),('paso3','whoosh-short',24,.55,.45),('d1','click-soft',25,.35,.7),('d2','click-soft',26,.35,.7),('d3','click-soft',27,.35,.7),
 ('paso4','whoosh',32,.55,.45),('sube','riser',34,2.0,.2,1.472),('despega','whoosh',36,.55,.5),
 ('cuesta','whoosh-short',40,.55,.45),('pr1','pop',42,.5,.45),('pr2','pop',46,.5,.45),('pr3','pop',50,.5,.45),('pr4','impact-bass-1',54,.8,.2),
 ('ritmo','whoosh',58,.55,.4)]+[(f'trozo{k}','click-soft',60+k*.5,.3,.55) for k in range(6)]: f.son(*a)
css='''
.cen{left:0!important;right:0;text-align:center;white-space:normal}
#camino{position:absolute;left:0;top:550px;width:1080px;height:120px}
#hitos{position:absolute;left:0;right:0;top:740px;display:flex;justify-content:center;gap:26px}#hitos b{display:grid;place-items:center;width:130px;height:130px;border-radius:50%;background:#ffd23f;color:#121429;font:800 64px/1 Unbounded;border:6px solid #121429}
#mundo{position:absolute;left:0;top:0;width:4320px;height:1920px}
.panel{position:absolute;top:0;width:1080px;height:1920px}
.num{position:absolute;left:484px;top:170px;display:grid;place-items:center;width:112px;height:112px;border-radius:50%;background:#2b44ff;color:#fff;font:800 60px/1 Unbounded}
.panel .sub{width:auto;padding:0 100px}
#ruta{position:absolute;left:0;top:1735px;width:4320px;height:40px}
.chat{position:absolute;left:100px;top:620px;width:880px;display:flex;flex-direction:column;gap:22px}
.chat p{max-width:640px;padding:26px 34px;border-radius:34px;font:700 44px/1.25 InterWeb;border:5px solid #121429}
.chat .yo-no{align-self:flex-end;background:#fff;border-bottom-right-radius:8px}.chat .yo{align-self:flex-start;background:#2b44ff;color:#fff;border-bottom-left-radius:8px}
.op{top:610px;width:310px;height:540px}.op .barra{padding:0 18px;gap:8px}.op .barra i{width:18px;height:18px}.op .barra span{margin-left:8px;font-size:30px}
#oc .mini{--a:#fff4e8;--b:#1f7a40;--c:#ff8500;--d:#0f3d1e;--r:6px}
#ob .mini{--a:#121429;--b:#ff5a4e;--c:#ffd23f;--d:#fff;--r:60px}
.dev{position:absolute;border:12px solid #121429;background:#121429;overflow:hidden}.dev .mini,.dev3 .mini{top:0}
.lap{left:90px;top:640px;width:600px;height:410px;border-radius:22px}.tab{left:610px;top:700px;width:290px;height:390px;border-radius:30px}.tel{left:840px;top:780px;width:170px;height:330px;border-radius:30px}

.precio{position:absolute;left:100px;top:470px;width:880px;padding:40px 54px 44px;border-radius:40px;background:#fff;border:6px solid #121429;box-shadow:16px 16px 0 #121429;text-align:center}
.precio span{display:block;font:700 50px/1.2 InterWeb}.precio small{display:block;margin-top:14px;font:700 40px/1 InterWeb;color:#50536e}.precio b{display:block;font:800 200px/1.05 Unbounded;letter-spacing:-.04em;color:#2b44ff;white-space:nowrap}
#barra4{position:absolute;left:160px;top:550px;width:760px;height:170px;display:flex}
#barra4 i{flex:1;display:grid;place-items:center;background:#2b44ff;border:5px solid #121429;margin-left:-5px}#barra4 i:first-child{border-radius:30px 0 0 30px;margin:0}#barra4 i:last-child{border-radius:0 30px 30px 0}
#barra4 b{color:#fff;font:800 56px/1 Unbounded}
#m3,#m4,#m5,#m6,#m7{opacity:0}
'''
js='''
// 1. la pregunta: el camino sale disparado y aparecen los cuatro pasos
tl.fromTo('#t1 span',{opacity:0,scale:.6},{opacity:1,scale:1,duration:.34,ease:'back.out(2)',stagger:t(.5)},0);
hop('#m1',1,60);tl.to('#raya',{strokeDashoffset:0,duration:.3,ease:'power3.out',autoRound:false},t(2));
tl.fromTo('#t1b',{opacity:0,filter:'blur(8px)'},{opacity:1,filter:'blur(0px)',duration:.16},t(3.5));
['#h1','#h2','#h3','#h4'].forEach((q,k)=>tl.fromTo(q,{scale:0},{scale:1,duration:.4,ease:'back.out(2.4)'},t(4+k)));
tl.to('#m1',{x:1200,duration:.4,ease:'power3.in'},t(8)-.4);
// 2. recorrido: el mundo se desplaza; la mascota camina en el centro
tl.fromTo('#mundo',{x:1080},{x:0,duration:.5,ease:'power3.out'},t(8)-.05);
[[16,-1080],[24,-2160],[32,-3240]].forEach(([b,x])=>tl.to('#mundo',{x,duration:.9,ease:'power2.inOut'},t(b)-.9));
[[16,'#m2','#m4'],[24,'#m5','#m6'],[32,'#m6','#m7']].forEach(([b,a,c])=>{tl.set(a,{opacity:0},t(b)-.9).set('#m3',{opacity:1},t(b)-.9).set('#m3',{opacity:0},t(b)).set(c,{opacity:1},t(b)).fromTo(c,{scaleY:.8,scaleX:1.1},{scaleY:1,scaleX:1,duration:.45,ease:'elastic.out(1,.45)',immediateRender:false},t(b));
  for(let k=0;k<2;k++)tl.to('#m3',{y:-40,duration:.11,ease:'power2.out'},t(b)-.9+k*t(1)).to('#m3',{y:0,duration:.11,ease:'power2.in'},t(b)-.9+k*t(1)+.11)});
tl.fromTo('#m2',{y:900},{y:0,duration:.4,ease:'back.out(1.4)'},t(8)+.1);
[['#c1',9],['#c2',10.5],['#c3',12]].forEach(([q,b])=>tl.fromTo(q,{scale:.2,opacity:0,transformOrigin:q=='#c2'?'0% 100%':'100% 100%'},{scale:1,opacity:1,duration:.4,ease:'back.out(1.8)'},t(b)));
pulso('#m2',9,16);
tl.fromTo('#oa',{y:1500},{y:0,duration:.4,ease:'power4.out'},t(17)).fromTo('#ob',{y:1500},{y:0,duration:.4,ease:'power4.out'},t(18)).fromTo('#oc',{y:1500},{y:0,duration:.4,ease:'power4.out'},t(19));
tl.to('#oa',{x:-800,rotation:-14,duration:.3,ease:'power3.in'},t(20)).to('#oc',{x:800,rotation:14,duration:.3,ease:'power3.in'},t(20)).to('#ob',{left:292,width:495,height:594,duration:.45,ease:'power3.out'},t(20));
cambia('#m4','#m5',20);hop('#m5',22,40);
[['#dl',25,{y:1500}],['#dt',26,{y:1400}],['#dp',27,{y:1400}]].forEach(([q,b,o])=>tl.fromTo(q,o,{x:0,y:0,duration:.34,ease:'power4.out'},t(b)-.1));
pulso('#m6',25,32);
tl.to('#cohete',{x:1100,y:-700,rotation:-18,duration:.5,ease:'power3.in'},t(36)-.4).fromTo('#cohete',{y:0},{y:8,duration:.06,repeat:5,yoyo:true,ease:'none',immediateRender:false},t(35));
hop('#m7',36,110);hop('#m7',38,60);
// 3. precios: la mascota no se mueve; solo cambian las tarjetas
tl.fromTo('#s3 .fondo',{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:.35,ease:'power3.inOut'},t(40)-.1)
  .fromTo('#t3 span',{opacity:0,scale:.6},{opacity:1,scale:1,duration:.34,ease:'back.out(2)',stagger:t(.5)},t(40)+.1)
  .fromTo('#m9',{y:1000},{y:0,duration:.4,ease:'back.out(1.2)'},t(40)+.2);
[0,1,2,3].forEach(k=>{const b=42+k*4;tl.fromTo('#pr'+k,{x:1200,rotation:6},{x:0,rotation:k%2?1.5:-1.5,duration:.4,ease:'power4.out'},t(b)-.1);
  if(k<3)tl.to('#pr'+k,{x:-1200,rotation:-6,duration:.3,ease:'power3.in'},t(b+4)-.3)});
// 4. a tu ritmo: el precio se parte en meses
tl.fromTo('#s4',{y:1920},{y:0,duration:.4,ease:'power3.out'},t(58)-.1).fromTo('#t4 span',{opacity:0,filter:'blur(8px)'},{opacity:1,filter:'blur(0px)',duration:.16,stagger:.1},t(58)-.05);
tl.fromTo('#barra4',{scaleX:0,transformOrigin:'0% 50%'},{scaleX:1,duration:.4,ease:'power3.out'},t(59));
[0,1,2,3,4,5].forEach(k=>tl.to('#q'+k,{x:(k-2.5)*14,y:k%2?-16:16,rotation:k%2?-4:4,duration:.3,ease:'back.out(2)'},t(60+k*.5)));
tl.fromTo('#t4b',{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',duration:.4,ease:'power3.out'},t(62));
tl.fromTo('#m11',{y:1000},{y:0,duration:.5,ease:'power3.out'},t(59));
'''
open(D+'/index.html','w').write(escribir(f,x('Proceso y precios','Process and pricing'),css,js+jsfin,CRED,'ether-disco.mp3',llamada=x('Pide tu presupuesto',LLAMADA_EN),lang=L))
print('duración',f.dur)
