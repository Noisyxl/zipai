/* nopay chat directory data. Star counts read from the GitHub API on 30 November 2026.
   Model prices and index scores read from OpenRouter's public model list (Artificial Analysis index) on 30 November 2026. */
const CHECKED = "30 Nov 2026";

/* [owner/name, stars or 0 when not read, icon, group, what it is, flag] */
const REPOS = [
 ["obra/superpowers",330429,"claude","skills","A skills library and working method for coding agents: brainstorm, plan, test first, review."],
 ["anomalyco/opencode",230159,"opencode","agents","Open terminal coding agent. Works with any provider, a free model or one on your own machine."],
 ["anthropics/skills",202620,"anthropic","skills","Anthropic's own Agent Skills: folders of instructions and scripts an agent loads when a task needs them."],
 ["anthropics/claude-code",157595,"claude","claude","Home of Claude Code: plugins, examples, changelog and the issue tracker."],
 ["github/spec-kit",153073,"github","skills","Spec-driven development kit. Write the spec, the plan and the tasks before an agent writes code."],
 ["openai/codex",136878,"codex","openai","OpenAI's terminal coding agent, open source."],
 ["google-gemini/gemini-cli",109422,"gemini","google","Google's open-source terminal agent for Gemini."],
 ["punkpeye/awesome-mcp-servers",98662,"mcp","mcp","The big community list of MCP servers, sorted by what they connect to."],
 ["modelcontextprotocol/servers",92373,"mcp","mcp","Reference MCP servers: files, git, fetch, memory and more."],
 ["openai/openai-cookbook",77568,"openai","openai","Worked examples for the OpenAI API, from first call to agents and evals."],
 ["cline/cline",71999,"cline","agents","VS Code agent with a plan mode and an act mode. Asks before it runs commands."],
 ["hesreallyhim/awesome-claude-code",59093,"claude","skills","Curated list of commands, hooks, skills and workflows for Claude Code."],
 ["aaif-goose/goose",57158,"goose","agents","Local agent with a desktop app and a CLI, built around MCP extensions."],
 ["anthropics/claude-cookbooks",55440,"anthropic","claude","Notebooks and recipes for building with Claude. MIT licence."],
 ["Aider-AI/aider",50321,"term","agents","Terminal pair programmer that commits every change to git."],
 ["anthropics/prompt-eng-interactive-tutorial",40050,"anthropic","claude","Anthropic's hands-on prompt engineering course, nine chapters of notebooks."],
 ["continuedev/continue",36591,"term","agents","Open coding assistant for VS Code and JetBrains with your own models."],
 ["openai/openai-python",32281,"openai","openai","The official Python library for the OpenAI API."],
 ["openai/openai-agents-python",30947,"openai","openai","OpenAI's lightweight framework for multi-agent workflows."],
 ["Kilo-Org/kilocode",28165,"kilocode","agents","Open coding agent for VS Code with several working modes."],
 ["RooCodeInc/Roo-Code",24234,"roocode","agents","VS Code agent with separate modes for architecture, code and debugging.","archived"],
 ["anthropics/courses",23241,"anthropic","claude","Anthropic's free courses: API basics, prompting, tool use.","archived"],
 ["google/adk-python",22449,"google","google","Agent Development Kit: Google's toolkit for building and evaluating agents."],
 ["openai/gpt-oss",20573,"openai","openai","OpenAI's open-weight models you can download and run yourself."],
 ["openai/evals",19819,"openai","openai","Framework and registry for testing how well a model does a task."],
 ["google-gemini/cookbook",18072,"gemini","google","Guides and examples for the Gemini API."],
 ["GoogleCloudPlatform/generative-ai",18011,"google","google","Sample notebooks and apps for Gemini on Google Cloud."],
 ["anthropics/claude-agent-sdk-python",8673,"anthropic","claude","Python SDK for building your own agents on the Claude Code harness."],
 ["google-deepmind/gemma",5886,"gemma","google","Google DeepMind's open Gemma model family."],
 ["googleapis/python-genai",4100,"google","google","Google's official Python SDK for Gemini."]
];
const REPO_GROUPS = [["all","Everything"],["claude","Claude"],["google","Gemini"],["openai","OpenAI"],["agents","Open agents"],["skills","Skills"],["mcp","MCP"]];

