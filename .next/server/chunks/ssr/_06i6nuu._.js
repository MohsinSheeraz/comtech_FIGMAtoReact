module.exports=[66188,a=>{"use strict";var b=a.i(7997),c=a.i(19692),d=a.i(84387);let e=[[8,22,4,7,0],[18,70,3,9,1.2],[27,38,5,8,2.1],[36,82,3,10,.6],[48,12,4,9,1.8],[58,76,5,7,.3],[67,30,3,11,2.6],[76,64,4,8,1.1],[84,18,5,10,.9],[92,52,3,9,2.3],[14,48,3,12,3],[88,84,4,8,1.5]];a.s(["default",0,function(){return(0,b.jsxs)("main",{children:[(0,b.jsx)(d.PageGlows,{variant:"inner"}),(0,b.jsxs)("section",{className:"wrap nf",children:[e.map(([a,c,d,e,f],g)=>(0,b.jsx)("i",{"aria-hidden":!0,className:"nf-dot",style:{left:`${a}%`,top:`${c}%`,width:d,height:d,animationDuration:`${e}s`,animationDelay:`${f}s`}},g)),(0,b.jsxs)("div",{className:"nf-num",role:"img","aria-label":"404",children:[(0,b.jsx)("span",{className:"nf-d","data-text":"4","aria-hidden":!0,children:"4"}),(0,b.jsxs)("span",{className:"nf-zero","aria-hidden":!0,children:[(0,b.jsx)("i",{className:"nf-orbit"}),(0,b.jsx)("i",{className:"nf-orbit nf-o2"}),(0,b.jsx)("b",{className:"nf-core"})]}),(0,b.jsx)("span",{className:"nf-d nf-d2","data-text":"4","aria-hidden":!0,children:"4"})]}),(0,b.jsx)("h1",{className:"nf-title",children:"Looks like this connection dropped"}),(0,b.jsx)("p",{className:"nf-text",children:"The page you're looking for doesn't exist, was moved, or never made it onto our network. Let's get you back to something that's up and running."}),(0,b.jsxs)("div",{className:"row center nf-row",children:[(0,b.jsx)(c.Btn,{href:"/",children:"Back to Home"}),(0,b.jsx)(c.Btn,{v:"o",href:"/contact-us",children:"Contact Us"})]})]}),(0,b.jsx)("style",{children:`
.nf{position:relative;min-height:calc(100vh - 99px);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding-top:40px;padding-bottom:90px;overflow:hidden}

/* ---- 4 0 4 ---- */
.nf-num{font-size:clamp(120px,22vw,290px);line-height:.85;font-weight:700;letter-spacing:-.06em;display:flex;align-items:center;justify-content:center;gap:.02em;position:relative;z-index:2}
.nf-d{position:relative;display:inline-block;color:transparent;background:linear-gradient(180deg,#fff 10%,#a78bfa 62%,#5522d6 100%);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 0 28px rgba(121,80,226,.55));animation:nf-bob 6s ease-in-out infinite}
.nf-d2{animation-delay:-3s}
@keyframes nf-bob{50%{transform:translateY(-.05em)}}

/* glitch flicker: two offset copies that jump now and then */
.nf-d::before,.nf-d::after{content:attr(data-text);position:absolute;inset:0;background:none;-webkit-background-clip:border-box;background-clip:border-box;opacity:0;pointer-events:none}
.nf-d::before{color:#7aa2ff;animation:nf-gl-a 5s steps(1) infinite}
.nf-d::after{color:#c084fc;animation:nf-gl-b 5s steps(1) infinite}
.nf-d2::before{animation-delay:-2.4s}
.nf-d2::after{animation-delay:-2.4s}
@keyframes nf-gl-a{0%,92%,100%{opacity:0;transform:none}93%{opacity:.8;transform:translate(-.03em,.01em);clip-path:inset(12% 0 55% 0)}95%{opacity:.8;transform:translate(.03em,-.01em);clip-path:inset(60% 0 8% 0)}97%{opacity:0}}
@keyframes nf-gl-b{0%,92%,100%{opacity:0;transform:none}94%{opacity:.7;transform:translate(.03em,0);clip-path:inset(40% 0 30% 0)}96%{opacity:.7;transform:translate(-.03em,.01em);clip-path:inset(5% 0 70% 0)}98%{opacity:0}}

/* ---- the zero = a little planet with two tilted orbit rings ---- */
.nf-zero{position:relative;display:inline-block;width:.68em;height:.68em;perspective:700px;margin:0 .03em}
.nf-core{position:absolute;inset:8%;border-radius:50%;background:radial-gradient(circle at 34% 30%,#e9d5ff 0%,#8b5cf6 34%,#4c1fc4 68%,#14082e 100%);box-shadow:0 0 60px 8px rgba(121,80,226,.55),inset -14px -18px 40px rgba(10,4,40,.7);animation:nf-float 6s ease-in-out infinite}
@keyframes nf-float{50%{transform:translateY(-.04em) scale(1.03)}}
.nf-orbit{position:absolute;inset:-18%;border-radius:50%;border:2px solid rgba(167,139,250,.5);transform:rotateX(70deg) rotateZ(0);animation:nf-spin 9s linear infinite;z-index:3;box-shadow:0 0 14px rgba(139,92,246,.35)}
.nf-orbit::after{content:"";position:absolute;top:-.045em;left:50%;width:.09em;height:.09em;margin-left:-.045em;border-radius:50%;background:#fff;box-shadow:0 0 16px 4px rgba(190,165,255,.9)}
.nf-o2{inset:-34%;transform:rotateX(70deg) rotateY(38deg) rotateZ(0);animation-duration:14s;animation-direction:reverse;border-color:rgba(122,162,255,.38)}
.nf-o2::after{background:#9ec1ff;box-shadow:0 0 16px 4px rgba(122,162,255,.85)}
@keyframes nf-spin{to{transform:rotateX(70deg) rotateY(var(--ry,0deg)) rotateZ(360deg)}}
.nf-o2{--ry:38deg}

/* ---- copy ---- */
.nf-title{margin-top:38px;font-size:clamp(28px,4vw,46px);line-height:1.15;font-weight:500;letter-spacing:-.04em;position:relative;z-index:2}
.nf-text{margin:16px auto 0;max-width:620px;font-size:18px;line-height:31px;letter-spacing:-.04em;color:rgba(255,255,255,.75);position:relative;z-index:2}
.nf-row{margin-top:34px;position:relative;z-index:2}

/* ---- floating particles ---- */
.nf-dot{position:absolute;border-radius:50%;background:#c4b5fd;box-shadow:0 0 12px 2px rgba(167,139,250,.7);opacity:.7;animation:nf-drift ease-in-out infinite alternate;pointer-events:none}
@keyframes nf-drift{from{transform:translate(0,0);opacity:.25}to{transform:translate(18px,-34px);opacity:.9}}

@media (prefers-reduced-motion:reduce){
  .nf-d,.nf-core,.nf-orbit,.nf-dot{animation:none}
  .nf-d::before,.nf-d::after{display:none}
}
@media (max-width:640px){
  .nf{min-height:auto;padding-top:60px}
  .nf-text{font-size:16px;line-height:26px}
}
      `})]})},"metadata",0,{title:"Page Not Found | Comtech Associates"}])},2894,function(a){a.n(a.i(66188))},34259,a=>{"use strict";a.s(["HeroLightScroll",()=>b]);let b=(0,a.i(11857).registerClientReference)(function(){throw Error("Attempted to call HeroLightScroll() from the server but HeroLightScroll is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.")},"[project]/components/HeroLightScroll.tsx","HeroLightScroll")},23813,a=>{"use strict";var b=a.i(34259);a.n(b)},19692,84387,a=>{"use strict";var b=a.i(7997),c=a.i(95936);a.s(["Btn",0,({href:a="#",v:d="w",className:e,children:f})=>(0,b.jsx)(c.default,{href:a,className:`btn ${"w"===d?"p":d}${e?` ${e}`:""}`,children:f})],19692);var d=a.i(3236),e=a.i(23813);a.s(["Glow",0,({className:a="",color:c="rgba(38,80,200,.6)"})=>(0,b.jsx)("div",{"aria-hidden":!0,className:`pointer-events-none absolute z-0 rounded-full blur-[120px] ${a}`,style:{background:c}}),"PageGlows",0,a=>(0,b.jsxs)("div",{"aria-hidden":!0,className:"page-glows pointer-events-none absolute inset-x-0 top-0 z-0 h-[calc(100vh/var(--z,1))] overflow-hidden [mask-image:linear-gradient(to_bottom,black_62%,transparent)]",children:[(0,b.jsx)("div",{className:"absolute inset-0",style:{background:"radial-gradient(ellipse 680px 620px at 95% 30%, #1b1232 0%, rgba(27,18,50,.5) 44%, rgba(27,18,50,.18) 68%, transparent 100%), radial-gradient(ellipse 680px 560px at 12% 22%, #122344 0%, rgba(18,35,68,.46) 44%, rgba(18,35,68,.16) 68%, transparent 100%)"}}),(0,b.jsx)("div",{className:"pt-charge"}),(0,b.jsx)(e.HeroLightScroll,{}),(0,b.jsxs)("div",{className:"wave-art",children:[(0,b.jsxs)("picture",{className:"absolute inset-0",children:[(0,b.jsx)("source",{media:"(max-width: 640px)",srcSet:"/images/wavesImg-mobile.webp"}),(0,b.jsx)(d.default,{src:"/images/wavesImg-baked.webp",alt:"",fill:!0,loading:"eager",fetchPriority:"high",sizes:"(max-width: 363px) 220vw, (max-width: 640px) 800px, (max-width: 1242px) 165vw, 2050px",className:"wave-layer wave-layer-one"})]}),(0,b.jsxs)("picture",{className:"absolute inset-0",children:[(0,b.jsx)("source",{media:"(max-width: 640px)",srcSet:"/images/wavesImg-mobile.webp"}),(0,b.jsx)(d.default,{src:"/images/wavesImg-baked.webp",alt:"",fill:!0,fetchPriority:"low",sizes:"(max-width: 363px) 220vw, (max-width: 640px) 800px, (max-width: 1242px) 165vw, 2050px",className:"wave-layer wave-layer-two"})]})]})]})],84387)}];

//# sourceMappingURL=_06i6nuu._.js.map