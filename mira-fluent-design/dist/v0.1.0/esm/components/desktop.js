/**
 * 桌面应用组件：Desktop / DesktopIcon / Window / Taskbar
 *
 * 把「桌面 App」外壳拆成可组装的原语：
 *   <mfd-desktop>       桌面：壁纸 + 图标层 + 窗口层 + 任务栏槽位，统一管理窗口层级
 *   <mfd-desktop-icon>  桌面图标（应用快捷方式，for 指向窗口 name）
 *   <mfd-window>        可拖动 / 可 8 向缩放 / 可最大化的窗口容器
 *   <mfd-taskbar>       任务栏：自动列出桌面里的窗口，与窗口状态双向联动
 *
 * 缩放适配约定：
 * - 窗口几何最终解析为 px 写入宿主 left/top/width/height，**不用 transform 缩放**，
 *   因此窗口内部 fixed 定位的弹层（下拉、提示、Popover）坐标仍然正确。
 * - x / y / width / height 允许写百分比，按窗口区尺寸解析；桌面尺寸变化时若用户还没手动
 *   拖过这个窗口，会按百分比重排，否则只做边界收敛。
 */
import { MiraElement, define, baseStyles } from '../core/base.js'
import { icon, windowsLogo } from '../core/icons.js'
import { escapeHtml, clamp } from '../core/utils.js'

/** 判断属性值是图片地址还是图标名 */
const isMediaRef = (v) => !!v && (/^(https?:|data:|blob:|\/|\.\.?\/)/.test(v) || /\.(png|jpe?g|gif|svg|webp|avif|ico)$/i.test(v))

/** 应用图标方块：图片地址则铺图，图标名则用主题色底 + 白色线性图标 */
function appTile(ref, color, size = 24) {
  const s = size
  if (isMediaRef(ref)) {
    return `<span class="app-tile" style="width:${s}px;height:${s}px;background-image:url('${escapeHtml(encodeURI(ref))}')"></span>`
  }
  return `<span class="app-tile" style="width:${s}px;height:${s}px;--tile-color:${escapeHtml(color || 'var(--mfd-accent)')}">${icon(ref || 'apps', Math.round(s * 0.58))}</span>`
}

const appTileStyles = /* css */ `
  .app-tile {
    display: inline-grid; place-items: center; flex: none; box-sizing: border-box;
    border-radius: 26%; color: #fff; background-color: var(--tile-color, var(--mfd-accent));
    background-size: cover; background-position: center; background-repeat: no-repeat;
    box-shadow: inset 0 0 0 1px rgba(255,255,255,0.14);
  }
  .app-tile svg { display: block; }
`

/* ----------------------------------------------------------------- Desktop */
const desktopStyles = /* css */ `
  :host {
    /* 允许窗口向左/右/下超出桌面边界（不被裁剪），以便大窗口在小桌面仍可完整显示、
       且窗口被拖到边界外时仍可见可点；仅顶部由几何 clamp 约束 */
    position: relative; display: block; overflow: visible; isolation: isolate;
    min-width: 0; min-height: 280px; padding: 0;
    background: var(--mfd-desktop-bg, #0b3b5c);
    border-radius: var(--mfd-desktop-radius, 0);
    --mfd-desktop-taskbar-h: 0px;
  }
  .wallpaper {
    position: absolute; inset: 0; z-index: 0;
    background-color: #0b3b5c; background-position: center; background-size: cover; background-repeat: no-repeat;
  }
  .veil { position: absolute; inset: 0; z-index: 1; pointer-events: none; background: var(--mfd-desktop-veil); }
  .icons {
    position: absolute; inset: 0 0 var(--mfd-desktop-taskbar-h) 0; z-index: 2;
    padding: 10px 8px; overflow: hidden; box-sizing: border-box;
    display: grid; grid-auto-flow: column;
    grid-template-rows: repeat(auto-fill, 92px);
    grid-auto-columns: 88px; gap: 2px;
    align-content: start; align-items: start; justify-content: start;
  }
  :host([compact]) .icons { grid-template-rows: repeat(auto-fill, 78px); grid-auto-columns: 74px; padding: 8px; }
  .windows {
    position: absolute; inset: 0 0 var(--mfd-desktop-taskbar-h) 0; z-index: 3;
    pointer-events: none;
  }
  ::slotted(*) { pointer-events: auto; }
  .taskbar { position: absolute; left: 0; right: 0; bottom: 0; z-index: 4; }
`

export class MfdDesktop extends MiraElement {
  static get observedAttributes() { return ['wallpaper', 'veil', 'taskbar-height'] }
  constructor() {
    super()
    this._windows = new Set()
    this._z = 20
    this._spawn = 0
    this._active = null
    this._taskbarH = 0
  }

  html() {
    const wallpaper = this.getAttribute('wallpaper')
    const veil = this.getAttribute('veil') !== 'none'
    return `<style>${baseStyles}${desktopStyles}</style>
      <div class="wallpaper" part="wallpaper"${wallpaper ? ` style="background-image:url('${escapeHtml(encodeURI(wallpaper))}')"` : ''}></div>
      ${veil ? '<div class="veil" part="veil"></div>' : ''}
      <div class="icons" part="icons"><slot name="icons"></slot></div>
      <div class="windows" part="windows"><slot></slot></div>
      <div class="taskbar" part="taskbar"><slot name="taskbar"></slot></div>`
  }

  connectedCallback() {
    super.connectedCallback()
    this._surface = this.$('.icons')
    this._surface?.addEventListener('pointerdown', (e) => {
      if (e.target === this._surface) this.clearSelection()
    })
    if (typeof ResizeObserver !== 'undefined') {
      this._ro = new ResizeObserver(() => this._syncMetrics())
      this._ro.observe(this)
    }
    this._mo = new MutationObserver(() => this._syncMetrics())
    this._mo.observe(this, { childList: true })
    requestAnimationFrame(() => this._syncMetrics())
    window.addEventListener('resize', this._onResize)
  }

  disconnectedCallback() {
    super.disconnectedCallback()
    this._ro?.disconnect()
    this._mo?.disconnect()
    window.removeEventListener('resize', this._onResize)
  }

