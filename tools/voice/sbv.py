import sys,json,numpy as np,soundfile as sf,os
from style_bert_vits2.nlp import bert_models
from style_bert_vits2.constants import Languages
from style_bert_vits2.tts_model import TTSModel
B="/home/claude/voices/bert"
bert_models.load_model(Languages.JP,B).float(); bert_models.load_tokenizer(Languages.JP,B)
M={"tobu":"itools/Tobu_Yunomaru/Tobu_Yunomaru","ueda":"itools/Ueda_Kanpei/Ueda_Kanpei","suma":"itools/Tsukimiyama_Suma/Tsukimiyama_Suma","toku":"itools/Sakura_Tokujiro/Sakura_Tokujiro",
 "m1":"jvnv/jvnv-M1-jp/jvnv-M1-jp_e158_s14000","m2":"jvnv/jvnv-M2-jp/jvnv-M2-jp_e159_s17000","f2":"jvnv/jvnv-F2-jp/jvnv-F2_e166_s20000","f1":"jvnv/jvnv-F1-jp/jvnv-F1-jp_e160_s14000","lux":"lux/Lux_e100_s21300","sakaki":"itools/Chikumagawa_Sakaki/Chikumagawa_Sakaki","aoba":"itools/Yokohama_Aoba/Yokohama_Aoba"}
def load(k):
    p="/home/claude/voices/"+M[k]; d=os.path.dirname(p)
    if k=="lux": d="/home/claude/voices/lux"
    return TTSModel(model_path=p+".safetensors",config_path=d+"/config.json",style_vec_path=d+"/style_vectors.npy",device="cpu")
if __name__=="__main__":
    text=open(sys.argv[1]).read().strip().split("\n")
    for k in sys.argv[2].split(","):
        m=load(k); out=[]
        for t in text:
            sr,a=m.infer(text=t,length=1.0,sdp_ratio=0.2,noise=0.6,noise_w=0.8,style="Neutral")
            out+= [a.astype(np.float32)/32768, np.zeros(int(sr*.35),np.float32)]
        sf.write(f"/home/claude/vs/s_{k}.wav",np.concatenate(out),sr); print(k,sr,flush=True)
