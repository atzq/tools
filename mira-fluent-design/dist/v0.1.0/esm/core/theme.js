/**
 * 主题系统：浅色 / 深色 / 跟随系统 + 动态主题色
 * 所有令牌挂在 document.documentElement 上，可穿透 Shadow DOM。
 */

export const DEFAULT_ACCENT = '#009faa'
export const DEFAULT_ACCENT_DARK = '#FF8C00' // 暗色主题默认主题色

export const PRESET_COLORS = [
  '#FFB900', '#FF8C00', '#F7630C', '#E81123', '#E74856', '#EA005E',
  '#C30052', '#E3008C', '#BF0077', '#C239B3', '#9A0089', '#0078D7',
  '#0063B1', '#0067B8', '#005A9E', '#3B96D6', '#107C10', '#00B294',
  '#009faa', '#008272', '#004B50', '#0F6CBD', '#5B5FC7', '#8764B8',
]

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v))

export function hexToRgb(hex) {
  let h = String(hex || '').trim().replace('#', '')
  if (h.length === 3) h = h.split('').map((c) => c + c).join('')
  if (!/^[0-9a-fA-F]{6}$/.test(h)) h = '009faa'
  return {
    r: parseInt(h.slice(0, 2), 16) / 255,
    g: parseInt(h.slice(2, 4), 16) / 255,
    b: parseInt(h.slice(4, 6), 16) / 255,
  }
}

export function rgbToHex({ r, g, b }) {
  const to = (v) => Math.round(clamp(v) * 255).toString(16).padStart(2, '0')
  return `#${to(r)}${to(g)}${to(b)}`.toUpperCase()
}

export function hexToHsv(hex) {
  const { r, g, b } = hexToRgb(hex)
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const d = max - min
  let h = 0
  if (d !== 0) {
    if (max === r) h = ((g - b) / d) % 6
    else if (max === g) h = (b - r) / d + 2
    else h = (r - g) / d + 4
    h *= 60
    if (h < 0) h += 360
  }
  return { h, s: max === 0 ? 0 : d / max, v: max }
}

export function hsvToHex(h, s, v) {
  s = clamp(s)
  v = clamp(v)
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
  return rgbToHex({ r: r + m, g: g + m, b: b + m })
}

/** 按统一的 HSV 明度/饱和度规则派生色阶 */
export function deriveAccent(hex) {
  const { h, s, v } = hexToHsv(hex)
  const dark = {
    PRIMARY: hsvToHex(h, s * 0.84, 1),
    DARK_1: hsvToHex(h, s * 0.84, 0.9),
    DARK_2: hsvToHex(h, s * 0.84 * 0.977, 0.82),
    DARK_3: hsvToHex(h, s * 0.84 * 0.95, 0.7),
    LIGHT_1: hsvToHex(h, s * 0.84 * 0.92, 1),
    LIGHT_2: hsvToHex(h, s * 0.84 * 0.78, 1),
    LIGHT_3: hsvToHex(h, s * 0.84 * 0.65, 1),
  }
  const light = {
    PRIMARY: hsvToHex(h, s, v),
    DARK_1: hsvToHex(h, s, v * 0.75),
    DARK_2: hsvToHex(h, s * 1.05, v * 0.5),
    DARK_3: hsvToHex(h, s * 1.1, v * 0.4),
    LIGHT_1: hsvToHex(h, s, Math.min(1, v * 1.05)),
    LIGHT_2: hsvToHex(h, s * 0.75, Math.min(1, v * 1.05)),
    LIGHT_3: hsvToHex(h, s * 0.65, Math.min(1, v * 1.05)),
  }
  return { light, dark }
}

