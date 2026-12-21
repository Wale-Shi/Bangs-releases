<p align="center"><img src="assets/icon.png" width="128" alt="Bangs"></p>

<h1 align="center">Bangs</h1>

<p align="center">躲在 MacBook 刘海里，替你盯着本机所有在跑的编码 Agent，支持多 Bot 协作、实时语音看屏与手机远程可视化遥控。<br>
Lives in your MacBook's notch — monitors every coding agent on your Mac, with multi-Bot collaboration, real-time voice &amp; screen guidance (Bangs Live), and direct mobile remote control.</p>

<p align="center">
  <a href="https://github.com/Wale-Shi/Bangs-releases/releases/latest"><strong>下载 macOS 版（Apple Silicon）</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/Wale-Shi/Bangs-releases/releases/latest/download/Bangs-android.apk"><strong>下载 Android 伴侣 APK（~1.5 MB）</strong></a>
  &nbsp;·&nbsp;
  <a href="https://bangs.bearich.top/">官网</a>
  &nbsp;·&nbsp;
  <a href="#安装与下载">安装说明</a>
</p>

<p align="center"><img src="assets/status-icon.png" alt="Bangs 的状态图标：空闲、运行中、一个跑完、待审批、完成、快开会了、防休眠"></p>

---

你同时开着 Claude Code、Codex、Gemini……它们在不同的终端里跑，你在别处干活。哪个跑完了？哪个卡在等你批准？以前得一个个切过去看。

**Bangs（英文里「刘海」的意思）把 MacBook 的刘海变成所有编码 Agent 的状态灯。** 平时它就是刘海本身：左边是正在干活的 Agent 的 logo，右边是它怎么样了；扫一眼就知道谁在跑、谁跑完了、谁在等你，还有几分钟开会、CPU 忙不忙。Agent 要权限时，直接在刘海里点「允许」，不用切回终端。展开它，还是一个随手可用的工具箱：秒搜文件名、剪贴板历史、截图、文件中转、日程提醒、防休眠、系统状态。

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
- **展开看全部**：点一下刘海，列出所有会话：项目、你给它的提示、它此刻在执行的命令或在改的文件、已经跑了多久。点某个会话直接跳到它所在的终端（Terminal、iTerm、Ghostty、VS Code……）；悬停时右侧的按钮（或右键菜单）复制恢复命令，例如 `cd ~/app && claude --resume <id>`，在任何终端里接着这个会话继续；找不到它所在的窗口时（终端已关、或由后台服务运行），点它就直接复制恢复命令。不想看到的会话可以右键「从列表移除」；空闲超过 12 小时、结果也看过了的会话会自动移出列表，有新动静时再回来。
- **搜索会话，包括历史**：会话标签顶部有搜索框，能搜 Claude Code、Codex、Gemini CLI、CodeBuddy、OpenCode、pi 和 omp 的全部会话：标题、你输入过的提示词、Agent 的回复和执行过的命令、项目、分支、会话 ID（粘贴完整 ID 或输入前几位都行）。进行中的排在前面，点它跳到终端；历史会话按回车，会新开一个终端窗口回到原来的目录接着这个会话继续，⌘ 回车只复制恢复命令。可以给「搜索会话」设一个全局快捷键。只在本机读取各 CLI 自己保存的记录（OpenCode 的数据库以只读方式打开），不复制、不上传。
- **跑完会叫你**：会话完成一轮、而你不在它的终端里时，刘海短暂展开，显示它最后的回复；点「知道了」收起，点「打开会话」跳到它的终端。会话列表里还没看过的完成会话有「已读」和「打开会话」，两个以上时可以「全部已读」。
- **额度和上下文**：会话列表下方显示各 CLI 的 5 小时和每周额度用了多少，快用完时变橙、变红，并写出几点重置；每个会话旁边显示上下文用了多少（一个小圆环，或 tokens 数），Claude Code、Codex、Gemini CLI、CodeBuddy、pi、omp 都有。Codex 的额度从它自己的会话记录里读。Claude Code 只把额度告诉它的状态栏命令，所以要在设置 › Agent 里打开「读取 Claude Code 的用量上限」：Bangs 接管状态栏命令，把收到的信息转给自己，再运行你原来的状态栏，显示不变；关闭即还原。都在本机读取，不联网。
- **这一轮改了什么**：在 git 仓库里工作的会话，回合结束时显示这一轮改了哪些文件、增删多少行（如 `+142 −37`），完成提醒里也有。点开列出每个文件，再点一个看它的 diff，也可以在终端里看完整的 `git diff`。只算这一轮里写过的文件，之前就改了没动的不算；这一轮里提交了也照样算上。git 只读运行，不加锁、不写入仓库。
- **按 Esc 也知道**：在 Claude Code、Codex、CodeBuddy 里中途打断，CLI 不会通知任何 hook，Bangs 从会话记录里看出来，把会话标成「已中断」。

### 在刘海里审批

