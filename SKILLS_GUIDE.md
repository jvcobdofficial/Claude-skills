# Claude Skills গাইড (সব skill-এর তালিকা)

এই repo-তে মোট **346টা skill** আছে। প্রতিটার নাম, কাজ আর কখন লাগে নিচে দেওয়া আছে। (বর্ণনাগুলো skill-এর নিজের ফাইল থেকে নেওয়া, তাই ইংরেজিতে।)

## নতুন session-এ কীভাবে ব্যবহার করবে

1. **Repo সিলেক্ট করো:** claude.ai/code-এ নতুন session খোলার সময় `jvcobdofficial/Claude-skills` repo সিলেক্ট করো। তাহলে `.claude/skills/`-এর সব skill নিজে থেকেই load হবে।
2. **নাম ধরে ডাকো:** chat-এ `/skill-নাম` লেখো (যেমন `/lemo-opuscar`, `/pixelfx`, `/story-pipeline`)।
3. **বা শুধু কাজটা বলো:** যেমন "জলরং style-এ একটা ভিডিও বানাও"। Claude বর্ণনা মিলিয়ে ঠিক skill নিজেই বেছে নেবে।
4. **নিজের repo-তে কাজ করলে:** অন্য কোনো project repo-তে কাজ করার সময় এই skill-গুলো পেতে চাইলে session-এ এই repo-ও যোগ করো (Claude-কে বলো "Claude-skills repo add করো")। অথবা দরকারি skill ফোল্ডারটা ওই repo-র `.claude/skills/`-এ কপি করো।

### কিছু skill-এর আগে setup লাগে (প্রতি নতুন session-এ)
| Skill | Setup |
|---|---|
| `eyes` | `uv tool install git+https://github.com/moritzkremb/claude-eyes && eyes setup --fix` |
| `earshot`, `real-sound` | `pip install "earshot @ git+https://github.com/Leonxlnx/earshot"` |
| `librosa-audio` | `pip install librosa soundfile` |
| `manim`, `manim-video` | `pip install manim` (system-এ cairo/pango লাগে) |
| `story-*` (StickStory) | `StickStory-Pack/00-setup/setup.sh` চালাও |
| `lemo-opuscar` | ৯৯টা film style-এ (তেলরং, জলরং, উকিয়ো-এ...) শুধু কোড দিয়ে ছোট ছবি বানানো |
| `pixelfx` | ২৪৪টা তৈরি pixel art effect ও sprite animation (আগুন, বিস্ফোরণ, জাদু...) |
| `blender-mcp` | Claude থেকে চালু থাকা Blender নিয়ন্ত্রণ: object, material, আলো, camera, render |

এগুলো ছাড়াও আছে **72টা agent** (`.claude/agents/`, যেমন code-reviewer, planner) আর **99টা slash command** (`.claude/commands/`)। ECC hooks install করা নেই; চালু করতে চাইলে আগে জিজ্ঞেস করা হবে।

### Helion প্রজেক্টের জন্য সবচেয়ে কাজের skill
- **ভিডিও বানানো:** `story-pipeline`, `story-script`, `story-voice`, `lemo-opuscar`, `video-shotcraft`, `remotion-video-creation`
- **3D আর motion:** `react-three-rapier`, `motion-foundations`, `motion-advanced`
- **শব্দ আর সিঙ্ক:** `real-sound`, `earshot`, `librosa-audio`, `voicestudio`
- **চোখে দেখে যাচাই:** `eyes`
- **ইউটিউবে প্রকাশ:** `short-video-distribution`, `story-thumbnails`, `social-publisher`

## সূচি
- 🎬 ভিডিও, অ্যানিমেশন ও মোশন গ্রাফিক্স (34)
- 🎨 ডিজাইন, UI ও ফ্রন্টএন্ড (28)
- 🤖 AI এজেন্ট ও Claude ওয়ার্কফ্লো (117)
- 🧪 টেস্টিং, কোড কোয়ালিটি ও সিকিউরিটি (54)
- ⚙️ ব্যাকএন্ড, ভাষা ও ফ্রেমওয়ার্ক (67)
- 📈 ব্যবসা, গবেষণা, ডকুমেন্টেশন ও অন্যান্য (46)


## 🎬 ভিডিও, অ্যানিমেশন ও মোশন গ্রাফিক্স (34)

| Skill | কী কাজ করে / কখন লাগে |
|---|---|
| `blender-mcp` | Claude থেকে চালু থাকা Blender নিয়ন্ত্রণ: object, material, আলো, camera, render |
| `blender-motion-state-inspection` | Blender চরিত্রের rig, pose, মাটিতে পা ঠিক আছে কিনা, মুখের দিক যাচাই |
| `crosspost` | একই কনটেন্ট X, LinkedIn, Threads, Bluesky-তে ছড়ানো |
| `earshot` | রেকর্ডিং ছাড়াই কোড দিয়ে শব্দ বানানো (UI, গেম, অ্যানিমেশন, ফিল্ম) |
| `eyes` | ভিডিও দেখা: একবার index করে contact sheet, কে কী বলেছে খোঁজা |
| `lemo-opuscar` | ৯৯টা film style-এ (তেলরং, জলরং, উকিয়ো-এ...) শুধু কোড দিয়ে ছোট ছবি বানানো |
| `librosa-audio` | গান/ভয়েস বিশ্লেষণ: beat, বিরতি, শক্তি; ভিডিও সিঙ্ক করতে |
| `manim` | Manim দিয়ে গণিতের অ্যানিমেশন, সমীকরণ নড়াচড়া |
| `manim-video` | Manim দিয়ে প্রযুক্তি ব্যাখ্যার ভিডিও, গ্রাফ, ডায়াগ্রাম |
| `motion-advanced` | React-এ উন্নত অ্যানিমেশন: drag, gesture, লেখা, SVG |
| `motion-foundations` | অ্যানিমেশনের মূল নিয়ম: spring, পারফরম্যান্স, accessibility |
| `motion-patterns` | React-এ প্রচলিত অ্যানিমেশন: বোতাম, modal, পেজ পরিবর্তন |
| `pixelfx` | ২৪৪টা তৈরি pixel art effect ও sprite animation (আগুন, বিস্ফোরণ, জাদু...) |
| `react-three-rapier` | React Three Fiber scene-এ physics: পড়া, ধাক্কা, লাফানো |
| `real-sound` | আসল লাইসেন্সকৃত রেকর্ডিং দিয়ে ভিডিওর প্রিমিয়াম সাউন্ডট্র্যাক |
| `remotion-video-creation` | React দিয়ে ভিডিও বানানো (Remotion) এর ভালো অভ্যাস |
| `short-video-distribution` | তৈরি vertical ভিডিও TikTok, YouTube Shorts, Reels-এ পাঠানো |
| `social-publisher` | ১৩টা সোশ্যাল প্ল্যাটফর্মে পোস্ট সময়সূচি করে প্রকাশ |
| `story-lifecycle` | ফাইলভিত্তিক epic→story→sprint ডেভেলপমেন্ট লুপ |
| `story-pipeline` | Stick Story ভিডিওর ধাপ ৮: ভয়েস, শব্দ-সময়, দৃশ্য, render |
| `story-script` | Stick Story ধাপ ১-৬: বিষয় বাছাই, গবেষণা, স্ক্রিপ্ট |
| `story-style` | Stick Story-র নির্ধারিত চেহারা: চরিত্র, পরিবেশ, ক্যামেরা, শব্দ |
| `story-thumbnails` | Stick Story ভিডিওর জন্য ৩টা আকর্ষণীয় YouTube থাম্বনেইল |
| `story-toolkit` | Stick Story-র Remotion component-এর তালিকা ও ব্যবহার |
| `story-voice` | Stick Story ভয়েসওভার: Kokoro TTS, শব্দ-সময় মেলানো |
| `tasteforge-video` | ছবি, ভিডিও, 3D asset খোঁজা ও style প্রয়োগ |
| `token-card` | Claude/Codex token ব্যবহারের পরিসংখ্যান কার্ড বানানো |
| `ui-canvas` | browser-এ UI mockup দেখিয়ে মানুষকে সরাসরি এডিট করতে দেওয়া |
| `ui-demo` | Playwright দিয়ে UI-র ডেমো ভিডিও রেকর্ড |
| `video-editing` | AI দিয়ে আসল ফুটেজ কাটা, সাজানো ও উন্নত করা |
| `video-shotcraft` | Remotion দিয়ে সিনেমাটিক প্রোডাক্ট ভিডিও, ১২৪টা shot card, sound effect |
| `videodb` | VideoDB দিয়ে ভিডিও/অডিও আপলোড, খোঁজা, এডিট |
| `voicestudio` | নিজস্ব কণ্ঠে লোকাল TTS, ট্রান্সক্রিপশন, ডাবিং |
| `voicestudio-maintainer` | VoiceStudio repo-র issue, PR, release পরিচালনা |

