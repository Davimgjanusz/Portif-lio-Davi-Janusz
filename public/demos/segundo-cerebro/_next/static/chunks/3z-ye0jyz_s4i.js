(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,46442,52330,51856,t=>{"use strict";var e=t.i(43476),o=t.i(71645),a=t.i(22016),r=t.i(18566),s=t.i(93583),n=t.i(63676),i=t.i(70319),l=t.i(16824),c=t.i(11875),f=t.i(504),d=t.i(56423),u=t.i(56420);let m={name:"code-xml",size:24,node:[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],aliases:["code-2"]};m.node;let p=(0,u.f)(m);t.s(["f",0,p],52330);let y="Segundo Cérebro",h="Dashboard pessoal",g=[{href:"/desenvolvimento",rotulo:"Desenvolvimento",descricao:"Arquivos de referência, tecnologias e specs geradas com IA.",Icone:p},{href:"/conhecimento",rotulo:"Base de conhecimento",descricao:"Matérias, arquivos importados e documentos próprios.",Icone:d.f}];function b(){return(0,e.jsxs)(a.default,{href:"/",className:"flex items-center gap-2.5 rounded-md px-1 py-1 hover:bg-superficie-2",children:[(0,e.jsx)(l.f,{className:"size-7 shrink-0 text-destaque"}),(0,e.jsxs)("span",{className:"min-w-0 leading-tight",children:[(0,e.jsx)("span",{className:"block truncate text-sm font-semibold text-texto",children:y}),(0,e.jsx)("span",{className:"meta block truncate",children:h})]})]})}function _({aoNavegar:t}){let o=(0,r.usePathname)();return(0,e.jsxs)("div",{className:"flex h-full flex-col gap-5 px-3 py-4",children:[(0,e.jsx)(b,{}),(0,e.jsxs)("nav",{"aria-label":"Módulos",className:"min-h-0 flex-1 overflow-y-auto",children:[(0,e.jsx)("p",{className:"mb-1.5 px-2 font-mono text-[0.6875rem] tracking-wider text-texto-fraco uppercase",children:"Módulos"}),(0,e.jsx)("ul",{className:"space-y-0.5",children:g.map(({href:r,rotulo:s,Icone:n})=>{let i=o.startsWith(r);return(0,e.jsx)("li",{children:(0,e.jsxs)(a.default,{href:r,onClick:t,"aria-current":i?"page":void 0,className:`linha linha-clicavel ${i?"linha-ativa":""}`,children:[(0,e.jsx)(n,{className:`size-4 shrink-0 ${i?"text-destaque":"text-texto-fraco"}`,"aria-hidden":"true"}),(0,e.jsx)("span",{className:"truncate",children:s})]})},r)})})]}),(0,e.jsxs)("div",{className:"space-y-2 border-t border-borda pt-3",children:[(0,e.jsx)("p",{className:"px-2 font-mono text-[0.6875rem] tracking-wider text-texto-fraco uppercase",children:"Tema"}),(0,e.jsx)(f.f,{}),(0,e.jsx)("p",{className:"px-2 text-[0.6875rem] leading-snug text-texto-fraco",children:"Uso local. Os dados ficam no seu Supabase."})]})]})}function v({titulo:t,subtitulo:a,acoes:l,children:c}){let{temaEfetivo:d}=(0,f.b)(),[u,m]=(0,o.useState)(!1),p=(0,r.usePathname)();return(0,o.useEffect)(()=>{m(!1)},[p]),(0,o.useEffect)(()=>{if(u)return window.addEventListener("keydown",t),()=>window.removeEventListener("keydown",t);function t(t){"Escape"===t.key&&m(!1)}},[u]),(0,e.jsxs)("div",{className:"flex min-h-screen",children:[(0,e.jsx)("aside",{className:"sticky top-0 hidden h-screen w-56 shrink-0 border-r border-borda bg-superficie lg:block",children:(0,e.jsx)(_,{})}),u&&(0,e.jsxs)("div",{className:"fixed inset-0 z-40 lg:hidden",children:[(0,e.jsx)("button",{type:"button","aria-label":"Fechar menu",className:"absolute inset-0 w-full cursor-default bg-black/45",onClick:()=>m(!1)}),(0,e.jsx)("div",{className:"absolute inset-y-0 left-0 w-60 max-w-[82vw] border-r border-borda bg-superficie",style:{boxShadow:"var(--sombra-flutuante)"},children:(0,e.jsx)(_,{aoNavegar:()=>m(!1)})})]}),(0,e.jsxs)("div",{className:"flex min-w-0 flex-1 flex-col",children:[(0,e.jsxs)("div",{className:"sticky top-0 z-30 flex items-center gap-2 border-b border-borda bg-superficie px-3 py-2 lg:hidden",children:[(0,e.jsx)("button",{type:"button",className:"botao-icone","aria-label":"Abrir menu de módulos","aria-expanded":u,onClick:()=>m(!0),children:u?(0,e.jsx)(n.X,{className:"size-5","aria-hidden":"true"}):(0,e.jsx)(s.f,{className:"size-5","aria-hidden":"true"})}),(0,e.jsx)("span",{className:"truncate text-sm font-semibold text-texto",children:t})]}),(0,e.jsx)("main",{className:"min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8",children:(0,e.jsxs)("div",{className:"mx-auto max-w-[84rem]",children:[(0,e.jsxs)("header",{className:"mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-borda pb-4",children:[(0,e.jsxs)("div",{className:"min-w-0",children:[(0,e.jsx)("h1",{children:t}),a&&(0,e.jsx)("p",{className:"mt-1 text-sm text-texto-fraco",children:a})]}),l]}),c]})})]}),(0,e.jsx)(i.z,{position:"bottom-right",theme:"escuro"===d?"dark":"light",autoClose:4e3,hideProgressBar:!0})]})}t.s(["u",0,h,"E",0,g,"H",0,y],51856),t.s(["f",0,function({titulo:t,subtitulo:o,acoes:a,children:r}){return(0,e.jsx)(f.m,{children:(0,e.jsx)(c.h,{children:(0,e.jsx)(v,{titulo:t,subtitulo:o,acoes:a,children:r})})})}],46442)},56420,t=>{"use strict";var e=t.i(71645);let o=(...t)=>t.filter((t,e,o)=>!!t&&""!==t.trim()&&o.indexOf(t)===e).join(" ").trim(),a={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"},r=(0,e.createContext)({}),s=(0,e.forwardRef)(({color:t,size:s,width:n,height:i,strokeWidth:l,absoluteStrokeWidth:c,nonScalingStroke:f,className:d="",children:u,iconNode:m=[],icon:p={node:m,aliases:[],size:24},...y},h)=>{let{size:g=24,strokeWidth:b=2,absoluteStrokeWidth:_=!1,nonScalingStroke:v=!1,color:x="currentColor",className:T=""}=(0,e.useContext)(r)??{},k=!!u||(t=>{for(let e in t)if(e.startsWith("aria-")||"role"===e||"title"===e)return!0;return!1})(y),[w,E,j=[]]=function(t,e={}){return function(t,e={}){let r=e.attributeNames??{},s=t=>r[t]??t,n=t.size??t.width??a.width,i=t.size??t.height??a.height,l=t.aliases?.filter(t=>"string"==typeof t&&""!==t.trim()).map(t=>`lucide-${t}`)??[],c=[...t.name?[`lucide-${t.name}`]:[],...l],f=e.className?.split(" ").filter(Boolean)??[],d=!1===e.includeDefaultClasses?o(...f):o("lucide",...c,...f),u=e.absoluteStrokeWidth?Number(e.strokeWidth??a["stroke-width"])*Number(t.size??t.width??a.width)/Number(e.size??e.width??a.width):e.strokeWidth??a["stroke-width"];return["svg",{...Object.entries(a).reduce((t,[e,o])=>(t[s(e)]=o,t),{}),..."color"in e&&e.color&&{[s("stroke")]:e.color},..."size"in e&&null!=e.size&&{[s("width")]:e.size,[s("height")]:e.size},..."width"in e&&null!=e.width&&{[s("width")]:e.width},..."height"in e&&null!=e.height&&{[s("height")]:e.height},[s("stroke-width")]:u,...d&&{[s("class")]:d},[s("viewBox")]:`0 0 ${n} ${i}`,...!1===e.hasA11yProp?{[s("aria-hidden")]:"true"}:{},..."attributes"in e&&e.attributes},t.node.map(t=>{let[o,a,r]=t,n=e.nonScalingStroke?{[s("vector-effect")]:"non-scaling-stroke",...a}:a;return r?[o,n,r]:[o,n]})]}(t,{...e,attributeNames:{...e.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}(p,{color:t??x,width:n??s??g,height:i??s??g,strokeWidth:l??b,absoluteStrokeWidth:c??_,nonScalingStroke:f??v,className:o(T,d),hasA11yProp:k,attributes:y});return(0,e.createElement)(w,{ref:h,...E},[...j.map(([t,o])=>(0,e.createElement)(t,o)),...Array.isArray(u)?u:[u]])});t.s(["f",0,function(t,o=[],a=[]){let r,n="string"==typeof t?function(t,e,o=[]){if(null==e)throw Error("[lucide]: iconNode is required when icon name is used");return{name:t?.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),size:24,node:e,...o.length>0?{aliases:o}:{}}}(t,o,a):t,i=(0,e.forwardRef)(({className:t,...o},a)=>(0,e.createElement)(s,{ref:a,icon:n,className:t,...o}));return n.name&&(i.displayName=(r=(t=>{let e="",o=!1;for(let a of t){if("-"===a||"_"===a||a<=" "){o=e.length>0;continue}0===e.length?e+=a.toLowerCase():e+=o?a.toUpperCase():a,o=!1}return e})(n.name)).charAt(0).toUpperCase()+r.slice(1)),i}],56420)},56423,t=>{"use strict";var e=t.i(56420);let o={name:"book-open",size:24,node:[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z",key:"1fyvmf"}]]};o.node;let a=(0,e.f)(o);t.s(["f",0,a],56423)},93583,t=>{"use strict";var e=t.i(56420);let o={name:"menu",size:24,node:[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]]};o.node;let a=(0,e.f)(o);t.s(["f",0,a],93583)},63676,t=>{"use strict";var e=t.i(56420);let o={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};o.node;let a=(0,e.f)(o);t.s(["X",0,a],63676)},22016,(t,e,o)=>{"use strict";t.i(47167),Object.defineProperty(o,"__esModule",{value:!0});var a={default:function(){return g},useLinkStatus:function(){return _}};for(var r in a)Object.defineProperty(o,r,{enumerable:!0,get:a[r]});let s=t.r(90809),n=t.r(43476),i=s._(t.r(71645)),l=t.r(95057),c=t.r(8372),f=t.r(18581),d=t.r(18967),u=t.r(5550),m=t.r(88540),p=t.r(91949),y=t.r(73668),h=t.r(9396);function g(e){var o;let a,r,s,[g,_]=(0,i.useOptimistic)(p.IDLE_LINK_STATUS),v=(0,i.useRef)(null),{href:x,as:T,children:k,prefetch:w=null,passHref:E,replace:j,shallow:N,scroll:C,onClick:I,onMouseEnter:L,onTouchStart:z,legacyBehavior:P=!1,onNavigate:O,transitionTypes:S,ref:$,unstable_dynamicOnHover:M,...A}=e;a=k,P&&("string"==typeof a||"number"==typeof a)&&(a=(0,n.jsx)("a",{children:a}));let R=i.default.useContext(c.AppRouterContext),B=!1!==w,D=!1===w?"none":!0===w?"full":"auto",U="none"!==D?"auto"===D?h.FetchStrategy.PPR:h.FetchStrategy.Full:h.FetchStrategy.PPR,F="string"==typeof(o=T||x)?o:(0,l.formatUrl)(o);if(P){if(a?.$$typeof===Symbol.for("react.lazy"))throw Error("`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag.");r=i.default.Children.only(a)}let q=P?r&&"object"==typeof r&&r.ref:$,W,X=i.default.useCallback(t=>(null!==R&&(v.current=(0,p.mountLinkInstance)(t,F,R,U,B,_,W)),()=>{v.current&&((0,p.unmountLinkForCurrentNavigation)(v.current),v.current=null),(0,p.unmountPrefetchableInstance)(t)}),[B,F,R,U,_,W]),K={ref:(0,f.useMergedRef)(X,q),onClick(e){P||"function"!=typeof I||I(e),P&&r.props&&"function"==typeof r.props.onClick&&r.props.onClick(e),!R||e.defaultPrevented||function(e,o,a,r,s,n,i,l="none"){if("u">typeof window){let c,{nodeName:f}=e.currentTarget;if("A"===f.toUpperCase()&&((c=e.currentTarget.getAttribute("target"))&&"_self"!==c||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.nativeEvent&&2===e.nativeEvent.which)||e.currentTarget.hasAttribute("download"))return;if(!(0,y.isLocalURL)(o)){r&&(e.preventDefault(),location.replace(o));return}if(e.preventDefault(),n){let t=!1;if(n({preventDefault:()=>{t=!0}}),t)return}let{navigate:d}=t.r(32916);d(o,r?"replace":"push",!1===s?m.ScrollBehavior.NoScroll:m.ScrollBehavior.Default,a.current,i,l)}}(e,F,v,j,C,O,S,D)},onMouseEnter(t){P||"function"!=typeof L||L(t),P&&r.props&&"function"==typeof r.props.onMouseEnter&&r.props.onMouseEnter(t),R&&B&&(0,p.onNavigationIntent)(t.currentTarget,!0===M)},onTouchStart:function(t){P||"function"!=typeof z||z(t),P&&r.props&&"function"==typeof r.props.onTouchStart&&r.props.onTouchStart(t),R&&B&&(0,p.onNavigationIntent)(t.currentTarget,!0===M)}};return(0,d.isAbsoluteUrl)(F)?K.href=F:P&&!E&&("a"!==r.type||"href"in r.props)||(K.href=(0,u.addBasePath)(F)),s=P?i.default.cloneElement(r,K):(0,n.jsx)("a",{...A,...K,children:a}),(0,n.jsx)(b.Provider,{value:g,children:s})}let b=(0,i.createContext)(p.IDLE_LINK_STATUS),_=()=>(0,i.useContext)(b);("function"==typeof o.default||"object"==typeof o.default&&null!==o.default)&&void 0===o.default.__esModule&&(Object.defineProperty(o.default,"__esModule",{value:!0}),Object.assign(o.default,o),e.exports=o.default)},18581,(t,e,o)=>{"use strict";Object.defineProperty(o,"__esModule",{value:!0}),Object.defineProperty(o,"useMergedRef",{enumerable:!0,get:function(){return r}});let a=t.r(71645);function r(t,e){let o=(0,a.useRef)(null),r=(0,a.useRef)(null);return(0,a.useCallback)(a=>{if(null===a){let t=o.current;t&&(o.current=null,t());let e=r.current;e&&(r.current=null,e())}else t&&(o.current=s(t,a)),e&&(r.current=s(e,a))},[t,e])}function s(t,e){if("function"!=typeof t)return t.current=e,()=>{t.current=null};{let o=t(e);return"function"==typeof o?o:()=>t(null)}}("function"==typeof o.default||"object"==typeof o.default&&null!==o.default)&&void 0===o.default.__esModule&&(Object.defineProperty(o.default,"__esModule",{value:!0}),Object.assign(o.default,o),e.exports=o.default)},95057,(t,e,o)=>{"use strict";t.i(47167),Object.defineProperty(o,"__esModule",{value:!0});var a={formatUrl:function(){return i},formatWithValidation:function(){return c},urlObjectKeys:function(){return l}};for(var r in a)Object.defineProperty(o,r,{enumerable:!0,get:a[r]});let s=t.r(90809)._(t.r(98183)),n=/https?|ftp|gopher|file/;function i(t){let{auth:e,hostname:o}=t,a=t.protocol||"",r=t.pathname||"",i=t.hash||"",l=t.query||"",c=!1;e=e?encodeURIComponent(e).replace(/%3A/i,":")+"@":"",t.host?c=e+t.host:o&&(c=e+(~o.indexOf(":")?`[${o}]`:o),t.port&&(c+=":"+t.port)),l&&"object"==typeof l&&(l=String(s.urlQueryToSearchParams(l)));let f=t.search||l&&`?${l}`||"";return a&&!a.endsWith(":")&&(a+=":"),t.slashes||(!a||n.test(a))&&!1!==c?(c="//"+(c||""),r&&"/"!==r[0]&&(r="/"+r)):c||(c=""),i&&"#"!==i[0]&&(i="#"+i),f&&"?"!==f[0]&&(f="?"+f),r=r.replace(/[?#]/g,encodeURIComponent),f=f.replace("#","%23"),`${a}${c}${r}${f}${i}`}let l=["auth","hash","host","hostname","href","path","pathname","port","protocol","query","search","slashes"];function c(t){return i(t)}},73668,(t,e,o)=>{"use strict";Object.defineProperty(o,"__esModule",{value:!0}),Object.defineProperty(o,"isLocalURL",{enumerable:!0,get:function(){return s}});let a=t.r(18967),r=t.r(52817);function s(t){if(!(0,a.isAbsoluteUrl)(t))return!0;try{let e=(0,a.getLocationOrigin)(),o=new URL(t,e);return o.origin===e&&(0,r.hasBasePath)(o.pathname)}catch(t){return!1}}},18967,(t,e,o)=>{"use strict";t.i(47167),Object.defineProperty(o,"__esModule",{value:!0});var a={DecodeError:function(){return g},MiddlewareNotFoundError:function(){return x},MissingStaticPage:function(){return v},NormalizeError:function(){return b},PageNotFoundError:function(){return _},SP:function(){return y},ST:function(){return h},WEB_VITALS:function(){return s},execOnce:function(){return n},getDisplayName:function(){return d},getLocationOrigin:function(){return c},getURL:function(){return f},isAbsoluteUrl:function(){return l},isResSent:function(){return u},loadGetInitialProps:function(){return p},normalizeRepeatedSlashes:function(){return m},stringifyError:function(){return T}};for(var r in a)Object.defineProperty(o,r,{enumerable:!0,get:a[r]});let s=["CLS","FCP","INP","LCP","TTFB"];function n(t){let e,o=!1;return(...a)=>(o||(o=!0,e=t(...a)),e)}let i=/^[a-zA-Z][a-zA-Z\d+\-.]*?:/,l=t=>{let e=t.charCodeAt(0);return!!(e>=65&&e<=90||e>=97&&e<=122)&&i.test(t)};function c(){let{protocol:t,hostname:e,port:o}=window.location;return`${t}//${e}${o?":"+o:""}`}function f(){let{href:t}=window.location,e=c();return t.substring(e.length)}function d(t){return"string"==typeof t?t:t.displayName||t.name||"Unknown"}function u(t){return t.finished||t.headersSent}function m(t){let e=t.split("?");return e[0].replace(/\\/g,"/").replace(/\/\/+/g,"/")+(e[1]?`?${e.slice(1).join("?")}`:"")}async function p(t,e){let o=e.res||e.ctx&&e.ctx.res;if(!t.getInitialProps)return e.ctx&&e.Component?{pageProps:await p(e.Component,e.ctx)}:{};let a=await t.getInitialProps(e);if(o&&u(o))return a;if(!a)throw Error(`"${d(t)}.getInitialProps()" should resolve to an object. But found "${a}" instead.`);return a}let y="u">typeof performance,h=y&&["mark","measure","getEntriesByName"].every(t=>"function"==typeof performance[t]);class g extends Error{}class b extends Error{}class _ extends Error{constructor(t){super(),this.code="ENOENT",this.name="PageNotFoundError",this.message=`Cannot find module for page: ${t}`}}class v extends Error{constructor(t,e){super(),this.message=`Failed to load static file for page: ${t} ${e}`}}class x extends Error{constructor(){super(),this.code="ENOENT",this.message="Cannot find the middleware module"}}function T(t){return JSON.stringify({message:t.message,stack:t.stack})}},18566,(t,e,o)=>{e.exports=t.r(76562)},70319,16824,77196,11875,504,t=>{"use strict";var e=t.i(71645);let o=function(){for(var t,e,o=0,a="",r=arguments.length;o<r;o++)(t=arguments[o])&&(e=function t(e){var o,a,r="";if("string"==typeof e||"number"==typeof e)r+=e;else if("object"==typeof e)if(Array.isArray(e)){var s=e.length;for(o=0;o<s;o++)e[o]&&(a=t(e[o]))&&(r&&(r+=" "),r+=a)}else for(a in e)e[a]&&(r&&(r+=" "),r+=a);return r}(t))&&(a&&(a+=" "),a+=e);return a},a=t=>"number"==typeof t&&!isNaN(t),r=t=>"string"==typeof t||"function"==typeof t?t:null,s=t=>(0,e.isValidElement)(t)||"string"==typeof t||"function"==typeof t||a(t);function n({enter:t,exit:o,appendPosition:a=!1,collapse:r=!0,collapseDuration:s=300}){return function({children:n,position:i,preventExitTransition:l,done:c,nodeRef:f,isIn:d,playToast:u}){let m=a?`${t}--${i}`:t,p=a?`${o}--${i}`:o,y=(0,e.useRef)(0);return(0,e.useLayoutEffect)(()=>{let t=f.current,e=m.split(" "),o=a=>{a.target===f.current&&(u(),t.removeEventListener("animationend",o),t.removeEventListener("animationcancel",o),0===y.current&&"animationcancel"!==a.type&&t.classList.remove(...e))};t.classList.add(...e),t.addEventListener("animationend",o),t.addEventListener("animationcancel",o)},[]),(0,e.useEffect)(()=>{let t=f.current,e=()=>{t.removeEventListener("animationend",e),r?function(t,e,o=300){let{scrollHeight:a,style:r}=t;requestAnimationFrame(()=>{r.minHeight="initial",r.height=a+"px",r.transition=`all ${o}ms`,requestAnimationFrame(()=>{r.height="0",r.padding="0",r.margin="0",setTimeout(e,o)})})}(t,c,s):c()};d||(l?e():(y.current=1,t.className+=` ${p}`,t.addEventListener("animationend",e)))},[d]),e.default.createElement(e.default.Fragment,null,n)}}function i(t,e){return{content:l(t.content,t.props),containerId:t.props.containerId,id:t.props.toastId,theme:t.props.theme,type:t.props.type,data:t.props.data||{},isLoading:t.props.isLoading,icon:t.props.icon,reason:t.removalReason,status:e}}function l(t,o,a=!1){return(0,e.isValidElement)(t)&&"string"!=typeof t.type?(0,e.cloneElement)(t,{closeToast:o.closeToast,toastProps:o,data:o.data,isPaused:a}):"function"==typeof t?t({closeToast:o.closeToast,toastProps:o,data:o.data,isPaused:a}):t}function c({delay:t,isRunning:a,closeToast:r,type:s="default",hide:n,className:i,controlledProgress:l,progress:f,rtl:d,isIn:u,theme:m}){let p=n||l&&0===f,y={animationDuration:`${t}ms`,animationPlayState:a?"running":"paused"};l&&(y.transform=`scaleX(${f})`);let h=o("Toastify__progress-bar",l?"Toastify__progress-bar--controlled":"Toastify__progress-bar--animated",`Toastify__progress-bar-theme--${m}`,`Toastify__progress-bar--${s}`,{"Toastify__progress-bar--rtl":d}),g="function"==typeof i?i({rtl:d,type:s,defaultClassName:h}):o(h,i);return e.default.createElement("div",{className:"Toastify__progress-bar--wrp","data-hidden":p},e.default.createElement("div",{className:`Toastify__progress-bar--bg Toastify__progress-bar-theme--${m} Toastify__progress-bar--${s}`}),e.default.createElement("div",{role:"progressbar","aria-hidden":p?"true":"false","aria-label":"notification timer","aria-valuenow":l?Math.round(100*f):void 0,"aria-valuemin":0,"aria-valuemax":100,className:g,style:y,...{[l&&f>=1?"onTransitionEnd":"onAnimationEnd"]:l&&f<1?null:()=>{u&&r()}}}))}let f=1,d=()=>`${f++}`,u=new Map,m=[],p=new Set,y=t=>p.forEach(e=>e(t));function h(t,e){var o;if(e)return!!(null!=(o=u.get(e))&&o.isToastActive(t));let a=!1;return u.forEach(e=>{e.isToastActive(t)&&(a=!0)}),a}function g(t,e){s(t)&&(u.size>0||m.push({content:t,options:e}),u.forEach(o=>{o.buildToast(t,e)}))}function b(t,e){u.forEach(o=>{null!=e&&null!=e&&e.containerId&&(null==e?void 0:e.containerId)!==o.id||o.toggle(t,null==e?void 0:e.id)})}function _(t,e){return g(t,e),e.toastId}function v(t,e){var o;return{...e,type:e&&e.type||t,toastId:(o=e)&&("string"==typeof o.toastId||a(o.toastId))?o.toastId:d()}}function x(t){return(e,o)=>_(e,v(t,o))}function T(t,e){return _(t,v("default",e))}T.loading=(t,e)=>_(t,v("default",{isLoading:!0,autoClose:!1,closeOnClick:!1,closeButton:!1,draggable:!1,...e})),T.promise=function(t,{pending:e,error:o,success:a},r){let s;e&&(s="string"==typeof e?T.loading(e,r):T.loading(e.render,{...r,...e}));let n={isLoading:null,autoClose:null,closeOnClick:null,closeButton:null,draggable:null},i=(t,e,o)=>{if(null==e)return void T.dismiss(s);let a={type:t,...n,...r,data:o},i="string"==typeof e?{render:e}:e;return s?T.update(s,{...a,...i}):T(i.render,{...a,...i}),o},l="function"==typeof t?t():t;return l.then(t=>i("success",a,t)).catch(t=>i("error",o,t)),l},T.success=x("success"),T.info=x("info"),T.error=x("error"),T.warning=x("warning"),T.warn=T.warning,T.dark=(t,e)=>_(t,v("default",{theme:"dark",...e})),T.dismiss=function(t){if(u.size>0){let e;if(null==t||"string"==typeof(e=t)||a(e))u.forEach(e=>{e.removeToast(t)});else if(t&&("containerId"in t||"id"in t)){let e=u.get(t.containerId);e?e.removeToast(t.id):u.forEach(e=>{e.removeToast(t.id)})}}else m=m.filter(e=>null!=t&&e.options.toastId!==t)},T.clearWaitingQueue=(t={})=>{u.forEach(e=>{e.props.limit&&(!t.containerId||e.id===t.containerId)&&e.clearQueue()})},T.isActive=h,T.update=(t,e={})=>{let o=((t,{containerId:e})=>{var o;return null==(o=u.get(e||1))?void 0:o.toasts.get(t)})(t,e);if(o){let{props:a,content:r}=o,s={delay:100,...a,...e,toastId:e.toastId||t,updateId:d()};s.toastId!==t&&(s.staleId=t);let n=s.render||r;delete s.render,_(n,s)}},T.done=t=>{T.update(t,{progress:1})},T.onChange=function(t){return p.add(t),()=>{p.delete(t)}},T.play=t=>b(!0,t),T.pause=t=>b(!1,t);let k="u">typeof window?e.useLayoutEffect:e.useEffect,w=({theme:t,type:o,isLoading:a,...r})=>e.default.createElement("svg",{viewBox:"0 0 24 24",width:"100%",height:"100%",fill:"colored"===t?"currentColor":`var(--toastify-icon-color-${o})`,...r}),E={info:function(t){return e.default.createElement(w,t,e.default.createElement("path",{d:"M12 0a12 12 0 1012 12A12.013 12.013 0 0012 0zm.25 5a1.5 1.5 0 11-1.5 1.5 1.5 1.5 0 011.5-1.5zm2.25 13.5h-4a1 1 0 010-2h.75a.25.25 0 00.25-.25v-4.5a.25.25 0 00-.25-.25h-.75a1 1 0 010-2h1a2 2 0 012 2v4.75a.25.25 0 00.25.25h.75a1 1 0 110 2z"}))},warning:function(t){return e.default.createElement(w,t,e.default.createElement("path",{d:"M23.32 17.191L15.438 2.184C14.728.833 13.416 0 11.996 0c-1.42 0-2.733.833-3.443 2.184L.533 17.448a4.744 4.744 0 000 4.368C1.243 23.167 2.555 24 3.975 24h16.05C22.22 24 24 22.044 24 19.632c0-.904-.251-1.746-.68-2.44zm-9.622 1.46c0 1.033-.724 1.823-1.698 1.823s-1.698-.79-1.698-1.822v-.043c0-1.028.724-1.822 1.698-1.822s1.698.79 1.698 1.822v.043zm.039-12.285l-.84 8.06c-.057.581-.408.943-.897.943-.49 0-.84-.367-.896-.942l-.84-8.065c-.057-.624.25-1.095.779-1.095h1.91c.528.005.84.476.784 1.1z"}))},success:function(t){return e.default.createElement(w,t,e.default.createElement("path",{d:"M12 0a12 12 0 1012 12A12.014 12.014 0 0012 0zm6.927 8.2l-6.845 9.289a1.011 1.011 0 01-1.43.188l-4.888-3.908a1 1 0 111.25-1.562l4.076 3.261 6.227-8.451a1 1 0 111.61 1.183z"}))},error:function(t){return e.default.createElement(w,t,e.default.createElement("path",{d:"M11.983 0a12.206 12.206 0 00-8.51 3.653A11.8 11.8 0 000 12.207 11.779 11.779 0 0011.8 24h.214A12.111 12.111 0 0024 11.791 11.766 11.766 0 0011.983 0zM10.5 16.542a1.476 1.476 0 011.449-1.53h.027a1.527 1.527 0 011.523 1.47 1.475 1.475 0 01-1.449 1.53h-.027a1.529 1.529 0 01-1.523-1.47zM11 12.5v-6a1 1 0 012 0v6a1 1 0 11-2 0z"}))},spinner:function(){return e.default.createElement("div",{className:"Toastify__spinner"})}},j=(t,e=!1)=>({enter:`Toastify--animate Toastify__${t}-enter`,exit:`Toastify--animate Toastify__${t}-exit`,appendPosition:e}),N=({children:t,isIn:o,done:a,playToast:r})=>((0,e.useLayoutEffect)(()=>{r()},[]),(0,e.useEffect)(()=>{o||a()},[o]),e.default.createElement(e.default.Fragment,null,t)),C=n(j("bounce",!0)),I=(n(j("slide",!0)),n(j("zoom")),n(j("flip")),t=>{let{isRunning:a,preventExitTransition:r,toastRef:s,eventHandlers:n,playToast:i}=function(t){var o,a;let[r,s]=(0,e.useState)(!1),[n,i]=(0,e.useState)(!1),l=(0,e.useRef)(null),c=(0,e.useRef)({start:0,delta:0,removalDistance:0,canCloseOnClick:!0,canDrag:!1,didMove:!1}).current,{autoClose:f,pauseOnHover:d,closeToast:m,onClick:p,closeOnClick:y}=t;function h(){s(!0)}function g(){s(!1)}function b(e){let o=l.current;if(c.canDrag&&o){c.didMove=!0,r&&g(),"x"===t.draggableDirection?c.delta=e.clientX-c.start:c.delta=e.clientY-c.start,c.start!==e.clientX&&(c.canCloseOnClick=!1);let a="x"===t.draggableDirection?`${c.delta}px, var(--y)`:`0, calc(${c.delta}px + var(--y))`;o.style.transform=`translate3d(${a},0)`,o.style.opacity=`${1-Math.abs(c.delta/c.removalDistance)}`}}function _(){document.removeEventListener("pointermove",b),document.removeEventListener("pointerup",_);let e=l.current;if(c.canDrag&&c.didMove&&e){if(c.canDrag=!1,Math.abs(c.delta)>c.removalDistance){i(!0),t.closeToast(!0),t.collapseAll();return}e.style.transition="transform 0.2s, opacity 0.2s",e.style.removeProperty("transform"),e.style.removeProperty("opacity")}}o={id:t.toastId,containerId:t.containerId,fn:s},null==(a=u.get(o.containerId||1))||a.setToggle(o.id,o.fn),(0,e.useEffect)(()=>{if(t.pauseOnFocusLoss)return document.hasFocus()||g(),window.addEventListener("focus",h),window.addEventListener("blur",g),()=>{window.removeEventListener("focus",h),window.removeEventListener("blur",g)}},[t.pauseOnFocusLoss]);let v={onPointerDown:function(e){if(!0===t.draggable||t.draggable===e.pointerType){c.didMove=!1,document.addEventListener("pointermove",b),document.addEventListener("pointerup",_);let o=l.current;c.canCloseOnClick=!0,c.canDrag=!0,o.style.transition="none","x"===t.draggableDirection?(c.start=e.clientX,c.removalDistance=o.offsetWidth*(t.draggablePercent/100)):(c.start=e.clientY,c.removalDistance=o.offsetHeight*(80===t.draggablePercent?1.5*t.draggablePercent:t.draggablePercent)/100)}},onPointerUp:function(e){let{top:o,bottom:a,left:r,right:s}=l.current.getBoundingClientRect();"mouse"===e.pointerType&&t.pauseOnHover&&e.clientX>=r&&e.clientX<=s&&e.clientY>=o&&e.clientY<=a?g():h()}};return f&&d&&(v.onMouseEnter=g,t.stacked||(v.onMouseLeave=h)),y&&(v.onClick=t=>{p&&p(t),c.canCloseOnClick&&m(!0)}),{playToast:h,pauseToast:g,isRunning:r,preventExitTransition:n,toastRef:l,eventHandlers:v}}(t),{closeButton:f,children:d,autoClose:m,onClick:p,type:y,hideProgressBar:h,closeToast:g,transition:b,position:_,className:v,style:x,progressClassName:T,updateId:k,role:w,progress:j,rtl:C,toastId:I,deleteToast:L,isIn:z,isLoading:P,closeOnClick:O,theme:S,ariaLabel:$}=t,M=o("Toastify__toast",`Toastify__toast-theme--${S}`,`Toastify__toast--${y}`,{"Toastify__toast--rtl":C},{"Toastify__toast--close-on-click":O}),A="function"==typeof v?v({rtl:C,position:_,type:y,defaultClassName:M}):o(M,v),R=function({theme:t,type:o,isLoading:a,icon:r}){let s=null,n={theme:t,type:o};return!1===r||("function"==typeof r?s=r({...n,isLoading:a}):(0,e.isValidElement)(r)?s=(0,e.cloneElement)(r,n):a?s=E.spinner():o in E&&(s=E[o](n))),s}(t),B=!!j||!m,D={closeToast:g,type:y,theme:S},U=null;return!1===f||(U="function"==typeof f?f(D):(0,e.isValidElement)(f)?(0,e.cloneElement)(f,D):function({closeToast:t,theme:o,ariaLabel:a="close"}){return e.default.createElement("button",{className:`Toastify__close-button Toastify__close-button--${o}`,type:"button",onClick:e=>{e.stopPropagation(),t(!0)},"aria-label":a},e.default.createElement("svg",{"aria-hidden":"true",viewBox:"0 0 14 16"},e.default.createElement("path",{fillRule:"evenodd",d:"M7.71 8.23l3.75 3.75-1.48 1.48-3.75-3.75-3.75 3.75L1 11.98l3.75-3.75L1 4.48 2.48 3l3.75 3.75L9.98 3l1.48 1.48-3.75 3.75z"})))}(D)),e.default.createElement(b||N,{isIn:z,done:L,position:_,preventExitTransition:r,nodeRef:s,playToast:i},e.default.createElement("div",{id:I,tabIndex:0,onClick:p,"data-in":z,className:A,...n,style:x,ref:s,...z&&{role:w,"aria-label":$}},null!=R&&e.default.createElement("div",{className:o("Toastify__toast-icon",{"Toastify--animate-icon Toastify__zoom-enter":!P})},R),l(d,t,!a),U,!t.customProgressBar&&e.default.createElement(c,{...k&&!B?{key:`p-${k}`}:{},rtl:C,theme:S,delay:m,isRunning:a,isIn:z,closeToast:g,hide:h,type:y,className:T,controlledProgress:B,progress:j||0})))}),L={position:"top-right",transition:C,autoClose:5e3,closeButton:!0,pauseOnHover:!0,pauseOnFocusLoss:!0,draggable:"touch",draggablePercent:80,draggableDirection:"x",role:"alert",theme:"light","aria-label":"Notifications Alt+T",hotKeys:t=>t.altKey&&"KeyT"===t.code};function z(t){let n={...L,...t},l=t.stacked,[c,f]=(0,e.useState)(!0),d=(0,e.useRef)(null),{getToastToRender:p,isToastActive:b,count:_}=function(t){var o;let n,{subscribe:l,getSnapshot:c,setProps:f}=(0,e.useRef)((n=t.containerId||1,{subscribe(e){let o,l,c,f,d,p,h,b,_,v,x,T=(o=1,l=0,c=[],f=[],d=t,p=new Map,h=new Set,b=()=>{f=Array.from(p.values()),h.forEach(t=>t())},_=t=>{var e,o;t.isActive&&(null==(e=t.props)||null==(o=e.onClose)||o.call(e,t.removalReason),t.isActive=!1,y(i(t,"removed")))},v=t=>{if(null==t)p.forEach(_);else{let e=p.get(t);e&&_(e)}b()},x=t=>{var e,o;let{toastId:a,updateId:r}=t.props,s=null==r;t.staleId&&p.delete(t.staleId),t.isActive=!0,p.set(a,t),b(),y(i(t,s?"added":"updated")),s&&(null==(e=(o=t.props).onOpen)||e.call(o))},{id:n,props:d,observe:t=>(h.add(t),()=>h.delete(t)),toggle:(t,e)=>{p.forEach(o=>{var a;null!=e&&e!==o.props.toastId||null==(a=o.toggle)||a.call(o,t)})},removeToast:v,toasts:p,clearQueue:()=>{l-=c.length,c=[]},buildToast:(t,e)=>{let i,f;if((({containerId:t,toastId:e,updateId:o})=>{let a=p.has(e)&&null==o;return(t?t!==n:1!==n)||a})(e))return;let{toastId:u,updateId:m,data:y,staleId:h,delay:g}=e,_=null==m;_&&l++;let T={...d,style:d.toastStyle,key:o++,...Object.fromEntries(Object.entries(e).filter(([t,e])=>null!=e)),toastId:u,updateId:m,data:y,isIn:!1,className:r(e.className||d.toastClassName),progressClassName:r(e.progressClassName||d.progressClassName),autoClose:!e.isLoading&&(i=e.autoClose,f=d.autoClose,!1===i||a(i)&&i>0?i:f),closeToast(t){let e=p.get(u);e&&(e.removalReason=t,v(u))},deleteToast(){null!=p.get(u)&&(p.delete(u),--l<0&&(l=0),c.length>0?x(c.shift()):b())}};T.closeButton=d.closeButton,!1===e.closeButton||s(e.closeButton)?T.closeButton=e.closeButton:!0===e.closeButton&&(T.closeButton=!s(d.closeButton)||d.closeButton);let k={content:t,props:T,staleId:h};d.limit&&d.limit>0&&l>d.limit&&_?c.push(k):a(g)?setTimeout(()=>{x(k)},g):x(k)},setProps(t){d=t},setToggle:(t,e)=>{let o=p.get(t);o&&(o.toggle=e)},isToastActive:t=>{var e;return null==(e=p.get(t))?void 0:e.isActive},getSnapshot:()=>f});u.set(n,T);let k=T.observe(e);return m.forEach(t=>g(t.content,t.options)),m=[],()=>{k(),u.delete(n)}},setProps(t){var e;null==(e=u.get(n))||e.setProps(t)},getSnapshot(){var t;return null==(t=u.get(n))?void 0:t.getSnapshot()}})).current;f(t);let d=null==(o=(0,e.useSyncExternalStore)(l,c,c))?void 0:o.slice();return{getToastToRender:function(e){if(!d)return[];let o=new Map;return t.newestOnTop&&d.reverse(),d.forEach(t=>{let{position:e}=t.props;o.has(e)||o.set(e,[]),o.get(e).push(t)}),Array.from(o,t=>e(t[0],t[1]))},isToastActive:h,count:null==d?void 0:d.length}}(n),{className:v,style:x,rtl:w,containerId:E,hotKeys:j}=n;function N(){l&&(f(!0),T.play())}return k(()=>{if(l){var t;let e=d.current.querySelectorAll('[data-in="true"]'),o=null==(t=n.position)?void 0:t.includes("top"),a=0,r=0;Array.from(e).reverse().forEach((t,e)=>{t.classList.add("Toastify__toast--stacked"),e>0&&(t.dataset.collapsed=`${c}`),t.dataset.pos||(t.dataset.pos=o?"top":"bot");let s=a*(c?.2:1)+(c?0:12*e),n=Math.max(.5,1-(c?r:0));t.style.setProperty("--y",`${o?s:-1*s}px`),t.style.setProperty("--g","12"),t.style.setProperty("--s",`${n}`),a+=t.offsetHeight,r+=.025})}},[c,_,l]),(0,e.useEffect)(()=>{function t(t){let e=d.current;if(j(t)){var o;null==e||null==(o=e.querySelector('[tabIndex="0"]'))||o.focus(),f(!1),T.pause()}"Escape"===t.key&&(document.activeElement===e||null!=e&&e.contains(document.activeElement))&&(f(!0),T.play())}return document.addEventListener("keydown",t),()=>{document.removeEventListener("keydown",t)}},[j]),e.default.createElement("section",{ref:d,className:"Toastify",id:E,onMouseEnter:()=>{l&&(f(!1),T.pause())},onMouseLeave:N,"aria-live":"polite","aria-atomic":"false","aria-relevant":"additions text","aria-label":n["aria-label"]},p((t,a)=>{var s;let n,i=a.length?{...x}:{...x,pointerEvents:"none"};return e.default.createElement("div",{tabIndex:-1,className:(s=t,n=o("Toastify__toast-container",`Toastify__toast-container--${s}`,{"Toastify__toast-container--rtl":w}),"function"==typeof v?v({position:s,rtl:w,defaultClassName:n}):o(n,r(v))),"data-stacked":l,style:i,key:`c-${t}`},a.map(({content:t,props:o})=>e.default.createElement(I,{...o,stacked:l,collapseAll:N,isIn:b(o.toastId,o.containerId),key:`t-${o.key}`},t)))}))}var P=`:root {
  --toastify-color-light: #fff;
  --toastify-color-dark: #121212;
  --toastify-color-info: #3498db;
  --toastify-color-success: #07bc0c;
  --toastify-color-warning: #f1c40f;
  --toastify-color-error: hsl(6, 78%, 57%);
  --toastify-color-transparent: rgba(255, 255, 255, 0.7);

  --toastify-icon-color-info: var(--toastify-color-info);
  --toastify-icon-color-success: var(--toastify-color-success);
  --toastify-icon-color-warning: var(--toastify-color-warning);
  --toastify-icon-color-error: var(--toastify-color-error);

  --toastify-container-width: fit-content;
  --toastify-toast-width: 320px;
  --toastify-toast-offset: 16px;
  --toastify-toast-top: max(var(--toastify-toast-offset), env(safe-area-inset-top));
  --toastify-toast-right: max(var(--toastify-toast-offset), env(safe-area-inset-right));
  --toastify-toast-left: max(var(--toastify-toast-offset), env(safe-area-inset-left));
  --toastify-toast-bottom: max(var(--toastify-toast-offset), env(safe-area-inset-bottom));
  --toastify-toast-background: #fff;
  --toastify-toast-padding: 14px;
  --toastify-toast-min-height: 64px;
  --toastify-toast-max-height: 800px;
  --toastify-toast-bd-radius: 6px;
  --toastify-toast-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
  --toastify-font-family: sans-serif;
  --toastify-z-index: 9999;
  --toastify-text-color-light: #757575;
  --toastify-text-color-dark: #fff;

  /* Used only for colored theme */
  --toastify-text-color-info: #fff;
  --toastify-text-color-success: #fff;
  --toastify-text-color-warning: #fff;
  --toastify-text-color-error: #fff;

  --toastify-spinner-color: #616161;
  --toastify-spinner-color-empty-area: #e0e0e0;
  --toastify-color-progress-light: linear-gradient(to right, #4cd964, #5ac8fa, #007aff, #34aadc, #5856d6, #ff2d55);
  --toastify-color-progress-dark: #bb86fc;
  --toastify-color-progress-info: var(--toastify-color-info);
  --toastify-color-progress-success: var(--toastify-color-success);
  --toastify-color-progress-warning: var(--toastify-color-warning);
  --toastify-color-progress-error: var(--toastify-color-error);
  /* used to control the opacity of the progress trail */
  --toastify-color-progress-bgo: 0.2;
}

.Toastify__toast-container {
  z-index: var(--toastify-z-index);
  -webkit-transform: translate3d(0, 0, var(--toastify-z-index));
  position: fixed;
  width: var(--toastify-container-width);
  box-sizing: border-box;
  color: #fff;
  display: flex;
  flex-direction: column;
}

.Toastify__toast-container--top-left {
  top: var(--toastify-toast-top);
  left: var(--toastify-toast-left);
}
.Toastify__toast-container--top-center {
  top: var(--toastify-toast-top);
  left: 50%;
  transform: translateX(-50%);
  align-items: center;
}
.Toastify__toast-container--top-right {
  top: var(--toastify-toast-top);
  right: var(--toastify-toast-right);
  align-items: end;
}
.Toastify__toast-container--bottom-left {
  bottom: var(--toastify-toast-bottom);
  left: var(--toastify-toast-left);
}
.Toastify__toast-container--bottom-center {
  bottom: var(--toastify-toast-bottom);
  left: 50%;
  transform: translateX(-50%);
  align-items: center;
}
.Toastify__toast-container--bottom-right {
  bottom: var(--toastify-toast-bottom);
  right: var(--toastify-toast-right);
  align-items: end;
}

.Toastify__toast {
  --y: 0px;
  position: relative;
  touch-action: none;
  width: var(--toastify-toast-width);
  min-height: var(--toastify-toast-min-height);
  box-sizing: border-box;
  margin-bottom: 1rem;
  padding: var(--toastify-toast-padding);
  border-radius: var(--toastify-toast-bd-radius);
  box-shadow: var(--toastify-toast-shadow);
  max-height: var(--toastify-toast-max-height);
  font-family: var(--toastify-font-family);
  /* webkit only issue #791 */
  z-index: 0;
  /* inner swag */
  display: flex;
  flex: 1 auto;
  align-items: center;
  word-break: break-word;
}

@media only screen and (max-width: 480px) {
  .Toastify__toast-container {
    width: 100vw;
    left: env(safe-area-inset-left);
    margin: 0;
  }
  .Toastify__toast-container--top-left,
  .Toastify__toast-container--top-center,
  .Toastify__toast-container--top-right {
    top: env(safe-area-inset-top);
    transform: translateX(0);
  }
  .Toastify__toast-container--bottom-left,
  .Toastify__toast-container--bottom-center,
  .Toastify__toast-container--bottom-right {
    bottom: env(safe-area-inset-bottom);
    transform: translateX(0);
  }
  .Toastify__toast-container--rtl {
    right: env(safe-area-inset-right);
    left: initial;
  }
  .Toastify__toast {
    --toastify-toast-width: 100%;
    margin-bottom: 0;
    border-radius: 0;
  }
}

.Toastify__toast-container[data-stacked='true'] {
  width: var(--toastify-toast-width);
}

@media only screen and (max-width: 480px) {
  .Toastify__toast-container[data-stacked='true'] {
    width: 100vw;
  }
}

.Toastify__toast--stacked {
  position: absolute;
  width: 100%;
  transform: translate3d(0, var(--y), 0) scale(var(--s));
  transition: transform 0.3s;
}

.Toastify__toast--stacked[data-collapsed] .Toastify__toast-body,
.Toastify__toast--stacked[data-collapsed] .Toastify__close-button {
  transition: opacity 0.1s;
}

.Toastify__toast--stacked[data-collapsed='false'] {
  overflow: visible;
}

.Toastify__toast--stacked[data-collapsed='true']:not(:last-child) > * {
  opacity: 0;
}

.Toastify__toast--stacked:after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  height: calc(var(--g) * 1px);
  bottom: 100%;
}

.Toastify__toast--stacked[data-pos='top'] {
  top: 0;
}

.Toastify__toast--stacked[data-pos='bot'] {
  bottom: 0;
}

.Toastify__toast--stacked[data-pos='bot'].Toastify__toast--stacked:before {
  transform-origin: top;
}

.Toastify__toast--stacked[data-pos='top'].Toastify__toast--stacked:before {
  transform-origin: bottom;
}

.Toastify__toast--stacked:before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 100%;
  transform: scaleY(3);
  z-index: -1;
}

.Toastify__toast--rtl {
  direction: rtl;
}

.Toastify__toast--close-on-click {
  cursor: pointer;
}

.Toastify__toast-icon {
  margin-inline-end: 10px;
  width: 22px;
  flex-shrink: 0;
  display: flex;
}

.Toastify--animate {
  animation-fill-mode: both;
  animation-duration: 0.5s;
}

.Toastify--animate-icon {
  animation-fill-mode: both;
  animation-duration: 0.3s;
}

.Toastify__toast-theme--dark {
  background: var(--toastify-color-dark);
  color: var(--toastify-text-color-dark);
}

.Toastify__toast-theme--light {
  background: var(--toastify-color-light);
  color: var(--toastify-text-color-light);
}

.Toastify__toast-theme--auto {
  background: var(--toastify-color-light);
  color: var(--toastify-text-color-light);
}

.Toastify__toast-theme--colored.Toastify__toast--default {
  background: var(--toastify-color-light);
  color: var(--toastify-text-color-light);
}

.Toastify__toast-theme--colored.Toastify__toast--info {
  color: var(--toastify-text-color-info);
  background: var(--toastify-color-info);
}

.Toastify__toast-theme--colored.Toastify__toast--success {
  color: var(--toastify-text-color-success);
  background: var(--toastify-color-success);
}

.Toastify__toast-theme--colored.Toastify__toast--warning {
  color: var(--toastify-text-color-warning);
  background: var(--toastify-color-warning);
}

.Toastify__toast-theme--colored.Toastify__toast--error {
  color: var(--toastify-text-color-error);
  background: var(--toastify-color-error);
}

.Toastify__progress-bar-theme--light {
  background: var(--toastify-color-progress-light);
}

.Toastify__progress-bar-theme--dark {
  background: var(--toastify-color-progress-dark);
}

.Toastify__progress-bar-theme--auto {
  background: var(--toastify-color-progress-light);
}

.Toastify__progress-bar--info {
  background: var(--toastify-color-progress-info);
}

.Toastify__progress-bar--success {
  background: var(--toastify-color-progress-success);
}

.Toastify__progress-bar--warning {
  background: var(--toastify-color-progress-warning);
}

.Toastify__progress-bar--error {
  background: var(--toastify-color-progress-error);
}

.Toastify__progress-bar-theme--colored.Toastify__progress-bar--info,
.Toastify__progress-bar-theme--colored.Toastify__progress-bar--success,
.Toastify__progress-bar-theme--colored.Toastify__progress-bar--warning,
.Toastify__progress-bar-theme--colored.Toastify__progress-bar--error {
  background: var(--toastify-color-transparent);
}

.Toastify__close-button {
  color: #fff;
  position: absolute;
  top: 6px;
  right: 6px;
  background: transparent;
  outline: none;
  border: none;
  padding: 0;
  cursor: pointer;
  opacity: 0.7;
  transition: 0.3s ease;
  z-index: 1;
}

.Toastify__toast--rtl .Toastify__close-button {
  left: 6px;
  right: unset;
}

.Toastify__close-button--light {
  color: #000;
  opacity: 0.3;
}

.Toastify__close-button--auto {
  color: #000;
  opacity: 0.3;
}

@media (prefers-color-scheme: dark) {
  .Toastify__toast-theme--auto {
    background: var(--toastify-color-dark);
    color: var(--toastify-text-color-dark);
  }

  .Toastify__progress-bar-theme--auto {
    background: var(--toastify-color-progress-dark);
  }

  .Toastify__close-button--auto {
    color: #fff;
    opacity: 0.7;
  }
}

.Toastify__close-button > svg {
  fill: currentColor;
  height: 16px;
  width: 14px;
}

.Toastify__close-button:hover,
.Toastify__close-button:focus {
  opacity: 1;
}

@keyframes Toastify__trackProgress {
  0% {
    transform: scaleX(1);
  }
  100% {
    transform: scaleX(0);
  }
}

.Toastify__progress-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  opacity: 0.7;
  transform-origin: left;
}

.Toastify__progress-bar--animated {
  animation: Toastify__trackProgress linear 1 forwards;
}

.Toastify__progress-bar--controlled {
  transition: transform 0.2s;
}

.Toastify__progress-bar--rtl {
  right: 0;
  left: initial;
  transform-origin: right;
  border-bottom-left-radius: initial;
}

.Toastify__progress-bar--wrp {
  position: absolute;
  overflow: hidden;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 5px;
  border-bottom-left-radius: var(--toastify-toast-bd-radius);
  border-bottom-right-radius: var(--toastify-toast-bd-radius);
}

.Toastify__progress-bar--wrp[data-hidden='true'] {
  opacity: 0;
}

.Toastify__progress-bar--bg {
  opacity: var(--toastify-color-progress-bgo);
  width: 100%;
  height: 100%;
}

.Toastify__spinner {
  width: 20px;
  height: 20px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: var(--toastify-spinner-color-empty-area);
  border-right-color: var(--toastify-spinner-color);
  animation: Toastify__spin 0.65s linear infinite;
}

@keyframes Toastify__bounceInRight {
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  from {
    opacity: 0;
    transform: translate3d(3000px, 0, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(-25px, 0, 0);
  }
  75% {
    transform: translate3d(10px, 0, 0);
  }
  90% {
    transform: translate3d(-5px, 0, 0);
  }
  to {
    transform: none;
  }
}

@keyframes Toastify__bounceOutRight {
  20% {
    opacity: 1;
    transform: translate3d(-20px, var(--y), 0);
  }
  to {
    opacity: 0;
    transform: translate3d(2000px, var(--y), 0);
  }
}

@keyframes Toastify__bounceInLeft {
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  0% {
    opacity: 0;
    transform: translate3d(-3000px, 0, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(25px, 0, 0);
  }
  75% {
    transform: translate3d(-10px, 0, 0);
  }
  90% {
    transform: translate3d(5px, 0, 0);
  }
  to {
    transform: none;
  }
}

@keyframes Toastify__bounceOutLeft {
  20% {
    opacity: 1;
    transform: translate3d(20px, var(--y), 0);
  }
  to {
    opacity: 0;
    transform: translate3d(-2000px, var(--y), 0);
  }
}

@keyframes Toastify__bounceInUp {
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  from {
    opacity: 0;
    transform: translate3d(0, 3000px, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(0, -20px, 0);
  }
  75% {
    transform: translate3d(0, 10px, 0);
  }
  90% {
    transform: translate3d(0, -5px, 0);
  }
  to {
    transform: translate3d(0, 0, 0);
  }
}

@keyframes Toastify__bounceOutUp {
  20% {
    transform: translate3d(0, calc(var(--y) - 10px), 0);
  }
  40%,
  45% {
    opacity: 1;
    transform: translate3d(0, calc(var(--y) + 20px), 0);
  }
  to {
    opacity: 0;
    transform: translate3d(0, -2000px, 0);
  }
}

@keyframes Toastify__bounceInDown {
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  0% {
    opacity: 0;
    transform: translate3d(0, -3000px, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(0, 25px, 0);
  }
  75% {
    transform: translate3d(0, -10px, 0);
  }
  90% {
    transform: translate3d(0, 5px, 0);
  }
  to {
    transform: none;
  }
}

@keyframes Toastify__bounceOutDown {
  20% {
    transform: translate3d(0, calc(var(--y) - 10px), 0);
  }
  40%,
  45% {
    opacity: 1;
    transform: translate3d(0, calc(var(--y) + 20px), 0);
  }
  to {
    opacity: 0;
    transform: translate3d(0, 2000px, 0);
  }
}

.Toastify__bounce-enter--top-left,
.Toastify__bounce-enter--bottom-left {
  animation-name: Toastify__bounceInLeft;
}

.Toastify__bounce-enter--top-right,
.Toastify__bounce-enter--bottom-right {
  animation-name: Toastify__bounceInRight;
}

.Toastify__bounce-enter--top-center {
  animation-name: Toastify__bounceInDown;
}

.Toastify__bounce-enter--bottom-center {
  animation-name: Toastify__bounceInUp;
}

.Toastify__bounce-exit--top-left,
.Toastify__bounce-exit--bottom-left {
  animation-name: Toastify__bounceOutLeft;
}

.Toastify__bounce-exit--top-right,
.Toastify__bounce-exit--bottom-right {
  animation-name: Toastify__bounceOutRight;
}

.Toastify__bounce-exit--top-center {
  animation-name: Toastify__bounceOutUp;
}

.Toastify__bounce-exit--bottom-center {
  animation-name: Toastify__bounceOutDown;
}

@keyframes Toastify__zoomIn {
  from {
    opacity: 0;
    transform: scale3d(0.3, 0.3, 0.3);
  }
  50% {
    opacity: 1;
  }
}

@keyframes Toastify__zoomOut {
  from {
    opacity: 1;
  }
  50% {
    opacity: 0;
    transform: translate3d(0, var(--y), 0) scale3d(0.3, 0.3, 0.3);
  }
  to {
    opacity: 0;
  }
}

.Toastify__zoom-enter {
  animation-name: Toastify__zoomIn;
}

.Toastify__zoom-exit {
  animation-name: Toastify__zoomOut;
}

@keyframes Toastify__flipIn {
  from {
    transform: perspective(400px) rotate3d(1, 0, 0, 90deg);
    animation-timing-function: ease-in;
    opacity: 0;
  }
  40% {
    transform: perspective(400px) rotate3d(1, 0, 0, -20deg);
    animation-timing-function: ease-in;
  }
  60% {
    transform: perspective(400px) rotate3d(1, 0, 0, 10deg);
    opacity: 1;
  }
  80% {
    transform: perspective(400px) rotate3d(1, 0, 0, -5deg);
  }
  to {
    transform: perspective(400px);
  }
}

@keyframes Toastify__flipOut {
  from {
    transform: translate3d(0, var(--y), 0) perspective(400px);
  }
  30% {
    transform: translate3d(0, var(--y), 0) perspective(400px) rotate3d(1, 0, 0, -20deg);
    opacity: 1;
  }
  to {
    transform: translate3d(0, var(--y), 0) perspective(400px) rotate3d(1, 0, 0, 90deg);
    opacity: 0;
  }
}

.Toastify__flip-enter {
  animation-name: Toastify__flipIn;
}

.Toastify__flip-exit {
  animation-name: Toastify__flipOut;
}

@keyframes Toastify__slideInRight {
  from {
    transform: translate3d(110%, 0, 0);
    visibility: visible;
  }
  to {
    transform: translate3d(0, var(--y), 0);
  }
}

@keyframes Toastify__slideInLeft {
  from {
    transform: translate3d(-110%, 0, 0);
    visibility: visible;
  }
  to {
    transform: translate3d(0, var(--y), 0);
  }
}

@keyframes Toastify__slideInUp {
  from {
    transform: translate3d(0, 110%, 0);
    visibility: visible;
  }
  to {
    transform: translate3d(0, var(--y), 0);
  }
}

@keyframes Toastify__slideInDown {
  from {
    transform: translate3d(0, -110%, 0);
    visibility: visible;
  }
  to {
    transform: translate3d(0, var(--y), 0);
  }
}

@keyframes Toastify__slideOutRight {
  from {
    transform: translate3d(0, var(--y), 0);
  }
  to {
    visibility: hidden;
    transform: translate3d(110%, var(--y), 0);
  }
}

@keyframes Toastify__slideOutLeft {
  from {
    transform: translate3d(0, var(--y), 0);
  }
  to {
    visibility: hidden;
    transform: translate3d(-110%, var(--y), 0);
  }
}

@keyframes Toastify__slideOutDown {
  from {
    transform: translate3d(0, var(--y), 0);
  }
  to {
    visibility: hidden;
    transform: translate3d(0, 500px, 0);
  }
}

@keyframes Toastify__slideOutUp {
  from {
    transform: translate3d(0, var(--y), 0);
  }
  to {
    visibility: hidden;
    transform: translate3d(0, -500px, 0);
  }
}

.Toastify__slide-enter--top-left,
.Toastify__slide-enter--bottom-left {
  animation-name: Toastify__slideInLeft;
}

.Toastify__slide-enter--top-right,
.Toastify__slide-enter--bottom-right {
  animation-name: Toastify__slideInRight;
}

.Toastify__slide-enter--top-center {
  animation-name: Toastify__slideInDown;
}

.Toastify__slide-enter--bottom-center {
  animation-name: Toastify__slideInUp;
}

.Toastify__slide-exit--top-left,
.Toastify__slide-exit--bottom-left {
  animation-name: Toastify__slideOutLeft;
  animation-timing-function: ease-in;
  animation-duration: 0.3s;
}

.Toastify__slide-exit--top-right,
.Toastify__slide-exit--bottom-right {
  animation-name: Toastify__slideOutRight;
  animation-timing-function: ease-in;
  animation-duration: 0.3s;
}

.Toastify__slide-exit--top-center {
  animation-name: Toastify__slideOutUp;
  animation-timing-function: ease-in;
  animation-duration: 0.3s;
}

.Toastify__slide-exit--bottom-center {
  animation-name: Toastify__slideOutDown;
  animation-timing-function: ease-in;
  animation-duration: 0.3s;
}

@keyframes Toastify__spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
`;let O=new Map;t.s(["z",0,function(t){return((t,e,o=!1)=>{k(()=>{if(!t||typeof document>"u")return;let a=document,r=O.get(a);if(r){e&&r.setAttribute("nonce",e);return}let s=a.createElement("style");s.textContent=t,e&&s.setAttribute("nonce",e),o?a.head.appendChild(s):a.head.prepend(s),O.set(a,s)},[e])})(P,t.nonce,t.appendStyleSheet),e.default.createElement(z,t)},"c",0,T],70319);var S=t.i(43476);t.s(["f",0,function({className:t="size-7"}){return(0,S.jsxs)("svg",{viewBox:"0 0 32 32",className:t,"aria-hidden":"true",focusable:"false",children:[(0,S.jsx)("rect",{width:"32",height:"32",rx:"7",fill:"currentColor"}),(0,S.jsx)("circle",{cx:"16",cy:"16",r:"8.6",fill:"var(--destaque-contraste)"}),(0,S.jsx)("path",{d:"M16 7.4c-3.2 2.8 3.2 6.2 0 8.6-3.2 2.4 3.2 5.8 0 8.6",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round"})]})}],16824);var $=t.i(63676);let M={pequeno:"max-w-sm",medio:"max-w-md",grande:"max-w-2xl"};function A({titulo:t,descricao:o,tamanho:a="medio",aoFechar:r,rodape:s,children:n}){let i=(0,e.useRef)(null);return(0,e.useEffect)(()=>{function t(t){"Escape"===t.key&&r()}window.addEventListener("keydown",t);let e=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{window.removeEventListener("keydown",t),document.body.style.overflow=e}},[r]),(0,S.jsxs)("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4",children:[(0,S.jsx)("button",{type:"button","aria-label":"Fechar",tabIndex:-1,className:"absolute inset-0 w-full cursor-default bg-black/45",onClick:r}),(0,S.jsxs)("div",{ref:i,role:"dialog","aria-modal":"true","aria-labelledby":"titulo-modal","aria-describedby":o?"descricao-modal":void 0,className:`cartao relative flex max-h-[85vh] w-full ${M[a]} flex-col`,style:{boxShadow:"var(--sombra-flutuante)"},children:[(0,S.jsxs)("header",{className:"flex items-start justify-between gap-3 border-b border-borda px-4 py-3",children:[(0,S.jsxs)("div",{className:"min-w-0",children:[(0,S.jsx)("h2",{id:"titulo-modal",className:"text-sm font-semibold text-texto",children:t}),o&&(0,S.jsx)("p",{id:"descricao-modal",className:"mt-1 text-sm whitespace-pre-line text-texto-suave",children:o})]}),(0,S.jsx)("button",{type:"button",className:"botao-icone -mt-1 -mr-1 shrink-0","aria-label":"Fechar janela",onClick:r,children:(0,S.jsx)($.X,{className:"size-4","aria-hidden":"true"})})]}),n&&(0,S.jsx)("div",{className:"min-h-0 flex-1 overflow-y-auto px-4 py-3",children:n}),s&&(0,S.jsx)("footer",{className:"flex justify-end gap-2 border-t border-borda px-4 py-3",children:s})]})]})}t.s(["f",0,A],77196);let R=(0,e.createContext)(null);t.s(["h",0,function({children:t}){let[o,a]=(0,e.useState)(null),r=(0,e.useCallback)(t=>new Promise(e=>a({...t,resolver:e})),[]),s=(0,e.useCallback)(t=>{a(e=>(e?.resolver(t),null))},[]);return(0,S.jsxs)(R.Provider,{value:r,children:[t,o&&(0,S.jsx)(A,{titulo:o.titulo,descricao:o.mensagem,tamanho:"pequeno",aoFechar:()=>s(!1),rodape:(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("button",{type:"button",className:"botao-secundario",autoFocus:!0,onClick:()=>s(!1),children:"Cancelar"}),(0,S.jsx)("button",{type:"button",className:o.perigoso?"botao-destrutivo":"botao-primario",onClick:()=>s(!0),children:o.textoConfirmar??"Confirmar"})]})})]})},"B",0,function(){let t=(0,e.useContext)(R);if(!t)throw Error("useConfirmacao precisa estar dentro de ProvedorConfirmacao.");return t}],11875);var B=t.i(56420);let D={name:"moon",size:24,node:[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]]};D.node;let U=(0,B.f)(D),F={name:"sun",size:24,node:[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]};F.node;let q=(0,B.f)(F),W="dashboard-tema",X=[{valor:"claro",rotulo:"Claro",Icone:q},{valor:"escuro",rotulo:"Escuro",Icone:U}],K=(0,e.createContext)(null);function H(){let t=(0,e.useContext)(K);if(!t)throw Error("useTema precisa estar dentro de ProvedorTema.");return t}t.s(["m",0,function({children:t}){let[o,a]=(0,e.useState)("claro");(0,e.useEffect)(()=>{try{let t=localStorage.getItem(W);("claro"===t||"escuro"===t)&&a(t)}catch{}},[]),(0,e.useEffect)(()=>{document.documentElement.dataset.theme=o},[o]);let r=(0,e.useCallback)(t=>{a(t);try{localStorage.setItem(W,t)}catch{}},[]),s=(0,e.useMemo)(()=>({temaEfetivo:o,definirTema:r}),[o,r]);return(0,S.jsx)(K.Provider,{value:s,children:t})},"f",0,function(){let{temaEfetivo:t,definirTema:e}=H();return(0,S.jsx)("div",{role:"group","aria-label":"Tema da interface",className:"flex gap-1",children:X.map(({valor:o,rotulo:a,Icone:r})=>{let s=t===o;return(0,S.jsxs)("button",{type:"button","aria-pressed":s,"aria-label":`Tema ${a.toLowerCase()}`,onClick:()=>e(o),className:`flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-md border px-2 py-1.5 text-xs font-medium transition-colors ${s?"border-destaque bg-destaque-suave text-texto":"border-borda text-texto-fraco hover:bg-superficie-2 hover:text-texto"}`,children:[(0,S.jsx)(r,{className:"size-3.5","aria-hidden":"true"}),a]},o)})})},"b",0,H],504)}]);