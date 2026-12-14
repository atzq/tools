/**
 * 高级组件：日历 / 日期时间选择 / 颜色选择 / 亚克力 / 设置卡片 / 标题栏
 */
import { MiraElement, define, baseStyles } from '../core/base.js'
import { icon } from '../core/icons.js'
import {
  escapeHtml, clamp, applyPopoverPosition, onClickOutside, hexToRgba,
  hsvToRgb, parseColor, formatColor, checkerboard, watchPopoverScroll,
} from '../core/utils.js'
import { PRESET_COLORS } from '../core/theme.js'

const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六']
const pad = (n) => String(n).padStart(2, '0')
const formatDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
const sameDay = (a, b) => a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()

function parseDate(value) {
  if (!value) return null
  const [y, m, d] = String(value).split('-').map(Number)
  if (!y || !m || !d) return null
  return new Date(y, m - 1, d)
}

/* ------------------------------------------------------------------ Calendar */
const calendarStyles = /* css */ `
  :host { display: inline-block; }
  .cal { width: 280px; padding: 12px; background: var(--mfd-flyout-bg);
         border: 1px solid var(--mfd-border); border-radius: var(--mfd-radius-lg);
         box-shadow: var(--mfd-shadow-flyout); }
  .head { display: flex; align-items: center; margin-bottom: 10px; }
  .head .title { flex: 1; font-weight: 600; font-size: 14px; }
  .nav { width: 28px; height: 28px; display: inline-flex; align-items: center; justify-content: center;
         border-radius: var(--mfd-radius-sm); cursor: pointer; color: var(--mfd-text-secondary); }
  .nav:hover { background: var(--mfd-hover-color); }
  .grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; }
  .wd { text-align: center; font-size: 12px; color: var(--mfd-text-tertiary); padding: 4px 0; }
  .day { position: relative; height: 34px; display: flex; align-items: center; justify-content: center;
         border-radius: var(--mfd-radius-sm); cursor: pointer; font-size: 13px; }
  .day:hover { background: var(--mfd-hover-color); }
  .day.other { color: var(--mfd-text-tertiary); }
  .day.today::after { content: ''; position: absolute; bottom: 3px; width: 4px; height: 4px; border-radius: 50%; background: var(--mfd-accent); }
  .day.selected { background: var(--mfd-accent); color: #fff; font-weight: 600; }
  .day.selected.today::after { background: #fff; }
`
export class MfdCalendar extends MiraElement {
  static get observedAttributes() { return ['value', 'month'] }
  html() {
    const selected = parseDate(this.getAttribute('value'))
    const monthAttr = this.getAttribute('month')
    const view = monthAttr ? parseDate(`${monthAttr}-01`) : (selected || new Date())
    const year = view.getFullYear()
    const month = view.getMonth()
    const first = new Date(year, month, 1)
    const start = new Date(year, month, 1 - first.getDay())
    const today = new Date()
    let cells = ''
    for (let i = 0; i < 42; i++) {
      const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i)
      const cls = [
        'day',
        d.getMonth() !== month ? 'other' : '',
        sameDay(d, today) ? 'today' : '',
        sameDay(d, selected) ? 'selected' : '',
      ].filter(Boolean).join(' ')
      cells += `<div class="${cls}" data-date="${formatDate(d)}">${d.getDate()}</div>`
    }
    return `<style>${baseStyles}${calendarStyles}</style>
      <div class="cal" role="grid">
        <div class="head">
          <span class="nav" data-prev>${icon('chevronLeft', 15)}</span>
          <span class="title">${year} 年 ${month + 1} 月</span>
          <span class="nav" data-next>${icon('chevronRight', 15)}</span>
        </div>
        <div class="grid">${WEEKDAYS.map((w) => `<div class="wd">${w}</div>`).join('')}${cells}</div>
      </div>`
  }
  bind() {
    const shift = (delta) => {
      const base = parseDate(this.getAttribute('month') + '-01') || parseDate(this.getAttribute('value')) || new Date()
      const d = new Date(base.getFullYear(), base.getMonth() + delta, 1)
      this.setAttribute('month', `${d.getFullYear()}-${pad(d.getMonth() + 1)}`)
    }
    this.$('[data-prev]').addEventListener('click', () => shift(-1))
    this.$('[data-next]').addEventListener('click', () => shift(1))
    this.$$('.day').forEach((cell) => cell.addEventListener('click', () => {
      this.value = cell.dataset.date
      this.emit('change', { value: this.value })
    }))
  }
  get value() { return this.getAttribute('value') || '' }
  set value(v) { this.setAttribute('value', String(v)) }
}
define('mfd-calendar', MfdCalendar)

