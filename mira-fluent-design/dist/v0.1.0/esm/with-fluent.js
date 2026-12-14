/**
 * 全量入口（含官方 Fluent Web Components 底层）——用于 CDN / 原生 HTML 单文件场景。
 * 相比 index.js（仅本项目 mfd-* 组件），本入口额外：
 *   1. import 官方 web-components-all.js，注册全部 <fluent-*> 元素；
 *   2. 主题桥接：官方组件的 hover/pressed/selected 等品牌态跟随本项目明暗模式与强调色。
 * 二者打包进同一个 ESM 单文件，因此 CDN 引入本文件后无需任何额外依赖。
 */
import './fluent-theme.js'
import { bindFluentThemeToMira } from './fluent-theme.js'
export * from './index.js'

// 自动把官方主题纳入项目主题体系（主题切换时官方 <fluent-*> 同步变色）
if (typeof document !== 'undefined') bindFluentThemeToMira()