## 🎨 ডিজাইন, UI ও ফ্রন্টএন্ড (28)

| Skill | কী কাজ করে / কখন লাগে |
|---|---|
| `accessibility` | Web, iOS, Android-এ WCAG 2.2 মান অনুযায়ী সবার ব্যবহারযোগ্য UI বানানো ও যাচাই |
| `angular-developer` | Angular কোড লেখা ও কাঠামোর পরামর্শ |
| `api-design` | REST API ডিজাইন: নামকরণ, status code, pagination, error, versioning, rate limit |
| `brand-discovery` | ৮ ধাপের সাক্ষাৎকারে ব্র্যান্ডের পরিচয়, অবস্থান, কণ্ঠস্বর ঠিক করা |
| `brand-voice` | আসল লেখা থেকে নিজস্ব লেখার ধাঁচ বের করে সব কনটেন্টে ব্যবহার |
| `dashboard-builder` | Grafana ইত্যাদিতে কাজের প্রশ্নের উত্তর দেয় এমন monitoring dashboard |
| `design-system` | বিদ্যমান কোড থেকে design system (রং, ফন্ট, spacing) বের করা বা যাচাই |
| `frontend-a11y` | React/Next.js-এ সবার ব্যবহারযোগ্য UI: ARIA, keyboard, focus |
| `frontend-design-direction` | প্রোডাকশন UI-র জন্য নির্দিষ্ট ডিজাইন দিক ঠিক করা |
| `frontend-patterns` | React/Next.js ফ্রন্টএন্ড কাঠামো, state, পারফরম্যান্স |
| `frontend-slides` | অ্যানিমেশনসহ সুন্দর HTML presentation বানানো বা PowerPoint রূপান্তর |
| `liquid-glass-design` | iOS 26-এর Liquid Glass ডিজাইন (কাঁচের মতো স্বচ্ছ UI) |
| `loop-design-check` | agent লুপ ঘুরপাক খায় বা ফাঁকি দেয় কিনা যাচাই |
| `make-interfaces-feel-better` | ছোট ছোট ডিজাইন খুঁটিনাটিতে UI-কে মসৃণ ও পেশাদার করা |
| `nextjs-turbopack` | Next.js 16+ ও Turbopack: দ্রুত build |
| `nuxt4-patterns` | Nuxt 4: hydration, পারফরম্যান্স, SSR ডেটা |
| `react-native-patterns` | React Native ও Expo অ্যাপের ধাঁচ |
| `react-patterns` | React 18/19: hooks, server/client component, Suspense |
| `react-performance` | React/Next.js পারফরম্যান্স অপ্টিমাইজেশন (Vercel-এর নিয়ম) |
| `react-testing` | React Testing Library, Vitest দিয়ে component test |
| `seo` | SEO audit ও উন্নতি: টেকনিক্যাল, পেজ, structured data |
| `swiftui-patterns` | SwiftUI কাঠামো, @Observable, navigation |
| `taste` | মিউজিক ভিডিও ও ছোট এডিটের সৃজনশীল দিকনির্দেশনা |
| `taste-application` | তৈরি style pack অনুযায়ী নতুন ভিডিও বানিয়ে এডিট |
| `taste-distillation` | রেফারেন্স ভিডিও মেপে পুনরায় ব্যবহারযোগ্য style pack (রং, কাট-ছন্দ) |
| `ui-to-vue` | UI স্ক্রিনশট/ডিজাইন থেকে Vue 3 component |
| `vite-patterns` | Vite build: config, plugin, HMR, SSR |
| `vue-patterns` | Vue 3 Composition API, Pinia, component কাঠামো |

## 🤖 AI এজেন্ট ও Claude ওয়ার্কফ্লো (117)

