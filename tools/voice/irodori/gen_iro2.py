import sys,json,os,subprocess,zlib,hashlib,re,numpy as np,soundfile as sf
sys.path.insert(0,'/home/claude/iro'); sys.path.insert(0,'/home/claude/vg'); sys.path.append('/usr/local/lib/python3.13/site-packages')
from irs import synth
from yomi import apply,d
import pyopenjtalk
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
W=WhisperModel("small",device="cpu",compute_type="int8",cpu_threads=2)
C3="優しく包み込むような声の女性ナレーター。子どもにお話を読み聞かせるように、明るさを少し含んだ落ち着いた声で語っている。"
REF=['ref/mf_c3_s1.wav','ref/r0.wav','ref/r2.wav','ref/r3.wav']
OUT=os.environ.get('OUT','out2'); os.makedirs(OUT,exist_ok=True); os.makedirs('cache',exist_ok=True)
SR=48000
def kana(t):
    k=pyopenjtalk.g2p(t,kana=True)
    k=re.sub(r'[^ァ-ヴー]','',k)
    return k.replace('ヲ','オ').replace('ヅ','ズ').replace('ヂ','ジ')
def cer(a,b):
    if not a: return 0.0
    p=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        c=[i]
        for j,y in enumerate(b,1): c.append(min(p[j]+1,c[j-1]+1,p[j-1]+(x!=y)))
        p=c
    return p[-1]/len(a)
def asr(a):
    x=resample_poly(a,1,3).astype(np.float32)
    return "".join(s.text for s in W.transcribe(x,language="ja",beam_size=5,condition_on_previous_text=False)[0])
LOG=open(f'{OUT}/qa.log','a')
def say(text,slow):
    t=apply(text); target=kana(t)
    best=None
    for tr in range(4):
        seed=(zlib.crc32(text.encode())+tr*7919)%100000
        h=hashlib.md5(f'{t}|{slow}|{seed}'.encode()).hexdigest()
        cp=f'cache/{h}.npy'
        if os.path.exists(cp): a=np.load(cp)
        else:
            a,sr=synth(t,C3,REF,seed=seed,dscale=1.08 if slow else 1.0); a=a.astype(np.float32); np.save(cp,a)
        # 短い文と、長さが不自然な文は文字起こしで確認
        dur=len(a)/SR; rate=len(target)/max(dur,0.1)
        need = len(target)<=14 or rate<3.5 or rate>11
        if not need: return a
        hyp=kana(asr(a)); e=cer(target,hyp)
        if best is None or e<best[0]: best=(e,a,hyp)
        if e<=0.15: break
    LOG.write(f'{best[0]:.2f}\t{text}\t{target}\t{best[2]}\n'); LOG.flush()
    return best[1]
def merge(us,k,nt):
    # 短い文は次の文とつなげて読ませる（同じ区切りの中・同じ速さのときだけ）
    n=len(us); slowf=lambda i: k=='v' and i<n-1 and not (nt and i==0)
    out=[]; i=0
    while i<n:
        cur=us[i]; s=slowf(i); j=i+1
        while len(kana(apply(cur)))<10 and j<n and slowf(j)==s and not (k=='v' and j==n-1):
            cur+=us[j]; j+=1
        out.append((cur,s, j==n)); i=j
    return out
keys=[k for k in d['jobs'] if k.startswith('ot_')]+[k for k in d['jobs'] if k.startswith('nt_')]
if len(sys.argv)>1: keys=[k for k in keys if k in sys.argv[1:]]
for key in keys:
    if os.path.exists(f'{OUT}/{key}.mp3'): continue
    buf=[];marks=[];t=0.0;nt=key.startswith('nt_')
    def sil(s):
        global t; buf.append(np.zeros(int(SR*s),np.float32)); t+=s
    for si,s in enumerate(d['jobs'][key]['segs']):
        if s['k']=='v' and not nt and buf: sil(0.3)
        marks.append(round(t,2))
        if s['k']=='p': sil(1.0); continue
        parts=merge(s['u'],s['k'],nt); n=len(parts)
        for i,(u,slow,last) in enumerate(parts):
            a=say(u,slow); buf.append(a); t+=len(a)/SR
            gap=0.32
            if s['k']=='v' and i==n-2: gap=0.5
            if nt and i==0 and si>0: gap=0.45
            sil(gap)
        sil(0.35 if not nt else 0.5)
    w=f'{OUT}/{key}.wav'; sf.write(w,np.concatenate(buf),SR)
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',w,'-af','loudnorm=I=-16:TP=-1.5','-ar','44100','-ac','1','-b:a','80k',f'{OUT}/{key}.mp3'],check=True)
    os.remove(w); json.dump(marks,open(f'{OUT}/{key}.json','w'))
    print(key,round(t,1),flush=True)
