1:"$Sreact.fragment"
2:I[72998,["/_next/static/chunks/3i9e__lxj94lh.js","/_next/static/chunks/14mp9z_7durub.js","/_next/static/chunks/3f_cxjcybgl9w.js","/_next/static/chunks/1y-h523csktdl.js","/_next/static/chunks/0rzpm1-pj-_sx.js"],"HeroLightScroll"]
4:I[85437,["/_next/static/chunks/3i9e__lxj94lh.js","/_next/static/chunks/14mp9z_7durub.js","/_next/static/chunks/3f_cxjcybgl9w.js","/_next/static/chunks/1y-h523csktdl.js","/_next/static/chunks/0rzpm1-pj-_sx.js"],"Image"]
6:I[22016,["/_next/static/chunks/3i9e__lxj94lh.js","/_next/static/chunks/14mp9z_7durub.js","/_next/static/chunks/3f_cxjcybgl9w.js","/_next/static/chunks/1y-h523csktdl.js","/_next/static/chunks/0rzpm1-pj-_sx.js"],""]
3:[["$","source",null,{"media":"(max-width: 640px)","srcSet":"/images/wavesImg-mobile.webp"}],["$","$L4",null,{"src":"/images/wavesImg-baked.webp","alt":"","fill":true,"loading":"eager","fetchPriority":"high","sizes":"(max-width: 363px) 220vw, (max-width: 640px) 800px, (max-width: 1242px) 165vw, 2050px","className":"wave-layer wave-layer-one"}]]
5:[["$","source",null,{"media":"(max-width: 640px)","srcSet":"/images/wavesImg-mobile.webp"}],["$","$L4",null,{"src":"/images/wavesImg-baked.webp","alt":"","fill":true,"fetchPriority":"low","sizes":"(max-width: 363px) 220vw, (max-width: 640px) 800px, (max-width: 1242px) 165vw, 2050px","className":"wave-layer wave-layer-two"}]]
7:Tf50,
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
      b:X
