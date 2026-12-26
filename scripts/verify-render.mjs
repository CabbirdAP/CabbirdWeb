/**
 * 渲染校验：用 Vite 的 SSR 管线把首页真正渲染一遍，
 * 检查同步后的文案是否出现在输出里、内建插件卡片是否两个分组都在。
 *
 *   node scripts/verify-render.mjs zh
 *   node scripts/verify-render.mjs en
 */

const locale = (process.argv[2] || 'zh').toLowerCase()

/* ---- 只桩 navigator：i18n.js 在没有 document 时按浏览器语言解析，
       正好用来分别渲染中英两套文案（真插一个假 document 会干扰 Vue runtime-dom） ---- */

/** Node 20+ 自带只读的 globalThis.navigator，必须用 defineProperty 覆盖 */
Object.defineProperty(globalThis, 'navigator', {
  configurable: true,
  writable: true,
  value: {
    languages: locale === 'zh' ? ['zh-CN', 'zh'] : ['en-US', 'en'],
    language: locale === 'zh' ? 'zh-CN' : 'en-US'
  }
})

const { createServer } = await import('vite')
const { createSSRApp } = await import('vue')
const { renderToString } = await import('vue/server-renderer')

const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error'
})

const renderPage = async (path) => {
  const mod = await server.ssrLoadModule(path)
  const app = createSSRApp(mod.default)
  return renderToString(app)
}

const expect = (html, needles, label) => {
  const missing = needles.filter((needle) => !html.includes(needle))
  if (missing.length) {
    console.error(`✗ ${label} 缺少内容：`)
    for (const needle of missing) console.error(`  - ${needle}`)
    return false
  }
  console.log(`✓ ${label}`)
  return true
}

const absent = (html, needles, label) => {
  const hits = needles.filter((needle) => html.includes(needle))
  if (hits.length) {
    console.error(`✗ ${label} 仍包含不应出现的文案：`)
    for (const hit of hits) console.error(`  - ${hit}`)
    return false
  }
  console.log(`✓ ${label}`)
  return true
}

let ok = true
const home = await renderPage('/src/App.vue')

if (locale === 'zh') {
  ok &&= expect(
    home,
    [
      'grad">菜鸡',
      '蓝色星原: 旅谣',
      '内建插件',
      '56 个面向用户的内建插件',
      '面向用户',
      '开发者模式',
      '奶蛙（Naiwa）',
      '直接启动游戏',
      '多队伍智能合轴',
      '简化输出循环',
      '伤害回放',
      '战斗工具',
      '路线捕捉',
      '全图灭绝计划',
      '奇波日报',
      '探索雷达',
      '探索工具',
      '家园自动化',
      '家园奇波排班',
      '装备助手',
      '抽卡记录',
      '更好的动作',
      '第一人称视角',
      '特殊外观&amp;不透明度',
      '部件显隐编辑',
      '状态条',
      '帧率解锁',
      'IL2CPP 导出',
      'Lua 脚本',
      '对象检查器',
      'CabbirdLauncher.exe',
      'AzurPromilia.exe',
      'AzurPromiliaJP.exe',
      '使用须知',
      'cabbird-runtime.jsonl',
      '第三方插件安全提示',
      'CabbirdAP'
    ],
    '中文首页'
  )
  const cards = (home.match(/class="plugin"/g) ?? []).length
  if (cards !== 59) {
    console.error(`✗ 内建插件卡片数 ${cards} ≠ 59`)
    ok = false
  } else {
    console.log('✓ 内建插件卡片 59 张（56 面向用户 + 3 开发者模式）')
  }
  ok &&= absent(home, ['Anomaly', 'HTGame.exe', 'dwmapi.dll', '异环', '爱发电', 'Ko-fi', '没有大厂的命', 'hero-quote', 'horror-stage', '玩家坐标'], '中文首页无残留文案')
} else {
  ok &&= expect(
    home,
    [
      'Azur Promilia',
      'Built-in plugins',
      '56 player-facing built-in plugins',
      'For players',
      'Developer mode',
      'Naiwa',
      'Launch game directly',
      'Adaptive Team Rotation',
      'Easy Rotation',
      'Damage Replay Viewer',
      'Combat Tools',
      'RouteCapture',
      'Global Extermination',
      'Kibo Daily',
      'Radar',
      'Exploration Tools',
      'Home Automation',
      'Home Kibo Planner',
      'Equip Helper',
      'Gacha Tracker',
      'Better Pose',
      'First Person',
      'Special Appearance &amp; Opacity',
      'Parts Hide',
      'Status Bar',
      'FPS Unlock',
      'IL2CPP Dump',
      'Lua Console',
      'Object Inspector',
      'CabbirdLauncher.exe',
      'AzurPromilia.exe',
      'AzurPromiliaJP.exe',
      'Accept and continue',
      'cabbird-runtime.jsonl',
      'Third-party plugin safety',
      'CabbirdAP'
    ],
    '英文首页'
  )
  const cards = (home.match(/class="plugin"/g) ?? []).length
  if (cards !== 59) {
    console.error(`✗ 内建插件卡片数 ${cards} ≠ 59`)
    ok = false
  } else {
    console.log('✓ 内建插件卡片 59 张（56 player-facing + 3 developer）')
  }
  ok &&= absent(home, ['Anomaly', 'HTGame.exe', 'dwmapi.dll', 'Neverness', 'Afdian', 'Ko-fi', 'No big-tech fate', 'hero-quote', 'horror-stage', 'Player Coordinates'], '英文首页无残留文案')
}

await server.close()
process.exit(ok ? 0 : 1)
