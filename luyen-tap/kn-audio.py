"""Tạo audio cho các phần luyện kỹ (giọng Kokoro bf_emma, phát âm en-GB).
Chuẩn bị: pip install onnxruntime phonemizer-fork espeakng-loader numpy; tải và giải nén kokoro-multi-lang-v1_0 (github k2-fsa/sherpa-onnx, release tts-models); có ffmpeg.
Chạy: node luyen-tap/build-kn.js --audio audio.json && python3 luyen-tap/kn-audio.py audio.json <thư mục model>
Chỉ tạo file còn thiếu; muốn làm lại file nào thì xoá file đó trước. Từ đơn rất ngắn có thể đọc chưa rõ, nên nghe lại."""
import json,os,subprocess,sys,re
import numpy as np,onnxruntime as ort,espeakng_loader
from phonemizer.backend.espeak.wrapper import EspeakWrapper
from phonemizer import phonemize
EspeakWrapper.set_library(espeakng_loader.get_library_path()); EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
D=sys.argv[2].rstrip('/')+'/'
tok={}
for l in open(D+'tokens.txt',encoding='utf8'):
    a=l.rstrip('\n').rsplit(' ',1); tok[a[0]]=int(a[1])
S=ort.InferenceSession(D+'model.onnx',providers=['CPUExecutionProvider']);names=[i.name for i in S.get_inputs()]
V=np.fromfile(D+'voices.bin',dtype=np.float32).reshape(-1,510,1,256)[21]
A=json.load(open(sys.argv[1]));R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','')
P=phonemize([a['t'] for a in A],language='en-gb',backend='espeak',preserve_punctuation=True,with_stress=True)
bad=set()
for a,p in zip(A,P):
    o=R+a['f']
    if os.path.exists(o):continue
    p=re.sub(r'\s+',' ',p.strip().replace('ʲ','j').replace('r','ɹ').replace('x','k').replace('ɬ','l').replace('-',' '))
    bad|={c for c in p if c not in tok}
    ids=[tok[c] for c in p if c in tok]
    x=S.run(None,{names[0]:np.array([[0,*ids,0]],np.int64),names[1]:V[len(ids)],names[2]:np.array([0.92],np.float32)})[0].flatten()
    os.makedirs(os.path.dirname(o),exist_ok=True)
    pcm=(np.clip(x,-1,1)*32767).astype('<i2').tobytes()
    subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar','24000','-ac','1','-i','-','-af','loudnorm=I=-18','-ar','24000','-b:a','40k',o],input=pcm,check=True)
print('Ký hiệu không có trong model:',bad)