export const LIGHT_TOKENS = {
  '--mfd-bg': '#f3f3f3',
  '--mfd-bg-elevated': '#ffffff',
  '--mfd-surface': 'rgba(255,255,255,0.70)',
  '--mfd-surface-hover': 'rgba(249,249,249,0.50)',
  '--mfd-surface-active': 'rgba(249,249,249,0.30)',
  '--mfd-surface-strong': '#ffffff',
  '--mfd-border': 'rgba(0,0,0,0.073)',
  '--mfd-border-strong': 'rgba(0,0,0,0.183)',
  '--mfd-border-subtle': 'rgba(0,0,0,0.06)',
  '--mfd-text': '#000000',
  '--mfd-text-secondary': 'rgba(0,0,0,0.6063)',
  '--mfd-text-tertiary': 'rgba(0,0,0,0.43)',
  '--mfd-text-disabled': 'rgba(0,0,0,0.36)',
  '--mfd-menu-bg': '#f9f9f9',
  '--mfd-nav-bg': '#f3f3f3',
  '--mfd-nav-border': '#e5e5e5',
  '--mfd-card-bg': 'rgba(255,255,255,0.70)',
  '--mfd-flyout-bg': '#ffffff',
  '--mfd-dialog-bg': '#ffffff',
  '--mfd-dialog-button-bg': '#f3f3f3',
  '--mfd-overlay': 'rgba(255,255,255,0.60)',
  '--mfd-hover-color': 'rgba(0,0,0,0.06)',
  '--mfd-press-color': 'rgba(0,0,0,0.11)',
  '--mfd-shadow-color': 'rgba(0,0,0,0.12)',
  '--mfd-info-bg': 'rgb(244,244,244)',
  '--mfd-success-bg': 'rgb(223,246,221)',
  '--mfd-warning-bg': 'rgb(255,244,206)',
  '--mfd-error-bg': 'rgb(253,231,233)',
  '--mfd-success-fg': '#0f7b0f',
  '--mfd-warning-fg': '#9d5d00',
  '--mfd-error-fg': '#c42b1c',
  '--mfd-scroll-groove': 'transparent',
  '--mfd-scroll-thumb': 'rgba(144,147,153,0.3)',
  '--mfd-scroll-thumb-hover': 'rgba(144,147,153,0.5)',
  '--mfd-slider-groove': 'rgba(0,0,0,0.392)',
  /* 桌面应用外壳 */
  '--mfd-window-bg': 'rgba(249,249,249,0.94)',
  '--mfd-window-mica': 'rgba(248,248,248,0.76)',
  '--mfd-window-border': 'rgba(0,0,0,0.09)',
  '--mfd-window-shadow': '0 10px 28px rgba(0,0,0,0.16), 0 2px 6px rgba(0,0,0,0.08)',
  '--mfd-window-shadow-active': '0 22px 56px rgba(0,0,0,0.26), 0 4px 14px rgba(0,0,0,0.12)',
  '--mfd-taskbar-bg': 'rgba(243,243,243,0.84)',
  '--mfd-taskbar-border': 'rgba(0,0,0,0.07)',
  '--mfd-taskbar-hover': 'rgba(0,0,0,0.06)',
  '--mfd-desktop-label': '#ffffff',
  '--mfd-desktop-veil': 'linear-gradient(160deg, rgba(0,0,0,0.16), rgba(0,0,0,0.03) 45%, rgba(0,0,0,0.22))',
}

