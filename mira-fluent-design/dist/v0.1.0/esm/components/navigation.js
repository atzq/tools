/**
 * 导航类组件
 */
import { MiraElement, define, baseStyles } from '../core/base.js'
import { icon } from '../core/icons.js'
import { escapeHtml, applyPopoverPosition, onClickOutside, clamp, watchPopoverScroll } from '../core/utils.js'
import { attachAutoScrollbar } from '../core/auto-scrollbar.js'

/* --------------------------------------------------------------- Navigation */
const navStyles = /* css */ `
  :host { display: block; height: 100%; }
  .nav {
    display: flex; flex-direction: column; height: 100%; padding: 4px;
    background: var(--mfd-nav-bg); border-right: 1px solid var(--mfd-nav-border);
    border-radius: 7px; overflow: hidden;
  }
  /* 默认：top/bottom 固定，upper(main) 自适应高度并在放不下时滚动 */
  .top, .bottom { flex: none; display: flex; flex-direction: column; gap: 2px; }
  /* bottom-gap：底部组距容器底边的留白（默认 0，保持贴底）；用 CSS 变量按场景覆盖 */
  .bottom { padding-bottom: var(--mfd-nav-bottom-gap, 0); }
  .upper { flex: 1; min-height: 0; display: flex; flex-direction: column; overflow-y: auto; overflow-x: hidden; }
  .main { flex: none; }
  :host([display-mode="compact"]) .nav { width: var(--mfd-nav-compact-width, 48px); }
  :host([display-mode="top"]) .nav { flex-direction: row; align-items: center; border-right: 0; border-bottom: 1px solid var(--mfd-nav-border); height: auto; }
  :host([display-mode="top"]) .upper { overflow: visible; display: flex; flex-direction: row; align-items: center; }
  :host([display-mode="top"]) .main { display: flex; }
  :host([display-mode="top"]) .top, :host([display-mode="top"]) .bottom { flex-direction: row; }
  /* rail：桌面应用左侧图标栏（图标在上、文字在下） */
  :host([display-mode="rail"]) .nav { width: 64px; padding: 4px 2px; }
  /* flat：嵌入应用外壳（侧栏、窗口）时去掉自带底板与圆角 */
  :host([flat]) .nav { background: transparent; border-radius: 0; padding: 0; }
  :host([flat][borderless]) .nav { border-right-color: transparent; }
  /* sticky 效果：导航自身不滚动（交给外部容器）；用 flex 弹性间隔让上下两组「拼合为一体」——
     容器够高时 upper 撑开、bottom 自然落底；不够高时 upper 收缩为 0，top/bottom 顺序贴合，
     内容超出部分由外部滚动容器滚动。不能用 CSS position:sticky 两端吸附，否则高度不足时两块会重叠裁剪。 */
  :host([sticky]) { height: 100%; }
  :host([sticky]) .nav { height: auto; min-height: 100%; overflow: visible; }
  /* sticky + rail：宽度跟随宿主，避免固定 64px 比滚动区宽 1px 产生横向滚动条 */
  :host([sticky][display-mode="rail"]) .nav { width: 100%; }
  :host([sticky]) .upper { overflow: visible; flex: 1 1 auto; }
  :host([sticky]) .top, :host([sticky]) .bottom { flex: none; }
  /* collapsible：管理后台式可折叠侧栏（顶部独立小按钮 + 宽度滑动动画） */
  :host(:not([collapsible])) .collapse-toggle { display: none; }
  /* 切换按钮是单独的小方块按钮，不占整行；展开靠左、收起居中 */
  .collapse-toggle {
    flex: none; align-self: flex-start; display: inline-flex; align-items: center; justify-content: center;
    width: 30px; height: 30px; margin: 4px 9px; padding: 0; border: 1px solid var(--mfd-border);
    border-radius: 5px; cursor: pointer; user-select: none; color: var(--mfd-text-secondary);
    transition: background-color var(--mfd-ease-fast);
  }
  .collapse-toggle:hover { background: var(--mfd-hover-color); }
  .collapse-toggle:active { background: var(--mfd-press-color); }
  .collapse-toggle svg { width: var(--mfd-nav-icon-size, 18px); height: var(--mfd-nav-icon-size, 18px); }
  :host([collapsible]) .nav {
    width: var(--mfd-nav-expanded-width, 180px);
    transition: width 180ms var(--mfd-ease-out);
  }
  /* 排除 collapsed="false"：Vue 会把布尔 false 写成属性字符串 "false"，
     若只用 [collapsed] 会在展开态误命中折叠样式 */
  :host([collapsible][collapsed]:not([collapsed="false"])) .nav { width: var(--mfd-nav-collapsed-width, 48px); }
  :host([collapsible][collapsed]:not([collapsed="false"])) .collapse-toggle { align-self: center; margin: 4px auto; }
  /* fluid：宽度完全交给外部可调容器（如 mfd-split-pane），导航只管折叠态与切换按钮 */
  :host([collapsible][fluid]) .nav { width: 100%; transition: none; }
`
export class MfdNavigation extends MiraElement {
  static get observedAttributes() { return ['display-mode', 'flat', 'borderless', 'sticky', 'collapsible', 'collapsed', 'fluid'] }
  html() {
    return `<style>${baseStyles}${navStyles}</style>
      <nav class="nav" aria-label="主导航">
        <div class="collapse-toggle" part="collapse-toggle" role="button" tabindex="0" title="收起 / 展开导航">${icon('menu', 18)}</div>
        <div class="top"><slot name="top"></slot></div>
        <div class="upper"><div class="main"><slot></slot></div></div>
        <div class="bottom"><slot name="bottom"></slot></div>
      </nav>`
  }
  sync(name) {
    if (name === 'collapsed' || name === 'collapsible' || name === 'display-mode') this._syncChildModes()
  }
  /** 折叠态让子项进入 compact（只显示图标）；展开态恢复宿主 display-mode。纯属性切换、不 re-render，保证宽度动画连续 */
  _syncChildModes() {
    const own = this.getAttribute('display-mode')
    if (!this.has('collapsible')) {
      // 原有行为：仅当宿主声明 display-mode 时下传给子项
      if (own) this.querySelectorAll('mfd-nav-item').forEach((child) => child.setAttribute('display-mode', own))
      return
    }
    const collapsed = this.has('collapsed')
    // querySelectorAll 覆盖被 Popover 等容器包裹的导航项
    this.querySelectorAll('mfd-nav-item').forEach((child) => {
      if (collapsed) child.setAttribute('display-mode', 'compact')
      else if (own) child.setAttribute('display-mode', own)
      else child.removeAttribute('display-mode')
    })
  }
  _toggleCollapsed() {
    const collapsed = !this.has('collapsed')
    this.toggleAttribute('collapsed', collapsed)
    this.emit('mfd-collapse', { collapsed })
    this.emit('update:collapsed', collapsed)
  }
  /** 折叠相关属性全部由 CSS 属性选择器驱动，update 不重建 shadow，避免打断 width 过渡 */
  update() {}
  bind() {
    const toggle = this.$('.collapse-toggle')
    if (toggle) {
      toggle.addEventListener('click', () => this._toggleCollapsed())
      toggle.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this._toggleCollapsed() }
      })
    }
    this._autoScrollbar?.detach()
    // sticky 模式滚动交给外部容器，自己不挂滚动条
    if (this.has('sticky')) return
    // 只滚 upper（top+main），bottom 固定贴底；自绘 bar 也挂在 upper 内
    const upper = this.$('.upper')
    this._autoScrollbar = attachAutoScrollbar(upper, upper, { vertical: true, horizontal: false })
  }
  disconnectedCallback() {
    super.disconnectedCallback()
    this._autoScrollbar?.detach()
    this._autoScrollbar = null
  }
}
define('mfd-navigation', MfdNavigation)
MfdNavigation.prototype.connectedCallback = function () {
  MiraElement.prototype.connectedCallback.call(this)
  // 初始同步子项显示模式（折叠态 / 宿主 display-mode）
  this._syncChildModes()
}

