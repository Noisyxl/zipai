/* The $0 map. X: what it takes to get the model (open a chat, get a free key, run it at home, pay).
   Y: Artificial Analysis Intelligence Index, drawn to scale. The strip under the axis lists free options with no public score, in no order.
   Scores and prices: OpenRouter's public model list, 30 November 2026. Arrows are this site's picks, not a benchmark. */
const MAP_PAID=[ /* id, name, icon, $in, $out, index, -, maker, pick (id in MAP_FREE), tile x, label side */
 ["fable","Claude Fable 5.2","claude",8,40,64.8,0,"anthropic","hchat",1195,"r"],
 ["astra","GPT-6.2 Astra","openai",8,40,62.2,0,"openai","hchat",1596,"l"],
 ["neon","Gemini 4 Neon","gemini",3,15,61.5,0,"google","hapi",1336,"l"],
 ["opus","Claude Opus 5.5","claude",4,20,59.1,0,"anthropic","kimi",1440,"r"],
 ["sonnet","Claude Sonnet 5.5","claude",2,10,54.7,0,"anthropic","kimi",1195,"r"],
 ["terra","GPT-6.1 Terra","openai",1,5,51.4,0,"openai","kimi",1430,"r"],
 ["haiku","Claude Haiku 5.5","claude",0.1,0.5,36.5,0,"anthropic","hy4",1240,"r"],
 ["luna","GPT-6 Luna","openai",0.1,0.5,27.9,0,"openai","hy4",1430,"r"]
];
const MAP_FREE=[ /* id, label, icon, index or null, zone (0 chat, 1 free API, 2 run at home), -, what, url, short line, tile x (scored) or slot (unscored), label side */
 ["hchat","Gemini 4 Hydrogen","gemini",54.1,0,0,"Free in Google AI Studio, in the browser, inside rate limits.","https://aistudio.google.com","in AI Studio",190,"r"],
 ["kimi","Kimi K3.1 Pro","kimi",46.6,0,0,"Free in Kimi's chat. The strongest open-weight model on the index.","https://www.kimi.com","in Kimi's chat",190,"r"],
 ["ds","DeepSeek V4.1 Flash","deepseek",32.4,0,0,"Free in DeepSeek's chat. Open weights too.","https://chat.deepseek.com","in DeepSeek's chat",250,"b"],
 ["glm","GLM 5.3","zai",31.6,0,0,"Free in Z.ai's chat. Open weights too.","https://chat.z.ai","in Z.ai's chat",440,"b"],
 ["hapi","Hydrogen API","gemini",54.1,1,0,"Free tier on the Gemini API. Make a key in AI Studio.","https://aistudio.google.com/apikey","free API tier",545,"r"],
 ["hy4","Tencent Hy4","tencent",34.6,2,0,"Open weights you can download.","https://huggingface.co/tencent","open weights",860,"r"],
 ["qhome","Qwen3.8 27B","qwen",20.1,2,0,"Runs at home on a 24 GB card. A 16.6 GB download.","https://huggingface.co/unsloth/Qwen3.8-27B-GGUF","24 GB card",860,"b"],
 ["ink","Inkling 2 Mini","cube",20.1,2,0,"Open weights from Thinking Machines. Fits a 24 GB card.","https://huggingface.co/unsloth/Inkling-2-Mini-GGUF","24 GB card",1020,"b"],
 /* free, no public score: a strip under the axis, in no order */
 ["cfree","Claude","claude",null,0,0,"Free plan in the Claude app, with a lighter model than the paid plans.","https://claude.ai","free plan",0],
 ["gfree","ChatGPT","openai",null,0,0,"Free plan in ChatGPT, with a lighter model than the paid plans.","https://chatgpt.com","free plan",1],
 ["grok","Grok","xai",null,0,0,"Free tier in Grok.","https://grok.com","free tier",2],
 ["pplx","Perplexity","perplexity",null,0,0,"Free answers with web sources.","https://www.perplexity.ai","free tier",3],
 ["flite","Gemini Flash-Lite","gemini",null,1,0,"Gemini 3.5 Flash-Lite keeps a free API tier.","https://aistudio.google.com/apikey","free API tier",4],
 ["nemu","Nemotron 3 Ultra","nvidia",null,1,0,"NVIDIA's large open model, served free on OpenRouter.","https://openrouter.ai/nvidia/nemotron-3-ultra-550b-a55b:free","OpenRouter, free",5],
 ["ernie","ERNIE 5.5 Flash","baidu",null,1,0,"Baidu's fast preview model, served free on OpenRouter.","https://openrouter.ai/baidu/ernie-5.5-flash-preview:free","OpenRouter, free",6],
 ["mapi","Mistral API","mistral",null,1,0,"Free API mode for testing.","https://console.mistral.ai","free mode",7],
 ["groq","Groq","groq",null,1,0,"Free developer tier with very fast open models.","https://console.groq.com","free dev tier",8],
 ["oss","gpt-oss 20B","openai",null,2,0,"OpenAI's open-weight model. An 11.6 GB download for a 16 GB card.","https://huggingface.co/unsloth/gpt-oss-20b-GGUF","11.6 GB",9],
 ["lgemma","Gemma 4 31B","gemma",null,2,0,"Open weights. An 18.3 GB download for a 24 GB card. Reads images.","https://huggingface.co/unsloth/gemma-4-31B-it-GGUF","18.3 GB",10],
 ["l70","Llama 3.3 70B","meta",null,2,0,"A 42.5 GB download for a 48 GB workstation.","https://huggingface.co/unsloth/Llama-3.3-70B-Instruct-GGUF","42.5 GB",11]
];
const MAP_ARROWS=MAP_PAID.map(n=>[n[0],n[8]]);
const MG={W:1700,H:1250,ax:110,y0:150,y1:930,lo:15,hi:68,xb:960,zx:[110,455,790,1130,1660],zt:["open a chat","get a free key","run it at home","pay"],stripY:1118,stripCols:6};
const mapY=i=>MG.y1-(i-MG.lo)/(MG.hi-MG.lo)*(MG.y1-MG.y0);
const MAP_SLOT={},MAP_SIDE={},MAP_NAME={};
MAP_PAID.forEach(n=>{MAP_SLOT[n[0]]=[n[9],mapY(n[5])];MAP_SIDE[n[0]]=n[10];MAP_NAME[n[0]]=n[1];});
MAP_FREE.forEach(f=>{ if(f[3]){MAP_SLOT[f[0]]=[f[9],mapY(f[3])];MAP_SIDE[f[0]]=f[10];} else {const c=f[9]%MG.stripCols,r=Math.floor(f[9]/MG.stripCols);MAP_SLOT[f[0]]=[MG.ax+60+c*((MG.W-MG.ax-70)/MG.stripCols),MG.stripY+r*74];MAP_SIDE[f[0]]="s";} MAP_NAME[f[0]]=f[1]; });
const mapPos=id=>MAP_SLOT[id];
const MAP_COL={hchat:"#2f6df6",hapi:"#8b5cf6",kimi:"#f08a00",hy4:"#12a15a"};
/* Routes never cross: the top models run in level lanes and drop onto their target from above, the rest leave the pay zone level and bend once. */
function mapArrow(a,b,cls){const [x1,y1]=mapPos(a),[x2,y2]=mapPos(b),r=v=>v.toFixed(0),edge=MG.zx[3]-6;
  const sx=MAP_SIDE[a]==="l"?x1-46-MAP_NAME[a].length*11.6:x1-38, same=MAP_PAID.filter(n=>n[8]===b).sort((p,q)=>q[5]-p[5]).map(n=>n[0]), k=same.indexOf(a)-(same.length-1)/2;
  let d;
  if(a==="astra"){const top=mapY(64.8)-64,dx=x2-16; d=`M${x1} ${r(y1-36)}V${r(top+44)}Q${x1} ${r(top)} ${x1-44} ${r(top)}H${dx+44}Q${dx} ${r(top)} ${dx} ${r(top+44)}V${r(y2-42)}`;}
  else if(b==="hchat"||b==="hapi"){const dx=x2+(b==="hchat"?14:4); d=`M${r(sx)} ${r(y1)}H${dx+56}Q${dx} ${r(y1)} ${dx} ${r(y1+56)}V${r(y2-42)}`;}
  else {const ex=x2+48+MAP_NAME[b].length*11.4,ey=y2+k*13,w=edge-ex; d=`M${r(sx)} ${r(y1)}H${edge}C${r(edge-w*.5)} ${r(y1)} ${r(ex+w*.5)} ${r(ey)} ${r(ex+10)} ${r(ey)}`;}
  return `<path class="arr ${cls||""}" data-from="${a}" data-to="${b}" style="--c:${MAP_COL[b]}" d="${d}" marker-end="url(#mah-${b})"/>`;}
