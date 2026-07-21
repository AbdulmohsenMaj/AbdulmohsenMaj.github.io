var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,a)=>(a=n==null?{}:e(i(n)),s(r||!n||!n.__esModule?t(a,`default`,{value:n,enumerable:!0}):a,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.iterator;function m(e){return typeof e!=`object`||!e?null:(e=p&&e[p]||e[`@@iterator`],typeof e==`function`?e:null)}var h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var S=Array.isArray;function C(){}var w={H:null,A:null,T:null,S:null},ee=Object.prototype.hasOwnProperty;function T(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function te(e,t){return T(e.type,t,e.props)}function E(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function ne(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var re=/\/+/g;function D(e,t){return typeof e==`object`&&e&&e.key!=null?ne(``+e.key):t.toString(36)}function O(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(C,C):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function k(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,k(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+D(e,0):a,S(o)?(i=``,c!=null&&(i=c.replace(re,`$&/`)+`/`),k(o,r,i,``,function(e){return e})):o!=null&&(E(o)&&(o=te(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(re,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(S(e))for(var u=0;u<e.length;u++)a=e[u],s=l+D(a,u),c+=k(a,r,i,s,o);else if(u=m(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+D(a,u++),c+=k(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return k(O(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ie(e,t,n){if(e==null)return e;var r=[],i=0;return k(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function A(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var j=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},M={map:ie,forEach:function(e,t,n){ie(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ie(e,function(){t++}),t},toArray:function(e){return ie(e,function(e){return e})||[]},only:function(e){if(!E(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=M,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return w.H.useMemoCache(e)}},e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!ee.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return T(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)ee.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return T(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=E,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:A}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=w.T,n={};w.T=n;try{var r=e(),i=w.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(C,j)}catch(e){j(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),w.T=t}},e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},e.use=function(e){return w.H.use(e)},e.useActionState=function(e,t,n){return w.H.useActionState(e,t,n)},e.useCallback=function(e,t){return w.H.useCallback(e,t)},e.useContext=function(e){return w.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return w.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return w.H.useEffect(e,t)},e.useEffectEvent=function(e){return w.H.useEffectEvent(e)},e.useId=function(){return w.H.useId()},e.useImperativeHandle=function(e,t,n){return w.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return w.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return w.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return w.H.useMemo(e,t)},e.useOptimistic=function(e,t){return w.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return w.H.useReducer(e,t,n)},e.useRef=function(e){return w.H.useRef(e)},e.useState=function(e){return w.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return w.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return w.H.useTransition()},e.version=`19.2.6`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m)if(n(c)!==null)m=!0,S||(S=!0,E());else{var t=n(l);t!==null&&D(x,t.startTime-e)}}var S=!1,C=-1,w=5,ee=-1;function T(){return g?!0:!(e.unstable_now()-ee<w)}function te(){if(g=!1,S){var t=e.unstable_now();ee=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&T());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&D(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?E():S=!1}}}var E;if(typeof y==`function`)E=function(){y(te)};else if(typeof MessageChannel<`u`){var ne=new MessageChannel,re=ne.port2;ne.port1.onmessage=te,E=function(){re.postMessage(null)}}else E=function(){_(te,0)};function D(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,D(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,E()))),r},e.unstable_shouldYield=T,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`);function o(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}var s=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function c(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return o(e,t,null,r)},e.flushSync=function(e){var t=s.T,n=i.p;try{if(s.T=null,i.p=2,e)return e()}finally{s.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`)if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=c(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??i.d.M(e)},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e/½µïÛh‘éì¶»§q«^v‹MJKOYŠÍŒË]OØËNMŽ˜Ê‹ŒÎÙKœÝ›ÚÙTÝ[OT‹™[KKœÝ›ÚÙT™XÝ
K
KK™š[Ý[OT‹™Ü™Y[‹K™š[™XÝ

Ì‹JÌ‹
M
J“[X™\Š–ÌWJKÌL
KŠK	Û–ÌW_IX
ØËM‹ŠÍŒK‹˜[X™\‹ÛÛœÛÛ\Ø
_JKŠKPÕU‘HÓÓÒRSŽˆ’QÓPHÈ‘PPÕÈTTÐÔ’TÈ‘V’”ÈÈÒUÈ“ÕÕTS‘Ø™JÊOÍÍÎŒÍM
KOÎŒL‹™Ü™Y[‹ÛÛœÛÛ\Ø
NÛ]YÊ˜ÛÛXÝ
NÓ™JK
ÍÓÓ•PÕÙ][ˆÝXÚ‘TÔÓ”ÑNˆKLˆVTØ
NÛ]ÏQ
ÊOÌŒÌŒNL
KO]OÙ
‹K]OÝY
ŒŽ“X]›Z[ŠPKY
KO]OÓÊÍÌ“ÎÞŠK‘UÈÔÔ•S’UQTØÊÎK‹™[KÛÛœÛÛ\Ø
KŠK]™HH›Ú™XÝÊÍ‹OÍŽŒ‹‹œ[KÌ\šX[
KŠK›ÛKÜˆYXOØÊÊOÌLMŽŒLÍŠKOÍŽŒ‹‹œ[KÌ\šX[
KYJK\ÙHH›Ü›HÈÙ][ˆÝXÚˆ™\XÙHHXÙZÛ\ˆ[XZ[Ú][Ý\ˆ™X[Y™\ÜÈÚ[ˆHÜ›Û[È\È™XYK˜ÊÊOÌNLŒŒÍJKOÝY
ŒŽ
‹ŒÎŒ‹MÍÎMÙ
NÛ]^J[XZ[[Ý\ˆ˜[YX
NÞŠKSÕPVSTKÓÓH8¡¥Ø‹ÊÊOÌÌŒÍL
KLKÔ‹˜[X™\Ž”‹™Ü™Y[‹ÌÛÛœÛÛ\Ø
K‰‰šÙJK‹ÊÊOÌÌŒŒÍÌ
KŠÌM
ÝŠ‹ÊÊOÌÌŒŒÍÌ
K‹˜[X™\‹ŠKËœ\Ú
ÛX™[˜[XZ[[Ý\ˆ˜[YX™‹N“ÊÊOÌŽŽŒÌÍŠKÚYŒMÌZYÚŒÍ‹™YŽ˜XZ[Îž[ÝP^[\K˜ÛÛXJKKœÝ›ÚÙTÝ[OT‹›[™KK™š[Ý[OT‹œ[™[K™š[™XÝ
KK‹Ì
KKœÝ›ÚÙT™XÝ
KK‹Ì
NÛ]YOPJÌŽÙOZ‹MM‹ÙO^Þ˜YKN“JÍÚY›ÙKZYÚMK^Þ˜YKN“JÌLŽÚY›ÙKZYÚMK^Þ˜YKN“JÌŒL‹ÚY›ÙKZYÚŽLŸKO^Þ˜YKN“JÌÍÚY›ÙKZYÚKÙOJ‹‹KJOOžÞŠKKžKžKLMËOÔ‹™Ü™Y[Ž”‹™[KÛÛœÛÛ\Ø
KŠKŸ‹KžKžJÌLKL‹Ô‹˜œšYÚ˜ÍXÎÍY˜\šX[
KÙJKKžKžJÚKšZYÚKž
ÚKÚYKžJÚKšZYÚOÔ‹˜œšYÚ”‹›[™KOÌŽŒJ_NØÙJSQXK›˜[YK[\ˆ[Ý\ˆ˜[YXÙKOOOX˜[YX
KÙJSPRSK™[XZ[˜[YP[XZ[˜ÛÛXOOOX[XZ[
KÙJQTÔÐQÑXK›Y\ÜØYÙK\H[Ý\ˆY\ÜØYÙK‹‹˜‹OOOXY\ÜØYÙX
KKœØ]™J
KKœÚYÝÐÛÛÜT‹™Ü™Y[‹KœÚYÝÐ›\^JÙ[™Y\ÜØYÙHžH[XZ[
OÌLŠÝŠŒNŒK™š[Ý[O^JÙ[™Y\ÜØYÙHžH[XZ[
OÔ‹˜œšYÚ”‹™Ü™Y[‹K™š[™XÝ
KžKžKKÚYKšZYÚ
KŠKÑS‘QTÔÐQÑXKž
ÌM‹KžJÌMËK‹˜›XÚËÌÛÛœÛÛ\Ø
KŠK8¡¥ØKž
ÒKÚYLKžJÌM‹LK‹˜›XÚËÌ\šX[
KKœ™\ÝÜ™J
KÉ‰žŠKSPRSTPÐUSÓˆÔS‘Q˜YKJÍ‹‹˜[X™\‹ÛÛœÛÛ\Ø
NÛ]OYÊ™›ÛÝ\ŠNÚÙJKKYJKŠKTÒQÓ‘Q
È•RSSˆ’VPQJÍ‹™[KÛÛœÛÛ\Ø
KŠK0ªHŒˆSÕTˆSQHÈSÖTÕSTÈÔTUSÓS
‹ËJÍ‹™[KÛÛœÛÛ\Ø
KŠKPÒÈÈÔ8¡¤XJÍJ˜XÚÈÈÜ
OÔ‹˜œšYÚ”‹™[KJ˜XÚÈÈÜ
OÍÌÛÛœÛÛ\Ø
KËœ\Ú
ÛX™[˜˜XÚÈÈÜœLL‹N›JÍÚYŒLL‹ZYÚŒÎ\™Ù]ŒJKK™š[Ý[OX™Ø˜J‹LKŽNJXK™š[™XÝ
JKÙJK
‹MKKLKY
‹MKKLK‹™Ü™Y[‹ŠNÛ]]OÌŒÎŒÌNÚYŠKœÝ›ÚÙTÝ[OT‹™Ü™Y[‹KœÝ›ÚÙT™XÝ
ÎÎ
KŠKS˜
Î
ÎKMË‹™Ü™Y[‹Ì\šX[
KŠKSÕTˆSQX
ÍL‹
Ì‹LË‹˜œšYÚÌ\šX[
KŠKT”ÓÓSÑP‘ÓT“RSSÈ‹Œ˜
ÍL‹
ÌK‹™Ü™Y[‹ÛÛœÛÛ\Ø
K]J^Û]]
‹ÖÖØÌWHÓÔ’ØÛÜš×KØÌ—HP“ÕU˜X›Ý]KØÌ×HÒÒSØœÚÚ[×KØÍHÓÓ•PÕ˜ÛÛXÝWK™›Ü‘XXÚ

ŠOOžÛ]O[ŠÜŠŒLO]ÌKœ™\XÙJ××WËË
KÏ^JJNÞŠKÌKK
ÌLËLKÏÔ‹˜œšYÚ”‹™Ü™Y[‹ÏÍÌÛÛœÛÛ\Ø
KÉ‰ŠK™š[Ý[OT‹˜œšYÚK™š[™XÝ
K
ÌÍŠÝŠŽŠJKËœ\Ú
ÛX™[˜KšKLLN“NÚYŽL‹ZYÚMK\™Ù]ÌW_J_JKK˜™YÚ[”]

KK˜\˜ÊYLM‹
ÌNX]”JŒŠKK™š[Ý[OT‹™Ü™Y[‹K™š[

KŠKURSP“H“ÔˆÓÔ’ØYLL
ÌLËK‹™[KÛÛœÛÛ\Ø
_\™]\›žÙ›Ü›NžÝš\ÚX›N“JÍÌŒ	‰“O‹˜[YNœÙK[XZ[”Y\ÜØYÙN‘‹ÝX›Z]’_K›Û™\Î—Ë^[Ý]š˜Y\ŽžË‹‹Ëš\ÚX›NËžJÝËœÚ^™OŒ	‰ËžOŸ__Y[˜Ý[ÛˆYJKHL
^ÙI‰ŠKœÝ[K™\Ü^O[Ø›ØÚØ˜›Û™XKœÝ[K›YX	Ýž\KœÝ[KÜX	Ýž_\KœÝ[KÚYX	ÝÚY\KœÝ[KšZYÚX	ÝšZYÚ\
_Y[˜Ý[ÛˆJK‹Š^Û]OJKJOOžÛ]OYKÝ
Œ‹LKÏLKZKÛŠŒ‹ÏSX]›X^
KL‹ÌÊœŠKÏXKÜË[ËÜÎÙ›ÜŠ]OLÙOÙJÏLJ^Û]OLJÜŠŠÊŠŒŠÛ
ŠŒŠNØÏXKÊÊ™JK[ËÊÊ™J_\™]\›žÞŠÊ‹JËJJNŠKJ
‹JËJJJ›Ÿ_KOVÚJKžKžJKJKž
ÙKÚYKžJKJKžKžJÙKšZYÚ
KJKž
ÙKÚYKžJÙKšZYÚ
WKÏSX]›Z[Š‹‹˜K›X\
OO™Kž
JKÏSX]›X^
‹‹˜K›X\
OO™Kž
JKÏSX]›Z[Š‹‹˜K›X\
OO™KžJJKSX]›X^
‹‹˜K›X\
OO™KžJJNÜ™]\›žÞ›ËMN˜ËMÚYœË[ÊÎZYÚ›XÊÎ_Y[˜Ý[Ûˆ™JÛÛ‘\ØX›PÜ™_J^Û]JË\ÙT™YŠJ[
KJË\ÙT™YŠJ[
KJË\ÙT™YŠJ[
KOJË\ÙT™YŠJ[
KOJË\ÙT™YŠJ[
KÏJË\ÙT™YŠJ[
KÏJË\ÙT™YŠJ[
KÏJË\ÙT™YŠJ[
KJË\ÙT™YŠJ[
KOJË\ÙT™YŠJ[
KJË\ÙT™YŠJ[
KJË\ÙT™YŠJÛ˜[YN˜[XZ[˜Y\ÜØYÙN˜JKJË\ÙT™YŠJ[
KOJË\ÙT™YŠJLJKJË\ÙT™YŠJÛÛ[X[™ÎˆÓÔ’ËP“ÕUÒÒSËÓÓ•PÕÕUTËÓPT˜
KÏJË\ÙT™YŠJ[
KJË\ÙT™YŠJÙJKOJË\ÙT™YŠJ[
KØ‹OJË\ÙTÝ]JJLJKÔË×OJË\ÙTÝ]JJ
KÝËOJË\ÙTÝ]JJÛ˜[YN˜[XZ[˜Y\ÜØYÙN˜JKÝKWOJË\ÙTÝ]JJ[
KÛ™K™WOJË\ÙTÝ]JJLJKÚËYWOJË\ÙTÝ]JJ
KÐK—OJË\ÙTÝ]JJÛÛ[X[™ÎˆÓÔ’ËP“ÕUÒÒSËÓÓ•PÕÕUTËÓPT˜
KÓK—OJË\ÙTÝ]JJÙJKØYKÙWOJË\ÙTÝ]JJ
KÜÙKOJË\ÙTÝ]JJLJNÊË\ÙQY™™XÝ
J

OOžÝ‹˜Ý\œ™[SKK˜Ý\œ™[ËŠJ_KÓWJK
Ë\ÙQY™™XÝ
J

OOžÙ‹˜Ý\œ™[]Ë˜Ý\œ™[]KK˜Ý\œ™[[™K˜Ý\œ™[PK˜Ý\œ™[ËŠ
_KÝËK™KËWJK
Ë\ÙQY™™XÝ
J

OOžÛ]O]˜Ý\œ™[Ï[‹˜Ý\œ™[ÚYŠY_\Ê\™]\›ŽÛ]ÏYK\ËÏHLKÏJ
OOžßNØ\Þ[˜È[˜Ý[Ûˆ

^Ýž^Û]OX]ØZ]ÙJ

OOš[\Ü
‹Ý™YK›[Ù[KV“‘V‹šœØ
K×JNÚYŠÊ\™]\›ŽÛ][™]ÈK•ÙX‘Ó™[™\™\ŠØØ[˜\Î˜‹[X[X\ÎˆL[NˆLKÝÙ\”™Y™\™[˜ÙN˜YÚ\\™›Ü›X[˜ÙXJNÝ›Ý]]ÛÛÜ”ÜXÙOYK”Ô‘ÐÛÛÜ”ÜXÙNÛ][™]ÈK”ØÙ[™KÏ[™]ÈK“ÜÙÜ˜\XÐØ[Y\˜JLKKKLKJKÏYØÝ[Y[˜Ü™X]Q[[Y[
Ø[˜\Ø
KPË™Ù]ÛÛ^
™Ø[NˆL_JNÚYŠU
]›ÝÈ\œ›ÜŠØ[˜\È‘\È[˜]˜Z[X›X
NÛ]O[™]ÈKØ[˜\Õ^\™JÊNÝK˜ÛÛÜ”ÜXÙOYK”Ô‘ÐÛÛÜ”ÜXÙKK›Z[‘š[\YK“[™X\‘š[\‹K›XYÑš[\YK“[™X\‘š[\‹K™Ù[™\˜]SZ\X\ÏHLNÛ]O^ÝU^\™NžÝ˜[YN_KT™\ÛÛ][ÛŽžÝ˜[YN›™]ÈK•™XÝÜŒŠKJ_KU[YNžÝ˜[YNŒKPÝ\˜]\™NžÝ˜[YN‹˜Ý\œ™[˜Ý\˜]\™_KTØØ[›[™\ÎžÝ˜[YN‹˜Ý\œ™[œØØ[›[™\ßKS›Ú\ÙNžÝ˜[YN‹˜Ý\œ™[››Ú\Ù_KUšYÛ™]NžÝ˜[YN‹˜Ý\œ™[šYÛ™]_KT™Ø”ÚYžÝ˜[YN‹˜Ý\œ™[œ™Ø”ÚYKQÛÝÎžÝ˜[YN‹˜Ý\œ™[™ÛÝßKT˜Y\Ù[\ŽžÝ˜[YN›™]ÈK•™XÝÜŒŠKJ_KT˜Y\”Ú^™NžÝ˜[YN›™]ÈK•™XÝÜŒŠŒKŒJ_KT˜Y\XÝ]™NžÝ˜[YNŒ_K™O[™]ÈK”ÚY\“X]\šX[
Ý™\^ÚY\Ž‘YKœ˜YÛY[ÚY\Ž‘K[šY›Ü›\Î‘K\\ÝˆLK\Üš]NˆL_JK™O[™]ÈK”[™QÙ[ÛY]žJ‹ŠK[™]ÈK“Y\Ú
™K™JNÛ‹˜Y

NÛ]ÏLKÏLKYOLOLOLLKYOLÙOLL[[OLÙO]‹˜Ý\œ™[˜Ý\˜]\™NÞK˜Ý\œ™[YOOžØÙOYK˜Ý\˜]\™KKPÝ\˜]\™K˜[YOYK˜Ý\˜]\™KKTØØ[›[™\Ë˜[YOYKœØØ[›[™\ËKS›Ú\ÙK˜[YOYK››Ú\ÙKKUšYÛ™]K˜[YOYKšYÛ™]KKT™Ø”ÚY˜[YOYKœ™Ø”ÚYKQÛÝË˜[YOYK™ÛÝË‰‰›JŠ_NÛ]OYOOžÒYJ‹˜Ý\œ™[JK™›Ü›K›˜[YKËËÙJKK™›Ü›Kš\ÚX›JKYJK˜Ý\œ™[JK™›Ü›K™[XZ[ËËÙJKK™›Ü›Kš\ÚX›JKYJK˜Ý\œ™[JK™›Ü›K›Y\ÜØYÙKËËÙJKK™›Ü›Kš\ÚX›JKYJË˜Ý\œ™[JK™›Ü›KœÝX›Z]ËËÙJKK™›Ü›Kš\ÚX›JNÛ]XË˜Ý\œ™[ÚYŠ
^Ù›ÜŠÝ˜Ú[™[‹›[™ÝKž›Û™\Ë›[™ÝÊ^Û]OYØÝ[Y[˜Ü™X]Q[[Y[
]Û˜
NÙK\OX]Û˜K˜Û\ÜÓ˜[YOXØ[˜\ËXXÝ[Û˜˜\[™Ú[
J_P\œ˜^K™œ›ÛJ˜Ú[™[ŠK™›Ü‘XXÚ

ŠOOžÛ]]OYKž›Û™\ÖÛ—NÚYŠZJ^Ü‹œÝ[K™\Ü^OX›Û™XÜ™]\›Ÿ\‹œÙ]]šX]J\šXK[X™[K›X™[
K‹]OZK›X™[YJ‹JKËËÙJKL
NÛ]OJ
OOžÙË˜Ý\œ™[ZK›X™[

_KÏJ
OOžÙË˜Ý\œ™[OOZK›X™[	‰ŠË˜Ý\œ™[[[
K

_NÜ‹›Û›[Ý\ÙY[\XK‹›Û›[Ý\Ù[X]™O[Ë‹›Û™›ØÝ\ÏXK‹›Û˜›\[Ë‹›Û˜ÛXÚÏJ
OOžÚK\™Ù]OO]›ÚY	‰™JK\™Ù]
KKš™Y‰‰ŠÚ[™ÝË›ØØ][Û‹š™YZKš™YŠKK›Y\ÜØYÙI‰šŠK›Y\ÜØYÙJ__J__KJO\\™›Ü›X[˜ÙK››ÝÊ
JOOžÛ]SX]œ›Ý[™
YJ“ŠKÓŽÕœÙ]˜[œÙ›Ü›JKK
K˜ÛX\”™XÝ
ËÚYËšZYÚ
KœÙ]˜[œÙ›Ü›J‹‹
KQ™JËË‹˜Ý\œ™[˜Ý\œ™[K˜Ý\œ™[˜Ý\œ™[Ë˜Ý\œ™[JKOSX]›X^
‹›^[Ý]Ý[ZÊÊÏÍŒÎŽN
JKOSX]›Z[ŠKJKK›™YYÕ\]OHLKT˜Y\Ù[\‹˜[YKœÙ]

‹œ˜Y\‹ž
Ñ‹œ˜Y\‹œÚ^™KÌŠKÓËKJ‹œ˜Y\‹žJÑ‹œ˜Y\‹œÚ^™KÌŠKÚÊKKT˜Y\”Ú^™K˜[YKœÙ]
‹œ˜Y\‹œÚ^™KÓË‹œ˜Y\‹œÚ^™KÚÊKKT˜Y\XÝ]™K˜[YOJÈHQ‹œ˜Y\‹š\ÚX›KJŠ_KYOJ
OOžÛ]WË™Ù]›Ý[™[™ÐÛY[™XÝ

NÓÏSX]›X^
KX]œ›Ý[™
‹ÚY
JKÏSX]›X^
KX]œ›Ý[™
‹šZYÚ
JNÛ]SÏÍŒOSX]›Z[ŠÚ[™ÝË™]šXÙT^[˜][ßKÌNŒKŒÍJNÓSX]›Z[ŠÚ[™ÝË™]šXÙT^[˜][ßKÌKŒMNŒKJKœÙ]^[˜][ÊJKœÙ]Ú^™JËËLJKËÚYSX]›X^
KX]œ›Ý[™
Ê“ŠJKËšZYÚSX]›X^
KX]œ›Ý[™
Ê“ŠJNÛ]O]™Ù]˜]Ú[™ÐY™™\”Ú^™J™]ÈK•™XÝÜŒŠNÑKT™\ÛÛ][Û‹˜[YK˜ÛÜJJKK˜Ý\œ™[ËŠ‹˜Ý\œ™[
K

_KOYOOžÐOSX]›X^
X]›Z[ŠKJJ_NÝK˜Ý\œ™[YK˜Ý\œ™[YOO™JJÙJK˜Ý\œ™[SÛ]™OYOOžÙKœ™]™[Y˜][

KYJK™[VJKJJÙK™[VJŒKŒMJ_KOYOOžÒOYKÝXÚ\ÖÌOË˜ÛY[OÏÌKYOYOOžÛ]YKÝXÚ\ÖÌOË˜ÛY[OÏÒNÙJJÊK]
JŒKŒÍJKO]Kœ™]™[Y˜][

_KOJ
OOžØ‹™›ØÝ\Ê
_KÙOYOOžÚYŠØS”UVT‘PXKš[˜ÛY\ÊK\™Ù]YÓ˜[YJ_QŠ\™]\›ŽÛ]^ÌN‘‹›^[Ý]ÛÜšËŽ‘‹›^[Ý]˜X›Ý]Î‘‹›^[Ý]œÚÚ[Ë‘‹›^[Ý]˜ÛÛXÝNÝÙKšÙ^WHOO]›ÚY	‰™JÙKšÙ^WJKKšÙ^OOOX\œ›ÝÑÝÛ˜	‰™JJÌLŒ
KKšÙ^OOOX\œ›ÝÕ\	‰™JKLLŒ
KKšÙ^OOOXYÙQÝÛ˜	‰™JJÚÊ‹ŽŠKKšÙ^OOOXYÙU\	‰™JKZÊ‹ŽŠKKšÙ^OOOXÛYX	‰™J
KKšÙ^OOOX[™	‰™JJ_N×Ë˜Y]™[\Ý[™\ŠÚY[™KÜ\ÜÚ]™NˆL_JKË˜Y]™[\Ý[™\ŠÝXÚÝ\KÜ\ÜÚ]™NˆLJKË˜Y]™[\Ý[™\ŠÝXÚ[Ý™XYKÜ\ÜÚ]™NˆL_JK‹˜Y]™[\Ý[™\ŠÚ[\™ÝÛ˜JKÚ[™ÝË˜Y]™[\Ý[™\ŠÙ^YÝÛ˜ÙJNÛ]ÙO[™]È™\Ú^™SØœÙ\™\ŠYJN×ÙK›ØœÙ\™JÊKYJ
NÛ]™OYOOžÚYŠÊ\™]\›ŽÛ]PKZYNÓX]˜XœÊŠO‹ŒLÊYJÏ\Š‹ŒM‹ÙJYKÓX]›X^
KJJK
JJNšYOOOPOÙË˜Ý\œ™[	‰™KTML	‰Š
JKYJNŠYOPKÙJYKÓX]›X^
KJJK
JJKK\ÙOLÌÉ‰ŠKU[YK˜[YOYKÌYLËœ™[™\Š‹ÊKÙOYJKYO]Ú[™ÝËœ™\]Y\Ý[š[X][Û‘œ˜[YJ™J_NØYO]Ú[™ÝËœ™\]Y\Ý[š[X][Û‘œ˜[YJ™JK‹™›ØÝ\Ê
K
L
KÏJ
OOžÝÚ[™ÝË˜Ø[˜Ù[[š[X][Û‘œ˜[YJYJKÙK™\ØÛÛ›™XÝ

KËœ™[[Ý™Q]™[\Ý[™\ŠÚY[™JKËœ™[[Ý™Q]™[\Ý[™\ŠÝXÚÝ\JKËœ™[[Ý™Q]™[\Ý[™\ŠÝXÚ[Ý™XYJK‹œ™[[Ý™Q]™[\Ý[™\ŠÚ[\™ÝÛ˜JKÚ[™ÝËœ™[[Ý™Q]™[\Ý[™\ŠÙ^YÝÛ˜ÙJKK˜Ý\œ™[[[˜Ý\œ™[[[˜Ý\œ™[[[™K™\ÜÜÙJ
K™K™\ÜÜÙJ
KK™\ÜÜÙJ
K™\ÜÜÙJ
__XØ]Ú
J^ÐÊH[œÝ[˜Ù[Ùˆ\œ›ÜÙK›Y\ÜØYÙN˜ÙX‘Ó[š]X[^˜][Ûˆ˜Z[Y
__\™]\›ˆ

K

OOžÔÏHLK˜Ý\œ™[[[Ê
__K×JNÛ]JK
OO•
OŠË‹‹›‹ÙWNJJNÜ™]\›ŠšœÞÊJXZ[˜ØÛ\ÜÓ˜[YN˜ÙX™Û\Ü›Û[ØÚ[™[Ž–ÊšœÞÊJ]˜ØÛ\ÜÓ˜[YN˜ÙX™Û\ØÜ™Y[˜™YŽÚ[™[Ž–ÊšœÞ
JØ[˜\ØÜ™YŽ›‹Û\ÜÓ˜[YN˜ÙX™ÛXØ[˜\ØX’[™^Œ˜\šXK[X™[Ž˜[\˜XÝ]™HÙX‘Ó\œÛÛ˜[Ü›Û[ËˆØÜ›ÛÈœ›ÝÜÙH›Ú™XÝËYXØ][Û‹ÚÚ[Ë[™ÛÛXÝ˜JK
šœÞ
J]˜ØÛ\ÜÓ˜[YN˜ÙX™Û[ØY[™ÉØØ™XYX˜X˜\šXK[]™HŽ˜Û]XÚ[™[Ž”ÏØÑP‘ÓT”“ÔˆÈ	ÔßX˜S’UPSV’S‘ÈÕT•‘QÑP‘ÓTÔVK‹‹˜JK
šœÞ
J]˜Ü™YŽ˜ËÛ\ÜÓ˜[YN˜Ø[˜\ËXXÝ[ÛœØ˜\šXK[X™[Ž˜Ü›Û[ÈXÝ[ÛœØJK
šœÞ
J]˜ØÛ\ÜÓ˜[YN˜[\˜XÝ[Û‹[^Y\˜Ú[™[ŽŠšœÞÊJ›Ü›XÛÛ”ÝX›Z]™OOžÙKœ™]™[Y˜][

NÛ]Y[˜ÛÙUT’PÛÛ\Û™[
Ü›Û[ÈÛÛXÝœ›ÛH	ÝË›˜[Y_X
KY[˜ÛÙUT’PÛÛ\Û™[
	ÝË›Y\ÜØYÙ_W—”™\HÎˆ	ÝË™[XZ[X
NÝÚ[™ÝË›ØØ][Û‹š™YXXZ[Îž[ÝP^[\K˜ÛÛOÜÝXš™XÝIÝI˜›ÙOIÛŸX™JL
_K˜\šXK[X™[Ž˜ÛÛXÝ›Ü›XÚ[™[Ž–ÊšœÞ
JX™[ØÛ\ÜÓ˜[YN˜Ü‹[Û›X[›ÜŽ˜ÙX™Û[˜[YXÚ[™[Ž˜˜[YXJK
šœÞ
J[œ]Ü™YŽœ‹Y˜ÙX™Û[˜[YX™\]Z\™YˆL˜[YNË›˜[YKÛÚ[™ÙN™OO‘Š˜[YXK\™Ù]˜[YJKÛ‘›ØÝ\ÎŠ
OO‘J˜[YX
KÛ›\ŽŠ
OO‘J[
_JK
šœÞ
JX™[ØÛ\ÜÓ˜[YN˜Ü‹[Û›X[›ÜŽ˜ÙX™ÛY[XZ[Ú[™[Ž˜[XZ[JK
šœÞ
J[œ]Ü™YŽšKY˜ÙX™ÛY[XZ[\N˜[XZ[™\]Z\™YˆL˜[YNË™[XZ[ÛÚ[™ÙN™OO‘Š[XZ[K\™Ù]˜[YJKÛ‘›ØÝ\ÎŠ
OO‘J[XZ[
KÛ›\ŽŠ
OO‘J[
_JK
šœÞ
JX™[ØÛ\ÜÓ˜[YN˜Ü‹[Û›X[›ÜŽ˜ÙX™Û[Y\ÜØYÙXÚ[™[Ž˜Y\ÜØYÙXJK
šœÞ
J^\™XXÜ™YŽ˜KY˜ÙX™Û[Y\ÜØYÙX™\]Z\™YˆL˜[YNË›Y\ÜØYÙKÛÚ[™ÙN™OO‘ŠY\ÜØYÙXK\™Ù]˜[YJKÛ‘›ØÝ\ÎŠ
OO‘JY\ÜØYÙX
KÛ›\ŽŠ
OO‘J[
_JK
šœÞ
J]Û˜Ü™YŽ›Ë\N˜ÝX›Z]˜\šXK[X™[Ž˜Ù[™Y\ÜØYÙHžH[XZ[Û“[Ý\ÙQ[\ŽŠ
OOžÙË˜Ý\œ™[XÙ[™Y\ÜØYÙHžH[XZ[˜Ý\œ™[ËŠ
_KÛ“[Ý\ÙSX]™NŠ
OOžÙË˜Ý\œ™[[[˜Ý\œ™[ËŠ
_KÛ‘›ØÝ\ÎŠ
OOžÙË˜Ý\œ™[XÙ[™Y\ÜØYÙHžH[XZ[˜Ý\œ™[ËŠ
_KÛ›\ŽŠ
OOžÙË˜Ý\œ™[[[˜Ý\œ™[ËŠ
_KÚ[™[Ž˜Ù[™Y\ÜØYÙXJW_J_JK
šœÞÊJ\ÚYXØÛ\ÜÓ˜[YN˜Ü][™\‰ÜÙOØ\Ë[Ü[˜˜X˜\šXK[X™[Ž˜Ô•Y™™XÝÛÛ›ÛØÚ[™[Ž–ÊšœÞÊJXY\˜ØÚ[™[Ž–ÊšœÞ
JÝ›Û™ØØÚ[™[Ž˜Ô•S‘T˜JK
šœÞ
J]Û˜Ý\N˜]Û˜ÛÛXÚÎŠ
OO“ŠÙJKÚ[™[Ž˜‘TÑUJW_JKK›X\

ÙK‹‹KWJOOŠšœÞÊJX™[ØÚ[™[Ž–ÊšœÞÊJÜ[˜ØÚ[™[Ž–Ý
šœÞ
JÝ]]ØÚ[™[Ž“VÙWKÑš^Y
J_JW_JK
šœÞ
J[œ]Ý\N˜˜[™ÙXZ[Ž›‹X^œ‹Ý\šK˜[YN“VÙWKÛÚ[™ÙNO“ŠOŠË‹‹›‹ÙWN“[X™\Š\™Ù]˜[YJ_JJ_JW_KJJW_JW_JK
šœÞÊJÙXÝ[Û˜ØÛ\ÜÓ˜[YN˜ÜXÛÛ[X[™XÛÛœÛÛX˜\šXK[X™[Ž˜ÛÛ[X[™ÛÛœÛÛXÚ[™[Ž–ÊšœÞ
JÛX[ØÚ[™[Ž_‘PQXJK
šœÞÊJX™[Ú[›ÜŽ˜ÙX™ÛXÛÛ[X[™Ú[™[Ž–ÊšœÞ
JÝ›Û™ØØÚ[™[Ž˜Ô•“ÓSÎŸ‰JK
šœÞ
J[œ]Ü™YŽœËY˜ÙX™ÛXÛÛ[X[™˜[YNšËÛÚ[™ÙN™OOšYJK\™Ù]˜[YJKÛ’Ù^QÝÛŽ™OOžÚYŠKšÙ^HOOX[\˜
\™]\›ŽÛ]ZËš[J
KÓÝÙ\Ø\ÙJ
KZ™J˜Ý\œ™[Ë˜ÛY[ÚYÏÌLŒ˜Ý\œ™[Ë˜ÛY[ZYÚÏÎ
KO^ÝÛÜšÎœ‹ÛÜšË›Ú™XÝÎœ‹ÛÜšËX›Ý]œ‹˜X›Ý]YXØ][ÛŽœ‹˜X›Ý]ÚÚ[Îœ‹œÚÚ[ËÛÛXÝœ‹˜ÛÛXÝNÚVÛ—OOO]›ÚYÛOOX[ÚŠÛÛ[X[™ÎˆÓÔ’ËP“ÕUÒÒSËÓÓ•PÕÕUTËÓPT˜
N›OOXÝ]\ØÚŠÑP‘ÓTÔVHÓ“S‘HÈURSP“H“ÔˆÑSPÕQÔÔ•S’UQTØ
N›OOXÛX\˜ÚŠ
N›‰‰šŠS’Ó“ÕÓˆÓÓSPS‘ˆ	Û‹Õ\\Ø\ÙJ
_HÈ–HS
NŠK˜Ý\œ™[ËŠVÛ—JKŠÔS’S‘ÈÉÛ‹Õ\\Ø\ÙJ
_K‹‹˜
JKYJ
_K]]ÐÛÛ\]N˜Ù™˜XÙZÛ\Ž˜THHÓÓSPS‘˜\šXK[X™[Ž˜\›Z[˜[ÛÛ[X[™JW_JW_JK
šœÞÊJ\ÚYXØÛ\ÜÓ˜[YN˜‹XÛÛ›Û\˜Z[˜\šXK[X™[Ž˜[]š\Ú[ÛˆÛÛ›ÛØÚ[™[Ž–ÊšœÞÊJ]˜ØÛ\ÜÓ˜[YN˜‹Xœ˜[™Ú[™[Ž–ØÔ•“ÓSØ
šœÞ
Jœ˜ßJK
šœÞ
JÛX[ØÚ[™[Ž˜ÓÓQÕUXJW_JK
šœÞ
JX™[ØÚ[™[Ž˜ÐÔ“ÓJK
šœÞ
J]Û˜Ý\N˜]Û˜Û\ÜÓ˜[YN˜‹ZÛ›Øˆ‹ZÛ›Ø‹\ØÜ›ÛÝ[NžÈ‹KZÛ›Ø‹X[™ÛHŽ˜	ËLLÍJØYJŒÌYYØKÛ•ÚY[™OOžÙKœ™]™[Y˜][

KYJK™[VJK˜Ý\œ™[ËŠK™[VJŒKŒÍJ_KÛ’Ù^QÝÛŽ™OOžÙKšÙ^OOOX\œ›ÝÑÝÛ˜	‰ŠYJJK˜Ý\œ™[ËŠN
JKKšÙ^OOOX\œ›ÝÕ\	‰ŠYJLJK˜Ý\œ™[ËŠLN
J_KÛÛXÚÎŠ
OOžÙYJJK˜Ý\œ™[ËŠŒ
_K˜\šXK[X™[Ž˜ØÜ›ÛÜ›Û[Ëˆ\ÙH[Ý\ÙHÚY[Üˆ\œ›ÝÈÙ^\Ë˜Ú[™[ŽŠšœÞ
JXßJ_JK
šœÞ
J]˜ØÛ\ÜÓ˜[YN˜‹YX[\ØØ[X˜\šXKZY[ˆŽ˜YXÚ[™[Ž˜0­ÈH0­Èˆ0­ÈÈ0­È0­ÈH0­Èˆ0­ÈÈ0­È0­ÈXJK
šœÞ
JX™[ØÚ[™[Ž˜Q‘‘PÕØJK
šœÞ
J]Û˜Ý\N˜]Û˜Û\ÜÓ˜[YN˜‹ZÛ›Øˆ‹ZÛ›Ø‹YY™™XÝÉÜÙOØ\Ë[Û˜˜XÛÛXÚÎŠ
OO”
OOˆYJK˜\šXK\™\ÜÙYŽœÙK˜\šXK[X™[Ž˜ÙÙÛHÔ•Y™™XÝÈ[™\˜Ú[™[ŽŠšœÞ
JXßJ_JK
šœÞ
J]˜ØÛ\ÜÓ˜[YN˜‹\ÜXZÙ\˜˜\šXKZY[ˆŽ˜YXJK
šœÞ
JËÙ[˜X›YˆLÛÛXÚÎ™_JW_JW_J_Y[˜Ý[Ûˆ™J
^Û]ÙKOJË\ÙTÝ]JJL
NÜ™]\›ŠË\ÙQY™™XÝ
J

OOžÛ]OYOOžÙKš\ÐÛÛ\ÜÚ[™ßK˜Ý›Ù^_K˜[Ù^_K›Y]RÙ^_
K\™Ù][œÝ[˜Ù[Ùˆ[[Y[ÙK\™Ù]›[
OË˜ÛÜÙ\Ý
[œ]^\™XKØÛÛ[Y]X›OHYH—X
I‰ŠKšÙ^K›[™ÝOOLI‰ˆVØ[\˜˜XÚÜÜXÙX[]XKš[˜ÛY\ÊKšÙ^J_JKšÙ^JJ_NÜ™]\›ˆÚ[™ÝË˜Y]™[\Ý[™\ŠÙ^YÝÛ˜JK

OOÚ[™ÝËœ™[[Ý™Q]™[\Ý[™\ŠÙ^YÝÛ˜J_K×JK
šœÞÊJ‘œ˜YÛY[ØÚ[™[Ž–ÊšœÞ
JYKßJKOÊšœÞ
J™KÛÛ‘\ØX›PÜŠ
OO
LJ_JNŠšœÞ
JKÛÛ‘[˜X›PÜŠ
OO
L
_JW_J_J‹˜Ü™X]T›ÛÝ
JØÝ[Y[™Ù][[Y[žRY
›ÛÝ
JKœ™[™\Š
šœÞ
JË”ÝšXÝ[ÙKØÚ[™[ŽŠšœÞ
J™KßJ_JJN