/* ---------------------------------------------------------------- Date picker */
const pickerControl = /* css */ `
  :host { display: inline-flex; width: 180px; }
  .root { position: relative; width: 100%; }
  .control {
    display: flex; align-items: center; gap: 8px; width: 100%; height: 32px; padding: 0 10px;
    background: var(--mfd-surface); border: 1px solid var(--mfd-border);
    border-bottom-color: var(--mfd-border-strong); border-radius: var(--mfd-radius); cursor: pointer;
  }
  .control:hover { background: var(--mfd-surface-hover); }
  .ico { display: inline-flex; align-items: center; justify-content: center; flex: none; }
  .ico svg { display: block; }
  .control .val { flex: 1; }
  .control .val.placeholder { color: var(--mfd-text-tertiary); }
  .clear { display: inline-flex; align-items: center; justify-content: center; flex: none; }
  .clear svg { display: block; }
  .pop { position: fixed; z-index: var(--mfd-z-popover); }
  .pop[hidden] { display: none; }
`
export class MfdDatePicker extends MiraElement {
  static get observedAttributes() { return ['value', 'placeholder', 'disabled'] }
  html() {
    const val = this.getAttribute('value') || ''
    return `<style>${baseStyles}${pickerControl}</style>
      <div class="root">
        <div class="control" role="button" tabindex="0">
          <span class="ico">${icon('calendar', 15)}</span>
          <span class="val ${val ? '' : 'placeholder'}">${escapeHtml(val || this.getAttribute('placeholder') || '选择日期')}</span>
          ${val ? `<span class="clear" data-clear>${icon('close', 12)}</span>` : ''}
        </div>
        <div class="pop" hidden><mfd-calendar value="${escapeHtml(val)}"></mfd-calendar></div>
      </div>`
  }
  bind() {
    this._detachFollow?.(); this._detachFollow = null
    const control = this.$('.control')
    const pop = this.$('.pop')
    const cal = this.$('mfd-calendar')
    const place = () => { if (!pop.hidden) applyPopoverPosition(control, pop, { placement: 'bottom-start' }) }
    const close = () => {
      pop.hidden = true
      this._detachFollow?.(); this._detachFollow = null
      if (typeof this._outside === 'function') { this._outside(); this._outside = null }
    }
    control.addEventListener('click', (e) => {
      if (e.target.closest('[data-clear]')) {
        this.value = ''
        this.emit('change', { value: '' })
        return
      }
      if (this.has('disabled') || !pop.hidden) return close()
      pop.hidden = false
      requestAnimationFrame(place)
      this._detachFollow?.(); this._detachFollow = watchPopoverScroll(place)
      this._outside = onClickOutside(this, close, { ignore: [pop] })
    })
    cal.addEventListener('change', (e) => {
      this.value = e.detail.value
      this.emit('change', { value: this.value })
      close()
    })
  }
  get value() { return this.getAttribute('value') || '' }
  set value(v) { this.setAttribute('value', String(v ?? '')) }
  unbind() {
    this._detachFollow?.(); this._detachFollow = null
    super.unbind?.()
  }
}
define('mfd-date-picker', MfdDatePicker)

