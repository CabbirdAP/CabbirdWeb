/**
 * English copy (/en/). Structure mirrors zh-CN.js — keep both in sync field by field.
 *
 * Content follows the current CabbirdAP/Cabbird repository (README + docs/ + plugins/ +
 * cmake/CabbirdBuiltinPlugins.cmake, synced 2026-12):
 * built-in plugin list matches the 59 packaged plugins (56 player-facing + 3 developer mode),
 * with names from manifest.json and wording from docs/user-guide/ and locales/host/en-US.json.
 */

import { downloadChannels, links } from '../links.js'

const channelLabels = {
  github: {
    label: 'Download on GitHub',
    note: 'Official release page with runtime / sdk / tools'
  },
  quark: { label: 'Quark Drive', note: 'code Yegd' },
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

  christmas: {
    toggleTitle: 'Toggle Christmas decorations',
    toggleOn: 'Enable Christmas decorations',
    toggleOff: 'Disable Christmas decorations'
  },

  spring: {
    toggleTitle: 'Toggle Spring Festival decorations',
    toggleOn: 'Enable Spring Festival decorations',
    toggleOff: 'Disable Spring Festival decorations'
  },

  nav: [
    { href: '#features', label: 'Features' },
    { href: '#plugins', label: 'Built-in plugins' },
    { href: '#market', label: 'Community plugins' },
    { href: '#install', label: 'Quick start' },
    { href: '#faq', label: 'FAQ' },
    { href: '#docs', label: 'Docs' }
  ],

  downloads,

  features: {
    title: 'Core features',
    sub: 'Built for Unity 2022.3 / IL2CPP — launch and attach, manage in game, and extend through an open plugin SDK.',
    items: [
      {
        icon: '🚀',
        title: 'Launch and attach',
        text: 'Extract the runtime package and open the launcher — supporting CN, Global and Japan clients — to launch the game directly and attach Core automatically (or launch via the official launcher), with optional close-after-attach, live process refresh, SHA-256 self-updates and no proxy DLLs in the game folder.'
      },
      {
        icon: '🪟',
        title: 'In-game management UI',
        text: 'Press Insert to manage plugins, diagnostics and settings, and Delete to hide or restore windows and regular overlays while enabled status bars and radar minimaps stay visible; powered by DX11 Liquid Glass with Simplified Chinese, Traditional Chinese and English locales, custom wallpapers, theme stickers and the Naiwa default palette.'
      },
      {
        icon: '🔌',
        title: 'Practical built-in plugins',
        text: 'The runtime ships {plugins} player-facing built-in plugins spanning adaptive combat rotations and damage replay, Kibo capture and map farming, exploration radar and auto puzzle/loot, homestead automation and planning, gear & gacha helpers, pose/appearance/camera tools, FPS unlock and status bar — all disabled by default with persistent settings.'
      },
      {
        icon: '🌐',
        title: 'Third-party plugin management',
        text: 'Fresh installs enable community plugins by default with the official Cabbird plugin source pre-configured, and Plugins > Third-party plugins lets you add trusted HTTPS sources to browse, install, update, disable, uninstall and hot-reload plugins in game.'
      },
      {
        icon: '🧩',
        title: 'Open plugin framework',
        text: 'A pure C ABI v1 SDK and standalone plugin template repository designed for Unity / IL2CPP so plugins need neither host source nor the C++ ABI, with metadata and compatibility profile verification plus local Web API and WebSocket broadcast services.'
      },
      {
        icon: '🔍',
        title: 'Diagnostics and developer tools',
        text: 'Inspect modules, the service graph, hooks, IPC, memory workspace and plugin performance budgets in game, with IL2CPP Dump, Lua Console and Object Inspector in developer mode, plus cabbird-cli, cabbird-plugin and an offline theme layout editor.'
      }
    ]
  },

  pluginsSection: {
    title: 'Built-in plugins',
    sub: 'Shipped with the runtime package and disabled by default. Browse by category or filter by keyword, e.g. "kibo", "home", "rotation", or "camera".',
    placeholder: 'Search built-in plugins…',
    searchAria: 'Search built-in plugins',
    filterAria: 'Filter built-in plugins by category',
    empty: 'No built-in plugin matches that keyword or category.',
    categories: {
      all: 'All',
      combat: 'Combat & Movement',
      kibo: 'Kibo & Capture',
      explore: 'Exploration & Loot',
      home: 'Home & Daily',
      visual: 'Visuals & Camera',
      utility: 'Performance & UI',
      developer: 'Developer mode'
    },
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
    /* ---------- Combat & Movement ---------- */
    {
      group: 'user',
      category: 'combat',
      name: 'Adaptive Team Rotation',
      text: 'Auto-detects party roster and constellations with 9 built-in rotations, adaptive toughness break, Chiyo dodge-cancel, and dungeon-aware openers and loops.',
      tags: 'rotation auto combat team chiyo break finisher opener chiyoteamauto'
    },
    {
      group: 'user',
      category: 'combat',
      name: 'Easy Rotation',
      text: "Faranta guaranteed follow-ups, Chiyo fast dodge-cancel into N3 and S0 auto Skill2/fire loop, per-hero quick charge attacks, and automatic block or dodge.",
      tags: 'rotation faranta chiyo charge auto dodge parry block easyrotation'
    },
    {
      group: 'user',
      category: 'combat',
      name: 'Combat Tools',
      text: 'Convenience combat controls covering energy, stealth, capture cooldown, combat disengage, monster behavior, infinite sprint and Kibo ring (NPC).',
      tags: 'combat energy stealth capture cooldown sprint kibo ring combattools'
    },
    {
      group: 'user',
      category: 'combat',
      name: 'Damage Replay Viewer',
      text: 'Live character and Kibo DPS overlay with automatic fight logging, timeline, buff uptime, build snapshots, fight comparison, animated backgrounds and PNG/APNG export.',
      tags: 'damage dps stats overlay replay timeline buffs export damagestats'
    },
    {
      group: 'user',
      category: 'combat',
      name: 'Buff Tools',
      text: 'Select native character and Kibo buffs by name, save favorites, keep active buffs across hero switches, inspect remaining duration and deactivate on demand.',
      tags: 'buff buffs status favorites hero switch bufftools'
    },
    {
      group: 'user',
      category: 'combat',
      name: 'Damage Multiplier',
      text: "Replays only the local player's normal hits through the game's validated damage flow, configurable from 1 to 1024 total calls per hit.",
      tags: 'damage multiplier replay hit damagereplay'
    },
    {
      group: 'user',
      category: 'combat',
      name: 'Always Crit',
      text: "Resets the controlled player's critical roll to 0 after damage calculation (requires existing crit rate), leaving enemies and teammates unchanged.",
      tags: 'always crit critical hit damage alwayscrit'
    },
    {
      group: 'user',
      category: 'combat',
      name: 'God Mode',
      text: "Applies the game's native invincibility effect to the controlled hero directly from the plugin manager toggle, with no separate window and clean restoration on stop.",
      tags: 'god mode invincibility hero godmode'
    },
    {
      group: 'user',
      category: 'combat',
      name: 'No Skill Cooldown',
      text: 'Clears cooldowns and restores charges for characters, pet joint strikes, ridden mount skills and dashes, with an in-window toggle and hotkey support.',
      tags: 'skill cooldown cd charge pet mount dash noskillcd'
    },
    {
      group: 'user',
      category: 'combat',
      name: 'Keep One HP',
      text: "Holds hostile monsters at 1 HP using the game's native HP lock, with configurable refresh interval, hotkey and separate boss, rare variant and normal filters.",
      tags: 'one hp lock hp monster boss variant capture keeponehp'
    },
    {
      group: 'user',
      category: 'combat',
      name: 'Player Teleport',
      text: 'Teleports to world coordinates, relative offsets, map cursor with ground snapping, cross-map tracked quests, and saved named points with JSON/.tp import and export.',
      tags: 'teleport coordinates cursor tracked target quest mark cross-map hotkey playerteleport'
    },
    {
      group: 'user',
      category: 'combat',
      name: 'Entity Teleport',
      text: 'Filters entities by category, name and distance, moves the selected entity to target coordinates, or brings selected or nearest entities to the player.',
      tags: 'entity teleport bring coordinates entityteleport'
    },
    {
      group: 'user',
      category: 'combat',
      name: 'Move Speed',
      text: 'Scales character running, sprinting, ground mount and flying mount movement and climb speeds from 0.1x to 20x while preserving jump curves and global time.',
      tags: 'move speed movement mount flight movespeed'
    },
    {
      group: 'user',
      category: 'combat',
      name: 'Free Flight',
      text: 'Camera-relative WASD flight with Space to ascend, Ctrl to descend and hover on idle; no-clip and position-rollback protection are enabled by default.',
      tags: 'fly flight noclip movement hover freeflight'
    },

    /* ---------- Kibo & Capture ---------- */
    {
      group: 'user',
      category: 'kibo',
      name: 'RouteCapture',
      text: 'Automated Kibo capture in nearby, whole-map, unfilled-dex and route modes, with separate capture and kill lists, idle spots, waiting tasks and two-map rotation.',
      tags: 'kibo capture route dex kill list mining routecapture'
    },
    {
      group: 'user',
      category: 'kibo',
      name: 'WorkKibo',
      text: 'Select Kibo by homestead job to plan capture routes from the spawn catalog, inspect work scores after capture, and optionally release below-threshold catches.',
      tags: 'work kibo job homestead score capture route workkibo'
    },
    {
      group: 'user',
      category: 'kibo',
      name: 'BossKibo',
      text: 'Patrols boss spawn points across both major maps for a set number of passes, capturing selected shiny, color-variant and astral bosses while killing the rest.',
      tags: 'boss patrol kibo shiny astral variant capture bosskibo'
    },
    {
      group: 'user',
      category: 'kibo',
      name: 'Global Extermination',
      text: 'Cycles Kibo spawn groups across both major maps by shifting the AOI loading window to clear ordinary Kibo; never kills special/variant Kibo, with full-map or butterfly/bat routes.',
      tags: 'global extermination farm kibo aoi butterfly bat shiny globalextermination'
    },
    {
      group: 'user',
      category: 'kibo',
      name: 'Rarity Scan',
      text: 'Scans the entire map for wild Kibo across ordinary, color-variant, shiny and astral rarities, with grouped patrols, deduplication and one-click teleport or capture.',
      tags: 'rarity scan kibo shiny astral variant teleport catch rarityscan'
    },
    {
      group: 'user',
      category: 'kibo',
      name: 'Special Kibo Markers',
      text: 'Runs optional automatic map-entry scans or manual F9 full-map scans to show native guide icons and distances for special Kibos across the map.',
      tags: 'special kibo markers guide icon scan f9 specialkibomarkers'
    },
    {
      group: 'user',
      category: 'kibo',
      name: 'Kibo Daily',
      text: 'Tracks newly obtained special, ordinary and hatched Kibos each day with a 04:00 local-time reset, source tags, variant counts and expandable job-score details.',
      tags: 'kibo daily log stats hatch shiny astral specialkibodaily'
    },
    {
      group: 'user',
      category: 'kibo',
      name: 'Capture Book',
      text: 'Highlights nearby Kibo species whose catalog capture count has not yet reached 5, showing avatars, progress, distance and direction.',
      tags: 'capture book catalog dex progress kibo capturebook'
    },
    {
      group: 'user',
      category: 'kibo',
      name: 'Wild Egg HUD',
      text: 'Marks confirmed wild Kibo eggs across the map with quality colors, egg names and off-screen arrows, plus advanced egg-type filters, high-rarity presets and nearest-target lock.',
      tags: 'wild egg hud kibo egg quality filter egghud'
    },
    {
      group: 'user',
      category: 'kibo',
      name: 'Kibo Egg Scanner',
      text: 'Lists live, map-record and cached Kibo eggs with special prefixes sorted first, letting you inspect and teleport to a chosen egg without auto-picking.',
      tags: 'kibo egg scanner special teleport kiboeggscanner'
    },
    {
      group: 'user',
      category: 'kibo',
      name: 'Kibo Skill Auto',
      text: 'Reads catalog active-skill tasks and idle cottage Kibos to schedule 3-slot workflows via Daily Entrust Lv1 or Abyss Suliu I until 50 skill casts complete.',
      tags: 'kibo skill auto catalog entrust abyss kiboskillauto'
    },
    {
      group: 'user',
      category: 'kibo',
      name: 'Kibo Release',
      text: 'Filters warehouse Kibos by rating grade, astral variants and custom rules with hard-protection guards, batch lock/unlock, confirmed release and JSON export.',
      tags: 'kibo release lock unlock warehouse export astral kiborelease'
    },
    {
      group: 'user',
      category: 'kibo',
      name: 'Kibo Organize',
      text: 'Filters stored Kibos by source cottage, element, species, race, stage, job and level, previews the transfer plan and moves them into target cottages at a set pace.',
      tags: 'kibo organize cottage storage move sort kiboorganize'
    },
    {
      group: 'user',
      category: 'kibo',
      name: 'Trial Kibo',
      text: 'Reads live pet, feature and gene tables to insert a local trial Kibo with custom stats, genes, skins, presets, squad assignment and riding.',
      tags: 'trial kibo genes skin squad mount trialkibo'
    },

    /* ---------- Exploration & Loot ---------- */
    {
      group: 'user',
      category: 'explore',
      name: 'Exploration Tools',
      text: 'Tracks all 11 official exploration categories with minimap guidance, waypoint unlocking, automatic exploration and reward claiming, two-map rotation and collection routes.',
      tags: 'exploration progress waypoint auto explore collect route explorationtools'
    },
    {
      group: 'user',
      category: 'explore',
      name: 'Radar',
      text: 'Overlays chests, puzzles, wild eggs, bosses and watched Kibo species on both the minimap and world map, with habitat display, local snapshots and .capture replay.',
      tags: 'radar minimap world map exploration watchlist habitat replay'
    },
    {
      group: 'user',
      category: 'explore',
      name: 'Map Markers',
      text: 'Reads native world-map exploration nodes, wild Kibo eggs and daily chests, filtering by category with per-target teleport and sequential pickup.',
      tags: 'map markers chests kibo eggs nodes teleport mapmarkers'
    },
    {
      group: 'user',
      category: 'explore',
      name: 'Entity Overlay',
      text: 'Draws entity boxes, names, distance, HP, toughness and shiny markers from Game-domain snapshots, with world map markers, filters and custom styling.',
      tags: 'esp overlay entity bounds hp toughness radar entityoverlay'
    },
    {
      group: 'user',
      category: 'explore',
      name: 'Collectibles',
      text: 'Scans chests and catalog collectibles across the prepared map, filters by category, and teleports through each target with native interaction confirmed by server rewards.',
      tags: 'collectibles chests auto route teleport'
    },
    {
      group: 'user',
      category: 'explore',
      name: 'Auto Puzzle',
      text: 'Extends nearby puzzle loading up to 200 m and completes triggers, altars, turntables, guarantees, push-box and jigsaw puzzles natively, with gameplay settlement and repair prompts.',
      tags: 'puzzle auto altar turntable pushbox jigsaw autopuzzle'
    },
    {
      group: 'user',
      category: 'explore',
      name: 'Auto Loot',
      text: 'Filters loaded targets within 1–200 m by interaction and item whitelists to trigger chests, collections, logging/mining, Astraxioms, books and phonographs automatically.',
      tags: 'loot pickup chest collection mining astraxiom books autoloot'
    },

    /* ---------- Home & Daily ---------- */
    {
      group: 'user',
      category: 'home',
      name: 'Home Automation',
      text: 'Automates watering, harvesting, count-based replanting and seed-house restocking, ranch drops, silent reward claiming, stone mill, egg hatching, cooking, crafting, selling and Kibo petting.',
      tags: 'home automation farm water harvest replant seed ranch mill hatch cook pet homeautomation'
    },
    {
      group: 'user',
      category: 'home',
      name: 'Home Kibo Planner',
      text: 'Scans homestead stations and warehouse Kibos to recommend and dispatch optimal assignments in full or lean mode, prioritizing efficiency or material refund, with one-click clear.',
      tags: 'home kibo planner station assign dispatch homestead homekiboplanner'
    },
    {
      group: 'user',
      category: 'home',
      name: 'Home Inventory',
      text: 'Exports backpack, seed, building and Kibo storage data as JSON, and filters release candidates for confirmed batch release via native requests.',
      tags: 'home inventory backpack seeds export release homeinventory'
    },
    {
      group: 'user',
      category: 'home',
      name: 'Auto Shop',
      text: 'Buys selected items from the Home, Shining Treasures and Uni NPC shops within stock limits and configurable currency reserves, with optional auto-buy on login.',
      tags: 'shop auto buy home shining treasures uni autoshop'
    },
    {
      group: 'user',
      category: 'home',
      name: 'Equip Helper',
      text: 'Rule-based locking, smelting and decomposition for accessories and soul essences with protection guards, plus bulk green-gear enhancement, particle reclaim and background anti-overflow crafting.',
      tags: 'equip accessory soul essence lock smelt enhance craft overflow equiphelper'
    },
    {
      group: 'user',
      category: 'home',
      name: 'Gacha Tracker',
      text: 'Tracks banner history, pity counters, pulls since last SSR, rates and off-banner counts without opening the gacha UI, with paged sync, auto-recording and JSON/CSV export.',
      tags: 'gacha tracker history pity ssr export gachatracker'
    },
    {
      group: 'user',
      category: 'home',
      name: 'Story Tools',
      text: 'Story skip unlock, auto-skip and 1x–9x speed, dialogue/tutorial/guide handling, batch side-quest acceptance, task rescue and eligible reward claiming.',
      tags: 'story skip autoplay speed dialogue quest rewards storytools'
    },
    {
      group: 'user',
      category: 'home',
      name: 'World Tools',
      text: 'Auto fishing, time and weather controls, combat camera, damage numbers, fog and outline toggles, star healing and quick access to portable game pages.',
      tags: 'world fishing time weather star heal fog portable worldtools'
    },

    /* ---------- Visuals & Camera ---------- */
    {
      group: 'user',
      category: 'visual',
      name: 'Better Pose',
      text: 'Visual 3D skeleton pose editor with joint dragging, two-bone IK, mirroring, orbit camera, pose import/export, and MMD motion, expression, camera and music playback.',
      tags: 'pose skeleton ik mmd animation betterpose'
    },
    {
      group: 'user',
      category: 'visual',
      name: 'Camera Tools',
      text: 'Adjusts extra view distance and FOV, provides a free camera with optional scene streaming around it, and supports hotkey teleport-to-camera in developer mode.',
      tags: 'camera fov view distance free camera teleport cameratools'
    },
    {
      group: 'user',
      category: 'visual',
      name: 'First Person',
      text: 'Automatically aligns a first-person camera to each character’s eye joints while keeping mouse steering, with manual eye height, forward offset, FOV and self-model visibility controls.',
      tags: 'first person camera fov eye height firstperson'
    },
    {
      group: 'user',
      category: 'visual',
      name: 'No Camera Fade',
      text: 'Zeros camera-to-character fade thresholds including NPC and mount groups so models stay clearly visible on foot and while riding.',
      tags: 'camera fade blur visibility mount nocamerafade'
    },
    {
      group: 'user',
      category: 'visual',
      name: 'Character Scale',
      text: 'Enlarges or shrinks the controlled character model with slider, exact input or arrow keys and no upper limit, plus optional proportional camera follow and per-model restoration.',
      tags: 'character scale size model camera follow characterscale'
    },
    {
      group: 'user',
      category: 'visual',
      name: 'Model Swap',
      text: 'Replaces a target hero model locally with an in-game hero, Kibo or NPC model using category filters, visible on your client only.',
      tags: 'model swap appearance hero kibo npc modelswap'
    },
    {
      group: 'user',
      category: 'visual',
      name: 'Special Appearance & Opacity',
      text: 'Wear owned exclusive dorm appearances outside the dorm with cloth inertia and fit correction, plus real-time per-part opacity and equipped store costume visibility controls.',
      tags: 'dorm outfit appearance opacity costume store specialdormoutfit'
    },
    {
      group: 'user',
      category: 'visual',
      name: 'Parts Hide',
      text: 'Universal character part visibility editor with automatic bone-weight grouping or full part subdivision, head/upper/lower filters, one-click reset and per-outfit persistence.',
      tags: 'parts hide visibility outfit clothing accessories partshide'
    },

    /* ---------- Performance & UI ---------- */
    {
      group: 'user',
      category: 'utility',
      name: 'Status Bar',
      text: 'Glass status bar showing FPS, 1% low, clock, memory load, and CPU/GPU load, clocks, power and temperature across six screen positions with per-item toggles.',
      tags: 'status bar fps cpu gpu memory monitor statusbar'
    },
    {
      group: 'user',
      category: 'utility',
      name: 'FPS Unlock',
      text: 'Sets foreground target FPS (0–1000, 0 for unlimited) and disables VSync, with an optional background/minimized FPS cap that restores cleanly on focus return.',
      tags: 'fps unlock frame rate background cap vsync unlimited fpsunlock'
    },
    {
      group: 'user',
      category: 'utility',
      name: 'Global Speed',
      text: 'Scales global game time via UnityEngine.Time.timeScale (0.1x–20x) for animations, movement, skills and UI timers, restoring cleanly on stop.',
      tags: 'global speed time scale speed globalspeed'
    },
    {
      group: 'user',
      category: 'utility',
      name: 'Background Mute',
      text: "Mutes this process's audio session whenever the game window is not in the foreground and restores it on focus return or disable without touching in-game volume.",
      tags: 'background mute audio sound focus backgroundmute'
    },
    {
      group: 'user',
      category: 'utility',
      name: 'FakeUID',
      text: 'Customizes the local client watermark UID text with an optional prefix toggle, without touching account or network data.',
      tags: 'uid watermark ui custom fakeuid'
    },

    /* ---------- Developer mode ---------- */
    {
      group: 'developer',
      category: 'developer',
      name: 'IL2CPP Dump',
      text: 'Exports live IL2CPP fields (with optional class-name filtering), methods, properties, interfaces, plaintext metadata and active resource/Lua catalogs on demand; visible only in developer mode.',
      tags: 'il2cpp dump class filter metadata lua catalog unitydump developer'
    },
    {
      group: 'developer',
      category: 'developer',
      name: 'Lua Console',
      text: 'Runs a local Lua script from plugin storage inside the game Lua VM on demand and displays return values or errors; visible only in developer mode.',
      tags: 'lua console script debug vm luaconsole developer'
    },
    {
      group: 'developer',
      category: 'developer',
      name: 'Object Inspector',
      text: 'Inspects Unity scene hierarchy and IL2CPP fields, properties and methods with 3D model/UI picking and interactive 3D transform gizmo axes; visible only in developer mode.',
      tags: 'object inspector scene hierarchy 3d gizmo il2cpp ui objectinspector developer'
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
    footnote: `Fresh installs enable third-party plugins by default with the official
      <a href="${links.pluginMaster}" target="_blank" rel="noreferrer">Cabbird plugin source</a> pre-configured
      (including an installable plugin template sample). Manage trusted HTTPS sources under
      <b>Plugins &gt; Third-party plugins</b> — settings live in <code>Cabbird\\plugin-repositories.json</code> and
      upgrades preserve existing configs. Newly installed plugins start disabled, and uninstalling removes only the
      package while keeping settings under <code>Cabbird\\config\\plugins\\&lt;plugin id&gt;</code>. See the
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
        title: 'Pick your region and confirm the game directory',
        html: `On the <b>Launch</b> page, select <b>CN / Global / JP</b> at the top (each client saves its own paths)
          and confirm <b>Game directory</b> directly contains <code>AzurPromilia.exe</code> (<code>AzurPromiliaJP.exe</code>
          for Japan). <b>Launch game directly</b> is enabled by default; disable it to update or launch via the official
          launcher and verify <b>Launcher directory</b> (<code>launcher.exe</code> for CN/Global,
          <code>AZUPRO_JP_Gamelauncher.exe</code> for Japan).`
      },
      {
        title: 'Launch and attach Core automatically',
        html: `Make sure the game is not already running, then click <b>Launch + attach</b> (for an uninstalled Japan client,
          click <b>Open the Japanese launcher</b> first and refresh once downloaded). By default, the game launches
          directly and <code>Cabbird.Core.dll</code> is mapped automatically (or via the official launcher when direct
          launch is off), with optional close-after-attach and live process status refresh.`
      },
      {
        title: 'Enter the game and confirm the usage notice',
        html: `Each time Cabbird starts, the usage notice opens automatically (scroll through the full text on first run,
          complete the bottom check and click <b>Accept and continue</b> — it cannot be skipped). Afterwards press
          <kbd>Insert</kbd> to toggle the main UI and <kbd>Delete</kbd> to hide or restore windows and regular overlays
          while enabled plugins, status bars and radar minimaps keep running.`
      },
      {
        title: 'Enable built-in plugins or browse community plugins',
        html: `Open <b>Plugins &gt; Installed</b> to enable built-in plugins on demand (all start disabled, with settings
          saved automatically). Fresh installs come with third-party plugins enabled and the official source ready under
          <b>Available</b>, or add more trusted HTTPS sources under <b>Plugins &gt; Third-party plugins</b>.`
      }
    ],
    layoutTitle: 'Runtime package layout',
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
    directoryNote: `Cabbird writes nothing to the Windows registry and drops no proxy DLLs into the game directory —
      keep the extracted package in its own folder (or place <code>Cabbird\\</code> next to the game). Newer releases
      can be checked and installed from the launcher's <b>Settings &gt; Updates</b> with SHA-256 verification, while
      preserving <code>CabbirdLauncher.json</code>, <code>cabbird.ini</code>, <code>plugin-repositories.json</code>,
      custom theme layouts, <code>config\\</code>, <code>state\\</code> and <code>logs\\</code>. See
      <a href="${links.installation}" target="_blank" rel="noreferrer">installation and deployment</a>.`,
    buildTitle: 'Build from source (developers)',
    buildCode: `.\\build.cmd`,
    buildNote: `Requires Windows x64, the Visual Studio 2022 or 2026 C++ toolchain and CMake 3.22+ (CMake 4.1+ for VS
      2026). <code>build.cmd</code> selects the matching preset and outputs the runtime package to
      <code>.build\\windows-vs2022\\game-package\\</code> (or <code>windows-vs2026</code>);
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
        a: `First make sure you have confirmed the startup usage notice and clicked <b>Accept and continue</b> (hotkeys
          cannot skip or hide it beforehand). Change the main-window hotkey under the launcher's
          <b>Settings &gt; Startup settings</b> or edit <code>[Platform] ToggleKey</code> in <code>cabbird.ini</code>
          (Win32 virtual-key code; default <code>45</code> = <code>VK_INSERT</code>). If you hid overlays with
          <kbd>Delete</kbd>, press <kbd>Delete</kbd> again, and check that <code>Cabbird\\cabbird-runtime.log</code> exists.`
      },
      {
        q: 'Cannot find "IL2CPP Dump", "Lua Console" or "Object Inspector"?',
        a: `Those three plugins target developers and stay hidden by default. Enable <b>Developer mode</b> under
          <b>Settings &gt; Advanced</b> in game to reveal them alongside developer diagnostics.`
      },
      {
        q: 'The "Available" list is empty?',
        a: `Fresh installs enable third-party plugins with the official <code>pluginmaster.json</code> source
          pre-configured, while upgrades preserve existing settings. On an older install, open
          <b>Plugins &gt; Third-party plugins</b>, verify the master switch, source toggle and direct HTTPS URL, apply,
          and refresh under <b>Available</b>.`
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
        a: `Confirm <code>Cabbird\\Cabbird.Core.dll</code> is present, <b>Game directory</b> is set for the selected
          client (CN / Global / JP) — plus <b>Launcher directory</b> if <b>Launch game directly</b> is turned off — and
          no game process (<code>AzurPromilia.exe</code> / <code>AzurPromiliaJP.exe</code>) is currently running (exit
          the game first; the process list refreshes automatically). Run the launcher as administrator.`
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
          all user configs, themes and logs, or extract a newer runtime package while keeping <code>Cabbird\\config\\</code>.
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
      four <a href="${links.examples}" target="_blank" rel="noreferrer">standalone SDK examples</a>,
      and the standalone <a href="${links.pluginTemplate}" target="_blank" rel="noreferrer">CabbirdPluginTemplate</a>.`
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