| Skill | কী কাজ করে / কখন লাগে |
|---|---|
| `agent-architecture-audit` | AI agent বা LLM অ্যাপের পুরো কাঠামো পরীক্ষা করে সমস্যা খোঁজা |
| `agent-eval` | বিভিন্ন coding agent (Claude Code, Codex ইত্যাদি) একই কাজে মুখোমুখি তুলনা: সফলতা, খরচ, সময় |
| `agent-harness-construction` | AI agent-এর tool ও নির্দেশনা এমনভাবে সাজানো যাতে কাজ বেশি সফল হয় |
| `agent-introspection-debugging` | AI agent ভুল করলে ধাপে ধাপে কারণ খুঁজে ঠিক করার পদ্ধতি |
| `agent-payment-x402` | AI agent-কে বাজেট-সীমা দিয়ে x402 পদ্ধতিতে পেমেন্ট করার ক্ষমতা দেওয়া |
| `agent-runtime-gateway-smoke-test` | লোকাল agent API, gateway tunnel আর রিমোট sandbox ঠিক চলছে কিনা দ্রুত পরীক্ষা |
| `agent-security-hardening` | অবিশ্বস্ত কনটেন্ট নিয়ে কাজ করা AI agent-কে নিরাপদ করার নির্দেশনা |
| `agent-self-evaluation` | বড় কাজ শেষে agent নিজের কাজের মান ৫টা মাপকাঠিতে যাচাই করে |
| `agent-sort` | কোন repo-তে কোন ECC skill/command প্রতিদিন লাগবে আর কোনটা লাইব্রেরিতে থাকবে, তা ঠিক করা |
| `agentic-engineering` | eval-আগে, কাজ ভাগ করে আর খরচ বুঝে model বেছে agent দিয়ে প্রকৌশল |
| `agentic-os` | Claude Code-এর উপর স্থায়ী multi-agent সিস্টেম বানানো |
| `ai-first-engineering` | যে টিমে কোডের বড় অংশ AI লেখে, তাদের কাজের পদ্ধতি |
| `ai-regression-testing` | AI দিয়ে লেখা কোডে পুরনো জিনিস ভেঙে গেছে কিনা ধরার test কৌশল |
| `autonomous-agent-harness` | Claude Code-কে স্মৃতি, সময়সূচি আর কাজের সারিসহ স্বয়ংক্রিয় agent বানানো |
| `autonomous-loops` | Claude Code-এর স্বয়ংক্রিয় লুপ: সাধারণ pipeline থেকে multi-agent DAG পর্যন্ত |
| `benchmark-optimization-loop` | একটা উন্নতির লক্ষ্যকে মাপা-যায় এমন ধাপে ধাপে পরীক্ষার লুপে পরিণত করা |
| `blueprint` | এক লাইনের লক্ষ্যকে বহু-session প্রকল্পের ধাপে ধাপে পরিকল্পনায় পরিণত করা |
| `change-impact` | কোড বা ডেটা বদলানোর আগে কী কী প্রভাব পড়বে তা প্রমাণসহ বিশ্লেষণ |
| `ck` | প্রতিটা প্রকল্পের জন্য Claude Code-এর স্থায়ী স্মৃতি (save, resume) |
| `codehealth-mcp` | CodeScene দিয়ে কোডের স্বাস্থ্য-নম্বর মাপা, পরিবর্তনের আগে-পরে তুলনা |
| `config-gc` | Claude Code কনফিগারেশনের অপ্রয়োজনীয় জিনিস পরিষ্কার করা |
| `config-health` | Claude Code কনফিগারেশন ঠিক আছে কিনা চলমান অবস্থায় নজর |
| `configure-ecc` | কথোপকথনের মাধ্যমে ECC setup করার wizard |
| `context-and-decisions` | প্রকল্পের স্থির তথ্য CONTEXT.md-তে আর বড় সিদ্ধান্ত ADR-এ রাখা |
| `context-budget` | Claude-এর context কতটা ভরেছে দেখা ও অপ্রয়োজনীয় অংশ খোঁজা |
| `continuous-agent-loop` | মান-যাচাই আর পুনরুদ্ধারসহ অবিরাম চলা agent লুপ |
| `continuous-learning` | [পুরনো, v2 ব্যবহার করো] session থেকে skill শেখা |
| `continuous-learning-v2` | session দেখে ছোট ছোট অভ্যাস শিখে সেগুলোকে skill-এ পরিণত করা |
| `cost-aware-llm-pipeline` | LLM API খরচ কমানো: কাজ অনুযায়ী model, বাজেট, cache |
| `cost-tracking` | Claude Code-এর token ব্যবহার ও খরচের হিসাব |
| `council` | দ্বিধার সিদ্ধান্তে চার রকম কণ্ঠের পরামর্শসভা বসানো |
| `council-multi-model` | council-এর সিদ্ধান্তের উপর বাড়তি একটা Codex সমালোচনা যোগ |
| `data-scraper-agent` | যেকোনো পাবলিক উৎস থেকে স্বয়ংক্রিয়ভাবে ডেটা সংগ্রহের AI agent |
| `data-throughput-accelerator` | বড় ডেটা আনা-নেওয়া (ETL, backfill) দ্রুত করা |
| `deepseek-harness-setup` | DeepSeek Harness-এ ECC install ও চালানো |
| `delivery-gate` | মান-যাচাই পাস না করা পর্যন্ত Claude-কে কাজ শেষ করতে না দেওয়া |
| `dev-team` | PM, Architect, Developer, QA একসাথে আলোচনা করছে এমন অনুকরণ |
| `devfleet` | একাধিক agent আলাদা worktree-তে সমান্তরালে কোড লেখানো |
| `dmux-workflows` | tmux প্যানেলে একাধিক AI agent একসাথে চালানো |
| `docs-governance` | ডকুমেন্টেশন ঠিক জায়গায় আছে কিনা পড়ে-দেখা audit |
| `dynamic-workflow-mode` | কাজ অনুযায়ী agent harness আর eval gate বানানো |
| `ecc-contribution-review` | ECC-তে নতুন skill জমা দেওয়ার আগে প্রস্তুত করা |
| `ecc-guide` | ECC সম্পর্কে প্রশ্নের উত্তর repo পড়ে দেওয়া |
| `ecc-recipes` | কোন কাজের জন্য কোন ECC command কোন ক্রমে চালাতে হবে |
| `ecc-tools-cost-audit` | ECC Tools-এর খরচ ও বিলিং প্রমাণভিত্তিক যাচাই |
| `enterprise-agent-ops` | দীর্ঘ চলা cloud agent-এর চালু/বন্ধ, লগ, নজরদারি |
| `eval-harness` | কোড লেখার আগে eval ঠিক করে তারপর যাচাই করার পদ্ধতি |
| `evm-token-decimals` | বিভিন্ন EVM chain-এ token-এর দশমিক গরমিলের বাগ ঠেকানো |
| `fal-ai-media` | fal.ai দিয়ে ছবি, ভিডিও, অডিও তৈরি |
| `foundation-models-on-device` | Apple ডিভাইসে লোকাল LLM (FoundationModels) ব্যবহার |
| `gan-style-harness` | Generator আর Evaluator agent মিলে মানসম্পন্ন অ্যাপ বানানো |
| `gateguard` | agent প্রমাণ না দেখানো পর্যন্ত প্রথম Edit/Write/Bash আটকে রাখা |
| `google-workspace-ops` | Google Drive, Docs, Sheets, Slides একসাথে পরিচালনা |
| `healthcare-eval-harness` | স্বাস্থ্য অ্যাপ deploy-এর আগে রোগী-নিরাপত্তা পরীক্ষা |
| `hermes-imports` | Hermes workflow-কে ECC skill-এ রূপান্তর |
| `hookify-rules` | hookify নিয়ম ফাইল বানানো (কখন কী আটকাবে/সতর্ক করবে) |
| `intent-driven-development` | অস্পষ্ট পরিবর্তনকে কাজের আগে যাচাইযোগ্য শর্তে পরিণত করা |
| `inventory-demand-planning` | দোকানের চাহিদা পূর্বাভাস ও মজুদ পরিকল্পনা |
| `iterative-retrieval` | subagent-এর জন্য ধাপে ধাপে প্রয়োজনীয় তথ্য খুঁজে আনা |
| `ito-baskets` | Itô basket ও prediction-market ডেটা পড়া |
| `ito-compute` | Itô-তে GPU খোঁজা ও ভাড়ার অনুরোধ |
| `ito-inference` | Itô GPU বুকিংয়ে model serving চালু করা |
| `ito-training` | Itô GPU বুকিংয়ে ML training চালু করা |
| `knowledge-ops` | জ্ঞানভাণ্ডার পরিচালনা: সংরক্ষণ, sync, খোঁজা |
| `leanrea` | লোকাল CLI দিয়ে সীমিত পরিসরে সফটওয়্যার reverse engineering |
| `living-docs-governance` | দীর্ঘ প্রকল্পের ডকুমেন্টেশন পুরনো হয়ে যাওয়া ঠেকানো |
| `llm-trading-agent-security` | টাকা লেনদেনের ক্ষমতা আছে এমন trading agent-এর নিরাপত্তা |
| `mcp-dependency-review` | MCP কনফিগে অনিরাপদ পরিবর্তনশীল প্যাকেজ আছে কিনা যাচাই |
| `mcp-server-patterns` | Node/TypeScript দিয়ে MCP সার্ভার বানানো |
| `module-governance` | প্রতিটা মডিউলের জন্য আলাদা agent নির্দেশনা ও মালিকানা |
| `module-regression` | বড় repo-তে এক মডিউল বদলালে অন্যটা ভাঙছে কিনা হিসাব |
| `nanoclaw-repl` | NanoClaw REPL চালানো ও বাড়ানো |
| `nasiko-control-plane` | Nasiko CLI পরিচালনা |
| `network-config-validation` | রাউটার/সুইচ কনফিগ deploy-এর আগে বিপজ্জনক কিছু আছে কিনা যাচাই |
| `nodejs-keccak256` | JavaScript-এ Ethereum hashing বাগ ঠেকানো |
| `openclaw-persona-forge` | OpenClaw AI agent-এর পরিচয়, ব্যক্তিত্ব, নাম ও অবতার তৈরি |
| `operator-approval-loop` | agent-এর লেখা বার্তা পাঠানোর আগে মানুষের অনুমোদন |
| `orch-add-feature` | নতুন feature: গবেষণা→পরিকল্পনা→TDD→রিভিউ→commit |
| `orch-build-mvp` | ডিজাইন ডক থেকে কাজ করা MVP বানানো |
| `orch-change-feature` | চলমান feature-এর আচরণ বদলানো (test আগে আপডেট) |
| `orch-fix-defect` | বাগ ঠিক করা: আগে ব্যর্থ test, তারপর সমাধান |
| `orch-pipeline` | orch-* skill-গুলোর পেছনের মূল পরিচালনা ইঞ্জিন |
| `orch-refine-code` | আচরণ না বদলে কোড পুনর্গঠন (refactor) |
| `parallel-execution-optimizer` | কাজকে সমান্তরাল ধাপে ভাগ করে দ্রুত শেষ করা |
| `plan-canvas` | পরিকল্পনা browser-এ খুলে মানুষকে দাগ দিয়ে মন্তব্য করতে দেওয়া |
| `plan-orchestrate` | পরিকল্পনা ডক পড়ে ধাপে ভাগ করে চালানোর command দেওয়া |
| `plankton-code-quality` | লেখার সময়েই স্বয়ংক্রিয় format, lint ও সংশোধন |
| `platform-factory` | নির্ভরযোগ্য container image ও নিরাপত্তা প্রমাণ বানানো |
| `product-capability` | প্রোডাক্ট আলোচনাকে বাস্তবায়নযোগ্য পরিকল্পনায় পরিণত করা |
| `product-lens` | বানানোর আগে "কেন" যাচাই: ৪টা প্রোডাক্ট পরীক্ষা |
| `prompt-caching-strategy` | prompt cache বাড়িয়ে LLM খরচ ও দেরি কমানো |
| `prompt-optimizer` | খসড়া prompt বিশ্লেষণ করে আরও ভালো prompt বানানো |
| `pytorch-patterns` | PyTorch দিয়ে নির্ভরযোগ্য deep learning training |
| `ralphinho-rfc-pipeline` | একটা RFC-কে multi-agent কাজের DAG-এ ভাগ করা |
| `recursive-decision-ledger` | বারবার চালিয়ে সিদ্ধান্তের লগ রেখে উত্তর পাকা করা |
| `regex-vs-llm-structured-text` | কাঠামোবদ্ধ লেখা পড়তে regex নাকি LLM, সিদ্ধান্তের কাঠামো |
| `research-ops` | বর্তমান অবস্থা নিয়ে প্রমাণভিত্তিক গবেষণা |
| `rules-distill` | skill-গুলো থেকে সাধারণ নীতি বের করে rule বানানো |
| `safety-guard` | rm -rf, force push-এর মতো বিপজ্জনক command আটকানো |
| `santa-method` | দুইজন স্বাধীন reviewer দুজনেই পাস না করলে কাজ গ্রহণ নয় |
| `scientific-thinking-scholar-evaluation` | গবেষণাপত্র ও প্রস্তাবের মান মূল্যায়ন |
| `search-first` | কোড লেখার আগে বিদ্যমান tool/লাইব্রেরি খুঁজে দেখা |
| `skill-comply` | skill ও rule আসলে মানা হচ্ছে কিনা দেখানো |
| `skill-host-compat` | skill অন্য টুলে (Codex/Cursor) চলবে কিনা যাচাই |
| `skill-scout` | নতুন skill বানানোর আগে আগে থেকে আছে কিনা খোঁজা |
| `skill-stocktake` | Claude skill ও command-এর মান যাচাই |
| `strategic-compact` | কাজের যৌক্তিক বিরতিতে context compact করার পরামর্শ |
| `team-agent-orchestration` | agent দলকে কাজ, মালিকানা, Kanban দিয়ে পরিচালনা |
| `team-builder` | উপলব্ধ agent persona বেছে দল বানানো |
| `terminal-opener` | দৃশ্যমান terminal জানালায় প্রোগ্রাম খোলা |
| `terminal-ops` | repo-তে প্রমাণভিত্তিক কাজ চালানোর পদ্ধতি |
| `token-budget-advisor` | উত্তরের আগে কতটা বিস্তারিত চাও (২৫-১০০%) জিজ্ঞেস করা |
| `uncloud` | Uncloud cluster-এ সার্ভিস deploy ও পরিচালনা |
| `unified-memory` | Claude, Codex, Cursor ইত্যাদির মধ্যে স্মৃতি ও হস্তান্তর শেয়ার |
| `unified-notifications-ops` | GitHub, Linear, ডেস্কটপ notification এক জায়গায় পরিচালনা |
| `verification-loop` | ৬ ধাপে কাজ যাচাই: build, type, lint, test, নিরাপত্তা, diff |
| `workspace-surface-audit` | repo, MCP, plugin, connector যাচাই করে সেরা setup সুপারিশ |