  _onResize = () => this._syncMetrics()

  /** 图标层背景点击时取消图标选中 */
  clearSelection() {
    this.querySelectorAll('mfd-desktop-icon[selected]').forEach((el) => el.removeAttribute('selected'))
    this.emit('mfd-select', { item: null })
  }

  /* --------------------------------------------------------------- 窗口注册 */
  registerWindow(win) {
    if (!win || this._windows.has(win)) return
    win._index = this._spawn++
    this._windows.add(win)
    this._emitChange('add', win)
    this.focusWindow(win)
  }

  unregisterWindow(win) {
    if (!this._windows.delete(win)) return
    if (this._active === win) this._active = null
    this._emitChange('remove', win)
    this._activateTop()
  }

  get windows() { return [...this._windows] }

  getWindow(name) {
    if (name == null) return null
    return this.windows.find((w) => w.getAttribute('name') === name || w.id === name) || null
  }

  openWindow(name) {
    const win = this.getWindow(name)
    if (!win) return null
    win.open()
    return win
  }

  /**
   * 新开窗口的位置：与 Windows 的默认行为一致——
   * 当前没有可见窗口时居中；否则从最上层窗口向右下角层叠，超出边界后回到左上角重新排。
   */
  nextOpenRect(win) {
    const b = this.windowBounds
    const r = win?._rect || {}
    // 尺寸只受最小尺寸约束，不被桌面尺寸缩小（超出部分自然溢出）
    const ms = win?._minSize?.() || { minW: 200, minH: 140 }
    const w = Math.max(ms.minW, r.w || 620)
    const h = Math.max(ms.minH, r.h || 440)
    // 窗口超出桌面尺寸：总是在左上角 (0,0) 打开，不做居中/层叠
    if (w > b.width || h > b.height) return { x: 0, y: 0, w, h }
    const visible = this.windows
      .filter((x) => x !== win && !x.hasAttribute('hidden') && !x.hasAttribute('minimized'))
      .sort((a, c) => (Number(c.style.zIndex) || 0) - (Number(a.style.zIndex) || 0))
    let x, y
    if (!visible.length) {
      x = (b.width - w) / 2
      y = (b.height - h) / 2
    } else {
      const last = visible[0]._rect || {}
      const step = 28
      x = (last.x || 0) + step
      y = (last.y || 0) + step
      if (x + w > b.width || y + h > b.height) {
        // 溢出后从左上角重新层叠，按可见窗口数做小偏移
        const wrap = 14 + (visible.length % 3) * 12
        x = wrap
        y = wrap
      }
    }
    return {
      x: clamp(Math.round(x), 0, Math.max(0, b.width - w)),
      y: clamp(Math.round(y), 0, Math.max(0, b.height - h)),
      w, h,
    }
  }

  focusWindow(win) {
    if (!win || win.hasAttribute('hidden') || win.hasAttribute('minimized')) return
    this._windows.forEach((w) => {
      const on = w === win
      w.toggleAttribute('active', on)
      w._syncChrome?.()
    })
    win.style.zIndex = String(++this._z)
    this._active = win
    this._emitChange('focus', win)
  }

  /** 当前窗口最小化 / 关闭后，把焦点交给最上层的剩余窗口 */
  _activateTop(exclude) {
    const rest = this.windows
      .filter((w) => w !== exclude && !w.hasAttribute('hidden') && !w.hasAttribute('minimized'))
      .sort((a, b) => (Number(b.style.zIndex) || 0) - (Number(a.style.zIndex) || 0))
    const next = rest[0] || null
    this._windows.forEach((w) => {
      const on = w === next
      w.toggleAttribute('active', on)
      w._syncChrome?.()
    })
    this._active = next
    this._emitChange('focus', next)
  }

  _emitChange(type, win) {
    this.emit('mfd-desktop-change', { type, window: win, windows: this.windows })
  }

  /* ------------------------------------------------------------------ 尺寸 */
  get windowBounds() {
    const layer = this.$('.windows')
    const r = layer?.getBoundingClientRect()
    if (r && r.width > 8 && r.height > 8) return { left: r.left, top: r.top, width: r.width, height: r.height }
    const host = this.getBoundingClientRect()
    return {
      left: host.left, top: host.top,
      width: host.width || 800,
      height: Math.max(160, (host.height || 600) - this._taskbarH),
    }
  }

  _syncMetrics() {
    const tb = this.querySelector('mfd-taskbar')
    const measured = tb ? tb.getBoundingClientRect().height : 0
    const declared = this.getNum('taskbar-height', tb ? 48 : 0)
    const h = Math.round(measured || declared || 0)
    if (h !== this._taskbarH) {
      this._taskbarH = h
      this.style.setProperty('--mfd-desktop-taskbar-h', `${h}px`)
    }
    const compact = this.clientWidth > 0 && this.clientWidth < 760
    if (compact !== this.hasAttribute('compact')) this.toggleAttribute('compact', compact)
    this._windows.forEach((w) => w._clampToBounds?.())
  }
}
define('mfd-desktop', MfdDesktop)

/* ------------------------------------------------------------- Desktop icon */
const desktopIconStyles = /* css */ `
  :host { display: block; width: 100%; height: 100%; }
  .icon {
    display: flex; flex-direction: column; align-items: center; gap: 4px;
    width: 100%; height: 100%; padding: 6px 4px 4px; box-sizing: border-box;
    border: 1px solid transparent; border-radius: 4px; cursor: default;
    outline: none; -webkit-user-select: none; user-select: none;
    transition: background-color 120ms var(--mfd-ease-fast), border-color 120ms var(--mfd-ease-fast);
  }
  .icon:hover { background: rgba(255,255,255,0.13); }
  .icon:focus-visible { background: rgba(255,255,255,0.16); border-color: rgba(255,255,255,0.55); }
  :host([selected]) .icon { background: rgba(255,255,255,0.22); border-color: rgba(255,255,255,0.42); }
  .tile-wrap { flex: none; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.28)); }
  .label {
    flex: none; /* 不参与 flex 收缩，保证两行完整高度（否则被压到 1.5 行，省略号被裁） */
    max-width: 100%; font-size: 12px; line-height: 1.3; text-align: center;
    color: var(--mfd-desktop-label); word-break: break-word;
    text-shadow: 0 1px 2px rgba(0,0,0,0.75), 0 0 8px rgba(0,0,0,0.45);
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  }
  :host([compact]) .label { font-size: 11px; }
`

