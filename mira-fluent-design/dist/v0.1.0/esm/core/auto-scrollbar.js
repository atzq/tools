/**
 * 自绘滚动条工具（Element 风格）
 *
 * 给任意 overflow:auto 容器附加自绘 bar + thumb，隐藏其原生滚动条。
 * 不作用于全局——只作用于显式传入的容器，避免影响依赖原生滚动条的组件。
 *
 * 用法：
 *   const ctl = attachAutoScrollbar(scrollerEl, containerEl, { vertical: true })
 *   // 组件重渲染前：ctl.detach()
 */
// 纯工具模块：给任意容器附加 Element 风格自绘滚动条

const STYLE_ID = 'mfd-autobar-style'

/** 注入到滚动容器所属 root（ShadowRoot 或 Document）的样式，仅一次 */
function ensureStyle(root) {
  if (!root || root.querySelector?.('#' + STYLE_ID)) return
  const style = document.createElement('style')
  style.id = STYLE_ID
  style.textContent = AUTO_SCROLLBAR_CSS
  if (root.nodeType === 9) root.head.appendChild(style)
  else root.insertBefore(style, root.firstChild)
}

export const AUTO_SCROLLBAR_CSS = /* css */ `
  .mfd-ab-scroll { scrollbar-width: none !important; -ms-overflow-style: none !important; }
  .mfd-ab-scroll::-webkit-scrollbar { display: none !important; width: 0 !important; height: 0 !important; }
  /* 滚动条占位（opts.gutter 开启）：内容溢出时预留空间，避免 width:100% 子元素被自绘滚动条压住 */
  .mfd-ab-gutter.mfd-ab-has-v { padding-right: var(--mfd-ab-gutter, 10px); }
  .mfd-ab-gutter.mfd-ab-has-h { padding-bottom: var(--mfd-ab-gutter-h, 10px); }
  .mfd-ab { position: absolute; z-index: 6; border-radius: 4px; opacity: 0;
           transition: opacity 120ms ease-out; background: transparent; pointer-events: auto; }
  .mfd-ab.show { opacity: 1; transition: opacity 340ms ease-out; }
  .mfd-ab.dragging { opacity: 1; transition: opacity 340ms ease-out; }
  .mfd-ab.vertical { top: 2px; right: 2px; bottom: 2px; width: 6px; }
  .mfd-ab.horizontal { left: 2px; right: 2px; bottom: 2px; height: 6px; }
  /* fixed 模式：用于 overflow 浮层（如 fixed 下拉），bar 相对视口定位 */
  .mfd-ab.fixed { position: fixed; }
  .mfd-ab-thumb { position: relative; display: block; width: 0; height: 0; cursor: pointer;
                 border-radius: inherit; user-select: none;
                 background-color: var(--mfd-scroll-thumb, rgba(144,147,153,.3));
                 transition: background-color .3s; }
  .mfd-ab-thumb:hover, .mfd-ab.dragging .mfd-ab-thumb {
    background-color: var(--mfd-scroll-thumb-hover, rgba(144,147,153,.5));
  }
  .mfd-ab.vertical > .mfd-ab-thumb { width: 100%; }
  .mfd-ab.horizontal > .mfd-ab-thumb { height: 100%; }
`

const BAR_MAP = {
  vertical: { offset: 'offsetHeight', scroll: 'scrollTop', scrollSize: 'scrollHeight', client: 'clientHeight', size: 'height', axis: 'Y', clientPos: 'clientY', dir: 'top' },
  horizontal: { offset: 'offsetWidth', scroll: 'scrollLeft', scrollSize: 'scrollWidth', client: 'clientWidth', size: 'width', axis: 'X', clientPos: 'clientX', dir: 'left' },
}

/**
 * 给滚动容器附加自绘滚动条
 * @param {HTMLElement} scroller 真正 overflow:auto 的元素
 * @param {HTMLElement} container 用于放置 bar 的定位容器（会被设为 position:relative）
 * @param {Object} opts { vertical, horizontal }
 * @returns {{detach:Function, update:Function}}
 */