function mapTile(ico,x,y,s){const svg=ICONS[ico]||ICONS.cube,h=s/2,k=s*.58; return `<rect x="${x-h}" y="${y-h}" width="${s}" height="${s}" rx="${s*.3}" class="tile" filter="url(#msh)"/><svg x="${x-k/2}" y="${y-k/2}" width="${k}" height="${k}" viewBox="0 0 24 24" color="#161412">${svg.replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"")}</svg>`;}
function mapNode(id,name,ico,zone,cls,aria){const [x,y]=mapPos(id),sd=MAP_SIDE[id],s=sd==="s"?46:58;
  const t=sd==="b"?`<text x="${x}" y="${y+54}" text-anchor="middle" class="nm">${name}</text>`:sd==="l"?`<text x="${x-42}" y="${y+7}" text-anchor="end" class="nm">${name}</text>`:`<text x="${x+(sd==="s"?34:42)}" y="${y+(sd==="s"?6:7)}" class="nm${sd==="s"?" sm":""}">${name}</text>`;
  const w=name.length*(sd==="s"?10:12)+16,hit=sd==="b"?[x-Math.max(w,s)/2,y-s/2,Math.max(w,s),s+34]:sd==="l"?[x-s/2-w-8,y-s/2,w+s+8,s]:[x-s/2,y-s/2,s+w+8,s];
  const pk=MAP_PAID.find(n=>n[0]===id),col=pk?MAP_COL[pk[8]]:MAP_COL[id];
  return `<g class="nd ${cls}${col?" wired":""}" tabindex="0" role="button" data-id="${id}" data-z="${zone}" aria-label="${aria}"${col?` style="--c:${col}"`:""}><rect x="${hit[0].toFixed(0)}" y="${hit[1].toFixed(0)}" width="${hit[2].toFixed(0)}" height="${hit[3].toFixed(0)}" fill="#fff" fill-opacity="0"/><rect x="${x-s/2-6}" y="${y-s/2-6}" width="${s+12}" height="${s+12}" rx="${s*.3+5}" class="ring"/>${mapTile(ico,x,y,s)}${t}</g>`;}
