"""Speech-recognition check (Whisper small, offline). ALWAYS run this before syncing a user recording.
  python tools/transcribe.py reels/X/ev_u/raw.wav reels/X/ev_u/align.json     # each detected chunk
  python tools/transcribe.py reels/X/voice.wav starts.json                     # any [[start,end],...] list
Whisper hallucinates on breaths/silence ("अप अप", "अपने अपने") - confirm those chunks by loudness (-30 dB or quieter = breath).
'UP' is often transcribed as 'अप' - that is real speech, check loudness."""
import sys,json,os,numpy as np,soundfile as sf,sherpa_onnx
d=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','models','sherpa-onnx-whisper-small')+os.sep
if not os.path.exists(d+'small-tokens.txt'): sys.exit('Model missing: run  python tools/get_asr_model.py')
rec=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d+'small-encoder.int8.onnx',decoder=d+'small-decoder.int8.onnx',tokens=d+'small-tokens.txt',language='hi',task='transcribe',num_threads=4)
x,sr=sf.read(sys.argv[1]);x=x.mean(1) if x.ndim>1 else x
al=json.load(open(sys.argv[2]));ch=[c for l in al['lines'] for c in l] if isinstance(al,dict) else al
for i,(a,b) in enumerate(ch):
    seg=x[int(max(0,a-0.05)*sr):int((b+0.05)*sr)]; db=20*np.log10(np.sqrt((seg**2).mean())+1e-9)
    seg=np.interp(np.linspace(0,len(seg)-1,int(len(seg)*16000/sr)),np.arange(len(seg)),seg).astype(np.float32)
    seg=np.concatenate([seg,np.zeros(16000*int(2+(b-a)*1.5),np.float32)])
    s=rec.create_stream();s.accept_waveform(16000,seg);rec.decode_stream(s);print(i,f'{a:.2f}-{b:.2f}',f'{db:5.0f}dB',s.result.text[:70],flush=True)
