/* The $0 map. X: what it takes to get the model (open a chat, get a free key, run it at home, pay).
   Y, upper field: Artificial Analysis Intelligence Index, drawn to scale. Lower band: free options with no public score, in no order.
   Scores and prices: OpenRouter's public model list, 30 November 2026. Arrows are this site's picks, not a benchmark. */
const MAP_PAID=[ /* id, name, icon, $in, $out, index, column in the paid zone, maker, pick (id in MAP_FREE) */
 ["fable","Claude Fable 5.2","claude",8,40,64.8,0,"anthropic","kimi"],
 ["astra","GPT-6.2 Astra","openai",8,40,62.2,1,"openai","hapi"],
 ["neon","Gemini 4 Neon","gemini",3,15,61.5,2,"google","hchat"],
 ["opus","Claude Opus 5.5","claude",4,20,59.1,3,"anthropic","kimi"],
 ["sol","GPT-6.2 Sol","openai",2,10,57.3,-1,"openai","hapi"],
 ["sonnet","Claude Sonnet 5.5","claude",2,10,54.7,0,"anthropic","kimi"],
 ["carbon","Gemini 4 Carbon","gemini",2,10,60.1,-1,"google","hchat"],
 ["terra","GPT-6.1 Terra","openai",1,5,51.4,2,"openai","hapi"],
 ["haiku","Claude Haiku 5.5","claude",0.1,0.5,36.5,1,"anthropic","kimi"],
 ["luna","GPT-6 Luna","openai",0.1,0.5,27.9,2,"openai","ds"]
].filter(n=>n[6]>=0);
const MAP_FREE=[ /* id, label, icon, index or null, zone (0 chat, 1 free API, 2 run at home), column, what, url, short line, row (unscored only) */
 ["hchat","Gemini 4 Hydrogen","gemini",54.1,0,0,"Free in Google AI Studio, in the browser, inside rate limits.","https://aistudio.google.com","in AI Studio"],
 ["kimi","Kimi K3.1 Pro","kimi",46.6,0,2,"Free in Kimi's chat. The strongest open-weight model on the index.","https://www.kimi.com","in Kimi's chat"],
 ["ds","DeepSeek V4.1 Flash","deepseek",32.4,0,1,"Free in DeepSeek's chat. Open weights too.","https://chat.deepseek.com","in DeepSeek's chat"],
 ["glm","GLM 5.3","zai",31.6,0,3,"Free in Z.ai's chat. Open weights too.","https://chat.z.ai","in Z.ai's chat"],
 ["hapi","Hydrogen API","gemini",54.1,1,1,"Free tier on the Gemini API. Make a key in AI Studio.","https://aistudio.google.com/apikey","free API tier"],
 ["hy4","Tencent Hy4","tencent",34.6,2,1,"Open weights you can download.","https://huggingface.co/tencent","open weights"],
 ["qhome","Qwen3.8 27B","qwen",20.1,2,0,"Runs at home on a 24 GB card. A 16.6 GB download.","https://huggingface.co/unsloth/Qwen3.8-27B-GGUF","24 GB card"],
 ["ink","Inkling 2 Mini","cube",20.1,2,2,"Open weights from Thinking Machines. Fits a 24 GB card.","https://huggingface.co/unsloth/Inkling-2-Mini-GGUF","24 GB card"],
 /* free, no public score: laid out in rows, in no order */
 ["cfree","Claude","claude",null,0,0,"Free plan in the Claude app, with a lighter model than the paid plans.","https://claude.ai","free plan",0],
 ["gfree","ChatGPT","openai",null,0,1,"Free plan in ChatGPT, with a lighter model than the paid plans.","https://chatgpt.com","free plan",0],
 ["gapp","Gemini app","gemini",null,0,2,"Free plan. Free users get Gemini 4 Hydrogen through Auto when it fits the prompt.","https://gemini.google.com","free plan",0],
 ["grok","Grok","xai",null,0,3,"Free tier in Grok.","https://grok.com","free tier",0],
 ["qchat","Qwen Chat","qwen",null,0,0,"Free chat with text, image and video.","https://chat.qwen.ai","free chat",1],
 ["lechat","Le Chat","mistral",null,0,1,"Mistral's free tier.","https://chat.mistral.ai","free tier",1],
 ["copilot","Copilot","copilot",null,0,2,"Microsoft's free Copilot chat tier.","https://copilot.microsoft.com","free tier",1],
 ["metaai","Meta AI","meta",null,0,3,"The free Meta AI assistant.","https://www.meta.ai","free",1],
 ["pplx","Perplexity","perplexity",null,0,0,"Free answers with web sources.","https://www.perplexity.ai","free tier",2],
 ["hfchat","HuggingChat","hf",null,0,1,"Open models in one free chat.","https://huggingface.co/chat","free chat",2],
 ["flite","Gemini Flash-Lite","gemini",null,1,0,"The fastest Gemini keeps a free API tier.","https://aistudio.google.com/apikey","free API tier",0],
 ["orgemma","Gemma 4 31B","gemma",null,1,1,"Google's largest open Gemma, served free on OpenRouter. 262K context.","https://openrouter.ai/google/gemma-4-31b-it:free","OpenRouter, free",0],
 ["nemu","Nemotron 3 Ultra","nvidia",null,1,2,"NVIDIA's large open model, served free on OpenRouter.","https://openrouter.ai/nvidia/nemotron-3-ultra-550b-a55b:free","OpenRouter, free",0],
 ["nemvl","Nemotron VL","nvidia",null,1,0,"Nemotron 3.5 Super VL reads text, images and video. Served free on OpenRouter.","https://openrouter.ai/nvidia/nemotron-3.5-super-vl:free","OpenRouter, free",1],
 ["ernie","ERNIE 5.5 Flash","baidu",null,1,1,"Baidu's fast preview model, served free on OpenRouter.","https://openrouter.ai/baidu/ernie-5.5-flash-preview:free","OpenRouter, free",1],
 ["groq","Groq","groq",null,1,2,"Free developer tier with very fast open models.","https://console.groq.com","free dev tier",1],
 ["nvb","NVIDIA build","nvidia",null,1,0,"Free developer tier for hosted open models.","https://build.nvidia.com","free dev tier",2],
 ["mapi","Mistral API","mistral",null,1,1,"Free API mode for testing.","https://console.mistral.ai","free mode",2],
 ["poll","Pollinations","pollinations",null,1,2,"Keyless text API. This site's chat runs on it.","https://pollinations.ai","no key at all",2],
 ["lgemma","Gemma 4 31B","gemma",null,2,0,"Open weights. An 18.3 GB download for a 24 GB card. Reads images.","https://huggingface.co/unsloth/gemma-4-31B-it-GGUF","18.3 GB",0],
 ["oss","gpt-oss 20B","openai",null,2,1,"OpenAI's open-weight model. An 11.6 GB download for a 16 GB card.","https://huggingface.co/unsloth/gpt-oss-20b-GGUF","11.6 GB",0],
 ["devs","Devstral Small 2","mistral",null,2,2,"Open weights built for coding agents. A 14.3 GB download.","https://huggingface.co/unsloth/Devstral-Small-2-24B-Instruct-2512-GGUF","14.3 GB",0],
 ["g12","Gemma 4 12B","gemma",null,2,0,"A 7.1 GB download for a 12 GB card or a 16 GB Mac.","https://huggingface.co/unsloth/gemma-4-12b-it-GGUF","7.1 GB",1],
 ["q9","Qwen3.5 9B","qwen",null,2,1,"A 5.7 GB download for a laptop with 16 GB.","https://huggingface.co/unsloth/Qwen3.5-9B-GGUF","5.7 GB",1],
 ["l70","Llama 3.3 70B","meta",null,2,2,"A 42.5 GB download for a 48 GB workstation.","https://huggingface.co/unsloth/Llama-3.3-70B-Instruct-GGUF","42.5 GB",1],
 ["neml","Nemotron 30B","nvidia",null,2,0,"A 25.3 GB download for a 32 GB machine.","https://huggingface.co/unsloth/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-GGUF","25.3 GB",2],
 ["q4","Qwen3.5 4B","qwen",null,2,1,"A 2.7 GB download. Runs on an 8 GB phone or any laptop.","https://huggingface.co/unsloth/Qwen3.5-4B-GGUF","2.7 GB",2],
 ["phi","Phi-4 mini","microsoft",null,2,2,"Microsoft's small model. A 2.5 GB download.","https://huggingface.co/unsloth/Phi-4-mini-instruct-GGUF","2.5 GB",2]
];
const MAP_ARROWS=[["neon","hchat"],["opus","kimi"],["astra","hapi"]];
const MG={W:2330,H:1500,ax:120,y0:150,y1:800,lo:17,hi:68,bandY:905,rowH:128,xb:1408,
  zones:[{x:150,w:540,n:4,t:"open a chat"},{x:710,w:450,n:3,t:"get a free key"},{x:1180,w:450,n:3,t:"run it at home"},{x:1670,w:630,n:4,t:"pay"}]};
