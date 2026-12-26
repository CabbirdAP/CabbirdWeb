/**
 * 简体中文文案（站点根目录 /）。
 * 与 en.js 保持完全相同的结构 —— 加字段时两边一起加，缺字段会直接渲染成空白。
 *
 * 内容以 CabbirdAP/Cabbird 的当前主仓库为准（README + docs/ + plugins/ + cmake/CabbirdBuiltinPlugins.cmake，2026-12 同步）：
 * 内建插件清单取自 CabbirdBuiltinPlugins.cmake 实际随包发布的 59 个插件（56 面向用户 + 3 开发者模式）、
 * 各插件 manifest.json、locales/zh-CN.json 与 docs/user-guide/built-in-plugins.md，
 * 安装、配置与排错措辞取自 docs/user-guide/{installation,quickstart,configuration,troubleshooting}.md。
 */

import { downloadChannels, links } from '../links.js'

const channelLabels = {
  github: { label: 'GitHub 下载', note: '官方发布页，含 runtime / sdk / tools' },
  quark: { label: '夸克网盘', note: '提取码 Yegd' },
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

  christmas: {
    toggleTitle: '切换圣诞装饰',
    toggleOn: '开启圣诞装饰',
    toggleOff: '关闭圣诞装饰'
  },

  spring: {
    toggleTitle: '切换春节装饰',
    toggleOn: '开启春节装饰',
    toggleOff: '关闭春节装饰'
  },

  nav: [
    { href: '#features', label: '特性' },
    { href: '#plugins', label: '内建插件' },
    { href: '#market', label: '第三方插件' },
    { href: '#install', label: '快速上手' },
    { href: '#faq', label: '常见问题' },
    { href: '#docs', label: '文档' }
  ],

  downloads,

  features: {
    title: '核心特性',
    sub: '面向 Unity 2022.3 / IL2CPP，从启动附加、游戏内管理到开放插件框架全链路打通。',
    items: [
      {
        icon: '🚀',
        title: '启动与附加',
        text: '解压运行包后打开启动器，支持 CN / Global / JP 三服客户端；默认直接启动游戏并自动附加 Core（也可改由官方启动器启动），支持附加后自动关闭启动器、实时刷新进程状态与内建 SHA-256 自动更新，不往游戏目录写入代理 DLL。'
      },
      {
        icon: '🪟',
        title: '游戏内管理界面',
        text: '按 Insert 管理插件、诊断与设置，按 Delete 隐藏或恢复窗口与普通叠加层（已启用的状态条与探索雷达小地图继续显示）；采用 DX11 Liquid Glass 材质，支持简中／繁中／英文、多套配色、背景图与主题贴纸布局，默认使用奶蛙（Naiwa）。'
      },
      {
        icon: '🔌',
        title: '实用内建插件',
        text: '{plugins} 个面向用户的内建插件随运行包提供，覆盖战斗合轴与伤害回放、奇波捕捉与全图刷图、探索雷达与自动解谜拾取、家园自动化与排班、装备助手与抽卡记录、姿态外观与相机工具、帧率与状态条，全部默认关闭、按需启用并自动保存设置。'
      },
      {
        icon: '🌐',
        title: '第三方插件管理',
        text: '新安装默认启用第三方插件目录并预置官方 Cabbird 插件源，也可在 插件 > 第三方插件 中添加可信 HTTPS 插件源，在游戏内浏览、安装和更新社区插件，支持停用、卸载与代次隔离热重载。'
      },
      {
        icon: '🧩',
        title: '开放插件框架',
        text: '提供面向 Unity / IL2CPP 的纯 C ABI v1 SDK 与独立插件模板仓库，插件无需依赖宿主源码或 C++ ABI；支持元数据与兼容资料校验，以及本机网页 API 与 WebSocket 广播服务。'
      },
      {
        icon: '🔍',
        title: '诊断与开发工具',
        text: '游戏内查看模块、服务图、Hook、IPC、内存工作区与插件性能预算，开发者模式下另提供 IL2CPP 导出、Lua 脚本与对象检查器；配套 cabbird-cli、cabbird-plugin 与离线主题布局编辑器。'
      }
    ]
  },

  pluginsSection: {
    title: '内建插件',
    sub: '随运行包提供，默认全部关闭。按分类浏览或输入关键词筛选，例如「奇波」「家园」「合轴」「相机」。',
    placeholder: '搜索内建插件（名称、功能或英文名）…',
    searchAria: '搜索内建插件',
    filterAria: '按分类筛选内建插件',
    empty: '没有匹配的内建插件，换个关键词或切换分类试试。',
    categories: {
      all: '全部',
      combat: '战斗与移动',
      kibo: '奇波与捕捉',
      explore: '探索与收集',
      home: '家园与日常',
      visual: '外观与相机',
      utility: '性能与界面',
      developer: '开发者模式'
    },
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
    /* ---------- 战斗与移动 ---------- */
    {
      group: 'user',
      category: 'combat',
      name: '多队伍智能合轴',
      text: '自动识别队伍与定弦，内建 9 套轮转方案并支持自适应破韧、源千代闪避取消与按副本敌人调整开场和循环输出。',
      tags: '合轴 自动战斗 连招 破韧 源千代 兰香子 轮转 chiyoteamauto adaptive team rotation'
    },
    {
      group: 'user',
      category: 'combat',
      name: '简化输出循环',
      text: '法兰塔普攻必接追击、源千代快速闪A三段与 0 弦自动星鸣技／补火、按角色可配的快速蓄力攻击，以及自动格挡或闪避。',
      tags: '输出 循环 法兰塔 源千代 蓄力 自动闪避 弹反 格挡 easyrotation rotation'
    },
    {
      group: 'user',
      category: 'combat',
      name: '战斗工具',
      text: '提供能量、隐身、捕捉冷却、脱战、怪物行为、无限冲刺与奇波擂台（对战 NPC）等常用战斗辅助控制。',
      tags: '战斗 能量 隐身 捕捉冷却 脱战 无限冲刺 奇波擂台 combattools combat'
    },
    {
      group: 'user',
      category: 'combat',
      name: '伤害回放',
      text: '实时显示角色与奇波 DPS 悬浮榜，自动记录战斗，支持战报总览、时间线、增益覆盖、养成快照、双场对比、游戏动态背景与 PNG/APNG 导出。',
      tags: '伤害 统计 dps 悬浮榜 战报 回放 时间线 导出 damagestats damage replay viewer'
    },
    {
      group: 'user',
      category: 'combat',
      name: 'Buff 管理',
      text: '按游戏配置区分人物与奇波原生 Buff，支持按名称与目标筛选、收藏、切人保留、查看剩余时间及单独停用。',
      tags: 'buff 增益 状态 收藏 切人保留 bufftools'
    },
    {
      group: 'user',
      category: 'combat',
      name: '倍攻',
      text: '通过游戏完整伤害流程重放本机玩家的普通伤害，可设置每次命中的总调用次数（1–1024），队友与怪物不受影响。',
      tags: '倍攻 伤害 重放 damagereplay damage multiplier'
    },
    {
      group: 'user',
      category: 'combat',
      name: '必定暴击',
      text: '在伤害计算后将受控玩家的暴击随机值重置为 0（需自身具备一定暴击率），怪物与队友不受影响。',
      tags: '暴击 必定暴击 伤害 crit alwayscrit'
    },
    {
      group: 'user',
      category: 'combat',
      name: '无敌模式',
      text: '通过插件管理页开关为当前受控英雄应用游戏原生无敌效果，无独立窗口，停用时自动还原。',
      tags: '无敌 免疫 保护 godmode'
    },
    {
      group: 'user',
      category: 'combat',
      name: '技能无冷却',
      text: '清除当前角色、奇波连携、骑乘技能与冲刺的冷却并补满充能，支持在插件窗口开关或配置快捷键。',
      tags: '技能 冷却 cd 充能 奇波 坐骑 冲刺 noskillcd cooldown'
    },
    {
      group: 'user',
      category: 'combat',
      name: '保留一滴血',
      text: '通过游戏自带血量锁将敌对怪物压在最后一点血，支持按 BOSS、稀有变体与普通奇波分类开关、刷新间隔与快捷键。',
      tags: '一滴血 锁血 不死 抓宠 变体 boss keeponehp keep one hp'
    },
    {
      group: 'user',
      category: 'combat',
      name: '玩家传送',
      text: '支持世界坐标、相对偏移、地图光标贴地、主线／支线追踪目标跨地图传送，以及自定义点位保存与 JSON/.tp 导入导出。',
      tags: '传送 坐标 光标 追踪目标 主线 支线 标记 跨地图 快捷键 playerteleport teleport'
    },
    {
      group: 'user',
      category: 'combat',
      name: '实体传送',
      text: '按类别、名称与距离筛选实体，将选中实体移到指定坐标，或将选中／最近实体带到玩家身边。',
      tags: '实体 传送 吸怪 坐标 entityteleport'
    },
    {
      group: 'user',
      category: 'combat',
      name: '移动速度',
      text: '按 0.1–20 倍调整角色奔跑、冲刺、地面坐骑与飞行坐骑移动和升降速度，保留普通跳跃曲线与全局时间。',
      tags: '移速 移动速度 加速 坐骑 飞行 movespeed speed'
    },
    {
      group: 'user',
      category: 'combat',
      name: '自由飞行',
      text: '按镜头方向 WASD 自由移动、Space 上升、Ctrl 下降与无输入悬停，默认开启穿墙并抑制位置回退，快捷键可自定义。',
      tags: '飞行 穿墙 移动 悬停 freeflight noclip'
    },

    /* ---------- 奇波与捕捉 ---------- */
    {
      group: 'user',
      category: 'kibo',
      name: '路线捕捉',
      text: '支持附近、全图、补图鉴与记录点四种捕捉模式，可按族／进化线／系别规划路线，配置捕捉与击杀名单、待机点及双图轮替。',
      tags: '奇波 捕捉 路线 图鉴 击杀 双图轮替 挖矿 routecapture kibo capture'
    },
    {
      group: 'user',
      category: 'kibo',
      name: '抓工作奇波',
      text: '按家园工种勾选目标奇波并自动规划路线捕捉，捕获后自动核对工种评分，可选放生未达标的普通个体。',
      tags: '工作奇波 工种 捕捉 路线 评分 打工 workkibo kibo'
    },
    {
      group: 'user',
      category: 'kibo',
      name: '首领巡回',
      text: '在两张大地图首领刷新点间按设定轮数巡回传送，自动捕捉勾选的闪光／异色／星彩首领并击杀其余首领。',
      tags: '首领 boss 巡回 捕捉 闪光 异色 星彩 bosskibo kibo'
    },
    {
      group: 'user',
      category: 'kibo',
      name: '全图灭绝计划',
      text: '两张大地图奇波刷新组巡回，通过 AOI 窗口清场普通奇波以高效刷出特殊奇波；特殊种与变体一律不杀，可选全图或蝴蝶／蝙蝠路线。',
      tags: '全图 灭绝 刷图 蝴蝶 蝙蝠 aoi 特殊奇波 globalextermination kibo'
    },
    {
      group: 'user',
      category: 'kibo',
      name: '稀有度扫描',
      text: '全地图扫描野生奇波并区分普通、异色、闪光与星彩等稀有度，支持分组巡回、去重与一键传送或按条件捕捉。',
      tags: '稀有度 扫描 异色 闪光 星彩 奇波 rarityscan kibo'
    },
    {
      group: 'user',
      category: 'kibo',
      name: '特殊奇波标记',
      text: '支持进图自动扫描或按 F9 手动扫描全图刷新区域，无视距离显示当前世界特殊奇波的原生引导图标与距离。',
      tags: '奇波 特殊奇波 标记 引导 扫描 f9 specialkibomarkers kibo'
    },
    {
      group: 'user',
      category: 'kibo',
      name: '奇波日报',
      text: '按本地时间 04:00 换日自动统计每日新获得的特殊奇波、普通奇波与孵蛋奇波，记录获取来源、稀有变体分类与工种评分详情。',
      tags: '奇波日报 日报 统计 孵蛋 闪光 异色 星彩 specialkibodaily kibo daily'
    },
    {
      group: 'user',
      category: 'kibo',
      name: '捕捉图鉴',
      text: '在大世界界面标记范围内图鉴尚未捕满 5 次的奇波物种，显示头像、已捕捉次数、距离与方向指引。',
      tags: '捕捉 图鉴 进度 标记 奇波 capturebook kibo'
    },
    {
      group: 'user',
      category: 'kibo',
      name: '野外奇波蛋',
      text: '标记当前地图已确认的野外奇波蛋并显示品质配色、蛋名与视野外箭头，支持按蛋种高级筛选、高稀有度预设与最近目标指引。',
      tags: '奇波蛋 野外 标记 筛选 品质 egghud wild egg hud kibo'
    },
    {
      group: 'user',
      category: 'kibo',
      name: '奇波蛋扫描',
      text: '按特殊前缀优先列出当前地图的现场实物、地图记录与远端缓存奇波蛋，支持手动挑选并单枚传送而不自动拾取。',
      tags: '奇波蛋 扫描 特殊蛋 传送 kiboeggscanner kibo egg'
    },
    {
      group: 'user',
      category: 'kibo',
      name: '奇波技能图鉴自动机',
      text: '读取图鉴主动技能任务与小屋闲置奇波，自动编排 3 槽工作流并通过日常委托或日渡尘影循环施放技能直至完成 50 次任务。',
      tags: '奇波 技能 图鉴 自动 委托 日渡尘影 kiboskillauto kibo'
    },
    {
      group: 'user',
      category: 'kibo',
      name: '奇波放生',
      text: '按总评档位、星彩与规则筛选仓库奇波，支持硬保护、批量锁定／解锁与二次确认放生，并导出包裹、家园与奇波数据。',
      tags: '奇波 放生 锁定 解锁 仓库 导出 星彩 kiborelease kibo'
    },
    {
      group: 'user',
      category: 'kibo',
      name: '奇波小屋整理',
      text: '按来源小屋、元素、物种、种族、阶段、工种与等级筛选仓库奇波，预览搬运规划后按设定间隔逐只迁入目标小屋。',
      tags: '奇波 小屋 整理 搬运 仓库 kiboorganize kibo'
    },
    {
      group: 'user',
      category: 'kibo',
      name: '试用奇波',
      text: '读取游戏实时奇波、特征与因子表，在本地生成自定义属性、因子、皮肤与预设的试用奇波并支持编队与骑乘。',
      tags: '试用 奇波 因子 皮肤 编队 骑乘 trialkibo kibo'
    },

    /* ---------- 探索与收集 ---------- */
    {
      group: 'user',
      category: 'explore',
      name: '探索工具',
      text: '查看十一类官方探索进度与明细，支持小地图最近目标指引、传送点解锁、按分类自动探索领奖、双图轮替与多组采集巡回。',
      tags: '探索 进度 传送点 自动探索 采集 巡回 双图轮替 explorationtools explore'
    },
    {
      group: 'user',
      category: 'explore',
      name: '探索雷达',
      text: '在小地图与游戏大地图同步叠加宝箱、解谜、奇波蛋、首领与关注奇波物种标记，支持栖息地查看、本地快照与 .capture 录像回放。',
      tags: '雷达 小地图 大地图 探索 追踪 栖息地 回放 radar minimap'
    },
    {
      group: 'user',
      category: 'explore',
      name: '地图标记',
      text: '读取大地图原生探索点、奇波蛋与每日宝箱节点列表，按类别筛选并支持逐个传送与顺序交互拾取。',
      tags: '地图 标记 宝箱 奇波蛋 探索点 传送 mapmarkers markers'
    },
    {
      group: 'user',
      category: 'explore',
      name: '实体透视',
      text: '基于游戏线程快照绘制实体方框、名称、距离、血量、韧性与闪光标识，附带世界地图标记、分类距离筛选与样式自定义。',
      tags: '透视 esp 实体 方框 血量 韧性 雷达 entityoverlay'
    },
    {
      group: 'user',
      category: 'explore',
      name: '收集物',
      text: '扫描当前大地图宝箱与官方采集目录目标，按分类筛选后逐个传送并执行原生收集交互，以服务器奖励回包确认领取。',
      tags: '收集物 宝箱 采集 自动 传送 collectibles'
    },
    {
      group: 'user',
      category: 'explore',
      name: '自动解谜',
      text: '扩展附近谜题加载范围（最远 200 米），原生完成触发器、火坛、转盘、兜底、推箱子与拼图，支持玩法结算领奖与附近修理确认。',
      tags: '解谜 自动 火坛 转盘 推箱子 拼图 玩法 autopuzzle puzzle'
    },
    {
      group: 'user',
      category: 'explore',
      name: '自动拾取',
      text: '按 1–200 米距离与交互／物品白名单筛选附近已加载目标，自动触发宝箱、采集物、砍伐采矿、星轴、书本与留声等原生交互。',
      tags: '自动 拾取 宝箱 采集 砍伐 采矿 星轴 书本 autoloot pickup'
    },

    /* ---------- 家园与日常 ---------- */
    {
      group: 'user',
      category: 'home',
      name: '家园自动化',
      text: '自动浇水、收获、按数量固定补种与补入种子仓库、牧场收取、静默领奖、石磨加工、工坊孵蛋烹饪制作、货物出售与奇波一键抚摸。',
      tags: '家园 自动化 浇水 收获 补种 种子仓库 牧场 石磨 孵蛋 烹饪 抚摸 homeautomation home'
    },
    {
      group: 'user',
      category: 'home',
      name: '家园奇波排班',
      text: '扫描家园设施岗位与仓库奇波，支持全岗位／精简常驻模式与效率／返还优先策略，一键执行推荐派驻或清空在岗奇波。',
      tags: '家园 排班 派驻 岗位 效率 返还 homekiboplanner planner home'
    },
    {
      group: 'user',
      category: 'home',
      name: '奇波家园',
      text: '导出背包、种子、建筑与仓库奇波资料为 JSON，并支持按规则筛选、二次确认分批原生放生奇波。',
      tags: '家园 背包 种子 导出 放生 homeinventory home'
    },
    {
      group: 'user',
      category: 'home',
      name: '自动购买',
      text: '支持家园、闪亮奇珍与尤尼 NPC 商店勾选商品自动购买，按库存与自定义货币保留额逐项下单，并可开启上线后自动购买。',
      tags: '商店 自动购买 家园商店 闪亮奇珍 尤尼 autoshop shop'
    },
    {
      group: 'user',
      category: 'home',
      name: '装备助手',
      text: '按规则批量锁定、熔炼饰品与分解灵子并保护高价值物品，支持绿装批量强化、存钱罐熔炼及随身做绿装一键／后台自动防溢出。',
      tags: '装备 饰品 灵子 锁定 熔炼 分解 强化 绿装 防溢出 equiphelper equip'
    },
    {
      group: 'user',
      category: 'home',
      name: '抽卡记录',
      text: '无需打开抽卡页即可按卡池统计保底、已垫抽数、SSR 出率与歪卡，支持逐页同步、日常抽卡自动补记及 JSON/CSV 导出。',
      tags: '抽卡 记录 保底 ssr 歪卡 导出 gachatracker gacha'
    },
    {
      group: 'user',
      category: 'home',
      name: '剧情工具',
      text: '解锁跳过、自动跳过与 1–9 倍速剧情、自动选选项／关教学／过引导、批量接取支线、任务推进与物件救援，以及一键领取已达标奖励。',
      tags: '剧情 跳过 倍速 对话 教学 支线 任务 领奖 storytools story'
    },
    {
      group: 'user',
      category: 'home',
      name: '世界工具',
      text: '集成自动钓鱼、时间与天气控制、战斗镜头／伤害数字／迷雾与轮廓开关、星脉恢复以及常用随身界面快捷入口。',
      tags: '世界 钓鱼 时间 天气 星脉 迷雾 随身界面 worldtools world'
    },

    /* ---------- 外观与相机 ---------- */
    {
      group: 'user',
      category: 'visual',
      name: '更好的动作',
      text: '可视化 3D 骨骼姿态编辑，支持骨骼拖拽、双骨 IK、对称镜像、环绕预览相机、姿态导入导出，以及 MMD 动作、表情、镜头与音乐播放。',
      tags: '动作 姿态 骨骼 ik mmd 拍照 betterpose pose'
    },
    {
      group: 'user',
      category: 'visual',
      name: '相机工具',
      text: '调整主相机额外视距与 FOV，提供自由相机与场景跟随加载，开发者模式下支持快捷键传送到相机位置。',
      tags: '相机 视距 fov 自由相机 传送 cameratools camera'
    },
    {
      group: 'user',
      category: 'visual',
      name: '第一人称视角',
      text: '按角色双眼关节自动定位第一人称视点，保留鼠标转向，支持手动眼高、前后偏移、FOV 调节与自身模型显隐控制。',
      tags: '第一人称 视角 相机 fov 眼高 firstperson camera'
    },
    {
      group: 'user',
      category: 'visual',
      name: '反虚化',
      text: '镜头贴近或掠过角色时将相机、坐骑与 NPC 淡出阈值归零，步行与骑乘时角色模型均保持清晰可见。',
      tags: '反虚化 相机 镜头 模型 坐骑 nocamerafade fade'
    },
    {
      group: 'user',
      category: 'visual',
      name: '角色模型放大',
      text: '按滑块、精确倍率或方向键无上限缩放受控角色模型，支持相机等比后退保持屏幕大小，拍照模式与大世界各自独立还原。',
      tags: '角色 模型 放大 缩小 缩放 相机跟随 characterscale scale'
    },
    {
      group: 'user',
      category: 'visual',
      name: '角色模型替换',
      text: '按分类筛选并使用游戏内已有的角色、奇波或 NPC 模型本地替换目标角色外观，仅在本机画面显示。',
      tags: '模型 替换 外观 角色 奇波 npc modelswap swap'
    },
    {
      group: 'user',
      category: 'visual',
      name: '特殊外观&不透明度',
      text: '确认拥有后外穿专属宿舍造型，支持衣物惯性与贴合校正，特定造型与已装备商城外观支持分部位实时不透明度与显示控制。',
      tags: '宿舍 服装 外观 不透明度 商城 specialdormoutfit special appearance opacity'
    },
    {
      group: 'user',
      category: 'visual',
      name: '部件显隐编辑',
      text: '通用角色配件显隐编辑：按骨骼权重自动分组或细分全部部件，支持头／上／下身筛选、一键重置，并按角色装扮自动保存。',
      tags: '部件 显隐 配件 隐藏 服装 外观 partshide parts hide'
    },

    /* ---------- 性能与界面 ---------- */
    {
      group: 'user',
      category: 'utility',
      name: '状态条',
      text: '液态玻璃状态条，显示帧率、1% Low、时间与 CPU／GPU／内存指标，支持六个屏幕位置、间距与独立显示开关。',
      tags: '状态条 帧率 fps cpu gpu 内存 监控 statusbar'
    },
    {
      group: 'user',
      category: 'utility',
      name: '帧率解锁',
      text: '设置前台目标帧率（0–1000，0 为不限帧）并关闭垂直同步，支持游戏失焦或最小化时自动后台限帧，切回后恢复原设置。',
      tags: '帧率 解锁 后台限帧 垂直同步 fps vsync fpsunlock'
    },
    {
      group: 'user',
      category: 'utility',
      name: '全局速度',
      text: '通过 UnityEngine.Time.timeScale 缩放全局时间速度（0.1–20 倍），影响动画、移动、技能与界面计时，停用时恢复原值。',
      tags: '全局速度 时间 倍速 加速 timescale globalspeed'
    },
    {
      group: 'user',
      category: 'utility',
      name: '后台静音',
      text: '游戏窗口不在前台时自动静音本进程音频会话，回到前台或停用插件时自动恢复，不修改游戏内音量设置。',
      tags: '静音 后台 声音 音频 backgroundmute mute audio'
    },
    {
      group: 'user',
      category: 'utility',
      name: '自定义 UID',
      text: '替换客户端本地界面水印显示的 UID 文本，支持隐藏前缀，不修改账号或网络数据。',
      tags: 'uid 水印 界面 自定义 fakeuid'
    },

    /* ---------- 开发者模式 ---------- */
    {
      group: 'developer',
      category: 'developer',
      name: 'IL2CPP 导出',
      text: '按需导出实时 IL2CPP 类型字段（支持类名子串过滤）、方法、属性、接口、明文 metadata 与活动资源／Lua 清单，仅在开发者模式下显示。',
      tags: 'il2cpp dump 导出 类过滤 元数据 lua 清单 unitydump developer'
    },
    {
      group: 'developer',
      category: 'developer',
      name: 'Lua 脚本',
      text: '从插件状态目录读取本地 Lua 脚本并在游戏 Lua 虚拟机中按需执行，实时展示返回值与错误，仅在开发者模式下显示。',
      tags: 'lua 控制台 脚本 调试 vm luaconsole console developer'
    },
    {
      group: 'developer',
      category: 'developer',
      name: '对象检查器',
      text: '检查 Unity 场景层级、IL2CPP 对象字段／属性／方法，支持 3D 模型与 UI 点选及交互式 3D 变换坐标轴，仅在开发者模式下显示。',
      tags: '对象 检查器 场景 层级 3d gizmo il2cpp ui objectinspector inspector developer'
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
    footnote: `新安装默认启用第三方插件目录，并预置官方
      <a href="${links.pluginMaster}" target="_blank" rel="noreferrer">Cabbird 插件源</a>（包含可安装的插件模板示例）。
      在 <b>插件 &gt; 第三方插件</b> 中可添加、停用或移除可信 HTTPS 插件源，配置保存在
      <code>Cabbird\\plugin-repositories.json</code>；升级保留已有配置，旧安装可手动启用并添加上述直链。
      新装插件默认保持关闭；卸载只删除插件包，<code>Cabbird\\config\\plugins\\&lt;插件 ID&gt;</code> 中的设置与数据会保留。详见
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
        title: '选择区服并确认游戏目录',
        html: `打开启动器的<b>启动</b>页，在顶部切换 <b>CN / Global / JP</b>（每服路径分别保存），
          确认<b>游戏目录</b>指向直接包含 <code>AzurPromilia.exe</code>（日服为 <code>AzurPromiliaJP.exe</code>）的文件夹。
          <b>直接启动游戏</b>默认开启；如需通过官方启动器更新或启动，关闭该项并确认<b>启动器目录</b>
          （国服／国际服为 <code>launcher.exe</code>，日服为 <code>AZUPRO_JP_Gamelauncher.exe</code>）。`
      },
      {
        title: '启动并自动附加 Core',
        html: `确认游戏已退出，点击<b>启动并附加</b>（日服尚未下载完成时按钮显示<b>打开日服启动器</b>，安装完成后刷新即可）。
          默认直接启动游戏并自动加载 <code>Cabbird.Core.dll</code>（关闭直接启动时则会启动官方启动器等待新进程），
          支持注入成功后自动关闭启动器，进程状态自动刷新。`
      },
      {
        title: '进入游戏并确认使用须知',
        html: `每次启动 Cabbird 都会自动弹出<b>使用须知</b>（首次需向下滚动阅读正文，之后在底部完成三选一确认并点击「同意并继续」解锁界面，不可跳过）。
          之后按 <kbd>Insert</kbd> 开关主界面，按 <kbd>Delete</kbd> 隐藏或恢复 Cabbird 窗口与普通叠加层，已启用的插件继续运行，状态条与探索雷达小地图等继续显示。`
      },
      {
        title: '按需启用内建插件或浏览社区插件',
        html: `在 <b>插件 &gt; 已安装</b> 中选中内建插件并启用（默认全部关闭，设置自动保存）；
          新安装默认已启用第三方插件目录并预置官方源，可直接到<b>可用</b>浏览安装，或在 <b>插件 &gt; 第三方插件</b> 添加更多可信 HTTPS 源。`
      }
    ],
    layoutTitle: '运行包目录结构',
    layoutCode: `Cabbird-runtime\\
  CabbirdLauncher.exe
  LICENSE
  NOTICE
  third_party\\licenses\\
  Cabbird\\
    Cabbird.Core.dll
    cabbird.ini
    plugin-repositories.json
    config\\themes\\
    locales\\host\\{en-US,zh-CN,zh-TW}.json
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
      自定义主题布局、<code>config\\</code>、<code>state\\</code> 与 <code>logs\\</code>。详见
      <a href="${links.installation}" target="_blank" rel="noreferrer">安装与部署</a>。`,
    buildTitle: '从源码构建（开发者）',
    buildCode: `.\\build.cmd`,
    buildNote: `需要 Windows x64、Visual Studio 2022 / 2026 C++ 工具链和 CMake 3.22+（VS 2026 需 CMake 4.1+）。
      <code>build.cmd</code> 自动匹配工具链并产出运行包到 <code>.build\\windows-vs2022\\game-package\\</code>（或 <code>windows-vs2026</code>）；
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
        a: `请先确认游戏内的<b>使用须知</b>已完成勾选并点击「同意并继续」（确认前快捷键无法跳过或隐藏须知）。
          主窗口快捷键可在启动器 <b>设置 &gt; 启动设置</b> 修改，或编辑 <code>cabbird.ini</code> 的
          <code>[Platform] ToggleKey</code>（Win32 虚拟键码，默认 <code>45</code> = <code>VK_INSERT</code>）。
          若用 <kbd>Delete</kbd> 隐藏过界面，再按一次恢复；也请确认 <code>Cabbird\\cabbird-runtime.log</code> 已生成。`
      },
      {
        q: '找不到「IL2CPP 导出」「Lua 脚本」或「对象检查器」？',
        a: `这三个插件面向开发者，随运行包分发但默认隐藏。在游戏内 <b>设置 &gt; 高级</b>
          开启<b>开发者模式</b>后，它们就会出现在插件列表与开发者诊断页中。`
      },
      {
        q: '「可用」里没有插件？',
        a: `新安装默认启用第三方插件目录并预置官方 <code>pluginmaster.json</code> 源，升级会保留旧配置。
          若从旧版升级或列表为空，到 <b>插件 &gt; 第三方插件</b> 检查总开关、源开关与 HTTPS 直链地址并应用，再回到<b>可用</b>刷新目录。`
      },
      {
        q: '插件加载失败或功能显示不可用？',
        a: `请确认插件目录包含合法的 <code>manifest.json</code>（schema v2）与 <code>plugin.dll</code>，且声明了所需
          capability。游戏更新后若 Profile 或元数据校验未匹配，对应功能会安全降级为 unavailable 而不是让游戏崩溃，
          可在 <b>诊断 &gt; 概览</b> 与 <b>诊断 &gt; 开发者 &gt; Unity 兼容性</b> 查看详细原因。`
      },
      {
        q: '启动器里的「启动并附加」点不动？',
        a: `请确认 <code>Cabbird\\Cabbird.Core.dll</code> 存在、当前所选区服（CN / Global / JP）的<b>游戏目录</b>已正确选择
          （关闭「直接启动游戏」时还需确认<b>启动器目录</b>），并且当前没有正在运行的游戏进程（<code>AzurPromilia.exe</code> /
          <code>AzurPromiliaJP.exe</code>，若已在运行请先退出，进程列表会自动刷新）。启动器需以管理员权限运行。`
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
        a: `更新可直接在启动器 <b>设置 &gt; 更新</b> 中检查并安装（自动校验 SHA-256 并保留全部用户配置、主题与日志），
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
      <a href="${links.tools}" target="_blank" rel="noreferrer">命令行与离线工具</a>、
      四个 <a href="${links.examples}" target="_blank" rel="noreferrer">独立 SDK 示例</a>
      以及独立插件模板 <a href="${links.pluginTemplate}" target="_blank" rel="noreferrer">CabbirdPluginTemplate</a>。`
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
