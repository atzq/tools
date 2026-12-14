/**
 * 反馈类组件：Tooltip / Popover / Flyout / Dialog / Toast / InfoBar 等
 */
import { MiraElement, define, baseStyles } from '../core/base.js'
import { icon } from '../core/icons.js'
import { attachAutoScrollbar } from '../core/auto-scrollbar.js'
import { escapeHtml, applyPopoverPosition, placeArrow, onClickOutside } from '../core/utils.js'

/** 气泡箭头：随 data-placement 指向锚点中心，两外缘描边与气泡边框融合 */
const arrowStyles = /* css */ `
  .arrow { position: absolute; width: 12px; height: 12px; box-sizing: border-box;
           background: var(--mfd-flyout-bg); transform: rotate(45deg); }
  .arrow[data-side="bottom"] { border-top: 1px solid var(--mfd-border); border-left: 1px solid var(--mfd-border); }
  .arrow[data-side="top"] { border-bottom: 1px solid var(--mfd-border); border-right: 1px solid var(--mfd-border); }
  .arrow[data-side="right"] { border-bottom: 1px solid var(--mfd-border); border-left: 1px solid var(--mfd-border); }
  .arrow[data-side="left"] { border-top: 1px solid var(--mfd-border); border-right: 1px solid var(--mfd-border); }
`

/* ------------------------------------------------------------------ Tooltip */
const tooltipStyles = /* css */ `
  :host { display: inline-flex; position: relative; }
  .tip {
    position: fixed; z-index: var(--mfd-z-toast); max-width: 320px; padding: 5px 9px;
    background: var(--mfd-flyout-bg); color: var(--mfd-text); border: 1px solid var(--mfd-border);
    border-radius: var(--mfd-radius-sm); box-shadow: var(--mfd-shadow-flyout);
    font-size: 12px; line-height: 1.5; pointer-events: none;
    animation: mfd-tip-in 150ms var(--mfd-ease-fast);
  }
  .tip[hidden] { display: none; }
  @keyframes mfd-tip-in { from { opacity: 0; transform: translateY(3px) scale(.97); } }
`
export class MfdTooltip extends MiraElement {
  static get observedAttributes() { return ['content', 'placement', 'disabled'] }
  html() {
    return `<style>${baseStyles}${tooltipStyles}${arrowStyles}</style>
      <span class="anchor" part="anchor"><slot></slot></span>
      <span class="tip" role="tooltip" hidden>${escapeHtml(this.getAttribute('content') || '')}<slot name="content"></slot><span class="arrow"></span></span>`
  }
  bind() {
    const anchor = this.$('.anchor')
    const tip = this.$('.tip')
    const arrow = tip.querySelector('.arrow')
    const position = () => {
      applyPopoverPosition(anchor, tip, { placement: this.getAttribute('placement') || 'top', gap: 10 })
      placeArrow(anchor, tip, arrow)
    }
    const show = () => {
      if (this.has('disabled')) return
      tip.hidden = false
      position()
    }
    const hide = () => { tip.hidden = true }
    this._position = position
    anchor.addEventListener('pointerenter', show)
    anchor.addEventListener('pointerleave', hide)
    anchor.addEventListener('focusin', show)
    anchor.addEventListener('focusout', hide)
    this._reposition = () => { if (!tip.hidden) position() }
    window.addEventListener('scroll', this._reposition, true)
    window.addEventListener('resize', this._reposition)
  }
  disconnectedCallback() {
    super.disconnectedCallback()
    if (this._reposition) {
      window.removeEventListener('scroll', this._reposition, true)
      window.removeEventListener('resize', this._reposition)
    }
  }
}
define('mfd-tooltip', MfdTooltip)