Agent 要执行命令或改文件时，刘海弹出具体内容和「拒绝 / 在终端处理 / 允许」三个按钮，不用切回终端；选「在终端处理」会直接带你到那个终端。多个请求依次排队；30 分钟没处理会回到 CLI 自己的提示，不会卡住。在终端或 Agent 自己的界面里批准、拒绝了，刘海里的提醒也随之收起；中途切换成免审批（Codex 的完全访问、Claude Code 的跳过权限确认）后，不会再弹审批。

- **先看清改了什么**：改文件的请求直接显示差异，删掉的行标红、加上的行标绿，标出行号和每个文件的增删行数；新建文件显示前几行。Claude Code 的 Edit / MultiEdit / Write、Codex 的 apply_patch、Qwen 等的 edit / write_file 都认。默认显示 10 行，点「展开」看更多。差异在后台算好，只读要改的那个文件（大于 2 MB 不读），请求处理完就丢掉。
- **危险操作会标出来**：强制推送、删除项目之外的文件、`curl … | sh`、`sudo`、格式化磁盘、改密钥或 `.env` 标红色「危险」；项目里的 `rm -rf`、`git reset --hard`、改项目之外的文件等标橙色「注意」，并写明会发生什么。按 shell 的规则逐词判断，只是在引号里提到 `rm -rf /`（比如 `echo`、提交说明）不会误报。只提醒，不拦截；判断全在本机。只能在终端确认的 CLI（Gemini、OpenCode……）也会显示它要执行的命令并标出风险。
- **本会话都允许**（在设置 › Agent 里打开，默认关）：卡片上多一个按钮，同一会话里同类请求不再询问，直到会话结束。范围故意很窄：命令按程序和子命令算（允许过 `swift build` 不等于允许 `swift test`），能藏进别的命令的写法（`$(…)`、`sh -c`、`xargs`、`find -exec`、重定向写文件）一律不算；改文件只限项目里；其他工具按名称。标为「注意」「危险」的请求总会询问。会话右键菜单里能看到允许了什么，并可「恢复询问」。
- **键盘就能处理**：⌥⌘↩ 允许、⌥⌘⌫ 拒绝，在任何 App 里都能按，按钮上也印着。这两个组合键只在有请求等你时才占用，其余时间留给别的 App；可以在设置 › 快捷键里改。标为「危险」的请求不能用快捷键放行，要点「仍要允许」。

### 刘海里的 Bot

⌥⌘K（可以在设置里改）在刘海里打开 Bot：一个用你本机编码 Agent 思考的个人助手。问它「Agent 们现在都在干嘛？」「有谁在等我批准？」「Codex 上一轮改了什么？」「今天还有什么会？」，它会先去看，再用一两句话回答。

