/**
 * 数据展示与布局组件
 */
import { MiraElement, define, baseStyles } from '../core/base.js'
import { icon } from '../core/icons.js'
import { attachAutoScrollbar } from '../core/auto-scrollbar.js'
import { escapeHtml, clamp } from '../core/utils.js'

/* --------------------------------------------------------------------- Card */
const cardStyles = /* css */ `
  :host { display: block; }
  .card {
    position: relative; border-radius: var(--mfd-card-radius, 10px); background: var(--mfd-card-bg);
    border: 1px solid var(--mfd-border); overflow: hidden;
    transition: box-shadow 150ms var(--mfd-ease-fast), transform 150ms var(--mfd-ease-fast), background-color 150ms var(--mfd-ease-fast);
  }
  :host([elevated]) .card, :host([clickable]) .card { box-shadow: var(--mfd-shadow-card); }
  :host([clickable]) .card { cursor: pointer; }
  :host([clickable]) .card:hover { box-shadow: 0 8px 42px var(--mfd-shadow-color); transform: translateY(-1px); }
  /* flat：扁平化卡片（无阴影、小圆角、hover 仅变色），适合文件夹入口等按钮化场景 */
  :host([flat]) .card { --mfd-card-radius: 4px; box-shadow: none; }
  :host([flat][clickable]) .card:hover { box-shadow: none; transform: none; background: var(--mfd-hover-color); border-color: var(--mfd-border-strong); }
  .header { padding: 14px 18px 0; font-size: 15px; font-weight: 600; }
  .body { padding: 14px 18px; }
  :host([no-padding]) .body { padding: 0; }
`
export class MfdCard extends MiraElement {
  static get observedAttributes() { return ['elevated', 'clickable', 'header', 'no-padding', 'flat'] }
  html() {
    const header = this.getAttribute('header')
    return `<style>${baseStyles}${cardStyles}</style>
      <div class="card" part="card">
        ${header ? `<div class="header">${escapeHtml(header)}</div>` : ''}
        <div class="body" part="body"><slot></slot></div>
      </div>`
  }
  bind() {
    if (!this.has('clickable')) return
    this.$('.card').addEventListener('click', (e) => this.emit('mfd-click', { originalEvent: e }))
  }
}
define('mfd-card', MfdCard)

/* -------------------------------------------------------------- List / item */
const listStyles = /* css */ `
  :host { display: block; }
  .list { display: block; border-radius: 7px; overflow: hidden; }
`
export class MfdList extends MiraElement {
  html() { return `<style>${baseStyles}${listStyles}</style><div class="list" role="list"><slot></slot></div>` }
  clearSelection() {
    this.querySelectorAll('mfd-list-item[selected]').forEach((item) => item.removeAttribute('selected'))
    this.emit('change', { value: null, selected: false })
  }
}
define('mfd-list', MfdList)

const itemStyles = /* css */ `
  :host { display: block; }
  .item {
    display: flex; align-items: center; gap: 10px; height: 35px; padding: 0 11px;
    border-radius: var(--mfd-radius); color: var(--mfd-text); cursor: default;
    transition: background-color 120ms var(--mfd-ease-fast);
  }
  .item.clickable { cursor: pointer; }
  .item:hover { background: var(--mfd-hover-color); }
  .item.selected { background: var(--mfd-press-color); }
  .item.disabled { opacity: .45; cursor: not-allowed; }
  .item .content { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
`
export class MfdListItem extends MiraElement {
  static get observedAttributes() { return ['selected', 'disabled', 'clickable'] }
  html() {
    return `<style>${baseStyles}${itemStyles}</style>
      <div class="item ${this.has('clickable') ? 'clickable' : ''} ${this.has('selected') ? 'selected' : ''} ${this.has('disabled') ? 'disabled' : ''}"
        role="listitem" tabindex="0">
        <span class="content"><slot></slot></span>
      </div>`
  }
  bind() {
    if (!this.has('clickable')) return
    const select = () => {
      if (this.has('disabled')) return
      const wasSelected = this.has('selected')
      if (wasSelected) {
        this.removeAttribute('selected')
      } else {
        const list = this.closest('mfd-list')
        if (!list?.has('multiple')) {
          list?.querySelectorAll('mfd-list-item[selected]').forEach((item) => {
            if (item !== this) item.removeAttribute('selected')
          })
        }
        this.setAttribute('selected', '')
      }
      const detail = { value: this.getAttribute('value'), selected: !wasSelected }
      this.emit('select', detail)
      this.emit('change', detail)
    }
    this.$('.item').addEventListener('click', select)
    this.$('.item').addEventListener('keydown', (e) => { if (e.key === 'Enter') select() })
  }
}
define('mfd-list-item', MfdListItem)