/* ------------------------------------------------------------------ Popover */
const popoverStyles = /* css */ `
  :host { display: inline-flex; }
  .pop {
    position: fixed; z-index: var(--mfd-z-popover); min-width: 120px; padding: 10px;
    background: var(--mfd-flyout-bg); border: 1px solid var(--mfd-border);
    border-radius: 8px; box-shadow: 0 8px 35px var(--mfd-shadow-color);
    animation: mfd-popover-in 167ms cubic-bezier(0.1, 0.9, 0.2, 1);
  }
  .pop[hidden] { display: none; }
  @keyframes mfd-popover-in { from { opacity: 0; transform: translateY(-8px); } }
`
export class MfdPopover extends MiraElement {
  static get observedAttributes() { return ['open', 'placement', 'trigger', 'arrow'] }
  html() {
    const showArrow = this.has('arrow')
    return `<style>${baseStyles}${popoverStyles}${showArrow ? arrowStyles : ''}</style>
      <span class="anchor" part="anchor"><slot name="trigger"></slot></span>
      <div class="pop" part="pop" ${this.has('open') ? '' : 'hidden'}><slot name="content"></slot><slot></slot>${showArrow ? '<span class="arrow"></span>' : ''}</div>`
  }
  bind() {
    if (typeof this._outside === 'function') { this._outside(); this._outside = null }
    if (this._reposition) {
      window.removeEventListener('scroll', this._reposition, true)
      window.removeEventListener('resize', this._reposition)
      this._reposition = null
    }
    const anchor = this.$('.anchor')
    const pop = this.$('.pop')
    const arrow = pop.querySelector('.arrow')
    if (this.getAttribute('trigger') !== 'manual') {
      anchor.addEventListener('click', () => this.setOpen(!this.open))
    }
    const position = () => {
      applyPopoverPosition(anchor, pop, { placement: this.getAttribute('placement') || 'bottom-start', gap: 10 })
      if (arrow) placeArrow(anchor, pop, arrow)
    }
    if (this.open) {
      requestAnimationFrame(position)
      this._reposition = () => position()
      window.addEventListener('scroll', this._reposition, true)
      window.addEventListener('resize', this._reposition)
      this._outside = onClickOutside(this, () => this.close(), { ignore: [pop] })
    }
  }
  get open() { return this.has('open') }
  set open(v) { this.setOpen(v) }
  setOpen(v) {
    v ? this.setAttribute('open', '') : this.removeAttribute('open')
    this.emit('change', { value: !!v })
    this.emit('update:modelValue', { value: !!v })
  }
  close() { this.setOpen(false) }
  disconnectedCallback() {
    super.disconnectedCallback()
    if (typeof this._outside === 'function') { this._outside(); this._outside = null }
    if (this._reposition) {
      window.removeEventListener('scroll', this._reposition, true)
      window.removeEventListener('resize', this._reposition)
    }
  }
}
define('mfd-popover', MfdPopover)

