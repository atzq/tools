/**
 * 布局组件：Row / Col（24 栅格）与 Container / Header / Aside / Main / Footer（页面布局容器）
 * API 对齐 Element 的 Layout 与 Container。
 */
import { MiraElement, define, baseStyles } from '../core/base.js'
import { attachAutoScrollbar } from '../core/auto-scrollbar.js'
import { escapeHtml } from '../core/utils.js'
import { icon } from '../core/icons.js'

/* ------------------------------------------------------------------- Layout */
const BREAKPOINTS = {
  xs: '(max-width: 767px)',
  sm: '(min-width: 768px)',
  md: '(min-width: 992px)',
  lg: '(min-width: 1200px)',
  xl: '(min-width: 1920px)',
}
const RESPONSIVE = ['xs', 'sm', 'md', 'lg', 'xl']

const pct = (n) => `${(Number(n) / 24 * 100).toFixed(8)}%`

/** 把 span/offset/pull/push 值转换为 :host 声明 */
function colDecls(value) {
  if (value == null) return ''
  const o = typeof value === 'object' ? value : { span: value }
  const d = []
  if (o.span != null) {
    d.push(`width:${pct(o.span)}`)
    if (Number(o.span) === 0) d.push('display:none')
  }
  if (o.offset != null) d.push(`margin-left:${pct(o.offset)}`)
  if (o.pull != null) d.push('position:relative', `right:${pct(o.pull)}`)
  if (o.push != null) d.push('position:relative', `left:${pct(o.push)}`)
  return d.join(';')
}

const rowStyles = /* css */ `
  :host {
    display: block; position: relative; box-sizing: border-box;
    margin-left: calc(var(--mfd-row-gutter, 0px) / -2);
    margin-right: calc(var(--mfd-row-gutter, 0px) / -2);
  }
  :host::before, :host::after { display: table; content: ''; }
  :host::after { clear: both; }
  :host([type="flex"]) { display: flex; }
  :host([type="flex"])::before, :host([type="flex"])::after { display: none; }
  /* gap：行内子元素最小间距（el-row 式 gap），min-height：行最小高度，中线对齐由 align=middle 控制 */
  :host([type="flex"]) { gap: var(--mfd-row-gap, 0px); min-height: var(--mfd-row-min-height, 0); align-items: center; }
  :host([type="flex"][justify="end"]) { justify-content: flex-end; }
  :host([type="flex"][justify="center"]) { justify-content: center; }
  :host([type="flex"][justify="space-between"]) { justify-content: space-between; }
  :host([type="flex"][justify="space-around"]) { justify-content: space-around; }
  :host([type="flex"][align="top"]) { align-items: flex-start; }
  :host([type="flex"][align="middle"]) { align-items: center; }
  :host([type="flex"][align="bottom"]) { align-items: flex-end; }
  :host([type="flex"][no-wrap]) { flex-wrap: nowrap; }
`

export class MfdRow extends MiraElement {
  static get observedAttributes() { return ['gutter', 'type', 'justify', 'align', 'gap', 'min-height', 'no-wrap'] }
  html() {
    const gutter = this.getNum('gutter', 0)
    const unit = (v) => (v != null && /^\d+(\.\d+)?$/.test(v.trim()) ? `${v}px` : v)
    const gap = unit(this.getAttribute('gap'))
    const minH = unit(this.getAttribute('min-height'))
    const vars = [
      `--mfd-row-gutter: ${gutter}px`,
      gap != null ? `--mfd-row-gap: ${escapeHtml(gap)}` : '',
      minH != null ? `--mfd-row-min-height: ${escapeHtml(minH)}` : '',
    ].filter(Boolean).join(';')
    return `<style>${baseStyles}${rowStyles}
      :host { ${vars}; }
    </style><slot></slot>`
  }
}
define('mfd-row', MfdRow)

