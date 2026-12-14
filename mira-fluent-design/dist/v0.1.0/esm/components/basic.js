/**
 * 基础输入类组件
 */
import { MiraElement, define, baseStyles } from '../core/base.js'
import { icon, icons } from '../core/icons.js'
import {
  clamp, escapeHtml, applyPopoverPosition, onClickOutside,
  officialVariant, officialPill, OFFICIAL_COMPAT_ATTRS,
} from '../core/utils.js'
import { attachAutoScrollbar } from '../core/auto-scrollbar.js'

const iconMarkup = (name, size = 16) => {
  if (!name) return ''
  if (name.trim().startsWith('<')) return name
  return icon(name, size)
}

/* ------------------------------------------------------------------ Button */
const buttonStyles = /* css */ `
  :host { display: inline-flex; vertical-align: middle; }
  .btn {
    position: relative; display: inline-flex; align-items: center; justify-content: center;
    gap: var(--mfd-btn-gap, 8px); height: var(--mfd-btn-height, 32px);
    min-width: var(--mfd-btn-min-width, 0);
    padding: var(--mfd-btn-padding, 5px 12px 6px);
    background: var(--mfd-surface); color: var(--mfd-text);
    border: 1px solid var(--mfd-border); border-bottom-color: var(--mfd-border-strong);
    border-radius: var(--mfd-btn-radius, var(--mfd-radius));
    font-size: var(--mfd-btn-font-size, 14px); font-weight: var(--mfd-btn-font-weight, 400);
    white-space: nowrap; user-select: none; overflow: hidden;
    transition: background-color 120ms var(--mfd-ease-fast), border-color 120ms var(--mfd-ease-fast),
                color 120ms var(--mfd-ease-fast), transform 150ms ease-out, box-shadow 150ms ease-out;
  }
  /* disabled 写在宿主上，:not([disabled]) 必须放在 :host 上，写 .btn:not([disabled]) 永远成立导致禁用态仍高亮 */
  :host(:not([disabled])) .btn:hover { background: var(--mfd-surface-hover); }
  :host(:not([disabled])) .btn:active {
    background: var(--mfd-surface-active); border-bottom-color: var(--mfd-border);
    transform: translateY(1px);
  }
  .btn:focus-visible { outline: 2px solid var(--mfd-accent); outline-offset: 2px; }
  :host([variant="primary"]) .btn, :host([variant="toggle"][checked]) .btn {
    color: #fff; background: var(--mfd-accent);
    border-color: var(--mfd-accent-light-1); border-bottom-color: var(--mfd-accent-dark-1);
  }
  :host([variant="primary"]:not([disabled])) .btn:hover, :host([variant="toggle"][checked]:not([disabled])) .btn:hover {
    background: var(--mfd-accent-light-1); border-color: var(--mfd-accent-light-2);
  }
  :host([variant="primary"]:not([disabled])) .btn:active, :host([variant="toggle"][checked]:not([disabled])) .btn:active {
    background: var(--mfd-accent-light-3); border-color: var(--mfd-accent-light-3);
    color: rgba(255,255,255,.63);
  }
  :host([variant="transparent"]) .btn { background: transparent; border-color: transparent; }
  :host([variant="transparent"]:not([disabled])) .btn:hover { background: var(--mfd-hover-color); }
  :host([variant="transparent"]:not([disabled])) .btn:active { background: var(--mfd-press-color); }
  :host([variant="link"]) .btn {
    height: auto; padding: 6px 12px; background: transparent; border: 0;
    color: var(--mfd-accent); border-radius: var(--mfd-radius-md);
  }
  :host([variant="link"]:not([disabled])) .btn:hover { background: var(--mfd-hover-color); }
  :host([variant="pill"]) .btn { border-radius: var(--mfd-radius-pill); padding-inline: 16px; }
  :host([icon-only]) .btn { width: 32px; padding: 0; gap: 0; }
  :host([icon-only]) .btn slot { display: none; }
  /* 尺寸档位通过 CSS 变量下发，元素级 style 可直接覆盖 --mfd-btn-* 实现任意放大 */
  :host([size="small"]) { --mfd-btn-height: 26px; --mfd-btn-font-size: 12px; --mfd-btn-padding: 3px 10px 4px; --mfd-btn-gap: 6px; }
  :host([size="large"]) { --mfd-btn-height: 38px; --mfd-btn-font-size: 15px; --mfd-btn-padding: 7px 16px 8px; --mfd-btn-gap: 10px; }
  :host([disabled]) .btn {
    color: var(--mfd-text-disabled); background: var(--mfd-surface-active);
    border-color: var(--mfd-border-subtle); cursor: not-allowed; transform: none;
  }
  :host([variant="primary"][disabled]) .btn {
    color: rgba(255,255,255,.9); background: #cdcdcd; border-color: #cdcdcd;
  }
  .btn .ico { display: inline-flex; flex: none; }
  .btn .ico svg { display: block; }
  .btn .chev { margin-left: auto; opacity: .7; }
  .btn slot { display: inline; }
  .spinner {
    width: 14px; height: 14px; border-radius: 50%;
    border: 2px solid currentColor; border-right-color: transparent;
    animation: mfd-spin .7s linear infinite;
  }
  @keyframes mfd-spin { to { transform: rotate(360deg); } }
`

export class MfdButton extends MiraElement {
  static get observedAttributes() {
    return ['variant', 'checked', 'disabled', 'loading', 'icon', 'icon-right', 'size', 'icon-only', 'type', 'href', 'title',
      ...OFFICIAL_COMPAT_ATTRS]
  }
  constructor() {
    super()
    this.type = this.getAttribute('type') || 'button'
  }
  connectedCallback() {
    // 官方 appearance 兼容：无自有 variant 时映射到 host，使 :host([variant=...]) 样式生效
    if (!this.hasAttribute('variant') && this.getAttribute('appearance')) {
      this.setAttribute('variant', officialVariant(this, null))
    }
    super.connectedCallback()
  }
  sync(name) {
    if (name === 'appearance' && !this.hasAttribute('variant') && this.getAttribute('appearance')) {
      this.setAttribute('variant', officialVariant(this, null))
    }
  }
  html() {
    // 自有 variant 优先；否则兼容官方 appearance 映射
    const v = officialVariant(this, this.getAttribute('variant'))
    const compatPill = officialPill(this) && !this.hasAttribute('variant')
    const iconLeft = iconMarkup(this.getAttribute('icon'), 16)
    const iconRight = iconMarkup(this.getAttribute('icon-right'), 16)
    const loading = this.has('loading')
    const chevron = v === 'dropdown' ? icon('chevronDownSmall', 14) : ''
    return `<style>${baseStyles}${buttonStyles}${compatPill ? ':host .btn{border-radius:var(--mfd-radius-pill);padding-inline:16px}' : ''}</style>
      <button class="btn" part="button" type="${this.getAttribute('type') || 'button'}"
        aria-pressed="${this.has('checked') && v === 'toggle'}"
        title="${escapeHtml(this.getAttribute('title') || '')}">
        ${loading ? '<span class="spinner"></span>' : iconLeft ? `<span class="ico">${iconLeft}</span>` : ''}
        <slot></slot>${iconRight ? `<span class="ico">${iconRight}</span>` : ''}${chevron ? `<span class="chev">${chevron}</span>` : ''}
      </button>`
  }
  // 监听器放在 bind()：主题切换等触发 update() 重建 innerHTML 后会重新绑定
  bind() {
    const btn = this.$('.btn')
    if (!btn) return
    if (this.has('disabled') || this.has('loading')) btn.setAttribute('disabled', '')
    else btn.removeAttribute('disabled')
    btn.addEventListener('click', (e) => {
      if (this.has('disabled') || this.has('loading')) { e.preventDefault(); e.stopPropagation(); return }
      if (this.getAttribute('variant') === 'toggle') {
        this.toggleAttribute('checked', !this.has('checked'))
        this.emit('change', { checked: this.has('checked') })
      }
      this.emit('mfd-click', { originalEvent: e })
      if (this.getAttribute('type') === 'submit') this.closest('form')?.requestSubmit?.()
    })
  }
}
define('mfd-button', MfdButton)

/* -------------------------------------------------------------- Icon button */
export class MfdIconButton extends MfdButton {
  static get observedAttributes() { return [...MfdButton.observedAttributes, 'icon-only'] }
  html() {
    const base = super.html()
    return base.replace('</style>', `
      :host { width: 32px; }
      .btn { width: 32px; padding: 0; gap: 0; background: transparent; border-color: transparent; }
      .btn slot { display: none; }
      .btn .ico { margin: 0; }
      :host(:not([disabled])) .btn:hover { background: var(--mfd-hover-color); }
      :host(:not([disabled])) .btn:active { background: var(--mfd-press-color); }
      :host([variant="primary"]) .btn { background: var(--mfd-accent); border-color: var(--mfd-accent); }
      </style>`)
  }
}
define('mfd-icon-button', MfdIconButton)