/* ------------------------------------------------------------------- Flyout */
const flyoutStyles = /* css */ `
  :host { display: inline-flex; }
  .pop {
    position: fixed; z-index: var(--mfd-z-popover); width: 300px; padding: 20px 15px 15px;
    background: var(--mfd-flyout-bg); border: 1px solid rgba(0,0,0,0.06);
    border-radius: 8px; box-shadow: 0 8px 35px var(--mfd-shadow-color);
  }
  .pop[hidden] { display: none; }
  .title { font-size: 14px; font-weight: 600; margin: 0 0 8px 6px; }
  .body { font-size: 13px; line-height: 1.6; }
  .pop[data-animate="dropDown"] { animation: mfd-fly-down 187ms cubic-bezier(0.25, 0.46, 0.45, 0.94); }
  .pop[data-animate="pullUp"] { animation: mfd-fly-up 187ms cubic-bezier(0.25, 0.46, 0.45, 0.94); }
  .pop[data-animate="slideLeft"] { animation: mfd-fly-left 187ms cubic-bezier(0.25, 0.46, 0.45, 0.94); }
  .pop[data-animate="slideRight"] { animation: mfd-fly-right 187ms cubic-bezier(0.25, 0.46, 0.45, 0.94); }
  .pop[data-animate="fadeIn"] { animation: mfd-fly-fade 187ms cubic-bezier(0.25, 0.46, 0.45, 0.94); }
  @keyframes mfd-fly-down { from { opacity: 0; transform: translateY(-8px); } }
  @keyframes mfd-fly-up { from { opacity: 0; transform: translateY(8px); } }
  @keyframes mfd-fly-left { from { opacity: 0; transform: translateX(8px); } }
  @keyframes mfd-fly-right { from { opacity: 0; transform: translateX(-8px); } }
  @keyframes mfd-fly-fade { from { opacity: 0; } }
  .close { position: absolute; top: 8px; right: 8px; width: 32px; height: 32px;
           display: inline-flex; align-items: center; justify-content: center;
           color: var(--mfd-text-secondary); cursor: pointer; border-radius: 4px; }
  .close:hover { background: var(--mfd-hover-color); }
`
export class MfdFlyout extends MiraElement {
  static get observedAttributes() { return ['open', 'title', 'animate', 'placement', 'closable', 'arrow'] }
  html() {
    const showArrow = this.has('arrow')
    const closable = !this.has('closable') || this.getAttribute('closable') !== 'false'
    return `<style>${baseStyles}${flyoutStyles}${showArrow ? arrowStyles : ''}</style>
      <span class="anchor" part="anchor"><slot name="trigger"></slot></span>
      <div class="pop" part="pop" data-animate="${this.getAttribute('animate') || 'dropDown'}" ${this.has('open') ? '' : 'hidden'}>
        ${this.getAttribute('title') ? `<div class="title">${escapeHtml(this.getAttribute('title'))}</div>` : ''}
        ${closable ? `<span class="close" data-close>${icon('close', 12)}</span>` : ''}
        <div class="body"><slot name="content"></slot><slot></slot></div>
        ${showArrow ? '<span class="arrow"></span>' : ''}
      </div>`
  }
  bind() {
    if (typeof this._outside === 'function') { this._outside(); this._outside = null }
    if (this._reposition) {
      window.removeEventListener('scroll', this._reposition, true)
      window.removeEventListener('resize', this._reposition)
      this._reposition = null
    }
    const anchor = this.$('.anchor')
    const pop = this.$('.pop')
    const arrow = pop.querySelector('.arrow')
    anchor.addEventListener('click', () => this.setOpen(!this.open))
    this.$('[data-close]')?.addEventListener('click', (e) => { e.stopPropagation(); this.close() })
    const position = () => {
      applyPopoverPosition(anchor, pop, { placement: this.getAttribute('placement') || 'bottom-start', gap: 12 })
      if (arrow) placeArrow(anchor, pop, arrow)
    }
    if (this.open) {
      requestAnimationFrame(position)
      this._reposition = () => position()
      window.addEventListener('scroll', this._reposition, true)
      window.addEventListener('resize', this._reposition)
      this._outside = onClickOutside(this, () => this.close(), { ignore: [pop] })
    }
  }
  get open() { return this.has('open') }
  set open(v) { this.setOpen(v) }
  setOpen(v) {
    v ? this.setAttribute('open', '') : this.removeAttribute('open')
    this.emit('change', { value: !!v })
    this.emit('update:modelValue', { value: !!v })
  }
  close() { this.setOpen(false); this.emit('close', {}) }
  disconnectedCallback() {
    super.disconnectedCallback()
    if (typeof this._outside === 'function') { this._outside(); this._outside = null }
    if (this._reposition) {
      window.removeEventListener('scroll', this._reposition, true)
      window.removeEventListener('resize', this._reposition)
    }
  }
}
define('mfd-flyout', MfdFlyout)

/* ----------------------------------------------------------------- Info bar */
const infoBarStyles = /* css */ `
  :host { display: block; position: fixed; z-index: var(--mfd-z-toast); width: 420px; max-width: calc(100vw - 48px); }
  :host([managed]) { position: static; z-index: auto; width: 420px; margin-bottom: 16px; }
  :host([managed][position^="bottom"]) { margin-top: 16px; margin-bottom: 0; }
  /* block：作为页面内的通栏提示条，而不是浮在视口角落的 toast */
  :host([block]) { position: static; z-index: auto; width: 100%; margin: 0 0 12px; }
  .bar {
    display: flex; align-items: flex-start; gap: 10px; padding: 12px 14px; margin: 0;
    pointer-events: auto;
    border-radius: var(--mfd-radius-md); box-shadow: var(--mfd-shadow-flyout);
    background: var(--mfd-info-bg); border: 1px solid var(--mfd-border);
    animation: mfd-info-in 200ms var(--mfd-ease-fast);
  }
  :host([type="success"]) .bar { background: var(--mfd-success-bg); }
  :host([type="warning"]) .bar { background: var(--mfd-warning-bg); }
  :host([type="error"]) .bar { background: var(--mfd-error-bg); }
  :host([closing]) .bar { animation: mfd-info-out 200ms var(--mfd-ease-fast) forwards; }
  @keyframes mfd-info-in { from { transform: translateX(24px); } }
  @keyframes mfd-info-out { to { opacity: 0; transform: translateX(24px); } }
  .ico { flex: none; display: inline-flex; margin-top: 1px; }
  :host([type="success"]) .ico { color: var(--mfd-success-fg); }
  :host([type="warning"]) .ico { color: var(--mfd-warning-fg); }
  :host([type="error"]) .ico { color: var(--mfd-error-fg); }
  .content { flex: 1; min-width: 0; }
  .action { display: flex; align-items: center; flex: none; margin-right: 6px; }
  .title { font-weight: 600; font-size: 14px; }
  .desc { font-size: 13px; color: var(--mfd-text-secondary); margin-top: 2px; }
  .close { cursor: pointer; opacity: .6; display: inline-flex; }
  .close:hover { opacity: 1; }
`
const INFO_ICONS = { info: 'info', success: 'checkCircle', warning: 'warning', error: 'error' }
export class MfdInfoBar extends MiraElement {
  static get observedAttributes() { return ['type', 'title', 'content', 'position'] }
  html() {
    const type = this.getAttribute('type') || 'info'
    return `<style>${baseStyles}${infoBarStyles}</style>
      <div class="bar" role="alert">
        <span class="ico">${icon(INFO_ICONS[type] || 'info', 18)}</span>
        <div class="content">
          <div class="title">${escapeHtml(this.getAttribute('title') || '')}</div>
          ${this.getAttribute('content') ? `<div class="desc">${escapeHtml(this.getAttribute('content'))}</div>` : '<slot></slot>'}
        </div>
        <slot name="action"></slot>
        <span class="close" data-close>${icon('close', 15)}</span>
      </div>`
  }
  bind() {
    this.$('[data-close]').addEventListener('click', () => this.close())
  }
  close() {
    this.setAttribute('closing', '')
    setTimeout(() => { this.remove(); this.emit('close', {}) }, 200)
  }
}
define('mfd-info-bar', MfdInfoBar)