/* ---------------------------------------------------------------- Time picker */
const timeStyles = /* css */ `
  :host { display: inline-flex; width: 140px; }
  .root { position: relative; width: 100%; }
  .control { display: flex; align-items: center; gap: 8px; height: 32px; padding: 0 10px; cursor: pointer;
             background: var(--mfd-surface); border: 1px solid var(--mfd-border);
             border-bottom-color: var(--mfd-border-strong); border-radius: var(--mfd-radius); }
  .control:hover { background: var(--mfd-surface-hover); }
  .ico { display: inline-flex; align-items: center; justify-content: center; flex: none; }
  .ico svg { display: block; }
  .val { flex: 1; }
  .pop { position: fixed; z-index: var(--mfd-z-popover); display: flex; gap: 2px; padding: 8px;
         background: var(--mfd-flyout-bg); border: 1px solid var(--mfd-border); border-radius: var(--mfd-radius-lg);
         box-shadow: var(--mfd-shadow-flyout); }
  .pop[hidden] { display: none; }
  .col { position: relative; width: 44px; height: 170px; overflow-y: auto; scrollbar-width: none; text-align: center; }
  .col::-webkit-scrollbar { display: none; }
  .col .pad { height: 68px; }
  .cell { height: 34px; line-height: 34px; border-radius: var(--mfd-radius-sm); cursor: pointer; font-size: 13px; }
  .cell:hover { background: var(--mfd-hover-color); }
  .cell.active { background: var(--mfd-accent); color: #fff; font-weight: 600; }
  .sep { line-height: 170px; color: var(--mfd-text-tertiary); }
`
export class MfdTimePicker extends MiraElement {
  static get observedAttributes() { return ['value', 'seconds'] }
  html() {
    const [h = '00', m = '00', s = '00'] = String(this.getAttribute('value') || '00:00:00').split(':')
    const col = (max, active, key) => {
      const cells = Array.from({ length: max }, (_, i) => {
        const v = pad(i)
        return `<div class="cell ${v === active ? 'active' : ''}" data-key="${key}" data-value="${v}">${v}</div>`
      }).join('')
      return `<div class="col" data-col="${key}"><div class="pad"></div>${cells}<div class="pad"></div></div>`
    }
    return `<style>${baseStyles}${timeStyles}</style>
      <div class="root">
        <div class="control" role="button" tabindex="0"><span class="ico">${icon('clock', 15)}</span><span class="val">${escapeHtml(String(this.getAttribute('value') || '00:00:00'))}</span></div>
        <div class="pop" hidden>
          ${col(24, h, 'h')}<span class="sep">:</span>${col(60, m, 'm')}
          ${this.has('seconds') ? `<span class="sep">:</span>${col(60, s, 's')}` : ''}
        </div>
      </div>`
  }
  bind() {
    this._detachFollow?.(); this._detachFollow = null
    const control = this.$('.control')
    const pop = this.$('.pop')
    const place = () => { if (!pop.hidden) applyPopoverPosition(control, pop, { placement: 'bottom-start' }) }
    const close = () => {
      pop.hidden = true
      this._detachFollow?.(); this._detachFollow = null
      if (typeof this._outside === 'function') { this._outside(); this._outside = null }
    }
    control.addEventListener('click', () => {
      if (!pop.hidden) return close()
      pop.hidden = false
      requestAnimationFrame(() => {
        place()
        // 视口高 170 = 5 × 34，选中项落在第 3 行正中：scrollTop = active.offsetTop - 2 × 34
        this.$$('.col').forEach((c) => {
          const active = c.querySelector('.cell.active')
          if (active) c.scrollTop = active.offsetTop - 68
        })
      })
      this._detachFollow?.(); this._detachFollow = watchPopoverScroll(place)
      this._outside = onClickOutside(this, close, { ignore: [pop] })
    })
    this.$$('.cell').forEach((cell) => cell.addEventListener('click', () => {
      const parts = String(this.value || '00:00:00').split(':')
      const map = { h: 0, m: 1, s: 2 }
      parts[map[cell.dataset.key]] = cell.dataset.value
      this.value = parts.slice(0, this.has('seconds') ? 3 : 2).join(':')
      this.emit('change', { value: this.value })
    }))
  }
  get value() { return this.getAttribute('value') || '00:00:00' }
  set value(v) { this.setAttribute('value', String(v)) }
  unbind() {
    this._detachFollow?.(); this._detachFollow = null
    super.unbind?.()
  }
}
define('mfd-time-picker', MfdTimePicker)

/* ---------------------------------------------------------------- Color picker */
const colorStyles = /* css */ `
  :host { display: inline-flex; }
  .swatch { width: 32px; height: 32px; border-radius: 4px; cursor: pointer; position: relative;
            border: 1px solid var(--mfd-border-strong); overflow: hidden;
            background: ${checkerboard}; }
  .swatch .fill { position: absolute; inset: 0; background: var(--mfd-accent); }
  :host([size="medium"]) .swatch { width: 36px; height: 36px; }
  :host([size="small"]) .swatch { width: 28px; height: 28px; }
  :host([size="mini"]) .swatch { width: 24px; height: 24px; }
  :host([disabled]) .swatch { opacity: .5; cursor: not-allowed; }
  .pop { position: fixed; z-index: var(--mfd-z-popover); width: 300px; padding: 10px;
         background: var(--mfd-flyout-bg); border: 1px solid var(--mfd-border);
         border-radius: 8px; box-shadow: 0 8px 35px var(--mfd-shadow-color); }
  .pop[hidden] { display: none; }
  .picker { display: flex; gap: 12px; height: 180px; }
  .sv { position: relative; flex: 1; height: 180px; border-radius: 3px; overflow: hidden; cursor: crosshair;
        background: hsl(180, 100%, 50%); touch-action: none; }
  .sv::before { content: ''; position: absolute; inset: 0; background: linear-gradient(to right, #fff, rgba(255,255,255,0)); }
  .sv::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to top, #000, rgba(0,0,0,0)); }
  .sv .cursor { position: absolute; width: 8px; height: 8px; border: 2px solid #fff; border-radius: 50%;
                box-shadow: 0 0 0 1px rgba(0,0,0,.4); transform: translate(-50%,-50%); pointer-events: none; z-index: 2; }
  .hue { position: relative; width: 12px; height: 180px; border-radius: 6px; cursor: pointer; touch-action: none;
         background: linear-gradient(to bottom, #f00 0%, #ff0 17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00 100%); }
  .hue .cursor { position: absolute; left: -2px; width: 16px; height: 4px; border-radius: 2px; background: #fff;
                 border: 1px solid rgba(0,0,0,.3); box-shadow: 0 0 2px rgba(0,0,0,.4); transform: translateY(-50%); pointer-events: none; }
  .alpha { position: relative; height: 12px; margin-top: 12px; border-radius: 6px; cursor: pointer; touch-action: none;
           background: ${checkerboard}; }
  .alpha .bar { position: absolute; inset: 0; border-radius: 6px; }
  .alpha .cursor { position: absolute; top: 50%; width: 12px; height: 16px; border: 2px solid #fff; border-radius: 50%;
                   box-shadow: 0 0 0 1px rgba(0,0,0,.3); transform: translate(-50%,-50%); pointer-events: none; }
  .predefine { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
  .chip { position: relative; width: 20px; height: 20px; border-radius: 4px; cursor: pointer; overflow: hidden;
          border: 1px solid var(--mfd-border); background: ${checkerboard}; }
  .chip .fill { position: absolute; inset: 0; }
  .chip.selected { box-shadow: 0 0 0 2px var(--mfd-accent); }
  .footer { display: flex; align-items: center; gap: 6px; margin-top: 12px; }
  .footer input { flex: 1; min-width: 0; height: 26px; padding: 0 6px; font-size: 12px;
                  color: var(--mfd-text); background: var(--mfd-surface); border: 1px solid var(--mfd-border); border-radius: 3px; }
  .footer button { height: 26px; padding: 0 10px; font-size: 12px; cursor: pointer; color: var(--mfd-text);
                   background: var(--mfd-surface); border: 1px solid var(--mfd-border); border-radius: 3px; }
  .footer button.primary { color: #fff; background: var(--mfd-accent); border-color: var(--mfd-accent); }
  .footer button:hover { filter: brightness(.96); }
`
export class MfdColorPicker extends MiraElement {
  static get observedAttributes() { return ['value', 'show-alpha', 'color-format', 'size'] }
  constructor() {
    super()
    this._hsv = { h: 180, s: 1, v: 1, a: 1 }
    this._predefine = []
  }
  get value() { return this.getAttribute('value') || '' }
  set value(v) { v ? this.setAttribute('value', String(v)) : this.removeAttribute('value') }
  get predefine() { return this._predefine }
  set predefine(v) { this._predefine = Array.isArray(v) ? v : []; if (this._rendered) this.render() }