## 🧪 টেস্টিং, কোড কোয়ালিটি ও সিকিউরিটি (54)

| Skill | কী কাজ করে / কখন লাগে |
|---|---|
| `automation-audit-ops` | কোন automation চলছে আর কোথায় দ্বৈততা আছে তার প্রমাণভিত্তিক তালিকা |
| `benchmark` | ওয়েবসাইট ও API-র গতি মাপা আর ধীর হয়ে গেলে ধরা |
| `benchmark-methodology` | প্রতিদ্বন্দ্বীদের ৯টা মাপকাঠিতে নম্বর দিয়ে তুলনামূলক কার্ড বানানো |
| `browser-qa` | deploy-এর পর browser দিয়ে স্বয়ংক্রিয়ভাবে UI ঠিক আছে কিনা পরীক্ষা |
| `canary-watch` | নতুন release-এর পর live ওয়েবসাইট ঠিক চলছে কিনা নজর রাখা |
| `click-path-audit` | প্রতিটা বোতাম চাপার পুরো ধারা ট্রেস করে লুকানো বাগ খোঁজা |
| `coding-standards` | সব প্রকল্পের জন্য মৌলিক কোডিং নিয়ম: নামকরণ, পাঠযোগ্যতা, মান |
| `conventional-commit-review` | staged পরিবর্তন দেখে Conventional Commits মেনে commit message লেখা |
| `cpp-coding-standards` | C++ Core Guidelines অনুযায়ী C++ কোডিং নিয়ম |
| `cpp-testing` | C++ test লেখা, GoogleTest/CTest, ব্যর্থ test ঠিক করা |
| `csharp-testing` | C#/.NET-এ xUnit দিয়ে test লেখার নিয়ম |
| `defi-amm-security` | Solidity AMM ও liquidity pool-এর নিরাপত্তা চেকলিস্ট |
| `django-security` | Django নিরাপত্তা: লগইন, অনুমতি, CSRF, SQL injection প্রতিরোধ |
| `django-tdd` | Django-তে pytest দিয়ে TDD |
| `django-verification` | Django প্রকল্পের পূর্ণ যাচাই: lint, migration, test, নিরাপত্তা |
| `e2e-testing` | Playwright দিয়ে শুরু-থেকে-শেষ test, Page Object Model |
| `error-handling` | TypeScript, Python, Go-তে মজবুত error handling |
| `flutter-dart-code-review` | Flutter/Dart কোড রিভিউ চেকলিস্ট |
| `fsharp-testing` | F#-এ xUnit, FsCheck দিয়ে test |
| `godot-testing` | Godot 4 প্রকল্পের test (gdUnit4, GUT) |
| `golang-testing` | Go-তে table-driven test, benchmark, fuzzing |
| `issue-review` | GitHub issue পর্যালোচনা, ঠিক যেমন PR-এর code review হয় |
| `java-coding-standards` | Spring Boot/Quarkus-এর Java কোডিং নিয়ম |
| `kotlin-testing` | Kotest, MockK দিয়ে Kotlin test |
| `laravel-security` | Laravel নিরাপত্তা: লগইন, অনুমতি, CSRF, XSS |
| `laravel-tdd` | Laravel-এ PHPUnit/Pest দিয়ে TDD |
| `laravel-verification` | Laravel প্রকল্পের পূর্ণ যাচাই লুপ |
| `perl-security` | Perl নিরাপত্তা: taint mode, ইনপুট যাচাই |
| `perl-testing` | Perl-এ Test2 দিয়ে test |
| `prediction-market-oracle-research` | prediction market-কে ডেটা উৎস হিসেবে গবেষণা |
| `prediction-market-risk-review` | prediction market ও trading agent-এর ঝুঁকি ও নিয়ম পর্যালোচনা |
| `production-audit` | লঞ্চের আগে/পরে অ্যাপ প্রোডাকশন-উপযুক্ত কিনা যাচাই |
| `python-testing` | pytest দিয়ে Python test ও TDD |
| `quality-nonconformance` | নিয়ন্ত্রিত কারখানায় মান নিয়ন্ত্রণ ও ত্রুটি ব্যবস্থাপনা |
| `quarkus-security` | Quarkus নিরাপত্তা: JWT, OIDC, RBAC |
| `quarkus-tdd` | Quarkus-এ JUnit দিয়ে TDD |
| `quarkus-verification` | Quarkus প্রকল্পের পূর্ণ যাচাই লুপ |
| `rails-security` | Ruby on Rails নিরাপত্তা |
| `repo-scan` | বাইরের repo-scan skill নিরাপদ commit থেকে install |
| `roundhouse-x402` | x402-পেইড সার্ভিস ও agent পরিচয় খোঁজা |
| `rust-testing` | Rust-এ unit, integration, async test |
| `scientific-thinking-literature-review` | পদ্ধতিগত সাহিত্য পর্যালোচনা |
| `security-bounty-hunter` | repo-তে bounty পাওয়ার মতো নিরাপত্তা ত্রুটি খোঁজা |
| `security-review` | লগইন, ইনপুট, secret-এর নিরাপত্তা চেকলিস্ট |
| `security-scan` | Claude Code কনফিগে নিরাপত্তা ঝুঁকি স্ক্যান |
| `springboot-security` | Spring Security: লগইন, অনুমতি, CSRF |
| `springboot-tdd` | Spring Boot-এ JUnit দিয়ে TDD |
| `springboot-verification` | Spring Boot প্রকল্পের পূর্ণ যাচাই লুপ |
| `swift-protocol-di-testing` | Swift-এ protocol দিয়ে testable কোড |
| `tdd-workflow` | আগে ব্যর্থ test, তারপর ছোট কোড দিয়ে পাস করানো |
| `test-collaboration` | প্রকল্পের test সম্পদের তালিকা ও ব্যবস্থাপনা |
| `web-perimeter-owasp-2025-audit` | ওয়েবসাইটের বাইরের দিক নিষ্ক্রিয়ভাবে OWASP 2025 অনুযায়ী নিরাপত্তা যাচাই |
| `windows-desktop-e2e` | Windows ডেস্কটপ অ্যাপের (WPF, WinForms, Qt) E2E test |
| `yoruba-localization-testing` | ইওরুবা ও ইংরেজি দ্বিভাষিক UI পরীক্ষা |