10:X
10:C
0:{"buildId":"LZbalaRKvPvTtuOOCnUaT","data":[{"rsc":["$","$1","c",{"children":[["$","main",null,{"children":[["$","div",null,{"aria-hidden":true,"className":"page-glows pointer-events-none absolute inset-x-0 top-0 z-0 h-[calc(100vh/var(--z,1))] overflow-hidden [mask-image:linear-gradient(to_bottom,black_62%,transparent)]","children":[["$","div",null,{"className":"absolute inset-0","style":{"background":"radial-gradient(ellipse 680px 620px at 95% 30%, #1b1232 0%, rgba(27,18,50,.5) 44%, rgba(27,18,50,.18) 68%, transparent 100%), radial-gradient(ellipse 680px 560px at 12% 22%, #122344 0%, rgba(18,35,68,.46) 44%, rgba(18,35,68,.16) 68%, transparent 100%)"}}],["$","div",null,{"className":"pt-charge"}],["$","$L2",null,{}],["$","div",null,{"className":"wave-art","children":[["$","picture",null,{"className":"absolute inset-0","children":"$3"}],["$","picture",null,{"className":"absolute inset-0","children":"$5"}]]}]]}],["$","section",null,{"className":"wrap nf","children":[[["$","i","0",{"aria-hidden":true,"className":"nf-dot","style":{"left":"8%","top":"22%","width":4,"height":4,"animationDuration":"7s","animationDelay":"0s"}}],["$","i","1",{"aria-hidden":true,"className":"nf-dot","style":{"left":"18%","top":"70%","width":3,"height":3,"animationDuration":"9s","animationDelay":"1.2s"}}],["$","i","2",{"aria-hidden":true,"className":"nf-dot","style":{"left":"27%","top":"38%","width":5,"height":5,"animationDuration":"8s","animationDelay":"2.1s"}}],["$","i","3",{"aria-hidden":true,"className":"nf-dot","style":{"left":"36%","top":"82%","width":3,"height":3,"animationDuration":"10s","animationDelay":"0.6s"}}],["$","i","4",{"aria-hidden":true,"className":"nf-dot","style":{"left":"48%","top":"12%","width":4,"height":4,"animationDuration":"9s","animationDelay":"1.8s"}}],["$","i","5",{"aria-hidden":true,"className":"nf-dot","style":{"left":"58%","top":"76%","width":5,"height":5,"animationDuration":"7s","animationDelay":"0.3s"}}],["$","i","6",{"aria-hidden":true,"className":"nf-dot","style":{"left":"67%","top":"30%","width":3,"height":3,"animationDuration":"11s","animationDelay":"2.6s"}}],["$","i","7",{"aria-hidden":true,"className":"nf-dot","style":{"left":"76%","top":"64%","width":4,"height":4,"animationDuration":"8s","animationDelay":"1.1s"}}],["$","i","8",{"aria-hidden":true,"className":"nf-dot","style":{"left":"84%","top":"18%","width":5,"height":5,"animationDuration":"10s","animationDelay":"0.9s"}}],["$","i","9",{"aria-hidden":true,"className":"nf-dot","style":{"left":"92%","top":"52%","width":3,"height":3,"animationDuration":"9s","animationDelay":"2.3s"}}],["$","i","10",{"aria-hidden":true,"className":"nf-dot","style":{"left":"14%","top":"48%","width":3,"height":3,"animationDuration":"12s","animationDelay":"3s"}}],["$","i","11",{"aria-hidden":true,"className":"nf-dot","style":{"left":"88%","top":"84%","width":4,"height":4,"animationDuration":"8s","animationDelay":"1.5s"}}]],["$","div",null,{"className":"nf-num","role":"img","aria-label":"404","children":[["$","span",null,{"className":"nf-d","data-text":"4","aria-hidden":true,"children":"4"}],["$","span",null,{"className":"nf-zero","aria-hidden":true,"children":[["$","i",null,{"className":"nf-orbit"}],["$","i",null,{"className":"nf-orbit nf-o2"}],["$","b",null,{"className":"nf-core"}]]}],["$","span",null,{"className":"nf-d nf-d2","data-text":"4","aria-hidden":true,"children":"4"}]]}],["$","h1",null,{"className":"nf-title","children":"Looks like this connection dropped"}],["$","p",null,{"className":"nf-text","children":"The page you're looking for doesn't exist, was moved, or never made it onto our network. Let's get you back to something that's up and running."}],["$","div",null,{"className":"row center nf-row","children":[["$","$L6",null,{"href":"/","className":"btn p","children":"Back to Home"}],["$","$L6",null,{"href":"/contact-us","className":"btn o","children":"Contact Us"}]]}]]}],["$","style",null,{"children":"$7"}]]}],["$L8"],"$L9"]}],"isPartial":"$@a","staleTime":"$b","varyParams":null},{"rsc":"$Lc","isPartial":"$@d","staleTime":"$b","varyParams":null},{"rsc":"$Le","isPartial":"$@f","staleTime":"$b","varyParams":"$10"}],"isUpgradeableISRFallback":false,"a":"$@11","rootVaryParams":null,"needsRuntimeRequest":"$@12"}
13:I[97367,["/_next/static/chunks/0h2qsuyze9ds1.js"],"OutletBoundary"]
14:"$Sreact.suspense"
16:I[97367,["/_next/static/chunks/0h2qsuyze9ds1.js"],"ViewportBoundary"]
17:I[97367,["/_next/static/chunks/0h2qsuyze9ds1.js"],"MetadataBoundary"]
18:I[27201,["/_next/static/chunks/0h2qsuyze9ds1.js"],"IconMark"]
19:I[39756,["/_next/static/chunks/0h2qsuyze9ds1.js"],"default"]
1a:I[37457,["/_next/static/chunks/0h2qsuyze9ds1.js"],"default"]
8:["$","script","script-0",{"src":"/_next/static/chunks/0rzpm1-pj-_sx.js","async":true}]
9:["$","$L13",null,{"children":["$","$14",null,{"name":"Next.MetadataOutlet","children":"$@15"}]}]
c:["$","$1","h",{"children":[["$","meta",null,{"name":"robots","content":"noindex"}],["$","$L16",null,{"children":[["$","meta","0",{"charSet":"utf-8"}],["$","meta","1",{"name":"viewport","content":"width=device-width, initial-scale=1"}],["$","meta","2",{"name":"theme-color","content":"#040404"}]]}],["$","div",null,{"hidden":true,"children":["$","$L17",null,{"children":["$","$14",null,{"name":"Next.Metadata","children":[["$","title","0",{"children":"Page Not Found | Comtech Associates"}],["$","meta","1",{"name":"description","content":"Comtech Associates delivers Cisco networking, cybersecurity, data center, and managed IT services across Pakistan, with 1000+ projects delivered."}],["$","link","2",{"rel":"manifest","href":"/manifest.webmanifest"}],["$","meta","3",{"name":"robots","content":"noindex, nofollow"}],["$","meta","4",{"property":"og:title","content":"Comtech Associates | IT Solutions Provider in Pakistan"}],["$","meta","5",{"property":"og:description","content":"Comtech Associates delivers Cisco networking, cybersecurity, data center, and managed IT services across Pakistan, with 1000+ projects delivered."}],["$","meta","6",{"property":"og:url","content":"https://comtech.net.pk"}],["$","meta","7",{"property":"og:image","content":"https://comtech.net.pk/opengraph-image?90c6d9ce3af3a905"}],["$","meta","8",{"property":"og:image:type","content":"image/png"}],["$","meta","9",{"property":"og:image:width","content":"1200"}],["$","meta","10",{"property":"og:image:height","content":"630"}],["$","meta","11",{"property":"og:image:alt","content":"Comtech Associates IT solutions across Pakistan"}],["$","meta","12",{"property":"og:type","content":"website"}],["$","meta","13",{"name":"twitter:card","content":"summary_large_image"}],["$","meta","14",{"name":"twitter:title","content":"Comtech Associates | IT Solutions Provider in Pakistan"}],["$","meta","15",{"name":"twitter:description","content":"Comtech Associates delivers Cisco networking, cybersecurity, data center, and managed IT services across Pakistan, with 1000+ projects delivered."}],["$","meta","16",{"name":"twitter:image","content":"https://comtech-phi.vercel.app/opengraph-image"}],["$","link","17",{"rel":"icon","href":"/icon.png?icon.2suah47isdyg1.png","sizes":"256x256","type":"image/png"}],["$","link","18",{"rel":"apple-touch-icon","href":"/apple-icon.png?apple-icon.0a2jyk21_0md6.png","sizes":"180x180","type":"image/png"}],["$","$L18","19",{}]]}]}]}],["$","meta",null,{"name":"next-size-adjust","content":""}]]}]
e:["$","$1","c",{"children":[null,["$","$L19",null,{"parallelRouterKey":"children","template":["$","$L1a",null,{}]}]]}]
12:true
15:null
b:300
b:C
11:0
d:"$undefined"
f:"$undefined"
a:"$undefined"