export class MfdDesktopIcon extends MiraElement {
  static get observedAttributes() { return ['icon', 'label', 'icon-color', 'size', 'selected', 'for'] }

  html() {
    const size = this.getNum('size', 44)
    return `<style>${baseStyles}${desktopIconStyles}${appTileStyles}</style>
      <div class="icon" part="icon" role="button" tabindex="0" aria-label="${escapeHtml(this.getAttribute('label') || '')}">
        <span class="tile-wrap">${appTile(this.getAttribute('icon'), this.getAttribute('icon-color'), size)}</span>
        <span class="label">${escapeHtml(this.getAttribute('label') || '')}</span>
      </div>`
  }

  bind() {
    const el = this.$('.icon')
    if (!el) return
    el.addEventListener('click', () => this.select())
    el.addEventListener('dblclick', () => this.open())
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.open() }
    })
  }

  select() {
    const desktop = this.closest('mfd-desktop')
    if (desktop) {
      desktop.querySelectorAll('mfd-desktop-icon').forEach((el) => {
        if (el !== this) el.removeAttribute('selected')
      })
    }
    this.setAttribute('selected', '')
    this.emit('select', { for: this.getAttribute('for') })
  }

  open() {
    const target = this.getAttribute('for')
    const desktop = this.closest('mfd-desktop')
    if (desktop && target) desktop.openWindow(target)
    this.emit('open', { for: target })
  }
}
define('mfd-desktop-icon', MfdDesktopIcon)

/* ------------------------------------------------------------------ Window */
const windowStyles = /* css */ `
  :host { position: absolute; display: block; z-index: 20; min-width: 0; }
  :host([animating]) {
    transition: left 190ms var(--mfd-ease-out), top 190ms var(--mfd-ease-out),
                width 190ms var(--mfd-ease-out), height 190ms var(--mfd-ease-out);
  }
  .win {
    position: absolute; inset: 0; display: flex; flex-direction: column;
    box-sizing: border-box; overflow: hidden;
    background: var(--mfd-window-bg, var(--mfd-dialog-bg));
    border: 1px solid var(--mfd-window-border);
    border-radius: 0;
    box-shadow: var(--mfd-window-shadow);
    transition: opacity 150ms var(--mfd-ease-fast), transform 150ms var(--mfd-ease-fast),
                box-shadow 200ms var(--mfd-ease-fast), visibility 0s linear 0s;
  }
  :host([mica]) .win { background: var(--mfd-window-mica); }
  /* 注意：backdrop-filter 会让元素成为 fixed 子元素的包含块，并配合 overflow:hidden 裁掉浮层。
     所以 Mica 单独用一层兄弟节点实现，不挂在 .win 上，保证窗口内下拉/取色器等浮层正常。 */
  :host([mica]) .mica {
    position: absolute; inset: 0; z-index: -1; pointer-events: none;
    -webkit-backdrop-filter: blur(40px) saturate(1.6);
    backdrop-filter: blur(40px) saturate(1.6);
  }
  /* 默认 Win10 直角；rounded 可选 Win11 圆角 */
  :host([rounded]) .win { border-radius: 8px; }
  :host([active]) .win { box-shadow: var(--mfd-window-shadow-active); }
  /* 最大化时永远铺满，不留圆角 */
  :host([maximized]) .win { border-radius: 0; border-color: transparent; }
  :host([dragging]) .win, :host([resizing]) .win { transition: none; }
  .win.animating {
    transition: box-shadow 200ms var(--mfd-ease-fast);
  }
  :host([opening]) .win { animation: mfd-win-in 200ms var(--mfd-ease-out); }
  :host([closing]) .win { animation: mfd-win-out 150ms ease-in forwards; pointer-events: none; }
  :host([minimized]) .win {
    opacity: 0; transform: scale(0.92) translateY(40px); pointer-events: none;
    visibility: hidden;
    transition: opacity 140ms var(--mfd-ease-fast), transform 200ms var(--mfd-ease-soft), visibility 0s linear 200ms;
  }
  @keyframes mfd-win-in { from { opacity: 0; transform: scale(0.96) translateY(10px); } }
  @keyframes mfd-win-out { to { opacity: 0; transform: scale(0.97) translateY(6px); } }
  .body {
    flex: 1 1 auto; min-height: 0; min-width: 0; position: relative;
    display: flex; flex-direction: column; overflow: hidden;
  }
  ::slotted(*) { min-width: 0; min-height: 0; }
  /* 8 向缩放手柄：贴边内嵌，避免超出桌面被裁掉 */
  .rz { position: absolute; z-index: 6; -webkit-app-region: no-drag; }
  :host([maximized]) .rz { display: none; }
  .rz-n { top: 0; left: 8px; right: 8px; height: 5px; cursor: ns-resize; }
  .rz-s { bottom: 0; left: 8px; right: 8px; height: 5px; cursor: ns-resize; }
  .rz-w { left: 0; top: 8px; bottom: 8px; width: 5px; cursor: ew-resize; }
  .rz-e { right: 0; top: 8px; bottom: 8px; width: 5px; cursor: ew-resize; }
  .rz-nw { top: 0; left: 0; width: 12px; height: 12px; cursor: nwse-resize; }
  .rz-ne { top: 0; right: 0; width: 12px; height: 12px; cursor: nesw-resize; }
  .rz-sw { bottom: 0; left: 0; width: 12px; height: 12px; cursor: nesw-resize; }
  .rz-se { bottom: 0; right: 0; width: 12px; height: 12px; cursor: nwse-resize; }
  @media (prefers-reduced-motion: reduce) {
    :host([animating]) { transition: none; }
    .win { transition: none; animation: none !important; }
  }
`