/* Skill packs: repos you can clone or download as a ZIP. */
const PACKS = [
 {repo:"anthropics/skills",ico:"anthropic",stars:202620,name:"Anthropic Skills",by:"Anthropic",what:"The official set. Each skill is a folder with a SKILL.md and helper scripts.",
  inside:["Word, Excel, PowerPoint and PDF files","skill-creator: write your own skill","mcp-builder: build an MCP server","frontend-design and webapp-testing"]},
 {repo:"obra/superpowers",ico:"claude",stars:330429,name:"Superpowers",by:"Jesse Vincent",what:"A full working method for coding agents, packed as skills. More stars than any other repo on this site.",
  inside:["Brainstorm before building","Write a plan, then execute it in steps","Test-driven development","Systematic debugging and code review"]},
 {repo:"github/spec-kit",ico:"github",stars:153073,name:"Spec Kit",by:"GitHub",what:"Slash commands and templates that make an agent write a spec, a plan and tasks before code.",
  inside:["Works with Claude Code, Gemini CLI, Codex and others","Constitution: your project rules","Spec, plan, tasks, implement","One CLI to set up a repo"]},
 {repo:"hesreallyhim/awesome-claude-code",ico:"claude",stars:59093,name:"Awesome Claude Code",by:"Community",what:"A curated index. Use it to find slash commands, hooks, status lines and more skills.",
  inside:["Slash commands","Hooks","CLAUDE.md examples","Workflows and guides"]},
 {repo:"modelcontextprotocol/servers",ico:"mcp",stars:92373,name:"MCP reference servers",by:"Model Context Protocol",what:"Servers that give an agent real tools. Not skills, but they install the same afternoon.",
  inside:["Filesystem and git","Fetch web pages","Memory","Sequential thinking"]},
 {repo:"punkpeye/awesome-mcp-servers",ico:"mcp",stars:98662,name:"Awesome MCP Servers",by:"Community",what:"The long list: databases, browsers, design tools, finance, search. Find the connector you need.",
  inside:["Sorted by category","Official and community servers","Links to each repo","Updated by pull requests"]}
];

/* [name, maker icon, $ in per 1M, $ out per 1M, AA index, open weights, free route] */
const MODELS = [
 ["Claude Fable 5.2","claude",8,40,64.8,false,"Free plan in the Claude app, with a lighter model"],
 ["GPT-6.2 Astra","openai",8,40,62.2,false,"Free plan in ChatGPT, with a lighter model"],
 ["Gemini 4 Neon","gemini",3,15,61.5,false,"No free API tier. Gemini 4 Hydrogen is free in AI Studio"],
 ["Gemini 4 Carbon","gemini",2,10,60.1,false,"Gemini 4 Hydrogen is free in AI Studio"],
 ["Claude Opus 5.5","claude",4,20,59.1,false,"Free plan in the Claude app, with a lighter model"],
 ["GPT-6.2 Sol","openai",2,10,57.3,false,"Free plan in ChatGPT"],
 ["Claude Sonnet 5.5","claude",2,10,54.7,false,"Free plan in the Claude app"],
 ["Gemini 4 Hydrogen","gemini",1.5,7.5,54.1,false,"Free API tier and free in AI Studio"],
 ["GPT-6.1 Terra","openai",1,5,51.4,false,"Free plan in ChatGPT"],
 ["Kimi K3.1 Pro","kimi",0.253,8.8,46.6,true,"Free in Kimi's chat. Open weights"],
 ["Claude Haiku 5.5","claude",0.1,0.5,36.5,false,"Free plan in the Claude app"],
 ["DeepSeek V4.1 Flash","deepseek",0.051,0.567,32.4,true,"Free in DeepSeek's chat. Open weights"],
 ["GLM 5.3","zai",0.07,1.4,31.6,true,"Free in Z.ai's chat. Open weights"],
 ["GPT-6 Luna","openai",0.1,0.5,27.9,false,"Free plan in ChatGPT"],
 ["Qwen3.8 27B","qwen",0.06,1.96,20.1,true,"Runs at home on a 24 GB card"]
];

