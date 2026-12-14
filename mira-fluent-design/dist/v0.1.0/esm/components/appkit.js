/**
 * App 组装套件：用组件快速搭建桌面应用界面的高频积木。
 *
 *   <mfd-flow-grid>   等宽自适应流式网格（auto-fill + 1fr），内置滚动、可选标题与 header/footer 插槽
 *   <mfd-tile>        入口磁贴（图标 + 标题 + 副标题 + 尾箭头），扁平可点击
 *   <mfd-banner>      应用横幅头图（渐变背景 + kicker / 标题 / 副标题 / 水印）
 *   <mfd-key-value>   键值信息行（关于页、状态信息的「标签：值」）
 *
 * 这些组件来自实战（启动器首页）中反复出现的布局模式，抽离为通用能力，
 * 避免把布局样式堆在业务演示代码里。全部支持窗口缩放自适应与明暗主题。
 */
import { MiraElement, define, baseStyles } from '../core/base.js'
import { icon } from '../core/icons.js'
import { escapeHtml } from '../core/utils.js'
import { attachAutoScrollbar } from '../core/auto-scrollbar.js'

/* ------------------------------------------------------------- Flow grid */
const flowGridStyles = /* css */ `
  :host { display: block; height: 100%; min-height: 0; }
  .fg { display: flex; flex-direction: column; height: 100%; min-height: 0; }
  .fg-head { flex: none; }
  .fg-head .title { margin: 0 0 10px; font-size: 16px; font-weight: 600; }
  .fg-host { position: relative; flex: 1; min-height: 0; }
  .fg-scroll { width: 100%; height: 100%; overflow: auto; }
  /* auto-fill + 1fr：列数随容器增减，同一行内每列严格等宽并铺满整行 */
  .fg-grid {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(var(--fg-min-col, 178px), 1fr));
    gap: var(--fg-gap, 10px); align-content: start; padding-right: 4px;
  }
  :host([columns]) .fg-grid { grid-template-columns: repeat(var(--fg-cols, 3), minmax(0, 1fr)); }
  :host([no-scroll]) .fg-host { overflow: visible; }
  :host([no-scroll]) .fg-scroll { overflow: visible; }
  .fg-foot { flex: none; }
  :host([no-scroll]) .fg-scroll { height: auto; }
`
export class MfdFlowGrid extends MiraElement {
  static get observedAttributes() { return ['title', 'min-col-width', 'gap', 'columns'] }
  html() {
    const title = this.getAttribute('title')
    const minCol = this.getAttribute('min-col-width') || '178px'
    const gap = this.getAttribute('gap') || '10px'
    const cols = this.getAttribute('columns') || ''
    const head = `<div class="fg-head" part="header">
      ${title ? `<h3 class="title">${escapeHtml(title)}</h3>` : ''}<slot name="header"></slot>
    </div>`
    const gridStyle = `--fg-min-col:${escapeHtml(minCol)};--fg-gap:${escapeHtml(gap)};${cols ? `--fg-cols:${escapeHtml(cols)}` : ''}`
    return `<style>${baseStyles}${flowGridStyles}</style>
      <div class="fg" part="grid-container">
        ${head}
        <div class="fg-host"><div class="fg-scroll" part="scroll">
          <div class="fg-grid" part="grid" style="${gridStyle}"><slot></slot></div>
        </div></div>
        <div class="fg-foot" part="footer"><slot name="footer"></slot></div>
      </div>`
  }
  bind() {
    this._autoScrollbar?.detach()
    if (!this.has('no-scroll')) {
      this._autoScrollbar = attachAutoScrollbar(this.$('.fg-scroll'), this.$('.fg-host'), { vertical: true, horizontal: false })
    }
  }
  disconnectedCallback() {
    super.disconnectedCallback()
    this._autoScrollbar?.detach()
    this._autoScrollbar = null
  }
}
define('mfd-flow-grid', MfdFlowGrid)

