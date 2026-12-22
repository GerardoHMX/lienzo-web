# Genera la voz de cada frase con Kokoro (gratis, en el equipo) y las bocas de la mascota a partir del volumen.
# Uso: ~/.cache/hyperframes/kokoro-venv/bin/python voz.py lineas.json <voz> <idioma> <carpeta>
# Crea <carpeta>/NN.wav y <carpeta>/voz.json con la duración de cada frase y sus cambios de boca.
import sys,json,os,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
M=os.path.expanduser('~/.cache/hyperframes/tts/')
k=Kokoro(M+'models/kokoro-v1.0.onnx',M+'voices/voices-v1.0.bin')
lineas=json.load(open(sys.argv[1]));voz,lang,out=sys.argv[2:5]
os.makedirs(out,exist_ok=True)
PASO=1/15        # la boca cambia como mucho 15 veces por segundo
# fotogramas de la hoja: 0 y 7 boca cerrada sonriendo; 6 entreabierta; 5 y 3 media; 1, 2 y 4 abierta (4 es una «o»)
NIVEL=[[0],[6],[5,3],[1,2,4]]
res=[]
for i,t in enumerate(lineas):
    a,sr=k.create(t,voice=voz,speed=1.0,lang=lang)
    a=np.asarray(a,dtype=np.float32);sf.write(f'{out}/{i:02d}.wav',a,sr)
    n=int(sr*PASO);rms=np.array([np.sqrt(np.mean(a[j:j+n]**2)) for j in range(0,len(a)-n+1,n)])
    ref=np.percentile(rms,90) or 1
    bocas=[];cuenta=0;prev=None
    for j,v in enumerate(rms):
        r=v/ref;lv=0 if r<.12 else 1 if r<.35 else 2 if r<.7 else 3
        f=NIVEL[lv][cuenta%len(NIVEL[lv])]
        if lv: cuenta+=1
        if f!=prev: bocas.append([round(j*PASO,3),f]);prev=f
    if prev!=0: bocas.append([round(len(rms)*PASO,3),0])
    res.append({'texto':t,'dur':round(len(a)/sr,3),'bocas':bocas})
    print(i,res[-1]['dur'],t)
json.dump(res,open(f'{out}/voz.json','w'),ensure_ascii=False)
