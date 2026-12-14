/**
 * MfdScrollbar — Element 风格自绘滚动条
 *
 * 忠实复刻 el-scrollbar 的实现：
 * - wrap 隐藏原生滚动条（scrollbar-width:none + ::-webkit-scrollbar display:none）
 * - 自绘 bar（6px、圆角4px、距边2px、默认透明、hover 显现）+ thumb
 * - thumb 尺寸 = clientSize/scrollSize，位移 = scrollOffset/clientSize * 100%
 * - 支持拖拽 thumb、点击轨道跳页、滚动同步、内容尺寸变化（ResizeObserver）
 * - 颜色走 --mfd-scroll-thumb / --mfd-scroll-thumb-hover 令牌，随明暗主题变化
 */
import { MiraElement, define, baseStyles } from '../core/base.js'

const scrollbarStyles = /* css */ `
  :host { display: block; position: relative; overflow: hidden; }
  .wrap { overflow: auto; height: 100%; width: 100%;
          scrollbar-width: none; -ms-overflow-style: none; }
  .wrap::-webkit-scrollbar { display: none; width: 0; height: 0; }
  .view { min-height: 100%; }

  /* bar 容器：Element 默认 opacity:0，hover 组件时显现 */
  .bar { position: absolute; z-index: 1; border-radius: 4px; opacity: 0;
         transition: opacity 120ms ease-out; background: transparent; }
  :host(:hover) .bar, :host(.dragging) .bar { opacity: 1; transition: opacity 340ms ease-out; }
  .bar.vertical { top: 2px; right: 2px; bottom: 2px; width: 6px; }
  .bar.horizontal { left: 2px; right: 2px; bottom: 2px; height: 6px; }
  /* Element: 竖直 thumb 宽度撑满 bar，水平 thumb 高度撑满 bar（否则 0 宽点不中） */
  .bar.vertical > .thumb { width: 100%; }
  .bar.horizontal > .thumb { height: 100%; }

  .thumb { position: relative; display: block; width: 0; height: 0; cursor: pointer;
           border-radius: inherit; user-select: none;
           background-color: var(--mfd-scroll-thumb, rgba(144,147,153,.3));
           transition: background-color .3s; }
  .thumb:hover, :host(.dragging) .thumb {
    background-color: var(--mfd-scroll-thumb-hover, rgba(144,147,153,.5));
  }
  :host([hidden]) { display: none; }
`

const BAR_MAP = {
  vertical: { offset: 'offsetHeight', scroll: 'scrollTop', scrollSize: 'scrollHeight', client: 'clientHeight', size: 'height', axis: 'Y', clientX: 'clientY', direction: 'top' },
  horizontal: { offset: 'offsetWidth', scroll: 'scrollLeft', scrollSize: 'scrollWidth', client: 'clientWidth', size: 'width', axis: 'X', clientX: 'clientX', direction: 'left' },
}

export class MfdScrollbar extends MiraElement {
  static get observedAttributes() { return ['noresize', 'wrap-class'] }

  constructor() {
    super()
    this._sizeWidth = '0'
    this._sizeHeight = '0'
    this._moveX = 0
    this._moveY = 0
  }

  html() {
    const wrapClass = this.getAttribute('wrap-class') || ''
    return `<style>${baseStyles}${scrollbarStyles}</style>
      <div class="wrap" part="wrap">
        <div class="view" part="view"><slot></slot></div>
      </div>
      <div class="bar vertical" data-bar="vertical"><div class="thumb" data-thumb="vertical"></div></div>
      <div class="bar horizontal" data-bar="horizontal"><div class="thumb" data-thumb="horizontal"></div></div>`
  }

