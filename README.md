# CabbirdWeb

[Cabbird 菜鸡](https://github.com/CabbirdAP/Cabbird) 的项目主页 —— **Vue 3 + Vite** 静态站点，
构建产物可直接部署到 GitHub Pages。

- 首页：Hero（Cabbird 标志 + 三个下载渠道）/ 免责声明 / 特性 / 内建插件（可按分类筛选与搜索，分「面向用户」与「开发者模式」两组）/ 第三方插件 / 快速上手 / FAQ / 文档
- 中英双语：中文在站点根目录，英文在同构的 `/en/`；**首次访问按浏览器语言自动跳转**，右上角按钮可手动切换（选择记进 `localStorage`），也支持 `?lang=zh|en` 直接指定
- 深色为默认主题，带浅色主题切换（记忆到 `localStorage`，也支持 `?theme=dark|light`）
- 零第三方 UI 依赖，只有一个运行时依赖 `vue`；无外部 CDN 请求
- `base: './'`，同一份 `dist` 放在 `https://<user>.github.io/<repo>/` 或自定义域名根路径都能用

> 文案来自 [Cabbird 主仓库](https://github.com/CabbirdAP/Cabbird) 的 `README.md`、`docs/`、`plugins/` 与 `include/cabbird/launcher/release_update.hpp`：
> 内建插件清单照 `plugins/*/manifest.json`、`plugins/*/locales/zh-CN.json` 与 `docs/user-guide/built-in-plugins.md` 对齐，
> 安装、配置与排错措辞照 `docs/user-guide/{installation,quickstart,configuration,troubleshooting}.md`。主仓库更新后同步这里，
> 改完跑 `npm run check:content` 与 `npm run check:render` 验证。

## 本地开发

```powershell
npm install
npm run dev            # http://127.0.0.1:5173（首页）  /en/
npm run build          # 产出 dist/（多页：dist/index.html + dist/en/index.html）
npm run preview        # 预览构建产物
npm run check:content  # 校验中英字典结构一致、插件分组与命名合法
npm run check:render   # 用 SSR 真渲染中英首页，检查文案与插件卡片数
```

要求 Node 18+（CI 用 Node 20）。

## 语言（i18n）

判定顺序：**`?lang=` > 本页 `<html data-locale>` > `localStorage.cabbird-lang` > 浏览器语言**，
浏览器语言不在支持列表里时回落到英文。切换是真实的多页面跳转（各语言有独立 HTML、独立 title 与 `og:` 元信息），不引入任何 i18n 运行时依赖。

- `index.html` 是中文页（`data-locale="zh"`）；`en/index.html` 是英文页（`data-locale="en"`）。
- 两个 `<meta>` 决定跳转行为：`site-root`（到站点根目录的相对前缀，给 `asset()` 用）与 `locale-switch`（另一种语言下同一页面的地址）。
- 每份入口 `<head>` 里都内联了同一段「语言引导」脚本：首屏渲染前算出目标语言，若与本页不一致就 `location.replace()` 过去（保留 `hash` 与 `?theme=`，不写入历史）。
- `src/i18n.js` 负责运行时的同一套判断，`src/data/site.js` 按结果挑字典并把字段摊平导出；组件只读 `site.js`，不关心语言。

## 结构

```text
index.html                      中文首页入口（首屏前定主题 + 语言引导的内联脚本）
en/index.html                   英文首页入口
vite.config.js                  base: './' + rollupOptions.input 双页配置
src/
  main.js                       入口：createApp + 全局样式（中英共用）
  i18n.js                       语言判定、偏好存储、各语言入口地址
  App.vue                       首页组装
  style.css                     站点样式（深色 / 浅色两套 CSS 变量）
  data/
    links.js                    与语言无关的链接、下载渠道、静态资源路径
    content/zh-CN.js            中文文案
    content/en.js               英文文案（结构与 zh-CN.js 完全同步）
    site.js                     按语言挑字典并摊平导出 —— 组件只认这里
  components/                   首页组件（中英共用）
    SiteHeader.vue              导航、语言切换、主题切换、阅读进度条、滚动高亮
    HeroSection.vue             Hero 与三个下载渠道
    RiskNotice.vue              免责声明与风险提示
    FeaturesSection.vue         核心特性
    PluginsSection.vue          内建插件卡片 + 关键词搜索（分「面向用户」/「开发者模式」两组）
    MarketSection.vue           第三方插件页面说明与安全提示
    InstallSection.vue          快速上手五步 + 运行包结构 / 构建命令
    FaqSection.vue              FAQ 折叠列表
    DocsSection.vue             文档入口卡片
    SiteFooter.vue              页脚与许可证
scripts/
  check-content.mjs             中英字典结构 / 插件分组校验（npm run check:content）
  verify-render.mjs             SSR 渲染校验（npm run check:render）
public/
  logo.png                      项目 Logo
  favicon.png                   站点图标
  .nojekyll                     跳过 Jekyll 处理（构建后随 dist 一起发布）
.github/workflows/pages.yml     CI：npm ci → vite build → 部署 dist 到 GitHub Pages
```
