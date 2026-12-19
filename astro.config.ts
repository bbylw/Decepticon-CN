import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import nimbus, {
  defineConfig as defineNimbusConfig,
} from "@cloudflare/nimbus-docs";
import { tableScroll } from "@cloudflare/nimbus-docs/markdown";

const SITE = "https://decepticon-cn.pages.dev";
const REPO = "https://github.com/BitterSecurity/Decepticon";

const nimbusConfig = defineNimbusConfig({
  site: SITE,
  title: "Decepticon",
  description:
    "Decepticon — 自主红队 Agent 文档：真实杀伤链、沙箱隔离、动态基础设施、Neo4j 攻击图谱与攻击性疫苗。",
  locale: "zh-CN",
  homeLabel: "首页",
  github: REPO,
  socialImageAlt: "Decepticon — 自主红队 Agent",
  sidebar: {
    items: [
      { label: "首页", link: "/" },
      { label: "介绍", autogenerate: { directory: "introduction" } },
      { label: "快速开始", autogenerate: { directory: "getting-started" } },
      { label: "理念", autogenerate: { directory: "vision" } },
      { label: "核心概念", autogenerate: { directory: "concepts" } },
      { label: "功能特性", autogenerate: { directory: "features" } },
      { label: "架构", autogenerate: { directory: "architecture" } },
      { label: "CLI 参考", link: "/cli-reference" },
      { label: "参与贡献", autogenerate: { directory: "contributing" } },
      { label: "GitHub 仓库", link: REPO },
    ],
  },
});

export default defineConfig({
  output: "static",
  vite: {
    plugins: [tailwindcss()],
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },
  integrations: [
    nimbus(nimbusConfig, {
      rules: {
        "nimbus/frontmatter-shape": "error",
        "nimbus/internal-link": "error",
      },
      markdown: {
        hastPlugins: [tableScroll()],
        features: { headingAttributes: true },
      },
    }),
  ],
});
