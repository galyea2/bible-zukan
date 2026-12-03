# 音声ガイドの音声を作る：Kokoro-82M（Apache-2.0、無料・オフライン）＋ misaki[ja]
# 使い方：python3 tools/guide_tts.py  （モデルは huggingface の onnx-community/Kokoro-82M-v1.0-ONNX を KK に置く）
import json,subprocess,os,re,numpy as np,onnxruntime as ort,soundfile as sf
from misaki import ja
KK=os.environ.get('KK','/home/claude/kk');VOICE='jf_alpha';SPEED=0.95
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# 読み方の調整（字幕は変えず、読み上げだけを変える）
YOMI=[('主の兄弟','しゅのきょうだい'),('主を否む','しゅをいなむ'),('五旬節','ごじゅんせつ'),('女奴隷','おんなどれい'),('六つ','むっつ'),('二十七巻','にじゅうななかん'),('六話','ろくわ'),('七通','ななつう')]
def yomi(t):
    for a,b in YOMI:t=t.replace(a,b)
    return t
V=json.load(open(f'{KK}/tokenizer.json'))['model']['vocab']
sess=ort.InferenceSession(f'{KK}/onnx/model.onnx',providers=['CPUExecutionProvider'])
g2p=ja.JAG2P();VS=np.fromfile(f'{KK}/voices/{VOICE}.bin',dtype=np.float32).reshape(-1,1,256)
def synth(text):
    out=[]
    for s in [x for x in re.split(r'(?<=。)',text) if x.strip()]:
        ps=g2p(s);ps=ps[0] if isinstance(ps,tuple) else ps
        ids=[V[c] for c in ps if c in V][:500]
        a=sess.run(None,{'input_ids':np.array([[0,*ids,0]],dtype=np.int64),'style':VS[len(ids)],'speed':np.array([SPEED],dtype=np.float32)})[0].reshape(-1)
        out+= [a,np.zeros(int(24000*0.35),dtype=np.float32)]
    return np.concatenate(out)
G=json.loads(subprocess.check_output(['node','-e',"global.window={};require('%s/ec/guide.js');process.stdout.write(JSON.stringify(window.EC_GUIDE))"%ROOT]))
dur=[]
for i,g in enumerate(G):
    a=synth(yomi(g['t']));w=f'/tmp/g{i:02d}.wav';sf.write(w,a,24000)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-af','loudnorm=I=-18:TP=-1.5','-ac','1','-ar','24000','-b:a','48k',f'{ROOT}/ec/audio/g{i:02d}.mp3'],check=True)
    dur.append(round(len(a)/24000,2));print(i,dur[-1])
open(f'{ROOT}/ec/audio/durations.json','w').write(json.dumps(dur))
print('total',round(sum(dur)/60,1),'min')
