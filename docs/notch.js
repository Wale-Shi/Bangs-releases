// Draws Bangs' notch as HTML, the same shapes and sizes as the app (in points × u px), for the promo images, the video
// and the website. Everything is a pure function of its options and the time t, so a frame can be rendered for any t.
(function () {
  const C = {
    ink: '#FAFAFA', muted: '#8E8E93', dim: '#5C5C61', wash: 'rgba(255,255,255,0.10)',
    warn: '#F5A623', ok: '#30C46C', meet: '#5494FF', danger: '#FF5353',
  };
  const HAIR = 'M21 50 C21 29 34 19 50 19 C66 19 79 29 79 50 L72.5 44 L66 51 L58 43.5 L50 51 L42 43.5 L34 51 L27.5 44 Z';
  const FONT = "-apple-system, 'SF Pro Text', 'PingFang SC', 'Helvetica Neue', sans-serif";

  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const ease = (k) => (k = clamp(k), k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
  // A spring that settles with a little overshoot, like the island opening.
  const spring = (k) => (k = clamp(k), 1 - Math.exp(-6 * k) * Math.cos(9 * k) + (k >= 1 ? 0 : 0));
  const phase = (t, from, to) => clamp((t - from) / (to - from));

  // The island outline: shoulders (ears) at the top, rounded bottom corners.
  function islandPath(w, h, ear, r) {
    r = Math.max(0, Math.min(r, (h - ear) / 2, (w - ear * 2) / 2));
    return `M0 0 Q${ear} 0 ${ear} ${ear} L${ear} ${h - r} Q${ear} ${h} ${ear + r} ${h} L${w - ear - r} ${h} ` +
      `Q${w - ear} ${h} ${w - ear} ${h - r} L${w - ear} ${ear} Q${w - ear} 0 ${w} 0 Z`;
  }

  // Three bars stretching one after another.
  function bars(u, t, color, k) {
    let s = '';
    for (let i = 0; i < 3; i++) {
      const p = (t / 0.9 - i / 6) * 2 * Math.PI;
      const sy = 0.3 + 0.7 * (0.5 - 0.5 * Math.cos(p));
      s += `<div style="width:${3 * u * k}px;height:${13 * u * k}px;border-radius:${1.5 * u * k}px;background:${color};transform:scaleY(${sy.toFixed(3)})"></div>`;
    }
    return `<div style="display:flex;gap:${2 * u * k}px;align-items:center;justify-content:center;height:${13 * u * k}px">${s}</div>`;
  }

  function tick(u, k) {
    const d = 13 * u * k;
    return `<svg width="${d}" height="${d}" viewBox="0 0 26 26"><circle cx="13" cy="13" r="13" fill="${C.ok}"/><path d="M7.5 13.5l3.6 3.6 7.4-8.2" fill="none" stroke="#06210f" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }

  function ring(u, left, color) {
    const d = 19 * u, r = 8.5 * u, c = 2 * Math.PI * r, sw = 2 * u;
    return `<svg width="${d}" height="${d}" style="position:absolute;left:50%;top:50%;margin:${-d / 2}px 0 0 ${-d / 2}px">` +
      `<circle cx="${d / 2}" cy="${d / 2}" r="${r}" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="${sw}"/>` +
      `<circle cx="${d / 2}" cy="${d / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" ` +
      `stroke-dasharray="${(left * c).toFixed(2)} ${c}" transform="rotate(-90 ${d / 2} ${d / 2})"/></svg>`;
  }

  function dots(u, usage, k) {
    const lit = Math.min(4, Math.floor(usage * 100 / 25));
    const color = lit >= 4 ? C.danger : lit === 3 ? C.warn : C.ink;
    let s = '';
    for (let i = 0; i < 4; i++) s += `<div style="width:${2.6 * u * k}px;height:${2.6 * u * k}px;border-radius:50%;background:${i < lit ? color : 'rgba(255,255,255,0.22)'}"></div>`;
    return `<div style="display:flex;gap:${1.5 * u * k}px;justify-content:center">${s}</div>`;
  }

  // The right of the closed notch. s: {activity: 'working'|'asking'|'done', meeting: left 0–1, usage: 0–1, text: {value, color}}
  function status(u, t, s) {
    if (s.text) return `<div style="font:600 ${11.5 * u}px/1 ${FONT};font-variant-numeric:tabular-nums;color:${s.text.color || C.ink};letter-spacing:${0.2 * u}px">${s.text.value}</div>`;
    const meeting = s.meeting != null, usage = s.usage != null;
    const k = meeting && usage ? 0.5 : meeting ? 0.58 : usage ? 0.78 : 1;
    let inner = '';
    if (s.activity === 'done') inner += tick(u, k);
    else if (s.activity) inner += bars(u, t, s.activity === 'asking' ? C.warn : C.ink, k);
    if (usage) inner += dots(u, s.usage, meeting ? 0.8 : 1);
    const stack = `<div style="display:flex;flex-direction:column;align-items:center;gap:${(meeting ? 2 : 3) * u}px">${inner}</div>`;
    const color = s.meetingColor || (s.meeting > 0.3 ? C.meet : C.warn);
    return `<div style="position:relative;width:${19 * u}px;height:${19 * u}px;display:flex;align-items:center;justify-content:center">${meeting ? ring(u, s.meeting, color) : ''}${stack}</div>`;
  }

  function logo(u, name, badge, size = 14) {
    const src = (window.BANGS_LOGOS || {})[name] || '';
    const b = badge ? `<div style="position:absolute;right:${-6 * u}px;bottom:${-4 * u}px;min-width:${11 * u}px;height:${9 * u}px;padding:0 ${2.5 * u}px;box-sizing:border-box;border-radius:${4.5 * u}px;background:#3D3D3D;color:#fff;font:700 ${7.5 * u}px/${9 * u}px ${FONT};text-align:center">+${badge}</div>` : '';
    return `<div style="position:relative;width:${size * u}px;height:${size * u}px"><img src="${src}" style="width:100%;height:100%;object-fit:contain">${b}</div>`;
  }

  // Bangs' face alone: the fringe and two eyes that look towards (lx, ly), or closed.
  function face(u, look = [0, 0], asleep = false, size = 17) {
    const w = size * u, h = size * u * 56 / 64;
    const eyes = asleep
      ? [38, 62].map((x) => `<path d="M${x - 6} 63 Q${x} 68 ${x + 6} 63" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`).join('')
      : [38, 62].map((x) => `<circle cx="${x + look[0]}" cy="${63 + look[1]}" r="6" fill="${C.ink}"/>`).join('');
    return `<svg width="${w}" height="${h}" viewBox="18 16 64 56"><path d="${HAIR}" fill="${C.ink}"/>${eyes}</svg>`;
  }

  // The whole island. o: {u, notch: pt, height: pt, side: pt, width (open, pt), openHeight (pt), ear, radius, left, right, content, contentOpacity, t}
  function island(o) {
    const u = o.u, h = o.height || 32, notch = o.notch || 185;
    const width = o.width != null ? o.width : notch + 2 * (o.side || 0);
    const total = h + (o.openHeight || 0);
    const ear = o.ear != null ? o.ear : (o.openHeight ? 14 : 6);
    const radius = o.radius != null ? o.radius : (o.openHeight ? 24 : 10);
    const W = (width + 2 * ear) * u, H = total * u;
    const side = o.width != null ? 30 : (o.side || 0);
    let header = '';
    if (o.left) header += `<div style="position:absolute;left:${ear * u}px;top:0;width:${side * u}px;height:${h * u}px;display:flex;align-items:center;justify-content:center;opacity:${o.headerOpacity ?? 1}">${o.left}</div>`;
    if (o.right) header += `<div style="position:absolute;right:${ear * u}px;top:0;width:${side * u}px;height:${h * u}px;display:flex;align-items:center;justify-content:center;opacity:${o.headerOpacity ?? 1}">${o.right}</div>`;
    const content = o.content ? `<div style="position:absolute;left:${(ear + 20) * u}px;right:${(ear + 20) * u}px;top:${(h + 4) * u}px;opacity:${o.contentOpacity ?? 1}">${o.content}</div>` : '';
    return `<div style="position:relative;width:${W}px;height:${H}px;font-family:${FONT}">` +
      `<svg width="${W}" height="${H}" viewBox="0 0 ${W / u} ${H / u}" style="position:absolute;left:0;top:0"><path d="${islandPath(width + 2 * ear, total, ear, radius)}" fill="#000"/></svg>` +
      header + content + `</div>`;
  }

  function pill(u, title, style, pressed) {
    const bg = style === 'warn' ? C.warn : style === 'primary' ? C.ink : C.wash;
    const fg = style === 'plain' ? C.ink : '#000';
    return `<div style="display:inline-block;padding:${5 * u}px ${13 * u}px;border-radius:${20 * u}px;background:${bg};color:${fg};font:${style === 'plain' ? 400 : 600} ${12 * u}px/1.2 ${FONT};transform:scale(${pressed ? 0.94 : 1});filter:brightness(${pressed ? 0.85 : 1})">${title}</div>`;
  }

  // Waiting for your approval, as the island shows it.
  function approvalCard(u, o) {
    const en = !!o.en;
    const heading = en ? `${o.agent} wants to run a command` : `${o.agent} 想执行命令`;
    const more = o.more ? (en ? `+${o.more} more` : `还有 ${o.more} 个`) : '';
    return `<div style="color:${C.ink}">` +
      `<div style="display:flex;align-items:baseline;gap:${8 * u}px;font:600 ${13.5 * u}px/1.3 ${FONT}">${heading}<span style="font-weight:400;font-size:${11.5 * u}px;color:${C.muted}">${o.project}</span>` +
      (more ? `<span style="margin-left:auto;font-weight:400;font-size:${11 * u}px;color:${C.warn}">${more}</span>` : '') + `</div>` +
      `<div style="margin-top:${8 * u}px;font:400 ${12 * u}px/1.4 'SF Mono', ui-monospace, Menlo, monospace"><span style="color:${C.warn}">$</span> ${o.command}</div>` +
      `<div style="margin-top:${14 * u}px;display:flex;justify-content:flex-end;gap:${6 * u}px">${pill(u, en ? 'Deny' : '拒绝', 'plain')}${pill(u, en ? 'In Terminal' : '在终端处理', 'plain')}${pill(u, en ? 'Allow' : '允许', 'warn', o.pressed)}</div></div>`;
  }

  function finishedCard(u, o) {
    const en = !!o.en;
    return `<div style="color:${C.ink}">` +
      `<div style="display:flex;align-items:baseline;gap:${8 * u}px;font:600 ${13.5 * u}px/1.3 ${FONT}">${en ? `${o.agent} finished` : `${o.agent} 完成了`}<span style="font-weight:400;font-size:${11.5 * u}px;color:${C.muted}">${o.project}</span></div>` +
      `<div style="margin-top:${6 * u}px;font:400 ${12 * u}px/1.5 ${FONT};color:${C.muted}">${o.message}</div>` +
      `<div style="margin-top:${12 * u}px;display:flex;justify-content:flex-end">${pill(u, en ? 'Open Terminal' : '跳到终端', 'primary')}</div></div>`;
  }

  function reminderCard(u, o) {
    return `<div style="color:${C.ink}">` +
      `<div style="display:flex;align-items:baseline;gap:${8 * u}px;font:600 ${13.5 * u}px/1.3 ${FONT}">${o.title}<span style="font-weight:${o.started ? 600 : 400};font-size:${11.5 * u}px;color:${o.started ? C.danger : C.meet}">${o.when}</span></div>` +
      `<div style="margin-top:${4 * u}px;font:400 ${11.5 * u}px/1.5 ${FONT};color:${C.muted}">${o.detail}</div>` +
      `<div style="margin-top:${12 * u}px;display:flex;justify-content:flex-end;gap:${6 * u}px">${pill(u, '知道了', 'plain')}${pill(u, '加入', 'warn')}</div></div>`;
  }

  // One row of the session list.
  function sessionRow(u, t, o) {
    const trailing = o.status === 'working'
      ? `<span style="font:400 ${11 * u}px ${FONT};color:${C.dim};font-variant-numeric:tabular-nums">${o.time}</span><span style="display:inline-block;width:${11 * u}px;height:${11 * u}px;border-radius:50%;border:${1.6 * u}px solid rgba(140,140,250,0.25);border-top-color:#8C8CF8;transform:rotate(${(t * 360) % 360}deg)"></span>`
      : o.status === 'approval' ? `<span style="font:500 ${11 * u}px ${FONT};color:${C.warn}">待审批</span>`
        : `<span style="font:500 ${11 * u}px ${FONT};color:${C.ok}">完成</span>`;
    return `<div style="display:flex;align-items:center;gap:${11 * u}px;padding:${7 * u}px 0">${logo(u, o.logo, 0, 16)}` +
      `<div style="flex:1;min-width:0"><div style="font:500 ${13 * u}px/1.3 ${FONT};color:${C.ink};white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${o.project}<span style="font-weight:400;font-size:${12 * u}px;color:${C.muted};margin-left:${6 * u}px">${o.prompt}</span></div>` +
      `<div style="font:400 ${11 * u}px/1.4 'SF Mono', ui-monospace, monospace;color:${C.muted};white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${o.activity}</div></div>` +
      `<div style="display:flex;align-items:center;gap:${6 * u}px">${trailing}</div></div>`;
  }


  // ── Added with Bangs 0.18: the Bot, the diff in an approval, the tab bar, 开发者工具. ──

  const MONO = "'SF Mono', ui-monospace, Menlo, monospace";
  const tag = (u, text, color) => `<span style="display:inline-block;padding:${1.5 * u}px ${6 * u}px;border-radius:${8 * u}px;background:${color}22;color:${color};font:600 ${10 * u}px/1.3 ${FONT}">${text}</span>`;

  // The Bot's orb: a turning ring of colour while it works, orange while it waits, a green dot once done.
  function orb(u, t, state = 'running', size = 13) {
    const d = size * u;
    if (state === 'asking') return `<div style="width:${d}px;height:${d}px;border-radius:50%;background:${C.warn};opacity:${0.75 + 0.25 * Math.cos(t * 2 * Math.PI / 0.9)}"></div>`;
    if (state === 'done') return `<div style="width:${d}px;height:${d}px;display:flex;align-items:center;justify-content:center"><div style="width:${d * 0.62}px;height:${d * 0.62}px;border-radius:50%;background:${C.ok}"></div></div>`;
    const w = 3.3 * u * size / 13;
    return `<div style="width:${d}px;height:${d}px;border-radius:50%;background:conic-gradient(from ${(t * 300) % 360}deg,#8C8CF8,#57B8FF,#C9A6FF,#8C8CF8);` +
      `-webkit-mask:radial-gradient(circle,transparent ${d / 2 - w - 0.5}px,#000 ${d / 2 - w}px);mask:radial-gradient(circle,transparent ${d / 2 - w - 0.5}px,#000 ${d / 2 - w}px)"></div>`;
  }

  // The closed island while the Bot works: both sides 92 pt, the orb and its name left, what it is doing right.
  function botPill(u, t, o) {
    const left = `<div style="display:flex;align-items:center;gap:${6 * u}px;width:${92 * u}px;padding-left:${12 * u}px;box-sizing:border-box">${orb(u, t, o.state)}` +
      `<span style="font:500 ${11 * u}px ${FONT};color:${C.ink}">${o.name || 'Bangs'}</span></div>`;
    const right = `<div style="display:flex;align-items:center;justify-content:flex-end;gap:${5 * u}px;width:${92 * u}px;padding-right:${12 * u}px;box-sizing:border-box;white-space:nowrap">` +
      `<span style="font:400 ${11 * u}px ${FONT};color:${o.state === 'asking' ? C.warn : C.muted}">${o.doing}</span>` +
      (o.seconds != null ? `<span style="font:400 ${11 * u}px ${FONT};color:${C.dim};font-variant-numeric:tabular-nums">${o.seconds}s</span>` : '') + `</div>`;
    return { left, right };
  }

  // A small line icon for the tab bar (64 × 64 strokes).
  const ICONS = {
    sessions: '<rect x="8" y="14" width="48" height="36" rx="6"/><path d="M18 28l6 5-6 5M30 40h12"/>',
    bot: '<path d="M32 8l5 15 15 5-15 5-5 15-5-15-15-5 15-5z"/>',
    files: '<path d="M16 8h22l12 12v36H16z"/><circle cx="31" cy="36" r="7"/><path d="M36 41l7 7"/>',
    clip: '<rect x="14" y="10" width="36" height="46" rx="6"/><path d="M24 10V6h16v4M23 26h18M23 34h18"/>',
    shelf: '<path d="M10 24l22-12 22 12-22 12z"/><path d="M10 34l22 12 22-12"/>',
    shot: '<path d="M10 22V12h10M44 12h10v10M54 42v10H44M20 52H10V42"/>',
    focus: '<circle cx="32" cy="34" r="20"/><path d="M32 22v12l8 6M26 8h12"/>',
    cal: '<rect x="10" y="14" width="44" height="40" rx="7"/><path d="M10 26h44M22 8v10M42 8v10"/>',
    cpu: '<rect x="18" y="18" width="28" height="28" rx="5"/><path d="M26 10v8M38 10v8M26 46v8M38 46v8M10 26h8M10 38h8M46 26h8M46 38h8"/>',
    tools: '<path d="M40 10a12 12 0 0 0-12 16L10 44l10 10 18-18a12 12 0 0 0 16-12l-8 4-6-6z"/>',
  };
  function icon(u, name, color = C.muted, size = 13) {
    return `<svg width="${size * u}" height="${size * u}" viewBox="0 0 64 64" style="fill:none;stroke:${color};stroke-width:5;stroke-linecap:round;stroke-linejoin:round">${ICONS[name] || ''}</svg>`;
  }
  // The row of tabs at the top of the open island; the chosen one is a pill with its title, a plugin's tab has a green dot.
  function tabBar(u, active, title, plugins = []) {
    const names = ['sessions', 'bot', 'files', 'clip', 'shelf', 'shot', 'focus', 'cal', 'cpu', ...plugins];
    const items = names.map((n) => {
      const dot = plugins.includes(n) ? `<span style="position:absolute;right:${1 * u}px;bottom:${1 * u}px;width:${4 * u}px;height:${4 * u}px;border-radius:50%;background:${C.ok}"></span>` : '';
      if (n === active) return `<span style="position:relative;display:inline-flex;align-items:center;gap:${4 * u}px;padding:${3.5 * u}px ${8 * u}px;border-radius:${12 * u}px;background:rgba(255,255,255,0.14);font:600 ${11 * u}px ${FONT};color:${C.ink}">${icon(u, n, C.ink, 12)}${title}${dot}</span>`;
      return `<span style="position:relative;display:inline-flex;padding:${3.5 * u}px ${4 * u}px">${icon(u, n, C.muted, 12)}${dot}</span>`;
    }).join('');
    return `<div style="display:flex;align-items:center;gap:${3 * u}px">${items}</div>`;
  }

  // An approval that edits a file: what changes, with line numbers, marked by risk; the keyboard shortcut on the button.
  function diffApprovalCard(u, o) {
    const en = !!o.en;
    const row = (n, sign, text) => {
      const bg = sign === '-' ? 'rgba(255,83,83,0.16)' : sign === '+' ? 'rgba(48,196,108,0.16)' : 'transparent';
      const fg = sign === '-' ? '#FF8A8A' : sign === '+' ? '#7BE0A2' : C.muted;
      return `<div style="display:flex;background:${bg};font:400 ${10.5 * u}px/1.55 ${MONO}"><span style="width:${26 * u}px;text-align:right;color:${C.dim};padding-right:${8 * u}px">${n}</span><span style="width:${10 * u}px;color:${fg}">${sign === ' ' ? '' : sign}</span><span style="color:${sign === ' ' ? C.muted : C.ink};white-space:pre">${text}</span></div>`;
    };
    return `<div style="color:${C.ink}">` +
      `<div style="display:flex;align-items:center;gap:${8 * u}px;font:600 ${13.5 * u}px/1.3 ${FONT}">${en ? `${o.agent} wants to edit a file` : `${o.agent} 想修改文件`}${o.risk ? tag(u, o.risk, C.warn) : ''}<span style="font-weight:400;font-size:${11.5 * u}px;color:${C.muted}">${o.project}</span></div>` +
      `<div style="margin-top:${7 * u}px;display:flex;justify-content:space-between;font:400 ${11 * u}px ${MONO};color:${C.muted}"><span>${o.file}</span><span><span style="color:${C.ok}">+${o.add}</span> <span style="color:${C.danger}">−${o.del}</span></span></div>` +
      `<div style="margin-top:${6 * u}px;border-radius:${8 * u}px;background:rgba(255,255,255,0.05);padding:${4 * u}px 0;overflow:hidden">${o.lines.map((l) => row(...l)).join('')}</div>` +
      `<div style="margin-top:${12 * u}px;display:flex;justify-content:flex-end;gap:${6 * u}px">${pill(u, en ? 'Deny' : '拒绝', 'plain')}${pill(u, en ? 'In Terminal' : '在终端处理', 'plain')}${pill(u, (en ? 'Allow' : '允许') + ' <span style="opacity:.55;font-weight:500">⌥⌘↩</span>', 'warn', o.pressed)}</div></div>`;
  }

  // The finished card with what the turn changed.
  function finishedChanges(u, o) {
    const en = !!o.en;
    return `<div style="color:${C.ink}">` +
      `<div style="display:flex;align-items:baseline;gap:${8 * u}px;font:600 ${13.5 * u}px/1.3 ${FONT}">${en ? `${o.agent} finished` : `${o.agent} 完成了`}<span style="font-weight:400;font-size:${11.5 * u}px;color:${C.muted}">${o.project}</span>` +
      `<span style="margin-left:auto;font:500 ${11 * u}px ${MONO}"><span style="color:${C.ok}">+${o.add}</span> <span style="color:${C.danger}">−${o.del}</span> <span style="color:${C.muted}">· ${en ? `${o.files} files` : `${o.files} 个文件`}</span></span></div>` +
      `<div style="margin-top:${6 * u}px;font:400 ${12 * u}px/1.5 ${FONT};color:${C.muted}">${o.message}</div>` +
      `<div style="margin-top:${12 * u}px;display:flex;justify-content:flex-end;gap:${6 * u}px">${pill(u, en ? 'OK' : '知道了', 'plain')}${pill(u, en ? 'Open Session' : '打开会话', 'primary')}</div></div>`;
  }

  // A session card under a Bot reply.
  function chip(u, logoName, title, note, noteColor) {
    return `<span style="display:inline-flex;align-items:center;gap:${5 * u}px;padding:${4 * u}px ${8 * u}px;border-radius:${8 * u}px;background:rgba(255,255,255,0.07);font:600 ${11 * u}px ${FONT};color:${C.ink}">` +
      `${logo(u, logoName, 0, 11)}${title}<span style="font-weight:400;color:${noteColor || C.muted}">${note}</span></span>`;
  }

  // The Bot's tab: your question, the folded tools, the reply revealed up to `shown` characters (the newest blurred).
  function botConversation(u, t, o) {
    const reply = o.reply || '', n = Math.floor(o.shown ?? reply.length), settled = n >= [...reply].length;
    let text = '';
    [...reply].slice(0, n).forEach((ch, i) => {
      const age = n - i;
      text += age > 10 || settled ? (ch === '\n' ? '<br>' : ch) : `<span style="opacity:${0.15 + 0.85 * age / 11};filter:blur(${(1 - age / 11) * 3}px)">${ch === '\n' ? '<br>' : ch}</span>`;
    });
    const tools = o.tools ? `<div style="margin-top:${10 * u}px;font:400 ${11 * u}px ${FONT};color:${C.muted};display:flex;align-items:center;gap:${5 * u}px">` +
      (o.tools.done ? `<span style="color:${C.ok}">✓</span>` : orb(u, t, 'running', 9)) + `${o.tools.text}</div>` : '';
    return `<div style="color:${C.ink}">` +
      `<div style="display:flex;align-items:center;gap:${6 * u}px;font:600 ${13 * u}px ${FONT}"><span style="width:${16 * u}px;height:${16 * u}px;border-radius:50%;background:#3A2E5C;display:inline-flex;align-items:center;justify-content:center">${icon(u, 'bot', '#C9A6FF', 10)}</span>${o.name || 'Bangs'}</div>` +
      `<div style="margin-top:${8 * u}px;display:flex;justify-content:flex-end"><span style="padding:${5 * u}px ${10 * u}px;border-radius:${12 * u}px;background:rgba(255,255,255,0.12);font:500 ${12 * u}px ${FONT}">${o.question}</span></div>` +
      tools +
      `<div style="margin-top:${8 * u}px;font:400 ${12.5 * u}px/1.6 ${FONT};min-height:${40 * u}px">${text}</div>` +
      (o.chips && n >= reply.length ? `<div style="margin-top:${8 * u}px;display:flex;gap:${6 * u}px;flex-wrap:wrap;opacity:${o.chipsOpacity ?? 1}">${o.chips.map((c) => chip(u, ...c)).join('')}</div>` : '') +
      `</div>`;
  }

  // 开发者工具: the switcher, the pasted text and the formatted result.
  function devtoolsPanel(u, o) {
    const en = !!o.en;
    const tools = en ? ['JSON', 'JWT', 'Time', 'Base64', 'URL', 'Color'] : ['JSON', 'JWT', '时间戳', 'Base64', 'URL', '颜色'];
    const picker = `<div style="display:inline-flex;gap:${2 * u}px;padding:${2 * u}px;border-radius:${14 * u}px;background:rgba(255,255,255,0.05)">` +
      tools.map((x) => x === o.tool ? `<span style="padding:${3.5 * u}px ${9 * u}px;border-radius:${12 * u}px;background:rgba(255,255,255,0.14);font:600 ${11 * u}px ${FONT};color:${C.ink}">${x}</span>`
        : `<span style="padding:${3.5 * u}px ${9 * u}px;font:400 ${11 * u}px ${FONT};color:${C.muted}">${x}</span>`).join('') + `</div>`;
    const input = `<div style="margin-top:${8 * u}px;padding:${7 * u}px ${10 * u}px;border-radius:${8 * u}px;background:rgba(255,255,255,0.07);font:500 ${11 * u}px ${MONO};color:${C.ink};white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${o.input || `<span style="color:${C.dim}">${en ? 'Paste JSON' : '粘贴 JSON'}</span>`}</div>`;
    const result = o.output ? `<div style="margin-top:${8 * u}px;padding:${10 * u}px;border-radius:${10 * u}px;background:rgba(255,255,255,0.06);opacity:${o.outputOpacity ?? 1}">` +
      `<div style="display:flex;align-items:baseline;gap:${6 * u}px;font:600 ${12.5 * u}px ${FONT}">${o.title}<span style="font-weight:400;font-size:${11 * u}px;color:${C.muted}">${o.subtitle}</span></div>` +
      `<div style="margin-top:${6 * u}px;display:flex;gap:${4 * u}px">${o.tags.map((x) => `<span style="padding:${1.5 * u}px ${6 * u}px;border-radius:${8 * u}px;background:rgba(255,255,255,0.12);font:400 ${10 * u}px ${FONT};color:${C.ink}">${x}</span>`).join('')}</div>` +
      `<pre style="margin:${6 * u}px 0 0;font:400 ${10.5 * u}px/1.5 ${MONO};color:${C.ink};opacity:.85">${o.output}</pre>` +
      `<div style="margin-top:${8 * u}px;display:flex;justify-content:flex-end;gap:${6 * u}px">${pill(u, en ? 'Copy Minified' : '复制压缩', 'plain')}${pill(u, en ? 'Copy Formatted' : '复制格式化', 'primary', o.pressed)}</div></div>` : '';
    const heading = o.heading === false ? '' : `<div style="font:600 ${13 * u}px ${FONT};margin-bottom:${7 * u}px">${en ? 'Developer Tools' : '开发者工具'}</div>`;
    return `<div style="color:${C.ink}">${heading}${picker}${input}${result}</div>`;
  }

  // An agent's question (AskUserQuestion), answered in the notch: the options, the one picked, or a reply of your own.
  function questionCard(u, o) {
    const en = !!o.en;
    const option = (label, i) => {
      const on = o.picked === i;
      return `<div style="display:flex;align-items:center;gap:${8 * u}px;padding:${6 * u}px ${10 * u}px;border-radius:${9 * u}px;background:${on ? 'rgba(84,148,255,0.22)' : 'rgba(255,255,255,0.06)'};` +
        `border:${1 * u}px solid ${on ? C.meet : 'transparent'};font:500 ${12 * u}px ${FONT};color:${C.ink}">` +
        `<span style="width:${16 * u}px;height:${16 * u}px;border-radius:50%;flex:none;display:inline-flex;align-items:center;justify-content:center;font:600 ${10 * u}px ${FONT};background:${on ? C.meet : 'rgba(255,255,255,0.12)'};color:${on ? '#fff' : C.muted}">${i + 1}</span>${label}</div>`;
    };
    return `<div style="color:${C.ink}">` +
      `<div style="display:flex;align-items:baseline;gap:${8 * u}px;font:600 ${13.5 * u}px/1.3 ${FONT}">${en ? `${o.agent} has a question` : `${o.agent} 想问你`}<span style="font-weight:400;font-size:${11.5 * u}px;color:${C.muted}">${o.project}</span></div>` +
      `<div style="margin-top:${6 * u}px;font:400 ${12.5 * u}px/1.5 ${FONT};color:${C.ink}">${o.question}</div>` +
      `<div style="margin-top:${8 * u}px;display:flex;flex-direction:column;gap:${5 * u}px">${o.options.map(option).join('')}</div>` +
      `<div style="margin-top:${6 * u}px;padding:${6 * u}px ${10 * u}px;border-radius:${9 * u}px;background:rgba(255,255,255,0.04);font:400 ${11.5 * u}px ${FONT};color:${C.dim}">${en ? 'Or type your own answer…' : '或者直接输入你的回答…'}</div>` +
      `<div style="margin-top:${10 * u}px;display:flex;justify-content:flex-end;gap:${6 * u}px">${pill(u, en ? 'In Terminal' : '在终端回答', 'plain')}${pill(u, en ? 'Send' : '发送', 'primary', o.pressed)}</div></div>`;
  }

  window.Bangs = { C, FONT, clamp, lerp, ease, spring, phase, island, status, logo, face, bars, approvalCard, finishedCard, reminderCard, sessionRow, pill,
    orb, botPill, icon, tabBar, diffApprovalCard, finishedChanges, chip, botConversation, devtoolsPanel, tag, questionCard };
})();