/* -------------------------------------------------------------------- Table */
const tableStyles = /* css */ `
  :host { display: block; width: 100%; }
  .table-host { position: relative; width: 100%; height: 100%; }
  .table-scroll { width: 100%; height: 100%; overflow: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 14px; }
  thead th {
    height: 33px; padding: 0 16px; text-align: left; font-weight: 600;
    color: var(--mfd-text-secondary); border-bottom: 1px solid var(--mfd-border);
    background: var(--mfd-surface-active); white-space: nowrap;
  }
  tbody td { height: 35px; padding: 0 16px; border-bottom: 1px solid var(--mfd-border-subtle); white-space: nowrap; }
  /* wrap：长文本单元格换行（如插件简介），并把高度交给内容 */
  tbody td.wrap { white-space: normal; min-width: 200px; padding-top: 8px; padding-bottom: 8px; }
  tbody tr { transition: background-color 120ms; }
  tbody tr:hover { background: var(--mfd-hover-color); }
  tbody tr.selected { background: var(--mfd-press-color); }
  .cell-content { display: flex; align-items: center; gap: 8px; }
  td.wrap .cell-content { align-items: flex-start; white-space: normal; }
`
export class MfdTable extends MiraElement {
  static get observedAttributes() { return ['row-key', 'striped'] }
  constructor() {
    super()
    this.columns = []
    this.data = []
    this.selectedKeys = []
  }
  setColumns(v) { this.columns = v || []; if (this._rendered) this.update() }
  setData(v) { this.data = v || []; if (this._rendered) this.update() }
  html() {
    const cols = this.columns
    const head = cols.map((c) => `<th style="${c.width ? `width:${c.width}` : ''}">${escapeHtml(c.title ?? c.label ?? '')}</th>`).join('')
    const key = this.getAttribute('row-key') || 'id'
    const rows = this.data.map((row, i) => {
      const selected = this.selectedKeys.includes(row[key])
      const cells = cols.map((c) => {
        const val = row[c.key ?? c.dataIndex]
        const content = c.render ? c.render(val, row, i) : escapeHtml(String(val ?? ''))
        return `<td class="${c.wrap ? 'wrap' : ''}" style="${c.width ? `width:${c.width}` : ''}"><div class="cell-content">${content}</div></td>`
      }).join('')
      return `<tr data-index="${i}" class="${selected ? 'selected' : ''}">${cells}</tr>`
    }).join('')
    return `<style>${baseStyles}${tableStyles}</style>
      <div class="table-host"><div class="table-scroll"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div></div>`
  }
  bind() {
    this._autoScrollbar?.detach()
    this._autoScrollbar = attachAutoScrollbar(this.$('.table-scroll'), this.$('.table-host'), { vertical: true, horizontal: true })
    this.$$('tbody tr').forEach((tr) => tr.addEventListener('click', () => {
      const i = Number(tr.dataset.index)
      const key = this.getAttribute('row-key') || 'id'
      const k = this.data[i]?.[key]
      this.selectedKeys = [k]
      this.emit('row-click', { row: this.data[i], index: i })
      this.update()
    }))
    // 单元格内 data-act 按钮（render 里生成）统一委托派发 cell-action
    this.$$('tbody [data-act]').forEach((btn) => btn.addEventListener('click', (e) => {
      e.stopPropagation()
      const tr = btn.closest('tr')
      const i = Number(tr?.dataset.index)
      this.emit('cell-action', { act: btn.dataset.act, row: this.data[i], index: i })
    }))
  }
  disconnectedCallback() {
    super.disconnectedCallback()
    this._autoScrollbar?.detach()
    this._autoScrollbar = null
  }
}
define('mfd-table', MfdTable)