/* ---------------------------------------------------------------------- Icon */
const iconHostStyles = /* css */ `
  :host { display: inline-flex; align-items: center; justify-content: center; flex: none; line-height: 0; color: inherit; }
  :host svg { width: var(--mfd-icon-size, 20px); height: var(--mfd-icon-size, 20px); }
`
/** mfd-icon：静态展示图标（无按钮行为），size 为像素尺寸，颜色继承 currentColor */
export class MfdIcon extends MiraElement {
  static get observedAttributes() { return ['icon', 'size'] }
  html() {
    const name = this.getAttribute('icon') || ''
    const size = this.getNum('size', 20)
    return `<style>${baseStyles}${iconHostStyles}</style><span style="--mfd-icon-size:${size}px">${name ? icon(name, size) : ''}</span>`
  }
}
define('mfd-icon', MfdIcon)

/* --------------------------------------------------------------- Line input */
const inputStyles = /* css */ `
  :host { display: inline-flex; width: 100%; max-width: 100%; }
  .wrap {
    position: relative; display: flex; align-items: center; gap: 6px; width: 100%;
    height: 32px; padding: 0 10px; background: var(--mfd-surface);
    border: 1px solid var(--mfd-border); border-bottom-color: var(--mfd-border-strong);
    border-radius: var(--mfd-radius); color: var(--mfd-text);
    transition: border-color 120ms var(--mfd-ease-fast), background-color 120ms var(--mfd-ease-fast);
  }
  .wrap:hover:not(.disabled) { background: var(--mfd-surface-hover); }
  .wrap.focus {
    border: 1px solid var(--mfd-accent);
    border-bottom-color: var(--mfd-accent);
    background: var(--mfd-surface-strong);
  }
  .wrap.disabled { color: var(--mfd-text-disabled); background: var(--mfd-surface-active); cursor: not-allowed; }
  input, textarea {
    flex: 1; min-width: 0; width: 100%; height: 100%; border: 0; outline: 0;
    background: transparent; color: inherit; font-size: 14px; padding: 0; resize: none;
  }
  input:focus-visible, textarea:focus-visible { outline: none; }
  input::placeholder, textarea::placeholder { color: var(--mfd-text-tertiary); }
  .affix { display: inline-flex; align-items: center; flex: none; color: var(--mfd-text-secondary); }
  .action {
    display: inline-flex; align-items: center; justify-content: center; flex: none;
    width: 20px; height: 20px; border-radius: var(--mfd-radius-xs); color: var(--mfd-text-secondary);
    opacity: .7; transition: opacity 120ms, background 120ms;
  }
  .action[data-clear] { opacity: .35; }
  .wrap.has-value .action[data-clear], .action:hover { opacity: 1; }
  .action:hover { background: var(--mfd-hover-color); }
  :host([size="small"]) .wrap { height: 26px; font-size: 12px; }
  :host([size="compact"]) .wrap { height: 24px; font-size: 12px; padding: 0 8px; border-radius: var(--mfd-radius-sm); }
  :host([size="large"]) .wrap { height: 38px; }
  :host([no-border]) .wrap { border-color: transparent; background: var(--mfd-hover-color); }
`

export class MfdInput extends MiraElement {
  static get observedAttributes() {
    return ['value', 'placeholder', 'type', 'disabled', 'readonly', 'clearable', 'prefix-icon',
      'suffix-icon', 'password', 'size', 'maxlength', 'name', 'autofocus', 'no-border', 'label']
  }
  get value() { return this.getAttribute('value') ?? '' }
  set value(v) {
    const next = String(v ?? '')
    if (this.getAttribute('value') !== next) this.setAttribute('value', next)
    const input = this.$('input')
    if (input && input.value !== next) input.value = next
  }
  html() {
    const type = this.has('password') ? 'password' : (this.getAttribute('type') || 'text')
    const prefix = iconMarkup(this.getAttribute('prefix-icon'), 16)
    const suffix = iconMarkup(this.getAttribute('suffix-icon'), 16)
    const label = this.getAttribute('label')
    const clearable = this.has('clearable')
    this._clearableRendered = clearable
    return `<style>${baseStyles}${inputStyles}</style>
      <label class="wrap ${this.has('disabled') ? 'disabled' : ''} ${this.value ? 'has-value' : ''}">
        ${prefix ? `<span class="affix">${prefix}</span>` : ''}
        ${label ? `<span class="affix">${escapeHtml(label)}</span>` : ''}
        <input data-focus-id type="${type}" part="input"
          value="${escapeHtml(this.value)}"
          placeholder="${escapeHtml(this.getAttribute('placeholder') || '')}"
          ${this.has('disabled') ? 'disabled' : ''}
          ${this.has('readonly') ? 'readonly' : ''}
          ${this.getAttribute('maxlength') ? `maxlength="${this.getAttribute('maxlength')}"` : ''}
          ${this.getAttribute('name') ? `name="${escapeHtml(this.getAttribute('name'))}"` : ''}
          autocomplete="off" spellcheck="false" />
        ${suffix ? `<span class="affix">${suffix}</span>` : ''}
        ${clearable ? `<span class="action" data-clear role="button" aria-label="清空">${icon('close', 12)}</span>` : ''}
        ${this.has('password') ? `<span class="action" data-reveal role="button" aria-label="显示密码">${icon('eye', 15)}</span>` : ''}
      </label>`
  }
  update() {
    if (!this._connected) return
    const input = this.$('input')
    if (!input) return this.render()
    const desired = this.value
    if (this.has('clearable') !== this._clearableRendered) return this.render()
    if (input.value !== desired) input.value = desired
    this.$('.wrap')?.classList.toggle('has-value', !!desired)
  }
  bind() {
    const wrap = this.$('.wrap')
    const input = this.$('input')
    if (!input) return
    input.addEventListener('focus', () => wrap.classList.add('focus'))
    input.addEventListener('blur', () => wrap.classList.remove('focus'))
    input.addEventListener('input', () => {
      this.value = input.value
      this.emit('input', { value: input.value })
      this.emit('update:modelValue', { value: input.value })
    })
    input.addEventListener('change', () => this.emit('change', { value: input.value }))
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this.emit('search', { value: input.value })
    })
    this.$('[data-clear]')?.addEventListener('click', () => {
      this.value = ''
      input.value = ''
      input.focus()
      this.emit('input', { value: '' })
      this.emit('change', { value: '' })
      this.emit('update:modelValue', { value: '' })
    })
    this.$('[data-reveal]')?.addEventListener('click', (e) => {
      const next = input.type === 'password' ? 'text' : 'password'
      input.type = next
      e.currentTarget.innerHTML = icon(next === 'password' ? 'eye' : 'eyeOff', 15)
    })
    if (this.has('autofocus')) requestAnimationFrame(() => input.focus())
  }
  focus() { this.$('input')?.focus() }
}
define('mfd-input', MfdInput)

/* ------------------------------------------------------------------ Textarea */
export class MfdTextarea extends MfdInput {
  static get observedAttributes() { return [...MfdInput.observedAttributes, 'rows', 'auto-size', 'fill'] }
  html() {
    const rows = this.getAttribute('rows') || '3'
    const fill = this.has('fill')
    return `<style>${baseStyles}${inputStyles}
      :host { display: block; }
      .wrap { position: relative; height: auto; min-height: 32px; padding: 6px 10px; align-items: flex-start; }
      textarea { min-height: ${Number(rows) * 21 + 12}px; height: auto; resize: vertical; line-height: 21px; }
      .affix, .action { margin-top: 2px; }
      /* fill：撑满父容器高度，textarea 自身滚动（配自绘滚动条） */
      ${fill ? `:host { height: 100%; }
      .wrap { height: 100%; box-sizing: border-box; }
      textarea { height: 100%; min-height: 0; resize: none; }` : ''}
    </style>
      <div class="wrap ${this.has('disabled') ? 'disabled' : ''} ${this.value ? 'has-value' : ''}">
        <textarea data-focus-id part="input" rows="${rows}"
          placeholder="${escapeHtml(this.getAttribute('placeholder') || '')}"
          ${this.has('disabled') ? 'disabled' : ''}
          ${this.has('readonly') ? 'readonly' : ''}>${escapeHtml(this.value)}</textarea>
        ${this.has('clearable') ? `<span class="action" data-clear role="button" aria-label="清空">${icon('close', 12)}</span>` : ''}
      </div>`
  }
  update() {
    const ta = this.$('textarea')
    if (!ta) return this.render()
    if (ta.value !== this.value) ta.value = this.value
    this.$('.wrap')?.classList.toggle('has-value', !!this.value)
  }
  bind() {
    const wrap = this.$('.wrap')
    const ta = this.$('textarea')
    ta.addEventListener('focus', () => wrap.classList.add('focus'))
    ta.addEventListener('blur', () => wrap.classList.remove('focus'))
    ta.addEventListener('input', () => {
      this.value = ta.value
      this.emit('input', { value: ta.value })
      this.emit('update:modelValue', { value: ta.value })
      if (this.has('auto-size')) { ta.style.height = 'auto'; ta.style.height = `${ta.scrollHeight}px` }
      // 内容变化后刷新自绘滚动条（textarea 尺寸不变时 ResizeObserver 不触发）
      this._autoScrollbar?.update()
    })
    ta.addEventListener('change', () => this.emit('change', { value: ta.value }))
    this.$('[data-clear]')?.addEventListener('click', () => {
      this.value = ''
      ta.value = ''
      this.emit('input', { value: '' })
      this.emit('update:modelValue', { value: '' })
    })
    // 多行文本滚动用自绘滚动条（textarea 自身是滚动容器）
    this._autoScrollbar?.detach()
    this._autoScrollbar = attachAutoScrollbar(ta, wrap, { vertical: true, horizontal: false })
  }
  disconnectedCallback() {
    super.disconnectedCallback()
    this._autoScrollbar?.detach()
    this._autoScrollbar = null
  }
}
define('mfd-textarea', MfdTextarea)

