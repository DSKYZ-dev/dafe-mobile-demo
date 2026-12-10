const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./main-DByIGyGz.js","./main-FYaRsdoc.css"])))=>i.map(i=>d[i]);
(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&s(i)}).observe(document,{childList:!0,subtree:!0});function t(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(o){if(o.ep)return;o.ep=!0;const r=t(o);fetch(o.href,r)}})();const R="modulepreload",$=function(e,n){return new URL(e,n).href},v={},A=function(n,t,s){let o=Promise.resolve();if(t&&t.length>0){let i=function(a){return Promise.all(a.map(l=>Promise.resolve(l).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const d=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),u=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));o=i(t.map(a=>{if(a=$(a,s),a in v)return;v[a]=!0;const l=a.endsWith(".css"),f=l?'[rel="stylesheet"]':"";if(!!s)for(let m=d.length-1;m>=0;m--){const h=d[m];if(h.href===a&&(!l||h.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${a}"]${f}`))return;const p=document.createElement("link");if(p.rel=l?"stylesheet":R,l||(p.as="script"),p.crossOrigin="",p.href=a,u&&p.setAttribute("nonce",u),document.head.appendChild(p),l)return new Promise((m,h)=>{p.addEventListener("load",m),p.addEventListener("error",()=>h(new Error(`Unable to preload CSS for ${a}`)))})}))}function r(i){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=i,window.dispatchEvent(d),!d.defaultPrevented)throw i}return o.then(i=>{for(const d of i||[])d.status==="rejected"&&r(d.reason);return n().catch(r)})},I="dafe-phone-stage",O="dafe-phone-screen",D="dafe-phone-screen-frame",S="dafe-phone-stage-style",g=390,x=844,y=14,b=g+y*2,w=x+y*2,F=30,H="(min-width: 700px) and (min-height: 560px)",z="(hover: hover) and (pointer: fine)",B=`
html, body {
  margin: 0; width: 100%; height: 100%;
  overflow: hidden; background: #04060c;
}
`,T=`
#dafe-phone-stage {
  position: fixed; inset: 0; z-index: 9990;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 16px; padding: 22px 18px;
  background:
    radial-gradient(900px 620px at 50% -8%, rgba(88, 66, 180, 0.22), transparent 66%),
    radial-gradient(700px 520px at 12% 104%, rgba(0, 140, 100, 0.07), transparent 62%),
    #04060c;
  color: rgba(255, 255, 255, 0.82);
  font-family: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
  overflow: hidden;
}
#dafe-phone-stage .ps-head { display: flex; align-items: center; gap: 10px; flex: 0 0 auto; }
#dafe-phone-stage .ps-wordmark {
  font-family: 'Cinzel', Georgia, serif; font-weight: 900; font-size: 15px;
  letter-spacing: 0.3em; padding-left: 0.3em;
  background: linear-gradient(180deg, #fbe6ab 0%, #e8c368 38%, #c0912f 62%, #7a5416 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
#dafe-phone-stage .ps-tag {
  padding: 4px 8px; border: 1px solid rgba(255, 212, 59, 0.35); border-radius: 999px;
  background: rgba(255, 212, 59, 0.07); color: #ffd43b;
  font: 800 8px/1 ui-monospace, SFMono-Regular, Consolas, monospace;
  letter-spacing: 0.18em; text-transform: uppercase;
}
#dafe-phone-stage .ps-box {
  width: var(--ps-box-w, ${b}px); height: var(--ps-box-h, ${w}px);
  position: relative; flex: 0 0 auto;
}
#dafe-phone-stage .ps-phone {
  position: absolute; left: 50%; top: 50%;
  width: ${b}px; height: ${w}px; padding: ${y}px;
  transform: translate(-50%, -50%) scale(var(--ps-scale, 1));
  transform-origin: center center;
  border-radius: 64px;
  background: linear-gradient(150deg, #414654 0%, #11141d 16%, #05070c 55%, #0b0e15 84%, #2a2f3a 100%);
  box-shadow:
    0 44px 100px rgba(0, 0, 0, 0.72),
    0 0 0 1px rgba(255, 255, 255, 0.1) inset,
    0 0 60px rgba(120, 90, 220, 0.09);
}
#dafe-phone-stage .ps-phone::before {
  content: ''; position: absolute; left: -3px; top: 156px; width: 3px; height: 60px;
  border-radius: 2px 0 0 2px; background: #2a2f3a; box-shadow: 0 88px 0 #2a2f3a;
}
#dafe-phone-stage .ps-phone::after {
  content: ''; position: absolute; right: -3px; top: 196px; width: 3px; height: 96px;
  border-radius: 0 2px 2px 0; background: #2a2f3a;
}
#dafe-phone-stage .ps-screen {
  position: relative; width: ${g}px; height: ${x}px;
  overflow: hidden; border-radius: 50px; background: #04060c;
  box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.9) inset;
}
#dafe-phone-frame {
  display: block; width: ${g}px; height: ${x}px;
  border: 0; background: #04060c;
}
#dafe-phone-stage .ps-island {
  position: absolute; z-index: 2; top: 8px; left: 50%; transform: translateX(-50%);
  width: 112px; height: 22px; border-radius: 14px; background: #000;
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.06); pointer-events: none;
}
#dafe-phone-stage .ps-home {
  position: absolute; z-index: 2; bottom: 7px; left: 50%; transform: translateX(-50%);
  width: 118px; height: 4px; border-radius: 3px;
  background: rgba(255, 255, 255, 0.32); pointer-events: none;
}
#dafe-phone-stage .ps-note {
  max-width: 460px; margin: 0; text-align: center; flex: 0 0 auto;
  color: rgba(255, 255, 255, 0.36);
  font: 500 10.5px/1.55 'Inter', 'Segoe UI', system-ui, sans-serif;
}
#dafe-phone-stage .ps-note strong { color: rgba(255, 255, 255, 0.62); font-weight: 600; }
@media (max-height: 700px) {
  #dafe-phone-stage { gap: 10px; padding: 14px 12px; }
  #dafe-phone-stage .ps-note { font-size: 9.5px; }
}
@media (max-height: 640px) {
  #dafe-phone-stage .ps-note { display: none; }
}
`,M=`
#dafe-phone-screen {
  position: fixed; inset: 0; z-index: 9990; overflow: hidden;
  background: #04060c;
}
#dafe-phone-screen-frame {
  position: absolute; left: 50%; top: 50%;
  display: block; width: ${g}px; height: ${x}px;
  border: 0; background: #04060c;
  transform: translate(-50%, -50%) scale(var(--ps-screen-scale, 1));
  transform-origin: center center;
}
`;function U(){var e,n;try{const t=window.Capacitor;if((e=t==null?void 0:t.isNativePlatform)!=null&&e.call(t))return!0;const s=(n=t==null?void 0:t.getPlatform)==null?void 0:n.call(t);if(s==="android"||s==="ios")return!0}catch(t){}return location.protocol==="capacitor:"||location.protocol==="file:"}function W(){document.documentElement.style.setProperty("--safe-top",`${F}px`)}function C(){if(document.getElementById(S))return;const e=document.createElement("style");e.id=S,e.textContent=B+T+M,document.head.appendChild(e)}function k(){var e,n;try{(e=document.getElementById("boot-splash"))==null||e.remove()}catch(t){}try{(n=document.getElementById("app"))==null||n.replaceChildren()}catch(t){}}function _(e){const n=new URL(location.href);e==="frame"?(n.searchParams.set("frame","1"),n.searchParams.delete("screen")):(n.searchParams.set("screen","1"),n.searchParams.delete("frame"));try{if(document.referrer){const t=new URL(document.referrer);t.origin===location.origin&&!/\/mobile(\/|$)/i.test(t.pathname)&&n.searchParams.set("platform",t.href)}}catch(t){}return n}function L(e,n){const t=document.createElement("iframe");return t.id=e,t.title="DAFE Charts phone demo",t.allow="clipboard-write; fullscreen; microphone",t.setAttribute("allowfullscreen",""),t.src=n,t}function P(){C();const e=document.createElement("div");e.id=I;const n=document.createElement("header");n.className="ps-head";const t=document.createElement("span");t.className="ps-wordmark",t.textContent="DAFE";const s=document.createElement("span");s.className="ps-tag",s.textContent="Phone demo",n.append(t,s);const o=document.createElement("div");o.className="ps-box";const r=document.createElement("div");r.className="ps-phone";const i=document.createElement("div");i.className="ps-screen";const d=L("dafe-phone-frame",_("frame").href),c=document.createElement("div");c.className="ps-island",c.setAttribute("aria-hidden","true");const u=document.createElement("div");u.className="ps-home",u.setAttribute("aria-hidden","true"),i.append(d,c,u),r.appendChild(i),o.appendChild(r);const a=document.createElement("p");a.className="ps-note";const l=document.createElement("strong");l.textContent="390 × 844, scaled to this window.",a.append(l,document.createTextNode(" Open the same link on a phone to fill its screen.")),k(),e.append(n,o,a),document.body.appendChild(e),document.title="DAFE Charts · Phone demo";const f=()=>{const E=a.offsetHeight||0,m=(n.offsetHeight||0)+E+16+44,h=Math.min(1,(window.innerWidth-48)/b,Math.max(.2,(window.innerHeight-m)/w));e.style.setProperty("--ps-scale",String(h)),e.style.setProperty("--ps-box-w",`${b*h}px`),e.style.setProperty("--ps-box-h",`${w*h}px`)};return f(),window.addEventListener("resize",f),!0}function j(){C();const e=document.createElement("div");e.id=O;const n=L(D,_("screen").href);e.appendChild(n),k(),document.body.appendChild(e),document.title="DAFE Charts · Phone demo";const t=()=>{const s=Math.min(window.innerWidth/g,window.innerHeight/x);e.style.setProperty("--ps-screen-scale",String(s>0?s:.01))};return t(),window.addEventListener("resize",t),!0}function q(){if(typeof window=="undefined"||typeof document=="undefined")return!1;const e=new URLSearchParams(location.search);if(e.get("demo")!=="1"||U())return!1;if(e.has("frame"))return W(),!1;if(e.has("screen"))return!1;const n=window.self!==window.top,t=window.matchMedia(H).matches;return n?t?P():j():!t||!window.matchMedia(z).matches?!1:P()}let N=!1;try{N=q()}catch(e){console.warn("[dafe] phone frame skipped",e)}N||A(()=>import("./main-DByIGyGz.js").then(e=>e.D),__vite__mapDeps([0,1]),import.meta.url).catch(e=>{console.error("[dafe] app bundle failed to load",e);const n=document.getElementById("crash-overlay");n&&(n.style.display="block",n.textContent=`Startup error

${e instanceof Error?e.message:String(e)}`)});export{A as _};
