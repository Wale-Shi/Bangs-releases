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
    return `<div style="color:${C.ink}">` +
      `<div style="display:flex;align-items:baseline;gap:${8 * u}px;font:600 ${13.5 * u}px/1.3 ${FONT}">${o.agent} 想执行命令<span style="font-weight:400;font-size:${11.5 * u}px;color:${C.muted}">${o.project}</span>` +
      (o.more ? `<span style="margin-left:auto;font-weight:400;font-size:${11 * u}px;color:${C.warn}">还有 ${o.more} 个</span>` : '') + `</div>` +
      `<div style="margin-top:${8 * u}px;font:400 ${12 * u}px/1.4 'SF Mono', ui-monospace, Menlo, monospace"><span style="color:${C.warn}">$</span> ${o.command}</div>` +
      `<div style="margin-top:${14 * u}px;display:flex;justify-content:flex-end;gap:${6 * u}px">${pill(u, '拒绝', 'plain')}${pill(u, '在终端处理', 'plain')}${pill(u, '允许', 'warn', o.pressed)}</div></div>`;
  }

  function finishedCard(u, o) {
    return `<div style="color:${C.ink}">` +
      `<div style="display:flex;align-items:baseline;gap:${8 * u}px;font:600 ${13.5 * u}px/1.3 ${FONT}">${o.agent} 完成了<span style="font-weight:400;font-size:${11.5 * u}px;color:${C.muted}">${o.project}</span></div>` +
      `<div style="margin-top:${6 * u}px;font:400 ${12 * u}px/1.5 ${FONT};color:${C.muted}">${o.message}</div>` +
      `<div style="margin-top:${12 * u}px;display:flex;justify-content:flex-end">${pill(u, '跳到终端', 'primary')}</div></div>`;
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

  window.Bangs = { C, FONT, clamp, lerp, ease, spring, phase, island, status, logo, face, bars, approvalCard, finishedCard, reminderCard, sessionRow, pill };
})();