const navItemStyles = /* css */ `
  :host { display: block; }
  .item {
    position: relative; display: flex; align-items: center; gap: 12px; height: 40px;
    padding: 0 12px; margin: 1px 0; border-radius: 5px; cursor: pointer; user-select: none;
    color: var(--mfd-text); white-space: nowrap;
    transition: background-color 120ms var(--mfd-ease-fast);
  }
  .item:hover { background: var(--mfd-hover-color); }
  .item:active { background: var(--mfd-press-color); }
  .item.selected { background: var(--mfd-press-color); font-weight: 600; }
  .item.disabled { opacity: .45; pointer-events: none; }
  /* action：动作型导航项（如交流群 / 主题切换），点击后不保留激活态与指示条 */
  :host([action]) .item.selected { background: transparent; font-weight: 400; }
  :host([action]) .item.selected .indicator { opacity: 0; transform: translateY(-50%) scaleY(.2); }
  :host([action][display-mode="rail"]) .item.selected .indicator { opacity: 0; transform: translateY(-50%) scaleY(.2); }
  .indicator {
    position: absolute; left: 0; top: 50%; width: 3px; height: var(--mfd-nav-indicator-len, 16px);
    border-radius: 1.5px; background: var(--mfd-accent); opacity: 0;
    transform: translateY(-50%) scaleY(.2);
    transition: opacity 150ms, transform 400ms var(--mfd-ease-out);
  }
  .item.selected .indicator { opacity: 1; transform: translateY(-50%) scaleY(1); }
  .item[indicator-position="right"] .indicator { left: auto; right: 0; }
  .item[indicator-position="top"] .indicator,
  .item[indicator-position="bottom"] .indicator {
    left: 50%; width: var(--mfd-nav-indicator-len, 16px); height: 3px;
    transform: translateX(-50%) scaleX(.2);
  }
  .item[indicator-position="top"] .indicator { top: 0; }
  .item[indicator-position="bottom"] .indicator { top: auto; bottom: 0; }
  .item[indicator-position="top"].selected .indicator,
  .item[indicator-position="bottom"].selected .indicator { transform: translateX(-50%) scaleX(1); }
  .icon { display: inline-flex; flex: none; color: var(--mfd-text-secondary); }
  .icon svg { width: var(--mfd-nav-icon-size, 18px); height: var(--mfd-nav-icon-size, 18px); }
  :host([display-mode="compact"]) .icon svg { width: var(--mfd-nav-icon-size, 16px); height: var(--mfd-nav-icon-size, 16px); }
  .item.selected .icon { color: var(--mfd-accent); }
  .label { flex: 1; overflow: hidden; text-overflow: ellipsis; }
  .chev { display: inline-flex; color: var(--mfd-text-tertiary); transition: transform 200ms var(--mfd-ease-fast); }
  .chev.open { transform: rotate(90deg); }
  .children { display: none; padding-left: 0; }
  .children.open { display: block; }
  :host([child]) .item { padding-left: 38px; }
  .badge { font-size: 11px; color: #fff; background: var(--mfd-accent); border-radius: 8px; padding: 0 5px; }
  :host([display-mode="compact"]) .label, :host([display-mode="compact"]) .chev,
  :host([display-mode="compact"]) .badge { display: none; }
  :host([display-mode="minimal"]) .label, :host([display-mode="minimal"]) .chev,
  :host([display-mode="minimal"]) .badge { display: none; }
  :host([display-mode="compact"]) .item,
  :host([display-mode="minimal"]) .item { width: 100%; padding: 0; justify-content: center; }
  :host([icon-top]) .item, :host([display-mode="top"]) .item {
    flex-direction: column; gap: 4px; height: auto; min-height: 56px;
    padding: 8px 6px; justify-content: center; text-align: center;
  }
  :host([icon-top]) .label, :host([display-mode="top"]) .label { flex: none; width: 100%; }
  /* rail：图标在上、文字在下（样式必须写在导航项自己的 shadow 里） */
  :host([display-mode="rail"]) .item {
    flex-direction: column; gap: 4px; height: auto; min-height: 54px;
    padding: 7px 2px; justify-content: center; text-align: center;
  }
  :host([display-mode="rail"]) .label {
    flex: none; width: 56px; max-width: 56px; font-size: 11px; line-height: 1.2;
    white-space: normal; text-align: center; overflow: visible; text-overflow: clip;
  }
  :host([display-mode="rail"]) .icon svg { width: 20px; height: 20px; }
  /* rail 指示条同 Fluent：左侧竖向细条（与常规模式一致），而非顶部 */
  :host([display-mode="rail"]) .indicator {
    top: 50%; left: 0; width: 3px; height: var(--mfd-nav-indicator-len, 20px);
    transform: translateY(-50%) scaleY(.2);
  }
  :host([display-mode="rail"]) .item.selected .indicator { transform: translateY(-50%) scaleY(1); }
`
export class MfdNavItem extends MiraElement {
  static get observedAttributes() {
    return ['icon', 'label', 'selected', 'expandable', 'expanded', 'disabled', 'badge',
      'icon-size', 'indicator-position', 'indicator-length', 'action', 'active', 'icon-slot']
  }
  html() {
    const expandable = this.has('expandable')
    const compact = ['compact', 'minimal'].includes(this.getAttribute('display-mode'))
    const iconSize = this.getNum('icon-size', compact ? 16 : 18)
    const indicatorLength = this.getNum('indicator-length', 16)
    const indicatorPosition = this.getAttribute('indicator-position') || 'left'
    return `<style>${baseStyles}${navItemStyles}</style>
      <div class="item ${this.has('selected') ? 'selected' : ''} ${this.has('disabled') ? 'disabled' : ''}"
        role="button" tabindex="0" indicator-position="${indicatorPosition}"
        style="--mfd-nav-icon-size:${iconSize}px;--mfd-nav-indicator-len:${indicatorLength}px">
        <span class="indicator"></span>
        ${this.getAttribute('icon') ? `<span class="icon">${icon(this.getAttribute('icon'), 18)}</span>` : ''}
        ${this.has('icon-slot') ? `<span class="icon"><slot name="icon"></slot></span>` : ''}
        <span class="label">${escapeHtml(this.getAttribute('label') || '')}<slot></slot></span>
        ${this.getAttribute('badge') ? `<span class="badge">${escapeHtml(this.getAttribute('badge'))}</span>` : ''}
        ${expandable ? `<span class="chev ${this.has('expanded') ? 'open' : ''}">${icon('chevronRight', 14)}</span>` : ''}
      </div>
      ${expandable ? `<div class="children ${this.has('expanded') ? 'open' : ''}"><slot name="children"></slot></div>` : ''}`
  }
  bind() {
    this.$('.item')?.addEventListener('click', () => {
      if (this.has('disabled')) return
      if (this.has('expandable')) this.toggleAttribute('expanded', !this.has('expanded'))
      // 不能 emit 名为 'click' 的自定义事件：原生 click 已从 shadow 冒泡到宿主，
      // 再 emit('click') 会让 Vue @click 收到两次，toggle 类处理器被连续调用两次（开了又关）。
      this.emit('activate', { label: this.getAttribute('label'), selected: !this.has('selected') })
    })
  }
}
MfdNavItem.prototype.connectedCallback = function () {
  if (this.parentElement?.closest('mfd-nav-item')) this.setAttribute('child', '')
  const mode = this.closest('mfd-navigation')?.getAttribute('display-mode')
  if (mode) this.setAttribute('display-mode', mode)
  MiraElement.prototype.connectedCallback.call(this)
}
define('mfd-nav-item', MfdNavItem)