## ⚙️ ব্যাকএন্ড, ভাষা ও ফ্রেমওয়ার্ক (67)

| Skill | কী কাজ করে / কখন লাগে |
|---|---|
| `android-clean-architecture` | Android ও Kotlin Multiplatform-এ Clean Architecture: module, UseCase, Repository |
| `api-connector-builder` | repo-র আগের ধাঁচ হুবহু মেনে নতুন API connector বানানো |
| `architecture-decision-records` | বড় কাঠামোগত সিদ্ধান্ত নম্বর দেওয়া ADR ফাইলে লিখে রাখা |
| `backend-patterns` | Node.js/Express/Next.js ব্যাকএন্ড কাঠামো, API ও database অপ্টিমাইজেশন |
| `bun-runtime` | Bun দিয়ে কোড চালানো, প্যাকেজ, bundle আর test |
| `cisco-ios-patterns` | Cisco IOS রাউটার/সুইচ কনফিগারেশন পর্যালোচনা ও নিরাপদ পরিবর্তন |
| `clickhouse-io` | ClickHouse database-এ দ্রুত বিশ্লেষণমূলক query ও ডেটা প্রকৌশল |
| `compose-multiplatform-patterns` | Jetpack/Compose Multiplatform UI: state, navigation, theme |
| `content-hash-cache-pattern` | ফাইলের hash দিয়ে ভারী কাজের ফল cache করে রাখা |
| `contract-first` | frontend/backend একটা নির্দিষ্ট চুক্তি (OpenAPI ইত্যাদি) মেনে একসাথে বানানো |
| `dart-flutter-patterns` | Dart/Flutter-এ null safety, state, widget কাঠামো |
| `database-migrations` | নিরাপদ, ফেরানো যায় এমন database পরিবর্তন |
| `deployment-patterns` | deploy, CI/CD, Docker, health check, rollback |
| `django-celery` | Django + Celery দিয়ে ব্যাকগ্রাউন্ড কাজ ও সময়সূচি |
| `django-patterns` | Django কাঠামো, DRF API, ORM, cache |
| `docker-patterns` | Docker ও Compose: লোকাল ডেভেলপমেন্ট, নিরাপত্তা, নেটওয়ার্ক |
| `dotnet-patterns` | C#/.NET-এর প্রচলিত ধাঁচ, DI, async |
| `fastapi-patterns` | FastAPI কাঠামো, Pydantic, DI, async, লগইন |
| `flox-environments` | Flox দিয়ে একই রকম ডেভেলপমেন্ট পরিবেশ (macOS/Linux) |
| `generating-python-installer` | Windows-এর জন্য Python অ্যাপের পেশাদার installer (Nuitka, Inno Setup) |
| `git-workflow` | Git branch, commit নিয়ম, পরিষ্কার history |
| `github-ops` | GitHub repo পরিচালনা ও automation |
| `godot-patterns` | Godot 4 GDScript-এর প্রচলিত ধাঁচ: scene, signal, resource |
| `golang-patterns` | Go-এর প্রচলিত ধাঁচ ও ভালো অভ্যাস |
| `hexagonal-architecture` | Ports & Adapters কাঠামো: পরিষ্কার domain সীমানা |
| `homelab-network-readiness` | বাসার নেটওয়ার্কে VLAN, Pi-hole, WireGuard-এর প্রস্তুতি চেকলিস্ট |
| `homelab-network-setup` | বাসার নেটওয়ার্ক পরিকল্পনা: router, switch, WiFi, IP |
| `homelab-pihole-dns` | Pi-hole দিয়ে বিজ্ঞাপন-ব্লক ও লোকাল DNS |
| `homelab-vlan-segmentation` | বাসার নেটওয়ার্ককে VLAN-এ ভাগ করা (IoT, অতিথি, সার্ভার) |
| `homelab-wireguard-vpn` | WireGuard VPN সার্ভার setup |
| `jira-integration` | Jira ticket পড়া, আপডেট, মন্তব্য |
| `jpa-patterns` | JPA/Hibernate entity, সম্পর্ক, query অপ্টিমাইজেশন |
| `kotlin-coroutines-flows` | Kotlin Coroutines ও Flow-এর ধাঁচ |
| `kotlin-exposed-patterns` | Kotlin Exposed ORM-এর ধাঁচ |
| `kotlin-ktor-patterns` | Ktor সার্ভার: routing, লগইন, WebSocket |
| `kotlin-patterns` | Kotlin-এর প্রচলিত ধাঁচ ও ভালো অভ্যাস |
| `kubernetes-patterns` | Kubernetes workload, resource, RBAC, autoscaling |
| `laravel-patterns` | Laravel কাঠামো, Eloquent, queue, cache |
| `laravel-plugin-discovery` | LaraPlugins.io থেকে Laravel প্যাকেজ খোঁজা ও যাচাই |
| `latency-critical-systems` | রিয়েলটাইম সিস্টেমের দেরি (latency) কমানো ও যাচাই |
| `ml-adoption-playbook` | বিদ্যমান সফটওয়্যারে machine learning যোগ করার পদ্ধতি |
| `mle-workflow` | প্রোডাকশন ML: ডেটা চুক্তি, training, মূল্যায়ন, deploy |
| `mybatis-patterns` | MyBatis mapper ও SQL-এর ধাঁচ |
| `mysql-patterns` | MySQL/MariaDB schema, query, index |
| `nestjs-patterns` | NestJS মডিউল, controller, guard, config |
| `netmiko-ssh-automation` | Netmiko দিয়ে নিরাপদে নেটওয়ার্ক যন্ত্রে SSH automation |
| `network-bgp-diagnostics` | BGP রাউটিং সমস্যা নির্ণয় |
| `network-interface-health` | নেটওয়ার্ক ইন্টারফেসের error, drop, flapping নির্ণয় |
| `perl-patterns` | আধুনিক Perl-এর প্রচলিত ধাঁচ |
| `postgres-patterns` | PostgreSQL query, schema, index, নিরাপত্তা |
| `prisma-patterns` | Prisma ORM: schema, query, transaction |
| `python-patterns` | Python-এর প্রচলিত ধাঁচ, PEP 8, type hint |
| `quarkus-patterns` | Quarkus 3 কাঠামো, REST API, Camel |
| `rails-patterns` | Ruby on Rails 7/8-এর ধাঁচ |
| `recsys-pipeline-architect` | recommendation ও ranking pipeline ডিজাইন |
| `redis-patterns` | Redis cache, lock, rate limit, pub/sub |
| `rust-patterns` | Rust-এর ownership, error handling, trait |
| `scientific-db-openalex-database` | OpenAlex দিয়ে গবেষণাপত্র খোঁজা |
| `scientific-db-pubmed-database` | PubMed দিয়ে চিকিৎসা গবেষণাপত্র খোঁজা |
| `scientific-db-uspto-database` | মার্কিন পেটেন্ট ও ট্রেডমার্ক তথ্য খোঁজা |
| `springboot-patterns` | Spring Boot কাঠামো, REST API, cache |
| `swift-actor-persistence` | Swift actor দিয়ে নিরাপদ ডেটা সংরক্ষণ |
| `swift-concurrency-6-2` | Swift 6.2-এর সহজ concurrency |
| `terraform-patterns` | Terraform/OpenTofu দিয়ে infrastructure-as-code |
| `tinystruct-patterns` | tinystruct Java ফ্রেমওয়ার্ক নির্দেশনা |
| `typescript-patterns` | কঠোর, type-safe TypeScript কোডের ধাঁচ |
| `x-api` | X/Twitter API: পোস্ট, thread, খোঁজা, বিশ্লেষণ |

