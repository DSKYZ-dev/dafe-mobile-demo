const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./main-SujKolji.js","./main-FYaRsdoc.css"])))=>i.map(i=>d[i]);
(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))d(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&d(s)}).observe(document,{childList:!0,subtree:!0});function t(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function d(n){if(n.ep)return;n.ep=!0;const r=t(n);fetch(n.href,r)}})();const L="modulepreload",_=function(e,o){return new URL(e,o).href},S={},$=function(o,t,d){let n=Promise.resolve();if(t&&t.length>0){let s=function(a){return Promise.all(a.map(l=>Promise.resolve(l).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const i=document.getElementsByTagName("link"),f=document.querySelector("meta[property=csp-nonce]"),m=(f==null?void 0:f.nonce)||(f==null?void 0:f.getAttribute("nonce"));n=s(t.map(a=>{if(a=_(a,d),a in S)return;S[a]=!0;const l=a.endsWith(".css"),h=l?'[rel="stylesheet"]':"";if(!!d)for(let u=i.length-1;u>=0;u--){const c=i[u];if(c.href===a&&(!l||c.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${a}"]${h}`))return;const p=document.createElement("link");if(p.rel=l?"stylesheet":L,l||(p.as="script"),p.crossOrigin="",p.href=a,m&&p.setAttribute("nonce",m),document.head.appendChild(p),l)return new Promise((u,c)=>{p.addEventListener("load",u),p.addEventListener("error",()=>c(new Error(`Unable to preload CSS for ${a}`)))})}))}function r(s){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=s,window.dispatchEvent(i),!i.defaultPrevented)throw s}return n.then(s=>{for(const i of s||[])i.status==="rejected"&&r(i.reason);return o().catch(r)})},N="dafe-phone-stage",P="dafe-phone-stage-style",y=390,E=844,v=14,g=y+v*2,x=E+v*2,A=30,R=`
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
  width: var(--ps-box-w, ${g}px); height: var(--ps-box-h, ${x}px);
  position: relative; flex: 0 0 auto;
}
#dafe-phone-stage .ps-phone {
  position: absolute; left: 50%; top: 50%;
  width: ${g}px; height: ${x}px; padding: ${v}px;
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
  position: relative; width: ${y}px; height: ${E}px;
  overflow: hidden; border-radius: 50px; background: #04060c;
  box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.9) inset;
}
#dafe-phone-frame {
  display: block; width: ${y}px; height: ${E}px;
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
`;function I(){var e,o;try{const t=window.Capacitor;if((e=t==null?void 0:t.isNativePlatform)!=null&&e.call(t))return!0;const d=(o=t==null?void 0:t.getPlatform)==null?void 0:o.call(t);if(d==="android"||d==="ios")return!0}catch(t){}return location.protocol==="capacitor:"||location.protocol==="file:"}function H(){document.documentElement.style.setProperty("--safe-top",`${A}px`)}function O(){if(document.getElementById(P))return;const e=document.createElement("style");e.id=P,e.textContent=R,document.head.appendChild(e)}function F(){var u;if(typeof window=="undefined"||typeof document=="undefined")return!1;const e=new URLSearchParams(location.search);if(e.has("frame"))return H(),!1;if(e.get("demo")!=="1"||I()||window.self!==window.top||!window.matchMedia("(min-width: 700px) and (min-height: 560px)").matches||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return!1;O();const o=document.createElement("div");o.id=N;const t=document.createElement("header");t.className="ps-head";const d=document.createElement("span");d.className="ps-wordmark",d.textContent="DAFE";const n=document.createElement("span");n.className="ps-tag",n.textContent="Phone demo",t.append(d,n);const r=document.createElement("div");r.className="ps-box";const s=document.createElement("div");s.className="ps-phone";const i=document.createElement("div");i.className="ps-screen";const f=new URL(location.href);f.searchParams.set("frame","1");try{if(document.referrer){const c=new URL(document.referrer);c.origin===location.origin&&!/\/mobile(\/|$)/i.test(c.pathname)&&f.searchParams.set("platform",c.href)}}catch(c){}const m=document.createElement("iframe");m.id="dafe-phone-frame",m.title="DAFE Charts phone demo",m.allow="clipboard-write; fullscreen",m.src=f.href;const a=document.createElement("div");a.className="ps-island",a.setAttribute("aria-hidden","true");const l=document.createElement("div");l.className="ps-home",l.setAttribute("aria-hidden","true"),i.append(m,a,l),s.appendChild(i),r.appendChild(s);const h=document.createElement("p");h.className="ps-note";const b=document.createElement("strong");b.textContent="390 × 844, scaled to this window.",h.append(b,document.createTextNode(" Open the same link on a phone to fill its screen.")),o.append(t,r,h),document.body.appendChild(o),document.title="DAFE Charts · Phone demo";try{(u=document.getElementById("boot-splash"))==null||u.remove()}catch(c){}const p=()=>{const c=h.offsetHeight||0,C=(t.offsetHeight||0)+c+16+44,w=Math.min(1,(window.innerWidth-48)/g,Math.max(.2,(window.innerHeight-C)/x));o.style.setProperty("--ps-scale",String(w)),o.style.setProperty("--ps-box-w",`${g*w}px`),o.style.setProperty("--ps-box-h",`${x*w}px`)};return p(),window.addEventListener("resize",p),!0}let k=!1;try{k=F()}catch(e){console.warn("[dafe] phone frame skipped",e)}k||$(()=>import("./main-SujKolji.js").then(e=>e.D),__vite__mapDeps([0,1]),import.meta.url).catch(e=>{console.error("[dafe] app bundle failed to load",e);const o=document.getElementById("crash-overlay");o&&(o.style.display="block",o.textContent=`Startup error

${e instanceof Error?e.message:String(e)}`)});export{$ as _};