const RESIZE_DIRS = ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw']
const GEOM_ATTRS = ['x', 'y', 'width', 'height', 'min-width', 'min-height']
/** 纯状态属性：只影响 CSS 与窗口装饰，不需要重建 shadow DOM（否则会打断拖拽/焦点） */
const STATE_ATTRS = ['active', 'maximized', 'minimized', 'dragging', 'resizing', 'opening', 'closing']
let STANDALONE_Z = 20

export class MfdWindow extends MiraElement {
  static get observedAttributes() {
    return ['name', 'title', 'icon', 'icon-color', 'controls', 'mica', 'rounded', 'resizable', 'movable',
      'active', 'maximized', 'minimized', 'no-titlebar', 'reset-on-close',
      ...GEOM_ATTRS]
  }

  constructor() {
    super()
    this._rect = null
    this._restoreRect = null
    this._geoReady = false
  }

  html() {
    const noTitle = this.hasAttribute('no-titlebar')
    const controls = this.getAttribute('controls') || 'min,max,close'
    const titlebar = noTitle ? '' : `<slot name="titlebar">${this._titlebarMarkup(controls)}</slot>`
    const handles = this.getAttribute('resizable') === 'false'
      ? ''
      : RESIZE_DIRS.map((d) => `<span class="rz rz-${d}" data-dir="${d}"></span>`).join('')
    return `<style>${baseStyles}${windowStyles}</style>
      <div class="win" part="window">
        ${this.has('mica') ? '<div class="mica" aria-hidden="true"></div>' : ''}
        ${titlebar}
        <div class="body" part="body"><slot></slot></div>
        ${handles}
      </div>`
  }

  _titlebarMarkup(controls) {
    const attrs = [`controls="${escapeHtml(controls)}"`, 'flush']
    if (this.getAttribute('title')) attrs.push(`title="${escapeHtml(this.getAttribute('title'))}"`)
    if (this.getAttribute('icon')) attrs.push(`icon="${escapeHtml(this.getAttribute('icon'))}"`)
    if (this.getAttribute('icon-color')) attrs.push(`icon-color="${escapeHtml(this.getAttribute('icon-color'))}"`)
    if (this.hasAttribute('maximized')) attrs.push('maximized')
    if (!this.hasAttribute('active')) attrs.push('inactive')
    return `<mfd-title-bar ${attrs.join(' ')}></mfd-title-bar>`
  }

  connectedCallback() {
    super.connectedCallback()
    this._wire()
    this.desktop?.registerWindow(this)
    this._initGeometry()
    if (!this.desktop) this.activate()
  }

