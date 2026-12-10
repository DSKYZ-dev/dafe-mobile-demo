const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./main-DW2Mtl50.js","./main-FYaRsdoc.css"])))=>i.map(i=>d[i]);
(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function t(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(o){if(o.ep)return;o.ep=!0;const r=t(o);fetch(o.href,r)}})();const A="modulepreload",D=function(e,n){return new URL(e,n).href},_={},R=function(n,t,s){let o=Promise.resolve();if(t&&t.length>0){let a=function(i){return Promise.all(i.map(p=>Promise.resolve(p).then(m=>({status:"fulfilled",value:m}),m=>({status:"rejected",reason:m}))))};const d=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));o=a(t.map(i=>{if(i=D(i,s),i in _)return;_[i]=!0;const p=i.endsWith(".css"),m=p?'[rel="stylesheet"]':"";if(!!s)for(let x=d.length-1;x>=0;x--){const u=d[x];if(u.href===i&&(!p||u.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${i}"]${m}`))return;const f=document.createElement("link");if(f.rel=p?"stylesheet":A,p||(f.as="script"),f.crossOrigin="",f.href=i,l&&f.setAttribute("nonce",l),document.head.appendChild(f),p)return new Promise((x,u)=>{f.addEventListener("load",x),f.addEventListener("error",()=>u(new Error(`Unable to preload CSS for ${i}`)))})}))}function r(a){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=a,window.dispatchEvent(d),!d.defaultPrevented)throw a}return o.then(a=>{for(const d of a||[])d.status==="rejected"&&r(d.reason);return n().catch(r)})},I="dafe-phone-stage",M="dafe-phone-embed",H="dafe-phone-embed-frame",O="dafe-phone-screen",B="dafe-phone-screen-frame",k="dafe-phone-stage-style",h=390,g=844,E=14,b=h+E*2,w=g+E*2,F=30,z="(min-width: 700px) and (min-height: 560px)",T="(hover: hover) and (pointer: fine)",U=`
html, body {
  margin: 0; width: 100%; height: 100%;
  overflow: hidden; background: #04060c;
}
`,N="linear-gradient(150deg, #414654 0%, #11141d 16%, #05070c 55%, #0b0e15 84%, #2a2f3a 100%)",W=`
#dafe-phone-stage .ps-screen, #dafe-phone-embed .pe-screen {
  overflow: hidden; border-radius: 50px; background: #04060c;
  box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.9) inset;
}
#dafe-phone-stage .ps-home, #dafe-phone-embed .pe-home {
  position: absolute; z-index: 2; bottom: 7px; left: 50%; transform: translateX(-50%);
  width: 118px; height: 4px; border-radius: 3px;
  background: rgba(255, 255, 255, 0.32); pointer-events: none;
}
`,G=1.45,j=`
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
  width: ${b}px; height: ${w}px; padding: ${E}px;
  transform: translate(-50%, -50%) scale(var(--ps-scale, 1));
  transform-origin: center center;
  border-radius: 64px;
  background: ${N};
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
  position: relative; width: ${h}px; height: ${g}px;
}
#dafe-phone-frame {
  display: block; width: ${h}px; height: ${g}px;
  border: 0; background: #04060c;
}
#dafe-phone-stage .ps-island {
  position: absolute; z-index: 2; top: 8px; left: 50%; transform: translateX(-50%);
  width: 112px; height: 22px; border-radius: 14px; background: #000;
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.06); pointer-events: none;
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
`,q=`
#dafe-phone-embed {
  position: fixed; inset: 0; z-index: 9990; overflow: hidden;
  background: #04060c;
}
#dafe-phone-embed .pe-body {
  position: absolute; inset: 0; overflow: hidden;
  border-radius: var(--pe-radius, 44px);
  background: ${N};
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.1) inset,
    0 0 40px rgba(120, 90, 220, 0.08) inset;
}
#dafe-phone-embed .pe-screen {
  position: absolute; left: 50%; top: 50%;
  width: ${h}px; height: ${g}px;
  transform: translate(-50%, -50%) scale(var(--pe-scale, 1));
  transform-origin: center center;
}
#dafe-phone-embed iframe {
  display: block; width: ${h}px; height: ${g}px;
  border: 0; background: #04060c;
}
`,K=`
#dafe-phone-screen {
  position: fixed; inset: 0; z-index: 9990; overflow: hidden;
  background: #04060c;
}
#dafe-phone-screen-frame {
  position: absolute; left: 50%; top: 50%;
  display: block; width: ${h}px; height: ${g}px;
  border: 0; background: #04060c;
  transform: translate(-50%, -50%) scale(var(--ps-screen-scale, 1));
  transform-origin: center center;
}
`;function V(){var e,n;try{const t=window.Capacitor;if((e=t==null?void 0:t.isNativePlatform)!=null&&e.call(t))return!0;const s=(n=t==null?void 0:t.getPlatform)==null?void 0:n.call(t);if(s==="android"||s==="ios")return!0}catch(t){}return location.protocol==="capacitor:"||location.protocol==="file:"}function X(){document.documentElement.style.setProperty("--safe-top",`${F}px`)}function y(){if(document.getElementById(k))return;const e=document.createElement("style");e.id=k,e.textContent=U+j+q+K+W,document.head.appendChild(e)}function v(){var e,n;try{(e=document.getElementById("boot-splash"))==null||e.remove()}catch(t){}try{(n=document.getElementById("app"))==null||n.replaceChildren()}catch(t){}}function S(e){const n=new URL(location.href);e==="frame"?(n.searchParams.set("frame","1"),n.searchParams.delete("screen")):(n.searchParams.set("screen","1"),n.searchParams.delete("frame"));try{if(document.referrer){const t=new URL(document.referrer);t.origin===location.origin&&!/\/mobile(\/|$)/i.test(t.pathname)&&n.searchParams.set("platform",t.href)}}catch(t){}return n}function P(e,n){const t=document.createElement("iframe");return t.id=e,t.title="DAFE Charts phone demo",t.allow="clipboard-write; fullscreen; microphone",t.setAttribute("allowfullscreen",""),t.src=n,t}function $(){y();const e=document.createElement("div");e.id=I;const n=document.createElement("header");n.className="ps-head";const t=document.createElement("span");t.className="ps-wordmark",t.textContent="DAFE";const s=document.createElement("span");s.className="ps-tag",s.textContent="Phone demo",n.append(t,s);const o=document.createElement("div");o.className="ps-box";const r=document.createElement("div");r.className="ps-phone";const a=document.createElement("div");a.className="ps-screen";const d=P("dafe-phone-frame",S("frame").href),c=document.createElement("div");c.className="ps-island",c.setAttribute("aria-hidden","true");const l=document.createElement("div");l.className="ps-home",l.setAttribute("aria-hidden","true"),a.append(d,c,l),r.appendChild(a),o.appendChild(r);const i=document.createElement("p");i.className="ps-note";const p=document.createElement("strong");p.textContent="390 × 844, scaled to this window.",i.append(p,document.createTextNode(" Open the same link on a phone to fill its screen.")),v(),e.append(n,o,i),document.body.appendChild(e),document.title="DAFE Charts · Phone demo";const m=()=>{const C=i.offsetHeight||0,x=(n.offsetHeight||0)+C+16+44,u=Math.min(1,(window.innerWidth-48)/b,Math.max(.2,(window.innerHeight-x)/w));e.style.setProperty("--ps-scale",String(u)),e.style.setProperty("--ps-box-w",`${b*u}px`),e.style.setProperty("--ps-box-h",`${w*u}px`)};return m(),window.addEventListener("resize",m),!0}function Y(){y();const e=document.createElement("div");e.id=M;const n=document.createElement("div");n.className="pe-body";const t=document.createElement("div");t.className="pe-screen";const s=P(H,S("frame").href),o=document.createElement("div");o.className="pe-home",o.setAttribute("aria-hidden","true"),t.append(s,o),n.appendChild(t),e.appendChild(n),v(),document.body.appendChild(e),document.title="DAFE Charts · Phone demo";const r=()=>{const a=window.innerWidth,d=window.innerHeight,c=Math.max(8,Math.round(a*(E/h))),l=Math.min((a-c*2)/h,(d-c*2)/g);e.style.setProperty("--pe-scale",String(l>0?l:.01)),e.style.setProperty("--pe-radius",`${Math.round(a*.136)}px`)};return r(),window.addEventListener("resize",r),!0}function Z(){y();const e=document.createElement("div");e.id=O;const n=P(B,S("screen").href);e.appendChild(n),v(),document.body.appendChild(e),document.title="DAFE Charts · Phone demo";const t=()=>{const s=Math.min(window.innerWidth/h,window.innerHeight/g);e.style.setProperty("--ps-screen-scale",String(s>0?s:.01))};return t(),window.addEventListener("resize",t),!0}function J(e,n){return e>0&&n/e>=G}function Q(){if(typeof window=="undefined"||typeof document=="undefined")return!1;const e=new URLSearchParams(location.search);if(e.get("demo")!=="1"||V())return!1;if(e.has("frame"))return X(),!1;if(e.has("screen"))return!1;const n=window.self!==window.top,t=window.matchMedia(z).matches;return n?t?$():J(window.innerWidth,window.innerHeight)?Y():Z():!t||!window.matchMedia(T).matches?!1:$()}let L=!1;try{L=Q()}catch(e){console.warn("[dafe] phone frame skipped",e)}L||R(()=>import("./main-DW2Mtl50.js").then(e=>e.D),__vite__mapDeps([0,1]),import.meta.url).catch(e=>{console.error("[dafe] app bundle failed to load",e);const n=document.getElementById("crash-overlay");n&&(n.style.display="block",n.textContent=`Startup error

${e instanceof Error?e.message:String(e)}`)});export{R as _};