/* ---------------------------------------------------------------- Search box */
export class MfdSearchBox extends MfdInput {
  static get observedAttributes() { return [...MfdInput.observedAttributes, 'placeholder'] }
  connectedCallback() {
    if (!this.hasAttribute('clearable')) this.setAttribute('clearable', '')
    super.connectedCallback()
  }
  html() {
    const original = super.html()
    return original.replace('<style>', `<style>
      :host { display: inline-flex; width: 240px; }
      .wrap { background: var(--mfd-surface-active); border-bottom-color: var(--mfd-border); }
    `).replace('placeholder=""', 'placeholder="搜索"')
  }
  bind() {
    super.bind?.()
    const input = this.$('input')
    if (input && !input.placeholder) input.placeholder = '搜索'
  }
}
define('mfd-search-box', MfdSearchBox)

/* ------------------------------------------------------------------ Checkbox */
const checkStyles = /* css */ `
  :host { display: inline-flex; align-items: center; vertical-align: middle; }
  .root { display: inline-flex; align-items: center; gap: 8px; cursor: pointer; user-select: none; }
  .box {
    position: relative; width: 18px; height: 18px; flex: none; border-radius: var(--mfd-radius-sm);
    border: 1px solid var(--mfd-border-strong); background: var(--mfd-surface);
    display: inline-flex; align-items: center; justify-content: center;
    transition: background 120ms var(--mfd-ease-fast), border-color 120ms var(--mfd-ease-fast), transform 150ms ease-out;
  }
  .root:hover .box { background: var(--mfd-surface-hover); }
  .root:active .box { transform: scale(.92); }
  .box svg { opacity: 0; transform: scale(.6); transition: opacity 120ms var(--mfd-ease-fast), transform 167ms var(--mfd-ease-strong); color: #fff; }
  .root.on .box { background: var(--mfd-accent); border-color: var(--mfd-accent); }
  .root.on .box svg, .root.ind .box svg { opacity: 1; transform: scale(1); }
  .root.ind .box { background: var(--mfd-accent); border-color: var(--mfd-accent); }
  .root.disabled { opacity: .45; cursor: not-allowed; }
  .label { font-size: 14px; color: var(--mfd-text); white-space: nowrap; }
`
export class MfdCheckbox extends MiraElement {
  static get observedAttributes() { return ['checked', 'indeterminate', 'disabled', 'value', 'name'] }
  get checked() { return this.has('checked') }
  set checked(v) { v ? this.setAttribute('checked', '') : this.removeAttribute('checked') }
  html() {
    const on = this.has('checked')
    const ind = this.has('indeterminate')
    return `<style>${baseStyles}${checkStyles}</style>
      <div class="root ${on ? 'on' : ''} ${ind ? 'ind' : ''} ${this.has('disabled') ? 'disabled' : ''}"
        role="checkbox" tabindex="0" aria-checked="${ind ? 'mixed' : on}">
        <span class="box">${ind ? icon('subtract', 13) : icon('check', 13)}</span>
        <span class="label"><slot></slot></span>
      </div>`
  }
  bind() {
    const root = this.$('.root')
    const toggle = () => {
      if (this.has('disabled')) return
      this.checked = !this.checked
      this.removeAttribute('indeterminate')
      this.emit('change', { checked: this.checked, value: this.getAttribute('value') })
      this.emit('update:modelValue', { value: this.checked })
    }
    root.addEventListener('click', toggle)
    root.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle() }
    })
  }
}
define('mfd-checkbox', MfdCheckbox)

/* --------------------------------------------------------------------- Radio */
const radioStyles = /* css */ `
  :host { display: inline-flex; align-items: center; }
  .root { display: inline-flex; align-items: center; gap: 8px; cursor: pointer; user-select: none; }
  .dot {
    width: 18px; height: 18px; flex: none; border-radius: 50%; border: 2px solid #999;
    background: var(--mfd-surface); display: inline-flex; align-items: center; justify-content: center;
    transition: border-color 120ms, box-shadow 167ms var(--mfd-ease-strong), transform 150ms;
  }
  .root:hover .dot { border-color: var(--mfd-accent); }
  .root:active .dot { transform: scale(.94); }
  .root.on .dot {
    width: 22px; height: 22px; margin: -2px; border: 0;
    box-shadow: inset 0 0 0 5px var(--mfd-surface-strong), inset 0 0 0 12px var(--mfd-accent);
  }
  .root.disabled { opacity: .45; cursor: not-allowed; }
`
export class MfdRadio extends MiraElement {
  static get observedAttributes() { return ['checked', 'disabled', 'name', 'value'] }
  get checked() { return this.has('checked') }
  set checked(v) { v ? this.setAttribute('checked', '') : this.removeAttribute('checked') }
  html() {
    return `<style>${baseStyles}${radioStyles}</style>
      <div class="root ${this.has('checked') ? 'on' : ''} ${this.has('disabled') ? 'disabled' : ''}"
        role="radio" tabindex="0" aria-checked="${this.has('checked')}">
        <span class="dot"></span><span class="label"><slot></slot></span>
      </div>`
  }
  bind() {
    this.$('.root').addEventListener('click', () => this.check())
    this.$('.root').addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); this.check() }
    })
  }
  check() {
    if (this.has('disabled')) return
    const name = this.getAttribute('name')
    if (name) {
      document.querySelectorAll(`mfd-radio[name="${CSS.escape(name)}"]`).forEach((el) => {
        if (el !== this) el.removeAttribute('checked')
      })
    }
    this.checked = true
    this.emit('change', { checked: true, value: this.getAttribute('value') ?? this.textContent })
  }
}
define('mfd-radio', MfdRadio)

/* -------------------------------------------------------------------- Switch */
/**
 * 样式与动画完全照搬官方 <fluent-switch> 的 SwitchStyles（40×20 轨道 + 14×14 指示点，
 * 用 margin-inline-start 位移、var(--durationNormal)/var(--curveEasyEase) 过渡、
 * var(--colorCompoundBrandBackground) 等官方 token；hover/pressed/checked/disabled/focus、
 * forced-colors 全部一致）。本组件不继承官方类，只在 MiraElement 上做两点简单增强：
 * checked-text/unchecked-text 文案、change + update:modelValue 事件。
 *
 * 官方 :host 即轨道；这里多了文字增强，故把 :host 规则落到 .track，`:state(checked)` 落到 .on。
 */
const switchStyles = /* css */ `
  :host { display: inline-flex; vertical-align: middle; }
  .root { display: inline-flex; align-items: center; gap: 8px; user-select: none; }
  .track {
    box-sizing: border-box;
    display: inline-flex; align-items: center; flex-direction: row;
    outline: none; user-select: none; contain: content;
    padding: 0 var(--spacingHorizontalXXS);
    width: 40px; height: 20px;
    background-color: var(--colorTransparentBackground);
    border: 1px solid var(--colorNeutralStrokeAccessible);
    border-radius: var(--borderRadiusCircular);
  }
  .track:not(.disabled) { cursor: pointer; }
  .track:hover { background: none; border-color: var(--colorNeutralStrokeAccessibleHover); }
  .track:active { border-color: var(--colorNeutralStrokeAccessiblePressed); }
  .track.disabled { border: 1px solid var(--colorNeutralStrokeDisabled); background-color: none; pointer: default; }
  .track.on { background: var(--colorCompoundBrandBackground); border-color: var(--colorCompoundBrandBackground); }
  .track.on:hover { background: var(--colorCompoundBrandBackgroundHover); border-color: var(--colorCompoundBrandBackgroundHover); }
  .track.on:active { background: var(--colorCompoundBrandBackgroundPressed); border-color: var(--colorCompoundBrandBackgroundPressed); }
  .track.on.disabled { background: var(--colorNeutralBackgroundDisabled); border-color: var(--colorNeutralStrokeDisabled); }
  .checked-indicator {
    height: 14px; width: 14px; border-radius: 50%;
    margin-inline-start: 0;
    background-color: var(--colorNeutralForeground3);
    transition-duration: var(--durationNormal);
    transition-timing-function: var(--curveEasyEase);
    transition-property: margin-inline-start;
  }
  .track.on .checked-indicator { background-color: var(--colorNeutralForegroundInverted); margin-inline-start: calc(100% - 14px); }
  .track.on:hover .checked-indicator { background: var(--colorNeutralForegroundInvertedHover); }
  .track.on:active .checked-indicator { background: var(--colorNeutralForegroundInvertedPressed); }
  .track:hover .checked-indicator { background-color: var(--colorNeutralForeground3Hover); }
  .track:active .checked-indicator { background-color: var(--colorNeutralForeground3Pressed); }
  .track.disabled .checked-indicator { background: var(--colorNeutralForegroundDisabled); }
  .track.on.disabled .checked-indicator { background-color: var(--colorNeutralForegroundDisabled); }
  .track:focus-visible { outline: none; }
  .track:focus-visible {
    border-color: var(--colorTransparentStroke);
    outline: var(--strokeWidthThick) solid var(--colorTransparentStroke);
    outline-offset: 1px;
    box-shadow: var(--shadow4), 0 0 0 2px var(--colorStrokeFocus2);
  }
  .text { font-size: var(--mfd-font-size); color: var(--mfd-text); }
  @media (forced-colors: active) {
    .track { border-color: InactiveBorder; }
    .track.on, .track.on:active, .track.on:hover { background: Highlight; border-color: Highlight; }
    .checked-indicator, .track:hover .checked-indicator, .track:active .checked-indicator { background-color: CanvasText; }
    .track.on .checked-indicator, .track.on:hover .checked-indicator, .track.on:active .checked-indicator { background-color: HighlightText; }
    .track.disabled .checked-indicator, .track.on.disabled .checked-indicator { background-color: GrayText; }
  }
`
export class MfdSwitch extends MiraElement {
  static get observedAttributes() { return ['checked', 'disabled', 'checked-text', 'unchecked-text', 'name'] }
  get checked() { return this.has('checked') }
  set checked(v) { v ? this.setAttribute('checked', '') : this.removeAttribute('checked') }
  html() {
    const on = this.getAttribute('checked-text')
    const off = this.getAttribute('unchecked-text')
    const isOn = this.has('checked')
    return `<style>${baseStyles}${switchStyles}</style>
      <div class="root ${isOn ? 'on' : ''} ${this.has('disabled') ? 'disabled' : ''}">
        <span class="track ${isOn ? 'on' : ''} ${this.has('disabled') ? 'disabled' : ''}"
          role="switch" aria-checked="${isOn}" tabindex="0">
          <span class="checked-indicator" part="checked-indicator"></span>
        </span>
        ${on || off ? `<span class="text">${escapeHtml(isOn ? (on || '') : (off || ''))}</span>` : ''}
      </div>`
  }
  bind() {
    const root = this.$('.track')
    const toggle = () => {
      if (this.has('disabled')) return
      this.checked = !this.checked
      this.emit('change', { checked: this.checked })
      this.emit('update:modelValue', { value: this.checked })
    }
    root.addEventListener('click', toggle)
    root.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle() }
    })
  }
}
define('mfd-switch', MfdSwitch)