MfdInfoBar.show = function (options = {}) {
  const position = options.position || 'top-right'
  const isBottom = position.startsWith('bottom')
  let host = document.getElementById('mfd-infobar-host')
  if (!host) {
    host = document.createElement('div')
    host.id = 'mfd-infobar-host'
    document.body.appendChild(host)
  }
  Object.assign(host.style, {
    position: 'fixed',
    zIndex: '3000',
    left: '0',
    right: '0',
    top: isBottom ? 'auto' : '24px',
    bottom: isBottom ? '24px' : 'auto',
    display: 'flex',
    flexDirection: isBottom ? 'column-reverse' : 'column',
    alignItems: position.endsWith('left') ? 'flex-start' : position.endsWith('center') ? 'center' : 'flex-end',
    padding: '0 24px',
    boxSizing: 'border-box',
    pointerEvents: 'none',
  })
  const el = document.createElement('mfd-info-bar')
  el.setAttribute('managed', '')
  Object.entries(options).forEach(([k, v]) => {
    if (v != null && k !== 'duration') el.setAttribute(k, String(v))
  })
  host.appendChild(el)
  if (options.duration !== 0) setTimeout(() => el.close?.(), options.duration || 4000)
  return el
}
;['info', 'success', 'warning', 'error'].forEach((type) => {
  MfdInfoBar[type] = (title, content, options = {}) => MfdInfoBar.show({ type, title, content, ...options })
})

/* ------------------------------------------------------------------- Message */
const messageStyles = /* css */ `
  :host { display: block; }
  .msg {
    display: inline-flex; align-items: center; gap: 8px; padding: 9px 16px; margin-bottom: 10px;
    border-radius: var(--mfd-radius-md); background: var(--mfd-flyout-bg);
    border: 1px solid var(--mfd-border); box-shadow: var(--mfd-shadow-flyout); font-size: 14px;
    animation: mfd-msg-in 200ms var(--mfd-ease-fast);
  }
  :host([closing]) .msg { animation: mfd-msg-out 200ms var(--mfd-ease-fast) forwards; }
  @keyframes mfd-msg-in { from { opacity: 0; transform: translateY(-12px) scale(.96); } }
  @keyframes mfd-msg-out { to { opacity: 0; transform: translateY(-12px) scale(.96); } }
  .ico { display: inline-flex; color: var(--mfd-accent); }
  :host([type="success"]) .ico { color: var(--mfd-success-fg); }
  :host([type="warning"]) .ico { color: var(--mfd-warning-fg); }
  :host([type="error"]) .ico { color: var(--mfd-error-fg); }
`
export class MfdMessage extends MiraElement {
  static get observedAttributes() { return ['type', 'content'] }
  html() {
    const type = this.getAttribute('type') || 'info'
    return `<style>${baseStyles}${messageStyles}</style>
      <div class="msg" role="status"><span class="ico">${icon(INFO_ICONS[type] || 'info', 17)}</span>
      <span>${escapeHtml(this.getAttribute('content') || '')}</span></div>`
  }
  close() {
    this.setAttribute('closing', '')
    setTimeout(() => this.remove(), 200)
  }
}
define('mfd-message', MfdMessage)