export const DARK_TOKENS = {
  '--mfd-bg': '#202020',
  '--mfd-bg-elevated': '#2b2b2b',
  '--mfd-surface': 'rgba(255,255,255,0.0605)',
  '--mfd-surface-hover': 'rgba(255,255,255,0.0837)',
  '--mfd-surface-active': 'rgba(255,255,255,0.0326)',
  '--mfd-surface-strong': '#2b2b2b',
  '--mfd-border': 'rgba(255,255,255,0.053)',
  '--mfd-border-strong': 'rgba(255,255,255,0.08)',
  '--mfd-border-subtle': 'rgba(255,255,255,0.04)',
  '--mfd-text': '#ffffff',
  '--mfd-text-secondary': 'rgba(255,255,255,0.786)',
  '--mfd-text-tertiary': 'rgba(255,255,255,0.60)',
  '--mfd-text-disabled': 'rgba(255,255,255,0.3628)',
  '--mfd-menu-bg': '#2b2b2b',
  '--mfd-nav-bg': '#202020',
  '--mfd-nav-border': '#393939',
  '--mfd-card-bg': 'rgba(255,255,255,0.0314)',
  '--mfd-flyout-bg': '#2b2b2b',
  '--mfd-dialog-bg': '#2b2b2b',
  '--mfd-dialog-button-bg': '#202020',
  '--mfd-overlay': 'rgba(0,0,0,0.60)',
  '--mfd-hover-color': 'rgba(255,255,255,0.06)',
  '--mfd-press-color': 'rgba(255,255,255,0.03)',
  '--mfd-shadow-color': 'rgba(0,0,0,0.45)',
  '--mfd-info-bg': 'rgb(39,39,39)',
  '--mfd-success-bg': 'rgb(57,61,27)',
  '--mfd-warning-bg': 'rgb(67,53,25)',
  '--mfd-error-bg': 'rgb(68,39,38)',
  '--mfd-success-fg': '#6ccb5f',
  '--mfd-warning-fg': '#fce100',
  '--mfd-error-fg': '#ff99a4',
  '--mfd-scroll-groove': 'transparent',
  '--mfd-scroll-thumb': 'rgba(144,147,153,0.4)',
  '--mfd-scroll-thumb-hover': 'rgba(144,147,153,0.7)',
  '--mfd-slider-groove': 'rgba(255,255,255,0.451)',
  /* 桌面应用外壳 */
  '--mfd-window-bg': 'rgba(44,44,44,0.94)',
  '--mfd-window-mica': 'rgba(38,38,38,0.76)',
  '--mfd-window-border': 'rgba(255,255,255,0.09)',
  '--mfd-window-shadow': '0 10px 28px rgba(0,0,0,0.42), 0 2px 6px rgba(0,0,0,0.30)',
  '--mfd-window-shadow-active': '0 22px 56px rgba(0,0,0,0.58), 0 4px 14px rgba(0,0,0,0.40)',
  '--mfd-taskbar-bg': 'rgba(32,32,32,0.84)',
  '--mfd-taskbar-border': 'rgba(255,255,255,0.07)',
  '--mfd-taskbar-hover': 'rgba(255,255,255,0.08)',
  '--mfd-desktop-label': '#ffffff',
  '--mfd-desktop-veil': 'linear-gradient(160deg, rgba(0,0,0,0.30), rgba(0,0,0,0.10) 45%, rgba(0,0,0,0.36))',
}

export const STATIC_TOKENS = {
  '--mfd-font': '"Segoe UI", "Microsoft YaHei", "PingFang SC", system-ui, -apple-system, sans-serif',
  '--mfd-font-size': '14px',
  '--mfd-line-height': '1.5',
  '--mfd-radius-xs': '3px',
  '--mfd-radius-sm': '4px',
  '--mfd-radius': '5px',
  '--mfd-radius-md': '6px',
  '--mfd-radius-lg': '9px',
  '--mfd-radius-pill': '999px',
  '--mfd-duration-fast': '120ms',
  '--mfd-duration-normal': '200ms',
  '--mfd-duration-slow': '400ms',
  '--mfd-ease-fast': 'cubic-bezier(0, 0, 0, 1)',
  '--mfd-ease-strong': 'cubic-bezier(0.13, 1.62, 0, 0.92)',
  '--mfd-ease-soft': 'cubic-bezier(1, 0, 1, 1)',
  '--mfd-ease-out': 'cubic-bezier(0.1, 0.9, 0.2, 1)',
  '--mfd-shadow-card': '0 5px 38px rgba(0,0,0,0.08)',
  '--mfd-shadow-flyout': '0 8px 35px rgba(0,0,0,0.16)',
  '--mfd-shadow-dialog': '0 10px 60px rgba(0,0,0,0.28)',
  '--mfd-z-popover': '1000',
  '--mfd-z-dialog': '2000',
  '--mfd-z-toast': '3000',
}

