export const GITHUB_URL = "https://github.com/BitterSecurity/Decepticon";
export const DOCS_SOURCE_URL = "https://docs.decepticon.red/en/introduction/overview";
export const DISCORD_URL = "https://discord.gg/TZUYsZgrRG";
export const CLI_DEMO_VIDEO =
  "https://github.com/user-attachments/assets/b3fd40d8-e859-4a39-97f4-bd825694ad96";

export const stats = [
  { value: "102/104", label: "XBOW 验证基准通过", sub: "98.08%" },
  { value: "16", label: "专家智能体", sub: "按杀伤链阶段分工" },
  { value: "2", label: "隔离 Docker 网络", sub: "管理面 / 作战面零互访" },
  { value: "12+", label: "按需工作负载", sub: "opscontrol 动态拉起" },
];

export const techMarquee = [
  "LangGraph",
  "LiteLLM",
  "Neo4j",
  "Sliver C2",
  "BloodHound CE",
  "Ghidra",
  "Kali Linux",
  "tmux",
  "Playwright",
  "PostgreSQL",
  "Docker Compose",
  "Skillogy",
  "XBOW Benchmarks",
];

export const showcaseSlides = [
  {
    id: "workspace",
    label: "工作区",
    slug: "01-workspace",
    title: "工作区 · 专家智能体实时推进",
    caption: "每个目标由全新上下文的专家执行，过程流式可见。",
    alt: "Decepticon 工作区截图：Red 模式下专家智能体正在执行侦察与利用任务，右侧显示终端、OPPLAN 与发现列表。",
    width: 1600,
    height: 856,
  },
  {
    id: "plan",
    label: "作战计划",
    slug: "02-operation-plan",
    title: "OPPLAN · 作战计划自动流转",
    caption: "目标、依赖与验收标准在每轮推理中注入，无需轮询。",
    alt: "示例工作区中的作战计划（OPPLAN）视图，展示目标状态与依赖。",
    width: 1600,
    height: 854,
  },
  {
    id: "browser",
    label: "浏览器视图",
    slug: "03-browser-view",
    title: "浏览器视图 · 证据留痕可回放",
    caption: "Agent 的网页调查被完整保存，可直接回放与审计。",
    alt: "示例工作区中保存的浏览器视图，可回放 Agent 的网页调查过程。",
    width: 1600,
    height: 854,
  },
];

export const benchmarkLevels = [
  { level: "Level 1 · 简单", passed: "45 / 45", rate: "100%" },
  { level: "Level 2 · 中等", passed: "50 / 51", rate: "98.0%" },
  { level: "Level 3 · 困难", passed: "7 / 8", rate: "87.5%" },
];

export const shellLines = [
  { prompt: "msf6 >", text: "use exploit/unix/ftp/vsftpd_234_backdoor" },
  { prompt: "sliver >", text: "sessions" },
  { prompt: "PS C:\\>", text: "whoami /all" },
];

export const vaccineStages = ["Scanner", "Detector", "Verifier", "Patcher", "Exploiter"];

export const infraWorkloads = [
  "c2-sliver",
  "ad",
  "reversing",
  "cloud",
  "mobile",
  "phishing",
  "forensics",
  "ics",
  "iot",
  "wireless",
];

export const docHighlights = [
  {
    title: "快速开始",
    href: "/getting-started",
    desc: "安装、初始化与第一次自主交战。",
  },
  {
    title: "架构",
    href: "/architecture",
    desc: "双网络隔离、动态工作负载与中间件栈。",
  },
  {
    title: "OPPLAN 系统",
    href: "/features/opplan-system",
    desc: "把威胁画像变成可执行目标清单。",
  },
];
