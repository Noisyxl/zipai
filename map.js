/* The $0 map: a four-quadrant chart. Left costs nothing, right costs money. Top is closed models from the big three, bottom is open weights.
   Inside a quadrant, rows run from the highest Artificial Analysis index to the lowest. Not to scale.
   Scores and prices: OpenRouter's public model list, 30 November 2026. Arrows are this site's picks, not a benchmark. */
const MAP_PAID=[ /* id, name, icon, $in, $out, index, label side, maker, pick (id in MAP_FREE) */
 ["fable","Claude Fable 5.2","claude",8,40,64.8,"r","anthropic","kimi"],
 ["astra","GPT-6.2 Astra","openai",8,40,62.2,"r","openai","hapi"],
 ["neon","Gemini 4 Neon","gemini",3,15,61.5,"t","google","hchat"],
 ["carbon","Gemini 4 Carbon","gemini",2,10,60.1,"l","google","hchat"],
 ["opus","Claude Opus 5.5","claude",4,20,59.1,"r","anthropic","kimi"],
 ["sol","GPT-6.2 Sol","openai",2,10,57.3,"l","openai","hapi"],
 ["sonnet","Claude Sonnet 5.5","claude",2,10,54.7,"r","anthropic","kimi"],
 ["hpaid","Gemini 4 Hydrogen","gemini",1.5,7.5,54.1,"l","google","hapi"],
 ["terra","GPT-6.1 Terra","openai",1,5,51.4,"l","openai","hapi"],
 ["kimiapi","Kimi K3.1 Pro","kimi",0.253,8.8,46.6,"r","open","kimi"],
 ["haiku","Claude Haiku 5.5","claude",0.1,0.5,36.5,"r","anthropic","kimi"],
 ["dsapi","DeepSeek V4.1 Flash","deepseek",0.051,0.567,32.4,"l","open","ds"],
 ["glmapi","GLM 5.3","zai",0.07,1.4,31.6,"r","open","glm"],
 ["luna","GPT-6 Luna","openai",0.1,0.5,27.9,"r","openai","ds"],
 ["qapi","Qwen3.8 27B","qwen",0.06,1.96,20.1,"r","open","qhome"]
];
const MAP_FREE=[ /* id, label, icon, index or null, how (0 chat, 1 free API, 2 run at home), -, what, url, maker, quadrant, column (0 next to the axis), row, short line */
 ["hchat","Gemini 4 Hydrogen","gemini",54.1,0,0,"Free in Google AI Studio, in the browser, inside rate limits.","https://aistudio.google.com","google","tl",0,0,"free in AI Studio"],
 ["hapi","Hydrogen API","gemini",54.1,1,0,"Free tier on the Gemini API. Make a key in AI Studio.","https://aistudio.google.com/apikey","google","tl",0,1,"free API tier"],
 ["gapp","Gemini app","gemini",null,0,0,"Free plan. Free users get Gemini 4 Hydrogen through Auto when it fits the prompt.","https://gemini.google.com","google","tl",0,2,"free plan, Hydrogen via Auto"],
 ["cfree","Claude","claude",null,0,0,"Free plan in the Claude app, with a lighter model than the paid plans.","https://claude.ai","anthropic","tl",1,0,"free plan, lighter model"],
 ["gfree","ChatGPT","openai",null,0,0,"Free plan in ChatGPT, with a lighter model than the paid plans.","https://chatgpt.com","openai","tl",1,1,"free plan, lighter model"],
 ["kimi","Kimi K3.1 Pro","kimi",46.6,0,0,"Free in Kimi's chat. The strongest open-weight model on the index.","https://www.kimi.com","open","bl",0,0,"free in Kimi's chat"],
 ["ds","DeepSeek V4.1 Flash","deepseek",32.4,0,0,"Free in DeepSeek's chat. Open weights too.","https://chat.deepseek.com","open","bl",0,1,"free in DeepSeek's chat"],
 ["glm","GLM 5.3","zai",31.6,0,0,"Free in Z.ai's chat. Open weights too.","https://chat.z.ai","open","bl",0,2,"free in Z.ai's chat"],
 ["qhome","Qwen3.8 27B","qwen",20.1,2,0,"Runs at home on a 24 GB card. A 16.6 GB download.","https://huggingface.co/unsloth/Qwen3.8-27B-GGUF","open","bl",0,3,"runs on a 24 GB card"],
 ["hy4","Tencent Hy4","tencent",34.6,2,0,"Open weights you can download.","https://huggingface.co/tencent","open","bl",1,0,"open weights"],
 ["ink","Inkling 2 Mini","cube",20.1,2,0,"Open weights from Thinking Machines. Fits a 24 GB card.","https://huggingface.co/unsloth/Inkling-2-Mini-GGUF","open","bl",1,1,"runs on a 24 GB card"],
 ["gemma","Gemma 4 31B","gemma",null,1,0,"Google's largest open Gemma, served free on OpenRouter. 262K context.","https://openrouter.ai/google/gemma-4-31b-it:free","open","bl",1,2,"free on OpenRouter"],
 ["oss","gpt-oss 20B","openai",null,2,0,"OpenAI's open-weight model. An 11.6 GB download for a 16 GB card.","https://huggingface.co/unsloth/gpt-oss-20b-GGUF","open","bl",1,3,"runs on a 16 GB card"]
];
const MAP_ARROWS=[["neon","hchat"],["opus","kimi"],["astra","hapi"]];
const MG={W:1800,H:1120,cx:900,cy:560,top:150,bot:660,pitchT:66,pitchB:84,rIn:964,rOut:1376,lIn:836,lOut:420};
const MAP_RING={google:"#3b7cf0",anthropic:"#d97757",openai:"#161412",open:"#1f9d55"};
/* where each paid model sits: quadrant column and row, ordered by index */
const MAP_SLOT={}; (function(){ const big=MAP_PAID.filter(n=>n[7]!=="open"), open=MAP_PAID.filter(n=>n[7]==="open");
  big.forEach((n,i)=>MAP_SLOT[n[0]]=i<6?[MG.rIn,MG.top+i*MG.pitchT]:[MG.rOut,MG.top+(i-6)*MG.pitchT]);
  open.forEach((n,i)=>MAP_SLOT[n[0]]=[MG.rIn,MG.bot+i*MG.pitchB]);
  MAP_FREE.forEach(f=>MAP_SLOT[f[0]]=[f[10]?MG.lOut:MG.lIn,(f[9]==="tl"?MG.top+10:MG.bot)+f[11]*MG.pitchB]); })();