const mql = typeof window !== 'undefined' && window.matchMedia
  ? window.matchMedia('(prefers-color-scheme: dark)')
  : null

function resolveMode(mode) {
  if (mode === 'auto') return mql?.matches ? 'dark' : 'light'
  return mode === 'dark' ? 'dark' : 'light'
}

let _mode = 'light'
let _setting = 'light'
let _accent = DEFAULT_ACCENT
let _accentCustom = false // 用户是否手动设置过主题色（手动设置后切模式不再改色）

function apply() {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  const resolved = resolveMode(_setting)
  _mode = resolved
  const tokens = resolved === 'dark' ? DARK_TOKENS : LIGHT_TOKENS
  const palette = deriveAccent(_accent)[resolved]

  Object.entries(STATIC_TOKENS).forEach(([k, v]) => root.style.setProperty(k, v))
  Object.entries(tokens).forEach(([k, v]) => root.style.setProperty(k, v))
  root.style.setProperty('--mfd-accent', palette.PRIMARY)
  root.style.setProperty('--mfd-accent-dark-1', palette.DARK_1)
  root.style.setProperty('--mfd-accent-dark-2', palette.DARK_2)
  root.style.setProperty('--mfd-accent-dark-3', palette.DARK_3)
  root.style.setProperty('--mfd-accent-light-1', palette.LIGHT_1)
  root.style.setProperty('--mfd-accent-light-2', palette.LIGHT_2)
  root.style.setProperty('--mfd-accent-light-3', palette.LIGHT_3)
  root.setAttribute('data-mfd-theme', resolved)
  root.style.colorScheme = resolved
  document.dispatchEvent(new CustomEvent('mfd-themechange', {
    detail: { mode: resolved, setting: _setting, accent: _accent },
  }))
}

export const MiraTheme = {
  init(options = {}) {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('mfd-theme') : null
    const savedAccent = typeof localStorage !== 'undefined' ? localStorage.getItem('mfd-accent') : null
    _setting = options.mode || saved || 'light'
    if (options.accent || savedAccent) {
      _accent = options.accent || savedAccent
      _accentCustom = true
    } else {
      // 未手动设置过主题色时，按当前模式使用默认色（暗色 #FF8C00 / 浅色 #009faa）
      _accent = resolveMode(_setting) === 'dark' ? DEFAULT_ACCENT_DARK : DEFAULT_ACCENT
      _accentCustom = false
    }
    apply()
    if (mql && !mql._mfBound) {
      mql._mfBound = true
      mql.addEventListener?.('change', () => { if (_setting === 'auto') apply() })
    }
    return this
  },
  setTheme(mode) {
    _setting = mode
    if (typeof localStorage !== 'undefined') localStorage.setItem('mfd-theme', mode)
    // 未自定义主题色时，切换模式同步切到该模式的默认色（暗色 #FF8C00 / 浅色 #009faa）
    if (!_accentCustom) _accent = resolveMode(mode) === 'dark' ? DEFAULT_ACCENT_DARK : DEFAULT_ACCENT
    apply()
    return this
  },
  toggle() {
    return this.setTheme(_mode === 'dark' ? 'light' : 'dark')
  },
  setAccent(hex) {
    _accent = hex
    _accentCustom = true
    if (typeof localStorage !== 'undefined') localStorage.setItem('mfd-accent', hex)
    apply()
    return this
  },
  /** 恢复当前模式的默认主题色，清除用户自定义 */
  resetAccent() {
    _accentCustom = false
    if (typeof localStorage !== 'undefined') localStorage.removeItem('mfd-accent')
    _accent = resolveMode(_setting) === 'dark' ? DEFAULT_ACCENT_DARK : DEFAULT_ACCENT
    apply()
    return this
  },
  get theme() { return _mode },
  get setting() { return _setting },
  get accent() { return _accent },
  get palette() { return deriveAccent(_accent)[_mode] },
}

export default MiraTheme