/* [icon, name, what, kind, url]  kind: chat = free in the browser, api = free API tier, nosignup */
const FREE = [
 ["gemini","Gemini 4 Hydrogen in AI Studio","Google's Gemini 4 model, free in the browser inside rate limits.","chat","https://aistudio.google.com"],
 ["gemini","Gemini 4 Hydrogen API","Free tier on the Gemini API. Make a key in AI Studio.","api","https://aistudio.google.com/apikey"],
 ["claude","Claude","Free plan in the Claude app.","chat","https://claude.ai"],
 ["openai","ChatGPT","Free plan in ChatGPT.","chat","https://chatgpt.com"],
 ["kimi","Kimi","Free chat over the strongest open-weight model on the index.","chat","https://www.kimi.com"],
 ["deepseek","DeepSeek Chat","Free chat with file upload.","chat","https://chat.deepseek.com"],
 ["qwen","Qwen Chat","Free chat with text, image and video.","chat","https://chat.qwen.ai"],
 ["zai","Z.ai Chat","Free chat over GLM.","chat","https://chat.z.ai"],
 ["mistral","Le Chat","Mistral's free tier.","chat","https://chat.mistral.ai"],
 ["perplexity","Perplexity","Free answers with web sources.","chat","https://www.perplexity.ai"],
 ["hf","HuggingChat","Open models in one free chat.","chat","https://huggingface.co/chat"],
 ["openrouter","Gemma 4 31B","Google's largest open Gemma, served free. 262K context.","api","https://openrouter.ai/google/gemma-4-31b-it:free"],
 ["openrouter","Nemotron 3 Ultra","NVIDIA's large open model, served free.","api","https://openrouter.ai/nvidia/nemotron-3-ultra-550b-a55b:free"],
 ["openrouter","Nemotron 3.5 Super VL","Reads text, images and video. Served free.","api","https://openrouter.ai/nvidia/nemotron-3.5-super-vl:free"],
 ["openrouter","ERNIE 5.5 Flash Preview","Baidu's fast model, served free.","api","https://openrouter.ai/baidu/ernie-5.5-flash-preview:free"],
 ["openrouter","Free Models Router","One model name that routes to whatever is free.","api","https://openrouter.ai/openrouter/free"],
 ["groq","Groq","Free developer tier with very fast open models.","api","https://console.groq.com"],
 ["nvidia","NVIDIA build","Free developer tier for hosted open models.","api","https://build.nvidia.com"],
 ["mistral","Mistral API free mode","Free API mode for testing.","api","https://console.mistral.ai"],
 ["pollinations","Pollinations","Keyless text API. This page's chat runs on it.","nosignup","https://pollinations.ai"]
];

/* [name, maker icon, GGUF repo on huggingface.co/unsloth, size in GB at Q4, good for] */
const LOCAL = [
 ["Qwen3.5 2B","qwen","Qwen3.5-2B",1.28,"A 6 GB phone"],
 ["Qwen3.5 4B","qwen","Qwen3.5-4B",2.74,"An 8 GB phone or any laptop"],
 ["Gemma 4 E4B","gemma","gemma-4-E4B-it",4.98,"A laptop with 8 GB. Reads images"],
 ["Qwen3.5 9B","qwen","Qwen3.5-9B",5.68,"A laptop with 16 GB. Chat and code"],
 ["Gemma 4 12B","gemma","gemma-4-12b-it",7.12,"A 12 GB card or a 16 GB Mac"],
 ["gpt-oss 20B","openai","gpt-oss-20b",11.62,"A 16 GB card. OpenAI's open model"],
 ["Devstral Small 2 24B","mistral","Devstral-Small-2-24B-Instruct-2512",14.33,"A 24 GB card. Built for coding agents"],
 ["Qwen3.8 27B","qwen","Qwen3.8-27B",16.56,"A 24 GB card. Coding and chat"],
 ["Gemma 4 31B","gemma","gemma-4-31B-it",18.32,"A 24 GB card. Reads images"],
 ["Nemotron 3.5 Lightning 30B","nvidia","NVIDIA-Nemotron-3.5-Lightning-30B-A3B",25.27,"A 32 GB machine"],
 ["Llama 3.3 70B","meta","Llama-3.3-70B-Instruct",42.52,"A 48 GB workstation or a big Mac"]
];