/* ------------------------------------------------------------------- Tile */
const tileStyles = /* css */ `
  :host { display: block; width: 100%; }
  .tile {
    display: flex; align-items: center; gap: 10px; box-sizing: border-box;
    min-height: 58px; padding: 10px 11px;
    border: 1px solid var(--mfd-border); border-radius: var(--mfd-tile-radius, 4px);
    background: var(--mfd-card-bg); user-select: none;
    transition: background-color 120ms var(--mfd-ease-fast), border-color 120ms var(--mfd-ease-fast);
  }
  :host([clickable]) .tile { cursor: pointer; }
  :host([clickable]) .tile:hover { background: var(--mfd-hover-color); border-color: var(--mfd-border-strong); }
  :host([clickable]) .tile:active { background: var(--mfd-press-color); }
  :host([selected]) .tile { border-color: var(--mfd-accent); }
  :host([disabled]) .tile { opacity: .45; pointer-events: none; }
  .icon { width: 24px; height: 24px; flex: none; display: inline-flex; align-items: center; justify-content: center; color: var(--mfd-text); }
  .icon svg { width: 20px; height: 20px; }
  .info { flex: 1; min-width: 0; display: flex; flex-direction: column; }
  .title { font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .subtitle { font-size: 11px; color: var(--mfd-text-tertiary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .chev { flex: none; display: inline-flex; color: var(--mfd-text-tertiary); }
  :host(:not([chevron])) .chev { display: none; }
`
export class MfdTile extends MiraElement {
  static get observedAttributes() { return ['icon', 'icon-color', 'title', 'subtitle', 'selected', 'disabled', 'chevron', 'href', 'target'] }
  html() {
    const iconName = this.getAttribute('icon')
    const iconColor = this.getAttribute('icon-color')
    const title = this.getAttribute('title') || ''
    const subtitle = this.getAttribute('subtitle') || ''
    const iconMarkup = iconName
      ? `<span class="icon"${iconColor ? ` style="color:${escapeHtml(iconColor)}"` : ''}>${icon(iconName, 20)}</span>`
      : ''
    return `<style>${baseStyles}${tileStyles}</style>
      <div class="tile" part="tile" role="button" tabindex="0">
        ${iconMarkup}
        <span class="info">
          <span class="title" part="title">${escapeHtml(title)}</span>
          ${subtitle ? `<span class="subtitle" part="subtitle">${escapeHtml(subtitle)}</span>` : ''}
          <slot></slot>
        </span>
        <span class="chev" part="chevron">${icon('chevronRight', 14)}</span>
      </div>`
  }
  bind() {
    const el = this.$('.tile')
    if (!el) return
    const activate = (e) => {
      if (this.has('disabled')) return
      const href = this.getAttribute('href')
      if (href) window.open(href, this.getAttribute('target') || '_blank', 'noopener,noreferrer')
      this.emit('mfd-click', { originalEvent: e, value: this.getAttribute('value'), href })
    }
    el.addEventListener('click', activate)
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(e) } })
  }
}
define('mfd-tile', MfdTile)

/* ----------------------------------------------------------------- Banner */
const bannerStyles = /* css */ `
  :host { display: block; }
  .banner {
    position: relative; box-sizing: border-box; overflow: hidden;
    height: var(--mfd-banner-height, 180px); border-radius: var(--mfd-banner-radius, 8px);
    padding: 24px 30px; display: flex; align-items: center; justify-content: space-between; gap: 16px;
    color: var(--mfd-banner-fg, #fff);
    background: var(--mfd-banner-bg, linear-gradient(120deg, #14213d 0%, #264d7a 52%, #3f7bb5 100%));
  }
  .text { min-width: 0; }
  .kicker { font-size: 13px; opacity: .88; }
  .title { margin: 5px 0 7px; font-size: 30px; font-weight: 600; letter-spacing: -.5px; }
  .subtitle { margin: 0; font-size: 13px; opacity: .9; }
  .watermark { align-self: flex-end; font-size: 11px; opacity: .7; white-space: nowrap; }
  .slot { min-width: 0; }
`
export class MfdBanner extends MiraElement {
  static get observedAttributes() { return ['kicker', 'title', 'subtitle', 'watermark'] }
  html() {
    const kicker = this.getAttribute('kicker')
    const title = this.getAttribute('title') || ''
    const subtitle = this.getAttribute('subtitle')
    const watermark = this.getAttribute('watermark')
    return `<style>${baseStyles}${bannerStyles}</style>
      <div class="banner" part="banner">
        <div class="text">
          ${kicker ? `<div class="kicker" part="kicker">${escapeHtml(kicker)}</div>` : ''}
          <div class="title" part="title">${escapeHtml(title)}</div>
          ${subtitle ? `<div class="subtitle" part="subtitle">${escapeHtml(subtitle)}</div>` : ''}
          <slot></slot>
        </div>
        ${watermark ? `<div class="watermark" part="watermark">${escapeHtml(watermark)}</div>` : ''}
      </div>`
  }
}
define('mfd-banner', MfdBanner)