export class MfdCol extends MiraElement {
  static get observedAttributes() { return ['span', 'offset', 'pull', 'push', ...RESPONSIVE] }
  constructor() {
    super()
    RESPONSIVE.forEach((k) => { this[`_${k}`] = undefined })
  }
  // 响应式属性支持对象（DOM 属性）与数字（attribute）
  _get(key, attrDefault) {
    const prop = this[`_${key}`]
    if (prop != null) return prop
    return this.hasAttribute(key) ? this.getAttribute(key) : attrDefault
  }
  html() {
    const base = colDecls({
      span: this._get('span', 24),
      offset: this._get('offset', 0),
      pull: this._get('pull', 0),
      push: this._get('push', 0),
    })
    const media = RESPONSIVE.map((k) => {
      const v = this._get(k, null)
      if (v == null) return ''
      const decl = colDecls(v)
      return decl ? `@media only screen and ${BREAKPOINTS[k]}{:host{${decl}}}` : ''
    }).join('')
    return `<style>${baseStyles}
      :host { display: block; box-sizing: border-box; float: left; position: relative;
              padding-left: calc(var(--mfd-row-gutter, 0px) / 2);
              padding-right: calc(var(--mfd-row-gutter, 0px) / 2); ${base} }
      ${media}
    </style><slot></slot>`
  }
  sync(name) { if (RESPONSIVE.includes(name)) this[`_${name}`] = undefined }
}
// 为 xs/sm/md/lg/xl 定义属性访问器，setter 触发重渲染以支持 Vue 对象传入
RESPONSIVE.forEach((key) => {
  Object.defineProperty(MfdCol.prototype, key, {
    configurable: true,
    get() { return this._get(key, null) },
    set(v) {
      this[`_${key}`] = v
      if (this._rendered) this.render()
    },
  })
})
define('mfd-col', MfdCol)

/* ---------------------------------------------------------------- Container */
const containerStyles = /* css */ `
  :host { display: flex; flex-direction: row; flex: 1; flex-basis: auto; box-sizing: border-box; min-width: 0; }
  :host([vertical]) { flex-direction: column; }
`
export class MfdContainer extends MiraElement {
  static get observedAttributes() { return ['direction'] }
  connectedCallback() {
    super.connectedCallback()
    this._observer = new MutationObserver(() => this._resolveDirection())
    this._observer.observe(this, { childList: true })
    requestAnimationFrame(() => this._resolveDirection())
  }
  disconnectedCallback() {
    super.disconnectedCallback()
    this._observer?.disconnect()
  }
  _resolveDirection() {
    const dir = this.getAttribute('direction')
    if (dir === 'vertical') return this.setAttribute('vertical', '')
    if (dir === 'horizontal') return this.removeAttribute('vertical')
    const hasBlock = Array.from(this.children).some((c) => /^MFD-(HEADER|FOOTER)$/.test(c.tagName))
    hasBlock ? this.setAttribute('vertical', '') : this.removeAttribute('vertical')
  }
  html() { return `<style>${baseStyles}${containerStyles}</style><slot></slot>` }
}
define('mfd-container', MfdContainer)

const sectionBase = /* css */ `
  :host { display: block; box-sizing: border-box; flex-shrink: 0; }
`

const headerStyles = /* css */ `
  ${sectionBase}
  :host { padding: 0 20px; }
  :host([no-padding]) { padding: 0; }
`
export class MfdHeader extends MiraElement {
  static get observedAttributes() { return ['height', 'no-padding'] }
  html() {
    return `<style>${baseStyles}${headerStyles}</style><slot></slot>`
  }
  connectedCallback() {
    if (!this.hasAttribute('height')) this.setAttribute('height', '60px')
    super.connectedCallback()
  }
  sync(name) {
    if (name === 'height') this.style.height = this.getAttribute('height') || '60px'
  }
}
define('mfd-header', MfdHeader)

const asideStyles = /* css */ `
  ${sectionBase}
  :host { overflow: hidden; }
  /* no-scroll：滚动由内部内容自行处理（如文档站侧栏包了 mfd-scrollbar），
     不再产生内部滚动容器，避免 sticky 相对它定位而失效 */
  :host([no-scroll]) { overflow: visible; }
  .scroll-host { position: relative; width: 100%; height: 100%; }
  .scroll { width: 100%; height: 100%; overflow: auto; }
`
export class MfdAside extends MiraElement {
  static get observedAttributes() { return ['width', 'no-scroll'] }
  html() {
    const inner = this.has('no-scroll')
      ? '<slot></slot>'
      : '<div class="scroll-host"><div class="scroll"><slot></slot></div></div>'
    return `<style>${baseStyles}${asideStyles}</style>${inner}`
  }
  connectedCallback() {
    if (!this.hasAttribute('width')) this.setAttribute('width', '300px')
    super.connectedCallback()
  }
  sync(name) {
    if (name === 'width') this.style.width = this.getAttribute('width') || '300px'
  }
  bind() {
    this._autoScrollbar?.detach()
    this._autoScrollbar = null
    const scroller = this.$('.scroll')
    if (scroller) this._autoScrollbar = attachAutoScrollbar(scroller, this.$('.scroll-host'), { vertical: true, horizontal: false, gutter: true })
  }
  disconnectedCallback() {
    super.disconnectedCallback()
    this._autoScrollbar?.detach()
    this._autoScrollbar = null
  }
}
define('mfd-aside', MfdAside)