  disconnectedCallback() {
    super.disconnectedCallback()
    this._endDrag()
    this._endResize()
    this.desktop?.unregisterWindow(this)
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue) return
    if (GEOM_ATTRS.includes(name)) {
      if (!this._reflecting && this._geoReady && this._rect) this._applyRectFromAttrs()
      return
    }
    if (STATE_ATTRS.includes(name)) {
      this._syncChrome()
      return
    }
    super.attributeChangedCallback(name, oldValue, newValue)
  }

  get desktop() { return this.closest('mfd-desktop') }
  get maximized() { return this.hasAttribute('maximized') }
  get minimized() { return this.hasAttribute('minimized') }
  get active() { return this.hasAttribute('active') }
  get movable() { return this.getAttribute('movable') !== 'false' }

  /** 兜底标题栏（未提供 slot="titlebar" 时）或用户自定义标题栏 */
  get titleBar() {
    return this.querySelector('mfd-title-bar') || this.shadowRoot.querySelector('mfd-title-bar')
  }

  bind() {
    this._bindHandles()
    this._syncChrome()
    if (this._rect) this._applyRect()
  }

  _bindHandles() {
    this.$$('.rz').forEach((el) => {
      if (el.__mfdBound) return
      el.__mfdBound = true
      el.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return
        e.preventDefault()
        e.stopPropagation()
        this._startResize(e, el.dataset.dir)
      })
    })
  }

  _wire() {
    if (this._wired) return
    this._wired = true
    this.addEventListener('pointerdown', () => this.activate(), true)
    this.addEventListener('mfd-titlebar-dragstart', this._onDragStart)
    this.addEventListener('window-dblclick', (e) => {
      e.stopPropagation()
      this.toggleMaximize()
    })
    this.addEventListener('window-min', () => this.minimize())
    this.addEventListener('window-max', (e) => {
      const next = e.detail && typeof e.detail.maximized === 'boolean' ? e.detail.maximized : !this.maximized
      next ? this.maximize() : this.restore()
    })
    this.addEventListener('window-close', () => this.close())
    this.addEventListener('window-help', () => this.emit('help', {}))
  }

  /* ---------------------------------------------------------------- 几何 */
  /** 读取尺寸属性：支持 px 数字，也支持相对窗口区的百分比（缩放适配） */
  _measure(attr, fallback, base) {
    const raw = this.getAttribute(attr)
    if (raw == null) return fallback
    const v = parseFloat(raw)
    if (!Number.isFinite(v)) return fallback
    return String(raw).trim().endsWith('%') ? (v / 100) * base : v
  }

  /** 窗口最小尺寸：默认 360×240，可用 min-width / min-height 覆盖；防止缩过小导致内部 UI 变形 */
  _minSize() {
    return {
      minW: Math.max(200, this.getNum('min-width', 360)),
      minH: Math.max(140, this.getNum('min-height', 240)),
    }
  }

  _initGeometry() {
    if (this._geoReady) return
    const b = this._bounds()
    const { minW, minH } = this._minSize()
    // 尺寸只受 minSize 约束：浏览器/桌面比预设尺寸小时按既定尺寸初始化，
    // 不自动缩小，超出部分自然溢出桌面右/下（桌面已允许 overflow）。
    const w = Math.max(minW, this._measure('width', 620, b.width))
    const h = Math.max(minH, this._measure('height', 440, b.height))
    if (b.width < 40) {
      // 桌面还没完成布局，先给一个占位尺寸，下一帧再收敛
      this._rect = { x: 16, y: 16, w, h }
      this._applyRect()
      requestAnimationFrame(() => this._initGeometry())
      return
    }
    const index = this._index || 0
    const posMode = this.getAttribute('open-position') || 'center'
    const hasX = this.hasAttribute('x')
    const hasY = this.hasAttribute('y')
    // 声明了 x/y 用声明值；否则 center 模式居中。窗口超出桌面时居中会算负值，
    // _centerPos 直接落桌面左上角 (0,0) 而非变成左侧溢出。
    const center = this._centerPos(b, w, h)
    let x = hasX ? this._measure('x', 0, b.width) : (posMode === 'center' ? center.x : 40 + index * 30)
    let y = hasY ? this._measure('y', 0, b.height) : (posMode === 'center' ? center.y : 32 + index * 26)
    // 记录百分比规格：桌面尺寸变化时按比例重排，用户手动拖动/缩放后转为固定像素
    this._pctSpec = {
      x: this.getAttribute('x'), y: this.getAttribute('y'),
      width: this.getAttribute('width'), height: this.getAttribute('height'),
    }
    this._rect = { x, y, w, h }
    this._clampXY(this._rect, b)
    this._geoReady = true
    this._applyRect()
  }

  /** 按声明规格相对当前窗口区重新计算几何（百分比按窗口区缩放，px 保持既定尺寸不缩小） */
  _layoutFromSpec(b) {
    const s = this._pctSpec
    if (!s) return false
    if (s.x == null && s.y == null && s.width == null && s.height == null) return false
    const { minW, minH } = this._minSize()
    const w = Math.max(minW, this._measure('width', this._rect.w, b.width))
    const h = Math.max(minH, this._measure('height', this._rect.h, b.height))
    let x = this._measure('x', this._rect.x, b.width)
    let y = this._measure('y', this._rect.y, b.height)
    const posMode = this.getAttribute('open-position') || 'center'
    const center = this._centerPos(b, w, h)
    if (s.x == null && posMode === 'center') x = center.x
    if (s.y == null && posMode === 'center') y = center.y
    this._rect = { x, y, w, h }
    this._clampXY(this._rect, b)
    return true
  }

  _bounds() {
    const d = this.desktop
    if (d) return d.windowBounds
    const p = this.parentElement
    const r = p?.getBoundingClientRect()
    return { left: r?.left || 0, top: r?.top || 0, width: r?.width || 800, height: r?.height || 600 }
  }

  _applyRect(animate = false) {
    if (!this._rect) return
    if (animate) {
      this.setAttribute('animating', '')
      clearTimeout(this._animTimer)
      this._animTimer = setTimeout(() => this.removeAttribute('animating'), 240)
    }
    // 尺寸写在宿主上，.win 用 inset:0 铺满：宿主 rect 即窗口 rect，便于外部测量与命中测试
    this.style.left = `${Math.round(this._rect.x)}px`
    this.style.top = `${Math.round(this._rect.y)}px`
    this.style.width = `${Math.round(this._rect.w)}px`
    this.style.height = `${Math.round(this._rect.h)}px`
  }

  _applyRectFromAttrs() {
    const r = this._rect
    if (!r) return
    const b = this._bounds()
    // 与 _initGeometry 一致：百分比属性必须相对窗口区解析，否则 "98%" 会被 getNum 读成 98px
    if (this.hasAttribute('x')) r.x = this._measure('x', r.x, b.width)
    if (this.hasAttribute('y')) r.y = this._measure('y', r.y, b.height)
    if (this.hasAttribute('width')) r.w = this._measure('width', r.w, b.width)
    if (this.hasAttribute('height')) r.h = this._measure('height', r.h, b.height)
    this._clampRect()
    this._applyRect()
  }

  /**
   * 几何收敛：尺寸不小于 minSize；位置上只有顶部不允许越界，
   * 左/右/下均允许窗口超出桌面（各方向保留一小块可抓取区以便还能选中/拖回）。
   */
  _clampXY(r, b) {
    const grabX = Math.min(r.w, 100)
    const grabY = Math.min(r.h, 48)
    const minX = grabX - r.w // 左侧最多越界到窗口右缘仅剩 grabX 可见
    const maxX = Math.max(minX, b.width - grabX)
    r.x = clamp(r.x, minX, maxX)
    r.y = clamp(r.y, 0, Math.max(0, b.height - grabY))
  }

  /** 居中落点：窗口超出桌面尺寸时一律回桌面左上角 (0,0)，保证标题栏可见可拖 */
  _centerPos(b, w, h) {
    if (w > b.width || h > b.height) return { x: 0, y: 0 }
    return { x: (b.width - w) / 2, y: (b.height - h) / 2 }
  }

  _clampRect() {
    const b = this._bounds()
    const r = this._rect
    const { minW, minH } = this._minSize()
    // 尺寸只受最小尺寸约束，不再收敛到桌面尺寸（允许窗口比桌面大、自然溢出）
    r.w = Math.max(minW, r.w)
    r.h = Math.max(minH, r.h)
    this._clampXY(r, b)
  }

  /** 桌面尺寸变化时由 mfd-desktop 调用 */
  _clampToBounds() {
    if (!this._geoReady || !this._rect) { this._initGeometry(); return }
    if (this.maximized) { this._fillBounds(false); return }
    if (!this._userAdjusted && this._layoutFromSpec(this._bounds())) {
      this._applyRect()
      return
    }
    this._clampRect()
    this._applyRect()
  }

  _fillBounds(animate = true) {
    const b = this._bounds()
    this._rect = { x: 0, y: 0, w: b.width, h: b.height }
    this._applyRect(animate)
  }

  _reflectGeometry() {
    if (!this._rect) return
    // 先取快照再写属性：写属性会同步触发 _applyRectFromAttrs，直接从 _rect 读会被沿途改写
    const r = { ...this._rect }
    this._reflecting = true
    this.setAttribute('x', String(Math.round(r.x)))
    this.setAttribute('y', String(Math.round(r.y)))
    this.setAttribute('width', String(Math.round(r.w)))
    this.setAttribute('height', String(Math.round(r.h)))
    this._reflecting = false
  }

  /* ---------------------------------------------------------------- 拖动 */
  _onDragStart = (e) => {
    if (!this.movable) return
    const d = e.detail || {}
    if (d.button != null && d.button !== 0) return
    e.stopPropagation?.()
    const b = this._bounds()
    if (this.maximized) {
      const px = d.clientX - b.left
      this.restore({ silent: true, animate: false })
      this._rect.x = clamp(px - this._rect.w / 2, 0, Math.max(0, b.width - this._rect.w))
      this._rect.y = 0
      this._applyRect()
    }
    this._drag = { sx: d.clientX, sy: d.clientY, x: this._rect.x, y: this._rect.y }
    this.setAttribute('dragging', '')
    document.documentElement.style.userSelect = 'none'
    document.addEventListener('pointermove', this._onDragMove)
    document.addEventListener('pointerup', this._onDragEnd)
    document.addEventListener('pointercancel', this._onDragEnd)
  }

  _onDragMove = (e) => {
    if (!this._drag) return
    const b = this._bounds()
    this._rect.x = this._drag.x + (e.clientX - this._drag.sx)
    this._rect.y = this._drag.y + (e.clientY - this._drag.sy)
    // 左/右/下允许超出桌面，顶部不越界（_clampXY 保留可抓取区域）
    this._clampXY(this._rect, b)
    this._applyRect()
  }

  _onDragEnd = () => {
    if (!this._drag) return
    this._endDrag()
    this._userAdjusted = true
    this._reflectGeometry()
    this.emit('move', { x: this._rect.x, y: this._rect.y })
  }

  _endDrag() {
    this._drag = null
    document.documentElement.style.userSelect = ''
    document.removeEventListener('pointermove', this._onDragMove)
    document.removeEventListener('pointerup', this._onDragEnd)
    document.removeEventListener('pointercancel', this._onDragEnd)
    this.removeAttribute('dragging')
  }

  /* ---------------------------------------------------------------- 缩放 */
  _startResize(e, dir) {
    if (!dir || !this._rect) return
    this._rz = { dir, sx: e.clientX, sy: e.clientY, rect: { ...this._rect } }
    this.setAttribute('resizing', '')
    document.documentElement.style.userSelect = 'none'
    document.addEventListener('pointermove', this._onResizeMove)
    document.addEventListener('pointerup', this._onResizeEnd)
    document.addEventListener('pointercancel', this._onResizeEnd)
  }

  _onResizeMove = (e) => {
    const st = this._rz
    if (!st) return
    const { dir, rect } = st
    const dx = e.clientX - st.sx
    const dy = e.clientY - st.sy
    const b = this._bounds()
    const { minW, minH } = this._minSize()
    let { x, y, w, h } = rect
    // 左/右/下方向允许超出桌面边界（只受最小尺寸约束），顶部不允许越界
    if (dir.includes('e')) w = Math.max(minW, rect.w + dx)
    if (dir.includes('s')) h = Math.max(minH, rect.h + dy)
    if (dir.includes('w')) {
      w = Math.max(minW, rect.w - dx)
      x = rect.x + rect.w - w
    }
    if (dir.includes('n')) {
      h = clamp(rect.h - dy, minH, rect.y + rect.h)
      y = rect.y + rect.h - h
    }
    this._rect = { x, y: Math.max(0, y), w, h }
    this._clampXY(this._rect, b)
    this._applyRect()
  }

  _onResizeEnd = () => {
    if (!this._rz) return
    this._endResize()
    this._userAdjusted = true
    this._reflectGeometry()
    this.emit('resize', { width: this._rect.w, height: this._rect.h })
  }

  _endResize() {
    this._rz = null
    document.documentElement.style.userSelect = ''
    document.removeEventListener('pointermove', this._onResizeMove)
    document.removeEventListener('pointerup', this._onResizeEnd)
    document.removeEventListener('pointercancel', this._onResizeEnd)
    this.removeAttribute('resizing')
  }

  /* -------------------------------------------------------------- 窗口状态 */
  activate() {
    if (this.hasAttribute('hidden') || this.minimized) return
    if (this.desktop) return this.desktop.focusWindow(this)
    this.setAttribute('active', '')
    this.style.zIndex = String(++STANDALONE_Z)
    this._syncChrome()
  }

  /** 新开窗口时按 open-position 决定落点（默认 center，避免左上角层叠挡住桌面图标） */
  _applyOpenPosition() {
    const mode = this.getAttribute('open-position') || 'center'
    if (mode === 'keep') return
    const b = this._bounds()
    const { minW, minH } = this._minSize()
    const r = this._rect || {}
    const w = Math.max(minW, r.w || 620)
    const h = Math.max(minH, r.h || 440)
    const center = this._centerPos(b, w, h)
    let x, y
    if (mode === 'center') {
      x = center.x
      y = center.y
    } else {
      const pos = this.desktop?.nextOpenRect(this)
      x = pos ? pos.x : center.x
      y = pos ? pos.y : center.y
    }
    this._rect = { x: Math.round(x), y: Math.round(y), w, h }
    // 顶部不越界，左/右/下允许溢出（放不下时 center 已落左上角）
    this._clampXY(this._rect, b)
    // 落点已被窗口管理器接管，后续桌面缩放不再按声明的百分比把它拉回原位
    this._userAdjusted = true
    this._applyRect()
  }

  open() {
    const wasHidden = this.hasAttribute('hidden')
    const wasMinimized = this.hasAttribute('minimized')
    clearTimeout(this._closeTimer)
    this.removeAttribute('hidden')
    this.removeAttribute('minimized')
    this.removeAttribute('closing')
    // 最小化还原保留原位置；从关闭/隐藏状态新开时才按 Windows 规则选位置
    if (wasHidden && !wasMinimized) this._applyOpenPosition()
    if (wasHidden || wasMinimized) {
      this.setAttribute('opening', '')
      clearTimeout(this._openTimer)
      this._openTimer = setTimeout(() => this.removeAttribute('opening'), 220)
    }
    this.activate()
    this._syncChrome()
    // 从关闭状态恢复：通知任务栏重新渲染（该窗口应出现在任务栏）
    if (wasHidden) this.desktop?._emitChange('open', this)
    this.emit('open', {})
  }

  close() {
    if (this.hasAttribute('hidden')) return
    this.setAttribute('closing', '')
    clearTimeout(this._closeTimer)
    this._closeTimer = setTimeout(() => {
      this.setAttribute('hidden', '')
      this.removeAttribute('closing')
      this.desktop?._emitChange('close', this)
      this.desktop?._activateTop(this)
      // 关闭完成（非最小化）后通知使用方重置窗口内应用状态；由使用方决定是否响应
      if (this.has('reset-on-close')) this.emit('mfd-reset', { name: this.getAttribute('name') })
    }, 150)
    this.emit('close', {})
  }

  minimize() {
    if (this.hasAttribute('hidden') || this.hasAttribute('minimized')) return
    this.setAttribute('minimized', '')
    this.desktop?._emitChange('minimize', this)
    this.desktop?._activateTop(this)
    this.emit('minimize', {})
  }

  maximize() {
    if (this.maximized) return
    this._restoreRect = { ...this._rect }
    this.setAttribute('maximized', '')
    this._fillBounds(true)
    this._syncChrome()
    this.desktop?._emitChange('maximize', this)
    this.emit('maximize', {})
  }

  restore(options = {}) {
    if (!this.maximized) return
    this.removeAttribute('maximized')
    if (this._restoreRect) {
      this._rect = { ...this._restoreRect }
      this._clampRect()
      this._applyRect(options.animate !== false)
    }
    this._syncChrome()
    if (!options.silent) {
      this.desktop?._emitChange('restore', this)
      this.emit('restore', {})
    }
  }

  toggleMaximize() {
    this.maximized ? this.restore() : this.maximize()
  }

  /**
   * 重置窗口：退出最大化/最小化，把位置移回桌面左上角、尺寸回到声明的初始规格，
   * 避免窗口被拖到桌面外（右/下越界后只露一小块）而无法选中。
   * 任务栏右键菜单的「重置」调用它。
   */
  reset() {
    this.removeAttribute('maximized')
    this.removeAttribute('minimized')
    this._restoreRect = null
    const b = this._bounds()
    const { minW, minH } = this._minSize()
    // 重置回左上角、按声明规格的既定尺寸（桌面放不下也不缩小）
    const w = Math.max(minW, this._measure('width', this._rect?.w || 620, b.width))
    const h = Math.max(minH, this._measure('height', this._rect?.h || 440, b.height))
    this._rect = { x: 16, y: 16, w, h }
    this._pctSpec = null // 重置后按固定像素固定，不再随桌面缩放被拉回
    this._userAdjusted = true
    this._applyRect(true)
    if (this.hasAttribute('hidden')) this.open()
    this.activate()
    this._syncChrome()
    this.desktop?._emitChange('reset', this)
    this.emit('reset', { x: this._rect.x, y: this._rect.y, w, h })
  }

  /** 任务栏点击：显示 / 最小化 / 置前 */
  toggle() {
    if (this.hasAttribute('hidden') || this.minimized) return this.open()
    if (this.hasAttribute('active')) return this.minimize()
    this.activate()
  }

  _syncChrome() {
    const tb = this.titleBar
    if (!tb) return
    if (this.hasAttribute('active')) tb.removeAttribute('inactive')
    else tb.setAttribute('inactive', '')
    if (this.maximized) tb.setAttribute('maximized', '')
    else tb.removeAttribute('maximized')
  }
}
define('mfd-window', MfdWindow)

