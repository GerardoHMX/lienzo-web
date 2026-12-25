# Piezas comunes de los tres reels. El cierre es idéntico en todos: solo cambia el crédito de la música.
import os,sys,shutil,json,re
FONDO=r'<div (?:id="[^"]*" )?class="fondo[^"]*"(?: style="[^"]*")?></div>'
def centrar(html,dy):
    fondos=''.join(re.findall(FONDO,html)); resto=re.sub(FONDO,'',html)
    return f'{fondos}<div class="cont" style="top:{dy}px">{resto}</div>'
COMUN=os.path.dirname(os.path.abspath(__file__))
def idioma(archivo):
    """python3 build.py [es|en] → idioma, carpeta de salida y x(es,en), que elige el texto.
    El inglés se genera en la carpeta <proyecto>-en, con una copia de los recursos y de la configuración."""
    L=sys.argv[1] if len(sys.argv)>1 else 'es'
    aqui=os.path.dirname(os.path.abspath(archivo))
    if L=='es': return L,aqui,lambda es,en:es
    D=aqui+'-en';n=os.path.basename(aqui)
    shutil.copytree(aqui+'/assets',D+'/assets',dirs_exist_ok=True)
    for a in ['hf.sh','hyperframes.json']: shutil.copy(f'{aqui}/{a}',f'{D}/{a}')
    for a in ['meta.json','package.json']: open(f'{D}/{a}','w').write(open(f'{aqui}/{a}').read().replace(f'"{n}"',f'"{n}-en"'))
    return L,D,lambda es,en:en
MARCA_EN=('Your website','at a student','price');LLAMADA_EN='Get your quote'
# segunda línea de la llamada: dirección de la web y dónde está el enlace al publicarlo en redes
bio=lambda donde:f'<p id="bio"><b>tuwebapp.es</b> · {donde}</p>'
BIO,BIO_EN='Enlace en la bio','Link in bio'
def credito(L,pista): return f'Música: «{pista}», Kevin MacLeod (incompetech.com), CC BY 4.0' if L=='es' else f'Music: “{pista}”, Kevin MacLeod (incompetech.com), CC BY 4.0'
P={'alegria':(972,1158,900),'atencion-cliente':(841,1239,820),'brazo-extendido':(607,1288,960),'confianza':(501,1384,1000),'movil':(759,1191,800),'pensando':(419,1199,900),'perfil':(523,1438,960),'pulgar-arriba':(486,1200,900),'regalo':(454,1224,920),'relajado':(944,1321,860),'saludo':(676,1192,700),'senalando-abajo':(530,1088,900),'senalando-arriba':(588,1245,820),'senalando-derecha':(715,1089,900),'sorprendido':(434,1196,900),'trabajando':(878,1193,760),'trato-cerrado':(637,1203,900)}
def pose(i,n,cx,bottom,h=None,extra=''):
    w,hh,d=P[n]; h=h or d; ww=round(w*h/hh); return f'<img id="{i}" class="pose" src="assets/poses/{n}.svg" alt="" style="left:{round(cx-ww/2)}px;top:{bottom-h}px;width:{ww}px;height:{h}px{extra}">'
def ancho(n,h=None):
    w,hh,d=P[n]; return round(w*(h or d)/hh)
nav=lambda u:f'<div class="barra"><i></i><i></i><i></i><span>{u}</span></div>'
def preparar(dir,poses,sfx):
    os.makedirs(dir+'/assets/poses',exist_ok=True);os.makedirs(dir+'/assets/sfx',exist_ok=True);os.makedirs(dir+'/assets/fonts',exist_ok=True)
    for n in set(poses)|{'saludo'}: shutil.copy(f'{COMUN}/poses/{n}.svg',f'{dir}/assets/poses/{n}.svg')
    S=os.path.expanduser('~/.claude-personal/skills/media-use/audio/assets/sfx/')
    for f in set(sfx)|{'impact-bass-2','pop','sparkle'}: shutil.copy(S+f+'.mp3',f'{dir}/assets/sfx/{f}.mp3')
    shutil.copy(S+'CREDITS.md',f'{dir}/assets/sfx/CREDITS.md')
    F=os.path.dirname(COMUN)+'/../public/fonts/'
    for f in ['unbounded-latin-800-normal.woff2','inter-latin-600-normal.woff2','inter-latin-700-normal.woff2']: shutil.copy(F+f,f'{dir}/assets/fonts/{f}')
    shutil.copy(os.path.dirname(COMUN)+'/1-tu-pagina/assets/gsap.min.js',dir+'/assets/gsap.min.js')