## 📈 ব্যবসা, গবেষণা, ডকুমেন্টেশন ও অন্যান্য (46)

| Skill | কী কাজ করে / কখন লাগে |
|---|---|
| `article-writing` | নিজস্ব লেখার ধাঁচে প্রবন্ধ, ব্লগ, টিউটোরিয়াল, নিউজলেটার লেখা |
| `bengali-nlp` | বাংলা লেখা প্রক্রিয়াকরণ: Unicode, যুক্তাক্ষর, tokenization |
| `brownfield-retrospective` | পুরনো প্রকল্পে পেছন ফিরে ECC প্রক্রিয়া প্রয়োগ করে ঘাটতি খোঁজা |
| `carrier-relationship-management` | ট্রাক/মালবাহী পরিবহন সংস্থা বাছাই, ভাড়া দর-কষাকষি ও ব্যবস্থাপনা |
| `code-tour` | কোডের ভেতর দিয়ে ধাপে ধাপে ঘোরানোর CodeTour গাইড বানানো |
| `codebase-onboarding` | অচেনা codebase বিশ্লেষণ করে নতুনদের জন্য গাইড তৈরি |
| `competitive-platform-analysis` | বাজারে কারা প্রতিদ্বন্দ্বী তা খুঁজে ভাগ করা ও বাছাই |
| `competitive-report-structure` | প্রতিদ্বন্দ্বী তুলনা থেকে সিদ্ধান্ত নেওয়ার মতো পূর্ণ রিপোর্ট বানানো |
| `connections-optimizer` | X ও LinkedIn নেটওয়ার্ক গুছানো, কাকে follow করবে, outreach খসড়া |
| `content-engine` | X, LinkedIn, TikTok, YouTube-এর জন্য কনটেন্ট সিস্টেম বানানো |
| `counterparty-channel-discipline` | শেয়ার করা chat চ্যানেলে agent কখন বলবে, কখন চুপ থাকবে তার নিয়ম |
| `customer-billing-ops` | গ্রাহকের subscription, refund, বিলিং সমস্যা সামলানো |
| `customs-trade-compliance` | কাস্টমস ও আমদানি-রপ্তানি নিয়ম: HS কোড, ইনভয়েস, শুল্ক |
| `deep-research` | বহু ওয়েব উৎস থেকে তথ্যসূত্রসহ গবেষণা রিপোর্ট |
| `documentation-lookup` | পুরনো জ্ঞান নয়, Context7 থেকে লাইব্রেরির হালনাগাদ ডক দেখা |
| `email-ops` | ইমেইল বাছাই, খসড়া, পাঠানো যাচাই ও follow-up |
| `energy-procurement` | কারখানা/অফিসের জন্য বিদ্যুৎ ও গ্যাস কেনা, ট্যারিফ অপ্টিমাইজেশন |
| `esign-field-placement` | ই-সিগনেচার ফর্মে স্বাক্ষর, তারিখ, লেখার ঘর সঠিক জায়গায় বসানো |
| `exa-search` | Exa দিয়ে ওয়েব, কোড ও কোম্পানি গবেষণা |
| `finance-billing-ops` | আয়, দাম, refund, বিলিং মডেলের সঠিক হিসাব |
| `growth-log` | শেষ হওয়া কাজ থেকে পুনরায় ব্যবহারযোগ্য শিক্ষা লিখে রাখা |
| `healthcare-cdss-patterns` | চিকিৎসা সিদ্ধান্ত-সহায়ক সিস্টেম (CDSS) বানানোর ধাঁচ |
| `healthcare-emr-patterns` | হাসপাতালের ইলেকট্রনিক রোগী রেকর্ড (EMR) অ্যাপের ধাঁচ |
| `healthcare-phi-compliance` | রোগীর ব্যক্তিগত তথ্য (PHI/PII) সুরক্ষার নিয়ম |
| `hipaa-compliance` | HIPAA (মার্কিন স্বাস্থ্য-গোপনীয়তা আইন) অনুযায়ী কাজ |
| `i18n-sync` | অ্যাপের ভাষা-ফাইল (JSON) অনুবাদ ও মিলিয়ে রাখা |
| `inherit-legacy-style` | পুরনো প্রকল্পের অলিখিত কোডিং ধাঁচ খুঁজে AI-কে সেটা মানানো |
| `investor-materials` | pitch deck, বিনিয়োগকারী মেমো, আর্থিক মডেল বানানো |
| `investor-outreach` | বিনিয়োগকারীদের ইমেইল, পরিচয়, follow-up খসড়া |
| `ios-icon-gen` | SF Symbols থেকে iOS অ্যাপ আইকন বানানো |
| `lead-intelligence` | সম্ভাব্য গ্রাহক খোঁজা ও outreach pipeline |
| `logistics-exception-management` | চালান দেরি, ক্ষতি, হারানো মাল সামলানো |
| `mailtrap-email-integration` | Mailtrap দিয়ে অ্যাপ থেকে ইমেইল পাঠানো |
| `market-research` | বাজার গবেষণা, প্রতিদ্বন্দ্বী বিশ্লেষণ, তথ্যসূত্রসহ |
| `marketing-campaign` | মার্কেটিং ক্যাম্পেইন পরিকল্পনা থেকে বাস্তবায়ন |
| `master-agreement-generator` | একটা টেমপ্লেট থেকে চুক্তিপত্রের খসড়া বানানো |
| `messages-ops` | live মেসেজিং কাজের প্রমাণভিত্তিক পদ্ধতি |
| `nutrient-document-processing` | ডকুমেন্ট রূপান্তর, OCR, তথ্য বের করা, স্বাক্ষর |
| `opensource-pipeline` | ব্যক্তিগত প্রকল্প পরিষ্কার করে নিরাপদে open-source করা |
| `osint-investigation` | অল্প সূত্র থেকে খোলা উৎসে তদন্ত (OSINT) |
| `production-scheduling` | কারখানার উৎপাদন সময়সূচি ও লাইন ভারসাম্য |
| `project-flow-ops` | GitHub ও Linear-এ issue/PR গুছিয়ে কাজের ধারা চালানো |
| `returns-reverse-logistics` | ফেরত পণ্য গ্রহণ, পরীক্ষা, refund সামলানো |
| `scientific-pkg-gget` | gget দিয়ে জিনোম ডেটাবেস দ্রুত খোঁজা |
| `social-graph-ranker` | X/LinkedIn নেটওয়ার্কে উষ্ণ পরিচয়ের সুযোগ খোঁজা |
| `visa-doc-translate` | ভিসার কাগজপত্র (ব্যাংক, চাকরির সনদ) ছবি থেকে অনুবাদ |