/* --------------------------------------------------------------------- Tree */
const treeStyles = /* css */ `
  :host { display: block; }
  .node-row {
    display: flex; align-items: center; height: 30px; padding-right: 8px; border-radius: var(--mfd-radius);
    cursor: pointer; user-select: none; font-size: 14px;
  }
  .node-row:hover { background: var(--mfd-hover-color); }
  .node-row.selected { background: var(--mfd-press-color); }
  .toggle { width: 20px; height: 20px; display: inline-flex; align-items: center; justify-content: center; flex: none;
            color: var(--mfd-text-secondary); transition: transform 167ms var(--mfd-ease-fast); }
  .toggle.open { transform: rotate(90deg); }
  .toggle.leaf { visibility: hidden; }
  .icon { display: inline-flex; margin-right: 6px; color: var(--mfd-text-secondary); }
  .label { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .children { overflow: hidden; }
  .children.hidden { display: none; }
`
export class MfdTree extends MiraElement {
  static get observedAttributes() { return ['selected-key'] }
  constructor() { super(); this.data = [] }
  setData(v) { this.data = v || []; if (this._rendered) this.update() }
  html() {
    const renderNodes = (nodes, depth = 0, parentPath = '') => nodes.map((n, i) => {
      const path = `${parentPath}${i}`
      const hasKids = Array.isArray(n.children) && n.children.length > 0
      const open = n.expanded !== false
      const selected = String(this.getAttribute('selected-key') ?? '') === String(n.key ?? n.label)
      return `<div class="node">
        <div class="node-row ${selected ? 'selected' : ''}" data-path="${path}" data-key="${escapeHtml(String(n.key ?? n.label))}" style="padding-left:${depth * 16 + 4}px">
          <span class="toggle ${hasKids ? '' : 'leaf'} ${open ? 'open' : ''}" data-toggle="${path}">${icon('chevronRight', 13)}</span>
          <span class="icon">${icon(n.icon || (hasKids ? (open ? 'folder' : 'folder') : 'file'), 15)}</span>
          <span class="label">${escapeHtml(String(n.label ?? ''))}</span>
        </div>
        <div class="children ${open ? '' : 'hidden'}" data-children="${path}">
          ${hasKids ? renderNodes(n.children, depth + 1, `${path}-`) : ''}
        </div>
      </div>`
    }).join('')
    return `<style>${baseStyles}${treeStyles}</style><div class="tree" role="tree">${renderNodes(this.data)}</div>`
  }
  bind() {
    this.$$('.toggle[data-toggle]').forEach((el) => el.addEventListener('click', (e) => {
      e.stopPropagation()
      const box = this.$(`[data-children="${el.dataset.toggle}"]`)
      box?.classList.toggle('hidden')
      el.classList.toggle('open')
    }))
    this.$$('.node-row').forEach((row) => row.addEventListener('click', () => {
      this.setAttribute('selected-key', row.dataset.key)
      this.emit('select', { key: row.dataset.key, label: row.querySelector('.label')?.textContent })
    }))
  }
}
define('mfd-tree', MfdTree)

/* ---------------------------------------------------------------- Pips pager */
export class MfdPager extends MiraElement {
  static get observedAttributes() { return ['value', 'count', 'vertical'] }
  html() {
    const count = Math.max(1, this.getNum('count', 5))
    const current = clamp(this.getNum('value', 0), 0, count - 1)
    const dots = Array.from({ length: count }, (_, i) =>
      `<button class="pip ${i === current ? 'active' : ''}" data-index="${i}" aria-label="第 ${i + 1} 页"></button>`).join('')
    return `<style>${baseStyles}
      :host { display: inline-flex; }
      .pips { display: flex; gap: 8px; align-items: center; }
      :host([vertical]) .pips { flex-direction: column; }
      .pip { width: 6px; height: 6px; border-radius: 50%; background: var(--mfd-text-disabled);
             padding: 0; transition: all 200ms var(--mfd-ease-fast); }
      .pip:hover { background: var(--mfd-text-secondary); transform: scale(1.2); }
      .pip.active { background: var(--mfd-accent); width: 14px; border-radius: 3px; }
      :host([vertical]) .pip.active { width: 6px; height: 14px; }
    </style><div class="pips" role="tablist">${dots}</div>`
  }
  bind() {
    this.$$('.pip').forEach((pip) => pip.addEventListener('click', () => {
      this.value = Number(pip.dataset.index)
      this.emit('change', { value: this.value })
    }))
  }
  get value() { return this.getNum('value', 0) }
  set value(v) { this.setAttribute('value', String(v)) }
}
define('mfd-pager', MfdPager)

