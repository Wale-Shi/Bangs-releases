<p align="center"><img src="assets/icon.png" width="128" alt="Bangs"></p>

<h1 align="center">Bangs</h1>

<p align="center">躲在 MacBook 刘海里，替你盯着本机所有在跑的编码 Agent。<br>
Lives in your MacBook's notch and keeps an eye on every coding agent running on your Mac.</p>

<p align="center"><img src="assets/status-icon.png" alt="Bangs 的状态图标：空闲、运行中、一个跑完、待审批、完成、快开会了、防休眠"></p>

---

你同时开着 Claude Code、Codex、Gemini……它们在不同的终端里跑，你在别处干活。哪个跑完了？哪个卡在等你批准？以前得一个个切过去看。

**Bangs（英文里「刘海」的意思）把 MacBook 的刘海变成所有编码 Agent 的状态灯。** 平时它就是刘海本身：左边是正在干活的 Agent 的 logo，右边是它怎么样了；扫一眼就知道谁在跑、谁跑完了、谁在等你，还有几分钟开会、CPU 忙不忙。Agent 要权限时，直接在刘海里点「允许」，不用切回终端。展开它，还是一个随手可用的工具箱：剪贴板历史、截图、文件中转、日程提醒、防休眠、系统状态。

## 设计理念：一个图标，读懂所有 Agent

刘海旁边只有指甲盖大的地方，放不下一行字。所以 Bangs 不写「2 个运行中」，而是把状态**画进一个图标里**。这个设计借鉴了 iPhone Duo 把信号、Wi-Fi、电量合成一个图标的思路：几样信息各占一个部位，叠在一起仍然一眼可读。

图标由三部分组成，每部分只管一件事：

| 部位 | 说的是什么 | 怎么表达 |
|---|---|---|
| **底部开口的圆环** | Agent 整体在干什么 | 运行中，一段亮弧绕着圆环转；跑完时一笔扫满；要审批时整圈变橙、呼吸；快开会时变成倒计时，越来越短 |
| **刘海脸** | Bangs 本人 | 没事时闭眼睡觉；有活干就睁眼左右张望；要你拍板时瞪大眼；活干完了笑眯眯。开着防休眠时它不睡，一直睁着眼，因为 Mac 也醒着 |
| **开口处的小点** | 每个会话各一个点 | 在跑的点轮流闪；等你审批的点是橙色；跑完还没看的点变绿，看过就熄 |

几个刻意的取舍：

- **颜色只留给要你做点什么的时候**：橙色是「等你批准」，绿色是「跑完了，来看看」。其余全是单色，在菜单栏里和 Wi-Fi、电池图标并排时不抢眼，浅色、深色菜单栏都能自动变色。
- **没事不乱动**：只有 Agent 在干活、在等你、刚跑完的那一下才有动画；空闲时完全静止。系统开了「减少动态效果」时一律静止。
- **它就是刘海**：图标中间那撮齐刘海就是 Bangs 名字的来历。收起时它和刘海融为一体，没事时还能整个缩回刘海里。
- **刘海和菜单栏各用各的**：菜单栏只有一个小方块，所以要把一切压进一个图标；刘海是一条横向的黑色空间，左右各有位置，就换一种更直接的说法（见下）。

### 刘海里：左边是谁，右边怎么样了

<p align="center"><img src="assets/notch.png" width="720" alt="刘海里的 Bangs：左边是正在运行的 Agent，右边是它的状态、会议倒计时和 CPU 占用"></p>

刘海两侧尽量短，只放该告诉你的东西：