function messageHost() {
  let host = document.getElementById('mfd-message-host')
  if (!host) {
    host = document.createElement('div')
    host.id = 'mfd-message-host'
    Object.assign(host.style, {
      position: 'fixed', top: '24px', left: '0', right: '0', zIndex: '3000',
      display: 'flex', flexDirection: 'column', alignItems: 'center', pointerEvents: 'none',
    })
    document.body.appendChild(host)
  }
  return host
}
export const MiraMessage = {
  show(content, type = 'info', duration = 2600) {
    const el = document.createElement('mfd-message')
    el.setAttribute('type', type)
    el.setAttribute('content', content)
    messageHost().appendChild(el)
    setTimeout(() => el.close(), duration)
    return el
  },
  info: (c, d) => MiraMessage.show(c, 'info', d),
  success: (c, d) => MiraMessage.show(c, 'success', d),
  warning: (c, d) => MiraMessage.show(c, 'warning', d),
  error: (c, d) => MiraMessage.show(c, 'error', d),
}

/* ------------------------------------------------------------------- Dialog */
const dialogStyles = /* css */ `
  :host { display: block; }
  /* contained：把对话框约束在最近的定位容器内（窗口、面板），而不是整页 */
  :host([contained]) { position: absolute; inset: 0; z-index: 20; pointer-events: none; }
  :host([contained][open]) { pointer-events: auto; }
  .overlay {
    position: fixed; inset: 0; z-index: var(--mfd-z-dialog); display: none;
    align-items: center; justify-content: center; padding: 24px;
    background: var(--mfd-overlay); backdrop-filter: blur(6px);
    animation: mfd-mask-in 200ms ease-in;
  }
  :host([contained]) .overlay { position: absolute; z-index: 1; padding: 16px; }
  :host([open]) .overlay { display: flex; }
  @keyframes mfd-mask-in { from { opacity: 0; } }
  .dialog {
    width: min(var(--mfd-dialog-width, 420px), 100%); max-height: 90vh; overflow: auto;
    border-radius: 10px; background: var(--mfd-dialog-bg); border: 1px solid var(--mfd-border);
    box-shadow: var(--mfd-shadow-dialog); animation: mfd-dialog-in 200ms var(--mfd-ease-fast);
  }
  :host([contained]) .dialog { max-height: 100%; }
  @keyframes mfd-dialog-in { from { opacity: 0; transform: translateY(12px) scale(.97); } }
  .head { display: flex; align-items: center; padding: 18px 20px 6px; font-size: 20px; font-weight: 600; }
  .head .title { flex: 1; }
  .close { cursor: pointer; color: var(--mfd-text-secondary); display: inline-flex; }
  .body { padding: 8px 20px 18px; font-size: 14px; line-height: 1.6; }
  .foot { display: flex; justify-content: flex-end; gap: 8px; padding: 12px 16px;
          background: var(--mfd-dialog-button-bg); border-top: 1px solid var(--mfd-border);
          border-radius: 0 0 10px 10px; }
  .foot:empty { display: none; }
`
export class MfdDialog extends MiraElement {
  static get observedAttributes() { return ['open', 'title', 'width', 'mask-closable', 'show-close'] }
  html() {
    const width = this.getAttribute('width')
    if (width) this.style.setProperty('--mfd-dialog-width', width)
    return `<style>${baseStyles}${dialogStyles}</style>
      <div class="overlay" part="overlay">
        <div class="dialog" role="dialog" aria-modal="true">
          ${this.getAttribute('title') || this.getAttribute('show-close') !== 'false' ? `
          <div class="head"><span class="title">${escapeHtml(this.getAttribute('title') || '')}</span>
            <span class="close" data-close>${icon('close', 17)}</span></div>` : ''}
          <div class="body"><slot></slot></div>
          <div class="foot"><slot name="footer"></slot></div>
        </div>
      </div>`
  }
  bind() {
    this.$('.overlay')?.addEventListener('click', (e) => {
      if (e.target === this.$('.overlay') && this.getAttribute('mask-closable') !== 'false') {
        this.close()
      }
    })
    this.$('[data-close]')?.addEventListener('click', () => this.close())
    this._keyHandler = (e) => { if (e.key === 'Escape' && this.has('open')) this.close() }
    document.addEventListener('keydown', this._keyHandler)
    const dlg = this.$('.dialog')
    if (dlg) {
      this._autoScrollbar?.detach()
      this._autoScrollbar = attachAutoScrollbar(dlg, this.$('.overlay'), { vertical: true, horizontal: false })
    }
  }
  get open() { return this.has('open') }
  set open(value) { value ? this.setAttribute('open', '') : this.removeAttribute('open') }
  show() { this.open = true; this.emit('open', {}) }
  hide() { this.open = false; this.emit('close', {}) }
  close() { this.hide() }
  disconnectedCallback() {
    super.disconnectedCallback()
    if (this._keyHandler) document.removeEventListener('keydown', this._keyHandler)
    this._autoScrollbar?.detach()
    this._autoScrollbar = null
  }
}
define('mfd-dialog', MfdDialog)