export class MfdNavSeparator extends MiraElement {
  html() {
    return `<style>${baseStyles}:host{display:block;height:1px;margin:8px 10px;background:var(--mfd-nav-border)}</style><div></div>`
  }
}
define('mfd-nav-separator', MfdNavSeparator)

export class MfdNavHeader extends MiraElement {
  html() {
    return `<style>${baseStyles}:host{display:block;padding:8px 12px 4px;font-size:12px;font-weight:600;color:var(--mfd-text-tertiary)}</style><div><slot></slot></div>`
  }
}
define('mfd-nav-header', MfdNavHeader)

/* -------------------------------------------------------------------- Pivot */
const pivotStyles = /* css */ `
  :host { display: block; }
  .tabs { position: relative; display: flex; gap: 2px; border-bottom: 1px solid var(--mfd-border); }
  .tab {
    position: relative; height: 36px; padding: 10px 12px; cursor: pointer; user-select: none;
    color: var(--mfd-text-secondary); white-space: nowrap;
    transition: color 120ms var(--mfd-ease-fast), background 120ms;
  }
  .tab:hover { color: var(--mfd-text); background: var(--mfd-hover-color); }
  .tab.active { color: var(--mfd-accent); font-weight: 600; }
  .indicator {
    position: absolute; bottom: -1px; height: 3px; border-radius: 2px 2px 0 0;
    background: var(--mfd-accent); transition: left 200ms var(--mfd-ease-out), width 200ms var(--mfd-ease-out);
  }
  .content { padding-top: 12px; }
  /* no-divider：隐藏标签栏底部横线（保留选中指示条） */
  :host([no-divider]) .tabs { border-bottom-color: transparent; }
`
export class MfdPivot extends MiraElement {
  static get observedAttributes() { return ['value', 'indicator-length', 'no-divider'] }
  constructor() { super(); this.items = [] }
  setItems(v) { this.items = v || []; if (this._rendered) this.update() }
  get value() { return this.getAttribute('value') ?? String(this.items[0]?.value ?? '') }
  set value(v) { this.setAttribute('value', String(v)) }
  html() {
    const items = this.items
    const current = String(this.value)
    const tabs = items.map((it) => {
      const v = String(it.value ?? it.label ?? it)
      return `<div class="tab ${v === current ? 'active' : ''}" data-value="${escapeHtml(v)}">${escapeHtml(String(it.label ?? it))}</div>`
    }).join('')
    return `<style>${baseStyles}${pivotStyles}</style>
      <div class="tabs" role="tablist">${tabs}<span class="indicator"></span></div>
      <div class="content"><slot></slot></div>`
  }
  bind() {
    const place = () => {
      const active = this.$('.tab.active')
      const ind = this.$('.indicator')
      if (!active || !ind) return
      const length = this.getNum('indicator-length', 16)
      ind.style.width = `${length}px`
      ind.style.left = `${active.offsetLeft + (active.offsetWidth - length) / 2}px`
    }
    requestAnimationFrame(place)
    this._syncItems()
    this.$$('.tab').forEach((tab) => tab.addEventListener('click', () => {
      this.value = tab.dataset.value
      const detail = { value: this.value, label: tab.textContent }
      this.emit('input', { value: this.value })
      this.emit('change', detail)
      this.emit('update:modelValue', { value: this.value })
    }))
  }