const footerStyles = /* css */ `
  ${sectionBase}
  :host { padding: 0 20px; }
  :host([no-padding]) { padding: 0; }
`
export class MfdFooter extends MiraElement {
  static get observedAttributes() { return ['height', 'no-padding'] }
  html() { return `<style>${baseStyles}${footerStyles}</style><slot></slot>` }
  connectedCallback() {
    if (!this.hasAttribute('height')) this.setAttribute('height', '60px')
    super.connectedCallback()
  }
  sync(name) {
    if (name === 'height') this.style.height = this.getAttribute('height') || '60px'
  }
}
define('mfd-footer', MfdFooter)

const mainStyles = /* css */ `
  :host { display: block; flex: 1; flex-basis: auto; overflow: hidden; box-sizing: border-box; padding: 20px; }
  :host([no-padding]) { padding: 0; }
  :host([no-scroll]) { overflow: visible; }
  .scroll-host { position: relative; width: 100%; height: 100%; }
  .scroll { width: 100%; height: 100%; overflow: auto; }
`
export class MfdMain extends MiraElement {
  static get observedAttributes() { return ['no-scroll', 'no-padding'] }
  html() {
    const inner = this.has('no-scroll')
      ? '<slot></slot>'
      : '<div class="scroll-host"><div class="scroll"><slot></slot></div></div>'
    return `<style>${baseStyles}${mainStyles}</style>${inner}`
  }
  bind() {
    this._autoScrollbar?.detach()
    this._autoScrollbar = null
    const scroller = this.$('.scroll')
    if (scroller) this._autoScrollbar = attachAutoScrollbar(scroller, this.$('.scroll-host'), { vertical: true, horizontal: true, gutter: true })
  }
  disconnectedCallback() {
    super.disconnectedCallback()
    this._autoScrollbar?.detach()
    this._autoScrollbar = null
  }
}
define('mfd-main', MfdMain)

/* ------------------------------------------------------------- Form 表单布局 */
/**
 * mfd-form：类 el-form 的表单布局容器，统一管理「标签列 + 控件列」。
 * 通过 CSS 变量把配置下传给内部的 mfd-form-item / mfd-settings-card：
 *   --mfd-form-label-width   标签列宽（默认 120px），auto 表示按内容自适应
 *   --mfd-form-label-align   标签对齐 left / right（默认 right）
 *   --mfd-form-control-align 控件在控件列内的对齐 left / right / stretch（默认 stretch）
 *   --mfd-form-gap           行间距（默认 12px）
 *   --mfd-form-control-max   控件最大宽度（默认 none）
 */
const formStyles = /* css */ `
  :host { display: block; box-sizing: border-box; }
  .form { display: flex; flex-direction: column; gap: var(--mfd-form-gap, 12px); width: 100%; }
  :host([inline]) .form { flex-direction: row; flex-wrap: wrap; align-items: flex-start; }
`
export class MfdForm extends MiraElement {
  static get observedAttributes() { return ['label-width', 'label-align', 'control-align', 'gap', 'control-max', 'inline', 'expand-mode', 'row-height', 'item-gap'] }
  connectedCallback() {
    super.connectedCallback()
    this._syncVars()
  }
  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue) return
    this._syncVars()
    super.attributeChangedCallback(name, oldValue, newValue)
  }
  /** 变量写在宿主上：插槽子元素在 light DOM，只有宿主变量才能继承给它们 */
  _syncVars() {
    const map = {
      'label-width': '--mfd-form-label-width',
      'label-align': '--mfd-form-label-align',
      'control-align': '--mfd-form-control-align',
      'gap': '--mfd-form-gap',
      'control-max': '--mfd-form-control-max',
      'row-height': '--mfd-form-row-height',
      'item-gap': '--mfd-form-item-gap',
    }
    Object.entries(map).forEach(([attr, cssVar]) => {
      const v = this.getAttribute(attr)
      if (v) this.style.setProperty(cssVar, v)
      else this.style.removeProperty(cssVar)
    })
  }
  html() {
    return `<style>${baseStyles}${formStyles}</style>
      <div class="form" part="form"><slot></slot></div>`
  }
}
define('mfd-form', MfdForm)

