import sys,json,os,subprocess,numpy as np,soundfile as sf
sys.path.insert(0,'/home/claude/vs');sys.path.insert(0,'/home/claude/vg')
import sbv
from yomi import apply,d
P={'tobu':dict(L=1.05,V=1.12),'ueda':dict(L=1.0,V=1.06),'suma':dict(L=1.07,V=1.13,S=0.45),'sakaki':dict(L=1.0,V=1.06,S=0.3,K=dict(intonation_scale=1.15,assist_text='皆さま、こんにちは。ただいまより、合唱コンクールを始めます。最初に歌うのは、三年一組の皆さんです。',use_assist_text=True,assist_text_weight=0.6)),'lib':dict(m='sakaki',L=1.08,V=1.12,S=0.35,K=dict(intonation_scale=0.92,pitch_scale=0.9,assist_text='図書館へようこそ。こちらは、子どもの本のコーナーです。読みたい本が見つからないときは、どうぞお気軽にお声がけください。',use_assist_text=True,assist_text_weight=0.7))}
voice=sys.argv[1]; only=sys.argv[2:] 
pr=P[voice]; m=sbv.load(pr.get('m',voice)); OUT=os.environ.get('OUT','out');os.makedirs(OUT,exist_ok=True)
def say(t,L):
    sr,a=m.infer(text=apply(t),length=L,sdp_ratio=pr.get('S',0.25),noise=0.6,noise_w=0.8,style="Neutral",**pr.get("K",{}))
    return sr,a.astype(np.float32)/32768
for key,job in d['jobs'].items():
    if only and key not in only: continue
    if os.path.exists(f'{OUT}/{key}.mp3'): continue
    SR=44100; buf=[]; marks=[]; t=0.0
    def sil(s):
        global t; buf.append(np.zeros(int(SR*s),np.float32)); t+=s
    nt=key.startswith('nt_')
    for si,s in enumerate(d['jobs'][key]['segs']):
        if s['k']=='v' and not nt and buf: sil(0.3)
        marks.append(round(t,2))
        if s['k']=='p': sil(1.0); continue
        n=len(s['u'])
        for i,u in enumerate(s['u']):
            slow = s['k']=='v' and (i<n-1) and not (nt and i==0)
            sr,a=say(u,pr['V'] if slow else pr['L'])
            buf.append(a); t+=len(a)/SR
            gap=0.32
            if s['k']=='v' and i==n-2: gap=0.5
            if nt and s['k']=='v' and i==0: gap=0.45
            if nt and i==0 and si>0: gap=0.45
            sil(gap)
        sil(0.35 if not nt else 0.5)
    w=f'{OUT}/{key}.wav'; sf.write(w,np.concatenate(buf),SR)
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',w,'-af','loudnorm=I=-16:TP=-1.5','-ar','44100','-ac','1','-b:a','80k',f'{OUT}/{key}.mp3'],check=True)
    os.remove(w); json.dump(marks,open(f'{OUT}/{key}.json','w'))
    print(key,round(t,1),flush=True)
