<div align="center">
  <a href="https://rareui.com">
    <img src="https://raw.githubusercontent.com/swamimalode07/rare-ui/main/public/assets/repoassets/repoimg.png" alt="Rare UI" width="100%" />
  </a>
  <br />
  <br />
  <a href="https://vercel.com/open-source-program">
    <img alt="Vercel OSS Program" src="https://vercel.com/oss/program-badge-2026.svg" />
  </a>
</div>

<div align="center">

**一个收录稀有、开箱即用组件与动画的 shadcn 注册表。**

<img src="https://img.shields.io/badge/Next.js-0a0a0a?logo=nextdotjs&logoColor=FC4C01" alt="Next.js" />
<img src="https://img.shields.io/badge/Tailwind_CSS-0a0a0a?logo=tailwindcss&logoColor=FC4C01" alt="Tailwind CSS" />
<img src="https://img.shields.io/badge/TypeScript-0a0a0a?logo=typescript&logoColor=FC4C01" alt="TypeScript" />
<img src="https://img.shields.io/badge/shadcn-registry-FC4C01?labelColor=0a0a0a" alt="shadcn 注册表" />
<img src="https://img.shields.io/badge/license-MIT%20%2B%20Commons%20Clause%20%2B%20Attribution-0a0a0a?labelColor=0a0a0a&color=FC4C01" alt="MIT + Commons Clause + 署名要求" />

[**rareui.com**](https://rareui.com) &nbsp;&middot;&nbsp; [组件](https://rareui.com/components) &nbsp;&middot;&nbsp; [在 X 上关注](https://x.com/swamimalode)

</div>

<br />

Rare UI 是一个基于 Next.js、Tailwind CSS 和 TypeScript 构建的 shadcn 注册表。每个组件都用 Motion 做了动画，遵循 `prefers-reduced-motion`，并且能直接安装到你的代码库中。代码归你所有：没有需要依赖的包，任何样式都可以自定义。

## 赞助商

<table align="center">
<tr>
<td align="center" width="340">
  <a href="https://privatealps.net/?utm_source=rareui&utm_medium=referral&utm_campaign=readme">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/swamimalode07/rare-ui/main/public/logos/privatealpswhite.png" />
      <img src="https://raw.githubusercontent.com/swamimalode07/rare-ui/main/public/logos/privatealpsdark.png" alt="PrivateAlps" width="200" />
    </picture>
  </a>
  <br />
  <sub>钻石赞助商</sub>
</td>
</tr>
</table>

### 平台赞助商

<div align="center"><sub>通过各自的开源计划支持 Rare UI 的产品。</sub></div>

<table align="center">
<tr>
<td align="center" width="340">
  <a href="https://www.databuddy.cc/?utm_source=rareui&utm_medium=referral&utm_campaign=readme">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/swamimalode07/rare-ui/main/public/logos/databuddywhite.svg" />
      <img src="https://raw.githubusercontent.com/swamimalode07/rare-ui/main/public/logos/databuddydark.svg" alt="Databuddy" width="180" />
    </picture>
  </a>
  <br />
  <sub>分析赞助商</sub>
</td>
</tr>
</table>

Rare UI 是免费的。赞助让它能一直保持免费。各档位详情见 [rareui.com/sponsors](https://rareui.com/sponsors)。

## 快速开始

用 shadcn CLI 安装任意组件：

```bash
npx shadcn@latest add swamimalode07/rare-ui/{component-name}
```

例如：

```bash
npx shadcn@latest add swamimalode07/rare-ui/fluid-orb
```

在 [rareui.com/components](https://rareui.com/components) 浏览每一个组件，包含实时预览与属性说明。

## MCP（Claude Code、Cursor、Codex）

在项目的 `components.json` 里加上：

```json
{
  "registries": {
    "@rare-ui": "https://raw.githubusercontent.com/swamimalode07/rare-ui/main/public/r/{name}.json"
  }
}
```

然后：

```bash
npx shadcn@latest mcp init --client claude
# 或者：--client cursor | vscode
```

对 Agent 说：`add @rare-ui/fluid-orb`

也可以直接说：`Add the fluid orb from Rare UI`

不要只说 `add fluid-orb`，那会在默认的 shadcn 注册表里找。

完整步骤见 [rareui.com/mcp](https://rareui.com/mcp)。

## 本地运行

```bash
git clone https://github.com/swamimalode07/rare-ui.git
cd rare-ui
npm install
npm run dev
```

组件位于 `components/ui`。修改组件或 `registry.json` 后，用 `npm run registry:build` 重新构建注册表输出。

## 贡献

欢迎提交 issue 和 pull request。完整流程（从创建组件到可用的安装命令）请阅读 [CONTRIBUTING.md](https://github.com/swamimalode07/rare-ui/blob/main/CONTRIBUTING.md)。

## 许可证

采用 MIT 许可证，附带 [Commons Clause 和署名要求](https://github.com/swamimalode07/rare-ui/blob/main/LICENSE)。你可以在自己构建的任何项目中使用、修改和发布这些组件，无论是个人还是商业用途，包括闭源项目。

必须保留署名。任何使用了 Rare UI 组件的项目，都必须以可见链接指向 [rareui.com](https://rareui.com) 的方式为 Rare UI 署名，放在页脚、关于页、致谢界面或 README 中，并保留所复制源码中的署名与版权声明。

你不得单独、打包或移植到其他框架后，出售、再许可或重新分发组件本身。

Rare UI 的名称、Logo 和站点设计不在许可证涵盖范围内。

<div align="center">
  <br />
  <img src="https://raw.githubusercontent.com/swamimalode07/rare-ui/main/public/logos/Rareui.svg" alt="" width="28" />
  <p><sub>由 <a href="https://x.com/swamimalode">@swamimalode</a> 构建</sub></p>
</div>