  html() {
    const value = this.value || '#009faa'
    this._hsv = parseColor(value)
    const showAlpha = this.has('show-alpha')
    const format = this.getAttribute('color-format') || (showAlpha ? 'rgb' : 'hex')
    const hsv = this._hsv
    const rgb = hsvToRgb(hsv.h, hsv.s, hsv.v)
    const hex = formatColor(hsv, 'hex')
    const predefine = this._predefine.length ? this._predefine : PRESET_COLORS
    return `<style>${baseStyles}${colorStyles}</style>
      <div class="swatch" data-trigger role="button" tabindex="0"><span class="fill" style="background:${escapeHtml(value)}"></span></div>
      <div class="pop" hidden>
        <div class="picker">
          <div class="sv" data-sv style="background:hsl(${hsv.h},100%,50%)"><span class="cursor" style="left:${hsv.s*100}%;top:${(1-hsv.v)*100}%"></span></div>
          <div class="hue" data-hue><span class="cursor" style="top:${(1-hsv.h/360)*100}%"></span></div>
        </div>
        ${showAlpha ? `<div class="alpha" data-alpha><div class="bar" style="background:linear-gradient(to right,rgba(${rgb.r},${rgb.g},${rgb.b},0),rgba(${rgb.r},${rgb.g},${rgb.b},1))"></div><span class="cursor" style="left:${hsv.a*100}%"></span></div>` : ''}
        <div class="predefine">${predefine.map((c) => {
          const ok = parseColor(c)
          const crgb = hsvToRgb(ok.h, ok.s, ok.v)
          const sel = formatColor(ok, format).toLowerCase() === formatColor(hsv, format).toLowerCase()
          return `<div class="chip ${sel ? 'selected' : ''}" data-color="${escapeHtml(c)}" title="${escapeHtml(c)}"><span class="fill" style="background:rgba(${crgb.r},${crgb.g},${crgb.b},${ok.a})"></span></div>`
        }).join('')}</div>
        <div class="footer">
          <input data-input value="${escapeHtml(formatColor(hsv, format))}" aria-label="颜色值" />
          <button data-clear>清空</button>
          <button class="primary" data-confirm>确定</button>
        </div>
      </div>`
  }
  sync(name) { if (name !== 'value') this._needRender = true }
  update() {
    if (!this._connected || !this._rendered) return
    if (this._needRender) { this._needRender = false; this.render(); return }
    if (!this.value) return
    const fill = this.$('.swatch .fill')
    if (fill) fill.style.background = this.value
  }
  bind() {
    this._detachFollow?.(); this._detachFollow = null
    if (typeof this._outside === 'function') { this._outside(); this._outside = null }
    const swatch = this.$('.swatch')
    const pop = this.$('.pop')
    const hsv = this._hsv
    const format = this.getAttribute('color-format') || (this.has('show-alpha') ? 'rgb' : 'hex')
    const place = () => { if (!pop.hidden) applyPopoverPosition(swatch, pop, { placement: 'bottom-start', gap: 6 }) }
    const close = () => {
      pop.hidden = true
      this._detachFollow?.(); this._detachFollow = null
      if (typeof this._outside === 'function') { this._outside(); this._outside = null }
    }
    const refresh = () => {
      const rgb = hsvToRgb(hsv.h, hsv.s, hsv.v)
      const sv = this.$('[data-sv]')
      const svCursor = sv?.querySelector('.cursor')
      if (sv) sv.style.background = `hsl(${hsv.h},100%,50%)`
      if (svCursor) { svCursor.style.left = `${hsv.s*100}%`; svCursor.style.top = `${(1-hsv.v)*100}%` }
      const hueCursor = this.$('[data-hue] .cursor')
      if (hueCursor) hueCursor.style.top = `${(1-hsv.h/360)*100}%`
      const alphaCursor = this.$('[data-alpha] .cursor')
      const alphaBar = this.$('[data-alpha] .bar')
      if (alphaCursor) alphaCursor.style.left = `${hsv.a*100}%`
      if (alphaBar) alphaBar.style.background = `linear-gradient(to right,rgba(${rgb.r},${rgb.g},${rgb.b},0),rgba(${rgb.r},${rgb.g},${rgb.b},1))`
      const input = this.$('[data-input]')
      if (input) input.value = formatColor(hsv, format)
      const preview = this.$('.swatch .fill')
      if (preview) preview.style.background = formatColor(hsv, 'rgba')
      this.$$('.chip').forEach((chip) => {
        const c = parseColor(chip.dataset.color)
        chip.classList.toggle('selected', formatColor(c, format).toLowerCase() === formatColor(hsv, format).toLowerCase())
      })
      this.emit('active-change', { value: formatColor(hsv, format) })
    }
    const drag = (el, fn) => {
      const move = (e) => { fn(e); refresh() }
      el.addEventListener('pointerdown', (e) => {
        if (this.has('disabled')) return
        el.setPointerCapture(e.pointerId)
        move(e)
        const up = () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up) }
        el.addEventListener('pointermove', move)
        el.addEventListener('pointerup', up)
      })
    }
    const sv = this.$('[data-sv]')
    if (sv) drag(sv, (e) => {
      const r = sv.getBoundingClientRect()
      hsv.s = clamp((e.clientX - r.left) / r.width, 0, 1)
      hsv.v = 1 - clamp((e.clientY - r.top) / r.height, 0, 1)
    })
    const hue = this.$('[data-hue]')
    if (hue) drag(hue, (e) => {
      const r = hue.getBoundingClientRect()
      hsv.h = clamp((e.clientY - r.top) / r.height, 0, 1) * 360
    })
    const alpha = this.$('[data-alpha]')
    if (alpha) drag(alpha, (e) => {
      const r = alpha.getBoundingClientRect()
      hsv.a = clamp((e.clientX - r.left) / r.width, 0, 1)
    })
    const commit = () => {
      const value = formatColor(hsv, format)
      const input = this.$('[data-input]')
      if (input && input.value.trim()) {
        const parsed = parseColor(input.value.trim())
        Object.assign(hsv, parsed)
      }
      this.value = formatColor(hsv, format)
      this.emit('change', { value: this.value })
      this.emit('update:modelValue', { value: this.value })
      close()
    }
    swatch.addEventListener('click', () => {
      if (this.has('disabled')) return
      if (!pop.hidden) return close()
      Object.assign(hsv, parseColor(this.value || '#009faa'))
      pop.hidden = false
      requestAnimationFrame(() => { place(); refresh() })
      this._detachFollow?.(); this._detachFollow = watchPopoverScroll(place)
      this._outside = onClickOutside(this, close, { ignore: [pop] })
    })
    this.$$('.chip').forEach((chip) => chip.addEventListener('click', () => {
      Object.assign(hsv, parseColor(chip.dataset.color))
      refresh()
    }))
    this.$('[data-clear]')?.addEventListener('click', () => {
      this.value = ''
      this.emit('change', { value: '' })
      this.emit('update:modelValue', { value: '' })
      close()
    })
    this.$('[data-confirm]')?.addEventListener('click', commit)
    this.$('[data-input]')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') commit() })
  }
  disconnectedCallback() {
    super.disconnectedCallback()
    this._detachFollow?.(); this._detachFollow = null
    if (typeof this._outside === 'function') { this._outside(); this._outside = null }
  }
}
define('mfd-color-picker', MfdColorPicker)

