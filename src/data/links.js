/**
 * 与语言无关的链接常量（各语言共用同一批 URL），供各语言字典引用。
 * 所有链接默认指向 CabbirdAP/Cabbird 主仓库，路径以 docs/ 目录的当前结构为准。
 */

const REPO = 'https://github.com/CabbirdAP/Cabbird'
const BLOB = `${REPO}/blob/main`

export const links = {
  repo: REPO,
  releases: `${REPO}/releases/latest`,
  issues: `${REPO}/issues`,
  discord: 'https://discord.gg/tfeh8QQ9Vy',
  license: `${BLOB}/LICENSE`,
  notice: `${BLOB}/NOTICE`,
  docs: `${BLOB}/docs/README.md`,
  userGuide: `${BLOB}/docs/user-guide/README.md`,
  developerGuide: `${BLOB}/docs/developer-guide/README.md`,
  apiReference: `${BLOB}/docs/api-reference/README.md`,
  installation: `${BLOB}/docs/user-guide/installation.md`,
  quickstart: `${BLOB}/docs/user-guide/quickstart.md`,
  configuration: `${BLOB}/docs/user-guide/configuration.md`,
  repositoriesConfig: `${BLOB}/docs/user-guide/configuration.md#4-plugin-repositoriesjson`,
  builtinPlugins: `${BLOB}/docs/user-guide/built-in-plugins.md`,
  troubleshooting: `${BLOB}/docs/user-guide/troubleshooting.md`,
  architecture: `${BLOB}/docs/developer-guide/architecture.md`,
  building: `${BLOB}/docs/developer-guide/building.md`,
  pluginDevelopment: `${BLOB}/docs/developer-guide/plugin-development.md`,
  contributing: `${BLOB}/docs/developer-guide/contributing.md`,
  webApi: `${BLOB}/docs/api-reference/web.md`,
  websocketApi: `${BLOB}/docs/api-reference/websocket.md`,
  examples: `${BLOB}/examples/README.md`,
  tools: `${BLOB}/tools/README.md`,
  pluginMaster: 'https://raw.githubusercontent.com/CabbirdAP/Cabbird/main/pluginmaster.json',
  pluginTemplate: 'https://github.com/CabbirdAP/CabbirdPluginTemplate'
}

/** 下载渠道（URL 取自主仓库 include/cabbird/launcher/release_update.hpp，文案在各语言字典里） */
export const downloadChannels = [
  { key: 'github', href: links.releases },
  {
    key: 'quark',
    href: 'https://pan.quark.cn/s/2f550768bf62?pwd=Yegd',
    code: 'Yegd'
  },
  {
    key: 'baidu',
    href: 'https://pan.baidu.com/s/1TsfvjgpcgGa0neNu1DlwUQ?pwd=24kt',
    code: '24kt'
  }
]
