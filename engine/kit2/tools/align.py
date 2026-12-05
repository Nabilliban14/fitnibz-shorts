import sys, re, json, subprocess
from pocketsphinx import Decoder, get_model_path
import os
audio, script, out = sys.argv[1:4]
pcm = subprocess.run(['ffmpeg','-v','error','-i',audio,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout
txt = open(script).read()
words = re.findall(r"[A-Za-z']+", txt.replace("a.m.", "a m").replace("p.m.", "p m"))
norm = [w.lower() for w in words]
d = Decoder(samprate=16000, lm=None)
extra = {'fitnibz':'F IH T N IH B Z','presets':'P R IY S EH T S','bulking':'B AH L K IH NG','edamame':'EH D AH M AA M EY','chickpeas':'CH IH K P IY Z'}
for w,p in extra.items():
    try: d.add_word(w,p,True)
    except Exception as e: print('addword',w,e)
d.set_align_text(" ".join(norm))
d.start_utt(); d.process_raw(pcm, full_utt=True); d.end_utt()
d.set_alignment(); d.start_utt(); d.process_raw(pcm, full_utt=True); d.end_utt()
al = d.get_alignment()
res=[]
for w in al:
    if w.name in ('<sil>','<s>','</s>') or w.name.startswith('[') or w.name.startswith('+'): continue
    res.append({'w':w.name,'s':round(w.start/100,3),'e':round((w.start+w.duration)/100,3)})
json.dump(res, open(out,'w'), indent=0)
print(len(res), len(norm))
for r in res: print(r['w'], r['s'], r['e'])