- **左边是哪个 Agent**：最该关注的那个会话的 logo；同时还有别的会话，右下角写「+2」。没有 Agent 时是 Bangs 自己的小脸，眼睛跟着鼠标轻轻转，鼠标一分钟不动就闭眼睡觉。
- **右边是它怎么样了**：三根竖线依次伸缩，是在跑；竖线变橙，是在等你批准；绿勾，是跑完了。
- **快开会时**：开会前 5 分钟（可以在设置里改）开始倒计时，并展开提醒一次；会议开始时再展开提醒一次，5 秒后收回。
- **想看 CPU 或内存**：在设置里打开后，刘海显示当前占用。
- **只有一件事时直接写出来**：只有会议就显示「4:32」，只有占用就显示「62%」。
- **几件事同时发生时叠在一起**：竖线缩进蓝色倒计时圈里，圈随时间变短，最后 30% 变橙；占用变成竖线下方的四个点，每 25% 亮一个，亮三个变橙，亮四个变红。
- **右边按内容定宽**：右边只占内容需要的宽度，实体刘海始终被完整盖住。

## 核心功能

### 盯住每一个 Agent

- **一眼看状态**：收起时左边是最该关注的 Agent 的 logo，右边是它的状态（详见上面的「刘海里」）；菜单栏模式用上面那个状态图标。
- **展开看全部**：点一下刘海，列出所有会话：项目、你给它的提示、它此刻在执行的命令或在改的文件、已经跑了多久。点某个会话直接跳到它所在的终端（Terminal、iTerm、Ghostty、VS Code……）；悬停时右侧的按钮（或右键菜单）复制恢复命令，例如 `cd ~/app && claude --resume <id>`，在任何终端里接着这个会话继续。
- **跑完会叫你**：会话完成一轮、而你不在它的终端里时，刘海短暂展开，显示它最后的回复。
- **按 Esc 也知道**：在 Claude Code、Codex、CodeBuddy 里中途打断，CLI 不会通知任何 hook，Bangs 从会话记录里看出来，把会话标成「已中断」。

### 在刘海里审批

Agent 要执行命令或改文件时，刘海弹出具体内容和「拒绝 / 在终端处理 / 允许」三个按钮，不用切回终端。多个请求依次排队；30 分钟没处理会回到 CLI 自己的提示，不会卡住。在终端或 Agent 自己的界面里批准、拒绝了，刘海里的提醒也随之收起。

### 刘海里的工具箱

展开后顶部是一排工具，都是写代码时顺手要用的：

- **剪贴板历史**：⇧⌘V 打开，直接打字搜索，回车粘贴到前台 App（需要辅助功能权限，没有就只复制），⌘1–9 快速粘贴，⌘P 置顶。能识别文字、链接、代码、颜色、图片、文件。密码管理器标记的内容不保存；默认保留 500 条、30 天，只存在本机。
- **截图**：选区、窗口、滚动截图。滚动截图在框选后滚动页面即可，自动拼成长图。截完自动复制到剪贴板，刘海里可以存到桌面或放进中转站；每种截图都可以设快捷键。
- **文件中转站**：把文件拖到刘海附近，它就展开接住；之后再从刘海拖到任何地方。
- **日程提醒**：读取系统日历，列出今天剩下的日程，开会前 5 分钟弹出提醒；能识别 Zoom、Google Meet、Teams、飞书、腾讯会议的链接，一键入会。
- **防休眠**：1 小时、直到 Agent 都跑完、或者一直；让长任务跑完不会因为 Mac 睡着而中断。
- **系统状态**：CPU、内存和占用最多的进程，Agent 的进程会标出属于哪个 CLI；可选在收起时显示 CPU。

### 不打扰

- **没事就藏起来**：没有任务时缩回刘海里，鼠标移上去才探出来；也可以选「隐藏」，平时和系统刘海一样大，只在需要审批或有提醒时展开。
- **全屏时不打扰**：全屏 App 里只在需要审批时出现，用快捷键仍可调出列表。
- **随叫随到**：默认 ⌥⌘B 在任何地方展开或收起，可以在设置里换成别的组合或关掉。
- **没有刘海也能用**：没有刘海的 Mac，或合盖接外接显示器时，Bangs 住进菜单栏。点一下图标，下方弹出跟随系统浅色、深色的毛玻璃面板，审批和完成提醒也从这里弹出。有刘海的 Mac 也可以在设置里改成放在菜单栏。
- **只在本机**：所有数据都存在本机。唯一会联网的是你主动打开的「检查更新」，它只向 GitHub 请求最新版本号。