export function attachAutoScrollbar(scroller, container, opts = {}) {
  if (!scroller || !container) return { detach() {}, update() {}, remount() {} }
  const root = scroller.getRootNode()
  ensureStyle(root)
  scroller.classList.add('mfd-ab-scroll')
  const fixed = !!opts.fixed
  if (!fixed && getComputedStyle(container).position === 'static') container.style.position = 'relative'
  // fixed 模式下 bar 附加到 root（不受 scroller.innerHTML 替换影响）
  const barParent = fixed ? root : container

  const dirs = []
  if (opts.vertical !== false) dirs.push('vertical')
  if (opts.horizontal !== false) dirs.push('horizontal')

  const bars = {}
  const makeBar = (key) => {
    const bar = document.createElement('div')
    bar.className = `mfd-ab ${key}${fixed ? ' fixed' : ''}`
    const thumb = document.createElement('div')
    thumb.className = 'mfd-ab-thumb'
    bar.appendChild(thumb)
    barParent.appendChild(bar)
    return { bar, thumb, map: BAR_MAP[key] }
  }
  for (const key of dirs) bars[key] = makeBar(key)

  // gutter：容器类组件显式开启，给滚动内容预留自绘滚动条的空间
  const withGutter = !!opts.gutter
  if (withGutter) scroller.classList.add('mfd-ab-gutter')
  // persist：按方向持续显示有溢出的滚动条（桌面风格）；persist 支持 true（两向）或 {vertical,horizontal}
  const persistOn = (key) => opts.persist === true || (!!opts.persist && typeof opts.persist === 'object' && !!opts.persist[key])
  const update = () => {
    // 溢出检测：给滚动容器标记占位，使 width/height:100% 的子元素不被自绘滚动条覆盖
    if (withGutter && dirs.includes('vertical')) {
      scroller.classList.toggle('mfd-ab-has-v', scroller.scrollHeight > scroller.clientHeight + 1)
    }
    if (withGutter && dirs.includes('horizontal')) {
      scroller.classList.toggle('mfd-ab-has-h', scroller.scrollWidth > scroller.clientWidth + 1)
    }
    for (const key of dirs) {
      const { bar, thumb, map } = bars[key]
      // persist：有溢出就持续显示（桌面应用风格）；否则仅 hover 显现
      if (persistOn(key)) {
        bar.classList.toggle('show', scroller[map.scrollSize] > scroller[map.client] + 1)
      }
      if (fixed) {
        const r = scroller.getBoundingClientRect()
        if (key === 'vertical') {
          bar.style.top = `${r.top + 2}px`
          bar.style.right = `${Math.max(0, window.innerWidth - r.right - 2)}px`
          bar.style.bottom = `${Math.max(0, window.innerHeight - r.bottom - 2)}px`
        } else {
          bar.style.left = `${r.left + 2}px`
          bar.style.right = `${Math.max(0, window.innerWidth - r.right - 2)}px`
          bar.style.bottom = `${Math.max(0, window.innerHeight - r.bottom - 2)}px`
        }
      }
      const pct = (scroller[map.client] * 100) / (scroller[map.scrollSize] || 1)
      thumb.style[map.size] = pct < 100 ? `${pct}%` : ''
      const moved = (scroller[map.scroll] * 100) / (scroller[map.client] || 1)
      thumb.style.transform = `translate${map.axis}(${moved}%)`
    }
  }

  const onScroll = () => update()
  scroller.addEventListener('scroll', onScroll, { passive: true })

  // hover 显现（仅对非 persist 管理的方向生效，persist 方向由 update 按溢出持续控制）
  const enter = () => { for (const key of dirs) if (!persistOn(key)) bars[key].bar.classList.add('show') }
  const leave = () => {
    if (dragging) return
    for (const key of dirs) if (!persistOn(key)) bars[key].bar.classList.remove('show')
  }
  const hoverTarget = fixed ? scroller : container
  hoverTarget.addEventListener('mouseenter', enter)
  hoverTarget.addEventListener('mouseleave', leave)

  let dragging = null
  const cleanupDrag = () => {
    if (!dragging) return
    dragging.bar.classList.remove('dragging')
    document.removeEventListener('mousemove', onMove)
    document.removeEventListener('mouseup', onUp)
    document.onselectstart = null
    dragging = null
  }
  const onMove = (e) => {
    if (!dragging) return
    const { bar, thumb, map } = dragging
    const grab = dragging.grab
    const offset = (bar.getBoundingClientRect()[map.dir] - e[map.clientPos]) * -1
    const thumbPos = thumb[map.offset] - grab
    const pct = ((offset - thumbPos) * 100) / (bar[map.offset] || 1)
    scroller[map.scroll] = (pct * scroller[map.scrollSize]) / 100
  }
  const onUp = () => cleanupDrag()

  const handlers = []
  for (const key of dirs) {
    const { bar, thumb, map } = bars[key]
    const downThumb = (e) => {
      if (e.ctrlKey || e.button === 2) return
      e.stopImmediatePropagation()
      e.preventDefault()
      dragging = { bar, thumb, map }
      dragging.grab = thumb[map.offset] - (e[map.clientPos] - thumb.getBoundingClientRect()[map.dir])
      bar.classList.add('dragging')
      document.addEventListener('mousemove', onMove)
      document.addEventListener('mouseup', onUp)
      document.onselectstart = () => false
    }
    const downTrack = (e) => {
      if (e.target === thumb) return
      const offset = Math.abs(e.target.getBoundingClientRect()[map.dir] - e[map.clientPos])
      const half = thumb[map.offset] / 2
      const pct = ((offset - half) * 100) / (bar[map.offset] || 1)
      scroller[map.scroll] = (pct * scroller[map.scrollSize]) / 100
    }
    thumb.addEventListener('mousedown', downThumb)
    bar.addEventListener('mousedown', downTrack)
    handlers.push([thumb, 'mousedown', downThumb], [bar, 'mousedown', downTrack])
  }

  let ro
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(() => update())
    ro.observe(scroller)
    if (scroller.firstElementChild) ro.observe(scroller.firstElementChild)
  }
  const onWinResize = () => update()
  window.addEventListener('resize', onWinResize)

  requestAnimationFrame(update)

  return {
    update,
    /** 当 scroller/容器被 innerHTML 重建后，重建 bar DOM 并重新绑定交互 */
    remount() {
      for (const key of dirs) {
        const old = bars[key]
        const fresh = makeBar(key)
        // 复用位置，替换引用（事件用闭包捕获的是对象引用，需重绑）
        old.bar.remove()
        bars[key] = fresh
        const { bar, thumb, map } = fresh
        thumb.addEventListener('mousedown', (e) => {
          if (e.ctrlKey || e.button === 2) return
          e.stopImmediatePropagation(); e.preventDefault()
          dragging = { bar, thumb, map }
          dragging.grab = thumb[map.offset] - (e[map.clientPos] - thumb.getBoundingClientRect()[map.dir])
          bar.classList.add('dragging')
          document.addEventListener('mousemove', onMove)
          document.addEventListener('mouseup', onUp)
          document.onselectstart = () => false
        })
        bar.addEventListener('mousedown', (e) => {
          if (e.target === thumb) return
          const offset = Math.abs(e.target.getBoundingClientRect()[map.dir] - e[map.clientPos])
          const half = thumb[map.offset] / 2
          const pct = ((offset - half) * 100) / (bar[map.offset] || 1)
          scroller[map.scroll] = (pct * scroller[map.scrollSize]) / 100
        })
      }
      update()
    },
    detach() {
      cleanupDrag()
      scroller.removeEventListener('scroll', onScroll)
      hoverTarget.removeEventListener('mouseenter', enter)
      hoverTarget.removeEventListener('mouseleave', leave)
      handlers.forEach(([el, ev, fn]) => el.removeEventListener(ev, fn))
      ro?.disconnect()
      window.removeEventListener('resize', onWinResize)
      Object.values(bars).forEach(({ bar }) => bar.remove())
      scroller.classList.remove('mfd-ab-scroll', 'mfd-ab-gutter', 'mfd-ab-has-v', 'mfd-ab-has-h')
    },
  }
}

