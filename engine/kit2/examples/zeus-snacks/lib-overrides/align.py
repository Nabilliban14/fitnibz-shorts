import sys, re, json, subprocess
from pocketsphinx import Decoder, get_model_path
import os
audio, script, out = sys.argv[1:4]
pcm = subprocess.run(['ffmpeg','-v','error','-i',audio,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout
txt = open(script).read().replace("í", "i").replace("é", "").replace("omega-3","omega OMEGATHREE").replace("-"," ")
words = re.findall(r"[A-Za-z']+", txt.replace("a.m.", "a m").replace("p.m.", "p m").replace("P.M.", "p m"))
norm = [('three' if w=='OMEGATHREE' else w.lower()) for w in words]
merge = [w=='OMEGATHREE' for w in words]
d = Decoder(samprate=16000, lm=None)
extra = {'rxbar':'AA R EH K S B AA R', 'montrose':'M AA N T R OW Z', 'dante':'D AA N T EY', "dante's":'D AA N T EY Z', 'kofi':'K OW F IY', 'renee':'R AH N EY', 'thinslim':'TH IH N S L IH M', 'desmond':'D EH Z M AH N D', "desmond's":'D EH Z M AH N D Z', 'greta':'G R EH T AH', 'larabar':'L AA R AH B AA R', 'tasha':'T AA SH AH', 'manchaca':'M AE N CH AE K AH', 'pints':'P AY N T S', 'cashews':'K AE SH UW Z', "narrator's":'N EH R EY T ER Z', 'doorbell':'D AO R B EH L', 'pizzas':'P IY T S AH Z', 'pescatarian':'P EH S K AH T EH R IY AH N','keta':'K IY T AH','highkey':'HH AY K IY','lucia':'L UW S IY AH','teo':'T EY OW','minibar':'M IH N IY B AA R','marisol':'M EH R IH S OW L','canola':'K AH N OW L AH','jamal':'JH AH M AA L','planters':'P L AE N T ER Z','dorm':'D AO R M',"jamal's":'JH AH M AA L Z','fillets':'F IH L EY Z','checkout':'CH EH K AW T','intel':'IH N T EH L','avocado':'AE V AH K AA D OW', 'nico':'N IY K OW','triscuit':'T R IH S K IH T','hummus':'HH UH M AH S','andre':'AA N D R EY','rina':'R IY N AH','kashi':'K AA SH IY','catalina':'K AE T AH L IY N AH','tessa':'T EH S AH','neon':'N IY AA N','sniffs':'S N IH F S','crisps':'K R IH S P S','brownies':'B R AW N IY Z','brownie':'B R AW N IY','roommate':'R UW M M EY T','candle':'K AE N D AH L','bananas':'B AH N AE N AH Z','cheesecake':'CH IY Z K EY K','lactose':'L AE K T OW S','allergens':'AE L ER JH AH N Z','dietary':'D AY AH T EH R IY','mediterranean':'M EH D AH T ER EY N IY AH N','fitnibz':'F IH T N IH B Z','presets':'P R IY S EH T S','bulking':'B AH L K IH NG','edamame':'EH D AH M AA M EY','chickpeas':'CH IH K P IY Z',"kev's":'K EH V Z','kev':'K EH V','keto':'K IY T OW','kombucha':'K AH M B UW CH AH','kefir':'K AH F IH R','kimchi':'K IH M CH IY','medjool':'M EH JH UW L','baklava':'B AA K L AH V AA','halal':'HH AH L AA L','priya':'P R IY AH','noor':'N UH R','omega':'OW M EY G AH','gummies':'G AH M IY Z','unsalted':'AH N S AO L T IH D','auntie':'AE N T IY','marshmallows':'M AA R SH M EH L OW Z','pistachio':'P IH S T AE SH IY OW','dana\'s':'D AE N AH Z','probiotic':'P R OW B AY AA T IH K','gerald':'JH EH R AH L D','pcos':'P IY S IY OW EH S','seitan':'S EY T AE N','tempeh':'T EH M P EY','satiety':'S AH T AY AH T IY','glycemic':'G L AY S IY M IH K','chia':'CH IY AH',"maya's":'M AY AH Z','maya':'M AY AH','jade':'JH EY D',"rosa's":'R OW Z AH Z','rosa':'R OW Z AH','ish':'IH SH','layoff':'L EY AO F','cheddar':'CH EH D ER','supplement':'S AH P L AH M AH N T','marcus':'M AA R K AH S','prediabetes':'P R IY D AY AH B IY T IY Z','slurpable':'S L ER P AH B AH L','smearcase':'S M IH R K EY S','bilal':'B IH L AA L','safa':'S AA F AH',"campbell's":'K AE M B AH L Z',"dana's":'D EY N AH Z','quest':'K W EH S T','olipop':'OW L IY P AA P','prebiotic':'P R IY B AY AA T IH K','nesquik':'N EH S K W IH K','fairlife':'F EH R L AY F','barebells':'B EH R B EH L Z','ahoy':'AH HH OY','glp':'JH IY EH L P IY','rescheduling':'R IY S K EH JH UW L IH NG','granola':'G R AH N OW L AH', 'jules':'JH UW L Z', 'teresa':'T ER IY S AH', "teresa's":'T ER IY S AH Z', 'choczero':'CH AA K Z IH R OW', 'breyers':'B R AY ER Z', 'kodiak':'K OW D IY AE K', 'eggo':'EH G OW', 'eggos':'EH G OW Z', 'nibz':'N IH B Z', 'duds':'D AH D Z', 'walt':'W AO L T', 'caramels':'K EH R AH M AH L Z', 'theo':'TH IY OW', 'skinnypop':'S K IH N IY P AA P', 'tariq':'T AA R IH K', 'clif':'K L IH F', 'frappuccino':'F R AE P AH CH IY N OW', 'latte':'L AA T EY', 'caf':'K AE F EY', 'tortilla':'T AO R T IY AH', 'holsters':'HH OW L S T ER Z', 'ivy':'AY V IY', 'madegood':'M EY D G UH D', 'microscopic':'M AY K R AH S K AA P IH K', 'nacho':'N AA CH OW', 'marlon':'M AA R L AH N', 'salami':'S AH L AA M IY', 'tamsin':'T AE M Z IH N', 'tyrell':'T AY R EH L', 'hellmann':'HH EH L M AH N', "hellmann's":'HH EH L M AH N Z', 'gulfgate':'G AH L F G EY T', 'mayo':'M EY OW', 'deviled':'D EH V AH L D', 'rita':'R IY T AH', "rita's":'R IY T AH Z', 'carmen':'K AA R M AH N', 'macros':'M AE K R OW Z', 'starkist':'S T AA R K IH S T', 'hank':'HH AE NG K', 'rodrigo':'R AA D R IY G OW', 'creekside':'K R IY K S AY D', 'lou':'L UW', 'opal':'OW P AH L', 'ta':'T AA', 'da':'D AA', 'abs':'AE B Z', 'usher':'AH SH ER', 'sardines':'S AA R D IY N Z', 'earl':'ER L', 'kidneys':'K IH D N IY Z', 'celeste':'S AH L EH S T', 'califia':'K AE L AH F IY AH', 'sommelier':'S AH M AH L Y EY', 'sommeliers':'S AH M AH L Y EY Z', 'eggnog':'EH G N AA G', 'nutmeg':'N AH T M EH G', 'swirls':'S W ER L Z', 'nog':'N AA G', 'zeus':'Z UW S', 'hera':'HH EH R AH', 'ambrosia':'AE M B R OW ZH AH', 'kalamata':'K AA L AH M AA T AH', 'olympus':'AH L IH M P AH S'}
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
