var be = Object.defineProperty;
var ge = (o, t, e) => t in o ? be(o, t, { enumerable: !0, configurable: !0, writable: !0, value: e }) : o[t] = e;
var N = (o, t, e) => ge(o, typeof t != "symbol" ? t + "" : t, e);
const ve = "mfd-", m = (
  /* css */
  `
  :host {
    box-sizing: border-box;
    display: inline-block;
    font-family: var(--mfd-font);
    font-size: var(--mfd-font-size);
    line-height: var(--mfd-line-height);
    color: var(--mfd-text);
    -webkit-font-smoothing: antialiased;
    vertical-align: middle;
  }
  :host([hidden]) { display: none !important; }
  :host([disabled]) { cursor: not-allowed; }
  *, *::before, *::after { box-sizing: border-box; }
  button, input, textarea, select { font: inherit; color: inherit; }
  button { border: 0; margin: 0; padding: 0; background: none; cursor: pointer; }
  :focus-visible { outline: 2px solid var(--mfd-accent); outline-offset: 2px; }
  ::selection { background: var(--mfd-accent); color: #fff; }
`
);
class u extends HTMLElement {
  constructor() {
    super();
    N(this, "_onThemeChange", () => {
      this._rendered && this.update?.();
    });
    this.attachShadow({ mode: "open" }), this._connected = !1, this._rendered = !1, this._uid = `mfd-${Math.random().toString(36).slice(2, 9)}`;
  }
  static get observedAttributes() {
    return [];
  }
  connectedCallback() {
    this._connected = !0, this._rendered || (this.render(), this._rendered = !0), document.addEventListener("mfd-themechange", this._onThemeChange);
  }
  disconnectedCallback() {
    this._connected = !1, document.removeEventListener("mfd-themechange", this._onThemeChange), this.unbind?.();
  }
  attributeChangedCallback(e, i, s) {
    i !== s && (this.sync?.(e, s, i), this._rendered && this.update?.());
  }
  /** 子类覆盖，返回 shadow DOM 的 HTML 字符串 */
  html() {
    return `<style>${m}</style><slot></slot>`;
  }
  render() {
    this.shadowRoot.innerHTML = this.html(), this.bind?.();
  }
  update() {
    if (!this._connected) return;
    const e = this.shadowRoot.activeElement, i = e?.dataset?.focusId, s = e?.selectionStart;
    if (this.shadowRoot.innerHTML = this.html(), this.bind?.(), i) {
      const r = this.shadowRoot.querySelector(`[data-focus-id="${i}"]`);
      if (r && (r.focus(), s != null && r.setSelectionRange))
        try {
          r.setSelectionRange(s, s);
        } catch {
        }
    }
  }
  $(e, i = this.shadowRoot) {
    return i ? i.querySelector(e) : null;
  }
  $$(e, i = this.shadowRoot) {
    return i ? Array.from(i.querySelectorAll(e)) : [];
  }
  emit(e, i = {}, s = {}) {
    this.dispatchEvent(new CustomEvent(e, {
      detail: i,
      bubbles: s.bubbles !== !1,
      composed: s.composed !== !1,
      cancelable: !!s.cancelable
    }));
  }
  has(e) {
    return this.hasAttribute(e) && this.getAttribute(e) !== "false";
  }
  getBool(e, i = !1) {
    if (!this.hasAttribute(e)) return i;
    const s = this.getAttribute(e);
    return s === "" || s === "true";
  }
  getNum(e, i = 0) {
    const s = parseFloat(this.getAttribute(e));
    return Number.isFinite(s) ? s : i;
  }
  /** 把属性同步为 DOM 属性，便于 Vue 传入对象/数组 */
  reflectProperty(e) {
    this[e] !== void 0 && this.getAttribute(e) === null && this.setAttribute(e, String(this[e]));
  }
}
function f(o, t) {
  return customElements.get(o) || customElements.define(o, t), t;
}
function oo(o, ...t) {
  return o.reduce((e, i, s) => e + i + (t[s] ?? ""), "");
}
const ro = (
  /* css */
  `
  .mfd-interactive {
    transition: background-color var(--mfd-duration-fast) var(--mfd-ease-fast),
                border-color var(--mfd-duration-fast) var(--mfd-ease-fast),
                color var(--mfd-duration-fast) var(--mfd-ease-fast),
                transform var(--mfd-duration-fast) var(--mfd-ease-fast),
                box-shadow var(--mfd-duration-fast) var(--mfd-ease-fast);
  }
  :host(:not([disabled])) .mfd-interactive:active { transform: translateY(1px); }
`
), pt = "#009faa", _t = "#FF8C00", xe = [
  "#FFB900",
  "#FF8C00",
  "#F7630C",
  "#E81123",
  "#E74856",
  "#EA005E",
  "#C30052",
  "#E3008C",
  "#BF0077",
  "#C239B3",
  "#9A0089",
  "#0078D7",
  "#0063B1",
  "#0067B8",
  "#005A9E",
  "#3B96D6",
  "#107C10",
  "#00B294",
  "#009faa",
  "#008272",
  "#004B50",
  "#0F6CBD",
  "#5B5FC7",
  "#8764B8"
], zt = (o, t = 0, e = 1) => Math.min(e, Math.max(t, o));
function ye(o) {
  let t = String(o || "").trim().replace("#", "");
  return t.length === 3 && (t = t.split("").map((e) => e + e).join("")), /^[0-9a-fA-F]{6}$/.test(t) || (t = "009faa"), {
    r: parseInt(t.slice(0, 2), 16) / 255,
    g: parseInt(t.slice(2, 4), 16) / 255,
    b: parseInt(t.slice(4, 6), 16) / 255
  };
}
function we({ r: o, g: t, b: e }) {
  const i = (s) => Math.round(zt(s) * 255).toString(16).padStart(2, "0");
  return `#${i(o)}${i(t)}${i(e)}`.toUpperCase();
}
function ke(o) {
  const { r: t, g: e, b: i } = ye(o), s = Math.max(t, e, i), r = Math.min(t, e, i), a = s - r;
  let n = 0;
  return a !== 0 && (s === t ? n = (e - i) / a % 6 : s === e ? n = (i - t) / a + 2 : n = (t - e) / a + 4, n *= 60, n < 0 && (n += 360)), { h: n, s: s === 0 ? 0 : a / s, v: s };
}
function R(o, t, e) {
  t = zt(t), e = zt(e);
  const i = e * t, s = i * (1 - Math.abs(o / 60 % 2 - 1)), r = e - i;
  let a = 0, n = 0, l = 0;
  return o < 60 ? [a, n, l] = [i, s, 0] : o < 120 ? [a, n, l] = [s, i, 0] : o < 180 ? [a, n, l] = [0, i, s] : o < 240 ? [a, n, l] = [0, s, i] : o < 300 ? [a, n, l] = [s, 0, i] : [a, n, l] = [i, 0, s], we({ r: a + r, g: n + r, b: l + r });
}
function Nt(o) {
  const { h: t, s: e, v: i } = ke(o), s = {
    PRIMARY: R(t, e * 0.84, 1),
    DARK_1: R(t, e * 0.84, 0.9),
    DARK_2: R(t, e * 0.84 * 0.977, 0.82),
    DARK_3: R(t, e * 0.84 * 0.95, 0.7),
    LIGHT_1: R(t, e * 0.84 * 0.92, 1),
    LIGHT_2: R(t, e * 0.84 * 0.78, 1),
    LIGHT_3: R(t, e * 0.84 * 0.65, 1)
  };
  return { light: {
    PRIMARY: R(t, e, i),
    DARK_1: R(t, e, i * 0.75),
    DARK_2: R(t, e * 1.05, i * 0.5),
    DARK_3: R(t, e * 1.1, i * 0.4),
    LIGHT_1: R(t, e, Math.min(1, i * 1.05)),
    LIGHT_2: R(t, e * 0.75, Math.min(1, i * 1.05)),
    LIGHT_3: R(t, e * 0.65, Math.min(1, i * 1.05))
  }, dark: s };
}
const $e = {
  "--mfd-bg": "#f3f3f3",
  "--mfd-bg-elevated": "#ffffff",
  "--mfd-surface": "rgba(255,255,255,0.70)",
  "--mfd-surface-hover": "rgba(249,249,249,0.50)",
  "--mfd-surface-active": "rgba(249,249,249,0.30)",
  "--mfd-surface-strong": "#ffffff",
  "--mfd-border": "rgba(0,0,0,0.073)",
  "--mfd-border-strong": "rgba(0,0,0,0.183)",
  "--mfd-border-subtle": "rgba(0,0,0,0.06)",
  "--mfd-text": "#000000",
  "--mfd-text-secondary": "rgba(0,0,0,0.6063)",
  "--mfd-text-tertiary": "rgba(0,0,0,0.43)",
  "--mfd-text-disabled": "rgba(0,0,0,0.36)",
  "--mfd-menu-bg": "#f9f9f9",
  "--mfd-nav-bg": "#f3f3f3",
  "--mfd-nav-border": "#e5e5e5",
  "--mfd-card-bg": "rgba(255,255,255,0.70)",
  "--mfd-flyout-bg": "#ffffff",
  "--mfd-dialog-bg": "#ffffff",
  "--mfd-dialog-button-bg": "#f3f3f3",
  "--mfd-overlay": "rgba(255,255,255,0.60)",
  "--mfd-hover-color": "rgba(0,0,0,0.06)",
  "--mfd-press-color": "rgba(0,0,0,0.11)",
  "--mfd-shadow-color": "rgba(0,0,0,0.12)",
  "--mfd-info-bg": "rgb(244,244,244)",
  "--mfd-success-bg": "rgb(223,246,221)",
  "--mfd-warning-bg": "rgb(255,244,206)",
  "--mfd-error-bg": "rgb(253,231,233)",
  "--mfd-success-fg": "#0f7b0f",
  "--mfd-warning-fg": "#9d5d00",
  "--mfd-error-fg": "#c42b1c",
  "--mfd-scroll-groove": "transparent",
  "--mfd-scroll-thumb": "rgba(144,147,153,0.3)",
  "--mfd-scroll-thumb-hover": "rgba(144,147,153,0.5)",
  "--mfd-slider-groove": "rgba(0,0,0,0.392)",
  /* 桌面应用外壳 */
  "--mfd-window-bg": "rgba(249,249,249,0.94)",
  "--mfd-window-mica": "rgba(248,248,248,0.76)",
  "--mfd-window-border": "rgba(0,0,0,0.09)",
  "--mfd-window-shadow": "0 10px 28px rgba(0,0,0,0.16), 0 2px 6px rgba(0,0,0,0.08)",
  "--mfd-window-shadow-active": "0 22px 56px rgba(0,0,0,0.26), 0 4px 14px rgba(0,0,0,0.12)",
  "--mfd-taskbar-bg": "rgba(243,243,243,0.84)",
  "--mfd-taskbar-border": "rgba(0,0,0,0.07)",
  "--mfd-taskbar-hover": "rgba(0,0,0,0.06)",
  "--mfd-desktop-label": "#ffffff",
  "--mfd-desktop-veil": "linear-gradient(160deg, rgba(0,0,0,0.16), rgba(0,0,0,0.03) 45%, rgba(0,0,0,0.22))"
}, _e = {
  "--mfd-bg": "#202020",
  "--mfd-bg-elevated": "#2b2b2b",
  "--mfd-surface": "rgba(255,255,255,0.0605)",
  "--mfd-surface-hover": "rgba(255,255,255,0.0837)",
  "--mfd-surface-active": "rgba(255,255,255,0.0326)",
  "--mfd-surface-strong": "#2b2b2b",
  "--mfd-border": "rgba(255,255,255,0.053)",
  "--mfd-border-strong": "rgba(255,255,255,0.08)",
  "--mfd-border-subtle": "rgba(255,255,255,0.04)",
  "--mfd-text": "#ffffff",
  "--mfd-text-secondary": "rgba(255,255,255,0.786)",
  "--mfd-text-tertiary": "rgba(255,255,255,0.60)",
  "--mfd-text-disabled": "rgba(255,255,255,0.3628)",
  "--mfd-menu-bg": "#2b2b2b",
  "--mfd-nav-bg": "#202020",
  "--mfd-nav-border": "#393939",
  "--mfd-card-bg": "rgba(255,255,255,0.0314)",
  "--mfd-flyout-bg": "#2b2b2b",
  "--mfd-dialog-bg": "#2b2b2b",
  "--mfd-dialog-button-bg": "#202020",
  "--mfd-overlay": "rgba(0,0,0,0.60)",
  "--mfd-hover-color": "rgba(255,255,255,0.06)",
  "--mfd-press-color": "rgba(255,255,255,0.03)",
  "--mfd-shadow-color": "rgba(0,0,0,0.45)",
  "--mfd-info-bg": "rgb(39,39,39)",
  "--mfd-success-bg": "rgb(57,61,27)",
  "--mfd-warning-bg": "rgb(67,53,25)",
  "--mfd-error-bg": "rgb(68,39,38)",
  "--mfd-success-fg": "#6ccb5f",
  "--mfd-warning-fg": "#fce100",
  "--mfd-error-fg": "#ff99a4",
  "--mfd-scroll-groove": "transparent",
  "--mfd-scroll-thumb": "rgba(144,147,153,0.4)",
  "--mfd-scroll-thumb-hover": "rgba(144,147,153,0.7)",
  "--mfd-slider-groove": "rgba(255,255,255,0.451)",
  /* 桌面应用外壳 */
  "--mfd-window-bg": "rgba(44,44,44,0.94)",
  "--mfd-window-mica": "rgba(38,38,38,0.76)",
  "--mfd-window-border": "rgba(255,255,255,0.09)",
  "--mfd-window-shadow": "0 10px 28px rgba(0,0,0,0.42), 0 2px 6px rgba(0,0,0,0.30)",
  "--mfd-window-shadow-active": "0 22px 56px rgba(0,0,0,0.58), 0 4px 14px rgba(0,0,0,0.40)",
  "--mfd-taskbar-bg": "rgba(32,32,32,0.84)",
  "--mfd-taskbar-border": "rgba(255,255,255,0.07)",
  "--mfd-taskbar-hover": "rgba(255,255,255,0.08)",
  "--mfd-desktop-label": "#ffffff",
  "--mfd-desktop-veil": "linear-gradient(160deg, rgba(0,0,0,0.30), rgba(0,0,0,0.10) 45%, rgba(0,0,0,0.36))"
}, Ae = {
  "--mfd-font": '"Segoe UI", "Microsoft YaHei", "PingFang SC", system-ui, -apple-system, sans-serif',
  "--mfd-font-size": "14px",
  "--mfd-line-height": "1.5",
  "--mfd-radius-xs": "3px",
  "--mfd-radius-sm": "4px",
  "--mfd-radius": "5px",
  "--mfd-radius-md": "6px",
  "--mfd-radius-lg": "9px",
  "--mfd-radius-pill": "999px",
  "--mfd-duration-fast": "120ms",
  "--mfd-duration-normal": "200ms",
  "--mfd-duration-slow": "400ms",
  "--mfd-ease-fast": "cubic-bezier(0, 0, 0, 1)",
  "--mfd-ease-strong": "cubic-bezier(0.13, 1.62, 0, 0.92)",
  "--mfd-ease-soft": "cubic-bezier(1, 0, 1, 1)",
  "--mfd-ease-out": "cubic-bezier(0.1, 0.9, 0.2, 1)",
  "--mfd-shadow-card": "0 5px 38px rgba(0,0,0,0.08)",
  "--mfd-shadow-flyout": "0 8px 35px rgba(0,0,0,0.16)",
  "--mfd-shadow-dialog": "0 10px 60px rgba(0,0,0,0.28)",
  "--mfd-z-popover": "1000",
  "--mfd-z-dialog": "2000",
  "--mfd-z-toast": "3000"
}, et = typeof window < "u" && window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
function ft(o) {
  return o === "auto" ? et?.matches ? "dark" : "light" : o === "dark" ? "dark" : "light";
}
let ut = "light", j = "light", I = pt, J = !1;
function Q() {
  if (typeof document > "u") return;
  const o = document.documentElement, t = ft(j);
  ut = t;
  const e = t === "dark" ? _e : $e, i = Nt(I)[t];
  Object.entries(Ae).forEach(([s, r]) => o.style.setProperty(s, r)), Object.entries(e).forEach(([s, r]) => o.style.setProperty(s, r)), o.style.setProperty("--mfd-accent", i.PRIMARY), o.style.setProperty("--mfd-accent-dark-1", i.DARK_1), o.style.setProperty("--mfd-accent-dark-2", i.DARK_2), o.style.setProperty("--mfd-accent-dark-3", i.DARK_3), o.style.setProperty("--mfd-accent-light-1", i.LIGHT_1), o.style.setProperty("--mfd-accent-light-2", i.LIGHT_2), o.style.setProperty("--mfd-accent-light-3", i.LIGHT_3), o.setAttribute("data-mfd-theme", t), o.style.colorScheme = t, document.dispatchEvent(new CustomEvent("mfd-themechange", {
    detail: { mode: t, setting: j, accent: I }
  }));
}
const xt = {
  init(o = {}) {
    const t = typeof localStorage < "u" ? localStorage.getItem("mfd-theme") : null, e = typeof localStorage < "u" ? localStorage.getItem("mfd-accent") : null;
    return j = o.mode || t || "light", o.accent || e ? (I = o.accent || e, J = !0) : (I = ft(j) === "dark" ? _t : pt, J = !1), Q(), et && !et._mfBound && (et._mfBound = !0, et.addEventListener?.("change", () => {
      j === "auto" && Q();
    })), this;
  },
  setTheme(o) {
    return j = o, typeof localStorage < "u" && localStorage.setItem("mfd-theme", o), J || (I = ft(o) === "dark" ? _t : pt), Q(), this;
  },
  toggle() {
    return this.setTheme(ut === "dark" ? "light" : "dark");
  },
  setAccent(o) {
    return I = o, J = !0, typeof localStorage < "u" && localStorage.setItem("mfd-accent", o), Q(), this;
  },
  /** 恢复当前模式的默认主题色，清除用户自定义 */
  resetAccent() {
    return J = !1, typeof localStorage < "u" && localStorage.removeItem("mfd-accent"), I = ft(j) === "dark" ? _t : pt, Q(), this;
  },
  get theme() {
    return ut;
  },
  get setting() {
    return j;
  },
  get accent() {
    return I;
  },
  get palette() {
    return Nt(I)[ut];
  }
}, b = (o, t = "") => `<path d="${o}" ${t}/>`, Mt = {
  chevronDown: b("M6 9l6 6 6-6"),
  chevronUp: b("M6 15l6-6 6 6"),
  chevronLeft: b("M15 6l-6 6 6 6"),
  chevronRight: b("M9 6l6 6-6 6"),
  chevronDownSmall: b("M8 10l4 4 4-4"),
  caretDown: '<path d="M7 10h10l-5 6z" fill="currentColor" stroke="none"/>',
  check: b("M5 13l4 4L19 7"),
  checkCircle: b("M12 3a9 9 0 100 18 9 9 0 000-18zM8 12l3 3 5-6"),
  close: b("M6 6l12 12M18 6L6 18"),
  add: b("M12 5v14M5 12h14"),
  subtract: b("M5 12h14"),
  remove: b("M5 12h14"),
  search: b("M11 4a7 7 0 105.2 11.7L20 19.5M11 4a7 7 0 00-7 7"),
  more: '<circle cx="5" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/>',
  moreVertical: '<circle cx="12" cy="5" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.6" fill="currentColor" stroke="none"/>',
  settings: b("M12 15.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7z") + b("M19.4 15a1.7 1.7 0 00.3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 00-1.9-.3 1.7 1.7 0 00-1 1.6v.2h-4V21a1.7 1.7 0 00-1-1.6 1.7 1.7 0 00-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 00.3-1.9 1.7 1.7 0 00-1.6-1H3V11h.2a1.7 1.7 0 001.6-1 1.7 1.7 0 00-.3-1.9L4.2 8 7 5.2l.1.1a1.7 1.7 0 001.9.3A1.7 1.7 0 0010 4V3.8h4V4a1.7 1.7 0 001 1.6 1.7 1.7 0 001.9-.3l.1-.1L19.8 8l-.1.1a1.7 1.7 0 00-.3 1.9 1.7 1.7 0 001.6 1H21v4h-.2a1.7 1.7 0 00-1.4 1z"),
  home: b("M4 11l8-7 8 7v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-8zM9 21v-7h6v7"),
  apps: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5L12 13l8.5-6.5"/>',
  chat: b("M4 5h16v11H9l-5 4V5z"),
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  person: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0114 0"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M3 19a6 6 0 0112 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14a5 5 0 015 5"/>',
  heart: b("M12 20s-8-5-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 9c0 6-8 11-8 11z"),
  star: b("M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9z"),
  bell: b("M18 16v-5a6 6 0 10-12 0v5l-2 2h16l-2-2zM10 21h4"),
  sun: b("M12 7a5 5 0 100 10 5 5 0 000-10zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"),
  moon: b("M20 15.5A8.5 8.5 0 018.5 4a8.5 8.5 0 1011.5 11.5z"),
  play: '<path d="M8 5l11 7-11 7z" fill="currentColor" stroke="none"/>',
  pause: '<rect x="7" y="5" width="3.5" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="13.5" y="5" width="3.5" height="14" rx="1" fill="currentColor" stroke="none"/>',
  refresh: b("M20 11a8 8 0 10-2.3 6.7M20 5v6h-6"),
  arrowRight: b("M5 12h14M13 6l6 6-6 6"),
  arrowLeft: b("M19 12H5M11 18l-6-6 6-6"),
  arrowUp: b("M12 19V5M6 11l6-6 6 6"),
  arrowDown: b("M12 5v14M6 13l6 6 6-6"),
  delete: b("M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"),
  edit: b("M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4"),
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 00-2-2H5a2 2 0 00-2 2v9a2 2 0 002 2h3"/>',
  save: '<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v6h8V4M8 20v-7h8v7"/>',
  folder: b("M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z"),
  file: b("M6 3h8l5 5v13H6zM14 3v5h5"),
  download: b("M12 3v12M7 11l5 5 5-5M4 20h16"),
  upload: b("M12 17V5M7 10l5-5 5 5M4 20h16"),
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.2"/>',
  warning: b("M12 3l10 18H2zM12 9v5M12 17.5v.2"),
  error: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
  success: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
  question: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 0c0 2-2.5 2-2.5 4M12 17v.2"/>',
  menu: b("M4 7h16M4 12h16M4 17h16"),
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  list: b("M9 6h11M9 12h11M9 18h11M4 6h.2M4 12h.2M4 18h.2"),
  filter: b("M4 6h16l-6 7v6l-4 2v-8z"),
  sort: b("M7 4v16M4 17l3 3 3-3M17 20V4M14 7l3-3 3 3"),
  zoom: '<circle cx="11" cy="11" r="6"/><path d="M15.5 15.5L20 20M9 11h4M11 9v4"/>',
  fullScreen: b("M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"),
  minimize: b("M5 12h14"),
  maximize: '<rect x="5" y="5" width="14" height="14" rx="1"/>',
  restore: '<rect x="7" y="7" width="12" height="12" rx="1"/><path d="M4 17V5a1 1 0 011-1h12"/>',
  closeWindow: b("M6 6l12 12M18 6L6 18"),
  eye: b("M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6z") + '<circle cx="12" cy="12" r="2.5"/>',
  eyeOff: b("M4 4l16 16M9.5 6.4A10 10 0 0112 6c6 0 10 6 10 6a17 17 0 01-3 3.5M6.2 8.2C3.5 9.9 2 12 2 12s4 6 10 6a9.6 9.6 0 003.6-.7M10 10a2.8 2.8 0 004 4"),
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/>',
  unlock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 017.5-2"/>',
  link: b("M10 14a4 4 0 006 .5l2-2a4 4 0 00-5.7-5.7l-1.2 1.2M14 10a4 4 0 00-6-.5l-2 2A4 4 0 0011.7 17l1.2-1.2"),
  external: b("M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"),
  code: b("M9 7l-5 5 5 5M15 7l5 5-5 5"),
  terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M13 15h4"/>',
  brush: b("M14 4l6 6-8 8H6v-6zM4 20c0-1 1-2 2-2s2 1 2 2H4z"),
  palette: b("M12 3a9 9 0 000 18c1.5 0 2-1 1.2-2-.8-1 0-2 1.3-2H17a4 4 0 004-4c0-5-4-10-9-10z") + '<circle cx="7.5" cy="11" r="1" fill="currentColor" stroke="none"/><circle cx="10" cy="7" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="7.5" r="1" fill="currentColor" stroke="none"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  history: b("M4 11a8 8 0 112.5 6M4 5v6h6M12 8v4l3 2"),
  trash: b("M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"),
  tag: b("M4 12l8-8h7v7l-8 8z") + '<circle cx="15.5" cy="8.5" r="1"/>',
  bookmark: b("M6 4h12v17l-6-4-6 4z"),
  thumbUp: b("M7 10v11H4a1 1 0 01-1-1v-9a1 1 0 011-1h3zM7 10l4-7a2 2 0 013 2l-1 5h5a2 2 0 012 2.4l-1.5 7A2 2 0 0117.6 21H7"),
  camera: '<rect x="3" y="7" width="18" height="14" rx="2"/><circle cx="12" cy="14" r="3.5"/><path d="M8 7l1.5-3h5L16 7"/>',
  mic: '<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
  volume: b("M4 9h4l5-4v14l-5-4H4zM17 9a4 4 0 010 6M19.5 6a8 8 0 010 12"),
  wifi: b("M2 9a15 15 0 0120 0M5 12.5a10 10 0 0114 0M8.5 16a5 5 0 017 0M12 19.5v.2"),
  power: b("M12 3v9M6.5 6.5a8 8 0 1011 0"),
  print: '<path d="M7 8V3h10v5M7 17H5a2 2 0 01-2-2v-5a2 2 0 012-2h14a2 2 0 012 2v5a2 2 0 01-2 2h-2"/><rect x="7" y="14" width="10" height="7" rx="1"/>',
  cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M3 4h2l2.5 11h11L21 7H6"/>',
  emoji: '<circle cx="12" cy="12" r="9"/><path d="M8 14a5 5 0 008 0M9 9h.2M15 9h.2"/>',
  text: b("M5 6h14M12 6v14M9 20h6"),
  bold: b("M8 4h5a4 4 0 010 8H8zM8 12h6a4 4 0 010 8H8z"),
  italic: b("M10 4h8M6 20h8M14 4l-4 16"),
  underline: b("M7 4v8a5 5 0 0010 0V4M5 20h14"),
  alignLeft: b("M4 6h16M4 10h10M4 14h16M4 18h10"),
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="M3 17l5-5 4 4 3-3 6 6"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>',
  replay10: '<path d="M4.5 10a8 8 0 1 1-.3 4"/><path d="M4.5 4.5v5.5H10"/><text x="12" y="16.5" text-anchor="middle" font-size="8" font-weight="600" fill="currentColor" stroke="none">10</text>',
  forward10: '<path d="M19.5 10a8 8 0 1 0 .3 4"/><path d="M19.5 4.5v5.5H14"/><text x="12" y="16.5" text-anchor="middle" font-size="8" font-weight="600" fill="currentColor" stroke="none">10</text>',
  rotateLeft: '<path d="M4.5 10a8 8 0 1 1-.3 4"/><path d="M4.5 4.5v5.5H10"/>',
  rotateRight: '<path d="M19.5 10a8 8 0 1 0 .3 4"/><path d="M19.5 4.5v5.5H14"/>',
  music: b("M9 18V6l11-2v12M9 18a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0zM20 16a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"),
  previous: '<path d="M7 5v14" stroke-width="2"/><path d="M19 5L9 12l10 7z" fill="currentColor" stroke="none"/>',
  next: '<path d="M17 5v14" stroke-width="2"/><path d="M5 5l10 7-10 7z" fill="currentColor" stroke="none"/>',
  shuffle: b("M4 6h4l9 12h3M17 4l3 2-3 2M4 18h4l3-4M14 10l3-4h3M17 16l3 2-3 2"),
  repeat: b("M17 3l3 3-3 3M20 6H7a3 3 0 00-3 3v1M7 21l-3-3 3-3M4 18h13a3 3 0 003-3v-1"),
  album: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3a9 9 0 019 9" opacity=".4"/>',
  location: b("M12 21s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12z") + '<circle cx="12" cy="9" r="2.5"/>',
  phone: b("M6 3h4l2 5-2.5 1.5a12 12 0 005 5L16 12l5 2v4a2 2 0 01-2 2A16 16 0 014 6a2 2 0 012-3z"),
  send: b("M3 11l18-8-8 18-2.5-7.5zM10.5 13.5L21 3"),
  logout: b("M10 4H5a2 2 0 00-2 2v12a2 2 0 002 2h5M14 8l4 4-4 4M18 12H8"),
  login: b("M14 4h5a2 2 0 012 2v12a2 2 0 01-2 2h-5M10 8l-4 4 4 4M6 12h10"),
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.6 2.6 0 015 .8c0 2-2.5 2.2-2.5 4.2M12 17.5v.2"/>',
  feedback: b("M4 5h16v12H9l-5 4zM8 9h8M8 13h5"),
  rocket: b("M14 4c4 0 6 2 6 6 0 5-6 9-9 10l-3-3c1-3 5-9 6-13zM9 15l-4 1 1-4M14.5 9.5h.2"),
  sparkle: b("M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 17l.7 1.3L21 19l-1.3.7L19 21l-.7-1.3L17 19l1.3-.7z"),
  drag: '<circle cx="9" cy="6" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="6" r="1.3" fill="currentColor" stroke="none"/><circle cx="9" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="9" cy="18" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="18" r="1.3" fill="currentColor" stroke="none"/>',
  // 桌面外壳专用
  windows: '<path d="M4 7.4 11 6v5H4zM12.5 5.8 20.5 4.5V11h-8zM4 12h7v5L4 15.6zM12.5 12h8v6.5L12.5 17z" fill="currentColor" stroke="none"/>',
  battery: '<rect x="3" y="8" width="15" height="8" rx="2" fill="currentColor" stroke="none"/><rect x="19" y="10.5" width="2" height="3" rx="1" fill="currentColor" stroke="none"/>',
  tray: b("M4 15h5l1.5 2h3L15 15h5"),
  translate: '<path d="M4 6h9M8.5 4v2M13 12l4 4M17 16l2 2M14 20l3-3M6 11c0 4 3 7 7 8M10 8c1 4 4 7 8 8"/>',
  bulb: b("M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5.9 1.1 1 1.6h5c.1-.5.4-1.1 1-1.6A6 6 0 0012 3z"),
  gripVertical: '<circle cx="12" cy="5" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.3" fill="currentColor" stroke="none"/>'
};
function v(o, t = 16, e = "") {
  const i = Mt[o] || Mt.question;
  return `<svg class="mfd-icon ${e}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg>`;
}
function ze(o = 20) {
  return `<svg class="mfd-win-logo" width="${o}" height="${o}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="2.4" y="2.4" width="9" height="9" rx="0.7" fill="#35C2EF"/>
    <rect x="12.6" y="2.4" width="9" height="9" rx="0.7" fill="#0E9FD9"/>
    <rect x="2.4" y="12.6" width="9" height="9" rx="0.7" fill="#0B8FCE"/>
    <rect x="12.6" y="12.6" width="9" height="9" rx="0.7" fill="#0078C4"/>
  </svg>`;
}
const z = (o, t, e) => Math.min(e, Math.max(t, o));
function Me(o = "mfd") {
  return `${o}-${Math.random().toString(36).slice(2, 10)}`;
}
function Se(o, t = 120) {
  let e;
  return (...i) => {
    clearTimeout(e), e = setTimeout(() => o(...i), t);
  };
}
function c(o = "") {
  return String(o).replace(/[&<>"']/g, (t) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[t]);
}
function ot(o) {
  return o ? typeof o.getBoundingClientRect == "function" ? o.getBoundingClientRect() : o : { top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0 };
}
function jt(o) {
  let t = o;
  const e = /* @__PURE__ */ new Set();
  for (; t && !e.has(t); ) {
    if (e.add(t), t.nodeType === 1 && t.tagName?.toLowerCase() === "mfd-window") {
      const r = (t.shadowRoot?.querySelector(".win") || t.shadowRoot?.querySelector(".body") || t).getBoundingClientRect?.();
      if (r && r.width > 8 && r.height > 8) return r;
    }
    const i = t.getRootNode?.();
    i && i.host && i !== t ? t = i.host : t = t.parentElement || (t.parentNode?.nodeType === 9 ? null : t.parentNode);
  }
  return null;
}
function Ot(o, t, e = {}) {
  const {
    placement: i = "bottom-start",
    gap: s = 6,
    viewportGap: r = 8,
    flip: a = !0
  } = e, n = ot(o), l = ot(t);
  let h = e.bounds;
  h && typeof h.getBoundingClientRect == "function" && (h = h.getBoundingClientRect()), h || (h = { left: r, top: r, right: window.innerWidth - r, bottom: window.innerHeight - r });
  let [d, p = "center"] = i.split("-");
  const w = ($) => $ === "top" ? n.top - h.top >= l.height + s : $ === "bottom" ? h.bottom - n.bottom >= l.height + s : $ === "left" ? n.left - h.left >= l.width + s : $ === "right" ? h.right - n.right >= l.width + s : !0;
  if (a && !w(d)) {
    const $ = { top: "bottom", bottom: "top", left: "right", right: "left" }[d];
    w($) && (d = $);
  }
  let g = 0, x = 0;
  return d === "top" || d === "bottom" ? (g = d === "top" ? n.top - l.height - s : n.bottom + s, p === "start" ? x = n.left : p === "end" ? x = n.right - l.width : x = n.left + (n.width - l.width) / 2) : (x = d === "left" ? n.left - l.width - s : n.right + s, p === "start" ? g = n.top : p === "end" ? g = n.bottom - l.height : g = n.top + (n.height - l.height) / 2), x = z(x, h.left, Math.max(h.left, h.right - l.width)), g = z(g, h.top, Math.max(h.top, h.bottom - l.height)), { top: g, left: x, placement: `${d}-${p}` };
}
function B(o, t, e = {}) {
  const i = { ...e };
  "bounds" in i || (i.bounds = jt(o));
  const s = Ot(o, t, i);
  return t.style.top = `${s.top}px`, t.style.left = `${s.left}px`, t.dataset.placement = s.placement, s;
}
function at(o) {
  const t = () => o();
  return window.addEventListener("scroll", t, !0), window.addEventListener("resize", t), () => {
    window.removeEventListener("scroll", t, !0), window.removeEventListener("resize", t);
  };
}
function nt(o, t, e, i = {}) {
  if (!e) return;
  const s = i.size || 12, r = s / 2, a = i.edge || 10, n = (t.dataset.placement || "bottom-start").split("-")[0], l = ot(o), h = ot(t);
  if (e.dataset.side = n, e.style.top = "", e.style.bottom = "", e.style.left = "", e.style.right = "", n === "top" || n === "bottom") {
    const d = l.left + l.width / 2;
    e.style.left = `${z(d - h.left - r, a, Math.max(a, h.width - s - a))}px`, n === "top" ? e.style.bottom = `${-r}px` : e.style.top = `${-r}px`;
  } else {
    const d = l.top + l.height / 2;
    e.style.top = `${z(d - h.top - r, a, Math.max(a, h.height - s - a))}px`, n === "left" ? e.style.right = `${-r}px` : e.style.left = `${-r}px`;
  }
}
function F(o, t, e = {}) {
  const i = e.ignore || [], s = e.event || "pointerdown", r = (a) => {
    const n = a.composedPath?.() || [];
    n.includes(o) || i.some((l) => n.includes(l) || l?.contains?.(a.target)) || t(a);
  };
  return document.addEventListener(s, r, !0), () => document.removeEventListener(s, r, !0);
}
function Ee(o) {
  if (!o) return !1;
  const t = o.tagName?.toLowerCase();
  return t === "input" || t === "textarea" || o.isContentEditable;
}
function Le(o, t) {
  const e = Number(o);
  return Number.isFinite(e) ? t == null ? String(e) : e.toFixed(t) : "0";
}
function Ce(o, t = 1) {
  const e = String(o).replace("#", ""), i = e.length === 3 ? e.split("").map((n) => n + n).join("") : e, s = parseInt(i.slice(0, 2), 16) || 0, r = parseInt(i.slice(2, 4), 16) || 0, a = parseInt(i.slice(4, 6), 16) || 0;
  return `rgba(${s}, ${r}, ${a}, ${t})`;
}
function Re(o) {
  return o ? (o.trim().startsWith("<"), o) : "";
}
function U(o, t, e) {
  o = (o % 360 + 360) % 360;
  const i = e * t, s = i * (1 - Math.abs(o / 60 % 2 - 1)), r = e - i;
  let a = 0, n = 0, l = 0;
  return o < 60 ? [a, n, l] = [i, s, 0] : o < 120 ? [a, n, l] = [s, i, 0] : o < 180 ? [a, n, l] = [0, i, s] : o < 240 ? [a, n, l] = [0, s, i] : o < 300 ? [a, n, l] = [s, 0, i] : [a, n, l] = [i, 0, s], { r: Math.round((a + r) * 255), g: Math.round((n + r) * 255), b: Math.round((l + r) * 255) };
}
function Wt(o, t, e) {
  o /= 255, t /= 255, e /= 255;
  const i = Math.max(o, t, e), s = Math.min(o, t, e), r = i - s;
  let a = 0;
  return r && (i === o ? a = (t - e) / r % 6 : i === t ? a = (e - o) / r + 2 : a = (o - t) / r + 4, a *= 60, a < 0 && (a += 360)), { h: a, s: i ? r / i : 0, v: i };
}
function Te(o, t, e) {
  const i = (1 - Math.abs(2 * e - 1)) * t, s = i * (1 - Math.abs(o / 60 % 2 - 1)), r = e - i / 2;
  let a = 0, n = 0, l = 0;
  return o < 60 ? [a, n, l] = [i, s, 0] : o < 120 ? [a, n, l] = [s, i, 0] : o < 180 ? [a, n, l] = [0, i, s] : o < 240 ? [a, n, l] = [0, s, i] : o < 300 ? [a, n, l] = [s, 0, i] : [a, n, l] = [i, 0, s], { r: (a + r) * 255, g: (n + r) * 255, b: (l + r) * 255 };
}
function q(o) {
  const t = String(o || "").trim();
  let e = 0, i = 0, s = 0, r = 1, a;
  if (a = t.match(/^#([0-9a-f]{3,8})$/i)) {
    let n = a[1];
    (n.length === 3 || n.length === 4) && (n = n.split("").map((l) => l + l).join("")), e = parseInt(n.slice(0, 2), 16) || 0, i = parseInt(n.slice(2, 4), 16) || 0, s = parseInt(n.slice(4, 6), 16) || 0, n.length >= 8 && (r = (parseInt(n.slice(6, 8), 16) || 0) / 255);
  } else if (a = t.match(/^rgba?\(([^)]+)\)$/i)) {
    const n = a[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    e = n[0] || 0, i = n[1] || 0, s = n[2] || 0, n[3] != null && (r = Y(n[3], 1));
  } else if (a = t.match(/^hsla?\(([^)]+)\)$/i)) {
    const n = a[1].split(/[\s,/]+/).filter(Boolean), l = Te(Number(n[0]) || 0, Y(n[1], 1), Y(n[2], 1));
    e = l.r, i = l.g, s = l.b, n[3] != null && (r = Y(n[3], 1));
  } else if (a = t.match(/^hsva?\(([^)]+)\)$/i)) {
    const n = a[1].split(/[\s,/]+/).filter(Boolean), l = U(Number(n[0]) || 0, Y(n[1], 1), Y(n[2], 1));
    e = l.r, i = l.g, s = l.b, n[3] != null && (r = Y(n[3], 1));
  } else
    return { h: 180, s: 1, v: 1, a: 1 };
  return { ...Wt(e, i, s), a: z(r, 0, 1) };
}
function Y(o, t = 100) {
  const e = parseFloat(o);
  return Number.isFinite(e) ? String(o).includes("%") ? e / 100 : e / t : 1;
}
function P({ h: o, s: t, v: e, a: i = 1 }, s = "hex") {
  const { r, g: a, b: n } = U(o, t, e), l = (h) => Math.round(h).toString(16).padStart(2, "0");
  if (s === "rgb") return i < 1 ? `rgba(${r}, ${a}, ${n}, ${+i.toFixed(2)})` : `rgb(${r}, ${a}, ${n})`;
  if (s === "hsl") {
    const h = Math.max(r, a, n) / 255, d = Math.min(r, a, n) / 255, p = h - d;
    let w = (h + d) / 2, g = p === 0 ? 0 : p / (1 - Math.abs(2 * w - 1));
    const x = Math.round(o), $ = (S) => `${Math.round(S * 100)}%`;
    return i < 1 ? `hsla(${x}, ${$(g)}, ${$(w)}, ${+i.toFixed(2)})` : `hsl(${x}, ${$(g)}, ${$(w)})`;
  }
  if (s === "hsv") {
    const h = (d) => `${Math.round(d * 100)}%`;
    return i < 1 ? `hsva(${Math.round(o)}, ${h(t)}, ${h(e)}, ${+i.toFixed(2)})` : `hsv(${Math.round(o)}, ${h(t)}, ${h(e)})`;
  }
  return `#${l(r)}${l(a)}${l(n)}`;
}
const mt = "repeating-conic-gradient(#c8c8c8 0% 25%, #fff 0% 50%) 50% / 12px 12px", Pe = {
  primary: "primary",
  outline: "default",
  subtle: "transparent",
  transparent: "transparent",
  "filled-lighter": "default",
  "filled-darker": "default",
  accent: "primary"
};
function bt(o, t) {
  if (t) return t;
  const e = o.getAttribute("appearance");
  return e && Pe[e] || "default";
}
function Yt(o) {
  return o.has("pill") || o.getAttribute("shape") === "circular";
}
const qt = ["appearance", "shape"], De = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  OFFICIAL_COMPAT_ATTRS: qt,
  applyPopoverPosition: B,
  checkerboard: mt,
  clamp: z,
  debounce: Se,
  escapeHtml: c,
  findWindowBounds: jt,
  formatColor: P,
  getRect: ot,
  hexToRgba: Ce,
  hsvToRgb: U,
  isEditable: Ee,
  localeNumber: Le,
  officialPill: Yt,
  officialVariant: bt,
  onClickOutside: F,
  parseColor: q,
  parseIcon: Re,
  placeArrow: nt,
  placePopover: Ot,
  rgbToHsv: Wt,
  uid: Me,
  watchPopoverScroll: at
}, Symbol.toStringTag, { value: "Module" })), Dt = "mfd-autobar-style";
function Be(o) {
  if (!o || o.querySelector?.("#" + Dt)) return;
  const t = document.createElement("style");
  t.id = Dt, t.textContent = Fe, o.nodeType === 9 ? o.head.appendChild(t) : o.insertBefore(t, o.firstChild);
}
const Fe = (
  /* css */
  `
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
), Ie = {
  vertical: { offset: "offsetHeight", scroll: "scrollTop", scrollSize: "scrollHeight", client: "clientHeight", size: "height", axis: "Y", clientPos: "clientY", dir: "top" },
  horizontal: { offset: "offsetWidth", scroll: "scrollLeft", scrollSize: "scrollWidth", client: "clientWidth", size: "width", axis: "X", clientPos: "clientX", dir: "left" }
};
function T(o, t, e = {}) {
  if (!o || !t) return { detach() {
  }, update() {
  }, remount() {
  } };
  const i = o.getRootNode();
  Be(i), o.classList.add("mfd-ab-scroll");
  const s = !!e.fixed;
  !s && getComputedStyle(t).position === "static" && (t.style.position = "relative");
  const r = s ? i : t, a = [];
  e.vertical !== !1 && a.push("vertical"), e.horizontal !== !1 && a.push("horizontal");
  const n = {}, l = (_) => {
    const M = document.createElement("div");
    M.className = `mfd-ab ${_}${s ? " fixed" : ""}`;
    const E = document.createElement("div");
    return E.className = "mfd-ab-thumb", M.appendChild(E), r.appendChild(M), { bar: M, thumb: E, map: Ie[_] };
  };
  for (const _ of a) n[_] = l(_);
  const h = !!e.gutter;
  h && o.classList.add("mfd-ab-gutter");
  const d = (_) => e.persist === !0 || !!e.persist && typeof e.persist == "object" && !!e.persist[_], p = () => {
    h && a.includes("vertical") && o.classList.toggle("mfd-ab-has-v", o.scrollHeight > o.clientHeight + 1), h && a.includes("horizontal") && o.classList.toggle("mfd-ab-has-h", o.scrollWidth > o.clientWidth + 1);
    for (const _ of a) {
      const { bar: M, thumb: E, map: k } = n[_];
      if (d(_) && M.classList.toggle("show", o[k.scrollSize] > o[k.client] + 1), s) {
        const A = o.getBoundingClientRect();
        _ === "vertical" ? (M.style.top = `${A.top + 2}px`, M.style.right = `${Math.max(0, window.innerWidth - A.right - 2)}px`, M.style.bottom = `${Math.max(0, window.innerHeight - A.bottom - 2)}px`) : (M.style.left = `${A.left + 2}px`, M.style.right = `${Math.max(0, window.innerWidth - A.right - 2)}px`, M.style.bottom = `${Math.max(0, window.innerHeight - A.bottom - 2)}px`);
      }
      const C = o[k.client] * 100 / (o[k.scrollSize] || 1);
      E.style[k.size] = C < 100 ? `${C}%` : "";
      const L = o[k.scroll] * 100 / (o[k.client] || 1);
      E.style.transform = `translate${k.axis}(${L}%)`;
    }
  }, w = () => p();
  o.addEventListener("scroll", w, { passive: !0 });
  const g = () => {
    for (const _ of a) d(_) || n[_].bar.classList.add("show");
  }, x = () => {
    if (!S)
      for (const _ of a) d(_) || n[_].bar.classList.remove("show");
  }, $ = s ? o : t;
  $.addEventListener("mouseenter", g), $.addEventListener("mouseleave", x);
  let S = null;
  const H = () => {
    S && (S.bar.classList.remove("dragging"), document.removeEventListener("mousemove", V), document.removeEventListener("mouseup", X), document.onselectstart = null, S = null);
  }, V = (_) => {
    if (!S) return;
    const { bar: M, thumb: E, map: k } = S, C = S.grab, L = (M.getBoundingClientRect()[k.dir] - _[k.clientPos]) * -1, A = E[k.offset] - C, Z = (L - A) * 100 / (M[k.offset] || 1);
    o[k.scroll] = Z * o[k.scrollSize] / 100;
  }, X = () => H(), G = [];
  for (const _ of a) {
    const { bar: M, thumb: E, map: k } = n[_], C = (A) => {
      A.ctrlKey || A.button === 2 || (A.stopImmediatePropagation(), A.preventDefault(), S = { bar: M, thumb: E, map: k }, S.grab = E[k.offset] - (A[k.clientPos] - E.getBoundingClientRect()[k.dir]), M.classList.add("dragging"), document.addEventListener("mousemove", V), document.addEventListener("mouseup", X), document.onselectstart = () => !1);
    }, L = (A) => {
      if (A.target === E) return;
      const Z = Math.abs(A.target.getBoundingClientRect()[k.dir] - A[k.clientPos]), kt = E[k.offset] / 2, $t = (Z - kt) * 100 / (M[k.offset] || 1);
      o[k.scroll] = $t * o[k.scrollSize] / 100;
    };
    E.addEventListener("mousedown", C), M.addEventListener("mousedown", L), G.push([E, "mousedown", C], [M, "mousedown", L]);
  }
  let W;
  typeof ResizeObserver < "u" && (W = new ResizeObserver(() => p()), W.observe(o), o.firstElementChild && W.observe(o.firstElementChild));
  const dt = () => p();
  return window.addEventListener("resize", dt), requestAnimationFrame(p), {
    update: p,
    /** 当 scroller/容器被 innerHTML 重建后，重建 bar DOM 并重新绑定交互 */
    remount() {
      for (const _ of a) {
        const M = n[_], E = l(_);
        M.bar.remove(), n[_] = E;
        const { bar: k, thumb: C, map: L } = E;
        C.addEventListener("mousedown", (A) => {
          A.ctrlKey || A.button === 2 || (A.stopImmediatePropagation(), A.preventDefault(), S = { bar: k, thumb: C, map: L }, S.grab = C[L.offset] - (A[L.clientPos] - C.getBoundingClientRect()[L.dir]), k.classList.add("dragging"), document.addEventListener("mousemove", V), document.addEventListener("mouseup", X), document.onselectstart = () => !1);
        }), k.addEventListener("mousedown", (A) => {
          if (A.target === C) return;
          const Z = Math.abs(A.target.getBoundingClientRect()[L.dir] - A[L.clientPos]), kt = C[L.offset] / 2, $t = (Z - kt) * 100 / (k[L.offset] || 1);
          o[L.scroll] = $t * o[L.scrollSize] / 100;
        });
      }
      p();
    },
    detach() {
      H(), o.removeEventListener("scroll", w), $.removeEventListener("mouseenter", g), $.removeEventListener("mouseleave", x), G.forEach(([_, M, E]) => _.removeEventListener(M, E)), W?.disconnect(), window.removeEventListener("resize", dt), Object.values(n).forEach(({ bar: _ }) => _.remove()), o.classList.remove("mfd-ab-scroll", "mfd-ab-gutter", "mfd-ab-has-v", "mfd-ab-has-h");
    }
  };
}
const gt = (o, t = 16) => o ? o.trim().startsWith("<") ? o : v(o, t) : "", He = (
  /* css */
  `
  :host { display: inline-flex; vertical-align: middle; }
  .btn {
    position: relative; display: inline-flex; align-items: center; justify-content: center;
    gap: var(--mfd-btn-gap, 8px); height: var(--mfd-btn-height, 32px);
    min-width: var(--mfd-btn-min-width, 0);
    padding: var(--mfd-btn-padding, 5px 12px 6px);
    background: var(--mfd-surface); color: var(--mfd-text);
    border: 1px solid var(--mfd-border); border-bottom-color: var(--mfd-border-strong);
    border-radius: var(--mfd-btn-radius, var(--mfd-radius));
    font-size: var(--mfd-btn-font-size, 14px); font-weight: var(--mfd-btn-font-weight, 400);
    white-space: nowrap; user-select: none; overflow: hidden;
    transition: background-color 120ms var(--mfd-ease-fast), border-color 120ms var(--mfd-ease-fast),
                color 120ms var(--mfd-ease-fast), transform 150ms ease-out, box-shadow 150ms ease-out;
  }
  /* disabled 写在宿主上，:not([disabled]) 必须放在 :host 上，写 .btn:not([disabled]) 永远成立导致禁用态仍高亮 */
  :host(:not([disabled])) .btn:hover { background: var(--mfd-surface-hover); }
  :host(:not([disabled])) .btn:active {
    background: var(--mfd-surface-active); border-bottom-color: var(--mfd-border);
    transform: translateY(1px);
  }
  .btn:focus-visible { outline: 2px solid var(--mfd-accent); outline-offset: 2px; }
  :host([variant="primary"]) .btn, :host([variant="toggle"][checked]) .btn {
    color: #fff; background: var(--mfd-accent);
    border-color: var(--mfd-accent-light-1); border-bottom-color: var(--mfd-accent-dark-1);
  }
  :host([variant="primary"]:not([disabled])) .btn:hover, :host([variant="toggle"][checked]:not([disabled])) .btn:hover {
    background: var(--mfd-accent-light-1); border-color: var(--mfd-accent-light-2);
  }
  :host([variant="primary"]:not([disabled])) .btn:active, :host([variant="toggle"][checked]:not([disabled])) .btn:active {
    background: var(--mfd-accent-light-3); border-color: var(--mfd-accent-light-3);
    color: rgba(255,255,255,.63);
  }
  :host([variant="transparent"]) .btn { background: transparent; border-color: transparent; }
  :host([variant="transparent"]:not([disabled])) .btn:hover { background: var(--mfd-hover-color); }
  :host([variant="transparent"]:not([disabled])) .btn:active { background: var(--mfd-press-color); }
  :host([variant="link"]) .btn {
    height: auto; padding: 6px 12px; background: transparent; border: 0;
    color: var(--mfd-accent); border-radius: var(--mfd-radius-md);
  }
  :host([variant="link"]:not([disabled])) .btn:hover { background: var(--mfd-hover-color); }
  :host([variant="pill"]) .btn { border-radius: var(--mfd-radius-pill); padding-inline: 16px; }
  :host([icon-only]) .btn { width: 32px; padding: 0; gap: 0; }
  :host([icon-only]) .btn slot { display: none; }
  /* 尺寸档位通过 CSS 变量下发，元素级 style 可直接覆盖 --mfd-btn-* 实现任意放大 */
  :host([size="small"]) { --mfd-btn-height: 26px; --mfd-btn-font-size: 12px; --mfd-btn-padding: 3px 10px 4px; --mfd-btn-gap: 6px; }
  :host([size="large"]) { --mfd-btn-height: 38px; --mfd-btn-font-size: 15px; --mfd-btn-padding: 7px 16px 8px; --mfd-btn-gap: 10px; }
  :host([disabled]) .btn {
    color: var(--mfd-text-disabled); background: var(--mfd-surface-active);
    border-color: var(--mfd-border-subtle); cursor: not-allowed; transform: none;
  }
  :host([variant="primary"][disabled]) .btn {
    color: rgba(255,255,255,.9); background: #cdcdcd; border-color: #cdcdcd;
  }
  .btn .ico { display: inline-flex; flex: none; }
  .btn .ico svg { display: block; }
  .btn .chev { margin-left: auto; opacity: .7; }
  .btn slot { display: inline; }
  .spinner {
    width: 14px; height: 14px; border-radius: 50%;
    border: 2px solid currentColor; border-right-color: transparent;
    animation: mfd-spin .7s linear infinite;
  }
  @keyframes mfd-spin { to { transform: rotate(360deg); } }
`
);
class D extends u {
  static get observedAttributes() {
    return [
      "variant",
      "checked",
      "disabled",
      "loading",
      "icon",
      "icon-right",
      "size",
      "icon-only",
      "type",
      "href",
      "title",
      ...qt
    ];
  }
  constructor() {
    super(), this.type = this.getAttribute("type") || "button";
  }
  connectedCallback() {
    !this.hasAttribute("variant") && this.getAttribute("appearance") && this.setAttribute("variant", bt(this, null)), super.connectedCallback();
  }
  sync(t) {
    t === "appearance" && !this.hasAttribute("variant") && this.getAttribute("appearance") && this.setAttribute("variant", bt(this, null));
  }
  html() {
    const t = bt(this, this.getAttribute("variant")), e = Yt(this) && !this.hasAttribute("variant"), i = gt(this.getAttribute("icon"), 16), s = gt(this.getAttribute("icon-right"), 16), r = this.has("loading"), a = t === "dropdown" ? v("chevronDownSmall", 14) : "";
    return `<style>${m}${He}${e ? ":host .btn{border-radius:var(--mfd-radius-pill);padding-inline:16px}" : ""}</style>
      <button class="btn" part="button" type="${this.getAttribute("type") || "button"}"
        aria-pressed="${this.has("checked") && t === "toggle"}"
        title="${c(this.getAttribute("title") || "")}">
        ${r ? '<span class="spinner"></span>' : i ? `<span class="ico">${i}</span>` : ""}
        <slot></slot>${s ? `<span class="ico">${s}</span>` : ""}${a ? `<span class="chev">${a}</span>` : ""}
      </button>`;
  }
  // 监听器放在 bind()：主题切换等触发 update() 重建 innerHTML 后会重新绑定
  bind() {
    const t = this.$(".btn");
    t && (this.has("disabled") || this.has("loading") ? t.setAttribute("disabled", "") : t.removeAttribute("disabled"), t.addEventListener("click", (e) => {
      if (this.has("disabled") || this.has("loading")) {
        e.preventDefault(), e.stopPropagation();
        return;
      }
      this.getAttribute("variant") === "toggle" && (this.toggleAttribute("checked", !this.has("checked")), this.emit("change", { checked: this.has("checked") })), this.emit("mfd-click", { originalEvent: e }), this.getAttribute("type") === "submit" && this.closest("form")?.requestSubmit?.();
    }));
  }
}
f("mfd-button", D);
class Et extends D {
  static get observedAttributes() {
    return [...D.observedAttributes, "icon-only"];
  }
  html() {
    return super.html().replace("</style>", `
      :host { width: 32px; }
      .btn { width: 32px; padding: 0; gap: 0; background: transparent; border-color: transparent; }
      .btn slot { display: none; }
      .btn .ico { margin: 0; }
      :host(:not([disabled])) .btn:hover { background: var(--mfd-hover-color); }
      :host(:not([disabled])) .btn:active { background: var(--mfd-press-color); }
      :host([variant="primary"]) .btn { background: var(--mfd-accent); border-color: var(--mfd-accent); }
      </style>`);
  }
}
f("mfd-icon-button", Et);
const Ne = (
  /* css */
  `
  :host { display: inline-flex; align-items: center; justify-content: center; flex: none; line-height: 0; color: inherit; }
  :host svg { width: var(--mfd-icon-size, 20px); height: var(--mfd-icon-size, 20px); }
`
);
class je extends u {
  static get observedAttributes() {
    return ["icon", "size"];
  }
  html() {
    const t = this.getAttribute("icon") || "", e = this.getNum("size", 20);
    return `<style>${m}${Ne}</style><span style="--mfd-icon-size:${e}px">${t ? v(t, e) : ""}</span>`;
  }
}
f("mfd-icon", je);
const Vt = (
  /* css */
  `
  :host { display: inline-flex; width: 100%; max-width: 100%; }
  .wrap {
    position: relative; display: flex; align-items: center; gap: 6px; width: 100%;
    height: 32px; padding: 0 10px; background: var(--mfd-surface);
    border: 1px solid var(--mfd-border); border-bottom-color: var(--mfd-border-strong);
    border-radius: var(--mfd-radius); color: var(--mfd-text);
    transition: border-color 120ms var(--mfd-ease-fast), background-color 120ms var(--mfd-ease-fast);
  }
  .wrap:hover:not(.disabled) { background: var(--mfd-surface-hover); }
  .wrap.focus {
    border: 1px solid var(--mfd-accent);
    border-bottom-color: var(--mfd-accent);
    background: var(--mfd-surface-strong);
  }
  .wrap.disabled { color: var(--mfd-text-disabled); background: var(--mfd-surface-active); cursor: not-allowed; }
  input, textarea {
    flex: 1; min-width: 0; width: 100%; height: 100%; border: 0; outline: 0;
    background: transparent; color: inherit; font-size: 14px; padding: 0; resize: none;
  }
  input:focus-visible, textarea:focus-visible { outline: none; }
  input::placeholder, textarea::placeholder { color: var(--mfd-text-tertiary); }
  .affix { display: inline-flex; align-items: center; flex: none; color: var(--mfd-text-secondary); }
  .action {
    display: inline-flex; align-items: center; justify-content: center; flex: none;
    width: 20px; height: 20px; border-radius: var(--mfd-radius-xs); color: var(--mfd-text-secondary);
    opacity: .7; transition: opacity 120ms, background 120ms;
  }
  .action[data-clear] { opacity: .35; }
  .wrap.has-value .action[data-clear], .action:hover { opacity: 1; }
  .action:hover { background: var(--mfd-hover-color); }
  :host([size="small"]) .wrap { height: 26px; font-size: 12px; }
  :host([size="compact"]) .wrap { height: 24px; font-size: 12px; padding: 0 8px; border-radius: var(--mfd-radius-sm); }
  :host([size="large"]) .wrap { height: 38px; }
  :host([no-border]) .wrap { border-color: transparent; background: var(--mfd-hover-color); }
`
);
class O extends u {
  static get observedAttributes() {
    return [
      "value",
      "placeholder",
      "type",
      "disabled",
      "readonly",
      "clearable",
      "prefix-icon",
      "suffix-icon",
      "password",
      "size",
      "maxlength",
      "name",
      "autofocus",
      "no-border",
      "label"
    ];
  }
  get value() {
    return this.getAttribute("value") ?? "";
  }
  set value(t) {
    const e = String(t ?? "");
    this.getAttribute("value") !== e && this.setAttribute("value", e);
    const i = this.$("input");
    i && i.value !== e && (i.value = e);
  }
  html() {
    const t = this.has("password") ? "password" : this.getAttribute("type") || "text", e = gt(this.getAttribute("prefix-icon"), 16), i = gt(this.getAttribute("suffix-icon"), 16), s = this.getAttribute("label"), r = this.has("clearable");
    return this._clearableRendered = r, `<style>${m}${Vt}</style>
      <label class="wrap ${this.has("disabled") ? "disabled" : ""} ${this.value ? "has-value" : ""}">
        ${e ? `<span class="affix">${e}</span>` : ""}
        ${s ? `<span class="affix">${c(s)}</span>` : ""}
        <input data-focus-id type="${t}" part="input"
          value="${c(this.value)}"
          placeholder="${c(this.getAttribute("placeholder") || "")}"
          ${this.has("disabled") ? "disabled" : ""}
          ${this.has("readonly") ? "readonly" : ""}
          ${this.getAttribute("maxlength") ? `maxlength="${this.getAttribute("maxlength")}"` : ""}
          ${this.getAttribute("name") ? `name="${c(this.getAttribute("name"))}"` : ""}
          autocomplete="off" spellcheck="false" />
        ${i ? `<span class="affix">${i}</span>` : ""}
        ${r ? `<span class="action" data-clear role="button" aria-label="清空">${v("close", 12)}</span>` : ""}
        ${this.has("password") ? `<span class="action" data-reveal role="button" aria-label="显示密码">${v("eye", 15)}</span>` : ""}
      </label>`;
  }
  update() {
    if (!this._connected) return;
    const t = this.$("input");
    if (!t) return this.render();
    const e = this.value;
    if (this.has("clearable") !== this._clearableRendered) return this.render();
    t.value !== e && (t.value = e), this.$(".wrap")?.classList.toggle("has-value", !!e);
  }
  bind() {
    const t = this.$(".wrap"), e = this.$("input");
    e && (e.addEventListener("focus", () => t.classList.add("focus")), e.addEventListener("blur", () => t.classList.remove("focus")), e.addEventListener("input", () => {
      this.value = e.value, this.emit("input", { value: e.value }), this.emit("update:modelValue", { value: e.value });
    }), e.addEventListener("change", () => this.emit("change", { value: e.value })), e.addEventListener("keydown", (i) => {
      i.key === "Enter" && this.emit("search", { value: e.value });
    }), this.$("[data-clear]")?.addEventListener("click", () => {
      this.value = "", e.value = "", e.focus(), this.emit("input", { value: "" }), this.emit("change", { value: "" }), this.emit("update:modelValue", { value: "" });
    }), this.$("[data-reveal]")?.addEventListener("click", (i) => {
      const s = e.type === "password" ? "text" : "password";
      e.type = s, i.currentTarget.innerHTML = v(s === "password" ? "eye" : "eyeOff", 15);
    }), this.has("autofocus") && requestAnimationFrame(() => e.focus()));
  }
  focus() {
    this.$("input")?.focus();
  }
}
f("mfd-input", O);
class Oe extends O {
  static get observedAttributes() {
    return [...O.observedAttributes, "rows", "auto-size", "fill"];
  }
  html() {
    const t = this.getAttribute("rows") || "3", e = this.has("fill");
    return `<style>${m}${Vt}
      :host { display: block; }
      .wrap { position: relative; height: auto; min-height: 32px; padding: 6px 10px; align-items: flex-start; }
      textarea { min-height: ${Number(t) * 21 + 12}px; height: auto; resize: vertical; line-height: 21px; }
      .affix, .action { margin-top: 2px; }
      /* fill：撑满父容器高度，textarea 自身滚动（配自绘滚动条） */
      ${e ? `:host { height: 100%; }
      .wrap { height: 100%; box-sizing: border-box; }
      textarea { height: 100%; min-height: 0; resize: none; }` : ""}
    </style>
      <div class="wrap ${this.has("disabled") ? "disabled" : ""} ${this.value ? "has-value" : ""}">
        <textarea data-focus-id part="input" rows="${t}"
          placeholder="${c(this.getAttribute("placeholder") || "")}"
          ${this.has("disabled") ? "disabled" : ""}
          ${this.has("readonly") ? "readonly" : ""}>${c(this.value)}</textarea>
        ${this.has("clearable") ? `<span class="action" data-clear role="button" aria-label="清空">${v("close", 12)}</span>` : ""}
      </div>`;
  }
  update() {
    const t = this.$("textarea");
    if (!t) return this.render();
    t.value !== this.value && (t.value = this.value), this.$(".wrap")?.classList.toggle("has-value", !!this.value);
  }
  bind() {
    const t = this.$(".wrap"), e = this.$("textarea");
    e.addEventListener("focus", () => t.classList.add("focus")), e.addEventListener("blur", () => t.classList.remove("focus")), e.addEventListener("input", () => {
      this.value = e.value, this.emit("input", { value: e.value }), this.emit("update:modelValue", { value: e.value }), this.has("auto-size") && (e.style.height = "auto", e.style.height = `${e.scrollHeight}px`), this._autoScrollbar?.update();
    }), e.addEventListener("change", () => this.emit("change", { value: e.value })), this.$("[data-clear]")?.addEventListener("click", () => {
      this.value = "", e.value = "", this.emit("input", { value: "" }), this.emit("update:modelValue", { value: "" });
    }), this._autoScrollbar?.detach(), this._autoScrollbar = T(e, t, { vertical: !0, horizontal: !1 });
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._autoScrollbar?.detach(), this._autoScrollbar = null;
  }
}
f("mfd-textarea", Oe);
class Xt extends O {
  static get observedAttributes() {
    return [...O.observedAttributes, "placeholder"];
  }
  connectedCallback() {
    this.hasAttribute("clearable") || this.setAttribute("clearable", ""), super.connectedCallback();
  }
  html() {
    return super.html().replace("<style>", `<style>
      :host { display: inline-flex; width: 240px; }
      .wrap { background: var(--mfd-surface-active); border-bottom-color: var(--mfd-border); }
    `).replace('placeholder=""', 'placeholder="搜索"');
  }
  bind() {
    super.bind?.();
    const t = this.$("input");
    t && !t.placeholder && (t.placeholder = "搜索");
  }
}
f("mfd-search-box", Xt);
const We = (
  /* css */
  `
  :host { display: inline-flex; align-items: center; vertical-align: middle; }
  .root { display: inline-flex; align-items: center; gap: 8px; cursor: pointer; user-select: none; }
  .box {
    position: relative; width: 18px; height: 18px; flex: none; border-radius: var(--mfd-radius-sm);
    border: 1px solid var(--mfd-border-strong); background: var(--mfd-surface);
    display: inline-flex; align-items: center; justify-content: center;
    transition: background 120ms var(--mfd-ease-fast), border-color 120ms var(--mfd-ease-fast), transform 150ms ease-out;
  }
  .root:hover .box { background: var(--mfd-surface-hover); }
  .root:active .box { transform: scale(.92); }
  .box svg { opacity: 0; transform: scale(.6); transition: opacity 120ms var(--mfd-ease-fast), transform 167ms var(--mfd-ease-strong); color: #fff; }
  .root.on .box { background: var(--mfd-accent); border-color: var(--mfd-accent); }
  .root.on .box svg, .root.ind .box svg { opacity: 1; transform: scale(1); }
  .root.ind .box { background: var(--mfd-accent); border-color: var(--mfd-accent); }
  .root.disabled { opacity: .45; cursor: not-allowed; }
  .label { font-size: 14px; color: var(--mfd-text); white-space: nowrap; }
`
);
class Ut extends u {
  static get observedAttributes() {
    return ["checked", "indeterminate", "disabled", "value", "name"];
  }
  get checked() {
    return this.has("checked");
  }
  set checked(t) {
    t ? this.setAttribute("checked", "") : this.removeAttribute("checked");
  }
  html() {
    const t = this.has("checked"), e = this.has("indeterminate");
    return `<style>${m}${We}</style>
      <div class="root ${t ? "on" : ""} ${e ? "ind" : ""} ${this.has("disabled") ? "disabled" : ""}"
        role="checkbox" tabindex="0" aria-checked="${e ? "mixed" : t}">
        <span class="box">${v(e ? "subtract" : "check", 13)}</span>
        <span class="label"><slot></slot></span>
      </div>`;
  }
  bind() {
    const t = this.$(".root"), e = () => {
      this.has("disabled") || (this.checked = !this.checked, this.removeAttribute("indeterminate"), this.emit("change", { checked: this.checked, value: this.getAttribute("value") }), this.emit("update:modelValue", { value: this.checked }));
    };
    t.addEventListener("click", e), t.addEventListener("keydown", (i) => {
      (i.key === " " || i.key === "Enter") && (i.preventDefault(), e());
    });
  }
}
f("mfd-checkbox", Ut);
const Ye = (
  /* css */
  `
  :host { display: inline-flex; align-items: center; }
  .root { display: inline-flex; align-items: center; gap: 8px; cursor: pointer; user-select: none; }
  .dot {
    width: 18px; height: 18px; flex: none; border-radius: 50%; border: 2px solid #999;
    background: var(--mfd-surface); display: inline-flex; align-items: center; justify-content: center;
    transition: border-color 120ms, box-shadow 167ms var(--mfd-ease-strong), transform 150ms;
  }
  .root:hover .dot { border-color: var(--mfd-accent); }
  .root:active .dot { transform: scale(.94); }
  .root.on .dot {
    width: 22px; height: 22px; margin: -2px; border: 0;
    box-shadow: inset 0 0 0 5px var(--mfd-surface-strong), inset 0 0 0 12px var(--mfd-accent);
  }
  .root.disabled { opacity: .45; cursor: not-allowed; }
`
);
class Kt extends u {
  static get observedAttributes() {
    return ["checked", "disabled", "name", "value"];
  }
  get checked() {
    return this.has("checked");
  }
  set checked(t) {
    t ? this.setAttribute("checked", "") : this.removeAttribute("checked");
  }
  html() {
    return `<style>${m}${Ye}</style>
      <div class="root ${this.has("checked") ? "on" : ""} ${this.has("disabled") ? "disabled" : ""}"
        role="radio" tabindex="0" aria-checked="${this.has("checked")}">
        <span class="dot"></span><span class="label"><slot></slot></span>
      </div>`;
  }
  bind() {
    this.$(".root").addEventListener("click", () => this.check()), this.$(".root").addEventListener("keydown", (t) => {
      (t.key === " " || t.key === "Enter") && (t.preventDefault(), this.check());
    });
  }
  check() {
    if (this.has("disabled")) return;
    const t = this.getAttribute("name");
    t && document.querySelectorAll(`mfd-radio[name="${CSS.escape(t)}"]`).forEach((e) => {
      e !== this && e.removeAttribute("checked");
    }), this.checked = !0, this.emit("change", { checked: !0, value: this.getAttribute("value") ?? this.textContent });
  }
}
f("mfd-radio", Kt);
const qe = (
  /* css */
  `
  :host { display: inline-flex; vertical-align: middle; }
  .root {
    display: inline-flex; align-items: center; gap: 12px; cursor: pointer; user-select: none;
    min-height: 22px;
  }
  .track {
    position: relative; width: 42px; height: 22px; flex: none; border-radius: 11px;
    background: var(--mfd-surface-active); border: 1px solid var(--mfd-border-strong);
    transition: background-color 167ms var(--mfd-ease-fast), border-color 167ms var(--mfd-ease-fast);
  }
  .knob {
    position: absolute; top: 3px; left: 3px; width: 14px; height: 14px; border-radius: 50%;
    background: var(--mfd-text-secondary); pointer-events: none;
    transition: left 167ms var(--mfd-ease-fast), width 83ms var(--mfd-ease-fast), background-color 167ms;
  }
  .root.on .track { background: var(--mfd-accent); border-color: var(--mfd-accent); }
  .root.on .knob { left: 23px; background: #fff; }
  .root:active .knob { width: 17px; }
  .root.on:active .knob { left: 20px; }
  .root.disabled { opacity: .45; cursor: not-allowed; }
  .text { font-size: 14px; }
`
);
class Ve extends u {
  static get observedAttributes() {
    return ["checked", "disabled", "checked-text", "unchecked-text", "name"];
  }
  get checked() {
    return this.has("checked");
  }
  set checked(t) {
    t ? this.setAttribute("checked", "") : this.removeAttribute("checked");
  }
  html() {
    const t = this.getAttribute("checked-text"), e = this.getAttribute("unchecked-text");
    return `<style>${m}${qe}</style>
      <div class="root ${this.has("checked") ? "on" : ""} ${this.has("disabled") ? "disabled" : ""}"
        role="switch" aria-checked="${this.has("checked")}" tabindex="0">
        <span class="track"><span class="knob"></span></span>
        ${t || e ? `<span class="text">${c(this.has("checked") ? t || "" : e || "")}</span>` : ""}
      </div>`;
  }
  bind() {
    const t = this.$(".root"), e = () => {
      this.has("disabled") || (this.checked = !this.checked, this.emit("change", { checked: this.checked }), this.emit("update:modelValue", { value: this.checked }));
    };
    t.addEventListener("click", e), t.addEventListener("keydown", (i) => {
      (i.key === " " || i.key === "Enter") && (i.preventDefault(), e());
    });
  }
}
f("mfd-switch", Ve);
const Xe = (
  /* css */
  `
  :host { display: inline-flex; width: 200px; height: 22px; align-items: center; --mfd-slider-pad: 8px; }
  :host([hollow]) { --mfd-slider-pad: 11px; }
  .root { position: relative; width: 100%; height: 22px; touch-action: none; }
  .track {
    position: absolute; left: var(--mfd-slider-pad); right: var(--mfd-slider-pad); top: 9.5px; height: 3px;
    border-radius: 2px; background: var(--mfd-slider-groove);
  }
  .fill { position: absolute; top: 9.5px; height: 3px; border-radius: 2px; background: var(--mfd-accent); }
  .handle {
    position: absolute; top: 3px; width: 16px; height: 16px; margin-left: -8px;
    border-radius: 50%; background: var(--mfd-flyout-bg);
    border: 4px solid var(--mfd-accent); box-shadow: none; cursor: grab;
  }
  .handle:active { cursor: grabbing; background: var(--mfd-accent); }
  .knob {
    display: none; position: absolute; left: 50%; top: 50%; width: 10px; height: 10px; border-radius: 5px;
    background: var(--mfd-accent); transform: translate(-50%, -50%) scale(1);
    transition: transform 100ms var(--mfd-ease-fast), background-color 100ms var(--mfd-ease-fast);
  }
  .root:hover .knob { transform: translate(-50%, -50%) scale(1.15); }
  :host([hollow]) .track, :host([hollow]) .fill { top: 9px; height: 4px; }
  :host([hollow]) .handle {
    top: 0; width: 22px; height: 22px; margin-left: -11px;
    background: var(--mfd-surface-strong);
    border: 1px solid var(--mfd-border-strong);
    box-shadow: 0 1px 3px var(--mfd-shadow-color);
  }
  :host([hollow]) .handle:active { background: var(--mfd-surface-strong); }
  :host([hollow]) .knob { display: block; }
  .tip {
    position: absolute; left: 50%; bottom: 24px; transform: translateX(-50%);
    background: var(--mfd-flyout-bg); border: 1px solid var(--mfd-border);
    border-radius: var(--mfd-radius-sm); box-shadow: var(--mfd-shadow-flyout);
    padding: 2px 6px; font-size: 12px; white-space: nowrap; opacity: 0; pointer-events: none;
    transition: opacity 120ms;
  }
  .root:hover .tip { opacity: 1; }
  :host([disabled]) .root { opacity: .45; pointer-events: none; }
`
);
class Ue extends u {
  static get observedAttributes() {
    return ["value", "min", "max", "step", "disabled", "hollow", "show-tip", "range"];
  }
  get value() {
    return this.getAttribute("value") ?? String(this.getNum("min", 0));
  }
  set value(t) {
    this.setAttribute("value", String(t));
  }
  _geometry() {
    const t = this.getNum("min", 0), e = this.getNum("max", 100), i = String(this.value).split(",").map(Number);
    let s = z(i[0] ?? t, t, e), r = this.has("range") ? z(i[1] ?? e, t, e) : s;
    r < s && ([s, r] = [r, s]);
    const a = this.has("hollow") ? 11 : 8, n = this.getBoundingClientRect().width || 200, l = Math.max(1, n - a * 2);
    return { min: t, max: e, a: s, b: r, pad: a, usable: l, pct: (d) => z((d - t) / (e - t || 1), 0, 1) };
  }
  html() {
    const { a: t, b: e, pad: i, usable: s, pct: r } = this._geometry(), a = (p) => `calc(${i}px + (100% - ${i * 2}px) * ${r(p)})`, n = (p) => this.has("show-tip") ? `<span class="tip" data-tip>${p}</span>` : "", l = this.has("range"), h = l ? a(t) : `${i}px`, d = l ? `calc((100% - ${i * 2}px) * ${r(e) - r(t)})` : `calc((100% - ${i * 2}px) * ${r(t)})`;
    return `<style>${m}${Xe}</style>
      <div class="root" role="slider" tabindex="0" aria-valuemin="${this.getNum("min", 0)}"
        aria-valuemax="${this.getNum("max", 100)}" aria-valuenow="${t}">
        <div class="track"></div>
        <div class="fill" style="left:${h};width:${d}"></div>
        <div class="handle" data-index="0" style="left:${a(t)}"><span class="knob"></span>${n(t)}</div>
        ${this.has("range") ? `<div class="handle" data-index="1" style="left:${a(e)}"><span class="knob"></span>${n(e)}</div>` : ""}
      </div>`;
  }
  sync(t) {
    ["range", "hollow", "show-tip", "disabled", "min", "max", "step"].includes(t) && this.render();
  }
  update() {
    this._connected && this._applyPositions();
  }
  _applyPositions() {
    const { a: t, b: e, pad: i, usable: s, pct: r } = this._geometry(), a = this.$(".fill"), n = this.$$(".handle"), l = this.$$("[data-tip]");
    if (!a || !n.length) return;
    const h = i + r(t) * s, d = i + r(e) * s, p = this.has("range");
    a.style.left = p ? `${h}px` : `${i}px`, a.style.width = `${Math.max(0, p ? d - h : h - i)}px`, n[0].style.left = `${h}px`, n[0].setAttribute("aria-valuenow", String(t)), n[1] && (n[1].style.left = `${d}px`), l.forEach((w, g) => {
      w.textContent = String(g === 0 ? t : e);
    });
  }
  _setValue(t, e) {
    const { min: i, max: s, a: r, b: a, pad: n, usable: l } = this._geometry(), h = this.getBoundingClientRect(), d = z((t - h.left - n) / l, 0, 1), p = this.getNum("step", 1) || 1, w = i + d * (s - i), g = z(Math.round(w / p) * p, i, s);
    let x = r, $ = a;
    this.has("range") ? e === 0 ? x = Math.min(g, a) : $ = Math.max(g, r) : x = g, this.value = this.has("range") ? `${x},${$}` : String(x), this.emit("input", { value: this.has("range") ? [x, $] : x }), this._applyPositions();
  }
  bind() {
    const t = this.$(".root");
    if (!t || this.has("disabled")) return;
    this._applyPositions();
    let e = 0;
    t.addEventListener("pointerdown", (i) => {
      if (this.has("disabled")) return;
      i.preventDefault();
      const s = i.target.closest?.(".handle");
      if (s) e = Number(s.dataset.index);
      else if (this.has("range")) {
        const n = this.$$(".handle"), l = Math.abs(i.clientX - n[0].getBoundingClientRect().left - 11), h = Math.abs(i.clientX - n[1].getBoundingClientRect().left - 11);
        e = l <= h ? 0 : 1;
      } else e = 0;
      const r = (n) => this._setValue(n.clientX, e), a = () => {
        this.removeEventListener("pointermove", r), this.removeEventListener("pointerup", a), this.removeEventListener("pointercancel", a);
        try {
          this.releasePointerCapture(i.pointerId);
        } catch {
        }
        this.emit("change", { value: this.value });
      };
      try {
        this.setPointerCapture(i.pointerId);
      } catch {
      }
      this.addEventListener("pointermove", r), this.addEventListener("pointerup", a), this.addEventListener("pointercancel", a), this._setValue(i.clientX, e);
    }), t.addEventListener("keydown", (i) => {
      const { min: s, max: r, a } = this._geometry(), n = this.getNum("step", 1) || 1;
      let l = a;
      if (i.key === "ArrowRight" || i.key === "ArrowUp") l = z(l + n, s, r);
      else if (i.key === "ArrowLeft" || i.key === "ArrowDown") l = z(l - n, s, r);
      else return;
      i.preventDefault(), this.value = String(l), this.emit("change", { value: l });
    }), !this._resizeObserver && typeof ResizeObserver < "u" && (this._resizeObserver = new ResizeObserver(() => this._applyPositions()), this._resizeObserver.observe(this));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._resizeObserver?.disconnect(), this._resizeObserver = null;
  }
}
f("mfd-slider", Ue);
const Ke = (
  /* css */
  `
  :host { display: inline-flex; width: 130px; }
  .wrap { position: relative; width: 100%; }
  .wrap mfd-input { width: 100%; }
  .steps {
    position: absolute; right: 1px; top: 1px; bottom: 1px; width: 24px;
    display: flex; flex-direction: column; opacity: 0; transition: opacity 120ms;
  }
  .wrap:hover .steps, .wrap:focus-within .steps { opacity: 1; }
  .step {
    flex: 1; display: flex; align-items: center; justify-content: center;
    color: var(--mfd-text-secondary); background: transparent; border-radius: 2px;
  }
  .step:hover { background: var(--mfd-hover-color); color: var(--mfd-accent); }
  .step:active { background: var(--mfd-press-color); }
`
);
class Ge extends u {
  static get observedAttributes() {
    return ["value", "min", "max", "step", "decimals", "disabled"];
  }
  get value() {
    return Number(this.getAttribute("value") || 0);
  }
  set value(t) {
    this.setAttribute("value", String(t));
  }
  html() {
    const t = this.getNum("decimals", 0), e = this.value.toFixed(t);
    return `<style>${m}${Ke}</style>
      <div class="wrap">
        <mfd-input part="input" value="${e}" ${this.has("disabled") ? "disabled" : ""}></mfd-input>
        <div class="steps">
          <button class="step" data-step="1" tabindex="-1">${v("chevronUp", 12)}</button>
          <button class="step" data-step="-1" tabindex="-1">${v("chevronDown", 12)}</button>
        </div>
      </div>`;
  }
  bind() {
    const t = this.$("mfd-input"), e = (i) => {
      const s = this.getNum("min", -1 / 0), r = this.getNum("max", 1 / 0);
      this.getNum("step", 1);
      const a = this.getNum("decimals", 0), n = Number(Number(z(i, s, r)).toFixed(a));
      this.value = n, t.value = n.toFixed(a), this.emit("input", { value: n }), this.emit("change", { value: n });
    };
    t.addEventListener("input", (i) => {
      const s = parseFloat(i.detail.value);
      Number.isFinite(s) && (this.value = s, this.emit("input", { value: s }));
    }), t.addEventListener("change", (i) => e(parseFloat(i.detail.value))), this.$$(".step").forEach((i) => i.addEventListener("click", () => {
      e(this.value + Number(i.dataset.step) * (this.getNum("step", 1) || 1));
    }));
  }
}
f("mfd-spin-box", Ge);
const Gt = (
  /* css */
  `
  :host { display: inline-flex; width: 200px; }
  .root { position: relative; width: 100%; }
  .control {
    display: flex; align-items: center; width: 100%; height: 32px; padding: 0 10px;
    background: var(--mfd-surface); border: 1px solid var(--mfd-border);
    border-bottom-color: var(--mfd-border-strong); border-radius: var(--mfd-radius);
    cursor: pointer; user-select: none;
  }
  .control:hover { background: var(--mfd-surface-hover); }
  .control.open { border-color: var(--mfd-accent); box-shadow: inset 0 -1px 0 var(--mfd-accent); }
  .control input { flex: 1; min-width: 0; border: 0; outline: 0; background: transparent; color: inherit; }
  .text { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .text.placeholder { color: var(--mfd-text-tertiary); }
  .arrow { display: inline-flex; color: var(--mfd-text-secondary); transition: transform 167ms var(--mfd-ease-fast); }
  .control.open .arrow { transform: rotate(180deg); }
  .pop {
    position: fixed; z-index: var(--mfd-z-popover); width: 200px; box-sizing: border-box;
    max-height: 280px; overflow: auto;
    padding: 4px 0; margin: 0; list-style: none; background: var(--mfd-menu-bg);
    border: 1px solid var(--mfd-border); border-radius: var(--mfd-radius-lg);
    box-shadow: var(--mfd-shadow-flyout); animation: mfd-pop-in 150ms var(--mfd-ease-fast);
  }
  @keyframes mfd-pop-in { from { opacity: 0; transform: translateY(-4px) scale(.98); } }
  .opt { position: relative; padding: 6px 12px; cursor: pointer; white-space: nowrap; border-radius: var(--mfd-radius-sm); margin: 0 4px; }
  .opt:hover { background: var(--mfd-hover-color); }
  .opt.active { color: var(--mfd-accent); font-weight: 600; }
  /* 选中项左侧竖条：官方 Fluent 下拉的选中指示（单选）+ 多选也可用，替代/补充右侧对勾 */
  .opt.active::before {
    content: ''; position: absolute; left: 0; top: 50%; transform: translateY(-50%);
    width: 3px; height: 60%; border-radius: 2px; background: var(--mfd-accent);
  }
  .opt .check { float: right; display: inline-flex; }
  /* 单选：左竖条即选中指示，隐藏右侧对勾以贴近官方 Fluent 下拉；多选保留对勾（配合竖条） */
  :host(:not([multiple])) .opt .check { display: none; }
  /* 带说明文字的选项：两行（主标题 + 灰色说明） */
  .opt.with-desc { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; padding: 7px 12px; white-space: normal; }
  .opt.with-desc .check { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); float: none; }
  .opt-desc { font-size: 12px; color: var(--mfd-text-tertiary); font-weight: 400; line-height: 1.3; }
  :host([disabled]) .control { opacity: .45; pointer-events: none; }
  /* auto-width：触发器宽度随「当前选项文本」弹性伸缩，受 --mfd-combo-max-width 限制；超长省略 */
  :host([auto-width]) { width: auto; max-width: var(--mfd-combo-max-width, 100%); }
  :host([auto-width]) .root { width: max-content; max-width: 100%; }
  :host([auto-width]) .control { width: max-content; max-width: 100%; flex-wrap: nowrap; }
  :host([auto-width]) .text { flex: 0 1 auto; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  /* 浮层宽度随「最长选项」内容撑开，不小于触发器、不超过上限 */
  :host([auto-width]) .pop { width: max-content; max-width: var(--mfd-combo-pop-max-width, 480px); }
  /* size：紧凑档位，让下拉能装进密集表单行而不溢出（需覆盖 selectStyles 的 min-height） */
  :host([size="small"]) .control { height: 26px; min-height: 26px; font-size: 12px; padding: 0 8px; }
  :host([size="compact"]) .control { height: 24px; min-height: 24px; font-size: 12px; padding: 0 8px; border-radius: var(--mfd-radius-sm); }
  /* fill：在容器（多为 flex 行）里占满剩余宽度并允许收缩 */
  :host([fill]) { flex: 1 1 0; width: auto; min-width: 0; }
`
);
class lt extends u {
  static get observedAttributes() {
    return ["value", "placeholder", "disabled", "editable", "name", "auto-width"];
  }
  constructor() {
    super(), this._options = [];
  }
  get options() {
    return this._options || [];
  }
  set options(t) {
    this._options = Array.isArray(t) ? t : [], this._connected && this._rendered && this.render();
  }
  get value() {
    return this.getAttribute("value") ?? "";
  }
  set value(t) {
    this.setAttribute("value", String(t ?? ""));
  }
  _currentLabel() {
    const t = this.options.find((e) => String(e.value ?? e) === String(this.value));
    return t ? t.label ?? t.value ?? t : this.value;
  }
  html() {
    const t = this._currentLabel(), e = this.options.map((s) => {
      const r = String(s.value ?? s), a = String(s.label ?? s.value ?? s), n = c(a), l = s.desc ? `<span class="opt-desc">${c(String(s.desc))}</span>` : "";
      return `<li class="opt ${l ? "with-desc" : ""} ${r === String(this.value) ? "active" : ""}" data-value="${c(r)}" title="${n}"><span class="opt-label">${n}</span>${l}${r === String(this.value) ? `<span class="check">${v("check", 14)}</span>` : ""}</li>`;
    }).join(""), i = String(t || this.getAttribute("placeholder") || "");
    return `<style>${m}${Gt}</style>
      <div class="root">
        <div class="control" role="combobox" tabindex="0" aria-expanded="false">
          ${this.has("editable") ? `<input data-focus-id value="${c(String(t || ""))}" placeholder="${c(this.getAttribute("placeholder") || "")}" />` : `<span class="text ${t ? "" : "placeholder"}" title="${c(i)}">${c(i)}</span>`}
          <span class="arrow">${v("chevronDown", 14)}</span>
        </div>
        <ul class="pop" hidden>${e}</ul>
      </div>`;
  }
  sync(t) {
    t !== "value" && this.render();
  }
  /** 定位下拉浮层并同步 fixed 自绘滚动条 bar（跟随锚点） */
  _placePop(t, e) {
    B(t, e, { placement: this.has("auto-width") ? "bottom-end" : "bottom-start" }), this._autoScrollbar?.update();
  }
  /** 打开期间监听滚动/缩放实时重定位（与 Popover/Flyout 一致） */
  _watchPopPosition(t, e) {
    this._unwatchPopPosition(), this._reposition = () => {
      e.hidden || this._placePop(t, e);
    }, window.addEventListener("scroll", this._reposition, !0), window.addEventListener("resize", this._reposition);
  }
  _unwatchPopPosition() {
    this._reposition && (window.removeEventListener("scroll", this._reposition, !0), window.removeEventListener("resize", this._reposition), this._reposition = null);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._unwatchPopPosition(), this._autoScrollbar?.detach(), this._autoScrollbar = null;
  }
  update() {
    if (!this._connected) return;
    const t = String(this._currentLabel() || ""), e = this.$("input");
    if (e)
      !(e.getRootNode()?.activeElement === e) && e.value !== t && (e.value = t);
    else {
      const i = this.$(".text");
      if (i) {
        const s = t || this.getAttribute("placeholder") || "";
        i.textContent = s, i.title = s, i.classList.toggle("placeholder", !t);
      }
    }
    this.$$(".opt").forEach((i) => {
      const s = i.dataset.value === String(this.value);
      i.classList.toggle("active", s), s && !i.querySelector(".check") ? i.insertAdjacentHTML("beforeend", `<span class="check">${v("check", 14)}</span>`) : s || i.querySelector(".check")?.remove();
    });
  }
  bind() {
    this._unwatchPopPosition();
    const t = this.$(".control"), e = this.$(".pop"), i = this.$("input"), s = () => {
      this.has("disabled") || !e.hidden || (e.hidden = !1, t.classList.add("open"), t.setAttribute("aria-expanded", "true"), e.style.width = this.has("auto-width") ? "" : `${t.getBoundingClientRect().width}px`, this._placePop(t, e), this._watchPopPosition(t, e), this._outside = F(this, () => r(), { ignore: [e] }));
    }, r = () => {
      e.hidden = !0, t.classList.remove("open"), t.setAttribute("aria-expanded", "false"), this._unwatchPopPosition(), typeof this._outside == "function" && (this._outside(), this._outside = null);
    };
    t.addEventListener("click", (a) => {
      a.target !== i && s();
    }), t.addEventListener("keydown", (a) => {
      (a.key === "ArrowDown" || a.key === "Enter") && (a.preventDefault(), s()), a.key === "Escape" && r();
    }), i?.addEventListener("input", () => {
      this.value = i.value, this.emit("input", { value: i.value }), this.emit("update:modelValue", { value: i.value });
    }), this.$$(".opt").forEach((a) => a.addEventListener("click", () => {
      const n = a.dataset.value;
      this.value = n, i && (i.value = this.options.find((l) => String(l.value ?? l) === n)?.label ?? n), r(), this.emit("change", { value: n }), this.emit("update:modelValue", { value: n });
    })), this._autoScrollbar?.detach(), this._autoScrollbar = T(e, this, { vertical: !0, horizontal: !1, fixed: !0 });
  }
}
f("mfd-combo-box", lt);
const Ze = (
  /* css */
  `
  .control { flex-wrap: wrap; gap: 4px; height: auto; min-height: 32px; padding: 0 10px; align-items: center; }
  .tags { display: flex; flex: 1; min-width: 0; flex-wrap: wrap; gap: 4px; align-items: center; align-self: center; }
  .tags:empty { display: none; }
  .tags mfd-tag { height: 24px; font-size: 12px; }
  .collapse-text { color: var(--mfd-text-secondary); font-size: 12px; }
  .search { flex: 1; min-width: 60px; height: 24px; align-self: center; border: 0; outline: 0; background: transparent; color: inherit; }
  .group-title { padding: 8px 12px 2px; font-size: 12px; color: var(--mfd-text-tertiary); font-weight: 600; }
  .opt { position: relative; padding-right: 36px; }
  .opt .check { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); float: none; margin: 0; }
  .opt.disabled { opacity: .45; pointer-events: none; }
  .opt.active { background: var(--mfd-press-color); }
  .opt.hover { background: var(--mfd-hover-color); }
  .empty { padding: 10px 12px; color: var(--mfd-text-tertiary); font-size: 13px; }
  .clear { display: inline-flex; opacity: .6; cursor: pointer; }
  .clear:hover { opacity: 1; }
`
);
class Zt extends lt {
  static get observedAttributes() {
    return [
      "value",
      "placeholder",
      "disabled",
      "clearable",
      "multiple",
      "collapse-tags",
      "filterable",
      "allow-create",
      "default-first-option",
      "name",
      "auto-width"
    ];
  }
  constructor() {
    super(), this._groups = [], this._createdOptions = [], this._query = "", this._highlightIndex = -1, this.filterMethod = null;
  }
  get groups() {
    return this._groups || [];
  }
  set groups(t) {
    this._groups = Array.isArray(t) ? t : [], this._connected && this._rendered && this.render();
  }
  get value() {
    const t = this.getAttribute("value");
    return this.has("multiple") ? t ? t.split(",") : [] : t ?? "";
  }
  set value(t) {
    this.setAttribute("value", Array.isArray(t) ? t.join(",") : String(t ?? ""));
  }
  _allOptions() {
    const t = [];
    return this.groups.length ? this.groups.forEach((e) => (e.options || []).forEach((i) => {
      t.push({ ...i, disabled: !!(i.disabled || e.disabled), group: e.label });
    })) : this.options.forEach((e) => t.push(e)), this._createdOptions.forEach((e) => t.push(e)), t;
  }
  _selectedOptions() {
    const t = this._allOptions();
    return this.has("multiple") ? this.value.map((e) => t.find((i) => this._optionValue(i) === String(e)) || { label: String(e), value: String(e), created: !0 }) : t.filter((e) => this._isSelected(this._optionValue(e)));
  }
  _optionValue(t) {
    return String(t?.value ?? t);
  }
  _optionLabel(t) {
    return String(t?.label ?? t?.value ?? t ?? "");
  }
  _isSelected(t) {
    const e = this.value;
    return this.has("multiple") ? e.some((i) => String(i) === String(t)) : String(e) === String(t);
  }
  _optionHtml(t) {
    const e = this._optionValue(t), i = this._optionLabel(t), s = this._isSelected(e), r = typeof t.render == "function" ? t.render(i, t) : `<span class="opt-label">${c(i)}</span>`, a = !t.render && t.desc ? `<span class="opt-desc">${c(String(t.desc))}</span>` : "";
    return `<li class="opt ${a ? "with-desc" : ""} ${s ? "active" : ""} ${t.disabled ? "disabled" : ""}"
      data-value="${c(e)}" role="option" aria-selected="${s}" title="${c(String(i))}">
      ${r}${a}${s ? `<span class="check">${v("check", 14)}</span>` : ""}</li>`;
  }
  _optionsHtml() {
    const t = this._query, e = t.toLowerCase(), i = this._allOptions(), s = i.filter((d) => !d.created), r = (d) => typeof this.filterMethod == "function" ? this.filterMethod(t, d) : this._optionLabel(d).toLowerCase().includes(e), a = t && this.has("filterable") ? s.filter(r) : i, n = s.some((d) => this._optionLabel(d) === t);
    let h = this.has("filterable") && this.has("allow-create") && t !== "" && !n ? `<li class="opt" data-value="${c(t)}" data-created="1" role="option">${c(t)}</li>` : "";
    return this.groups.length ? h += this.groups.map((d) => {
      const p = (d.options || []).filter((w) => !t || !this.has("filterable") || r(w));
      return p.length ? `<li class="group-title">${c(d.label || "")}</li>${p.map((w) => this._optionHtml(w)).join("")}` : "";
    }).join("") : a.length && (h += a.map((d) => this._optionHtml(d)).join("")), h || '<li class="empty">无匹配数据</li>';
  }
  html() {
    const t = this._selectedOptions(), e = this.has("multiple"), i = this.getAttribute("placeholder") || "请选择";
    let s = "";
    if (e) {
      const a = !this.has("collapse-tags") || t.length <= 1, n = a ? t : t.slice(0, 1), l = n.map((p) => `<mfd-tag closable data-value="${c(this._optionValue(p))}">${c(this._optionLabel(p))}</mfd-tag>`).join(""), h = a ? "" : `<span class="collapse-text">+${t.length - n.length}</span>`, d = this.has("filterable") || this.has("allow-create") ? `<input class="search" data-focus-id placeholder="${c(i)}" />` : "";
      s = `<span class="tags">${l}${h}</span>${d}`;
    } else if (this.has("filterable") || this.has("allow-create")) {
      const a = t.length ? this._optionLabel(t[0]) : "";
      s = `<input class="search" data-focus-id value="${c(a)}" placeholder="${c(i)}" />`;
    } else {
      const a = t.length ? String(this._optionLabel(t[0])) : String(i);
      s = `<span class="text ${t.length ? "" : "placeholder"}" title="${c(a)}">${c(a)}</span>`;
    }
    const r = this.has("clearable") && !e && t.length ? `<span class="clear" data-clear role="button" aria-label="清空">${v("close", 12)}</span>` : "";
    return `<style>${m}${Gt}${Ze}</style>
      <div class="root">
        <div class="control" role="combobox" tabindex="0" aria-expanded="false">
          ${s}${r}<span class="arrow">${v("chevronDown", 14)}</span>
        </div>
        <ul class="pop" hidden>${this._optionsHtml()}</ul>
      </div>`;
  }
  update() {
    !this._connected || !this._rendered || this._suppressUpdate || this.render();
  }
  bind() {
    this._unwatchPopPosition();
    const t = this.$(".control"), e = this.$(".pop"), i = this.$(".search");
    if (!t || !e) return;
    const s = () => {
      this.has("disabled") || !e.hidden || (e.hidden = !1, t.classList.add("open"), t.setAttribute("aria-expanded", "true"), e.style.width = this.has("auto-width") ? "" : `${t.getBoundingClientRect().width}px`, this._placePop(t, e), this._watchPopPosition(t, e), this._outside = F(this, () => r(), { ignore: [e] }));
    }, r = () => {
      e.hidden = !0, t.classList.remove("open"), t.setAttribute("aria-expanded", "false"), this._unwatchPopPosition(), typeof this._outside == "function" && (this._outside(), this._outside = null);
    }, a = () => this.matches(":focus-within") || !!this.shadowRoot?.activeElement || this.contains(document.activeElement), n = () => setTimeout(() => {
      a() || r();
    }, 150);
    t.addEventListener("focusout", n), this._autoScrollbar?.detach(), this._autoScrollbar = T(e, this, { vertical: !0, horizontal: !1, fixed: !0 });
    const l = () => {
      e.innerHTML = this._optionsHtml(), this._applyHighlight(e), this._bindOptions(e, r), this._autoScrollbar?.update();
    }, h = (d, p = {}) => {
      this._suppressUpdate = !0, this.value = d, this._suppressUpdate = !1, this.emit("change", { value: this.value, ...p }), this.emit("update:modelValue", { value: this.value }), this._query = "", this.has("multiple") && (this._reopenAfterRender = !0), this.render(), this._restoreAfterRender();
    };
    t.addEventListener("click", (d) => {
      d.target.closest("[data-clear]") || d.target.closest("mfd-tag") || d.target === i || s();
    }), t.addEventListener("keydown", (d) => {
      (d.key === "ArrowDown" || d.key === "Enter") && (d.preventDefault(), s()), d.key === "Escape" && r();
    }), this.$("[data-clear]")?.addEventListener("click", (d) => {
      d.stopPropagation(), h("", { cleared: !0 }), this.emit("clear", {});
    }), this.$$("mfd-tag[data-value]").forEach((d) => {
      d.addEventListener("close", () => {
        const p = this.value.filter((w) => String(w) !== d.dataset.value);
        h(p, { removed: d.dataset.value }), this.emit("remove-tag", { value: d.dataset.value });
      });
    }), i && (i.addEventListener("input", () => {
      this._query = i.value, s(), l(), this._highlightIndex = this.has("default-first-option") ? 0 : -1, this._applyHighlight(e);
    }), i.addEventListener("focus", s), i.addEventListener("keydown", (d) => {
      const p = this.$$(".opt:not(.disabled)", e);
      if (d.key === "ArrowDown") {
        if (d.preventDefault(), s(), !p.length) return;
        this._highlightIndex = (this._highlightIndex + 1) % p.length, this._applyHighlight(e);
      } else if (d.key === "ArrowUp") {
        if (d.preventDefault(), s(), !p.length) return;
        this._highlightIndex = (this._highlightIndex - 1 + p.length) % p.length, this._applyHighlight(e);
      } else if (d.key === "Enter") {
        if (d.preventDefault(), e.hidden) {
          s();
          return;
        }
        this.$$(".opt:not(.disabled)", e)[this._highlightIndex]?.click();
      } else d.key === "Escape" && r();
    })), this._bindOptions(e, r), this._reopenAfterRender && (this._reopenAfterRender = !1, s());
  }
  _restoreAfterRender() {
    if (!this.has("multiple")) return;
    (this.$(".search") || this.$(".control"))?.focus();
  }
  _applyHighlight(t) {
    this.$$(".opt:not(.disabled)", t).forEach((i, s) => i.classList.toggle("hover", s === this._highlightIndex));
  }
  _bindOptions(t, e) {
    const i = this.$$(".opt:not(.disabled)", t);
    i.forEach((s) => {
      s.addEventListener("mouseenter", () => {
        this._highlightIndex = i.indexOf(s), this._applyHighlight(t);
      }), s.addEventListener("click", () => {
        const r = s.dataset.created ? { label: s.dataset.value, value: s.dataset.value, created: !0 } : this._allOptions().find((a) => this._optionValue(a) === s.dataset.value);
        r && this._choose(r, e, null);
      });
    });
  }
  _choose(t, e, i) {
    const s = this._optionValue(t);
    t.created && !this._createdOptions.some((a) => this._optionValue(a) === s) && this._createdOptions.push({ label: s, value: s, created: !0 });
    const r = i || ((a, n) => {
      this._suppressUpdate = !0, this.value = a, this._suppressUpdate = !1, this.emit("change", { value: this.value, ...n }), this.emit("update:modelValue", { value: this.value }), this._query = "", this.has("multiple") && (this._reopenAfterRender = !0), this.render(), this._restoreAfterRender();
    });
    if (this.has("multiple") || e?.(), this.has("multiple")) {
      const a = this.value, n = a.some((l) => String(l) === s) ? a.filter((l) => String(l) !== s) : [...a, s];
      r(n, { selected: s });
    } else
      r(s, { selected: s });
  }
}
f("mfd-select", Zt);
const Je = (
  /* css */
  `
  :host { display: inline-flex; flex: none; white-space: nowrap; }
  .tag {
    display: inline-flex; align-items: center; gap: 5px; height: 24px; padding: 0 8px;
    white-space: nowrap;
    border-radius: var(--mfd-radius-sm); font-size: 12px;
    background: var(--mfd-surface-active); border: 1px solid var(--mfd-border); color: var(--mfd-text);
  }
  :host([type="accent"]) .tag { background: var(--mfd-accent); border-color: var(--mfd-accent); color: #fff; }
  :host([type="success"]) .tag { background: var(--mfd-success-bg); color: var(--mfd-success-fg); border-color: transparent; }
  :host([type="warning"]) .tag { background: var(--mfd-warning-bg); color: var(--mfd-warning-fg); border-color: transparent; }
  :host([type="error"]) .tag { background: var(--mfd-error-bg); color: var(--mfd-error-fg); border-color: transparent; }
  .close { display: inline-flex; cursor: pointer; opacity: .6; }
  .close:hover { opacity: 1; }
`
);
class Qe extends u {
  static get observedAttributes() {
    return ["type", "closable"];
  }
  html() {
    return `<style>${m}${Je}</style>
      <span class="tag"><slot></slot>${this.has("closable") ? `<span class="close" role="button" aria-label="移除">${v("close", 11)}</span>` : ""}</span>`;
  }
  bind() {
    this.$(".close")?.addEventListener("click", () => {
      this.emit("close", {}), this.remove();
    });
  }
}
f("mfd-tag", Qe);
const ti = (
  /* css */
  `
  :host { display: inline-flex; vertical-align: middle; }
  .badge {
    display: inline-flex; align-items: center; justify-content: center; min-width: 18px; height: 18px;
    padding: 0 5px; border-radius: var(--mfd-radius-pill); font-size: 11px; font-weight: 600;
    background: var(--mfd-accent); color: #fff; line-height: 1;
  }
  :host([type="dot"]) .badge { min-width: 8px; width: 8px; height: 8px; padding: 0; }
  :host([type="success"]) .badge { background: var(--mfd-success-fg); }
  :host([type="warning"]) .badge { background: var(--mfd-warning-fg); color: #1a1a1a; }
  :host([type="error"]) .badge { background: var(--mfd-error-fg); }
  :host([type="info"]) .badge { background: #5b5fc7; }
`
);
class Lt extends u {
  static get observedAttributes() {
    return ["value", "type"];
  }
  html() {
    return `<style>${m}${ti}</style><span class="badge">${this.has("type") && this.getAttribute("type") === "dot" ? "" : c(this.getAttribute("value") || "")}</span>`;
  }
}
f("mfd-info-badge", Lt);
const ei = (
  /* css */
  `
  :host { display: inline-flex; }
  .avatar {
    display: inline-flex; align-items: center; justify-content: center; overflow: hidden;
    width: var(--mfd-avatar-size, 36px); height: var(--mfd-avatar-size, 36px);
    border-radius: 50%; background: var(--mfd-accent);
    color: #fff; font-size: var(--mfd-avatar-font-size, 14px); font-weight: 600; user-select: none; flex: none;
  }
  .avatar img { width: 100%; height: 100%; object-fit: cover; }
  :host([shape="square"]) .avatar { border-radius: var(--mfd-radius); }
  :host([size="small"]) { --mfd-avatar-size: 28px; --mfd-avatar-font-size: 12px; }
  :host([size="large"]) { --mfd-avatar-size: 48px; --mfd-avatar-font-size: 18px; }
`
);
class Jt extends u {
  static get observedAttributes() {
    return ["src", "text", "size", "shape"];
  }
  html() {
    const t = this.getAttribute("src"), e = this.getAttribute("text") || "", i = parseFloat(this.getAttribute("size")), r = Number.isFinite(i) && !["small", "large"].includes(this.getAttribute("size")) ? `--mfd-avatar-size:${i}px;--mfd-avatar-font-size:${Math.max(9, Math.round(i * 0.5))}px;` : "";
    return `<style>${m}${ei}</style>
      <span class="avatar" ${r ? `style="${r}"` : ""}>${t ? `<img src="${c(t)}" alt="${c(e)}" />` : c(e.slice(0, 2))}</span>`;
  }
}
f("mfd-avatar", Jt);
class ii extends u {
  static get observedAttributes() {
    return ["direction", "dashed"];
  }
  html() {
    const t = this.getAttribute("direction") === "vertical";
    return `<style>${m}
      :host { display: ${t ? "inline-flex" : "block"}; width: ${t ? "1px" : "100%"}; height: ${t ? "100%" : "1px"}; }
      .line { width: 100%; height: 100%; border-top: 1px ${this.has("dashed") ? "dashed" : "solid"} var(--mfd-border); }
      :host([direction="vertical"]) .line { border-top: 0; border-left: 1px ${this.has("dashed") ? "dashed" : "solid"} var(--mfd-border); }
    </style><div class="line" role="separator"></div>`;
  }
}
f("mfd-divider", ii);
class Qt extends u {
  static get observedAttributes() {
    return ["value", "indeterminate", "size", "stroke-width"];
  }
  html() {
    const t = this.getNum("size", 36), e = this.getNum("stroke-width", 4), i = (t - e) / 2, s = 2 * Math.PI * i, r = z(this.getNum("value", 0), 0, 100), a = this.has("indeterminate"), n = a ? s * 0.25 : s * r / 100;
    return `<style>${m}
      :host { display: inline-flex; width: ${t}px; height: ${t}px; }
      svg { width: 100%; height: 100%; transform: rotate(-90deg); }
      .bg { fill: none; stroke: var(--mfd-surface-active); stroke-width: ${e}; }
      .fg { fill: none; stroke: var(--mfd-accent); stroke-width: ${e}; stroke-linecap: round;
            stroke-dasharray: ${n} ${s}; transition: stroke-dasharray 150ms var(--mfd-ease-fast); }
      ${a ? `@keyframes mfd-ring { 0% { stroke-dashoffset: ${s}; } 100% { stroke-dashoffset: 0; } }
      .fg { animation: mfd-ring 1s linear infinite; }` : ""}
    </style>
    <svg viewBox="0 0 ${t} ${t}" role="progressbar" aria-valuenow="${r}">
      <circle class="bg" cx="${t / 2}" cy="${t / 2}" r="${i}"></circle>
      <circle class="fg" cx="${t / 2}" cy="${t / 2}" r="${i}"></circle>
    </svg>`;
  }
}
f("mfd-progress-ring", Qt);
class te extends u {
  static get observedAttributes() {
    return ["value", "indeterminate", "height", "show-text"];
  }
  html() {
    const t = z(this.getNum("value", 0), 0, 100), e = this.getNum("height", 4), i = this.has("indeterminate");
    return `<style>${m}
      :host { display: block; width: 100%; }
      .row { display: flex; align-items: center; gap: 10px; }
      .track { position: relative; flex: 1; height: ${e}px; border-radius: ${e / 2}px;
               background: var(--mfd-surface-active); overflow: hidden; }
      .fill { height: 100%; width: ${i ? "35%" : `${t}%`}; border-radius: inherit;
              background: var(--mfd-accent); transition: width 150ms var(--mfd-ease-fast); }
      ${i ? `@keyframes mfd-bar { 0% { transform: translateX(-110%); } 100% { transform: translateX(390%); } }
      .fill { animation: mfd-bar 1.4s var(--mfd-ease-fast) infinite; }` : ""}
      .pct { font-size: 12px; color: var(--mfd-text-secondary); min-width: 34px; text-align: right; }
    </style>
    <div class="row">
      <div class="track" role="progressbar" aria-valuenow="${t}"><div class="fill"></div></div>
      ${this.has("show-text") && !i ? `<span class="pct">${Math.round(t)}%</span>` : ""}
    </div>`;
  }
}
f("mfd-progress-bar", te);
class si extends u {
  static get observedAttributes() {
    return ["size", "label"];
  }
  html() {
    const t = this.getNum("size", 24);
    return `<style>${m}
      :host { display: inline-flex; align-items: center; gap: 8px; }
      .spin { width: ${t}px; height: ${t}px; border-radius: 50%;
        border: ${Math.max(2, t / 10)}px solid var(--mfd-surface-active);
        border-top-color: var(--mfd-accent); animation: mfd-loading .8s linear infinite; }
      @keyframes mfd-loading { to { transform: rotate(360deg); } }
    </style><span class="spin" role="status"></span><span><slot>${c(this.getAttribute("label") || "")}</slot></span>`;
  }
}
f("mfd-loading", si);
const oi = (
  /* css */
  `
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
);
class K extends u {
  static get observedAttributes() {
    return ["elevated", "clickable", "header", "no-padding", "flat"];
  }
  html() {
    const t = this.getAttribute("header");
    return `<style>${m}${oi}</style>
      <div class="card" part="card">
        ${t ? `<div class="header">${c(t)}</div>` : ""}
        <div class="body" part="body"><slot></slot></div>
      </div>`;
  }
  bind() {
    this.has("clickable") && this.$(".card").addEventListener("click", (t) => this.emit("mfd-click", { originalEvent: t }));
  }
}
f("mfd-card", K);
const ri = (
  /* css */
  `
  :host { display: block; }
  .list { display: block; border-radius: 7px; overflow: hidden; }
`
);
class ee extends u {
  html() {
    return `<style>${m}${ri}</style><div class="list" role="list"><slot></slot></div>`;
  }
  clearSelection() {
    this.querySelectorAll("mfd-list-item[selected]").forEach((t) => t.removeAttribute("selected")), this.emit("change", { value: null, selected: !1 });
  }
}
f("mfd-list", ee);
const ai = (
  /* css */
  `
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
);
class ni extends u {
  static get observedAttributes() {
    return ["selected", "disabled", "clickable"];
  }
  html() {
    return `<style>${m}${ai}</style>
      <div class="item ${this.has("clickable") ? "clickable" : ""} ${this.has("selected") ? "selected" : ""} ${this.has("disabled") ? "disabled" : ""}"
        role="listitem" tabindex="0">
        <span class="content"><slot></slot></span>
      </div>`;
  }
  bind() {
    if (!this.has("clickable")) return;
    const t = () => {
      if (this.has("disabled")) return;
      const e = this.has("selected");
      if (e)
        this.removeAttribute("selected");
      else {
        const s = this.closest("mfd-list");
        s?.has("multiple") || s?.querySelectorAll("mfd-list-item[selected]").forEach((r) => {
          r !== this && r.removeAttribute("selected");
        }), this.setAttribute("selected", "");
      }
      const i = { value: this.getAttribute("value"), selected: !e };
      this.emit("select", i), this.emit("change", i);
    };
    this.$(".item").addEventListener("click", t), this.$(".item").addEventListener("keydown", (e) => {
      e.key === "Enter" && t();
    });
  }
}
f("mfd-list-item", ni);
const li = (
  /* css */
  `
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
);
class ie extends u {
  static get observedAttributes() {
    return ["row-key", "striped"];
  }
  constructor() {
    super(), this.columns = [], this.data = [], this.selectedKeys = [];
  }
  setColumns(t) {
    this.columns = t || [], this._rendered && this.update();
  }
  setData(t) {
    this.data = t || [], this._rendered && this.update();
  }
  html() {
    const t = this.columns, e = t.map((r) => `<th style="${r.width ? `width:${r.width}` : ""}">${c(r.title ?? r.label ?? "")}</th>`).join(""), i = this.getAttribute("row-key") || "id", s = this.data.map((r, a) => {
      const n = this.selectedKeys.includes(r[i]), l = t.map((h) => {
        const d = r[h.key ?? h.dataIndex], p = h.render ? h.render(d, r, a) : c(String(d ?? ""));
        return `<td class="${h.wrap ? "wrap" : ""}" style="${h.width ? `width:${h.width}` : ""}"><div class="cell-content">${p}</div></td>`;
      }).join("");
      return `<tr data-index="${a}" class="${n ? "selected" : ""}">${l}</tr>`;
    }).join("");
    return `<style>${m}${li}</style>
      <div class="table-host"><div class="table-scroll"><table><thead><tr>${e}</tr></thead><tbody>${s}</tbody></table></div></div>`;
  }
  bind() {
    this._autoScrollbar?.detach(), this._autoScrollbar = T(this.$(".table-scroll"), this.$(".table-host"), { vertical: !0, horizontal: !0 }), this.$$("tbody tr").forEach((t) => t.addEventListener("click", () => {
      const e = Number(t.dataset.index), i = this.getAttribute("row-key") || "id", s = this.data[e]?.[i];
      this.selectedKeys = [s], this.emit("row-click", { row: this.data[e], index: e }), this.update();
    })), this.$$("tbody [data-act]").forEach((t) => t.addEventListener("click", (e) => {
      e.stopPropagation();
      const i = t.closest("tr"), s = Number(i?.dataset.index);
      this.emit("cell-action", { act: t.dataset.act, row: this.data[s], index: s });
    }));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._autoScrollbar?.detach(), this._autoScrollbar = null;
  }
}
f("mfd-table", ie);
const di = (
  /* css */
  `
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
);
class se extends u {
  static get observedAttributes() {
    return ["selected-key"];
  }
  constructor() {
    super(), this.data = [];
  }
  setData(t) {
    this.data = t || [], this._rendered && this.update();
  }
  html() {
    const t = (e, i = 0, s = "") => e.map((r, a) => {
      const n = `${s}${a}`, l = Array.isArray(r.children) && r.children.length > 0, h = r.expanded !== !1;
      return `<div class="node">
        <div class="node-row ${String(this.getAttribute("selected-key") ?? "") === String(r.key ?? r.label) ? "selected" : ""}" data-path="${n}" data-key="${c(String(r.key ?? r.label))}" style="padding-left:${i * 16 + 4}px">
          <span class="toggle ${l ? "" : "leaf"} ${h ? "open" : ""}" data-toggle="${n}">${v("chevronRight", 13)}</span>
          <span class="icon">${v(r.icon || (l ? "folder" : "file"), 15)}</span>
          <span class="label">${c(String(r.label ?? ""))}</span>
        </div>
        <div class="children ${h ? "" : "hidden"}" data-children="${n}">
          ${l ? t(r.children, i + 1, `${n}-`) : ""}
        </div>
      </div>`;
    }).join("");
    return `<style>${m}${di}</style><div class="tree" role="tree">${t(this.data)}</div>`;
  }
  bind() {
    this.$$(".toggle[data-toggle]").forEach((t) => t.addEventListener("click", (e) => {
      e.stopPropagation(), this.$(`[data-children="${t.dataset.toggle}"]`)?.classList.toggle("hidden"), t.classList.toggle("open");
    })), this.$$(".node-row").forEach((t) => t.addEventListener("click", () => {
      this.setAttribute("selected-key", t.dataset.key), this.emit("select", { key: t.dataset.key, label: t.querySelector(".label")?.textContent });
    }));
  }
}
f("mfd-tree", se);
class oe extends u {
  static get observedAttributes() {
    return ["value", "count", "vertical"];
  }
  html() {
    const t = Math.max(1, this.getNum("count", 5)), e = z(this.getNum("value", 0), 0, t - 1), i = Array.from({ length: t }, (s, r) => `<button class="pip ${r === e ? "active" : ""}" data-index="${r}" aria-label="第 ${r + 1} 页"></button>`).join("");
    return `<style>${m}
      :host { display: inline-flex; }
      .pips { display: flex; gap: 8px; align-items: center; }
      :host([vertical]) .pips { flex-direction: column; }
      .pip { width: 6px; height: 6px; border-radius: 50%; background: var(--mfd-text-disabled);
             padding: 0; transition: all 200ms var(--mfd-ease-fast); }
      .pip:hover { background: var(--mfd-text-secondary); transform: scale(1.2); }
      .pip.active { background: var(--mfd-accent); width: 14px; border-radius: 3px; }
      :host([vertical]) .pip.active { width: 6px; height: 14px; }
    </style><div class="pips" role="tablist">${i}</div>`;
  }
  bind() {
    this.$$(".pip").forEach((t) => t.addEventListener("click", () => {
      this.value = Number(t.dataset.index), this.emit("change", { value: this.value });
    }));
  }
  get value() {
    return this.getNum("value", 0);
  }
  set value(t) {
    this.setAttribute("value", String(t));
  }
}
f("mfd-pager", oe);
class ci extends u {
  static get observedAttributes() {
    return ["value", "nowrap"];
  }
  constructor() {
    super(), this._items = [];
  }
  get items() {
    return this._items || [];
  }
  set items(t) {
    this._items = Array.isArray(t) ? t : [], this._connected && this._rendered && this.render();
  }
  get value() {
    const t = this.getAttribute("value");
    if (t !== null) return t;
    const e = this.items[this.items.length - 1];
    return String(e?.value ?? this.items.length - 1);
  }
  set value(t) {
    this.setAttribute("value", String(t ?? ""));
  }
  html() {
    const t = this.items.map((e, i, s) => {
      const r = e.label ?? e.title ?? e, a = String(e.value ?? i), n = a === String(this.value);
      return `<span class="crumb ${n ? "current" : ""}" data-index="${i}" data-value="${c(a)}"
        ${n ? 'aria-current="page"' : 'role="link" tabindex="0"'}>${c(String(r))}</span>
        ${i < s.length - 1 ? `<span class="sep">${v("chevronRight", 12)}</span>` : ""}`;
    }).join("");
    return `<style>${m}
      :host { display: block; }
      .crumbs { display: flex; align-items: center; gap: 4px; font-size: 14px; flex-wrap: wrap; }
      :host([nowrap]) .crumbs { flex-wrap: nowrap; overflow: hidden; }
      :host([nowrap]) .crumb { white-space: nowrap; }
      .crumb { color: var(--mfd-text-secondary); cursor: default; }
      .crumb[role="link"] { cursor: pointer; }
      .crumb[role="link"]:hover { color: var(--mfd-accent); text-decoration: underline; }
      .crumb.current { color: var(--mfd-text); }
      .sep { display: inline-flex; color: var(--mfd-text-tertiary); }
    </style><nav class="crumbs" aria-label="面包屑">${t}<slot></slot></nav>`;
  }
  bind() {
    this.$$('.crumb[role="link"]').forEach((t) => {
      const e = () => {
        const i = Number(t.dataset.index), s = this.items[i];
        this.value = t.dataset.value;
        const r = { index: i, value: this.value, item: s };
        this.emit("select", r), this.emit("change", r), this.emit("input", { value: this.value });
      };
      t.addEventListener("click", e), t.addEventListener("keydown", (i) => {
        (i.key === "Enter" || i.key === " ") && (i.preventDefault(), e());
      });
    });
  }
}
f("mfd-breadcrumb", ci);
class hi extends u {
  static get observedAttributes() {
    return ["expanded", "title"];
  }
  html() {
    const t = this.has("expanded");
    return `<style>${m}
      :host { display: block; border: 1px solid var(--mfd-border); border-radius: var(--mfd-radius); background: var(--mfd-card-bg); }
      .head { display: flex; align-items: center; gap: 8px; min-height: 38px; padding: 0 12px; cursor: pointer; user-select: none; }
      .head:hover { background: var(--mfd-hover-color); }
      .title { flex: 1; font-weight: 600; }
      .arrow { display: inline-flex; transition: transform 200ms var(--mfd-ease-fast); }
      .arrow.open { transform: rotate(180deg); }
      .body { display: grid; grid-template-rows: ${t ? "1fr" : "0fr"}; transition: grid-template-rows 200ms var(--mfd-ease-fast); }
      .body > div { overflow: hidden; }
      .inner { padding: 0 12px; }
      .body.open .inner { padding: 0 12px 12px; }
    </style>
      <div class="head"><span class="title">${c(this.getAttribute("title") || "")}</span><span class="arrow ${t ? "open" : ""}">${v("chevronDown", 15)}</span></div>
      <div class="body ${t ? "open" : ""}"><div><div class="inner"><slot></slot></div></div></div>`;
  }
  bind() {
    this.$(".head").addEventListener("click", () => {
      this.toggleAttribute("expanded", !this.has("expanded")), this.emit("change", { expanded: this.has("expanded") });
    });
  }
}
f("mfd-expander", hi);
class re extends u {
  static get observedAttributes() {
    return ["value", "transition"];
  }
  html() {
    const t = Array.from(this.children).filter((s) => s.tagName?.toLowerCase() === "mfd-stacked-item"), e = z(this.getNum("value", 0), 0, Math.max(0, t.length - 1)), i = t.map((s, r) => `
      <div class="page ${r === e ? "active" : ""}" data-index="${r}"><slot name="page-${r}"></slot></div>`).join("");
    return `<style>${m}
      :host { display: block; position: relative; }
      .page { position: absolute; inset: 0; opacity: 0; transform: translateY(12px); pointer-events: none;
              transition: opacity 200ms var(--mfd-ease-fast), transform 200ms var(--mfd-ease-fast); }
      .page.active { position: relative; opacity: 1; transform: none; pointer-events: auto; }
      :host([transition="drill"]) .page:not(.active) { transform: translateX(24px); }
    </style><div class="pages">${i}</div>`;
  }
}
f("mfd-stacked", re);
Object.assign(re.prototype, {
  connectedCallback() {
    u.prototype.connectedCallback.call(this), Array.from(this.children).forEach((o, t) => o.setAttribute("slot", `page-${t}`));
  }
});
class pi extends u {
  connectedCallback() {
  }
}
f("mfd-stacked-item", pi);
class ae extends u {
  static get observedAttributes() {
    return ["gutter"];
  }
  html() {
    return `<style>${m}
      :host { display: block; }
      .scroll-host { position: relative; width: 100%; height: 100%; }
      .scroll { height: 100%; width: 100%; overflow: auto; }
      /* gutter：为自绘滚动条预留右侧空间，避免贴边按钮/元素被滚动条覆盖 */
      :host([gutter]) .scroll { padding-right: 10px; }
    </style><div class="scroll-host"><div class="scroll" part="scroll"><slot></slot></div></div>`;
  }
  bind() {
    this._autoScrollbar?.detach(), this._autoScrollbar = T(this.$(".scroll"), this.$(".scroll-host"), { vertical: !0, horizontal: !0, gutter: !0, persist: { vertical: !0 } });
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._autoScrollbar?.detach(), this._autoScrollbar = null;
  }
}
f("mfd-scroller", ae);
class Ct extends u {
  static get observedAttributes() {
    return ["value", "vertical"];
  }
  html() {
    const t = this.has("vertical"), e = Array.from(this.children).filter((i) => i.tagName?.toLowerCase() === "mfd-flip-item").length || 3;
    return `<style>${m}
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
        <button data-prev aria-label="上一项">${v(t ? "chevronUp" : "chevronLeft", 15)}</button>
        <button data-next aria-label="下一项">${v(t ? "chevronDown" : "chevronRight", 15)}</button>
      </div>
      <div class="dots">${Array.from({ length: e }, (i, s) => `<span class="dot ${s === this.getNum("value", 0) ? "active" : ""}"></span>`).join("")}</div>`;
  }
  bind() {
    const t = this.$$(".dot").length, e = (i) => {
      const s = (this.getNum("value", 0) + i + t) % t;
      this.value = s, this.emit("change", { value: s });
    };
    this.$("[data-prev]")?.addEventListener("click", () => e(-1)), this.$("[data-next]")?.addEventListener("click", () => e(1));
  }
  get value() {
    return this.getNum("value", 0);
  }
  set value(t) {
    this.setAttribute("value", String(t));
  }
}
f("mfd-flip-view", Ct);
class fi extends u {
}
f("mfd-flip-item", fi);
const ui = (
  /* css */
  `
  :host { display: block; height: 100%; }
  .nav {
    display: flex; flex-direction: column; height: 100%; padding: 4px;
    background: var(--mfd-nav-bg); border-right: 1px solid var(--mfd-nav-border);
    border-radius: 7px; overflow: hidden;
  }
  /* 默认：top/bottom 固定，upper(main) 自适应高度并在放不下时滚动 */
  .top, .bottom { flex: none; display: flex; flex-direction: column; gap: 2px; }
  /* bottom-gap：底部组距容器底边的留白（默认 0，保持贴底）；用 CSS 变量按场景覆盖 */
  .bottom { padding-bottom: var(--mfd-nav-bottom-gap, 0); }
  .upper { flex: 1; min-height: 0; display: flex; flex-direction: column; overflow-y: auto; overflow-x: hidden; }
  .main { flex: none; }
  :host([display-mode="compact"]) .nav { width: var(--mfd-nav-compact-width, 48px); }
  :host([display-mode="top"]) .nav { flex-direction: row; align-items: center; border-right: 0; border-bottom: 1px solid var(--mfd-nav-border); height: auto; }
  :host([display-mode="top"]) .upper { overflow: visible; display: flex; flex-direction: row; align-items: center; }
  :host([display-mode="top"]) .main { display: flex; }
  :host([display-mode="top"]) .top, :host([display-mode="top"]) .bottom { flex-direction: row; }
  /* rail：桌面应用左侧图标栏（图标在上、文字在下） */
  :host([display-mode="rail"]) .nav { width: 64px; padding: 4px 2px; }
  /* flat：嵌入应用外壳（侧栏、窗口）时去掉自带底板与圆角 */
  :host([flat]) .nav { background: transparent; border-radius: 0; padding: 0; }
  :host([flat][borderless]) .nav { border-right-color: transparent; }
  /* sticky 效果：导航自身不滚动（交给外部容器）；用 flex 弹性间隔让上下两组「拼合为一体」——
     容器够高时 upper 撑开、bottom 自然落底；不够高时 upper 收缩为 0，top/bottom 顺序贴合，
     内容超出部分由外部滚动容器滚动。不能用 CSS position:sticky 两端吸附，否则高度不足时两块会重叠裁剪。 */
  :host([sticky]) { height: 100%; }
  :host([sticky]) .nav { height: auto; min-height: 100%; overflow: visible; }
  /* sticky + rail：宽度跟随宿主，避免固定 64px 比滚动区宽 1px 产生横向滚动条 */
  :host([sticky][display-mode="rail"]) .nav { width: 100%; }
  :host([sticky]) .upper { overflow: visible; flex: 1 1 auto; }
  :host([sticky]) .top, :host([sticky]) .bottom { flex: none; }
  /* collapsible：管理后台式可折叠侧栏（顶部独立小按钮 + 宽度滑动动画） */
  :host(:not([collapsible])) .collapse-toggle { display: none; }
  /* 切换按钮是单独的小方块按钮，不占整行；展开靠左、收起居中 */
  .collapse-toggle {
    flex: none; align-self: flex-start; display: inline-flex; align-items: center; justify-content: center;
    width: 30px; height: 30px; margin: 4px 9px; padding: 0; border: 1px solid var(--mfd-border);
    border-radius: 5px; cursor: pointer; user-select: none; color: var(--mfd-text-secondary);
    transition: background-color var(--mfd-ease-fast);
  }
  .collapse-toggle:hover { background: var(--mfd-hover-color); }
  .collapse-toggle:active { background: var(--mfd-press-color); }
  .collapse-toggle svg { width: var(--mfd-nav-icon-size, 18px); height: var(--mfd-nav-icon-size, 18px); }
  :host([collapsible]) .nav {
    width: var(--mfd-nav-expanded-width, 180px);
    transition: width 180ms var(--mfd-ease-out);
  }
  /* 排除 collapsed="false"：Vue 会把布尔 false 写成属性字符串 "false"，
     若只用 [collapsed] 会在展开态误命中折叠样式 */
  :host([collapsible][collapsed]:not([collapsed="false"])) .nav { width: var(--mfd-nav-collapsed-width, 48px); }
  :host([collapsible][collapsed]:not([collapsed="false"])) .collapse-toggle { align-self: center; margin: 4px auto; }
  /* fluid：宽度完全交给外部可调容器（如 mfd-split-pane），导航只管折叠态与切换按钮 */
  :host([collapsible][fluid]) .nav { width: 100%; transition: none; }
`
);
class ne extends u {
  static get observedAttributes() {
    return ["display-mode", "flat", "borderless", "sticky", "collapsible", "collapsed", "fluid"];
  }
  html() {
    return `<style>${m}${ui}</style>
      <nav class="nav" aria-label="主导航">
        <div class="collapse-toggle" part="collapse-toggle" role="button" tabindex="0" title="收起 / 展开导航">${v("menu", 18)}</div>
        <div class="top"><slot name="top"></slot></div>
        <div class="upper"><div class="main"><slot></slot></div></div>
        <div class="bottom"><slot name="bottom"></slot></div>
      </nav>`;
  }
  sync(t) {
    (t === "collapsed" || t === "collapsible" || t === "display-mode") && this._syncChildModes();
  }
  /** 折叠态让子项进入 compact（只显示图标）；展开态恢复宿主 display-mode。纯属性切换、不 re-render，保证宽度动画连续 */
  _syncChildModes() {
    const t = this.getAttribute("display-mode");
    if (!this.has("collapsible")) {
      t && this.querySelectorAll("mfd-nav-item").forEach((i) => i.setAttribute("display-mode", t));
      return;
    }
    const e = this.has("collapsed");
    this.querySelectorAll("mfd-nav-item").forEach((i) => {
      e ? i.setAttribute("display-mode", "compact") : t ? i.setAttribute("display-mode", t) : i.removeAttribute("display-mode");
    });
  }
  _toggleCollapsed() {
    const t = !this.has("collapsed");
    this.toggleAttribute("collapsed", t), this.emit("mfd-collapse", { collapsed: t }), this.emit("update:collapsed", t);
  }
  /** 折叠相关属性全部由 CSS 属性选择器驱动，update 不重建 shadow，避免打断 width 过渡 */
  update() {
  }
  bind() {
    const t = this.$(".collapse-toggle");
    if (t && (t.addEventListener("click", () => this._toggleCollapsed()), t.addEventListener("keydown", (i) => {
      (i.key === "Enter" || i.key === " ") && (i.preventDefault(), this._toggleCollapsed());
    })), this._autoScrollbar?.detach(), this.has("sticky")) return;
    const e = this.$(".upper");
    this._autoScrollbar = T(e, e, { vertical: !0, horizontal: !1 });
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._autoScrollbar?.detach(), this._autoScrollbar = null;
  }
}
f("mfd-navigation", ne);
ne.prototype.connectedCallback = function() {
  u.prototype.connectedCallback.call(this), this._syncChildModes();
};
const mi = (
  /* css */
  `
  :host { display: block; }
  .item {
    position: relative; display: flex; align-items: center; gap: 12px; height: 40px;
    padding: 0 12px; margin: 1px 0; border-radius: 5px; cursor: pointer; user-select: none;
    color: var(--mfd-text); white-space: nowrap;
    transition: background-color 120ms var(--mfd-ease-fast);
  }
  .item:hover { background: var(--mfd-hover-color); }
  .item:active { background: var(--mfd-press-color); }
  .item.selected { background: var(--mfd-press-color); font-weight: 600; }
  .item.disabled { opacity: .45; pointer-events: none; }
  /* action：动作型导航项（如交流群 / 主题切换），点击后不保留激活态与指示条 */
  :host([action]) .item.selected { background: transparent; font-weight: 400; }
  :host([action]) .item.selected .indicator { opacity: 0; transform: translateY(-50%) scaleY(.2); }
  :host([action][display-mode="rail"]) .item.selected .indicator { opacity: 0; transform: translateY(-50%) scaleY(.2); }
  .indicator {
    position: absolute; left: 0; top: 50%; width: 3px; height: var(--mfd-nav-indicator-len, 16px);
    border-radius: 1.5px; background: var(--mfd-accent); opacity: 0;
    transform: translateY(-50%) scaleY(.2);
    transition: opacity 150ms, transform 400ms var(--mfd-ease-out);
  }
  .item.selected .indicator { opacity: 1; transform: translateY(-50%) scaleY(1); }
  .item[indicator-position="right"] .indicator { left: auto; right: 0; }
  .item[indicator-position="top"] .indicator,
  .item[indicator-position="bottom"] .indicator {
    left: 50%; width: var(--mfd-nav-indicator-len, 16px); height: 3px;
    transform: translateX(-50%) scaleX(.2);
  }
  .item[indicator-position="top"] .indicator { top: 0; }
  .item[indicator-position="bottom"] .indicator { top: auto; bottom: 0; }
  .item[indicator-position="top"].selected .indicator,
  .item[indicator-position="bottom"].selected .indicator { transform: translateX(-50%) scaleX(1); }
  .icon { display: inline-flex; flex: none; color: var(--mfd-text-secondary); }
  .icon svg { width: var(--mfd-nav-icon-size, 18px); height: var(--mfd-nav-icon-size, 18px); }
  :host([display-mode="compact"]) .icon svg { width: var(--mfd-nav-icon-size, 16px); height: var(--mfd-nav-icon-size, 16px); }
  .item.selected .icon { color: var(--mfd-accent); }
  .label { flex: 1; overflow: hidden; text-overflow: ellipsis; }
  .chev { display: inline-flex; color: var(--mfd-text-tertiary); transition: transform 200ms var(--mfd-ease-fast); }
  .chev.open { transform: rotate(90deg); }
  .children { display: none; padding-left: 0; }
  .children.open { display: block; }
  :host([child]) .item { padding-left: 38px; }
  .badge { font-size: 11px; color: #fff; background: var(--mfd-accent); border-radius: 8px; padding: 0 5px; }
  :host([display-mode="compact"]) .label, :host([display-mode="compact"]) .chev,
  :host([display-mode="compact"]) .badge { display: none; }
  :host([display-mode="minimal"]) .label, :host([display-mode="minimal"]) .chev,
  :host([display-mode="minimal"]) .badge { display: none; }
  :host([display-mode="compact"]) .item,
  :host([display-mode="minimal"]) .item { width: 100%; padding: 0; justify-content: center; }
  :host([icon-top]) .item, :host([display-mode="top"]) .item {
    flex-direction: column; gap: 4px; height: auto; min-height: 56px;
    padding: 8px 6px; justify-content: center; text-align: center;
  }
  :host([icon-top]) .label, :host([display-mode="top"]) .label { flex: none; width: 100%; }
  /* rail：图标在上、文字在下（样式必须写在导航项自己的 shadow 里） */
  :host([display-mode="rail"]) .item {
    flex-direction: column; gap: 4px; height: auto; min-height: 54px;
    padding: 7px 2px; justify-content: center; text-align: center;
  }
  :host([display-mode="rail"]) .label {
    flex: none; width: 56px; max-width: 56px; font-size: 11px; line-height: 1.2;
    white-space: normal; text-align: center; overflow: visible; text-overflow: clip;
  }
  :host([display-mode="rail"]) .icon svg { width: 20px; height: 20px; }
  /* rail 指示条同 Fluent：左侧竖向细条（与常规模式一致），而非顶部 */
  :host([display-mode="rail"]) .indicator {
    top: 50%; left: 0; width: 3px; height: var(--mfd-nav-indicator-len, 20px);
    transform: translateY(-50%) scaleY(.2);
  }
  :host([display-mode="rail"]) .item.selected .indicator { transform: translateY(-50%) scaleY(1); }
`
);
class le extends u {
  static get observedAttributes() {
    return [
      "icon",
      "label",
      "selected",
      "expandable",
      "expanded",
      "disabled",
      "badge",
      "icon-size",
      "indicator-position",
      "indicator-length",
      "action",
      "active",
      "icon-slot"
    ];
  }
  html() {
    const t = this.has("expandable"), e = ["compact", "minimal"].includes(this.getAttribute("display-mode")), i = this.getNum("icon-size", e ? 16 : 18), s = this.getNum("indicator-length", 16), r = this.getAttribute("indicator-position") || "left";
    return `<style>${m}${mi}</style>
      <div class="item ${this.has("selected") ? "selected" : ""} ${this.has("disabled") ? "disabled" : ""}"
        role="button" tabindex="0" indicator-position="${r}"
        style="--mfd-nav-icon-size:${i}px;--mfd-nav-indicator-len:${s}px">
        <span class="indicator"></span>
        ${this.getAttribute("icon") ? `<span class="icon">${v(this.getAttribute("icon"), 18)}</span>` : ""}
        ${this.has("icon-slot") ? '<span class="icon"><slot name="icon"></slot></span>' : ""}
        <span class="label">${c(this.getAttribute("label") || "")}<slot></slot></span>
        ${this.getAttribute("badge") ? `<span class="badge">${c(this.getAttribute("badge"))}</span>` : ""}
        ${t ? `<span class="chev ${this.has("expanded") ? "open" : ""}">${v("chevronRight", 14)}</span>` : ""}
      </div>
      ${t ? `<div class="children ${this.has("expanded") ? "open" : ""}"><slot name="children"></slot></div>` : ""}`;
  }
  bind() {
    this.$(".item")?.addEventListener("click", () => {
      this.has("disabled") || (this.has("expandable") && this.toggleAttribute("expanded", !this.has("expanded")), this.emit("activate", { label: this.getAttribute("label"), selected: !this.has("selected") }));
    });
  }
}
le.prototype.connectedCallback = function() {
  this.parentElement?.closest("mfd-nav-item") && this.setAttribute("child", "");
  const o = this.closest("mfd-navigation")?.getAttribute("display-mode");
  o && this.setAttribute("display-mode", o), u.prototype.connectedCallback.call(this);
};
f("mfd-nav-item", le);
class bi extends u {
  html() {
    return `<style>${m}:host{display:block;height:1px;margin:8px 10px;background:var(--mfd-nav-border)}</style><div></div>`;
  }
}
f("mfd-nav-separator", bi);
class gi extends u {
  html() {
    return `<style>${m}:host{display:block;padding:8px 12px 4px;font-size:12px;font-weight:600;color:var(--mfd-text-tertiary)}</style><div><slot></slot></div>`;
  }
}
f("mfd-nav-header", gi);
const vi = (
  /* css */
  `
  :host { display: block; }
  .tabs { position: relative; display: flex; gap: 2px; border-bottom: 1px solid var(--mfd-border); }
  .tab {
    position: relative; height: 36px; padding: 10px 12px; cursor: pointer; user-select: none;
    color: var(--mfd-text-secondary); white-space: nowrap;
    transition: color 120ms var(--mfd-ease-fast), background 120ms;
  }
  .tab:hover { color: var(--mfd-text); background: var(--mfd-hover-color); }
  .tab.active { color: var(--mfd-accent); font-weight: 600; }
  .indicator {
    position: absolute; bottom: -1px; height: 3px; border-radius: 2px 2px 0 0;
    background: var(--mfd-accent); transition: left 200ms var(--mfd-ease-out), width 200ms var(--mfd-ease-out);
  }
  .content { padding-top: 12px; }
  /* no-divider：隐藏标签栏底部横线（保留选中指示条） */
  :host([no-divider]) .tabs { border-bottom-color: transparent; }
`
);
class de extends u {
  static get observedAttributes() {
    return ["value", "indicator-length", "no-divider"];
  }
  constructor() {
    super(), this.items = [];
  }
  setItems(t) {
    this.items = t || [], this._rendered && this.update();
  }
  get value() {
    return this.getAttribute("value") ?? String(this.items[0]?.value ?? "");
  }
  set value(t) {
    this.setAttribute("value", String(t));
  }
  html() {
    const t = this.items, e = String(this.value), i = t.map((s) => {
      const r = String(s.value ?? s.label ?? s);
      return `<div class="tab ${r === e ? "active" : ""}" data-value="${c(r)}">${c(String(s.label ?? s))}</div>`;
    }).join("");
    return `<style>${m}${vi}</style>
      <div class="tabs" role="tablist">${i}<span class="indicator"></span></div>
      <div class="content"><slot></slot></div>`;
  }
  bind() {
    requestAnimationFrame(() => {
      const e = this.$(".tab.active"), i = this.$(".indicator");
      if (!e || !i) return;
      const s = this.getNum("indicator-length", 16);
      i.style.width = `${s}px`, i.style.left = `${e.offsetLeft + (e.offsetWidth - s) / 2}px`;
    }), this._syncItems(), this.$$(".tab").forEach((e) => e.addEventListener("click", () => {
      this.value = e.dataset.value;
      const i = { value: this.value, label: e.textContent };
      this.emit("input", { value: this.value }), this.emit("change", i), this.emit("update:modelValue", { value: this.value });
    }));
  }
  /** 自动按 value 切换 mfd-pivot-item 的 active，调用方不必手动管理子项 */
  _syncItems() {
    const t = String(this.value);
    this.querySelectorAll("mfd-pivot-item").forEach((e) => {
      const i = e.getAttribute("value");
      i != null && i === t ? e.setAttribute("active", "") : e.removeAttribute("active");
    });
  }
}
f("mfd-pivot", de);
class xi extends u {
  static get observedAttributes() {
    return ["active", "value"];
  }
  html() {
    return `<style>${m}:host{display:none}:host([active]){display:block}</style><slot></slot>`;
  }
}
f("mfd-pivot-item", xi);
const yi = (
  /* css */
  `
  :host { display: inline-flex; }
  .root { position: relative; display: inline-flex; padding: 2px; border-radius: var(--mfd-radius-md);
          background: var(--mfd-surface-active); border: 1px solid var(--mfd-border); }
  .thumb { position: absolute; top: 2px; bottom: 2px; border-radius: 4px; background: var(--mfd-surface-strong);
           box-shadow: 0 1px 3px var(--mfd-shadow-color); transition: left 200ms var(--mfd-ease-out), width 200ms var(--mfd-ease-out); }
  .seg { position: relative; height: 26px; min-width: 44px; padding: 0 10px; display: inline-flex;
         align-items: center; justify-content: center; cursor: pointer; user-select: none; font-size: 13px;
         color: var(--mfd-text-secondary); transition: color 200ms; }
  .seg.active { color: var(--mfd-text); font-weight: 600; }
`
);
class ce extends u {
  static get observedAttributes() {
    return ["value"];
  }
  constructor() {
    super(), this.items = [];
  }
  setItems(t) {
    this.items = t || [], this._rendered && this.update();
  }
  get value() {
    return this.getAttribute("value") ?? String(this.items[0]?.value ?? 0);
  }
  set value(t) {
    this.setAttribute("value", String(t));
  }
  html() {
    const t = String(this.value), e = this.items.map((i, s) => {
      const r = String(i.value ?? s);
      return `<span class="seg ${r === t ? "active" : ""}" data-value="${c(r)}" data-index="${s}">
        ${i.icon ? v(i.icon, 14) : ""}${c(String(i.label ?? i))}</span>`;
    }).join("");
    return `<style>${m}${yi}</style><div class="root" role="tablist"><span class="thumb"></span>${e}</div>`;
  }
  bind() {
    requestAnimationFrame(() => {
      const e = this.$(".seg.active"), i = this.$(".thumb");
      !e || !i || (i.style.left = `${e.offsetLeft}px`, i.style.width = `${e.offsetWidth}px`);
    }), this.$$(".seg").forEach((e) => e.addEventListener("click", () => {
      this.value = e.dataset.value, this.emit("change", { value: this.value, index: Number(e.dataset.index) });
    }));
  }
}
f("mfd-segmented", ce);
const wi = (
  /* css */
  `
  :host { display: inline-flex; }
  .menu {
    position: fixed; z-index: var(--mfd-z-popover); min-width: 180px; padding: 4px 0; margin: 0;
    list-style: none; background: var(--mfd-menu-bg); border: 1px solid var(--mfd-border);
    border-radius: 9px; box-shadow: var(--mfd-shadow-flyout);
    animation: mfd-menu-in 150ms var(--mfd-ease-fast); transform-origin: top;
  }
  @keyframes mfd-menu-in { from { opacity: 0; transform: scale(.96) translateY(-4px); } }
  .menu[hidden] { display: none; }
  .item {
    display: flex; align-items: center; gap: 10px; height: 32px; margin: 2px 6px; padding: 0 10px;
    border-radius: var(--mfd-radius-sm); cursor: pointer; user-select: none; white-space: nowrap;
  }
  .item:hover { background: var(--mfd-hover-color); }
  .item.disabled { opacity: .45; pointer-events: none; }
  .item .ico { display: inline-flex; width: 16px; color: var(--mfd-text-secondary); }
  .item .text { flex: 1; }
  .item .shortcut { color: var(--mfd-text-tertiary); font-size: 12px; }
  .item .check { color: var(--mfd-accent); display: inline-flex; }
  .divider { height: 1px; margin: 4px 10px; background: var(--mfd-border); }
`
);
class ki extends u {
  static get observedAttributes() {
    return ["open", "placement"];
  }
  constructor() {
    super(), this.items = [];
  }
  setItems(t) {
    this.items = t || [], this._rendered && this.update();
  }
  html() {
    const t = this.items.map((e) => e.divider ? '<li class="divider"></li>' : `<li class="item ${e.disabled ? "disabled" : ""}" data-index="${this.items.indexOf(e)}" role="menuitem">
        <span class="ico">${e.icon ? v(e.icon, 15) : ""}</span>
        <span class="text">${c(String(e.label ?? ""))}</span>
        ${e.shortcut ? `<span class="shortcut">${c(e.shortcut)}</span>` : ""}
        ${e.checked ? `<span class="check">${v("check", 14)}</span>` : ""}
      </li>`).join("");
    return `<style>${m}${wi}</style>
      <span class="trigger" part="trigger"><slot name="trigger"><slot></slot></slot></span>
      <ul class="menu" role="menu" ${this.has("open") ? "" : "hidden"}>${t}<slot name="footer"></slot></ul>`;
  }
  bind() {
    this._detachFollow?.(), this._detachFollow = null;
    const t = this.$(".menu"), e = this.$(".trigger");
    if (e.addEventListener("click", () => this.toggleAttribute("open", !this.has("open"))), e.addEventListener("keydown", (i) => {
      i.key === "ArrowDown" && (i.preventDefault(), this.setAttribute("open", ""));
    }), this.has("open")) {
      const i = () => {
        t.hidden || B(e, t, { placement: this.getAttribute("placement") || "bottom-start" });
      };
      requestAnimationFrame(i), this._detachFollow?.(), this._detachFollow = at(i), this._outside = F(this, () => this.removeAttribute("open"), { ignore: [t] });
    }
    this.$$(".item").forEach((i) => i.addEventListener("click", () => {
      const s = this.items[Number(i.dataset.index)];
      !s || s.disabled || (this.emit("select", { item: s, index: Number(i.dataset.index) }), this.removeAttribute("open"));
    })), this._keyHandler = (i) => {
      i.key === "Escape" && this.removeAttribute("open");
    }, document.addEventListener("keydown", this._keyHandler);
  }
  disconnectedCallback() {
    super.disconnectedCallback?.(), this._keyHandler && document.removeEventListener("keydown", this._keyHandler), typeof this._outside == "function" && this._outside(), this._detachFollow?.(), this._detachFollow = null;
  }
}
f("mfd-menu", ki);
class $i extends u {
  static get observedAttributes() {
    return ["icon", "checked", "disabled"];
  }
  html() {
    return `<style>${m}
      :host { display: flex; align-items: center; gap: 10px; height: 32px; margin: 2px 6px; padding: 0 10px;
              border-radius: var(--mfd-radius-sm); cursor: pointer; }
      :host(:hover) { background: var(--mfd-hover-color); }
      :host([disabled]) { opacity: .45; pointer-events: none; }
    </style>${this.getAttribute("icon") ? v(this.getAttribute("icon"), 15) : ""}<span><slot></slot></span>
    ${this.has("checked") ? `<span>${v("check", 14)}</span>` : ""}`;
  }
}
f("mfd-menu-item", $i);
class _i extends u {
  html() {
    return `<style>${m}
      :host { display: block; }
      .bar { display: flex; align-items: center; gap: 4px; padding: 4px; border-radius: var(--mfd-radius);
             background: var(--mfd-surface); border: 1px solid var(--mfd-border); }
      ::slotted(mfd-separator) { width: 1px; height: 20px; background: var(--mfd-border); margin: 0 4px; }
    </style><div class="bar" role="toolbar"><slot></slot></div>`;
  }
}
f("mfd-command-bar", _i);
class Ai extends u {
  html() {
    return `<style>${m}:host{display:inline-block;width:1px;height:20px;background:var(--mfd-border);vertical-align:middle;margin:0 4px}</style><span></span>`;
  }
}
f("mfd-separator", Ai);
const yt = (
  /* css */
  `
  .arrow { position: absolute; width: 12px; height: 12px; box-sizing: border-box;
           background: var(--mfd-flyout-bg); transform: rotate(45deg); }
  .arrow[data-side="bottom"] { border-top: 1px solid var(--mfd-border); border-left: 1px solid var(--mfd-border); }
  .arrow[data-side="top"] { border-bottom: 1px solid var(--mfd-border); border-right: 1px solid var(--mfd-border); }
  .arrow[data-side="right"] { border-bottom: 1px solid var(--mfd-border); border-left: 1px solid var(--mfd-border); }
  .arrow[data-side="left"] { border-top: 1px solid var(--mfd-border); border-right: 1px solid var(--mfd-border); }
`
), zi = (
  /* css */
  `
  :host { display: inline-flex; position: relative; }
  .tip {
    position: fixed; z-index: var(--mfd-z-toast); max-width: 320px; padding: 5px 9px;
    background: var(--mfd-flyout-bg); color: var(--mfd-text); border: 1px solid var(--mfd-border);
    border-radius: var(--mfd-radius-sm); box-shadow: var(--mfd-shadow-flyout);
    font-size: 12px; line-height: 1.5; pointer-events: none;
    animation: mfd-tip-in 150ms var(--mfd-ease-fast);
  }
  .tip[hidden] { display: none; }
  @keyframes mfd-tip-in { from { opacity: 0; transform: translateY(3px) scale(.97); } }
`
);
class Mi extends u {
  static get observedAttributes() {
    return ["content", "placement", "disabled"];
  }
  html() {
    return `<style>${m}${zi}${yt}</style>
      <span class="anchor" part="anchor"><slot></slot></span>
      <span class="tip" role="tooltip" hidden>${c(this.getAttribute("content") || "")}<slot name="content"></slot><span class="arrow"></span></span>`;
  }
  bind() {
    const t = this.$(".anchor"), e = this.$(".tip"), i = e.querySelector(".arrow"), s = () => {
      B(t, e, { placement: this.getAttribute("placement") || "top", gap: 10 }), nt(t, e, i);
    }, r = () => {
      this.has("disabled") || (e.hidden = !1, s());
    }, a = () => {
      e.hidden = !0;
    };
    this._position = s, t.addEventListener("pointerenter", r), t.addEventListener("pointerleave", a), t.addEventListener("focusin", r), t.addEventListener("focusout", a), this._reposition = () => {
      e.hidden || s();
    }, window.addEventListener("scroll", this._reposition, !0), window.addEventListener("resize", this._reposition);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._reposition && (window.removeEventListener("scroll", this._reposition, !0), window.removeEventListener("resize", this._reposition));
  }
}
f("mfd-tooltip", Mi);
const Si = (
  /* css */
  `
  :host { display: inline-flex; }
  .pop {
    position: fixed; z-index: var(--mfd-z-popover); min-width: 120px; padding: 10px;
    background: var(--mfd-flyout-bg); border: 1px solid var(--mfd-border);
    border-radius: 8px; box-shadow: 0 8px 35px var(--mfd-shadow-color);
    animation: mfd-popover-in 167ms cubic-bezier(0.1, 0.9, 0.2, 1);
  }
  .pop[hidden] { display: none; }
  @keyframes mfd-popover-in { from { opacity: 0; transform: translateY(-8px); } }
`
);
class Ei extends u {
  static get observedAttributes() {
    return ["open", "placement", "trigger", "arrow"];
  }
  html() {
    const t = this.has("arrow");
    return `<style>${m}${Si}${t ? yt : ""}</style>
      <span class="anchor" part="anchor"><slot name="trigger"></slot></span>
      <div class="pop" part="pop" ${this.has("open") ? "" : "hidden"}><slot name="content"></slot><slot></slot>${t ? '<span class="arrow"></span>' : ""}</div>`;
  }
  bind() {
    typeof this._outside == "function" && (this._outside(), this._outside = null), this._reposition && (window.removeEventListener("scroll", this._reposition, !0), window.removeEventListener("resize", this._reposition), this._reposition = null);
    const t = this.$(".anchor"), e = this.$(".pop"), i = e.querySelector(".arrow");
    this.getAttribute("trigger") !== "manual" && t.addEventListener("click", () => this.setOpen(!this.open));
    const s = () => {
      B(t, e, { placement: this.getAttribute("placement") || "bottom-start", gap: 10 }), i && nt(t, e, i);
    };
    this.open && (requestAnimationFrame(s), this._reposition = () => s(), window.addEventListener("scroll", this._reposition, !0), window.addEventListener("resize", this._reposition), this._outside = F(this, () => this.close(), { ignore: [e] }));
  }
  get open() {
    return this.has("open");
  }
  set open(t) {
    this.setOpen(t);
  }
  setOpen(t) {
    t ? this.setAttribute("open", "") : this.removeAttribute("open"), this.emit("change", { value: !!t }), this.emit("update:modelValue", { value: !!t });
  }
  close() {
    this.setOpen(!1);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), typeof this._outside == "function" && (this._outside(), this._outside = null), this._reposition && (window.removeEventListener("scroll", this._reposition, !0), window.removeEventListener("resize", this._reposition));
  }
}
f("mfd-popover", Ei);
const Li = (
  /* css */
  `
  :host { display: inline-flex; }
  .pop {
    position: fixed; z-index: var(--mfd-z-popover); width: 300px; padding: 20px 15px 15px;
    background: var(--mfd-flyout-bg); border: 1px solid rgba(0,0,0,0.06);
    border-radius: 8px; box-shadow: 0 8px 35px var(--mfd-shadow-color);
  }
  .pop[hidden] { display: none; }
  .title { font-size: 14px; font-weight: 600; margin: 0 0 8px 6px; }
  .body { font-size: 13px; line-height: 1.6; }
  .pop[data-animate="dropDown"] { animation: mfd-fly-down 187ms cubic-bezier(0.25, 0.46, 0.45, 0.94); }
  .pop[data-animate="pullUp"] { animation: mfd-fly-up 187ms cubic-bezier(0.25, 0.46, 0.45, 0.94); }
  .pop[data-animate="slideLeft"] { animation: mfd-fly-left 187ms cubic-bezier(0.25, 0.46, 0.45, 0.94); }
  .pop[data-animate="slideRight"] { animation: mfd-fly-right 187ms cubic-bezier(0.25, 0.46, 0.45, 0.94); }
  .pop[data-animate="fadeIn"] { animation: mfd-fly-fade 187ms cubic-bezier(0.25, 0.46, 0.45, 0.94); }
  @keyframes mfd-fly-down { from { opacity: 0; transform: translateY(-8px); } }
  @keyframes mfd-fly-up { from { opacity: 0; transform: translateY(8px); } }
  @keyframes mfd-fly-left { from { opacity: 0; transform: translateX(8px); } }
  @keyframes mfd-fly-right { from { opacity: 0; transform: translateX(-8px); } }
  @keyframes mfd-fly-fade { from { opacity: 0; } }
  .close { position: absolute; top: 8px; right: 8px; width: 32px; height: 32px;
           display: inline-flex; align-items: center; justify-content: center;
           color: var(--mfd-text-secondary); cursor: pointer; border-radius: 4px; }
  .close:hover { background: var(--mfd-hover-color); }
`
);
class Ci extends u {
  static get observedAttributes() {
    return ["open", "title", "animate", "placement", "closable", "arrow"];
  }
  html() {
    const t = this.has("arrow"), e = !this.has("closable") || this.getAttribute("closable") !== "false";
    return `<style>${m}${Li}${t ? yt : ""}</style>
      <span class="anchor" part="anchor"><slot name="trigger"></slot></span>
      <div class="pop" part="pop" data-animate="${this.getAttribute("animate") || "dropDown"}" ${this.has("open") ? "" : "hidden"}>
        ${this.getAttribute("title") ? `<div class="title">${c(this.getAttribute("title"))}</div>` : ""}
        ${e ? `<span class="close" data-close>${v("close", 12)}</span>` : ""}
        <div class="body"><slot name="content"></slot><slot></slot></div>
        ${t ? '<span class="arrow"></span>' : ""}
      </div>`;
  }
  bind() {
    typeof this._outside == "function" && (this._outside(), this._outside = null), this._reposition && (window.removeEventListener("scroll", this._reposition, !0), window.removeEventListener("resize", this._reposition), this._reposition = null);
    const t = this.$(".anchor"), e = this.$(".pop"), i = e.querySelector(".arrow");
    t.addEventListener("click", () => this.setOpen(!this.open)), this.$("[data-close]")?.addEventListener("click", (r) => {
      r.stopPropagation(), this.close();
    });
    const s = () => {
      B(t, e, { placement: this.getAttribute("placement") || "bottom-start", gap: 12 }), i && nt(t, e, i);
    };
    this.open && (requestAnimationFrame(s), this._reposition = () => s(), window.addEventListener("scroll", this._reposition, !0), window.addEventListener("resize", this._reposition), this._outside = F(this, () => this.close(), { ignore: [e] }));
  }
  get open() {
    return this.has("open");
  }
  set open(t) {
    this.setOpen(t);
  }
  setOpen(t) {
    t ? this.setAttribute("open", "") : this.removeAttribute("open"), this.emit("change", { value: !!t }), this.emit("update:modelValue", { value: !!t });
  }
  close() {
    this.setOpen(!1), this.emit("close", {});
  }
  disconnectedCallback() {
    super.disconnectedCallback(), typeof this._outside == "function" && (this._outside(), this._outside = null), this._reposition && (window.removeEventListener("scroll", this._reposition, !0), window.removeEventListener("resize", this._reposition));
  }
}
f("mfd-flyout", Ci);
const Ri = (
  /* css */
  `
  :host { display: block; position: fixed; z-index: var(--mfd-z-toast); width: 420px; max-width: calc(100vw - 48px); }
  :host([managed]) { position: static; z-index: auto; width: 420px; margin-bottom: 16px; }
  :host([managed][position^="bottom"]) { margin-top: 16px; margin-bottom: 0; }
  /* block：作为页面内的通栏提示条，而不是浮在视口角落的 toast */
  :host([block]) { position: static; z-index: auto; width: 100%; margin: 0 0 12px; }
  .bar {
    display: flex; align-items: flex-start; gap: 10px; padding: 12px 14px; margin: 0;
    pointer-events: auto;
    border-radius: var(--mfd-radius-md); box-shadow: var(--mfd-shadow-flyout);
    background: var(--mfd-info-bg); border: 1px solid var(--mfd-border);
    animation: mfd-info-in 200ms var(--mfd-ease-fast);
  }
  :host([type="success"]) .bar { background: var(--mfd-success-bg); }
  :host([type="warning"]) .bar { background: var(--mfd-warning-bg); }
  :host([type="error"]) .bar { background: var(--mfd-error-bg); }
  :host([closing]) .bar { animation: mfd-info-out 200ms var(--mfd-ease-fast) forwards; }
  @keyframes mfd-info-in { from { transform: translateX(24px); } }
  @keyframes mfd-info-out { to { opacity: 0; transform: translateX(24px); } }
  .ico { flex: none; display: inline-flex; margin-top: 1px; }
  :host([type="success"]) .ico { color: var(--mfd-success-fg); }
  :host([type="warning"]) .ico { color: var(--mfd-warning-fg); }
  :host([type="error"]) .ico { color: var(--mfd-error-fg); }
  .content { flex: 1; min-width: 0; }
  .action { display: flex; align-items: center; flex: none; margin-right: 6px; }
  .title { font-weight: 600; font-size: 14px; }
  .desc { font-size: 13px; color: var(--mfd-text-secondary); margin-top: 2px; }
  .close { cursor: pointer; opacity: .6; display: inline-flex; }
  .close:hover { opacity: 1; }
`
), he = { info: "info", success: "checkCircle", warning: "warning", error: "error" };
class rt extends u {
  static get observedAttributes() {
    return ["type", "title", "content", "position"];
  }
  html() {
    const t = this.getAttribute("type") || "info";
    return `<style>${m}${Ri}</style>
      <div class="bar" role="alert">
        <span class="ico">${v(he[t] || "info", 18)}</span>
        <div class="content">
          <div class="title">${c(this.getAttribute("title") || "")}</div>
          ${this.getAttribute("content") ? `<div class="desc">${c(this.getAttribute("content"))}</div>` : "<slot></slot>"}
        </div>
        <slot name="action"></slot>
        <span class="close" data-close>${v("close", 15)}</span>
      </div>`;
  }
  bind() {
    this.$("[data-close]").addEventListener("click", () => this.close());
  }
  close() {
    this.setAttribute("closing", ""), setTimeout(() => {
      this.remove(), this.emit("close", {});
    }, 200);
  }
}
f("mfd-info-bar", rt);
rt.show = function(o = {}) {
  const t = o.position || "top-right", e = t.startsWith("bottom");
  let i = document.getElementById("mfd-infobar-host");
  i || (i = document.createElement("div"), i.id = "mfd-infobar-host", document.body.appendChild(i)), Object.assign(i.style, {
    position: "fixed",
    zIndex: "3000",
    left: "0",
    right: "0",
    top: e ? "auto" : "24px",
    bottom: e ? "24px" : "auto",
    display: "flex",
    flexDirection: e ? "column-reverse" : "column",
    alignItems: t.endsWith("left") ? "flex-start" : t.endsWith("center") ? "center" : "flex-end",
    padding: "0 24px",
    boxSizing: "border-box",
    pointerEvents: "none"
  });
  const s = document.createElement("mfd-info-bar");
  return s.setAttribute("managed", ""), Object.entries(o).forEach(([r, a]) => {
    a != null && r !== "duration" && s.setAttribute(r, String(a));
  }), i.appendChild(s), o.duration !== 0 && setTimeout(() => s.close?.(), o.duration || 4e3), s;
};
["info", "success", "warning", "error"].forEach((o) => {
  rt[o] = (t, e, i = {}) => rt.show({ type: o, title: t, content: e, ...i });
});
const Ti = (
  /* css */
  `
  :host { display: block; }
  .msg {
    display: inline-flex; align-items: center; gap: 8px; padding: 9px 16px; margin-bottom: 10px;
    border-radius: var(--mfd-radius-md); background: var(--mfd-flyout-bg);
    border: 1px solid var(--mfd-border); box-shadow: var(--mfd-shadow-flyout); font-size: 14px;
    animation: mfd-msg-in 200ms var(--mfd-ease-fast);
  }
  :host([closing]) .msg { animation: mfd-msg-out 200ms var(--mfd-ease-fast) forwards; }
  @keyframes mfd-msg-in { from { opacity: 0; transform: translateY(-12px) scale(.96); } }
  @keyframes mfd-msg-out { to { opacity: 0; transform: translateY(-12px) scale(.96); } }
  .ico { display: inline-flex; color: var(--mfd-accent); }
  :host([type="success"]) .ico { color: var(--mfd-success-fg); }
  :host([type="warning"]) .ico { color: var(--mfd-warning-fg); }
  :host([type="error"]) .ico { color: var(--mfd-error-fg); }
`
);
class Pi extends u {
  static get observedAttributes() {
    return ["type", "content"];
  }
  html() {
    const t = this.getAttribute("type") || "info";
    return `<style>${m}${Ti}</style>
      <div class="msg" role="status"><span class="ico">${v(he[t] || "info", 17)}</span>
      <span>${c(this.getAttribute("content") || "")}</span></div>`;
  }
  close() {
    this.setAttribute("closing", ""), setTimeout(() => this.remove(), 200);
  }
}
f("mfd-message", Pi);
function Di() {
  let o = document.getElementById("mfd-message-host");
  return o || (o = document.createElement("div"), o.id = "mfd-message-host", Object.assign(o.style, {
    position: "fixed",
    top: "24px",
    left: "0",
    right: "0",
    zIndex: "3000",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    pointerEvents: "none"
  }), document.body.appendChild(o)), o;
}
const it = {
  show(o, t = "info", e = 2600) {
    const i = document.createElement("mfd-message");
    return i.setAttribute("type", t), i.setAttribute("content", o), Di().appendChild(i), setTimeout(() => i.close(), e), i;
  },
  info: (o, t) => it.show(o, "info", t),
  success: (o, t) => it.show(o, "success", t),
  warning: (o, t) => it.show(o, "warning", t),
  error: (o, t) => it.show(o, "error", t)
}, Bi = (
  /* css */
  `
  :host { display: block; }
  /* contained：把对话框约束在最近的定位容器内（窗口、面板），而不是整页 */
  :host([contained]) { position: absolute; inset: 0; z-index: 20; pointer-events: none; }
  :host([contained][open]) { pointer-events: auto; }
  .overlay {
    position: fixed; inset: 0; z-index: var(--mfd-z-dialog); display: none;
    align-items: center; justify-content: center; padding: 24px;
    background: var(--mfd-overlay); backdrop-filter: blur(6px);
    animation: mfd-mask-in 200ms ease-in;
  }
  :host([contained]) .overlay { position: absolute; z-index: 1; padding: 16px; }
  :host([open]) .overlay { display: flex; }
  @keyframes mfd-mask-in { from { opacity: 0; } }
  .dialog {
    width: min(var(--mfd-dialog-width, 420px), 100%); max-height: 90vh; overflow: auto;
    border-radius: 10px; background: var(--mfd-dialog-bg); border: 1px solid var(--mfd-border);
    box-shadow: var(--mfd-shadow-dialog); animation: mfd-dialog-in 200ms var(--mfd-ease-fast);
  }
  :host([contained]) .dialog { max-height: 100%; }
  @keyframes mfd-dialog-in { from { opacity: 0; transform: translateY(12px) scale(.97); } }
  .head { display: flex; align-items: center; padding: 18px 20px 6px; font-size: 20px; font-weight: 600; }
  .head .title { flex: 1; }
  .close { cursor: pointer; color: var(--mfd-text-secondary); display: inline-flex; }
  .body { padding: 8px 20px 18px; font-size: 14px; line-height: 1.6; }
  .foot { display: flex; justify-content: flex-end; gap: 8px; padding: 12px 16px;
          background: var(--mfd-dialog-button-bg); border-top: 1px solid var(--mfd-border);
          border-radius: 0 0 10px 10px; }
  .foot:empty { display: none; }
`
);
class Fi extends u {
  static get observedAttributes() {
    return ["open", "title", "width", "mask-closable", "show-close"];
  }
  html() {
    const t = this.getAttribute("width");
    return t && this.style.setProperty("--mfd-dialog-width", t), `<style>${m}${Bi}</style>
      <div class="overlay" part="overlay">
        <div class="dialog" role="dialog" aria-modal="true">
          ${this.getAttribute("title") || this.getAttribute("show-close") !== "false" ? `
          <div class="head"><span class="title">${c(this.getAttribute("title") || "")}</span>
            <span class="close" data-close>${v("close", 17)}</span></div>` : ""}
          <div class="body"><slot></slot></div>
          <div class="foot"><slot name="footer"></slot></div>
        </div>
      </div>`;
  }
  bind() {
    this.$(".overlay")?.addEventListener("click", (e) => {
      e.target === this.$(".overlay") && this.getAttribute("mask-closable") !== "false" && this.close();
    }), this.$("[data-close]")?.addEventListener("click", () => this.close()), this._keyHandler = (e) => {
      e.key === "Escape" && this.has("open") && this.close();
    }, document.addEventListener("keydown", this._keyHandler);
    const t = this.$(".dialog");
    t && (this._autoScrollbar?.detach(), this._autoScrollbar = T(t, this.$(".overlay"), { vertical: !0, horizontal: !1 }));
  }
  get open() {
    return this.has("open");
  }
  set open(t) {
    t ? this.setAttribute("open", "") : this.removeAttribute("open");
  }
  show() {
    this.open = !0, this.emit("open", {});
  }
  hide() {
    this.open = !1, this.emit("close", {});
  }
  close() {
    this.hide();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._keyHandler && document.removeEventListener("keydown", this._keyHandler), this._autoScrollbar?.detach(), this._autoScrollbar = null;
  }
}
f("mfd-dialog", Fi);
const Ii = {
  _create(o) {
    return new Promise((t) => {
      const e = document.createElement("mfd-dialog");
      e.setAttribute("title", o.title || "提示"), e.setAttribute("width", o.width || "380px"), e.setAttribute("show-close", "");
      const i = document.createElement("div");
      i.textContent = o.message || "", i.style.cssText = "min-height:48px;", e.appendChild(i);
      const s = document.createElement("div");
      s.setAttribute("slot", "footer"), s.style.cssText = "display:flex;gap:8px;";
      const r = (l, h, d) => {
        const p = document.createElement("mfd-button");
        return p.setAttribute("variant", h ? "primary" : "default"), p.textContent = l, p.addEventListener("click", () => {
          e.close(), e.remove(), t(d);
        }), p;
      }, a = r(o.cancelText || "取消", !1, !1), n = r(o.confirmText || "确定", !0, !0);
      o.showCancel !== !1 && s.appendChild(a), s.appendChild(n), e.appendChild(s), document.body.appendChild(e), requestAnimationFrame(() => e.setAttribute("open", ""));
    });
  },
  alert(o, t = "提示", e = {}) {
    return this._create({ message: o, title: t, showCancel: !1, confirmText: e.confirmText || "知道了", ...e });
  },
  confirm(o, t = "确认", e = {}) {
    return this._create({ message: o, title: t, ...e });
  }
}, Hi = (
  /* css */
  `
  :host { display: block; }
  .overlay { position: fixed; inset: 0; z-index: var(--mfd-z-dialog); background: var(--mfd-overlay);
             display: none; animation: mfd-mask-in 200ms ease-in; }
  :host([open]:not([open="false"])) .overlay { display: block; }
  .drawer {
    position: fixed; z-index: calc(var(--mfd-z-dialog) + 1); background: var(--mfd-flyout-bg);
    box-shadow: 0 8px 10px -5px rgba(0,0,0,.2), 0 16px 24px 2px rgba(0,0,0,.14), 0 6px 30px 5px rgba(0,0,0,.12);
    display: flex; flex-direction: column; overflow: hidden;
    transition: transform 300ms ease;
  }
  :host([data-dir="left"]) .drawer {
    top: 0; bottom: 0; left: 0; width: min(var(--mfd-drawer-size, 30%), 90vw);
    border-right: 1px solid var(--mfd-border); transform: translateX(-100%);
  }
  :host([data-dir="top"]) .drawer {
    top: 0; left: 0; right: 0; height: min(var(--mfd-drawer-size, 30%), 90vh);
    border-bottom: 1px solid var(--mfd-border); transform: translateY(-100%);
  }
  :host([data-dir="bottom"]) .drawer {
    bottom: 0; left: 0; right: 0; height: min(var(--mfd-drawer-size, 30%), 90vh);
    border-top: 1px solid var(--mfd-border); transform: translateY(100%);
  }
  :host([data-dir="right"]) .drawer {
    top: 0; bottom: 0; right: 0; width: min(var(--mfd-drawer-size, 30%), 90vw);
    border-left: 1px solid var(--mfd-border); transform: translateX(100%);
  }
  :host([open]:not([open="false"])) .drawer { transform: none; }
  :host([modal="false"]) .overlay { display: none !important; }
  .head { display: flex; align-items: center; gap: 12px; padding: 20px 20px 0; color: var(--mfd-text-secondary); }
  .head .title { flex: 1; font-size: 16px; font-weight: 600; }
  .body { flex: 1; overflow: auto; padding: 16px 20px; }
  .foot { padding: 12px 20px 20px; border-top: 1px solid var(--mfd-border); }
  .foot:empty { display: none; }
  .close { display: inline-flex; cursor: pointer; color: var(--mfd-text-secondary); }
  .close:hover { color: var(--mfd-text); }
`
);
class Ni extends u {
  static get observedAttributes() {
    return [
      "open",
      "title",
      "placement",
      "direction",
      "size",
      "with-header",
      "modal",
      "close-on-click-modal",
      "close-on-press-escape",
      "show-close",
      "custom-class"
    ];
  }
  get open() {
    return this.has("open");
  }
  set open(t) {
    t ? this.setAttribute("open", "") : this.removeAttribute("open");
  }
  get value() {
    return this.open;
  }
  set value(t) {
    this.open = !!t;
  }
  html() {
    const e = {
      rtl: "right",
      ltr: "left",
      ttb: "bottom",
      btt: "top",
      left: "left",
      right: "right",
      top: "top",
      bottom: "bottom"
    }[this.getAttribute("direction")] || this.getAttribute("placement") || "right";
    this.setAttribute("data-dir", e);
    const i = this.getAttribute("size");
    i && this.style.setProperty("--mfd-drawer-size", i);
    const s = this.getAttribute("with-header") !== "false", r = this.getAttribute("show-close") !== "false", a = this.getAttribute("custom-class") || "";
    return `<style>${m}${Hi}</style>
      <div class="overlay" data-mask></div>
      <aside class="drawer ${a}" role="dialog" aria-modal="true">
        ${s ? `<div class="head"><span class="title"><slot name="title">${c(this.getAttribute("title") || "")}</slot></span>
          ${r ? '<span class="close" data-close aria-label="关闭">' + v("close", 16) + "</span>" : ""}</div>` : ""}
        <div class="body"><slot></slot></div>
        <div class="foot"><slot name="footer"></slot></div>
      </aside>`;
  }
  sync(t) {
    t === "open" && (this.emit(this.open ? "open" : "close", {}), this.emit("input", { value: this.open }), this.emit("update:modelValue", { value: this.open }));
  }
  close() {
    const t = () => {
      this.open = !1;
    };
    typeof this.beforeClose == "function" ? this.beforeClose(t) : t();
  }
  bind() {
    this.$("[data-mask]")?.addEventListener("click", () => {
      this.getAttribute("close-on-click-modal") !== "false" && this.close();
    }), this.$("[data-close]")?.addEventListener("click", () => this.close()), this._keyHandler = (e) => {
      e.key === "Escape" && this.open && this.getAttribute("close-on-press-escape") !== "false" && this.close();
    }, document.addEventListener("keydown", this._keyHandler);
    const t = this.$(".body");
    t && (this._autoScrollbar?.detach(), this._autoScrollbar = T(t, this.$(".drawer"), { vertical: !0, horizontal: !1 }));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._keyHandler && document.removeEventListener("keydown", this._keyHandler), this._autoScrollbar?.detach(), this._autoScrollbar = null;
  }
}
f("mfd-drawer", Ni);
const ji = (
  /* css */
  `
  :host { display: inline-flex; position: relative; }
  .tip {
    position: fixed; z-index: var(--mfd-z-popover); width: 260px; padding: 20px 14px 14px 20px;
    background: var(--mfd-flyout-bg); border: 1px solid rgba(0,0,0,0.06);
    border-radius: 8px; box-shadow: 0 8px 35px var(--mfd-shadow-color); display: none;
  }
  .tip.show { display: block; animation: mfd-teach-in 167ms cubic-bezier(0.1, 0.9, 0.2, 1); }
  @keyframes mfd-teach-in { from { opacity: 0; } }
  .title { font-size: 14px; font-weight: 600; margin-bottom: 4px; }
  .content { font-size: 14px; color: var(--mfd-text); line-height: 1.5; }
  .close { position: absolute; top: 6px; right: 6px; width: 32px; height: 32px;
           display: inline-flex; align-items: center; justify-content: center;
           color: var(--mfd-text-secondary); cursor: pointer; border-radius: 4px; }
  .close:hover { background: var(--mfd-hover-color); }
`
);
class Oi extends u {
  static get observedAttributes() {
    return ["title", "content", "placement", "visible", "closable"];
  }
  html() {
    const t = !this.has("closable") || this.getAttribute("closable") !== "false";
    return `<style>${m}${ji}${yt}</style>
      <span class="anchor" part="anchor"><slot></slot></span>
      <div class="tip ${this.has("visible") ? "show" : ""}" role="note">
        ${t ? `<span class="close" data-close>${v("close", 12)}</span>` : ""}
        <div class="title">${c(this.getAttribute("title") || "")}</div>
        <div class="content">${c(this.getAttribute("content") || "")}<slot name="content"></slot></div>
        <span class="arrow"></span>
      </div>`;
  }
  get visible() {
    return this.has("visible");
  }
  set visible(t) {
    t ? this.setAttribute("visible", "") : this.removeAttribute("visible");
  }
  bind() {
    this._outside && (this._outside(), this._outside = null), this._reposition && (window.removeEventListener("scroll", this._reposition, !0), window.removeEventListener("resize", this._reposition), this._reposition = null);
    const t = this.$(".anchor"), e = this.$(".tip"), i = e.querySelector(".arrow"), s = () => {
      B(t, e, { placement: this.getAttribute("placement") || "top", gap: 14 }), nt(t, e, i, { size: 14, edge: 16 });
    };
    t.addEventListener("click", () => {
      this.has("visible") ? this.close() : this.show();
    }), this.$("[data-close]")?.addEventListener("click", (a) => {
      a.stopPropagation(), this.close();
    });
    const r = () => {
      e.classList.contains("show") !== this.has("visible") && e.classList.toggle("show", this.has("visible")), this.has("visible") ? (requestAnimationFrame(s), this._reposition || (this._reposition = () => s(), window.addEventListener("scroll", this._reposition, !0), window.addEventListener("resize", this._reposition)), this._outside || (this._outside = F(this, () => this.close(), { ignore: [e] }))) : (this._reposition && (window.removeEventListener("scroll", this._reposition, !0), window.removeEventListener("resize", this._reposition), this._reposition = null), this._outside && (this._outside(), this._outside = null));
    };
    this._syncTip = r, r();
  }
  sync() {
  }
  close() {
    this.removeAttribute("visible"), this.emit("close", {}), this.emit("update:modelValue", { value: !1 });
  }
  show() {
    this.setAttribute("visible", ""), this.emit("open", {}), this.emit("update:modelValue", { value: !0 });
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._outside && (this._outside(), this._outside = null), this._reposition && (window.removeEventListener("scroll", this._reposition, !0), window.removeEventListener("resize", this._reposition), this._reposition = null);
  }
}
f("mfd-teaching-tip", Oi);
class Wi extends u {
  static get observedAttributes() {
    return ["state", "text", "content"];
  }
  html() {
    const t = this.getAttribute("state") || "loading", e = t === "success" ? v("checkCircle", 18) : t === "error" ? v("error", 18) : '<span class="spin"></span>';
    return `<style>${m}
      :host { display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px;
              background: var(--mfd-flyout-bg); border: 1px solid var(--mfd-border);
              border-radius: var(--mfd-radius-md); box-shadow: var(--mfd-shadow-flyout); font-size: 14px; }
      :host([state="success"]) { color: var(--mfd-success-fg); }
      :host([state="error"]) { color: var(--mfd-error-fg); }
      .spin { width: 16px; height: 16px; border: 2px solid var(--mfd-surface-active); border-top-color: var(--mfd-accent);
              border-radius: 50%; display: inline-block; animation: mfd-state-spin .8s linear infinite; }
      @keyframes mfd-state-spin { to { transform: rotate(360deg); } }
    </style>${e}<span>${c(this.getAttribute("text") || this.textContent || "")}</span><slot></slot>`;
  }
}
f("mfd-state-tooltip", Wi);
const Yi = ["日", "一", "二", "三", "四", "五", "六"], vt = (o) => String(o).padStart(2, "0"), qi = (o) => `${o.getFullYear()}-${vt(o.getMonth() + 1)}-${vt(o.getDate())}`, Bt = (o, t) => o && t && o.getFullYear() === t.getFullYear() && o.getMonth() === t.getMonth() && o.getDate() === t.getDate();
function ct(o) {
  if (!o) return null;
  const [t, e, i] = String(o).split("-").map(Number);
  return !t || !e || !i ? null : new Date(t, e - 1, i);
}
const Vi = (
  /* css */
  `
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
);
class Xi extends u {
  static get observedAttributes() {
    return ["value", "month"];
  }
  html() {
    const t = ct(this.getAttribute("value")), e = this.getAttribute("month"), i = e ? ct(`${e}-01`) : t || /* @__PURE__ */ new Date(), s = i.getFullYear(), r = i.getMonth(), a = new Date(s, r, 1), n = new Date(s, r, 1 - a.getDay()), l = /* @__PURE__ */ new Date();
    let h = "";
    for (let d = 0; d < 42; d++) {
      const p = new Date(n.getFullYear(), n.getMonth(), n.getDate() + d), w = [
        "day",
        p.getMonth() !== r ? "other" : "",
        Bt(p, l) ? "today" : "",
        Bt(p, t) ? "selected" : ""
      ].filter(Boolean).join(" ");
      h += `<div class="${w}" data-date="${qi(p)}">${p.getDate()}</div>`;
    }
    return `<style>${m}${Vi}</style>
      <div class="cal" role="grid">
        <div class="head">
          <span class="nav" data-prev>${v("chevronLeft", 15)}</span>
          <span class="title">${s} 年 ${r + 1} 月</span>
          <span class="nav" data-next>${v("chevronRight", 15)}</span>
        </div>
        <div class="grid">${Yi.map((d) => `<div class="wd">${d}</div>`).join("")}${h}</div>
      </div>`;
  }
  bind() {
    const t = (e) => {
      const i = ct(this.getAttribute("month") + "-01") || ct(this.getAttribute("value")) || /* @__PURE__ */ new Date(), s = new Date(i.getFullYear(), i.getMonth() + e, 1);
      this.setAttribute("month", `${s.getFullYear()}-${vt(s.getMonth() + 1)}`);
    };
    this.$("[data-prev]").addEventListener("click", () => t(-1)), this.$("[data-next]").addEventListener("click", () => t(1)), this.$$(".day").forEach((e) => e.addEventListener("click", () => {
      this.value = e.dataset.date, this.emit("change", { value: this.value });
    }));
  }
  get value() {
    return this.getAttribute("value") || "";
  }
  set value(t) {
    this.setAttribute("value", String(t));
  }
}
f("mfd-calendar", Xi);
const Ui = (
  /* css */
  `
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
);
class wt extends u {
  static get observedAttributes() {
    return ["value", "placeholder", "disabled"];
  }
  html() {
    const t = this.getAttribute("value") || "";
    return `<style>${m}${Ui}</style>
      <div class="root">
        <div class="control" role="button" tabindex="0">
          <span class="ico">${v("calendar", 15)}</span>
          <span class="val ${t ? "" : "placeholder"}">${c(t || this.getAttribute("placeholder") || "选择日期")}</span>
          ${t ? `<span class="clear" data-clear>${v("close", 12)}</span>` : ""}
        </div>
        <div class="pop" hidden><mfd-calendar value="${c(t)}"></mfd-calendar></div>
      </div>`;
  }
  bind() {
    this._detachFollow?.(), this._detachFollow = null;
    const t = this.$(".control"), e = this.$(".pop"), i = this.$("mfd-calendar"), s = () => {
      e.hidden || B(t, e, { placement: "bottom-start" });
    }, r = () => {
      e.hidden = !0, this._detachFollow?.(), this._detachFollow = null, typeof this._outside == "function" && (this._outside(), this._outside = null);
    };
    t.addEventListener("click", (a) => {
      if (a.target.closest("[data-clear]")) {
        this.value = "", this.emit("change", { value: "" });
        return;
      }
      if (this.has("disabled") || !e.hidden) return r();
      e.hidden = !1, requestAnimationFrame(s), this._detachFollow?.(), this._detachFollow = at(s), this._outside = F(this, r, { ignore: [e] });
    }), i.addEventListener("change", (a) => {
      this.value = a.detail.value, this.emit("change", { value: this.value }), r();
    });
  }
  get value() {
    return this.getAttribute("value") || "";
  }
  set value(t) {
    this.setAttribute("value", String(t ?? ""));
  }
  unbind() {
    this._detachFollow?.(), this._detachFollow = null, super.unbind?.();
  }
}
f("mfd-date-picker", wt);
const Ki = (
  /* css */
  `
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
);
class Rt extends u {
  static get observedAttributes() {
    return ["value", "seconds"];
  }
  html() {
    const [t = "00", e = "00", i = "00"] = String(this.getAttribute("value") || "00:00:00").split(":"), s = (r, a, n) => {
      const l = Array.from({ length: r }, (h, d) => {
        const p = vt(d);
        return `<div class="cell ${p === a ? "active" : ""}" data-key="${n}" data-value="${p}">${p}</div>`;
      }).join("");
      return `<div class="col" data-col="${n}"><div class="pad"></div>${l}<div class="pad"></div></div>`;
    };
    return `<style>${m}${Ki}</style>
      <div class="root">
        <div class="control" role="button" tabindex="0"><span class="ico">${v("clock", 15)}</span><span class="val">${c(String(this.getAttribute("value") || "00:00:00"))}</span></div>
        <div class="pop" hidden>
          ${s(24, t, "h")}<span class="sep">:</span>${s(60, e, "m")}
          ${this.has("seconds") ? `<span class="sep">:</span>${s(60, i, "s")}` : ""}
        </div>
      </div>`;
  }
  bind() {
    this._detachFollow?.(), this._detachFollow = null;
    const t = this.$(".control"), e = this.$(".pop"), i = () => {
      e.hidden || B(t, e, { placement: "bottom-start" });
    }, s = () => {
      e.hidden = !0, this._detachFollow?.(), this._detachFollow = null, typeof this._outside == "function" && (this._outside(), this._outside = null);
    };
    t.addEventListener("click", () => {
      if (!e.hidden) return s();
      e.hidden = !1, requestAnimationFrame(() => {
        i(), this.$$(".col").forEach((r) => {
          const a = r.querySelector(".cell.active");
          a && (r.scrollTop = a.offsetTop - 68);
        });
      }), this._detachFollow?.(), this._detachFollow = at(i), this._outside = F(this, s, { ignore: [e] });
    }), this.$$(".cell").forEach((r) => r.addEventListener("click", () => {
      const a = String(this.value || "00:00:00").split(":"), n = { h: 0, m: 1, s: 2 };
      a[n[r.dataset.key]] = r.dataset.value, this.value = a.slice(0, this.has("seconds") ? 3 : 2).join(":"), this.emit("change", { value: this.value });
    }));
  }
  get value() {
    return this.getAttribute("value") || "00:00:00";
  }
  set value(t) {
    this.setAttribute("value", String(t));
  }
  unbind() {
    this._detachFollow?.(), this._detachFollow = null, super.unbind?.();
  }
}
f("mfd-time-picker", Rt);
const Gi = (
  /* css */
  `
  :host { display: inline-flex; }
  .swatch { width: 32px; height: 32px; border-radius: 4px; cursor: pointer; position: relative;
            border: 1px solid var(--mfd-border-strong); overflow: hidden;
            background: ${mt}; }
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
           background: ${mt}; }
  .alpha .bar { position: absolute; inset: 0; border-radius: 6px; }
  .alpha .cursor { position: absolute; top: 50%; width: 12px; height: 16px; border: 2px solid #fff; border-radius: 50%;
                   box-shadow: 0 0 0 1px rgba(0,0,0,.3); transform: translate(-50%,-50%); pointer-events: none; }
  .predefine { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
  .chip { position: relative; width: 20px; height: 20px; border-radius: 4px; cursor: pointer; overflow: hidden;
          border: 1px solid var(--mfd-border); background: ${mt}; }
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
);
class pe extends u {
  static get observedAttributes() {
    return ["value", "show-alpha", "color-format", "size"];
  }
  constructor() {
    super(), this._hsv = { h: 180, s: 1, v: 1, a: 1 }, this._predefine = [];
  }
  get value() {
    return this.getAttribute("value") || "";
  }
  set value(t) {
    t ? this.setAttribute("value", String(t)) : this.removeAttribute("value");
  }
  get predefine() {
    return this._predefine;
  }
  set predefine(t) {
    this._predefine = Array.isArray(t) ? t : [], this._rendered && this.render();
  }
  html() {
    const t = this.value || "#009faa";
    this._hsv = q(t);
    const e = this.has("show-alpha"), i = this.getAttribute("color-format") || (e ? "rgb" : "hex"), s = this._hsv, r = U(s.h, s.s, s.v);
    P(s, "hex");
    const a = this._predefine.length ? this._predefine : xe;
    return `<style>${m}${Gi}</style>
      <div class="swatch" data-trigger role="button" tabindex="0"><span class="fill" style="background:${c(t)}"></span></div>
      <div class="pop" hidden>
        <div class="picker">
          <div class="sv" data-sv style="background:hsl(${s.h},100%,50%)"><span class="cursor" style="left:${s.s * 100}%;top:${(1 - s.v) * 100}%"></span></div>
          <div class="hue" data-hue><span class="cursor" style="top:${(1 - s.h / 360) * 100}%"></span></div>
        </div>
        ${e ? `<div class="alpha" data-alpha><div class="bar" style="background:linear-gradient(to right,rgba(${r.r},${r.g},${r.b},0),rgba(${r.r},${r.g},${r.b},1))"></div><span class="cursor" style="left:${s.a * 100}%"></span></div>` : ""}
        <div class="predefine">${a.map((n) => {
      const l = q(n), h = U(l.h, l.s, l.v);
      return `<div class="chip ${P(l, i).toLowerCase() === P(s, i).toLowerCase() ? "selected" : ""}" data-color="${c(n)}" title="${c(n)}"><span class="fill" style="background:rgba(${h.r},${h.g},${h.b},${l.a})"></span></div>`;
    }).join("")}</div>
        <div class="footer">
          <input data-input value="${c(P(s, i))}" aria-label="颜色值" />
          <button data-clear>清空</button>
          <button class="primary" data-confirm>确定</button>
        </div>
      </div>`;
  }
  sync(t) {
    t !== "value" && (this._needRender = !0);
  }
  update() {
    if (!this._connected || !this._rendered) return;
    if (this._needRender) {
      this._needRender = !1, this.render();
      return;
    }
    if (!this.value) return;
    const t = this.$(".swatch .fill");
    t && (t.style.background = this.value);
  }
  bind() {
    this._detachFollow?.(), this._detachFollow = null, typeof this._outside == "function" && (this._outside(), this._outside = null);
    const t = this.$(".swatch"), e = this.$(".pop"), i = this._hsv, s = this.getAttribute("color-format") || (this.has("show-alpha") ? "rgb" : "hex"), r = () => {
      e.hidden || B(t, e, { placement: "bottom-start", gap: 6 });
    }, a = () => {
      e.hidden = !0, this._detachFollow?.(), this._detachFollow = null, typeof this._outside == "function" && (this._outside(), this._outside = null);
    }, n = () => {
      const g = U(i.h, i.s, i.v), x = this.$("[data-sv]"), $ = x?.querySelector(".cursor");
      x && (x.style.background = `hsl(${i.h},100%,50%)`), $ && ($.style.left = `${i.s * 100}%`, $.style.top = `${(1 - i.v) * 100}%`);
      const S = this.$("[data-hue] .cursor");
      S && (S.style.top = `${(1 - i.h / 360) * 100}%`);
      const H = this.$("[data-alpha] .cursor"), V = this.$("[data-alpha] .bar");
      H && (H.style.left = `${i.a * 100}%`), V && (V.style.background = `linear-gradient(to right,rgba(${g.r},${g.g},${g.b},0),rgba(${g.r},${g.g},${g.b},1))`);
      const X = this.$("[data-input]");
      X && (X.value = P(i, s));
      const G = this.$(".swatch .fill");
      G && (G.style.background = P(i, "rgba")), this.$$(".chip").forEach((W) => {
        const dt = q(W.dataset.color);
        W.classList.toggle("selected", P(dt, s).toLowerCase() === P(i, s).toLowerCase());
      }), this.emit("active-change", { value: P(i, s) });
    }, l = (g, x) => {
      const $ = (S) => {
        x(S), n();
      };
      g.addEventListener("pointerdown", (S) => {
        if (this.has("disabled")) return;
        g.setPointerCapture(S.pointerId), $(S);
        const H = () => {
          g.removeEventListener("pointermove", $), g.removeEventListener("pointerup", H);
        };
        g.addEventListener("pointermove", $), g.addEventListener("pointerup", H);
      });
    }, h = this.$("[data-sv]");
    h && l(h, (g) => {
      const x = h.getBoundingClientRect();
      i.s = z((g.clientX - x.left) / x.width, 0, 1), i.v = 1 - z((g.clientY - x.top) / x.height, 0, 1);
    });
    const d = this.$("[data-hue]");
    d && l(d, (g) => {
      const x = d.getBoundingClientRect();
      i.h = z((g.clientY - x.top) / x.height, 0, 1) * 360;
    });
    const p = this.$("[data-alpha]");
    p && l(p, (g) => {
      const x = p.getBoundingClientRect();
      i.a = z((g.clientX - x.left) / x.width, 0, 1);
    });
    const w = () => {
      P(i, s);
      const g = this.$("[data-input]");
      if (g && g.value.trim()) {
        const x = q(g.value.trim());
        Object.assign(i, x);
      }
      this.value = P(i, s), this.emit("change", { value: this.value }), this.emit("update:modelValue", { value: this.value }), a();
    };
    t.addEventListener("click", () => {
      if (!this.has("disabled")) {
        if (!e.hidden) return a();
        Object.assign(i, q(this.value || "#009faa")), e.hidden = !1, requestAnimationFrame(() => {
          r(), n();
        }), this._detachFollow?.(), this._detachFollow = at(r), this._outside = F(this, a, { ignore: [e] });
      }
    }), this.$$(".chip").forEach((g) => g.addEventListener("click", () => {
      Object.assign(i, q(g.dataset.color)), n();
    })), this.$("[data-clear]")?.addEventListener("click", () => {
      this.value = "", this.emit("change", { value: "" }), this.emit("update:modelValue", { value: "" }), a();
    }), this.$("[data-confirm]")?.addEventListener("click", w), this.$("[data-input]")?.addEventListener("keydown", (g) => {
      g.key === "Enter" && w();
    });
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._detachFollow?.(), this._detachFollow = null, typeof this._outside == "function" && (this._outside(), this._outside = null);
  }
}
f("mfd-color-picker", pe);
class Tt extends u {
  static get observedAttributes() {
    return ["tint", "blur", "radius"];
  }
  html() {
    const t = this.getAttribute("tint") || "auto", e = this.getAttribute("blur") || "30px", i = this.getAttribute("radius") || "8px", s = getComputedStyle(document.documentElement).getPropertyValue("--mfd-bg").trim(), r = t === "dark" || t === "auto" && (/#202020|#1|#2/.test(s) || document.documentElement.classList.contains("dark"));
    return `<style>${m}
      :host { display: block; }
      .acrylic { position: relative; border-radius: ${i}; overflow: hidden; isolation: isolate;
                 background: ${r ? "rgba(32, 32, 32, 0.784)" : "rgba(255, 255, 255, 0.706)"}; backdrop-filter: blur(${e}) saturate(1.5) brightness(1.03);
                 -webkit-backdrop-filter: blur(${e}) saturate(1.5) brightness(1.03);
                 border: 1px solid ${r ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.067)"}; }
      .acrylic::before { content: ''; position: absolute; inset: 0; pointer-events: none; z-index: -1;
                         background: url("data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2264%22 height=%2264%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%223%22/></filter><rect width=%2264%22 height=%2264%22 filter=%22url(%23n)%22 opacity=%220.03%22/></svg>") center/64px 64px; }
      .inner { position: relative; padding: 16px; }
    </style><div class="acrylic"><div class="inner"><slot></slot></div></div>`;
  }
}
f("mfd-acrylic", Tt);
const Zi = (
  /* css */
  `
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
), At = {
  help: { icon: "help", label: "帮助", event: "window-help" },
  min: { icon: "minimize", label: "最小化", event: "window-min" },
  max: { icon: "maximize", label: "最大化", event: "window-max" },
  close: { icon: "closeWindow", label: "关闭", event: "window-close" }
};
class Ji extends u {
  static get observedAttributes() {
    return ["title", "icon", "icon-color", "window-buttons", "controls", "maximized", "inactive", "compact", "flush", "transparent"];
  }
  _controls() {
    if (this.getAttribute("window-buttons") === "false") return [];
    const t = this.getAttribute("controls");
    return t ? t.split(",").map((e) => e.trim()).filter((e) => At[e]) : ["min", "max", "close"];
  }
  html() {
    const t = this.getAttribute("icon"), e = t && (/^(https?:|data:|blob:|\/|\.\.?\/)/.test(t) || /\.(png|jpe?g|gif|svg|webp|avif|ico)$/i.test(t)), i = t ? e ? `<img src="${c(encodeURI(t))}" alt="" />` : v(t, 16) : "", s = this.hasAttribute("maximized"), r = this.getAttribute("icon-color"), a = this._controls().map((n) => {
      const l = At[n], h = v(n === "max" && s ? "restore" : l.icon, 12);
      return `<span class="winbtn ${n}" data-ctrl="${n}" tabindex="0" role="button"
        aria-label="${s && n === "max" ? "向下还原" : l.label}" title="${s && n === "max" ? "向下还原" : l.label}">${h}</span>`;
    }).join("");
    return `<style>${m}${Zi}</style>
      <div class="bar" part="bar">
        <div class="zone left">
          ${i || this.getAttribute("title") ? `<div class="brand">
            ${i ? `<span class="icon"${r ? ` style="color:${c(r)}"` : ""}>${i}</span>` : ""}
            <span class="title">${c(this.getAttribute("title") || "")}</span>
          </div>` : ""}
          <div class="commands"><slot name="leading"></slot></div>
        </div>
        <div class="zone mid"><slot></slot></div>
        <div class="zone right">
          <div class="actions"><slot name="actions"></slot></div>
          <div class="controls" part="controls">${a}</div>
        </div>
      </div>`;
  }
  bind() {
    const t = this.$(".bar");
    t && (this.$$("[data-ctrl]").forEach((e) => {
      const i = (s) => {
        s.stopPropagation();
        const r = e.dataset.ctrl, a = At[r];
        a && (r === "max" ? this.emit("window-max", { maximized: !this.hasAttribute("maximized") }) : this.emit(a.event, {}));
      };
      e.addEventListener("click", i), e.addEventListener("keydown", (s) => {
        (s.key === "Enter" || s.key === " ") && (s.preventDefault(), i(s));
      });
    }), t.addEventListener("pointerdown", (e) => {
      e.button !== 0 || this._blocked(e) || this.emit("mfd-titlebar-dragstart", {
        clientX: e.clientX,
        clientY: e.clientY,
        pointerId: e.pointerId,
        button: e.button
      });
    }), t.addEventListener("dblclick", (e) => {
      this._blocked(e) || this.emit("window-dblclick", {});
    }));
  }
  /** 判断事件起点是否落在交互控件上（插槽内容会重定向 target，用 composedPath 取原始节点） */
  _blocked(t) {
    const e = t.composedPath?.()[0] || t.target;
    return e instanceof Element ? !!e.closest('.no-drag, [data-ctrl], [data-no-drag], button, a, input, select, textarea, [contenteditable="true"], mfd-button, mfd-icon-button, mfd-select, mfd-combo-box, mfd-search-box') : !0;
  }
}
f("mfd-title-bar", Ji);
const Qi = (
  /* css */
  `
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
);
class ts extends u {
  static get observedAttributes() {
    return ["title", "description", "type", "value", "min", "max", "icon", "expandable", "expanded", "help"];
  }
  connectedCallback() {
    super.connectedCallback();
    const t = this.closest("mfd-form");
    this.toggleAttribute("inform", !!t), this.has("expandable") && !this.hasAttribute("expanded") && !this.hasAttribute("collapsed") && t?.getAttribute("expand-mode") === "expanded" && this.setAttribute("expanded", "");
  }
  attributeChangedCallback(t, e, i) {
    if (e !== i) {
      if (t === "value" || t === "expanded") {
        const s = this.$(".pct");
        t === "value" && s && (s.textContent = `${i}%`);
        return;
      }
      super.attributeChangedCallback(t, e, i);
    }
  }
  html() {
    const t = this.getAttribute("type") || "custom";
    let e = '<slot name="action"></slot>';
    if (t === "switch") e = `<mfd-switch ${this.has("value") ? "checked" : ""}></mfd-switch>`;
    else if (t === "range") {
      const r = this.getNum("value", 50);
      e = `<div class="range"><mfd-slider min="${this.getNum("min", 0)}" max="${this.getNum("max", 100)}" value="${r}"></mfd-slider><span class="pct">${r}%</span></div>`;
    } else t === "primary" ? e = '<mfd-button variant="primary">设置</mfd-button>' : t === "hyperlink" ? e = '<mfd-button variant="link">了解更多 →</mfd-button>' : t === "color" && (e = "<mfd-color-picker></mfd-color-picker>");
    const i = this.getAttribute("icon"), s = this.has("expandable");
    return `<style>${m}${Qi}</style>
      <div class="card">
        ${i ? `<span class="lead-icon">${v(i, 18)}</span>` : ""}
        <div class="info"><div class="title-line"><span class="title">${c(this.getAttribute("title") || "")}</span>
          ${this.getAttribute("help") ? `<span class="help" title="${c(this.getAttribute("help"))}">${v("help", 14)}</span>` : ""}</div>
          <div class="desc">${c(this.getAttribute("description") || "")}</div></div>
        <div class="action">${e}
          ${s ? `<span class="expand-btn" data-expand role="button" tabindex="0" aria-label="展开">${v("chevronDown", 14)}</span>` : ""}
        </div>
      </div>
      ${s ? '<div class="expand-body"><slot name="expand"></slot></div>' : ""}`;
  }
  bind() {
    const t = this.$("[data-expand]"), e = () => this.toggleAttribute("expanded");
    t?.addEventListener("click", e), t?.addEventListener("keydown", (r) => {
      (r.key === "Enter" || r.key === " ") && (r.preventDefault(), e());
    }), this.$("mfd-switch")?.addEventListener("change", (r) => {
      this.toggleAttribute("value", r.detail.checked), this.emit("change", { value: r.detail.checked });
    }), this.$("mfd-slider")?.addEventListener("input", (r) => {
      this.setAttribute("value", String(r.detail.value)), this.$(".pct").textContent = `${r.detail.value}%`, this.emit("change", { value: r.detail.value });
    }), this.$("mfd-color-picker")?.addEventListener("change", (r) => this.emit("change", { value: r.detail.value }));
  }
}
f("mfd-settings-card", ts);
const es = {
  xs: "(max-width: 767px)",
  sm: "(min-width: 768px)",
  md: "(min-width: 992px)",
  lg: "(min-width: 1200px)",
  xl: "(min-width: 1920px)"
}, st = ["xs", "sm", "md", "lg", "xl"], ht = (o) => `${(Number(o) / 24 * 100).toFixed(8)}%`;
function Ft(o) {
  if (o == null) return "";
  const t = typeof o == "object" ? o : { span: o }, e = [];
  return t.span != null && (e.push(`width:${ht(t.span)}`), Number(t.span) === 0 && e.push("display:none")), t.offset != null && e.push(`margin-left:${ht(t.offset)}`), t.pull != null && e.push("position:relative", `right:${ht(t.pull)}`), t.push != null && e.push("position:relative", `left:${ht(t.push)}`), e.join(";");
}
const is = (
  /* css */
  `
  :host {
    display: block; position: relative; box-sizing: border-box;
    margin-left: calc(var(--mfd-row-gutter, 0px) / -2);
    margin-right: calc(var(--mfd-row-gutter, 0px) / -2);
  }
  :host::before, :host::after { display: table; content: ''; }
  :host::after { clear: both; }
  :host([type="flex"]) { display: flex; }
  :host([type="flex"])::before, :host([type="flex"])::after { display: none; }
  /* gap：行内子元素最小间距（el-row 式 gap），min-height：行最小高度，中线对齐由 align=middle 控制 */
  :host([type="flex"]) { gap: var(--mfd-row-gap, 0px); min-height: var(--mfd-row-min-height, 0); align-items: center; }
  :host([type="flex"][justify="end"]) { justify-content: flex-end; }
  :host([type="flex"][justify="center"]) { justify-content: center; }
  :host([type="flex"][justify="space-between"]) { justify-content: space-between; }
  :host([type="flex"][justify="space-around"]) { justify-content: space-around; }
  :host([type="flex"][align="top"]) { align-items: flex-start; }
  :host([type="flex"][align="middle"]) { align-items: center; }
  :host([type="flex"][align="bottom"]) { align-items: flex-end; }
  :host([type="flex"][no-wrap]) { flex-wrap: nowrap; }
`
);
class ss extends u {
  static get observedAttributes() {
    return ["gutter", "type", "justify", "align", "gap", "min-height", "no-wrap"];
  }
  html() {
    const t = this.getNum("gutter", 0), e = (a) => a != null && /^\d+(\.\d+)?$/.test(a.trim()) ? `${a}px` : a, i = e(this.getAttribute("gap")), s = e(this.getAttribute("min-height")), r = [
      `--mfd-row-gutter: ${t}px`,
      i != null ? `--mfd-row-gap: ${c(i)}` : "",
      s != null ? `--mfd-row-min-height: ${c(s)}` : ""
    ].filter(Boolean).join(";");
    return `<style>${m}${is}
      :host { ${r}; }
    </style><slot></slot>`;
  }
}
f("mfd-row", ss);
class fe extends u {
  static get observedAttributes() {
    return ["span", "offset", "pull", "push", ...st];
  }
  constructor() {
    super(), st.forEach((t) => {
      this[`_${t}`] = void 0;
    });
  }
  // 响应式属性支持对象（DOM 属性）与数字（attribute）
  _get(t, e) {
    const i = this[`_${t}`];
    return i ?? (this.hasAttribute(t) ? this.getAttribute(t) : e);
  }
  html() {
    const t = Ft({
      span: this._get("span", 24),
      offset: this._get("offset", 0),
      pull: this._get("pull", 0),
      push: this._get("push", 0)
    }), e = st.map((i) => {
      const s = this._get(i, null);
      if (s == null) return "";
      const r = Ft(s);
      return r ? `@media only screen and ${es[i]}{:host{${r}}}` : "";
    }).join("");
    return `<style>${m}
      :host { display: block; box-sizing: border-box; float: left; position: relative;
              padding-left: calc(var(--mfd-row-gutter, 0px) / 2);
              padding-right: calc(var(--mfd-row-gutter, 0px) / 2); ${t} }
      ${e}
    </style><slot></slot>`;
  }
  sync(t) {
    st.includes(t) && (this[`_${t}`] = void 0);
  }
}
st.forEach((o) => {
  Object.defineProperty(fe.prototype, o, {
    configurable: !0,
    get() {
      return this._get(o, null);
    },
    set(t) {
      this[`_${o}`] = t, this._rendered && this.render();
    }
  });
});
f("mfd-col", fe);
const os = (
  /* css */
  `
  :host { display: flex; flex-direction: row; flex: 1; flex-basis: auto; box-sizing: border-box; min-width: 0; }
  :host([vertical]) { flex-direction: column; }
`
);
class rs extends u {
  static get observedAttributes() {
    return ["direction"];
  }
  connectedCallback() {
    super.connectedCallback(), this._observer = new MutationObserver(() => this._resolveDirection()), this._observer.observe(this, { childList: !0 }), requestAnimationFrame(() => this._resolveDirection());
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._observer?.disconnect();
  }
  _resolveDirection() {
    const t = this.getAttribute("direction");
    if (t === "vertical") return this.setAttribute("vertical", "");
    if (t === "horizontal") return this.removeAttribute("vertical");
    Array.from(this.children).some((i) => /^MFD-(HEADER|FOOTER)$/.test(i.tagName)) ? this.setAttribute("vertical", "") : this.removeAttribute("vertical");
  }
  html() {
    return `<style>${m}${os}</style><slot></slot>`;
  }
}
f("mfd-container", rs);
const Pt = (
  /* css */
  `
  :host { display: block; box-sizing: border-box; flex-shrink: 0; }
`
), as = (
  /* css */
  `
  ${Pt}
  :host { padding: 0 20px; }
  :host([no-padding]) { padding: 0; }
`
);
class ns extends u {
  static get observedAttributes() {
    return ["height", "no-padding"];
  }
  html() {
    return `<style>${m}${as}</style><slot></slot>`;
  }
  connectedCallback() {
    this.hasAttribute("height") || this.setAttribute("height", "60px"), super.connectedCallback();
  }
  sync(t) {
    t === "height" && (this.style.height = this.getAttribute("height") || "60px");
  }
}
f("mfd-header", ns);
const ls = (
  /* css */
  `
  ${Pt}
  :host { overflow: hidden; }
  /* no-scroll：滚动由内部内容自行处理（如文档站侧栏包了 mfd-scrollbar），
     不再产生内部滚动容器，避免 sticky 相对它定位而失效 */
  :host([no-scroll]) { overflow: visible; }
  .scroll-host { position: relative; width: 100%; height: 100%; }
  .scroll { width: 100%; height: 100%; overflow: auto; }
`
);
class ds extends u {
  static get observedAttributes() {
    return ["width", "no-scroll"];
  }
  html() {
    const t = this.has("no-scroll") ? "<slot></slot>" : '<div class="scroll-host"><div class="scroll"><slot></slot></div></div>';
    return `<style>${m}${ls}</style>${t}`;
  }
  connectedCallback() {
    this.hasAttribute("width") || this.setAttribute("width", "300px"), super.connectedCallback();
  }
  sync(t) {
    t === "width" && (this.style.width = this.getAttribute("width") || "300px");
  }
  bind() {
    this._autoScrollbar?.detach(), this._autoScrollbar = null;
    const t = this.$(".scroll");
    t && (this._autoScrollbar = T(t, this.$(".scroll-host"), { vertical: !0, horizontal: !1, gutter: !0 }));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._autoScrollbar?.detach(), this._autoScrollbar = null;
  }
}
f("mfd-aside", ds);
const cs = (
  /* css */
  `
  ${Pt}
  :host { padding: 0 20px; }
  :host([no-padding]) { padding: 0; }
`
);
class hs extends u {
  static get observedAttributes() {
    return ["height", "no-padding"];
  }
  html() {
    return `<style>${m}${cs}</style><slot></slot>`;
  }
  connectedCallback() {
    this.hasAttribute("height") || this.setAttribute("height", "60px"), super.connectedCallback();
  }
  sync(t) {
    t === "height" && (this.style.height = this.getAttribute("height") || "60px");
  }
}
f("mfd-footer", hs);
const ps = (
  /* css */
  `
  :host { display: block; flex: 1; flex-basis: auto; overflow: hidden; box-sizing: border-box; padding: 20px; }
  :host([no-padding]) { padding: 0; }
  :host([no-scroll]) { overflow: visible; }
  .scroll-host { position: relative; width: 100%; height: 100%; }
  .scroll { width: 100%; height: 100%; overflow: auto; }
`
);
class fs extends u {
  static get observedAttributes() {
    return ["no-scroll", "no-padding"];
  }
  html() {
    const t = this.has("no-scroll") ? "<slot></slot>" : '<div class="scroll-host"><div class="scroll"><slot></slot></div></div>';
    return `<style>${m}${ps}</style>${t}`;
  }
  bind() {
    this._autoScrollbar?.detach(), this._autoScrollbar = null;
    const t = this.$(".scroll");
    t && (this._autoScrollbar = T(t, this.$(".scroll-host"), { vertical: !0, horizontal: !0, gutter: !0 }));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._autoScrollbar?.detach(), this._autoScrollbar = null;
  }
}
f("mfd-main", fs);
const us = (
  /* css */
  `
  :host { display: block; box-sizing: border-box; }
  .form { display: flex; flex-direction: column; gap: var(--mfd-form-gap, 12px); width: 100%; }
  :host([inline]) .form { flex-direction: row; flex-wrap: wrap; align-items: flex-start; }
`
);
class ms extends u {
  static get observedAttributes() {
    return ["label-width", "label-align", "control-align", "gap", "control-max", "inline", "expand-mode", "row-height", "item-gap"];
  }
  connectedCallback() {
    super.connectedCallback(), this._syncVars();
  }
  attributeChangedCallback(t, e, i) {
    e !== i && (this._syncVars(), super.attributeChangedCallback(t, e, i));
  }
  /** 变量写在宿主上：插槽子元素在 light DOM，只有宿主变量才能继承给它们 */
  _syncVars() {
    Object.entries({
      "label-width": "--mfd-form-label-width",
      "label-align": "--mfd-form-label-align",
      "control-align": "--mfd-form-control-align",
      gap: "--mfd-form-gap",
      "control-max": "--mfd-form-control-max",
      "row-height": "--mfd-form-row-height",
      "item-gap": "--mfd-form-item-gap"
    }).forEach(([e, i]) => {
      const s = this.getAttribute(e);
      s ? this.style.setProperty(i, s) : this.style.removeProperty(i);
    });
  }
  html() {
    return `<style>${m}${us}</style>
      <div class="form" part="form"><slot></slot></div>`;
  }
}
f("mfd-form", ms);
const bs = (
  /* css */
  `
  :host { display: block; }
  .row {
    display: grid; grid-template-columns: var(--mfd-form-label-width, 120px) minmax(0, 1fr);
    align-items: center; gap: var(--mfd-form-item-gap, 12px);
    min-height: var(--mfd-form-row-height, 40px);
  }
  /* 标签列 auto：按内容宽度自适应；form 的 label-width="auto" 会下传同名变量 */
  :host([label-width="auto"]) .row { grid-template-columns: max-content minmax(0, 1fr); }
  /* full：只有控件、无标签列时跨满整行（如整行说明、按钮行） */
  :host([full]) .row { grid-template-columns: minmax(0, 1fr); }
  :host([full]) .label { display: none; }
  .label {
    font-size: 14px; color: var(--mfd-text-secondary);
    text-align: var(--mfd-form-label-align, right);
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .control { display: flex; align-items: center; min-width: 0; justify-content: var(--mfd-form-control-align, stretch); gap: var(--mfd-form-item-gap, 12px); }
  .control ::slotted(*) { max-width: var(--mfd-form-control-max, none); }
  /* actions：右操作栏，放一组按钮（安装/卸载等），右对齐且按钮间留间距 */
  .actions { display: inline-flex; align-items: center; gap: 8px; margin-left: auto; flex: none; }
  .actions:empty { display: none; }
  .required .label::before { content: '*'; color: var(--mfd-accent); margin-right: 4px; }
`
);
class gs extends u {
  static get observedAttributes() {
    return ["label", "required", "full"];
  }
  html() {
    const t = this.getAttribute("label") || "", e = this.has("required");
    return `<style>${m}${bs}</style>
      <div class="row ${e ? "required" : ""}" part="row">
        <div class="label" part="label"><slot name="label">${c(t)}</slot></div>
        <div class="control" part="control"><slot></slot><span class="actions" part="actions"><slot name="actions"></slot></span></div>
      </div>`;
  }
}
f("mfd-form-item", gs);
function tt(o, t, e = 0) {
  if (o == null || o === "") return e;
  const i = String(o).trim();
  if (i.endsWith("%")) return Math.max(0, t * parseFloat(i) / 100);
  const s = parseFloat(i);
  return Number.isFinite(s) ? Math.max(0, s) : e;
}
const It = (o, t, e) => Math.min(Math.max(o, t), Math.max(t, e)), vs = (
  /* css */
  `
  :host { display: block; box-sizing: border-box; width: 100%; height: 100%; min-width: 0; min-height: 0; }
  .split { display: flex; width: 100%; height: 100%; min-width: 0; min-height: 0; }
  :host([direction="vertical"]) .split { flex-direction: column; }
`
);
class xs extends u {
  static get observedAttributes() {
    return ["direction", "gutter"];
  }
  html() {
    return `<style>${m}${vs}</style><div class="split" part="split"><slot></slot></div>`;
  }
  get _vertical() {
    return this.getAttribute("direction") === "vertical";
  }
  connectedCallback() {
    super.connectedCallback(), this._ro = new ResizeObserver(() => this._syncPanes()), this._ro.observe(this), requestAnimationFrame(() => this._syncPanes());
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._ro?.disconnect();
  }
  _panes() {
    return Array.from(this.children).filter((t) => t.localName === "mfd-split-pane");
  }
  _syncPanes() {
    const t = this._panes(), e = t[t.length - 1];
    t.forEach((i) => {
      i.setAttribute("data-dir", this._vertical ? "vertical" : "horizontal"), i.toggleAttribute("data-last", i === e);
    });
  }
  bind() {
    this._syncPanes?.();
  }
  sync() {
    this._syncPanes?.();
  }
}
f("mfd-split", xs);
const ys = (
  /* css */
  `
  :host { display: block; position: relative; flex: 0 0 auto; box-sizing: border-box;
          min-width: 0; min-height: 0; overflow: visible; background: var(--mfd-split-pane-bg, transparent);
          transition: flex-basis 180ms var(--mfd-ease-out); }
  /* 拖拽过程中关闭过渡，避免手柄跟手延迟；折叠/收起等程序化改尺寸时保留滑动动画 */
  :host([dragging]) { transition: none; }
  /* 默认（纯布局）：内容区绝对铺满宿主，flex 纵向，slotted 子元素直接作为 flex 项，
     天然填满并随面板尺寸自适应；overflow:hidden 只裁剪不产生多余滚动条。
     需要整块滚动时给面板加 scroll 属性。 */
  .content { position: absolute; inset: 0; display: flex; flex-direction: column;
             min-width: 0; min-height: 0; overflow: hidden; box-sizing: border-box;
             padding: var(--mfd-split-pane-padding, 0); }
  /* scroll 模式：内容整体放入自绘滚动容器（opt-in）。默认纵向滚动、禁止横向滚动条；
     scroll-x 才允许横向（如代码区）。 */
  .scroll-host { position: absolute; inset: 0; overflow: hidden; }
  .scroll { width: 100%; height: 100%; overflow-y: auto; overflow-x: hidden; box-sizing: border-box;
            padding: var(--mfd-split-pane-padding, 0); }
  /* padding 与自绘滚动条 gutter 叠加：右侧/底部额外留滚动条位，避免二者互相覆盖 */
  .scroll.mfd-ab-gutter.mfd-ab-has-v { padding-right: calc(var(--mfd-split-pane-padding, 0px) + var(--mfd-ab-gutter, 10px)); }
  .scroll.mfd-ab-gutter.mfd-ab-has-h { padding-bottom: calc(var(--mfd-split-pane-padding, 0px) + var(--mfd-ab-gutter-h, 10px)); }
  :host([scroll-x]) .scroll { overflow-x: auto; }
  /* align=center：内容在交叉轴（水平方向）自适应宽度并居中；默认 stretch 填满面板 */
  :host([align="center"]) .content, :host([align="center"]) .scroll { align-items: center; }
  :host([align="center"]) .scroll { display: flex; flex-direction: column; }
  /* divider：组件提供的常驻分隔线（水平面板画右缘、垂直面板画下缘），默认不显示，加 divider 开启；
     最后一块面板不画。用 --mfd-split-pane-divider 改颜色。 */
  :host([divider]:not([divider="false"]):not([data-last]))::after {
    content: ''; position: absolute; z-index: 7; pointer-events: none;
    background: var(--mfd-split-pane-divider, var(--mfd-border));
  }
  :host([divider][data-dir="horizontal"]:not([data-last]))::after { top: 0; bottom: 0; right: 0; width: 1px; }
  :host([divider][data-dir="vertical"]:not([data-last]))::after { left: 0; right: 0; bottom: 0; height: 1px; }
  /* 手柄覆盖整条可调轴，沿轴两端各延伸 2px，跨分割线内外各 2px */
  .handle {
    position: absolute; z-index: 8; background: transparent; touch-action: none;
  }
  :host([data-dir="horizontal"]) .handle { top: -2px; bottom: -2px; right: -2px; width: 4px; cursor: col-resize; }
  :host([data-dir="vertical"]) .handle { left: -2px; right: -2px; bottom: -2px; height: 4px; cursor: row-resize; }
  :host([data-last]) .handle, :host([no-resize]:not([no-resize="false"])) .handle { display: none; }
  .handle::after {
    content: ''; position: absolute; inset: 0; background: transparent;
    transition: background-color 120ms;
  }
  .handle:hover::after, :host([dragging]) .handle::after { background: var(--mfd-accent); }
  :host([dragging]) { user-select: none; }
`
);
class ws extends u {
  static get observedAttributes() {
    return ["size", "min", "max", "collapsed", "scrollable", "scroll-x", "no-resize", "padding", "data-dir", "data-last"];
  }
  get _vertical() {
    return this.getAttribute("data-dir") === "vertical";
  }
  _base() {
    const t = this.parentElement;
    return t ? this._vertical ? t.clientHeight : t.clientWidth : 0;
  }
  _sizeFromStyle() {
    const t = this._vertical;
    return this.getBoundingClientRect()[t ? "height" : "width"];
  }
  /** 固定尺寸：flex 用 0 0 Npx，主轴尺寸明确 */
  _applySize(t) {
    this.style.flex = `0 0 ${Math.round(t)}px`;
  }
  /** 程序化设置尺寸（供外部折叠/展开调用），静默回写 size 属性 */
  setSize(t) {
    const e = this._base() || 0, i = tt(this.getAttribute("min"), e, 0), s = tt(this.getAttribute("max"), e, e || 1 / 0), r = It(Math.round(t), i, s);
    return this._applySize(r), this._suppressUpdate = !0, this.setAttribute("size", `${r}px`), this._suppressUpdate = !1, r;
  }
  /** 弹性尺寸：flex:1 1 0 吸收剩余空间 */
  _applyFlexible() {
    this.style.flex = "1 1 0";
  }
  _initSize() {
    if (this._drag) return;
    if (this.hasAttribute("collapsed")) {
      this._applySize(0);
      return;
    }
    const t = this.getAttribute("size");
    t != null ? this._applySize(tt(t, this._base(), 160)) : this._applyFlexible();
  }
  html() {
    const t = this.has("scrollable") ? '<div class="scroll-host"><div class="scroll" part="scroll"><slot></slot></div></div>' : '<div class="content" part="content"><slot></slot></div>';
    return `<style>${m}${ys}</style>${t}
      <div class="handle" part="handle" title="拖动调整 · 双击折叠"></div>`;
  }
  connectedCallback() {
    super.connectedCallback(), this._initSize(), requestAnimationFrame(() => this._initSize());
  }
  sync(t) {
    if (t === "collapsed" && this._initSize(), t === "padding") {
      const e = this.getAttribute("padding");
      this.style.setProperty("--mfd-split-pane-padding", e == null ? "" : /^[\d.]+$/.test(e) ? `${e}px` : e), this._suppressUpdate = !0, queueMicrotask(() => {
        this._suppressUpdate = !1;
      });
    }
  }
  update() {
    this._suppressUpdate || !this._connected || super.update();
  }
  bind() {
    this._autoScrollbar?.detach(), this._autoScrollbar = null;
    const t = this.$(".scroll");
    t && (this._autoScrollbar = T(t, this.$(".scroll-host"), {
      vertical: !0,
      horizontal: this.has("scroll-x"),
      gutter: !0,
      persist: { vertical: !0 }
    }));
    const e = this.$(".handle");
    e && (e.onpointerdown = (i) => this._onDragStart(i, e), e.ondblclick = () => this.toggleAttribute("collapsed", !this.has("collapsed")));
  }
  _onDragStart(t, e) {
    if (this.has("collapsed") || this.has("no-resize")) return;
    t.preventDefault(), e.setPointerCapture(t.pointerId), this.toggleAttribute("dragging", !0);
    const i = this._vertical, s = i ? t.clientY : t.clientX, r = this._sizeFromStyle(), a = this._base(), n = tt(this.getAttribute("min"), a, 40), l = tt(this.getAttribute("max"), a, a || 1 / 0);
    let h = Math.round(r);
    const d = (w) => {
      const g = i ? w.clientY : w.clientX, x = It(r + (g - s), n, l);
      h = Math.round(x), this._applySize(h), this.emit("resize", { size: h });
    }, p = () => {
      e.removeEventListener("pointermove", d), e.removeEventListener("pointerup", p), e.removeEventListener("pointercancel", p), this.removeAttribute("dragging"), this.getAttribute("size") !== `${h}px` && (this._suppressUpdate = !0, this.setAttribute("size", `${h}px`), this._suppressUpdate = !1);
    };
    e.addEventListener("pointermove", d), e.addEventListener("pointerup", p), e.addEventListener("pointercancel", p);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._autoScrollbar?.detach(), this._autoScrollbar = null;
  }
}
f("mfd-split-pane", ws);
const ks = (
  /* css */
  `
  :host { display: flex; flex-direction: column; box-sizing: border-box; min-width: 0; min-height: 0;
          background: var(--mfd-panel-bg, var(--mfd-surface)); border: 1px solid var(--mfd-border);
          border-radius: var(--mfd-radius-lg, 8px); overflow: hidden; }
  :host([borderless]) { border-color: transparent; border-radius: 0; background: transparent; }
  .head { flex: none; display: flex; align-items: center; gap: 8px; min-height: 36px; padding: 0 12px;
          border-bottom: 1px solid var(--mfd-border-subtle); font-size: 13px; font-weight: 600;
          cursor: default; user-select: none; }
  :host([collapsible]) .head { cursor: pointer; }
  :host([collapsed]) .head { border-bottom-color: transparent; }
  .head .title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .chev { display: inline-flex; transition: transform 150ms var(--mfd-ease-fast); }
  :host([collapsed]) .chev { transform: rotate(-90deg); }
  :host([borderless]) .head { border-bottom-color: transparent; }
  .body { flex: 1; min-height: 0; display: flex; flex-direction: column; overflow: hidden; }
  :host([collapsed]) .body { display: none; }
  .scroll-host { position: relative; flex: 1; min-height: 0; overflow: hidden; }
  .scroll { width: 100%; height: 100%; overflow: auto; box-sizing: border-box; }
`
);
class $s extends u {
  static get observedAttributes() {
    return ["title", "collapsible", "collapsed", "borderless", "no-scroll"];
  }
  html() {
    const t = c(this.getAttribute("title") || ""), e = this.has("collapsible") ? `<span class="chev">${v("chevronDown", 14)}</span>` : "", i = this.has("no-scroll") ? "<slot></slot>" : '<div class="scroll-host"><div class="scroll" part="scroll"><slot></slot></div></div>';
    return `<style>${m}${ks}</style>
      <div class="head" part="head">
        <span class="title">${t}<slot name="title"></slot></span>
        <slot name="actions"></slot>${e}
      </div>
      <div class="body" part="body">${i}</div>`;
  }
  bind() {
    this._autoScrollbar?.detach(), this._autoScrollbar = null;
    const t = this.$(".scroll");
    if (t && (this._autoScrollbar = T(t, this.$(".scroll-host"), { vertical: !0, horizontal: !0, gutter: !0 })), this.has("collapsible")) {
      const e = this.$(".head");
      e && (e.onclick = () => this.toggleAttribute("collapsed", !this.has("collapsed")));
    }
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._autoScrollbar?.detach(), this._autoScrollbar = null;
  }
}
f("mfd-panel", $s);
const _s = (o) => !!o && (/^(https?:|data:|blob:|\/|\.\.?\/)/.test(o) || /\.(png|jpe?g|gif|svg|webp|avif|ico)$/i.test(o));
function ue(o, t, e = 24) {
  const i = e;
  return _s(o) ? `<span class="app-tile" style="width:${i}px;height:${i}px;background-image:url('${c(encodeURI(o))}')"></span>` : `<span class="app-tile" style="width:${i}px;height:${i}px;--tile-color:${c(t || "var(--mfd-accent)")}">${v(o || "apps", Math.round(i * 0.58))}</span>`;
}
const me = (
  /* css */
  `
  .app-tile {
    display: inline-grid; place-items: center; flex: none; box-sizing: border-box;
    border-radius: 26%; color: #fff; background-color: var(--tile-color, var(--mfd-accent));
    background-size: cover; background-position: center; background-repeat: no-repeat;
    box-shadow: inset 0 0 0 1px rgba(255,255,255,0.14);
  }
  .app-tile svg { display: block; }
`
), As = (
  /* css */
  `
  :host {
    /* 允许窗口向左/右/下超出桌面边界（不被裁剪），以便大窗口在小桌面仍可完整显示、
       且窗口被拖到边界外时仍可见可点；仅顶部由几何 clamp 约束 */
    position: relative; display: block; overflow: visible; isolation: isolate;
    min-width: 0; min-height: 280px; padding: 0;
    background: var(--mfd-desktop-bg, #0b3b5c);
    border-radius: var(--mfd-desktop-radius, 0);
    --mfd-desktop-taskbar-h: 0px;
  }
  .wallpaper {
    position: absolute; inset: 0; z-index: 0;
    background-color: #0b3b5c; background-position: center; background-size: cover; background-repeat: no-repeat;
  }
  .veil { position: absolute; inset: 0; z-index: 1; pointer-events: none; background: var(--mfd-desktop-veil); }
  .icons {
    position: absolute; inset: 0 0 var(--mfd-desktop-taskbar-h) 0; z-index: 2;
    padding: 10px 8px; overflow: hidden; box-sizing: border-box;
    display: grid; grid-auto-flow: column;
    grid-template-rows: repeat(auto-fill, 92px);
    grid-auto-columns: 88px; gap: 2px;
    align-content: start; align-items: start; justify-content: start;
  }
  :host([compact]) .icons { grid-template-rows: repeat(auto-fill, 78px); grid-auto-columns: 74px; padding: 8px; }
  .windows {
    position: absolute; inset: 0 0 var(--mfd-desktop-taskbar-h) 0; z-index: 3;
    pointer-events: none;
  }
  ::slotted(*) { pointer-events: auto; }
  .taskbar { position: absolute; left: 0; right: 0; bottom: 0; z-index: 4; }
`
);
class zs extends u {
  constructor() {
    super();
    N(this, "_onResize", () => this._syncMetrics());
    this._windows = /* @__PURE__ */ new Set(), this._z = 20, this._spawn = 0, this._active = null, this._taskbarH = 0;
  }
  static get observedAttributes() {
    return ["wallpaper", "veil", "taskbar-height"];
  }
  html() {
    const e = this.getAttribute("wallpaper"), i = this.getAttribute("veil") !== "none";
    return `<style>${m}${As}</style>
      <div class="wallpaper" part="wallpaper"${e ? ` style="background-image:url('${c(encodeURI(e))}')"` : ""}></div>
      ${i ? '<div class="veil" part="veil"></div>' : ""}
      <div class="icons" part="icons"><slot name="icons"></slot></div>
      <div class="windows" part="windows"><slot></slot></div>
      <div class="taskbar" part="taskbar"><slot name="taskbar"></slot></div>`;
  }
  connectedCallback() {
    super.connectedCallback(), this._surface = this.$(".icons"), this._surface?.addEventListener("pointerdown", (e) => {
      e.target === this._surface && this.clearSelection();
    }), typeof ResizeObserver < "u" && (this._ro = new ResizeObserver(() => this._syncMetrics()), this._ro.observe(this)), this._mo = new MutationObserver(() => this._syncMetrics()), this._mo.observe(this, { childList: !0 }), requestAnimationFrame(() => this._syncMetrics()), window.addEventListener("resize", this._onResize);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._ro?.disconnect(), this._mo?.disconnect(), window.removeEventListener("resize", this._onResize);
  }
  /** 图标层背景点击时取消图标选中 */
  clearSelection() {
    this.querySelectorAll("mfd-desktop-icon[selected]").forEach((e) => e.removeAttribute("selected")), this.emit("mfd-select", { item: null });
  }
  /* --------------------------------------------------------------- 窗口注册 */
  registerWindow(e) {
    !e || this._windows.has(e) || (e._index = this._spawn++, this._windows.add(e), this._emitChange("add", e), this.focusWindow(e));
  }
  unregisterWindow(e) {
    this._windows.delete(e) && (this._active === e && (this._active = null), this._emitChange("remove", e), this._activateTop());
  }
  get windows() {
    return [...this._windows];
  }
  getWindow(e) {
    return e == null ? null : this.windows.find((i) => i.getAttribute("name") === e || i.id === e) || null;
  }
  openWindow(e) {
    const i = this.getWindow(e);
    return i ? (i.open(), i) : null;
  }
  /**
   * 新开窗口的位置：与 Windows 的默认行为一致——
   * 当前没有可见窗口时居中；否则从最上层窗口向右下角层叠，超出边界后回到左上角重新排。
   */
  nextOpenRect(e) {
    const i = this.windowBounds, s = e?._rect || {}, r = e?._minSize?.() || { minW: 200, minH: 140 }, a = Math.max(r.minW, s.w || 620), n = Math.max(r.minH, s.h || 440);
    if (a > i.width || n > i.height) return { x: 0, y: 0, w: a, h: n };
    const l = this.windows.filter((p) => p !== e && !p.hasAttribute("hidden") && !p.hasAttribute("minimized")).sort((p, w) => (Number(w.style.zIndex) || 0) - (Number(p.style.zIndex) || 0));
    let h, d;
    if (!l.length)
      h = (i.width - a) / 2, d = (i.height - n) / 2;
    else {
      const p = l[0]._rect || {}, w = 28;
      if (h = (p.x || 0) + w, d = (p.y || 0) + w, h + a > i.width || d + n > i.height) {
        const g = 14 + l.length % 3 * 12;
        h = g, d = g;
      }
    }
    return {
      x: z(Math.round(h), 0, Math.max(0, i.width - a)),
      y: z(Math.round(d), 0, Math.max(0, i.height - n)),
      w: a,
      h: n
    };
  }
  focusWindow(e) {
    !e || e.hasAttribute("hidden") || e.hasAttribute("minimized") || (this._windows.forEach((i) => {
      const s = i === e;
      i.toggleAttribute("active", s), i._syncChrome?.();
    }), e.style.zIndex = String(++this._z), this._active = e, this._emitChange("focus", e));
  }
  /** 当前窗口最小化 / 关闭后，把焦点交给最上层的剩余窗口 */
  _activateTop(e) {
    const s = this.windows.filter((r) => r !== e && !r.hasAttribute("hidden") && !r.hasAttribute("minimized")).sort((r, a) => (Number(a.style.zIndex) || 0) - (Number(r.style.zIndex) || 0))[0] || null;
    this._windows.forEach((r) => {
      const a = r === s;
      r.toggleAttribute("active", a), r._syncChrome?.();
    }), this._active = s, this._emitChange("focus", s);
  }
  _emitChange(e, i) {
    this.emit("mfd-desktop-change", { type: e, window: i, windows: this.windows });
  }
  /* ------------------------------------------------------------------ 尺寸 */
  get windowBounds() {
    const i = this.$(".windows")?.getBoundingClientRect();
    if (i && i.width > 8 && i.height > 8) return { left: i.left, top: i.top, width: i.width, height: i.height };
    const s = this.getBoundingClientRect();
    return {
      left: s.left,
      top: s.top,
      width: s.width || 800,
      height: Math.max(160, (s.height || 600) - this._taskbarH)
    };
  }
  _syncMetrics() {
    const e = this.querySelector("mfd-taskbar"), i = e ? e.getBoundingClientRect().height : 0, s = this.getNum("taskbar-height", e ? 48 : 0), r = Math.round(i || s || 0);
    r !== this._taskbarH && (this._taskbarH = r, this.style.setProperty("--mfd-desktop-taskbar-h", `${r}px`));
    const a = this.clientWidth > 0 && this.clientWidth < 760;
    a !== this.hasAttribute("compact") && this.toggleAttribute("compact", a), this._windows.forEach((n) => n._clampToBounds?.());
  }
}
f("mfd-desktop", zs);
const Ms = (
  /* css */
  `
  :host { display: block; width: 100%; height: 100%; }
  .icon {
    display: flex; flex-direction: column; align-items: center; gap: 4px;
    width: 100%; height: 100%; padding: 6px 4px 4px; box-sizing: border-box;
    border: 1px solid transparent; border-radius: 4px; cursor: default;
    outline: none; -webkit-user-select: none; user-select: none;
    transition: background-color 120ms var(--mfd-ease-fast), border-color 120ms var(--mfd-ease-fast);
  }
  .icon:hover { background: rgba(255,255,255,0.13); }
  .icon:focus-visible { background: rgba(255,255,255,0.16); border-color: rgba(255,255,255,0.55); }
  :host([selected]) .icon { background: rgba(255,255,255,0.22); border-color: rgba(255,255,255,0.42); }
  .tile-wrap { flex: none; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.28)); }
  .label {
    flex: none; /* 不参与 flex 收缩，保证两行完整高度（否则被压到 1.5 行，省略号被裁） */
    max-width: 100%; font-size: 12px; line-height: 1.3; text-align: center;
    color: var(--mfd-desktop-label); word-break: break-word;
    text-shadow: 0 1px 2px rgba(0,0,0,0.75), 0 0 8px rgba(0,0,0,0.45);
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  }
  :host([compact]) .label { font-size: 11px; }
`
);
class Ss extends u {
  static get observedAttributes() {
    return ["icon", "label", "icon-color", "size", "selected", "for"];
  }
  html() {
    const t = this.getNum("size", 44);
    return `<style>${m}${Ms}${me}</style>
      <div class="icon" part="icon" role="button" tabindex="0" aria-label="${c(this.getAttribute("label") || "")}">
        <span class="tile-wrap">${ue(this.getAttribute("icon"), this.getAttribute("icon-color"), t)}</span>
        <span class="label">${c(this.getAttribute("label") || "")}</span>
      </div>`;
  }
  bind() {
    const t = this.$(".icon");
    t && (t.addEventListener("click", () => this.select()), t.addEventListener("dblclick", () => this.open()), t.addEventListener("keydown", (e) => {
      (e.key === "Enter" || e.key === " ") && (e.preventDefault(), this.open());
    }));
  }
  select() {
    const t = this.closest("mfd-desktop");
    t && t.querySelectorAll("mfd-desktop-icon").forEach((e) => {
      e !== this && e.removeAttribute("selected");
    }), this.setAttribute("selected", ""), this.emit("select", { for: this.getAttribute("for") });
  }
  open() {
    const t = this.getAttribute("for"), e = this.closest("mfd-desktop");
    e && t && e.openWindow(t), this.emit("open", { for: t });
  }
}
f("mfd-desktop-icon", Ss);
const Es = (
  /* css */
  `
  :host { position: absolute; display: block; z-index: 20; min-width: 0; }
  :host([animating]) {
    transition: left 190ms var(--mfd-ease-out), top 190ms var(--mfd-ease-out),
                width 190ms var(--mfd-ease-out), height 190ms var(--mfd-ease-out);
  }
  .win {
    position: absolute; inset: 0; display: flex; flex-direction: column;
    box-sizing: border-box; overflow: hidden;
    background: var(--mfd-window-bg, var(--mfd-dialog-bg));
    border: 1px solid var(--mfd-window-border);
    border-radius: 0;
    box-shadow: var(--mfd-window-shadow);
    transition: opacity 150ms var(--mfd-ease-fast), transform 150ms var(--mfd-ease-fast),
                box-shadow 200ms var(--mfd-ease-fast), visibility 0s linear 0s;
  }
  :host([mica]) .win { background: var(--mfd-window-mica); }
  /* 注意：backdrop-filter 会让元素成为 fixed 子元素的包含块，并配合 overflow:hidden 裁掉浮层。
     所以 Mica 单独用一层兄弟节点实现，不挂在 .win 上，保证窗口内下拉/取色器等浮层正常。 */
  :host([mica]) .mica {
    position: absolute; inset: 0; z-index: -1; pointer-events: none;
    -webkit-backdrop-filter: blur(40px) saturate(1.6);
    backdrop-filter: blur(40px) saturate(1.6);
  }
  /* 默认 Win10 直角；rounded 可选 Win11 圆角 */
  :host([rounded]) .win { border-radius: 8px; }
  :host([active]) .win { box-shadow: var(--mfd-window-shadow-active); }
  /* 最大化时永远铺满，不留圆角 */
  :host([maximized]) .win { border-radius: 0; border-color: transparent; }
  :host([dragging]) .win, :host([resizing]) .win { transition: none; }
  .win.animating {
    transition: box-shadow 200ms var(--mfd-ease-fast);
  }
  :host([opening]) .win { animation: mfd-win-in 200ms var(--mfd-ease-out); }
  :host([closing]) .win { animation: mfd-win-out 150ms ease-in forwards; pointer-events: none; }
  :host([minimized]) .win {
    opacity: 0; transform: scale(0.92) translateY(40px); pointer-events: none;
    visibility: hidden;
    transition: opacity 140ms var(--mfd-ease-fast), transform 200ms var(--mfd-ease-soft), visibility 0s linear 200ms;
  }
  @keyframes mfd-win-in { from { opacity: 0; transform: scale(0.96) translateY(10px); } }
  @keyframes mfd-win-out { to { opacity: 0; transform: scale(0.97) translateY(6px); } }
  .body {
    flex: 1 1 auto; min-height: 0; min-width: 0; position: relative;
    display: flex; flex-direction: column; overflow: hidden;
  }
  ::slotted(*) { min-width: 0; min-height: 0; }
  /* 8 向缩放手柄：贴边内嵌，避免超出桌面被裁掉 */
  .rz { position: absolute; z-index: 6; -webkit-app-region: no-drag; }
  :host([maximized]) .rz { display: none; }
  .rz-n { top: 0; left: 8px; right: 8px; height: 5px; cursor: ns-resize; }
  .rz-s { bottom: 0; left: 8px; right: 8px; height: 5px; cursor: ns-resize; }
  .rz-w { left: 0; top: 8px; bottom: 8px; width: 5px; cursor: ew-resize; }
  .rz-e { right: 0; top: 8px; bottom: 8px; width: 5px; cursor: ew-resize; }
  .rz-nw { top: 0; left: 0; width: 12px; height: 12px; cursor: nwse-resize; }
  .rz-ne { top: 0; right: 0; width: 12px; height: 12px; cursor: nesw-resize; }
  .rz-sw { bottom: 0; left: 0; width: 12px; height: 12px; cursor: nesw-resize; }
  .rz-se { bottom: 0; right: 0; width: 12px; height: 12px; cursor: nwse-resize; }
  @media (prefers-reduced-motion: reduce) {
    :host([animating]) { transition: none; }
    .win { transition: none; animation: none !important; }
  }
`
), Ls = ["n", "s", "e", "w", "ne", "nw", "se", "sw"], Ht = ["x", "y", "width", "height", "min-width", "min-height"], Cs = ["active", "maximized", "minimized", "dragging", "resizing", "opening", "closing"];
let Rs = 20;
class Ts extends u {
  constructor() {
    super();
    /* ---------------------------------------------------------------- 拖动 */
    N(this, "_onDragStart", (e) => {
      if (!this.movable) return;
      const i = e.detail || {};
      if (i.button != null && i.button !== 0) return;
      e.stopPropagation?.();
      const s = this._bounds();
      if (this.maximized) {
        const r = i.clientX - s.left;
        this.restore({ silent: !0, animate: !1 }), this._rect.x = z(r - this._rect.w / 2, 0, Math.max(0, s.width - this._rect.w)), this._rect.y = 0, this._applyRect();
      }
      this._drag = { sx: i.clientX, sy: i.clientY, x: this._rect.x, y: this._rect.y }, this.setAttribute("dragging", ""), document.documentElement.style.userSelect = "none", document.addEventListener("pointermove", this._onDragMove), document.addEventListener("pointerup", this._onDragEnd), document.addEventListener("pointercancel", this._onDragEnd);
    });
    N(this, "_onDragMove", (e) => {
      if (!this._drag) return;
      const i = this._bounds();
      this._rect.x = this._drag.x + (e.clientX - this._drag.sx), this._rect.y = this._drag.y + (e.clientY - this._drag.sy), this._clampXY(this._rect, i), this._applyRect();
    });
    N(this, "_onDragEnd", () => {
      this._drag && (this._endDrag(), this._userAdjusted = !0, this._reflectGeometry(), this.emit("move", { x: this._rect.x, y: this._rect.y }));
    });
    N(this, "_onResizeMove", (e) => {
      const i = this._rz;
      if (!i) return;
      const { dir: s, rect: r } = i, a = e.clientX - i.sx, n = e.clientY - i.sy, l = this._bounds(), { minW: h, minH: d } = this._minSize();
      let { x: p, y: w, w: g, h: x } = r;
      s.includes("e") && (g = Math.max(h, r.w + a)), s.includes("s") && (x = Math.max(d, r.h + n)), s.includes("w") && (g = Math.max(h, r.w - a), p = r.x + r.w - g), s.includes("n") && (x = z(r.h - n, d, r.y + r.h), w = r.y + r.h - x), this._rect = { x: p, y: Math.max(0, w), w: g, h: x }, this._clampXY(this._rect, l), this._applyRect();
    });
    N(this, "_onResizeEnd", () => {
      this._rz && (this._endResize(), this._userAdjusted = !0, this._reflectGeometry(), this.emit("resize", { width: this._rect.w, height: this._rect.h }));
    });
    this._rect = null, this._restoreRect = null, this._geoReady = !1;
  }
  static get observedAttributes() {
    return [
      "name",
      "title",
      "icon",
      "icon-color",
      "controls",
      "mica",
      "rounded",
      "resizable",
      "movable",
      "active",
      "maximized",
      "minimized",
      "no-titlebar",
      "reset-on-close",
      ...Ht
    ];
  }
  html() {
    const e = this.hasAttribute("no-titlebar"), i = this.getAttribute("controls") || "min,max,close", s = e ? "" : `<slot name="titlebar">${this._titlebarMarkup(i)}</slot>`, r = this.getAttribute("resizable") === "false" ? "" : Ls.map((a) => `<span class="rz rz-${a}" data-dir="${a}"></span>`).join("");
    return `<style>${m}${Es}</style>
      <div class="win" part="window">
        ${this.has("mica") ? '<div class="mica" aria-hidden="true"></div>' : ""}
        ${s}
        <div class="body" part="body"><slot></slot></div>
        ${r}
      </div>`;
  }
  _titlebarMarkup(e) {
    const i = [`controls="${c(e)}"`, "flush"];
    return this.getAttribute("title") && i.push(`title="${c(this.getAttribute("title"))}"`), this.getAttribute("icon") && i.push(`icon="${c(this.getAttribute("icon"))}"`), this.getAttribute("icon-color") && i.push(`icon-color="${c(this.getAttribute("icon-color"))}"`), this.hasAttribute("maximized") && i.push("maximized"), this.hasAttribute("active") || i.push("inactive"), `<mfd-title-bar ${i.join(" ")}></mfd-title-bar>`;
  }
  connectedCallback() {
    super.connectedCallback(), this._wire(), this.desktop?.registerWindow(this), this._initGeometry(), this.desktop || this.activate();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._endDrag(), this._endResize(), this.desktop?.unregisterWindow(this);
  }
  attributeChangedCallback(e, i, s) {
    if (i !== s) {
      if (Ht.includes(e)) {
        !this._reflecting && this._geoReady && this._rect && this._applyRectFromAttrs();
        return;
      }
      if (Cs.includes(e)) {
        this._syncChrome();
        return;
      }
      super.attributeChangedCallback(e, i, s);
    }
  }
  get desktop() {
    return this.closest("mfd-desktop");
  }
  get maximized() {
    return this.hasAttribute("maximized");
  }
  get minimized() {
    return this.hasAttribute("minimized");
  }
  get active() {
    return this.hasAttribute("active");
  }
  get movable() {
    return this.getAttribute("movable") !== "false";
  }
  /** 兜底标题栏（未提供 slot="titlebar" 时）或用户自定义标题栏 */
  get titleBar() {
    return this.querySelector("mfd-title-bar") || this.shadowRoot.querySelector("mfd-title-bar");
  }
  bind() {
    this._bindHandles(), this._syncChrome(), this._rect && this._applyRect();
  }
  _bindHandles() {
    this.$$(".rz").forEach((e) => {
      e.__mfdBound || (e.__mfdBound = !0, e.addEventListener("pointerdown", (i) => {
        i.button === 0 && (i.preventDefault(), i.stopPropagation(), this._startResize(i, e.dataset.dir));
      }));
    });
  }
  _wire() {
    this._wired || (this._wired = !0, this.addEventListener("pointerdown", () => this.activate(), !0), this.addEventListener("mfd-titlebar-dragstart", this._onDragStart), this.addEventListener("window-dblclick", (e) => {
      e.stopPropagation(), this.toggleMaximize();
    }), this.addEventListener("window-min", () => this.minimize()), this.addEventListener("window-max", (e) => {
      (e.detail && typeof e.detail.maximized == "boolean" ? e.detail.maximized : !this.maximized) ? this.maximize() : this.restore();
    }), this.addEventListener("window-close", () => this.close()), this.addEventListener("window-help", () => this.emit("help", {})));
  }
  /* ---------------------------------------------------------------- 几何 */
  /** 读取尺寸属性：支持 px 数字，也支持相对窗口区的百分比（缩放适配） */
  _measure(e, i, s) {
    const r = this.getAttribute(e);
    if (r == null) return i;
    const a = parseFloat(r);
    return Number.isFinite(a) ? String(r).trim().endsWith("%") ? a / 100 * s : a : i;
  }
  /** 窗口最小尺寸：默认 360×240，可用 min-width / min-height 覆盖；防止缩过小导致内部 UI 变形 */
  _minSize() {
    return {
      minW: Math.max(200, this.getNum("min-width", 360)),
      minH: Math.max(140, this.getNum("min-height", 240))
    };
  }
  _initGeometry() {
    if (this._geoReady) return;
    const e = this._bounds(), { minW: i, minH: s } = this._minSize(), r = Math.max(i, this._measure("width", 620, e.width)), a = Math.max(s, this._measure("height", 440, e.height));
    if (e.width < 40) {
      this._rect = { x: 16, y: 16, w: r, h: a }, this._applyRect(), requestAnimationFrame(() => this._initGeometry());
      return;
    }
    const n = this._index || 0, l = this.getAttribute("open-position") || "center", h = this.hasAttribute("x"), d = this.hasAttribute("y"), p = this._centerPos(e, r, a);
    let w = h ? this._measure("x", 0, e.width) : l === "center" ? p.x : 40 + n * 30, g = d ? this._measure("y", 0, e.height) : l === "center" ? p.y : 32 + n * 26;
    this._pctSpec = {
      x: this.getAttribute("x"),
      y: this.getAttribute("y"),
      width: this.getAttribute("width"),
      height: this.getAttribute("height")
    }, this._rect = { x: w, y: g, w: r, h: a }, this._clampXY(this._rect, e), this._geoReady = !0, this._applyRect();
  }
  /** 按声明规格相对当前窗口区重新计算几何（百分比按窗口区缩放，px 保持既定尺寸不缩小） */
  _layoutFromSpec(e) {
    const i = this._pctSpec;
    if (!i || i.x == null && i.y == null && i.width == null && i.height == null) return !1;
    const { minW: s, minH: r } = this._minSize(), a = Math.max(s, this._measure("width", this._rect.w, e.width)), n = Math.max(r, this._measure("height", this._rect.h, e.height));
    let l = this._measure("x", this._rect.x, e.width), h = this._measure("y", this._rect.y, e.height);
    const d = this.getAttribute("open-position") || "center", p = this._centerPos(e, a, n);
    return i.x == null && d === "center" && (l = p.x), i.y == null && d === "center" && (h = p.y), this._rect = { x: l, y: h, w: a, h: n }, this._clampXY(this._rect, e), !0;
  }
  _bounds() {
    const e = this.desktop;
    if (e) return e.windowBounds;
    const s = this.parentElement?.getBoundingClientRect();
    return { left: s?.left || 0, top: s?.top || 0, width: s?.width || 800, height: s?.height || 600 };
  }
  _applyRect(e = !1) {
    this._rect && (e && (this.setAttribute("animating", ""), clearTimeout(this._animTimer), this._animTimer = setTimeout(() => this.removeAttribute("animating"), 240)), this.style.left = `${Math.round(this._rect.x)}px`, this.style.top = `${Math.round(this._rect.y)}px`, this.style.width = `${Math.round(this._rect.w)}px`, this.style.height = `${Math.round(this._rect.h)}px`);
  }
  _applyRectFromAttrs() {
    const e = this._rect;
    if (!e) return;
    const i = this._bounds();
    this.hasAttribute("x") && (e.x = this._measure("x", e.x, i.width)), this.hasAttribute("y") && (e.y = this._measure("y", e.y, i.height)), this.hasAttribute("width") && (e.w = this._measure("width", e.w, i.width)), this.hasAttribute("height") && (e.h = this._measure("height", e.h, i.height)), this._clampRect(), this._applyRect();
  }
  /**
   * 几何收敛：尺寸不小于 minSize；位置上只有顶部不允许越界，
   * 左/右/下均允许窗口超出桌面（各方向保留一小块可抓取区以便还能选中/拖回）。
   */
  _clampXY(e, i) {
    const s = Math.min(e.w, 100), r = Math.min(e.h, 48), a = s - e.w, n = Math.max(a, i.width - s);
    e.x = z(e.x, a, n), e.y = z(e.y, 0, Math.max(0, i.height - r));
  }
  /** 居中落点：窗口超出桌面尺寸时一律回桌面左上角 (0,0)，保证标题栏可见可拖 */
  _centerPos(e, i, s) {
    return i > e.width || s > e.height ? { x: 0, y: 0 } : { x: (e.width - i) / 2, y: (e.height - s) / 2 };
  }
  _clampRect() {
    const e = this._bounds(), i = this._rect, { minW: s, minH: r } = this._minSize();
    i.w = Math.max(s, i.w), i.h = Math.max(r, i.h), this._clampXY(i, e);
  }
  /** 桌面尺寸变化时由 mfd-desktop 调用 */
  _clampToBounds() {
    if (!this._geoReady || !this._rect) {
      this._initGeometry();
      return;
    }
    if (this.maximized) {
      this._fillBounds(!1);
      return;
    }
    if (!this._userAdjusted && this._layoutFromSpec(this._bounds())) {
      this._applyRect();
      return;
    }
    this._clampRect(), this._applyRect();
  }
  _fillBounds(e = !0) {
    const i = this._bounds();
    this._rect = { x: 0, y: 0, w: i.width, h: i.height }, this._applyRect(e);
  }
  _reflectGeometry() {
    if (!this._rect) return;
    const e = { ...this._rect };
    this._reflecting = !0, this.setAttribute("x", String(Math.round(e.x))), this.setAttribute("y", String(Math.round(e.y))), this.setAttribute("width", String(Math.round(e.w))), this.setAttribute("height", String(Math.round(e.h))), this._reflecting = !1;
  }
  _endDrag() {
    this._drag = null, document.documentElement.style.userSelect = "", document.removeEventListener("pointermove", this._onDragMove), document.removeEventListener("pointerup", this._onDragEnd), document.removeEventListener("pointercancel", this._onDragEnd), this.removeAttribute("dragging");
  }
  /* ---------------------------------------------------------------- 缩放 */
  _startResize(e, i) {
    !i || !this._rect || (this._rz = { dir: i, sx: e.clientX, sy: e.clientY, rect: { ...this._rect } }, this.setAttribute("resizing", ""), document.documentElement.style.userSelect = "none", document.addEventListener("pointermove", this._onResizeMove), document.addEventListener("pointerup", this._onResizeEnd), document.addEventListener("pointercancel", this._onResizeEnd));
  }
  _endResize() {
    this._rz = null, document.documentElement.style.userSelect = "", document.removeEventListener("pointermove", this._onResizeMove), document.removeEventListener("pointerup", this._onResizeEnd), document.removeEventListener("pointercancel", this._onResizeEnd), this.removeAttribute("resizing");
  }
  /* -------------------------------------------------------------- 窗口状态 */
  activate() {
    if (!(this.hasAttribute("hidden") || this.minimized)) {
      if (this.desktop) return this.desktop.focusWindow(this);
      this.setAttribute("active", ""), this.style.zIndex = String(++Rs), this._syncChrome();
    }
  }
  /** 新开窗口时按 open-position 决定落点（默认 center，避免左上角层叠挡住桌面图标） */
  _applyOpenPosition() {
    const e = this.getAttribute("open-position") || "center";
    if (e === "keep") return;
    const i = this._bounds(), { minW: s, minH: r } = this._minSize(), a = this._rect || {}, n = Math.max(s, a.w || 620), l = Math.max(r, a.h || 440), h = this._centerPos(i, n, l);
    let d, p;
    if (e === "center")
      d = h.x, p = h.y;
    else {
      const w = this.desktop?.nextOpenRect(this);
      d = w ? w.x : h.x, p = w ? w.y : h.y;
    }
    this._rect = { x: Math.round(d), y: Math.round(p), w: n, h: l }, this._clampXY(this._rect, i), this._userAdjusted = !0, this._applyRect();
  }
  open() {
    const e = this.hasAttribute("hidden"), i = this.hasAttribute("minimized");
    clearTimeout(this._closeTimer), this.removeAttribute("hidden"), this.removeAttribute("minimized"), this.removeAttribute("closing"), e && !i && this._applyOpenPosition(), (e || i) && (this.setAttribute("opening", ""), clearTimeout(this._openTimer), this._openTimer = setTimeout(() => this.removeAttribute("opening"), 220)), this.activate(), this._syncChrome(), e && this.desktop?._emitChange("open", this), this.emit("open", {});
  }
  close() {
    this.hasAttribute("hidden") || (this.setAttribute("closing", ""), clearTimeout(this._closeTimer), this._closeTimer = setTimeout(() => {
      this.setAttribute("hidden", ""), this.removeAttribute("closing"), this.desktop?._emitChange("close", this), this.desktop?._activateTop(this), this.has("reset-on-close") && this.emit("mfd-reset", { name: this.getAttribute("name") });
    }, 150), this.emit("close", {}));
  }
  minimize() {
    this.hasAttribute("hidden") || this.hasAttribute("minimized") || (this.setAttribute("minimized", ""), this.desktop?._emitChange("minimize", this), this.desktop?._activateTop(this), this.emit("minimize", {}));
  }
  maximize() {
    this.maximized || (this._restoreRect = { ...this._rect }, this.setAttribute("maximized", ""), this._fillBounds(!0), this._syncChrome(), this.desktop?._emitChange("maximize", this), this.emit("maximize", {}));
  }
  restore(e = {}) {
    this.maximized && (this.removeAttribute("maximized"), this._restoreRect && (this._rect = { ...this._restoreRect }, this._clampRect(), this._applyRect(e.animate !== !1)), this._syncChrome(), e.silent || (this.desktop?._emitChange("restore", this), this.emit("restore", {})));
  }
  toggleMaximize() {
    this.maximized ? this.restore() : this.maximize();
  }
  /**
   * 重置窗口：退出最大化/最小化，把位置移回桌面左上角、尺寸回到声明的初始规格，
   * 避免窗口被拖到桌面外（右/下越界后只露一小块）而无法选中。
   * 任务栏右键菜单的「重置」调用它。
   */
  reset() {
    this.removeAttribute("maximized"), this.removeAttribute("minimized"), this._restoreRect = null;
    const e = this._bounds(), { minW: i, minH: s } = this._minSize(), r = Math.max(i, this._measure("width", this._rect?.w || 620, e.width)), a = Math.max(s, this._measure("height", this._rect?.h || 440, e.height));
    this._rect = { x: 16, y: 16, w: r, h: a }, this._pctSpec = null, this._userAdjusted = !0, this._applyRect(!0), this.hasAttribute("hidden") && this.open(), this.activate(), this._syncChrome(), this.desktop?._emitChange("reset", this), this.emit("reset", { x: this._rect.x, y: this._rect.y, w: r, h: a });
  }
  /** 任务栏点击：显示 / 最小化 / 置前 */
  toggle() {
    if (this.hasAttribute("hidden") || this.minimized) return this.open();
    if (this.hasAttribute("active")) return this.minimize();
    this.activate();
  }
  _syncChrome() {
    const e = this.titleBar;
    e && (this.hasAttribute("active") ? e.removeAttribute("inactive") : e.setAttribute("inactive", ""), this.maximized ? e.setAttribute("maximized", "") : e.removeAttribute("maximized"));
  }
}
f("mfd-window", Ts);
const Ps = (
  /* css */
  `
  :host {
    display: block; position: relative; height: 48px; box-sizing: border-box;
    background: var(--mfd-taskbar-bg);
    border-top: 1px solid var(--mfd-taskbar-border);
    -webkit-backdrop-filter: blur(30px) saturate(1.6);
    backdrop-filter: blur(30px) saturate(1.6);
    -webkit-user-select: none; user-select: none;
  }
  .bar { display: flex; align-items: center; height: 100%; gap: 6px; padding: 0 8px; box-sizing: border-box; }
  .left, .right { display: flex; align-items: center; gap: 4px; flex: none; }
  .items { flex: 1 1 auto; min-width: 0; display: flex; align-items: center; justify-content: center; gap: 4px; overflow: hidden; }
  .items-inner { display: flex; align-items: center; gap: 4px; min-width: 0; overflow: hidden; }
  .item, .start {
    position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    height: 40px; min-width: 40px; padding: 0 7px; box-sizing: border-box;
    border: 1px solid transparent; border-radius: 4px; cursor: default; flex: none;
    color: var(--mfd-text);
    transition: background-color 120ms var(--mfd-ease-fast);
  }
  .item:hover, .start:hover { background: var(--mfd-taskbar-hover); }
  .item:active, .start:active { background: var(--mfd-press-color); }
  .item:focus-visible, .start:focus-visible { outline: 2px solid var(--mfd-accent); outline-offset: -2px; }
  .start { min-width: 42px; }
  .start svg { display: block; }
  .item .label { font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 120px; }
  .ind {
    position: absolute; left: 50%; bottom: 3px; width: 6px; height: 3px; border-radius: 2px;
    background: var(--mfd-text-tertiary); transform: translateX(-50%);
    transition: width 160ms var(--mfd-ease-fast), background-color 160ms var(--mfd-ease-fast);
  }
  .item.active .ind { width: 16px; background: var(--mfd-accent); }
  .item.minimized .ind { width: 6px; opacity: .55; }
  .clock {
    display: flex; flex-direction: column; align-items: flex-end; justify-content: center;
    height: 40px; padding: 0 10px; border-radius: 4px; line-height: 1.2; cursor: default;
    font-size: 12px; color: var(--mfd-text);
  }
  .clock:hover { background: var(--mfd-taskbar-hover); }
  :host([compact]) .clock .date { display: none; }
  :host([compact]) .item { min-width: 36px; padding: 0 4px; }
  /* 任务栏窗口按钮右键菜单 */
  .ctx-menu {
    position: absolute; left: 0; bottom: calc(100% + 6px); z-index: 60;
    min-width: 172px; padding: 4px; box-sizing: border-box;
    background: var(--mfd-flyout-bg); border: 1px solid var(--mfd-border);
    border-radius: 8px; box-shadow: var(--mfd-shadow-flyout);
  }
  .ctx-menu[hidden] { display: none; }
  .ctx-item {
    display: flex; align-items: center; gap: 10px; width: 100%; height: 34px;
    padding: 0 10px; box-sizing: border-box; border: 0; border-radius: 5px;
    background: transparent; color: var(--mfd-text); cursor: pointer; font-size: 13px; text-align: left;
  }
  .ctx-item:hover { background: var(--mfd-hover-color); }
  .ctx-item.danger { color: var(--mfd-error-fg, #c42b1c); }
  .ctx-item svg { display: block; flex: none; }
`
);
class Ds extends u {
  static get observedAttributes() {
    return ["start", "clock", "labels", "height"];
  }
  constructor() {
    super(), this._timer = null;
  }
  html() {
    const t = this.getAttribute("height");
    return t && (this.style.height = t), `<style>${m}${Ps}${me}</style>
      <div class="bar" part="bar">
        <div class="left"><slot name="start"></slot></div>
        <div class="items">
          ${this.hasAttribute("start") ? `<button class="start" part="start" data-start aria-label="开始">${ze(20)}</button>` : ""}
          <div class="items-inner" data-items></div>
        </div>
        <div class="right">
          <slot name="tray"></slot>
          ${this.hasAttribute("clock") ? '<div class="clock" part="clock"><span class="time" data-time></span><span class="date" data-date></span></div>' : ""}
        </div>
      </div>
      <div class="ctx-menu" data-ctx hidden part="context-menu">
        <button class="ctx-item" data-act="maximize">${v("maximize", 16)}<span>最大化 / 还原</span></button>
        <button class="ctx-item" data-act="reset">${v("refresh", 16)}<span>重置位置</span></button>
        <button class="ctx-item danger" data-act="close">${v("close", 16)}<span>关闭</span></button>
      </div>`;
  }
  connectedCallback() {
    super.connectedCallback(), this._desktop = this.closest("mfd-desktop"), this._onDesktopChange = () => this._renderItems(), this._desktop?.addEventListener("mfd-desktop-change", this._onDesktopChange), typeof ResizeObserver < "u" && (this._ro = new ResizeObserver(() => this.toggleAttribute("compact", this.clientWidth < 560)), this._ro.observe(this)), requestAnimationFrame(() => this._renderItems());
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._desktop?.removeEventListener("mfd-desktop-change", this._onDesktopChange), this._ro?.disconnect(), clearInterval(this._timer), document.removeEventListener("pointerdown", this._onDocPointer), document.removeEventListener("keydown", this._onCtxKey);
  }
  bind() {
    this.$("[data-start]")?.addEventListener("click", () => this.emit("mfd-start", {}));
    const t = this.$("[data-items]");
    t?.addEventListener("click", (i) => {
      const s = i.target.closest(".item");
      if (!s) return;
      const r = this._desktop?.getWindow(s.dataset.win);
      r && r.toggle();
    }), t?.addEventListener("contextmenu", (i) => {
      const s = i.target.closest(".item");
      if (!s) return;
      i.preventDefault();
      const r = this._desktop?.getWindow(s.dataset.win);
      if (!r) return;
      this._ctxWin = r;
      const a = this.$("[data-ctx]"), n = s.getBoundingClientRect();
      a.hidden = !1, a.style.left = `${Math.max(4, Math.min(n.left - this.getBoundingClientRect().left, this.clientWidth - 180))}px`;
    });
    const e = this.$("[data-ctx]");
    e?.addEventListener("click", (i) => {
      const s = i.target.closest("[data-act]");
      if (!s || !this._ctxWin) return;
      const r = this._ctxWin, a = s.dataset.act;
      a === "maximize" ? r.toggleMaximize() : a === "reset" ? r.reset() : a === "close" && r.close(), e.hidden = !0, this._ctxWin = null;
    }), this._onDocPointer = (i) => {
      this._ctxWin && !i.composedPath().includes(e) && (e.hidden = !0, this._ctxWin = null);
    }, this._onCtxKey = (i) => {
      i.key === "Escape" && this._ctxWin && (e.hidden = !0, this._ctxWin = null);
    }, document.addEventListener("pointerdown", this._onDocPointer), document.addEventListener("keydown", this._onCtxKey), this._renderItems(), this._tickClock(), this.hasAttribute("clock") && !this._timer && (this._timer = setInterval(() => this._tickClock(), 2e4));
  }
  _tickClock() {
    const t = /* @__PURE__ */ new Date(), e = this.$("[data-time]"), i = this.$("[data-date]");
    e && (e.textContent = `${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`), i && (i.textContent = `${t.getFullYear()}/${t.getMonth() + 1}/${t.getDate()}`);
  }
  _renderItems() {
    const t = this.$("[data-items]");
    if (!t) return;
    const e = this._desktop ? this._desktop.windows.filter((i) => !i.hasAttribute("hidden")) : [];
    t.innerHTML = e.map((i) => {
      const s = i.getAttribute("name") || i.id || "", a = ["item", i.hasAttribute("active") && !i.hasAttribute("minimized") ? "active" : "", i.hasAttribute("minimized") ? "minimized" : ""].filter(Boolean).join(" "), n = i.getAttribute("title") || "";
      return `<button class="${a}" data-win="${c(s)}" title="${c(n)}" aria-label="${c(n)}">
        ${ue(i.getAttribute("icon"), i.getAttribute("icon-color"), 26)}
        ${this.hasAttribute("labels") ? `<span class="label">${c(n)}</span>` : ""}
        <span class="ind"></span>
      </button>`;
    }).join("");
  }
}
f("mfd-taskbar", Ds);
const Bs = (
  /* css */
  `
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
);
class Fs extends u {
  static get observedAttributes() {
    return ["title", "min-col-width", "gap", "columns"];
  }
  html() {
    const t = this.getAttribute("title"), e = this.getAttribute("min-col-width") || "178px", i = this.getAttribute("gap") || "10px", s = this.getAttribute("columns") || "", r = `<div class="fg-head" part="header">
      ${t ? `<h3 class="title">${c(t)}</h3>` : ""}<slot name="header"></slot>
    </div>`, a = `--fg-min-col:${c(e)};--fg-gap:${c(i)};${s ? `--fg-cols:${c(s)}` : ""}`;
    return `<style>${m}${Bs}</style>
      <div class="fg" part="grid-container">
        ${r}
        <div class="fg-host"><div class="fg-scroll" part="scroll">
          <div class="fg-grid" part="grid" style="${a}"><slot></slot></div>
        </div></div>
        <div class="fg-foot" part="footer"><slot name="footer"></slot></div>
      </div>`;
  }
  bind() {
    this._autoScrollbar?.detach(), this.has("no-scroll") || (this._autoScrollbar = T(this.$(".fg-scroll"), this.$(".fg-host"), { vertical: !0, horizontal: !1 }));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._autoScrollbar?.detach(), this._autoScrollbar = null;
  }
}
f("mfd-flow-grid", Fs);
const Is = (
  /* css */
  `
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
);
class Hs extends u {
  static get observedAttributes() {
    return ["icon", "icon-color", "title", "subtitle", "selected", "disabled", "chevron", "href", "target"];
  }
  html() {
    const t = this.getAttribute("icon"), e = this.getAttribute("icon-color"), i = this.getAttribute("title") || "", s = this.getAttribute("subtitle") || "", r = t ? `<span class="icon"${e ? ` style="color:${c(e)}"` : ""}>${v(t, 20)}</span>` : "";
    return `<style>${m}${Is}</style>
      <div class="tile" part="tile" role="button" tabindex="0">
        ${r}
        <span class="info">
          <span class="title" part="title">${c(i)}</span>
          ${s ? `<span class="subtitle" part="subtitle">${c(s)}</span>` : ""}
          <slot></slot>
        </span>
        <span class="chev" part="chevron">${v("chevronRight", 14)}</span>
      </div>`;
  }
  bind() {
    const t = this.$(".tile");
    if (!t) return;
    const e = (i) => {
      if (this.has("disabled")) return;
      const s = this.getAttribute("href");
      s && window.open(s, this.getAttribute("target") || "_blank", "noopener,noreferrer"), this.emit("mfd-click", { originalEvent: i, value: this.getAttribute("value"), href: s });
    };
    t.addEventListener("click", e), t.addEventListener("keydown", (i) => {
      (i.key === "Enter" || i.key === " ") && (i.preventDefault(), e(i));
    });
  }
}
f("mfd-tile", Hs);
const Ns = (
  /* css */
  `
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
);
class js extends u {
  static get observedAttributes() {
    return ["kicker", "title", "subtitle", "watermark"];
  }
  html() {
    const t = this.getAttribute("kicker"), e = this.getAttribute("title") || "", i = this.getAttribute("subtitle"), s = this.getAttribute("watermark");
    return `<style>${m}${Ns}</style>
      <div class="banner" part="banner">
        <div class="text">
          ${t ? `<div class="kicker" part="kicker">${c(t)}</div>` : ""}
          <div class="title" part="title">${c(e)}</div>
          ${i ? `<div class="subtitle" part="subtitle">${c(i)}</div>` : ""}
          <slot></slot>
        </div>
        ${s ? `<div class="watermark" part="watermark">${c(s)}</div>` : ""}
      </div>`;
  }
}
f("mfd-banner", js);
const Os = (
  /* css */
  `
  :host { display: block; }
  .kv { display: flex; gap: 6px; align-items: baseline; font-size: 12px; line-height: 1.75; }
  .label { color: var(--mfd-text-tertiary); flex: none; }
  .value { color: var(--mfd-text-secondary); min-width: 0; overflow: hidden; text-overflow: ellipsis; }
`
);
class Ws extends u {
  static get observedAttributes() {
    return ["label", "value"];
  }
  html() {
    const t = this.getAttribute("label") || "", e = this.getAttribute("value") || "";
    return `<style>${m}${Os}</style>
      <div class="kv" part="row">
        ${t ? `<span class="label" part="label">${c(t)}</span>` : ""}
        <span class="value" part="value">${c(e)}<slot></slot></span>
      </div>`;
  }
}
f("mfd-key-value", Ws);
const Ys = (
  /* css */
  `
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
);
class qs extends u {
  static get observedAttributes() {
    return ["cursor", "prompt"];
  }
  constructor() {
    super(), this.lines = [];
  }
  setLines(t) {
    this.lines = Array.isArray(t) ? t : [], this._rendered && this.update();
  }
  appendLine(t) {
    this.lines.push(typeof t == "string" ? { text: t } : t), this._rendered && this.update();
  }
  clear() {
    this.lines = [], this._rendered && this.update();
  }
  _lineHtml(t) {
    const e = String(t.text ?? "");
    return `<div class="line ${["dim", "info", "cmd", "success", "warn", "error", "accent"].includes(t.level) ? t.level : "info"}">${c(e).replace(/</g, "&lt;")}</div>`;
  }
  _scrollBottom() {
    const t = this.$(".scroll");
    t && (t.scrollTop = t.scrollHeight), this._autoScrollbar?.update();
  }
  html() {
    const t = this.lines.map((s) => this._lineHtml(s)).join(""), e = c(this.getAttribute("prompt") || ""), i = `<div class="line cmd prompt-line">${e}${e ? " " : ""}<span class="cursor"></span></div>`;
    return `<style>${m}${Ys}</style>
      <div class="host"><div class="scroll" part="scroll"><div class="body" part="body">${t}${i}</div></div></div>`;
  }
  bind() {
    this._autoScrollbar?.detach(), this._autoScrollbar = T(this.$(".scroll"), this.$(".host"), { vertical: !0, horizontal: !0 }), requestAnimationFrame(() => this._scrollBottom());
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._autoScrollbar?.detach(), this._autoScrollbar = null;
  }
}
f("mfd-console", qs);
const Vs = (
  /* css */
  `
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
);
class Xs extends u {
  static get observedAttributes() {
    return ["value", "direction", "clickable", "label-below"];
  }
  constructor() {
    super(), this.items = [];
  }
  setItems(t) {
    this.items = Array.isArray(t) ? t : [], this._rendered && this.update();
  }
  get value() {
    return this.getNum("value", 0);
  }
  set value(t) {
    this.setAttribute("value", String(t));
  }
  html() {
    const t = this.value, e = this.items.map((i, s) => {
      const r = typeof i == "string" ? i : i.label ?? "", a = typeof i == "string" ? "" : i.desc ?? "", n = s < t ? "done" : s === t ? "active" : "", l = s < t ? v("check", 12) : c(String(s + 1));
      return `<div class="step ${n}" data-index="${s}" title="${c(String(r))}">
        <span class="dot">${l}</span>
        <span class="texts"><span class="label">${c(String(r))}</span>${a ? `<span class="desc">${c(String(a))}</span>` : ""}</span>
      </div>`;
    }).join("");
    return `<style>${m}${Vs}</style><div class="steps" part="steps">${e}</div>`;
  }
  bind() {
    this.has("clickable") && this.$$(".step").forEach((t) => t.addEventListener("click", () => {
      const e = Number(t.dataset.index);
      this.value = e, this.emit("change", { value: e, label: this.items[e]?.label ?? this.items[e] });
    }));
  }
}
f("mfd-steps", Xs);
const Us = (
  /* css */
  `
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
);
class Ks extends u {
  static get observedAttributes() {
    return ["title", "subtitle", "icon"];
  }
  html() {
    const t = c(this.getAttribute("title") || "拖拽文件到这里"), e = c(this.getAttribute("subtitle") || ""), i = this.getAttribute("icon") || "upload";
    return `<style>${m}${Us}</style>
      <div class="zone" part="zone">
        <span class="glyph">${v(i, 30)}</span>
        <span class="title">${t}</span>
        ${e ? `<span class="subtitle">${e}</span>` : ""}
        <div class="actions"><slot name="actions"></slot></div>
      </div>`;
  }
  bind() {
    const t = this.$(".zone");
    t.addEventListener("click", (e) => {
      e.target.closest(".actions") || this.emit("mfd-click", {});
    }), t.addEventListener("dragover", (e) => {
      e.preventDefault(), this.setAttribute("dragover", "");
    }), t.addEventListener("dragleave", (e) => {
      t.contains(e.relatedTarget) || this.removeAttribute("dragover");
    }), t.addEventListener("drop", (e) => {
      e.preventDefault(), this.removeAttribute("dragover"), this.emit("mfd-drop", { files: Array.from(e.dataTransfer?.files || []) });
    });
  }
}
f("mfd-dropzone", Ks);
const Gs = (
  /* css */
  `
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
);
class Zs extends u {
  static get observedAttributes() {
    return ["icon", "title", "description"];
  }
  html() {
    const t = this.getAttribute("icon"), e = c(this.getAttribute("title") || ""), i = c(this.getAttribute("description") || "");
    return `<style>${m}${Gs}</style>
      <div class="row" part="row">
        ${t ? `<span class="lead">${v(t, 18)}</span>` : ""}
        <div class="info"><span class="title">${e}</span>${i ? `<span class="desc">${i}</span>` : ""}</div>
        <div class="action"><slot></slot></div>
      </div>`;
  }
}
f("mfd-setting-row", Zs);
const Js = (
  /* css */
  `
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
), Qs = {
  vertical: { offset: "offsetHeight", scroll: "scrollTop", scrollSize: "scrollHeight", client: "clientHeight", size: "height", axis: "Y", clientX: "clientY", direction: "top" },
  horizontal: { offset: "offsetWidth", scroll: "scrollLeft", scrollSize: "scrollWidth", client: "clientWidth", size: "width", axis: "X", clientX: "clientX", direction: "left" }
};
class to extends u {
  static get observedAttributes() {
    return ["noresize", "wrap-class"];
  }
  constructor() {
    super(), this._sizeWidth = "0", this._sizeHeight = "0", this._moveX = 0, this._moveY = 0;
  }
  html() {
    return this.getAttribute("wrap-class"), `<style>${m}${Js}</style>
      <div class="wrap" part="wrap">
        <div class="view" part="view"><slot></slot></div>
      </div>
      <div class="bar vertical" data-bar="vertical"><div class="thumb" data-thumb="vertical"></div></div>
      <div class="bar horizontal" data-bar="horizontal"><div class="thumb" data-thumb="horizontal"></div></div>`;
  }
  bind() {
    if (this._wrap = this.$(".wrap"), this._view = this.$(".view"), !!this._wrap) {
      if (this._cleanup?.(), this._wrap.addEventListener("scroll", this._onScroll = () => this._syncMove()), this.$$(".bar").forEach((t) => {
        const e = t.dataset.bar, i = Qs[e], s = t.querySelector(".thumb");
        t.addEventListener("mousedown", (r) => this._clickTrack(r, t, s, i)), s.addEventListener("mousedown", (r) => this._startDrag(r, t, s, i));
      }), this._syncSize(), this._syncMove(), !this.has("noresize") && typeof ResizeObserver < "u") {
        this._ro = new ResizeObserver(() => this._syncSize()), this._ro.observe(this._view);
        const t = this.firstElementChild;
        t && this._ro.observe(t);
      }
      this._onWinResize = () => this._syncSize(), window.addEventListener("resize", this._onWinResize);
    }
  }
  _syncSize() {
    const t = this._wrap;
    if (!t) return;
    const e = t.clientHeight * 100 / (t.scrollHeight || 1), i = t.clientWidth * 100 / (t.scrollWidth || 1);
    this._sizeHeight = e < 100 ? `${e}%` : "", this._sizeWidth = i < 100 ? `${i}%` : "";
    const s = this.$('[data-thumb="vertical"]'), r = this.$('[data-thumb="horizontal"]');
    s && (s.style.height = this._sizeHeight), r && (r.style.width = this._sizeWidth);
  }
  _syncMove() {
    const t = this._wrap;
    if (!t) return;
    this._moveY = t.scrollTop * 100 / (t.clientHeight || 1), this._moveX = t.scrollLeft * 100 / (t.clientWidth || 1);
    const e = this.$('[data-thumb="vertical"]'), i = this.$('[data-thumb="horizontal"]');
    e && (e.style.transform = `translateY(${this._moveY}%)`), i && (i.style.transform = `translateX(${this._moveX}%)`);
  }
  _startDrag(t, e, i, s) {
    if (t.ctrlKey || t.button === 2) return;
    t.stopImmediatePropagation(), t.preventDefault(), this.classList.add("dragging");
    const r = this._wrap, a = i[s.offset] - (t[s.clientX] - i.getBoundingClientRect()[s.direction]);
    this._dragState = { barEl: e, thumb: i, bar: s, grab: a }, this._onMove = (n) => {
      const { barEl: l, thumb: h, bar: d, grab: p } = this._dragState;
      if (!p && p !== 0) return;
      const w = (l.getBoundingClientRect()[d.direction] - n[d.clientX]) * -1, g = h[d.offset] - p, x = (w - g) * 100 / (l[d.offset] || 1);
      r[d.scroll] = x * r[d.scrollSize] / 100;
    }, this._onUp = () => {
      this.classList.remove("dragging"), this._dragState = null, document.removeEventListener("mousemove", this._onMove), document.removeEventListener("mouseup", this._onUp), document.onselectstart = null;
    }, document.addEventListener("mousemove", this._onMove), document.addEventListener("mouseup", this._onUp), document.onselectstart = () => !1;
  }
  _clickTrack(t, e, i, s) {
    if (t.target === i) return;
    const r = this._wrap, a = Math.abs(t.target.getBoundingClientRect()[s.direction] - t[s.clientX]), n = i[s.offset] / 2, l = (a - n) * 100 / (e[s.offset] || 1);
    r[s.scroll] = l * r[s.scrollSize] / 100;
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._cleanup?.();
  }
  _cleanup() {
    this._ro?.disconnect(), this._onWinResize && window.removeEventListener("resize", this._onWinResize), this._onMove && document.removeEventListener("mousemove", this._onMove), this._onUp && document.removeEventListener("mouseup", this._onUp);
  }
  /** 获取内部滚动容器，便于外部操作 scrollTop */
  get wrap() {
    return this._wrap;
  }
}
f("mfd-scrollbar", to);
function y(o, t, e = {}) {
  class i extends t {
    connectedCallback() {
      Object.entries(e).forEach(([r, a]) => {
        this.hasAttribute(r) || this.setAttribute(r, a);
      }), super.connectedCallback();
    }
  }
  return f(o, i), i;
}
const ao = y("mfd-primary-button", D, { variant: "primary" }), no = y("mfd-transparent-button", D, { variant: "transparent" }), lo = y("mfd-toggle-button", D, { variant: "toggle" }), co = y("mfd-hyperlink-button", D, { variant: "link" }), ho = y("mfd-drop-down-button", D, { variant: "dropdown" }), po = y("mfd-split-button", D, { variant: "dropdown" }), fo = y("mfd-pill-button", D, { pill: "" }), uo = y("mfd-tool-button", Et, { variant: "transparent" }), mo = y("mfd-primary-tool-button", Et, { variant: "primary" }), bo = y("mfd-check-box", Ut), go = y("mfd-radio-button", Kt), vo = y("mfd-line-edit", O), xo = y("mfd-password-box", O, { password: "" }), yo = y("mfd-editable-combo-box", lt, { editable: "" }), wo = y("mfd-model-combo-box", lt), ko = y("mfd-acrylic-line-edit", O, { "no-border": "" }), $o = y("mfd-search-line-edit", Xt), _o = y("mfd-list-view", ee), Ao = y("mfd-table-view", ie), zo = y("mfd-tree-view", se), Mo = y("mfd-card-widget", K), So = y("mfd-simple-card-widget", K, { "no-padding": "" }), Eo = y("mfd-elevated-card-widget", K, { elevated: "" }), Lo = y("mfd-header-card-widget", K), Co = y("mfd-card-group-widget", K), Ro = y("mfd-tab-view", de), To = y("mfd-segmented-widget", ce), Po = y("mfd-pips-pager", oe), Do = y("mfd-indeterminate-progress-bar", te, { indeterminate: "" }), Bo = y("mfd-indeterminate-progress-ring", Qt, { indeterminate: "" }), Fo = y("mfd-dot-info-badge", Lt, { type: "dot" }), Io = y("mfd-icon-info-badge", Lt, { type: "accent" }), Ho = y("mfd-horizontal-flip-view", Ct), No = y("mfd-vertical-flip-view", Ct, { vertical: "" }), jo = y("mfd-scroll-area", ae), Oo = y("mfd-acrylic-flyout", Tt), Wo = y("mfd-acrylic-label", Tt), Yo = y("mfd-image-label", Jt), qo = y("mfd-calendar-picker", wt), Vo = y("mfd-fast-calendar-picker", wt), Xo = y("mfd-date-time-picker", wt), Uo = y("mfd-am-time-picker", Rt), Ko = y("mfd-cycle-list-widget", Rt), Go = y("mfd-color-dialog", pe), Zo = y("mfd-combo-box-widget", lt), Jo = y("mfd-select-widget", Zt), Qo = [
  "mfd-primary-button",
  "mfd-transparent-button",
  "mfd-toggle-button",
  "mfd-hyperlink-button",
  "mfd-drop-down-button",
  "mfd-split-button",
  "mfd-pill-button",
  "mfd-tool-button",
  "mfd-primary-tool-button",
  "mfd-check-box",
  "mfd-radio-button",
  "mfd-line-edit",
  "mfd-password-box",
  "mfd-editable-combo-box",
  "mfd-model-combo-box",
  "mfd-acrylic-line-edit",
  "mfd-search-line-edit",
  "mfd-list-view",
  "mfd-table-view",
  "mfd-tree-view",
  "mfd-card-widget",
  "mfd-simple-card-widget",
  "mfd-elevated-card-widget",
  "mfd-header-card-widget",
  "mfd-card-group-widget",
  "mfd-tab-view",
  "mfd-segmented-widget",
  "mfd-pips-pager",
  "mfd-indeterminate-progress-bar",
  "mfd-indeterminate-progress-ring",
  "mfd-dot-info-badge",
  "mfd-icon-info-badge",
  "mfd-horizontal-flip-view",
  "mfd-vertical-flip-view",
  "mfd-scroll-area",
  "mfd-acrylic-flyout",
  "mfd-acrylic-label",
  "mfd-image-label",
  "mfd-calendar-picker",
  "mfd-fast-calendar-picker",
  "mfd-date-time-picker",
  "mfd-am-time-picker",
  "mfd-cycle-list-widget",
  "mfd-color-dialog",
  "mfd-combo-box-widget",
  "mfd-select-widget"
], eo = {
  mfdButton: "mfd-button",
  mfdIconButton: "mfd-icon-button",
  mfdInput: "mfd-input",
  mfdTextarea: "mfd-textarea",
  mfdSearchBox: "mfd-search-box",
  mfdCheckbox: "mfd-checkbox",
  mfdRadio: "mfd-radio",
  mfdSwitch: "mfd-switch",
  mfdSlider: "mfd-slider",
  mfdSpinBox: "mfd-spin-box",
  mfdComboBox: "mfd-combo-box",
  mfdSelect: "mfd-select",
  mfdTag: "mfd-tag",
  mfdInfoBadge: "mfd-info-badge",
  mfdAvatar: "mfd-avatar",
  mfdDivider: "mfd-divider",
  mfdProgressBar: "mfd-progress-bar",
  mfdProgressRing: "mfd-progress-ring",
  mfdLoading: "mfd-loading",
  mfdCard: "mfd-card",
  mfdList: "mfd-list",
  mfdListItem: "mfd-list-item",
  mfdTable: "mfd-table",
  mfdTree: "mfd-tree",
  mfdPager: "mfd-pager",
  mfdBreadcrumb: "mfd-breadcrumb",
  mfdExpander: "mfd-expander",
  mfdStacked: "mfd-stacked",
  mfdStackedItem: "mfd-stacked-item",
  mfdScroller: "mfd-scroller",
  mfdScrollbar: "mfd-scrollbar",
  mfdFlipView: "mfd-flip-view",
  mfdFlipItem: "mfd-flip-item",
  mfdNavigation: "mfd-navigation",
  mfdNavItem: "mfd-nav-item",
  mfdNavSeparator: "mfd-nav-separator",
  mfdNavHeader: "mfd-nav-header",
  mfdPivot: "mfd-pivot",
  mfdPivotItem: "mfd-pivot-item",
  mfdSegmented: "mfd-segmented",
  mfdMenu: "mfd-menu",
  mfdMenuItem: "mfd-menu-item",
  mfdCommandBar: "mfd-command-bar",
  mfdSeparator: "mfd-separator",
  mfdTooltip: "mfd-tooltip",
  mfdPopover: "mfd-popover",
  mfdFlyout: "mfd-flyout",
  mfdInfoBar: "mfd-info-bar",
  mfdMessage: "mfd-message",
  mfdDialog: "mfd-dialog",
  mfdDrawer: "mfd-drawer",
  mfdTeachingTip: "mfd-teaching-tip",
  mfdStateTooltip: "mfd-state-tooltip",
  mfdCalendar: "mfd-calendar",
  mfdDatePicker: "mfd-date-picker",
  mfdTimePicker: "mfd-time-picker",
  mfdColorPicker: "mfd-color-picker",
  mfdAcrylic: "mfd-acrylic",
  mfdTitleBar: "mfd-title-bar",
  mfdSettingsCard: "mfd-settings-card",
  mfdDesktop: "mfd-desktop",
  mfdDesktopIcon: "mfd-desktop-icon",
  mfdWindow: "mfd-window",
  mfdTaskbar: "mfd-taskbar",
  mfdFlowGrid: "mfd-flow-grid",
  mfdTile: "mfd-tile",
  mfdBanner: "mfd-banner",
  mfdKeyValue: "mfd-key-value",
  mfdConsole: "mfd-console",
  mfdSteps: "mfd-steps",
  mfdDropzone: "mfd-dropzone",
  mfdRow: "mfd-row",
  mfdCol: "mfd-col",
  mfdContainer: "mfd-container",
  mfdHeader: "mfd-header",
  mfdAside: "mfd-aside",
  mfdMain: "mfd-main",
  mfdFooter: "mfd-footer",
  mfdForm: "mfd-form",
  mfdFormItem: "mfd-form-item",
  mfdSplit: "mfd-split",
  mfdSplitPane: "mfd-split-pane",
  mfdPanel: "mfd-panel"
}, St = {
  theme: xt,
  message: it,
  infoBar: rt,
  messageBox: Ii,
  icon: v,
  icons: Mt
}, io = {
  install(o, t = {}) {
    var e;
    (e = o.config).compilerOptions || (e.compilerOptions = {}), o.config.compilerOptions.isCustomElement = (i) => i.startsWith(ve) || !!t.isCustomElement?.(i), xt.init(t.theme), o.config.globalProperties.$mira = St, o.provide("mira", St);
  }
};
typeof document < "u" && xt.init();
const tr = {
  ...eo,
  MiraElement: u,
  MiraTheme: xt,
  MiraVue: io,
  Mira: St,
  ...De
};
export {
  Qo as ALIASES,
  Fe as AUTO_SCROLLBAR_CSS,
  eo as COMPONENTS,
  _e as DARK_TOKENS,
  pt as DEFAULT_ACCENT,
  _t as DEFAULT_ACCENT_DARK,
  $e as LIGHT_TOKENS,
  Tt as MfdAcrylic,
  Oo as MfdAcrylicFlyout,
  Wo as MfdAcrylicLabel,
  ko as MfdAcrylicLineEdit,
  Uo as MfdAmTimePicker,
  ds as MfdAside,
  Jt as MfdAvatar,
  js as MfdBanner,
  ci as MfdBreadcrumb,
  D as MfdButton,
  Xi as MfdCalendar,
  qo as MfdCalendarPicker,
  K as MfdCard,
  Co as MfdCardGroupWidget,
  Mo as MfdCardWidget,
  bo as MfdCheckBox,
  Ut as MfdCheckbox,
  fe as MfdCol,
  Go as MfdColorDialog,
  pe as MfdColorPicker,
  lt as MfdComboBox,
  Zo as MfdComboBoxAlias,
  _i as MfdCommandBar,
  qs as MfdConsole,
  rs as MfdContainer,
  Ko as MfdCycleListWidget,
  wt as MfdDatePicker,
  Xo as MfdDateTimePicker,
  zs as MfdDesktop,
  Ss as MfdDesktopIcon,
  Fi as MfdDialog,
  ii as MfdDivider,
  Fo as MfdDotInfoBadge,
  Ni as MfdDrawer,
  ho as MfdDropDownButton,
  Ks as MfdDropzone,
  yo as MfdEditableComboBox,
  Eo as MfdElevatedCardWidget,
  hi as MfdExpander,
  Vo as MfdFastCalendarPicker,
  fi as MfdFlipItem,
  Ct as MfdFlipView,
  Fs as MfdFlowGrid,
  Ci as MfdFlyout,
  hs as MfdFooter,
  ms as MfdForm,
  gs as MfdFormItem,
  ns as MfdHeader,
  Lo as MfdHeaderCardWidget,
  Ho as MfdHorizontalFlipView,
  co as MfdHyperlinkButton,
  je as MfdIcon,
  Et as MfdIconButton,
  Io as MfdIconInfoBadge,
  Yo as MfdImageLabel,
  Do as MfdIndeterminateProgressBar,
  Bo as MfdIndeterminateProgressRing,
  Lt as MfdInfoBadge,
  rt as MfdInfoBar,
  O as MfdInput,
  Ws as MfdKeyValue,
  vo as MfdLineEdit,
  ee as MfdList,
  ni as MfdListItem,
  _o as MfdListView,
  si as MfdLoading,
  fs as MfdMain,
  ki as MfdMenu,
  $i as MfdMenuItem,
  Pi as MfdMessage,
  wo as MfdModelComboBox,
  gi as MfdNavHeader,
  le as MfdNavItem,
  bi as MfdNavSeparator,
  ne as MfdNavigation,
  oe as MfdPager,
  $s as MfdPanel,
  xo as MfdPasswordBox,
  fo as MfdPillButton,
  Po as MfdPipsPager,
  de as MfdPivot,
  xi as MfdPivotItem,
  Ei as MfdPopover,
  ao as MfdPrimaryButton,
  mo as MfdPrimaryToolButton,
  te as MfdProgressBar,
  Qt as MfdProgressRing,
  Kt as MfdRadio,
  go as MfdRadioButton,
  ss as MfdRow,
  jo as MfdScrollArea,
  to as MfdScrollbar,
  ae as MfdScroller,
  Xt as MfdSearchBox,
  $o as MfdSearchLineEdit,
  ce as MfdSegmented,
  To as MfdSegmentedWidget,
  Zt as MfdSelect,
  Jo as MfdSelectWidget,
  Ai as MfdSeparator,
  Zs as MfdSettingRow,
  ts as MfdSettingsCard,
  So as MfdSimpleCardWidget,
  Ue as MfdSlider,
  Ge as MfdSpinBox,
  xs as MfdSplit,
  po as MfdSplitButton,
  ws as MfdSplitPane,
  re as MfdStacked,
  pi as MfdStackedItem,
  Wi as MfdStateTooltip,
  Xs as MfdSteps,
  Ve as MfdSwitch,
  Ro as MfdTabView,
  ie as MfdTable,
  Ao as MfdTableView,
  Qe as MfdTag,
  Ds as MfdTaskbar,
  Oi as MfdTeachingTip,
  Oe as MfdTextarea,
  Hs as MfdTile,
  Rt as MfdTimePicker,
  Ji as MfdTitleBar,
  lo as MfdToggleButton,
  uo as MfdToolButton,
  Mi as MfdTooltip,
  no as MfdTransparentButton,
  se as MfdTree,
  zo as MfdTreeView,
  No as MfdVerticalFlipView,
  Ts as MfdWindow,
  St as Mira,
  u as MiraElement,
  it as MiraMessage,
  Ii as MiraMessageBox,
  xt as MiraTheme,
  io as MiraVue,
  qt as OFFICIAL_COMPAT_ATTRS,
  xe as PRESET_COLORS,
  Ae as STATIC_TOKENS,
  ve as TAG_PREFIX,
  B as applyPopoverPosition,
  T as attachAutoScrollbar,
  m as baseStyles,
  mt as checkerboard,
  z as clamp,
  oo as css,
  Se as debounce,
  tr as default,
  f as define,
  Nt as deriveAccent,
  c as escapeHtml,
  jt as findWindowBounds,
  P as formatColor,
  ot as getRect,
  ke as hexToHsv,
  ye as hexToRgb,
  Ce as hexToRgba,
  R as hsvToHex,
  U as hsvToRgb,
  v as icon,
  gt as iconMarkup,
  Mt as icons,
  ro as interactionStyles,
  Ee as isEditable,
  Le as localeNumber,
  Yt as officialPill,
  bt as officialVariant,
  F as onClickOutside,
  q as parseColor,
  Re as parseIcon,
  nt as placeArrow,
  Ot as placePopover,
  we as rgbToHex,
  Wt as rgbToHsv,
  Me as uid,
  at as watchPopoverScroll,
  ze as windowsLogo
};