## 🔍 REA — Reverse Engineer Anything (নতুন, ২৯টা skill)

হারানো source code উদ্ধার, binary/APK/firmware খুলে দেখা, codebase বুঝে knowledge graph বানানো।

- **শুরুর skill:** `reverse-engineer-anything` (সব target-এর জন্য), `rea-universal-orchestrator` (কাজ ভাগ করে দেয়)
- **Source উদ্ধার:** `rea-full-code-recovery`, `rea-web-bundle-recovery`, `rea-mobile-app-recovery`, `rea-game-asset-recovery`, `rea-database-storage-recovery`, `rea-protocol-api-recovery`, `rea-firmware-iot-extension`
- **Binary:** `rea-binary-disassembly`, `rea-anti-evasion`, `rea-performance-crash-triage`
- **কোড বোঝা:** `understand`, `understand-chat`, `understand-dashboard`, `understand-diff`, `understand-domain`, `understand-explain`, `understand-figma`, `understand-knowledge`, `understand-onboard`
- **অনুমতি/নিয়ম:** `rea-owner-authorization`, `rea-personal-use-authorization` — শুধু নিজের বা অনুমতি নেওয়া জিনিস reverse করার জন্য।

**Setup:** REA MCP server লাগে → `claude mcp add rea -- npx -y rea-agents@latest run`। Binary কাজে Ghidra বা IDA লাগে।
**মনে রেখো:** শুধু নিজের সফটওয়্যার, অথবা যেটার লিখিত অনুমতি আছে, সেটাই reverse করবে।

