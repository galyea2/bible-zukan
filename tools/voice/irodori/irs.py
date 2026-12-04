import sys,time,numpy as np,torch,soundfile as sf
sys.path.insert(0,'/home/claude/iro/src')
torch.set_num_threads(2)
import irodori_tts.inference_runtime as R
def _la(path):
    d,sr=sf.read(str(path),dtype="float32"); w=torch.from_numpy(d)
    w=w.unsqueeze(0) if w.ndim==1 else w.T
    return w,sr
R._load_audio=_la
from irodori_tts.inference_runtime import InferenceRuntime,RuntimeKey,SamplingRequest,download_hf_checkpoint
from irodori_tts import length_check
import os
CK=download_hf_checkpoint(os.environ.get("IRO","Aratako/Irodori-TTS-v4.1-Small-MF"))
rt=InferenceRuntime.from_key(RuntimeKey(checkpoint=CK,model_device="cpu"))
def synth(text,caption=None,refs=None,seed=1,steps=None,dscale=1.0,check=True,**kw):
    req=SamplingRequest(text=text,caption=caption,ref_wavs=refs,no_ref=not refs,seed=seed,num_steps=steps,duration_scale=dscale,**kw)
    if check: res,info=length_check.synthesize(rt,req)
    else: res=rt.synthesize(req)
    a=res.audio.detach().float().cpu().numpy()
    a=a[0] if a.ndim==2 else a
    return a,res.sample_rate
