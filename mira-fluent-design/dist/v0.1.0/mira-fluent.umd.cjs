(function(l,P){typeof exports=="object"&&typeof module<"u"?P(exports):typeof define=="function"&&define.amd?define(["exports"],P):(l=typeof globalThis<"u"?globalThis:l||self,P(l.MiraFluent={}))})(this,(function(l){"use strict";var Qo=Object.defineProperty;var tr=(l,P,u)=>P in l?Qo(l,P,{enumerable:!0,configurable:!0,writable:!0,value:u}):l[P]=u;var V=(l,P,u)=>tr(l,typeof P!="symbol"?P+"":P,u);const P="mfd-",u=`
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
`;class b extends HTMLElement{constructor(){super();V(this,"_onThemeChange",()=>{this._rendered&&this.update?.()});this.attachShadow({mode:"open"}),this._connected=!1,this._rendered=!1,this._uid=`mfd-${Math.random().toString(36).slice(2,9)}`}static get observedAttributes(){return[]}connectedCallback(){this._connected=!0,this._rendered||(this.render(),this._rendered=!0),document.addEventListener("mfd-themechange",this._onThemeChange)}disconnectedCallback(){this._connected=!1,document.removeEventListener("mfd-themechange",this._onThemeChange),this.unbind?.()}attributeChangedCallback(e,i,s){i!==s&&(this.sync?.(e,s,i),this._rendered&&this.update?.())}html(){return`<style>${u}</style><slot></slot>`}render(){this.shadowRoot.innerHTML=this.html(),this.bind?.()}update(){if(!this._connected)return;const e=this.shadowRoot.activeElement,i=e?.dataset?.focusId,s=e?.selectionStart;if(this.shadowRoot.innerHTML=this.html(),this.bind?.(),i){const r=this.shadowRoot.querySelector(`[data-focus-id="${i}"]`);if(r&&(r.focus(),s!=null&&r.setSelectionRange))try{r.setSelectionRange(s,s)}catch{}}}$(e,i=this.shadowRoot){return i?i.querySelector(e):null}$$(e,i=this.shadowRoot){return i?Array.from(i.querySelectorAll(e)):[]}emit(e,i={},s={}){this.dispatchEvent(new CustomEvent(e,{detail:i,bubbles:s.bubbles!==!1,composed:s.composed!==!1,cancelable:!!s.cancelable}))}has(e){return this.hasAttribute(e)&&this.getAttribute(e)!=="false"}getBool(e,i=!1){if(!this.hasAttribute(e))return i;const s=this.getAttribute(e);return s===""||s==="true"}getNum(e,i=0){const s=parseFloat(this.getAttribute(e));return Number.isFinite(s)?s:i}reflectProperty(e){this[e]!==void 0&&this.getAttribute(e)===null&&this.setAttribute(e,String(this[e]))}}function m(o,t){return customElements.get(o)||customElements.define(o,t),t}function Di(o,...t){return o.reduce((e,i,s)=>e+i+(t[s]??""),"")}const Fi=`
  .mfd-interactive {
    transition: background-color var(--mfd-duration-fast) var(--mfd-ease-fast),
                border-color var(--mfd-duration-fast) var(--mfd-ease-fast),
                color var(--mfd-duration-fast) var(--mfd-ease-fast),
                transform var(--mfd-duration-fast) var(--mfd-ease-fast),
                box-shadow var(--mfd-duration-fast) var(--mfd-ease-fast);
  }
  :host(:not([disabled])) .mfd-interactive:active { transform: translateY(1px); }
`,ot="#009faa",gt="#FF8C00",le=["#FFB900","#FF8C00","#F7630C","#E81123","#E74856","#EA005E","#C30052","#E3008C","#BF0077","#C239B3","#9A0089","#0078D7","#0063B1","#0067B8","#005A9E","#3B96D6","#107C10","#00B294","#009faa","#008272","#004B50","#0F6CBD","#5B5FC7","#8764B8"],Rt=(o,t=0,e=1)=>Math.min(e,Math.max(t,o));function de(o){let t=String(o||"").trim().replace("#","");return t.length===3&&(t=t.split("").map(e=>e+e).join("")),/^[0-9a-fA-F]{6}$/.test(t)||(t="009faa"),{r:parseInt(t.slice(0,2),16)/255,g:parseInt(t.slice(2,4),16)/255,b:parseInt(t.slice(4,6),16)/255}}function ce({r:o,g:t,b:e}){const i=s=>Math.round(Rt(s)*255).toString(16).padStart(2,"0");return`#${i(o)}${i(t)}${i(e)}`.toUpperCase()}function he(o){const{r:t,g:e,b:i}=de(o),s=Math.max(t,e,i),r=Math.min(t,e,i),a=s-r;let n=0;return a!==0&&(s===t?n=(e-i)/a%6:s===e?n=(i-t)/a+2:n=(t-e)/a+4,n*=60,n<0&&(n+=360)),{h:n,s:s===0?0:a/s,v:s}}function R(o,t,e){t=Rt(t),e=Rt(e);const i=e*t,s=i*(1-Math.abs(o/60%2-1)),r=e-i;let a=0,n=0,d=0;return o<60?[a,n,d]=[i,s,0]:o<120?[a,n,d]=[s,i,0]:o<180?[a,n,d]=[0,i,s]:o<240?[a,n,d]=[0,s,i]:o<300?[a,n,d]=[s,0,i]:[a,n,d]=[i,0,s],ce({r:a+r,g:n+r,b:d+r})}function Tt(o){const{h:t,s:e,v:i}=he(o),s={PRIMARY:R(t,e*.84,1),DARK_1:R(t,e*.84,.9),DARK_2:R(t,e*.84*.977,.82),DARK_3:R(t,e*.84*.95,.7),LIGHT_1:R(t,e*.84*.92,1),LIGHT_2:R(t,e*.84*.78,1),LIGHT_3:R(t,e*.84*.65,1)};return{light:{PRIMARY:R(t,e,i),DARK_1:R(t,e,i*.75),DARK_2:R(t,e*1.05,i*.5),DARK_3:R(t,e*1.1,i*.4),LIGHT_1:R(t,e,Math.min(1,i*1.05)),LIGHT_2:R(t,e*.75,Math.min(1,i*1.05)),LIGHT_3:R(t,e*.65,Math.min(1,i*1.05))},dark:s}}const pe={"--mfd-bg":"#f3f3f3","--mfd-bg-elevated":"#ffffff","--mfd-surface":"rgba(255,255,255,0.70)","--mfd-surface-hover":"rgba(249,249,249,0.50)","--mfd-surface-active":"rgba(249,249,249,0.30)","--mfd-surface-strong":"#ffffff","--mfd-border":"rgba(0,0,0,0.073)","--mfd-border-strong":"rgba(0,0,0,0.183)","--mfd-border-subtle":"rgba(0,0,0,0.06)","--mfd-text":"#000000","--mfd-text-secondary":"rgba(0,0,0,0.6063)","--mfd-text-tertiary":"rgba(0,0,0,0.43)","--mfd-text-disabled":"rgba(0,0,0,0.36)","--mfd-menu-bg":"#f9f9f9","--mfd-nav-bg":"#f3f3f3","--mfd-nav-border":"#e5e5e5","--mfd-card-bg":"rgba(255,255,255,0.70)","--mfd-flyout-bg":"#ffffff","--mfd-dialog-bg":"#ffffff","--mfd-dialog-button-bg":"#f3f3f3","--mfd-overlay":"rgba(255,255,255,0.60)","--mfd-hover-color":"rgba(0,0,0,0.06)","--mfd-press-color":"rgba(0,0,0,0.11)","--mfd-shadow-color":"rgba(0,0,0,0.12)","--mfd-info-bg":"rgb(244,244,244)","--mfd-success-bg":"rgb(223,246,221)","--mfd-warning-bg":"rgb(255,244,206)","--mfd-error-bg":"rgb(253,231,233)","--mfd-success-fg":"#0f7b0f","--mfd-warning-fg":"#9d5d00","--mfd-error-fg":"#c42b1c","--mfd-scroll-groove":"transparent","--mfd-scroll-thumb":"rgba(144,147,153,0.3)","--mfd-scroll-thumb-hover":"rgba(144,147,153,0.5)","--mfd-slider-groove":"rgba(0,0,0,0.392)","--mfd-window-bg":"rgba(249,249,249,0.94)","--mfd-window-mica":"rgba(248,248,248,0.76)","--mfd-window-border":"rgba(0,0,0,0.09)","--mfd-window-shadow":"0 10px 28px rgba(0,0,0,0.16), 0 2px 6px rgba(0,0,0,0.08)","--mfd-window-shadow-active":"0 22px 56px rgba(0,0,0,0.26), 0 4px 14px rgba(0,0,0,0.12)","--mfd-taskbar-bg":"rgba(243,243,243,0.84)","--mfd-taskbar-border":"rgba(0,0,0,0.07)","--mfd-taskbar-hover":"rgba(0,0,0,0.06)","--mfd-desktop-label":"#ffffff","--mfd-desktop-veil":"linear-gradient(160deg, rgba(0,0,0,0.16), rgba(0,0,0,0.03) 45%, rgba(0,0,0,0.22))"},fe={"--mfd-bg":"#202020","--mfd-bg-elevated":"#2b2b2b","--mfd-surface":"rgba(255,255,255,0.0605)","--mfd-surface-hover":"rgba(255,255,255,0.0837)","--mfd-surface-active":"rgba(255,255,255,0.0326)","--mfd-surface-strong":"#2b2b2b","--mfd-border":"rgba(255,255,255,0.053)","--mfd-border-strong":"rgba(255,255,255,0.08)","--mfd-border-subtle":"rgba(255,255,255,0.04)","--mfd-text":"#ffffff","--mfd-text-secondary":"rgba(255,255,255,0.786)","--mfd-text-tertiary":"rgba(255,255,255,0.60)","--mfd-text-disabled":"rgba(255,255,255,0.3628)","--mfd-menu-bg":"#2b2b2b","--mfd-nav-bg":"#202020","--mfd-nav-border":"#393939","--mfd-card-bg":"rgba(255,255,255,0.0314)","--mfd-flyout-bg":"#2b2b2b","--mfd-dialog-bg":"#2b2b2b","--mfd-dialog-button-bg":"#202020","--mfd-overlay":"rgba(0,0,0,0.60)","--mfd-hover-color":"rgba(255,255,255,0.06)","--mfd-press-color":"rgba(255,255,255,0.03)","--mfd-shadow-color":"rgba(0,0,0,0.45)","--mfd-info-bg":"rgb(39,39,39)","--mfd-success-bg":"rgb(57,61,27)","--mfd-warning-bg":"rgb(67,53,25)","--mfd-error-bg":"rgb(68,39,38)","--mfd-success-fg":"#6ccb5f","--mfd-warning-fg":"#fce100","--mfd-error-fg":"#ff99a4","--mfd-scroll-groove":"transparent","--mfd-scroll-thumb":"rgba(144,147,153,0.4)","--mfd-scroll-thumb-hover":"rgba(144,147,153,0.7)","--mfd-slider-groove":"rgba(255,255,255,0.451)","--mfd-window-bg":"rgba(44,44,44,0.94)","--mfd-window-mica":"rgba(38,38,38,0.76)","--mfd-window-border":"rgba(255,255,255,0.09)","--mfd-window-shadow":"0 10px 28px rgba(0,0,0,0.42), 0 2px 6px rgba(0,0,0,0.30)","--mfd-window-shadow-active":"0 22px 56px rgba(0,0,0,0.58), 0 4px 14px rgba(0,0,0,0.40)","--mfd-taskbar-bg":"rgba(32,32,32,0.84)","--mfd-taskbar-border":"rgba(255,255,255,0.07)","--mfd-taskbar-hover":"rgba(255,255,255,0.08)","--mfd-desktop-label":"#ffffff","--mfd-desktop-veil":"linear-gradient(160deg, rgba(0,0,0,0.30), rgba(0,0,0,0.10) 45%, rgba(0,0,0,0.36))"},ue={"--mfd-font":'"Segoe UI", "Microsoft YaHei", "PingFang SC", system-ui, -apple-system, sans-serif',"--mfd-font-size":"14px","--mfd-line-height":"1.5","--mfd-radius-xs":"3px","--mfd-radius-sm":"4px","--mfd-radius":"5px","--mfd-radius-md":"6px","--mfd-radius-lg":"9px","--mfd-radius-pill":"999px","--mfd-duration-fast":"120ms","--mfd-duration-normal":"200ms","--mfd-duration-slow":"400ms","--mfd-ease-fast":"cubic-bezier(0, 0, 0, 1)","--mfd-ease-strong":"cubic-bezier(0.13, 1.62, 0, 0.92)","--mfd-ease-soft":"cubic-bezier(1, 0, 1, 1)","--mfd-ease-out":"cubic-bezier(0.1, 0.9, 0.2, 1)","--mfd-shadow-card":"0 5px 38px rgba(0,0,0,0.08)","--mfd-shadow-flyout":"0 8px 35px rgba(0,0,0,0.16)","--mfd-shadow-dialog":"0 10px 60px rgba(0,0,0,0.28)","--mfd-z-popover":"1000","--mfd-z-dialog":"2000","--mfd-z-toast":"3000"},rt=typeof window<"u"&&window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null;function vt(o){return o==="auto"?rt?.matches?"dark":"light":o==="dark"?"dark":"light"}let xt="light",O="light",N=ot,at=!1;function nt(){if(typeof document>"u")return;const o=document.documentElement,t=vt(O);xt=t;const e=t==="dark"?fe:pe,i=Tt(N)[t];Object.entries(ue).forEach(([s,r])=>o.style.setProperty(s,r)),Object.entries(e).forEach(([s,r])=>o.style.setProperty(s,r)),o.style.setProperty("--mfd-accent",i.PRIMARY),o.style.setProperty("--mfd-accent-dark-1",i.DARK_1),o.style.setProperty("--mfd-accent-dark-2",i.DARK_2),o.style.setProperty("--mfd-accent-dark-3",i.DARK_3),o.style.setProperty("--mfd-accent-light-1",i.LIGHT_1),o.style.setProperty("--mfd-accent-light-2",i.LIGHT_2),o.style.setProperty("--mfd-accent-light-3",i.LIGHT_3),o.setAttribute("data-mfd-theme",t),o.style.colorScheme=t,document.dispatchEvent(new CustomEvent("mfd-themechange",{detail:{mode:t,setting:O,accent:N}}))}const lt={init(o={}){const t=typeof localStorage<"u"?localStorage.getItem("mfd-theme"):null,e=typeof localStorage<"u"?localStorage.getItem("mfd-accent"):null;return O=o.mode||t||"light",o.accent||e?(N=o.accent||e,at=!0):(N=vt(O)==="dark"?gt:ot,at=!1),nt(),rt&&!rt._mfBound&&(rt._mfBound=!0,rt.addEventListener?.("change",()=>{O==="auto"&&nt()})),this},setTheme(o){return O=o,typeof localStorage<"u"&&localStorage.setItem("mfd-theme",o),at||(N=vt(o)==="dark"?gt:ot),nt(),this},toggle(){return this.setTheme(xt==="dark"?"light":"dark")},setAccent(o){return N=o,at=!0,typeof localStorage<"u"&&localStorage.setItem("mfd-accent",o),nt(),this},resetAccent(){return at=!1,typeof localStorage<"u"&&localStorage.removeItem("mfd-accent"),N=vt(O)==="dark"?gt:ot,nt(),this},get theme(){return xt},get setting(){return O},get accent(){return N},get palette(){return Tt(N)[xt]}},g=(o,t="")=>`<path d="${o}" ${t}/>`,yt={chevronDown:g("M6 9l6 6 6-6"),chevronUp:g("M6 15l6-6 6 6"),chevronLeft:g("M15 6l-6 6 6 6"),chevronRight:g("M9 6l6 6-6 6"),chevronDownSmall:g("M8 10l4 4 4-4"),caretDown:'<path d="M7 10h10l-5 6z" fill="currentColor" stroke="none"/>',check:g("M5 13l4 4L19 7"),checkCircle:g("M12 3a9 9 0 100 18 9 9 0 000-18zM8 12l3 3 5-6"),close:g("M6 6l12 12M18 6L6 18"),add:g("M12 5v14M5 12h14"),subtract:g("M5 12h14"),remove:g("M5 12h14"),search:g("M11 4a7 7 0 105.2 11.7L20 19.5M11 4a7 7 0 00-7 7"),more:'<circle cx="5" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/>',moreVertical:'<circle cx="12" cy="5" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.6" fill="currentColor" stroke="none"/>',settings:g("M12 15.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7z")+g("M19.4 15a1.7 1.7 0 00.3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 00-1.9-.3 1.7 1.7 0 00-1 1.6v.2h-4V21a1.7 1.7 0 00-1-1.6 1.7 1.7 0 00-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 00.3-1.9 1.7 1.7 0 00-1.6-1H3V11h.2a1.7 1.7 0 001.6-1 1.7 1.7 0 00-.3-1.9L4.2 8 7 5.2l.1.1a1.7 1.7 0 001.9.3A1.7 1.7 0 0010 4V3.8h4V4a1.7 1.7 0 001 1.6 1.7 1.7 0 001.9-.3l.1-.1L19.8 8l-.1.1a1.7 1.7 0 00-.3 1.9 1.7 1.7 0 001.6 1H21v4h-.2a1.7 1.7 0 00-1.4 1z"),home:g("M4 11l8-7 8 7v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-8zM9 21v-7h6v7"),apps:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5L12 13l8.5-6.5"/>',chat:g("M4 5h16v11H9l-5 4V5z"),calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',person:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0114 0"/>',people:'<circle cx="9" cy="8" r="3"/><path d="M3 19a6 6 0 0112 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14a5 5 0 015 5"/>',heart:g("M12 20s-8-5-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 9c0 6-8 11-8 11z"),star:g("M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9z"),bell:g("M18 16v-5a6 6 0 10-12 0v5l-2 2h16l-2-2zM10 21h4"),sun:g("M12 7a5 5 0 100 10 5 5 0 000-10zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"),moon:g("M20 15.5A8.5 8.5 0 018.5 4a8.5 8.5 0 1011.5 11.5z"),play:'<path d="M8 5l11 7-11 7z" fill="currentColor" stroke="none"/>',pause:'<rect x="7" y="5" width="3.5" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="13.5" y="5" width="3.5" height="14" rx="1" fill="currentColor" stroke="none"/>',refresh:g("M20 11a8 8 0 10-2.3 6.7M20 5v6h-6"),arrowRight:g("M5 12h14M13 6l6 6-6 6"),arrowLeft:g("M19 12H5M11 18l-6-6 6-6"),arrowUp:g("M12 19V5M6 11l6-6 6 6"),arrowDown:g("M12 5v14M6 13l6 6 6-6"),delete:g("M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"),edit:g("M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4"),copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 00-2-2H5a2 2 0 00-2 2v9a2 2 0 002 2h3"/>',save:'<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v6h8V4M8 20v-7h8v7"/>',folder:g("M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z"),file:g("M6 3h8l5 5v13H6zM14 3v5h5"),download:g("M12 3v12M7 11l5 5 5-5M4 20h16"),upload:g("M12 17V5M7 10l5-5 5 5M4 20h16"),info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.2"/>',warning:g("M12 3l10 18H2zM12 9v5M12 17.5v.2"),error:'<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',success:'<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',question:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 0c0 2-2.5 2-2.5 4M12 17v.2"/>',menu:g("M4 7h16M4 12h16M4 17h16"),grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',list:g("M9 6h11M9 12h11M9 18h11M4 6h.2M4 12h.2M4 18h.2"),filter:g("M4 6h16l-6 7v6l-4 2v-8z"),sort:g("M7 4v16M4 17l3 3 3-3M17 20V4M14 7l3-3 3 3"),zoom:'<circle cx="11" cy="11" r="6"/><path d="M15.5 15.5L20 20M9 11h4M11 9v4"/>',fullScreen:g("M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"),minimize:g("M5 12h14"),maximize:'<rect x="5" y="5" width="14" height="14" rx="1"/>',restore:'<rect x="7" y="7" width="12" height="12" rx="1"/><path d="M4 17V5a1 1 0 011-1h12"/>',closeWindow:g("M6 6l12 12M18 6L6 18"),eye:g("M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6z")+'<circle cx="12" cy="12" r="2.5"/>',eyeOff:g("M4 4l16 16M9.5 6.4A10 10 0 0112 6c6 0 10 6 10 6a17 17 0 01-3 3.5M6.2 8.2C3.5 9.9 2 12 2 12s4 6 10 6a9.6 9.6 0 003.6-.7M10 10a2.8 2.8 0 004 4"),lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/>',unlock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 017.5-2"/>',link:g("M10 14a4 4 0 006 .5l2-2a4 4 0 00-5.7-5.7l-1.2 1.2M14 10a4 4 0 00-6-.5l-2 2A4 4 0 0011.7 17l1.2-1.2"),external:g("M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"),code:g("M9 7l-5 5 5 5M15 7l5 5-5 5"),terminal:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M13 15h4"/>',brush:g("M14 4l6 6-8 8H6v-6zM4 20c0-1 1-2 2-2s2 1 2 2H4z"),palette:g("M12 3a9 9 0 000 18c1.5 0 2-1 1.2-2-.8-1 0-2 1.3-2H17a4 4 0 004-4c0-5-4-10-9-10z")+'<circle cx="7.5" cy="11" r="1" fill="currentColor" stroke="none"/><circle cx="10" cy="7" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="7.5" r="1" fill="currentColor" stroke="none"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',history:g("M4 11a8 8 0 112.5 6M4 5v6h6M12 8v4l3 2"),trash:g("M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"),tag:g("M4 12l8-8h7v7l-8 8z")+'<circle cx="15.5" cy="8.5" r="1"/>',bookmark:g("M6 4h12v17l-6-4-6 4z"),thumbUp:g("M7 10v11H4a1 1 0 01-1-1v-9a1 1 0 011-1h3zM7 10l4-7a2 2 0 013 2l-1 5h5a2 2 0 012 2.4l-1.5 7A2 2 0 0117.6 21H7"),camera:'<rect x="3" y="7" width="18" height="14" rx="2"/><circle cx="12" cy="14" r="3.5"/><path d="M8 7l1.5-3h5L16 7"/>',mic:'<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',volume:g("M4 9h4l5-4v14l-5-4H4zM17 9a4 4 0 010 6M19.5 6a8 8 0 010 12"),wifi:g("M2 9a15 15 0 0120 0M5 12.5a10 10 0 0114 0M8.5 16a5 5 0 017 0M12 19.5v.2"),power:g("M12 3v9M6.5 6.5a8 8 0 1011 0"),print:'<path d="M7 8V3h10v5M7 17H5a2 2 0 01-2-2v-5a2 2 0 012-2h14a2 2 0 012 2v5a2 2 0 01-2 2h-2"/><rect x="7" y="14" width="10" height="7" rx="1"/>',cart:'<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M3 4h2l2.5 11h11L21 7H6"/>',emoji:'<circle cx="12" cy="12" r="9"/><path d="M8 14a5 5 0 008 0M9 9h.2M15 9h.2"/>',text:g("M5 6h14M12 6v14M9 20h6"),bold:g("M8 4h5a4 4 0 010 8H8zM8 12h6a4 4 0 010 8H8z"),italic:g("M10 4h8M6 20h8M14 4l-4 16"),underline:g("M7 4v8a5 5 0 0010 0V4M5 20h14"),alignLeft:g("M4 6h16M4 10h10M4 14h16M4 18h10"),image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="M3 17l5-5 4 4 3-3 6 6"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>',replay10:'<path d="M4.5 10a8 8 0 1 1-.3 4"/><path d="M4.5 4.5v5.5H10"/><text x="12" y="16.5" text-anchor="middle" font-size="8" font-weight="600" fill="currentColor" stroke="none">10</text>',forward10:'<path d="M19.5 10a8 8 0 1 0 .3 4"/><path d="M19.5 4.5v5.5H14"/><text x="12" y="16.5" text-anchor="middle" font-size="8" font-weight="600" fill="currentColor" stroke="none">10</text>',rotateLeft:'<path d="M4.5 10a8 8 0 1 1-.3 4"/><path d="M4.5 4.5v5.5H10"/>',rotateRight:'<path d="M19.5 10a8 8 0 1 0 .3 4"/><path d="M19.5 4.5v5.5H14"/>',music:g("M9 18V6l11-2v12M9 18a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0zM20 16a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"),previous:'<path d="M7 5v14" stroke-width="2"/><path d="M19 5L9 12l10 7z" fill="currentColor" stroke="none"/>',next:'<path d="M17 5v14" stroke-width="2"/><path d="M5 5l10 7-10 7z" fill="currentColor" stroke="none"/>',shuffle:g("M4 6h4l9 12h3M17 4l3 2-3 2M4 18h4l3-4M14 10l3-4h3M17 16l3 2-3 2"),repeat:g("M17 3l3 3-3 3M20 6H7a3 3 0 00-3 3v1M7 21l-3-3 3-3M4 18h13a3 3 0 003-3v-1"),album:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3a9 9 0 019 9" opacity=".4"/>',location:g("M12 21s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12z")+'<circle cx="12" cy="9" r="2.5"/>',phone:g("M6 3h4l2 5-2.5 1.5a12 12 0 005 5L16 12l5 2v4a2 2 0 01-2 2A16 16 0 014 6a2 2 0 012-3z"),send:g("M3 11l18-8-8 18-2.5-7.5zM10.5 13.5L21 3"),logout:g("M10 4H5a2 2 0 00-2 2v12a2 2 0 002 2h5M14 8l4 4-4 4M18 12H8"),login:g("M14 4h5a2 2 0 012 2v12a2 2 0 01-2 2h-5M10 8l-4 4 4 4M6 12h10"),help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.6 2.6 0 015 .8c0 2-2.5 2.2-2.5 4.2M12 17.5v.2"/>',feedback:g("M4 5h16v12H9l-5 4zM8 9h8M8 13h5"),rocket:g("M14 4c4 0 6 2 6 6 0 5-6 9-9 10l-3-3c1-3 5-9 6-13zM9 15l-4 1 1-4M14.5 9.5h.2"),sparkle:g("M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 17l.7 1.3L21 19l-1.3.7L19 21l-.7-1.3L17 19l1.3-.7z"),drag:'<circle cx="9" cy="6" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="6" r="1.3" fill="currentColor" stroke="none"/><circle cx="9" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="9" cy="18" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="18" r="1.3" fill="currentColor" stroke="none"/>',windows:'<path d="M4 7.4 11 6v5H4zM12.5 5.8 20.5 4.5V11h-8zM4 12h7v5L4 15.6zM12.5 12h8v6.5L12.5 17z" fill="currentColor" stroke="none"/>',battery:'<rect x="3" y="8" width="15" height="8" rx="2" fill="currentColor" stroke="none"/><rect x="19" y="10.5" width="2" height="3" rx="1" fill="currentColor" stroke="none"/>',tray:g("M4 15h5l1.5 2h3L15 15h5"),translate:'<path d="M4 6h9M8.5 4v2M13 12l4 4M17 16l2 2M14 20l3-3M6 11c0 4 3 7 7 8M10 8c1 4 4 7 8 8"/>',bulb:g("M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5.9 1.1 1 1.6h5c.1-.5.4-1.1 1-1.6A6 6 0 0012 3z"),gripVertical:'<circle cx="12" cy="5" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.3" fill="currentColor" stroke="none"/>'};function v(o,t=16,e=""){const i=yt[o]||yt.question;return`<svg class="mfd-icon ${e}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg>`}function me(o=20){return`<svg class="mfd-win-logo" width="${o}" height="${o}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="2.4" y="2.4" width="9" height="9" rx="0.7" fill="#35C2EF"/>
    <rect x="12.6" y="2.4" width="9" height="9" rx="0.7" fill="#0E9FD9"/>
    <rect x="2.4" y="12.6" width="9" height="9" rx="0.7" fill="#0B8FCE"/>
    <rect x="12.6" y="12.6" width="9" height="9" rx="0.7" fill="#0078C4"/>
  </svg>`}const _=(o,t,e)=>Math.min(e,Math.max(t,o));function be(o="mfd"){return`${o}-${Math.random().toString(36).slice(2,10)}`}function ge(o,t=120){let e;return(...i)=>{clearTimeout(e),e=setTimeout(()=>o(...i),t)}}function h(o=""){return String(o).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function G(o){return o?typeof o.getBoundingClientRect=="function"?o.getBoundingClientRect():o:{top:0,left:0,right:0,bottom:0,width:0,height:0}}function Pt(o){let t=o;const e=new Set;for(;t&&!e.has(t);){if(e.add(t),t.nodeType===1&&t.tagName?.toLowerCase()==="mfd-window"){const r=(t.shadowRoot?.querySelector(".win")||t.shadowRoot?.querySelector(".body")||t).getBoundingClientRect?.();if(r&&r.width>8&&r.height>8)return r}const i=t.getRootNode?.();i&&i.host&&i!==t?t=i.host:t=t.parentElement||(t.parentNode?.nodeType===9?null:t.parentNode)}return null}function Bt(o,t,e={}){const{placement:i="bottom-start",gap:s=6,viewportGap:r=8,flip:a=!0}=e,n=G(o),d=G(t);let p=e.bounds;p&&typeof p.getBoundingClientRect=="function"&&(p=p.getBoundingClientRect()),p||(p={left:r,top:r,right:window.innerWidth-r,bottom:window.innerHeight-r});let[c,f="center"]=i.split("-");const k=M=>M==="top"?n.top-p.top>=d.height+s:M==="bottom"?p.bottom-n.bottom>=d.height+s:M==="left"?n.left-p.left>=d.width+s:M==="right"?p.right-n.right>=d.width+s:!0;if(a&&!k(c)){const M={top:"bottom",bottom:"top",left:"right",right:"left"}[c];k(M)&&(c=M)}let x=0,y=0;return c==="top"||c==="bottom"?(x=c==="top"?n.top-d.height-s:n.bottom+s,f==="start"?y=n.left:f==="end"?y=n.right-d.width:y=n.left+(n.width-d.width)/2):(y=c==="left"?n.left-d.width-s:n.right+s,f==="start"?x=n.top:f==="end"?x=n.bottom-d.height:x=n.top+(n.height-d.height)/2),y=_(y,p.left,Math.max(p.left,p.right-d.width)),x=_(x,p.top,Math.max(p.top,p.bottom-d.height)),{top:x,left:y,placement:`${c}-${f}`}}function D(o,t,e={}){const i={...e};"bounds"in i||(i.bounds=Pt(o));const s=Bt(o,t,i);return t.style.top=`${s.top}px`,t.style.left=`${s.left}px`,t.dataset.placement=s.placement,s}function Z(o){const t=()=>o();return window.addEventListener("scroll",t,!0),window.addEventListener("resize",t),()=>{window.removeEventListener("scroll",t,!0),window.removeEventListener("resize",t)}}function J(o,t,e,i={}){if(!e)return;const s=i.size||12,r=s/2,a=i.edge||10,n=(t.dataset.placement||"bottom-start").split("-")[0],d=G(o),p=G(t);if(e.dataset.side=n,e.style.top="",e.style.bottom="",e.style.left="",e.style.right="",n==="top"||n==="bottom"){const c=d.left+d.width/2;e.style.left=`${_(c-p.left-r,a,Math.max(a,p.width-s-a))}px`,n==="top"?e.style.bottom=`${-r}px`:e.style.top=`${-r}px`}else{const c=d.top+d.height/2;e.style.top=`${_(c-p.top-r,a,Math.max(a,p.height-s-a))}px`,n==="left"?e.style.right=`${-r}px`:e.style.left=`${-r}px`}}function F(o,t,e={}){const i=e.ignore||[],s=e.event||"pointerdown",r=a=>{const n=a.composedPath?.()||[];n.includes(o)||i.some(d=>n.includes(d)||d?.contains?.(a.target))||t(a)};return document.addEventListener(s,r,!0),()=>document.removeEventListener(s,r,!0)}function ve(o){if(!o)return!1;const t=o.tagName?.toLowerCase();return t==="input"||t==="textarea"||o.isContentEditable}function xe(o,t){const e=Number(o);return Number.isFinite(e)?t==null?String(e):e.toFixed(t):"0"}function ye(o,t=1){const e=String(o).replace("#",""),i=e.length===3?e.split("").map(n=>n+n).join(""):e,s=parseInt(i.slice(0,2),16)||0,r=parseInt(i.slice(2,4),16)||0,a=parseInt(i.slice(4,6),16)||0;return`rgba(${s}, ${r}, ${a}, ${t})`}function we(o){return o?(o.trim().startsWith("<"),o):""}function q(o,t,e){o=(o%360+360)%360;const i=e*t,s=i*(1-Math.abs(o/60%2-1)),r=e-i;let a=0,n=0,d=0;return o<60?[a,n,d]=[i,s,0]:o<120?[a,n,d]=[s,i,0]:o<180?[a,n,d]=[0,i,s]:o<240?[a,n,d]=[0,s,i]:o<300?[a,n,d]=[s,0,i]:[a,n,d]=[i,0,s],{r:Math.round((a+r)*255),g:Math.round((n+r)*255),b:Math.round((d+r)*255)}}function It(o,t,e){o/=255,t/=255,e/=255;const i=Math.max(o,t,e),s=Math.min(o,t,e),r=i-s;let a=0;return r&&(i===o?a=(t-e)/r%6:i===t?a=(e-o)/r+2:a=(o-t)/r+4,a*=60,a<0&&(a+=360)),{h:a,s:i?r/i:0,v:i}}function Hi(o,t,e){const i=(1-Math.abs(2*e-1))*t,s=i*(1-Math.abs(o/60%2-1)),r=e-i/2;let a=0,n=0,d=0;return o<60?[a,n,d]=[i,s,0]:o<120?[a,n,d]=[s,i,0]:o<180?[a,n,d]=[0,i,s]:o<240?[a,n,d]=[0,s,i]:o<300?[a,n,d]=[s,0,i]:[a,n,d]=[i,0,s],{r:(a+r)*255,g:(n+r)*255,b:(d+r)*255}}function W(o){const t=String(o||"").trim();let e=0,i=0,s=0,r=1,a;if(a=t.match(/^#([0-9a-f]{3,8})$/i)){let n=a[1];(n.length===3||n.length===4)&&(n=n.split("").map(d=>d+d).join("")),e=parseInt(n.slice(0,2),16)||0,i=parseInt(n.slice(2,4),16)||0,s=parseInt(n.slice(4,6),16)||0,n.length>=8&&(r=(parseInt(n.slice(6,8),16)||0)/255)}else if(a=t.match(/^rgba?\(([^)]+)\)$/i)){const n=a[1].split(/[\s,/]+/).filter(Boolean).map(Number);e=n[0]||0,i=n[1]||0,s=n[2]||0,n[3]!=null&&(r=X(n[3],1))}else if(a=t.match(/^hsla?\(([^)]+)\)$/i)){const n=a[1].split(/[\s,/]+/).filter(Boolean),d=Hi(Number(n[0])||0,X(n[1],1),X(n[2],1));e=d.r,i=d.g,s=d.b,n[3]!=null&&(r=X(n[3],1))}else if(a=t.match(/^hsva?\(([^)]+)\)$/i)){const n=a[1].split(/[\s,/]+/).filter(Boolean),d=q(Number(n[0])||0,X(n[1],1),X(n[2],1));e=d.r,i=d.g,s=d.b,n[3]!=null&&(r=X(n[3],1))}else return{h:180,s:1,v:1,a:1};return{...It(e,i,s),a:_(r,0,1)}}function X(o,t=100){const e=parseFloat(o);return Number.isFinite(e)?String(o).includes("%")?e/100:e/t:1}function I({h:o,s:t,v:e,a:i=1},s="hex"){const{r,g:a,b:n}=q(o,t,e),d=p=>Math.round(p).toString(16).padStart(2,"0");if(s==="rgb")return i<1?`rgba(${r}, ${a}, ${n}, ${+i.toFixed(2)})`:`rgb(${r}, ${a}, ${n})`;if(s==="hsl"){const p=Math.max(r,a,n)/255,c=Math.min(r,a,n)/255,f=p-c;let k=(p+c)/2,x=f===0?0:f/(1-Math.abs(2*k-1));const y=Math.round(o),M=E=>`${Math.round(E*100)}%`;return i<1?`hsla(${y}, ${M(x)}, ${M(k)}, ${+i.toFixed(2)})`:`hsl(${y}, ${M(x)}, ${M(k)})`}if(s==="hsv"){const p=c=>`${Math.round(c*100)}%`;return i<1?`hsva(${Math.round(o)}, ${p(t)}, ${p(e)}, ${+i.toFixed(2)})`:`hsv(${Math.round(o)}, ${p(t)}, ${p(e)})`}return`#${d(r)}${d(a)}${d(n)}`}const dt="repeating-conic-gradient(#c8c8c8 0% 25%, #fff 0% 50%) 50% / 12px 12px",Ni={primary:"primary",outline:"default",subtle:"transparent",transparent:"transparent","filled-lighter":"default","filled-darker":"default",accent:"primary"};function ct(o,t){if(t)return t;const e=o.getAttribute("appearance");return e&&Ni[e]||"default"}function Dt(o){return o.has("pill")||o.getAttribute("shape")==="circular"}const Ft=["appearance","shape"],ji=Object.freeze(Object.defineProperty({__proto__:null,OFFICIAL_COMPAT_ATTRS:Ft,applyPopoverPosition:D,checkerboard:dt,clamp:_,debounce:ge,escapeHtml:h,findWindowBounds:Pt,formatColor:I,getRect:G,hexToRgba:ye,hsvToRgb:q,isEditable:ve,localeNumber:xe,officialPill:Dt,officialVariant:ct,onClickOutside:F,parseColor:W,parseIcon:we,placeArrow:J,placePopover:Bt,rgbToHsv:It,uid:be,watchPopoverScroll:Z},Symbol.toStringTag,{value:"Module"})),ke="mfd-autobar-style";function Oi(o){if(!o||o.querySelector?.("#"+ke))return;const t=document.createElement("style");t.id=ke,t.textContent=$e,o.nodeType===9?o.head.appendChild(t):o.insertBefore(t,o.firstChild)}const $e=`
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
`,Wi={vertical:{offset:"offsetHeight",scroll:"scrollTop",scrollSize:"scrollHeight",client:"clientHeight",size:"height",axis:"Y",clientPos:"clientY",dir:"top"},horizontal:{offset:"offsetWidth",scroll:"scrollLeft",scrollSize:"scrollWidth",client:"clientWidth",size:"width",axis:"X",clientPos:"clientX",dir:"left"}};function T(o,t,e={}){if(!o||!t)return{detach(){},update(){},remount(){}};const i=o.getRootNode();Oi(i),o.classList.add("mfd-ab-scroll");const s=!!e.fixed;!s&&getComputedStyle(t).position==="static"&&(t.style.position="relative");const r=s?i:t,a=[];e.vertical!==!1&&a.push("vertical"),e.horizontal!==!1&&a.push("horizontal");const n={},d=A=>{const S=document.createElement("div");S.className=`mfd-ab ${A}${s?" fixed":""}`;const L=document.createElement("div");return L.className="mfd-ab-thumb",S.appendChild(L),r.appendChild(S),{bar:S,thumb:L,map:Wi[A]}};for(const A of a)n[A]=d(A);const p=!!e.gutter;p&&o.classList.add("mfd-ab-gutter");const c=A=>e.persist===!0||!!e.persist&&typeof e.persist=="object"&&!!e.persist[A],f=()=>{p&&a.includes("vertical")&&o.classList.toggle("mfd-ab-has-v",o.scrollHeight>o.clientHeight+1),p&&a.includes("horizontal")&&o.classList.toggle("mfd-ab-has-h",o.scrollWidth>o.clientWidth+1);for(const A of a){const{bar:S,thumb:L,map:$}=n[A];if(c(A)&&S.classList.toggle("show",o[$.scrollSize]>o[$.client]+1),s){const z=o.getBoundingClientRect();A==="vertical"?(S.style.top=`${z.top+2}px`,S.style.right=`${Math.max(0,window.innerWidth-z.right-2)}px`,S.style.bottom=`${Math.max(0,window.innerHeight-z.bottom-2)}px`):(S.style.left=`${z.left+2}px`,S.style.right=`${Math.max(0,window.innerWidth-z.right-2)}px`,S.style.bottom=`${Math.max(0,window.innerHeight-z.bottom-2)}px`)}const B=o[$.client]*100/(o[$.scrollSize]||1);L.style[$.size]=B<100?`${B}%`:"";const C=o[$.scroll]*100/(o[$.client]||1);L.style.transform=`translate${$.axis}(${C}%)`}},k=()=>f();o.addEventListener("scroll",k,{passive:!0});const x=()=>{for(const A of a)c(A)||n[A].bar.classList.add("show")},y=()=>{if(!E)for(const A of a)c(A)||n[A].bar.classList.remove("show")},M=s?o:t;M.addEventListener("mouseenter",x),M.addEventListener("mouseleave",y);let E=null;const Y=()=>{E&&(E.bar.classList.remove("dragging"),document.removeEventListener("mousemove",it),document.removeEventListener("mouseup",st),document.onselectstart=null,E=null)},it=A=>{if(!E)return;const{bar:S,thumb:L,map:$}=E,B=E.grab,C=(S.getBoundingClientRect()[$.dir]-A[$.clientPos])*-1,z=L[$.offset]-B,bt=(C-z)*100/(S[$.offset]||1);o[$.scroll]=bt*o[$.scrollSize]/100},st=()=>Y(),mt=[];for(const A of a){const{bar:S,thumb:L,map:$}=n[A],B=z=>{z.ctrlKey||z.button===2||(z.stopImmediatePropagation(),z.preventDefault(),E={bar:S,thumb:L,map:$},E.grab=L[$.offset]-(z[$.clientPos]-L.getBoundingClientRect()[$.dir]),S.classList.add("dragging"),document.addEventListener("mousemove",it),document.addEventListener("mouseup",st),document.onselectstart=()=>!1)},C=z=>{if(z.target===L)return;const bt=Math.abs(z.target.getBoundingClientRect()[$.dir]-z[$.clientPos]),ae=L[$.offset]/2,ne=(bt-ae)*100/(S[$.offset]||1);o[$.scroll]=ne*o[$.scrollSize]/100};L.addEventListener("mousedown",B),S.addEventListener("mousedown",C),mt.push([L,"mousedown",B],[S,"mousedown",C])}let K;typeof ResizeObserver<"u"&&(K=new ResizeObserver(()=>f()),K.observe(o),o.firstElementChild&&K.observe(o.firstElementChild));const Ct=()=>f();return window.addEventListener("resize",Ct),requestAnimationFrame(f),{update:f,remount(){for(const A of a){const S=n[A],L=d(A);S.bar.remove(),n[A]=L;const{bar:$,thumb:B,map:C}=L;B.addEventListener("mousedown",z=>{z.ctrlKey||z.button===2||(z.stopImmediatePropagation(),z.preventDefault(),E={bar:$,thumb:B,map:C},E.grab=B[C.offset]-(z[C.clientPos]-B.getBoundingClientRect()[C.dir]),$.classList.add("dragging"),document.addEventListener("mousemove",it),document.addEventListener("mouseup",st),document.onselectstart=()=>!1)}),$.addEventListener("mousedown",z=>{if(z.target===B)return;const bt=Math.abs(z.target.getBoundingClientRect()[C.dir]-z[C.clientPos]),ae=B[C.offset]/2,ne=(bt-ae)*100/($[C.offset]||1);o[C.scroll]=ne*o[C.scrollSize]/100})}f()},detach(){Y(),o.removeEventListener("scroll",k),M.removeEventListener("mouseenter",x),M.removeEventListener("mouseleave",y),mt.forEach(([A,S,L])=>A.removeEventListener(S,L)),K?.disconnect(),window.removeEventListener("resize",Ct),Object.values(n).forEach(({bar:A})=>A.remove()),o.classList.remove("mfd-ab-scroll","mfd-ab-gutter","mfd-ab-has-v","mfd-ab-has-h")}}}const ht=(o,t=16)=>o?o.trim().startsWith("<")?o:v(o,t):"",Yi=`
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
`;class H extends b{static get observedAttributes(){return["variant","checked","disabled","loading","icon","icon-right","size","icon-only","type","href","title",...Ft]}constructor(){super(),this.type=this.getAttribute("type")||"button"}connectedCallback(){!this.hasAttribute("variant")&&this.getAttribute("appearance")&&this.setAttribute("variant",ct(this,null)),super.connectedCallback()}sync(t){t==="appearance"&&!this.hasAttribute("variant")&&this.getAttribute("appearance")&&this.setAttribute("variant",ct(this,null))}html(){const t=ct(this,this.getAttribute("variant")),e=Dt(this)&&!this.hasAttribute("variant"),i=ht(this.getAttribute("icon"),16),s=ht(this.getAttribute("icon-right"),16),r=this.has("loading"),a=t==="dropdown"?v("chevronDownSmall",14):"";return`<style>${u}${Yi}${e?":host .btn{border-radius:var(--mfd-radius-pill);padding-inline:16px}":""}</style>
      <button class="btn" part="button" type="${this.getAttribute("type")||"button"}"
        aria-pressed="${this.has("checked")&&t==="toggle"}"
        title="${h(this.getAttribute("title")||"")}">
        ${r?'<span class="spinner"></span>':i?`<span class="ico">${i}</span>`:""}
        <slot></slot>${s?`<span class="ico">${s}</span>`:""}${a?`<span class="chev">${a}</span>`:""}
      </button>`}bind(){const t=this.$(".btn");t&&(this.has("disabled")||this.has("loading")?t.setAttribute("disabled",""):t.removeAttribute("disabled"),t.addEventListener("click",e=>{if(this.has("disabled")||this.has("loading")){e.preventDefault(),e.stopPropagation();return}this.getAttribute("variant")==="toggle"&&(this.toggleAttribute("checked",!this.has("checked")),this.emit("change",{checked:this.has("checked")})),this.emit("mfd-click",{originalEvent:e}),this.getAttribute("type")==="submit"&&this.closest("form")?.requestSubmit?.()}))}}m("mfd-button",H);class wt extends H{static get observedAttributes(){return[...H.observedAttributes,"icon-only"]}html(){return super.html().replace("</style>",`
      :host { width: 32px; }
      .btn { width: 32px; padding: 0; gap: 0; background: transparent; border-color: transparent; }
      .btn slot { display: none; }
      .btn .ico { margin: 0; }
      :host(:not([disabled])) .btn:hover { background: var(--mfd-hover-color); }
      :host(:not([disabled])) .btn:active { background: var(--mfd-press-color); }
      :host([variant="primary"]) .btn { background: var(--mfd-accent); border-color: var(--mfd-accent); }
      </style>`)}}m("mfd-icon-button",wt);const Vi=`
  :host { display: inline-flex; align-items: center; justify-content: center; flex: none; line-height: 0; color: inherit; }
  :host svg { width: var(--mfd-icon-size, 20px); height: var(--mfd-icon-size, 20px); }
`;class _e extends b{static get observedAttributes(){return["icon","size"]}html(){const t=this.getAttribute("icon")||"",e=this.getNum("size",20);return`<style>${u}${Vi}</style><span style="--mfd-icon-size:${e}px">${t?v(t,e):""}</span>`}}m("mfd-icon",_e);const Me=`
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
`;class j extends b{static get observedAttributes(){return["value","placeholder","type","disabled","readonly","clearable","prefix-icon","suffix-icon","password","size","maxlength","name","autofocus","no-border","label"]}get value(){return this.getAttribute("value")??""}set value(t){const e=String(t??"");this.getAttribute("value")!==e&&this.setAttribute("value",e);const i=this.$("input");i&&i.value!==e&&(i.value=e)}html(){const t=this.has("password")?"password":this.getAttribute("type")||"text",e=ht(this.getAttribute("prefix-icon"),16),i=ht(this.getAttribute("suffix-icon"),16),s=this.getAttribute("label"),r=this.has("clearable");return this._clearableRendered=r,`<style>${u}${Me}</style>
      <label class="wrap ${this.has("disabled")?"disabled":""} ${this.value?"has-value":""}">
        ${e?`<span class="affix">${e}</span>`:""}
        ${s?`<span class="affix">${h(s)}</span>`:""}
        <input data-focus-id type="${t}" part="input"
          value="${h(this.value)}"
          placeholder="${h(this.getAttribute("placeholder")||"")}"
          ${this.has("disabled")?"disabled":""}
          ${this.has("readonly")?"readonly":""}
          ${this.getAttribute("maxlength")?`maxlength="${this.getAttribute("maxlength")}"`:""}
          ${this.getAttribute("name")?`name="${h(this.getAttribute("name"))}"`:""}
          autocomplete="off" spellcheck="false" />
        ${i?`<span class="affix">${i}</span>`:""}
        ${r?`<span class="action" data-clear role="button" aria-label="清空">${v("close",12)}</span>`:""}
        ${this.has("password")?`<span class="action" data-reveal role="button" aria-label="显示密码">${v("eye",15)}</span>`:""}
      </label>`}update(){if(!this._connected)return;const t=this.$("input");if(!t)return this.render();const e=this.value;if(this.has("clearable")!==this._clearableRendered)return this.render();t.value!==e&&(t.value=e),this.$(".wrap")?.classList.toggle("has-value",!!e)}bind(){const t=this.$(".wrap"),e=this.$("input");e&&(e.addEventListener("focus",()=>t.classList.add("focus")),e.addEventListener("blur",()=>t.classList.remove("focus")),e.addEventListener("input",()=>{this.value=e.value,this.emit("input",{value:e.value}),this.emit("update:modelValue",{value:e.value})}),e.addEventListener("change",()=>this.emit("change",{value:e.value})),e.addEventListener("keydown",i=>{i.key==="Enter"&&this.emit("search",{value:e.value})}),this.$("[data-clear]")?.addEventListener("click",()=>{this.value="",e.value="",e.focus(),this.emit("input",{value:""}),this.emit("change",{value:""}),this.emit("update:modelValue",{value:""})}),this.$("[data-reveal]")?.addEventListener("click",i=>{const s=e.type==="password"?"text":"password";e.type=s,i.currentTarget.innerHTML=v(s==="password"?"eye":"eyeOff",15)}),this.has("autofocus")&&requestAnimationFrame(()=>e.focus()))}focus(){this.$("input")?.focus()}}m("mfd-input",j);class Ae extends j{static get observedAttributes(){return[...j.observedAttributes,"rows","auto-size","fill"]}html(){const t=this.getAttribute("rows")||"3",e=this.has("fill");return`<style>${u}${Me}
      :host { display: block; }
      .wrap { position: relative; height: auto; min-height: 32px; padding: 6px 10px; align-items: flex-start; }
      textarea { min-height: ${Number(t)*21+12}px; height: auto; resize: vertical; line-height: 21px; }
      .affix, .action { margin-top: 2px; }
      /* fill：撑满父容器高度，textarea 自身滚动（配自绘滚动条） */
      ${e?`:host { height: 100%; }
      .wrap { height: 100%; box-sizing: border-box; }
      textarea { height: 100%; min-height: 0; resize: none; }`:""}
    </style>
      <div class="wrap ${this.has("disabled")?"disabled":""} ${this.value?"has-value":""}">
        <textarea data-focus-id part="input" rows="${t}"
          placeholder="${h(this.getAttribute("placeholder")||"")}"
          ${this.has("disabled")?"disabled":""}
          ${this.has("readonly")?"readonly":""}>${h(this.value)}</textarea>
        ${this.has("clearable")?`<span class="action" data-clear role="button" aria-label="清空">${v("close",12)}</span>`:""}
      </div>`}update(){const t=this.$("textarea");if(!t)return this.render();t.value!==this.value&&(t.value=this.value),this.$(".wrap")?.classList.toggle("has-value",!!this.value)}bind(){const t=this.$(".wrap"),e=this.$("textarea");e.addEventListener("focus",()=>t.classList.add("focus")),e.addEventListener("blur",()=>t.classList.remove("focus")),e.addEventListener("input",()=>{this.value=e.value,this.emit("input",{value:e.value}),this.emit("update:modelValue",{value:e.value}),this.has("auto-size")&&(e.style.height="auto",e.style.height=`${e.scrollHeight}px`),this._autoScrollbar?.update()}),e.addEventListener("change",()=>this.emit("change",{value:e.value})),this.$("[data-clear]")?.addEventListener("click",()=>{this.value="",e.value="",this.emit("input",{value:""}),this.emit("update:modelValue",{value:""})}),this._autoScrollbar?.detach(),this._autoScrollbar=T(e,t,{vertical:!0,horizontal:!1})}disconnectedCallback(){super.disconnectedCallback(),this._autoScrollbar?.detach(),this._autoScrollbar=null}}m("mfd-textarea",Ae);class Ht extends j{static get observedAttributes(){return[...j.observedAttributes,"placeholder"]}connectedCallback(){this.hasAttribute("clearable")||this.setAttribute("clearable",""),super.connectedCallback()}html(){return super.html().replace("<style>",`<style>
      :host { display: inline-flex; width: 240px; }
      .wrap { background: var(--mfd-surface-active); border-bottom-color: var(--mfd-border); }
    `).replace('placeholder=""','placeholder="搜索"')}bind(){super.bind?.();const t=this.$("input");t&&!t.placeholder&&(t.placeholder="搜索")}}m("mfd-search-box",Ht);const qi=`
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
`;class Nt extends b{static get observedAttributes(){return["checked","indeterminate","disabled","value","name"]}get checked(){return this.has("checked")}set checked(t){t?this.setAttribute("checked",""):this.removeAttribute("checked")}html(){const t=this.has("checked"),e=this.has("indeterminate");return`<style>${u}${qi}</style>
      <div class="root ${t?"on":""} ${e?"ind":""} ${this.has("disabled")?"disabled":""}"
        role="checkbox" tabindex="0" aria-checked="${e?"mixed":t}">
        <span class="box">${v(e?"subtract":"check",13)}</span>
        <span class="label"><slot></slot></span>
      </div>`}bind(){const t=this.$(".root"),e=()=>{this.has("disabled")||(this.checked=!this.checked,this.removeAttribute("indeterminate"),this.emit("change",{checked:this.checked,value:this.getAttribute("value")}),this.emit("update:modelValue",{value:this.checked}))};t.addEventListener("click",e),t.addEventListener("keydown",i=>{(i.key===" "||i.key==="Enter")&&(i.preventDefault(),e())})}}m("mfd-checkbox",Nt);const Xi=`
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
`;class jt extends b{static get observedAttributes(){return["checked","disabled","name","value"]}get checked(){return this.has("checked")}set checked(t){t?this.setAttribute("checked",""):this.removeAttribute("checked")}html(){return`<style>${u}${Xi}</style>
      <div class="root ${this.has("checked")?"on":""} ${this.has("disabled")?"disabled":""}"
        role="radio" tabindex="0" aria-checked="${this.has("checked")}">
        <span class="dot"></span><span class="label"><slot></slot></span>
      </div>`}bind(){this.$(".root").addEventListener("click",()=>this.check()),this.$(".root").addEventListener("keydown",t=>{(t.key===" "||t.key==="Enter")&&(t.preventDefault(),this.check())})}check(){if(this.has("disabled"))return;const t=this.getAttribute("name");t&&document.querySelectorAll(`mfd-radio[name="${CSS.escape(t)}"]`).forEach(e=>{e!==this&&e.removeAttribute("checked")}),this.checked=!0,this.emit("change",{checked:!0,value:this.getAttribute("value")??this.textContent})}}m("mfd-radio",jt);const Ui=`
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
`;class ze extends b{static get observedAttributes(){return["checked","disabled","checked-text","unchecked-text","name"]}get checked(){return this.has("checked")}set checked(t){t?this.setAttribute("checked",""):this.removeAttribute("checked")}html(){const t=this.getAttribute("checked-text"),e=this.getAttribute("unchecked-text");return`<style>${u}${Ui}</style>
      <div class="root ${this.has("checked")?"on":""} ${this.has("disabled")?"disabled":""}"
        role="switch" aria-checked="${this.has("checked")}" tabindex="0">
        <span class="track"><span class="knob"></span></span>
        ${t||e?`<span class="text">${h(this.has("checked")?t||"":e||"")}</span>`:""}
      </div>`}bind(){const t=this.$(".root"),e=()=>{this.has("disabled")||(this.checked=!this.checked,this.emit("change",{checked:this.checked}),this.emit("update:modelValue",{value:this.checked}))};t.addEventListener("click",e),t.addEventListener("keydown",i=>{(i.key===" "||i.key==="Enter")&&(i.preventDefault(),e())})}}m("mfd-switch",ze);const Ki=`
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
`;class Se extends b{static get observedAttributes(){return["value","min","max","step","disabled","hollow","show-tip","range"]}get value(){return this.getAttribute("value")??String(this.getNum("min",0))}set value(t){this.setAttribute("value",String(t))}_geometry(){const t=this.getNum("min",0),e=this.getNum("max",100),i=String(this.value).split(",").map(Number);let s=_(i[0]??t,t,e),r=this.has("range")?_(i[1]??e,t,e):s;r<s&&([s,r]=[r,s]);const a=this.has("hollow")?11:8,n=this.getBoundingClientRect().width||200,d=Math.max(1,n-a*2);return{min:t,max:e,a:s,b:r,pad:a,usable:d,pct:c=>_((c-t)/(e-t||1),0,1)}}html(){const{a:t,b:e,pad:i,usable:s,pct:r}=this._geometry(),a=f=>`calc(${i}px + (100% - ${i*2}px) * ${r(f)})`,n=f=>this.has("show-tip")?`<span class="tip" data-tip>${f}</span>`:"",d=this.has("range"),p=d?a(t):`${i}px`,c=d?`calc((100% - ${i*2}px) * ${r(e)-r(t)})`:`calc((100% - ${i*2}px) * ${r(t)})`;return`<style>${u}${Ki}</style>
      <div class="root" role="slider" tabindex="0" aria-valuemin="${this.getNum("min",0)}"
        aria-valuemax="${this.getNum("max",100)}" aria-valuenow="${t}">
        <div class="track"></div>
        <div class="fill" style="left:${p};width:${c}"></div>
        <div class="handle" data-index="0" style="left:${a(t)}"><span class="knob"></span>${n(t)}</div>
        ${this.has("range")?`<div class="handle" data-index="1" style="left:${a(e)}"><span class="knob"></span>${n(e)}</div>`:""}
      </div>`}sync(t){["range","hollow","show-tip","disabled","min","max","step"].includes(t)&&this.render()}update(){this._connected&&this._applyPositions()}_applyPositions(){const{a:t,b:e,pad:i,usable:s,pct:r}=this._geometry(),a=this.$(".fill"),n=this.$$(".handle"),d=this.$$("[data-tip]");if(!a||!n.length)return;const p=i+r(t)*s,c=i+r(e)*s,f=this.has("range");a.style.left=f?`${p}px`:`${i}px`,a.style.width=`${Math.max(0,f?c-p:p-i)}px`,n[0].style.left=`${p}px`,n[0].setAttribute("aria-valuenow",String(t)),n[1]&&(n[1].style.left=`${c}px`),d.forEach((k,x)=>{k.textContent=String(x===0?t:e)})}_setValue(t,e){const{min:i,max:s,a:r,b:a,pad:n,usable:d}=this._geometry(),p=this.getBoundingClientRect(),c=_((t-p.left-n)/d,0,1),f=this.getNum("step",1)||1,k=i+c*(s-i),x=_(Math.round(k/f)*f,i,s);let y=r,M=a;this.has("range")?e===0?y=Math.min(x,a):M=Math.max(x,r):y=x,this.value=this.has("range")?`${y},${M}`:String(y),this.emit("input",{value:this.has("range")?[y,M]:y}),this._applyPositions()}bind(){const t=this.$(".root");if(!t||this.has("disabled"))return;this._applyPositions();let e=0;t.addEventListener("pointerdown",i=>{if(this.has("disabled"))return;i.preventDefault();const s=i.target.closest?.(".handle");if(s)e=Number(s.dataset.index);else if(this.has("range")){const n=this.$$(".handle"),d=Math.abs(i.clientX-n[0].getBoundingClientRect().left-11),p=Math.abs(i.clientX-n[1].getBoundingClientRect().left-11);e=d<=p?0:1}else e=0;const r=n=>this._setValue(n.clientX,e),a=()=>{this.removeEventListener("pointermove",r),this.removeEventListener("pointerup",a),this.removeEventListener("pointercancel",a);try{this.releasePointerCapture(i.pointerId)}catch{}this.emit("change",{value:this.value})};try{this.setPointerCapture(i.pointerId)}catch{}this.addEventListener("pointermove",r),this.addEventListener("pointerup",a),this.addEventListener("pointercancel",a),this._setValue(i.clientX,e)}),t.addEventListener("keydown",i=>{const{min:s,max:r,a}=this._geometry(),n=this.getNum("step",1)||1;let d=a;if(i.key==="ArrowRight"||i.key==="ArrowUp")d=_(d+n,s,r);else if(i.key==="ArrowLeft"||i.key==="ArrowDown")d=_(d-n,s,r);else return;i.preventDefault(),this.value=String(d),this.emit("change",{value:d})}),!this._resizeObserver&&typeof ResizeObserver<"u"&&(this._resizeObserver=new ResizeObserver(()=>this._applyPositions()),this._resizeObserver.observe(this))}disconnectedCallback(){super.disconnectedCallback(),this._resizeObserver?.disconnect(),this._resizeObserver=null}}m("mfd-slider",Se);const Gi=`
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
`;class Ee extends b{static get observedAttributes(){return["value","min","max","step","decimals","disabled"]}get value(){return Number(this.getAttribute("value")||0)}set value(t){this.setAttribute("value",String(t))}html(){const t=this.getNum("decimals",0),e=this.value.toFixed(t);return`<style>${u}${Gi}</style>
      <div class="wrap">
        <mfd-input part="input" value="${e}" ${this.has("disabled")?"disabled":""}></mfd-input>
        <div class="steps">
          <button class="step" data-step="1" tabindex="-1">${v("chevronUp",12)}</button>
          <button class="step" data-step="-1" tabindex="-1">${v("chevronDown",12)}</button>
        </div>
      </div>`}bind(){const t=this.$("mfd-input"),e=i=>{const s=this.getNum("min",-1/0),r=this.getNum("max",1/0);this.getNum("step",1);const a=this.getNum("decimals",0),n=Number(Number(_(i,s,r)).toFixed(a));this.value=n,t.value=n.toFixed(a),this.emit("input",{value:n}),this.emit("change",{value:n})};t.addEventListener("input",i=>{const s=parseFloat(i.detail.value);Number.isFinite(s)&&(this.value=s,this.emit("input",{value:s}))}),t.addEventListener("change",i=>e(parseFloat(i.detail.value))),this.$$(".step").forEach(i=>i.addEventListener("click",()=>{e(this.value+Number(i.dataset.step)*(this.getNum("step",1)||1))}))}}m("mfd-spin-box",Ee);const Le=`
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
`;class Q extends b{static get observedAttributes(){return["value","placeholder","disabled","editable","name","auto-width"]}constructor(){super(),this._options=[]}get options(){return this._options||[]}set options(t){this._options=Array.isArray(t)?t:[],this._connected&&this._rendered&&this.render()}get value(){return this.getAttribute("value")??""}set value(t){this.setAttribute("value",String(t??""))}_currentLabel(){const t=this.options.find(e=>String(e.value??e)===String(this.value));return t?t.label??t.value??t:this.value}html(){const t=this._currentLabel(),e=this.options.map(s=>{const r=String(s.value??s),a=String(s.label??s.value??s),n=h(a),d=s.desc?`<span class="opt-desc">${h(String(s.desc))}</span>`:"";return`<li class="opt ${d?"with-desc":""} ${r===String(this.value)?"active":""}" data-value="${h(r)}" title="${n}"><span class="opt-label">${n}</span>${d}${r===String(this.value)?`<span class="check">${v("check",14)}</span>`:""}</li>`}).join(""),i=String(t||this.getAttribute("placeholder")||"");return`<style>${u}${Le}</style>
      <div class="root">
        <div class="control" role="combobox" tabindex="0" aria-expanded="false">
          ${this.has("editable")?`<input data-focus-id value="${h(String(t||""))}" placeholder="${h(this.getAttribute("placeholder")||"")}" />`:`<span class="text ${t?"":"placeholder"}" title="${h(i)}">${h(i)}</span>`}
          <span class="arrow">${v("chevronDown",14)}</span>
        </div>
        <ul class="pop" hidden>${e}</ul>
      </div>`}sync(t){t!=="value"&&this.render()}_placePop(t,e){D(t,e,{placement:this.has("auto-width")?"bottom-end":"bottom-start"}),this._autoScrollbar?.update()}_watchPopPosition(t,e){this._unwatchPopPosition(),this._reposition=()=>{e.hidden||this._placePop(t,e)},window.addEventListener("scroll",this._reposition,!0),window.addEventListener("resize",this._reposition)}_unwatchPopPosition(){this._reposition&&(window.removeEventListener("scroll",this._reposition,!0),window.removeEventListener("resize",this._reposition),this._reposition=null)}disconnectedCallback(){super.disconnectedCallback(),this._unwatchPopPosition(),this._autoScrollbar?.detach(),this._autoScrollbar=null}update(){if(!this._connected)return;const t=String(this._currentLabel()||""),e=this.$("input");if(e)!(e.getRootNode()?.activeElement===e)&&e.value!==t&&(e.value=t);else{const i=this.$(".text");if(i){const s=t||this.getAttribute("placeholder")||"";i.textContent=s,i.title=s,i.classList.toggle("placeholder",!t)}}this.$$(".opt").forEach(i=>{const s=i.dataset.value===String(this.value);i.classList.toggle("active",s),s&&!i.querySelector(".check")?i.insertAdjacentHTML("beforeend",`<span class="check">${v("check",14)}</span>`):s||i.querySelector(".check")?.remove()})}bind(){this._unwatchPopPosition();const t=this.$(".control"),e=this.$(".pop"),i=this.$("input"),s=()=>{this.has("disabled")||!e.hidden||(e.hidden=!1,t.classList.add("open"),t.setAttribute("aria-expanded","true"),e.style.width=this.has("auto-width")?"":`${t.getBoundingClientRect().width}px`,this._placePop(t,e),this._watchPopPosition(t,e),this._outside=F(this,()=>r(),{ignore:[e]}))},r=()=>{e.hidden=!0,t.classList.remove("open"),t.setAttribute("aria-expanded","false"),this._unwatchPopPosition(),typeof this._outside=="function"&&(this._outside(),this._outside=null)};t.addEventListener("click",a=>{a.target!==i&&s()}),t.addEventListener("keydown",a=>{(a.key==="ArrowDown"||a.key==="Enter")&&(a.preventDefault(),s()),a.key==="Escape"&&r()}),i?.addEventListener("input",()=>{this.value=i.value,this.emit("input",{value:i.value}),this.emit("update:modelValue",{value:i.value})}),this.$$(".opt").forEach(a=>a.addEventListener("click",()=>{const n=a.dataset.value;this.value=n,i&&(i.value=this.options.find(d=>String(d.value??d)===n)?.label??n),r(),this.emit("change",{value:n}),this.emit("update:modelValue",{value:n})})),this._autoScrollbar?.detach(),this._autoScrollbar=T(e,this,{vertical:!0,horizontal:!1,fixed:!0})}}m("mfd-combo-box",Q);const Zi=`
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
`;class Ot extends Q{static get observedAttributes(){return["value","placeholder","disabled","clearable","multiple","collapse-tags","filterable","allow-create","default-first-option","name","auto-width"]}constructor(){super(),this._groups=[],this._createdOptions=[],this._query="",this._highlightIndex=-1,this.filterMethod=null}get groups(){return this._groups||[]}set groups(t){this._groups=Array.isArray(t)?t:[],this._connected&&this._rendered&&this.render()}get value(){const t=this.getAttribute("value");return this.has("multiple")?t?t.split(","):[]:t??""}set value(t){this.setAttribute("value",Array.isArray(t)?t.join(","):String(t??""))}_allOptions(){const t=[];return this.groups.length?this.groups.forEach(e=>(e.options||[]).forEach(i=>{t.push({...i,disabled:!!(i.disabled||e.disabled),group:e.label})})):this.options.forEach(e=>t.push(e)),this._createdOptions.forEach(e=>t.push(e)),t}_selectedOptions(){const t=this._allOptions();return this.has("multiple")?this.value.map(e=>t.find(i=>this._optionValue(i)===String(e))||{label:String(e),value:String(e),created:!0}):t.filter(e=>this._isSelected(this._optionValue(e)))}_optionValue(t){return String(t?.value??t)}_optionLabel(t){return String(t?.label??t?.value??t??"")}_isSelected(t){const e=this.value;return this.has("multiple")?e.some(i=>String(i)===String(t)):String(e)===String(t)}_optionHtml(t){const e=this._optionValue(t),i=this._optionLabel(t),s=this._isSelected(e),r=typeof t.render=="function"?t.render(i,t):`<span class="opt-label">${h(i)}</span>`,a=!t.render&&t.desc?`<span class="opt-desc">${h(String(t.desc))}</span>`:"";return`<li class="opt ${a?"with-desc":""} ${s?"active":""} ${t.disabled?"disabled":""}"
      data-value="${h(e)}" role="option" aria-selected="${s}" title="${h(String(i))}">
      ${r}${a}${s?`<span class="check">${v("check",14)}</span>`:""}</li>`}_optionsHtml(){const t=this._query,e=t.toLowerCase(),i=this._allOptions(),s=i.filter(c=>!c.created),r=c=>typeof this.filterMethod=="function"?this.filterMethod(t,c):this._optionLabel(c).toLowerCase().includes(e),a=t&&this.has("filterable")?s.filter(r):i,n=s.some(c=>this._optionLabel(c)===t);let p=this.has("filterable")&&this.has("allow-create")&&t!==""&&!n?`<li class="opt" data-value="${h(t)}" data-created="1" role="option">${h(t)}</li>`:"";return this.groups.length?p+=this.groups.map(c=>{const f=(c.options||[]).filter(k=>!t||!this.has("filterable")||r(k));return f.length?`<li class="group-title">${h(c.label||"")}</li>${f.map(k=>this._optionHtml(k)).join("")}`:""}).join(""):a.length&&(p+=a.map(c=>this._optionHtml(c)).join("")),p||'<li class="empty">无匹配数据</li>'}html(){const t=this._selectedOptions(),e=this.has("multiple"),i=this.getAttribute("placeholder")||"请选择";let s="";if(e){const a=!this.has("collapse-tags")||t.length<=1,n=a?t:t.slice(0,1),d=n.map(f=>`<mfd-tag closable data-value="${h(this._optionValue(f))}">${h(this._optionLabel(f))}</mfd-tag>`).join(""),p=a?"":`<span class="collapse-text">+${t.length-n.length}</span>`,c=this.has("filterable")||this.has("allow-create")?`<input class="search" data-focus-id placeholder="${h(i)}" />`:"";s=`<span class="tags">${d}${p}</span>${c}`}else if(this.has("filterable")||this.has("allow-create")){const a=t.length?this._optionLabel(t[0]):"";s=`<input class="search" data-focus-id value="${h(a)}" placeholder="${h(i)}" />`}else{const a=t.length?String(this._optionLabel(t[0])):String(i);s=`<span class="text ${t.length?"":"placeholder"}" title="${h(a)}">${h(a)}</span>`}const r=this.has("clearable")&&!e&&t.length?`<span class="clear" data-clear role="button" aria-label="清空">${v("close",12)}</span>`:"";return`<style>${u}${Le}${Zi}</style>
      <div class="root">
        <div class="control" role="combobox" tabindex="0" aria-expanded="false">
          ${s}${r}<span class="arrow">${v("chevronDown",14)}</span>
        </div>
        <ul class="pop" hidden>${this._optionsHtml()}</ul>
      </div>`}update(){!this._connected||!this._rendered||this._suppressUpdate||this.render()}bind(){this._unwatchPopPosition();const t=this.$(".control"),e=this.$(".pop"),i=this.$(".search");if(!t||!e)return;const s=()=>{this.has("disabled")||!e.hidden||(e.hidden=!1,t.classList.add("open"),t.setAttribute("aria-expanded","true"),e.style.width=this.has("auto-width")?"":`${t.getBoundingClientRect().width}px`,this._placePop(t,e),this._watchPopPosition(t,e),this._outside=F(this,()=>r(),{ignore:[e]}))},r=()=>{e.hidden=!0,t.classList.remove("open"),t.setAttribute("aria-expanded","false"),this._unwatchPopPosition(),typeof this._outside=="function"&&(this._outside(),this._outside=null)},a=()=>this.matches(":focus-within")||!!this.shadowRoot?.activeElement||this.contains(document.activeElement),n=()=>setTimeout(()=>{a()||r()},150);t.addEventListener("focusout",n),this._autoScrollbar?.detach(),this._autoScrollbar=T(e,this,{vertical:!0,horizontal:!1,fixed:!0});const d=()=>{e.innerHTML=this._optionsHtml(),this._applyHighlight(e),this._bindOptions(e,r),this._autoScrollbar?.update()},p=(c,f={})=>{this._suppressUpdate=!0,this.value=c,this._suppressUpdate=!1,this.emit("change",{value:this.value,...f}),this.emit("update:modelValue",{value:this.value}),this._query="",this.has("multiple")&&(this._reopenAfterRender=!0),this.render(),this._restoreAfterRender()};t.addEventListener("click",c=>{c.target.closest("[data-clear]")||c.target.closest("mfd-tag")||c.target===i||s()}),t.addEventListener("keydown",c=>{(c.key==="ArrowDown"||c.key==="Enter")&&(c.preventDefault(),s()),c.key==="Escape"&&r()}),this.$("[data-clear]")?.addEventListener("click",c=>{c.stopPropagation(),p("",{cleared:!0}),this.emit("clear",{})}),this.$$("mfd-tag[data-value]").forEach(c=>{c.addEventListener("close",()=>{const f=this.value.filter(k=>String(k)!==c.dataset.value);p(f,{removed:c.dataset.value}),this.emit("remove-tag",{value:c.dataset.value})})}),i&&(i.addEventListener("input",()=>{this._query=i.value,s(),d(),this._highlightIndex=this.has("default-first-option")?0:-1,this._applyHighlight(e)}),i.addEventListener("focus",s),i.addEventListener("keydown",c=>{const f=this.$$(".opt:not(.disabled)",e);if(c.key==="ArrowDown"){if(c.preventDefault(),s(),!f.length)return;this._highlightIndex=(this._highlightIndex+1)%f.length,this._applyHighlight(e)}else if(c.key==="ArrowUp"){if(c.preventDefault(),s(),!f.length)return;this._highlightIndex=(this._highlightIndex-1+f.length)%f.length,this._applyHighlight(e)}else if(c.key==="Enter"){if(c.preventDefault(),e.hidden){s();return}this.$$(".opt:not(.disabled)",e)[this._highlightIndex]?.click()}else c.key==="Escape"&&r()})),this._bindOptions(e,r),this._reopenAfterRender&&(this._reopenAfterRender=!1,s())}_restoreAfterRender(){if(!this.has("multiple"))return;(this.$(".search")||this.$(".control"))?.focus()}_applyHighlight(t){this.$$(".opt:not(.disabled)",t).forEach((i,s)=>i.classList.toggle("hover",s===this._highlightIndex))}_bindOptions(t,e){const i=this.$$(".opt:not(.disabled)",t);i.forEach(s=>{s.addEventListener("mouseenter",()=>{this._highlightIndex=i.indexOf(s),this._applyHighlight(t)}),s.addEventListener("click",()=>{const r=s.dataset.created?{label:s.dataset.value,value:s.dataset.value,created:!0}:this._allOptions().find(a=>this._optionValue(a)===s.dataset.value);r&&this._choose(r,e,null)})})}_choose(t,e,i){const s=this._optionValue(t);t.created&&!this._createdOptions.some(a=>this._optionValue(a)===s)&&this._createdOptions.push({label:s,value:s,created:!0});const r=i||((a,n)=>{this._suppressUpdate=!0,this.value=a,this._suppressUpdate=!1,this.emit("change",{value:this.value,...n}),this.emit("update:modelValue",{value:this.value}),this._query="",this.has("multiple")&&(this._reopenAfterRender=!0),this.render(),this._restoreAfterRender()});if(this.has("multiple")||e?.(),this.has("multiple")){const a=this.value,n=a.some(d=>String(d)===s)?a.filter(d=>String(d)!==s):[...a,s];r(n,{selected:s})}else r(s,{selected:s})}}m("mfd-select",Ot);const Ji=`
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
`;class Ce extends b{static get observedAttributes(){return["type","closable"]}html(){return`<style>${u}${Ji}</style>
      <span class="tag"><slot></slot>${this.has("closable")?`<span class="close" role="button" aria-label="移除">${v("close",11)}</span>`:""}</span>`}bind(){this.$(".close")?.addEventListener("click",()=>{this.emit("close",{}),this.remove()})}}m("mfd-tag",Ce);const Qi=`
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
`;class kt extends b{static get observedAttributes(){return["value","type"]}html(){return`<style>${u}${Qi}</style><span class="badge">${this.has("type")&&this.getAttribute("type")==="dot"?"":h(this.getAttribute("value")||"")}</span>`}}m("mfd-info-badge",kt);const ts=`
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
`;class Wt extends b{static get observedAttributes(){return["src","text","size","shape"]}html(){const t=this.getAttribute("src"),e=this.getAttribute("text")||"",i=parseFloat(this.getAttribute("size")),r=Number.isFinite(i)&&!["small","large"].includes(this.getAttribute("size"))?`--mfd-avatar-size:${i}px;--mfd-avatar-font-size:${Math.max(9,Math.round(i*.5))}px;`:"";return`<style>${u}${ts}</style>
      <span class="avatar" ${r?`style="${r}"`:""}>${t?`<img src="${h(t)}" alt="${h(e)}" />`:h(e.slice(0,2))}</span>`}}m("mfd-avatar",Wt);class Re extends b{static get observedAttributes(){return["direction","dashed"]}html(){const t=this.getAttribute("direction")==="vertical";return`<style>${u}
      :host { display: ${t?"inline-flex":"block"}; width: ${t?"1px":"100%"}; height: ${t?"100%":"1px"}; }
      .line { width: 100%; height: 100%; border-top: 1px ${this.has("dashed")?"dashed":"solid"} var(--mfd-border); }
      :host([direction="vertical"]) .line { border-top: 0; border-left: 1px ${this.has("dashed")?"dashed":"solid"} var(--mfd-border); }
    </style><div class="line" role="separator"></div>`}}m("mfd-divider",Re);class Yt extends b{static get observedAttributes(){return["value","indeterminate","size","stroke-width"]}html(){const t=this.getNum("size",36),e=this.getNum("stroke-width",4),i=(t-e)/2,s=2*Math.PI*i,r=_(this.getNum("value",0),0,100),a=this.has("indeterminate"),n=a?s*.25:s*r/100;return`<style>${u}
      :host { display: inline-flex; width: ${t}px; height: ${t}px; }
      svg { width: 100%; height: 100%; transform: rotate(-90deg); }
      .bg { fill: none; stroke: var(--mfd-surface-active); stroke-width: ${e}; }
      .fg { fill: none; stroke: var(--mfd-accent); stroke-width: ${e}; stroke-linecap: round;
            stroke-dasharray: ${n} ${s}; transition: stroke-dasharray 150ms var(--mfd-ease-fast); }
      ${a?`@keyframes mfd-ring { 0% { stroke-dashoffset: ${s}; } 100% { stroke-dashoffset: 0; } }
      .fg { animation: mfd-ring 1s linear infinite; }`:""}
    </style>
    <svg viewBox="0 0 ${t} ${t}" role="progressbar" aria-valuenow="${r}">
      <circle class="bg" cx="${t/2}" cy="${t/2}" r="${i}"></circle>
      <circle class="fg" cx="${t/2}" cy="${t/2}" r="${i}"></circle>
    </svg>`}}m("mfd-progress-ring",Yt);class Vt extends b{static get observedAttributes(){return["value","indeterminate","height","show-text"]}html(){const t=_(this.getNum("value",0),0,100),e=this.getNum("height",4),i=this.has("indeterminate");return`<style>${u}
      :host { display: block; width: 100%; }
      .row { display: flex; align-items: center; gap: 10px; }
      .track { position: relative; flex: 1; height: ${e}px; border-radius: ${e/2}px;
               background: var(--mfd-surface-active); overflow: hidden; }
      .fill { height: 100%; width: ${i?"35%":`${t}%`}; border-radius: inherit;
              background: var(--mfd-accent); transition: width 150ms var(--mfd-ease-fast); }
      ${i?`@keyframes mfd-bar { 0% { transform: translateX(-110%); } 100% { transform: translateX(390%); } }
      .fill { animation: mfd-bar 1.4s var(--mfd-ease-fast) infinite; }`:""}
      .pct { font-size: 12px; color: var(--mfd-text-secondary); min-width: 34px; text-align: right; }
    </style>
    <div class="row">
      <div class="track" role="progressbar" aria-valuenow="${t}"><div class="fill"></div></div>
      ${this.has("show-text")&&!i?`<span class="pct">${Math.round(t)}%</span>`:""}
    </div>`}}m("mfd-progress-bar",Vt);class Te extends b{static get observedAttributes(){return["size","label"]}html(){const t=this.getNum("size",24);return`<style>${u}
      :host { display: inline-flex; align-items: center; gap: 8px; }
      .spin { width: ${t}px; height: ${t}px; border-radius: 50%;
        border: ${Math.max(2,t/10)}px solid var(--mfd-surface-active);
        border-top-color: var(--mfd-accent); animation: mfd-loading .8s linear infinite; }
      @keyframes mfd-loading { to { transform: rotate(360deg); } }
    </style><span class="spin" role="status"></span><span><slot>${h(this.getAttribute("label")||"")}</slot></span>`}}m("mfd-loading",Te);const es=`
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
`;class U extends b{static get observedAttributes(){return["elevated","clickable","header","no-padding","flat"]}html(){const t=this.getAttribute("header");return`<style>${u}${es}</style>
      <div class="card" part="card">
        ${t?`<div class="header">${h(t)}</div>`:""}
        <div class="body" part="body"><slot></slot></div>
      </div>`}bind(){this.has("clickable")&&this.$(".card").addEventListener("click",t=>this.emit("mfd-click",{originalEvent:t}))}}m("mfd-card",U);const is=`
  :host { display: block; }
  .list { display: block; border-radius: 7px; overflow: hidden; }
`;class qt extends b{html(){return`<style>${u}${is}</style><div class="list" role="list"><slot></slot></div>`}clearSelection(){this.querySelectorAll("mfd-list-item[selected]").forEach(t=>t.removeAttribute("selected")),this.emit("change",{value:null,selected:!1})}}m("mfd-list",qt);const ss=`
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
`;class Pe extends b{static get observedAttributes(){return["selected","disabled","clickable"]}html(){return`<style>${u}${ss}</style>
      <div class="item ${this.has("clickable")?"clickable":""} ${this.has("selected")?"selected":""} ${this.has("disabled")?"disabled":""}"
        role="listitem" tabindex="0">
        <span class="content"><slot></slot></span>
      </div>`}bind(){if(!this.has("clickable"))return;const t=()=>{if(this.has("disabled"))return;const e=this.has("selected");if(e)this.removeAttribute("selected");else{const s=this.closest("mfd-list");s?.has("multiple")||s?.querySelectorAll("mfd-list-item[selected]").forEach(r=>{r!==this&&r.removeAttribute("selected")}),this.setAttribute("selected","")}const i={value:this.getAttribute("value"),selected:!e};this.emit("select",i),this.emit("change",i)};this.$(".item").addEventListener("click",t),this.$(".item").addEventListener("keydown",e=>{e.key==="Enter"&&t()})}}m("mfd-list-item",Pe);const os=`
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
`;class Xt extends b{static get observedAttributes(){return["row-key","striped"]}constructor(){super(),this.columns=[],this.data=[],this.selectedKeys=[]}setColumns(t){this.columns=t||[],this._rendered&&this.update()}setData(t){this.data=t||[],this._rendered&&this.update()}html(){const t=this.columns,e=t.map(r=>`<th style="${r.width?`width:${r.width}`:""}">${h(r.title??r.label??"")}</th>`).join(""),i=this.getAttribute("row-key")||"id",s=this.data.map((r,a)=>{const n=this.selectedKeys.includes(r[i]),d=t.map(p=>{const c=r[p.key??p.dataIndex],f=p.render?p.render(c,r,a):h(String(c??""));return`<td class="${p.wrap?"wrap":""}" style="${p.width?`width:${p.width}`:""}"><div class="cell-content">${f}</div></td>`}).join("");return`<tr data-index="${a}" class="${n?"selected":""}">${d}</tr>`}).join("");return`<style>${u}${os}</style>
      <div class="table-host"><div class="table-scroll"><table><thead><tr>${e}</tr></thead><tbody>${s}</tbody></table></div></div>`}bind(){this._autoScrollbar?.detach(),this._autoScrollbar=T(this.$(".table-scroll"),this.$(".table-host"),{vertical:!0,horizontal:!0}),this.$$("tbody tr").forEach(t=>t.addEventListener("click",()=>{const e=Number(t.dataset.index),i=this.getAttribute("row-key")||"id",s=this.data[e]?.[i];this.selectedKeys=[s],this.emit("row-click",{row:this.data[e],index:e}),this.update()})),this.$$("tbody [data-act]").forEach(t=>t.addEventListener("click",e=>{e.stopPropagation();const i=t.closest("tr"),s=Number(i?.dataset.index);this.emit("cell-action",{act:t.dataset.act,row:this.data[s],index:s})}))}disconnectedCallback(){super.disconnectedCallback(),this._autoScrollbar?.detach(),this._autoScrollbar=null}}m("mfd-table",Xt);const rs=`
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
`;class Ut extends b{static get observedAttributes(){return["selected-key"]}constructor(){super(),this.data=[]}setData(t){this.data=t||[],this._rendered&&this.update()}html(){const t=(e,i=0,s="")=>e.map((r,a)=>{const n=`${s}${a}`,d=Array.isArray(r.children)&&r.children.length>0,p=r.expanded!==!1;return`<div class="node">
        <div class="node-row ${String(this.getAttribute("selected-key")??"")===String(r.key??r.label)?"selected":""}" data-path="${n}" data-key="${h(String(r.key??r.label))}" style="padding-left:${i*16+4}px">
          <span class="toggle ${d?"":"leaf"} ${p?"open":""}" data-toggle="${n}">${v("chevronRight",13)}</span>
          <span class="icon">${v(r.icon||(d?"folder":"file"),15)}</span>
          <span class="label">${h(String(r.label??""))}</span>
        </div>
        <div class="children ${p?"":"hidden"}" data-children="${n}">
          ${d?t(r.children,i+1,`${n}-`):""}
        </div>
      </div>`}).join("");return`<style>${u}${rs}</style><div class="tree" role="tree">${t(this.data)}</div>`}bind(){this.$$(".toggle[data-toggle]").forEach(t=>t.addEventListener("click",e=>{e.stopPropagation(),this.$(`[data-children="${t.dataset.toggle}"]`)?.classList.toggle("hidden"),t.classList.toggle("open")})),this.$$(".node-row").forEach(t=>t.addEventListener("click",()=>{this.setAttribute("selected-key",t.dataset.key),this.emit("select",{key:t.dataset.key,label:t.querySelector(".label")?.textContent})}))}}m("mfd-tree",Ut);class Kt extends b{static get observedAttributes(){return["value","count","vertical"]}html(){const t=Math.max(1,this.getNum("count",5)),e=_(this.getNum("value",0),0,t-1),i=Array.from({length:t},(s,r)=>`<button class="pip ${r===e?"active":""}" data-index="${r}" aria-label="第 ${r+1} 页"></button>`).join("");return`<style>${u}
      :host { display: inline-flex; }
      .pips { display: flex; gap: 8px; align-items: center; }
      :host([vertical]) .pips { flex-direction: column; }
      .pip { width: 6px; height: 6px; border-radius: 50%; background: var(--mfd-text-disabled);
             padding: 0; transition: all 200ms var(--mfd-ease-fast); }
      .pip:hover { background: var(--mfd-text-secondary); transform: scale(1.2); }
      .pip.active { background: var(--mfd-accent); width: 14px; border-radius: 3px; }
      :host([vertical]) .pip.active { width: 6px; height: 14px; }
    </style><div class="pips" role="tablist">${i}</div>`}bind(){this.$$(".pip").forEach(t=>t.addEventListener("click",()=>{this.value=Number(t.dataset.index),this.emit("change",{value:this.value})}))}get value(){return this.getNum("value",0)}set value(t){this.setAttribute("value",String(t))}}m("mfd-pager",Kt);class Be extends b{static get observedAttributes(){return["value","nowrap"]}constructor(){super(),this._items=[]}get items(){return this._items||[]}set items(t){this._items=Array.isArray(t)?t:[],this._connected&&this._rendered&&this.render()}get value(){const t=this.getAttribute("value");if(t!==null)return t;const e=this.items[this.items.length-1];return String(e?.value??this.items.length-1)}set value(t){this.setAttribute("value",String(t??""))}html(){const t=this.items.map((e,i,s)=>{const r=e.label??e.title??e,a=String(e.value??i),n=a===String(this.value);return`<span class="crumb ${n?"current":""}" data-index="${i}" data-value="${h(a)}"
        ${n?'aria-current="page"':'role="link" tabindex="0"'}>${h(String(r))}</span>
        ${i<s.length-1?`<span class="sep">${v("chevronRight",12)}</span>`:""}`}).join("");return`<style>${u}
      :host { display: block; }
      .crumbs { display: flex; align-items: center; gap: 4px; font-size: 14px; flex-wrap: wrap; }
      :host([nowrap]) .crumbs { flex-wrap: nowrap; overflow: hidden; }
      :host([nowrap]) .crumb { white-space: nowrap; }
      .crumb { color: var(--mfd-text-secondary); cursor: default; }
      .crumb[role="link"] { cursor: pointer; }
      .crumb[role="link"]:hover { color: var(--mfd-accent); text-decoration: underline; }
      .crumb.current { color: var(--mfd-text); }
      .sep { display: inline-flex; color: var(--mfd-text-tertiary); }
    </style><nav class="crumbs" aria-label="面包屑">${t}<slot></slot></nav>`}bind(){this.$$('.crumb[role="link"]').forEach(t=>{const e=()=>{const i=Number(t.dataset.index),s=this.items[i];this.value=t.dataset.value;const r={index:i,value:this.value,item:s};this.emit("select",r),this.emit("change",r),this.emit("input",{value:this.value})};t.addEventListener("click",e),t.addEventListener("keydown",i=>{(i.key==="Enter"||i.key===" ")&&(i.preventDefault(),e())})})}}m("mfd-breadcrumb",Be);class Ie extends b{static get observedAttributes(){return["expanded","title"]}html(){const t=this.has("expanded");return`<style>${u}
      :host { display: block; border: 1px solid var(--mfd-border); border-radius: var(--mfd-radius); background: var(--mfd-card-bg); }
      .head { display: flex; align-items: center; gap: 8px; min-height: 38px; padding: 0 12px; cursor: pointer; user-select: none; }
      .head:hover { background: var(--mfd-hover-color); }
      .title { flex: 1; font-weight: 600; }
      .arrow { display: inline-flex; transition: transform 200ms var(--mfd-ease-fast); }
      .arrow.open { transform: rotate(180deg); }
      .body { display: grid; grid-template-rows: ${t?"1fr":"0fr"}; transition: grid-template-rows 200ms var(--mfd-ease-fast); }
      .body > div { overflow: hidden; }
      .inner { padding: 0 12px; }
      .body.open .inner { padding: 0 12px 12px; }
    </style>
      <div class="head"><span class="title">${h(this.getAttribute("title")||"")}</span><span class="arrow ${t?"open":""}">${v("chevronDown",15)}</span></div>
      <div class="body ${t?"open":""}"><div><div class="inner"><slot></slot></div></div></div>`}bind(){this.$(".head").addEventListener("click",()=>{this.toggleAttribute("expanded",!this.has("expanded")),this.emit("change",{expanded:this.has("expanded")})})}}m("mfd-expander",Ie);class Gt extends b{static get observedAttributes(){return["value","transition"]}html(){const t=Array.from(this.children).filter(s=>s.tagName?.toLowerCase()==="mfd-stacked-item"),e=_(this.getNum("value",0),0,Math.max(0,t.length-1)),i=t.map((s,r)=>`
      <div class="page ${r===e?"active":""}" data-index="${r}"><slot name="page-${r}"></slot></div>`).join("");return`<style>${u}
      :host { display: block; position: relative; }
      .page { position: absolute; inset: 0; opacity: 0; transform: translateY(12px); pointer-events: none;
              transition: opacity 200ms var(--mfd-ease-fast), transform 200ms var(--mfd-ease-fast); }
      .page.active { position: relative; opacity: 1; transform: none; pointer-events: auto; }
      :host([transition="drill"]) .page:not(.active) { transform: translateX(24px); }
    </style><div class="pages">${i}</div>`}}m("mfd-stacked",Gt),Object.assign(Gt.prototype,{connectedCallback(){b.prototype.connectedCallback.call(this),Array.from(this.children).forEach((o,t)=>o.setAttribute("slot",`page-${t}`))}});class De extends b{connectedCallback(){}}m("mfd-stacked-item",De);class Zt extends b{static get observedAttributes(){return["gutter"]}html(){return`<style>${u}
      :host { display: block; }
      .scroll-host { position: relative; width: 100%; height: 100%; }
      .scroll { height: 100%; width: 100%; overflow: auto; }
      /* gutter：为自绘滚动条预留右侧空间，避免贴边按钮/元素被滚动条覆盖 */
      :host([gutter]) .scroll { padding-right: 10px; }
    </style><div class="scroll-host"><div class="scroll" part="scroll"><slot></slot></div></div>`}bind(){this._autoScrollbar?.detach(),this._autoScrollbar=T(this.$(".scroll"),this.$(".scroll-host"),{vertical:!0,horizontal:!0,gutter:!0,persist:{vertical:!0}})}disconnectedCallback(){super.disconnectedCallback(),this._autoScrollbar?.detach(),this._autoScrollbar=null}}m("mfd-scroller",Zt);class $t extends b{static get observedAttributes(){return["value","vertical"]}html(){const t=this.has("vertical"),e=Array.from(this.children).filter(i=>i.tagName?.toLowerCase()==="mfd-flip-item").length||3;return`<style>${u}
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
        <button data-prev aria-label="上一项">${v(t?"chevronUp":"chevronLeft",15)}</button>
        <button data-next aria-label="下一项">${v(t?"chevronDown":"chevronRight",15)}</button>
      </div>
      <div class="dots">${Array.from({length:e},(i,s)=>`<span class="dot ${s===this.getNum("value",0)?"active":""}"></span>`).join("")}</div>`}bind(){const t=this.$$(".dot").length,e=i=>{const s=(this.getNum("value",0)+i+t)%t;this.value=s,this.emit("change",{value:s})};this.$("[data-prev]")?.addEventListener("click",()=>e(-1)),this.$("[data-next]")?.addEventListener("click",()=>e(1))}get value(){return this.getNum("value",0)}set value(t){this.setAttribute("value",String(t))}}m("mfd-flip-view",$t);class Fe extends b{}m("mfd-flip-item",Fe);const as=`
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
`;class Jt extends b{static get observedAttributes(){return["display-mode","flat","borderless","sticky","collapsible","collapsed","fluid"]}html(){return`<style>${u}${as}</style>
      <nav class="nav" aria-label="主导航">
        <div class="collapse-toggle" part="collapse-toggle" role="button" tabindex="0" title="收起 / 展开导航">${v("menu",18)}</div>
        <div class="top"><slot name="top"></slot></div>
        <div class="upper"><div class="main"><slot></slot></div></div>
        <div class="bottom"><slot name="bottom"></slot></div>
      </nav>`}sync(t){(t==="collapsed"||t==="collapsible"||t==="display-mode")&&this._syncChildModes()}_syncChildModes(){const t=this.getAttribute("display-mode");if(!this.has("collapsible")){t&&this.querySelectorAll("mfd-nav-item").forEach(i=>i.setAttribute("display-mode",t));return}const e=this.has("collapsed");this.querySelectorAll("mfd-nav-item").forEach(i=>{e?i.setAttribute("display-mode","compact"):t?i.setAttribute("display-mode",t):i.removeAttribute("display-mode")})}_toggleCollapsed(){const t=!this.has("collapsed");this.toggleAttribute("collapsed",t),this.emit("mfd-collapse",{collapsed:t}),this.emit("update:collapsed",t)}update(){}bind(){const t=this.$(".collapse-toggle");if(t&&(t.addEventListener("click",()=>this._toggleCollapsed()),t.addEventListener("keydown",i=>{(i.key==="Enter"||i.key===" ")&&(i.preventDefault(),this._toggleCollapsed())})),this._autoScrollbar?.detach(),this.has("sticky"))return;const e=this.$(".upper");this._autoScrollbar=T(e,e,{vertical:!0,horizontal:!1})}disconnectedCallback(){super.disconnectedCallback(),this._autoScrollbar?.detach(),this._autoScrollbar=null}}m("mfd-navigation",Jt),Jt.prototype.connectedCallback=function(){b.prototype.connectedCallback.call(this),this._syncChildModes()};const ns=`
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
`;class Qt extends b{static get observedAttributes(){return["icon","label","selected","expandable","expanded","disabled","badge","icon-size","indicator-position","indicator-length","action","active","icon-slot"]}html(){const t=this.has("expandable"),e=["compact","minimal"].includes(this.getAttribute("display-mode")),i=this.getNum("icon-size",e?16:18),s=this.getNum("indicator-length",16),r=this.getAttribute("indicator-position")||"left";return`<style>${u}${ns}</style>
      <div class="item ${this.has("selected")?"selected":""} ${this.has("disabled")?"disabled":""}"
        role="button" tabindex="0" indicator-position="${r}"
        style="--mfd-nav-icon-size:${i}px;--mfd-nav-indicator-len:${s}px">
        <span class="indicator"></span>
        ${this.getAttribute("icon")?`<span class="icon">${v(this.getAttribute("icon"),18)}</span>`:""}
        ${this.has("icon-slot")?'<span class="icon"><slot name="icon"></slot></span>':""}
        <span class="label">${h(this.getAttribute("label")||"")}<slot></slot></span>
        ${this.getAttribute("badge")?`<span class="badge">${h(this.getAttribute("badge"))}</span>`:""}
        ${t?`<span class="chev ${this.has("expanded")?"open":""}">${v("chevronRight",14)}</span>`:""}
      </div>
      ${t?`<div class="children ${this.has("expanded")?"open":""}"><slot name="children"></slot></div>`:""}`}bind(){this.$(".item")?.addEventListener("click",()=>{this.has("disabled")||(this.has("expandable")&&this.toggleAttribute("expanded",!this.has("expanded")),this.emit("activate",{label:this.getAttribute("label"),selected:!this.has("selected")}))})}}Qt.prototype.connectedCallback=function(){this.parentElement?.closest("mfd-nav-item")&&this.setAttribute("child","");const o=this.closest("mfd-navigation")?.getAttribute("display-mode");o&&this.setAttribute("display-mode",o),b.prototype.connectedCallback.call(this)},m("mfd-nav-item",Qt);class He extends b{html(){return`<style>${u}:host{display:block;height:1px;margin:8px 10px;background:var(--mfd-nav-border)}</style><div></div>`}}m("mfd-nav-separator",He);class Ne extends b{html(){return`<style>${u}:host{display:block;padding:8px 12px 4px;font-size:12px;font-weight:600;color:var(--mfd-text-tertiary)}</style><div><slot></slot></div>`}}m("mfd-nav-header",Ne);const ls=`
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
`;class te extends b{static get observedAttributes(){return["value","indicator-length","no-divider"]}constructor(){super(),this.items=[]}setItems(t){this.items=t||[],this._rendered&&this.update()}get value(){return this.getAttribute("value")??String(this.items[0]?.value??"")}set value(t){this.setAttribute("value",String(t))}html(){const t=this.items,e=String(this.value),i=t.map(s=>{const r=String(s.value??s.label??s);return`<div class="tab ${r===e?"active":""}" data-value="${h(r)}">${h(String(s.label??s))}</div>`}).join("");return`<style>${u}${ls}</style>
      <div class="tabs" role="tablist">${i}<span class="indicator"></span></div>
      <div class="content"><slot></slot></div>`}bind(){requestAnimationFrame(()=>{const e=this.$(".tab.active"),i=this.$(".indicator");if(!e||!i)return;const s=this.getNum("indicator-length",16);i.style.width=`${s}px`,i.style.left=`${e.offsetLeft+(e.offsetWidth-s)/2}px`}),this._syncItems(),this.$$(".tab").forEach(e=>e.addEventListener("click",()=>{this.value=e.dataset.value;const i={value:this.value,label:e.textContent};this.emit("input",{value:this.value}),this.emit("change",i),this.emit("update:modelValue",{value:this.value})}))}_syncItems(){const t=String(this.value);this.querySelectorAll("mfd-pivot-item").forEach(e=>{const i=e.getAttribute("value");i!=null&&i===t?e.setAttribute("active",""):e.removeAttribute("active")})}}m("mfd-pivot",te);class je extends b{static get observedAttributes(){return["active","value"]}html(){return`<style>${u}:host{display:none}:host([active]){display:block}</style><slot></slot>`}}m("mfd-pivot-item",je);const ds=`
  :host { display: inline-flex; }
  .root { position: relative; display: inline-flex; padding: 2px; border-radius: var(--mfd-radius-md);
          background: var(--mfd-surface-active); border: 1px solid var(--mfd-border); }
  .thumb { position: absolute; top: 2px; bottom: 2px; border-radius: 4px; background: var(--mfd-surface-strong);
           box-shadow: 0 1px 3px var(--mfd-shadow-color); transition: left 200ms var(--mfd-ease-out), width 200ms var(--mfd-ease-out); }
  .seg { position: relative; height: 26px; min-width: 44px; padding: 0 10px; display: inline-flex;
         align-items: center; justify-content: center; cursor: pointer; user-select: none; font-size: 13px;
         color: var(--mfd-text-secondary); transition: color 200ms; }
  .seg.active { color: var(--mfd-text); font-weight: 600; }
`;class ee extends b{static get observedAttributes(){return["value"]}constructor(){super(),this.items=[]}setItems(t){this.items=t||[],this._rendered&&this.update()}get value(){return this.getAttribute("value")??String(this.items[0]?.value??0)}set value(t){this.setAttribute("value",String(t))}html(){const t=String(this.value),e=this.items.map((i,s)=>{const r=String(i.value??s);return`<span class="seg ${r===t?"active":""}" data-value="${h(r)}" data-index="${s}">
        ${i.icon?v(i.icon,14):""}${h(String(i.label??i))}</span>`}).join("");return`<style>${u}${ds}</style><div class="root" role="tablist"><span class="thumb"></span>${e}</div>`}bind(){requestAnimationFrame(()=>{const e=this.$(".seg.active"),i=this.$(".thumb");!e||!i||(i.style.left=`${e.offsetLeft}px`,i.style.width=`${e.offsetWidth}px`)}),this.$$(".seg").forEach(e=>e.addEventListener("click",()=>{this.value=e.dataset.value,this.emit("change",{value:this.value,index:Number(e.dataset.index)})}))}}m("mfd-segmented",ee);const cs=`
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
`;class Oe extends b{static get observedAttributes(){return["open","placement"]}constructor(){super(),this.items=[]}setItems(t){this.items=t||[],this._rendered&&this.update()}html(){const t=this.items.map(e=>e.divider?'<li class="divider"></li>':`<li class="item ${e.disabled?"disabled":""}" data-index="${this.items.indexOf(e)}" role="menuitem">
        <span class="ico">${e.icon?v(e.icon,15):""}</span>
        <span class="text">${h(String(e.label??""))}</span>
        ${e.shortcut?`<span class="shortcut">${h(e.shortcut)}</span>`:""}
        ${e.checked?`<span class="check">${v("check",14)}</span>`:""}
      </li>`).join("");return`<style>${u}${cs}</style>
      <span class="trigger" part="trigger"><slot name="trigger"><slot></slot></slot></span>
      <ul class="menu" role="menu" ${this.has("open")?"":"hidden"}>${t}<slot name="footer"></slot></ul>`}bind(){this._detachFollow?.(),this._detachFollow=null;const t=this.$(".menu"),e=this.$(".trigger");if(e.addEventListener("click",()=>this.toggleAttribute("open",!this.has("open"))),e.addEventListener("keydown",i=>{i.key==="ArrowDown"&&(i.preventDefault(),this.setAttribute("open",""))}),this.has("open")){const i=()=>{t.hidden||D(e,t,{placement:this.getAttribute("placement")||"bottom-start"})};requestAnimationFrame(i),this._detachFollow?.(),this._detachFollow=Z(i),this._outside=F(this,()=>this.removeAttribute("open"),{ignore:[t]})}this.$$(".item").forEach(i=>i.addEventListener("click",()=>{const s=this.items[Number(i.dataset.index)];!s||s.disabled||(this.emit("select",{item:s,index:Number(i.dataset.index)}),this.removeAttribute("open"))})),this._keyHandler=i=>{i.key==="Escape"&&this.removeAttribute("open")},document.addEventListener("keydown",this._keyHandler)}disconnectedCallback(){super.disconnectedCallback?.(),this._keyHandler&&document.removeEventListener("keydown",this._keyHandler),typeof this._outside=="function"&&this._outside(),this._detachFollow?.(),this._detachFollow=null}}m("mfd-menu",Oe);class We extends b{static get observedAttributes(){return["icon","checked","disabled"]}html(){return`<style>${u}
      :host { display: flex; align-items: center; gap: 10px; height: 32px; margin: 2px 6px; padding: 0 10px;
              border-radius: var(--mfd-radius-sm); cursor: pointer; }
      :host(:hover) { background: var(--mfd-hover-color); }
      :host([disabled]) { opacity: .45; pointer-events: none; }
    </style>${this.getAttribute("icon")?v(this.getAttribute("icon"),15):""}<span><slot></slot></span>
    ${this.has("checked")?`<span>${v("check",14)}</span>`:""}`}}m("mfd-menu-item",We);class Ye extends b{html(){return`<style>${u}
      :host { display: block; }
      .bar { display: flex; align-items: center; gap: 4px; padding: 4px; border-radius: var(--mfd-radius);
             background: var(--mfd-surface); border: 1px solid var(--mfd-border); }
      ::slotted(mfd-separator) { width: 1px; height: 20px; background: var(--mfd-border); margin: 0 4px; }
    </style><div class="bar" role="toolbar"><slot></slot></div>`}}m("mfd-command-bar",Ye);class Ve extends b{html(){return`<style>${u}:host{display:inline-block;width:1px;height:20px;background:var(--mfd-border);vertical-align:middle;margin:0 4px}</style><span></span>`}}m("mfd-separator",Ve);const _t=`
  .arrow { position: absolute; width: 12px; height: 12px; box-sizing: border-box;
           background: var(--mfd-flyout-bg); transform: rotate(45deg); }
  .arrow[data-side="bottom"] { border-top: 1px solid var(--mfd-border); border-left: 1px solid var(--mfd-border); }
  .arrow[data-side="top"] { border-bottom: 1px solid var(--mfd-border); border-right: 1px solid var(--mfd-border); }
  .arrow[data-side="right"] { border-bottom: 1px solid var(--mfd-border); border-left: 1px solid var(--mfd-border); }
  .arrow[data-side="left"] { border-top: 1px solid var(--mfd-border); border-right: 1px solid var(--mfd-border); }
`,hs=`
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
`;class qe extends b{static get observedAttributes(){return["content","placement","disabled"]}html(){return`<style>${u}${hs}${_t}</style>
      <span class="anchor" part="anchor"><slot></slot></span>
      <span class="tip" role="tooltip" hidden>${h(this.getAttribute("content")||"")}<slot name="content"></slot><span class="arrow"></span></span>`}bind(){const t=this.$(".anchor"),e=this.$(".tip"),i=e.querySelector(".arrow"),s=()=>{D(t,e,{placement:this.getAttribute("placement")||"top",gap:10}),J(t,e,i)},r=()=>{this.has("disabled")||(e.hidden=!1,s())},a=()=>{e.hidden=!0};this._position=s,t.addEventListener("pointerenter",r),t.addEventListener("pointerleave",a),t.addEventListener("focusin",r),t.addEventListener("focusout",a),this._reposition=()=>{e.hidden||s()},window.addEventListener("scroll",this._reposition,!0),window.addEventListener("resize",this._reposition)}disconnectedCallback(){super.disconnectedCallback(),this._reposition&&(window.removeEventListener("scroll",this._reposition,!0),window.removeEventListener("resize",this._reposition))}}m("mfd-tooltip",qe);const ps=`
  :host { display: inline-flex; }
  .pop {
    position: fixed; z-index: var(--mfd-z-popover); min-width: 120px; padding: 10px;
    background: var(--mfd-flyout-bg); border: 1px solid var(--mfd-border);
    border-radius: 8px; box-shadow: 0 8px 35px var(--mfd-shadow-color);
    animation: mfd-popover-in 167ms cubic-bezier(0.1, 0.9, 0.2, 1);
  }
  .pop[hidden] { display: none; }
  @keyframes mfd-popover-in { from { opacity: 0; transform: translateY(-8px); } }
`;class Xe extends b{static get observedAttributes(){return["open","placement","trigger","arrow"]}html(){const t=this.has("arrow");return`<style>${u}${ps}${t?_t:""}</style>
      <span class="anchor" part="anchor"><slot name="trigger"></slot></span>
      <div class="pop" part="pop" ${this.has("open")?"":"hidden"}><slot name="content"></slot><slot></slot>${t?'<span class="arrow"></span>':""}</div>`}bind(){typeof this._outside=="function"&&(this._outside(),this._outside=null),this._reposition&&(window.removeEventListener("scroll",this._reposition,!0),window.removeEventListener("resize",this._reposition),this._reposition=null);const t=this.$(".anchor"),e=this.$(".pop"),i=e.querySelector(".arrow");this.getAttribute("trigger")!=="manual"&&t.addEventListener("click",()=>this.setOpen(!this.open));const s=()=>{D(t,e,{placement:this.getAttribute("placement")||"bottom-start",gap:10}),i&&J(t,e,i)};this.open&&(requestAnimationFrame(s),this._reposition=()=>s(),window.addEventListener("scroll",this._reposition,!0),window.addEventListener("resize",this._reposition),this._outside=F(this,()=>this.close(),{ignore:[e]}))}get open(){return this.has("open")}set open(t){this.setOpen(t)}setOpen(t){t?this.setAttribute("open",""):this.removeAttribute("open"),this.emit("change",{value:!!t}),this.emit("update:modelValue",{value:!!t})}close(){this.setOpen(!1)}disconnectedCallback(){super.disconnectedCallback(),typeof this._outside=="function"&&(this._outside(),this._outside=null),this._reposition&&(window.removeEventListener("scroll",this._reposition,!0),window.removeEventListener("resize",this._reposition))}}m("mfd-popover",Xe);const fs=`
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
`;class Ue extends b{static get observedAttributes(){return["open","title","animate","placement","closable","arrow"]}html(){const t=this.has("arrow"),e=!this.has("closable")||this.getAttribute("closable")!=="false";return`<style>${u}${fs}${t?_t:""}</style>
      <span class="anchor" part="anchor"><slot name="trigger"></slot></span>
      <div class="pop" part="pop" data-animate="${this.getAttribute("animate")||"dropDown"}" ${this.has("open")?"":"hidden"}>
        ${this.getAttribute("title")?`<div class="title">${h(this.getAttribute("title"))}</div>`:""}
        ${e?`<span class="close" data-close>${v("close",12)}</span>`:""}
        <div class="body"><slot name="content"></slot><slot></slot></div>
        ${t?'<span class="arrow"></span>':""}
      </div>`}bind(){typeof this._outside=="function"&&(this._outside(),this._outside=null),this._reposition&&(window.removeEventListener("scroll",this._reposition,!0),window.removeEventListener("resize",this._reposition),this._reposition=null);const t=this.$(".anchor"),e=this.$(".pop"),i=e.querySelector(".arrow");t.addEventListener("click",()=>this.setOpen(!this.open)),this.$("[data-close]")?.addEventListener("click",r=>{r.stopPropagation(),this.close()});const s=()=>{D(t,e,{placement:this.getAttribute("placement")||"bottom-start",gap:12}),i&&J(t,e,i)};this.open&&(requestAnimationFrame(s),this._reposition=()=>s(),window.addEventListener("scroll",this._reposition,!0),window.addEventListener("resize",this._reposition),this._outside=F(this,()=>this.close(),{ignore:[e]}))}get open(){return this.has("open")}set open(t){this.setOpen(t)}setOpen(t){t?this.setAttribute("open",""):this.removeAttribute("open"),this.emit("change",{value:!!t}),this.emit("update:modelValue",{value:!!t})}close(){this.setOpen(!1),this.emit("close",{})}disconnectedCallback(){super.disconnectedCallback(),typeof this._outside=="function"&&(this._outside(),this._outside=null),this._reposition&&(window.removeEventListener("scroll",this._reposition,!0),window.removeEventListener("resize",this._reposition))}}m("mfd-flyout",Ue);const us=`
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
`,Ke={info:"info",success:"checkCircle",warning:"warning",error:"error"};class tt extends b{static get observedAttributes(){return["type","title","content","position"]}html(){const t=this.getAttribute("type")||"info";return`<style>${u}${us}</style>
      <div class="bar" role="alert">
        <span class="ico">${v(Ke[t]||"info",18)}</span>
        <div class="content">
          <div class="title">${h(this.getAttribute("title")||"")}</div>
          ${this.getAttribute("content")?`<div class="desc">${h(this.getAttribute("content"))}</div>`:"<slot></slot>"}
        </div>
        <slot name="action"></slot>
        <span class="close" data-close>${v("close",15)}</span>
      </div>`}bind(){this.$("[data-close]").addEventListener("click",()=>this.close())}close(){this.setAttribute("closing",""),setTimeout(()=>{this.remove(),this.emit("close",{})},200)}}m("mfd-info-bar",tt),tt.show=function(o={}){const t=o.position||"top-right",e=t.startsWith("bottom");let i=document.getElementById("mfd-infobar-host");i||(i=document.createElement("div"),i.id="mfd-infobar-host",document.body.appendChild(i)),Object.assign(i.style,{position:"fixed",zIndex:"3000",left:"0",right:"0",top:e?"auto":"24px",bottom:e?"24px":"auto",display:"flex",flexDirection:e?"column-reverse":"column",alignItems:t.endsWith("left")?"flex-start":t.endsWith("center")?"center":"flex-end",padding:"0 24px",boxSizing:"border-box",pointerEvents:"none"});const s=document.createElement("mfd-info-bar");return s.setAttribute("managed",""),Object.entries(o).forEach(([r,a])=>{a!=null&&r!=="duration"&&s.setAttribute(r,String(a))}),i.appendChild(s),o.duration!==0&&setTimeout(()=>s.close?.(),o.duration||4e3),s},["info","success","warning","error"].forEach(o=>{tt[o]=(t,e,i={})=>tt.show({type:o,title:t,content:e,...i})});const ms=`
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
`;class Ge extends b{static get observedAttributes(){return["type","content"]}html(){const t=this.getAttribute("type")||"info";return`<style>${u}${ms}</style>
      <div class="msg" role="status"><span class="ico">${v(Ke[t]||"info",17)}</span>
      <span>${h(this.getAttribute("content")||"")}</span></div>`}close(){this.setAttribute("closing",""),setTimeout(()=>this.remove(),200)}}m("mfd-message",Ge);function bs(){let o=document.getElementById("mfd-message-host");return o||(o=document.createElement("div"),o.id="mfd-message-host",Object.assign(o.style,{position:"fixed",top:"24px",left:"0",right:"0",zIndex:"3000",display:"flex",flexDirection:"column",alignItems:"center",pointerEvents:"none"}),document.body.appendChild(o)),o}const et={show(o,t="info",e=2600){const i=document.createElement("mfd-message");return i.setAttribute("type",t),i.setAttribute("content",o),bs().appendChild(i),setTimeout(()=>i.close(),e),i},info:(o,t)=>et.show(o,"info",t),success:(o,t)=>et.show(o,"success",t),warning:(o,t)=>et.show(o,"warning",t),error:(o,t)=>et.show(o,"error",t)},gs=`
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
`;class Ze extends b{static get observedAttributes(){return["open","title","width","mask-closable","show-close"]}html(){const t=this.getAttribute("width");return t&&this.style.setProperty("--mfd-dialog-width",t),`<style>${u}${gs}</style>
      <div class="overlay" part="overlay">
        <div class="dialog" role="dialog" aria-modal="true">
          ${this.getAttribute("title")||this.getAttribute("show-close")!=="false"?`
          <div class="head"><span class="title">${h(this.getAttribute("title")||"")}</span>
            <span class="close" data-close>${v("close",17)}</span></div>`:""}
          <div class="body"><slot></slot></div>
          <div class="foot"><slot name="footer"></slot></div>
        </div>
      </div>`}bind(){this.$(".overlay")?.addEventListener("click",e=>{e.target===this.$(".overlay")&&this.getAttribute("mask-closable")!=="false"&&this.close()}),this.$("[data-close]")?.addEventListener("click",()=>this.close()),this._keyHandler=e=>{e.key==="Escape"&&this.has("open")&&this.close()},document.addEventListener("keydown",this._keyHandler);const t=this.$(".dialog");t&&(this._autoScrollbar?.detach(),this._autoScrollbar=T(t,this.$(".overlay"),{vertical:!0,horizontal:!1}))}get open(){return this.has("open")}set open(t){t?this.setAttribute("open",""):this.removeAttribute("open")}show(){this.open=!0,this.emit("open",{})}hide(){this.open=!1,this.emit("close",{})}close(){this.hide()}disconnectedCallback(){super.disconnectedCallback(),this._keyHandler&&document.removeEventListener("keydown",this._keyHandler),this._autoScrollbar?.detach(),this._autoScrollbar=null}}m("mfd-dialog",Ze);const Je={_create(o){return new Promise(t=>{const e=document.createElement("mfd-dialog");e.setAttribute("title",o.title||"提示"),e.setAttribute("width",o.width||"380px"),e.setAttribute("show-close","");const i=document.createElement("div");i.textContent=o.message||"",i.style.cssText="min-height:48px;",e.appendChild(i);const s=document.createElement("div");s.setAttribute("slot","footer"),s.style.cssText="display:flex;gap:8px;";const r=(d,p,c)=>{const f=document.createElement("mfd-button");return f.setAttribute("variant",p?"primary":"default"),f.textContent=d,f.addEventListener("click",()=>{e.close(),e.remove(),t(c)}),f},a=r(o.cancelText||"取消",!1,!1),n=r(o.confirmText||"确定",!0,!0);o.showCancel!==!1&&s.appendChild(a),s.appendChild(n),e.appendChild(s),document.body.appendChild(e),requestAnimationFrame(()=>e.setAttribute("open",""))})},alert(o,t="提示",e={}){return this._create({message:o,title:t,showCancel:!1,confirmText:e.confirmText||"知道了",...e})},confirm(o,t="确认",e={}){return this._create({message:o,title:t,...e})}},vs=`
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
`;class Qe extends b{static get observedAttributes(){return["open","title","placement","direction","size","with-header","modal","close-on-click-modal","close-on-press-escape","show-close","custom-class"]}get open(){return this.has("open")}set open(t){t?this.setAttribute("open",""):this.removeAttribute("open")}get value(){return this.open}set value(t){this.open=!!t}html(){const e={rtl:"right",ltr:"left",ttb:"bottom",btt:"top",left:"left",right:"right",top:"top",bottom:"bottom"}[this.getAttribute("direction")]||this.getAttribute("placement")||"right";this.setAttribute("data-dir",e);const i=this.getAttribute("size");i&&this.style.setProperty("--mfd-drawer-size",i);const s=this.getAttribute("with-header")!=="false",r=this.getAttribute("show-close")!=="false",a=this.getAttribute("custom-class")||"";return`<style>${u}${vs}</style>
      <div class="overlay" data-mask></div>
      <aside class="drawer ${a}" role="dialog" aria-modal="true">
        ${s?`<div class="head"><span class="title"><slot name="title">${h(this.getAttribute("title")||"")}</slot></span>
          ${r?'<span class="close" data-close aria-label="关闭">'+v("close",16)+"</span>":""}</div>`:""}
        <div class="body"><slot></slot></div>
        <div class="foot"><slot name="footer"></slot></div>
      </aside>`}sync(t){t==="open"&&(this.emit(this.open?"open":"close",{}),this.emit("input",{value:this.open}),this.emit("update:modelValue",{value:this.open}))}close(){const t=()=>{this.open=!1};typeof this.beforeClose=="function"?this.beforeClose(t):t()}bind(){this.$("[data-mask]")?.addEventListener("click",()=>{this.getAttribute("close-on-click-modal")!=="false"&&this.close()}),this.$("[data-close]")?.addEventListener("click",()=>this.close()),this._keyHandler=e=>{e.key==="Escape"&&this.open&&this.getAttribute("close-on-press-escape")!=="false"&&this.close()},document.addEventListener("keydown",this._keyHandler);const t=this.$(".body");t&&(this._autoScrollbar?.detach(),this._autoScrollbar=T(t,this.$(".drawer"),{vertical:!0,horizontal:!1}))}disconnectedCallback(){super.disconnectedCallback(),this._keyHandler&&document.removeEventListener("keydown",this._keyHandler),this._autoScrollbar?.detach(),this._autoScrollbar=null}}m("mfd-drawer",Qe);const xs=`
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
`;class ti extends b{static get observedAttributes(){return["title","content","placement","visible","closable"]}html(){const t=!this.has("closable")||this.getAttribute("closable")!=="false";return`<style>${u}${xs}${_t}</style>
      <span class="anchor" part="anchor"><slot></slot></span>
      <div class="tip ${this.has("visible")?"show":""}" role="note">
        ${t?`<span class="close" data-close>${v("close",12)}</span>`:""}
        <div class="title">${h(this.getAttribute("title")||"")}</div>
        <div class="content">${h(this.getAttribute("content")||"")}<slot name="content"></slot></div>
        <span class="arrow"></span>
      </div>`}get visible(){return this.has("visible")}set visible(t){t?this.setAttribute("visible",""):this.removeAttribute("visible")}bind(){this._outside&&(this._outside(),this._outside=null),this._reposition&&(window.removeEventListener("scroll",this._reposition,!0),window.removeEventListener("resize",this._reposition),this._reposition=null);const t=this.$(".anchor"),e=this.$(".tip"),i=e.querySelector(".arrow"),s=()=>{D(t,e,{placement:this.getAttribute("placement")||"top",gap:14}),J(t,e,i,{size:14,edge:16})};t.addEventListener("click",()=>{this.has("visible")?this.close():this.show()}),this.$("[data-close]")?.addEventListener("click",a=>{a.stopPropagation(),this.close()});const r=()=>{e.classList.contains("show")!==this.has("visible")&&e.classList.toggle("show",this.has("visible")),this.has("visible")?(requestAnimationFrame(s),this._reposition||(this._reposition=()=>s(),window.addEventListener("scroll",this._reposition,!0),window.addEventListener("resize",this._reposition)),this._outside||(this._outside=F(this,()=>this.close(),{ignore:[e]}))):(this._reposition&&(window.removeEventListener("scroll",this._reposition,!0),window.removeEventListener("resize",this._reposition),this._reposition=null),this._outside&&(this._outside(),this._outside=null))};this._syncTip=r,r()}sync(){}close(){this.removeAttribute("visible"),this.emit("close",{}),this.emit("update:modelValue",{value:!1})}show(){this.setAttribute("visible",""),this.emit("open",{}),this.emit("update:modelValue",{value:!0})}disconnectedCallback(){super.disconnectedCallback(),this._outside&&(this._outside(),this._outside=null),this._reposition&&(window.removeEventListener("scroll",this._reposition,!0),window.removeEventListener("resize",this._reposition),this._reposition=null)}}m("mfd-teaching-tip",ti);class ei extends b{static get observedAttributes(){return["state","text","content"]}html(){const t=this.getAttribute("state")||"loading",e=t==="success"?v("checkCircle",18):t==="error"?v("error",18):'<span class="spin"></span>';return`<style>${u}
      :host { display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px;
              background: var(--mfd-flyout-bg); border: 1px solid var(--mfd-border);
              border-radius: var(--mfd-radius-md); box-shadow: var(--mfd-shadow-flyout); font-size: 14px; }
      :host([state="success"]) { color: var(--mfd-success-fg); }
      :host([state="error"]) { color: var(--mfd-error-fg); }
      .spin { width: 16px; height: 16px; border: 2px solid var(--mfd-surface-active); border-top-color: var(--mfd-accent);
              border-radius: 50%; display: inline-block; animation: mfd-state-spin .8s linear infinite; }
      @keyframes mfd-state-spin { to { transform: rotate(360deg); } }
    </style>${e}<span>${h(this.getAttribute("text")||this.textContent||"")}</span><slot></slot>`}}m("mfd-state-tooltip",ei);const ys=["日","一","二","三","四","五","六"],Mt=o=>String(o).padStart(2,"0"),ws=o=>`${o.getFullYear()}-${Mt(o.getMonth()+1)}-${Mt(o.getDate())}`,ii=(o,t)=>o&&t&&o.getFullYear()===t.getFullYear()&&o.getMonth()===t.getMonth()&&o.getDate()===t.getDate();function At(o){if(!o)return null;const[t,e,i]=String(o).split("-").map(Number);return!t||!e||!i?null:new Date(t,e-1,i)}const ks=`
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
`;class si extends b{static get observedAttributes(){return["value","month"]}html(){const t=At(this.getAttribute("value")),e=this.getAttribute("month"),i=e?At(`${e}-01`):t||new Date,s=i.getFullYear(),r=i.getMonth(),a=new Date(s,r,1),n=new Date(s,r,1-a.getDay()),d=new Date;let p="";for(let c=0;c<42;c++){const f=new Date(n.getFullYear(),n.getMonth(),n.getDate()+c),k=["day",f.getMonth()!==r?"other":"",ii(f,d)?"today":"",ii(f,t)?"selected":""].filter(Boolean).join(" ");p+=`<div class="${k}" data-date="${ws(f)}">${f.getDate()}</div>`}return`<style>${u}${ks}</style>
      <div class="cal" role="grid">
        <div class="head">
          <span class="nav" data-prev>${v("chevronLeft",15)}</span>
          <span class="title">${s} 年 ${r+1} 月</span>
          <span class="nav" data-next>${v("chevronRight",15)}</span>
        </div>
        <div class="grid">${ys.map(c=>`<div class="wd">${c}</div>`).join("")}${p}</div>
      </div>`}bind(){const t=e=>{const i=At(this.getAttribute("month")+"-01")||At(this.getAttribute("value"))||new Date,s=new Date(i.getFullYear(),i.getMonth()+e,1);this.setAttribute("month",`${s.getFullYear()}-${Mt(s.getMonth()+1)}`)};this.$("[data-prev]").addEventListener("click",()=>t(-1)),this.$("[data-next]").addEventListener("click",()=>t(1)),this.$$(".day").forEach(e=>e.addEventListener("click",()=>{this.value=e.dataset.date,this.emit("change",{value:this.value})}))}get value(){return this.getAttribute("value")||""}set value(t){this.setAttribute("value",String(t))}}m("mfd-calendar",si);const $s=`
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
`;class pt extends b{static get observedAttributes(){return["value","placeholder","disabled"]}html(){const t=this.getAttribute("value")||"";return`<style>${u}${$s}</style>
      <div class="root">
        <div class="control" role="button" tabindex="0">
          <span class="ico">${v("calendar",15)}</span>
          <span class="val ${t?"":"placeholder"}">${h(t||this.getAttribute("placeholder")||"选择日期")}</span>
          ${t?`<span class="clear" data-clear>${v("close",12)}</span>`:""}
        </div>
        <div class="pop" hidden><mfd-calendar value="${h(t)}"></mfd-calendar></div>
      </div>`}bind(){this._detachFollow?.(),this._detachFollow=null;const t=this.$(".control"),e=this.$(".pop"),i=this.$("mfd-calendar"),s=()=>{e.hidden||D(t,e,{placement:"bottom-start"})},r=()=>{e.hidden=!0,this._detachFollow?.(),this._detachFollow=null,typeof this._outside=="function"&&(this._outside(),this._outside=null)};t.addEventListener("click",a=>{if(a.target.closest("[data-clear]")){this.value="",this.emit("change",{value:""});return}if(this.has("disabled")||!e.hidden)return r();e.hidden=!1,requestAnimationFrame(s),this._detachFollow?.(),this._detachFollow=Z(s),this._outside=F(this,r,{ignore:[e]})}),i.addEventListener("change",a=>{this.value=a.detail.value,this.emit("change",{value:this.value}),r()})}get value(){return this.getAttribute("value")||""}set value(t){this.setAttribute("value",String(t??""))}unbind(){this._detachFollow?.(),this._detachFollow=null,super.unbind?.()}}m("mfd-date-picker",pt);const _s=`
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
`;class zt extends b{static get observedAttributes(){return["value","seconds"]}html(){const[t="00",e="00",i="00"]=String(this.getAttribute("value")||"00:00:00").split(":"),s=(r,a,n)=>{const d=Array.from({length:r},(p,c)=>{const f=Mt(c);return`<div class="cell ${f===a?"active":""}" data-key="${n}" data-value="${f}">${f}</div>`}).join("");return`<div class="col" data-col="${n}"><div class="pad"></div>${d}<div class="pad"></div></div>`};return`<style>${u}${_s}</style>
      <div class="root">
        <div class="control" role="button" tabindex="0"><span class="ico">${v("clock",15)}</span><span class="val">${h(String(this.getAttribute("value")||"00:00:00"))}</span></div>
        <div class="pop" hidden>
          ${s(24,t,"h")}<span class="sep">:</span>${s(60,e,"m")}
          ${this.has("seconds")?`<span class="sep">:</span>${s(60,i,"s")}`:""}
        </div>
      </div>`}bind(){this._detachFollow?.(),this._detachFollow=null;const t=this.$(".control"),e=this.$(".pop"),i=()=>{e.hidden||D(t,e,{placement:"bottom-start"})},s=()=>{e.hidden=!0,this._detachFollow?.(),this._detachFollow=null,typeof this._outside=="function"&&(this._outside(),this._outside=null)};t.addEventListener("click",()=>{if(!e.hidden)return s();e.hidden=!1,requestAnimationFrame(()=>{i(),this.$$(".col").forEach(r=>{const a=r.querySelector(".cell.active");a&&(r.scrollTop=a.offsetTop-68)})}),this._detachFollow?.(),this._detachFollow=Z(i),this._outside=F(this,s,{ignore:[e]})}),this.$$(".cell").forEach(r=>r.addEventListener("click",()=>{const a=String(this.value||"00:00:00").split(":"),n={h:0,m:1,s:2};a[n[r.dataset.key]]=r.dataset.value,this.value=a.slice(0,this.has("seconds")?3:2).join(":"),this.emit("change",{value:this.value})}))}get value(){return this.getAttribute("value")||"00:00:00"}set value(t){this.setAttribute("value",String(t))}unbind(){this._detachFollow?.(),this._detachFollow=null,super.unbind?.()}}m("mfd-time-picker",zt);const Ms=`
  :host { display: inline-flex; }
  .swatch { width: 32px; height: 32px; border-radius: 4px; cursor: pointer; position: relative;
            border: 1px solid var(--mfd-border-strong); overflow: hidden;
            background: ${dt}; }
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
           background: ${dt}; }
  .alpha .bar { position: absolute; inset: 0; border-radius: 6px; }
  .alpha .cursor { position: absolute; top: 50%; width: 12px; height: 16px; border: 2px solid #fff; border-radius: 50%;
                   box-shadow: 0 0 0 1px rgba(0,0,0,.3); transform: translate(-50%,-50%); pointer-events: none; }
  .predefine { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
  .chip { position: relative; width: 20px; height: 20px; border-radius: 4px; cursor: pointer; overflow: hidden;
          border: 1px solid var(--mfd-border); background: ${dt}; }
  .chip .fill { position: absolute; inset: 0; }
  .chip.selected { box-shadow: 0 0 0 2px var(--mfd-accent); }
  .footer { display: flex; align-items: center; gap: 6px; margin-top: 12px; }
  .footer input { flex: 1; min-width: 0; height: 26px; padding: 0 6px; font-size: 12px;
                  color: var(--mfd-text); background: var(--mfd-surface); border: 1px solid var(--mfd-border); border-radius: 3px; }
  .footer button { height: 26px; padding: 0 10px; font-size: 12px; cursor: pointer; color: var(--mfd-text);
                   background: var(--mfd-surface); border: 1px solid var(--mfd-border); border-radius: 3px; }
  .footer button.primary { color: #fff; background: var(--mfd-accent); border-color: var(--mfd-accent); }
  .footer button:hover { filter: brightness(.96); }
`;class ie extends b{static get observedAttributes(){return["value","show-alpha","color-format","size"]}constructor(){super(),this._hsv={h:180,s:1,v:1,a:1},this._predefine=[]}get value(){return this.getAttribute("value")||""}set value(t){t?this.setAttribute("value",String(t)):this.removeAttribute("value")}get predefine(){return this._predefine}set predefine(t){this._predefine=Array.isArray(t)?t:[],this._rendered&&this.render()}html(){const t=this.value||"#009faa";this._hsv=W(t);const e=this.has("show-alpha"),i=this.getAttribute("color-format")||(e?"rgb":"hex"),s=this._hsv,r=q(s.h,s.s,s.v);I(s,"hex");const a=this._predefine.length?this._predefine:le;return`<style>${u}${Ms}</style>
      <div class="swatch" data-trigger role="button" tabindex="0"><span class="fill" style="background:${h(t)}"></span></div>
      <div class="pop" hidden>
        <div class="picker">
          <div class="sv" data-sv style="background:hsl(${s.h},100%,50%)"><span class="cursor" style="left:${s.s*100}%;top:${(1-s.v)*100}%"></span></div>
          <div class="hue" data-hue><span class="cursor" style="top:${(1-s.h/360)*100}%"></span></div>
        </div>
        ${e?`<div class="alpha" data-alpha><div class="bar" style="background:linear-gradient(to right,rgba(${r.r},${r.g},${r.b},0),rgba(${r.r},${r.g},${r.b},1))"></div><span class="cursor" style="left:${s.a*100}%"></span></div>`:""}
        <div class="predefine">${a.map(n=>{const d=W(n),p=q(d.h,d.s,d.v);return`<div class="chip ${I(d,i).toLowerCase()===I(s,i).toLowerCase()?"selected":""}" data-color="${h(n)}" title="${h(n)}"><span class="fill" style="background:rgba(${p.r},${p.g},${p.b},${d.a})"></span></div>`}).join("")}</div>
        <div class="footer">
          <input data-input value="${h(I(s,i))}" aria-label="颜色值" />
          <button data-clear>清空</button>
          <button class="primary" data-confirm>确定</button>
        </div>
      </div>`}sync(t){t!=="value"&&(this._needRender=!0)}update(){if(!this._connected||!this._rendered)return;if(this._needRender){this._needRender=!1,this.render();return}if(!this.value)return;const t=this.$(".swatch .fill");t&&(t.style.background=this.value)}bind(){this._detachFollow?.(),this._detachFollow=null,typeof this._outside=="function"&&(this._outside(),this._outside=null);const t=this.$(".swatch"),e=this.$(".pop"),i=this._hsv,s=this.getAttribute("color-format")||(this.has("show-alpha")?"rgb":"hex"),r=()=>{e.hidden||D(t,e,{placement:"bottom-start",gap:6})},a=()=>{e.hidden=!0,this._detachFollow?.(),this._detachFollow=null,typeof this._outside=="function"&&(this._outside(),this._outside=null)},n=()=>{const x=q(i.h,i.s,i.v),y=this.$("[data-sv]"),M=y?.querySelector(".cursor");y&&(y.style.background=`hsl(${i.h},100%,50%)`),M&&(M.style.left=`${i.s*100}%`,M.style.top=`${(1-i.v)*100}%`);const E=this.$("[data-hue] .cursor");E&&(E.style.top=`${(1-i.h/360)*100}%`);const Y=this.$("[data-alpha] .cursor"),it=this.$("[data-alpha] .bar");Y&&(Y.style.left=`${i.a*100}%`),it&&(it.style.background=`linear-gradient(to right,rgba(${x.r},${x.g},${x.b},0),rgba(${x.r},${x.g},${x.b},1))`);const st=this.$("[data-input]");st&&(st.value=I(i,s));const mt=this.$(".swatch .fill");mt&&(mt.style.background=I(i,"rgba")),this.$$(".chip").forEach(K=>{const Ct=W(K.dataset.color);K.classList.toggle("selected",I(Ct,s).toLowerCase()===I(i,s).toLowerCase())}),this.emit("active-change",{value:I(i,s)})},d=(x,y)=>{const M=E=>{y(E),n()};x.addEventListener("pointerdown",E=>{if(this.has("disabled"))return;x.setPointerCapture(E.pointerId),M(E);const Y=()=>{x.removeEventListener("pointermove",M),x.removeEventListener("pointerup",Y)};x.addEventListener("pointermove",M),x.addEventListener("pointerup",Y)})},p=this.$("[data-sv]");p&&d(p,x=>{const y=p.getBoundingClientRect();i.s=_((x.clientX-y.left)/y.width,0,1),i.v=1-_((x.clientY-y.top)/y.height,0,1)});const c=this.$("[data-hue]");c&&d(c,x=>{const y=c.getBoundingClientRect();i.h=_((x.clientY-y.top)/y.height,0,1)*360});const f=this.$("[data-alpha]");f&&d(f,x=>{const y=f.getBoundingClientRect();i.a=_((x.clientX-y.left)/y.width,0,1)});const k=()=>{I(i,s);const x=this.$("[data-input]");if(x&&x.value.trim()){const y=W(x.value.trim());Object.assign(i,y)}this.value=I(i,s),this.emit("change",{value:this.value}),this.emit("update:modelValue",{value:this.value}),a()};t.addEventListener("click",()=>{if(!this.has("disabled")){if(!e.hidden)return a();Object.assign(i,W(this.value||"#009faa")),e.hidden=!1,requestAnimationFrame(()=>{r(),n()}),this._detachFollow?.(),this._detachFollow=Z(r),this._outside=F(this,a,{ignore:[e]})}}),this.$$(".chip").forEach(x=>x.addEventListener("click",()=>{Object.assign(i,W(x.dataset.color)),n()})),this.$("[data-clear]")?.addEventListener("click",()=>{this.value="",this.emit("change",{value:""}),this.emit("update:modelValue",{value:""}),a()}),this.$("[data-confirm]")?.addEventListener("click",k),this.$("[data-input]")?.addEventListener("keydown",x=>{x.key==="Enter"&&k()})}disconnectedCallback(){super.disconnectedCallback(),this._detachFollow?.(),this._detachFollow=null,typeof this._outside=="function"&&(this._outside(),this._outside=null)}}m("mfd-color-picker",ie);class St extends b{static get observedAttributes(){return["tint","blur","radius"]}html(){const t=this.getAttribute("tint")||"auto",e=this.getAttribute("blur")||"30px",i=this.getAttribute("radius")||"8px",s=getComputedStyle(document.documentElement).getPropertyValue("--mfd-bg").trim(),r=t==="dark"||t==="auto"&&(/#202020|#1|#2/.test(s)||document.documentElement.classList.contains("dark"));return`<style>${u}
      :host { display: block; }
      .acrylic { position: relative; border-radius: ${i}; overflow: hidden; isolation: isolate;
                 background: ${r?"rgba(32, 32, 32, 0.784)":"rgba(255, 255, 255, 0.706)"}; backdrop-filter: blur(${e}) saturate(1.5) brightness(1.03);
                 -webkit-backdrop-filter: blur(${e}) saturate(1.5) brightness(1.03);
                 border: 1px solid ${r?"rgba(255,255,255,0.10)":"rgba(0,0,0,0.067)"}; }
      .acrylic::before { content: ''; position: absolute; inset: 0; pointer-events: none; z-index: -1;
                         background: url("data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2264%22 height=%2264%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%223%22/></filter><rect width=%2264%22 height=%2264%22 filter=%22url(%23n)%22 opacity=%220.03%22/></svg>") center/64px 64px; }
      .inner { position: relative; padding: 16px; }
    </style><div class="acrylic"><div class="inner"><slot></slot></div></div>`}}m("mfd-acrylic",St);const As=`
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
`,se={help:{icon:"help",label:"帮助",event:"window-help"},min:{icon:"minimize",label:"最小化",event:"window-min"},max:{icon:"maximize",label:"最大化",event:"window-max"},close:{icon:"closeWindow",label:"关闭",event:"window-close"}};class oi extends b{static get observedAttributes(){return["title","icon","icon-color","window-buttons","controls","maximized","inactive","compact","flush","transparent"]}_controls(){if(this.getAttribute("window-buttons")==="false")return[];const t=this.getAttribute("controls");return t?t.split(",").map(e=>e.trim()).filter(e=>se[e]):["min","max","close"]}html(){const t=this.getAttribute("icon"),e=t&&(/^(https?:|data:|blob:|\/|\.\.?\/)/.test(t)||/\.(png|jpe?g|gif|svg|webp|avif|ico)$/i.test(t)),i=t?e?`<img src="${h(encodeURI(t))}" alt="" />`:v(t,16):"",s=this.hasAttribute("maximized"),r=this.getAttribute("icon-color"),a=this._controls().map(n=>{const d=se[n],p=v(n==="max"&&s?"restore":d.icon,12);return`<span class="winbtn ${n}" data-ctrl="${n}" tabindex="0" role="button"
        aria-label="${s&&n==="max"?"向下还原":d.label}" title="${s&&n==="max"?"向下还原":d.label}">${p}</span>`}).join("");return`<style>${u}${As}</style>
      <div class="bar" part="bar">
        <div class="zone left">
          ${i||this.getAttribute("title")?`<div class="brand">
            ${i?`<span class="icon"${r?` style="color:${h(r)}"`:""}>${i}</span>`:""}
            <span class="title">${h(this.getAttribute("title")||"")}</span>
          </div>`:""}
          <div class="commands"><slot name="leading"></slot></div>
        </div>
        <div class="zone mid"><slot></slot></div>
        <div class="zone right">
          <div class="actions"><slot name="actions"></slot></div>
          <div class="controls" part="controls">${a}</div>
        </div>
      </div>`}bind(){const t=this.$(".bar");t&&(this.$$("[data-ctrl]").forEach(e=>{const i=s=>{s.stopPropagation();const r=e.dataset.ctrl,a=se[r];a&&(r==="max"?this.emit("window-max",{maximized:!this.hasAttribute("maximized")}):this.emit(a.event,{}))};e.addEventListener("click",i),e.addEventListener("keydown",s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),i(s))})}),t.addEventListener("pointerdown",e=>{e.button!==0||this._blocked(e)||this.emit("mfd-titlebar-dragstart",{clientX:e.clientX,clientY:e.clientY,pointerId:e.pointerId,button:e.button})}),t.addEventListener("dblclick",e=>{this._blocked(e)||this.emit("window-dblclick",{})}))}_blocked(t){const e=t.composedPath?.()[0]||t.target;return e instanceof Element?!!e.closest('.no-drag, [data-ctrl], [data-no-drag], button, a, input, select, textarea, [contenteditable="true"], mfd-button, mfd-icon-button, mfd-select, mfd-combo-box, mfd-search-box'):!0}}m("mfd-title-bar",oi);const zs=`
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
`;class ri extends b{static get observedAttributes(){return["title","description","type","value","min","max","icon","expandable","expanded","help"]}connectedCallback(){super.connectedCallback();const t=this.closest("mfd-form");this.toggleAttribute("inform",!!t),this.has("expandable")&&!this.hasAttribute("expanded")&&!this.hasAttribute("collapsed")&&t?.getAttribute("expand-mode")==="expanded"&&this.setAttribute("expanded","")}attributeChangedCallback(t,e,i){if(e!==i){if(t==="value"||t==="expanded"){const s=this.$(".pct");t==="value"&&s&&(s.textContent=`${i}%`);return}super.attributeChangedCallback(t,e,i)}}html(){const t=this.getAttribute("type")||"custom";let e='<slot name="action"></slot>';if(t==="switch")e=`<mfd-switch ${this.has("value")?"checked":""}></mfd-switch>`;else if(t==="range"){const r=this.getNum("value",50);e=`<div class="range"><mfd-slider min="${this.getNum("min",0)}" max="${this.getNum("max",100)}" value="${r}"></mfd-slider><span class="pct">${r}%</span></div>`}else t==="primary"?e='<mfd-button variant="primary">设置</mfd-button>':t==="hyperlink"?e='<mfd-button variant="link">了解更多 →</mfd-button>':t==="color"&&(e="<mfd-color-picker></mfd-color-picker>");const i=this.getAttribute("icon"),s=this.has("expandable");return`<style>${u}${zs}</style>
      <div class="card">
        ${i?`<span class="lead-icon">${v(i,18)}</span>`:""}
        <div class="info"><div class="title-line"><span class="title">${h(this.getAttribute("title")||"")}</span>
          ${this.getAttribute("help")?`<span class="help" title="${h(this.getAttribute("help"))}">${v("help",14)}</span>`:""}</div>
          <div class="desc">${h(this.getAttribute("description")||"")}</div></div>
        <div class="action">${e}
          ${s?`<span class="expand-btn" data-expand role="button" tabindex="0" aria-label="展开">${v("chevronDown",14)}</span>`:""}
        </div>
      </div>
      ${s?'<div class="expand-body"><slot name="expand"></slot></div>':""}`}bind(){const t=this.$("[data-expand]"),e=()=>this.toggleAttribute("expanded");t?.addEventListener("click",e),t?.addEventListener("keydown",r=>{(r.key==="Enter"||r.key===" ")&&(r.preventDefault(),e())}),this.$("mfd-switch")?.addEventListener("change",r=>{this.toggleAttribute("value",r.detail.checked),this.emit("change",{value:r.detail.checked})}),this.$("mfd-slider")?.addEventListener("input",r=>{this.setAttribute("value",String(r.detail.value)),this.$(".pct").textContent=`${r.detail.value}%`,this.emit("change",{value:r.detail.value})}),this.$("mfd-color-picker")?.addEventListener("change",r=>this.emit("change",{value:r.detail.value}))}}m("mfd-settings-card",ri);const Ss={xs:"(max-width: 767px)",sm:"(min-width: 768px)",md:"(min-width: 992px)",lg:"(min-width: 1200px)",xl:"(min-width: 1920px)"},ft=["xs","sm","md","lg","xl"],Et=o=>`${(Number(o)/24*100).toFixed(8)}%`;function ai(o){if(o==null)return"";const t=typeof o=="object"?o:{span:o},e=[];return t.span!=null&&(e.push(`width:${Et(t.span)}`),Number(t.span)===0&&e.push("display:none")),t.offset!=null&&e.push(`margin-left:${Et(t.offset)}`),t.pull!=null&&e.push("position:relative",`right:${Et(t.pull)}`),t.push!=null&&e.push("position:relative",`left:${Et(t.push)}`),e.join(";")}const Es=`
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
`;class ni extends b{static get observedAttributes(){return["gutter","type","justify","align","gap","min-height","no-wrap"]}html(){const t=this.getNum("gutter",0),e=a=>a!=null&&/^\d+(\.\d+)?$/.test(a.trim())?`${a}px`:a,i=e(this.getAttribute("gap")),s=e(this.getAttribute("min-height")),r=[`--mfd-row-gutter: ${t}px`,i!=null?`--mfd-row-gap: ${h(i)}`:"",s!=null?`--mfd-row-min-height: ${h(s)}`:""].filter(Boolean).join(";");return`<style>${u}${Es}
      :host { ${r}; }
    </style><slot></slot>`}}m("mfd-row",ni);class oe extends b{static get observedAttributes(){return["span","offset","pull","push",...ft]}constructor(){super(),ft.forEach(t=>{this[`_${t}`]=void 0})}_get(t,e){const i=this[`_${t}`];return i??(this.hasAttribute(t)?this.getAttribute(t):e)}html(){const t=ai({span:this._get("span",24),offset:this._get("offset",0),pull:this._get("pull",0),push:this._get("push",0)}),e=ft.map(i=>{const s=this._get(i,null);if(s==null)return"";const r=ai(s);return r?`@media only screen and ${Ss[i]}{:host{${r}}}`:""}).join("");return`<style>${u}
      :host { display: block; box-sizing: border-box; float: left; position: relative;
              padding-left: calc(var(--mfd-row-gutter, 0px) / 2);
              padding-right: calc(var(--mfd-row-gutter, 0px) / 2); ${t} }
      ${e}
    </style><slot></slot>`}sync(t){ft.includes(t)&&(this[`_${t}`]=void 0)}}ft.forEach(o=>{Object.defineProperty(oe.prototype,o,{configurable:!0,get(){return this._get(o,null)},set(t){this[`_${o}`]=t,this._rendered&&this.render()}})}),m("mfd-col",oe);const Ls=`
  :host { display: flex; flex-direction: row; flex: 1; flex-basis: auto; box-sizing: border-box; min-width: 0; }
  :host([vertical]) { flex-direction: column; }
`;class li extends b{static get observedAttributes(){return["direction"]}connectedCallback(){super.connectedCallback(),this._observer=new MutationObserver(()=>this._resolveDirection()),this._observer.observe(this,{childList:!0}),requestAnimationFrame(()=>this._resolveDirection())}disconnectedCallback(){super.disconnectedCallback(),this._observer?.disconnect()}_resolveDirection(){const t=this.getAttribute("direction");if(t==="vertical")return this.setAttribute("vertical","");if(t==="horizontal")return this.removeAttribute("vertical");Array.from(this.children).some(i=>/^MFD-(HEADER|FOOTER)$/.test(i.tagName))?this.setAttribute("vertical",""):this.removeAttribute("vertical")}html(){return`<style>${u}${Ls}</style><slot></slot>`}}m("mfd-container",li);const re=`
  :host { display: block; box-sizing: border-box; flex-shrink: 0; }
`,Cs=`
  ${re}
  :host { padding: 0 20px; }
  :host([no-padding]) { padding: 0; }
`;class di extends b{static get observedAttributes(){return["height","no-padding"]}html(){return`<style>${u}${Cs}</style><slot></slot>`}connectedCallback(){this.hasAttribute("height")||this.setAttribute("height","60px"),super.connectedCallback()}sync(t){t==="height"&&(this.style.height=this.getAttribute("height")||"60px")}}m("mfd-header",di);const Rs=`
  ${re}
  :host { overflow: hidden; }
  /* no-scroll：滚动由内部内容自行处理（如文档站侧栏包了 mfd-scrollbar），
     不再产生内部滚动容器，避免 sticky 相对它定位而失效 */
  :host([no-scroll]) { overflow: visible; }
  .scroll-host { position: relative; width: 100%; height: 100%; }
  .scroll { width: 100%; height: 100%; overflow: auto; }
`;class ci extends b{static get observedAttributes(){return["width","no-scroll"]}html(){const t=this.has("no-scroll")?"<slot></slot>":'<div class="scroll-host"><div class="scroll"><slot></slot></div></div>';return`<style>${u}${Rs}</style>${t}`}connectedCallback(){this.hasAttribute("width")||this.setAttribute("width","300px"),super.connectedCallback()}sync(t){t==="width"&&(this.style.width=this.getAttribute("width")||"300px")}bind(){this._autoScrollbar?.detach(),this._autoScrollbar=null;const t=this.$(".scroll");t&&(this._autoScrollbar=T(t,this.$(".scroll-host"),{vertical:!0,horizontal:!1,gutter:!0}))}disconnectedCallback(){super.disconnectedCallback(),this._autoScrollbar?.detach(),this._autoScrollbar=null}}m("mfd-aside",ci);const Ts=`
  ${re}
  :host { padding: 0 20px; }
  :host([no-padding]) { padding: 0; }
`;class hi extends b{static get observedAttributes(){return["height","no-padding"]}html(){return`<style>${u}${Ts}</style><slot></slot>`}connectedCallback(){this.hasAttribute("height")||this.setAttribute("height","60px"),super.connectedCallback()}sync(t){t==="height"&&(this.style.height=this.getAttribute("height")||"60px")}}m("mfd-footer",hi);const Ps=`
  :host { display: block; flex: 1; flex-basis: auto; overflow: hidden; box-sizing: border-box; padding: 20px; }
  :host([no-padding]) { padding: 0; }
  :host([no-scroll]) { overflow: visible; }
  .scroll-host { position: relative; width: 100%; height: 100%; }
  .scroll { width: 100%; height: 100%; overflow: auto; }
`;class pi extends b{static get observedAttributes(){return["no-scroll","no-padding"]}html(){const t=this.has("no-scroll")?"<slot></slot>":'<div class="scroll-host"><div class="scroll"><slot></slot></div></div>';return`<style>${u}${Ps}</style>${t}`}bind(){this._autoScrollbar?.detach(),this._autoScrollbar=null;const t=this.$(".scroll");t&&(this._autoScrollbar=T(t,this.$(".scroll-host"),{vertical:!0,horizontal:!0,gutter:!0}))}disconnectedCallback(){super.disconnectedCallback(),this._autoScrollbar?.detach(),this._autoScrollbar=null}}m("mfd-main",pi);const Bs=`
  :host { display: block; box-sizing: border-box; }
  .form { display: flex; flex-direction: column; gap: var(--mfd-form-gap, 12px); width: 100%; }
  :host([inline]) .form { flex-direction: row; flex-wrap: wrap; align-items: flex-start; }
`;class fi extends b{static get observedAttributes(){return["label-width","label-align","control-align","gap","control-max","inline","expand-mode","row-height","item-gap"]}connectedCallback(){super.connectedCallback(),this._syncVars()}attributeChangedCallback(t,e,i){e!==i&&(this._syncVars(),super.attributeChangedCallback(t,e,i))}_syncVars(){Object.entries({"label-width":"--mfd-form-label-width","label-align":"--mfd-form-label-align","control-align":"--mfd-form-control-align",gap:"--mfd-form-gap","control-max":"--mfd-form-control-max","row-height":"--mfd-form-row-height","item-gap":"--mfd-form-item-gap"}).forEach(([e,i])=>{const s=this.getAttribute(e);s?this.style.setProperty(i,s):this.style.removeProperty(i)})}html(){return`<style>${u}${Bs}</style>
      <div class="form" part="form"><slot></slot></div>`}}m("mfd-form",fi);const Is=`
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
`;class ui extends b{static get observedAttributes(){return["label","required","full"]}html(){const t=this.getAttribute("label")||"",e=this.has("required");return`<style>${u}${Is}</style>
      <div class="row ${e?"required":""}" part="row">
        <div class="label" part="label"><slot name="label">${h(t)}</slot></div>
        <div class="control" part="control"><slot></slot><span class="actions" part="actions"><slot name="actions"></slot></span></div>
      </div>`}}m("mfd-form-item",ui);function ut(o,t,e=0){if(o==null||o==="")return e;const i=String(o).trim();if(i.endsWith("%"))return Math.max(0,t*parseFloat(i)/100);const s=parseFloat(i);return Number.isFinite(s)?Math.max(0,s):e}const mi=(o,t,e)=>Math.min(Math.max(o,t),Math.max(t,e)),Ds=`
  :host { display: block; box-sizing: border-box; width: 100%; height: 100%; min-width: 0; min-height: 0; }
  .split { display: flex; width: 100%; height: 100%; min-width: 0; min-height: 0; }
  :host([direction="vertical"]) .split { flex-direction: column; }
`;class bi extends b{static get observedAttributes(){return["direction","gutter"]}html(){return`<style>${u}${Ds}</style><div class="split" part="split"><slot></slot></div>`}get _vertical(){return this.getAttribute("direction")==="vertical"}connectedCallback(){super.connectedCallback(),this._ro=new ResizeObserver(()=>this._syncPanes()),this._ro.observe(this),requestAnimationFrame(()=>this._syncPanes())}disconnectedCallback(){super.disconnectedCallback(),this._ro?.disconnect()}_panes(){return Array.from(this.children).filter(t=>t.localName==="mfd-split-pane")}_syncPanes(){const t=this._panes(),e=t[t.length-1];t.forEach(i=>{i.setAttribute("data-dir",this._vertical?"vertical":"horizontal"),i.toggleAttribute("data-last",i===e)})}bind(){this._syncPanes?.()}sync(){this._syncPanes?.()}}m("mfd-split",bi);const Fs=`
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
`;class gi extends b{static get observedAttributes(){return["size","min","max","collapsed","scrollable","scroll-x","no-resize","padding","data-dir","data-last"]}get _vertical(){return this.getAttribute("data-dir")==="vertical"}_base(){const t=this.parentElement;return t?this._vertical?t.clientHeight:t.clientWidth:0}_sizeFromStyle(){const t=this._vertical;return this.getBoundingClientRect()[t?"height":"width"]}_applySize(t){this.style.flex=`0 0 ${Math.round(t)}px`}setSize(t){const e=this._base()||0,i=ut(this.getAttribute("min"),e,0),s=ut(this.getAttribute("max"),e,e||1/0),r=mi(Math.round(t),i,s);return this._applySize(r),this._suppressUpdate=!0,this.setAttribute("size",`${r}px`),this._suppressUpdate=!1,r}_applyFlexible(){this.style.flex="1 1 0"}_initSize(){if(this._drag)return;if(this.hasAttribute("collapsed")){this._applySize(0);return}const t=this.getAttribute("size");t!=null?this._applySize(ut(t,this._base(),160)):this._applyFlexible()}html(){const t=this.has("scrollable")?'<div class="scroll-host"><div class="scroll" part="scroll"><slot></slot></div></div>':'<div class="content" part="content"><slot></slot></div>';return`<style>${u}${Fs}</style>${t}
      <div class="handle" part="handle" title="拖动调整 · 双击折叠"></div>`}connectedCallback(){super.connectedCallback(),this._initSize(),requestAnimationFrame(()=>this._initSize())}sync(t){if(t==="collapsed"&&this._initSize(),t==="padding"){const e=this.getAttribute("padding");this.style.setProperty("--mfd-split-pane-padding",e==null?"":/^[\d.]+$/.test(e)?`${e}px`:e),this._suppressUpdate=!0,queueMicrotask(()=>{this._suppressUpdate=!1})}}update(){this._suppressUpdate||!this._connected||super.update()}bind(){this._autoScrollbar?.detach(),this._autoScrollbar=null;const t=this.$(".scroll");t&&(this._autoScrollbar=T(t,this.$(".scroll-host"),{vertical:!0,horizontal:this.has("scroll-x"),gutter:!0,persist:{vertical:!0}}));const e=this.$(".handle");e&&(e.onpointerdown=i=>this._onDragStart(i,e),e.ondblclick=()=>this.toggleAttribute("collapsed",!this.has("collapsed")))}_onDragStart(t,e){if(this.has("collapsed")||this.has("no-resize"))return;t.preventDefault(),e.setPointerCapture(t.pointerId),this.toggleAttribute("dragging",!0);const i=this._vertical,s=i?t.clientY:t.clientX,r=this._sizeFromStyle(),a=this._base(),n=ut(this.getAttribute("min"),a,40),d=ut(this.getAttribute("max"),a,a||1/0);let p=Math.round(r);const c=k=>{const x=i?k.clientY:k.clientX,y=mi(r+(x-s),n,d);p=Math.round(y),this._applySize(p),this.emit("resize",{size:p})},f=()=>{e.removeEventListener("pointermove",c),e.removeEventListener("pointerup",f),e.removeEventListener("pointercancel",f),this.removeAttribute("dragging"),this.getAttribute("size")!==`${p}px`&&(this._suppressUpdate=!0,this.setAttribute("size",`${p}px`),this._suppressUpdate=!1)};e.addEventListener("pointermove",c),e.addEventListener("pointerup",f),e.addEventListener("pointercancel",f)}disconnectedCallback(){super.disconnectedCallback(),this._autoScrollbar?.detach(),this._autoScrollbar=null}}m("mfd-split-pane",gi);const Hs=`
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
`;class vi extends b{static get observedAttributes(){return["title","collapsible","collapsed","borderless","no-scroll"]}html(){const t=h(this.getAttribute("title")||""),e=this.has("collapsible")?`<span class="chev">${v("chevronDown",14)}</span>`:"",i=this.has("no-scroll")?"<slot></slot>":'<div class="scroll-host"><div class="scroll" part="scroll"><slot></slot></div></div>';return`<style>${u}${Hs}</style>
      <div class="head" part="head">
        <span class="title">${t}<slot name="title"></slot></span>
        <slot name="actions"></slot>${e}
      </div>
      <div class="body" part="body">${i}</div>`}bind(){this._autoScrollbar?.detach(),this._autoScrollbar=null;const t=this.$(".scroll");if(t&&(this._autoScrollbar=T(t,this.$(".scroll-host"),{vertical:!0,horizontal:!0,gutter:!0})),this.has("collapsible")){const e=this.$(".head");e&&(e.onclick=()=>this.toggleAttribute("collapsed",!this.has("collapsed")))}}disconnectedCallback(){super.disconnectedCallback(),this._autoScrollbar?.detach(),this._autoScrollbar=null}}m("mfd-panel",vi);const Ns=o=>!!o&&(/^(https?:|data:|blob:|\/|\.\.?\/)/.test(o)||/\.(png|jpe?g|gif|svg|webp|avif|ico)$/i.test(o));function xi(o,t,e=24){const i=e;return Ns(o)?`<span class="app-tile" style="width:${i}px;height:${i}px;background-image:url('${h(encodeURI(o))}')"></span>`:`<span class="app-tile" style="width:${i}px;height:${i}px;--tile-color:${h(t||"var(--mfd-accent)")}">${v(o||"apps",Math.round(i*.58))}</span>`}const yi=`
  .app-tile {
    display: inline-grid; place-items: center; flex: none; box-sizing: border-box;
    border-radius: 26%; color: #fff; background-color: var(--tile-color, var(--mfd-accent));
    background-size: cover; background-position: center; background-repeat: no-repeat;
    box-shadow: inset 0 0 0 1px rgba(255,255,255,0.14);
  }
  .app-tile svg { display: block; }
`,js=`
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
`;class wi extends b{constructor(){super();V(this,"_onResize",()=>this._syncMetrics());this._windows=new Set,this._z=20,this._spawn=0,this._active=null,this._taskbarH=0}static get observedAttributes(){return["wallpaper","veil","taskbar-height"]}html(){const e=this.getAttribute("wallpaper"),i=this.getAttribute("veil")!=="none";return`<style>${u}${js}</style>
      <div class="wallpaper" part="wallpaper"${e?` style="background-image:url('${h(encodeURI(e))}')"`:""}></div>
      ${i?'<div class="veil" part="veil"></div>':""}
      <div class="icons" part="icons"><slot name="icons"></slot></div>
      <div class="windows" part="windows"><slot></slot></div>
      <div class="taskbar" part="taskbar"><slot name="taskbar"></slot></div>`}connectedCallback(){super.connectedCallback(),this._surface=this.$(".icons"),this._surface?.addEventListener("pointerdown",e=>{e.target===this._surface&&this.clearSelection()}),typeof ResizeObserver<"u"&&(this._ro=new ResizeObserver(()=>this._syncMetrics()),this._ro.observe(this)),this._mo=new MutationObserver(()=>this._syncMetrics()),this._mo.observe(this,{childList:!0}),requestAnimationFrame(()=>this._syncMetrics()),window.addEventListener("resize",this._onResize)}disconnectedCallback(){super.disconnectedCallback(),this._ro?.disconnect(),this._mo?.disconnect(),window.removeEventListener("resize",this._onResize)}clearSelection(){this.querySelectorAll("mfd-desktop-icon[selected]").forEach(e=>e.removeAttribute("selected")),this.emit("mfd-select",{item:null})}registerWindow(e){!e||this._windows.has(e)||(e._index=this._spawn++,this._windows.add(e),this._emitChange("add",e),this.focusWindow(e))}unregisterWindow(e){this._windows.delete(e)&&(this._active===e&&(this._active=null),this._emitChange("remove",e),this._activateTop())}get windows(){return[...this._windows]}getWindow(e){return e==null?null:this.windows.find(i=>i.getAttribute("name")===e||i.id===e)||null}openWindow(e){const i=this.getWindow(e);return i?(i.open(),i):null}nextOpenRect(e){const i=this.windowBounds,s=e?._rect||{},r=e?._minSize?.()||{minW:200,minH:140},a=Math.max(r.minW,s.w||620),n=Math.max(r.minH,s.h||440);if(a>i.width||n>i.height)return{x:0,y:0,w:a,h:n};const d=this.windows.filter(f=>f!==e&&!f.hasAttribute("hidden")&&!f.hasAttribute("minimized")).sort((f,k)=>(Number(k.style.zIndex)||0)-(Number(f.style.zIndex)||0));let p,c;if(!d.length)p=(i.width-a)/2,c=(i.height-n)/2;else{const f=d[0]._rect||{},k=28;if(p=(f.x||0)+k,c=(f.y||0)+k,p+a>i.width||c+n>i.height){const x=14+d.length%3*12;p=x,c=x}}return{x:_(Math.round(p),0,Math.max(0,i.width-a)),y:_(Math.round(c),0,Math.max(0,i.height-n)),w:a,h:n}}focusWindow(e){!e||e.hasAttribute("hidden")||e.hasAttribute("minimized")||(this._windows.forEach(i=>{const s=i===e;i.toggleAttribute("active",s),i._syncChrome?.()}),e.style.zIndex=String(++this._z),this._active=e,this._emitChange("focus",e))}_activateTop(e){const s=this.windows.filter(r=>r!==e&&!r.hasAttribute("hidden")&&!r.hasAttribute("minimized")).sort((r,a)=>(Number(a.style.zIndex)||0)-(Number(r.style.zIndex)||0))[0]||null;this._windows.forEach(r=>{const a=r===s;r.toggleAttribute("active",a),r._syncChrome?.()}),this._active=s,this._emitChange("focus",s)}_emitChange(e,i){this.emit("mfd-desktop-change",{type:e,window:i,windows:this.windows})}get windowBounds(){const i=this.$(".windows")?.getBoundingClientRect();if(i&&i.width>8&&i.height>8)return{left:i.left,top:i.top,width:i.width,height:i.height};const s=this.getBoundingClientRect();return{left:s.left,top:s.top,width:s.width||800,height:Math.max(160,(s.height||600)-this._taskbarH)}}_syncMetrics(){const e=this.querySelector("mfd-taskbar"),i=e?e.getBoundingClientRect().height:0,s=this.getNum("taskbar-height",e?48:0),r=Math.round(i||s||0);r!==this._taskbarH&&(this._taskbarH=r,this.style.setProperty("--mfd-desktop-taskbar-h",`${r}px`));const a=this.clientWidth>0&&this.clientWidth<760;a!==this.hasAttribute("compact")&&this.toggleAttribute("compact",a),this._windows.forEach(n=>n._clampToBounds?.())}}m("mfd-desktop",wi);const Os=`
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
`;class ki extends b{static get observedAttributes(){return["icon","label","icon-color","size","selected","for"]}html(){const t=this.getNum("size",44);return`<style>${u}${Os}${yi}</style>
      <div class="icon" part="icon" role="button" tabindex="0" aria-label="${h(this.getAttribute("label")||"")}">
        <span class="tile-wrap">${xi(this.getAttribute("icon"),this.getAttribute("icon-color"),t)}</span>
        <span class="label">${h(this.getAttribute("label")||"")}</span>
      </div>`}bind(){const t=this.$(".icon");t&&(t.addEventListener("click",()=>this.select()),t.addEventListener("dblclick",()=>this.open()),t.addEventListener("keydown",e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.open())}))}select(){const t=this.closest("mfd-desktop");t&&t.querySelectorAll("mfd-desktop-icon").forEach(e=>{e!==this&&e.removeAttribute("selected")}),this.setAttribute("selected",""),this.emit("select",{for:this.getAttribute("for")})}open(){const t=this.getAttribute("for"),e=this.closest("mfd-desktop");e&&t&&e.openWindow(t),this.emit("open",{for:t})}}m("mfd-desktop-icon",ki);const Ws=`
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
`,Ys=["n","s","e","w","ne","nw","se","sw"],$i=["x","y","width","height","min-width","min-height"],Vs=["active","maximized","minimized","dragging","resizing","opening","closing"];let qs=20;class _i extends b{constructor(){super();V(this,"_onDragStart",e=>{if(!this.movable)return;const i=e.detail||{};if(i.button!=null&&i.button!==0)return;e.stopPropagation?.();const s=this._bounds();if(this.maximized){const r=i.clientX-s.left;this.restore({silent:!0,animate:!1}),this._rect.x=_(r-this._rect.w/2,0,Math.max(0,s.width-this._rect.w)),this._rect.y=0,this._applyRect()}this._drag={sx:i.clientX,sy:i.clientY,x:this._rect.x,y:this._rect.y},this.setAttribute("dragging",""),document.documentElement.style.userSelect="none",document.addEventListener("pointermove",this._onDragMove),document.addEventListener("pointerup",this._onDragEnd),document.addEventListener("pointercancel",this._onDragEnd)});V(this,"_onDragMove",e=>{if(!this._drag)return;const i=this._bounds();this._rect.x=this._drag.x+(e.clientX-this._drag.sx),this._rect.y=this._drag.y+(e.clientY-this._drag.sy),this._clampXY(this._rect,i),this._applyRect()});V(this,"_onDragEnd",()=>{this._drag&&(this._endDrag(),this._userAdjusted=!0,this._reflectGeometry(),this.emit("move",{x:this._rect.x,y:this._rect.y}))});V(this,"_onResizeMove",e=>{const i=this._rz;if(!i)return;const{dir:s,rect:r}=i,a=e.clientX-i.sx,n=e.clientY-i.sy,d=this._bounds(),{minW:p,minH:c}=this._minSize();let{x:f,y:k,w:x,h:y}=r;s.includes("e")&&(x=Math.max(p,r.w+a)),s.includes("s")&&(y=Math.max(c,r.h+n)),s.includes("w")&&(x=Math.max(p,r.w-a),f=r.x+r.w-x),s.includes("n")&&(y=_(r.h-n,c,r.y+r.h),k=r.y+r.h-y),this._rect={x:f,y:Math.max(0,k),w:x,h:y},this._clampXY(this._rect,d),this._applyRect()});V(this,"_onResizeEnd",()=>{this._rz&&(this._endResize(),this._userAdjusted=!0,this._reflectGeometry(),this.emit("resize",{width:this._rect.w,height:this._rect.h}))});this._rect=null,this._restoreRect=null,this._geoReady=!1}static get observedAttributes(){return["name","title","icon","icon-color","controls","mica","rounded","resizable","movable","active","maximized","minimized","no-titlebar","reset-on-close",...$i]}html(){const e=this.hasAttribute("no-titlebar"),i=this.getAttribute("controls")||"min,max,close",s=e?"":`<slot name="titlebar">${this._titlebarMarkup(i)}</slot>`,r=this.getAttribute("resizable")==="false"?"":Ys.map(a=>`<span class="rz rz-${a}" data-dir="${a}"></span>`).join("");return`<style>${u}${Ws}</style>
      <div class="win" part="window">
        ${this.has("mica")?'<div class="mica" aria-hidden="true"></div>':""}
        ${s}
        <div class="body" part="body"><slot></slot></div>
        ${r}
      </div>`}_titlebarMarkup(e){const i=[`controls="${h(e)}"`,"flush"];return this.getAttribute("title")&&i.push(`title="${h(this.getAttribute("title"))}"`),this.getAttribute("icon")&&i.push(`icon="${h(this.getAttribute("icon"))}"`),this.getAttribute("icon-color")&&i.push(`icon-color="${h(this.getAttribute("icon-color"))}"`),this.hasAttribute("maximized")&&i.push("maximized"),this.hasAttribute("active")||i.push("inactive"),`<mfd-title-bar ${i.join(" ")}></mfd-title-bar>`}connectedCallback(){super.connectedCallback(),this._wire(),this.desktop?.registerWindow(this),this._initGeometry(),this.desktop||this.activate()}disconnectedCallback(){super.disconnectedCallback(),this._endDrag(),this._endResize(),this.desktop?.unregisterWindow(this)}attributeChangedCallback(e,i,s){if(i!==s){if($i.includes(e)){!this._reflecting&&this._geoReady&&this._rect&&this._applyRectFromAttrs();return}if(Vs.includes(e)){this._syncChrome();return}super.attributeChangedCallback(e,i,s)}}get desktop(){return this.closest("mfd-desktop")}get maximized(){return this.hasAttribute("maximized")}get minimized(){return this.hasAttribute("minimized")}get active(){return this.hasAttribute("active")}get movable(){return this.getAttribute("movable")!=="false"}get titleBar(){return this.querySelector("mfd-title-bar")||this.shadowRoot.querySelector("mfd-title-bar")}bind(){this._bindHandles(),this._syncChrome(),this._rect&&this._applyRect()}_bindHandles(){this.$$(".rz").forEach(e=>{e.__mfdBound||(e.__mfdBound=!0,e.addEventListener("pointerdown",i=>{i.button===0&&(i.preventDefault(),i.stopPropagation(),this._startResize(i,e.dataset.dir))}))})}_wire(){this._wired||(this._wired=!0,this.addEventListener("pointerdown",()=>this.activate(),!0),this.addEventListener("mfd-titlebar-dragstart",this._onDragStart),this.addEventListener("window-dblclick",e=>{e.stopPropagation(),this.toggleMaximize()}),this.addEventListener("window-min",()=>this.minimize()),this.addEventListener("window-max",e=>{(e.detail&&typeof e.detail.maximized=="boolean"?e.detail.maximized:!this.maximized)?this.maximize():this.restore()}),this.addEventListener("window-close",()=>this.close()),this.addEventListener("window-help",()=>this.emit("help",{})))}_measure(e,i,s){const r=this.getAttribute(e);if(r==null)return i;const a=parseFloat(r);return Number.isFinite(a)?String(r).trim().endsWith("%")?a/100*s:a:i}_minSize(){return{minW:Math.max(200,this.getNum("min-width",360)),minH:Math.max(140,this.getNum("min-height",240))}}_initGeometry(){if(this._geoReady)return;const e=this._bounds(),{minW:i,minH:s}=this._minSize(),r=Math.max(i,this._measure("width",620,e.width)),a=Math.max(s,this._measure("height",440,e.height));if(e.width<40){this._rect={x:16,y:16,w:r,h:a},this._applyRect(),requestAnimationFrame(()=>this._initGeometry());return}const n=this._index||0,d=this.getAttribute("open-position")||"center",p=this.hasAttribute("x"),c=this.hasAttribute("y"),f=this._centerPos(e,r,a);let k=p?this._measure("x",0,e.width):d==="center"?f.x:40+n*30,x=c?this._measure("y",0,e.height):d==="center"?f.y:32+n*26;this._pctSpec={x:this.getAttribute("x"),y:this.getAttribute("y"),width:this.getAttribute("width"),height:this.getAttribute("height")},this._rect={x:k,y:x,w:r,h:a},this._clampXY(this._rect,e),this._geoReady=!0,this._applyRect()}_layoutFromSpec(e){const i=this._pctSpec;if(!i||i.x==null&&i.y==null&&i.width==null&&i.height==null)return!1;const{minW:s,minH:r}=this._minSize(),a=Math.max(s,this._measure("width",this._rect.w,e.width)),n=Math.max(r,this._measure("height",this._rect.h,e.height));let d=this._measure("x",this._rect.x,e.width),p=this._measure("y",this._rect.y,e.height);const c=this.getAttribute("open-position")||"center",f=this._centerPos(e,a,n);return i.x==null&&c==="center"&&(d=f.x),i.y==null&&c==="center"&&(p=f.y),this._rect={x:d,y:p,w:a,h:n},this._clampXY(this._rect,e),!0}_bounds(){const e=this.desktop;if(e)return e.windowBounds;const s=this.parentElement?.getBoundingClientRect();return{left:s?.left||0,top:s?.top||0,width:s?.width||800,height:s?.height||600}}_applyRect(e=!1){this._rect&&(e&&(this.setAttribute("animating",""),clearTimeout(this._animTimer),this._animTimer=setTimeout(()=>this.removeAttribute("animating"),240)),this.style.left=`${Math.round(this._rect.x)}px`,this.style.top=`${Math.round(this._rect.y)}px`,this.style.width=`${Math.round(this._rect.w)}px`,this.style.height=`${Math.round(this._rect.h)}px`)}_applyRectFromAttrs(){const e=this._rect;if(!e)return;const i=this._bounds();this.hasAttribute("x")&&(e.x=this._measure("x",e.x,i.width)),this.hasAttribute("y")&&(e.y=this._measure("y",e.y,i.height)),this.hasAttribute("width")&&(e.w=this._measure("width",e.w,i.width)),this.hasAttribute("height")&&(e.h=this._measure("height",e.h,i.height)),this._clampRect(),this._applyRect()}_clampXY(e,i){const s=Math.min(e.w,100),r=Math.min(e.h,48),a=s-e.w,n=Math.max(a,i.width-s);e.x=_(e.x,a,n),e.y=_(e.y,0,Math.max(0,i.height-r))}_centerPos(e,i,s){return i>e.width||s>e.height?{x:0,y:0}:{x:(e.width-i)/2,y:(e.height-s)/2}}_clampRect(){const e=this._bounds(),i=this._rect,{minW:s,minH:r}=this._minSize();i.w=Math.max(s,i.w),i.h=Math.max(r,i.h),this._clampXY(i,e)}_clampToBounds(){if(!this._geoReady||!this._rect){this._initGeometry();return}if(this.maximized){this._fillBounds(!1);return}if(!this._userAdjusted&&this._layoutFromSpec(this._bounds())){this._applyRect();return}this._clampRect(),this._applyRect()}_fillBounds(e=!0){const i=this._bounds();this._rect={x:0,y:0,w:i.width,h:i.height},this._applyRect(e)}_reflectGeometry(){if(!this._rect)return;const e={...this._rect};this._reflecting=!0,this.setAttribute("x",String(Math.round(e.x))),this.setAttribute("y",String(Math.round(e.y))),this.setAttribute("width",String(Math.round(e.w))),this.setAttribute("height",String(Math.round(e.h))),this._reflecting=!1}_endDrag(){this._drag=null,document.documentElement.style.userSelect="",document.removeEventListener("pointermove",this._onDragMove),document.removeEventListener("pointerup",this._onDragEnd),document.removeEventListener("pointercancel",this._onDragEnd),this.removeAttribute("dragging")}_startResize(e,i){!i||!this._rect||(this._rz={dir:i,sx:e.clientX,sy:e.clientY,rect:{...this._rect}},this.setAttribute("resizing",""),document.documentElement.style.userSelect="none",document.addEventListener("pointermove",this._onResizeMove),document.addEventListener("pointerup",this._onResizeEnd),document.addEventListener("pointercancel",this._onResizeEnd))}_endResize(){this._rz=null,document.documentElement.style.userSelect="",document.removeEventListener("pointermove",this._onResizeMove),document.removeEventListener("pointerup",this._onResizeEnd),document.removeEventListener("pointercancel",this._onResizeEnd),this.removeAttribute("resizing")}activate(){if(!(this.hasAttribute("hidden")||this.minimized)){if(this.desktop)return this.desktop.focusWindow(this);this.setAttribute("active",""),this.style.zIndex=String(++qs),this._syncChrome()}}_applyOpenPosition(){const e=this.getAttribute("open-position")||"center";if(e==="keep")return;const i=this._bounds(),{minW:s,minH:r}=this._minSize(),a=this._rect||{},n=Math.max(s,a.w||620),d=Math.max(r,a.h||440),p=this._centerPos(i,n,d);let c,f;if(e==="center")c=p.x,f=p.y;else{const k=this.desktop?.nextOpenRect(this);c=k?k.x:p.x,f=k?k.y:p.y}this._rect={x:Math.round(c),y:Math.round(f),w:n,h:d},this._clampXY(this._rect,i),this._userAdjusted=!0,this._applyRect()}open(){const e=this.hasAttribute("hidden"),i=this.hasAttribute("minimized");clearTimeout(this._closeTimer),this.removeAttribute("hidden"),this.removeAttribute("minimized"),this.removeAttribute("closing"),e&&!i&&this._applyOpenPosition(),(e||i)&&(this.setAttribute("opening",""),clearTimeout(this._openTimer),this._openTimer=setTimeout(()=>this.removeAttribute("opening"),220)),this.activate(),this._syncChrome(),e&&this.desktop?._emitChange("open",this),this.emit("open",{})}close(){this.hasAttribute("hidden")||(this.setAttribute("closing",""),clearTimeout(this._closeTimer),this._closeTimer=setTimeout(()=>{this.setAttribute("hidden",""),this.removeAttribute("closing"),this.desktop?._emitChange("close",this),this.desktop?._activateTop(this),this.has("reset-on-close")&&this.emit("mfd-reset",{name:this.getAttribute("name")})},150),this.emit("close",{}))}minimize(){this.hasAttribute("hidden")||this.hasAttribute("minimized")||(this.setAttribute("minimized",""),this.desktop?._emitChange("minimize",this),this.desktop?._activateTop(this),this.emit("minimize",{}))}maximize(){this.maximized||(this._restoreRect={...this._rect},this.setAttribute("maximized",""),this._fillBounds(!0),this._syncChrome(),this.desktop?._emitChange("maximize",this),this.emit("maximize",{}))}restore(e={}){this.maximized&&(this.removeAttribute("maximized"),this._restoreRect&&(this._rect={...this._restoreRect},this._clampRect(),this._applyRect(e.animate!==!1)),this._syncChrome(),e.silent||(this.desktop?._emitChange("restore",this),this.emit("restore",{})))}toggleMaximize(){this.maximized?this.restore():this.maximize()}reset(){this.removeAttribute("maximized"),this.removeAttribute("minimized"),this._restoreRect=null;const e=this._bounds(),{minW:i,minH:s}=this._minSize(),r=Math.max(i,this._measure("width",this._rect?.w||620,e.width)),a=Math.max(s,this._measure("height",this._rect?.h||440,e.height));this._rect={x:16,y:16,w:r,h:a},this._pctSpec=null,this._userAdjusted=!0,this._applyRect(!0),this.hasAttribute("hidden")&&this.open(),this.activate(),this._syncChrome(),this.desktop?._emitChange("reset",this),this.emit("reset",{x:this._rect.x,y:this._rect.y,w:r,h:a})}toggle(){if(this.hasAttribute("hidden")||this.minimized)return this.open();if(this.hasAttribute("active"))return this.minimize();this.activate()}_syncChrome(){const e=this.titleBar;e&&(this.hasAttribute("active")?e.removeAttribute("inactive"):e.setAttribute("inactive",""),this.maximized?e.setAttribute("maximized",""):e.removeAttribute("maximized"))}}m("mfd-window",_i);const Xs=`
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
`;class Mi extends b{static get observedAttributes(){return["start","clock","labels","height"]}constructor(){super(),this._timer=null}html(){const t=this.getAttribute("height");return t&&(this.style.height=t),`<style>${u}${Xs}${yi}</style>
      <div class="bar" part="bar">
        <div class="left"><slot name="start"></slot></div>
        <div class="items">
          ${this.hasAttribute("start")?`<button class="start" part="start" data-start aria-label="开始">${me(20)}</button>`:""}
          <div class="items-inner" data-items></div>
        </div>
        <div class="right">
          <slot name="tray"></slot>
          ${this.hasAttribute("clock")?'<div class="clock" part="clock"><span class="time" data-time></span><span class="date" data-date></span></div>':""}
        </div>
      </div>
      <div class="ctx-menu" data-ctx hidden part="context-menu">
        <button class="ctx-item" data-act="maximize">${v("maximize",16)}<span>最大化 / 还原</span></button>
        <button class="ctx-item" data-act="reset">${v("refresh",16)}<span>重置位置</span></button>
        <button class="ctx-item danger" data-act="close">${v("close",16)}<span>关闭</span></button>
      </div>`}connectedCallback(){super.connectedCallback(),this._desktop=this.closest("mfd-desktop"),this._onDesktopChange=()=>this._renderItems(),this._desktop?.addEventListener("mfd-desktop-change",this._onDesktopChange),typeof ResizeObserver<"u"&&(this._ro=new ResizeObserver(()=>this.toggleAttribute("compact",this.clientWidth<560)),this._ro.observe(this)),requestAnimationFrame(()=>this._renderItems())}disconnectedCallback(){super.disconnectedCallback(),this._desktop?.removeEventListener("mfd-desktop-change",this._onDesktopChange),this._ro?.disconnect(),clearInterval(this._timer),document.removeEventListener("pointerdown",this._onDocPointer),document.removeEventListener("keydown",this._onCtxKey)}bind(){this.$("[data-start]")?.addEventListener("click",()=>this.emit("mfd-start",{}));const t=this.$("[data-items]");t?.addEventListener("click",i=>{const s=i.target.closest(".item");if(!s)return;const r=this._desktop?.getWindow(s.dataset.win);r&&r.toggle()}),t?.addEventListener("contextmenu",i=>{const s=i.target.closest(".item");if(!s)return;i.preventDefault();const r=this._desktop?.getWindow(s.dataset.win);if(!r)return;this._ctxWin=r;const a=this.$("[data-ctx]"),n=s.getBoundingClientRect();a.hidden=!1,a.style.left=`${Math.max(4,Math.min(n.left-this.getBoundingClientRect().left,this.clientWidth-180))}px`});const e=this.$("[data-ctx]");e?.addEventListener("click",i=>{const s=i.target.closest("[data-act]");if(!s||!this._ctxWin)return;const r=this._ctxWin,a=s.dataset.act;a==="maximize"?r.toggleMaximize():a==="reset"?r.reset():a==="close"&&r.close(),e.hidden=!0,this._ctxWin=null}),this._onDocPointer=i=>{this._ctxWin&&!i.composedPath().includes(e)&&(e.hidden=!0,this._ctxWin=null)},this._onCtxKey=i=>{i.key==="Escape"&&this._ctxWin&&(e.hidden=!0,this._ctxWin=null)},document.addEventListener("pointerdown",this._onDocPointer),document.addEventListener("keydown",this._onCtxKey),this._renderItems(),this._tickClock(),this.hasAttribute("clock")&&!this._timer&&(this._timer=setInterval(()=>this._tickClock(),2e4))}_tickClock(){const t=new Date,e=this.$("[data-time]"),i=this.$("[data-date]");e&&(e.textContent=`${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`),i&&(i.textContent=`${t.getFullYear()}/${t.getMonth()+1}/${t.getDate()}`)}_renderItems(){const t=this.$("[data-items]");if(!t)return;const e=this._desktop?this._desktop.windows.filter(i=>!i.hasAttribute("hidden")):[];t.innerHTML=e.map(i=>{const s=i.getAttribute("name")||i.id||"",a=["item",i.hasAttribute("active")&&!i.hasAttribute("minimized")?"active":"",i.hasAttribute("minimized")?"minimized":""].filter(Boolean).join(" "),n=i.getAttribute("title")||"";return`<button class="${a}" data-win="${h(s)}" title="${h(n)}" aria-label="${h(n)}">
        ${xi(i.getAttribute("icon"),i.getAttribute("icon-color"),26)}
        ${this.hasAttribute("labels")?`<span class="label">${h(n)}</span>`:""}
        <span class="ind"></span>
      </button>`}).join("")}}m("mfd-taskbar",Mi);const Us=`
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
`;class Ai extends b{static get observedAttributes(){return["title","min-col-width","gap","columns"]}html(){const t=this.getAttribute("title"),e=this.getAttribute("min-col-width")||"178px",i=this.getAttribute("gap")||"10px",s=this.getAttribute("columns")||"",r=`<div class="fg-head" part="header">
      ${t?`<h3 class="title">${h(t)}</h3>`:""}<slot name="header"></slot>
    </div>`,a=`--fg-min-col:${h(e)};--fg-gap:${h(i)};${s?`--fg-cols:${h(s)}`:""}`;return`<style>${u}${Us}</style>
      <div class="fg" part="grid-container">
        ${r}
        <div class="fg-host"><div class="fg-scroll" part="scroll">
          <div class="fg-grid" part="grid" style="${a}"><slot></slot></div>
        </div></div>
        <div class="fg-foot" part="footer"><slot name="footer"></slot></div>
      </div>`}bind(){this._autoScrollbar?.detach(),this.has("no-scroll")||(this._autoScrollbar=T(this.$(".fg-scroll"),this.$(".fg-host"),{vertical:!0,horizontal:!1}))}disconnectedCallback(){super.disconnectedCallback(),this._autoScrollbar?.detach(),this._autoScrollbar=null}}m("mfd-flow-grid",Ai);const Ks=`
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
`;class zi extends b{static get observedAttributes(){return["icon","icon-color","title","subtitle","selected","disabled","chevron","href","target"]}html(){const t=this.getAttribute("icon"),e=this.getAttribute("icon-color"),i=this.getAttribute("title")||"",s=this.getAttribute("subtitle")||"",r=t?`<span class="icon"${e?` style="color:${h(e)}"`:""}>${v(t,20)}</span>`:"";return`<style>${u}${Ks}</style>
      <div class="tile" part="tile" role="button" tabindex="0">
        ${r}
        <span class="info">
          <span class="title" part="title">${h(i)}</span>
          ${s?`<span class="subtitle" part="subtitle">${h(s)}</span>`:""}
          <slot></slot>
        </span>
        <span class="chev" part="chevron">${v("chevronRight",14)}</span>
      </div>`}bind(){const t=this.$(".tile");if(!t)return;const e=i=>{if(this.has("disabled"))return;const s=this.getAttribute("href");s&&window.open(s,this.getAttribute("target")||"_blank","noopener,noreferrer"),this.emit("mfd-click",{originalEvent:i,value:this.getAttribute("value"),href:s})};t.addEventListener("click",e),t.addEventListener("keydown",i=>{(i.key==="Enter"||i.key===" ")&&(i.preventDefault(),e(i))})}}m("mfd-tile",zi);const Gs=`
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
`;class Si extends b{static get observedAttributes(){return["kicker","title","subtitle","watermark"]}html(){const t=this.getAttribute("kicker"),e=this.getAttribute("title")||"",i=this.getAttribute("subtitle"),s=this.getAttribute("watermark");return`<style>${u}${Gs}</style>
      <div class="banner" part="banner">
        <div class="text">
          ${t?`<div class="kicker" part="kicker">${h(t)}</div>`:""}
          <div class="title" part="title">${h(e)}</div>
          ${i?`<div class="subtitle" part="subtitle">${h(i)}</div>`:""}
          <slot></slot>
        </div>
        ${s?`<div class="watermark" part="watermark">${h(s)}</div>`:""}
      </div>`}}m("mfd-banner",Si);const Zs=`
  :host { display: block; }
  .kv { display: flex; gap: 6px; align-items: baseline; font-size: 12px; line-height: 1.75; }
  .label { color: var(--mfd-text-tertiary); flex: none; }
  .value { color: var(--mfd-text-secondary); min-width: 0; overflow: hidden; text-overflow: ellipsis; }
`;class Ei extends b{static get observedAttributes(){return["label","value"]}html(){const t=this.getAttribute("label")||"",e=this.getAttribute("value")||"";return`<style>${u}${Zs}</style>
      <div class="kv" part="row">
        ${t?`<span class="label" part="label">${h(t)}</span>`:""}
        <span class="value" part="value">${h(e)}<slot></slot></span>
      </div>`}}m("mfd-key-value",Ei);const Js=`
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
`;class Li extends b{static get observedAttributes(){return["cursor","prompt"]}constructor(){super(),this.lines=[]}setLines(t){this.lines=Array.isArray(t)?t:[],this._rendered&&this.update()}appendLine(t){this.lines.push(typeof t=="string"?{text:t}:t),this._rendered&&this.update()}clear(){this.lines=[],this._rendered&&this.update()}_lineHtml(t){const e=String(t.text??"");return`<div class="line ${["dim","info","cmd","success","warn","error","accent"].includes(t.level)?t.level:"info"}">${h(e).replace(/</g,"&lt;")}</div>`}_scrollBottom(){const t=this.$(".scroll");t&&(t.scrollTop=t.scrollHeight),this._autoScrollbar?.update()}html(){const t=this.lines.map(s=>this._lineHtml(s)).join(""),e=h(this.getAttribute("prompt")||""),i=`<div class="line cmd prompt-line">${e}${e?" ":""}<span class="cursor"></span></div>`;return`<style>${u}${Js}</style>
      <div class="host"><div class="scroll" part="scroll"><div class="body" part="body">${t}${i}</div></div></div>`}bind(){this._autoScrollbar?.detach(),this._autoScrollbar=T(this.$(".scroll"),this.$(".host"),{vertical:!0,horizontal:!0}),requestAnimationFrame(()=>this._scrollBottom())}disconnectedCallback(){super.disconnectedCallback(),this._autoScrollbar?.detach(),this._autoScrollbar=null}}m("mfd-console",Li);const Qs=`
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
`;class Ci extends b{static get observedAttributes(){return["value","direction","clickable","label-below"]}constructor(){super(),this.items=[]}setItems(t){this.items=Array.isArray(t)?t:[],this._rendered&&this.update()}get value(){return this.getNum("value",0)}set value(t){this.setAttribute("value",String(t))}html(){const t=this.value,e=this.items.map((i,s)=>{const r=typeof i=="string"?i:i.label??"",a=typeof i=="string"?"":i.desc??"",n=s<t?"done":s===t?"active":"",d=s<t?v("check",12):h(String(s+1));return`<div class="step ${n}" data-index="${s}" title="${h(String(r))}">
        <span class="dot">${d}</span>
        <span class="texts"><span class="label">${h(String(r))}</span>${a?`<span class="desc">${h(String(a))}</span>`:""}</span>
      </div>`}).join("");return`<style>${u}${Qs}</style><div class="steps" part="steps">${e}</div>`}bind(){this.has("clickable")&&this.$$(".step").forEach(t=>t.addEventListener("click",()=>{const e=Number(t.dataset.index);this.value=e,this.emit("change",{value:e,label:this.items[e]?.label??this.items[e]})}))}}m("mfd-steps",Ci);const to=`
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
`;class Ri extends b{static get observedAttributes(){return["title","subtitle","icon"]}html(){const t=h(this.getAttribute("title")||"拖拽文件到这里"),e=h(this.getAttribute("subtitle")||""),i=this.getAttribute("icon")||"upload";return`<style>${u}${to}</style>
      <div class="zone" part="zone">
        <span class="glyph">${v(i,30)}</span>
        <span class="title">${t}</span>
        ${e?`<span class="subtitle">${e}</span>`:""}
        <div class="actions"><slot name="actions"></slot></div>
      </div>`}bind(){const t=this.$(".zone");t.addEventListener("click",e=>{e.target.closest(".actions")||this.emit("mfd-click",{})}),t.addEventListener("dragover",e=>{e.preventDefault(),this.setAttribute("dragover","")}),t.addEventListener("dragleave",e=>{t.contains(e.relatedTarget)||this.removeAttribute("dragover")}),t.addEventListener("drop",e=>{e.preventDefault(),this.removeAttribute("dragover"),this.emit("mfd-drop",{files:Array.from(e.dataTransfer?.files||[])})})}}m("mfd-dropzone",Ri);const eo=`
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
`;class Ti extends b{static get observedAttributes(){return["icon","title","description"]}html(){const t=this.getAttribute("icon"),e=h(this.getAttribute("title")||""),i=h(this.getAttribute("description")||"");return`<style>${u}${eo}</style>
      <div class="row" part="row">
        ${t?`<span class="lead">${v(t,18)}</span>`:""}
        <div class="info"><span class="title">${e}</span>${i?`<span class="desc">${i}</span>`:""}</div>
        <div class="action"><slot></slot></div>
      </div>`}}m("mfd-setting-row",Ti);const io=`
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
`,so={vertical:{offset:"offsetHeight",scroll:"scrollTop",scrollSize:"scrollHeight",client:"clientHeight",size:"height",axis:"Y",clientX:"clientY",direction:"top"},horizontal:{offset:"offsetWidth",scroll:"scrollLeft",scrollSize:"scrollWidth",client:"clientWidth",size:"width",axis:"X",clientX:"clientX",direction:"left"}};class Pi extends b{static get observedAttributes(){return["noresize","wrap-class"]}constructor(){super(),this._sizeWidth="0",this._sizeHeight="0",this._moveX=0,this._moveY=0}html(){return this.getAttribute("wrap-class"),`<style>${u}${io}</style>
      <div class="wrap" part="wrap">
        <div class="view" part="view"><slot></slot></div>
      </div>
      <div class="bar vertical" data-bar="vertical"><div class="thumb" data-thumb="vertical"></div></div>
      <div class="bar horizontal" data-bar="horizontal"><div class="thumb" data-thumb="horizontal"></div></div>`}bind(){if(this._wrap=this.$(".wrap"),this._view=this.$(".view"),!!this._wrap){if(this._cleanup?.(),this._wrap.addEventListener("scroll",this._onScroll=()=>this._syncMove()),this.$$(".bar").forEach(t=>{const e=t.dataset.bar,i=so[e],s=t.querySelector(".thumb");t.addEventListener("mousedown",r=>this._clickTrack(r,t,s,i)),s.addEventListener("mousedown",r=>this._startDrag(r,t,s,i))}),this._syncSize(),this._syncMove(),!this.has("noresize")&&typeof ResizeObserver<"u"){this._ro=new ResizeObserver(()=>this._syncSize()),this._ro.observe(this._view);const t=this.firstElementChild;t&&this._ro.observe(t)}this._onWinResize=()=>this._syncSize(),window.addEventListener("resize",this._onWinResize)}}_syncSize(){const t=this._wrap;if(!t)return;const e=t.clientHeight*100/(t.scrollHeight||1),i=t.clientWidth*100/(t.scrollWidth||1);this._sizeHeight=e<100?`${e}%`:"",this._sizeWidth=i<100?`${i}%`:"";const s=this.$('[data-thumb="vertical"]'),r=this.$('[data-thumb="horizontal"]');s&&(s.style.height=this._sizeHeight),r&&(r.style.width=this._sizeWidth)}_syncMove(){const t=this._wrap;if(!t)return;this._moveY=t.scrollTop*100/(t.clientHeight||1),this._moveX=t.scrollLeft*100/(t.clientWidth||1);const e=this.$('[data-thumb="vertical"]'),i=this.$('[data-thumb="horizontal"]');e&&(e.style.transform=`translateY(${this._moveY}%)`),i&&(i.style.transform=`translateX(${this._moveX}%)`)}_startDrag(t,e,i,s){if(t.ctrlKey||t.button===2)return;t.stopImmediatePropagation(),t.preventDefault(),this.classList.add("dragging");const r=this._wrap,a=i[s.offset]-(t[s.clientX]-i.getBoundingClientRect()[s.direction]);this._dragState={barEl:e,thumb:i,bar:s,grab:a},this._onMove=n=>{const{barEl:d,thumb:p,bar:c,grab:f}=this._dragState;if(!f&&f!==0)return;const k=(d.getBoundingClientRect()[c.direction]-n[c.clientX])*-1,x=p[c.offset]-f,y=(k-x)*100/(d[c.offset]||1);r[c.scroll]=y*r[c.scrollSize]/100},this._onUp=()=>{this.classList.remove("dragging"),this._dragState=null,document.removeEventListener("mousemove",this._onMove),document.removeEventListener("mouseup",this._onUp),document.onselectstart=null},document.addEventListener("mousemove",this._onMove),document.addEventListener("mouseup",this._onUp),document.onselectstart=()=>!1}_clickTrack(t,e,i,s){if(t.target===i)return;const r=this._wrap,a=Math.abs(t.target.getBoundingClientRect()[s.direction]-t[s.clientX]),n=i[s.offset]/2,d=(a-n)*100/(e[s.offset]||1);r[s.scroll]=d*r[s.scrollSize]/100}disconnectedCallback(){super.disconnectedCallback(),this._cleanup?.()}_cleanup(){this._ro?.disconnect(),this._onWinResize&&window.removeEventListener("resize",this._onWinResize),this._onMove&&document.removeEventListener("mousemove",this._onMove),this._onUp&&document.removeEventListener("mouseup",this._onUp)}get wrap(){return this._wrap}}m("mfd-scrollbar",Pi);function w(o,t,e={}){class i extends t{connectedCallback(){Object.entries(e).forEach(([r,a])=>{this.hasAttribute(r)||this.setAttribute(r,a)}),super.connectedCallback()}}return m(o,i),i}const oo=w("mfd-primary-button",H,{variant:"primary"}),ro=w("mfd-transparent-button",H,{variant:"transparent"}),ao=w("mfd-toggle-button",H,{variant:"toggle"}),no=w("mfd-hyperlink-button",H,{variant:"link"}),lo=w("mfd-drop-down-button",H,{variant:"dropdown"}),co=w("mfd-split-button",H,{variant:"dropdown"}),ho=w("mfd-pill-button",H,{pill:""}),po=w("mfd-tool-button",wt,{variant:"transparent"}),fo=w("mfd-primary-tool-button",wt,{variant:"primary"}),uo=w("mfd-check-box",Nt),mo=w("mfd-radio-button",jt),bo=w("mfd-line-edit",j),go=w("mfd-password-box",j,{password:""}),vo=w("mfd-editable-combo-box",Q,{editable:""}),xo=w("mfd-model-combo-box",Q),yo=w("mfd-acrylic-line-edit",j,{"no-border":""}),wo=w("mfd-search-line-edit",Ht),ko=w("mfd-list-view",qt),$o=w("mfd-table-view",Xt),_o=w("mfd-tree-view",Ut),Mo=w("mfd-card-widget",U),Ao=w("mfd-simple-card-widget",U,{"no-padding":""}),zo=w("mfd-elevated-card-widget",U,{elevated:""}),So=w("mfd-header-card-widget",U),Eo=w("mfd-card-group-widget",U),Lo=w("mfd-tab-view",te),Co=w("mfd-segmented-widget",ee),Ro=w("mfd-pips-pager",Kt),To=w("mfd-indeterminate-progress-bar",Vt,{indeterminate:""}),Po=w("mfd-indeterminate-progress-ring",Yt,{indeterminate:""}),Bo=w("mfd-dot-info-badge",kt,{type:"dot"}),Io=w("mfd-icon-info-badge",kt,{type:"accent"}),Do=w("mfd-horizontal-flip-view",$t),Fo=w("mfd-vertical-flip-view",$t,{vertical:""}),Ho=w("mfd-scroll-area",Zt),No=w("mfd-acrylic-flyout",St),jo=w("mfd-acrylic-label",St),Oo=w("mfd-image-label",Wt),Wo=w("mfd-calendar-picker",pt),Yo=w("mfd-fast-calendar-picker",pt),Vo=w("mfd-date-time-picker",pt),qo=w("mfd-am-time-picker",zt),Xo=w("mfd-cycle-list-widget",zt),Uo=w("mfd-color-dialog",ie),Ko=w("mfd-combo-box-widget",Q),Go=w("mfd-select-widget",Ot),Zo=["mfd-primary-button","mfd-transparent-button","mfd-toggle-button","mfd-hyperlink-button","mfd-drop-down-button","mfd-split-button","mfd-pill-button","mfd-tool-button","mfd-primary-tool-button","mfd-check-box","mfd-radio-button","mfd-line-edit","mfd-password-box","mfd-editable-combo-box","mfd-model-combo-box","mfd-acrylic-line-edit","mfd-search-line-edit","mfd-list-view","mfd-table-view","mfd-tree-view","mfd-card-widget","mfd-simple-card-widget","mfd-elevated-card-widget","mfd-header-card-widget","mfd-card-group-widget","mfd-tab-view","mfd-segmented-widget","mfd-pips-pager","mfd-indeterminate-progress-bar","mfd-indeterminate-progress-ring","mfd-dot-info-badge","mfd-icon-info-badge","mfd-horizontal-flip-view","mfd-vertical-flip-view","mfd-scroll-area","mfd-acrylic-flyout","mfd-acrylic-label","mfd-image-label","mfd-calendar-picker","mfd-fast-calendar-picker","mfd-date-time-picker","mfd-am-time-picker","mfd-cycle-list-widget","mfd-color-dialog","mfd-combo-box-widget","mfd-select-widget"],Bi={mfdButton:"mfd-button",mfdIconButton:"mfd-icon-button",mfdInput:"mfd-input",mfdTextarea:"mfd-textarea",mfdSearchBox:"mfd-search-box",mfdCheckbox:"mfd-checkbox",mfdRadio:"mfd-radio",mfdSwitch:"mfd-switch",mfdSlider:"mfd-slider",mfdSpinBox:"mfd-spin-box",mfdComboBox:"mfd-combo-box",mfdSelect:"mfd-select",mfdTag:"mfd-tag",mfdInfoBadge:"mfd-info-badge",mfdAvatar:"mfd-avatar",mfdDivider:"mfd-divider",mfdProgressBar:"mfd-progress-bar",mfdProgressRing:"mfd-progress-ring",mfdLoading:"mfd-loading",mfdCard:"mfd-card",mfdList:"mfd-list",mfdListItem:"mfd-list-item",mfdTable:"mfd-table",mfdTree:"mfd-tree",mfdPager:"mfd-pager",mfdBreadcrumb:"mfd-breadcrumb",mfdExpander:"mfd-expander",mfdStacked:"mfd-stacked",mfdStackedItem:"mfd-stacked-item",mfdScroller:"mfd-scroller",mfdScrollbar:"mfd-scrollbar",mfdFlipView:"mfd-flip-view",mfdFlipItem:"mfd-flip-item",mfdNavigation:"mfd-navigation",mfdNavItem:"mfd-nav-item",mfdNavSeparator:"mfd-nav-separator",mfdNavHeader:"mfd-nav-header",mfdPivot:"mfd-pivot",mfdPivotItem:"mfd-pivot-item",mfdSegmented:"mfd-segmented",mfdMenu:"mfd-menu",mfdMenuItem:"mfd-menu-item",mfdCommandBar:"mfd-command-bar",mfdSeparator:"mfd-separator",mfdTooltip:"mfd-tooltip",mfdPopover:"mfd-popover",mfdFlyout:"mfd-flyout",mfdInfoBar:"mfd-info-bar",mfdMessage:"mfd-message",mfdDialog:"mfd-dialog",mfdDrawer:"mfd-drawer",mfdTeachingTip:"mfd-teaching-tip",mfdStateTooltip:"mfd-state-tooltip",mfdCalendar:"mfd-calendar",mfdDatePicker:"mfd-date-picker",mfdTimePicker:"mfd-time-picker",mfdColorPicker:"mfd-color-picker",mfdAcrylic:"mfd-acrylic",mfdTitleBar:"mfd-title-bar",mfdSettingsCard:"mfd-settings-card",mfdDesktop:"mfd-desktop",mfdDesktopIcon:"mfd-desktop-icon",mfdWindow:"mfd-window",mfdTaskbar:"mfd-taskbar",mfdFlowGrid:"mfd-flow-grid",mfdTile:"mfd-tile",mfdBanner:"mfd-banner",mfdKeyValue:"mfd-key-value",mfdConsole:"mfd-console",mfdSteps:"mfd-steps",mfdDropzone:"mfd-dropzone",mfdRow:"mfd-row",mfdCol:"mfd-col",mfdContainer:"mfd-container",mfdHeader:"mfd-header",mfdAside:"mfd-aside",mfdMain:"mfd-main",mfdFooter:"mfd-footer",mfdForm:"mfd-form",mfdFormItem:"mfd-form-item",mfdSplit:"mfd-split",mfdSplitPane:"mfd-split-pane",mfdPanel:"mfd-panel"},Lt={theme:lt,message:et,infoBar:tt,messageBox:Je,icon:v,icons:yt},Ii={install(o,t={}){var e;(e=o.config).compilerOptions||(e.compilerOptions={}),o.config.compilerOptions.isCustomElement=i=>i.startsWith(P)||!!t.isCustomElement?.(i),lt.init(t.theme),o.config.globalProperties.$mira=Lt,o.provide("mira",Lt)}};typeof document<"u"&&lt.init();const Jo={...Bi,MiraElement:b,MiraTheme:lt,MiraVue:Ii,Mira:Lt,...ji};l.ALIASES=Zo,l.AUTO_SCROLLBAR_CSS=$e,l.COMPONENTS=Bi,l.DARK_TOKENS=fe,l.DEFAULT_ACCENT=ot,l.DEFAULT_ACCENT_DARK=gt,l.LIGHT_TOKENS=pe,l.MfdAcrylic=St,l.MfdAcrylicFlyout=No,l.MfdAcrylicLabel=jo,l.MfdAcrylicLineEdit=yo,l.MfdAmTimePicker=qo,l.MfdAside=ci,l.MfdAvatar=Wt,l.MfdBanner=Si,l.MfdBreadcrumb=Be,l.MfdButton=H,l.MfdCalendar=si,l.MfdCalendarPicker=Wo,l.MfdCard=U,l.MfdCardGroupWidget=Eo,l.MfdCardWidget=Mo,l.MfdCheckBox=uo,l.MfdCheckbox=Nt,l.MfdCol=oe,l.MfdColorDialog=Uo,l.MfdColorPicker=ie,l.MfdComboBox=Q,l.MfdComboBoxAlias=Ko,l.MfdCommandBar=Ye,l.MfdConsole=Li,l.MfdContainer=li,l.MfdCycleListWidget=Xo,l.MfdDatePicker=pt,l.MfdDateTimePicker=Vo,l.MfdDesktop=wi,l.MfdDesktopIcon=ki,l.MfdDialog=Ze,l.MfdDivider=Re,l.MfdDotInfoBadge=Bo,l.MfdDrawer=Qe,l.MfdDropDownButton=lo,l.MfdDropzone=Ri,l.MfdEditableComboBox=vo,l.MfdElevatedCardWidget=zo,l.MfdExpander=Ie,l.MfdFastCalendarPicker=Yo,l.MfdFlipItem=Fe,l.MfdFlipView=$t,l.MfdFlowGrid=Ai,l.MfdFlyout=Ue,l.MfdFooter=hi,l.MfdForm=fi,l.MfdFormItem=ui,l.MfdHeader=di,l.MfdHeaderCardWidget=So,l.MfdHorizontalFlipView=Do,l.MfdHyperlinkButton=no,l.MfdIcon=_e,l.MfdIconButton=wt,l.MfdIconInfoBadge=Io,l.MfdImageLabel=Oo,l.MfdIndeterminateProgressBar=To,l.MfdIndeterminateProgressRing=Po,l.MfdInfoBadge=kt,l.MfdInfoBar=tt,l.MfdInput=j,l.MfdKeyValue=Ei,l.MfdLineEdit=bo,l.MfdList=qt,l.MfdListItem=Pe,l.MfdListView=ko,l.MfdLoading=Te,l.MfdMain=pi,l.MfdMenu=Oe,l.MfdMenuItem=We,l.MfdMessage=Ge,l.MfdModelComboBox=xo,l.MfdNavHeader=Ne,l.MfdNavItem=Qt,l.MfdNavSeparator=He,l.MfdNavigation=Jt,l.MfdPager=Kt,l.MfdPanel=vi,l.MfdPasswordBox=go,l.MfdPillButton=ho,l.MfdPipsPager=Ro,l.MfdPivot=te,l.MfdPivotItem=je,l.MfdPopover=Xe,l.MfdPrimaryButton=oo,l.MfdPrimaryToolButton=fo,l.MfdProgressBar=Vt,l.MfdProgressRing=Yt,l.MfdRadio=jt,l.MfdRadioButton=mo,l.MfdRow=ni,l.MfdScrollArea=Ho,l.MfdScrollbar=Pi,l.MfdScroller=Zt,l.MfdSearchBox=Ht,l.MfdSearchLineEdit=wo,l.MfdSegmented=ee,l.MfdSegmentedWidget=Co,l.MfdSelect=Ot,l.MfdSelectWidget=Go,l.MfdSeparator=Ve,l.MfdSettingRow=Ti,l.MfdSettingsCard=ri,l.MfdSimpleCardWidget=Ao,l.MfdSlider=Se,l.MfdSpinBox=Ee,l.MfdSplit=bi,l.MfdSplitButton=co,l.MfdSplitPane=gi,l.MfdStacked=Gt,l.MfdStackedItem=De,l.MfdStateTooltip=ei,l.MfdSteps=Ci,l.MfdSwitch=ze,l.MfdTabView=Lo,l.MfdTable=Xt,l.MfdTableView=$o,l.MfdTag=Ce,l.MfdTaskbar=Mi,l.MfdTeachingTip=ti,l.MfdTextarea=Ae,l.MfdTile=zi,l.MfdTimePicker=zt,l.MfdTitleBar=oi,l.MfdToggleButton=ao,l.MfdToolButton=po,l.MfdTooltip=qe,l.MfdTransparentButton=ro,l.MfdTree=Ut,l.MfdTreeView=_o,l.MfdVerticalFlipView=Fo,l.MfdWindow=_i,l.Mira=Lt,l.MiraElement=b,l.MiraMessage=et,l.MiraMessageBox=Je,l.MiraTheme=lt,l.MiraVue=Ii,l.OFFICIAL_COMPAT_ATTRS=Ft,l.PRESET_COLORS=le,l.STATIC_TOKENS=ue,l.TAG_PREFIX=P,l.applyPopoverPosition=D,l.attachAutoScrollbar=T,l.baseStyles=u,l.checkerboard=dt,l.clamp=_,l.css=Di,l.debounce=ge,l.default=Jo,l.define=m,l.deriveAccent=Tt,l.escapeHtml=h,l.findWindowBounds=Pt,l.formatColor=I,l.getRect=G,l.hexToHsv=he,l.hexToRgb=de,l.hexToRgba=ye,l.hsvToHex=R,l.hsvToRgb=q,l.icon=v,l.iconMarkup=ht,l.icons=yt,l.interactionStyles=Fi,l.isEditable=ve,l.localeNumber=xe,l.officialPill=Dt,l.officialVariant=ct,l.onClickOutside=F,l.parseColor=W,l.parseIcon=we,l.placeArrow=J,l.placePopover=Bt,l.rgbToHex=ce,l.rgbToHsv=It,l.uid=be,l.watchPopoverScroll=Z,l.windowsLogo=me,Object.defineProperties(l,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}})}));