/* -------------------------------------------------------------------- Slider */
const sliderStyles = /* css */ `
  :host { display: inline-flex; width: 200px; height: 22px; align-items: center; --mfd-slider-pad: 8px; }
  :host([hollow]) { --mfd-slider-pad: 11px; }
  .root { position: relative; width: 100%; height: 22px; touch-action: none; }
  .track {
    position: absolute; left: var(--mfd-slider-pad); right: var(--mfd-slider-pad); top: 9.5px; height: 3px;
    border-radius: 2px; background: var(--mfd-slider-groove);
  }
  .fill { position: absolute; top: 9.5px; height: 3px; border-radius: 2px; background: var(--mfd-accent); }
  .handle {
    position: absolute; top: 3px; width: 16px; height: 16px; margin-left: -8px;
    border-radius: 50%; background: var(--mfd-flyout-bg);
    border: 4px solid var(--mfd-accent); box-shadow: none; cursor: grab;
  }
  .handle:active { cursor: grabbing; background: var(--mfd-accent); }
  .knob {
    display: none; position: absolute; left: 50%; top: 50%; width: 10px; height: 10px; border-radius: 5px;
    background: var(--mfd-accent); transform: translate(-50%, -50%) scale(1);
    transition: transform 100ms var(--mfd-ease-fast), background-color 100ms var(--mfd-ease-fast);
  }
  .root:hover .knob { transform: translate(-50%, -50%) scale(1.15); }
  :host([hollow]) .track, :host([hollow]) .fill { top: 9px; height: 4px; }
  :host([hollow]) .handle {
    top: 0; width: 22px; height: 22px; margin-left: -11px;
    background: var(--mfd-surface-strong);
    border: 1px solid var(--mfd-border-strong);
    box-shadow: 0 1px 3px var(--mfd-shadow-color);
  }
  :host([hollow]) .handle:active { background: var(--mfd-surface-strong); }
  :host([hollow]) .knob { display: block; }
  .tip {
    position: absolute; left: 50%; bottom: 24px; transform: translateX(-50%);
    background: var(--mfd-flyout-bg); border: 1px solid var(--mfd-border);
    border-radius: var(--mfd-radius-sm); box-shadow: var(--mfd-shadow-flyout);
    padding: 2px 6px; font-size: 12px; white-space: nowrap; opacity: 0; pointer-events: none;
    transition: opacity 120ms;
  }
  .root:hover .tip { opacity: 1; }
  :host([disabled]) .root { opacity: .45; pointer-events: none; }
`
export class MfdSlider extends MiraElement {
  static get observedAttributes() { return ['value', 'min', 'max', 'step', 'disabled', 'hollow', 'show-tip', 'range'] }
  get value() { return this.getAttribute('value') ?? String(this.getNum('min', 0)) }
  set value(v) { this.setAttribute('value', String(v)) }

  _geometry() {
    const min = this.getNum('min', 0)
    const max = this.getNum('max', 100)
    const vals = String(this.value).split(',').map(Number)
    let a = clamp(vals[0] ?? min, min, max)
    let b = this.has('range') ? clamp(vals[1] ?? max, min, max) : a
    if (b < a) [a, b] = [b, a]
    const pad = this.has('hollow') ? 11 : 8
    const width = this.getBoundingClientRect().width || 200
    const usable = Math.max(1, width - pad * 2)
    const pct = (v) => clamp((v - min) / (max - min || 1), 0, 1)
    return { min, max, a, b, pad, usable, pct }
  }

  html() {
    const { a, b, pad, usable, pct } = this._geometry()
    const x = (v) => `calc(${pad}px + (100% - ${pad * 2}px) * ${pct(v)})`
    const tip = (v) => this.has('show-tip')
      ? `<span class="tip" data-tip>${v}</span>` : ''
    const range = this.has('range')
    const fillLeft = range ? x(a) : `${pad}px`
    const fillWidth = range
      ? `calc((100% - ${pad * 2}px) * ${pct(b) - pct(a)})`
      : `calc((100% - ${pad * 2}px) * ${pct(a)})`
    return `<style>${baseStyles}${sliderStyles}</style>
      <div class="root" role="slider" tabindex="0" aria-valuemin="${this.getNum('min', 0)}"
        aria-valuemax="${this.getNum('max', 100)}" aria-valuenow="${a}">
        <div class="track"></div>
        <div class="fill" style="left:${fillLeft};width:${fillWidth}"></div>
        <div class="handle" data-index="0" style="left:${x(a)}"><span class="knob"></span>${tip(a)}</div>
        ${this.has('range') ? `<div class="handle" data-index="1" style="left:${x(b)}"><span class="knob"></span>${tip(b)}</div>` : ''}
      </div>`
  }

  sync(name) {
    if (['range', 'hollow', 'show-tip', 'disabled', 'min', 'max', 'step'].includes(name)) this.render()
  }

  update() {
    if (!this._connected) return
    this._applyPositions()
  }

  _applyPositions() {
    const { a, b, pad, usable, pct } = this._geometry()
    const fill = this.$('.fill')
    const handles = this.$$('.handle')
    const tips = this.$$('[data-tip]')
    if (!fill || !handles.length) return
    const x1 = pad + pct(a) * usable
    const x2 = pad + pct(b) * usable
    const range = this.has('range')
    fill.style.left = range ? `${x1}px` : `${pad}px`
    fill.style.width = `${Math.max(0, range ? x2 - x1 : x1 - pad)}px`
    handles[0].style.left = `${x1}px`
    handles[0].setAttribute('aria-valuenow', String(a))
    if (handles[1]) handles[1].style.left = `${x2}px`
    tips.forEach((el, i) => {
      el.textContent = String(i === 0 ? a : b)
    })
  }

  _setValue(clientX, active) {
    const { min, max, a, b, pad, usable } = this._geometry()
    const r = this.getBoundingClientRect()
    const ratio = clamp((clientX - r.left - pad) / usable, 0, 1)
    const step = this.getNum('step', 1) || 1
    const raw = min + ratio * (max - min)
    const val = clamp(Math.round(raw / step) * step, min, max)
    let nextA = a
    let nextB = b
    if (!this.has('range')) nextA = val
    else if (active === 0) nextA = Math.min(val, b)
    else nextB = Math.max(val, a)
    this.value = this.has('range') ? `${nextA},${nextB}` : String(nextA)
    this.emit('input', { value: this.has('range') ? [nextA, nextB] : nextA })
    this._applyPositions()
  }