/* --------------------------------------------------------------- Message box */
export const MiraMessageBox = {
  _create(options) {
    return new Promise((resolve) => {
      const dialog = document.createElement('mfd-dialog')
      dialog.setAttribute('title', options.title || '提示')
      dialog.setAttribute('width', options.width || '380px')
      dialog.setAttribute('show-close', '')
      const body = document.createElement('div')
      body.textContent = options.message || ''
      body.style.cssText = 'min-height:48px;'
      dialog.appendChild(body)
      const footer = document.createElement('div')
      footer.setAttribute('slot', 'footer')
      footer.style.cssText = 'display:flex;gap:8px;'
      const mk = (text, primary, value) => {
        const b = document.createElement('mfd-button')
        b.setAttribute('variant', primary ? 'primary' : 'default')
        b.textContent = text
        b.addEventListener('click', () => { dialog.close(); dialog.remove(); resolve(value) })
        return b
      }
      const cancel = mk(options.cancelText || '取消', false, false)
      const ok = mk(options.confirmText || '确定', true, true)
      if (options.showCancel !== false) footer.appendChild(cancel)
      footer.appendChild(ok)
      dialog.appendChild(footer)
      document.body.appendChild(dialog)
      requestAnimationFrame(() => dialog.setAttribute('open', ''))
    })
  },
  alert(message, title = '提示', options = {}) {
    return this._create({ message, title, showCancel: false, confirmText: options.confirmText || '知道了', ...options })
  },
  confirm(message, title = '确认', options = {}) {
    return this._create({ message, title, ...options })
  },
}

/* ------------------------------------------------------------------- Drawer */
const drawerStyles = /* css */ `
  :host { display: block; }
  .overlay { position: fixed; inset: 0; z-index: var(--mfd-z-dialog); background: var(--mfd-overlay);
             display: none; animation: mfd-mask-in 200ms ease-in; }
  :host([open]:not([open="false"])) .overlay { display: block; }
  .drawer {
    position: fixed; z-index: calc(var(--mfd-z-dialog) + 1); background: var(--mfd-flyout-bg);
    box-shadow: 0 8px 10px -5px rgba(0,0,0,.2), 0 16px 24px 2px rgba(0,0,0,.14), 0 6px 30px 5px rgba(0,0,0,.12);
    display: flex; flex-direction: column; overflow: hidden;
    transition: transform 300ms ease;
  }
  :host([data-dir="left"]) .drawer {
    top: 0; bottom: 0; left: 0; width: min(var(--mfd-drawer-size, 30%), 90vw);
    border-right: 1px solid var(--mfd-border); transform: translateX(-100%);
  }
  :host([data-dir="top"]) .drawer {
    top: 0; left: 0; right: 0; height: min(var(--mfd-drawer-size, 30%), 90vh);
    border-bottom: 1px solid var(--mfd-border); transform: translateY(-100%);
  }
  :host([data-dir="bottom"]) .drawer {
    bottom: 0; left: 0; right: 0; height: min(var(--mfd-drawer-size, 30%), 90vh);
    border-top: 1px solid var(--mfd-border); transform: translateY(100%);
  }
  :host([data-dir="right"]) .drawer {
    top: 0; bottom: 0; right: 0; width: min(var(--mfd-drawer-size, 30%), 90vw);
    border-left: 1px solid var(--mfd-border); transform: translateX(100%);
  }
  :host([open]:not([open="false"])) .drawer { transform: none; }
  :host([modal="false"]) .overlay { display: none !important; }
  .head { display: flex; align-items: center; gap: 12px; padding: 20px 20px 0; color: var(--mfd-text-secondary); }
  .head .title { flex: 1; font-size: 16px; font-weight: 600; }
  .body { flex: 1; overflow: auto; padding: 16px 20px; }
  .foot { padding: 12px 20px 20px; border-top: 1px solid var(--mfd-border); }
  .foot:empty { display: none; }
  .close { display: inline-flex; cursor: pointer; color: var(--mfd-text-secondary); }
  .close:hover { color: var(--mfd-text); }
`
export class MfdDrawer extends MiraElement {
  static get observedAttributes() {
    return ['open', 'title', 'placement', 'direction', 'size', 'with-header', 'modal',
      'close-on-click-modal', 'close-on-press-escape', 'show-close', 'custom-class']
  }