/* ----------------------------------------------------------------- Taskbar */
const taskbarStyles = /* css */ `
  :host {
    display: block; position: relative; height: 48px; box-sizing: border-box;
    background: var(--mfd-taskbar-bg);
    border-top: 1px solid var(--mfd-taskbar-border);
    -webkit-backdrop-filter: blur(30px) saturate(1.6);
    backdrop-filter: blur(30px) saturate(1.6);
    -webkit-user-select: none; user-select: none;
  }
  .bar { display: flex; align-items: center; height: 100%; gap: 6px; padding: 0 8px; box-sizing: border-box; }
  .left, .right { display: flex; align-items: center; gap: 4px; flex: none; }
  .items { flex: 1 1 auto; min-width: 0; display: flex; align-items: center; justify-content: center; gap: 4px; overflow: hidden; }
  .items-inner { display: flex; align-items: center; gap: 4px; min-width: 0; overflow: hidden; }
  .item, .start {
    position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    height: 40px; min-width: 40px; padding: 0 7px; box-sizing: border-box;
    border: 1px solid transparent; border-radius: 4px; cursor: default; flex: none;
    color: var(--mfd-text);
    transition: background-color 120ms var(--mfd-ease-fast);
  }
  .item:hover, .start:hover { background: var(--mfd-taskbar-hover); }
  .item:active, .start:active { background: var(--mfd-press-color); }
  .item:focus-visible, .start:focus-visible { outline: 2px solid var(--mfd-accent); outline-offset: -2px; }
  .start { min-width: 42px; }
  .start svg { display: block; }
  .item .label { font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 120px; }
  .ind {
    position: absolute; left: 50%; bottom: 3px; width: 6px; height: 3px; border-radius: 2px;
    background: var(--mfd-text-tertiary); transform: translateX(-50%);
    transition: width 160ms var(--mfd-ease-fast), background-color 160ms var(--mfd-ease-fast);
  }
  .item.active .ind { width: 16px; background: var(--mfd-accent); }
  .item.minimized .ind { width: 6px; opacity: .55; }
  .clock {
    display: flex; flex-direction: column; align-items: flex-end; justify-content: center;
    height: 40px; padding: 0 10px; border-radius: 4px; line-height: 1.2; cursor: default;
    font-size: 12px; color: var(--mfd-text);
  }
  .clock:hover { background: var(--mfd-taskbar-hover); }
  :host([compact]) .clock .date { display: none; }
  :host([compact]) .item { min-width: 36px; padding: 0 4px; }
  /* 任务栏窗口按钮右键菜单 */
  .ctx-menu {
    position: absolute; left: 0; bottom: calc(100% + 6px); z-index: 60;
    min-width: 172px; padding: 4px; box-sizing: border-box;
    background: var(--mfd-flyout-bg); border: 1px solid var(--mfd-border);
    border-radius: 8px; box-shadow: var(--mfd-shadow-flyout);
  }
  .ctx-menu[hidden] { display: none; }
  .ctx-item {
    display: flex; align-items: center; gap: 10px; width: 100%; height: 34px;
    padding: 0 10px; box-sizing: border-box; border: 0; border-radius: 5px;
    background: transparent; color: var(--mfd-text); cursor: pointer; font-size: 13px; text-align: left;
  }
  .ctx-item:hover { background: var(--mfd-hover-color); }
  .ctx-item.danger { color: var(--mfd-error-fg, #c42b1c); }
  .ctx-item svg { display: block; flex: none; }
`