  bind() {
    this._wrap = this.$('.wrap')
    this._view = this.$('.view')
    if (!this._wrap) return

    this._cleanup?.()
    this._wrap.addEventListener('scroll', this._onScroll = () => this._syncMove())

    // 拖拽 thumb + 点击轨道（Element bar.js 逻辑）
    this.$$('.bar').forEach((barEl) => {
      const key = barEl.dataset.bar
      const bar = BAR_MAP[key]
      const thumb = barEl.querySelector('.thumb')
      barEl.addEventListener('mousedown', (e) => this._clickTrack(e, barEl, thumb, bar))
      thumb.addEventListener('mousedown', (e) => this._startDrag(e, barEl, thumb, bar))
    })

    this._syncSize()
    this._syncMove()

    // 内容尺寸变化自动更新（Element addResizeListener）
    if (!this.has('noresize') && typeof ResizeObserver !== 'undefined') {
      this._ro = new ResizeObserver(() => this._syncSize())
      this._ro.observe(this._view)
      // 监视 slot 内容首个元素尺寸变化
      const assigned = this.firstElementChild
      if (assigned) this._ro.observe(assigned)
    }
    this._onWinResize = () => this._syncSize()
    window.addEventListener('resize', this._onWinResize)
  }

  _syncSize() {
    const w = this._wrap
    if (!w) return
    const hp = (w.clientHeight * 100) / (w.scrollHeight || 1)
    const wp = (w.clientWidth * 100) / (w.scrollWidth || 1)
    this._sizeHeight = hp < 100 ? `${hp}%` : ''
    this._sizeWidth = wp < 100 ? `${wp}%` : ''
    const vThumb = this.$('[data-thumb="vertical"]')
    const hThumb = this.$('[data-thumb="horizontal"]')
    if (vThumb) vThumb.style.height = this._sizeHeight
    if (hThumb) hThumb.style.width = this._sizeWidth
  }

  _syncMove() {
    const w = this._wrap
    if (!w) return
    this._moveY = (w.scrollTop * 100) / (w.clientHeight || 1)
    this._moveX = (w.scrollLeft * 100) / (w.clientWidth || 1)
    const vThumb = this.$('[data-thumb="vertical"]')
    const hThumb = this.$('[data-thumb="horizontal"]')
    if (vThumb) vThumb.style.transform = `translateY(${this._moveY}%)`
    if (hThumb) hThumb.style.transform = `translateX(${this._moveX}%)`
  }

  _startDrag(e, barEl, thumb, bar) {
    if (e.ctrlKey || e.button === 2) return
    e.stopImmediatePropagation()
    e.preventDefault()
    this.classList.add('dragging')
    const wrap = this._wrap
    // 点击 thumb 时的初始抓握偏移
    const grab = thumb[bar.offset] - (e[bar.clientX] - thumb.getBoundingClientRect()[bar.direction])
    this._dragState = { barEl, thumb, bar, grab }
    this._onMove = (ev) => {
      const { barEl: bEl, thumb: t, bar: b, grab: g } = this._dragState
      if (!g && g !== 0) return
      const offset = (bEl.getBoundingClientRect()[b.direction] - ev[b.clientX]) * -1
      const thumbClickPos = t[b.offset] - g
      const pct = ((offset - thumbClickPos) * 100) / (bEl[b.offset] || 1)
      wrap[b.scroll] = (pct * wrap[b.scrollSize]) / 100
    }
    this._onUp = () => {
      this.classList.remove('dragging')
      this._dragState = null
      document.removeEventListener('mousemove', this._onMove)
      document.removeEventListener('mouseup', this._onUp)
      document.onselectstart = null
    }
    document.addEventListener('mousemove', this._onMove)
    document.addEventListener('mouseup', this._onUp)
    document.onselectstart = () => false
  }

  _clickTrack(e, barEl, thumb, bar) {
    if (e.target === thumb) return
    const wrap = this._wrap
    const offset = Math.abs(e.target.getBoundingClientRect()[bar.direction] - e[bar.clientX])
    const thumbHalf = thumb[bar.offset] / 2
    const pct = ((offset - thumbHalf) * 100) / (barEl[bar.offset] || 1)
    wrap[bar.scroll] = (pct * wrap[bar.scrollSize]) / 100
  }

  disconnectedCallback() {
    super.disconnectedCallback()
    this._cleanup?.()
  }

  _cleanup() {
    this._ro?.disconnect()
    if (this._onWinResize) window.removeEventListener('resize', this._onWinResize)
    if (this._onMove) document.removeEventListener('mousemove', this._onMove)
    if (this._onUp) document.removeEventListener('mouseup', this._onUp)
  }

  /** 获取内部滚动容器，便于外部操作 scrollTop */
  get wrap() { return this._wrap }
}

define('mfd-scrollbar', MfdScrollbar)
export default MfdScrollbar
