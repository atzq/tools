/**
 * mira-fluent — Fluent 风格 Web Components 组件库
 *
 * 用法一（原生）：
 *   import 'mira-fluent'
 *   <mfd-button variant="primary">按钮</mfd-button>
 *
 * 用法二（Vue 3）：
 *   import { MiraVue } from 'mira-fluent'
 *   app.use(MiraVue)
 */
import './theme.css'

import { MiraElement, define, baseStyles, css, TAG_PREFIX } from './core/base.js'
import { MiraTheme, PRESET_COLORS, deriveAccent, hexToHsv, hsvToHex } from './core/theme.js'
import { icon, icons } from './core/icons.js'
import * as utils from './core/utils.js'

import * as basic from './components/basic.js'
import * as display from './components/display.js'
import * as navigation from './components/navigation.js'
import * as feedback from './components/feedback.js'
import * as advanced from './components/advanced.js'
import * as layout from './components/layout.js'
import * as desktop from './components/desktop.js'
import * as appkit from './components/appkit.js'
import * as scrollbar from './components/scrollbar.js'
import * as aliases from './components/aliases.js'

export * from './core/base.js'
export * from './core/theme.js'
export * from './core/icons.js'
export * from './core/utils.js'
export * from './core/auto-scrollbar.js'
export * from './components/basic.js'
export * from './components/display.js'
export * from './components/navigation.js'
export * from './components/feedback.js'
export * from './components/advanced.js'
export * from './components/layout.js'
export * from './components/desktop.js'
export * from './components/appkit.js'
export * from './components/scrollbar.js'
export * from './components/aliases.js'

/** 组件清单：用于文档站与自动注册 */
export const COMPONENTS = {
  mfdButton: 'mfd-button',
  mfdIconButton: 'mfd-icon-button',
  mfdInput: 'mfd-input',
  mfdTextarea: 'mfd-textarea',
  mfdSearchBox: 'mfd-search-box',
  mfdCheckbox: 'mfd-checkbox',
  mfdRadio: 'mfd-radio',
  mfdSwitch: 'mfd-switch',
  mfdSlider: 'mfd-slider',
  mfdSpinBox: 'mfd-spin-box',
  mfdComboBox: 'mfd-combo-box',
  mfdSelect: 'mfd-select',
  mfdTag: 'mfd-tag',
  mfdInfoBadge: 'mfd-info-badge',
  mfdAvatar: 'mfd-avatar',
  mfdDivider: 'mfd-divider',
  mfdProgressBar: 'mfd-progress-bar',
  mfdProgressRing: 'mfd-progress-ring',
  mfdLoading: 'mfd-loading',
  mfdCard: 'mfd-card',
  mfdList: 'mfd-list',
  mfdListItem: 'mfd-list-item',
  mfdTable: 'mfd-table',
  mfdTree: 'mfd-tree',
  mfdPager: 'mfd-pager',
  mfdBreadcrumb: 'mfd-breadcrumb',
  mfdExpander: 'mfd-expander',
  mfdStacked: 'mfd-stacked',
  mfdStackedItem: 'mfd-stacked-item',
  mfdScroller: 'mfd-scroller',
  mfdScrollbar: 'mfd-scrollbar',
  mfdFlipView: 'mfd-flip-view',
  mfdFlipItem: 'mfd-flip-item',
  mfdNavigation: 'mfd-navigation',
  mfdNavItem: 'mfd-nav-item',
  mfdNavSeparator: 'mfd-nav-separator',
  mfdNavHeader: 'mfd-nav-header',
  mfdPivot: 'mfd-pivot',
  mfdPivotItem: 'mfd-pivot-item',
  mfdSegmented: 'mfd-segmented',
  mfdMenu: 'mfd-menu',
  mfdMenuItem: 'mfd-menu-item',
  mfdCommandBar: 'mfd-command-bar',
  mfdSeparator: 'mfd-separator',
  mfdTooltip: 'mfd-tooltip',
  mfdPopover: 'mfd-popover',
  mfdFlyout: 'mfd-flyout',
  mfdInfoBar: 'mfd-info-bar',
  mfdMessage: 'mfd-message',
  mfdDialog: 'mfd-dialog',
  mfdDrawer: 'mfd-drawer',
  mfdTeachingTip: 'mfd-teaching-tip',
  mfdStateTooltip: 'mfd-state-tooltip',
  mfdCalendar: 'mfd-calendar',
  mfdDatePicker: 'mfd-date-picker',
  mfdTimePicker: 'mfd-time-picker',
  mfdColorPicker: 'mfd-color-picker',
  mfdAcrylic: 'mfd-acrylic',
  mfdTitleBar: 'mfd-title-bar',
  mfdSettingsCard: 'mfd-settings-card',
  mfdDesktop: 'mfd-desktop',
  mfdDesktopIcon: 'mfd-desktop-icon',
  mfdWindow: 'mfd-window',
  mfdTaskbar: 'mfd-taskbar',
  mfdFlowGrid: 'mfd-flow-grid',
  mfdTile: 'mfd-tile',
  mfdBanner: 'mfd-banner',
  mfdKeyValue: 'mfd-key-value',
  mfdConsole: 'mfd-console',
  mfdSteps: 'mfd-steps',
  mfdDropzone: 'mfd-dropzone',
  mfdRow: 'mfd-row',
  mfdCol: 'mfd-col',
  mfdContainer: 'mfd-container',
  mfdHeader: 'mfd-header',
  mfdAside: 'mfd-aside',
  mfdMain: 'mfd-main',
  mfdFooter: 'mfd-footer',
  mfdForm: 'mfd-form',
  mfdFormItem: 'mfd-form-item',
  mfdSplit: 'mfd-split',
  mfdSplitPane: 'mfd-split-pane',
  mfdPanel: 'mfd-panel',
}

/** 主题与命令式 API */
export const Mira = {
  theme: MiraTheme,
  message: feedback.MiraMessage,
  infoBar: feedback.MfdInfoBar,
  messageBox: feedback.MiraMessageBox,
  icon,
  icons,
}

/** Vue 3 插件 */
export const MiraVue = {
  install(app, options = {}) {
    app.config.compilerOptions ||= {}
    app.config.compilerOptions.isCustomElement = (tag) =>
      tag.startsWith(TAG_PREFIX) || !!options.isCustomElement?.(tag)
    MiraTheme.init(options.theme)
    app.config.globalProperties.$mira = Mira
    app.provide('mira', Mira)
  },
}

/** 自动初始化主题 */
if (typeof document !== 'undefined') {
  MiraTheme.init()
}

export default {
  ...COMPONENTS,
  MiraElement,
  MiraTheme,
  MiraVue,
  Mira,
  ...utils,
}
