/**
 * 自绘线性图标集（24x24, currentColor）
 * 不依赖任何第三方图标资源。
 */

const p = (d, extra = '') => `<path d="${d}" ${extra}/>`

export const icons = {
  chevronDown: p('M6 9l6 6 6-6'),
  chevronUp: p('M6 15l6-6 6 6'),
  chevronLeft: p('M15 6l-6 6 6 6'),
  chevronRight: p('M9 6l6 6-6 6'),
  chevronDownSmall: p('M8 10l4 4 4-4'),
  caretDown: '<path d="M7 10h10l-5 6z" fill="currentColor" stroke="none"/>',
  check: p('M5 13l4 4L19 7'),
  checkCircle: p('M12 3a9 9 0 100 18 9 9 0 000-18zM8 12l3 3 5-6'),
  close: p('M6 6l12 12M18 6L6 18'),
  add: p('M12 5v14M5 12h14'),
  subtract: p('M5 12h14'),
  remove: p('M5 12h14'),
  search: p('M11 4a7 7 0 105.2 11.7L20 19.5M11 4a7 7 0 00-7 7') ,
  more: '<circle cx="5" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/>',
  moreVertical: '<circle cx="12" cy="5" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.6" fill="currentColor" stroke="none"/>',
  settings: p('M12 15.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7z') + p('M19.4 15a1.7 1.7 0 00.3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 00-1.9-.3 1.7 1.7 0 00-1 1.6v.2h-4V21a1.7 1.7 0 00-1-1.6 1.7 1.7 0 00-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 00.3-1.9 1.7 1.7 0 00-1.6-1H3V11h.2a1.7 1.7 0 001.6-1 1.7 1.7 0 00-.3-1.9L4.2 8 7 5.2l.1.1a1.7 1.7 0 001.9.3A1.7 1.7 0 0010 4V3.8h4V4a1.7 1.7 0 001 1.6 1.7 1.7 0 001.9-.3l.1-.1L19.8 8l-.1.1a1.7 1.7 0 00-.3 1.9 1.7 1.7 0 001.6 1H21v4h-.2a1.7 1.7 0 00-1.4 1z'),
  home: p('M4 11l8-7 8 7v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-8zM9 21v-7h6v7'),
  apps: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5L12 13l8.5-6.5"/>',
  chat: p('M4 5h16v11H9l-5 4V5z'),
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  person: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0114 0"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M3 19a6 6 0 0112 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14a5 5 0 015 5"/>',
  heart: p('M12 20s-8-5-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 9c0 6-8 11-8 11z'),
  star: p('M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9z'),
  bell: p('M18 16v-5a6 6 0 10-12 0v5l-2 2h16l-2-2zM10 21h4'),
  sun: p('M12 7a5 5 0 100 10 5 5 0 000-10zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4'),
  moon: p('M20 15.5A8.5 8.5 0 018.5 4a8.5 8.5 0 1011.5 11.5z'),
  play: '<path d="M8 5l11 7-11 7z" fill="currentColor" stroke="none"/>',
  pause: '<rect x="7" y="5" width="3.5" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="13.5" y="5" width="3.5" height="14" rx="1" fill="currentColor" stroke="none"/>',
  refresh: p('M20 11a8 8 0 10-2.3 6.7M20 5v6h-6'),
  arrowRight: p('M5 12h14M13 6l6 6-6 6'),
  arrowLeft: p('M19 12H5M11 18l-6-6 6-6'),
  arrowUp: p('M12 19V5M6 11l6-6 6 6'),
  arrowDown: p('M12 5v14M6 13l6 6 6-6'),
  delete: p('M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5'),
  edit: p('M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4'),
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 00-2-2H5a2 2 0 00-2 2v9a2 2 0 002 2h3"/>',
  save: '<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v6h8V4M8 20v-7h8v7"/>',
  folder: p('M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z'),
  file: p('M6 3h8l5 5v13H6zM14 3v5h5'),
  download: p('M12 3v12M7 11l5 5 5-5M4 20h16'),
  upload: p('M12 17V5M7 10l5-5 5 5M4 20h16'),
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.2"/>',
  warning: p('M12 3l10 18H2zM12 9v5M12 17.5v.2'),
  error: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
  success: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
  question: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 0c0 2-2.5 2-2.5 4M12 17v.2"/>',
  menu: p('M4 7h16M4 12h16M4 17h16'),
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  list: p('M9 6h11M9 12h11M9 18h11M4 6h.2M4 12h.2M4 18h.2'),
  filter: p('M4 6h16l-6 7v6l-4 2v-8z'),
  sort: p('M7 4v16M4 17l3 3 3-3M17 20V4M14 7l3-3 3 3'),
  zoom: '<circle cx="11" cy="11" r="6"/><path d="M15.5 15.5L20 20M9 11h4M11 9v4"/>',
  fullScreen: p('M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'),
  minimize: p('M5 12h14'),
  maximize: '<rect x="5" y="5" width="14" height="14" rx="1"/>',
  restore: '<rect x="7" y="7" width="12" height="12" rx="1"/><path d="M4 17V5a1 1 0 011-1h12"/>',
  closeWindow: p('M6 6l12 12M18 6L6 18'),
  eye: p('M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6z') + '<circle cx="12" cy="12" r="2.5"/>',
  eyeOff: p('M4 4l16 16M9.5 6.4A10 10 0 0112 6c6 0 10 6 10 6a17 17 0 01-3 3.5M6.2 8.2C3.5 9.9 2 12 2 12s4 6 10 6a9.6 9.6 0 003.6-.7M10 10a2.8 2.8 0 004 4'),
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/>',
  unlock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 017.5-2"/>',
  link: p('M10 14a4 4 0 006 .5l2-2a4 4 0 00-5.7-5.7l-1.2 1.2M14 10a4 4 0 00-6-.5l-2 2A4 4 0 0011.7 17l1.2-1.2'),
  external: p('M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5'),
  code: p('M9 7l-5 5 5 5M15 7l5 5-5 5'),
  terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M13 15h4"/>',
  brush: p('M14 4l6 6-8 8H6v-6zM4 20c0-1 1-2 2-2s2 1 2 2H4z'),
  palette: p('M12 3a9 9 0 000 18c1.5 0 2-1 1.2-2-.8-1 0-2 1.3-2H17a4 4 0 004-4c0-5-4-10-9-10z') + '<circle cx="7.5" cy="11" r="1" fill="currentColor" stroke="none"/><circle cx="10" cy="7" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="7.5" r="1" fill="currentColor" stroke="none"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  history: p('M4 11a8 8 0 112.5 6M4 5v6h6M12 8v4l3 2'),
  trash: p('M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5'),
  tag: p('M4 12l8-8h7v7l-8 8z') + '<circle cx="15.5" cy="8.5" r="1"/>',
  bookmark: p('M6 4h12v17l-6-4-6 4z'),
  thumbUp: p('M7 10v11H4a1 1 0 01-1-1v-9a1 1 0 011-1h3zM7 10l4-7a2 2 0 013 2l-1 5h5a2 2 0 012 2.4l-1.5 7A2 2 0 0117.6 21H7'),
  camera: '<rect x="3" y="7" width="18" height="14" rx="2"/><circle cx="12" cy="14" r="3.5"/><path d="M8 7l1.5-3h5L16 7"/>',
  mic: '<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
  volume: p('M4 9h4l5-4v14l-5-4H4zM17 9a4 4 0 010 6M19.5 6a8 8 0 010 12'),
  wifi: p('M2 9a15 15 0 0120 0M5 12.5a10 10 0 0114 0M8.5 16a5 5 0 017 0M12 19.5v.2'),
  power: p('M12 3v9M6.5 6.5a8 8 0 1011 0'),
  print: '<path d="M7 8V3h10v5M7 17H5a2 2 0 01-2-2v-5a2 2 0 012-2h14a2 2 0 012 2v5a2 2 0 01-2 2h-2"/><rect x="7" y="14" width="10" height="7" rx="1"/>',
  cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M3 4h2l2.5 11h11L21 7H6"/>',
  emoji: '<circle cx="12" cy="12" r="9"/><path d="M8 14a5 5 0 008 0M9 9h.2M15 9h.2"/>',
  text: p('M5 6h14M12 6v14M9 20h6'),
  bold: p('M8 4h5a4 4 0 010 8H8zM8 12h6a4 4 0 010 8H8z'),
  italic: p('M10 4h8M6 20h8M14 4l-4 16'),
  underline: p('M7 4v8a5 5 0 0010 0V4M5 20h14'),
  alignLeft: p('M4 6h16M4 10h10M4 14h16M4 18h10'),
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="M3 17l5-5 4 4 3-3 6 6"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>',
  replay10: '<path d="M4.5 10a8 8 0 1 1-.3 4"/><path d="M4.5 4.5v5.5H10"/><text x="12" y="16.5" text-anchor="middle" font-size="8" font-weight="600" fill="currentColor" stroke="none">10</text>',
  forward10: '<path d="M19.5 10a8 8 0 1 0 .3 4"/><path d="M19.5 4.5v5.5H14"/><text x="12" y="16.5" text-anchor="middle" font-size="8" font-weight="600" fill="currentColor" stroke="none">10</text>',
  rotateLeft: '<path d="M4.5 10a8 8 0 1 1-.3 4"/><path d="M4.5 4.5v5.5H10"/>',
  rotateRight: '<path d="M19.5 10a8 8 0 1 0 .3 4"/><path d="M19.5 4.5v5.5H14"/>',
  music: p('M9 18V6l11-2v12M9 18a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0zM20 16a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z'),
  previous: '<path d="M7 5v14" stroke-width="2"/><path d="M19 5L9 12l10 7z" fill="currentColor" stroke="none"/>',
  next: '<path d="M17 5v14" stroke-width="2"/><path d="M5 5l10 7-10 7z" fill="currentColor" stroke="none"/>',
  shuffle: p('M4 6h4l9 12h3M17 4l3 2-3 2M4 18h4l3-4M14 10l3-4h3M17 16l3 2-3 2'),
  repeat: p('M17 3l3 3-3 3M20 6H7a3 3 0 00-3 3v1M7 21l-3-3 3-3M4 18h13a3 3 0 003-3v-1'),
  album: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3a9 9 0 019 9" opacity=".4"/>',
  location: p('M12 21s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12z') + '<circle cx="12" cy="9" r="2.5"/>',
  phone: p('M6 3h4l2 5-2.5 1.5a12 12 0 005 5L16 12l5 2v4a2 2 0 01-2 2A16 16 0 014 6a2 2 0 012-3z'),
  send: p('M3 11l18-8-8 18-2.5-7.5zM10.5 13.5L21 3'),
  logout: p('M10 4H5a2 2 0 00-2 2v12a2 2 0 002 2h5M14 8l4 4-4 4M18 12H8'),
  login: p('M14 4h5a2 2 0 012 2v12a2 2 0 01-2 2h-5M10 8l-4 4 4 4M6 12h10'),
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.6 2.6 0 015 .8c0 2-2.5 2.2-2.5 4.2M12 17.5v.2"/>',
  feedback: p('M4 5h16v12H9l-5 4zM8 9h8M8 13h5'),
  rocket: p('M14 4c4 0 6 2 6 6 0 5-6 9-9 10l-3-3c1-3 5-9 6-13zM9 15l-4 1 1-4M14.5 9.5h.2'),
  sparkle: p('M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 17l.7 1.3L21 19l-1.3.7L19 21l-.7-1.3L17 19l1.3-.7z'),
  drag: '<circle cx="9" cy="6" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="6" r="1.3" fill="currentColor" stroke="none"/><circle cx="9" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="9" cy="18" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="18" r="1.3" fill="currentColor" stroke="none"/>',
  // 桌面外壳专用
  windows: '<path d="M4 7.4 11 6v5H4zM12.5 5.8 20.5 4.5V11h-8zM4 12h7v5L4 15.6zM12.5 12h8v6.5L12.5 17z" fill="currentColor" stroke="none"/>',
  battery: '<rect x="3" y="8" width="15" height="8" rx="2" fill="currentColor" stroke="none"/><rect x="19" y="10.5" width="2" height="3" rx="1" fill="currentColor" stroke="none"/>',
  tray: p('M4 15h5l1.5 2h3L15 15h5'),
  translate: '<path d="M4 6h9M8.5 4v2M13 12l4 4M17 16l2 2M14 20l3-3M6 11c0 4 3 7 7 8M10 8c1 4 4 7 8 8"/>',
  bulb: p('M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5.9 1.1 1 1.6h5c.1-.5.4-1.1 1-1.6A6 6 0 0012 3z'),
  gripVertical: '<circle cx="12" cy="5" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.3" fill="currentColor" stroke="none"/>',
}

export function icon(name, size = 16, extra = '') {
  const body = icons[name] || icons.question
  return `<svg class="mfd-icon ${extra}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`
}

/**
 * 经典 Windows 徽标：四个圆角方块（2×2，中间留白十字），蓝色层次渐变。
 * 无透视倾斜，彩色填充（不随 currentColor），用于任务栏「开始」按钮。
 */
export function windowsLogo(size = 20) {
  return `<svg class="mfd-win-logo" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="2.4" y="2.4" width="9" height="9" rx="0.7" fill="#35C2EF"/>
    <rect x="12.6" y="2.4" width="9" height="9" rx="0.7" fill="#0E9FD9"/>
    <rect x="2.4" y="12.6" width="9" height="9" rx="0.7" fill="#0B8FCE"/>
    <rect x="12.6" y="12.6" width="9" height="9" rx="0.7" fill="#0078C4"/>
  </svg>`
}

export default icon