/* -------------------------------------------------------------------- Acrylic */
export class MfdAcrylic extends MiraElement {
  static get observedAttributes() { return ['tint', 'blur', 'radius'] }
  html() {
    const tint = this.getAttribute('tint') || 'auto'
    const blur = this.getAttribute('blur') || '30px'
    const radius = this.getAttribute('radius') || '8px'
    const rootBg = getComputedStyle(document.documentElement).getPropertyValue('--mfd-bg').trim()
    const dark = tint === 'dark' || (tint === 'auto' && (/#202020|#1|#2/.test(rootBg) || document.documentElement.classList.contains('dark')))
    // 参考 AcrylicWidget：亮色 rgba(255,255,255,180/255≈0.706)，暗色 rgba(32,32,32,200/255≈0.784)，blur 30
    const bg = dark ? 'rgba(32, 32, 32, 0.784)' : 'rgba(255, 255, 255, 0.706)'
    const border = dark ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.067)'
    const noise = 'url("data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2264%22 height=%2264%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%223%22/></filter><rect width=%2264%22 height=%2264%22 filter=%22url(%23n)%22 opacity=%220.03%22/></svg>")'
    return `<style>${baseStyles}
      :host { display: block; }
      .acrylic { position: relative; border-radius: ${radius}; overflow: hidden; isolation: isolate;
                 background: ${bg}; backdrop-filter: blur(${blur}) saturate(1.5) brightness(1.03);
                 -webkit-backdrop-filter: blur(${blur}) saturate(1.5) brightness(1.03);
                 border: 1px solid ${border}; }
      .acrylic::before { content: ''; position: absolute; inset: 0; pointer-events: none; z-index: -1;
                         background: ${noise} center/64px 64px; }
      .inner { position: relative; padding: 16px; }
    </style><div class="acrylic"><div class="inner"><slot></slot></div></div>`
  }
}
define('mfd-acrylic', MfdAcrylic)

/* ------------------------------------------------------------------ Title bar */
const titleBarStyles = /* css */ `
  :host { display: block; --mfd-titlebar-h: 40px; }
  :host([compact]) { --mfd-titlebar-h: 32px; }
  .bar {
    position: relative; display: flex; align-items: center; gap: 0;
    height: var(--mfd-titlebar-h); padding-left: 12px; box-sizing: border-box;
    background: var(--mfd-surface); border-bottom: 1px solid var(--mfd-border);
    -webkit-app-region: drag; -webkit-user-select: none; user-select: none; overflow: hidden;
  }
  /* 三段式布局：左区伸展、中间可放搜索框、右区伸展并右对齐，避免空插槽之间的 gap 挤掉窗口按钮 */
  .zone { display: flex; align-items: center; height: 100%; min-width: 0; }
  .zone.left { flex: 1 1 0; gap: 8px; }
  .zone.mid { flex: 0 1 auto; justify-content: center; -webkit-app-region: no-drag; }
  .zone.right { flex: 1 1 0; justify-content: flex-end; gap: 4px; -webkit-app-region: no-drag; }
  /* 窗口容器内使用：与窗口同色、无分隔线 */
  :host([flush]) .bar { background: transparent; border-bottom-color: transparent; }
  :host([transparent]) .bar { background: transparent; }
  .brand { display: flex; align-items: center; gap: 8px; flex: 0 1 auto; min-width: 0; }
  .icon { display: inline-grid; place-items: center; flex: none; width: 16px; height: 16px; }
  .icon img { width: 16px; height: 16px; object-fit: contain; display: block; }
  .title {
    font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; min-width: 0;
  }
  :host([inactive]) .title { color: var(--mfd-text-secondary); }
  :host([inactive]) .icon { opacity: .55; }
  .commands { display: flex; align-items: center; gap: 2px; margin-left: 6px; flex: none; -webkit-app-region: no-drag; }
  .actions { display: flex; align-items: center; gap: 4px; flex: none; -webkit-app-region: no-drag; }
  .controls { display: flex; align-items: stretch; height: 100%; flex: none; -webkit-app-region: no-drag; }
  .winbtn {
    width: 46px; height: 100%; display: inline-flex; align-items: center; justify-content: center;
    color: var(--mfd-text-secondary); cursor: default;
    transition: background-color 100ms var(--mfd-ease-fast), color 100ms var(--mfd-ease-fast);
  }
  .winbtn:hover { background: var(--mfd-hover-color); color: var(--mfd-text); }
  .winbtn:active { background: var(--mfd-press-color); }
  .winbtn:focus-visible { outline: 2px solid var(--mfd-accent); outline-offset: -2px; }
  .winbtn.close:hover { background: #e81123; color: #fff; }
  .winbtn.close:active { background: #f1707a; color: #fff; }
  :host([compact]) .winbtn { width: 40px; }
  .winbtn svg { width: 11px; height: 11px; }
  .winbtn.help svg { width: 14px; height: 14px; }
`
const TITLEBAR_CONTROLS = {
  help: { icon: 'help', label: '帮助', event: 'window-help' },
  min: { icon: 'minimize', label: '最小化', event: 'window-min' },
  max: { icon: 'maximize', label: '最大化', event: 'window-max' },
  close: { icon: 'closeWindow', label: '关闭', event: 'window-close' },
}
export class MfdTitleBar extends MiraElement {
  static get observedAttributes() {
    return ['title', 'icon', 'icon-color', 'window-buttons', 'controls', 'maximized', 'inactive', 'compact', 'flush', 'transparent']
  }
  _controls() {
    if (this.getAttribute('window-buttons') === 'false') return []
    const raw = this.getAttribute('controls')
    if (!raw) return ['min', 'max', 'close']
    return raw.split(',').map((s) => s.trim()).filter((s) => TITLEBAR_CONTROLS[s])
  }
  html() {
    const iconAttr = this.getAttribute('icon')
    const media = iconAttr && (/^(https?:|data:|blob:|\/|\.\.?\/)/.test(iconAttr) || /\.(png|jpe?g|gif|svg|webp|avif|ico)$/i.test(iconAttr))
    const iconMarkup = iconAttr
      ? media
        ? `<img src="${escapeHtml(encodeURI(iconAttr))}" alt="" />`
        : icon(iconAttr, 16)
      : ''
    const maximized = this.hasAttribute('maximized')
    const iconColor = this.getAttribute('icon-color')
    const controls = this._controls().map((name) => {
      const c = TITLEBAR_CONTROLS[name]
      const ico = name === 'max' && maximized ? icon('restore', 12) : icon(c.icon, 12)
      return `<span class="winbtn ${name}" data-ctrl="${name}" tabindex="0" role="button"
        aria-label="${maximized && name === 'max' ? '向下还原' : c.label}" title="${maximized && name === 'max' ? '向下还原' : c.label}">${ico}</span>`
    }).join('')
    return `<style>${baseStyles}${titleBarStyles}</style>
      <div class="bar" part="bar">
        <div class="zone left">
          ${iconMarkup || this.getAttribute('title') ? `<div class="brand">
            ${iconMarkup ? `<span class="icon"${iconColor ? ` style="color:${escapeHtml(iconColor)}"` : ''}>${iconMarkup}</span>` : ''}
            <span class="title">${escapeHtml(this.getAttribute('title') || '')}</span>
          </div>` : ''}
          <div class="commands"><slot name="leading"></slot></div>
        </div>
        <div class="zone mid"><slot></slot></div>
        <div class="zone right">
          <div class="actions"><slot name="actions"></slot></div>
          <div class="controls" part="controls">${controls}</div>
        </div>
      </div>`
  }
  bind() {
    const bar = this.$('.bar')
    if (!bar) return
    this.$$('[data-ctrl]').forEach((el) => {
      const fire = (e) => {
        e.stopPropagation()
        const name = el.dataset.ctrl
        const c = TITLEBAR_CONTROLS[name]
        if (!c) return
        if (name === 'max') this.emit('window-max', { maximized: !this.hasAttribute('maximized') })
        else this.emit(c.event, {})
      }
      el.addEventListener('click', fire)
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fire(e) }
      })
    })
    // 拖拽区：整条标题栏，排除控制按钮与插槽里的交互元素
    bar.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || this._blocked(e)) return
      this.emit('mfd-titlebar-dragstart', {
        clientX: e.clientX, clientY: e.clientY, pointerId: e.pointerId, button: e.button,
      })
    })
    bar.addEventListener('dblclick', (e) => {
      if (this._blocked(e)) return
      this.emit('window-dblclick', {})
    })
  }

  /** 判断事件起点是否落在交互控件上（插槽内容会重定向 target，用 composedPath 取原始节点） */
  _blocked(e) {
    const origin = e.composedPath?.()[0] || e.target
    if (!(origin instanceof Element)) return true
    return !!origin.closest('.no-drag, [data-ctrl], [data-no-drag], button, a, input, select, textarea, [contenteditable="true"], mfd-button, mfd-icon-button, mfd-select, mfd-combo-box, mfd-search-box')
  }
}
define('mfd-title-bar', MfdTitleBar)