## 支持 15 种编码 Agent

| 可以在刘海里直接审批 | 显示状态（权限确认回到终端） |
|---|---|
| Claude Code、Codex、Qwen Code、GitHub Copilot CLI、CodeBuddy、Qoder、Qoder CN | Gemini CLI、OpenCode、Cursor、Factory Droid、Kiro CLI、pi、omp、Hermes |

右侧这几个 CLI 的 hooks 只能在「每次调用工具前」拦截，没法只在它真要问你时介入，所以 Bangs 只提醒你「去终端确认」并帮你跳过去；pi 和 omp 本身不询问权限，只显示状态。Hermes 的审批事件只能旁观，同样提醒你回终端确认。

## 下载与安装

1. 在 [Releases](https://github.com/Wale-Shi/Bangs-releases/releases/latest) 下载最新的 `Bangs-<版本>-arm64.zip`，解压后把 `Bangs.app` 拖进「应用程序」。
2. 安装包还没有经过 Apple 公证，第一次打开会被拦下：在「系统设置 → 隐私与安全性」底部点「仍要打开」，或在终端运行
   ```sh
   xattr -dr com.apple.quarantine /Applications/Bangs.app
   ```
3. 首次启动会打开设置窗口（之后右键刘海或菜单栏图标 →「设置…」），为你用的 CLI 点「安装」；也可以在终端运行 `/Applications/Bangs.app/Contents/MacOS/Bangs --install-hooks`，一次装好所有检测到的 CLI（后面跟名字只装这几个，如 `--install-hooks pi omp`；已是最新的会跳过）。`--hook-status` 只查看每个 CLI 的 hooks 状态，不做任何改动。Codex 会在下次启动时请你确认新的 hooks，确认前它不会运行。

**更新**：从 0.5.0 起，在「设置 › 更新」里点「检查更新」，有新版本就「更新并重启」；也可以打开「每天自动检查更新」，有新版本时刘海会提示一次。新版本必须和当前 Bangs 用同一张证书签名才会安装，所以屏幕录制等权限和各 CLI 的 hooks 都会保留，也不用重新信任。0.5.0 之前的版本需要手动下载安装一次。

需要 macOS 14 及以上，Apple Silicon。

## 工作原理

Bangs 通过各 CLI 官方的 hooks 获取会话状态，不读终端输出：

| CLI | Bangs 写入的位置 |
|---|---|
| Claude Code | `~/.claude/settings.json` |
| Codex | `~/.codex/hooks.json` |
| Gemini CLI | `~/.gemini/settings.json` |
| Qwen Code | `~/.qwen/settings.json` |
| CodeBuddy | `~/.codebuddy/settings.json`（安装后在 `/hooks` 中确认） |
| Qoder（CLI 与桌面版）/ Qoder CN | `~/.qoder/settings.json` / `~/.qoder-cn/settings.json` |
| Factory Droid | `~/.factory/hooks.json`，没有则 `~/.factory/settings.json` |
| GitHub Copilot CLI | `~/.copilot/hooks/bangs.json`（Bangs 自己的文件） |
| Kiro CLI（V3） | `~/.kiro/hooks/bangs.json`（Bangs 自己的文件） |
| OpenCode | `~/.config/opencode/plugins/bangs.js`（插件） |
| pi / omp | `~/.pi/agent/extensions/bangs.ts` / `~/.omp/agent/extensions/bangs.ts`（扩展，重启后生效） |
| Hermes Agent | `~/.hermes/plugins/bangs/`（插件，安装时用 `hermes plugins enable bangs` 启用，正在运行的 gateway 会自动加载；只显示在终端里跑的会话，飞书等消息平台和编辑器里的会话不显示） |
| Cursor | 读取 Claude Code 的 hooks，无需单独安装 |

每个 hook 运行 `Bangs.app/Contents/Helpers/bangs-hook <cli>`，把事件通过本地 Unix socket（`~/.bangs/bangs.sock`）交给 Bangs；遇到 `PermissionRequest` 时等你的决定并按 hooks 协议输出。**Bangs 没在运行时 hook 立即静默退出，CLI 行为和没装一样。**

- 安装只**追加** Bangs 自己的条目，不动你已有的其他 hooks；每次写入前在同目录留一份 `*.bangs-<时间>.bak` 备份；卸载会原样移除。
- Codex 会在下次启动时请你确认新的 hooks。
- 不想让某些会话出现在刘海里：给它的进程设置环境变量 `BANGS_IGNORE=1`。[Muster](https://github.com/Wale-Shi/Muster) 启动的 Agent（`MUSTER_AGENT=1`）会自动跳过。
- 所有数据只在本机；唯一会联网的是你主动打开的「检查更新」。

## English

Bangs ("刘海", the notch's nickname in Chinese, is *bangs* in English) turns the MacBook notch into a status light for every coding agent on your Mac: Claude Code, Codex, Gemini CLI, Qwen Code, OpenCode, GitHub Copilot CLI, Cursor, Factory Droid, Kiro, CodeBuddy, Qoder, Qoder CN, pi, omp and Hermes Agent.

**One icon tells you everything.** Inspired by the iPhone Duo's combined signal, Wi-Fi and battery icon, Bangs folds the state of all your agents into a single glyph beside the notch: an open ring shows what the agents are doing (a bright arc runs round it while they work, it fills when a turn ends, turns orange when one needs your approval, and counts down before a meeting); Bangs' face in the middle sleeps when nothing runs and looks around while agents work; and a dot per session sits in the ring's gap: pulsing while running, orange while waiting for you, green once finished. Colour is kept for the moments that need you; everything else is monochrome and still. In the notch itself Bangs speaks more directly: the agent that matters most on the left (with a count of the other sessions), and on the right three bars stretching in turn while it works, orange when it waits for you, a green tick when it is done; a meeting's countdown ring and four load dots join them when there is a meeting or a load to show.

Click it to see every session and jump to its terminal. When an agent asks for permission, allow or deny it right in the notch. Open it and it is also a toolbox: clipboard history (⇧⌘V), region, window and scrolling screenshots, a file shelf, meeting reminders, keep-awake and system load. On a Mac without a notch it lives in the menu bar as a native, light-or-dark panel, and ⌥⌘B opens it from anywhere. It works through each CLI's official hooks, which you install from Bangs' settings (only Bangs' own entries are added, with a backup); if Bangs is not running, the hook exits silently. Nothing leaves your Mac; the only network request is the update check, if you turn it on. Download it from [Releases](https://github.com/Wale-Shi/Bangs-releases/releases/latest).

## 致谢

- 刘海窗口的穿透点击与形状参考了 [vibe-notch](https://github.com/farouqaldori/vibe-notch)（Apache-2.0）的做法；没有使用任何 GPL 刘海项目的代码。
- 各 CLI 的 logo 来自 [lobe-icons](https://github.com/lobehub/lobe-icons)（MIT），Factory 的来自其官网，omp 的来自 [oh-my-pi](https://github.com/can1357/oh-my-pi) 仓库；logo 是各自所有者的商标，这里只用来标明会话属于哪个工具。Hermes Agent 的也来自 lobe-icons。

---

这个仓库只放 Bangs 的安装包和介绍，Bangs 也从这里检查更新。问题和建议欢迎在 [Issues](https://github.com/Wale-Shi/Bangs-releases/issues) 里提。