> দ্রষ্টব্য: এই pack-এর সাথে আসা offensive hacking skill (exploit, C2, shellcode) গুলো install করা হয়নি, কারণ ওগুলো তুমি চাওনি আর আলাদা অনুমতি লাগে।

## 🎙️ ElevenLabs (নতুন, ১৩টা skill)
> সব skill-এর জন্য `ELEVENLABS_API_KEY` লাগবে (ElevenLabs অ্যাকাউন্ট থেকে)। প্রথমে `/elevenlabs-setup-api-key` চালাও।

| Skill | কাজ |
|---|---|
| `elevenlabs-text-to-speech` | লেখা থেকে বাস্তব মানুষের মতো কণ্ঠ (ভয়েসওভার) |
| `elevenlabs-speech-to-text` | অডিও/ভিডিও থেকে লেখা (ট্রান্সক্রিপশন, শব্দ-সময়সহ) |
| `elevenlabs-sound-effects` | বর্ণনা দিয়ে sound effect তৈরি |
| `elevenlabs-music` | বর্ণনা দিয়ে ব্যাকগ্রাউন্ড মিউজিক তৈরি |
| `elevenlabs-dubbing` | ভিডিও অন্য ভাষায় ডাব করা |
| `elevenlabs-voice-changer` | এক কণ্ঠকে অন্য কণ্ঠে বদলানো |
| `elevenlabs-voice-isolator` | অডিও থেকে শব্দ-দূষণ সরিয়ে শুধু কণ্ঠ রাখা |
| `elevenlabs-agents` | কথা বলা AI voice agent বানানো |
| `elevenlabs-speech-engine` | নিজের অ্যাপে ElevenLabs কণ্ঠ ইঞ্জিন যুক্ত করা |
| `elevenlabs-realtime` | রিয়েলটাইম স্ট্রিমিং কণ্ঠ ও ট্রান্সক্রিপশন |
| `elevenlabs-setup-api-key` | API key সেটআপ |
| `elevenlabs-onboarding` | ElevenLabs শুরু করার গাইড |
| `elevenlabs-migration` | পুরনো SDK/API থেকে নতুন সংস্করণে কোড আপডেট |

## ✂️ Copy Video Style (নতুন)
| Skill | কাজ |
|---|---|
| `copy-video-style` | যেকোনো ভিডিওর (YouTube/Instagram/TikTok লিংক বা ফাইল) এডিটিং ধাঁচ ফ্রেম ধরে পড়ে style card (রং, ফন্ট, মোশন, কাট-ছন্দ) বানায়, তারপর সেই ধাঁচে নতুন ২০ সেকেন্ডের উদাহরণ ভিডিও। ফ্রি সংস্করণ: রেফারেন্সের ১ মিনিট, ১টা উদাহরণ; নিজের ফুটেজ এডিট করে না। লাগবে Node 22+, ffmpeg, yt-dlp |

## 📺 YouTube Agent (নতুন, ১১টা skill)
> লেখার ধাঁচ ঠিক রাখতে `templates/yt-voice.md` পূরণ করে রাখো (তোমার চ্যানেলের কণ্ঠ/ভঙ্গি)।

| Skill | কাজ |
|---|---|
| `yt-script` | একটা আইডিয়া থেকে পুরো ভিডিও স্ক্রিপ্ট: ২১টা hook ফর্মুলা থেকে নম্বর দেওয়া hook, দর্শক ধরে রাখার বিট |
| `yt-shorts` | লম্বা ভিডিওর transcript থেকে স্বয়ংসম্পূর্ণ অংশ খুঁজে Shorts বানানো |
| `yt-package` | টাইটেল আর থাম্বনেইল একসাথে লেখা ও যাচাই (কেটে যাওয়া, অস্পষ্টতা) |
| `yt-seo` | ডেসক্রিপশন, ট্যাগ, সার্চের জন্য লেখা |
| `yt-chapters` | transcript থেকে YouTube-এর নিয়ম মেনে চ্যাপ্টার/টাইমস্ট্যাম্প |
| `yt-viral` | তোমার niche-এ কোন ভিডিও নিজের চ্যানেলের গড়ের চেয়ে অনেক ভালো করছে, তার ফর্মুলা বের করা |
| `yt-retention` | YouTube Studio-র retention ডেটা পড়ে দর্শক কোথায় চলে যায় আর কী বদলাতে হবে |
| `yt-audit` | পুরো চ্যানেলের audit: প্যাকেজিং, ধারাবাহিকতা, প্রথম ১৫ সেকেন্ড, আগে কী ঠিক করবে |
| `yt-plan` | সপ্তাহ/মাসের আপলোড পরিকল্পনা, তোমার সামর্থ্য অনুযায়ী |
| `yt-edit` | কাঁচা রেকর্ডিংয়ের transcript থেকে কাটার তালিকা: চুপ থাকা, অপ্রয়োজনীয় শব্দ, রিটেক |
| `yt-comment` | কমেন্টের উত্তর তোমার ভঙ্গিতে, কোনটার উত্তর দেওয়া দরকার বাছাই করে |