/* --------------------------------------------------------------- Settings card */
const settingStyles = /* css */ `
  :host { display: block; }
  .card { display: flex; align-items: center; gap: 16px; min-height: 68px; padding: 12px 16px;
          border: 1px solid var(--mfd-border); border-radius: var(--mfd-radius); background: var(--mfd-card-bg);
          flex-wrap: wrap; }
  .info { flex: 1 1 160px; min-width: 140px; }
  .title { font-size: 14px; font-weight: 600; }
  .desc { font-size: 12px; color: var(--mfd-text-secondary); margin-top: 2px; }
  .action { flex: 0 0 auto; display: flex; align-items: center; margin-left: auto; justify-content: var(--mfd-form-control-align, flex-end); }
  /* form-aware：在 mfd-form 内时标签列按容器配置定宽，控件右对齐并受控最大宽度 */
  :host([inform]) .card { flex-wrap: nowrap; }
  :host([inform]) .info { flex: 0 0 var(--mfd-form-label-width, 200px); min-width: 0; }
  :host([inform]) .action { justify-content: var(--mfd-form-control-align, flex-end); }
  :host([inform]) .action ::slotted(*) { max-width: var(--mfd-form-control-max, none); }
  .range { display: flex; align-items: center; gap: 10px; min-width: 0; }
  .range mfd-slider { width: 150px; }
  .range .pct { min-width: 34px; text-align: right; color: var(--mfd-text-secondary); font-size: 13px; }
  .lead-icon { display: inline-flex; flex: none; color: var(--mfd-text-secondary); }
  .help { display: inline-flex; flex: none; margin-left: 4px; color: var(--mfd-text-tertiary); cursor: help; }
  .help svg { width: 14px; height: 14px; }
  .title-line { display: flex; align-items: center; }
  .expand-btn { display: inline-flex; align-items: center; justify-content: center; flex: none;
                width: 24px; height: 24px; border-radius: 4px; cursor: pointer; color: var(--mfd-text-secondary); }
  .expand-btn:hover { background: var(--mfd-hover-color); }
  :host([expanded]) .expand-btn { transform: rotate(180deg); }
  .expand-body { display: none; padding: 0 16px 14px; color: var(--mfd-text-secondary); font-size: 13px; }
  :host([expanded]) .expand-body { display: block; }
`
export class MfdSettingsCard extends MiraElement {
  static get observedAttributes() { return ['title', 'description', 'type', 'value', 'min', 'max', 'icon', 'expandable', 'expanded', 'help'] }
  connectedCallback() {
    super.connectedCallback()
    // 处于 mfd-form 内时启用标签列布局，让控件右对齐、宽度跟随容器配置
    const form = this.closest('mfd-form')
    this.toggleAttribute('inform', !!form)
    // 默认展开/收起配置：卡片自身 expanded 优先，否则取 form 的 expand-mode="expanded"
    if (this.has('expandable') && !this.hasAttribute('expanded') && !this.hasAttribute('collapsed')
      && form?.getAttribute('expand-mode') === 'expanded') {
      this.setAttribute('expanded', '')
    }
  }
  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue) return
    if (name === 'value' || name === 'expanded') {
      // 只更新读数 / 折叠状态，不重建 shadow
      const pct = this.$('.pct')
      if (name === 'value' && pct) pct.textContent = `${newValue}%`
      return
    }
    super.attributeChangedCallback(name, oldValue, newValue)
  }
  html() {
    const type = this.getAttribute('type') || 'custom'
    let action = '<slot name="action"></slot>'
    if (type === 'switch') action = `<mfd-switch ${this.has('value') ? 'checked' : ''}></mfd-switch>`
    else if (type === 'range') {
      const v = this.getNum('value', 50)
      action = `<div class="range"><mfd-slider min="${this.getNum('min', 0)}" max="${this.getNum('max', 100)}" value="${v}"></mfd-slider><span class="pct">${v}%</span></div>`
    } else if (type === 'primary') action = '<mfd-button variant="primary">设置</mfd-button>'
    else if (type === 'hyperlink') action = '<mfd-button variant="link">了解更多 →</mfd-button>'
    else if (type === 'color') action = '<mfd-color-picker></mfd-color-picker>'
    const iconName = this.getAttribute('icon')
    const expandable = this.has('expandable')
    return `<style>${baseStyles}${settingStyles}</style>
      <div class="card">
        ${iconName ? `<span class="lead-icon">${icon(iconName, 18)}</span>` : ''}
        <div class="info"><div class="title-line"><span class="title">${escapeHtml(this.getAttribute('title') || '')}</span>
          ${this.getAttribute('help') ? `<span class="help" title="${escapeHtml(this.getAttribute('help'))}">${icon('help', 14)}</span>` : ''}</div>
          <div class="desc">${escapeHtml(this.getAttribute('description') || '')}</div></div>
        <div class="action">${action}
          ${expandable ? `<span class="expand-btn" data-expand role="button" tabindex="0" aria-label="展开">${icon('chevronDown', 14)}</span>` : ''}
        </div>
      </div>
      ${expandable ? `<div class="expand-body"><slot name="expand"></slot></div>` : ''}`
  }
  bind() {
    const expand = this.$('[data-expand]')
    const toggle = () => this.toggleAttribute('expanded')
    expand?.addEventListener('click', toggle)
    expand?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle() }
    })
    const sw = this.$('mfd-switch')
    sw?.addEventListener('change', (e) => {
      this.toggleAttribute('value', e.detail.checked)
      this.emit('change', { value: e.detail.checked })
    })
    const slider = this.$('mfd-slider')
    slider?.addEventListener('input', (e) => {
      this.setAttribute('value', String(e.detail.value))
      this.$('.pct').textContent = `${e.detail.value}%`
      this.emit('change', { value: e.detail.value })
    })
    this.$('mfd-color-picker')?.addEventListener('change', (e) => this.emit('change', { value: e.detail.value }))
  }
}
define('mfd-settings-card', MfdSettingsCard)

export { hexToRgba, clamp }