  bind() {
    const root = this.$('.root')
    if (!root || this.has('disabled')) return
    this._applyPositions()

    let active = 0
    root.addEventListener('pointerdown', (e) => {
      if (this.has('disabled')) return
      e.preventDefault()
      const handle = e.target.closest?.('.handle')
      if (handle) active = Number(handle.dataset.index)
      else if (this.has('range')) {
        const handles = this.$$('.handle')
        const d0 = Math.abs(e.clientX - handles[0].getBoundingClientRect().left - 11)
        const d1 = Math.abs(e.clientX - handles[1].getBoundingClientRect().left - 11)
        active = d0 <= d1 ? 0 : 1
      } else active = 0

      const onMove = (ev) => this._setValue(ev.clientX, active)
      const onUp = () => {
        this.removeEventListener('pointermove', onMove)
        this.removeEventListener('pointerup', onUp)
        this.removeEventListener('pointercancel', onUp)
        try { this.releasePointerCapture(e.pointerId) } catch { /* noop */ }
        this.emit('change', { value: this.value })
      }
      try { this.setPointerCapture(e.pointerId) } catch { /* noop */ }
      this.addEventListener('pointermove', onMove)
      this.addEventListener('pointerup', onUp)
      this.addEventListener('pointercancel', onUp)
      this._setValue(e.clientX, active)
    })

    root.addEventListener('keydown', (e) => {
      const { min, max, a } = this._geometry()
      const step = this.getNum('step', 1) || 1
      let v = a
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') v = clamp(v + step, min, max)
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') v = clamp(v - step, min, max)
      else return
      e.preventDefault()
      this.value = String(v)
      this.emit('change', { value: v })
    })

    if (!this._resizeObserver && typeof ResizeObserver !== 'undefined') {
      this._resizeObserver = new ResizeObserver(() => this._applyPositions())
      this._resizeObserver.observe(this)
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback()
    this._resizeObserver?.disconnect()
    this._resizeObserver = null
  }
}
define('mfd-slider', MfdSlider)

/* ------------------------------------------------------------------- SpinBox */
const spinStyles = /* css */ `
  :host { display: inline-flex; width: 130px; }
  .wrap { position: relative; width: 100%; }
  .wrap mfd-input { width: 100%; }
  .steps {
    position: absolute; right: 1px; top: 1px; bottom: 1px; width: 24px;
    display: flex; flex-direction: column; opacity: 0; transition: opacity 120ms;
  }
  .wrap:hover .steps, .wrap:focus-within .steps { opacity: 1; }
  .step {
    flex: 1; display: flex; align-items: center; justify-content: center;
    color: var(--mfd-text-secondary); background: transparent; border-radius: 2px;
  }
  .step:hover { background: var(--mfd-hover-color); color: var(--mfd-accent); }
  .step:active { background: var(--mfd-press-color); }
`
export class MfdSpinBox extends MiraElement {
  static get observedAttributes() { return ['value', 'min', 'max', 'step', 'decimals', 'disabled'] }
  get value() { return Number(this.getAttribute('value') || 0) }
  set value(v) { this.setAttribute('value', String(v)) }
  html() {
    const decimals = this.getNum('decimals', 0)
    const val = this.value.toFixed(decimals)
    return `<style>${baseStyles}${spinStyles}</style>
      <div class="wrap">
        <mfd-input part="input" value="${val}" ${this.has('disabled') ? 'disabled' : ''}></mfd-input>
        <div class="steps">
          <button class="step" data-step="1" tabindex="-1">${icon('chevronUp', 12)}</button>
          <button class="step" data-step="-1" tabindex="-1">${icon('chevronDown', 12)}</button>
        </div>
      </div>`
  }
  bind() {
    const input = this.$('mfd-input')
    const commit = (v) => {
      const min = this.getNum('min', -Infinity)
      const max = this.getNum('max', Infinity)
      const step = this.getNum('step', 1) || 1
      const decimals = this.getNum('decimals', 0)
      const n = Number(Number(clamp(v, min, max)).toFixed(decimals))
      this.value = n
      input.value = n.toFixed(decimals)
      this.emit('input', { value: n })
      this.emit('change', { value: n })
    }
    input.addEventListener('input', (e) => {
      const n = parseFloat(e.detail.value)
      if (Number.isFinite(n)) {
        this.value = n
        this.emit('input', { value: n })
      }
    })
    input.addEventListener('change', (e) => commit(parseFloat(e.detail.value)))
    this.$$('.step').forEach((btn) => btn.addEventListener('click', () => {
      commit(this.value + Number(btn.dataset.step) * (this.getNum('step', 1) || 1))
    }))
  }
}
define('mfd-spin-box', MfdSpinBox)

/* ------------------------------------------------------------ Combo / Select */
const comboStyles = /* css */ `
  :host { display: inline-flex; width: 200px; }
  .root { position: relative; width: 100%; }
  .control {
    display: flex; align-items: center; width: 100%; height: 32px; padding: 0 10px;
    background: var(--mfd-surface); border: 1px solid var(--mfd-border);
    border-bottom-color: var(--mfd-border-strong); border-radius: var(--mfd-radius);
    cursor: pointer; user-select: none;
  }
  .control:hover { background: var(--mfd-surface-hover); }
  .control.open { border-color: var(--mfd-accent); box-shadow: inset 0 -1px 0 var(--mfd-accent); }
  .control input { flex: 1; min-width: 0; border: 0; outline: 0; background: transparent; color: inherit; }
  .text { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .text.placeholder { color: var(--mfd-text-tertiary); }
  .arrow { display: inline-flex; color: var(--mfd-text-secondary); transition: transform 167ms var(--mfd-ease-fast); }
  .control.open .arrow { transform: rotate(180deg); }
  .pop {
    position: fixed; z-index: var(--mfd-z-popover); width: 200px; box-sizing: border-box;
    max-height: 280px; overflow: auto;
    padding: 4px 0; margin: 0; list-style: none; background: var(--mfd-menu-bg);
    border: 1px solid var(--mfd-border); border-radius: var(--mfd-radius-lg);
    box-shadow: var(--mfd-shadow-flyout); animation: mfd-pop-in 150ms var(--mfd-ease-fast);
  }
  @keyframes mfd-pop-in { from { opacity: 0; transform: translateY(-4px) scale(.98); } }
  .opt { position: relative; padding: 6px 12px; cursor: pointer; white-space: nowrap; border-radius: var(--mfd-radius-sm); margin: 0 4px; }
  .opt:hover { background: var(--mfd-hover-color); }
  .opt.active { color: var(--mfd-accent); font-weight: 600; }
  /* 选中项左侧竖条：官方 Fluent 下拉的选中指示（单选）+ 多选也可用，替代/补充右侧对勾 */
  .opt.active::before {
    content: ''; position: absolute; left: 0; top: 50%; transform: translateY(-50%);
    width: 3px; height: 60%; border-radius: 2px; background: var(--mfd-accent);
  }
  .opt .check { float: right; display: inline-flex; }
  /* 单选：左竖条即选中指示，隐藏右侧对勾以贴近官方 Fluent 下拉；多选保留对勾（配合竖条） */
  :host(:not([multiple])) .opt .check { display: none; }
  /* 带说明文字的选项：两行（主标题 + 灰色说明） */
  .opt.with-desc { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; padding: 7px 12px; white-space: normal; }
  .opt.with-desc .check { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); float: none; }
  .opt-desc { font-size: 12px; color: var(--mfd-text-tertiary); font-weight: 400; line-height: 1.3; }
  :host([disabled]) .control { opacity: .45; pointer-events: none; }
  /* auto-width：触发器宽度随「当前选项文本」弹性伸缩，受 --mfd-combo-max-width 限制；超长省略 */
  :host([auto-width]) { width: auto; max-width: var(--mfd-combo-max-width, 100%); }
  :host([auto-width]) .root { width: max-content; max-width: 100%; }
  :host([auto-width]) .control { width: max-content; max-width: 100%; flex-wrap: nowrap; }
  :host([auto-width]) .text { flex: 0 1 auto; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  /* 浮层宽度随「最长选项」内容撑开，不小于触发器、不超过上限 */
  :host([auto-width]) .pop { width: max-content; max-width: var(--mfd-combo-pop-max-width, 480px); }
  /* size：紧凑档位，让下拉能装进密集表单行而不溢出（需覆盖 selectStyles 的 min-height） */
  :host([size="small"]) .control { height: 26px; min-height: 26px; font-size: 12px; padding: 0 8px; }
  :host([size="compact"]) .control { height: 24px; min-height: 24px; font-size: 12px; padding: 0 8px; border-radius: var(--mfd-radius-sm); }
  /* fill：在容器（多为 flex 行）里占满剩余宽度并允许收缩 */
  :host([fill]) { flex: 1 1 0; width: auto; min-width: 0; }
`
export class MfdComboBox extends MiraElement {
  static get observedAttributes() { return ['value', 'placeholder', 'disabled', 'editable', 'name', 'auto-width'] }
  constructor() {
    super()
    this._options = []
  }
  get options() { return this._options || [] }
  set options(value) {
    this._options = Array.isArray(value) ? value : []
    if (this._connected && this._rendered) this.render()
  }
  get value() { return this.getAttribute('value') ?? '' }
  set value(v) { this.setAttribute('value', String(v ?? '')) }
  _currentLabel() {
    const current = this.options.find((o) => String(o.value ?? o) === String(this.value))
    return current ? (current.label ?? current.value ?? current) : this.value
  }
  html() {
    const label = this._currentLabel()
    const list = this.options.map((o) => {
      const val = String(o.value ?? o)
      const rawText = String(o.label ?? o.value ?? o)
      const text = escapeHtml(rawText)
      const desc = o.desc ? `<span class="opt-desc">${escapeHtml(String(o.desc))}</span>` : ''
      return `<li class="opt ${desc ? 'with-desc' : ''} ${val === String(this.value) ? 'active' : ''}" data-value="${escapeHtml(val)}" title="${text}"><span class="opt-label">${text}</span>${desc}${val === String(this.value) ? `<span class="check">${icon('check', 14)}</span>` : ''}</li>`
    }).join('')
    const currentText = String(label || this.getAttribute('placeholder') || '')
    return `<style>${baseStyles}${comboStyles}</style>
      <div class="root">
        <div class="control" role="combobox" tabindex="0" aria-expanded="false">
          ${this.has('editable')
            ? `<input data-focus-id value="${escapeHtml(String(label || ''))}" placeholder="${escapeHtml(this.getAttribute('placeholder') || '')}" />`
            : `<span class="text ${label ? '' : 'placeholder'}" title="${escapeHtml(currentText)}">${escapeHtml(currentText)}</span>`}
          <span class="arrow">${icon('chevronDown', 14)}</span>
        </div>
        <ul class="pop" hidden>${list}</ul>
      </div>`
  }
  sync(name) {
    if (name !== 'value') this.render()
  }
  /** 定位下拉浮层并同步 fixed 自绘滚动条 bar（跟随锚点） */
  _placePop(control, pop) {
    // auto-width 下拉按内容撑开，改为与控件右对齐（bottom-end），避免右侧越界；普通模式仍左对齐
    applyPopoverPosition(control, pop, { placement: this.has('auto-width') ? 'bottom-end' : 'bottom-start' })
    this._autoScrollbar?.update()
  }
  /** 打开期间监听滚动/缩放实时重定位（与 Popover/Flyout 一致） */
  _watchPopPosition(control, pop) {
    this._unwatchPopPosition()
    this._reposition = () => { if (!pop.hidden) this._placePop(control, pop) }
    window.addEventListener('scroll', this._reposition, true)
    window.addEventListener('resize', this._reposition)
  }
  _unwatchPopPosition() {
    if (this._reposition) {
      window.removeEventListener('scroll', this._reposition, true)
      window.removeEventListener('resize', this._reposition)
      this._reposition = null
    }
  }
  disconnectedCallback() {
    super.disconnectedCallback()
    this._unwatchPopPosition()
    this._autoScrollbar?.detach()
    this._autoScrollbar = null
  }
  update() {
    if (!this._connected) return
    const label = String(this._currentLabel() || '')
    const input = this.$('input')
    if (input) {
      const focused = input.getRootNode()?.activeElement === input
      if (!focused && input.value !== label) input.value = label
    } else {
      const text = this.$('.text')
      if (text) {
        const current = label || this.getAttribute('placeholder') || ''
        text.textContent = current
        text.title = current
        text.classList.toggle('placeholder', !label)
      }
    }
    this.$$('.opt').forEach((li) => {
      const active = li.dataset.value === String(this.value)
      li.classList.toggle('active', active)
      if (active && !li.querySelector('.check')) {
        li.insertAdjacentHTML('beforeend', `<span class="check">${icon('check', 14)}</span>`)
      } else if (!active) {
        li.querySelector('.check')?.remove()
      }
    })
  }
  bind() {
    this._unwatchPopPosition()
    const control = this.$('.control')
    const pop = this.$('.pop')
    const input = this.$('input')
    const open = () => {
      if (this.has('disabled') || !pop.hidden) return
      pop.hidden = false
      control.classList.add('open')
      control.setAttribute('aria-expanded', 'true')
      // auto-width：浮层按内容自适应（CSS max-content + min-width:100%），不锁死为控件宽度
      pop.style.width = this.has('auto-width') ? '' : `${control.getBoundingClientRect().width}px`
      this._placePop(control, pop)
      this._watchPopPosition(control, pop)
      this._outside = onClickOutside(this, () => close(), { ignore: [pop] })
    }
    const close = () => {
      pop.hidden = true
      control.classList.remove('open')
      control.setAttribute('aria-expanded', 'false')
      this._unwatchPopPosition()
      if (typeof this._outside === 'function') { this._outside(); this._outside = null }
    }
    control.addEventListener('click', (e) => { if (e.target !== input) open() })
    control.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'Enter') { e.preventDefault(); open() }
      if (e.key === 'Escape') close()
    })
    input?.addEventListener('input', () => {
      this.value = input.value
      this.emit('input', { value: input.value })
      this.emit('update:modelValue', { value: input.value })
    })
    this.$$('.opt').forEach((li) => li.addEventListener('click', () => {
      const val = li.dataset.value
      this.value = val
      if (input) input.value = this.options.find((o) => String(o.value ?? o) === val)?.label ?? val
      close()
      this.emit('change', { value: val })
      this.emit('update:modelValue', { value: val })
    }))
    // fixed 自绘滚动条（bar 挂到 shadowRoot，不受列表 innerHTML 影响）
    this._autoScrollbar?.detach()
    this._autoScrollbar = attachAutoScrollbar(pop, this, { vertical: true, horizontal: false, fixed: true })
  }
}
define('mfd-combo-box', MfdComboBox)