  get open() { return this.has('open') }
  set open(value) { value ? this.setAttribute('open', '') : this.removeAttribute('open') }
  get value() { return this.open }
  set value(v) { this.open = !!v }

  html() {
    const directionMap = {
      rtl: 'right', ltr: 'left', ttb: 'bottom', btt: 'top',
      left: 'left', right: 'right', top: 'top', bottom: 'bottom',
    }
    const dir = directionMap[this.getAttribute('direction')] || this.getAttribute('placement') || 'right'
    this.setAttribute('data-dir', dir)
    const size = this.getAttribute('size')
    if (size) this.style.setProperty('--mfd-drawer-size', size)
    const withHeader = this.getAttribute('with-header') !== 'false'
    const showClose = this.getAttribute('show-close') !== 'false'
    const customClass = this.getAttribute('custom-class') || ''
    return `<style>${baseStyles}${drawerStyles}</style>
      <div class="overlay" data-mask></div>
      <aside class="drawer ${customClass}" role="dialog" aria-modal="true">
        ${withHeader ? `<div class="head"><span class="title"><slot name="title">${escapeHtml(this.getAttribute('title') || '')}</slot></span>
          ${showClose ? '<span class="close" data-close aria-label="关闭">' + icon('close', 16) + '</span>' : ''}</div>` : ''}
        <div class="body"><slot></slot></div>
        <div class="foot"><slot name="footer"></slot></div>
      </aside>`
  }

  sync(name) {
    if (name === 'open') {
      this.emit(this.open ? 'open' : 'close', {})
      this.emit('input', { value: this.open })
      this.emit('update:modelValue', { value: this.open })
    }
  }

  close() {
    const done = () => { this.open = false }
    if (typeof this.beforeClose === 'function') this.beforeClose(done)
    else done()
  }

  bind() {
    this.$('[data-mask]')?.addEventListener('click', () => {
      if (this.getAttribute('close-on-click-modal') !== 'false') this.close()
    })
    this.$('[data-close]')?.addEventListener('click', () => this.close())
    this._keyHandler = (e) => {
      if (e.key === 'Escape' && this.open && this.getAttribute('close-on-press-escape') !== 'false') this.close()
    }
    document.addEventListener('keydown', this._keyHandler)
    const body = this.$('.body')
    if (body) {
      this._autoScrollbar?.detach()
      this._autoScrollbar = attachAutoScrollbar(body, this.$('.drawer'), { vertical: true, horizontal: false })
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback()
    if (this._keyHandler) document.removeEventListener('keydown', this._keyHandler)
    this._autoScrollbar?.detach()
    this._autoScrollbar = null
  }
}
define('mfd-drawer', MfdDrawer)

/* -------------------------------------------------------------- Teaching tip */
const teachingTipStyles = /* css */ `
  :host { display: inline-flex; position: relative; }
  .tip {
    position: fixed; z-index: var(--mfd-z-popover); width: 260px; padding: 20px 14px 14px 20px;
    background: var(--mfd-flyout-bg); border: 1px solid rgba(0,0,0,0.06);
    border-radius: 8px; box-shadow: 0 8px 35px var(--mfd-shadow-color); display: none;
  }
  .tip.show { display: block; animation: mfd-teach-in 167ms cubic-bezier(0.1, 0.9, 0.2, 1); }
  @keyframes mfd-teach-in { from { opacity: 0; } }
  .title { font-size: 14px; font-weight: 600; margin-bottom: 4px; }
  .content { font-size: 14px; color: var(--mfd-text); line-height: 1.5; }
  .close { position: absolute; top: 6px; right: 6px; width: 32px; height: 32px;
           display: inline-flex; align-items: center; justify-content: center;
           color: var(--mfd-text-secondary); cursor: pointer; border-radius: 4px; }
  .close:hover { background: var(--mfd-hover-color); }
`
export class MfdTeachingTip extends MiraElement {
  static get observedAttributes() { return ['title', 'content', 'placement', 'visible', 'closable'] }
  html() {
    const closable = !this.has('closable') || this.getAttribute('closable') !== 'false'
    return `<style>${baseStyles}${teachingTipStyles}${arrowStyles}</style>
      <span class="anchor" part="anchor"><slot></slot></span>
      <div class="tip ${this.has('visible') ? 'show' : ''}" role="note">
        ${closable ? `<span class="close" data-close>${icon('close', 12)}</span>` : ''}
        <div class="title">${escapeHtml(this.getAttribute('title') || '')}</div>
        <div class="content">${escapeHtml(this.getAttribute('content') || '')}<slot name="content"></slot></div>
        <span class="arrow"></span>
      </div>`
  }
  get visible() { return this.has('visible') }
  set visible(v) { v ? this.setAttribute('visible', '') : this.removeAttribute('visible') }