/* Playbooks. Steps are a real order: do them top to bottom. tool = [label, url] */
const PLAYS = [
 {id:"studio",title:"A one-person software studio",who:"You sell small apps, sites and fixes to clients.",ico:"opencode",c:"#ff7a3d",
  steps:[["Write the spec first","Turn the client call into a spec, a plan and a task list.",["Spec Kit","https://github.com/github/spec-kit"]],
         ["Build with an open agent","Point OpenCode at a free model from OpenRouter or a model on your own machine.",["OpenCode","https://github.com/anomalyco/opencode"]],
         ["Fix in small commits","Aider commits each change, so every fix can be undone.",["Aider","https://github.com/Aider-AI/aider"]],
         ["Reuse what works","Save your routine as skills so the next project starts faster.",["Superpowers","https://github.com/obra/superpowers"]]],
  note:"Free models are slower and weaker on large codebases. Review everything before a client sees it."},
 {id:"automation",title:"An automation agency",who:"You wire up other people's tools: inbox, CRM, sheets, support.",ico:"n8n",c:"#ea4b71",
  steps:[["Map the workflow","Draw each step in a self-hosted n8n before any AI touches it.",["n8n","https://github.com/n8n-io/n8n"]],
         ["Connect the tools","Find an MCP server for each system the client already uses.",["Awesome MCP Servers","https://github.com/punkpeye/awesome-mcp-servers"]],
         ["Add the agent","Put a small agent where a person used to make the decision.",["OpenAI Agents SDK","https://github.com/openai/openai-agents-python"]],
         ["Test before you hand over","Write evals for the cases that must never go wrong.",["OpenAI Evals","https://github.com/openai/evals"]]],
  note:"n8n is free to self-host under its own licence. Read it before you resell hosted workflows."},
 {id:"brain",title:"A private company chatbot",who:"Your team wants ChatGPT, but the files must not leave the office.",ico:"ollama",c:"#e8e2d6",
  steps:[["Install a model runner","Ollama runs open models on a Mac, a PC or a server.",["Ollama","https://github.com/ollama/ollama"]],
         ["Pick a model that fits","Gemma 4 12B needs about 7 GB. Qwen3.8 27B needs a 24 GB card.",["See the LLMs tab","llms"]],
         ["Give the team a chat window","Open WebUI adds accounts, history and file upload.",["Open WebUI","https://github.com/open-webui/open-webui"]],
         ["Put one gateway in front","LiteLLM gives every app one API and keeps a log of usage.",["LiteLLM","https://github.com/BerriAI/litellm"]]],
  note:"The software is free. The computer and the electricity are not."},
 {id:"agent",title:"An AI agent product",who:"You want to ship an agent other people pay for.",ico:"langgraph",c:"#4d8dff",
  steps:[["Choose one SDK","All three are open source. Pick the one whose models you will use.",["Claude Agent SDK","https://github.com/anthropics/claude-agent-sdk-python"]],
         ["Give it state","LangGraph keeps long tasks alive across steps and restarts.",["LangGraph","https://github.com/langchain-ai/langgraph"]],
         ["Let it use the web","Drive a real browser through MCP.",["Playwright MCP","https://github.com/microsoft/playwright-mcp"]],
         ["Measure it","Google's ADK ships an evaluation harness. Use one before launch.",["ADK","https://github.com/google/adk-python"]]],
  note:"The SDKs are free. The model calls behind a paid product usually are not."},
 {id:"tune",title:"Your own fine-tuned model",who:"You have examples of the job done well and want a model that copies them.",ico:"unsloth",c:"#5fdc93",
  steps:[["Collect a few hundred examples","Input and the answer you wanted. Quality beats volume.",["OpenAI Cookbook","https://github.com/openai/openai-cookbook"]],
         ["Fine-tune a small open model","Unsloth has notebooks that train on a free cloud GPU.",["Unsloth","https://github.com/unslothai/unsloth"]],
         ["Export it","Save a GGUF file that llama.cpp can load.",["llama.cpp","https://github.com/ggml-org/llama.cpp"]],
         ["Serve it","Run it with Ollama on the machine that needs it.",["Ollama","https://github.com/ollama/ollama"]]],
  note:"A fine-tune copies your examples. It does not make a small model as capable as a large one."},
 {id:"school",title:"Learn it properly, for free",who:"You want the skills before you spend anything.",ico:"anthropic",c:"#e0835f",
  steps:[["Prompting, hands on","Nine chapters of exercises from Anthropic.",["Prompt tutorial","https://github.com/anthropics/prompt-eng-interactive-tutorial"]],
         ["The API basics","Messages, tools, images. The repo is archived and still readable.",["Anthropic courses","https://github.com/anthropics/courses"]],
         ["Real recipes","Copy a working example, then change one thing.",["Claude Cookbooks","https://github.com/anthropics/claude-cookbooks"]],
         ["The other two ecosystems","The same idea from Google and OpenAI.",["Gemini Cookbook","https://github.com/google-gemini/cookbook"]]],
  note:"All four are free to read. Running the notebooks against a paid API costs money; a free tier is enough to start."}
];