/* ------------------------------------------------------------- Key value */
const keyValueStyles = /* css */ `
  :host { display: block; }
  .kv { display: flex; gap: 6px; align-items: baseline; font-size: 12px; line-height: 1.75; }
  .label { color: var(--mfd-text-tertiary); flex: none; }
  .value { color: var(--mfd-text-secondary); min-width: 0; overflow: hidden; text-overflow: ellipsis; }
`
export class MfdKeyValue extends MiraElement {
  static get observedAttributes() { return ['label', 'value'] }
  html() {
    const label = this.getAttribute('label') || ''
    const value = this.getAttribute('value') || ''
    return `<style>${baseStyles}${keyValueStyles}</style>
      <div class="kv" part="row">
        ${label ? `<span class="label" part="label">${escapeHtml(label)}</span>` : ''}
        <span class="value" part="value">${escapeHtml(value)}<slot></slot></span>
      </div>`
  }
}
define('mfd-key-value', MfdKeyValue)

/* ------------------------------------------------------------------ Console */
const consoleStyles = /* css */ `
  :host { display: block; height: 100%; min-height: 0;
          background: var(--mfd-console-bg, #0c0c0c); color: var(--mfd-console-fg, #d4d4d4);
          font-family: var(--mfd-console-font, Consolas, 'Courier New', monospace); font-size: 13px; line-height: 1.55; }
  .host { position: relative; width: 100%; height: 100%; }
  .scroll { width: 100%; height: 100%; overflow: auto; padding: 10px 14px; box-sizing: border-box; }
  .line { white-space: pre-wrap; word-break: break-word; min-height: 1.55em; }
  .dim { color: var(--mfd-console-dim, #858585); }
  .info { color: var(--mfd-console-fg, #d4d4d4); }
  .cmd { color: #fff; }
  .success { color: #4ec9b0; }
  .warn { color: #dcdcaa; }
  .error { color: #f48771; }
  .accent { color: var(--mfd-console-accent, #4fc1ff); }
  .cursor { display: inline-block; width: 7px; height: 14px; background: #d4d4d4; vertical-align: text-bottom;
            animation: mfd-console-blink 1.1s step-end infinite; }
  @keyframes mfd-console-blink { 50% { opacity: 0; } }
  :host(:not([cursor])) .cursor { display: none; }
`
export class MfdConsole extends MiraElement {
  static get observedAttributes() { return ['cursor', 'prompt'] }
  constructor() { super(); this.lines = [] }
  setLines(v) { this.lines = Array.isArray(v) ? v : []; if (this._rendered) this.update() }
  appendLine(line) {
    this.lines.push(typeof line === 'string' ? { text: line } : line)
    if (this._rendered) this.update()
  }
  clear() { this.lines = []; if (this._rendered) this.update() }
  _lineHtml(l) {
    const text = String(l.text ?? '')
    const level = ['dim', 'info', 'cmd', 'success', 'warn', 'error', 'accent'].includes(l.level) ? l.level : 'info'
    return `<div class="line ${level}">${escapeHtml(text).replace(/</g, '&lt;')}</div>`
  }
  _scrollBottom() {
    const sc = this.$('.scroll')
    if (sc) sc.scrollTop = sc.scrollHeight
    this._autoScrollbar?.update()
  }
  html() {
    const body = this.lines.map((l) => this._lineHtml(l)).join('')
    // 光标永远独占最后一行（输入提示符行），日志输出在其上方；同一时刻只有一个光标
    const prompt = escapeHtml(this.getAttribute('prompt') || '')
    const cursorLine = `<div class="line cmd prompt-line">${prompt}${prompt ? ' ' : ''}<span class="cursor"></span></div>`
    return `<style>${baseStyles}${consoleStyles}</style>
      <div class="host"><div class="scroll" part="scroll"><div class="body" part="body">${body}${cursorLine}</div></div></div>`
  }
  bind() {
    this._autoScrollbar?.detach()
    this._autoScrollbar = attachAutoScrollbar(this.$('.scroll'), this.$('.host'), { vertical: true, horizontal: true })
    requestAnimationFrame(() => this._scrollBottom())
  }
  disconnectedCallback() {
    super.disconnectedCallback()
    this._autoScrollbar?.detach()
    this._autoScrollbar = null
  }
}
define('mfd-console', MfdConsole)