  bind() {
    if (this._outside) { this._outside(); this._outside = null }
    if (this._reposition) {
      window.removeEventListener('scroll', this._reposition, true)
      window.removeEventListener('resize', this._reposition)
      this._reposition = null
    }
    const anchor = this.$('.anchor')
    const tip = this.$('.tip')
    const arrow = tip.querySelector('.arrow')
    const position = () => {
      applyPopoverPosition(anchor, tip, { placement: this.getAttribute('placement') || 'top', gap: 14 })
      placeArrow(anchor, tip, arrow, { size: 14, edge: 16 })
    }
    anchor.addEventListener('click', () => {
      this.has('visible') ? this.close() : this.show()
    })
    this.$('[data-close]')?.addEventListener('click', (e) => { e.stopPropagation(); this.close() })
    const sync = () => {
      if (tip.classList.contains('show') !== this.has('visible')) {
        tip.classList.toggle('show', this.has('visible'))
      }
      if (this.has('visible')) {
        requestAnimationFrame(position)
        if (!this._reposition) {
          this._reposition = () => position()
          window.addEventListener('scroll', this._reposition, true)
          window.addEventListener('resize', this._reposition)
        }
        if (!this._outside) {
          this._outside = onClickOutside(this, () => this.close(), { ignore: [tip] })
        }
      } else {
        if (this._reposition) {
          window.removeEventListener('scroll', this._reposition, true)
          window.removeEventListener('resize', this._reposition)
          this._reposition = null
        }
        if (this._outside) { this._outside(); this._outside = null }
      }
    }
    this._syncTip = sync
    sync()
  }
  sync() { /* 属性变化由 update() 重渲染后 bind() 处理 */ }
  close() {
    this.removeAttribute('visible')
    this.emit('close', {})
    this.emit('update:modelValue', { value: false })
  }
  show() {
    this.setAttribute('visible', '')
    this.emit('open', {})
    this.emit('update:modelValue', { value: true })
  }
  disconnectedCallback() {
    super.disconnectedCallback()
    if (this._outside) { this._outside(); this._outside = null }
    if (this._reposition) {
      window.removeEventListener('scroll', this._reposition, true)
      window.removeEventListener('resize', this._reposition)
      this._reposition = null
    }
  }
}
define('mfd-teaching-tip', MfdTeachingTip)

/* -------------------------------------------------------------- State tooltip */
export class MfdStateTooltip extends MiraElement {
  static get observedAttributes() { return ['state', 'text', 'content'] }
  html() {
    const state = this.getAttribute('state') || 'loading'
    const ico = state === 'success' ? icon('checkCircle', 18) : state === 'error' ? icon('error', 18) : '<span class="spin"></span>'
    return `<style>${baseStyles}
      :host { display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px;
              background: var(--mfd-flyout-bg); border: 1px solid var(--mfd-border);
              border-radius: var(--mfd-radius-md); box-shadow: var(--mfd-shadow-flyout); font-size: 14px; }
      :host([state="success"]) { color: var(--mfd-success-fg); }
      :host([state="error"]) { color: var(--mfd-error-fg); }
      .spin { width: 16px; height: 16px; border: 2px solid var(--mfd-surface-active); border-top-color: var(--mfd-accent);
              border-radius: 50%; display: inline-block; animation: mfd-state-spin .8s linear infinite; }
      @keyframes mfd-state-spin { to { transform: rotate(360deg); } }
    </style>${ico}<span>${escapeHtml(this.getAttribute('text') || this.textContent || '')}</span><slot></slot>`
  }
}
define('mfd-state-tooltip', MfdStateTooltip)