  /** 自动按 value 切换 mfd-pivot-item 的 active，调用方不必手动管理子项 */
  _syncItems() {
    const current = String(this.value)
    this.querySelectorAll('mfd-pivot-item').forEach((item) => {
      const value = item.getAttribute('value')
      if (value != null && value === current) item.setAttribute('active', '')
      else item.removeAttribute('active')
    })
  }
}
define('mfd-pivot', MfdPivot)
export class MfdPivotItem extends MiraElement {
  static get observedAttributes() { return ['active', 'value'] }
  html() { return `<style>${baseStyles}:host{display:none}:host([active]){display:block}</style><slot></slot>` }
}
define('mfd-pivot-item', MfdPivotItem)

/* ---------------------------------------------------------------- Segmented */
const segmentedStyles = /* css */ `
  :host { display: inline-flex; }
  .root { position: relative; display: inline-flex; padding: 2px; border-radius: var(--mfd-radius-md);
          background: var(--mfd-surface-active); border: 1px solid var(--mfd-border); }
  .thumb { position: absolute; top: 2px; bottom: 2px; border-radius: 4px; background: var(--mfd-surface-strong);
           box-shadow: 0 1px 3px var(--mfd-shadow-color); transition: left 200ms var(--mfd-ease-out), width 200ms var(--mfd-ease-out); }
  .seg { position: relative; height: 26px; min-width: 44px; padding: 0 10px; display: inline-flex;
         align-items: center; justify-content: center; cursor: pointer; user-select: none; font-size: 13px;
         color: var(--mfd-text-secondary); transition: color 200ms; }
  .seg.active { color: var(--mfd-text); font-weight: 600; }
`
export class MfdSegmented extends MiraElement {
  static get observedAttributes() { return ['value'] }
  constructor() { super(); this.items = [] }
  setItems(v) { this.items = v || []; if (this._rendered) this.update() }
  get value() { return this.getAttribute('value') ?? String(this.items[0]?.value ?? 0) }
  set value(v) { this.setAttribute('value', String(v)) }
  html() {
    const current = String(this.value)
    const segs = this.items.map((it, i) => {
      const v = String(it.value ?? i)
      return `<span class="seg ${v === current ? 'active' : ''}" data-value="${escapeHtml(v)}" data-index="${i}">
        ${it.icon ? icon(it.icon, 14) : ''}${escapeHtml(String(it.label ?? it))}</span>`
    }).join('')
    return `<style>${baseStyles}${segmentedStyles}</style><div class="root" role="tablist"><span class="thumb"></span>${segs}</div>`
  }
  bind() {
    const place = () => {
      const active = this.$('.seg.active')
      const thumb = this.$('.thumb')
      if (!active || !thumb) return
      thumb.style.left = `${active.offsetLeft}px`
      thumb.style.width = `${active.offsetWidth}px`
    }
    requestAnimationFrame(place)
    this.$$('.seg').forEach((seg) => seg.addEventListener('click', () => {
      this.value = seg.dataset.value
      this.emit('change', { value: this.value, index: Number(seg.dataset.index) })
    }))
  }
}
define('mfd-segmented', MfdSegmented)

