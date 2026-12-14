"""Downloads the offline Whisper-small model (sherpa-onnx, ~380 MB) into models/. One-time."""
import os,urllib.request,tarfile
U='https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-small.tar.bz2'
M=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','models'); os.makedirs(M,exist_ok=True); f=os.path.join(M,'w.tar.bz2')
print('downloading',U); urllib.request.urlretrieve(U,f); tarfile.open(f).extractall(M); os.remove(f)
for x in os.listdir(os.path.join(M,'sherpa-onnx-whisper-small')):
    if x.endswith('.onnx') and 'int8' not in x: os.remove(os.path.join(M,'sherpa-onnx-whisper-small',x))
print('ok')