const selectStyles = /* css */ `
  .control { flex-wrap: wrap; gap: 4px; height: auto; min-height: 32px; padding: 0 10px; align-items: center; }
  .tags { display: flex; flex: 1; min-width: 0; flex-wrap: wrap; gap: 4px; align-items: center; align-self: center; }
  .tags:empty { display: none; }
  .tags mfd-tag { height: 24px; font-size: 12px; }
  .collapse-text { color: var(--mfd-text-secondary); font-size: 12px; }
  .search { flex: 1; min-width: 60px; height: 24px; align-self: center; border: 0; outline: 0; background: transparent; color: inherit; }
  .group-title { padding: 8px 12px 2px; font-size: 12px; color: var(--mfd-text-tertiary); font-weight: 600; }
  .opt { position: relative; padding-right: 36px; }
  .opt .check { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); float: none; margin: 0; }
  .opt.disabled { opacity: .45; pointer-events: none; }
  .opt.active { background: var(--mfd-press-color); }
  .opt.hover { background: var(--mfd-hover-color); }
  .empty { padding: 10px 12px; color: var(--mfd-text-tertiary); font-size: 13px; }
  .clear { display: inline-flex; opacity: .6; cursor: pointer; }
  .clear:hover { opacity: 1; }
`

export class MfdSelect extends MfdComboBox {
  static get observedAttributes() {
    return ['value', 'placeholder', 'disabled', 'clearable', 'multiple', 'collapse-tags',
      'filterable', 'allow-create', 'default-first-option', 'name', 'auto-width']
  }

  constructor() {
    super()
    this._groups = []
    this._createdOptions = []
    this._query = ''
    this._highlightIndex = -1
    this.filterMethod = null
  }

  get groups() { return this._groups || [] }
  set groups(value) {
    this._groups = Array.isArray(value) ? value : []
    if (this._connected && this._rendered) this.render()
  }

  get value() {
    const raw = this.getAttribute('value')
    if (this.has('multiple')) return raw ? raw.split(',') : []
    return raw ?? ''
  }
  set value(v) {
    this.setAttribute('value', Array.isArray(v) ? v.join(',') : String(v ?? ''))
  }

  _allOptions() {
    const list = []
    if (this.groups.length) {
      this.groups.forEach((g) => (g.options || []).forEach((o) => {
        list.push({ ...o, disabled: !!(o.disabled || g.disabled), group: g.label })
      }))
    } else {
      this.options.forEach((o) => list.push(o))
    }
    this._createdOptions.forEach((o) => list.push(o))
    return list
  }

  _selectedOptions() {
    const all = this._allOptions()
    if (!this.has('multiple')) return all.filter((o) => this._isSelected(this._optionValue(o)))
    return this.value.map((v) => all.find((o) => this._optionValue(o) === String(v))
      || { label: String(v), value: String(v), created: true })
  }

  _optionValue(o) { return String(o?.value ?? o) }
  _optionLabel(o) { return String(o?.label ?? o?.value ?? o ?? '') }
  _isSelected(val) {
    const current = this.value
    return this.has('multiple')
      ? current.some((v) => String(v) === String(val))
      : String(current) === String(val)
  }

  _optionHtml(o) {
    const val = this._optionValue(o)
    const label = this._optionLabel(o)
    const selected = this._isSelected(val)
    const content = typeof o.render === 'function' ? o.render(label, o) : `<span class="opt-label">${escapeHtml(label)}</span>`
    const desc = !o.render && o.desc ? `<span class="opt-desc">${escapeHtml(String(o.desc))}</span>` : ''
    return `<li class="opt ${desc ? 'with-desc' : ''} ${selected ? 'active' : ''} ${o.disabled ? 'disabled' : ''}"
      data-value="${escapeHtml(val)}" role="option" aria-selected="${selected}" title="${escapeHtml(String(label))}">
      ${content}${desc}${selected ? `<span class="check">${icon('check', 14)}</span>` : ''}</li>`
  }