- **用你自己的 Agent**：在设置 › Bot 里选 Claude Code、Codex、Antigravity（`agy acp`）或 Qoder（`qoder --acp`），通过 Agent Client Protocol（ACP）通信，用它自己的登录和额度（Claude Code 和 Codex 要先装各自的 ACP 适配器）；Gemini CLI、Qwen Code、OpenCode 等其他支持 ACP 的 Agent 填自定义命令。Agent 只在你跟它说话时运行，闲置 10 分钟后退出；对话还在，下次接着说。打开 Bot 标签页或开始打字时，Bangs 就先把 Agent 启动、会话开好，发第一句话时不用再等它启动。
- **看得见它在做什么**：Agent 干活时显示它正在想什么、它的计划（一步步打勾）和用了哪些工具，点开工具能看到执行了什么、返回了什么；用完的工具会折叠成一行「用了 N 个工具 · 用时」，点开是一条时间线。回答一个字一个字地平稳流出来，而不是一块一块地蹦。
- **收起也看得到**：Bot 干活时收起刘海，岛变成左右对称的胶囊：左边是转动的光环和它的名字，右边是它正在做的事和用了几秒。要你批准时光环变橙、岛自己打开；在你没看着的时候答完，岛轻轻一弹，在胶囊下面露出回答的第一行几秒钟，点一下就打开。
- **结果能点**：回答里提到的会话和文件下面会出现卡片，点会话直接跳到它的终端，点文件用对应的 App 打开（右键可在访达中显示）。回答后面可能附上几个追问，点一下就问。
- **改一下再问**：鼠标移到回答上可以拷贝、重新生成；移到你最后一条消息上可以编辑，输入框为空时按 ↑ 也行。
- **选模型**：点标签页顶部名字旁的 ⌄，或在设置 › Bot 里选它提供的模型；列表在 Agent 第一次运行后出现，选好的模型按 Agent 分别记住。
- **看得到 Bangs 看到的**：Bangs 给 Bot 的 Agent 一组工具（`bangs-mcp`）：各会话的状态、最近回复和上一轮的改动，今天剩下的日程，文件搜索的索引；剪贴板历史要你在设置里打开才给读。这些都由 Bangs 在本机读给它。
- **用浏览器**（设置 › Bot 里打开）：Bot 打开一个你看得见的浏览器窗口，查网页、点按钮、填表（Microsoft 开源的 Playwright MCP，通过网页的无障碍信息操作，不靠猜截图）。它有自己的浏览器资料，在里面登录过的网站下次还在；要登录、付款或提交重要表单时，它会先停下问你。需要 Node.js 和 Google Chrome，第一次用时 npx 会从 npm 下载 Playwright。
- **操作 App**（设置 › Bot 里打开，需要辅助功能权限）：Bot 能看到 App 的窗口（界面元素和截图），在里面按按钮、填文字、按快捷键，尽量在后台进行，不抢你的鼠标和键盘焦点。每个 App 第一次操作前都会问你，只在这次对话里有效；操作时刘海显示「正在操作 某 App」，窗口上方有「停止」。密码管理器、钥匙串和系统设置不让它碰，也不会往密码框里输入。
- **默认已授权**：Agent 要执行命令、改文件时直接允许，标签页顶部有个盾牌表示这一点；看起来危险的操作（删除家目录、`curl … | sh`、改密钥等）仍在对话里弹出和审批卡同样的卡片问你。在设置 › Bot › 授权里关掉后，每次都问。Bot 想替你给某个会话发话时，总是先把原文给你看，你同意才粘贴进那个终端，并且不按回车。
- **名字、性格和记忆**：在设置 › Bot 里给它起名字，并直接编辑它的性格、关于你和记忆（存在 `~/.bangs/bot/` 的 `SOUL.md`、`USER.md`、`MEMORY.md`，改完自动保存）。每个新会话开头读给 Bot；你让它记住什么，它会自己写进去。
- **提醒**：「20 分钟后提醒我解冻三文鱼」「工作日每天 9:50 提醒我站会」——Bot 通过 Bangs 设提醒（一次性的几分钟后或某个时间，或每天、工作日、每周几重复），由 Bangs 保存、到点在刘海里弹出卡片并响一声，可以「10 分钟后再提醒」。Agent 退出、Bangs 重启都不会丢；Bangs 没开着时错过的，下次启动补上并标明晚了多久。还没到点的提醒在 Bot 标签页顶部的 ⏰ 里（选一个取消），今天的也列在日程标签页。
- **多 Bot 协作与互相 `@`**：可以在设置 › Bot 里创建多个不同职责的 Bot（例如「前端」「后端」「调研」），每个 Bot 可选绑定固定工作目录或作为通用助手，各自拥有独立的 `SOUL.md` 和 `MEMORY.md` 并共享 `USER.md`。在任意对话里直接 `@handle` 就能派发或转交任务，Bot 之间也可通过 MCP（`list_bots` / `message_bot`）自动互相通信接力。
- **对话会保存**：关掉刘海、退出 Bangs、重启 Mac，对话都还在，下次接着说（Agent 能接回原来的会话就接回，否则带上前面说过的话重新开始）。右上角的按钮开始新对话，之前的对话在旁边的时钟里，选一个就回去。对话只存在这台 Mac 上，最多保留 50 个，设置 › Bot 里可以全部删除；在那里也可以改工作目录。

### Bangs Live（实时语音看屏助手）

按 `⌥⌘L` 在刘海里直接开启实时语音看屏助手——纯 Swift 原生 WebSocket 实现，无需 Python 或额外插件，填入你自己的 **OpenAI Realtime API** 或 **Google Gemini Live API** Key（存在 macOS 系统钥匙串）即可开聊：

- **全双工语音对话与随时打断**：内置硬件回声消除（AEC），说话自然、随时开口打断，支持切换 AirPods 等音频设备自动恢复；不方便说话时也能直接打字提问。
- **桌面高亮画圈引导**：支持在屏幕上直接画出半透明发光高亮框和提示标签（`screen_guide`），不抢焦点、不接管鼠标，在多显示器下自动对齐当前屏幕。
- **直连编码 Agent 与多 Bot**：可直接用语音询问 Claude Code / Codex 等会话进度、批复普通审批，或直接语音派发任务给任意 Bot。
- **隐私与安全默认收紧**：默认关闭「共享屏幕」和「操控模式」（仅安全引导）；截屏使用应用级过滤自动排除 Bangs 自身窗口及密码管理器、钥匙串、系统设置等敏感应用；高危审批禁止语音直接放行；开启操控模式后随时可双击 `Esc` 急停。

### 手机伴侣 & 远程可视化语音遥控（Android 原生 + iPhone PWA）

在设置 › 手机伴侣 开启本地桥接服务（默认关闭，仅监听局域网 / Tailscale，零云端中转），即可用手机随时盯紧并操控你的 Mac：