const formItemStyles = /* css */ `
  :host { display: block; }
  .row {
    display: grid; grid-template-columns: var(--mfd-form-label-width, 120px) minmax(0, 1fr);
    align-items: center; gap: var(--mfd-form-item-gap, 12px);
    min-height: var(--mfd-form-row-height, 40px);
  }
  /* 标签列 auto：按内容宽度自适应；form 的 label-width="auto" 会下传同名变量 */
  :host([label-width="auto"]) .row { grid-template-columns: max-content minmax(0, 1fr); }
  /* full：只有控件、无标签列时跨满整行（如整行说明、按钮行） */
  :host([full]) .row { grid-template-columns: minmax(0, 1fr); }
  :host([full]) .label { display: none; }
  .label {
    font-size: 14px; color: var(--mfd-text-secondary);
    text-align: var(--mfd-form-label-align, right);
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .control { display: flex; align-items: center; min-width: 0; justify-content: var(--mfd-form-control-align, stretch); gap: var(--mfd-form-item-gap, 12px); }
  .control ::slotted(*) { max-width: var(--mfd-form-control-max, none); }
  /* actions：右操作栏，放一组按钮（安装/卸载等），右对齐且按钮间留间距 */
  .actions { display: inline-flex; align-items: center; gap: 8px; margin-left: auto; flex: none; }
  .actions:empty { display: none; }
  .required .label::before { content: '*'; color: var(--mfd-accent); margin-right: 4px; }
`
export class MfdFormItem extends MiraElement {
  static get observedAttributes() { return ['label', 'required', 'full'] }
  html() {
    const label = this.getAttribute('label') || ''
    const req = this.has('required')
    return `<style>${baseStyles}${formItemStyles}</style>
      <div class="row ${req ? 'required' : ''}" part="row">
        <div class="label" part="label"><slot name="label">${escapeHtml(label)}</slot></div>
        <div class="control" part="control"><slot></slot><span class="actions" part="actions"><slot name="actions"></slot></span></div>
      </div>`
  }
}
define('mfd-form-item', MfdFormItem)

/* ------------------------------------------------ Split 可拖拽分割面板容器 */
/** 把 "200px" / "30%" / 纯数字 解析为像素；base 为参考的父容器尺寸 */
function toPx(value, base, fallback = 0) {
  if (value == null || value === '') return fallback
  const s = String(value).trim()
  if (s.endsWith('%')) return Math.max(0, base * parseFloat(s) / 100)
  const n = parseFloat(s)
  return Number.isFinite(n) ? Math.max(0, n) : fallback
}
const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), Math.max(lo, hi))

const splitStyles = /* css */ `
  :host { display: block; box-sizing: border-box; width: 100%; height: 100%; min-width: 0; min-height: 0; }
  .split { display: flex; width: 100%; height: 100%; min-width: 0; min-height: 0; }
  :host([direction="vertical"]) .split { flex-direction: column; }
`

/**
 * mfd-split：可拖拽分割容器。
 * 子项为 mfd-split-pane；每个面板自带拖手柄，拖动改变自身尺寸，相邻面板 flex:1 吸收剩余。
 * 支持 horizontal / vertical、嵌套（面板内再放 mfd-split）。
 */
export class MfdSplit extends MiraElement {
  static get observedAttributes() { return ['direction', 'gutter'] }
  html() { return `<style>${baseStyles}${splitStyles}</style><div class="split" part="split"><slot></slot></div>` }
  get _vertical() { return this.getAttribute('direction') === 'vertical' }
  connectedCallback() {
    super.connectedCallback()
    this._ro = new ResizeObserver(() => this._syncPanes())
    this._ro.observe(this)
    requestAnimationFrame(() => this._syncPanes())
  }
  disconnectedCallback() { super.disconnectedCallback(); this._ro?.disconnect() }
  _panes() { return Array.from(this.children).filter((c) => c.localName === 'mfd-split-pane') }
  _syncPanes() {
    const panes = this._panes()
    const last = panes[panes.length - 1]
    panes.forEach((p) => {
      p.setAttribute('data-dir', this._vertical ? 'vertical' : 'horizontal')
      p.toggleAttribute('data-last', p === last)
    })
  }
  bind() { this._syncPanes?.() }
  sync() { this._syncPanes?.() }
}
define('mfd-split', MfdSplit)

