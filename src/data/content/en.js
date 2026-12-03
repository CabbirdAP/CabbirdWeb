/**
 * English copy (/en/). Structure mirrors zh-CN.js — keep both in sync field by field.
 *
 * Content follows the current CabbirdAP/Cabbird docs (README + docs/ + plugins/, synced 2026-12):
 * built-in plugin names come from each plugin package manifest.json and docs/user-guide/built-in-plugins.md,
 * wording for install/config/troubleshooting from docs/user-guide/ and locales/host/en-US.json.
 */

import { downloadChannels, links } from '../links.js'

const channelLabels = {
  github: {
    label: 'Download on GitHub',
    note: 'Official release page with runtime / sdk / tools'
  },
  quark: { label: 'Quark Drive', note: 'code G4SC' },
  baidu: { label: 'Baidu Drive', note: 'code 24kt' }
}

const downloads = downloadChannels.map((channel) => ({ ...channel, ...channelLabels[channel.key] }))

const channelLinks = downloads
  .map((item) => `<a href="${item.href}" target="_blank" rel="noreferrer">${item.label}</a>`)
  .join(', ')

export default {
  locale: 'en',
  htmlLang: 'en',
  switchLabel: '中文',
  switchTitle: 'Switch to the Chinese site',

  meta: {
    name: 'Cabbird',
    cnName: '',
    tagline: 'A stable, flexible and open plugin platform for Azur Promilia',
    shoutout: {
      quote: 'No big-tech fate, yet caught the big-tech disease.'
    },
    license: 'AGPL-3.0-only'
  },

  ui: {
    skip: 'Skip to main content',
    navAria: 'Main navigation',
    themeTitle: 'Toggle theme',
    themeToDark: 'Switch to the dark theme',
    themeToLight: 'Switch to the light theme',
    /** Header Discord button label and tooltip */
    discordLabel: 'Discord',
    discordTitle: 'Join the Cabbird Discord community'
  },

  nav: [
    { href: '#kibo', label: 'Kibo' },
    { href: '#features', label: 'Features' },
    { href: '#plugins', label: 'Built-in plugins' },
    { href: '#market', label: 'Community plugins' },
    { href: '#install', label: 'Quick start' },
    { href: '#faq', label: 'FAQ' },
    { href: '#docs', label: 'Docs' }
  ],

  downloads,

  kibo: {
    title: 'Kibo',
    sub: 'Looking for an all-in-one, ready-to-use toolkit? Kibo bundles combat, movement, ESP & radar, auto pickup, puzzle solving, story tools, home farming, auto fishing, and local skin/hero trials into one unified menu — and supports one-click dual injection alongside Cabbird.',
    highlights: [
      'All-in-one · Ready out of the box',
      'Combat / Exploration / Pickup / Puzzles / Home / Skins',
      'Dual-injection compatible with Cabbird'
    ],
    primaryLabel: 'Download Kibo',
    secondaryLabel: 'View on GitHub'
  },

  features: {
    title: 'Core features',
    sub: 'Built for Unity 2022.3 / IL2CPP — launch and attach, manage in game, and extend through an open plugin SDK.',
    items: [
      {
        icon: '🚀',
        title: 'Launch and attach',
        text: 'Extract the runtime package and open the launcher — supporting CN, Global and Japan clients — to launch via the official launcher and attach Core automatically, with live process refresh, no proxy DLLs in the game folder, and built-in update checks.'
      },
      {
        icon: '🪟',
        title: 'In-game management UI',
        text: 'Press Insert to manage plugins, diagnostics and settings, and Delete to hide or restore every overlay; built with DX11 Liquid Glass, Chinese and English locales, multiple palettes and custom backgrounds, defaulting to Paper.'
      },
      {
        icon: '🔌',
        title: 'Practical built-in plugins',
        text: 'The runtime ships {plugins} player-facing built-in plugins covering coordinates, status bar, entity overlay, teleport, move speed, FPS unlock and global speed, story tools, free flight, damage multiplier, god mode and always crit, collectibles and special Kibo markers, auto puzzle, auto loot, pose editing and camera tools — all disabled by default and enabled on demand.'
      },
      {
        icon: '🌐',
        title: 'Third-party plugin management',
        text: 'Enable and add trusted HTTPS plugin sources under Plugins > Third-party plugins to browse, install and update community plugins in game, with disabling, uninstalling and generation-scoped hot reload.'
      },
      {
        icon: '🧩',
        title: 'Open plugin framework',
        text: 'A pure C ABI v1 SDK designed for Unity / IL2CPP so plugin projects need neither host source nor the C++ ABI, with metadata and compatibility profile verification plus local Web API and WebSocket broadcast services.'
      },
      {
        icon: '🔍',
        title: 'Diagnostics and developer tools',
        text: 'Inspect modules, the service graph, the memory workspace and plugin performance budgets in game, alongside cabbird-cli for command-line diagnostics, cabbird-plugin for offline validation and packaging, and an offline theme layout editor.'
      }
    ]
  },

  pluginsSection: {
    title: 'Built-in plugins',
    sub: 'Shipped with the runtime package and disabled by default. Filter by keyword, for example "teleport", "camera", or "auto".',
    placeholder: 'Search built-in plugins…',
    searchAria: 'Search built-in plugins',
    empty: 'No built-in plugin matches that keyword.',
    groups: {
      user: 'For players',
      developer: 'Developer mode'
    },
    groupNotes: {
      user: 'Ships with the release runtime package; enable on demand under Plugins > Installed, with settings saved automatically.',
      developer: 'Visible only after enabling Developer mode under Settings > Advanced in game.'
    }
  },

  plugins: [
    {
      group: 'user',
      name: 'Player Coordinates',
      text: "Displays the controlled player's world coordinates and bounds center, with continuous refresh or manual read.",
      tags: 'coordinates position playercoords'
    },
    {
      group: 'user',
      name: 'Status Bar',
      text: 'Glass status bar showing FPS, 1% low, clock, memory load, and CPU/GPU load, clocks, power and temperature across six screen positions with per-item toggles.',
      tags: 'status bar fps cpu gpu memory monitor statusbar'
    },
    {
      group: 'user',
      name: 'Entity Overlay',
      text: 'Draws entity bounding boxes and labels from Game-domain snapshots, with category and distance filters plus customizable colors and styles.',
      tags: 'esp overlay entity bounds labels entityoverlay'
    },
    {
      group: 'user',
      name: 'Player Teleport',
      text: 'Teleports the controlled player or listed role entities to target coordinates, with relative offsets, rotation, manual map marks, and cross-map tracked main/side quest teleport.',
      tags: 'teleport coordinates tracked target quest mark cross-map hotkey playerteleport'
    },
    {
      group: 'user',
      name: 'Entity Teleport',
      text: 'Filters entities by category, name and distance, moves the selected entity to target coordinates, or brings selected or nearest entities to the player.',
      tags: 'entity teleport bring coordinates entityteleport'
    },
    {
      group: 'user',
      name: 'FakeUID',
      text: 'Customizes the local client watermark UID text with an optional prefix toggle, without touching account or network data.',
      tags: 'uid watermark ui custom fakeuid'
    },
    {
      group: 'user',
      name: 'Damage Multiplier',
      text: "Replays the controlled player's normal hits through the game's validated damage flow, configurable from 1 to 1024 total calls per hit.",
      tags: 'damage multiplier replay hit damagereplay'
    },
    {
      group: 'user',
      name: 'Move Speed',
      text: 'Scales character running, sprinting, ground mount and flying mount movement inputs from 0.1x to 20x while preserving jump curves and global time.',
      tags: 'move speed movement mount flight movespeed'
    },
    {
      group: 'user',
      name: 'Global Speed',
      text: 'Scales global game time via UnityEngine.Time.timeScale (0.1x–20x) for animations, movement, skills and UI timers, restoring cleanly on stop.',
      tags: 'global speed time scale speed globalspeed'
    },
    {
      group: 'user',
      name: 'FPS Unlock',
      text: 'Sets Application.targetFrameRate (0–1000, 0 for unlimited) and disables VSync, reapplying across scene or resolution changes and restoring on stop.',
      tags: 'fps unlock frame rate vsync unlimited fpsunlock'
    },
    {
      group: 'user',
      name: 'Story Tools',
      text: 'Unlocks the native skip button, supports automatic story skipping and dialogue auto-play, and scales story playback speed from 1x to 9x.',
      tags: 'story skip autoplay speed dialogue storytools'
    },
    {
      group: 'user',
      name: 'Free Flight',
      text: 'Camera-relative WASD flight with Space to ascend, Ctrl to descend and hover on idle; no-clip is enabled by default and the toggle hotkey is customizable.',
      tags: 'fly flight noclip movement hover freeflight'
    },
    {
      group: 'user',
      name: 'God Mode',
      text: "Applies the game's native invincibility effect to the controlled hero directly from the plugin manager toggle, with no separate window and clean restoration on stop.",
      tags: 'god mode invincibility hero godmode'
    },
    {
      group: 'user',
      name: 'Always Crit',
      text: "Resets the controlled player's critical roll to 0 after damage calculation (requires existing crit rate), leaving enemies and other attackers unchanged.",
      tags: 'always crit critical hit damage alwayscrit'
    },
    {
      group: 'user',
      name: 'No Camera Fade',
      text: 'Zeros camera-to-character fade thresholds including NPC and mount groups so models stay clearly visible on foot and while riding.',
      tags: 'camera fade blur visibility mount nocamerafade'
    },
    {
      group: 'user',
      name: 'Special Kibo Markers',
      text: 'Shows native guide icons and distances for multiple special Kibos at any distance using world spawn info, restoring native range on stop.',
      tags: 'special kibo markers guide icon distance specialkibomarkers'
    },
    {
      group: 'user',
      name: 'No Skill Cooldown',
      text: 'Controlled directly from the plugin manager toggle to clear skill cooldowns and charges for the controlled character and pet.',
      tags: 'skill cooldown cd charge pet noskillcd'
    },
    {
      group: 'user',
      name: 'Collectibles',
      text: 'Scans chests and collectibles across the prepared map, filters by category, and teleports through each target with native interaction confirmed by server reward responses.',
      tags: 'collectibles chests auto route teleport'
    },
    {
      group: 'user',
      name: 'Auto Puzzle',
      text: 'Extends nearby puzzle loading up to 200 m and completes triggers, altars, turntables, guarantees, push-box and jigsaw puzzles natively, with optional nearby repair confirmation.',
      tags: 'puzzle auto altar turntable pushbox jigsaw autopuzzle'
    },
    {
      group: 'user',
      name: 'Auto Loot',
      text: 'Filters loaded targets within 1–200 m by interaction whitelist and automatically triggers native interactions for combat and world chests, collections, Astraxioms and more.',
      tags: 'loot pickup chest collection astraxiom autoloot'
    },
    {
      group: 'user',
      name: 'Better Pose',
      text: 'Visual 3D skeleton pose editor with joint dragging, two-bone IK, mirroring, orbit camera, pose import/export, and MMD motion, expression, camera and music playback.',
      tags: 'pose skeleton ik mmd animation betterpose'
    },
    {
      group: 'user',
      name: 'Camera Tools',
      text: 'Adjusts extra view distance and FOV, provides a free camera with optional scene streaming around it, and supports hotkey teleport-to-camera in developer mode.',
      tags: 'camera fov view distance free camera teleport cameratools'
    },
    {
      group: 'developer',
      name: 'IL2CPP Dump',
      text: 'Exports live IL2CPP fields (with optional class-name filtering), methods, properties, interfaces, plaintext metadata and active resource/Lua catalogs on demand; visible only in developer mode.',
      tags: 'il2cpp dump class filter metadata lua catalog unitydump'
    }
  ],

  market: {
    title: 'Community plugins',
    sub: 'Press <kbd>Insert</kbd> to open <b>Plugins</b> and handle day-to-day community plugin management.',
    colPage: 'Page',
    colUse: 'What it is for',
    rows: [
      { page: 'Available', desc: 'Browse and install community plugins; incompatible entries state why' },
      { page: 'Updates', desc: 'See and upgrade new versions of installed plugins' },
      { page: 'Installed', desc: 'Enable, disable, reload or uninstall plugins' },
      { page: 'Third-party plugins', desc: 'Add, disable or remove HTTPS plugin sources' }
    ],
    footnote: `Third-party plugins are disabled by default and the runtime ships with no pre-configured sources.
      Enable them and add trusted HTTPS sources under <b>Plugins &gt; Third-party plugins</b>; settings live in
      <code>Cabbird\\plugin-repositories.json</code>. Newly installed plugins start disabled, and uninstalling removes
      only the package while preserving settings under <code>Cabbird\\config\\plugins\\&lt;plugin id&gt;</code>. See the
      <a href="${links.repositoriesConfig}" target="_blank" rel="noreferrer">configuration reference</a>.`,
    warningTitle: '⚠️ Third-party plugin safety',
    warning: `Third-party plugins are native DLLs running inside the game process, not sandboxed scripts; manifest
      capabilities only limit which Cabbird services they may call. Plugin lists and packages are not code-signed at
      the moment; package structure and compatibility checks cannot prove a plugin is safe.
      <strong>Only install plugins from sources and authors you trust.</strong>`
  },

  install: {
    title: 'Quick start',
    sub: 'No build required — download the Runtime package and follow five steps.',
    steps: [
      {
        title: 'Download and fully extract the Runtime',
        html: `Grab <code>Cabbird-&lt;version&gt;-runtime.zip</code> from any of ${channelLinks}.
          <strong>Unzip the whole archive</strong> into an ordinary folder (do not run it from inside the archive,
          and do not pull out just <code>CabbirdLauncher.exe</code>), then run <code>CabbirdLauncher.exe</code>
          (administrator privileges are required).`
      },
      {
        title: 'Pick your region and confirm both paths',
        html: `On the <b>Launch</b> page, select <b>CN / Global / Japan</b> at the top (each client saves its own paths),
          confirm <b>Launcher directory</b> points to the official launcher (<code>launcher.exe</code> for CN/Global,
          <code>AZUPRO_JP_Gamelauncher.exe</code> for Japan) and <b>Game directory</b> directly contains
          <code>AzurPromilia.exe</code> (<code>AzurPromiliaJP.exe</code> for Japan). Use the button on the right to repick either path if needed.`
      },
      {
        title: 'Launch through the official launcher and attach',
        html: `Make sure the game is not already running, then click <b>Launch + attach</b> (for an uninstalled Japan client,
          click <b>Open the Japanese launcher</b> first and refresh once downloaded). The launcher starts the official
          launcher, waits for the new game process (<code>AzurPromilia.exe</code> or <code>AzurPromiliaJP.exe</code>),
          and maps <code>Cabbird.Core.dll</code> automatically with live process status refresh.`
      },
      {
        title: 'Enter the game and accept the first-run notice',
        html: `Enter the game as usual and press <kbd>Insert</kbd> to open the management UI. The first time, the
          <b>Before You Start</b> notice appears — plugin features unlock after you accept it. Press <kbd>Delete</kbd>
          at any time to hide or restore every Cabbird overlay while enabled plugins keep running.`
      },
      {
        title: 'Enable built-in plugins or add community sources',
        html: `Open <b>Plugins &gt; Installed</b> to select and enable built-in plugins on demand (every one starts
          disabled). For community plugins, enable and add trusted HTTPS sources under
          <b>Plugins &gt; Third-party plugins</b>, install from <b>Available</b>, then enable under <b>Installed</b>.`
      }
    ],
    layoutTitle: 'Runtime package layout',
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
    directoryNote: `Cabbird writes nothing to the Windows registry and drops no proxy DLLs into the game directory —
      keep the extracted package in its own folder (or place <code>Cabbird\\</code> next to the game). Newer releases
      can be checked and installed from the launcher's <b>Settings &gt; Updates</b> with SHA-256 verification, while
      preserving <code>CabbirdLauncher.json</code>, <code>cabbird.ini</code>, <code>plugin-repositories.json</code>,
      <code>config\\</code>, <code>state\\</code> and <code>logs\\</code>. See
      <a href="${links.installation}" target="_blank" rel="noreferrer">installation and deployment</a>.`,
    buildTitle: 'Build from source (developers)',
    buildCode: `.\\build.cmd`,
    buildNote: `Requires Windows x64, the Visual Studio 2022 or 2026 C++ toolchain and CMake 3.22+ (CMake 4.1+ for VS
      2026). <code>build.cmd</code> outputs the runtime package to <code>.build\\windows-vs2022\\game-package\\</code>;
      <code>build.cmd package</code> also stages Tools and SDK, and <code>build.cmd fixtures</code> builds the
      standalone <code>cabbird-platform-preview.exe</code> UI preview without touching the game. See
      <a href="${links.building}" target="_blank" rel="noreferrer">building from source</a>.`
  },

  faq: {
    title: 'FAQ',
    sub: `More answers in the
      <a href="${links.troubleshooting}" target="_blank" rel="noreferrer">troubleshooting and FAQ</a> guide.`,
    items: [
      {
        q: 'Insert does nothing?',
        a: `Change the main-window hotkey in the launcher's <b>Settings &gt; Startup settings</b>, or edit
          <code>[Platform] ToggleKey</code> in <code>cabbird.ini</code> (Win32 virtual-key code; the default
          <code>45</code> is <code>VK_INSERT</code>). If you hid all overlays with <kbd>Delete</kbd>, press
          <kbd>Delete</kbd> again to restore them, and verify that <code>Cabbird\\cabbird-runtime.log</code> was written.`
      },
      {
        q: 'Cannot find "IL2CPP Dump"?',
        a: `<b>IL2CPP Dump</b> targets developers and stays hidden by default. Enable <b>Developer mode</b> under
          <b>Settings &gt; Advanced</b> in game to reveal it alongside developer diagnostics.`
      },
      {
        q: 'The "Available" list is empty?',
        a: `Third-party plugins are disabled by default with no pre-configured sources. Open
          <b>Plugins &gt; Third-party plugins</b>, enable the master switch, add a trusted HTTPS
          <code>pluginmaster.json</code> URL and apply, then refresh under <b>Available</b>.`
      },
      {
        q: 'A plugin fails to load or reports unavailable?',
        a: `Make sure the plugin directory contains both a valid <code>manifest.json</code> (schema v2) and
          <code>plugin.dll</code> with all required capabilities declared. After a game update, if profile bindings or
          metadata checks do not match, dependent features degrade gracefully to unavailable instead of crashing — check
          <b>Diagnostics &gt; Overview</b> and <b>Diagnostics &gt; Developer &gt; Unity Compatibility</b>.`
      },
      {
        q: '"Launch + attach" stays disabled in the launcher?',
        a: `Confirm <code>Cabbird\\Cabbird.Core.dll</code> is present, both the launcher and game directories are set
          for the selected client (CN / Global / Japan), and no game process (<code>AzurPromilia.exe</code> /
          <code>AzurPromiliaJP.exe</code>) is currently running (exit the game first; the process list refreshes
          automatically). Also make sure the launcher runs with administrator privileges.`
      },
      {
        q: 'Where are logs and plugin settings stored?',
        a: `Host and structured runtime logs live in <code>Cabbird\\logs\\cabbird-runtime.jsonl</code> and
          <code>Cabbird\\cabbird-runtime.log</code>, and UI/render logs in <code>Cabbird\\cabbird-platform.log</code>.
          Plugin enablement is stored in <code>Cabbird\\config\\plugin-enablement.json</code> (hot-reloaded), per-plugin
          settings in <code>Cabbird\\config\\plugins\\&lt;plugin id&gt;\\</code>, and launcher settings in
          <code>CabbirdLauncher.json</code>.`
      },
      {
        q: 'How do I recover after a crash or faulty plugin?',
        a: `No need to wipe your settings right away: the launcher's <b>Recovery</b> panel offers three toggleable
          axes — <b>Minimal Core / UI</b>, <b>Third-party plugins suspended</b> and <b>Profile overrides suspended</b> —
          that you can restore one by one after troubleshooting. Export and redact logs from <b>Diagnostics</b> before
          reporting crashes.`
      },
      {
        q: 'How do I update or completely remove Cabbird?',
        a: `Check <b>Settings &gt; Updates</b> inside the launcher to update with SHA-256 verification while preserving
          all user configs and logs, or extract a newer runtime package while keeping <code>Cabbird\\config\\</code>.
          To uninstall, simply delete the extracted package folder — Cabbird writes nothing to the Windows registry and
          drops no proxy files into the game directory.`
      }
    ]
  },

  docs: {
    title: 'Documentation',
    sub: 'All three documentation sets live in the main repository — pick the track that fits your role.',
    cards: [
      {
        icon: '📘',
        title: 'User guide',
        text: 'Installation, quick start, built-in and third-party plugins, configuration reference and troubleshooting.',
        url: links.userGuide
      },
      {
        icon: '🛠️',
        title: 'Developer guide',
        text: 'Building from source, architecture overview, plugin development, contribution flow and ABI rules.',
        url: links.developerGuide
      },
      {
        icon: '📑',
        title: 'API reference',
        text: 'Complete pure C ABI v1 contract: lifecycle, service tables, Unity and metadata services, IPC, manifests and capabilities.',
        url: links.apiReference
      }
    ],
    footnote: `The repository also ships an
      <a href="${links.architecture}" target="_blank" rel="noreferrer">architecture overview</a>,
      <a href="${links.webApi}" target="_blank" rel="noreferrer">local Web API</a>,
      <a href="${links.websocketApi}" target="_blank" rel="noreferrer">WebSocket broadcast</a>,
      <a href="${links.tools}" target="_blank" rel="noreferrer">CLI and offline tools</a>,
      and four <a href="${links.examples}" target="_blank" rel="noreferrer">standalone SDK examples</a>.`
  },

  risk: {
    summary: '⚠️ Disclaimer and risk notice',
    p1: `Cabbird is a free, open-source tool <strong>for research, diagnostics and plugin development</strong> and is
      not an officially supported product. Memory reads and writes, hooks, patches and entity scanning modify or inspect
      another process's runtime state, and can crash the game, corrupt data or lead to account penalties. Logs, crash
      dumps, profile data and diagnostic bundles <strong>may contain sensitive information</strong> — review and redact
      them before sharing.`,
    p2: `Using third-party tools may violate local laws or the game's terms of service.
      <strong>You are expected to understand and voluntarily accept every risk that comes with using this tool.</strong>`
  },

  footer: {
    project: 'Project',
    docs: 'Docs',
    community: 'Community',
    source: 'Source repository',
    releases: 'Releases',
    license: 'License',
    notice: 'NOTICE',
    userGuide: 'User guide',
    developerGuide: 'Developer guide',
    apiReference: 'API reference',
    discord: 'Discord',
    issues: 'Issues',
    copyright: '© {year} CabbirdAP · Distributed under the GNU Affero General Public License v3.0 ({license}).'
  }
}
