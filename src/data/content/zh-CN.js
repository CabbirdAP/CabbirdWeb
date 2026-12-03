/**
 * 简体中文文案（站点根目录 /）。
 * 与 en.js 保持完全相同的结构 —— 加字段时两边一起加，缺字段会直接渲染成空白。
 *
 * 内容以 CabbirdAP/Cabbird 的当前文档为准（README + docs/ + plugins/，2026-12 同步）：
 * 内建插件清单取自各插件目录的 manifest.json、locales/zh-CN.json 与 docs/user-guide/built-in-plugins.md，
 * 安装、配置与排错措辞取自 docs/user-guide/{installation,quickstart,configuration,troubleshooting}.md。
 */

import { downloadChannels, links } from '../links.js'

const channelLabels = {
  github: { label: 'GitHub 下载', note: '官方发布页，含 runtime / sdk / tools' },
  quark: { label: '夸克网盘', note: '提取码 G4SC' },
  baidu: { label: '百度网盘', note: '提取码 24kt' }
}

const downloads = downloadChannels.map((channel) => ({ ...channel, ...channelLabels[channel.key] }))

const channelLinks = downloads
  .map((item) => `<a href="${item.href}" target="_blank" rel="noreferrer">${item.label}</a>`)
  .join('、')

export default {
  locale: 'zh',
  htmlLang: 'zh-CN',
  /** 语言按钮上显示的目标语言名 */
  switchLabel: 'English',
  switchTitle: '切换到英文页面',

  meta: {
    name: 'Cabbird',
    cnName: '菜鸡',
    tagline: '稳定、灵活、开放的《蓝色星原: 旅谣》插件平台',
    shoutout: {
      quote: '没有大厂的命，得了大厂的病。'
    },
    license: 'AGPL-3.0-only'
  },

  ui: {
    skip: '跳到主要内容',
    navAria: '主导航',
    themeTitle: '切换主题',
    themeToDark: '切换到深色主题',
    themeToLight: '切换到浅色主题',
    /** 顶栏 Discord 按钮的文字与提示 */
    discordLabel: 'Discord',
    discordTitle: '加入 Cabbird Discord 社区'
  },

  nav: [
    { href: '#kibo', label: 'Kibo 奇波' },
    { href: '#features', label: '特性' },
    { href: '#plugins', label: '内建插件' },
    { href: '#market', label: '第三方插件' },
    { href: '#install', label: '快速上手' },
    { href: '#faq', label: '常见问题' },
    { href: '#docs', label: '文档' }
  ],

  downloads,

  kibo: {
    title: 'Kibo 奇波',
    sub: '想要更全、开箱即用的一体化功能？Kibo 将战斗、移动、ESP 与雷达、自动拾取、一键解谜、剧情加速、家园自动收种、自动钓鱼与本地全皮肤／角色试用整合进统一中文菜单，并支持在启动器内一键勾选与 Cabbird 同进程双注入共存。',
    highlights: [
      '开箱即用 · 统一中文菜单',
      '战斗 / 探索 / 拾取 / 解谜 / 家园 / 全皮肤',
      '支持与 Cabbird 双注入共存'
    ],
    primaryLabel: '下载 Kibo 奇波',
    secondaryLabel: '查看 GitHub 仓库'
  },

  features: {
    title: '核心特性',
    sub: '面向 Unity 2022.3 / IL2CPP，从启动附加、游戏内管理到开放插件框架全链路打通。',
    items: [
      {
        icon: '🚀',
        title: '启动与附加',
        text: '解压运行包后打开启动器，支持 CN / Global / JP 三服客户端，通过官方启动器启动游戏并自动附加 Core，进程状态自动刷新，不往游戏目录写入代理 DLL；后续版本支持在启动器内检查并更新。'
      },
      {
        icon: '🪟',
        title: '游戏内管理界面',
        text: '按 Insert 管理插件、诊断与设置，按 Delete 隐藏或恢复全部界面；采用 DX11 Liquid Glass 材质，支持中英文、多套配色与自定义背景，默认使用 Paper。'
      },
      {
        icon: '🔌',
        title: '实用内建插件',
        text: '{plugins} 个面向用户的内建插件随运行包提供，覆盖坐标与状态条、实体透视、传送、移动速度、帧率解锁与全局速度、剧情工具、自由飞行、倍攻、无敌与必定暴击、收集物与特殊奇波标记、自动解谜、自动拾取、姿态编辑与相机工具，全部默认关闭、按需启用。'
      },
      {
        icon: '🌐',
        title: '第三方插件管理',
        text: '在 插件 > 第三方插件 中启用并添加可信 HTTPS 插件源，在游戏内浏览、安装和更新社区插件，支持停用、卸载与代次隔离的热重载。'
      },
      {
        icon: '🧩',
        title: '开放插件框架',
        text: '提供面向 Unity / IL2CPP 的纯 C ABI v1 SDK，插件无需依赖宿主源码或 C++ ABI；支持元数据与兼容资料校验，以及本机网页 API 与 WebSocket 广播服务。'
      },
      {
        icon: '🔍',
        title: '诊断与开发工具',
        text: '游戏内查看模块、服务图、内存工作区与插件性能预算，配合 cabbird-cli 进行命令行诊断、cabbird-plugin 离线校验与打包插件，以及离线主题布局编辑器。'
      }
    ]
  },

  pluginsSection: {
    title: '内建插件',
    sub: '随运行包提供，默认全部关闭。输入关键词可筛选，例如「传送」「相机」「自动」。',
    placeholder: '搜索内建插件…',
    searchAria: '搜索内建插件',
    empty: '没有匹配的内建插件，换个关键词试试。',
    groups: {
      user: '面向用户',
      developer: '开发者模式'
    },
    groupNotes: {
      user: '随发布版运行包提供，在 插件 > 已安装 中按需启用，设置自动保存。',
      developer: '仅在游戏内 设置 > 高级 开启开发者模式后显示。'
    }
  },

  plugins: [
    {
      group: 'user',
      name: '玩家坐标',
      text: '显示当前受控玩家的世界坐标与包围框中心，支持持续刷新或手动读取。',
      tags: '坐标 位置 playercoords coordinate'
    },
    {
      group: 'user',
      name: '状态条',
      text: '液态玻璃状态条，显示帧率、1% Low、时间与 CPU／GPU／内存指标，支持六个屏幕位置、间距与独立显示开关。',
      tags: '状态条 帧率 fps cpu gpu 内存 监控 statusbar'
    },
    {
      group: 'user',
      name: '实体透视',
      text: '基于游戏线程快照绘制实体方框与名称，支持分类、距离筛选以及颜色与样式自定义。',
      tags: '透视 esp 实体 方框 标签 entityoverlay'
    },
    {
      group: 'user',
      name: '玩家传送',
      text: '将当前受控玩家或角色列表中的其他角色传送到指定坐标，支持相对偏移、旋转、手动标记点及主线／支线追踪目标跨地图传送。',
      tags: '传送 坐标 追踪目标 主线 支线 标记 跨地图 快捷键 playerteleport teleport'
    },
    {
      group: 'user',
      name: '实体传送',
      text: '按类别、名称与距离筛选实体，将选中实体移到指定坐标，或将选中／最近实体带到玩家身边。',
      tags: '实体 传送 吸怪 坐标 entityteleport'
    },
    {
      group: 'user',
      name: '自定义 UID',
      text: '替换客户端本地界面水印显示的 UID 文本，支持隐藏前缀，不修改账号或网络数据。',
      tags: 'uid 水印 界面 自定义 fakeuid'
    },
    {
      group: 'user',
      name: '倍攻',
      text: '通过游戏完整伤害流程重放当前受控玩家的普通伤害，可设置每次命中的总调用次数（1–1024）。',
      tags: '倍攻 伤害 重放 damagereplay multiplier'
    },
    {
      group: 'user',
      name: '移动速度',
      text: '按 0.1–20 倍调整角色奔跑、冲刺、地面坐骑与飞行坐骑移动速度，保留普通跳跃曲线与全局时间。',
      tags: '移速 移动速度 加速 坐骑 movespeed speed'
    },
    {
      group: 'user',
      name: '全局速度',
      text: '通过 UnityEngine.Time.timeScale 缩放全局时间速度（0.1–20 倍），影响动画、移动、技能与界面计时，停用时恢复原值。',
      tags: '全局速度 时间 倍速 加速 timescale globalspeed'
    },
    {
      group: 'user',
      name: '帧率解锁',
      text: '设置目标帧率（0–1000，0 为不限帧）并关闭垂直同步，切场景或分辨率后自动保持，停用时恢复原设置。',
      tags: '帧率 解锁 垂直同步 fps vsync fpsunlock'
    },
    {
      group: 'user',
      name: '剧情工具',
      text: '解锁游戏原生跳过按钮、支持自动跳过剧情与对话自动播放，并可将剧情播放速度调至 1–9 倍。',
      tags: '剧情 跳过 自动播放 倍速 storytools'
    },
    {
      group: 'user',
      name: '自由飞行',
      text: '按镜头方向 WASD 自由移动、Space 上升、Ctrl 下降与无输入悬停，默认开启穿墙，快捷键可自定义。',
      tags: '飞行 穿墙 移动 悬停 freeflight noclip'
    },
    {
      group: 'user',
      name: '无敌模式',
      text: '通过插件管理页开关为当前受控英雄应用游戏原生无敌效果，无独立窗口，停用时自动还原。',
      tags: '无敌 免疫 保护 godmode'
    },
    {
      group: 'user',
      name: '必定暴击',
      text: '在伤害计算后将受控玩家的暴击随机值重置为 0（需自身具备一定暴击率），怪物与队友不受影响。',
      tags: '暴击 必定暴击 伤害 crit alwayscrit'
    },
    {
      group: 'user',
      name: '反虚化',
      text: '镜头贴近或掠过角色时将相机、坐骑与 NPC 淡出阈值归零，步行与骑乘时角色模型均保持清晰可见。',
      tags: '反虚化 相机 镜头 模型 坐骑 nocamerafade fade'
    },
    {
      group: 'user',
      name: '特殊奇波标记',
      text: '无视距离同时显示当前世界多个特殊奇波的原生引导图标与距离，无需独立窗口，停用时恢复原生距离范围。',
      tags: '奇波 特殊奇波 标记 引导 图标 kibo markers specialkibomarkers'
    },
    {
      group: 'user',
      name: '技能无冷却',
      text: '通过插件管理页开关生效，清除当前角色与奇波的技能冷却与充能。',
      tags: '技能 冷却 cd 充能 奇波 noskillcd cooldown'
    },
    {
      group: 'user',
      name: '收集物',
      text: '扫描当前大地图宝箱与采集物目标，按分类筛选后逐个传送并执行原生收集交互，以服务器奖励回包确认领取。',
      tags: '收集物 宝箱 采集 自动 传送 collectibles'
    },
    {
      group: 'user',
      name: '自动解谜',
      text: '扩展附近解谜物件加载范围（最远 200 米），调用原生方法完成触发器、火坛、转盘、兜底、推箱子与拼图，可选开启附近修理确认。',
      tags: '解谜 自动 火坛 转盘 推箱子 拼图 autopuzzle'
    },
    {
      group: 'user',
      name: '自动拾取',
      text: '按 1–200 米距离与交互白名单分类筛选附近已加载目标，自动触发战斗／世界宝箱、采集物、星轴等原生交互。',
      tags: '自动 拾取 宝箱 采集 星轴 autoloot pickup'
    },
    {
      group: 'user',
      name: '更好的动作',
      text: '可视化 3D 骨骼姿态编辑，支持骨骼拖拽、双骨 IK、对称镜像、环绕相机、姿态导入导出，以及 MMD 动作、表情、镜头与音乐播放。',
      tags: '动作 姿态 骨骼 ik mmd betterpose pose'
    },
    {
      group: 'user',
      name: '相机工具',
      text: '调整额外视距与视角 FOV，提供自由相机与场景跟随加载，开发者模式下支持快捷键传送到相机位置。',
      tags: '相机 视距 fov 自由相机 传送 cameratools'
    },
    {
      group: 'developer',
      name: 'IL2CPP 导出',
      text: '按需导出实时 IL2CPP 类型字段（支持类名子串过滤）、方法、属性、接口、明文 metadata 与资源／Lua 清单，仅在开发者模式下显示。',
      tags: 'il2cpp dump 导出 类过滤 元数据 lua 清单 unitydump'
    }
  ],

  market: {
    title: '第三方插件',
    sub: '按 <kbd>Insert</kbd> 打开 <b>插件</b>，即可完成社区插件的日常管理。',
    colPage: '页面',
    colUse: '用来做什么',
    rows: [
      { page: '可用', desc: '浏览并安装社区插件，不兼容的项目会写明原因' },
      { page: '更新', desc: '查看并升级已安装插件的新版本' },
      { page: '已安装', desc: '启用、停用、重载或卸载插件' },
      { page: '第三方插件', desc: '添加、停用或移除 HTTPS 插件源' }
    ],
    footnote: `第三方插件默认关闭，运行包不预置插件源。在 <b>插件 &gt; 第三方插件</b> 中启用并添加可信的 HTTPS 插件源，
      配置保存在 <code>Cabbird\\plugin-repositories.json</code>。新装插件默认保持关闭；卸载只删除插件包，
      <code>Cabbird\\config\\plugins\\&lt;插件 ID&gt;</code> 中的设置与数据会保留。详见
      <a href="${links.repositoriesConfig}" target="_blank" rel="noreferrer">配置参考</a>。`,
    warningTitle: '⚠️ 第三方插件安全提示',
    warning: `第三方插件是运行在游戏进程中的原生 DLL，不是受限脚本；Manifest 的 capability 只限制它能调用哪些 Cabbird 服务。
      插件列表和插件包目前没有发布者签名；包结构与兼容性校验不能证明插件本身安全。
      <strong>只安装你信任的来源和作者提供的插件。</strong>`
  },

  install: {
    title: '快速上手',
    sub: '普通用户无需构建源码，下载运行包并按下面五步走即可。',
    steps: [
      {
        title: '下载并完整解压运行包',
        html: `从 ${channelLinks} 任选一个渠道下载
          <code>Cabbird-&lt;版本号&gt;-runtime.zip</code>，<strong>完整解压</strong>到一个普通文件夹
          （不要在压缩包里运行，也不要只取出单个 <code>CabbirdLauncher.exe</code>），
          然后运行其中的 <code>CabbirdLauncher.exe</code>（启动器需要管理员权限）。`
      },
      {
        title: '选择区服并确认两处路径',
        html: `打开启动器的<b>启动</b>页，在顶部选择 <b>CN / Global / JP</b>（每服路径分别保存），
          确认<b>启动器目录</b>指向官方启动器（国服／国际服为 <code>launcher.exe</code>，日服为
          <code>AZUPRO_JP_Gamelauncher.exe</code>），<b>游戏目录</b>指向直接包含
          <code>AzurPromilia.exe</code>（日服为 <code>AzurPromiliaJP.exe</code>）的文件夹；路径不对时点右侧按钮重新选择。`
      },
      {
        title: '通过官方启动器启动并附加',
        html: `确认游戏已退出，点击<b>启动并附加</b>（日服尚未安装时按钮显示<b>打开日服启动器</b>，安装完成后刷新即可）。
          启动器会启动官方启动器，等待新建的游戏进程（<code>AzurPromilia.exe</code> 或 <code>AzurPromiliaJP.exe</code>）
          并自动加载 <code>Cabbird.Core.dll</code>，进程状态会自动刷新。`
      },
      {
        title: '进入游戏并同意首次使用须知',
        html: `正常进入游戏后按 <kbd>Insert</kbd> 打开管理界面。首次呼出会显示<b>首次使用须知</b>，
          勾选同意后插件功能才会解锁。随时可按 <kbd>Delete</kbd> 隐藏全部 Cabbird 界面，再按一次恢复，
          已启用的插件继续在后台运行。`
      },
      {
        title: '按需启用内建插件或添加第三方源',
        html: `在 <b>插件 &gt; 已安装</b> 中选中内建插件并启用（默认全部关闭）；
          需要社区插件时，先在 <b>插件 &gt; 第三方插件</b> 启用并添加可信 HTTPS 插件源，
          在<b>可用</b>中安装，再回到<b>已安装</b>启用。`
      }
    ],
    layoutTitle: '运行包目录结构',
    layoutCode: `Cabbird-runtime\\
  CabbirdLauncher.exe
  LICENSE
  NOTICE
  Cabbird\\
    Cabbird.Core.dll
    cabbird.ini
    plugin-repositories.json
    profiles\\
      cn\\unity-build-profiles.json
      global\\unity-build-profiles.json
      jp\\unity-build-profiles.json
    plugins\\<PluginName>\\
      plugin.dll
      manifest.json`,
    directoryNote: `Cabbird 不写注册表，也不往游戏目录写入代理 DLL；整包放在独立目录即可运行（也可将 <code>Cabbird\\</code> 放在游戏目录旁）。
      后续新版本可在启动器 <b>设置 &gt; 更新</b> 中检查并自动更新，更新会校验 SHA-256，保留
      <code>CabbirdLauncher.json</code>、<code>cabbird.ini</code>、<code>plugin-repositories.json</code>、
      <code>config\\</code>、<code>state\\</code> 与 <code>logs\\</code>。详见
      <a href="${links.installation}" target="_blank" rel="noreferrer">安装与部署</a>。`,
    buildTitle: '从源码构建（开发者）',
    buildCode: `.\\build.cmd`,
    buildNote: `需要 Windows x64、Visual Studio 2022 / 2026 C++ 工具链和 CMake 3.22+（VS 2026 需 CMake 4.1+）。
      <code>build.cmd</code> 产出运行包到 <code>.build\\windows-vs2022\\game-package\\</code>；
      <code>build.cmd package</code> 另外暂存 Tools 和 SDK，<code>build.cmd fixtures</code> 显式构建不依赖游戏的独立平台预览
      <code>cabbird-platform-preview.exe</code>。详见
      <a href="${links.building}" target="_blank" rel="noreferrer">从源码构建</a>。`
  },

  faq: {
    title: '常见问题',
    sub: `更多问题见<a href="${links.troubleshooting}" target="_blank" rel="noreferrer">故障排查与 FAQ</a>。`,
    items: [
      {
        q: '按 Insert 没反应？',
        a: `在启动器的 <b>设置 &gt; 启动设置</b> 中可修改主窗口快捷键，也可编辑 <code>cabbird.ini</code> 的
          <code>[Platform] ToggleKey</code>（Win32 虚拟键码，默认 <code>45</code> = <code>VK_INSERT</code>）。
          若之前用 <kbd>Delete</kbd> 隐藏过全部界面，再按一次 <kbd>Delete</kbd> 即可恢复；也请确认
          <code>Cabbird\\cabbird-runtime.log</code> 已生成并记录了附加信息。`
      },
      {
        q: '找不到「IL2CPP 导出」？',
        a: `<b>IL2CPP 导出</b>面向开发者，随运行包分发但默认隐藏。在游戏内 <b>设置 &gt; 高级</b>
          开启<b>开发者模式</b>后，它就会出现在插件列表与开发者诊断页中。`
      },
      {
        q: '「可用」里没有插件？',
        a: `运行包默认关闭第三方插件且不预置源。到 <b>插件 &gt; 第三方插件</b> 开启总开关、添加可信的 HTTPS
          <code>pluginmaster.json</code> 链接并应用，再回到<b>可用</b>刷新目录。`
      },
      {
        q: '插件加载失败或功能显示不可用？',
        a: `请确认插件目录包含合法的 <code>manifest.json</code>（schema v2）与 <code>plugin.dll</code>，且声明了所需
          capability。游戏更新后若 Profile 或元数据校验未匹配，对应功能会安全降级为 unavailable 而不是让游戏崩溃，
          可在 <b>诊断 &gt; 概览</b> 与 <b>诊断 &gt; 开发者 &gt; Unity 兼容性</b> 查看详细原因。`
      },
      {
        q: '启动器里的「启动并附加」点不动？',
        a: `请确认 <code>Cabbird\\Cabbird.Core.dll</code> 存在、当前所选区服（CN / Global / JP）的启动器目录与游戏目录均已正确选择，
          并且当前没有正在运行的游戏进程（<code>AzurPromilia.exe</code> / <code>AzurPromiliaJP.exe</code>，若游戏已在运行请先退出，进程列表会自动刷新）。启动器需以管理员权限运行。`
      },
      {
        q: '日志和插件设置存在哪里？',
        a: `宿主与插件运行日志位于 <code>Cabbird\\logs\\cabbird-runtime.jsonl</code> 与
          <code>Cabbird\\cabbird-runtime.log</code>，界面与渲染日志位于 <code>Cabbird\\cabbird-platform.log</code>。
          插件启用状态保存在 <code>Cabbird\\config\\plugin-enablement.json</code>（支持热加载），
          各插件独立配置在 <code>Cabbird\\config\\plugins\\&lt;插件 ID&gt;\\</code>，启动器配置在
          <code>CabbirdLauncher.json</code>。`
      },
      {
        q: '遇到异常或崩溃后怎么退回安全状态？',
        a: `无需立刻删除配置：启动器的<b>恢复</b>面板提供三项开关式恢复——<b>最小化 Core / UI</b>、
          <b>第三方插件已暂停</b>与<b>Profile 覆盖已暂停</b>，排查完成后逐项点击<b>恢复</b>即可。
          向社区反馈崩溃时，建议先在游戏内<b>诊断</b>页导出日志并脱敏。`
      },
      {
        q: '怎么更新或完整卸载 Cabbird？',
        a: `更新可直接在启动器 <b>设置 &gt; 更新</b> 中检查并安装（自动校验 SHA-256 并保留全部用户配置与日志），
          或解压新运行包并保留原 <code>Cabbird\\config\\</code>。卸载时只需删除解压出的运行包目录即可——Cabbird
          不写注册表，也不往游戏目录释放代理文件。`
      }
    ]
  },

  docs: {
    title: '文档',
    sub: '三套文档全部托管在主仓库，按角色选择入口。',
    cards: [
      {
        icon: '📘',
        title: '用户文档',
        text: '安装与部署、快速上手、内建与第三方插件、配置参考、故障排查与 FAQ。',
        url: links.userGuide
      },
      {
        icon: '🛠️',
        title: '开发者文档',
        text: '从源码构建、架构概览、插件开发、贡献流程与 ABI 约定。',
        url: links.developerGuide
      },
      {
        icon: '📑',
        title: 'API 参考',
        text: '纯 C ABI v1 完整契约：生命周期、服务表、Unity 与元数据服务、IPC、Manifest 与 capability。',
        url: links.apiReference
      }
    ],
    footnote: `仓库内另有
      <a href="${links.architecture}" target="_blank" rel="noreferrer">架构概览</a>、
      <a href="${links.webApi}" target="_blank" rel="noreferrer">本机网页 API</a>、
      <a href="${links.websocketApi}" target="_blank" rel="noreferrer">WebSocket 广播</a>、
      <a href="${links.tools}" target="_blank" rel="noreferrer">命令行与离线工具</a>
      以及四个 <a href="${links.examples}" target="_blank" rel="noreferrer">独立 SDK 示例</a>。`
  },

  risk: {
    summary: '⚠️ 免责声明与风险提示',
    p1: `Cabbird 是<strong>面向研究、诊断与插件开发</strong>的免费开源工具，并非游戏官方支持的产品。
      内存读写、hook、patch 与实体扫描会修改或读取其他进程的运行状态，可能导致游戏崩溃、数据损坏或账号封禁。
      日志、崩溃转储、Profile 数据与诊断包<strong>可能包含敏感信息</strong>，分享前请审查并脱敏。`,
    p2: `使用第三方工具可能违反所在地区的法律法规与游戏用户协议。
      <strong>请充分了解并自愿承担使用本工具可能带来的所有风险。</strong>`
  },

  footer: {
    project: '项目',
    docs: '文档',
    community: '社区',
    source: '源码仓库',
    releases: '发布页',
    license: '许可证',
    notice: 'NOTICE',
    userGuide: '用户文档',
    developerGuide: '开发者文档',
    apiReference: 'API 参考',
    discord: 'Discord',
    issues: '问题反馈',
    copyright: '© {year} CabbirdAP · 以 GNU Affero General Public License v3.0（{license}）分发.'
  }
}
