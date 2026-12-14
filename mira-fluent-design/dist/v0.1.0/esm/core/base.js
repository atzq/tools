/**
 * MiraElement — 所有 mira-fluent 组件的基类
 * Web Components: Custom Elements + Shadow DOM
 */

export const TAG_PREFIX = 'mfd-'

export const baseStyles = /* css */ `
  :host {
    box-sizing: border-box;
    display: inline-block;
    font-family: var(--mfd-font);
    font-size: var(--mfd-font-size);
    line-height: var(--mfd-line-height);
    color: var(--mfd-text);
    -webkit-font-smoothing: antialiased;
    vertical-align: middle;
  }
  :host([hidden]) { display: none !important; }
  :host([disabled]) { cursor: not-allowed; }
  *, *::before, *::after { box-sizing: border-box; }
  button, input, textarea, select { font: inherit; color: inherit; }
  button { border: 0; margin: 0; padding: 0; background: none; cursor: pointer; }
  :focus-visible { outline: 2px solid var(--mfd-accent); outline-offset: 2px; }
  ::selection { background: var(--mfd-accent); color: #fff; }
`

export class MiraElement extends HTMLElement {
  static get observedAttributes() {
    return []
  }

  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this._connected = false
    this._rendered = false
    this._uid = `mfd-${Math.random().toString(36).slice(2, 9)}`
  }

  connectedCallback() {
    this._connected = true
    if (!this._rendered) {
      this.render()
      this._rendered = true
    }
    document.addEventListener('mfd-themechange', this._onThemeChange)
  }

  disconnectedCallback() {
    this._connected = false
    document.removeEventListener('mfd-themechange', this._onThemeChange)
    this.unbind?.()
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue) return
    this.sync?.(name, newValue, oldValue)
    if (this._rendered) this.update?.()
  }

  _onThemeChange = () => {
    if (this._rendered) this.update?.()
  }

  /** 子类覆盖，返回 shadow DOM 的 HTML 字符串 */
  html() {
    return `<style>${baseStyles}</style><slot></slot>`
  }

  render() {
    this.shadowRoot.innerHTML = this.html()
    this.bind?.()
  }

  update() {
    if (!this._connected) return
    const active = this.shadowRoot.activeElement
    const focusId = active?.dataset?.focusId
    const selStart = active?.selectionStart
    this.shadowRoot.innerHTML = this.html()
    this.bind?.()
    if (focusId) {
      const next = this.shadowRoot.querySelector(`[data-focus-id="${focusId}"]`)
      if (next) {
        next.focus()
        if (selStart != null && next.setSelectionRange) {
          try { next.setSelectionRange(selStart, selStart) } catch { /* noop */ }
        }
      }
    }
  }

  $(selector, root = this.shadowRoot) {
    return root ? root.querySelector(selector) : null
  }

  $$(selector, root = this.shadowRoot) {
    return root ? Array.from(root.querySelectorAll(selector)) : []
  }

  emit(name, detail = {}, options = {}) {
    this.dispatchEvent(new CustomEvent(name, {
      detail,
      bubbles: options.bubbles !== false,
      composed: options.composed !== false,
      cancelable: !!options.cancelable,
    }))
  }

  has(name) {
    return this.hasAttribute(name) && this.getAttribute(name) !== 'false'
  }

  getBool(name, fallback = false) {
    if (!this.hasAttribute(name)) return fallback
    const v = this.getAttribute(name)
    return v === '' || v === 'true'
  }

  getNum(name, fallback = 0) {
    const v = parseFloat(this.getAttribute(name))
    return Number.isFinite(v) ? v : fallback
  }

  /** 把属性同步为 DOM 属性，便于 Vue 传入对象/数组 */
  reflectProperty(name) {
    if (this[name] !== undefined && this.getAttribute(name) === null) {
      this.setAttribute(name, String(this[name]))
    }
  }
}

/** 安全注册自定义元素，避免重复定义报错 */
export function define(tag, ctor) {
  if (!customElements.get(tag)) customElements.define(tag, ctor)
  return ctor
}

/** 生成独立的组件样式片段 */
export function css(strings, ...values) {
  return strings.reduce((out, str, i) => out + str + (values[i] ?? ''), '')
}

/** 公共按钮/交互状态样式，供多个组件复用 */
export const interactionStyles = /* css */ `
  .mfd-interactive {
    transition: background-color var(--mfd-duration-fast) var(--mfd-ease-fast),
                border-color var(--mfd-duration-fast) var(--mfd-ease-fast),
                color var(--mfd-duration-fast) var(--mfd-ease-fast),
                transform var(--mfd-duration-fast) var(--mfd-ease-fast),
                box-shadow var(--mfd-duration-fast) var(--mfd-ease-fast);
  }
  :host(:not([disabled])) .mfd-interactive:active { transform: translateY(1px); }
`

export default MiraElement