/* ---------------------------------------------------------------------- Menu */
const menuStyles = /* css */ `
  :host { display: inline-flex; }
  .menu {
    position: fixed; z-index: var(--mfd-z-popover); min-width: 180px; padding: 4px 0; margin: 0;
    list-style: none; background: var(--mfd-menu-bg); border: 1px solid var(--mfd-border);
    border-radius: 9px; box-shadow: var(--mfd-shadow-flyout);
    animation: mfd-menu-in 150ms var(--mfd-ease-fast); transform-origin: top;
  }
  @keyframes mfd-menu-in { from { opacity: 0; transform: scale(.96) translateY(-4px); } }
  .menu[hidden] { display: none; }
  .item {
    display: flex; align-items: center; gap: 10px; height: 32px; margin: 2px 6px; padding: 0 10px;
    border-radius: var(--mfd-radius-sm); cursor: pointer; user-select: none; white-space: nowrap;
  }
  .item:hover { background: var(--mfd-hover-color); }
  .item.disabled { opacity: .45; pointer-events: none; }
  .item .ico { display: inline-flex; width: 16px; color: var(--mfd-text-secondary); }
  .item .text { flex: 1; }
  .item .shortcut { color: var(--mfd-text-tertiary); font-size: 12px; }
  .item .check { color: var(--mfd-accent); display: inline-flex; }
  .divider { height: 1px; margin: 4px 10px; background: var(--mfd-border); }
`
export class MfdMenu extends MiraElement {
  static get observedAttributes() { return ['open', 'placement'] }
  constructor() { super(); this.items = [] }
  setItems(v) { this.items = v || []; if (this._rendered) this.update() }
  html() {
    const items = this.items.map((it) => {
      if (it.divider) return '<li class="divider"></li>'
      return `<li class="item ${it.disabled ? 'disabled' : ''}" data-index="${this.items.indexOf(it)}" role="menuitem">
        <span class="ico">${it.icon ? icon(it.icon, 15) : ''}</span>
        <span class="text">${escapeHtml(String(it.label ?? ''))}</span>
        ${it.shortcut ? `<span class="shortcut">${escapeHtml(it.shortcut)}</span>` : ''}
        ${it.checked ? `<span class="check">${icon('check', 14)}</span>` : ''}
      </li>`
    }).join('')
    return `<style>${baseStyles}${menuStyles}</style>
      <span class="trigger" part="trigger"><slot name="trigger"><slot></slot></slot></span>
      <ul class="menu" role="menu" ${this.has('open') ? '' : 'hidden'}>${items}<slot name="footer"></slot></ul>`
  }
  bind() {
    this._detachFollow?.(); this._detachFollow = null
    const menu = this.$('.menu')
    const trigger = this.$('.trigger')
    trigger.addEventListener('click', () => this.toggleAttribute('open', !this.has('open')))
    trigger.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown') { e.preventDefault(); this.setAttribute('open', '') } })
    if (this.has('open')) {
      const place = () => {
        if (menu.hidden) return
        applyPopoverPosition(trigger, menu, { placement: this.getAttribute('placement') || 'bottom-start' })
      }
      requestAnimationFrame(place)
      this._detachFollow?.(); this._detachFollow = watchPopoverScroll(place)
      this._outside = onClickOutside(this, () => this.removeAttribute('open'), { ignore: [menu] })
    }
    this.$$('.item').forEach((li) => li.addEventListener('click', () => {
      const item = this.items[Number(li.dataset.index)]
      if (!item || item.disabled) return
      this.emit('select', { item, index: Number(li.dataset.index) })
      this.removeAttribute('open')
    }))
    this._keyHandler = (e) => { if (e.key === 'Escape') this.removeAttribute('open') }
    document.addEventListener('keydown', this._keyHandler)
  }
  disconnectedCallback() {
    super.disconnectedCallback?.()
    if (this._keyHandler) document.removeEventListener('keydown', this._keyHandler)
    if (typeof this._outside === 'function') this._outside()
    this._detachFollow?.(); this._detachFollow = null
  }
}
define('mfd-menu', MfdMenu)