function mapSVG(){const g=MG; let o=`<svg class="zmap" viewBox="0 0 ${g.W} ${g.H}" role="img" aria-label="Map of AI models: what it takes to get each one, and how it scores">
<defs>${Object.entries(MAP_COL).map(([k,c])=>`<marker id="mah-${k}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.4" markerHeight="5.4" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="${c}"/></marker>`).join("")}
<marker id="max" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="#161412"/></marker>
<filter id="msh" x="-40%" y="-40%" width="180%" height="190%"><feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#3a2c14" flood-opacity=".15"/></filter>
<linearGradient id="mpay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d3cd"/><stop offset="1" stop-color="#f6dfd8"/></linearGradient></defs>
<text x="70" y="92" class="ttl">Which AI is actually free?</text>
<rect x="${g.zx[3]+10}" y="${g.y0-34}" width="${g.zx[4]-g.zx[3]-10}" height="${g.xb-g.y0+34}" rx="24" fill="url(#mpay)" pointer-events="none"/>`;
 for(const t of [20,30,40,50,60]) o+=`<path d="M${g.ax} ${mapY(t)}H${g.zx[4]}" class="grid"/><text x="${g.ax-18}" y="${mapY(t)+8}" text-anchor="end" class="tick">${t}</text>`;
 [1,2,3].forEach(i=>o+=`<path d="M${g.zx[i]} ${g.y0-20}V${g.xb+50}" class="grid v"/>`);
 o+=`<path d="M${g.ax} ${g.xb}V${g.y0-34}" class="axis" marker-end="url(#max)"/><path d="M${g.ax} ${g.xb}H${g.zx[4]+6}" class="axis" marker-end="url(#max)"/>`;
 g.zt.forEach((t,i)=>o+=`<text x="${(g.zx[i]+g.zx[i+1])/2}" y="${g.xb+44}" text-anchor="middle" class="zt ${i===3?"hot":"ok"}">${t}</text>`);
 o+=`<text x="${g.ax}" y="${g.stripY-52}" class="cap">also free, no public score yet, so not ranked</text>
<g class="arrs">${MAP_ARROWS.map(a=>mapArrow(a[0],a[1],"base")).join("")}</g><g id="marr"></g>`;
 for(const n of MAP_PAID) o+=mapNode(n[0],n[1],n[2],3,"pd",`${n[1]}, $${n[4]} per million output tokens, index ${n[5]}`);
 for(const f of MAP_FREE) o+=mapNode(f[0],f[1],f[2],f[4],"fr",`${f[1]}, free${f[3]?", index "+f[3]:""}`);
 return o+"</svg>";}
