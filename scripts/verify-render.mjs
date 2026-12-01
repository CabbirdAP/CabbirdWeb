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
      '没有大厂的命，得了大厂的病。',
      '致xxx公司',
      '内建插件',
      '22 个面向用户的内建插件',
      '面向用户',
      '开发者模式',
      '玩家坐标',
      '状态条',
      '实体透视',
      '玩家传送',
      '全局速度',
      '帧率解锁',
      '自由飞行',
      '必定暴击',
      '特殊奇波标记',
      '收集物',
      '自动解谜',
      '自动拾取',
      '更好的动作',
      '相机工具',
      '技能无冷却',
      'IL2CPP 导出',
      'CabbirdLauncher.exe',
      'AzurPromilia.exe',
      'AzurPromiliaJP.exe',
      '首次使用须知',
      'cabbird-runtime.jsonl',
      '第三方插件安全提示',
      'CabbirdAP'
    ],
    '中文首页'
  )
  const cards = (home.match(/class="plugin"/g) ?? []).length
  if (cards !== 23) {
    console.error(`✗ 内建插件卡片数 ${cards} ≠ 23`)
    ok = false
  } else {
    console.log('✓ 内建插件卡片 23 张（22 面向用户 + 1 开发者模式）')
  }
  ok &&= absent(home, ['Anomaly', 'HTGame.exe', 'dwmapi.dll', '异环', '爱发电', 'Ko-fi'], '中文首页无残留文案')
} else {
  ok &&= expect(
    home,
    [
      'Azur Promilia',
      'No big-tech fate, yet caught the big-tech disease.',
      'To xxx Corp.',
      'Built-in plugins',
      '22 player-facing built-in plugins',
      'For players',
      'Developer mode',
      'Player Coordinates',
      'Status Bar',
      'Entity Overlay',
      'Player Teleport',
      'Global Speed',
      'FPS Unlock',
      'Free Flight',
      'Always Crit',
      'Special Kibo Markers',
      'Collectibles',
      'Auto Puzzle',
      'Auto Loot',
      'Better Pose',
      'Camera Tools',
      'No Skill Cooldown',
      'IL2CPP Dump',
      'CabbirdLauncher.exe',
      'AzurPromilia.exe',
      'AzurPromiliaJP.exe',
      'Before You Start',
      'cabbird-runtime.jsonl',
      'Third-party plugin safety',
      'CabbirdAP'
    ],
    '英文首页'
  )
  const cards = (home.match(/class="plugin"/g) ?? []).length
  if (cards !== 23) {
    console.error(`✗ 内建插件卡片数 ${cards} ≠ 23`)
    ok = false
  } else {
    console.log('✓ 内建插件卡片 23 张（22 player-facing + 1 developer）')
  }
  ok &&= absent(home, ['Anomaly', 'HTGame.exe', 'dwmapi.dll', 'Neverness', 'Afdian', 'Ko-fi'], '英文首页无残留文案')
}

await server.close()
process.exit(ok ? 0 : 1)