const splitPaneStyles = /* css */ `
  :host { display: block; position: relative; flex: 0 0 auto; box-sizing: border-box;
          min-width: 0; min-height: 0; overflow: visible; background: var(--mfd-split-pane-bg, transparent);
          transition: flex-basis 180ms var(--mfd-ease-out); }
  /* 拖拽过程中关闭过渡，避免手柄跟手延迟；折叠/收起等程序化改尺寸时保留滑动动画 */
  :host([dragging]) { transition: none; }
  /* 默认（纯布局）：内容区绝对铺满宿主，flex 纵向，slotted 子元素直接作为 flex 项，
     天然填满并随面板尺寸自适应；overflow:hidden 只裁剪不产生多余滚动条。
     需要整块滚动时给面板加 scroll 属性。 */
  .content { position: absolute; inset: 0; display: flex; flex-direction: column;
             min-width: 0; min-height: 0; overflow: hidden; box-sizing: border-box;
             padding: var(--mfd-split-pane-padding, 0); }
  /* scroll 模式：内容整体放入自绘滚动容器（opt-in）。默认纵向滚动、禁止横向滚动条；
     scroll-x 才允许横向（如代码区）。 */
  .scroll-host { position: absolute; inset: 0; overflow: hidden; }
  .scroll { width: 100%; height: 100%; overflow-y: auto; overflow-x: hidden; box-sizing: border-box;
            padding: var(--mfd-split-pane-padding, 0); }
  /* padding 与自绘滚动条 gutter 叠加：右侧/底部额外留滚动条位，避免二者互相覆盖 */
  .scroll.mfd-ab-gutter.mfd-ab-has-v { padding-right: calc(var(--mfd-split-pane-padding, 0px) + var(--mfd-ab-gutter, 10px)); }
  .scroll.mfd-ab-gutter.mfd-ab-has-h { padding-bottom: calc(var(--mfd-split-pane-padding, 0px) + var(--mfd-ab-gutter-h, 10px)); }
  :host([scroll-x]) .scroll { overflow-x: auto; }
  /* align=center：内容在交叉轴（水平方向）自适应宽度并居中；默认 stretch 填满面板 */
  :host([align="center"]) .content, :host([align="center"]) .scroll { align-items: center; }
  :host([align="center"]) .scroll { display: flex; flex-direction: column; }
  /* divider：组件提供的常驻分隔线（水平面板画右缘、垂直面板画下缘），默认不显示，加 divider 开启；
     最后一块面板不画。用 --mfd-split-pane-divider 改颜色。 */
  :host([divider]:not([divider="false"]):not([data-last]))::after {
    content: ''; position: absolute; z-index: 7; pointer-events: none;
    background: var(--mfd-split-pane-divider, var(--mfd-border));
  }
  :host([divider][data-dir="horizontal"]:not([data-last]))::after { top: 0; bottom: 0; right: 0; width: 1px; }
  :host([divider][data-dir="vertical"]:not([data-last]))::after { left: 0; right: 0; bottom: 0; height: 1px; }
  /* 手柄覆盖整条可调轴，沿轴两端各延伸 2px，跨分割线内外各 2px */
  .handle {
    position: absolute; z-index: 8; background: transparent; touch-action: none;
  }
  :host([data-dir="horizontal"]) .handle { top: -2px; bottom: -2px; right: -2px; width: 4px; cursor: col-resize; }
  :host([data-dir="vertical"]) .handle { left: -2px; right: -2px; bottom: -2px; height: 4px; cursor: row-resize; }
  :host([data-last]) .handle, :host([no-resize]:not([no-resize="false"])) .handle { display: none; }
  .handle::after {
    content: ''; position: absolute; inset: 0; background: transparent;
    transition: background-color 120ms;
  }
  .handle:hover::after, :host([dragging]) .handle::after { background: var(--mfd-accent); }
  :host([dragging]) { user-select: none; }
`

/**
 * mfd-split-pane：分割面板。
 * 属性 size（初始尺寸 px/%）、min、max、collapsed、scrollable。
 * 默认纯布局盒：内容区为 flex 纵向容器，slotted 子元素直接作为 flex 项，
 * 天然填满面板并在拖拽/尺寸变化时自适应（子元素用 flex:1 占满剩余空间）。
 * 需要整块内容滚动时给面板加 `scrollable`（走自绘滚动条）。
 * 拖动手柄改变尺寸；双击手柄折叠/展开。
 */
