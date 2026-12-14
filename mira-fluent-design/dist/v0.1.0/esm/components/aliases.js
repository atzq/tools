/**
 * 语义化别名组件：为常见变体提供更直观的标签名。
 * 它们复用已实现组件的全部行为与视觉效果。
 */
import { define } from '../core/base.js'
import {
  MfdButton, MfdIconButton, MfdCheckbox, MfdRadio, MfdInput, MfdSearchBox,
  MfdComboBox, MfdSelect, MfdProgressRing, MfdProgressBar, MfdInfoBadge, MfdAvatar,
} from './basic.js'
import { MfdCard, MfdList, MfdTable, MfdTree, MfdPager, MfdFlipView, MfdScroller } from './display.js'
import { MfdPivot, MfdSegmented } from './navigation.js'
import { MfdDatePicker, MfdTimePicker, MfdColorPicker, MfdAcrylic } from './advanced.js'

/** 创建带预设属性的别名元素 */
function preset(tag, Base, defaults = {}) {
  class Alias extends Base {
    connectedCallback() {
      Object.entries(defaults).forEach(([key, value]) => {
        if (!this.hasAttribute(key)) this.setAttribute(key, value)
      })
      super.connectedCallback()
    }
  }
  define(tag, Alias)
  return Alias
}

/* 按钮变体 */
export const MfdPrimaryButton = preset('mfd-primary-button', MfdButton, { variant: 'primary' })
export const MfdTransparentButton = preset('mfd-transparent-button', MfdButton, { variant: 'transparent' })
export const MfdToggleButton = preset('mfd-toggle-button', MfdButton, { variant: 'toggle' })
export const MfdHyperlinkButton = preset('mfd-hyperlink-button', MfdButton, { variant: 'link' })
export const MfdDropDownButton = preset('mfd-drop-down-button', MfdButton, { variant: 'dropdown' })
export const MfdSplitButton = preset('mfd-split-button', MfdButton, { variant: 'dropdown' })
export const MfdPillButton = preset('mfd-pill-button', MfdButton, { pill: '' })
export const MfdToolButton = preset('mfd-tool-button', MfdIconButton, { variant: 'transparent' })
export const MfdPrimaryToolButton = preset('mfd-primary-tool-button', MfdIconButton, { variant: 'primary' })

/* 输入变体 */
export const MfdCheckBox = preset('mfd-check-box', MfdCheckbox)
export const MfdRadioButton = preset('mfd-radio-button', MfdRadio)
export const MfdLineEdit = preset('mfd-line-edit', MfdInput)
export const MfdPasswordBox = preset('mfd-password-box', MfdInput, { password: '' })
export const MfdEditableComboBox = preset('mfd-editable-combo-box', MfdComboBox, { editable: '' })
export const MfdModelComboBox = preset('mfd-model-combo-box', MfdComboBox)
export const MfdAcrylicLineEdit = preset('mfd-acrylic-line-edit', MfdInput, { 'no-border': '' })
export const MfdSearchLineEdit = preset('mfd-search-line-edit', MfdSearchBox)

/* 数据展示别名 */
export const MfdListView = preset('mfd-list-view', MfdList)
export const MfdTableView = preset('mfd-table-view', MfdTable)
export const MfdTreeView = preset('mfd-tree-view', MfdTree)
export const MfdCardWidget = preset('mfd-card-widget', MfdCard)
export const MfdSimpleCardWidget = preset('mfd-simple-card-widget', MfdCard, { 'no-padding': '' })
export const MfdElevatedCardWidget = preset('mfd-elevated-card-widget', MfdCard, { elevated: '' })
export const MfdHeaderCardWidget = preset('mfd-header-card-widget', MfdCard)
export const MfdCardGroupWidget = preset('mfd-card-group-widget', MfdCard)

/* 导航别名 */
export const MfdTabView = preset('mfd-tab-view', MfdPivot)
export const MfdSegmentedWidget = preset('mfd-segmented-widget', MfdSegmented)
export const MfdPipsPager = preset('mfd-pips-pager', MfdPager)

/* 反馈别名 */
export const MfdIndeterminateProgressBar = preset('mfd-indeterminate-progress-bar', MfdProgressBar, { indeterminate: '' })
export const MfdIndeterminateProgressRing = preset('mfd-indeterminate-progress-ring', MfdProgressRing, { indeterminate: '' })
export const MfdDotInfoBadge = preset('mfd-dot-info-badge', MfdInfoBadge, { type: 'dot' })
export const MfdIconInfoBadge = preset('mfd-icon-info-badge', MfdInfoBadge, { type: 'accent' })
export const MfdHorizontalFlipView = preset('mfd-horizontal-flip-view', MfdFlipView)
export const MfdVerticalFlipView = preset('mfd-vertical-flip-view', MfdFlipView, { vertical: '' })
export const MfdScrollArea = preset('mfd-scroll-area', MfdScroller)
export const MfdAcrylicFlyout = preset('mfd-acrylic-flyout', MfdAcrylic)
export const MfdAcrylicLabel = preset('mfd-acrylic-label', MfdAcrylic)
export const MfdImageLabel = preset('mfd-image-label', MfdAvatar)

/* 选择器别名 */
export const MfdCalendarPicker = preset('mfd-calendar-picker', MfdDatePicker)
export const MfdFastCalendarPicker = preset('mfd-fast-calendar-picker', MfdDatePicker)
export const MfdDateTimePicker = preset('mfd-date-time-picker', MfdDatePicker)
export const MfdAmTimePicker = preset('mfd-am-time-picker', MfdTimePicker)
export const MfdCycleListWidget = preset('mfd-cycle-list-widget', MfdTimePicker)
export const MfdColorDialog = preset('mfd-color-dialog', MfdColorPicker)
export const MfdComboBoxAlias = preset('mfd-combo-box-widget', MfdComboBox)
export const MfdSelectWidget = preset('mfd-select-widget', MfdSelect)

export const ALIASES = [
  'mfd-primary-button', 'mfd-transparent-button', 'mfd-toggle-button', 'mfd-hyperlink-button',
  'mfd-drop-down-button', 'mfd-split-button', 'mfd-pill-button', 'mfd-tool-button', 'mfd-primary-tool-button',
  'mfd-check-box', 'mfd-radio-button', 'mfd-line-edit', 'mfd-password-box', 'mfd-editable-combo-box',
  'mfd-model-combo-box', 'mfd-acrylic-line-edit', 'mfd-search-line-edit',
  'mfd-list-view', 'mfd-table-view', 'mfd-tree-view', 'mfd-card-widget', 'mfd-simple-card-widget',
  'mfd-elevated-card-widget', 'mfd-header-card-widget', 'mfd-card-group-widget',
  'mfd-tab-view', 'mfd-segmented-widget', 'mfd-pips-pager',
  'mfd-indeterminate-progress-bar', 'mfd-indeterminate-progress-ring', 'mfd-dot-info-badge',
  'mfd-icon-info-badge', 'mfd-horizontal-flip-view', 'mfd-vertical-flip-view', 'mfd-scroll-area',
  'mfd-acrylic-flyout', 'mfd-acrylic-label', 'mfd-image-label',
  'mfd-calendar-picker', 'mfd-fast-calendar-picker', 'mfd-date-time-picker', 'mfd-am-time-picker',
  'mfd-cycle-list-widget', 'mfd-color-dialog', 'mfd-combo-box-widget', 'mfd-select-widget',
]