const mapY=i=>MG.y1-(i-MG.lo)/(MG.hi-MG.lo)*(MG.y1-MG.y0);
const mapCol=(z,c)=>{const o=MG.zones[z]; return o.x+o.w/o.n*(c+.5);};
const MAP_SLOT={}; MAP_PAID.forEach(n=>MAP_SLOT[n[0]]=[mapCol(3,n[6]),mapY(n[5])]);
MAP_FREE.forEach(f=>MAP_SLOT[f[0]]=[mapCol(f[4],f[5]),f[3]?mapY(f[3]):MG.bandY+70+f[9]*MG.rowH]);
const mapPos=id=>MAP_SLOT[id];
function mapArrow(a,b,cls){const [x1,y1]=mapPos(a),[x2,y2]=mapPos(b),sx=x1-8,sy=y1-40,ex=x2+44,ey=y2-12,dx=sx-ex,up=Math.min(sy,ey)-40-dx*.07;
  return `<path class="arr ${cls||""}" data-from="${a}" d="M${sx} ${sy}C${(sx-dx*.18).toFixed(0)} ${up.toFixed(0)} ${(ex+dx*.35).toFixed(0)} ${up.toFixed(0)} ${ex} ${ey}" marker-end="url(#mah)"/>`;}
function mapTile(ico,x,y){const s=ICONS[ico]||ICONS.cube; return `<rect x="${x-33}" y="${y-33}" width="66" height="66" rx="18" class="tile" filter="url(#msh)"/><svg x="${x-19}" y="${y-19}" width="38" height="38" viewBox="0 0 24 24" color="#161412">${s.replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"")}</svg>`;}
function mapNode(id,name,ico,zone,sub,cls,aria){const [x,y]=mapPos(id);
  return `<g class="nd ${cls}" tabindex="0" role="button" data-id="${id}" data-z="${zone}" aria-label="${aria}">${mapTile(ico,x,y)}<text x="${x}" y="${y+57}" text-anchor="middle" class="nm">${name}</text><text x="${x}" y="${y+77}" text-anchor="middle" class="sb">${sub}</text></g>`;}