const MAP_CSS=`.zmap{display:block;width:100%;height:auto;font-family:"Inter","Bricolage Grotesque",system-ui,sans-serif}
.zmap .ttl{fill:#161412;font-size:66px;font-weight:800;letter-spacing:-.04em}
.zmap .grid{stroke:#161412;stroke-opacity:.16;stroke-dasharray:2 6;fill:none}.zmap .grid.v{stroke-opacity:.3}
.zmap .axis{stroke:#161412;stroke-width:2.6;fill:none}
.zmap .tick{fill:#5d574f;font-size:24px;font-weight:500}
.zmap .zt{font-size:27px;font-weight:700}.zmap .ok{fill:#17834a}.zmap .hot{fill:#cf2f2f}
.zmap .cap{fill:#8a8378;font-size:19px;font-weight:600}
.zmap .tile{fill:#fff;stroke:#161412;stroke-opacity:.06;transition:transform .25s cubic-bezier(.3,1.6,.5,1);transform-box:fill-box;transform-origin:center}
.zmap .ring{fill:none;stroke:var(--c,#f0a818);stroke-width:0;opacity:0;transition:opacity .25s,stroke-width .25s}
.zmap .nm{fill:#161412;font-size:21px;font-weight:700;letter-spacing:-.01em}.zmap .nm.sm{font-size:18px;font-weight:600}
.zmap .arr{pointer-events:none;fill:none;stroke:var(--c);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1 8;opacity:.75;transition:opacity .3s,stroke-width .3s}
.zmap .nd{cursor:pointer;outline:none;transition:opacity .25s}
.zmap .nd:hover .tile,.zmap .nd:focus-visible .tile,.zmap .nd.on .tile{transform:scale(1.12)}
.zmap .nd:hover .ring,.zmap .nd:focus-visible .ring{opacity:.55;stroke-width:4}
.zmap .nd.on .ring{opacity:1;stroke-width:5;filter:drop-shadow(0 0 8px var(--c,#ffb21f))}
.zmap .nd:hover .nm{text-decoration:underline;text-decoration-thickness:2px}
.zmap.filter .nd:not(.keep){opacity:.2}.zmap.filter .arr{opacity:.1}
.zmap.picked .arr.base,.zmap.hov .arr.base{opacity:.12}
.zmap .arr.base.lit,.zmap #marr .arr{opacity:1;stroke-width:5;stroke-dasharray:none;filter:drop-shadow(0 0 6px var(--c))}
.zmap.all .arr.base{opacity:1;stroke-width:4.6;stroke-dasharray:14 9;filter:drop-shadow(0 0 5px var(--c))}
.zmap.all .nd.wired .ring{opacity:1;stroke-width:5;filter:drop-shadow(0 0 9px var(--c))}
.zmap.all .nd.wired .tile{transform:scale(1.08)}
.zmap.all .nd:not(.wired){opacity:.42}
@media (prefers-reduced-motion:no-preference){.zmap .arr{animation:mflow 1s linear infinite}.zmap .nd.on .ring{animation:mpulse 1.6s ease-in-out infinite}
@keyframes mflow{to{stroke-dashoffset:-18}}.zmap.all .arr.base{animation:mrun .7s linear infinite}@keyframes mrun{to{stroke-dashoffset:-23}}@keyframes mpulse{50%{stroke-width:9;opacity:.55}}}`;
