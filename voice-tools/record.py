# python record.py <app folder> [part parts]   With a part (0 of 4, say) it only fills the cache, so several can run at once. Without one it records clips.json with Silero into voice/<n>.mp3 and voice/index.json
import torch, numpy as np, lameenc, json, re, os, sys
sys.stdout.reconfigure(encoding='utf-8')
SR=24000; out=sys.argv[1]+'/voice'; os.makedirs(out,exist_ok=True)
m=torch.package.PackageImporter("model/v5_cis_base.pt").load_pickle("tts_models","model"); m.to(torch.device("cpu")); WARM=len(sys.argv)>3; torch.set_num_threads(3 if WARM else 8)
VOICE=dict(male="dmitriy",second="vika",third="roman",narrator="ekaterina",tamara="zinaida",boris="roman",lena="vika",galya="oksana",anton="eduard",oleg="alexandr",pavel="dmitriy",nina="albina",rita="zara",timur="marat",vera="ramilia",misha="bogdan",anya="karina",yura="igor",zoya="alfia")
NAMES=dict(zip("АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ","+а б+э в+э г+э д+э +е й+о ж+э з+э +и и_кр+аткое к+а +эль +эм +эн +о п+э +эр +эс т+э +у +эф х+а ц+э ч+э ш+а щ+а тв+ёрдый_зн+ак +ы м+ягкий_знак +э +ю +я".split(" ")))
QUIET=set("в с к о у и а на по за от из до не ни но же ли бы то со во ко об под над при про для без".split())
ALONE={'в':'в Москв+е','к':'к м+орю','с':'с др+угом'} # a lone consonant can't be spoken, so you hear it in front of a word
NUM={0:"ноль ноль",7:"с+емь",9:"д+евять",10:"д+есять",11:"од+иннадцать",12:"дв+енадцать",15:"пятн+адцать",30:"тр+идцать",40:"с+орок",50:"пятьдес+ят"}
for i,w in enumerate("од+ин дв+а тр+и чет+ыре п+ять ш+есть".split(),41): NUM[i]="с+орок "+w
def prep(t):
    t=re.sub(r"\d+",lambda m:NUM[int(m[0])],re.sub(r"(\d):(\d)",r"\1 \2",t))
    if t in ALONE: return ALONE[t]+'.'
    if t in NAMES: return NAMES[t].replace('_',' ')+'.'
    t=re.sub(r"([аеиоуыэюяАЕИОУЫЭЮЯ])'",r"+\1",t); t=re.sub(r"(?<!\+)([ёЁ])",r"+\1",t)
    def one(w):
        w=w.group(0)
        if '+' in w or w.lower() in QUIET and len(t)>len(w) or len(re.findall('[аеиоуыэюя]',w,re.I))!=1: return w
        return re.sub(r"([аеиоуыэюя])",r"+\1",w,count=1,flags=re.I)
    t=re.sub(r"[а-яё+]+",one,t,flags=re.I)
    t=re.sub(r"[«»“”\"]","",t).replace("—",",").replace("–",",").replace(" ,",",")
    return t if re.search(r"[.!?…]$",t) else t+'.'
clips=json.load(open('clips.json',encoding='utf-8')); index={}; files={}; total=0; bad=[]
done={}; cache='cache'; os.makedirs(cache,exist_ok=True)
import hashlib
for i,(t,who,n) in enumerate(clips):
    if WARM and i%int(sys.argv[3])!=int(sys.argv[2]): continue
    p=prep(t); c=f"{cache}/{hashlib.md5((p+who).encode()).hexdigest()}.npy"
    if os.path.exists(c[:-3]+'mp3'): # already encoded
        if WARM: continue
        b=open(c[:-3]+'mp3','rb').read(); f=files.setdefault(n,bytearray()); index.setdefault(t,[]).extend([n,len(f),len(b)]); f+=b; total+=len(b)/6000; continue
    if os.path.exists(c): a=np.load(c)
    else:
        try: a=m.apply_tts(text=p,speaker="ru_"+VOICE[who],sample_rate=SR).numpy()
        except Exception as e: bad.append((t,p,repr(e)[:90])); continue
        np.save(c,a.astype(np.float32))
    loud=np.where(abs(a)>.012)[0]
    if len(loud)<SR*.05: bad.append((t,p,'silent')); continue
    a=a[max(0,loud[0]-int(.04*SR)):loud[-1]+int(.12*SR)]; a=a/np.abs(a).max()*.85
    sec=len(a)/SR; syl=len(re.findall('[аеёиоуыэюя]',t,re.I)); 
    if len(t)>1 and not .08<sec/max(syl,1)<.75: bad.append((t,p,f'odd length {sec:.2f}s'))
    e=lameenc.Encoder(); e.set_bit_rate(48); e.set_in_sample_rate(SR); e.set_channels(1); e.set_quality(2); e.silence()
    b=bytes(e.encode((np.pad(a,(int(.05*SR),int(.08*SR)))*32767).astype(np.int16).tobytes())+e.flush()); open(c[:-3]+'mp3','wb').write(b)
    if WARM: continue
    f=files.setdefault(n,bytearray()); index.setdefault(t,[]).extend([n,len(f),len(b)]); f+=b; total+=sec
    if i%300==0: print(i,len(clips),flush=True)
if WARM: print('part',sys.argv[2],'done, problems',len(bad)); print(*bad[:20],sep='\n'); sys.exit()
for n,f in files.items(): open(f'{out}/{n}.mp3','wb').write(f)
index['#']=hashlib.md5(b''.join(bytes(f) for f in files.values())).hexdigest()[:8]
json.dump(index,open(f'{out}/index.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('clips',len(index),'minutes',round(total/60,1),'MB',round(sum(map(len,files.values()))/1e6,1),'problems',len(bad)); print(*bad[:40],sep='\n')