function mapSVG(){const g=MG,Z=g.zones; let o=`<svg class="zmap" viewBox="0 0 ${g.W} ${g.H}" role="img" aria-label="Map of AI models: what it takes to get each one, and how it scores">
<defs><marker id="mah" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="#d99a16"/></marker>
<marker id="max" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="#161412"/></marker>
<filter id="msh" x="-40%" y="-40%" width="180%" height="190%"><feDropShadow dx="0" dy="5" stdDeviation="6" flood-color="#3a2c14" flood-opacity=".16"/></filter></defs>
<rect x="${Z[3].x-22}" y="${g.y0-78}" width="${Z[3].w+44}" height="${g.xb-g.y0+78}" rx="26" class="paidbg"/>
<rect x="${g.ax+14}" y="${g.bandY-26}" width="${Z[2].x+Z[2].w-g.ax-6}" height="${g.xb-g.bandY+10}" rx="26" class="freebg"/>`;
 for(const t of [20,30,40,50,60]) o+=`<path d="M${g.ax} ${mapY(t)}H${g.W-30}" class="grid"/><text x="${g.ax-16}" y="${mapY(t)+6}" text-anchor="end" class="tick">${t}</text>`;
 [1,2,3].forEach(i=>o+=`<path d="M${Z[i].x-10-(i===3?20:0)} ${g.y0-60}V${g.xb}" class="grid v"/>`);
 o+=`<path d="M${g.ax} ${g.xb}V${g.y0-70}" class="axis" marker-end="url(#max)"/><path d="M${g.ax} ${g.xb}H${g.W-24}" class="axis" marker-end="url(#max)"/>
<text transform="translate(52 ${(g.y0+g.y1)/2}) rotate(-90)" text-anchor="middle" class="axl">how smart it really is &#8594;</text>
<text x="${(g.ax+g.W)/2}" y="${g.H-18}" text-anchor="middle" class="axl">what it takes to get it &#8594;</text>
<text x="${g.ax+30}" y="${g.y0-44}" class="cap">free and smart. start here</text>
<text x="${Z[3].x+Z[3].w+4}" y="${g.y0-44}" text-anchor="end" class="cap hot">the $200 crowd</text>
<text x="${g.ax+40}" y="${g.bandY+10}" class="cap ok">also $0. no public score yet, so no ranking</text>
<text x="${Z[3].x+Z[3].w/2}" y="${g.bandY+110}" text-anchor="middle" class="big">$200</text><path d="M${Z[3].x+Z[3].w/2-130} ${g.bandY+82}H${Z[3].x+Z[3].w/2+130}" class="strike"/>
<text x="${Z[3].x+Z[3].w/2}" y="${g.bandY+158}" text-anchor="middle" class="cap">a month for the top plans</text>
<g transform="rotate(-8 ${Z[3].x+Z[3].w/2} ${g.bandY+300})"><rect x="${Z[3].x+Z[3].w/2-130}" y="${g.bandY+248}" width="260" height="104" rx="16" class="st1"/><rect x="${Z[3].x+Z[3].w/2-119}" y="${g.bandY+259}" width="238" height="82" rx="9" class="st2"/><text x="${Z[3].x+Z[3].w/2}" y="${g.bandY+322}" text-anchor="middle" class="stamp">ZIP.AI</text></g>`;
 Z.forEach((z,i)=>o+=`<text x="${z.x+z.w/2}" y="${g.xb+40}" text-anchor="middle" class="zt${i===3?" hot":" ok"}">${z.t}</text>`);
 o+=`<g class="arrs">${MAP_ARROWS.map(a=>mapArrow(a[0],a[1],"base")).join("")}</g><g id="marr"></g>`;
 for(const n of MAP_PAID) o+=mapNode(n[0],n[1],n[2],3,`$${n[4]} / 1M out &#183; ${n[5]}`,"pd",`${n[1]}, $${n[4]} per million output tokens, index ${n[5]}`);
 for(const f of MAP_FREE) o+=mapNode(f[0],f[1],f[2],f[4],f[3]?`$0 &#183; ${f[3]}`:f[8],"fr",`${f[1]}, free${f[3]?", index "+f[3]:""}`);
 return o+"</svg>";}