export class MfdSplitPane extends MiraElement {
  static get observedAttributes() { return ['size', 'min', 'max', 'collapsed', 'scrollable', 'scroll-x', 'no-resize', 'padding', 'data-dir', 'data-last'] }
  get _vertical() { return this.getAttribute('data-dir') === 'vertical' }
  _base() {
    const split = this.parentElement
    if (!split) return 0
    return this._vertical ? split.clientHeight : split.clientWidth
  }
  _sizeFromStyle() {
    const vertical = this._vertical
    return this.getBoundingClientRect()[vertical ? 'height' : 'width']
  }
  /** 固定尺寸：flex 用 0 0 Npx，主轴尺寸明确 */
  _applySize(px) {
    this.style.flex = `0 0 ${Math.round(px)}px`
  }
  /** 程序化设置尺寸（供外部折叠/展开调用），静默回写 size 属性 */
  setSize(px) {
    const base = this._base() || 0
    const min = toPx(this.getAttribute('min'), base, 0)
    const max = toPx(this.getAttribute('max'), base, base || Infinity)
    const next = clamp(Math.round(px), min, max)
    this._applySize(next)
    this._suppressUpdate = true
    this.setAttribute('size', `${next}px`)
    this._suppressUpdate = false
    return next
  }
  /** 弹性尺寸：flex:1 1 0 吸收剩余空间 */
  _applyFlexible() {
    this.style.flex = '1 1 0'
  }
  _initSize() {
    if (this._drag) return
    if (this.hasAttribute('collapsed')) { this._applySize(0); return }
    const size = this.getAttribute('size')
    if (size != null) this._applySize(toPx(size, this._base(), 160))
    else this._applyFlexible()
  }
  html() {
    // 默认纯布局（子元素直接作 flex 项填满自适应）；scroll 才套自绘滚动容器
    const inner = this.has('scrollable')
      ? '<div class="scroll-host"><div class="scroll" part="scroll"><slot></slot></div></div>'
      : '<div class="content" part="content"><slot></slot></div>'
    return `<style>${baseStyles}${splitPaneStyles}</style>${inner}
      <div class="handle" part="handle" title="拖动调整 · 双击折叠"></div>`
  }
  connectedCallback() {
    super.connectedCallback()
    this._initSize()
    requestAnimationFrame(() => this._initSize())
  }
  sync(name) {
    if (name === 'collapsed') this._initSize()
    if (name === 'padding') {
      const v = this.getAttribute('padding')
      this.style.setProperty('--mfd-split-pane-padding', v == null ? '' : (/^[\d.]+$/.test(v) ? `${v}px` : v))
      // padding 走 CSS 变量，不重建 shadow（避免替换拖手柄）
      this._suppressUpdate = true
      queueMicrotask(() => { this._suppressUpdate = false })
    }
    // dragging/data-dir/data-last/divider 仅驱动样式，无需重建 shadow（重建会替换拖手柄、打断拖拽）
  }
  update() {
    if (this._suppressUpdate || !this._connected) return
    super.update()
  }
  bind() {
    this._autoScrollbar?.detach()
    this._autoScrollbar = null
    // 只有 scrollable 模式才有 .scroll 滚动容器；横向仅在 scroll-x 时启用
    const scroller = this.$('.scroll')
    if (scroller) this._autoScrollbar = attachAutoScrollbar(scroller, this.$('.scroll-host'), {
      vertical: true, horizontal: this.has('scroll-x'), gutter: true, persist: { vertical: true },
    })
    const handle = this.$('.handle')
    if (handle) {
      handle.onpointerdown = (e) => this._onDragStart(e, handle)
      handle.ondblclick = () => this.toggleAttribute('collapsed', !this.has('collapsed'))
    }
  }
  _onDragStart(e, handle) {
    if (this.has('collapsed') || this.has('no-resize')) return
    e.preventDefault()
    handle.setPointerCapture(e.pointerId)
    this.toggleAttribute('dragging', true)
    const vertical = this._vertical
    const start = vertical ? e.clientY : e.clientX
    const startSize = this._sizeFromStyle()
    const base = this._base()
    const min = toPx(this.getAttribute('min'), base, 40)
    const max = toPx(this.getAttribute('max'), base, base || Infinity)
    let lastPx = Math.round(startSize)
    const move = (ev) => {
      const cur = vertical ? ev.clientY : ev.clientX
      const next = clamp(startSize + (cur - start), min, max)
      lastPx = Math.round(next)
      this._applySize(lastPx)
      this.emit('resize', { size: lastPx })
    }
    const up = () => {
      handle.removeEventListener('pointermove', move)
      handle.removeEventListener('pointerup', up)
      handle.removeEventListener('pointercancel', up)
      this.removeAttribute('dragging')
      // 静默回写 size：避免 sync→update 重建 shadow（此时无需重渲染，样式已在 _applySize 生效）
      if (this.getAttribute('size') !== `${lastPx}px`) {
        this._suppressUpdate = true
        this.setAttribute('size', `${lastPx}px`)
        this._suppressUpdate = false
      }
    }
    handle.addEventListener('pointermove', move)
    handle.addEventListener('pointerup', up)
    handle.addEventListener('pointercancel', up)
  }
  disconnectedCallback() {
    super.disconnectedCallback()
    this._autoScrollbar?.detach()
    this._autoScrollbar = null
  }
}
define('mfd-split-pane', MfdSplitPane)