export class MfdTaskbar extends MiraElement {
  static get observedAttributes() { return ['start', 'clock', 'labels', 'height'] }
  constructor() {
    super()
    this._timer = null
  }

  html() {
    const height = this.getAttribute('height')
    if (height) this.style.height = height
    return `<style>${baseStyles}${taskbarStyles}${appTileStyles}</style>
      <div class="bar" part="bar">
        <div class="left"><slot name="start"></slot></div>
        <div class="items">
          ${this.hasAttribute('start') ? `<button class="start" part="start" data-start aria-label="开始">${windowsLogo(20)}</button>` : ''}
          <div class="items-inner" data-items></div>
        </div>
        <div class="right">
          <slot name="tray"></slot>
          ${this.hasAttribute('clock') ? '<div class="clock" part="clock"><span class="time" data-time></span><span class="date" data-date></span></div>' : ''}
        </div>
      </div>
      <div class="ctx-menu" data-ctx hidden part="context-menu">
        <button class="ctx-item" data-act="maximize">${icon('maximize', 16)}<span>最大化 / 还原</span></button>
        <button class="ctx-item" data-act="reset">${icon('refresh', 16)}<span>重置位置</span></button>
        <button class="ctx-item danger" data-act="close">${icon('close', 16)}<span>关闭</span></button>
      </div>`
  }

