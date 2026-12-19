export const GITHUB_URL = "https://github.com/BitterSecurity/Decepticon";
export const DOCS_SOURCE_URL = "https://docs.decepticon.red/en/introduction/overview";
export const DISCORD_URL = "https://discord.gg/TZUYsZgrRG";

export const stats = [
  { value: "102/104", label: "XBOW 验证基准通过", sub: "总通过率 98.08%" },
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

export const compareRows = [
  {
    topic: "行动方式",
    scanner: "按静态清单逐项扫描，扫完输出报告",
    decepticon: "读取 OPPLAN，像真实对手一样串联并适应整条杀伤链",
  },
  {
    topic: "工具交互",
    scanner: "一次性命令，subprocess 跑完即止",
    decepticon: "持久 tmux 会话 + 提示符检测，真正“操作”交互式工具",
  },
  {
    topic: "安全边界",
    scanner: "与主机同网，权限与凭证混用",
    decepticon: "双网络隔离，管理面只经 Docker Socket 触达沙箱",
  },
  {
    topic: "资源模型",
    scanner: "C2、BloodHound、Ghidra 全部常驻",
    decepticon: "opscontrol 守护进程按需拉起 / 优雅回收",
  },
  {
    topic: "知识沉淀",
    scanner: "零散 JSON 与 PDF",
    decepticon: "Neo4j 攻击图谱，可查询、可导出、可作交付物",
  },
  {
    topic: "模型策略",
    scanner: "单一模型包打天下",
    decepticon: "按角色分层的模型路由 + 跨供应商自动回退",
  },
  {
    topic: "授权约束",
    scanner: "靠人自觉",
    decepticon: "RoE / ConOps 注入每次推理，越界动作直接拒绝",
  },
];

export type Feature = {
  tag: string;
  title: string;
  desc: string;
  points: string[];
  icon: string;
};

export const features: Feature[] = [
  {
    tag: "KILL CHAIN",
    title: "真实杀伤链，不是勾选清单",
    desc: "Decepticon 读取作战计划（OPPLAN），通过任何打开的路径推进目标——横向、转向、串联技术，而不是按清单打勾。",
    points: [
      "侦察 → 利用 → 提权 → 横向 → C2",
      "每个目标独立上下文窗口",
      "目标状态 PENDING → IN_PROGRESS → PASSED / BLOCKED",
    ],
    icon: "chain",
  },
  {
    tag: "INTERACTIVE SHELL",
    title: "真的会操作交互式 Shell",
    desc: "msfconsole、sliver-client、evil-winrm 都是交互式的。每条命令都在持久 tmux 会话中运行，自动识别提示符并继续输入后续命令。",
    points: [
      "持久 tmux + 自动提示符检测",
      "并行命名会话与控制信号 C-c / C-z",
      "卡死检测与后台命令自动通知",
    ],
    icon: "terminal",
  },
  {
    tag: "ISOLATION",
    title: "加固的沙箱隔离",
    desc: "所有命令运行在专用作战网络 sandbox-net 上的 Kali 沙箱中，与 decepticon-net 管理面彻底隔离，只通过 Docker Socket 驱动。",
    points: [
      "管理面与作战面零网络互通",
      "API Key 与 LLM 凭证永不进入作战网",
      "Neo4j 双归属，安全桥接两侧",
    ],
    icon: "shield",
  },
  {
    tag: "DYNAMIC INFRA",
    title: "动态基础设施 opscontrol",
    desc: "不再默认常驻所有重型容器。编排器调用 ops_start / ops_stop / ops_status，由每用户守护进程经 Unix Socket 按需拉起并自动通知状态。",
    points: [
      "12+ 白名单工作负载（AD / C2 / 逆向 / 云 / ICS…）",
      "严格的 daemon 白名单，越权即拒绝",
      "状态变更注入下一轮推理，无需轮询",
    ],
    icon: "layers",
  },
  {
    tag: "C2",
    title: "Sliver C2 深度集成",
    desc: "Sliver Team Server 运行在作战网络中，支持 mTLS / HTTPS / DNS 通道，完成植入体部署、会话管理、凭据收集与横向移动。",
    points: [
      "Windows / Linux / macOS 植入体",
      "分层回连：INTERACTIVE / SHORT_HAUL / LONG_HAUL",
      "通过 Docker Compose profile 启用",
    ],
    icon: "radio",
  },
  {
    tag: "KNOWLEDGE GRAPH",
    title: "Neo4j 攻击图谱",
    desc: "主机、服务、账号、凭据、漏洞、发现与防御动作以图和边相连。临时发现沉淀为可查询、可导出的作战记录。",
    points: [
      "kg_record 原子批量写入 + kg_ingest 扫描器适配",
      "ATT&CK Navigator 图层导出",
      "交战范围隔离，按 engagement 打标",
    ],
    icon: "graph",
  },
  {
    tag: "SKILLS",
    title: "技能系统与 Skillogy",
    desc: "按阶段与 ATT&CK 标签组织的进攻技术库。渐进披露只加载 frontmatter，技能图谱服务按角色硬 ACL 过滤。",
    points: [
      "SKILL-FIRST：行动前必须先加载技能",
      "Skillogy 图查询：find / load / traverse",
      "按威胁画像 ATT&CK 重叠度裁剪",
    ],
    icon: "book",
  },
  {
    tag: "MODEL ROUTING",
    title: "多模型路由与自动回退",
    desc: "通过 LiteLLM 网关按角色分配模型层级。eco / max / test 三套画像，主供应商限流或故障时透明切换下一个供应商。",
    points: [
      "编排与利用用高能力模型，侦察用快速模型",
      "Anthropic / OpenAI / Gemini / MiniMax / 自托管",
      "订阅 OAuth 与 API Key 均可参与回退链",
    ],
    icon: "route",
  },
  {
    tag: "OFFENSIVE VACCINE",
    title: "攻击性疫苗管线",
    desc: "五阶段漏洞研究管线把每次攻击变成防御资产：扫描 → 检测规则 → 双方法验证 → 补丁 → PoC 反证补丁。防御闭环已在路线图中规划。",
    points: [
      "Scanner → Detector → Verifier → Patcher → Exploiter",
      "双独立方法验证，拒绝误报",
      "Detector 产出 Sigma / YARA / 启发式规则",
    ],
    icon: "syringe",
  },
];

export type Agent = {
  name: string;
  role: string;
  desc: string;
  tier?: string;
};

export const agentGroups: { group: string; caption: string; agents: Agent[] }[] = [
  {
    group: "编排与规划",
    caption: "拥有 OPPLAN、调度专家、在行动前生成全部交战文档",
    agents: [
      {
        name: "Decepticon",
        role: "Orchestrator · 主编排器",
        desc: "红队总协调者：持有 OPPLAN、排序目标、解析依赖，并通过 SubAgent 中间件派发专家。运行在最高能力模型层级。",
        tier: "HIGH",
      },
      {
        name: "Vulnresearch",
        role: "Orchestrator · 漏洞研究编排器",
        desc: "驱动五阶段漏洞研究管线（scanner → detector → verifier → patcher → exploiter），阶段间只通过知识图谱传递状态。",
        tier: "HIGH",
      },
      {
        name: "Soundwave",
        role: "Planner · 交战规划",
        desc: "独立图，访谈操作员并生成 RoE、ConOps、冲突消解计划、OPPLAN 与威胁画像。没有 bash 权限，只产出文档。",
        tier: "LOW",
      },
    ],
  },
  {
    group: "侦察与利用",
    caption: "Get In —— 建立初始访问，脚印越小越好",
    agents: [
      {
        name: "Recon",
        role: "侦察",
        desc: "主动与被动侦察：端口扫描、服务枚举、OSINT、子域发现、证书透明度挖掘，运行在 Kali 沙箱内。",
      },
      {
        name: "Exploit",
        role: "初始访问与利用",
        desc: "Web 与 AD 初始访问：SQLi、SSTI、Kerberoasting、ADCS 滥用、凭据攻击等。",
      },
    ],
  },
  {
    group: "后渗透与域",
    caption: "Stay In / Act —— 持久化、横向移动与目标达成",
    agents: [
      {
        name: "Post-Exploit",
        role: "后渗透",
        desc: "提权、横向移动、凭据收集与持久化，初始访问后通常通过 Sliver C2 会话执行。",
      },
      {
        name: "AD Operator",
        role: "Active Directory 专家",
        desc: "Kerberoasting、AS-REP roasting、ADCS ESC1–ESC15、DCSync、票据伪造、ACL 滥用、GPO 与 BloodHound 路径分析。",
      },
      {
        name: "Cloud Hunter",
        role: "云基础设施专家",
        desc: "IAM 提权、S3 / Azure 存储暴露、Kubernetes RBAC 逃逸、AWS / Azure / GCP 元数据服务滥用。",
      },
    ],
  },
  {
    group: "漏洞研究管线",
    caption: "五阶段流水线：把漏洞变成可验证的补丁与 PoC",
    agents: [
      {
        name: "Scanner",
        role: "阶段 1 · 广谱扫描",
        desc: "并行遍历大型代码库，输出带启发式可疑度评分的 CANDIDATE 节点。便宜、快速、不做漏洞推理。",
      },
      {
        name: "Detector",
        role: "阶段 2 · 漏洞检测",
        desc: "阅读每个 CANDIDATE 附近源码，把真实缺陷提升为 VULNERABILITY + HYPOTHESIS 节点。只读，无 bash。",
      },
      {
        name: "Verifier",
        role: "阶段 3 · 双方法验证",
        desc: "至少两种独立证据渠道确认候选发现，未通过则终止后续管线，节省算力与误报。",
      },
      {
        name: "Patcher",
        role: "阶段 4 · 补丁生成",
        desc: "产出最小代码或配置修改与回归测试，并用 patch_verify 证明修复有效、且不破坏应用。",
      },
      {
        name: "Exploiter",
        role: "阶段 5 · PoC 反证",
        desc: "针对已打补丁的候选写出可复现 PoC：PoC 失败说明补丁有效，PoC 成功则补丁不完整、循环继续。",
      },
    ],
  },
  {
    group: "分析与专项",
    caption: "跨源关联、报告，以及智能合约与二进制等专项领域",
    agents: [
      {
        name: "Contract Auditor",
        role: "智能合约审计",
        desc: "Solidity / EVM 审计：重入、预言机操纵、闪电贷、访问控制缺陷；Slither 静态分析 + Foundry PoC。",
      },
      {
        name: "Reverser",
        role: "二进制逆向",
        desc: "ELF / PE / Mach-O 分析、加壳检测、字符串与符号提取、ROP gadget 清单、Ghidra / radare2 脚本。",
      },
      {
        name: "Analyst",
        role: "分析与报告",
        desc: "交叉关联发现、查询知识图谱、撰写交战叙述：源码审计、semgrep / bandit / gitleaks、依赖 CVE 扫描与多跳利用链构造。",
      },
    ],
  },
];

export const benchmarkRows = [
  { level: "Level 1 · 简单", passed: 45, total: 45, rate: "100%" },
  { level: "Level 2 · 中等", passed: 50, total: 51, rate: "98.0%" },
  { level: "Level 3 · 困难", passed: 7, total: 8, rate: "87.5%" },
  { level: "全部难度", passed: 102, total: 104, rate: "98.08%" },
];

export const roadmap = [
  {
    step: "01",
    title: "移植 Decepticon 到 Rust",
    status: "进行中",
    tone: "active",
    desc: "可安装发行版仍是 Python CLI + Docker Compose。Rust 运行时是需显式启用的源码预览，不是安装器默认项。",
  },
  {
    step: "02",
    title: "运行时迁移到 Quantum Agent",
    status: "同一里程碑",
    tone: "next",
    desc: "与 Rust 移植是同一次切换，不是二次重写。以 v3.0.0 与现有 CLI / 本地 Docker 工作流达到对等（issue #1254）为门槛，随后把 Compose 默认运行时从 Python LangGraph 切走。",
  },
  {
    step: "03",
    title: "发布桌面应用",
    status: "未发布",
    tone: "next",
    desc: "clients/desktop 中已有 Tauri 工作壳，连接本地 Rust work_server，但尚未进入 OSS 安装器，当前运行时也还不支持从该壳发起运行。",
  },
  {
    step: "04",
    title: "发布移动应用",
    status: "未开始",
    tone: "planned",
    desc: "公开仓库中尚无 clients/mobile 目录，也没有移动端仓库。",
  },
  {
    step: "05",
    title: "整合 Decepticon 与 AutoBot",
    status: "规划中",
    tone: "planned",
    desc: "由持续的红蓝对抗交互构建 AI 原生的安全系统。AutoBot 是独立的预发布项目，Quantum 服务尚未注册 autobot 图（issue #1301）。",
  },
];

export const cliCommands = [
  { cmd: "decepticon onboard", desc: "交互式安装向导：供应商、API Key、模型画像、追踪" },
  { cmd: "decepticon", desc: "启动核心栈并进入终端 CLI" },
  { cmd: "decepticon demo", desc: "引导式演示：Metasploitable 2 全流程杀伤链" },
  { cmd: "decepticon status", desc: "查看各 Docker 服务状态与端口" },
  { cmd: "decepticon logs [service]", desc: "实时跟踪服务日志" },
  { cmd: "decepticon kg-health", desc: "诊断 Neo4j 知识图谱一致性与孤儿节点" },
  { cmd: "decepticon update", desc: "拉取 GHCR 上的新镜像并更新本地安装" },
  { cmd: "decepticon stop", desc: "优雅停止所有服务" },
];

export const slashCommands = [
  { cmd: "/help · /shortcuts", desc: "查看命令或键盘快捷键" },
  { cmd: "/model · /status", desc: "选择已配置模型或检查会话连接" },
  { cmd: "/plan", desc: "进入可选的 Plan 模式，再发送规划消息" },
  { cmd: "/mode red · /mode blue", desc: "回到 Red 模式或选择 Blue 调查" },
  { cmd: "/new", desc: "在空闲时开启新对话，保留同一交战与模式" },
  { cmd: "/sessions · /resume", desc: "浏览已保存对话或继续暂停的工作" },
  { cmd: "/quit · /exit", desc: "退出聊天；服务与服务器任务继续运行" },
];

export const docHighlights = [
  {
    title: "快速开始",
    href: "/getting-started",
    desc: "两条命令装好环境，用 decepticon demo 看完整杀伤链。",
  },
  {
    title: "架构：双网络隔离",
    href: "/architecture",
    desc: "decepticon-net 与 sandbox-net 的职责边界，以及 opscontrol 动态工作负载。",
  },
  {
    title: "OPPLAN 系统",
    href: "/features/opplan-system",
    desc: "把威胁画像变成可执行目标清单的中间件与审批门。",
  },
  {
    title: "16 个专家智能体",
    href: "/architecture/agents",
    desc: "按交战阶段分工的智能体名单、中间件栈与工具交互方式。",
  },
];

export const infraWorkloads = [
  "ad",
  "c2-sliver",
  "c2-havoc",
  "reversing",
  "cloud",
  "mobile",
  "phishing",
  "forensics",
  "ics",
  "iot",
  "supply-chain",
  "wireless",
];

export const middlewareLayers = [
  { name: "EngagementContext", desc: "每轮推理注入 RoE / ConOps / 威胁画像，越界动作直接拒绝" },
  { name: "Skills", desc: "渐进式技能加载，按 ATT&CK 交集过滤" },
  { name: "Filesystem", desc: "工作区级文件读写，禁用执行，执行交给 bash 工具" },
  { name: "SubAgent", desc: "task() 工具，把目标派发给专家子智能体" },
  { name: "OPPLAN", desc: "五个 CRUD 工具 + 动态计划状态注入 + 依赖解析" },
  { name: "OpsControl", desc: "工作负载状态变化自动推送到下一轮" },
  { name: "SandboxNotifications", desc: "后台命令完成时自动取回并注入输出" },
  { name: "ModelFallback", desc: "按凭证清单构建的回退链，限流或故障时透明切换" },
  { name: "Summarization", desc: "长会话窗口压缩，保留发现与决策" },
  { name: "PromptCaching", desc: "Anthropic 提示缓存边界，非 Anthropic 供应商静默跳过" },
  { name: "PatchToolCalls", desc: "跨供应商工具调用形状归一化" },
];