/* ------------------------------------------------------------------- Steps */
const stepsStyles = /* css */ `
  :host { display: block; }
  .steps { display: flex; align-items: flex-start; width: 100%; }
  :host([direction="vertical"]) .steps { flex-direction: column; }
  .step { position: relative; display: flex; align-items: center; gap: 8px; flex: 1 1 0; min-width: 0;
          color: var(--mfd-text-secondary); cursor: default; }
  :host([direction="vertical"]) .step { flex: none; width: 100%; padding-bottom: 20px; }
  .step:last-child { flex: 0 0 auto; }
  :host([clickable]) .step { cursor: pointer; }
  .dot { flex: none; position: relative; z-index: 1; display: inline-flex; align-items: center; justify-content: center;
         width: 22px; height: 22px; border-radius: 50%; font-size: 11px;
         background: var(--mfd-surface); border: 1.5px solid var(--mfd-border-strong); color: var(--mfd-text-tertiary); }
  .step.done .dot { background: var(--mfd-accent); border-color: var(--mfd-accent); color: #fff; }
  .step.active .dot { background: var(--mfd-accent); border-color: var(--mfd-accent); color: #fff;
                      box-shadow: 0 0 0 3px rgba(0,120,212,.16); }
  .step:not(:last-child)::after { content: ''; position: absolute; top: 10px; left: 26px; right: 6px; height: 1.5px;
                                  background: var(--mfd-border); }
  .step.done:not(:last-child)::after { background: var(--mfd-accent); }
  :host([direction="vertical"]) .step:not(:last-child)::after { top: 22px; left: 10px; right: auto; bottom: 0;
                                  width: 1.5px; height: auto; }
  .texts { display: flex; flex-direction: column; min-width: 0; line-height: 1.3; }
  .label { font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .step.active .label { color: var(--mfd-accent); font-weight: 600; }
  .desc { font-size: 11px; color: var(--mfd-text-tertiary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  /* label-below：文字放到数字圆圈正下方，避免横排时文字与连接横线重叠 */
  :host([label-below]) .step { flex-direction: column; gap: 6px; justify-content: flex-start; text-align: center; }
  /* label-below 下所有步骤等宽：否则 last-child 的 flex:0 0 auto 会让末段横线越界、末两间距变短 */
  :host([label-below]) .step:last-child { flex: 1 1 0; }
  :host([label-below]) .texts { align-items: center; width: 100%; }
  :host([label-below]) .label, :host([label-below]) .desc { max-width: 100%; }
  :host([label-below]) .step:not(:last-child)::after { top: 10px; left: calc(50% + 15px); right: calc(-50% + 15px); }
`
/**
 * mfd-steps：步骤条 / 进度阶段指示器。
 * items 为 DOM 属性（{ label, desc }[]），value 为当前步骤索引（0 起）；
 * 索引 < value 显示完成态（打勾），= value 高亮，> value 灰。
 * 支持 horizontal / vertical、clickable（点击派发 @change），用于任务状态、向导流程。
 */
export class MfdSteps extends MiraElement {
  static get observedAttributes() { return ['value', 'direction', 'clickable', 'label-below'] }
  constructor() { super(); this.items = [] }
  setItems(v) { this.items = Array.isArray(v) ? v : []; if (this._rendered) this.update() }
  get value() { return this.getNum('value', 0) }
  set value(v) { this.setAttribute('value', String(v)) }
  html() {
    const cur = this.value
    const steps = this.items.map((it, i) => {
      const label = typeof it === 'string' ? it : (it.label ?? '')
      const desc = typeof it === 'string' ? '' : (it.desc ?? '')
      const cls = i < cur ? 'done' : (i === cur ? 'active' : '')
      const mark = i < cur ? icon('check', 12) : escapeHtml(String(i + 1))
      return `<div class="step ${cls}" data-index="${i}" title="${escapeHtml(String(label))}">
        <span class="dot">${mark}</span>
        <span class="texts"><span class="label">${escapeHtml(String(label))}</span>${desc ? `<span class="desc">${escapeHtml(String(desc))}</span>` : ''}</span>
      </div>`
    }).join('')
    return `<style>${baseStyles}${stepsStyles}</style><div class="steps" part="steps">${steps}</div>`
  }
  bind() {
    if (this.has('clickable')) this.$$('.step').forEach((el) => el.addEventListener('click', () => {
      const i = Number(el.dataset.index)
      this.value = i
      this.emit('change', { value: i, label: this.items[i]?.label ?? this.items[i] })
    }))
  }
}
define('mfd-steps', MfdSteps)

