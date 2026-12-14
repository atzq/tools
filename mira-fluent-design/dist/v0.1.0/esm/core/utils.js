/** 通用工具函数 */

export const clamp = (v, min, max) => Math.min(max, Math.max(min, v))

export function uid(prefix = 'mfd') {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`
}

export function debounce(fn, wait = 120) {
  let t
  return (...args) => {
    clearTimeout(t)
    t = setTimeout(() => fn(...args), wait)
  }
}

export function escapeHtml(str = '') {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]))
}

export function getRect(target) {
  if (!target) return { top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0 }
  if (typeof target.getBoundingClientRect === 'function') return target.getBoundingClientRect()
  return target
}

/**
 * 从锚点向上找最近的 mfd-window，返回其窗口内容区的视口矩形（作为浮层边界）。
 * 锚点常在 shadow DOM 内，需沿 getRootNode().host / parentElement 逐级向上。
 * 找不到窗口时返回 null，浮层退回以视口为边界。
 */
export function findWindowBounds(node) {
  let el = node
  const seen = new Set()
  while (el && !seen.has(el)) {
    seen.add(el)
    if (el.nodeType === 1 && el.tagName?.toLowerCase() === 'mfd-window') {
      const win = el.shadowRoot?.querySelector('.win') || el.shadowRoot?.querySelector('.body') || el
      const r = win.getBoundingClientRect?.()
      if (r && r.width > 8 && r.height > 8) return r
    }
    const root = el.getRootNode?.()
    if (root && root.host && root !== el) el = root.host
    else el = el.parentElement || (el.parentNode?.nodeType === 9 ? null : el.parentNode)
  }
  return null
}

/**
 * 弹层定位（fixed 坐标），支持 12 个方向、边界翻转与自定义边界容器。
 * options.bounds 可传 DOM 元素或 rect；不传时以视口为边界。
 * 传 null 强制视口；传元素/rect 则把浮层 clamp 在该容器内（如窗口内容区）。
 */
export function placePopover(anchor, pop, options = {}) {
  const {
    placement = 'bottom-start',
    gap = 6,
    viewportGap = 8,
    flip = true,
  } = options
  const a = getRect(anchor)
  const p = getRect(pop)
  let b = options.bounds
  if (b && typeof b.getBoundingClientRect === 'function') b = b.getBoundingClientRect()
  if (!b) b = { left: viewportGap, top: viewportGap, right: window.innerWidth - viewportGap, bottom: window.innerHeight - viewportGap }

  let [side, align = 'center'] = placement.split('-')
  const fits = (s) => {
    if (s === 'top') return a.top - b.top >= p.height + gap
    if (s === 'bottom') return b.bottom - a.bottom >= p.height + gap
    if (s === 'left') return a.left - b.left >= p.width + gap
    if (s === 'right') return b.right - a.right >= p.width + gap
    return true
  }
  if (flip && !fits(side)) {
    const opposite = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' }[side]
    if (fits(opposite)) side = opposite
  }

  let top = 0
  let left = 0
  if (side === 'top' || side === 'bottom') {
    top = side === 'top' ? a.top - p.height - gap : a.bottom + gap
    if (align === 'start') left = a.left
    else if (align === 'end') left = a.right - p.width
    else left = a.left + (a.width - p.width) / 2
  } else {
    left = side === 'left' ? a.left - p.width - gap : a.right + gap
    if (align === 'start') top = a.top
    else if (align === 'end') top = a.bottom - p.height
    else top = a.top + (a.height - p.height) / 2
  }

  // 浮层始终留在边界容器内（窗口内组件即为窗口内容区），超界则贴边
  left = clamp(left, b.left, Math.max(b.left, b.right - p.width))
  top = clamp(top, b.top, Math.max(b.top, b.bottom - p.height))
  return { top, left, placement: `${side}-${align}` }
}

export function applyPopoverPosition(anchor, pop, options = {}) {
  // 默认自动以所在窗口内容区为边界；传 bounds:null 可强制只用视口
  const opts = { ...options }
  if (!('bounds' in opts)) opts.bounds = findWindowBounds(anchor)
  const pos = placePopover(anchor, pop, opts)
  pop.style.top = `${pos.top}px`
  pop.style.left = `${pos.left}px`
  pop.dataset.placement = pos.placement
  return pos
}

/**
 * 让 fixed 浮层在页面滚动 / 窗口缩放时跟随锚点。
 * 传入的 place 回调由调用方负责定位（可含箭头/自绘滚动条同步）。
 * @param {Function} place 重定位回调
 * @returns {Function} detach 取消监听
 */
export function watchPopoverScroll(place) {
  const onScroll = () => place()
  window.addEventListener('scroll', onScroll, true)
  window.addEventListener('resize', onScroll)
  return () => {
    window.removeEventListener('scroll', onScroll, true)
    window.removeEventListener('resize', onScroll)
  }
}

/**
 * 计算气泡箭头位置，使其始终指向锚点中心。
 * 依据 applyPopoverPosition 写入的 data-placement（可能已翻转）决定箭头所在边。
 */
export function placeArrow(anchor, pop, arrow, options = {}) {
  if (!arrow) return
  const size = options.size || 12
  const half = size / 2
  const edge = options.edge || 10
  const side = (pop.dataset.placement || 'bottom-start').split('-')[0]
  const a = getRect(anchor)
  const p = getRect(pop)

  arrow.dataset.side = side
  arrow.style.top = ''
  arrow.style.bottom = ''
  arrow.style.left = ''
  arrow.style.right = ''

  if (side === 'top' || side === 'bottom') {
    const cx = a.left + a.width / 2
    arrow.style.left = `${clamp(cx - p.left - half, edge, Math.max(edge, p.width - size - edge))}px`
    if (side === 'top') arrow.style.bottom = `${-half}px`
    else arrow.style.top = `${-half}px`
  } else {
    const cy = a.top + a.height / 2
    arrow.style.top = `${clamp(cy - p.top - half, edge, Math.max(edge, p.height - size - edge))}px`
    if (side === 'left') arrow.style.right = `${-half}px`
    else arrow.style.left = `${-half}px`
  }
}

/** 点击外部关闭；返回卸载函数 */
export function onClickOutside(target, handler, options = {}) {
  const ignore = options.ignore || []
  const event = options.event || 'pointerdown'
  const listener = (e) => {
    const path = e.composedPath?.() || []
    if (path.includes(target)) return
    if (ignore.some((el) => path.includes(el) || el?.contains?.(e.target))) return
    handler(e)
  }
  document.addEventListener(event, listener, true)
  return () => document.removeEventListener(event, listener, true)
}

export function isEditable(target) {
  if (!target) return false
  const tag = target.tagName?.toLowerCase()
  return tag === 'input' || tag === 'textarea' || target.isContentEditable
}

export function localeNumber(value, digits) {
  const n = Number(value)
  if (!Number.isFinite(n)) return '0'
  return digits == null ? String(n) : n.toFixed(digits)
}

export function hexToRgba(hex, alpha = 1) {
  const h = String(hex).replace('#', '')
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
  const r = parseInt(full.slice(0, 2), 16) || 0
  const g = parseInt(full.slice(2, 4), 16) || 0
  const b = parseInt(full.slice(4, 6), 16) || 0
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

export function parseIcon(value) {
  if (!value) return ''
  // 允许 icon="home" 或 icon="<svg ...>"
  if (value.trim().startsWith('<')) return value
  return value
}

/* ------------------------------------------------------------ 颜色转换工具 */

export function hsvToRgb(h, s, v) {
  h = ((h % 360) + 360) % 360
  const c = v * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = v - c
  let r = 0, g = 0, b = 0
  if (h < 60) [r, g, b] = [c, x, 0]
  else if (h < 120) [r, g, b] = [x, c, 0]
  else if (h < 180) [r, g, b] = [0, c, x]
  else if (h < 240) [r, g, b] = [0, x, c]
  else if (h < 300) [r, g, b] = [x, 0, c]
  else [r, g, b] = [c, 0, x]
  return { r: Math.round((r + m) * 255), g: Math.round((g + m) * 255), b: Math.round((b + m) * 255) }
}

export function rgbToHsv(r, g, b) {
  r /= 255; g /= 255; b /= 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min
  let h = 0
  if (d) {
    if (max === r) h = ((g - b) / d) % 6
    else if (max === g) h = (b - r) / d + 2
    else h = (r - g) / d + 4
    h *= 60
    if (h < 0) h += 360
  }
  return { h, s: max ? d / max : 0, v: max }
}

function hslToRgb(h, s, l) {
  const c = (1 - Math.abs(2 * l - 1)) * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = l - c / 2
  let r = 0, g = 0, b = 0
  if (h < 60) [r, g, b] = [c, x, 0]
  else if (h < 120) [r, g, b] = [x, c, 0]
  else if (h < 180) [r, g, b] = [0, c, x]
  else if (h < 240) [r, g, b] = [0, x, c]
  else if (h < 300) [r, g, b] = [x, 0, c]
  else [r, g, b] = [c, 0, x]
  return { r: (r + m) * 255, g: (g + m) * 255, b: (b + m) * 255 }
}

/** 解析 hex / rgb(a) / hsl(a) / hsv(a) → { h, s, v, a }（h:0-360, s/v/a:0-1） */
export function parseColor(input) {
  const str = String(input || '').trim()
  let r = 0, g = 0, b = 0, a = 1, m
  if ((m = str.match(/^#([0-9a-f]{3,8})$/i))) {
    let h = m[1]
    if (h.length === 3 || h.length === 4) h = h.split('').map((c) => c + c).join('')
    r = parseInt(h.slice(0, 2), 16) || 0
    g = parseInt(h.slice(2, 4), 16) || 0
    b = parseInt(h.slice(4, 6), 16) || 0
    if (h.length >= 8) a = (parseInt(h.slice(6, 8), 16) || 0) / 255
  } else if ((m = str.match(/^rgba?\(([^)]+)\)$/i))) {
    const p = m[1].split(/[\s,/]+/).filter(Boolean).map(Number)
    r = p[0] || 0; g = p[1] || 0; b = p[2] || 0
    if (p[3] != null) a = stripPercent(p[3], 1)
  } else if ((m = str.match(/^hsla?\(([^)]+)\)$/i))) {
    const p = m[1].split(/[\s,/]+/).filter(Boolean)
    const rgb = hslToRgb(Number(p[0]) || 0, stripPercent(p[1], 1), stripPercent(p[2], 1))
    r = rgb.r; g = rgb.g; b = rgb.b
    if (p[3] != null) a = stripPercent(p[3], 1)
  } else if ((m = str.match(/^hsva?\(([^)]+)\)$/i))) {
    const p = m[1].split(/[\s,/]+/).filter(Boolean)
    const rgb = hsvToRgb(Number(p[0]) || 0, stripPercent(p[1], 1), stripPercent(p[2], 1))
    r = rgb.r; g = rgb.g; b = rgb.b
    if (p[3] != null) a = stripPercent(p[3], 1)
  } else {
    return { h: 180, s: 1, v: 1, a: 1 }
  }
  return { ...rgbToHsv(r, g, b), a: clamp(a, 0, 1) }
}

function stripPercent(value, scale = 100) {
  const v = parseFloat(value)
  if (!Number.isFinite(v)) return 1
  return String(value).includes('%') ? v / 100 : v / scale
}

/** { h, s, v, a } → 指定格式字符串 */
export function formatColor({ h, s, v, a = 1 }, format = 'hex') {
  const { r, g, b } = hsvToRgb(h, s, v)
  const hex2 = (n) => Math.round(n).toString(16).padStart(2, '0')
  if (format === 'rgb') return a < 1 ? `rgba(${r}, ${g}, ${b}, ${+a.toFixed(2)})` : `rgb(${r}, ${g}, ${b})`
  if (format === 'hsl') {
    const mx = Math.max(r, g, b) / 255, mn = Math.min(r, g, b) / 255, d = mx - mn
    let l = (mx + mn) / 2
    let sl = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1))
    const hs = Math.round(h)
    const ps = (x) => `${Math.round(x * 100)}%`
    return a < 1 ? `hsla(${hs}, ${ps(sl)}, ${ps(l)}, ${+a.toFixed(2)})` : `hsl(${hs}, ${ps(sl)}, ${ps(l)})`
  }
  if (format === 'hsv') {
    const ps = (x) => `${Math.round(x * 100)}%`
    return a < 1 ? `hsva(${Math.round(h)}, ${ps(s)}, ${ps(v)}, ${+a.toFixed(2)})` : `hsv(${Math.round(h)}, ${ps(s)}, ${ps(v)})`
  }
  return `#${hex2(r)}${hex2(g)}${hex2(b)}`
}

export const checkerboard = 'repeating-conic-gradient(#c8c8c8 0% 25%, #fff 0% 50%) 50% / 12px 12px'

/**
 * 官方 Fluent 参数 → 本项目 mfd-* 自有参数兼容映射。
 * 让 <mfd-*> 既能用自有参数（variant/pill/size），也能直接接收官方参数（appearance/shape）。
 */
const APPEARANCE_TO_VARIANT = {
  primary: 'primary',
  outline: 'default',
  subtle: 'transparent',
  transparent: 'transparent',
  'filled-lighter': 'default',
  'filled-darker': 'default',
  accent: 'primary',
}
export function officialVariant(el, explicitVariant) {
  if (explicitVariant) return explicitVariant
  const appearance = el.getAttribute('appearance')
  return (appearance && APPEARANCE_TO_VARIANT[appearance]) || 'default'
}
export function officialPill(el) {
  return el.has('pill') || el.getAttribute('shape') === 'circular'
}
/** 官方兼容属性，需加入 observedAttributes 以触发 Vue 传入时重渲染 */
export const OFFICIAL_COMPAT_ATTRS = ['appearance', 'shape']