- **原生 Android 伴侣 App**（[`Bangs-android.apk`](https://github.com/Wale-Shi/Bangs-releases/releases/latest/download/Bangs-android.apk)，仅 ~1.5 MB）：Kotlin + Jetpack Compose 原生打造，支持局域网 mDNS 自动发现 Mac 与二维码 10 秒配对；适配 Android 15 前台服务保活，审批提醒秒级直达通知栏（锁屏自动脱敏，通知栏「允许」需解锁确认）。
- **iPhone 免安装使用**：iPhone 相机扫码直接在 Safari 打开自带 PWA，点击「分享 → 添加到主屏幕」即可全屏使用。
- **远程可视化触控与键盘操控**（需在 Mac 端显式开启「允许手机远程看屏与操控」，默认关闭）：
  - 仅在手机停留在「遥控」页时按需推流 Mac 实时画面（支持 2 FPS 省流 / 5 FPS 流畅、多显示器切换、横竖屏自适应），离开页面或切后台立即停流，平时零开销。
  - 同时提供**直点模式**（点按即点击、长按右键）、**触控板虚拟光标模式**（单指滑光标 + 拇指左键/双击/右键/滚动，小屏也能精准点小按钮）以及 **1×–3.5× 双指缩放平移**。
  - 内置中英文/Emoji 远程键盘与常用 macOS 快捷键栏（`↵`、`Esc`、`Tab`、`⌘C`/`⌘V`/`⌘Z`/`⌘W`/`⌘Tab`、方向键），硬拦截 Bangs 自身面板、密码管理器及锁屏/注销/强退组合键；Mac 锁屏时自动暂停画面并提示。
- **手机端语音遥控 Mac（接入 Bangs Live）**：在手机「遥控」页实时画面下方直接开启语音，使用手机麦克风（硬件回声消除 + 支持蓝牙耳麦/免提）通过 Mac 的 Bangs Live 引擎实时指挥电脑，API Key 永不离开 Mac 钥匙串。默认「**按住说话**」对讲机省钱模式，可一键切换「**自由通话**」，内置 **3 分钟静音自动挂断 + 30 分钟时长上限 + 切后台/断线自动停止** 防误烧费用。
- **会话审批与多 Bot 同步**：外出配合 Tailscale 即可远程查看所有编码 Agent 进度、查看代码 diff、二次确认审批高危操作、切换多个 Bot 对话及一键切换 Mac 防休眠。

### 插件（预览）

插件用 JavaScript 给 Bangs 加东西：刘海里的一个标签页、剪贴板条目上的动作（比如「解码 JWT」）、Bot 能调用的工具。每个插件是 `~/.bangs/plugins/` 里的一个文件夹，`plugin.json` 写明它出现在哪里、能碰什么，`main.js` 是代码。

- **只能做你批准的事**：在设置 › 插件 里「从文件夹安装…」，先看安装卡片：它会出现在哪里，能碰到什么（联网的域名、钥匙串里的哪一项、会话、剪贴板、日程），每条都写明后果。你点了安装才会运行；更新后要的权限变多，会停下来等你重新批准。
- **单独的进程，用到才加载**：插件跑在 `bangs-plugins` 里（系统自带的 JavaScriptCore，每个插件一个独立环境，只有 `bangs` 这一个对象），碰不到文件、进程和网络；它要的一切都由 Bangs 按权限代办。一段脚本 10 秒不停就被中止。闲置 5 分钟，整个进程退出。
- **联网要声明**：插件只能用 https 访问 `plugin.json` 里写明的域名，跳转到别处也会被拦下；设置 › 插件 里可以一键禁止所有插件联网。Token 之类的密钥存在钥匙串里，只有声明了它的插件能读。
- 界面只能用固定的组件（列表、行、按钮、输入框……），由 Bangs 按自己的样式画，插件不能指定颜色。
- **内置插件「开发者工具」**：设置 › 插件 › 内置插件 里一键安装（同样先看权限卡片）。装好后刘海里多一个「开发者工具」标签页（排在自带的标签页后面，右下角有个绿点），上面一排切换：JSON 格式化、JWT 解码、时间戳换算、Base64 编解码、URL 编解码、颜色换算。粘贴进去下面就出结果，点按钮或一行就复制；粘贴的东西更像另一个工具的输入时（比如在 JSON 里粘了一个 JWT），会提示换过去。每个工具的输入各自记住，换标签页、重开 Bangs 都还在。另外，剪贴板里出现对应的内容时条目上多一个按钮，Bot 也能调用这些工具；都只在本机计算，不联网，只申请「写剪贴板」。
- **让 Bot 做插件**：跟 Bot 说「做个插件，……」。它会读 Bangs 附带的 API 说明和内置插件，把插件写进 `~/.bangs/plugins/<id>/`，再用 `plugin_check` 检查；没问题时 Bangs 在设置 › 插件 里弹出批准卡片，你点了安装才会加载。
- 这一版还不支持：提醒（`notify`）、给会话发消息、读文件、跑命令、Routine 触发和剪贴板自动转换。API 草案见 `design/bot/plugin-api/`。

### 刘海里的工具箱

展开后顶部是一排工具，都是写代码时顺手要用的；不用的可以在设置 › 通用里勾掉，也可以调整顺序：

- **文件搜索**：像 Windows 上的 Everything，⇧⌘F 打开，输入文件名几毫秒出结果，多个词用空格分开，带 `/` 就按路径找（如 `src/index`）；可按文件夹、应用、文档、图片、代码等筛选。回车打开，⌘ 回车在访达中显示，⇧⌘C 复制路径，也可以直接把结果拖到别的 App。第一次使用时点「开始建立索引」：默认索引家目录（不含资源库）、应用程序和 iCloud 云盘，十几万个文件不到一秒建好，之后跟着 macOS 的文件变化通知实时更新，重启后直接读取存好的索引。在设置里可以打开「整盘搜索」（需要完全磁盘访问权限，不含系统卷和外接磁盘）。`node_modules`、`build`、`DerivedData`、`.git`、缓存等目录不收录，名单可以改；应用和照片图库这类文件包不进入内部。只记文件名，不读内容；索引只存在本机，内存一般 10～60 MB。
- **剪贴板历史**：⇧⌘V 打开，直接打字搜索，回车粘贴到前台 App（需要辅助功能权限，没有就只复制），⌘1–9 快速粘贴，⌘P 置顶。能识别文字、链接、代码、颜色、图片、文件。密码管理器标记的内容不保存；默认保留 500 条、30 天，只存在本机。
- **剪贴板转换**：选中一条文字，下方按内容给出能做的转换，右键也有：JSON 格式化或压缩（键的顺序不变）、时间戳和日期互转（秒和毫秒都认）、Base64 和 URL 编解码、`user_name` / `userName` / `UserName` / `user-name` 互换。结果作为新的一条复制，原来那条不动。
- **截图**：选区、窗口、滚动截图。每块屏幕都能框，拖动时显示尺寸；截图进行中再按一次截图快捷键就取消。滚动截图在框选后上下或左右滚动页面即可，自动拼成长图或宽图；滚过头往回滚不会重复，从页面中间开始也可以往上滚，把上面的内容一起拼进来。手不稳时按住空格锁定方向（和别的用法冲突时，可以在设置 › 截图与识字里换成别的键，单独一个 ⌥ 也行）：横着滚就只左右动、竖着滚就只上下动，上下一抖也不会错位；回车完成，esc 取消（需要辅助功能权限）。截完自动复制到剪贴板，刘海里可以存到桌面或放进中转站；也可以每次同时存到桌面或下载（重名时自动编号，不会覆盖）。Bangs 自己留的截图文件保留 7 天，放进中转站的不删。每种截图都可以设快捷键。
- **钉图**：框选一块屏幕钉在原处，浮在所有窗口上，对照着写代码、抄数值都方便；截图后的刘海、剪贴板历史里的图片（右键）也能钉，或者用快捷键把剪贴板里的图片钉出来。拖动移动，滚轮或双指捏合缩放，右键可复制、存到桌面、恢复原始大小、调透明度、一次关掉全部；双击或 esc 关闭。钉图和刘海一样不会出现在截图里。「截图并钉住」和「钉住剪贴板图片」都可以设快捷键。
- **截图识字**：⌥⇧⌘T 框选一块屏幕（只框一行字也行），上面的文字直接复制出来；用 Apple 的本地文字识别，中英文都认，不联网。一段文章会合成整段，代码和列表保留换行；刘海里显示识别结果，可以改一下再复制。
- **划词翻译**：在任何 App 里选中文字，按 ⌥⌘T，译文显示在刘海里：可以复制、朗读、发给 Agent，选在输入框里时还能「替换原文」（适合把自己写的回复翻成英文再发）。默认别的语言都翻成简体中文、简体中文翻成英文，刘海里点目标语言可以临时换一种，设置 › 翻译里可以改。三种翻译方式，在设置 › 翻译里选，刘海里点右上角的名字也能临时换：
  - **macOS 本机翻译**（默认，需要 macOS 15 或更新版本）：第一次用某两种语言时先在设置 › 翻译里点「下载…」，语言包由 macOS 下载；之后完全在本机翻译，不联网。
  - **大模型 API**：填 API 地址、API Key 和模型名，支持 OpenAI 兼容的接口（OpenAI、DeepSeek、通义千问、Kimi、智谱、OpenRouter、本机的 Ollama 和 LM Studio 等，有一键填入）和 Anthropic 的接口。译文边生成边显示；Key 存在「钥匙串」里。选中的文字会发到你填的地址。
  - **本机 Agent（ACP）**：交给这台 Mac 上的编码 Agent 翻译，用它自己的登录和额度，通过 Agent Client Protocol 通信。默认「与 Bot 相同」：用 Bot 的 Agent 和你给它选的模型，在设置 › Bot 里换；也可以单独选 Claude Code、Codex、Antigravity、Qoder，或填自定义命令（如 `gemini --acp`）。翻译另开一个进程，和 Bot 的对话互不影响。Bangs 每次开一个新会话，不给它文件和终端，它要用工具时一律拒绝，这个会话也不会出现在会话列表里；Agent 闲置 5 分钟后退出。
  
  不保存翻译记录。PDF 和终端里被折行的段落会先接回整段再翻（本机翻译）。选中的文字通过辅助功能读取；VS Code 这类读不到的 App，Bangs 替你按一次 ⌘C 取文字，然后马上把剪贴板原样放回，不记进剪贴板历史。截图识字后点「翻译」也能翻译截图里的文字。
- **专注计时**：番茄钟，默认专注 25 分钟、休息 5 分钟，每 4 轮长休息 15 分钟。倒计时显示在刘海里（专注蓝色、休息绿色）；专注时 Agent 跑完只亮灯不展开，休息时告诉你有几个跑完了，等你审批的请求照样弹出。
- **文件中转站**：把文件拖到刘海附近，它就展开接住；之后再从刘海拖到任何地方。
- **发给 Agent**：截图、识别出的文字、中转站里的文件（悬停时的纸飞机）、剪贴板和文件搜索的右键菜单，都能「发给 Agent」：选一个会话，Bangs 把内容（文件就是路径）粘贴到它所在的终端，不替你按回车，补一句话再发出去。需要辅助功能权限；没有的话会把终端切到前面、内容放进剪贴板，按 ⌘V 即可。
- **日程提醒**：读取系统日历，列出今天剩下的日程，开会前 5 分钟弹出提醒；能识别 Zoom、Google Meet、Teams、飞书、腾讯会议的链接，一键入会。
- **防休眠**可以持续 1 小时、直到 Agent 都跑完，或直到你手动关闭。要让 MacBook 合盖后继续运行，在「设置 › 电池」开启「合盖不休眠」。它会在电池和外接电源下停用系统睡眠，包括闲置和手动睡眠。计时结束或退出 Bangs 后仍然生效，打开和关闭都需要管理员授权。
- **系统状态**：CPU、内存和占用最多的进程，Agent 的进程会标出属于哪个 CLI；可选在收起时显示 CPU。

### 不打扰

- **没事就藏起来**：没有任务时缩回刘海里，鼠标移上去才探出来；也可以选「隐藏」，平时和系统刘海一样大，只在需要审批或有提醒时展开。
- **全屏时不打扰**：全屏 App 里只在需要审批时出现，用快捷键仍可调出列表。
- **随叫随到**：默认 ⌥⌘B 在任何地方展开或收起，可以在设置里换成别的组合或关掉。
- **没有刘海也能用**：没有刘海的 Mac，或合盖接外接显示器时，Bangs 住进菜单栏。点一下图标，下方弹出跟随系统浅色、深色的毛玻璃面板，审批和完成提醒也从这里弹出。有刘海的 Mac 也可以在设置里改成放在菜单栏。
- **只在本机**：所有数据都存在本机，零遥测、零云端中转。Bangs 自己只在你主动开启的功能下产生网络通信：① 主动触发的「检查更新」（仅请求 GitHub 最新版本）；② 选择「大模型 API」翻译时发送待翻译文本到你填写的地址；③ 主动开启「手机伴侣」时仅在本机局域网 / Tailscale 监听（远程看屏与手机语音还需单独开启「允许手机远程看屏与操控」；公共 Wi-Fi 建议配合 Tailscale 加密）；④ 主动开启「Bangs Live」时直连你配置的 OpenAI / Gemini 实时接口。Bot 和「本机 Agent」翻译使用你选的 Agent，插件只能访问你批准过的域名。

## 支持 15 种编码 Agent

| 可以在刘海里直接审批 | 显示状态（权限确认回到终端） |
|---|---|
| Claude Code、Codex、Qwen Code、GitHub Copilot CLI、CodeBuddy、Qoder、Qoder CN | Gemini CLI、OpenCode、Cursor、Factory Droid、Kiro CLI、pi、omp、Hermes |

右侧这几个 CLI 的 hooks 只能在「每次调用工具前」拦截，没法只在它真要问你时介入，所以 Bangs 只提醒你「去终端确认」并帮你跳过去；pi 和 omp 本身不询问权限，只显示状态。Hermes 的审批事件只能旁观，同样提醒你回终端确认。

## 安装与下载

| 平台 | 下载地址 | 说明 |
|---|---|---|
| **macOS（Apple Silicon，macOS 14+）** | [下载最新版 `Bangs-<版本>-arm64.zip`](https://github.com/Wale-Shi/Bangs-releases/releases/latest) | 解压后将 `Bangs.app` 拖入「应用程序」 |
| **Android 伴侣 App（Android 8.0+）** | [直接下载 `Bangs-android.apk`（~1.5 MB）](https://github.com/Wale-Shi/Bangs-releases/releases/latest/download/Bangs-android.apk) | 原生客户端，扫码配对 Mac，支持后台审批、远程看屏操控与语音遥控 |
| **iPhone / iPad（PWA）** | 无需下载安装包 | Mac 开启「手机伴侣」后用相机扫码，在 Safari 点击「分享 → 添加到主屏幕」 |

### macOS 首次安装步骤

1. 从 [Releases](https://github.com/Wale-Shi/Bangs-releases/releases/latest) 下载 `Bangs-<版本>-arm64.zip`，解压后把 `Bangs.app` 拖进「应用程序」。
2. 安装包还没有经过 Apple 公证，首次打开会被拦下：在「系统设置 → 隐私与安全性」底部点「仍要打开」，或运行
   ```sh
   xattr -dr com.apple.quarantine /Applications/Bangs.app
   ```
3. 首次启动会打开设置窗口（之后右键刘海或菜单栏图标 →「设置…」），为你用的 CLI 点「安装」；也可以在终端运行 `/Applications/Bangs.app/Contents/MacOS/Bangs --install-hooks`，一次装好所有检测到的 CLI（后面跟名字只装这几个，如 `--install-hooks pi omp`；已是最新的会跳过）。`--hook-status` 只查看每个 CLI 的 hooks 状态，不做任何改动。Codex 会在下次启动时请你确认新的 hooks，确认前它不会运行。

**更新**：从 0.5.0 起，在设置 › 关于与更新里点「检查更新」，有新版本就「更新并重启」；也可以打开「每天自动检查更新」，有新版本时刘海会提示一次。新版本必须和当前 Bangs 用同一张证书签名才会安装，所以屏幕录制等权限和各 CLI 的 hooks 都会保留，也不用重新信任。0.5.0 之前的版本需要手动下载安装一次 0.5.0。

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
- 会话进程退出，Bangs 就把它从刘海里移除。Codex 桌面 App 的所有对话共用一个常驻进程，异常结束时不会退出，Bangs 就看会话记录：这一轮写了「完成」或「出错」就跟着结束；10 分钟既没有事件、记录也没更新、也没有正在跑的命令，就标成「可能已异常结束」（关掉终端后残留在后台的 CLI 进程同样处理）。
- Codex 自己在后台开的会话不会出现在刘海里：给对话起标题、审批复核（guardian）、子 Agent、以及标明「app-generated」的请求。你自己的对话和自动化任务照常显示。
- 不想让某些会话出现在刘海里：给它的进程设置环境变量 `BANGS_IGNORE=1`。[Muster](https://github.com/Wale-Shi/Muster) 启动的 Agent（`MUSTER_AGENT=1`）会自动跳过。
- 文件搜索用 `getattrlistbulk` 多线程读目录、FSEvents 跟踪变化，索引存在 `~/Library/Application Support/Bangs/FileIndex/`（只有你能读）；关掉文件搜索会删除它。
- 打开「读取 Claude Code 的用量上限」后，`~/.claude/settings.json` 的 `statusLine` 改为 `bangs-hook claude statusline`，你原来的状态栏存在 `~/.bangs/claude-statusline.json`，由它照常运行；关闭时原样写回。
- Bot 的 Agent 由 Bangs 以 ACP 启动（`BANGS_IGNORE=1`，不出现在会话列表里），并给它一个 MCP 服务器 `Bangs.app/Contents/Helpers/bangs-mcp`。`bangs-mcp` 自己不存任何东西，每次工具调用都通过同一个 Unix socket 问 Bangs；Bangs 每次启动生成一个随机令牌只交给自己的 Bot，别的程序找到 socket 也读不到这些。
- 插件在 `Bangs.app/Contents/Helpers/bangs-plugins` 里运行，Bangs 用到插件时才启动它，通过标准输入输出一行一个 JSON 通信；插件的每次 `bangs.*` 调用都由 Bangs 按 `plugin.json` 的权限检查后代办。批准记录在 `~/Library/Application Support/Bangs/plugins.json`，插件自己的存储在同目录的 `plugin-data/`，密钥在钥匙串（「Bangs 插件 <id>」）。
- 所有数据只在本机；Bangs 只在你主动打开的「检查更新」，和你选了「大模型 API」翻译时联网（发到你填的地址）。你安装的插件只能访问它声明、你批准过的域名。


## English

Bangs ("刘海", the notch's nickname in Chinese, is *bangs* in English) turns the MacBook notch into a status light for every coding agent on your Mac: Claude Code, Codex, Gemini CLI, Qwen Code, OpenCode, GitHub Copilot CLI, Cursor, Factory Droid, Kiro, CodeBuddy, Qoder, Qoder CN, pi, omp and Hermes Agent.

**One icon tells you everything.** Inspired by the iPhone Duo's combined signal, Wi-Fi and battery icon, Bangs folds the state of all your agents into a single glyph beside the notch: an open ring shows what the agents are doing (a bright arc runs round it while they work, it fills when a turn ends, turns orange when one needs your approval, and counts down before a meeting); Bangs' face in the middle sleeps when nothing runs and looks around while agents work; and a dot per session sits in the ring's gap: pulsing while running, orange while waiting for you, green once finished. Colour is kept for the moments that need you; everything else is monochrome and still. In the notch itself Bangs speaks more directly: the agent that matters most on the left (with a count of the other sessions), and on the right three bars stretching in turn while it works, orange when it waits for you, a green tick when it is done; a meeting's countdown ring and four load dots join them when there is a meeting or a load to show.

Click it to see every session and jump to its terminal, or search every past session of Claude Code, Codex, Gemini CLI, CodeBuddy, OpenCode, pi and omp (titles, prompts, replies, commands, session IDs) and resume one in a new terminal window. When an agent asks for permission, allow or deny it right in the notch, or from any app with ⌥⌘↩ / ⌥⌘⌫ (held only while a request waits). File edits show as a diff with line numbers (Claude Code's Edit/Write, Codex's apply_patch and the like), and risky requests are flagged with the reason: a force push, deleting outside the project, `curl | sh`, `sudo`, editing keys. Commands are read word by word as the shell would, so a quoted `rm -rf /` is not flagged, and a dangerous request can only be allowed with a click. If you turn it on, "allow for this session" stops asking about the same kind of request for the rest of a session, narrowly scoped (a program and its subcommand, edits inside the project, a tool by name) and never for anything flagged. The session list shows how much of each CLI's 5-hour and weekly limits is used and how full each session's context is (Codex from its own logs; Claude Code through an opt-in relay of its status line that keeps your own status line), and when a turn ends in a git checkout, what it changed (`+142 −37`), with a diff per file. The Bot in the notch can also, if you turn them on, use a browser you can watch (Playwright MCP) and operate your apps through Accessibility, in the background where it can, asking once per app and conversation, with a stop button over the app while it works. Screenshots, recognized text, shelf files and clipboard items can be sent to an agent: pasted into its terminal, without pressing Return. Open it and it is also a toolbox: Everything-style file search by name (⇧⌘F, results in milliseconds, kept current with FSEvents; home folder by default, the whole disk optionally), clipboard history (⇧⌘V) with one-click developer conversions (JSON, timestamps, Base64, URL encoding, naming styles), region, window and scrolling screenshots (down, back up, or sideways), screenshots or clipboard images pinned over every window (drag, scroll to zoom, set the opacity), on-device text recognition (⌥⇧⌘T), select-to-translate (⌥⌘T: the selection in any app, translated in the notch, to copy, read aloud, send to an agent or write back over the selection; by macOS's own on-device translation, by a model at an OpenAI-compatible or Anthropic API address you give, or by a coding agent on your Mac over the Agent Client Protocol), a focus timer that keeps finished agents from interrupting you, a file shelf, meeting reminders, keep-awake and system load. On a Mac without a notch it lives in the menu bar as a native, light-or-dark panel, and ⌥⌘B opens it from anywhere. It works through each CLI's official hooks, which you install from Bangs' settings (only Bangs' own entries are added, with a backup); if Bangs is not running, the hook exits silently. Nothing leaves your Mac, except the update check you turn on and, if you choose a model API for translation, the text you translate, sent to the address you gave.

Press ⌥⌘K to ask the **Bot**: a personal assistant in the notch that thinks with a coding agent already on your Mac (Claude Code, Codex, Antigravity or Qoder over the Agent Client Protocol, with its own login and the model you pick; any other ACP agent as a custom command). Name it, and shape it with `SOUL.md`, `USER.md` and `MEMORY.md` in `~/.bangs/bot/`, which it reads at the start of each session and updates when you ask it to remember something. By default it lets its agent act without asking, except for what looks dangerous; Settings › Bot turns that off. Through Bangs' MCP server (`bangs-mcp`) it can see your sessions and their last changes, today's meetings, the file index and, if you allow it, the clipboard history; it always asks before pasting anything into a session.

**Multi-Bot Collaboration, Bangs Live & Mobile Remote Control.** Create multiple named Bots with optional per-Bot working directories and collaborate across them via `@handle` mentions and MCP (`list_bots` / `message_bot`). Press `⌥⌘L` for **Bangs Live** — a pure-Swift real-time voice & screen guidance assistant powered by your own OpenAI Realtime or Google Gemini Live API key (stored in macOS Keychain), featuring full-duplex voice, on-screen highlight boxes, voice Agent/Bot control, and strict privacy defaults. Enable **Mobile Companion** to pair the native **Android Companion App** ([download `Bangs-android.apk`](https://github.com/Wale-Shi/Bangs-releases/releases/latest/download/Bangs-android.apk), ~1.5 MB) or iPhone Safari PWA directly over LAN or Tailscale (zero cloud relay): receive instant lock-screen-safe approval alerts, monitor sessions & Bots, and — when explicitly enabled on Mac — control your Mac visually with live screen preview (Direct Tap / Trackpad Cursor / Zoom & Pan + Remote Keyboard) and mobile-proxied Bangs Live voice control.

**Plugins** (preview) add a notch tab, actions on clipboard items and tools for the Bot, written in JavaScript: a folder in `~/.bangs/plugins/` with a `plugin.json` that declares where it shows up and what it may touch. Nothing runs until you approve it on the install card, and an update that asks for more stops until you approve again. Plugins run in a separate `bangs-plugins` process (the system's JavaScriptCore, one context per plugin, nothing but a `bangs` object), loaded on first use and gone after five idle minutes; everything they do outside JavaScript is done by Bangs after checking their permissions. They may reach only the https hosts they declare, and a single switch in Settings turns plugin networking off.

To keep a MacBook running with its lid closed, open Bangs’ **Settings › Battery** and enable **合盖不休眠**. This also disables idle and manual sleep on both battery and AC power. It stays in effect after a keep-awake timer ends or Bangs quits. macOS asks for administrator authorization when you turn it on or off.

## 致谢

- 刘海窗口的穿透点击与形状参考了 [vibe-notch](https://github.com/farouqaldori/vibe-notch)（Apache-2.0）的做法；没有使用任何 GPL 刘海项目的代码。
- 各 CLI 的 logo 来自 [lobe-icons](https://github.com/lobehub/lobe-icons)（MIT），Factory 的来自其官网，omp 的来自 [oh-my-pi](https://github.com/can1357/oh-my-pi) 仓库；logo 是各自所有者的商标，这里只用来标明会话属于哪个工具。

---

这个仓库只放 Bangs 的安装包和介绍，Bangs 也从这里检查更新。官网：[bangs.bearich.top](https://bangs.bearich.top/)。问题和建议欢迎在 [Issues](https://github.com/Wale-Shi/Bangs-releases/issues) 里提。