  connectedCallback() {
    super.connectedCallback()
    this._desktop = this.closest('mfd-desktop')
    this._onDesktopChange = () => this._renderItems()
    this._desktop?.addEventListener('mfd-desktop-change', this._onDesktopChange)
    if (typeof ResizeObserver !== 'undefined') {
      this._ro = new ResizeObserver(() => this.toggleAttribute('compact', this.clientWidth < 560))
      this._ro.observe(this)
    }
    requestAnimationFrame(() => this._renderItems())
  }

  disconnectedCallback() {
    super.disconnectedCallback()
    this._desktop?.removeEventListener('mfd-desktop-change', this._onDesktopChange)
    this._ro?.disconnect()
    clearInterval(this._timer)
    document.removeEventListener('pointerdown', this._onDocPointer)
    document.removeEventListener('keydown', this._onCtxKey)
  }

  bind() {
    this.$('[data-start]')?.addEventListener('click', () => this.emit('mfd-start', {}))
    const inner = this.$('[data-items]')
    inner?.addEventListener('click', (e) => {
      const btn = e.target.closest('.item')
      if (!btn) return
      const win = this._desktop?.getWindow(btn.dataset.win)
      if (win) win.toggle()
    })
    // 右键窗口按钮：弹出「最大化/还原、重置、关闭」菜单
    inner?.addEventListener('contextmenu', (e) => {
      const btn = e.target.closest('.item')
      if (!btn) return
      e.preventDefault()
      const win = this._desktop?.getWindow(btn.dataset.win)
      if (!win) return
      this._ctxWin = win
      const menu = this.$('[data-ctx]')
      const r = btn.getBoundingClientRect()
      menu.hidden = false
      menu.style.left = `${Math.max(4, Math.min(r.left - this.getBoundingClientRect().left, this.clientWidth - 180))}px`
    })
    const menu = this.$('[data-ctx]')
    menu?.addEventListener('click', (e) => {
      const actBtn = e.target.closest('[data-act]')
      if (!actBtn || !this._ctxWin) return
      const win = this._ctxWin
      const act = actBtn.dataset.act
      if (act === 'maximize') win.toggleMaximize()
      else if (act === 'reset') win.reset()
      else if (act === 'close') win.close()
      menu.hidden = true
      this._ctxWin = null
    })
    this._onDocPointer = (e) => {
      if (this._ctxWin && !e.composedPath().includes(menu)) { menu.hidden = true; this._ctxWin = null }
    }
    this._onCtxKey = (e) => { if (e.key === 'Escape' && this._ctxWin) { menu.hidden = true; this._ctxWin = null } }
    document.addEventListener('pointerdown', this._onDocPointer)
    document.addEventListener('keydown', this._onCtxKey)
    this._renderItems()
    this._tickClock()
    if (this.hasAttribute('clock') && !this._timer) {
      this._timer = setInterval(() => this._tickClock(), 20000)
    }
  }

  _tickClock() {
    const now = new Date()
    const time = this.$('[data-time]')
    const date = this.$('[data-date]')
    if (time) time.textContent = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
    if (date) date.textContent = `${now.getFullYear()}/${now.getMonth() + 1}/${now.getDate()}`
  }

  _renderItems() {
    const host = this.$('[data-items]')
    if (!host) return
    // 任务栏只列「打开过」的窗口：关闭（hidden）的不显示；最小化（minimized）仍显示但样式区分
    const wins = this._desktop ? this._desktop.windows.filter((w) => !w.hasAttribute('hidden')) : []
    host.innerHTML = wins.map((w) => {
      const name = w.getAttribute('name') || w.id || ''
      const active = w.hasAttribute('active') && !w.hasAttribute('minimized')
      const cls = ['item', active ? 'active' : '', w.hasAttribute('minimized') ? 'minimized' : ''].filter(Boolean).join(' ')
      const title = w.getAttribute('title') || ''
      return `<button class="${cls}" data-win="${escapeHtml(name)}" title="${escapeHtml(title)}" aria-label="${escapeHtml(title)}">
        ${appTile(w.getAttribute('icon'), w.getAttribute('icon-color'), 26)}
        ${this.hasAttribute('labels') ? `<span class="label">${escapeHtml(title)}</span>` : ''}
        <span class="ind"></span>
      </button>`
    }).join('')
  }
}
define('mfd-taskbar', MfdTaskbar)