export class MfdMenuItem extends MiraElement {
  static get observedAttributes() { return ['icon', 'checked', 'disabled'] }
  html() {
    return `<style>${baseStyles}
      :host { display: flex; align-items: center; gap: 10px; height: 32px; margin: 2px 6px; padding: 0 10px;
              border-radius: var(--mfd-radius-sm); cursor: pointer; }
      :host(:hover) { background: var(--mfd-hover-color); }
      :host([disabled]) { opacity: .45; pointer-events: none; }
    </style>${this.getAttribute('icon') ? icon(this.getAttribute('icon'), 15) : ''}<span><slot></slot></span>
    ${this.has('checked') ? `<span>${icon('check', 14)}</span>` : ''}`
  }
}
define('mfd-menu-item', MfdMenuItem)

/* --------------------------------------------------------------- Command bar */
export class MfdCommandBar extends MiraElement {
  html() {
    return `<style>${baseStyles}
      :host { display: block; }
      .bar { display: flex; align-items: center; gap: 4px; padding: 4px; border-radius: var(--mfd-radius);
             background: var(--mfd-surface); border: 1px solid var(--mfd-border); }
      ::slotted(mfd-separator) { width: 1px; height: 20px; background: var(--mfd-border); margin: 0 4px; }
    </style><div class="bar" role="toolbar"><slot></slot></div>`
  }
}
define('mfd-command-bar', MfdCommandBar)

export class MfdSeparator extends MiraElement {
  html() { return `<style>${baseStyles}:host{display:inline-block;width:1px;height:20px;background:var(--mfd-border);vertical-align:middle;margin:0 4px}</style><span></span>` }
}
define('mfd-separator', MfdSeparator)