/* --------------------------------------------------------------- Breadcrumb */
export class MfdBreadcrumb extends MiraElement {
  static get observedAttributes() { return ['value', 'nowrap'] }
  constructor() { super(); this._items = [] }
  get items() { return this._items || [] }
  set items(value) {
    this._items = Array.isArray(value) ? value : []
    if (this._connected && this._rendered) this.render()
  }
  get value() {
    const attr = this.getAttribute('value')
    if (attr !== null) return attr
    const last = this.items[this.items.length - 1]
    return String(last?.value ?? this.items.length - 1)
  }
  set value(v) { this.setAttribute('value', String(v ?? '')) }
  html() {
    const items = this.items.map((item, i, arr) => {
      const label = item.label ?? item.title ?? item
      const key = String(item.value ?? i)
      const current = key === String(this.value)
      return `<span class="crumb ${current ? 'current' : ''}" data-index="${i}" data-value="${escapeHtml(key)}"
        ${current ? 'aria-current="page"' : 'role="link" tabindex="0"'}>${escapeHtml(String(label))}</span>
        ${i < arr.length - 1 ? `<span class="sep">${icon('chevronRight', 12)}</span>` : ''}`
    }).join('')
    return `<style>${baseStyles}
      :host { display: block; }
      .crumbs { display: flex; align-items: center; gap: 4px; font-size: 14px; flex-wrap: wrap; }
      :host([nowrap]) .crumbs { flex-wrap: nowrap; overflow: hidden; }
      :host([nowrap]) .crumb { white-space: nowrap; }
      .crumb { color: var(--mfd-text-secondary); cursor: default; }
      .crumb[role="link"] { cursor: pointer; }
      .crumb[role="link"]:hover { color: var(--mfd-accent); text-decoration: underline; }
      .crumb.current { color: var(--mfd-text); }
      .sep { display: inline-flex; color: var(--mfd-text-tertiary); }
    </style><nav class="crumbs" aria-label="面包屑">${items}<slot></slot></nav>`
  }
  bind() {
    this.$$('.crumb[role="link"]').forEach((el) => {
      const activate = () => {
        const index = Number(el.dataset.index)
        const item = this.items[index]
        this.value = el.dataset.value
        const detail = { index, value: this.value, item }
        this.emit('select', detail)
        this.emit('change', detail)
        this.emit('input', { value: this.value })
      }
      el.addEventListener('click', activate)
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate() } })
    })
  }
}
define('mfd-breadcrumb', MfdBreadcrumb)

/* ------------------------------------------------------------------ Expander */
export class MfdExpander extends MiraElement {
  static get observedAttributes() { return ['expanded', 'title'] }
  html() {
    const open = this.has('expanded')
    return `<style>${baseStyles}
      :host { display: block; border: 1px solid var(--mfd-border); border-radius: var(--mfd-radius); background: var(--mfd-card-bg); }
      .head { display: flex; align-items: center; gap: 8px; min-height: 38px; padding: 0 12px; cursor: pointer; user-select: none; }
      .head:hover { background: var(--mfd-hover-color); }
      .title { flex: 1; font-weight: 600; }
      .arrow { display: inline-flex; transition: transform 200ms var(--mfd-ease-fast); }
      .arrow.open { transform: rotate(180deg); }
      .body { display: grid; grid-template-rows: ${open ? '1fr' : '0fr'}; transition: grid-template-rows 200ms var(--mfd-ease-fast); }
      .body > div { overflow: hidden; }
      .inner { padding: 0 12px; }
      .body.open .inner { padding: 0 12px 12px; }
    </style>
      <div class="head"><span class="title">${escapeHtml(this.getAttribute('title') || '')}</span><span class="arrow ${open ? 'open' : ''}">${icon('chevronDown', 15)}</span></div>
      <div class="body ${open ? 'open' : ''}"><div><div class="inner"><slot></slot></div></div></div>`
  }
  bind() {
    this.$('.head').addEventListener('click', () => {
      this.toggleAttribute('expanded', !this.has('expanded'))
      this.emit('change', { expanded: this.has('expanded') })
    })
  }
}
define('mfd-expander', MfdExpander)