  _optionsHtml() {
    const query = this._query
    const lower = query.toLowerCase()
    const all = this._allOptions()
    const base = all.filter((o) => !o.created)
    const filterOne = (o) => typeof this.filterMethod === 'function'
      ? this.filterMethod(query, o)
      : this._optionLabel(o).toLowerCase().includes(lower)
    const filtered = query && this.has('filterable') ? base.filter(filterOne) : all
    const hasExact = base.some((o) => this._optionLabel(o) === query)
    const showCreated = this.has('filterable') && this.has('allow-create')
      && query !== '' && !hasExact
    let html = showCreated
      ? `<li class="opt" data-value="${escapeHtml(query)}" data-created="1" role="option">${escapeHtml(query)}</li>`
      : ''
    if (this.groups.length) {
      html += this.groups.map((g) => {
        const items = (g.options || []).filter((o) => !query || !this.has('filterable') || filterOne(o))
        if (!items.length) return ''
        return `<li class="group-title">${escapeHtml(g.label || '')}</li>${items.map((o) => this._optionHtml(o)).join('')}`
      }).join('')
    } else if (filtered.length) {
      html += filtered.map((o) => this._optionHtml(o)).join('')
    }
    return html || '<li class="empty">无匹配数据</li>'
  }

  html() {
    const selected = this._selectedOptions()
    const multiple = this.has('multiple')
    const placeholder = this.getAttribute('placeholder') || '请选择'
    let display = ''
    if (multiple) {
      const showAll = !this.has('collapse-tags') || selected.length <= 1
      const visible = showAll ? selected : selected.slice(0, 1)
      const tags = visible.map((o) =>
        `<mfd-tag closable data-value="${escapeHtml(this._optionValue(o))}">${escapeHtml(this._optionLabel(o))}</mfd-tag>`).join('')
      const collapse = showAll ? '' : `<span class="collapse-text">+${selected.length - visible.length}</span>`
      const searchInput = this.has('filterable') || this.has('allow-create')
        ? `<input class="search" data-focus-id placeholder="${escapeHtml(placeholder)}" />` : ''
      display = `<span class="tags">${tags}${collapse}</span>${searchInput}`
    } else if (this.has('filterable') || this.has('allow-create')) {
      const label = selected.length ? this._optionLabel(selected[0]) : ''
      display = `<input class="search" data-focus-id value="${escapeHtml(label)}" placeholder="${escapeHtml(placeholder)}" />`
    } else {
      const shown = selected.length ? String(this._optionLabel(selected[0])) : String(placeholder)
      display = `<span class="text ${selected.length ? '' : 'placeholder'}" title="${escapeHtml(shown)}">${escapeHtml(shown)}</span>`
    }
    const clearable = this.has('clearable') && !multiple && selected.length
      ? `<span class="clear" data-clear role="button" aria-label="清空">${icon('close', 12)}</span>` : ''
    return `<style>${baseStyles}${comboStyles}${selectStyles}</style>
      <div class="root">
        <div class="control" role="combobox" tabindex="0" aria-expanded="false">
          ${display}${clearable}<span class="arrow">${icon('chevronDown', 14)}</span>
        </div>
        <ul class="pop" hidden>${this._optionsHtml()}</ul>
      </div>`
  }

  update() {
    if (!this._connected || !this._rendered || this._suppressUpdate) return
    this.render()
  }

  bind() {
    this._unwatchPopPosition()
    const control = this.$('.control')
    const pop = this.$('.pop')
    const search = this.$('.search')
    if (!control || !pop) return

    const open = () => {
      if (this.has('disabled') || !pop.hidden) return
      pop.hidden = false
      control.classList.add('open')
      control.setAttribute('aria-expanded', 'true')
      pop.style.width = this.has('auto-width') ? '' : `${control.getBoundingClientRect().width}px`
      this._placePop(control, pop)
      this._watchPopPosition(control, pop)
      this._outside = onClickOutside(this, () => close(), { ignore: [pop] })
    }
    const close = () => {
      pop.hidden = true
      control.classList.remove('open')
      control.setAttribute('aria-expanded', 'false')
      this._unwatchPopPosition()
      if (typeof this._outside === 'function') { this._outside(); this._outside = null }
    }
    const hasFocus = () => this.matches(':focus-within') || !!this.shadowRoot?.activeElement || this.contains(document.activeElement)
    const scheduleBlurClose = () => setTimeout(() => { if (!hasFocus()) close() }, 150)
    control.addEventListener('focusout', scheduleBlurClose)
    // 下拉浮层用 fixed 自绘滚动条（bar 挂在 shadowRoot，不受 innerHTML 替换影响）
    this._autoScrollbar?.detach()
    this._autoScrollbar = attachAutoScrollbar(pop, this, { vertical: true, horizontal: false, fixed: true })
    const refreshOptions = () => {
      pop.innerHTML = this._optionsHtml()
      this._applyHighlight(pop)
      this._bindOptions(pop, close)
      this._autoScrollbar?.update()
    }
    const commit = (next, detail = {}) => {
      this._suppressUpdate = true
      this.value = next
      this._suppressUpdate = false
      this.emit('change', { value: this.value, ...detail })
      this.emit('update:modelValue', { value: this.value })
      this._query = ''
      if (this.has('multiple')) this._reopenAfterRender = true
      this.render()
      this._restoreAfterRender()
    }

    control.addEventListener('click', (e) => {
      if (e.target.closest('[data-clear]') || e.target.closest('mfd-tag') || e.target === search) return
      open()
    })
    control.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'Enter') { e.preventDefault(); open() }
      if (e.key === 'Escape') close()
    })

    this.$('[data-clear]')?.addEventListener('click', (e) => {
      e.stopPropagation()
      commit('', { cleared: true })
      this.emit('clear', {})
    })

    this.$$('mfd-tag[data-value]').forEach((tag) => {
      tag.addEventListener('close', () => {
        const next = this.value.filter((v) => String(v) !== tag.dataset.value)
        commit(next, { removed: tag.dataset.value })
        this.emit('remove-tag', { value: tag.dataset.value })
      })
    })

    if (search) {
      search.addEventListener('input', () => {
        this._query = search.value
        open()
        refreshOptions()
        this._highlightIndex = this.has('default-first-option') ? 0 : -1
        this._applyHighlight(pop)
      })
      search.addEventListener('focus', open)
      search.addEventListener('keydown', (e) => {
        const opts = this.$$('.opt:not(.disabled)', pop)
        if (e.key === 'ArrowDown') {
          e.preventDefault(); open()
          if (!opts.length) return
          this._highlightIndex = (this._highlightIndex + 1) % opts.length
          this._applyHighlight(pop)
        } else if (e.key === 'ArrowUp') {
          e.preventDefault(); open()
          if (!opts.length) return
          this._highlightIndex = (this._highlightIndex - 1 + opts.length) % opts.length
          this._applyHighlight(pop)
        } else if (e.key === 'Enter') {
          e.preventDefault()
          if (pop.hidden) { open(); return }
          this.$$('.opt:not(.disabled)', pop)[this._highlightIndex]?.click()
        } else if (e.key === 'Escape') close()
      })
    }
    this._bindOptions(pop, close)
    if (this._reopenAfterRender) {
      this._reopenAfterRender = false
      open()
    }
  }

  _restoreAfterRender() {
    if (!this.has('multiple')) return
    const target = this.$('.search') || this.$('.control')
    target?.focus()
  }

  _applyHighlight(pop) {
    const opts = this.$$('.opt:not(.disabled)', pop)
    opts.forEach((li, i) => li.classList.toggle('hover', i === this._highlightIndex))
  }

  _bindOptions(pop, close) {
    const opts = this.$$('.opt:not(.disabled)', pop)
    opts.forEach((li) => {
      li.addEventListener('mouseenter', () => {
        this._highlightIndex = opts.indexOf(li)
        this._applyHighlight(pop)
      })
      li.addEventListener('click', () => {
        const opt = li.dataset.created
          ? { label: li.dataset.value, value: li.dataset.value, created: true }
          : this._allOptions().find((o) => this._optionValue(o) === li.dataset.value)
        if (!opt) return
        this._choose(opt, close, null)
      })
    })
  }

  _choose(opt, close, commit) {
    const val = this._optionValue(opt)
    if (opt.created && !this._createdOptions.some((o) => this._optionValue(o) === val)) {
      this._createdOptions.push({ label: val, value: val, created: true })
    }
    const doCommit = commit || ((next, detail) => {
      this._suppressUpdate = true
      this.value = next
      this._suppressUpdate = false
      this.emit('change', { value: this.value, ...detail })
      this.emit('update:modelValue', { value: this.value })
      this._query = ''
      if (this.has('multiple')) this._reopenAfterRender = true
      this.render()
      this._restoreAfterRender()
    })
    if (!this.has('multiple')) close?.()
    if (this.has('multiple')) {
      const current = this.value
      const next = current.some((v) => String(v) === val)
        ? current.filter((v) => String(v) !== val)
        : [...current, val]
      doCommit(next, { selected: val })
    } else {
      doCommit(val, { selected: val })
    }
  }
}
define('mfd-select', MfdSelect)