/* ------------------------------------------------------------------- Panel */
const panelStyles = /* css */ `
  :host { display: flex; flex-direction: column; box-sizing: border-box; min-width: 0; min-height: 0;
          background: var(--mfd-panel-bg, var(--mfd-surface)); border: 1px solid var(--mfd-border);
          border-radius: var(--mfd-radius-lg, 8px); overflow: hidden; }
  :host([borderless]) { border-color: transparent; border-radius: 0; background: transparent; }
  .head { flex: none; display: flex; align-items: center; gap: 8px; min-height: 36px; padding: 0 12px;
          border-bottom: 1px solid var(--mfd-border-subtle); font-size: 13px; font-weight: 600;
          cursor: default; user-select: none; }
  :host([collapsible]) .head { cursor: pointer; }
  :host([collapsed]) .head { border-bottom-color: transparent; }
  .head .title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .chev { display: inline-flex; transition: transform 150ms var(--mfd-ease-fast); }
  :host([collapsed]) .chev { transform: rotate(-90deg); }
  :host([borderless]) .head { border-bottom-color: transparent; }
  .body { flex: 1; min-height: 0; display: flex; flex-direction: column; overflow: hidden; }
  :host([collapsed]) .body { display: none; }
  .scroll-host { position: relative; flex: 1; min-height: 0; overflow: hidden; }
  .scroll { width: 100%; height: 100%; overflow: auto; box-sizing: border-box; }
`

/**
 * mfd-panel：带标题栏与内容区的面板容器。
 * 属性 title、collapsible、collapsed、borderless、no-scroll；命名插槽 actions 放标题栏右侧操作。
 * 内容区默认走自绘滚动条。
 */
export class MfdPanel extends MiraElement {
  static get observedAttributes() { return ['title', 'collapsible', 'collapsed', 'borderless', 'no-scroll'] }
  html() {
    const title = escapeHtml(this.getAttribute('title') || '')
    const chev = this.has('collapsible') ? `<span class="chev">${icon('chevronDown', 14)}</span>` : ''
    const inner = this.has('no-scroll')
      ? '<slot></slot>'
      : '<div class="scroll-host"><div class="scroll" part="scroll"><slot></slot></div></div>'
    return `<style>${baseStyles}${panelStyles}</style>
      <div class="head" part="head">
        <span class="title">${title}<slot name="title"></slot></span>
        <slot name="actions"></slot>${chev}
      </div>
      <div class="body" part="body">${inner}</div>`
  }
  bind() {
    this._autoScrollbar?.detach()
    this._autoScrollbar = null
    const scroller = this.$('.scroll')
    if (scroller) this._autoScrollbar = attachAutoScrollbar(scroller, this.$('.scroll-host'), { vertical: true, horizontal: true, gutter: true })
    if (this.has('collapsible')) {
      const head = this.$('.head')
      if (head) head.onclick = () => this.toggleAttribute('collapsed', !this.has('collapsed'))
    }
  }
  disconnectedCallback() {
    super.disconnectedCallback()
    this._autoScrollbar?.detach()
    this._autoScrollbar = null
  }
}
define('mfd-panel', MfdPanel)