/* --------------------------------------------------------------- Dropzone */
const dropzoneStyles = /* css */ `
  :host { display: block; }
  .zone { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px;
          min-height: 150px; padding: 22px; box-sizing: border-box; text-align: center;
          border: 2px dashed var(--mfd-border-strong); border-radius: 8px;
          background: var(--mfd-bg); transition: border-color 120ms, background-color 120ms; }
  :host([dragover]) .zone { border-color: var(--mfd-accent); background: rgba(0,120,212,.06); }
  .glyph { display: inline-flex; color: var(--mfd-text-tertiary); }
  .title { font-size: 13px; color: var(--mfd-text); }
  .subtitle { font-size: 12px; color: var(--mfd-text-tertiary); }
  .actions { display: flex; gap: 14px; margin-top: 4px; }
  .actions:empty { display: none; }
`
/**
 * mfd-dropzone：拖拽投放区（拖文件/文件夹到这里）。
 * title/subtitle/icon 属性；slot="actions" 放「浏览文件 / 浏览文件夹」等按钮。
 * 拖入时自动加 dragover 高亮；拖放派发 @mfd-drop（detail.files）；点击区域派发 @mfd-click。
 */
export class MfdDropzone extends MiraElement {
  static get observedAttributes() { return ['title', 'subtitle', 'icon'] }
  html() {
    const title = escapeHtml(this.getAttribute('title') || '拖拽文件到这里')
    const subtitle = escapeHtml(this.getAttribute('subtitle') || '')
    const ico = this.getAttribute('icon') || 'upload'
    return `<style>${baseStyles}${dropzoneStyles}</style>
      <div class="zone" part="zone">
        <span class="glyph">${icon(ico, 30)}</span>
        <span class="title">${title}</span>
        ${subtitle ? `<span class="subtitle">${subtitle}</span>` : ''}
        <div class="actions"><slot name="actions"></slot></div>
      </div>`
  }
  bind() {
    const zone = this.$('.zone')
    zone.addEventListener('click', (e) => { if (e.target.closest('.actions')) return; this.emit('mfd-click', {}) })
    zone.addEventListener('dragover', (e) => { e.preventDefault(); this.setAttribute('dragover', '') })
    zone.addEventListener('dragleave', (e) => { if (!zone.contains(e.relatedTarget)) this.removeAttribute('dragover') })
    zone.addEventListener('drop', (e) => {
      e.preventDefault()
      this.removeAttribute('dragover')
      this.emit('mfd-drop', { files: Array.from(e.dataTransfer?.files || []) })
    })
  }
}
define('mfd-dropzone', MfdDropzone)

/* --------------------------------------------------------------- Setting row */
const settingRowStyles = /* css */ `
  :host { display: block; }
  .row {
    display: flex; align-items: center; gap: 12px; min-height: 56px;
    padding: 12px 16px; border-bottom: 1px solid var(--mfd-border);
  }
  :host(:last-child) .row { border-bottom-color: transparent; }
  :host([no-divider]) .row { border-bottom-color: transparent; }
  .lead { display: inline-flex; flex: none; color: var(--mfd-text-secondary); }
  .lead svg { width: 18px; height: 18px; }
  .info { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
  .title { font-size: 13px; color: var(--mfd-text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .desc { font-size: 12px; color: var(--mfd-text-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .action { flex: 0 0 auto; display: flex; align-items: center; margin-left: 16px; }
  /* stack：窄面板下把控件换行到第二行 */
  :host([stack]) .row { flex-wrap: wrap; }
  :host([stack]) .info { flex-basis: calc(100% - 30px); }
  :host([stack]) .action { margin: 6px 0 0 30px; }
`
/**
 * mfd-setting-row：设置卡片内的一行「图标 + 标题 + 副标题 + 右侧控件」。
 * icon/title/description 属性；默认插槽放右侧控件（输入/下拉/按钮/开关等）。
 * 常用于「基本设置」这类分组卡片内的行；no-divider 去掉行间分隔线，stack 让控件换行到第二行。
 */
export class MfdSettingRow extends MiraElement {
  static get observedAttributes() { return ['icon', 'title', 'description'] }
  html() {
    const ico = this.getAttribute('icon')
    const title = escapeHtml(this.getAttribute('title') || '')
    const desc = escapeHtml(this.getAttribute('description') || '')
    return `<style>${baseStyles}${settingRowStyles}</style>
      <div class="row" part="row">
        ${ico ? `<span class="lead">${icon(ico, 18)}</span>` : ''}
        <div class="info"><span class="title">${title}</span>${desc ? `<span class="desc">${desc}</span>` : ''}</div>
        <div class="action"><slot></slot></div>
      </div>`
  }
}
define('mfd-setting-row', MfdSettingRow)
