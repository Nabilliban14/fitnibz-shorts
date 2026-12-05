import sys, re, json, subprocess
from pocketsphinx import Decoder, get_model_path
import os
audio, script, out = sys.argv[1:4]
pcm = subprocess.run(['ffmpeg','-v','error','-i',audio,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout
txt = open(script).read().replace("omega-3","omega OMEGATHREE").replace("-"," ")
words = re.findall(r"[A-Za-z']+", txt.replace("a.m.", "a m").replace("p.m.", "p m"))
norm = [('three' if w=='OMEGATHREE' else w.lower()) for w in words]
merge = [w=='OMEGATHREE' for w in words]
d = Decoder(samprate=16000, lm=None)
extra = {'fitnibz':'F IH T N IH B Z','presets':'P R IY S EH T S','bulking':'B AH L K IH NG','edamame':'EH D AH M AA M EY','chickpeas':'CH IH K P IY Z',"kev's":'K EH V Z','kev':'K EH V','keto':'K IY T OW','kombucha':'K AH M B UW CH AH','kefir':'K AH F IH R','kimchi':'K IH M CH IY','medjool':'M EH JH UW L','baklava':'B AA K L AH V AA','halal':'HH AH L AA L','priya':'P R IY AH','noor':'N UH R','omega':'OW M EY G AH','gummies':'G AH M IY Z','unsalted':'AH N S AO L T IH D','auntie':'AE N T IY','marshmallows':'M AA R SH M EH L OW Z','pistachio':'P IH S T AE SH IY OW','dana\'s':'D AE N AH Z','probiotic':'P R OW B AY AA T IH K','gerald':'JH EH R AH L D'}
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
out2=[]
for i,r in enumerate(res):
    if i < len(merge) and merge[i] and out2: out2[-1]['e']=r['e']
    else: out2.append(r)
res=out2
json.dump(res, open(out,'w'), indent=0)
print(len(res), len(norm))
for r in res: print(r['w'], r['s'], r['e'])