/* ------------------------------------------------------------- Stacked view */
export class MfdStacked extends MiraElement {
  static get observedAttributes() { return ['value', 'transition'] }
  html() {
    const children = Array.from(this.children).filter((c) => c.tagName?.toLowerCase() === 'mfd-stacked-item')
    const current = clamp(this.getNum('value', 0), 0, Math.max(0, children.length - 1))
    const items = children.map((child, i) => `
      <div class="page ${i === current ? 'active' : ''}" data-index="${i}"><slot name="page-${i}"></slot></div>`).join('')
    return `<style>${baseStyles}
      :host { display: block; position: relative; }
      .page { position: absolute; inset: 0; opacity: 0; transform: translateY(12px); pointer-events: none;
              transition: opacity 200ms var(--mfd-ease-fast), transform 200ms var(--mfd-ease-fast); }
      .page.active { position: relative; opacity: 1; transform: none; pointer-events: auto; }
      :host([transition="drill"]) .page:not(.active) { transform: translateX(24px); }
    </style><div class="pages">${items}</div>`
  }
}
define('mfd-stacked', MfdStacked)
Object.assign(MfdStacked.prototype, {
  connectedCallback() {
    MiraElement.prototype.connectedCallback.call(this)
    Array.from(this.children).forEach((child, i) => child.setAttribute('slot', `page-${i}`))
  },
})
export class MfdStackedItem extends MiraElement {
  connectedCallback() { /* 内容通过 slot 分发 */ }
}
define('mfd-stacked-item', MfdStackedItem)

/* ------------------------------------------------------------------ Scroller */
export class MfdScroller extends MiraElement {
  static get observedAttributes() { return ['gutter'] }
  html() {
    return `<style>${baseStyles}
      :host { display: block; }
      .scroll-host { position: relative; width: 100%; height: 100%; }
      .scroll { height: 100%; width: 100%; overflow: auto; }
      /* gutter：为自绘滚动条预留右侧空间，避免贴边按钮/元素被滚动条覆盖 */
      :host([gutter]) .scroll { padding-right: 10px; }
    </style><div class="scroll-host"><div class="scroll" part="scroll"><slot></slot></div></div>`
  }
  bind() {
    this._autoScrollbar?.detach()
    this._autoScrollbar = attachAutoScrollbar(this.$('.scroll'), this.$('.scroll-host'), { vertical: true, horizontal: true, gutter: true, persist: { vertical: true } })
  }
  disconnectedCallback() {
    super.disconnectedCallback()
    this._autoScrollbar?.detach()
    this._autoScrollbar = null
  }
}
define('mfd-scroller', MfdScroller)

/* ----------------------------------------------------------------- Flip view */
export class MfdFlipView extends MiraElement {
  static get observedAttributes() { return ['value', 'vertical'] }
  html() {
    const vertical = this.has('vertical')
    const count = Array.from(this.children).filter((c) => c.tagName?.toLowerCase() === 'mfd-flip-item').length || 3
    return `<style>${baseStyles}
      :host { display: inline-flex; position: relative; }
      .stage { width: 240px; height: 160px; overflow: hidden; border-radius: var(--mfd-radius); background: var(--mfd-surface-active); }
      .nav { position: absolute; inset: 0; display: flex; align-items: center; justify-content: space-between; pointer-events: none; }
      .nav button { pointer-events: auto; width: 28px; height: 28px; margin: 6px; border-radius: 50%;
        background: var(--mfd-surface); border: 1px solid var(--mfd-border); display: inline-flex;
        align-items: center; justify-content: center; opacity: 0; transition: opacity 150ms; }
      :host(:hover) .nav button { opacity: 1; }
      .nav button:hover { background: var(--mfd-surface-hover); }
      .dots { position: absolute; bottom: 8px; left: 0; right: 0; display: flex; justify-content: center; gap: 6px; }
      .dot { width: 6px; height: 6px; border-radius: 50%; background: var(--mfd-text-disabled); }
      .dot.active { background: var(--mfd-accent); }
    </style>
      <div class="stage" part="stage"><slot></slot></div>
      <div class="nav">
        <button data-prev aria-label="上一项">${icon(vertical ? 'chevronUp' : 'chevronLeft', 15)}</button>
        <button data-next aria-label="下一项">${icon(vertical ? 'chevronDown' : 'chevronRight', 15)}</button>
      </div>
      <div class="dots">${Array.from({ length: count }, (_, i) => `<span class="dot ${i === this.getNum('value', 0) ? 'active' : ''}"></span>`).join('')}</div>`
  }
  bind() {
    const count = this.$$('.dot').length
    const go = (delta) => {
      const next = (this.getNum('value', 0) + delta + count) % count
      this.value = next
      this.emit('change', { value: next })
    }
    this.$('[data-prev]')?.addEventListener('click', () => go(-1))
    this.$('[data-next]')?.addEventListener('click', () => go(1))
  }
  get value() { return this.getNum('value', 0) }
  set value(v) { this.setAttribute('value', String(v)) }
}
define('mfd-flip-view', MfdFlipView)
export class MfdFlipItem extends MiraElement {}
define('mfd-flip-item', MfdFlipItem)
