/**
 * 官方 Fluent 主题桥接（库内置）。
 *
 * 官方 setTheme() 通过 document.adoptedStyleSheets 注入整套 token，
 * 优先级高于普通 CSS 的 :root 覆写。因此必须构造一个「派生官方主题对象」
 * 再调用 setTheme()，才能把所有 hover/pressed/selected 等品牌态颜色纳入本项目主题。
 *
 * 依赖 @fluentui/web-components 与 @fluentui/tokens：它们是本库的 peer 依赖，
 * 全量 CDN 单文件会把二者一并打包，因此 CDN 场景无需额外引入。
 */
import '@fluentui/web-components/web-components-all.js'
import { setTheme } from '@fluentui/web-components'
import { webLightTheme, webDarkTheme } from '@fluentui/tokens'
import { MiraTheme, deriveAccent } from './core/theme.js'

export { setTheme, webLightTheme, webDarkTheme }

/** 品牌 token 语义 → 派生色阶槽位 */
const BRAND_TOKEN_TO_ROLE = {
  colorBrandBackground: 'PRIMARY',
  colorBrandBackgroundHover: 'LIGHT_1',
  colorBrandBackgroundPressed: 'DARK_1',
  colorBrandBackgroundSelected: 'LIGHT_2',
  colorBrandBackgroundStatic: 'PRIMARY',
  colorBrandBackground2: 'LIGHT_2',
  colorBrandBackground2Hover: 'LIGHT_1',
  colorBrandBackground2Pressed: 'DARK_1',
  colorBrandBackground3Static: 'LIGHT_3',
  colorBrandBackground4Static: 'LIGHT_3',
  colorCompoundBrandBackground: 'PRIMARY',
  colorCompoundBrandBackgroundHover: 'LIGHT_1',
  colorCompoundBrandBackgroundPressed: 'DARK_1',
  colorCompoundBrandForeground1: 'PRIMARY',
  colorCompoundBrandForeground1Hover: 'LIGHT_1',
  colorCompoundBrandForeground1Pressed: 'DARK_1',
  colorCompoundBrandStroke: 'PRIMARY',
  colorCompoundBrandStrokeHover: 'LIGHT_1',
  colorCompoundBrandStrokePressed: 'DARK_1',
  colorBrandForeground1: 'PRIMARY',
  colorBrandForeground2: 'PRIMARY',
  colorBrandForeground2Hover: 'LIGHT_1',
  colorBrandForeground2Pressed: 'DARK_1',
  colorBrandForegroundLink: 'PRIMARY',
  colorBrandForegroundLinkHover: 'LIGHT_1',
  colorBrandForegroundLinkPressed: 'DARK_1',
  colorBrandForegroundLinkSelected: 'LIGHT_2',
  colorBrandForegroundOnLight: 'PRIMARY',
  colorBrandForegroundOnLightHover: 'LIGHT_1',
  colorBrandForegroundOnLightPressed: 'DARK_1',
  colorBrandForegroundOnLightSelected: 'LIGHT_2',
  colorBrandStroke1: 'PRIMARY',
  colorBrandStroke2: 'LIGHT_2',
  colorBrandStroke2Hover: 'LIGHT_1',
  colorBrandStroke2Contrast: 'DARK_1',
  colorNeutralForeground2BrandHover: 'PRIMARY',
  colorNeutralForeground2BrandPressed: 'DARK_1',
  colorNeutralForeground2BrandSelected: 'PRIMARY',
  colorNeutralForeground3BrandHover: 'PRIMARY',
  colorNeutralForeground3BrandPressed: 'DARK_1',
  colorNeutralForeground3BrandSelected: 'PRIMARY',
  colorNeutralForegroundOnBrand: '__ON_BRAND__',
  colorBrandForegroundInverted: '__ON_BRAND__',
  colorBrandForegroundInvertedHover: '__ON_BRAND__',
  colorBrandForegroundInvertedPressed: '__ON_BRAND__',
  colorBrandBackgroundInverted: '__ON_BRAND_BG__',
  colorBrandBackgroundInvertedHover: '__ON_BRAND_BG__',
  colorBrandBackgroundInvertedPressed: '__ON_BRAND_BG__',
  colorBrandBackgroundInvertedSelected: '__ON_BRAND_BG__',
  colorNeutralStrokeOnBrand: '__ON_BRAND__',
  colorNeutralStrokeOnBrand2: '__ON_BRAND__',
  colorNeutralStrokeOnBrand2Hover: '__ON_BRAND__',
  colorNeutralStrokeOnBrand2Pressed: '__ON_BRAND__',
  colorNeutralStrokeOnBrand2Selected: '__ON_BRAND__',
}

/** 基于本项目主题模式与强调色，派生出一套完整的官方主题对象 */
export function deriveFluentTheme(mode = 'light', accentHex) {
  const base = mode === 'dark' ? webDarkTheme : webLightTheme
  const palette = deriveAccent(accentHex || MiraTheme.accent)[mode]
  const theme = { ...base }
  theme.fontFamilyBase = '"Segoe UI", "Microsoft YaHei", "PingFang SC", system-ui, sans-serif'
  theme.fontFamilyNumeric = theme.fontFamilyBase
  theme.borderRadiusSmall = '4px'
  theme.borderRadiusMedium = '5px'
  theme.borderRadiusLarge = '6px'
  Object.entries(BRAND_TOKEN_TO_ROLE).forEach(([token, role]) => {
    if (!(token in theme)) return
    if (role === '__ON_BRAND__') theme[token] = mode === 'dark' ? '#0b0b0b' : '#ffffff'
    else if (role === '__ON_BRAND_BG__') theme[token] = mode === 'dark' ? '#ffffff' : '#0b0b0b'
    else theme[token] = palette[role] || theme[token]
  })
  return theme
}

/** 应用官方主题（跟随项目模式与强调色） */
export function applyFluentTheme(mode = 'light', accentHex) {
  setTheme(deriveFluentTheme(mode, accentHex), document)
}

/** 项目主题变化时同步官方主题（幂等：重复调用只绑定一次） */
let _unbind = null
export function bindFluentThemeToMira() {
  if (_unbind) return _unbind
  const sync = () => applyFluentTheme(MiraTheme.theme, MiraTheme.accent)
  document.addEventListener('mfd-themechange', sync)
  sync()
  _unbind = () => {
    document.removeEventListener('mfd-themechange', sync)
    _unbind = null
  }
  return _unbind
}

/** 官方全量组件标签清单（用于验证注册状态） */
export const FLUENT_TAGS = [
  'accordion', 'accordion-item', 'anchor-button', 'avatar', 'badge', 'button',
  'checkbox', 'compound-button', 'counter-badge', 'dialog', 'dialog-body',
  'divider', 'drawer', 'drawer-body', 'dropdown', 'field', 'image', 'label',
  'link', 'listbox', 'menu', 'menu-button', 'menu-item', 'menu-list',
  'message-bar', 'option', 'progress-bar', 'radio', 'radio-group',
  'rating-display', 'slider', 'spinner', 'switch', 'tab', 'tablist',
  'text', 'text-input', 'textarea', 'toggle-button', 'tooltip', 'tree', 'tree-item',
].map((n) => `fluent-${n}`)

/** 检查官方组件是否全部注册成功 */
export function checkFluentRegistered() {
  return FLUENT_TAGS.filter((tag) => !customElements.get(tag))
}