/* ----------------------------------------------------------------------- Tag */
const tagStyles = /* css */ `
  :host { display: inline-flex; flex: none; white-space: nowrap; }
  .tag {
    display: inline-flex; align-items: center; gap: 5px; height: 24px; padding: 0 8px;
    white-space: nowrap;
    border-radius: var(--mfd-radius-sm); font-size: 12px;
    background: var(--mfd-surface-active); border: 1px solid var(--mfd-border); color: var(--mfd-text);
  }
  :host([type="accent"]) .tag { background: var(--mfd-accent); border-color: var(--mfd-accent); color: #fff; }
  :host([type="success"]) .tag { background: var(--mfd-success-bg); color: var(--mfd-success-fg); border-color: transparent; }
  :host([type="warning"]) .tag { background: var(--mfd-warning-bg); color: var(--mfd-warning-fg); border-color: transparent; }
  :host([type="error"]) .tag { background: var(--mfd-error-bg); color: var(--mfd-error-fg); border-color: transparent; }
  .close { display: inline-flex; cursor: pointer; opacity: .6; }
  .close:hover { opacity: 1; }
`
export class MfdTag extends MiraElement {
  static get observedAttributes() { return ['type', 'closable'] }
  html() {
    return `<style>${baseStyles}${tagStyles}</style>
      <span class="tag"><slot></slot>${this.has('closable') ? `<span class="close" role="button" aria-label="移除">${icon('close', 11)}</span>` : ''}</span>`
  }
  bind() {
    this.$('.close')?.addEventListener('click', () => {
      this.emit('close', {})
      this.remove()
    })
  }
}
define('mfd-tag', MfdTag)

/* --------------------------------------------------------------- Info badge */
const badgeStyles = /* css */ `
  :host { display: inline-flex; vertical-align: middle; }
  .badge {
    display: inline-flex; align-items: center; justify-content: center; min-width: 18px; height: 18px;
    padding: 0 5px; border-radius: var(--mfd-radius-pill); font-size: 11px; font-weight: 600;
    background: var(--mfd-accent); color: #fff; line-height: 1;
  }
  :host([type="dot"]) .badge { min-width: 8px; width: 8px; height: 8px; padding: 0; }
  :host([type="success"]) .badge { background: var(--mfd-success-fg); }
  :host([type="warning"]) .badge { background: var(--mfd-warning-fg); color: #1a1a1a; }
  :host([type="error"]) .badge { background: var(--mfd-error-fg); }
  :host([type="info"]) .badge { background: #5b5fc7; }
`
export class MfdInfoBadge extends MiraElement {
  static get observedAttributes() { return ['value', 'type'] }
  html() {
    return `<style>${baseStyles}${badgeStyles}</style><span class="badge">${this.has('type') && this.getAttribute('type') === 'dot' ? '' : escapeHtml(this.getAttribute('value') || '')}</span>`
  }
}
define('mfd-info-badge', MfdInfoBadge)

/* -------------------------------------------------------------------- Avatar */
const avatarStyles = /* css */ `
  :host { display: inline-flex; }
  .avatar {
    display: inline-flex; align-items: center; justify-content: center; overflow: hidden;
    width: var(--mfd-avatar-size, 36px); height: var(--mfd-avatar-size, 36px);
    border-radius: 50%; background: var(--mfd-accent);
    color: #fff; font-size: var(--mfd-avatar-font-size, 14px); font-weight: 600; user-select: none; flex: none;
  }
  .avatar img { width: 100%; height: 100%; object-fit: cover; }
  :host([shape="square"]) .avatar { border-radius: var(--mfd-radius); }
  :host([size="small"]) { --mfd-avatar-size: 28px; --mfd-avatar-font-size: 12px; }
  :host([size="large"]) { --mfd-avatar-size: 48px; --mfd-avatar-font-size: 18px; }
`
export class MfdAvatar extends MiraElement {
  static get observedAttributes() { return ['src', 'text', 'size', 'shape'] }
  html() {
    const src = this.getAttribute('src')
    const text = this.getAttribute('text') || ''
    // size 支持数值（如 18 → 18px）：写变量，字号按尺寸缩放；small/large 走上面的预设
    const num = parseFloat(this.getAttribute('size'))
    const numeric = Number.isFinite(num) && !['small', 'large'].includes(this.getAttribute('size'))
    const sizeStyle = numeric
      ? `--mfd-avatar-size:${num}px;--mfd-avatar-font-size:${Math.max(9, Math.round(num * 0.5))}px;`
      : ''
    return `<style>${baseStyles}${avatarStyles}</style>
      <span class="avatar" ${sizeStyle ? `style="${sizeStyle}"` : ''}>${src ? `<img src="${escapeHtml(src)}" alt="${escapeHtml(text)}" />` : escapeHtml(text.slice(0, 2))}</span>`
  }
}
define('mfd-avatar', MfdAvatar)

/* ------------------------------------------------------------------ Divider */
export class MfdDivider extends MiraElement {
  static get observedAttributes() { return ['direction', 'dashed'] }
  html() {
    const vertical = this.getAttribute('direction') === 'vertical'
    return `<style>${baseStyles}
      :host { display: ${vertical ? 'inline-flex' : 'block'}; width: ${vertical ? '1px' : '100%'}; height: ${vertical ? '100%' : '1px'}; }
      .line { width: 100%; height: 100%; border-top: 1px ${this.has('dashed') ? 'dashed' : 'solid'} var(--mfd-border); }
      :host([direction="vertical"]) .line { border-top: 0; border-left: 1px ${this.has('dashed') ? 'dashed' : 'solid'} var(--mfd-border); }
    </style><div class="line" role="separator"></div>`
  }
}
define('mfd-divider', MfdDivider)

/* ------------------------------------------------------------ Progress ring */
export class MfdProgressRing extends MiraElement {
  static get observedAttributes() { return ['value', 'indeterminate', 'size', 'stroke-width'] }
  html() {
    const size = this.getNum('size', 36)
    const stroke = this.getNum('stroke-width', 4)
    const r = (size - stroke) / 2
    const c = 2 * Math.PI * r
    const value = clamp(this.getNum('value', 0), 0, 100)
    const ind = this.has('indeterminate')
    const dash = ind ? c * 0.25 : (c * value) / 100
    return `<style>${baseStyles}
      :host { display: inline-flex; width: ${size}px; height: ${size}px; }
      svg { width: 100%; height: 100%; transform: rotate(-90deg); }
      .bg { fill: none; stroke: var(--mfd-surface-active); stroke-width: ${stroke}; }
      .fg { fill: none; stroke: var(--mfd-accent); stroke-width: ${stroke}; stroke-linecap: round;
            stroke-dasharray: ${dash} ${c}; transition: stroke-dasharray 150ms var(--mfd-ease-fast); }
      ${ind ? `@keyframes mfd-ring { 0% { stroke-dashoffset: ${c}; } 100% { stroke-dashoffset: 0; } }
      .fg { animation: mfd-ring 1s linear infinite; }` : ''}
    </style>
    <svg viewBox="0 0 ${size} ${size}" role="progressbar" aria-valuenow="${value}">
      <circle class="bg" cx="${size / 2}" cy="${size / 2}" r="${r}"></circle>
      <circle class="fg" cx="${size / 2}" cy="${size / 2}" r="${r}"></circle>
    </svg>`
  }
}
define('mfd-progress-ring', MfdProgressRing)

/* ---------------------------------------------------------------- Progress bar */
export class MfdProgressBar extends MiraElement {
  static get observedAttributes() { return ['value', 'indeterminate', 'height', 'show-text'] }
  html() {
    const value = clamp(this.getNum('value', 0), 0, 100)
    const h = this.getNum('height', 4)
    const ind = this.has('indeterminate')
    return `<style>${baseStyles}
      :host { display: block; width: 100%; }
      .row { display: flex; align-items: center; gap: 10px; }
      .track { position: relative; flex: 1; height: ${h}px; border-radius: ${h / 2}px;
               background: var(--mfd-surface-active); overflow: hidden; }
      .fill { height: 100%; width: ${ind ? '35%' : `${value}%`}; border-radius: inherit;
              background: var(--mfd-accent); transition: width 150ms var(--mfd-ease-fast); }
      ${ind ? `@keyframes mfd-bar { 0% { transform: translateX(-110%); } 100% { transform: translateX(390%); } }
      .fill { animation: mfd-bar 1.4s var(--mfd-ease-fast) infinite; }` : ''}
      .pct { font-size: 12px; color: var(--mfd-text-secondary); min-width: 34px; text-align: right; }
    </style>
    <div class="row">
      <div class="track" role="progressbar" aria-valuenow="${value}"><div class="fill"></div></div>
      ${this.has('show-text') && !ind ? `<span class="pct">${Math.round(value)}%</span>` : ''}
    </div>`
  }
}
define('mfd-progress-bar', MfdProgressBar)

/* ------------------------------------------------------------------- Loading */
export class MfdLoading extends MiraElement {
  static get observedAttributes() { return ['size', 'label'] }
  html() {
    const size = this.getNum('size', 24)
    return `<style>${baseStyles}
      :host { display: inline-flex; align-items: center; gap: 8px; }
      .spin { width: ${size}px; height: ${size}px; border-radius: 50%;
        border: ${Math.max(2, size / 10)}px solid var(--mfd-surface-active);
        border-top-color: var(--mfd-accent); animation: mfd-loading .8s linear infinite; }
      @keyframes mfd-loading { to { transform: rotate(360deg); } }
    </style><span class="spin" role="status"></span><span><slot>${escapeHtml(this.getAttribute('label') || '')}</slot></span>`
  }
}
define('mfd-loading', MfdLoading)

export { iconMarkup }