const MAP_CSS=`.zmap{display:block;width:100%;height:auto;font-family:"Inter","Bricolage Grotesque",system-ui,sans-serif}
.zmap .paidbg{fill:#f3d9d3;fill-opacity:.55}.zmap .freebg{fill:#dcefdc;fill-opacity:.6}
.zmap .grid{stroke:#161412;stroke-opacity:.13;stroke-dasharray:2 7;fill:none}.zmap .grid.v{stroke-opacity:.3;stroke-dasharray:3 8}
.zmap .axis{stroke:#161412;stroke-width:3.4;fill:none}
.zmap .axl{fill:#161412;font-size:30px;font-weight:800;letter-spacing:-.02em}
.zmap .tick{fill:#8a8378;font-size:18px;font-weight:600}
.zmap .zt{font-size:24px;font-weight:800;letter-spacing:-.01em}.zmap .ok{fill:#17834a}.zmap .hot{fill:#cf2f2f}
.zmap .cap{fill:#9a9388;font-size:21px;font-weight:600}.zmap .cap.ok{fill:#17834a}.zmap .cap.hot{fill:#cf2f2f}
.zmap .big{fill:#161412;font-size:92px;font-weight:800;letter-spacing:-.05em;opacity:.8}.zmap .strike{stroke:#e5263d;stroke-width:9;stroke-linecap:round}
.zmap .st1{fill:none;stroke:#e5263d;stroke-width:5.5}.zmap .st2{fill:none;stroke:#e5263d;stroke-width:1.8}
.zmap .stamp{fill:#e5263d;font-size:58px;font-weight:800;letter-spacing:-.02em}
.zmap .tile{fill:#fff;stroke:#161412;stroke-opacity:.07}
.zmap .nm{fill:#161412;font-size:19px;font-weight:700;letter-spacing:-.02em}
.zmap .sb{fill:#8a8378;font-size:15.5px;font-weight:500}.zmap .fr .sb{fill:#17834a}
.zmap .arr{fill:none;stroke:#d99a16;stroke-width:3.4;stroke-linecap:round;stroke-dasharray:1 9}
.zmap .nd{cursor:pointer;outline:none;transition:opacity .25s}
.zmap .tile{transition:transform .25s cubic-bezier(.3,1.6,.5,1);transform-box:fill-box;transform-origin:center}
.zmap .nd:hover .tile,.zmap .nd:focus-visible .tile,.zmap .nd.on .tile{transform:scale(1.14)}
.zmap .nd.on .tile{stroke:#d99a16;stroke-opacity:1;stroke-width:5}.zmap .nd:focus-visible .tile{stroke:#e5263d;stroke-opacity:1;stroke-width:5}
.zmap.filter .nd:not(.keep){opacity:.18}.zmap.picked .arr.base{opacity:.25}`;