# arranque de cada sonido: se adelanta para que su golpe caiga un fotograma después de la imagen
LEAD={'impact-bass-1':.051,'impact-bass-2':.025,'whoosh':.135,'whoosh-short':.135,'pop':.117,'sparkle':.025,'click':.055,'click-soft':.055,'riser':.033,'key-press':.02,'chime':.02,'ping':.02,'notification':.02}
class Film:
    def __init__(s,bpm,beats): s.B=60/bpm;s.beats=beats;s.dur=round(beats*s.B,3);s.sfx=[];s.secs=''
    def t(s,b): return round(b*s.B,3)
    def sec(s,i,a,b,html,z,dy=-130):
        html=centrar(html,dy)
        s.secs+=f'<section id="{i}" class="clip esc" data-start="{s.t(a)}" data-duration="{round((s.dur if b>=s.beats else s.t(b+1))-s.t(a),3)}" data-track-index="{1+z%2}" data-track-kind="graphics" data-beat style="z-index:{z}">{html}</section>\n'
    def son(s,i,f,b,dur,vol,ms=0):
        s.sfx.append(f'<audio id="{i}" class="clip" src="assets/sfx/{f}.mp3" data-start="{max(0,round(s.t(b)+.033-LEAD[f],3))}" data-duration="{dur}" data-media-start="{ms}" data-track-index="{9+len(s.sfx)%2}" data-volume="{vol}"></audio>\n')
    def cierre(s,S,credito,marca=('Tu web','a precio de','estudiante'),llamada='Pide tu presupuesto',donde=BIO):
        W='<svg id="logo" viewBox="4 1.5 27 27" aria-hidden="true"><path id="w" d="M6 12 10.4 25 15 16 19.6 25 24 12" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path id="r1" d="M21.5 8 23.5 3.5" stroke="#ff8500" stroke-width="2.7" stroke-linecap="round"/><path id="r2" d="M26.4 9.6 29.5 7.8" stroke="#ff8500" stroke-width="2.7" stroke-linecap="round"/></svg>'
        s.sec('fin',S,S+8,'<div id="g6" class="fondo" style="background:#015273"></div>'+W+f'<p id="t6" class="blanco marca">'+'<br>'.join(f'<span>{m}</span>' for m in marca)+f'</p><p id="cta" data-var-text="llamada">{llamada}</p>{bio(donde)}<p id="cred" data-var-text="credito">{credito}</p>'+pose('m8','saludo',540,1890,520),20)
        for a in [('logo-cae','impact-bass-2',S+1,.8,.18),('destello1','pop',S+1.5,.6,.6),('destello2','pop',S+2,.6,.55),('brillo','sparkle',S+4,1.6,.55)]: s.son(*a)
        return f'''
// cierre común (idéntico en los tres videos)
{{const S={S};
tl.fromTo('#g6',{{clipPath:'circle(0px at 500px 1000px)'}},{{clipPath:'circle(1700px at 500px 1000px)',duration:.3,ease:'power2.in'}},t(S))
  .fromTo('#logo',{{y:-900}},{{y:0,duration:.3,ease:'power3.in'}},t(S+1)-.3).to('#logo',{{scaleY:.82,scaleX:1.1,transformOrigin:'50% 88%',duration:.06}},t(S+1)).to('#logo',{{scaleY:1,scaleX:1,duration:.5,ease:'elastic.out(1,.4)'}},t(S+1)+.06);
[['#r1',S+1.5],['#r2',S+2]].forEach(([q,b])=>tl.fromTo(q,{{scale:0,transformOrigin:'0% 100%'}},{{scale:1,duration:.4,ease:'back.out(2.6)'}},t(b)));
tl.fromTo('#t6 span',{{opacity:0,filter:'blur(8px)'}},{{opacity:1,filter:'blur(0px)',duration:.16,stagger:t(.5),ease:'power2.out'}},t(S+2.5))
  .fromTo('#m8',{{y:900}},{{y:0,duration:.42,ease:'back.out(1.1)'}},t(S+3)-.1).fromTo('#cta',{{scaleX:0}},{{scaleX:1,duration:.3,ease:'back.out(1.6)'}},t(S+4)-.05).fromTo('#bio',{{opacity:0,y:24}},{{opacity:1,y:0,duration:.25,ease:'power2.out'}},t(S+4.5)).fromTo('#cred',{{opacity:0}},{{opacity:1,duration:.3}},t(S+1.8));
hop('#m8',S+4,30);hop('#m8',S+6,30);}}
'''
CSS='''
@font-face{font-family:Unbounded;font-weight:800;src:url(assets/fonts/unbounded-latin-800-normal.woff2) format("woff2")}
@font-face{font-family:InterWeb;font-weight:600;src:url(assets/fonts/inter-latin-600-normal.woff2) format("woff2")}
@font-face{font-family:InterWeb;font-weight:700;src:url(assets/fonts/inter-latin-700-normal.woff2) format("woff2")}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden;background:#2b44ff}
#root{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:InterWeb;color:#121429}
.esc,.fondo{position:absolute;inset:0;overflow:hidden}
.azul{background:#2b44ff}.amarilloF{background:#ffd23f}.coralF{background:#ff5a4e}.suave{background:#eef0ff}
.blanco{color:#fff}
.tit{position:absolute;left:120px;top:304px;font:800 100px/1.06 Unbounded;letter-spacing:-.02em;white-space:nowrap}
.tit span{display:inline-block}
.sub{position:absolute;left:120px;font:700 52px/1.22 InterWeb}
.pose{position:absolute;transform-origin:50% 100%}
.ven{position:absolute;width:860px;border-radius:30px;background:#fff;overflow:hidden;border:6px solid #121429}
.barra{position:relative;z-index:2;height:78px;display:flex;align-items:center;gap:14px;padding:0 28px;background:#fff;border-bottom:6px solid #121429}
.barra i{width:24px;height:24px;border-radius:50%;background:#ff5a4e}.barra i:nth-child(2){background:#ffd23f}.barra i:nth-child(3){background:#2b44ff}
.barra span{margin-left:14px;font:700 34px/1 InterWeb;color:#121429;white-space:nowrap}
#logo{position:absolute;left:320px;top:290px;width:440px;height:440px;overflow:visible}
.marca{position:absolute;left:0;right:0;top:748px;text-align:center;font:800 80px/1.06 Unbounded;letter-spacing:-.02em}.marca span{display:inline-block}
#cta{position:absolute;left:0;right:0;margin:0 auto;width:fit-content;top:1034px;padding:22px 40px 24px;border-radius:99px;background:#ffd23f;color:#121429;font:700 46px/1 InterWeb;white-space:nowrap;transform-origin:50% 50%}
#bio{position:absolute;left:0;right:0;top:1146px;text-align:center;font:700 40px/1.15 InterWeb;color:#fff;white-space:nowrap}#bio b{color:#ffd23f}
#cred{position:absolute;left:190px;top:1206px;width:700px;text-align:center;font:600 28px/1.3 InterWeb;color:#fff}
.cont{position:absolute;left:0;right:0;height:1920px}
/* web de ejemplo dentro de una ventana: todo se mide con el tamaño de su pantalla, para que nunca se desborde */
.mini{position:absolute;left:0;right:0;top:78px;bottom:0;container-type:size;background:var(--a);--a:#fff;--b:#2b44ff;--c:#ffd23f;--d:#121429;--r:24px;color:var(--d);overflow:hidden}
.mini>div{margin:0 5cqw}
.mini .n{display:flex;align-items:center;gap:3cqw;height:11cqh;margin-top:3cqh}.mini .n b{flex:1;font:700 min(30px,6cqw)/1 InterWeb;white-space:nowrap;overflow:hidden}.mini .n i{width:11cqw;height:2.2cqh;border-radius:9px;background:var(--d);opacity:.35}
.mini .h{height:46cqh;border-radius:min(var(--r),5cqw);background:var(--b);padding:0 6cqw;color:#fff;display:flex;flex-direction:column;justify-content:center;gap:4cqh;overflow:hidden}
.mini .h b{display:block;font:800 min(52px,9cqw,12cqh)/1.05 Unbounded}.mini .h span{display:block;flex:none;width:44%;height:7cqh;border-radius:min(var(--r),3cqh);background:var(--c)}
.mini .c{display:flex;gap:4cqw;margin-top:4cqh;height:28cqh}.mini .c i{flex:1;border-radius:min(var(--r),4cqw);background:var(--c)}.mini .c i:nth-child(2){background:var(--b)}
'''
MINI='<div class="mini"><div class="n"><b>Tu negocio</b><i></i><i></i></div><div class="h"><b>Hola,<br>soy yo</b><span></span></div><div class="c"><i></i><i></i><i></i></div></div>'
MINI_EN=MINI.replace('<b>Tu negocio','<b style="line-height:1.35">Your business').replace('Hola,<br>soy yo','Hi, it’s<br>me')
HELP='''
const B=BEAT,t=b=>b*B,tl=gsap.timeline({paused:true});
const hop=(s,b,h=46)=>{tl.to(s,{scaleY:.9,scaleX:1.06,duration:.09,ease:'power2.out'},t(b)-.09).to(s,{y:-h,scaleY:1.05,scaleX:.97,duration:.15,ease:'power2.out'},t(b)).to(s,{y:0,scaleY:1,scaleX:1,duration:.17,ease:'power2.in'},t(b)+.15)};
const pulso=(s,a,z)=>{for(let b=a;b<z;b++)tl.to(s,{scaleY:.965,scaleX:1.018,duration:.07,ease:'power2.out'},t(b)).to(s,{scaleY:1,scaleX:1,duration:.22,ease:'power2.out'},t(b)+.07)};
const golpe=(s,b,d=16)=>tl.to(s,{y:d,duration:.05,ease:'none'},t(b)).to(s,{y:0,duration:.45,ease:'elastic.out(1,.4)'},t(b)+.05);
const cambia=(a,b,beat)=>tl.set(a,{opacity:0},t(beat)).set(b,{opacity:1},t(beat)).fromTo(b,{scaleY:.8,scaleX:1.1},{scaleY:1,scaleX:1,duration:.45,ease:'elastic.out(1,.45)',immediateRender:false},t(beat));
'''
def escribir(f,titulo,css,js,vars_credito,musica,audio=None,llamada='Pide tu presupuesto',lang='es'):
    au=audio or f'<audio id="musica" class="clip" src="assets/bgm/{musica}" data-start="0" data-duration="{f.dur}" data-track-index="8" data-volume="1" data-fade-out="1.4"></audio>\n'
    v=json.dumps([{"id":"llamada","type":"string","label":"Llamada final","default":llamada},{"id":"credito","type":"string","label":"Crédito de la música","default":vars_credito}],ensure_ascii=False)
    return f'''<!doctype html>
<html lang="{lang}" data-composition-variables='{v}'>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=1080, height=1920">
<title>{titulo}</title>
<script src="assets/gsap.min.js"></script>
<style>{CSS}{css}</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{f.dur}" data-width="1080" data-height="1920">
{f.secs}{au}{''.join(f.sfx)}</div>
<script>{HELP.replace('BEAT',f'60/{round(60/f.B)}')}{js}
window.__timelines=window.__timelines||{{}};window.__timelines.main=tl;
</script>
</body>
</html>
'''