const mapPos=id=>MAP_SLOT[id];
function mapArrow(a,b,cls){const [x1,y1]=mapPos(a),[x2,y2]=mapPos(b),sx=x1-33,ex=x2+37,k=Math.max(34,Math.abs(y2-y1)*.45);
  return `<path class="arr ${cls||""}" data-from="${a}" d="M${sx} ${y1}C${sx-k} ${y1} ${ex+k} ${y2} ${ex} ${y2}" marker-end="url(#mah)"/>`;}
function mapChip(ico,x,y,ring){const s=ICONS[ico]||ICONS.cube; return `<circle cx="${x}" cy="${y}" r="26" fill="#fff" stroke="${ring}" stroke-width="3.6" class="chip"/><svg x="${x-13}" y="${y-13}" width="26" height="26" viewBox="0 0 24 24" color="#161412">${s.replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"")}</svg>`;}
function mapNode(id,name,ico,mk,sub,right,free,aria){const [x,y]=mapPos(id),tx=right?x+42:x-42,an=right?"start":"end";
  return `<g class="nd${free?" fr":""}" tabindex="0" role="button" data-id="${id}" data-mk="${mk}" aria-label="${aria}">${mapChip(ico,x,y,MAP_RING[mk])}<text x="${tx}" y="${y-2}" text-anchor="${an}" class="nm">${name}</text><text x="${tx}" y="${y+20}" text-anchor="${an}" class="sb">${sub}</text></g>`;}
function mapSVG(){const g=MG; let o=`<svg class="zmap" viewBox="0 0 ${g.W} ${g.H}" role="img" aria-label="Four-quadrant map of AI models: free or paid, closed or open weights">
<defs><marker id="mah" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7.5" markerHeight="7.5" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="#d99a16"/></marker>
<linearGradient id="mtl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfeeda"/><stop offset="1" stop-color="#eef3e3"/></linearGradient>
<linearGradient id="mtr" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6cfc9"/><stop offset="1" stop-color="#f6ebe2"/></linearGradient>
<linearGradient id="mbl" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#dcefc9"/><stop offset="1" stop-color="#f1f1e2"/></linearGradient>
<linearGradient id="mbr" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e3ded4"/><stop offset="1" stop-color="#f2ede4"/></linearGradient></defs>
<rect x="40" y="40" width="860" height="520" fill="url(#mtl)"/><rect x="900" y="40" width="860" height="520" fill="url(#mtr)"/><rect x="40" y="560" width="860" height="520" fill="url(#mbl)"/><rect x="900" y="560" width="860" height="520" fill="url(#mbr)"/>
<rect x="40" y="40" width="1720" height="1040" rx="14" fill="none" stroke="#161412" stroke-opacity=".12"/>
<path d="M${g.cx} 78V1046M40 ${g.cy}H1760" class="axis"/>
<text x="${g.cx}" y="68" text-anchor="middle" class="axl">&#8593; Closed models</text><text x="${g.cx}" y="1072" text-anchor="middle" class="axl">&#8595; Open weights</text>
<text x="66" y="${g.cy-16}" class="axl ok">&#8592; Costs zip</text><text x="1734" y="${g.cy-16}" text-anchor="end" class="axl hot">Costs money &#8594;</text>
<text x="66" y="92" class="q">FREE FROM THE BIG THREE</text><text x="1734" y="92" text-anchor="end" class="q">THE $200 CROWD</text>
<text x="66" y="1050" class="q">FREE AND OPEN</text><text x="1734" y="1050" text-anchor="end" class="q">OPEN, CHEAP API</text>
<text x="66" y="${g.cy+26}" class="note">rows run from the highest index score to the lowest</text>
<g transform="rotate(-8 1560 880)"><rect x="1452" y="838" width="216" height="84" rx="14" fill="none" stroke="#e5263d" stroke-width="5"/><rect x="1461" y="847" width="198" height="66" rx="8" fill="none" stroke="#e5263d" stroke-width="1.6"/><text x="1560" y="898" text-anchor="middle" class="stamp">ZIP.AI</text></g>
<g class="arrs">${MAP_ARROWS.map(a=>mapArrow(a[0],a[1],"base")).join("")}</g><g id="marr"></g>`;
 for(const n of MAP_PAID) o+=mapNode(n[0],n[1],n[2],n[7],`$${n[4]} per 1M out &#183; index ${n[5]}`,true,false,`${n[1]}, $${n[4]} per million output tokens, index ${n[5]}`);
 for(const f of MAP_FREE) o+=mapNode(f[0],f[1],f[2],f[8],`${f[12]}${f[3]?` &#183; index ${f[3]}`:""}`,false,true,`${f[1]}, free${f[3]?", index "+f[3]:""}`);
 return o+"</svg>";}
const MAP_CSS=`.zmap{display:block;width:100%;height:auto;font-family:"Bricolage Grotesque",system-ui,sans-serif}
.zmap .axis{stroke:#161412;stroke-width:2.6;fill:none}
.zmap .axl{fill:#161412;font-size:27px;font-weight:800;letter-spacing:-.02em;paint-order:stroke;stroke:#f1ece1;stroke-width:12px;stroke-linejoin:round}.zmap .axl.ok{fill:#1a8a4a}.zmap .axl.hot{fill:#d2332a}
.zmap .q{fill:#6b655c;font-size:19px;font-weight:800;letter-spacing:.14em}
.zmap .note{fill:#8a8378;font-size:15.5px}
.zmap .stamp{fill:#e5263d;font-size:50px;font-weight:800;letter-spacing:-.02em}
.zmap .nm{fill:#161412;font-size:25px;font-weight:800;letter-spacing:-.025em}
.zmap .sb{fill:#5d574f;font-size:16px;font-style:italic}
.zmap .arr{fill:none;stroke:#d99a16;stroke-width:3.2;stroke-linecap:round}
.zmap .nd{cursor:pointer;outline:none;transition:opacity .25s}
.zmap .chip{transition:transform .25s cubic-bezier(.3,1.6,.5,1),stroke-width .2s;transform-box:fill-box;transform-origin:center}
.zmap .nd:hover .chip,.zmap .nd:focus-visible .chip,.zmap .nd.on .chip{transform:scale(1.18)}
.zmap .nd.on .chip{stroke:#d99a16;stroke-width:6}.zmap .nd:focus-visible .chip{stroke:#e5263d;stroke-width:6}
.zmap .nd:hover .nm{text-decoration:underline;text-decoration-thickness:2px}
.zmap.filter .nd:not(.keep){opacity:.2}.zmap.picked .arr.base{opacity:.22}`;
