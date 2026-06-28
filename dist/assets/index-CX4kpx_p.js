(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();function jv(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var Km={exports:{}},cc={},Zm={exports:{}},$e={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var oo=Symbol.for("react.element"),Xv=Symbol.for("react.portal"),Yv=Symbol.for("react.fragment"),qv=Symbol.for("react.strict_mode"),$v=Symbol.for("react.profiler"),Kv=Symbol.for("react.provider"),Zv=Symbol.for("react.context"),Qv=Symbol.for("react.forward_ref"),Jv=Symbol.for("react.suspense"),e_=Symbol.for("react.memo"),t_=Symbol.for("react.lazy"),Rf=Symbol.iterator;function n_(t){return t===null||typeof t!="object"?null:(t=Rf&&t[Rf]||t["@@iterator"],typeof t=="function"?t:null)}var Qm={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Jm=Object.assign,eg={};function Js(t,e,n){this.props=t,this.context=e,this.refs=eg,this.updater=n||Qm}Js.prototype.isReactComponent={};Js.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Js.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function tg(){}tg.prototype=Js.prototype;function xh(t,e,n){this.props=t,this.context=e,this.refs=eg,this.updater=n||Qm}var Sh=xh.prototype=new tg;Sh.constructor=xh;Jm(Sh,Js.prototype);Sh.isPureReactComponent=!0;var Pf=Array.isArray,ng=Object.prototype.hasOwnProperty,Mh={current:null},ig={key:!0,ref:!0,__self:!0,__source:!0};function rg(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)ng.call(e,i)&&!ig.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var l=Array(o),c=0;c<o;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:oo,type:t,key:s,ref:a,props:r,_owner:Mh.current}}function i_(t,e){return{$$typeof:oo,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Eh(t){return typeof t=="object"&&t!==null&&t.$$typeof===oo}function r_(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Nf=/\/+/g;function Dc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?r_(""+t.key):e.toString(36)}function ml(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case oo:case Xv:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+Dc(a,0):i,Pf(r)?(n="",t!=null&&(n=t.replace(Nf,"$&/")+"/"),ml(r,e,n,"",function(c){return c})):r!=null&&(Eh(r)&&(r=i_(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(Nf,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",Pf(t))for(var o=0;o<t.length;o++){s=t[o];var l=i+Dc(s,o);a+=ml(s,e,n,l,r)}else if(l=n_(t),typeof l=="function")for(t=l.call(t),o=0;!(s=t.next()).done;)s=s.value,l=i+Dc(s,o++),a+=ml(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function wo(t,e,n){if(t==null)return t;var i=[],r=0;return ml(t,i,"","",function(s){return e.call(n,s,r++)}),i}function s_(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var sn={current:null},gl={transition:null},a_={ReactCurrentDispatcher:sn,ReactCurrentBatchConfig:gl,ReactCurrentOwner:Mh};function sg(){throw Error("act(...) is not supported in production builds of React.")}$e.Children={map:wo,forEach:function(t,e,n){wo(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return wo(t,function(){e++}),e},toArray:function(t){return wo(t,function(e){return e})||[]},only:function(t){if(!Eh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};$e.Component=Js;$e.Fragment=Yv;$e.Profiler=$v;$e.PureComponent=xh;$e.StrictMode=qv;$e.Suspense=Jv;$e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=a_;$e.act=sg;$e.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Jm({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=Mh.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(l in e)ng.call(e,l)&&!ig.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){o=Array(l);for(var c=0;c<l;c++)o[c]=arguments[c+2];i.children=o}return{$$typeof:oo,type:t.type,key:r,ref:s,props:i,_owner:a}};$e.createContext=function(t){return t={$$typeof:Zv,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Kv,_context:t},t.Consumer=t};$e.createElement=rg;$e.createFactory=function(t){var e=rg.bind(null,t);return e.type=t,e};$e.createRef=function(){return{current:null}};$e.forwardRef=function(t){return{$$typeof:Qv,render:t}};$e.isValidElement=Eh;$e.lazy=function(t){return{$$typeof:t_,_payload:{_status:-1,_result:t},_init:s_}};$e.memo=function(t,e){return{$$typeof:e_,type:t,compare:e===void 0?null:e}};$e.startTransition=function(t){var e=gl.transition;gl.transition={};try{t()}finally{gl.transition=e}};$e.unstable_act=sg;$e.useCallback=function(t,e){return sn.current.useCallback(t,e)};$e.useContext=function(t){return sn.current.useContext(t)};$e.useDebugValue=function(){};$e.useDeferredValue=function(t){return sn.current.useDeferredValue(t)};$e.useEffect=function(t,e){return sn.current.useEffect(t,e)};$e.useId=function(){return sn.current.useId()};$e.useImperativeHandle=function(t,e,n){return sn.current.useImperativeHandle(t,e,n)};$e.useInsertionEffect=function(t,e){return sn.current.useInsertionEffect(t,e)};$e.useLayoutEffect=function(t,e){return sn.current.useLayoutEffect(t,e)};$e.useMemo=function(t,e){return sn.current.useMemo(t,e)};$e.useReducer=function(t,e,n){return sn.current.useReducer(t,e,n)};$e.useRef=function(t){return sn.current.useRef(t)};$e.useState=function(t){return sn.current.useState(t)};$e.useSyncExternalStore=function(t,e,n){return sn.current.useSyncExternalStore(t,e,n)};$e.useTransition=function(){return sn.current.useTransition()};$e.version="18.3.1";Zm.exports=$e;var ee=Zm.exports;const o_=jv(ee);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var l_=ee,c_=Symbol.for("react.element"),u_=Symbol.for("react.fragment"),d_=Object.prototype.hasOwnProperty,h_=l_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,f_={key:!0,ref:!0,__self:!0,__source:!0};function ag(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)d_.call(e,i)&&!f_.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:c_,type:t,key:s,ref:a,props:r,_owner:h_.current}}cc.Fragment=u_;cc.jsx=ag;cc.jsxs=ag;Km.exports=cc;var L=Km.exports,Ou={},og={exports:{}},Tn={},lg={exports:{}},cg={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(N,k){var X=N.length;N.push(k);e:for(;0<X;){var Y=X-1>>>1,ae=N[Y];if(0<r(ae,k))N[Y]=k,N[X]=ae,X=Y;else break e}}function n(N){return N.length===0?null:N[0]}function i(N){if(N.length===0)return null;var k=N[0],X=N.pop();if(X!==k){N[0]=X;e:for(var Y=0,ae=N.length,ge=ae>>>1;Y<ge;){var j=2*(Y+1)-1,Q=N[j],J=j+1,ie=N[J];if(0>r(Q,X))J<ae&&0>r(ie,Q)?(N[Y]=ie,N[J]=X,Y=J):(N[Y]=Q,N[j]=X,Y=j);else if(J<ae&&0>r(ie,X))N[Y]=ie,N[J]=X,Y=J;else break e}}return k}function r(N,k){var X=N.sortIndex-k.sortIndex;return X!==0?X:N.id-k.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var l=[],c=[],d=1,f=null,h=3,p=!1,m=!1,y=!1,v=typeof setTimeout=="function"?setTimeout:null,u=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(N){for(var k=n(c);k!==null;){if(k.callback===null)i(c);else if(k.startTime<=N)i(c),k.sortIndex=k.expirationTime,e(l,k);else break;k=n(c)}}function M(N){if(y=!1,_(N),!m)if(n(l)!==null)m=!0,H(R);else{var k=n(c);k!==null&&q(M,k.startTime-N)}}function R(N,k){m=!1,y&&(y=!1,u(T),T=-1),p=!0;var X=h;try{for(_(k),f=n(l);f!==null&&(!(f.expirationTime>k)||N&&!S());){var Y=f.callback;if(typeof Y=="function"){f.callback=null,h=f.priorityLevel;var ae=Y(f.expirationTime<=k);k=t.unstable_now(),typeof ae=="function"?f.callback=ae:f===n(l)&&i(l),_(k)}else i(l);f=n(l)}if(f!==null)var ge=!0;else{var j=n(c);j!==null&&q(M,j.startTime-k),ge=!1}return ge}finally{f=null,h=X,p=!1}}var w=!1,b=null,T=-1,E=5,x=-1;function S(){return!(t.unstable_now()-x<E)}function O(){if(b!==null){var N=t.unstable_now();x=N;var k=!0;try{k=b(!0,N)}finally{k?D():(w=!1,b=null)}}else w=!1}var D;if(typeof g=="function")D=function(){g(O)};else if(typeof MessageChannel<"u"){var W=new MessageChannel,U=W.port2;W.port1.onmessage=O,D=function(){U.postMessage(null)}}else D=function(){v(O,0)};function H(N){b=N,w||(w=!0,D())}function q(N,k){T=v(function(){N(t.unstable_now())},k)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(N){N.callback=null},t.unstable_continueExecution=function(){m||p||(m=!0,H(R))},t.unstable_forceFrameRate=function(N){0>N||125<N?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):E=0<N?Math.floor(1e3/N):5},t.unstable_getCurrentPriorityLevel=function(){return h},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(N){switch(h){case 1:case 2:case 3:var k=3;break;default:k=h}var X=h;h=k;try{return N()}finally{h=X}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(N,k){switch(N){case 1:case 2:case 3:case 4:case 5:break;default:N=3}var X=h;h=N;try{return k()}finally{h=X}},t.unstable_scheduleCallback=function(N,k,X){var Y=t.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?Y+X:Y):X=Y,N){case 1:var ae=-1;break;case 2:ae=250;break;case 5:ae=1073741823;break;case 4:ae=1e4;break;default:ae=5e3}return ae=X+ae,N={id:d++,callback:k,priorityLevel:N,startTime:X,expirationTime:ae,sortIndex:-1},X>Y?(N.sortIndex=X,e(c,N),n(l)===null&&N===n(c)&&(y?(u(T),T=-1):y=!0,q(M,X-Y))):(N.sortIndex=ae,e(l,N),m||p||(m=!0,H(R))),N},t.unstable_shouldYield=S,t.unstable_wrapCallback=function(N){var k=h;return function(){var X=h;h=k;try{return N.apply(this,arguments)}finally{h=X}}}})(cg);lg.exports=cg;var p_=lg.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var m_=ee,bn=p_;function ce(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ug=new Set,Va={};function qr(t,e){Bs(t,e),Bs(t+"Capture",e)}function Bs(t,e){for(Va[t]=e,t=0;t<e.length;t++)ug.add(e[t])}var Ci=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),zu=Object.prototype.hasOwnProperty,g_=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Lf={},Df={};function v_(t){return zu.call(Df,t)?!0:zu.call(Lf,t)?!1:g_.test(t)?Df[t]=!0:(Lf[t]=!0,!1)}function __(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function y_(t,e,n,i){if(e===null||typeof e>"u"||__(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function an(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var Gt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Gt[t]=new an(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Gt[e]=new an(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Gt[t]=new an(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Gt[t]=new an(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Gt[t]=new an(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Gt[t]=new an(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Gt[t]=new an(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Gt[t]=new an(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Gt[t]=new an(t,5,!1,t.toLowerCase(),null,!1,!1)});var wh=/[\-:]([a-z])/g;function bh(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(wh,bh);Gt[e]=new an(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(wh,bh);Gt[e]=new an(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(wh,bh);Gt[e]=new an(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Gt[t]=new an(t,1,!1,t.toLowerCase(),null,!1,!1)});Gt.xlinkHref=new an("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Gt[t]=new an(t,1,!1,t.toLowerCase(),null,!0,!0)});function Th(t,e,n,i){var r=Gt.hasOwnProperty(e)?Gt[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(y_(e,n,r,i)&&(n=null),i||r===null?v_(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Ii=m_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,bo=Symbol.for("react.element"),gs=Symbol.for("react.portal"),vs=Symbol.for("react.fragment"),Ah=Symbol.for("react.strict_mode"),Bu=Symbol.for("react.profiler"),dg=Symbol.for("react.provider"),hg=Symbol.for("react.context"),Ch=Symbol.for("react.forward_ref"),Hu=Symbol.for("react.suspense"),Vu=Symbol.for("react.suspense_list"),Rh=Symbol.for("react.memo"),Yi=Symbol.for("react.lazy"),fg=Symbol.for("react.offscreen"),If=Symbol.iterator;function ca(t){return t===null||typeof t!="object"?null:(t=If&&t[If]||t["@@iterator"],typeof t=="function"?t:null)}var St=Object.assign,Ic;function Aa(t){if(Ic===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Ic=e&&e[1]||""}return`
`+Ic+t}var Uc=!1;function kc(t,e){if(!t||Uc)return"";Uc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=a&&0<=o);break}}}finally{Uc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Aa(t):""}function x_(t){switch(t.tag){case 5:return Aa(t.type);case 16:return Aa("Lazy");case 13:return Aa("Suspense");case 19:return Aa("SuspenseList");case 0:case 2:case 15:return t=kc(t.type,!1),t;case 11:return t=kc(t.type.render,!1),t;case 1:return t=kc(t.type,!0),t;default:return""}}function Gu(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case vs:return"Fragment";case gs:return"Portal";case Bu:return"Profiler";case Ah:return"StrictMode";case Hu:return"Suspense";case Vu:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case hg:return(t.displayName||"Context")+".Consumer";case dg:return(t._context.displayName||"Context")+".Provider";case Ch:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Rh:return e=t.displayName||null,e!==null?e:Gu(t.type)||"Memo";case Yi:e=t._payload,t=t._init;try{return Gu(t(e))}catch{}}return null}function S_(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Gu(e);case 8:return e===Ah?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function dr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function pg(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function M_(t){var e=pg(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function To(t){t._valueTracker||(t._valueTracker=M_(t))}function mg(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=pg(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Il(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Wu(t,e){var n=e.checked;return St({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Uf(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=dr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function gg(t,e){e=e.checked,e!=null&&Th(t,"checked",e,!1)}function ju(t,e){gg(t,e);var n=dr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Xu(t,e.type,n):e.hasOwnProperty("defaultValue")&&Xu(t,e.type,dr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function kf(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Xu(t,e,n){(e!=="number"||Il(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Ca=Array.isArray;function Ps(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+dr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Yu(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ce(91));return St({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Ff(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(ce(92));if(Ca(n)){if(1<n.length)throw Error(ce(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:dr(n)}}function vg(t,e){var n=dr(e.value),i=dr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Of(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function _g(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function qu(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?_g(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Ao,yg=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Ao=Ao||document.createElement("div"),Ao.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Ao.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Ga(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Da={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},E_=["Webkit","ms","Moz","O"];Object.keys(Da).forEach(function(t){E_.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Da[e]=Da[t]})});function xg(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Da.hasOwnProperty(t)&&Da[t]?(""+e).trim():e+"px"}function Sg(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=xg(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var w_=St({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function $u(t,e){if(e){if(w_[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ce(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ce(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ce(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ce(62))}}function Ku(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Zu=null;function Ph(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Qu=null,Ns=null,Ls=null;function zf(t){if(t=uo(t)){if(typeof Qu!="function")throw Error(ce(280));var e=t.stateNode;e&&(e=pc(e),Qu(t.stateNode,t.type,e))}}function Mg(t){Ns?Ls?Ls.push(t):Ls=[t]:Ns=t}function Eg(){if(Ns){var t=Ns,e=Ls;if(Ls=Ns=null,zf(t),e)for(t=0;t<e.length;t++)zf(e[t])}}function wg(t,e){return t(e)}function bg(){}var Fc=!1;function Tg(t,e,n){if(Fc)return t(e,n);Fc=!0;try{return wg(t,e,n)}finally{Fc=!1,(Ns!==null||Ls!==null)&&(bg(),Eg())}}function Wa(t,e){var n=t.stateNode;if(n===null)return null;var i=pc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ce(231,e,typeof n));return n}var Ju=!1;if(Ci)try{var ua={};Object.defineProperty(ua,"passive",{get:function(){Ju=!0}}),window.addEventListener("test",ua,ua),window.removeEventListener("test",ua,ua)}catch{Ju=!1}function b_(t,e,n,i,r,s,a,o,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(d){this.onError(d)}}var Ia=!1,Ul=null,kl=!1,ed=null,T_={onError:function(t){Ia=!0,Ul=t}};function A_(t,e,n,i,r,s,a,o,l){Ia=!1,Ul=null,b_.apply(T_,arguments)}function C_(t,e,n,i,r,s,a,o,l){if(A_.apply(this,arguments),Ia){if(Ia){var c=Ul;Ia=!1,Ul=null}else throw Error(ce(198));kl||(kl=!0,ed=c)}}function $r(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Ag(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Bf(t){if($r(t)!==t)throw Error(ce(188))}function R_(t){var e=t.alternate;if(!e){if(e=$r(t),e===null)throw Error(ce(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Bf(r),t;if(s===i)return Bf(r),e;s=s.sibling}throw Error(ce(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(ce(189))}}if(n.alternate!==i)throw Error(ce(190))}if(n.tag!==3)throw Error(ce(188));return n.stateNode.current===n?t:e}function Cg(t){return t=R_(t),t!==null?Rg(t):null}function Rg(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Rg(t);if(e!==null)return e;t=t.sibling}return null}var Pg=bn.unstable_scheduleCallback,Hf=bn.unstable_cancelCallback,P_=bn.unstable_shouldYield,N_=bn.unstable_requestPaint,bt=bn.unstable_now,L_=bn.unstable_getCurrentPriorityLevel,Nh=bn.unstable_ImmediatePriority,Ng=bn.unstable_UserBlockingPriority,Fl=bn.unstable_NormalPriority,D_=bn.unstable_LowPriority,Lg=bn.unstable_IdlePriority,uc=null,oi=null;function I_(t){if(oi&&typeof oi.onCommitFiberRoot=="function")try{oi.onCommitFiberRoot(uc,t,void 0,(t.current.flags&128)===128)}catch{}}var $n=Math.clz32?Math.clz32:F_,U_=Math.log,k_=Math.LN2;function F_(t){return t>>>=0,t===0?32:31-(U_(t)/k_|0)|0}var Co=64,Ro=4194304;function Ra(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Ol(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=Ra(o):(s&=a,s!==0&&(i=Ra(s)))}else a=n&~r,a!==0?i=Ra(a):s!==0&&(i=Ra(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-$n(e),r=1<<n,i|=t[n],e&=~r;return i}function O_(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function z_(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-$n(s),o=1<<a,l=r[a];l===-1?(!(o&n)||o&i)&&(r[a]=O_(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}}function td(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Dg(){var t=Co;return Co<<=1,!(Co&4194240)&&(Co=64),t}function Oc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function lo(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-$n(e),t[e]=n}function B_(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-$n(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Lh(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-$n(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var st=0;function Ig(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Ug,Dh,kg,Fg,Og,nd=!1,Po=[],tr=null,nr=null,ir=null,ja=new Map,Xa=new Map,Ki=[],H_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Vf(t,e){switch(t){case"focusin":case"focusout":tr=null;break;case"dragenter":case"dragleave":nr=null;break;case"mouseover":case"mouseout":ir=null;break;case"pointerover":case"pointerout":ja.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Xa.delete(e.pointerId)}}function da(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=uo(e),e!==null&&Dh(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function V_(t,e,n,i,r){switch(e){case"focusin":return tr=da(tr,t,e,n,i,r),!0;case"dragenter":return nr=da(nr,t,e,n,i,r),!0;case"mouseover":return ir=da(ir,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return ja.set(s,da(ja.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Xa.set(s,da(Xa.get(s)||null,t,e,n,i,r)),!0}return!1}function zg(t){var e=Nr(t.target);if(e!==null){var n=$r(e);if(n!==null){if(e=n.tag,e===13){if(e=Ag(n),e!==null){t.blockedOn=e,Og(t.priority,function(){kg(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function vl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=id(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Zu=i,n.target.dispatchEvent(i),Zu=null}else return e=uo(n),e!==null&&Dh(e),t.blockedOn=n,!1;e.shift()}return!0}function Gf(t,e,n){vl(t)&&n.delete(e)}function G_(){nd=!1,tr!==null&&vl(tr)&&(tr=null),nr!==null&&vl(nr)&&(nr=null),ir!==null&&vl(ir)&&(ir=null),ja.forEach(Gf),Xa.forEach(Gf)}function ha(t,e){t.blockedOn===e&&(t.blockedOn=null,nd||(nd=!0,bn.unstable_scheduleCallback(bn.unstable_NormalPriority,G_)))}function Ya(t){function e(r){return ha(r,t)}if(0<Po.length){ha(Po[0],t);for(var n=1;n<Po.length;n++){var i=Po[n];i.blockedOn===t&&(i.blockedOn=null)}}for(tr!==null&&ha(tr,t),nr!==null&&ha(nr,t),ir!==null&&ha(ir,t),ja.forEach(e),Xa.forEach(e),n=0;n<Ki.length;n++)i=Ki[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Ki.length&&(n=Ki[0],n.blockedOn===null);)zg(n),n.blockedOn===null&&Ki.shift()}var Ds=Ii.ReactCurrentBatchConfig,zl=!0;function W_(t,e,n,i){var r=st,s=Ds.transition;Ds.transition=null;try{st=1,Ih(t,e,n,i)}finally{st=r,Ds.transition=s}}function j_(t,e,n,i){var r=st,s=Ds.transition;Ds.transition=null;try{st=4,Ih(t,e,n,i)}finally{st=r,Ds.transition=s}}function Ih(t,e,n,i){if(zl){var r=id(t,e,n,i);if(r===null)qc(t,e,i,Bl,n),Vf(t,i);else if(V_(r,t,e,n,i))i.stopPropagation();else if(Vf(t,i),e&4&&-1<H_.indexOf(t)){for(;r!==null;){var s=uo(r);if(s!==null&&Ug(s),s=id(t,e,n,i),s===null&&qc(t,e,i,Bl,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else qc(t,e,i,null,n)}}var Bl=null;function id(t,e,n,i){if(Bl=null,t=Ph(i),t=Nr(t),t!==null)if(e=$r(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Ag(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Bl=t,null}function Bg(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(L_()){case Nh:return 1;case Ng:return 4;case Fl:case D_:return 16;case Lg:return 536870912;default:return 16}default:return 16}}var Ji=null,Uh=null,_l=null;function Hg(){if(_l)return _l;var t,e=Uh,n=e.length,i,r="value"in Ji?Ji.value:Ji.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return _l=r.slice(t,1<i?1-i:void 0)}function yl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function No(){return!0}function Wf(){return!1}function An(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?No:Wf,this.isPropagationStopped=Wf,this}return St(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=No)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=No)},persist:function(){},isPersistent:No}),e}var ea={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},kh=An(ea),co=St({},ea,{view:0,detail:0}),X_=An(co),zc,Bc,fa,dc=St({},co,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==fa&&(fa&&t.type==="mousemove"?(zc=t.screenX-fa.screenX,Bc=t.screenY-fa.screenY):Bc=zc=0,fa=t),zc)},movementY:function(t){return"movementY"in t?t.movementY:Bc}}),jf=An(dc),Y_=St({},dc,{dataTransfer:0}),q_=An(Y_),$_=St({},co,{relatedTarget:0}),Hc=An($_),K_=St({},ea,{animationName:0,elapsedTime:0,pseudoElement:0}),Z_=An(K_),Q_=St({},ea,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),J_=An(Q_),ey=St({},ea,{data:0}),Xf=An(ey),ty={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ny={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},iy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ry(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=iy[t])?!!e[t]:!1}function Fh(){return ry}var sy=St({},co,{key:function(t){if(t.key){var e=ty[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=yl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?ny[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fh,charCode:function(t){return t.type==="keypress"?yl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?yl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),ay=An(sy),oy=St({},dc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Yf=An(oy),ly=St({},co,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fh}),cy=An(ly),uy=St({},ea,{propertyName:0,elapsedTime:0,pseudoElement:0}),dy=An(uy),hy=St({},dc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),fy=An(hy),py=[9,13,27,32],Oh=Ci&&"CompositionEvent"in window,Ua=null;Ci&&"documentMode"in document&&(Ua=document.documentMode);var my=Ci&&"TextEvent"in window&&!Ua,Vg=Ci&&(!Oh||Ua&&8<Ua&&11>=Ua),qf=" ",$f=!1;function Gg(t,e){switch(t){case"keyup":return py.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Wg(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var _s=!1;function gy(t,e){switch(t){case"compositionend":return Wg(e);case"keypress":return e.which!==32?null:($f=!0,qf);case"textInput":return t=e.data,t===qf&&$f?null:t;default:return null}}function vy(t,e){if(_s)return t==="compositionend"||!Oh&&Gg(t,e)?(t=Hg(),_l=Uh=Ji=null,_s=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Vg&&e.locale!=="ko"?null:e.data;default:return null}}var _y={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Kf(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!_y[t.type]:e==="textarea"}function jg(t,e,n,i){Mg(i),e=Hl(e,"onChange"),0<e.length&&(n=new kh("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var ka=null,qa=null;function yy(t){n0(t,0)}function hc(t){var e=Ss(t);if(mg(e))return t}function xy(t,e){if(t==="change")return e}var Xg=!1;if(Ci){var Vc;if(Ci){var Gc="oninput"in document;if(!Gc){var Zf=document.createElement("div");Zf.setAttribute("oninput","return;"),Gc=typeof Zf.oninput=="function"}Vc=Gc}else Vc=!1;Xg=Vc&&(!document.documentMode||9<document.documentMode)}function Qf(){ka&&(ka.detachEvent("onpropertychange",Yg),qa=ka=null)}function Yg(t){if(t.propertyName==="value"&&hc(qa)){var e=[];jg(e,qa,t,Ph(t)),Tg(yy,e)}}function Sy(t,e,n){t==="focusin"?(Qf(),ka=e,qa=n,ka.attachEvent("onpropertychange",Yg)):t==="focusout"&&Qf()}function My(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return hc(qa)}function Ey(t,e){if(t==="click")return hc(e)}function wy(t,e){if(t==="input"||t==="change")return hc(e)}function by(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Qn=typeof Object.is=="function"?Object.is:by;function $a(t,e){if(Qn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!zu.call(e,r)||!Qn(t[r],e[r]))return!1}return!0}function Jf(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function ep(t,e){var n=Jf(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Jf(n)}}function qg(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?qg(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function $g(){for(var t=window,e=Il();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Il(t.document)}return e}function zh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function Ty(t){var e=$g(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&qg(n.ownerDocument.documentElement,n)){if(i!==null&&zh(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=ep(n,s);var a=ep(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Ay=Ci&&"documentMode"in document&&11>=document.documentMode,ys=null,rd=null,Fa=null,sd=!1;function tp(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;sd||ys==null||ys!==Il(i)||(i=ys,"selectionStart"in i&&zh(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Fa&&$a(Fa,i)||(Fa=i,i=Hl(rd,"onSelect"),0<i.length&&(e=new kh("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=ys)))}function Lo(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var xs={animationend:Lo("Animation","AnimationEnd"),animationiteration:Lo("Animation","AnimationIteration"),animationstart:Lo("Animation","AnimationStart"),transitionend:Lo("Transition","TransitionEnd")},Wc={},Kg={};Ci&&(Kg=document.createElement("div").style,"AnimationEvent"in window||(delete xs.animationend.animation,delete xs.animationiteration.animation,delete xs.animationstart.animation),"TransitionEvent"in window||delete xs.transitionend.transition);function fc(t){if(Wc[t])return Wc[t];if(!xs[t])return t;var e=xs[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Kg)return Wc[t]=e[n];return t}var Zg=fc("animationend"),Qg=fc("animationiteration"),Jg=fc("animationstart"),e0=fc("transitionend"),t0=new Map,np="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function pr(t,e){t0.set(t,e),qr(e,[t])}for(var jc=0;jc<np.length;jc++){var Xc=np[jc],Cy=Xc.toLowerCase(),Ry=Xc[0].toUpperCase()+Xc.slice(1);pr(Cy,"on"+Ry)}pr(Zg,"onAnimationEnd");pr(Qg,"onAnimationIteration");pr(Jg,"onAnimationStart");pr("dblclick","onDoubleClick");pr("focusin","onFocus");pr("focusout","onBlur");pr(e0,"onTransitionEnd");Bs("onMouseEnter",["mouseout","mouseover"]);Bs("onMouseLeave",["mouseout","mouseover"]);Bs("onPointerEnter",["pointerout","pointerover"]);Bs("onPointerLeave",["pointerout","pointerover"]);qr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));qr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));qr("onBeforeInput",["compositionend","keypress","textInput","paste"]);qr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));qr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));qr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Pa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Py=new Set("cancel close invalid load scroll toggle".split(" ").concat(Pa));function ip(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,C_(i,e,void 0,t),t.currentTarget=null}function n0(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;ip(r,o,c),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;ip(r,o,c),s=l}}}if(kl)throw t=ed,kl=!1,ed=null,t}function mt(t,e){var n=e[ud];n===void 0&&(n=e[ud]=new Set);var i=t+"__bubble";n.has(i)||(i0(e,t,2,!1),n.add(i))}function Yc(t,e,n){var i=0;e&&(i|=4),i0(n,t,i,e)}var Do="_reactListening"+Math.random().toString(36).slice(2);function Ka(t){if(!t[Do]){t[Do]=!0,ug.forEach(function(n){n!=="selectionchange"&&(Py.has(n)||Yc(n,!1,t),Yc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Do]||(e[Do]=!0,Yc("selectionchange",!1,e))}}function i0(t,e,n,i){switch(Bg(e)){case 1:var r=W_;break;case 4:r=j_;break;default:r=Ih}n=r.bind(null,e,n,t),r=void 0,!Ju||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function qc(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=Nr(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}Tg(function(){var c=s,d=Ph(n),f=[];e:{var h=t0.get(t);if(h!==void 0){var p=kh,m=t;switch(t){case"keypress":if(yl(n)===0)break e;case"keydown":case"keyup":p=ay;break;case"focusin":m="focus",p=Hc;break;case"focusout":m="blur",p=Hc;break;case"beforeblur":case"afterblur":p=Hc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=jf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=q_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=cy;break;case Zg:case Qg:case Jg:p=Z_;break;case e0:p=dy;break;case"scroll":p=X_;break;case"wheel":p=fy;break;case"copy":case"cut":case"paste":p=J_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Yf}var y=(e&4)!==0,v=!y&&t==="scroll",u=y?h!==null?h+"Capture":null:h;y=[];for(var g=c,_;g!==null;){_=g;var M=_.stateNode;if(_.tag===5&&M!==null&&(_=M,u!==null&&(M=Wa(g,u),M!=null&&y.push(Za(g,M,_)))),v)break;g=g.return}0<y.length&&(h=new p(h,m,null,n,d),f.push({event:h,listeners:y}))}}if(!(e&7)){e:{if(h=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",h&&n!==Zu&&(m=n.relatedTarget||n.fromElement)&&(Nr(m)||m[Ri]))break e;if((p||h)&&(h=d.window===d?d:(h=d.ownerDocument)?h.defaultView||h.parentWindow:window,p?(m=n.relatedTarget||n.toElement,p=c,m=m?Nr(m):null,m!==null&&(v=$r(m),m!==v||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=c),p!==m)){if(y=jf,M="onMouseLeave",u="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(y=Yf,M="onPointerLeave",u="onPointerEnter",g="pointer"),v=p==null?h:Ss(p),_=m==null?h:Ss(m),h=new y(M,g+"leave",p,n,d),h.target=v,h.relatedTarget=_,M=null,Nr(d)===c&&(y=new y(u,g+"enter",m,n,d),y.target=_,y.relatedTarget=v,M=y),v=M,p&&m)t:{for(y=p,u=m,g=0,_=y;_;_=es(_))g++;for(_=0,M=u;M;M=es(M))_++;for(;0<g-_;)y=es(y),g--;for(;0<_-g;)u=es(u),_--;for(;g--;){if(y===u||u!==null&&y===u.alternate)break t;y=es(y),u=es(u)}y=null}else y=null;p!==null&&rp(f,h,p,y,!1),m!==null&&v!==null&&rp(f,v,m,y,!0)}}e:{if(h=c?Ss(c):window,p=h.nodeName&&h.nodeName.toLowerCase(),p==="select"||p==="input"&&h.type==="file")var R=xy;else if(Kf(h))if(Xg)R=wy;else{R=My;var w=Sy}else(p=h.nodeName)&&p.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(R=Ey);if(R&&(R=R(t,c))){jg(f,R,n,d);break e}w&&w(t,h,c),t==="focusout"&&(w=h._wrapperState)&&w.controlled&&h.type==="number"&&Xu(h,"number",h.value)}switch(w=c?Ss(c):window,t){case"focusin":(Kf(w)||w.contentEditable==="true")&&(ys=w,rd=c,Fa=null);break;case"focusout":Fa=rd=ys=null;break;case"mousedown":sd=!0;break;case"contextmenu":case"mouseup":case"dragend":sd=!1,tp(f,n,d);break;case"selectionchange":if(Ay)break;case"keydown":case"keyup":tp(f,n,d)}var b;if(Oh)e:{switch(t){case"compositionstart":var T="onCompositionStart";break e;case"compositionend":T="onCompositionEnd";break e;case"compositionupdate":T="onCompositionUpdate";break e}T=void 0}else _s?Gg(t,n)&&(T="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(T="onCompositionStart");T&&(Vg&&n.locale!=="ko"&&(_s||T!=="onCompositionStart"?T==="onCompositionEnd"&&_s&&(b=Hg()):(Ji=d,Uh="value"in Ji?Ji.value:Ji.textContent,_s=!0)),w=Hl(c,T),0<w.length&&(T=new Xf(T,t,null,n,d),f.push({event:T,listeners:w}),b?T.data=b:(b=Wg(n),b!==null&&(T.data=b)))),(b=my?gy(t,n):vy(t,n))&&(c=Hl(c,"onBeforeInput"),0<c.length&&(d=new Xf("onBeforeInput","beforeinput",null,n,d),f.push({event:d,listeners:c}),d.data=b))}n0(f,e)})}function Za(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Hl(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Wa(t,n),s!=null&&i.unshift(Za(t,s,r)),s=Wa(t,e),s!=null&&i.push(Za(t,s,r))),t=t.return}return i}function es(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function rp(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&c!==null&&(o=c,r?(l=Wa(n,s),l!=null&&a.unshift(Za(n,l,o))):r||(l=Wa(n,s),l!=null&&a.push(Za(n,l,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var Ny=/\r\n?/g,Ly=/\u0000|\uFFFD/g;function sp(t){return(typeof t=="string"?t:""+t).replace(Ny,`
`).replace(Ly,"")}function Io(t,e,n){if(e=sp(e),sp(t)!==e&&n)throw Error(ce(425))}function Vl(){}var ad=null,od=null;function ld(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var cd=typeof setTimeout=="function"?setTimeout:void 0,Dy=typeof clearTimeout=="function"?clearTimeout:void 0,ap=typeof Promise=="function"?Promise:void 0,Iy=typeof queueMicrotask=="function"?queueMicrotask:typeof ap<"u"?function(t){return ap.resolve(null).then(t).catch(Uy)}:cd;function Uy(t){setTimeout(function(){throw t})}function $c(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Ya(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Ya(e)}function rr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function op(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var ta=Math.random().toString(36).slice(2),si="__reactFiber$"+ta,Qa="__reactProps$"+ta,Ri="__reactContainer$"+ta,ud="__reactEvents$"+ta,ky="__reactListeners$"+ta,Fy="__reactHandles$"+ta;function Nr(t){var e=t[si];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Ri]||n[si]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=op(t);t!==null;){if(n=t[si])return n;t=op(t)}return e}t=n,n=t.parentNode}return null}function uo(t){return t=t[si]||t[Ri],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Ss(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(ce(33))}function pc(t){return t[Qa]||null}var dd=[],Ms=-1;function mr(t){return{current:t}}function gt(t){0>Ms||(t.current=dd[Ms],dd[Ms]=null,Ms--)}function ht(t,e){Ms++,dd[Ms]=t.current,t.current=e}var hr={},Kt=mr(hr),mn=mr(!1),Br=hr;function Hs(t,e){var n=t.type.contextTypes;if(!n)return hr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function gn(t){return t=t.childContextTypes,t!=null}function Gl(){gt(mn),gt(Kt)}function lp(t,e,n){if(Kt.current!==hr)throw Error(ce(168));ht(Kt,e),ht(mn,n)}function r0(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ce(108,S_(t)||"Unknown",r));return St({},n,i)}function Wl(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||hr,Br=Kt.current,ht(Kt,t),ht(mn,mn.current),!0}function cp(t,e,n){var i=t.stateNode;if(!i)throw Error(ce(169));n?(t=r0(t,e,Br),i.__reactInternalMemoizedMergedChildContext=t,gt(mn),gt(Kt),ht(Kt,t)):gt(mn),ht(mn,n)}var _i=null,mc=!1,Kc=!1;function s0(t){_i===null?_i=[t]:_i.push(t)}function Oy(t){mc=!0,s0(t)}function gr(){if(!Kc&&_i!==null){Kc=!0;var t=0,e=st;try{var n=_i;for(st=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}_i=null,mc=!1}catch(r){throw _i!==null&&(_i=_i.slice(t+1)),Pg(Nh,gr),r}finally{st=e,Kc=!1}}return null}var Es=[],ws=0,jl=null,Xl=0,Ln=[],Dn=0,Hr=null,yi=1,xi="";function Tr(t,e){Es[ws++]=Xl,Es[ws++]=jl,jl=t,Xl=e}function a0(t,e,n){Ln[Dn++]=yi,Ln[Dn++]=xi,Ln[Dn++]=Hr,Hr=t;var i=yi;t=xi;var r=32-$n(i)-1;i&=~(1<<r),n+=1;var s=32-$n(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,yi=1<<32-$n(e)+r|n<<r|i,xi=s+t}else yi=1<<s|n<<r|i,xi=t}function Bh(t){t.return!==null&&(Tr(t,1),a0(t,1,0))}function Hh(t){for(;t===jl;)jl=Es[--ws],Es[ws]=null,Xl=Es[--ws],Es[ws]=null;for(;t===Hr;)Hr=Ln[--Dn],Ln[Dn]=null,xi=Ln[--Dn],Ln[Dn]=null,yi=Ln[--Dn],Ln[Dn]=null}var wn=null,En=null,_t=!1,Xn=null;function o0(t,e){var n=In(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function up(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,wn=t,En=rr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,wn=t,En=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Hr!==null?{id:yi,overflow:xi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=In(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,wn=t,En=null,!0):!1;default:return!1}}function hd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function fd(t){if(_t){var e=En;if(e){var n=e;if(!up(t,e)){if(hd(t))throw Error(ce(418));e=rr(n.nextSibling);var i=wn;e&&up(t,e)?o0(i,n):(t.flags=t.flags&-4097|2,_t=!1,wn=t)}}else{if(hd(t))throw Error(ce(418));t.flags=t.flags&-4097|2,_t=!1,wn=t}}}function dp(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;wn=t}function Uo(t){if(t!==wn)return!1;if(!_t)return dp(t),_t=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!ld(t.type,t.memoizedProps)),e&&(e=En)){if(hd(t))throw l0(),Error(ce(418));for(;e;)o0(t,e),e=rr(e.nextSibling)}if(dp(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ce(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){En=rr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}En=null}}else En=wn?rr(t.stateNode.nextSibling):null;return!0}function l0(){for(var t=En;t;)t=rr(t.nextSibling)}function Vs(){En=wn=null,_t=!1}function Vh(t){Xn===null?Xn=[t]:Xn.push(t)}var zy=Ii.ReactCurrentBatchConfig;function pa(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(ce(309));var i=n.stateNode}if(!i)throw Error(ce(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(ce(284));if(!n._owner)throw Error(ce(290,t))}return t}function ko(t,e){throw t=Object.prototype.toString.call(e),Error(ce(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function hp(t){var e=t._init;return e(t._payload)}function c0(t){function e(u,g){if(t){var _=u.deletions;_===null?(u.deletions=[g],u.flags|=16):_.push(g)}}function n(u,g){if(!t)return null;for(;g!==null;)e(u,g),g=g.sibling;return null}function i(u,g){for(u=new Map;g!==null;)g.key!==null?u.set(g.key,g):u.set(g.index,g),g=g.sibling;return u}function r(u,g){return u=lr(u,g),u.index=0,u.sibling=null,u}function s(u,g,_){return u.index=_,t?(_=u.alternate,_!==null?(_=_.index,_<g?(u.flags|=2,g):_):(u.flags|=2,g)):(u.flags|=1048576,g)}function a(u){return t&&u.alternate===null&&(u.flags|=2),u}function o(u,g,_,M){return g===null||g.tag!==6?(g=iu(_,u.mode,M),g.return=u,g):(g=r(g,_),g.return=u,g)}function l(u,g,_,M){var R=_.type;return R===vs?d(u,g,_.props.children,M,_.key):g!==null&&(g.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===Yi&&hp(R)===g.type)?(M=r(g,_.props),M.ref=pa(u,g,_),M.return=u,M):(M=Tl(_.type,_.key,_.props,null,u.mode,M),M.ref=pa(u,g,_),M.return=u,M)}function c(u,g,_,M){return g===null||g.tag!==4||g.stateNode.containerInfo!==_.containerInfo||g.stateNode.implementation!==_.implementation?(g=ru(_,u.mode,M),g.return=u,g):(g=r(g,_.children||[]),g.return=u,g)}function d(u,g,_,M,R){return g===null||g.tag!==7?(g=Fr(_,u.mode,M,R),g.return=u,g):(g=r(g,_),g.return=u,g)}function f(u,g,_){if(typeof g=="string"&&g!==""||typeof g=="number")return g=iu(""+g,u.mode,_),g.return=u,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case bo:return _=Tl(g.type,g.key,g.props,null,u.mode,_),_.ref=pa(u,null,g),_.return=u,_;case gs:return g=ru(g,u.mode,_),g.return=u,g;case Yi:var M=g._init;return f(u,M(g._payload),_)}if(Ca(g)||ca(g))return g=Fr(g,u.mode,_,null),g.return=u,g;ko(u,g)}return null}function h(u,g,_,M){var R=g!==null?g.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return R!==null?null:o(u,g,""+_,M);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case bo:return _.key===R?l(u,g,_,M):null;case gs:return _.key===R?c(u,g,_,M):null;case Yi:return R=_._init,h(u,g,R(_._payload),M)}if(Ca(_)||ca(_))return R!==null?null:d(u,g,_,M,null);ko(u,_)}return null}function p(u,g,_,M,R){if(typeof M=="string"&&M!==""||typeof M=="number")return u=u.get(_)||null,o(g,u,""+M,R);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case bo:return u=u.get(M.key===null?_:M.key)||null,l(g,u,M,R);case gs:return u=u.get(M.key===null?_:M.key)||null,c(g,u,M,R);case Yi:var w=M._init;return p(u,g,_,w(M._payload),R)}if(Ca(M)||ca(M))return u=u.get(_)||null,d(g,u,M,R,null);ko(g,M)}return null}function m(u,g,_,M){for(var R=null,w=null,b=g,T=g=0,E=null;b!==null&&T<_.length;T++){b.index>T?(E=b,b=null):E=b.sibling;var x=h(u,b,_[T],M);if(x===null){b===null&&(b=E);break}t&&b&&x.alternate===null&&e(u,b),g=s(x,g,T),w===null?R=x:w.sibling=x,w=x,b=E}if(T===_.length)return n(u,b),_t&&Tr(u,T),R;if(b===null){for(;T<_.length;T++)b=f(u,_[T],M),b!==null&&(g=s(b,g,T),w===null?R=b:w.sibling=b,w=b);return _t&&Tr(u,T),R}for(b=i(u,b);T<_.length;T++)E=p(b,u,T,_[T],M),E!==null&&(t&&E.alternate!==null&&b.delete(E.key===null?T:E.key),g=s(E,g,T),w===null?R=E:w.sibling=E,w=E);return t&&b.forEach(function(S){return e(u,S)}),_t&&Tr(u,T),R}function y(u,g,_,M){var R=ca(_);if(typeof R!="function")throw Error(ce(150));if(_=R.call(_),_==null)throw Error(ce(151));for(var w=R=null,b=g,T=g=0,E=null,x=_.next();b!==null&&!x.done;T++,x=_.next()){b.index>T?(E=b,b=null):E=b.sibling;var S=h(u,b,x.value,M);if(S===null){b===null&&(b=E);break}t&&b&&S.alternate===null&&e(u,b),g=s(S,g,T),w===null?R=S:w.sibling=S,w=S,b=E}if(x.done)return n(u,b),_t&&Tr(u,T),R;if(b===null){for(;!x.done;T++,x=_.next())x=f(u,x.value,M),x!==null&&(g=s(x,g,T),w===null?R=x:w.sibling=x,w=x);return _t&&Tr(u,T),R}for(b=i(u,b);!x.done;T++,x=_.next())x=p(b,u,T,x.value,M),x!==null&&(t&&x.alternate!==null&&b.delete(x.key===null?T:x.key),g=s(x,g,T),w===null?R=x:w.sibling=x,w=x);return t&&b.forEach(function(O){return e(u,O)}),_t&&Tr(u,T),R}function v(u,g,_,M){if(typeof _=="object"&&_!==null&&_.type===vs&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case bo:e:{for(var R=_.key,w=g;w!==null;){if(w.key===R){if(R=_.type,R===vs){if(w.tag===7){n(u,w.sibling),g=r(w,_.props.children),g.return=u,u=g;break e}}else if(w.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===Yi&&hp(R)===w.type){n(u,w.sibling),g=r(w,_.props),g.ref=pa(u,w,_),g.return=u,u=g;break e}n(u,w);break}else e(u,w);w=w.sibling}_.type===vs?(g=Fr(_.props.children,u.mode,M,_.key),g.return=u,u=g):(M=Tl(_.type,_.key,_.props,null,u.mode,M),M.ref=pa(u,g,_),M.return=u,u=M)}return a(u);case gs:e:{for(w=_.key;g!==null;){if(g.key===w)if(g.tag===4&&g.stateNode.containerInfo===_.containerInfo&&g.stateNode.implementation===_.implementation){n(u,g.sibling),g=r(g,_.children||[]),g.return=u,u=g;break e}else{n(u,g);break}else e(u,g);g=g.sibling}g=ru(_,u.mode,M),g.return=u,u=g}return a(u);case Yi:return w=_._init,v(u,g,w(_._payload),M)}if(Ca(_))return m(u,g,_,M);if(ca(_))return y(u,g,_,M);ko(u,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,g!==null&&g.tag===6?(n(u,g.sibling),g=r(g,_),g.return=u,u=g):(n(u,g),g=iu(_,u.mode,M),g.return=u,u=g),a(u)):n(u,g)}return v}var Gs=c0(!0),u0=c0(!1),Yl=mr(null),ql=null,bs=null,Gh=null;function Wh(){Gh=bs=ql=null}function jh(t){var e=Yl.current;gt(Yl),t._currentValue=e}function pd(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Is(t,e){ql=t,Gh=bs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(pn=!0),t.firstContext=null)}function kn(t){var e=t._currentValue;if(Gh!==t)if(t={context:t,memoizedValue:e,next:null},bs===null){if(ql===null)throw Error(ce(308));bs=t,ql.dependencies={lanes:0,firstContext:t}}else bs=bs.next=t;return e}var Lr=null;function Xh(t){Lr===null?Lr=[t]:Lr.push(t)}function d0(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Xh(e)):(n.next=r.next,r.next=n),e.interleaved=n,Pi(t,i)}function Pi(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var qi=!1;function Yh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function h0(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function wi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function sr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,et&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Pi(t,n)}return r=i.interleaved,r===null?(e.next=e,Xh(i)):(e.next=r.next,r.next=e),i.interleaved=e,Pi(t,n)}function xl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Lh(t,n)}}function fp(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function $l(t,e,n,i){var r=t.updateQueue;qi=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,c=l.next;l.next=null,a===null?s=c:a.next=c,a=l;var d=t.alternate;d!==null&&(d=d.updateQueue,o=d.lastBaseUpdate,o!==a&&(o===null?d.firstBaseUpdate=c:o.next=c,d.lastBaseUpdate=l))}if(s!==null){var f=r.baseState;a=0,d=c=l=null,o=s;do{var h=o.lane,p=o.eventTime;if((i&h)===h){d!==null&&(d=d.next={eventTime:p,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var m=t,y=o;switch(h=e,p=n,y.tag){case 1:if(m=y.payload,typeof m=="function"){f=m.call(p,f,h);break e}f=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=y.payload,h=typeof m=="function"?m.call(p,f,h):m,h==null)break e;f=St({},f,h);break e;case 2:qi=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,h=r.effects,h===null?r.effects=[o]:h.push(o))}else p={eventTime:p,lane:h,tag:o.tag,payload:o.payload,callback:o.callback,next:null},d===null?(c=d=p,l=f):d=d.next=p,a|=h;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;h=o,o=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(d===null&&(l=f),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=d,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Gr|=a,t.lanes=a,t.memoizedState=f}}function pp(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(ce(191,r));r.call(i)}}}var ho={},li=mr(ho),Ja=mr(ho),eo=mr(ho);function Dr(t){if(t===ho)throw Error(ce(174));return t}function qh(t,e){switch(ht(eo,e),ht(Ja,t),ht(li,ho),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:qu(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=qu(e,t)}gt(li),ht(li,e)}function Ws(){gt(li),gt(Ja),gt(eo)}function f0(t){Dr(eo.current);var e=Dr(li.current),n=qu(e,t.type);e!==n&&(ht(Ja,t),ht(li,n))}function $h(t){Ja.current===t&&(gt(li),gt(Ja))}var yt=mr(0);function Kl(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Zc=[];function Kh(){for(var t=0;t<Zc.length;t++)Zc[t]._workInProgressVersionPrimary=null;Zc.length=0}var Sl=Ii.ReactCurrentDispatcher,Qc=Ii.ReactCurrentBatchConfig,Vr=0,xt=null,Dt=null,Ot=null,Zl=!1,Oa=!1,to=0,By=0;function jt(){throw Error(ce(321))}function Zh(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Qn(t[n],e[n]))return!1;return!0}function Qh(t,e,n,i,r,s){if(Vr=s,xt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Sl.current=t===null||t.memoizedState===null?Wy:jy,t=n(i,r),Oa){s=0;do{if(Oa=!1,to=0,25<=s)throw Error(ce(301));s+=1,Ot=Dt=null,e.updateQueue=null,Sl.current=Xy,t=n(i,r)}while(Oa)}if(Sl.current=Ql,e=Dt!==null&&Dt.next!==null,Vr=0,Ot=Dt=xt=null,Zl=!1,e)throw Error(ce(300));return t}function Jh(){var t=to!==0;return to=0,t}function ii(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ot===null?xt.memoizedState=Ot=t:Ot=Ot.next=t,Ot}function Fn(){if(Dt===null){var t=xt.alternate;t=t!==null?t.memoizedState:null}else t=Dt.next;var e=Ot===null?xt.memoizedState:Ot.next;if(e!==null)Ot=e,Dt=t;else{if(t===null)throw Error(ce(310));Dt=t,t={memoizedState:Dt.memoizedState,baseState:Dt.baseState,baseQueue:Dt.baseQueue,queue:Dt.queue,next:null},Ot===null?xt.memoizedState=Ot=t:Ot=Ot.next=t}return Ot}function no(t,e){return typeof e=="function"?e(t):e}function Jc(t){var e=Fn(),n=e.queue;if(n===null)throw Error(ce(311));n.lastRenderedReducer=t;var i=Dt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,c=s;do{var d=c.lane;if((Vr&d)===d)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var f={lane:d,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(o=l=f,a=i):l=l.next=f,xt.lanes|=d,Gr|=d}c=c.next}while(c!==null&&c!==s);l===null?a=i:l.next=o,Qn(i,e.memoizedState)||(pn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,xt.lanes|=s,Gr|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function eu(t){var e=Fn(),n=e.queue;if(n===null)throw Error(ce(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);Qn(s,e.memoizedState)||(pn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function p0(){}function m0(t,e){var n=xt,i=Fn(),r=e(),s=!Qn(i.memoizedState,r);if(s&&(i.memoizedState=r,pn=!0),i=i.queue,ef(_0.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||Ot!==null&&Ot.memoizedState.tag&1){if(n.flags|=2048,io(9,v0.bind(null,n,i,r,e),void 0,null),zt===null)throw Error(ce(349));Vr&30||g0(n,e,r)}return r}function g0(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=xt.updateQueue,e===null?(e={lastEffect:null,stores:null},xt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function v0(t,e,n,i){e.value=n,e.getSnapshot=i,y0(e)&&x0(t)}function _0(t,e,n){return n(function(){y0(e)&&x0(t)})}function y0(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Qn(t,n)}catch{return!0}}function x0(t){var e=Pi(t,1);e!==null&&Kn(e,t,1,-1)}function mp(t){var e=ii();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:no,lastRenderedState:t},e.queue=t,t=t.dispatch=Gy.bind(null,xt,t),[e.memoizedState,t]}function io(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=xt.updateQueue,e===null?(e={lastEffect:null,stores:null},xt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function S0(){return Fn().memoizedState}function Ml(t,e,n,i){var r=ii();xt.flags|=t,r.memoizedState=io(1|e,n,void 0,i===void 0?null:i)}function gc(t,e,n,i){var r=Fn();i=i===void 0?null:i;var s=void 0;if(Dt!==null){var a=Dt.memoizedState;if(s=a.destroy,i!==null&&Zh(i,a.deps)){r.memoizedState=io(e,n,s,i);return}}xt.flags|=t,r.memoizedState=io(1|e,n,s,i)}function gp(t,e){return Ml(8390656,8,t,e)}function ef(t,e){return gc(2048,8,t,e)}function M0(t,e){return gc(4,2,t,e)}function E0(t,e){return gc(4,4,t,e)}function w0(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function b0(t,e,n){return n=n!=null?n.concat([t]):null,gc(4,4,w0.bind(null,e,t),n)}function tf(){}function T0(t,e){var n=Fn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Zh(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function A0(t,e){var n=Fn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Zh(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function C0(t,e,n){return Vr&21?(Qn(n,e)||(n=Dg(),xt.lanes|=n,Gr|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,pn=!0),t.memoizedState=n)}function Hy(t,e){var n=st;st=n!==0&&4>n?n:4,t(!0);var i=Qc.transition;Qc.transition={};try{t(!1),e()}finally{st=n,Qc.transition=i}}function R0(){return Fn().memoizedState}function Vy(t,e,n){var i=or(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},P0(t))N0(e,n);else if(n=d0(t,e,n,i),n!==null){var r=tn();Kn(n,t,i,r),L0(n,e,i)}}function Gy(t,e,n){var i=or(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(P0(t))N0(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,Qn(o,a)){var l=e.interleaved;l===null?(r.next=r,Xh(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=d0(t,e,r,i),n!==null&&(r=tn(),Kn(n,t,i,r),L0(n,e,i))}}function P0(t){var e=t.alternate;return t===xt||e!==null&&e===xt}function N0(t,e){Oa=Zl=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function L0(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Lh(t,n)}}var Ql={readContext:kn,useCallback:jt,useContext:jt,useEffect:jt,useImperativeHandle:jt,useInsertionEffect:jt,useLayoutEffect:jt,useMemo:jt,useReducer:jt,useRef:jt,useState:jt,useDebugValue:jt,useDeferredValue:jt,useTransition:jt,useMutableSource:jt,useSyncExternalStore:jt,useId:jt,unstable_isNewReconciler:!1},Wy={readContext:kn,useCallback:function(t,e){return ii().memoizedState=[t,e===void 0?null:e],t},useContext:kn,useEffect:gp,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Ml(4194308,4,w0.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Ml(4194308,4,t,e)},useInsertionEffect:function(t,e){return Ml(4,2,t,e)},useMemo:function(t,e){var n=ii();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=ii();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=Vy.bind(null,xt,t),[i.memoizedState,t]},useRef:function(t){var e=ii();return t={current:t},e.memoizedState=t},useState:mp,useDebugValue:tf,useDeferredValue:function(t){return ii().memoizedState=t},useTransition:function(){var t=mp(!1),e=t[0];return t=Hy.bind(null,t[1]),ii().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=xt,r=ii();if(_t){if(n===void 0)throw Error(ce(407));n=n()}else{if(n=e(),zt===null)throw Error(ce(349));Vr&30||g0(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,gp(_0.bind(null,i,s,t),[t]),i.flags|=2048,io(9,v0.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=ii(),e=zt.identifierPrefix;if(_t){var n=xi,i=yi;n=(i&~(1<<32-$n(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=to++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=By++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},jy={readContext:kn,useCallback:T0,useContext:kn,useEffect:ef,useImperativeHandle:b0,useInsertionEffect:M0,useLayoutEffect:E0,useMemo:A0,useReducer:Jc,useRef:S0,useState:function(){return Jc(no)},useDebugValue:tf,useDeferredValue:function(t){var e=Fn();return C0(e,Dt.memoizedState,t)},useTransition:function(){var t=Jc(no)[0],e=Fn().memoizedState;return[t,e]},useMutableSource:p0,useSyncExternalStore:m0,useId:R0,unstable_isNewReconciler:!1},Xy={readContext:kn,useCallback:T0,useContext:kn,useEffect:ef,useImperativeHandle:b0,useInsertionEffect:M0,useLayoutEffect:E0,useMemo:A0,useReducer:eu,useRef:S0,useState:function(){return eu(no)},useDebugValue:tf,useDeferredValue:function(t){var e=Fn();return Dt===null?e.memoizedState=t:C0(e,Dt.memoizedState,t)},useTransition:function(){var t=eu(no)[0],e=Fn().memoizedState;return[t,e]},useMutableSource:p0,useSyncExternalStore:m0,useId:R0,unstable_isNewReconciler:!1};function Wn(t,e){if(t&&t.defaultProps){e=St({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function md(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:St({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var vc={isMounted:function(t){return(t=t._reactInternals)?$r(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=tn(),r=or(t),s=wi(i,r);s.payload=e,n!=null&&(s.callback=n),e=sr(t,s,r),e!==null&&(Kn(e,t,r,i),xl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=tn(),r=or(t),s=wi(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=sr(t,s,r),e!==null&&(Kn(e,t,r,i),xl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=tn(),i=or(t),r=wi(n,i);r.tag=2,e!=null&&(r.callback=e),e=sr(t,r,i),e!==null&&(Kn(e,t,i,n),xl(e,t,i))}};function vp(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!$a(n,i)||!$a(r,s):!0}function D0(t,e,n){var i=!1,r=hr,s=e.contextType;return typeof s=="object"&&s!==null?s=kn(s):(r=gn(e)?Br:Kt.current,i=e.contextTypes,s=(i=i!=null)?Hs(t,r):hr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=vc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function _p(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&vc.enqueueReplaceState(e,e.state,null)}function gd(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Yh(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=kn(s):(s=gn(e)?Br:Kt.current,r.context=Hs(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(md(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&vc.enqueueReplaceState(r,r.state,null),$l(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function js(t,e){try{var n="",i=e;do n+=x_(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function tu(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function vd(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var Yy=typeof WeakMap=="function"?WeakMap:Map;function I0(t,e,n){n=wi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){ec||(ec=!0,Ad=i),vd(t,e)},n}function U0(t,e,n){n=wi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){vd(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){vd(t,e),typeof i!="function"&&(ar===null?ar=new Set([this]):ar.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function yp(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new Yy;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=ox.bind(null,t,e,n),e.then(t,t))}function xp(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Sp(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=wi(-1,1),e.tag=2,sr(n,e,1))),n.lanes|=1),t)}var qy=Ii.ReactCurrentOwner,pn=!1;function Qt(t,e,n,i){e.child=t===null?u0(e,null,n,i):Gs(e,t.child,n,i)}function Mp(t,e,n,i,r){n=n.render;var s=e.ref;return Is(e,r),i=Qh(t,e,n,i,s,r),n=Jh(),t!==null&&!pn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ni(t,e,r)):(_t&&n&&Bh(e),e.flags|=1,Qt(t,e,i,r),e.child)}function Ep(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!uf(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,k0(t,e,s,i,r)):(t=Tl(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:$a,n(a,i)&&t.ref===e.ref)return Ni(t,e,r)}return e.flags|=1,t=lr(s,i),t.ref=e.ref,t.return=e,e.child=t}function k0(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if($a(s,i)&&t.ref===e.ref)if(pn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(pn=!0);else return e.lanes=t.lanes,Ni(t,e,r)}return _d(t,e,n,i,r)}function F0(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},ht(As,Mn),Mn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,ht(As,Mn),Mn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,ht(As,Mn),Mn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,ht(As,Mn),Mn|=i;return Qt(t,e,r,n),e.child}function O0(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function _d(t,e,n,i,r){var s=gn(n)?Br:Kt.current;return s=Hs(e,s),Is(e,r),n=Qh(t,e,n,i,s,r),i=Jh(),t!==null&&!pn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ni(t,e,r)):(_t&&i&&Bh(e),e.flags|=1,Qt(t,e,n,r),e.child)}function wp(t,e,n,i,r){if(gn(n)){var s=!0;Wl(e)}else s=!1;if(Is(e,r),e.stateNode===null)El(t,e),D0(e,n,i),gd(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,c=n.contextType;typeof c=="object"&&c!==null?c=kn(c):(c=gn(n)?Br:Kt.current,c=Hs(e,c));var d=n.getDerivedStateFromProps,f=typeof d=="function"||typeof a.getSnapshotBeforeUpdate=="function";f||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==c)&&_p(e,a,i,c),qi=!1;var h=e.memoizedState;a.state=h,$l(e,i,a,r),l=e.memoizedState,o!==i||h!==l||mn.current||qi?(typeof d=="function"&&(md(e,n,d,i),l=e.memoizedState),(o=qi||vp(e,n,o,i,h,l,c))?(f||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=c,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,h0(t,e),o=e.memoizedProps,c=e.type===e.elementType?o:Wn(e.type,o),a.props=c,f=e.pendingProps,h=a.context,l=n.contextType,typeof l=="object"&&l!==null?l=kn(l):(l=gn(n)?Br:Kt.current,l=Hs(e,l));var p=n.getDerivedStateFromProps;(d=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==f||h!==l)&&_p(e,a,i,l),qi=!1,h=e.memoizedState,a.state=h,$l(e,i,a,r);var m=e.memoizedState;o!==f||h!==m||mn.current||qi?(typeof p=="function"&&(md(e,n,p,i),m=e.memoizedState),(c=qi||vp(e,n,c,i,h,m,l)||!1)?(d||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,m,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,m,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),a.props=i,a.state=m,a.context=l,i=c):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),i=!1)}return yd(t,e,n,i,s,r)}function yd(t,e,n,i,r,s){O0(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&cp(e,n,!1),Ni(t,e,s);i=e.stateNode,qy.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=Gs(e,t.child,null,s),e.child=Gs(e,null,o,s)):Qt(t,e,o,s),e.memoizedState=i.state,r&&cp(e,n,!0),e.child}function z0(t){var e=t.stateNode;e.pendingContext?lp(t,e.pendingContext,e.pendingContext!==e.context):e.context&&lp(t,e.context,!1),qh(t,e.containerInfo)}function bp(t,e,n,i,r){return Vs(),Vh(r),e.flags|=256,Qt(t,e,n,i),e.child}var xd={dehydrated:null,treeContext:null,retryLane:0};function Sd(t){return{baseLanes:t,cachePool:null,transitions:null}}function B0(t,e,n){var i=e.pendingProps,r=yt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),ht(yt,r&1),t===null)return fd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=xc(a,i,0,null),t=Fr(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Sd(n),e.memoizedState=xd,t):nf(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return $y(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=lr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=lr(o,s):(s=Fr(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?Sd(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=xd,i}return s=t.child,t=s.sibling,i=lr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function nf(t,e){return e=xc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Fo(t,e,n,i){return i!==null&&Vh(i),Gs(e,t.child,null,n),t=nf(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function $y(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=tu(Error(ce(422))),Fo(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=xc({mode:"visible",children:i.children},r,0,null),s=Fr(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Gs(e,t.child,null,a),e.child.memoizedState=Sd(a),e.memoizedState=xd,s);if(!(e.mode&1))return Fo(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(ce(419)),i=tu(s,i,void 0),Fo(t,e,a,i)}if(o=(a&t.childLanes)!==0,pn||o){if(i=zt,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Pi(t,r),Kn(i,t,r,-1))}return cf(),i=tu(Error(ce(421))),Fo(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=lx.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,En=rr(r.nextSibling),wn=e,_t=!0,Xn=null,t!==null&&(Ln[Dn++]=yi,Ln[Dn++]=xi,Ln[Dn++]=Hr,yi=t.id,xi=t.overflow,Hr=e),e=nf(e,i.children),e.flags|=4096,e)}function Tp(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),pd(t.return,e,n)}function nu(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function H0(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Qt(t,e,i.children,n),i=yt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Tp(t,n,e);else if(t.tag===19)Tp(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(ht(yt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Kl(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),nu(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Kl(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}nu(e,!0,n,null,s);break;case"together":nu(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function El(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Ni(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Gr|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(ce(153));if(e.child!==null){for(t=e.child,n=lr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=lr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function Ky(t,e,n){switch(e.tag){case 3:z0(e),Vs();break;case 5:f0(e);break;case 1:gn(e.type)&&Wl(e);break;case 4:qh(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;ht(Yl,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(ht(yt,yt.current&1),e.flags|=128,null):n&e.child.childLanes?B0(t,e,n):(ht(yt,yt.current&1),t=Ni(t,e,n),t!==null?t.sibling:null);ht(yt,yt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return H0(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),ht(yt,yt.current),i)break;return null;case 22:case 23:return e.lanes=0,F0(t,e,n)}return Ni(t,e,n)}var V0,Md,G0,W0;V0=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Md=function(){};G0=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Dr(li.current);var s=null;switch(n){case"input":r=Wu(t,r),i=Wu(t,i),s=[];break;case"select":r=St({},r,{value:void 0}),i=St({},i,{value:void 0}),s=[];break;case"textarea":r=Yu(t,r),i=Yu(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Vl)}$u(n,i);var a;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var o=r[c];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Va.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(o=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==o&&(l!=null||o!=null))if(c==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(n||(n={}),n[a]=l[a])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Va.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&mt("scroll",t),s||o===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};W0=function(t,e,n,i){n!==i&&(e.flags|=4)};function ma(t,e){if(!_t)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Xt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function Zy(t,e,n){var i=e.pendingProps;switch(Hh(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Xt(e),null;case 1:return gn(e.type)&&Gl(),Xt(e),null;case 3:return i=e.stateNode,Ws(),gt(mn),gt(Kt),Kh(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Uo(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Xn!==null&&(Pd(Xn),Xn=null))),Md(t,e),Xt(e),null;case 5:$h(e);var r=Dr(eo.current);if(n=e.type,t!==null&&e.stateNode!=null)G0(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ce(166));return Xt(e),null}if(t=Dr(li.current),Uo(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[si]=e,i[Qa]=s,t=(e.mode&1)!==0,n){case"dialog":mt("cancel",i),mt("close",i);break;case"iframe":case"object":case"embed":mt("load",i);break;case"video":case"audio":for(r=0;r<Pa.length;r++)mt(Pa[r],i);break;case"source":mt("error",i);break;case"img":case"image":case"link":mt("error",i),mt("load",i);break;case"details":mt("toggle",i);break;case"input":Uf(i,s),mt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},mt("invalid",i);break;case"textarea":Ff(i,s),mt("invalid",i)}$u(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&Io(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&Io(i.textContent,o,t),r=["children",""+o]):Va.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&mt("scroll",i)}switch(n){case"input":To(i),kf(i,s,!0);break;case"textarea":To(i),Of(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Vl)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=_g(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[si]=e,t[Qa]=i,V0(t,e,!1,!1),e.stateNode=t;e:{switch(a=Ku(n,i),n){case"dialog":mt("cancel",t),mt("close",t),r=i;break;case"iframe":case"object":case"embed":mt("load",t),r=i;break;case"video":case"audio":for(r=0;r<Pa.length;r++)mt(Pa[r],t);r=i;break;case"source":mt("error",t),r=i;break;case"img":case"image":case"link":mt("error",t),mt("load",t),r=i;break;case"details":mt("toggle",t),r=i;break;case"input":Uf(t,i),r=Wu(t,i),mt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=St({},i,{value:void 0}),mt("invalid",t);break;case"textarea":Ff(t,i),r=Yu(t,i),mt("invalid",t);break;default:r=i}$u(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?Sg(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&yg(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Ga(t,l):typeof l=="number"&&Ga(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Va.hasOwnProperty(s)?l!=null&&s==="onScroll"&&mt("scroll",t):l!=null&&Th(t,s,l,a))}switch(n){case"input":To(t),kf(t,i,!1);break;case"textarea":To(t),Of(t);break;case"option":i.value!=null&&t.setAttribute("value",""+dr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Ps(t,!!i.multiple,s,!1):i.defaultValue!=null&&Ps(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Vl)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Xt(e),null;case 6:if(t&&e.stateNode!=null)W0(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ce(166));if(n=Dr(eo.current),Dr(li.current),Uo(e)){if(i=e.stateNode,n=e.memoizedProps,i[si]=e,(s=i.nodeValue!==n)&&(t=wn,t!==null))switch(t.tag){case 3:Io(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Io(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[si]=e,e.stateNode=i}return Xt(e),null;case 13:if(gt(yt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(_t&&En!==null&&e.mode&1&&!(e.flags&128))l0(),Vs(),e.flags|=98560,s=!1;else if(s=Uo(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(ce(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ce(317));s[si]=e}else Vs(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Xt(e),s=!1}else Xn!==null&&(Pd(Xn),Xn=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||yt.current&1?It===0&&(It=3):cf())),e.updateQueue!==null&&(e.flags|=4),Xt(e),null);case 4:return Ws(),Md(t,e),t===null&&Ka(e.stateNode.containerInfo),Xt(e),null;case 10:return jh(e.type._context),Xt(e),null;case 17:return gn(e.type)&&Gl(),Xt(e),null;case 19:if(gt(yt),s=e.memoizedState,s===null)return Xt(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)ma(s,!1);else{if(It!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=Kl(t),a!==null){for(e.flags|=128,ma(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return ht(yt,yt.current&1|2),e.child}t=t.sibling}s.tail!==null&&bt()>Xs&&(e.flags|=128,i=!0,ma(s,!1),e.lanes=4194304)}else{if(!i)if(t=Kl(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),ma(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!_t)return Xt(e),null}else 2*bt()-s.renderingStartTime>Xs&&n!==1073741824&&(e.flags|=128,i=!0,ma(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=bt(),e.sibling=null,n=yt.current,ht(yt,i?n&1|2:n&1),e):(Xt(e),null);case 22:case 23:return lf(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Mn&1073741824&&(Xt(e),e.subtreeFlags&6&&(e.flags|=8192)):Xt(e),null;case 24:return null;case 25:return null}throw Error(ce(156,e.tag))}function Qy(t,e){switch(Hh(e),e.tag){case 1:return gn(e.type)&&Gl(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ws(),gt(mn),gt(Kt),Kh(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return $h(e),null;case 13:if(gt(yt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ce(340));Vs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return gt(yt),null;case 4:return Ws(),null;case 10:return jh(e.type._context),null;case 22:case 23:return lf(),null;case 24:return null;default:return null}}var Oo=!1,$t=!1,Jy=typeof WeakSet=="function"?WeakSet:Set,be=null;function Ts(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Et(t,e,i)}else n.current=null}function Ed(t,e,n){try{n()}catch(i){Et(t,e,i)}}var Ap=!1;function ex(t,e){if(ad=zl,t=$g(),zh(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,l=-1,c=0,d=0,f=t,h=null;t:for(;;){for(var p;f!==n||r!==0&&f.nodeType!==3||(o=a+r),f!==s||i!==0&&f.nodeType!==3||(l=a+i),f.nodeType===3&&(a+=f.nodeValue.length),(p=f.firstChild)!==null;)h=f,f=p;for(;;){if(f===t)break t;if(h===n&&++c===r&&(o=a),h===s&&++d===i&&(l=a),(p=f.nextSibling)!==null)break;f=h,h=f.parentNode}f=p}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(od={focusedElem:t,selectionRange:n},zl=!1,be=e;be!==null;)if(e=be,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,be=t;else for(;be!==null;){e=be;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var y=m.memoizedProps,v=m.memoizedState,u=e.stateNode,g=u.getSnapshotBeforeUpdate(e.elementType===e.type?y:Wn(e.type,y),v);u.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ce(163))}}catch(M){Et(e,e.return,M)}if(t=e.sibling,t!==null){t.return=e.return,be=t;break}be=e.return}return m=Ap,Ap=!1,m}function za(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Ed(e,n,s)}r=r.next}while(r!==i)}}function _c(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function wd(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function j0(t){var e=t.alternate;e!==null&&(t.alternate=null,j0(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[si],delete e[Qa],delete e[ud],delete e[ky],delete e[Fy])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function X0(t){return t.tag===5||t.tag===3||t.tag===4}function Cp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||X0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function bd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Vl));else if(i!==4&&(t=t.child,t!==null))for(bd(t,e,n),t=t.sibling;t!==null;)bd(t,e,n),t=t.sibling}function Td(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Td(t,e,n),t=t.sibling;t!==null;)Td(t,e,n),t=t.sibling}var Bt=null,jn=!1;function Oi(t,e,n){for(n=n.child;n!==null;)Y0(t,e,n),n=n.sibling}function Y0(t,e,n){if(oi&&typeof oi.onCommitFiberUnmount=="function")try{oi.onCommitFiberUnmount(uc,n)}catch{}switch(n.tag){case 5:$t||Ts(n,e);case 6:var i=Bt,r=jn;Bt=null,Oi(t,e,n),Bt=i,jn=r,Bt!==null&&(jn?(t=Bt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Bt.removeChild(n.stateNode));break;case 18:Bt!==null&&(jn?(t=Bt,n=n.stateNode,t.nodeType===8?$c(t.parentNode,n):t.nodeType===1&&$c(t,n),Ya(t)):$c(Bt,n.stateNode));break;case 4:i=Bt,r=jn,Bt=n.stateNode.containerInfo,jn=!0,Oi(t,e,n),Bt=i,jn=r;break;case 0:case 11:case 14:case 15:if(!$t&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&Ed(n,e,a),r=r.next}while(r!==i)}Oi(t,e,n);break;case 1:if(!$t&&(Ts(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){Et(n,e,o)}Oi(t,e,n);break;case 21:Oi(t,e,n);break;case 22:n.mode&1?($t=(i=$t)||n.memoizedState!==null,Oi(t,e,n),$t=i):Oi(t,e,n);break;default:Oi(t,e,n)}}function Rp(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new Jy),e.forEach(function(i){var r=cx.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Bn(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:Bt=o.stateNode,jn=!1;break e;case 3:Bt=o.stateNode.containerInfo,jn=!0;break e;case 4:Bt=o.stateNode.containerInfo,jn=!0;break e}o=o.return}if(Bt===null)throw Error(ce(160));Y0(s,a,r),Bt=null,jn=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Et(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)q0(e,t),e=e.sibling}function q0(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Bn(e,t),ni(t),i&4){try{za(3,t,t.return),_c(3,t)}catch(y){Et(t,t.return,y)}try{za(5,t,t.return)}catch(y){Et(t,t.return,y)}}break;case 1:Bn(e,t),ni(t),i&512&&n!==null&&Ts(n,n.return);break;case 5:if(Bn(e,t),ni(t),i&512&&n!==null&&Ts(n,n.return),t.flags&32){var r=t.stateNode;try{Ga(r,"")}catch(y){Et(t,t.return,y)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&gg(r,s),Ku(o,a);var c=Ku(o,s);for(a=0;a<l.length;a+=2){var d=l[a],f=l[a+1];d==="style"?Sg(r,f):d==="dangerouslySetInnerHTML"?yg(r,f):d==="children"?Ga(r,f):Th(r,d,f,c)}switch(o){case"input":ju(r,s);break;case"textarea":vg(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Ps(r,!!s.multiple,p,!1):h!==!!s.multiple&&(s.defaultValue!=null?Ps(r,!!s.multiple,s.defaultValue,!0):Ps(r,!!s.multiple,s.multiple?[]:"",!1))}r[Qa]=s}catch(y){Et(t,t.return,y)}}break;case 6:if(Bn(e,t),ni(t),i&4){if(t.stateNode===null)throw Error(ce(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(y){Et(t,t.return,y)}}break;case 3:if(Bn(e,t),ni(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Ya(e.containerInfo)}catch(y){Et(t,t.return,y)}break;case 4:Bn(e,t),ni(t);break;case 13:Bn(e,t),ni(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(af=bt())),i&4&&Rp(t);break;case 22:if(d=n!==null&&n.memoizedState!==null,t.mode&1?($t=(c=$t)||d,Bn(e,t),$t=c):Bn(e,t),ni(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!d&&t.mode&1)for(be=t,d=t.child;d!==null;){for(f=be=d;be!==null;){switch(h=be,p=h.child,h.tag){case 0:case 11:case 14:case 15:za(4,h,h.return);break;case 1:Ts(h,h.return);var m=h.stateNode;if(typeof m.componentWillUnmount=="function"){i=h,n=h.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(y){Et(i,n,y)}}break;case 5:Ts(h,h.return);break;case 22:if(h.memoizedState!==null){Np(f);continue}}p!==null?(p.return=h,be=p):Np(f)}d=d.sibling}e:for(d=null,f=t;;){if(f.tag===5){if(d===null){d=f;try{r=f.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=f.stateNode,l=f.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=xg("display",a))}catch(y){Et(t,t.return,y)}}}else if(f.tag===6){if(d===null)try{f.stateNode.nodeValue=c?"":f.memoizedProps}catch(y){Et(t,t.return,y)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;d===f&&(d=null),f=f.return}d===f&&(d=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Bn(e,t),ni(t),i&4&&Rp(t);break;case 21:break;default:Bn(e,t),ni(t)}}function ni(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(X0(n)){var i=n;break e}n=n.return}throw Error(ce(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ga(r,""),i.flags&=-33);var s=Cp(t);Td(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=Cp(t);bd(t,o,a);break;default:throw Error(ce(161))}}catch(l){Et(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function tx(t,e,n){be=t,$0(t)}function $0(t,e,n){for(var i=(t.mode&1)!==0;be!==null;){var r=be,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||Oo;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||$t;o=Oo;var c=$t;if(Oo=a,($t=l)&&!c)for(be=r;be!==null;)a=be,l=a.child,a.tag===22&&a.memoizedState!==null?Lp(r):l!==null?(l.return=a,be=l):Lp(r);for(;s!==null;)be=s,$0(s),s=s.sibling;be=r,Oo=o,$t=c}Pp(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,be=s):Pp(t)}}function Pp(t){for(;be!==null;){var e=be;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:$t||_c(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!$t)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Wn(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&pp(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}pp(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var d=c.memoizedState;if(d!==null){var f=d.dehydrated;f!==null&&Ya(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ce(163))}$t||e.flags&512&&wd(e)}catch(h){Et(e,e.return,h)}}if(e===t){be=null;break}if(n=e.sibling,n!==null){n.return=e.return,be=n;break}be=e.return}}function Np(t){for(;be!==null;){var e=be;if(e===t){be=null;break}var n=e.sibling;if(n!==null){n.return=e.return,be=n;break}be=e.return}}function Lp(t){for(;be!==null;){var e=be;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{_c(4,e)}catch(l){Et(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Et(e,r,l)}}var s=e.return;try{wd(e)}catch(l){Et(e,s,l)}break;case 5:var a=e.return;try{wd(e)}catch(l){Et(e,a,l)}}}catch(l){Et(e,e.return,l)}if(e===t){be=null;break}var o=e.sibling;if(o!==null){o.return=e.return,be=o;break}be=e.return}}var nx=Math.ceil,Jl=Ii.ReactCurrentDispatcher,rf=Ii.ReactCurrentOwner,Un=Ii.ReactCurrentBatchConfig,et=0,zt=null,Pt=null,Vt=0,Mn=0,As=mr(0),It=0,ro=null,Gr=0,yc=0,sf=0,Ba=null,hn=null,af=0,Xs=1/0,vi=null,ec=!1,Ad=null,ar=null,zo=!1,er=null,tc=0,Ha=0,Cd=null,wl=-1,bl=0;function tn(){return et&6?bt():wl!==-1?wl:wl=bt()}function or(t){return t.mode&1?et&2&&Vt!==0?Vt&-Vt:zy.transition!==null?(bl===0&&(bl=Dg()),bl):(t=st,t!==0||(t=window.event,t=t===void 0?16:Bg(t.type)),t):1}function Kn(t,e,n,i){if(50<Ha)throw Ha=0,Cd=null,Error(ce(185));lo(t,n,i),(!(et&2)||t!==zt)&&(t===zt&&(!(et&2)&&(yc|=n),It===4&&Zi(t,Vt)),vn(t,i),n===1&&et===0&&!(e.mode&1)&&(Xs=bt()+500,mc&&gr()))}function vn(t,e){var n=t.callbackNode;z_(t,e);var i=Ol(t,t===zt?Vt:0);if(i===0)n!==null&&Hf(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Hf(n),e===1)t.tag===0?Oy(Dp.bind(null,t)):s0(Dp.bind(null,t)),Iy(function(){!(et&6)&&gr()}),n=null;else{switch(Ig(i)){case 1:n=Nh;break;case 4:n=Ng;break;case 16:n=Fl;break;case 536870912:n=Lg;break;default:n=Fl}n=iv(n,K0.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function K0(t,e){if(wl=-1,bl=0,et&6)throw Error(ce(327));var n=t.callbackNode;if(Us()&&t.callbackNode!==n)return null;var i=Ol(t,t===zt?Vt:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=nc(t,i);else{e=i;var r=et;et|=2;var s=Q0();(zt!==t||Vt!==e)&&(vi=null,Xs=bt()+500,kr(t,e));do try{sx();break}catch(o){Z0(t,o)}while(!0);Wh(),Jl.current=s,et=r,Pt!==null?e=0:(zt=null,Vt=0,e=It)}if(e!==0){if(e===2&&(r=td(t),r!==0&&(i=r,e=Rd(t,r))),e===1)throw n=ro,kr(t,0),Zi(t,i),vn(t,bt()),n;if(e===6)Zi(t,i);else{if(r=t.current.alternate,!(i&30)&&!ix(r)&&(e=nc(t,i),e===2&&(s=td(t),s!==0&&(i=s,e=Rd(t,s))),e===1))throw n=ro,kr(t,0),Zi(t,i),vn(t,bt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(ce(345));case 2:Ar(t,hn,vi);break;case 3:if(Zi(t,i),(i&130023424)===i&&(e=af+500-bt(),10<e)){if(Ol(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){tn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=cd(Ar.bind(null,t,hn,vi),e);break}Ar(t,hn,vi);break;case 4:if(Zi(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-$n(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=bt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*nx(i/1960))-i,10<i){t.timeoutHandle=cd(Ar.bind(null,t,hn,vi),i);break}Ar(t,hn,vi);break;case 5:Ar(t,hn,vi);break;default:throw Error(ce(329))}}}return vn(t,bt()),t.callbackNode===n?K0.bind(null,t):null}function Rd(t,e){var n=Ba;return t.current.memoizedState.isDehydrated&&(kr(t,e).flags|=256),t=nc(t,e),t!==2&&(e=hn,hn=n,e!==null&&Pd(e)),t}function Pd(t){hn===null?hn=t:hn.push.apply(hn,t)}function ix(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Qn(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Zi(t,e){for(e&=~sf,e&=~yc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-$n(e),i=1<<n;t[n]=-1,e&=~i}}function Dp(t){if(et&6)throw Error(ce(327));Us();var e=Ol(t,0);if(!(e&1))return vn(t,bt()),null;var n=nc(t,e);if(t.tag!==0&&n===2){var i=td(t);i!==0&&(e=i,n=Rd(t,i))}if(n===1)throw n=ro,kr(t,0),Zi(t,e),vn(t,bt()),n;if(n===6)throw Error(ce(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Ar(t,hn,vi),vn(t,bt()),null}function of(t,e){var n=et;et|=1;try{return t(e)}finally{et=n,et===0&&(Xs=bt()+500,mc&&gr())}}function Wr(t){er!==null&&er.tag===0&&!(et&6)&&Us();var e=et;et|=1;var n=Un.transition,i=st;try{if(Un.transition=null,st=1,t)return t()}finally{st=i,Un.transition=n,et=e,!(et&6)&&gr()}}function lf(){Mn=As.current,gt(As)}function kr(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,Dy(n)),Pt!==null)for(n=Pt.return;n!==null;){var i=n;switch(Hh(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Gl();break;case 3:Ws(),gt(mn),gt(Kt),Kh();break;case 5:$h(i);break;case 4:Ws();break;case 13:gt(yt);break;case 19:gt(yt);break;case 10:jh(i.type._context);break;case 22:case 23:lf()}n=n.return}if(zt=t,Pt=t=lr(t.current,null),Vt=Mn=e,It=0,ro=null,sf=yc=Gr=0,hn=Ba=null,Lr!==null){for(e=0;e<Lr.length;e++)if(n=Lr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}Lr=null}return t}function Z0(t,e){do{var n=Pt;try{if(Wh(),Sl.current=Ql,Zl){for(var i=xt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Zl=!1}if(Vr=0,Ot=Dt=xt=null,Oa=!1,to=0,rf.current=null,n===null||n.return===null){It=1,ro=e,Pt=null;break}e:{var s=t,a=n.return,o=n,l=e;if(e=Vt,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,d=o,f=d.tag;if(!(d.mode&1)&&(f===0||f===11||f===15)){var h=d.alternate;h?(d.updateQueue=h.updateQueue,d.memoizedState=h.memoizedState,d.lanes=h.lanes):(d.updateQueue=null,d.memoizedState=null)}var p=xp(a);if(p!==null){p.flags&=-257,Sp(p,a,o,s,e),p.mode&1&&yp(s,c,e),e=p,l=c;var m=e.updateQueue;if(m===null){var y=new Set;y.add(l),e.updateQueue=y}else m.add(l);break e}else{if(!(e&1)){yp(s,c,e),cf();break e}l=Error(ce(426))}}else if(_t&&o.mode&1){var v=xp(a);if(v!==null){!(v.flags&65536)&&(v.flags|=256),Sp(v,a,o,s,e),Vh(js(l,o));break e}}s=l=js(l,o),It!==4&&(It=2),Ba===null?Ba=[s]:Ba.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var u=I0(s,l,e);fp(s,u);break e;case 1:o=l;var g=s.type,_=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(ar===null||!ar.has(_)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=U0(s,o,e);fp(s,M);break e}}s=s.return}while(s!==null)}ev(n)}catch(R){e=R,Pt===n&&n!==null&&(Pt=n=n.return);continue}break}while(!0)}function Q0(){var t=Jl.current;return Jl.current=Ql,t===null?Ql:t}function cf(){(It===0||It===3||It===2)&&(It=4),zt===null||!(Gr&268435455)&&!(yc&268435455)||Zi(zt,Vt)}function nc(t,e){var n=et;et|=2;var i=Q0();(zt!==t||Vt!==e)&&(vi=null,kr(t,e));do try{rx();break}catch(r){Z0(t,r)}while(!0);if(Wh(),et=n,Jl.current=i,Pt!==null)throw Error(ce(261));return zt=null,Vt=0,It}function rx(){for(;Pt!==null;)J0(Pt)}function sx(){for(;Pt!==null&&!P_();)J0(Pt)}function J0(t){var e=nv(t.alternate,t,Mn);t.memoizedProps=t.pendingProps,e===null?ev(t):Pt=e,rf.current=null}function ev(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=Qy(n,e),n!==null){n.flags&=32767,Pt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{It=6,Pt=null;return}}else if(n=Zy(n,e,Mn),n!==null){Pt=n;return}if(e=e.sibling,e!==null){Pt=e;return}Pt=e=t}while(e!==null);It===0&&(It=5)}function Ar(t,e,n){var i=st,r=Un.transition;try{Un.transition=null,st=1,ax(t,e,n,i)}finally{Un.transition=r,st=i}return null}function ax(t,e,n,i){do Us();while(er!==null);if(et&6)throw Error(ce(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(ce(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(B_(t,s),t===zt&&(Pt=zt=null,Vt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||zo||(zo=!0,iv(Fl,function(){return Us(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=Un.transition,Un.transition=null;var a=st;st=1;var o=et;et|=4,rf.current=null,ex(t,n),q0(n,t),Ty(od),zl=!!ad,od=ad=null,t.current=n,tx(n),N_(),et=o,st=a,Un.transition=s}else t.current=n;if(zo&&(zo=!1,er=t,tc=r),s=t.pendingLanes,s===0&&(ar=null),I_(n.stateNode),vn(t,bt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(ec)throw ec=!1,t=Ad,Ad=null,t;return tc&1&&t.tag!==0&&Us(),s=t.pendingLanes,s&1?t===Cd?Ha++:(Ha=0,Cd=t):Ha=0,gr(),null}function Us(){if(er!==null){var t=Ig(tc),e=Un.transition,n=st;try{if(Un.transition=null,st=16>t?16:t,er===null)var i=!1;else{if(t=er,er=null,tc=0,et&6)throw Error(ce(331));var r=et;for(et|=4,be=t.current;be!==null;){var s=be,a=s.child;if(be.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var c=o[l];for(be=c;be!==null;){var d=be;switch(d.tag){case 0:case 11:case 15:za(8,d,s)}var f=d.child;if(f!==null)f.return=d,be=f;else for(;be!==null;){d=be;var h=d.sibling,p=d.return;if(j0(d),d===c){be=null;break}if(h!==null){h.return=p,be=h;break}be=p}}}var m=s.alternate;if(m!==null){var y=m.child;if(y!==null){m.child=null;do{var v=y.sibling;y.sibling=null,y=v}while(y!==null)}}be=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,be=a;else e:for(;be!==null;){if(s=be,s.flags&2048)switch(s.tag){case 0:case 11:case 15:za(9,s,s.return)}var u=s.sibling;if(u!==null){u.return=s.return,be=u;break e}be=s.return}}var g=t.current;for(be=g;be!==null;){a=be;var _=a.child;if(a.subtreeFlags&2064&&_!==null)_.return=a,be=_;else e:for(a=g;be!==null;){if(o=be,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:_c(9,o)}}catch(R){Et(o,o.return,R)}if(o===a){be=null;break e}var M=o.sibling;if(M!==null){M.return=o.return,be=M;break e}be=o.return}}if(et=r,gr(),oi&&typeof oi.onPostCommitFiberRoot=="function")try{oi.onPostCommitFiberRoot(uc,t)}catch{}i=!0}return i}finally{st=n,Un.transition=e}}return!1}function Ip(t,e,n){e=js(n,e),e=I0(t,e,1),t=sr(t,e,1),e=tn(),t!==null&&(lo(t,1,e),vn(t,e))}function Et(t,e,n){if(t.tag===3)Ip(t,t,n);else for(;e!==null;){if(e.tag===3){Ip(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(ar===null||!ar.has(i))){t=js(n,t),t=U0(e,t,1),e=sr(e,t,1),t=tn(),e!==null&&(lo(e,1,t),vn(e,t));break}}e=e.return}}function ox(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=tn(),t.pingedLanes|=t.suspendedLanes&n,zt===t&&(Vt&n)===n&&(It===4||It===3&&(Vt&130023424)===Vt&&500>bt()-af?kr(t,0):sf|=n),vn(t,e)}function tv(t,e){e===0&&(t.mode&1?(e=Ro,Ro<<=1,!(Ro&130023424)&&(Ro=4194304)):e=1);var n=tn();t=Pi(t,e),t!==null&&(lo(t,e,n),vn(t,n))}function lx(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),tv(t,n)}function cx(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(ce(314))}i!==null&&i.delete(e),tv(t,n)}var nv;nv=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||mn.current)pn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return pn=!1,Ky(t,e,n);pn=!!(t.flags&131072)}else pn=!1,_t&&e.flags&1048576&&a0(e,Xl,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;El(t,e),t=e.pendingProps;var r=Hs(e,Kt.current);Is(e,n),r=Qh(null,e,i,t,r,n);var s=Jh();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,gn(i)?(s=!0,Wl(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Yh(e),r.updater=vc,e.stateNode=r,r._reactInternals=e,gd(e,i,t,n),e=yd(null,e,i,!0,s,n)):(e.tag=0,_t&&s&&Bh(e),Qt(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(El(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=dx(i),t=Wn(i,t),r){case 0:e=_d(null,e,i,t,n);break e;case 1:e=wp(null,e,i,t,n);break e;case 11:e=Mp(null,e,i,t,n);break e;case 14:e=Ep(null,e,i,Wn(i.type,t),n);break e}throw Error(ce(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Wn(i,r),_d(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Wn(i,r),wp(t,e,i,r,n);case 3:e:{if(z0(e),t===null)throw Error(ce(387));i=e.pendingProps,s=e.memoizedState,r=s.element,h0(t,e),$l(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=js(Error(ce(423)),e),e=bp(t,e,i,n,r);break e}else if(i!==r){r=js(Error(ce(424)),e),e=bp(t,e,i,n,r);break e}else for(En=rr(e.stateNode.containerInfo.firstChild),wn=e,_t=!0,Xn=null,n=u0(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Vs(),i===r){e=Ni(t,e,n);break e}Qt(t,e,i,n)}e=e.child}return e;case 5:return f0(e),t===null&&fd(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,ld(i,r)?a=null:s!==null&&ld(i,s)&&(e.flags|=32),O0(t,e),Qt(t,e,a,n),e.child;case 6:return t===null&&fd(e),null;case 13:return B0(t,e,n);case 4:return qh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Gs(e,null,i,n):Qt(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Wn(i,r),Mp(t,e,i,r,n);case 7:return Qt(t,e,e.pendingProps,n),e.child;case 8:return Qt(t,e,e.pendingProps.children,n),e.child;case 12:return Qt(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,ht(Yl,i._currentValue),i._currentValue=a,s!==null)if(Qn(s.value,a)){if(s.children===r.children&&!mn.current){e=Ni(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=wi(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var d=c.pending;d===null?l.next=l:(l.next=d.next,d.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),pd(s.return,n,e),o.lanes|=n;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(ce(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),pd(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}Qt(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Is(e,n),r=kn(r),i=i(r),e.flags|=1,Qt(t,e,i,n),e.child;case 14:return i=e.type,r=Wn(i,e.pendingProps),r=Wn(i.type,r),Ep(t,e,i,r,n);case 15:return k0(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Wn(i,r),El(t,e),e.tag=1,gn(i)?(t=!0,Wl(e)):t=!1,Is(e,n),D0(e,i,r),gd(e,i,r,n),yd(null,e,i,!0,t,n);case 19:return H0(t,e,n);case 22:return F0(t,e,n)}throw Error(ce(156,e.tag))};function iv(t,e){return Pg(t,e)}function ux(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function In(t,e,n,i){return new ux(t,e,n,i)}function uf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function dx(t){if(typeof t=="function")return uf(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Ch)return 11;if(t===Rh)return 14}return 2}function lr(t,e){var n=t.alternate;return n===null?(n=In(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Tl(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")uf(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case vs:return Fr(n.children,r,s,e);case Ah:a=8,r|=8;break;case Bu:return t=In(12,n,e,r|2),t.elementType=Bu,t.lanes=s,t;case Hu:return t=In(13,n,e,r),t.elementType=Hu,t.lanes=s,t;case Vu:return t=In(19,n,e,r),t.elementType=Vu,t.lanes=s,t;case fg:return xc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case dg:a=10;break e;case hg:a=9;break e;case Ch:a=11;break e;case Rh:a=14;break e;case Yi:a=16,i=null;break e}throw Error(ce(130,t==null?t:typeof t,""))}return e=In(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Fr(t,e,n,i){return t=In(7,t,i,e),t.lanes=n,t}function xc(t,e,n,i){return t=In(22,t,i,e),t.elementType=fg,t.lanes=n,t.stateNode={isHidden:!1},t}function iu(t,e,n){return t=In(6,t,null,e),t.lanes=n,t}function ru(t,e,n){return e=In(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function hx(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Oc(0),this.expirationTimes=Oc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Oc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function df(t,e,n,i,r,s,a,o,l){return t=new hx(t,e,n,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=In(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Yh(s),t}function fx(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:gs,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function rv(t){if(!t)return hr;t=t._reactInternals;e:{if($r(t)!==t||t.tag!==1)throw Error(ce(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(gn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ce(171))}if(t.tag===1){var n=t.type;if(gn(n))return r0(t,n,e)}return e}function sv(t,e,n,i,r,s,a,o,l){return t=df(n,i,!0,t,r,s,a,o,l),t.context=rv(null),n=t.current,i=tn(),r=or(n),s=wi(i,r),s.callback=e??null,sr(n,s,r),t.current.lanes=r,lo(t,r,i),vn(t,i),t}function Sc(t,e,n,i){var r=e.current,s=tn(),a=or(r);return n=rv(n),e.context===null?e.context=n:e.pendingContext=n,e=wi(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=sr(r,e,a),t!==null&&(Kn(t,r,a,s),xl(t,r,a)),a}function ic(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Up(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function hf(t,e){Up(t,e),(t=t.alternate)&&Up(t,e)}function px(){return null}var av=typeof reportError=="function"?reportError:function(t){console.error(t)};function ff(t){this._internalRoot=t}Mc.prototype.render=ff.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ce(409));Sc(t,e,null,null)};Mc.prototype.unmount=ff.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Wr(function(){Sc(null,t,null,null)}),e[Ri]=null}};function Mc(t){this._internalRoot=t}Mc.prototype.unstable_scheduleHydration=function(t){if(t){var e=Fg();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Ki.length&&e!==0&&e<Ki[n].priority;n++);Ki.splice(n,0,t),n===0&&zg(t)}};function pf(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Ec(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function kp(){}function mx(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=ic(a);s.call(c)}}var a=sv(e,i,t,0,null,!1,!1,"",kp);return t._reactRootContainer=a,t[Ri]=a.current,Ka(t.nodeType===8?t.parentNode:t),Wr(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var c=ic(l);o.call(c)}}var l=df(t,0,!1,null,null,!1,!1,"",kp);return t._reactRootContainer=l,t[Ri]=l.current,Ka(t.nodeType===8?t.parentNode:t),Wr(function(){Sc(e,l,n,i)}),l}function wc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=ic(a);o.call(l)}}Sc(e,a,t,r)}else a=mx(n,e,t,r,i);return ic(a)}Ug=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Ra(e.pendingLanes);n!==0&&(Lh(e,n|1),vn(e,bt()),!(et&6)&&(Xs=bt()+500,gr()))}break;case 13:Wr(function(){var i=Pi(t,1);if(i!==null){var r=tn();Kn(i,t,1,r)}}),hf(t,1)}};Dh=function(t){if(t.tag===13){var e=Pi(t,134217728);if(e!==null){var n=tn();Kn(e,t,134217728,n)}hf(t,134217728)}};kg=function(t){if(t.tag===13){var e=or(t),n=Pi(t,e);if(n!==null){var i=tn();Kn(n,t,e,i)}hf(t,e)}};Fg=function(){return st};Og=function(t,e){var n=st;try{return st=t,e()}finally{st=n}};Qu=function(t,e,n){switch(e){case"input":if(ju(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=pc(i);if(!r)throw Error(ce(90));mg(i),ju(i,r)}}}break;case"textarea":vg(t,n);break;case"select":e=n.value,e!=null&&Ps(t,!!n.multiple,e,!1)}};wg=of;bg=Wr;var gx={usingClientEntryPoint:!1,Events:[uo,Ss,pc,Mg,Eg,of]},ga={findFiberByHostInstance:Nr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},vx={bundleType:ga.bundleType,version:ga.version,rendererPackageName:ga.rendererPackageName,rendererConfig:ga.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ii.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Cg(t),t===null?null:t.stateNode},findFiberByHostInstance:ga.findFiberByHostInstance||px,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Bo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Bo.isDisabled&&Bo.supportsFiber)try{uc=Bo.inject(vx),oi=Bo}catch{}}Tn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=gx;Tn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!pf(e))throw Error(ce(200));return fx(t,e,null,n)};Tn.createRoot=function(t,e){if(!pf(t))throw Error(ce(299));var n=!1,i="",r=av;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=df(t,1,!1,null,null,n,!1,i,r),t[Ri]=e.current,Ka(t.nodeType===8?t.parentNode:t),new ff(e)};Tn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ce(188)):(t=Object.keys(t).join(","),Error(ce(268,t)));return t=Cg(e),t=t===null?null:t.stateNode,t};Tn.flushSync=function(t){return Wr(t)};Tn.hydrate=function(t,e,n){if(!Ec(e))throw Error(ce(200));return wc(null,t,e,!0,n)};Tn.hydrateRoot=function(t,e,n){if(!pf(t))throw Error(ce(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=av;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=sv(e,null,t,1,n??null,r,!1,s,a),t[Ri]=e.current,Ka(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Mc(e)};Tn.render=function(t,e,n){if(!Ec(e))throw Error(ce(200));return wc(null,t,e,!1,n)};Tn.unmountComponentAtNode=function(t){if(!Ec(t))throw Error(ce(40));return t._reactRootContainer?(Wr(function(){wc(null,null,t,!1,function(){t._reactRootContainer=null,t[Ri]=null})}),!0):!1};Tn.unstable_batchedUpdates=of;Tn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Ec(n))throw Error(ce(200));if(t==null||t._reactInternals===void 0)throw Error(ce(38));return wc(t,e,n,!1,i)};Tn.version="18.3.1-next-f1338f8080-20240426";function ov(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ov)}catch(t){console.error(t)}}ov(),og.exports=Tn;var _x=og.exports,Fp=_x;Ou.createRoot=Fp.createRoot,Ou.hydrateRoot=Fp.hydrateRoot;/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mf="170",ks={ROTATE:0,DOLLY:1,PAN:2},Cs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yx=0,Op=1,xx=2,lv=1,Sx=2,gi=3,fr=0,_n=1,en=2,cr=0,Fs=1,ci=2,zp=3,Bp=4,Mx=5,Rr=100,Ex=101,wx=102,bx=103,Tx=104,Ax=200,Cx=201,Rx=202,Px=203,Nd=204,Ld=205,Nx=206,Lx=207,Dx=208,Ix=209,Ux=210,kx=211,Fx=212,Ox=213,zx=214,Dd=0,Id=1,Ud=2,Ys=3,kd=4,Fd=5,Od=6,zd=7,cv=0,Bx=1,Hx=2,ur=0,Vx=1,Gx=2,Wx=3,jx=4,Xx=5,Yx=6,qx=7,uv=300,qs=301,$s=302,Bd=303,Hd=304,bc=306,Vd=1e3,Ir=1001,Gd=1002,Zn=1003,$x=1004,Ho=1005,ai=1006,su=1007,Ur=1008,Li=1009,dv=1010,hv=1011,so=1012,gf=1013,jr=1014,Si=1015,fo=1016,vf=1017,_f=1018,Ks=1020,fv=35902,pv=1021,mv=1022,qn=1023,gv=1024,vv=1025,Os=1026,Zs=1027,_v=1028,yf=1029,yv=1030,xf=1031,Sf=1033,Al=33776,Cl=33777,Rl=33778,Pl=33779,Wd=35840,jd=35841,Xd=35842,Yd=35843,qd=36196,$d=37492,Kd=37496,Zd=37808,Qd=37809,Jd=37810,eh=37811,th=37812,nh=37813,ih=37814,rh=37815,sh=37816,ah=37817,oh=37818,lh=37819,ch=37820,uh=37821,Nl=36492,dh=36494,hh=36495,xv=36283,fh=36284,ph=36285,mh=36286,Kx=3200,Zx=3201,Qx=0,Jx=1,Qi="",Nn="srgb",na="srgb-linear",Tc="linear",ct="srgb",ts=7680,Hp=519,eS=512,tS=513,nS=514,Sv=515,iS=516,rS=517,sS=518,aS=519,Vp=35044,Gp="300 es",Mi=2e3,rc=2001;class Kr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ll=Math.PI/180,gh=180/Math.PI;function po(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yt[t&255]+Yt[t>>8&255]+Yt[t>>16&255]+Yt[t>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[n&63|128]+Yt[n>>8&255]+"-"+Yt[n>>16&255]+Yt[n>>24&255]+Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]).toLowerCase()}function Jt(t,e,n){return Math.max(e,Math.min(n,t))}function oS(t,e){return(t%e+e)%e}function au(t,e,n){return(1-n)*t+n*e}function va(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function cn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const lS={DEG2RAD:Ll};class Ve{constructor(e=0,n=0){Ve.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Jt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class We{constructor(e,n,i,r,s,a,o,l,c){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=n,d[4]=s,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],f=i[7],h=i[2],p=i[5],m=i[8],y=r[0],v=r[3],u=r[6],g=r[1],_=r[4],M=r[7],R=r[2],w=r[5],b=r[8];return s[0]=a*y+o*g+l*R,s[3]=a*v+o*_+l*w,s[6]=a*u+o*M+l*b,s[1]=c*y+d*g+f*R,s[4]=c*v+d*_+f*w,s[7]=c*u+d*M+f*b,s[2]=h*y+p*g+m*R,s[5]=h*v+p*_+m*w,s[8]=h*u+p*M+m*b,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return n*a*d-n*o*c-i*s*d+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],f=d*a-o*c,h=o*l-d*s,p=c*s-a*l,m=n*f+i*h+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/m;return e[0]=f*y,e[1]=(r*c-d*i)*y,e[2]=(o*i-r*a)*y,e[3]=h*y,e[4]=(d*n-r*l)*y,e[5]=(r*s-o*n)*y,e[6]=p*y,e[7]=(i*l-c*n)*y,e[8]=(a*n-i*s)*y,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(ou.makeScale(e,n)),this}rotate(e){return this.premultiply(ou.makeRotation(-e)),this}translate(e,n){return this.premultiply(ou.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ou=new We;function Mv(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function sc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function cS(){const t=sc("canvas");return t.style.display="block",t}const Wp={};function Na(t){t in Wp||(Wp[t]=!0,console.warn(t))}function uS(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}function dS(t){const e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function hS(t){const e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Je={enabled:!0,workingColorSpace:na,spaces:{},convert:function(t,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===ct&&(t.r=bi(t.r),t.g=bi(t.g),t.b=bi(t.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(t.applyMatrix3(this.spaces[e].toXYZ),t.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===ct&&(t.r=zs(t.r),t.g=zs(t.g),t.b=zs(t.b))),t},fromWorkingColorSpace:function(t,e){return this.convert(t,this.workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===Qi?Tc:this.spaces[t].transfer},getLuminanceCoefficients:function(t,e=this.workingColorSpace){return t.fromArray(this.spaces[e].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,e,n){return t.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function bi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function zs(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}const jp=[.64,.33,.3,.6,.15,.06],Xp=[.2126,.7152,.0722],Yp=[.3127,.329],qp=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$p=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Je.define({[na]:{primaries:jp,whitePoint:Yp,transfer:Tc,toXYZ:qp,fromXYZ:$p,luminanceCoefficients:Xp,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:jp,whitePoint:Yp,transfer:ct,toXYZ:qp,fromXYZ:$p,luminanceCoefficients:Xp,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}});let ns;class fS{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ns===void 0&&(ns=sc("canvas")),ns.width=e.width,ns.height=e.height;const i=ns.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ns}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=sc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=bi(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(bi(n[i]/255)*255):n[i]=bi(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let pS=0;class Ev{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pS++}),this.uuid=po(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(lu(r[a].image)):s.push(lu(r[a]))}else s=lu(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function lu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?fS.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let mS=0;class nn extends Kr{constructor(e=nn.DEFAULT_IMAGE,n=nn.DEFAULT_MAPPING,i=Ir,r=Ir,s=ai,a=Ur,o=qn,l=Li,c=nn.DEFAULT_ANISOTROPY,d=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mS++}),this.uuid=po(),this.name="",this.source=new Ev(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vd:e.x=e.x-Math.floor(e.x);break;case Ir:e.x=e.x<0?0:1;break;case Gd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vd:e.y=e.y-Math.floor(e.y);break;case Ir:e.y=e.y<0?0:1;break;case Gd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=uv;nn.DEFAULT_ANISOTROPY=1;class Tt{constructor(e=0,n=0,i=0,r=1){Tt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],d=l[4],f=l[8],h=l[1],p=l[5],m=l[9],y=l[2],v=l[6],u=l[10];if(Math.abs(d-h)<.01&&Math.abs(f-y)<.01&&Math.abs(m-v)<.01){if(Math.abs(d+h)<.1&&Math.abs(f+y)<.1&&Math.abs(m+v)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const _=(c+1)/2,M=(p+1)/2,R=(u+1)/2,w=(d+h)/4,b=(f+y)/4,T=(m+v)/4;return _>M&&_>R?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=w/i,s=b/i):M>R?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=w/r,s=T/r):R<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),i=b/s,r=T/s),this.set(i,r,s,n),this}let g=Math.sqrt((v-m)*(v-m)+(f-y)*(f-y)+(h-d)*(h-d));return Math.abs(g)<.001&&(g=1),this.x=(v-m)/g,this.y=(f-y)/g,this.z=(h-d)/g,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gS extends Kr{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Tt(0,0,e,n),this.scissorTest=!1,this.viewport=new Tt(0,0,e,n);const r={width:e,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new nn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new Ev(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xr extends gS{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class wv extends nn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=Ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class vS extends nn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=Ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yr{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],d=i[r+2],f=i[r+3];const h=s[a+0],p=s[a+1],m=s[a+2],y=s[a+3];if(o===0){e[n+0]=l,e[n+1]=c,e[n+2]=d,e[n+3]=f;return}if(o===1){e[n+0]=h,e[n+1]=p,e[n+2]=m,e[n+3]=y;return}if(f!==y||l!==h||c!==p||d!==m){let v=1-o;const u=l*h+c*p+d*m+f*y,g=u>=0?1:-1,_=1-u*u;if(_>Number.EPSILON){const R=Math.sqrt(_),w=Math.atan2(R,u*g);v=Math.sin(v*w)/R,o=Math.sin(o*w)/R}const M=o*g;if(l=l*v+h*M,c=c*v+p*M,d=d*v+m*M,f=f*v+y*M,v===1-o){const R=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=R,c*=R,d*=R,f*=R}}e[n]=l,e[n+1]=c,e[n+2]=d,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],d=i[r+3],f=s[a],h=s[a+1],p=s[a+2],m=s[a+3];return e[n]=o*m+d*f+l*p-c*h,e[n+1]=l*m+d*h+c*f-o*p,e[n+2]=c*m+d*p+o*h-l*f,e[n+3]=d*m-o*f-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(r/2),f=o(s/2),h=l(i/2),p=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=h*d*f+c*p*m,this._y=c*p*f-h*d*m,this._z=c*d*m+h*p*f,this._w=c*d*f-h*p*m;break;case"YXZ":this._x=h*d*f+c*p*m,this._y=c*p*f-h*d*m,this._z=c*d*m-h*p*f,this._w=c*d*f+h*p*m;break;case"ZXY":this._x=h*d*f-c*p*m,this._y=c*p*f+h*d*m,this._z=c*d*m+h*p*f,this._w=c*d*f-h*p*m;break;case"ZYX":this._x=h*d*f-c*p*m,this._y=c*p*f+h*d*m,this._z=c*d*m-h*p*f,this._w=c*d*f+h*p*m;break;case"YZX":this._x=h*d*f+c*p*m,this._y=c*p*f+h*d*m,this._z=c*d*m-h*p*f,this._w=c*d*f-h*p*m;break;case"XZY":this._x=h*d*f-c*p*m,this._y=c*p*f-h*d*m,this._z=c*d*m+h*p*f,this._w=c*d*f+h*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],d=n[6],f=n[10],h=i+o+f;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(d-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>f){const p=2*Math.sqrt(1+i-o-f);this._w=(d-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>f){const p=2*Math.sqrt(1+o-i-f);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+f-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Jt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,d=n._w;return this._x=i*d+a*o+r*c-s*l,this._y=r*d+a*l+s*o-i*c,this._z=s*d+a*c+i*l-r*o,this._w=a*d-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-n;return this._w=p*a+n*this._w,this._x=p*i+n*this._x,this._y=p*r+n*this._y,this._z=p*s+n*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),f=Math.sin((1-n)*d)/c,h=Math.sin(n*d)/c;return this._w=a*f+this._w*h,this._x=i*f+this._x*h,this._y=r*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,n=0,i=0){z.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Kp.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Kp.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),d=2*(o*n-s*r),f=2*(s*i-a*n);return this.x=n+l*c+a*f-o*d,this.y=i+l*d+o*c-s*f,this.z=r+l*f+s*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return cu.copy(this).projectOnVector(e),this.sub(cu)}reflect(e){return this.sub(cu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Jt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const cu=new z,Kp=new Yr;class mo{constructor(e=new z(1/0,1/0,1/0),n=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Hn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Hn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Hn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Hn):Hn.fromBufferAttribute(s,a),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vo.copy(i.boundingBox)),Vo.applyMatrix4(e.matrixWorld),this.union(Vo)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_a),Go.subVectors(this.max,_a),is.subVectors(e.a,_a),rs.subVectors(e.b,_a),ss.subVectors(e.c,_a),zi.subVectors(rs,is),Bi.subVectors(ss,rs),_r.subVectors(is,ss);let n=[0,-zi.z,zi.y,0,-Bi.z,Bi.y,0,-_r.z,_r.y,zi.z,0,-zi.x,Bi.z,0,-Bi.x,_r.z,0,-_r.x,-zi.y,zi.x,0,-Bi.y,Bi.x,0,-_r.y,_r.x,0];return!uu(n,is,rs,ss,Go)||(n=[1,0,0,0,1,0,0,0,1],!uu(n,is,rs,ss,Go))?!1:(Wo.crossVectors(zi,Bi),n=[Wo.x,Wo.y,Wo.z],uu(n,is,rs,ss,Go))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const di=[new z,new z,new z,new z,new z,new z,new z,new z],Hn=new z,Vo=new mo,is=new z,rs=new z,ss=new z,zi=new z,Bi=new z,_r=new z,_a=new z,Go=new z,Wo=new z,yr=new z;function uu(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){yr.fromArray(t,s);const o=r.x*Math.abs(yr.x)+r.y*Math.abs(yr.y)+r.z*Math.abs(yr.z),l=e.dot(yr),c=n.dot(yr),d=i.dot(yr);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const _S=new mo,ya=new z,du=new z;class go{constructor(e=new z,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):_S.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ya.subVectors(e,this.center);const n=ya.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(ya,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(du.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ya.copy(e.center).add(du)),this.expandByPoint(ya.copy(e.center).sub(du))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const hi=new z,hu=new z,jo=new z,Hi=new z,fu=new z,Xo=new z,pu=new z;class Ac{constructor(e=new z,n=new z(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=hi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,n),hi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){hu.copy(e).add(n).multiplyScalar(.5),jo.copy(n).sub(e).normalize(),Hi.copy(this.origin).sub(hu);const s=e.distanceTo(n)*.5,a=-this.direction.dot(jo),o=Hi.dot(this.direction),l=-Hi.dot(jo),c=Hi.lengthSq(),d=Math.abs(1-a*a);let f,h,p,m;if(d>0)if(f=a*l-o,h=a*o-l,m=s*d,f>=0)if(h>=-m)if(h<=m){const y=1/d;f*=y,h*=y,p=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=s,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-a*s+o)),h=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(f=Math.max(0,-(a*s+o)),h=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+c);else h=a>0?-s:s,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(hu).addScaledVector(jo,h),p}intersectSphere(e,n){hi.subVectors(e.center,this.origin);const i=hi.dot(this.direction),r=hi.dot(hi)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),d>=0?(s=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(s=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,n,i,r,s){fu.subVectors(n,e),Xo.subVectors(i,e),pu.crossVectors(fu,Xo);let a=this.direction.dot(pu),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Hi.subVectors(this.origin,e);const l=o*this.direction.dot(Xo.crossVectors(Hi,Xo));if(l<0)return null;const c=o*this.direction.dot(fu.cross(Hi));if(c<0||l+c>a)return null;const d=-o*Hi.dot(pu);return d<0?null:this.at(d/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class wt{constructor(e,n,i,r,s,a,o,l,c,d,f,h,p,m,y,v){wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,d,f,h,p,m,y,v)}set(e,n,i,r,s,a,o,l,c,d,f,h,p,m,y,v){const u=this.elements;return u[0]=e,u[4]=n,u[8]=i,u[12]=r,u[1]=s,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=d,u[10]=f,u[14]=h,u[3]=p,u[7]=m,u[11]=y,u[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/as.setFromMatrixColumn(e,0).length(),s=1/as.setFromMatrixColumn(e,1).length(),a=1/as.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=a*d,p=a*f,m=o*d,y=o*f;n[0]=l*d,n[4]=-l*f,n[8]=c,n[1]=p+m*c,n[5]=h-y*c,n[9]=-o*l,n[2]=y-h*c,n[6]=m+p*c,n[10]=a*l}else if(e.order==="YXZ"){const h=l*d,p=l*f,m=c*d,y=c*f;n[0]=h+y*o,n[4]=m*o-p,n[8]=a*c,n[1]=a*f,n[5]=a*d,n[9]=-o,n[2]=p*o-m,n[6]=y+h*o,n[10]=a*l}else if(e.order==="ZXY"){const h=l*d,p=l*f,m=c*d,y=c*f;n[0]=h-y*o,n[4]=-a*f,n[8]=m+p*o,n[1]=p+m*o,n[5]=a*d,n[9]=y-h*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const h=a*d,p=a*f,m=o*d,y=o*f;n[0]=l*d,n[4]=m*c-p,n[8]=h*c+y,n[1]=l*f,n[5]=y*c+h,n[9]=p*c-m,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const h=a*l,p=a*c,m=o*l,y=o*c;n[0]=l*d,n[4]=y-h*f,n[8]=m*f+p,n[1]=f,n[5]=a*d,n[9]=-o*d,n[2]=-c*d,n[6]=p*f+m,n[10]=h-y*f}else if(e.order==="XZY"){const h=a*l,p=a*c,m=o*l,y=o*c;n[0]=l*d,n[4]=-f,n[8]=c*d,n[1]=h*f+y,n[5]=a*d,n[9]=p*f-m,n[2]=m*f-p,n[6]=o*d,n[10]=y*f+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yS,e,xS)}lookAt(e,n,i){const r=this.elements;return xn.subVectors(e,n),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Vi.crossVectors(i,xn),Vi.lengthSq()===0&&(Math.abs(i.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Vi.crossVectors(i,xn)),Vi.normalize(),Yo.crossVectors(xn,Vi),r[0]=Vi.x,r[4]=Yo.x,r[8]=xn.x,r[1]=Vi.y,r[5]=Yo.y,r[9]=xn.y,r[2]=Vi.z,r[6]=Yo.z,r[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],f=i[5],h=i[9],p=i[13],m=i[2],y=i[6],v=i[10],u=i[14],g=i[3],_=i[7],M=i[11],R=i[15],w=r[0],b=r[4],T=r[8],E=r[12],x=r[1],S=r[5],O=r[9],D=r[13],W=r[2],U=r[6],H=r[10],q=r[14],N=r[3],k=r[7],X=r[11],Y=r[15];return s[0]=a*w+o*x+l*W+c*N,s[4]=a*b+o*S+l*U+c*k,s[8]=a*T+o*O+l*H+c*X,s[12]=a*E+o*D+l*q+c*Y,s[1]=d*w+f*x+h*W+p*N,s[5]=d*b+f*S+h*U+p*k,s[9]=d*T+f*O+h*H+p*X,s[13]=d*E+f*D+h*q+p*Y,s[2]=m*w+y*x+v*W+u*N,s[6]=m*b+y*S+v*U+u*k,s[10]=m*T+y*O+v*H+u*X,s[14]=m*E+y*D+v*q+u*Y,s[3]=g*w+_*x+M*W+R*N,s[7]=g*b+_*S+M*U+R*k,s[11]=g*T+_*O+M*H+R*X,s[15]=g*E+_*D+M*q+R*Y,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],f=e[6],h=e[10],p=e[14],m=e[3],y=e[7],v=e[11],u=e[15];return m*(+s*l*f-r*c*f-s*o*h+i*c*h+r*o*p-i*l*p)+y*(+n*l*p-n*c*h+s*a*h-r*a*p+r*c*d-s*l*d)+v*(+n*c*f-n*o*p-s*a*f+i*a*p+s*o*d-i*c*d)+u*(-r*o*d-n*l*f+n*o*h+r*a*f-i*a*h+i*l*d)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],f=e[9],h=e[10],p=e[11],m=e[12],y=e[13],v=e[14],u=e[15],g=f*v*c-y*h*c+y*l*p-o*v*p-f*l*u+o*h*u,_=m*h*c-d*v*c-m*l*p+a*v*p+d*l*u-a*h*u,M=d*y*c-m*f*c+m*o*p-a*y*p-d*o*u+a*f*u,R=m*f*l-d*y*l-m*o*h+a*y*h+d*o*v-a*f*v,w=n*g+i*_+r*M+s*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/w;return e[0]=g*b,e[1]=(y*h*s-f*v*s-y*r*p+i*v*p+f*r*u-i*h*u)*b,e[2]=(o*v*s-y*l*s+y*r*c-i*v*c-o*r*u+i*l*u)*b,e[3]=(f*l*s-o*h*s-f*r*c+i*h*c+o*r*p-i*l*p)*b,e[4]=_*b,e[5]=(d*v*s-m*h*s+m*r*p-n*v*p-d*r*u+n*h*u)*b,e[6]=(m*l*s-a*v*s-m*r*c+n*v*c+a*r*u-n*l*u)*b,e[7]=(a*h*s-d*l*s+d*r*c-n*h*c-a*r*p+n*l*p)*b,e[8]=M*b,e[9]=(m*f*s-d*y*s-m*i*p+n*y*p+d*i*u-n*f*u)*b,e[10]=(a*y*s-m*o*s+m*i*c-n*y*c-a*i*u+n*o*u)*b,e[11]=(d*o*s-a*f*s-d*i*c+n*f*c+a*i*p-n*o*p)*b,e[12]=R*b,e[13]=(d*y*r-m*f*r+m*i*h-n*y*h-d*i*v+n*f*v)*b,e[14]=(m*o*r-a*y*r-m*i*l+n*y*l+a*i*v-n*o*v)*b,e[15]=(a*f*r-d*o*r+d*i*l-n*f*l-a*i*h+n*o*h)*b,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,d=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,d*o+i,d*l-r*a,0,c*l-r*o,d*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,d=a+a,f=o+o,h=s*c,p=s*d,m=s*f,y=a*d,v=a*f,u=o*f,g=l*c,_=l*d,M=l*f,R=i.x,w=i.y,b=i.z;return r[0]=(1-(y+u))*R,r[1]=(p+M)*R,r[2]=(m-_)*R,r[3]=0,r[4]=(p-M)*w,r[5]=(1-(h+u))*w,r[6]=(v+g)*w,r[7]=0,r[8]=(m+_)*b,r[9]=(v-g)*b,r[10]=(1-(h+y))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let s=as.set(r[0],r[1],r[2]).length();const a=as.set(r[4],r[5],r[6]).length(),o=as.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Vn.copy(this);const c=1/s,d=1/a,f=1/o;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=d,Vn.elements[5]*=d,Vn.elements[6]*=d,Vn.elements[8]*=f,Vn.elements[9]*=f,Vn.elements[10]*=f,n.setFromRotationMatrix(Vn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,n,i,r,s,a,o=Mi){const l=this.elements,c=2*s/(n-e),d=2*s/(i-r),f=(n+e)/(n-e),h=(i+r)/(i-r);let p,m;if(o===Mi)p=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===rc)p=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=Mi){const l=this.elements,c=1/(n-e),d=1/(i-r),f=1/(a-s),h=(n+e)*c,p=(i+r)*d;let m,y;if(o===Mi)m=(a+s)*f,y=-2*f;else if(o===rc)m=s*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const as=new z,Vn=new wt,yS=new z(0,0,0),xS=new z(1,1,1),Vi=new z,Yo=new z,xn=new z,Zp=new wt,Qp=new Yr;class Di{constructor(e=0,n=0,i=0,r=Di.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],d=r[9],f=r[2],h=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Zp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zp,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Qp.setFromEuler(this),this.setFromQuaternion(Qp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Di.DEFAULT_ORDER="XYZ";class bv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let SS=0;const Jp=new z,os=new Yr,fi=new wt,qo=new z,xa=new z,MS=new z,ES=new Yr,em=new z(1,0,0),tm=new z(0,1,0),nm=new z(0,0,1),im={type:"added"},wS={type:"removed"},ls={type:"childadded",child:null},mu={type:"childremoved",child:null};class rn extends Kr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:SS++}),this.uuid=po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rn.DEFAULT_UP.clone();const e=new z,n=new Di,i=new Yr,r=new z(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new wt},normalMatrix:{value:new We}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return os.setFromAxisAngle(e,n),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,n){return os.setFromAxisAngle(e,n),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(em,e)}rotateY(e){return this.rotateOnAxis(tm,e)}rotateZ(e){return this.rotateOnAxis(nm,e)}translateOnAxis(e,n){return Jp.copy(e).applyQuaternion(this.quaternion),this.position.add(Jp.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(em,e)}translateY(e){return this.translateOnAxis(tm,e)}translateZ(e){return this.translateOnAxis(nm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?qo.copy(e):qo.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(xa,qo,this.up):fi.lookAt(qo,xa,this.up),this.quaternion.setFromRotationMatrix(fi),r&&(fi.extractRotation(r.matrixWorld),os.setFromRotationMatrix(fi),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(im),ls.child=e,this.dispatchEvent(ls),ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(wS),mu.child=e,this.dispatchEvent(mu),mu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(im),ls.child=e,this.dispatchEvent(ls),ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,e,MS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,ES,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),f=a(e.shapes),h=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}rn.DEFAULT_UP=new z(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Gn=new z,pi=new z,gu=new z,mi=new z,cs=new z,us=new z,rm=new z,vu=new z,_u=new z,yu=new z,xu=new Tt,Su=new Tt,Mu=new Tt;class Yn{constructor(e=new z,n=new z,i=new z){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Gn.subVectors(e,n),r.cross(Gn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Gn.subVectors(r,n),pi.subVectors(i,n),gu.subVectors(e,n);const a=Gn.dot(Gn),o=Gn.dot(pi),l=Gn.dot(gu),c=pi.dot(pi),d=pi.dot(gu),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;const h=1/f,p=(c*l-o*d)*h,m=(a*d-o*l)*h;return s.set(1-p-m,m,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return xu.setScalar(0),Su.setScalar(0),Mu.setScalar(0),xu.fromBufferAttribute(e,n),Su.fromBufferAttribute(e,i),Mu.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(xu,s.x),a.addScaledVector(Su,s.y),a.addScaledVector(Mu,s.z),a}static isFrontFacing(e,n,i,r){return Gn.subVectors(i,n),pi.subVectors(e,n),Gn.cross(pi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Gn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Yn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Yn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Yn.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Yn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Yn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;cs.subVectors(r,i),us.subVectors(s,i),vu.subVectors(e,i);const l=cs.dot(vu),c=us.dot(vu);if(l<=0&&c<=0)return n.copy(i);_u.subVectors(e,r);const d=cs.dot(_u),f=us.dot(_u);if(d>=0&&f<=d)return n.copy(r);const h=l*f-d*c;if(h<=0&&l>=0&&d<=0)return a=l/(l-d),n.copy(i).addScaledVector(cs,a);yu.subVectors(e,s);const p=cs.dot(yu),m=us.dot(yu);if(m>=0&&p<=m)return n.copy(s);const y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),n.copy(i).addScaledVector(us,o);const v=d*m-p*f;if(v<=0&&f-d>=0&&p-m>=0)return rm.subVectors(s,r),o=(f-d)/(f-d+(p-m)),n.copy(r).addScaledVector(rm,o);const u=1/(v+y+h);return a=y*u,o=h*u,n.copy(i).addScaledVector(cs,a).addScaledVector(us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Tv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},$o={h:0,s:0,l:0};function Eu(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class qe{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=Je.workingColorSpace){return this.r=e,this.g=n,this.b=i,Je.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=Je.workingColorSpace){if(e=oS(e,1),n=Jt(n,0,1),i=Jt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Eu(a,s,e+1/3),this.g=Eu(a,s,e),this.b=Eu(a,s,e-1/3)}return Je.toWorkingColorSpace(this,r),this}setStyle(e,n=Nn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Nn){const i=Tv[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nn){return Je.fromWorkingColorSpace(qt.copy(this),e),Math.round(Jt(qt.r*255,0,255))*65536+Math.round(Jt(qt.g*255,0,255))*256+Math.round(Jt(qt.b*255,0,255))}getHexString(e=Nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Je.workingColorSpace){Je.fromWorkingColorSpace(qt.copy(this),n);const i=qt.r,r=qt.g,s=qt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=d<=.5?f/(a+o):f/(2-a-o),a){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,n=Je.workingColorSpace){return Je.fromWorkingColorSpace(qt.copy(this),n),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=Nn){Je.fromWorkingColorSpace(qt.copy(this),e);const n=qt.r,i=qt.g,r=qt.b;return e!==Nn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+n,Gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Gi),e.getHSL($o);const i=au(Gi.h,$o.h,n),r=au(Gi.s,$o.s,n),s=au(Gi.l,$o.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qt=new qe;qe.NAMES=Tv;let bS=0;class ia extends Kr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bS++}),this.uuid=po(),this.name="",this.blending=Fs,this.side=fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nd,this.blendDst=Ld,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Fs&&(i.blending=this.blending),this.side!==fr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Nd&&(i.blendSrc=this.blendSrc),this.blendDst!==Ld&&(i.blendDst=this.blendDst),this.blendEquation!==Rr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ti extends ia{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=cv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Rt=new z,Ko=new Ve;class Ze{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Vp,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ko.fromBufferAttribute(this,n),Ko.applyMatrix3(e),this.setXY(n,Ko.x,Ko.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Rt.fromBufferAttribute(this,n),Rt.applyMatrix3(e),this.setXYZ(n,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Rt.fromBufferAttribute(this,n),Rt.applyMatrix4(e),this.setXYZ(n,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Rt.fromBufferAttribute(this,n),Rt.applyNormalMatrix(e),this.setXYZ(n,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Rt.fromBufferAttribute(this,n),Rt.transformDirection(e),this.setXYZ(n,Rt.x,Rt.y,Rt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=va(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=cn(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=va(n,this.array)),n}setX(e,n){return this.normalized&&(n=cn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=va(n,this.array)),n}setY(e,n){return this.normalized&&(n=cn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=va(n,this.array)),n}setZ(e,n){return this.normalized&&(n=cn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=va(n,this.array)),n}setW(e,n){return this.normalized&&(n=cn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=cn(n,this.array),i=cn(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=cn(n,this.array),i=cn(i,this.array),r=cn(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=cn(n,this.array),i=cn(i,this.array),r=cn(r,this.array),s=cn(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vp&&(e.usage=this.usage),e}}class Av extends Ze{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Cv extends Ze{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class At extends Ze{constructor(e,n,i){super(new Float32Array(e),n,i)}}let TS=0;const Pn=new wt,wu=new rn,ds=new z,Sn=new mo,Sa=new mo,Ft=new z;class at extends Kr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:TS++}),this.uuid=po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mv(e)?Cv:Av)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new We().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,n,i){return Pn.makeTranslation(e,n,i),this.applyMatrix4(Pn),this}scale(e,n,i){return Pn.makeScale(e,n,i),this.applyMatrix4(Pn),this}lookAt(e){return wu.lookAt(e),wu.updateMatrix(),this.applyMatrix4(wu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new At(i,3))}else{for(let i=0,r=n.count;i<r;i++){const s=e[i];n.setXYZ(i,s.x,s.y,s.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Sn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new go);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];Sa.setFromBufferAttribute(o),this.morphTargetsRelative?(Ft.addVectors(Sn.min,Sa.min),Sn.expandByPoint(Ft),Ft.addVectors(Sn.max,Sa.max),Sn.expandByPoint(Ft)):(Sn.expandByPoint(Sa.min),Sn.expandByPoint(Sa.max))}Sn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Ft.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ft));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Ft.fromBufferAttribute(o,c),l&&(ds.fromBufferAttribute(e,c),Ft.add(ds)),r=Math.max(r,i.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<i.count;T++)o[T]=new z,l[T]=new z;const c=new z,d=new z,f=new z,h=new Ve,p=new Ve,m=new Ve,y=new z,v=new z;function u(T,E,x){c.fromBufferAttribute(i,T),d.fromBufferAttribute(i,E),f.fromBufferAttribute(i,x),h.fromBufferAttribute(s,T),p.fromBufferAttribute(s,E),m.fromBufferAttribute(s,x),d.sub(c),f.sub(c),p.sub(h),m.sub(h);const S=1/(p.x*m.y-m.x*p.y);isFinite(S)&&(y.copy(d).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(S),v.copy(f).multiplyScalar(p.x).addScaledVector(d,-m.x).multiplyScalar(S),o[T].add(y),o[E].add(y),o[x].add(y),l[T].add(v),l[E].add(v),l[x].add(v))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let T=0,E=g.length;T<E;++T){const x=g[T],S=x.start,O=x.count;for(let D=S,W=S+O;D<W;D+=3)u(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const _=new z,M=new z,R=new z,w=new z;function b(T){R.fromBufferAttribute(r,T),w.copy(R);const E=o[T];_.copy(E),_.sub(R.multiplyScalar(R.dot(E))).normalize(),M.crossVectors(w,E);const S=M.dot(l[T])<0?-1:1;a.setXYZW(T,_.x,_.y,_.z,S)}for(let T=0,E=g.length;T<E;++T){const x=g[T],S=x.start,O=x.count;for(let D=S,W=S+O;D<W;D+=3)b(e.getX(D+0)),b(e.getX(D+1)),b(e.getX(D+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ze(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const r=new z,s=new z,a=new z,o=new z,l=new z,c=new z,d=new z,f=new z;if(e)for(let h=0,p=e.count;h<p;h+=3){const m=e.getX(h+0),y=e.getX(h+1),v=e.getX(h+2);r.fromBufferAttribute(n,m),s.fromBufferAttribute(n,y),a.fromBufferAttribute(n,v),d.subVectors(a,s),f.subVectors(r,s),d.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,v),o.add(d),l.add(d),c.add(d),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let h=0,p=n.count;h<p;h+=3)r.fromBufferAttribute(n,h+0),s.fromBufferAttribute(n,h+1),a.fromBufferAttribute(n,h+2),d.subVectors(a,s),f.subVectors(r,s),d.cross(f),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Ft.fromBufferAttribute(e,n),Ft.normalize(),e.setXYZ(n,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,f=o.normalized,h=new c.constructor(l.length*d);let p=0,m=0;for(let y=0,v=l.length;y<v;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*d;for(let u=0;u<d;u++)h[m++]=c[p++]}return new Ze(h,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new at,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);n.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let d=0,f=c.length;d<f;d++){const h=c[d],p=e(h,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let f=0,h=c.length;f<h;f++){const p=c[f];d.push(p.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(n));const r=e.attributes;for(const c in r){const d=r[c];this.setAttribute(c,d.clone(n))}const s=e.morphAttributes;for(const c in s){const d=[],f=s[c];for(let h=0,p=f.length;h<p;h++)d.push(f[h].clone(n));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sm=new wt,xr=new Ac,Zo=new go,am=new z,Qo=new z,Jo=new z,el=new z,bu=new z,tl=new z,om=new z,nl=new z;class Ht extends rn{constructor(e=new at,n=new Ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){tl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const d=o[l],f=s[l];d!==0&&(bu.fromBufferAttribute(f,e),a?tl.addScaledVector(bu,d):tl.addScaledVector(bu.sub(n),d))}n.add(tl)}return n}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zo.copy(i.boundingSphere),Zo.applyMatrix4(s),xr.copy(e.ray).recast(e.near),!(Zo.containsPoint(xr.origin)===!1&&(xr.intersectSphere(Zo,am)===null||xr.origin.distanceToSquared(am)>(e.far-e.near)**2))&&(sm.copy(s).invert(),xr.copy(e.ray).applyMatrix4(sm),!(i.boundingBox!==null&&xr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,xr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,f=s.attributes.normal,h=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=h.length;m<y;m++){const v=h[m],u=a[v.materialIndex],g=Math.max(v.start,p.start),_=Math.min(o.count,Math.min(v.start+v.count,p.start+p.count));for(let M=g,R=_;M<R;M+=3){const w=o.getX(M),b=o.getX(M+1),T=o.getX(M+2);r=il(this,u,e,i,c,d,f,w,b,T),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const m=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let v=m,u=y;v<u;v+=3){const g=o.getX(v),_=o.getX(v+1),M=o.getX(v+2);r=il(this,a,e,i,c,d,f,g,_,M),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=h.length;m<y;m++){const v=h[m],u=a[v.materialIndex],g=Math.max(v.start,p.start),_=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let M=g,R=_;M<R;M+=3){const w=M,b=M+1,T=M+2;r=il(this,u,e,i,c,d,f,w,b,T),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let v=m,u=y;v<u;v+=3){const g=v,_=v+1,M=v+2;r=il(this,a,e,i,c,d,f,g,_,M),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}}}function AS(t,e,n,i,r,s,a,o){let l;if(e.side===_n?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===fr,o),l===null)return null;nl.copy(o),nl.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(nl);return c<n.near||c>n.far?null:{distance:c,point:nl.clone(),object:t}}function il(t,e,n,i,r,s,a,o,l,c){t.getVertexPosition(o,Qo),t.getVertexPosition(l,Jo),t.getVertexPosition(c,el);const d=AS(t,e,n,i,Qo,Jo,el,om);if(d){const f=new z;Yn.getBarycoord(om,Qo,Jo,el,f),r&&(d.uv=Yn.getInterpolatedAttribute(r,o,l,c,f,new Ve)),s&&(d.uv1=Yn.getInterpolatedAttribute(s,o,l,c,f,new Ve)),a&&(d.normal=Yn.getInterpolatedAttribute(a,o,l,c,f,new z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new z,materialIndex:0};Yn.getNormal(Qo,Jo,el,h.normal),d.face=h,d.barycoord=f}return d}class vo extends at{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],d=[],f=[];let h=0,p=0;m("z","y","x",-1,-1,i,n,e,a,s,0),m("z","y","x",1,-1,i,n,-e,a,s,1),m("x","z","y",1,1,e,i,n,r,a,2),m("x","z","y",1,-1,e,i,-n,r,a,3),m("x","y","z",1,-1,e,n,i,r,s,4),m("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(d,3)),this.setAttribute("uv",new At(f,2));function m(y,v,u,g,_,M,R,w,b,T,E){const x=M/b,S=R/T,O=M/2,D=R/2,W=w/2,U=b+1,H=T+1;let q=0,N=0;const k=new z;for(let X=0;X<H;X++){const Y=X*S-D;for(let ae=0;ae<U;ae++){const ge=ae*x-O;k[y]=ge*g,k[v]=Y*_,k[u]=W,c.push(k.x,k.y,k.z),k[y]=0,k[v]=0,k[u]=w>0?1:-1,d.push(k.x,k.y,k.z),f.push(ae/b),f.push(1-X/T),q+=1}}for(let X=0;X<T;X++)for(let Y=0;Y<b;Y++){const ae=h+Y+U*X,ge=h+Y+U*(X+1),j=h+(Y+1)+U*(X+1),Q=h+(Y+1)+U*X;l.push(ae,ge,Q),l.push(ge,j,Q),N+=6}o.addGroup(p,N,E),p+=N,h+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Qs(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function Zt(t){const e={};for(let n=0;n<t.length;n++){const i=Qs(t[n]);for(const r in i)e[r]=i[r]}return e}function CS(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Rv(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}const RS={clone:Qs,merge:Zt};var PS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,NS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class On extends ia{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=PS,this.fragmentShader=NS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=CS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class Pv extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Mi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wi=new z,lm=new Ve,cm=new Ve;class fn extends Pv{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=gh*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ll*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gh*2*Math.atan(Math.tan(Ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,n){return this.getViewBounds(e,lm,cm),n.subVectors(cm,lm)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Ll*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const hs=-90,fs=1;class LS extends rn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new fn(hs,fs,e,n);r.layers=this.layers,this.add(r);const s=new fn(hs,fs,e,n);s.layers=this.layers,this.add(s);const a=new fn(hs,fs,e,n);a.layers=this.layers,this.add(a);const o=new fn(hs,fs,e,n);o.layers=this.layers,this.add(o);const l=new fn(hs,fs,e,n);l.layers=this.layers,this.add(l);const c=new fn(hs,fs,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(const c of n)this.remove(c);if(e===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===rc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,d]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,a),e.setRenderTarget(i,2,r),e.render(n,o),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(n,d),e.setRenderTarget(f,h,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Nv extends nn{constructor(e,n,i,r,s,a,o,l,c,d){e=e!==void 0?e:[],n=n!==void 0?n:qs,super(e,n,i,r,s,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class DS extends Xr{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Nv(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:ai}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new vo(5,5,5),s=new On({name:"CubemapFromEquirect",uniforms:Qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:cr});s.uniforms.tEquirect.value=n;const a=new Ht(r,s),o=n.minFilter;return n.minFilter===Ur&&(n.minFilter=ai),new LS(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}const Tu=new z,IS=new z,US=new We;class $i{constructor(e=new z(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Tu.subVectors(i,n).cross(IS.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(Tu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||US.getNormalMatrix(e),r=this.coplanarPoint(Tu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Sr=new go,rl=new z;class Lv{constructor(e=new $i,n=new $i,i=new $i,r=new $i,s=new $i,a=new $i){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Mi){const i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],d=r[5],f=r[6],h=r[7],p=r[8],m=r[9],y=r[10],v=r[11],u=r[12],g=r[13],_=r[14],M=r[15];if(i[0].setComponents(l-s,h-c,v-p,M-u).normalize(),i[1].setComponents(l+s,h+c,v+p,M+u).normalize(),i[2].setComponents(l+a,h+d,v+m,M+g).normalize(),i[3].setComponents(l-a,h-d,v-m,M-g).normalize(),i[4].setComponents(l-o,h-f,v-y,M-_).normalize(),n===Mi)i[5].setComponents(l+o,h+f,v+y,M+_).normalize();else if(n===rc)i[5].setComponents(o,f,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Sr)}intersectsSprite(e){return Sr.center.set(0,0,0),Sr.radius=.7071067811865476,Sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Sr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(rl.x=r.normal.x>0?e.max.x:e.min.x,rl.y=r.normal.y>0?e.max.y:e.min.y,rl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(rl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Dv(){let t=null,e=!1,n=null,i=null;function r(s,a){n(s,a),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function kS(t){const e=new WeakMap;function n(o,l){const c=o.array,d=o.usage,f=c.byteLength,h=t.createBuffer();t.bindBuffer(l,h),t.bufferData(l,c,d),o.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){const d=l.array,f=l.updateRanges;if(t.bindBuffer(c,o),f.length===0)t.bufferSubData(c,0,d);else{f.sort((p,m)=>p.start-m.start);let h=0;for(let p=1;p<f.length;p++){const m=f[h],y=f[p];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++h,f[h]=y)}f.length=h+1;for(let p=0,m=f.length;p<m;p++){const y=f[p];t.bufferSubData(c,y.start*d.BYTES_PER_ELEMENT,d,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}class Cc extends at{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,d=l+1,f=e/o,h=n/l,p=[],m=[],y=[],v=[];for(let u=0;u<d;u++){const g=u*h-a;for(let _=0;_<c;_++){const M=_*f-s;m.push(M,-g,0),y.push(0,0,1),v.push(_/o),v.push(1-u/l)}}for(let u=0;u<l;u++)for(let g=0;g<o;g++){const _=g+c*u,M=g+c*(u+1),R=g+1+c*(u+1),w=g+1+c*u;p.push(_,M,w),p.push(M,R,w)}this.setIndex(p),this.setAttribute("position",new At(m,3)),this.setAttribute("normal",new At(y,3)),this.setAttribute("uv",new At(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cc(e.width,e.height,e.widthSegments,e.heightSegments)}}var FS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,OS=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,zS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,BS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,HS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,VS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,GS=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,WS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jS=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,XS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,YS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$S=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,KS=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ZS=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,QS=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,JS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,iM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sM=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,aM=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,oM=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,lM=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,cM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fM="gl_FragColor = linearToOutputTexel( gl_FragColor );",pM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,gM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vM=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,_M=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,xM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,SM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,MM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,EM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wM=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,bM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,TM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,AM=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,CM=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,RM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,PM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,NM=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,LM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,DM=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,IM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,UM=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,kM=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,FM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,OM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,BM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,HM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,VM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,GM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,WM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,XM=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,YM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$M=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,KM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ZM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,QM=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,JM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,t1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,n1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,s1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,a1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,h1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,y1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,x1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,S1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,M1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,w1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,T1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,P1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,N1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,U1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const k1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,G1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,W1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,j1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,K1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Z1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Q1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,J1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eE=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,tE=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nE=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,iE=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,rE=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sE=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aE=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,oE=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lE=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cE=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uE=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,dE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hE=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fE=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pE=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xe={alphahash_fragment:FS,alphahash_pars_fragment:OS,alphamap_fragment:zS,alphamap_pars_fragment:BS,alphatest_fragment:HS,alphatest_pars_fragment:VS,aomap_fragment:GS,aomap_pars_fragment:WS,batching_pars_vertex:jS,batching_vertex:XS,begin_vertex:YS,beginnormal_vertex:qS,bsdfs:$S,iridescence_fragment:KS,bumpmap_pars_fragment:ZS,clipping_planes_fragment:QS,clipping_planes_pars_fragment:JS,clipping_planes_pars_vertex:eM,clipping_planes_vertex:tM,color_fragment:nM,color_pars_fragment:iM,color_pars_vertex:rM,color_vertex:sM,common:aM,cube_uv_reflection_fragment:oM,defaultnormal_vertex:lM,displacementmap_pars_vertex:cM,displacementmap_vertex:uM,emissivemap_fragment:dM,emissivemap_pars_fragment:hM,colorspace_fragment:fM,colorspace_pars_fragment:pM,envmap_fragment:mM,envmap_common_pars_fragment:gM,envmap_pars_fragment:vM,envmap_pars_vertex:_M,envmap_physical_pars_fragment:RM,envmap_vertex:yM,fog_vertex:xM,fog_pars_vertex:SM,fog_fragment:MM,fog_pars_fragment:EM,gradientmap_pars_fragment:wM,lightmap_pars_fragment:bM,lights_lambert_fragment:TM,lights_lambert_pars_fragment:AM,lights_pars_begin:CM,lights_toon_fragment:PM,lights_toon_pars_fragment:NM,lights_phong_fragment:LM,lights_phong_pars_fragment:DM,lights_physical_fragment:IM,lights_physical_pars_fragment:UM,lights_fragment_begin:kM,lights_fragment_maps:FM,lights_fragment_end:OM,logdepthbuf_fragment:zM,logdepthbuf_pars_fragment:BM,logdepthbuf_pars_vertex:HM,logdepthbuf_vertex:VM,map_fragment:GM,map_pars_fragment:WM,map_particle_fragment:jM,map_particle_pars_fragment:XM,metalnessmap_fragment:YM,metalnessmap_pars_fragment:qM,morphinstance_vertex:$M,morphcolor_vertex:KM,morphnormal_vertex:ZM,morphtarget_pars_vertex:QM,morphtarget_vertex:JM,normal_fragment_begin:e1,normal_fragment_maps:t1,normal_pars_fragment:n1,normal_pars_vertex:i1,normal_vertex:r1,normalmap_pars_fragment:s1,clearcoat_normal_fragment_begin:a1,clearcoat_normal_fragment_maps:o1,clearcoat_pars_fragment:l1,iridescence_pars_fragment:c1,opaque_fragment:u1,packing:d1,premultiplied_alpha_fragment:h1,project_vertex:f1,dithering_fragment:p1,dithering_pars_fragment:m1,roughnessmap_fragment:g1,roughnessmap_pars_fragment:v1,shadowmap_pars_fragment:_1,shadowmap_pars_vertex:y1,shadowmap_vertex:x1,shadowmask_pars_fragment:S1,skinbase_vertex:M1,skinning_pars_vertex:E1,skinning_vertex:w1,skinnormal_vertex:b1,specularmap_fragment:T1,specularmap_pars_fragment:A1,tonemapping_fragment:C1,tonemapping_pars_fragment:R1,transmission_fragment:P1,transmission_pars_fragment:N1,uv_pars_fragment:L1,uv_pars_vertex:D1,uv_vertex:I1,worldpos_vertex:U1,background_vert:k1,background_frag:F1,backgroundCube_vert:O1,backgroundCube_frag:z1,cube_vert:B1,cube_frag:H1,depth_vert:V1,depth_frag:G1,distanceRGBA_vert:W1,distanceRGBA_frag:j1,equirect_vert:X1,equirect_frag:Y1,linedashed_vert:q1,linedashed_frag:$1,meshbasic_vert:K1,meshbasic_frag:Z1,meshlambert_vert:Q1,meshlambert_frag:J1,meshmatcap_vert:eE,meshmatcap_frag:tE,meshnormal_vert:nE,meshnormal_frag:iE,meshphong_vert:rE,meshphong_frag:sE,meshphysical_vert:aE,meshphysical_frag:oE,meshtoon_vert:lE,meshtoon_frag:cE,points_vert:uE,points_frag:dE,shadow_vert:hE,shadow_frag:fE,sprite_vert:pE,sprite_frag:mE},ye={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},ri={basic:{uniforms:Zt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Zt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new qe(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Zt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Zt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Zt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new qe(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Zt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Zt([ye.points,ye.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Zt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Zt([ye.common,ye.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Zt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Zt([ye.sprite,ye.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:Zt([ye.common,ye.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:Zt([ye.lights,ye.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};ri.physical={uniforms:Zt([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const sl={r:0,b:0,g:0},Mr=new Di,gE=new wt;function vE(t,e,n,i,r,s,a){const o=new qe(0);let l=s===!0?0:1,c,d,f=null,h=0,p=null;function m(g){let _=g.isScene===!0?g.background:null;return _&&_.isTexture&&(_=(g.backgroundBlurriness>0?n:e).get(_)),_}function y(g){let _=!1;const M=m(g);M===null?u(o,l):M&&M.isColor&&(u(M,1),_=!0);const R=t.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function v(g,_){const M=m(_);M&&(M.isCubeTexture||M.mapping===bc)?(d===void 0&&(d=new Ht(new vo(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Qs(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(R,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),Mr.copy(_.backgroundRotation),Mr.x*=-1,Mr.y*=-1,Mr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Mr.y*=-1,Mr.z*=-1),d.material.uniforms.envMap.value=M,d.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(gE.makeRotationFromEuler(Mr)),d.material.toneMapped=Je.getTransfer(M.colorSpace)!==ct,(f!==M||h!==M.version||p!==t.toneMapping)&&(d.material.needsUpdate=!0,f=M,h=M.version,p=t.toneMapping),d.layers.enableAll(),g.unshift(d,d.geometry,d.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ht(new Cc(2,2),new On({name:"BackgroundMaterial",uniforms:Qs(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:fr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Je.getTransfer(M.colorSpace)!==ct,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||h!==M.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,f=M,h=M.version,p=t.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function u(g,_){g.getRGB(sl,Rv(t)),i.buffers.color.setClear(sl.r,sl.g,sl.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(g,_=1){o.set(g),l=_,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,u(o,l)},render:y,addToRenderList:v}}function _E(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,a=!1;function o(x,S,O,D,W){let U=!1;const H=f(D,O,S);s!==H&&(s=H,c(s.object)),U=p(x,D,O,W),U&&m(x,D,O,W),W!==null&&e.update(W,t.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,M(x,S,O,D),W!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return t.createVertexArray()}function c(x){return t.bindVertexArray(x)}function d(x){return t.deleteVertexArray(x)}function f(x,S,O){const D=O.wireframe===!0;let W=i[x.id];W===void 0&&(W={},i[x.id]=W);let U=W[S.id];U===void 0&&(U={},W[S.id]=U);let H=U[D];return H===void 0&&(H=h(l()),U[D]=H),H}function h(x){const S=[],O=[],D=[];for(let W=0;W<n;W++)S[W]=0,O[W]=0,D[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:O,attributeDivisors:D,object:x,attributes:{},index:null}}function p(x,S,O,D){const W=s.attributes,U=S.attributes;let H=0;const q=O.getAttributes();for(const N in q)if(q[N].location>=0){const X=W[N];let Y=U[N];if(Y===void 0&&(N==="instanceMatrix"&&x.instanceMatrix&&(Y=x.instanceMatrix),N==="instanceColor"&&x.instanceColor&&(Y=x.instanceColor)),X===void 0||X.attribute!==Y||Y&&X.data!==Y.data)return!0;H++}return s.attributesNum!==H||s.index!==D}function m(x,S,O,D){const W={},U=S.attributes;let H=0;const q=O.getAttributes();for(const N in q)if(q[N].location>=0){let X=U[N];X===void 0&&(N==="instanceMatrix"&&x.instanceMatrix&&(X=x.instanceMatrix),N==="instanceColor"&&x.instanceColor&&(X=x.instanceColor));const Y={};Y.attribute=X,X&&X.data&&(Y.data=X.data),W[N]=Y,H++}s.attributes=W,s.attributesNum=H,s.index=D}function y(){const x=s.newAttributes;for(let S=0,O=x.length;S<O;S++)x[S]=0}function v(x){u(x,0)}function u(x,S){const O=s.newAttributes,D=s.enabledAttributes,W=s.attributeDivisors;O[x]=1,D[x]===0&&(t.enableVertexAttribArray(x),D[x]=1),W[x]!==S&&(t.vertexAttribDivisor(x,S),W[x]=S)}function g(){const x=s.newAttributes,S=s.enabledAttributes;for(let O=0,D=S.length;O<D;O++)S[O]!==x[O]&&(t.disableVertexAttribArray(O),S[O]=0)}function _(x,S,O,D,W,U,H){H===!0?t.vertexAttribIPointer(x,S,O,W,U):t.vertexAttribPointer(x,S,O,D,W,U)}function M(x,S,O,D){y();const W=D.attributes,U=O.getAttributes(),H=S.defaultAttributeValues;for(const q in U){const N=U[q];if(N.location>=0){let k=W[q];if(k===void 0&&(q==="instanceMatrix"&&x.instanceMatrix&&(k=x.instanceMatrix),q==="instanceColor"&&x.instanceColor&&(k=x.instanceColor)),k!==void 0){const X=k.normalized,Y=k.itemSize,ae=e.get(k);if(ae===void 0)continue;const ge=ae.buffer,j=ae.type,Q=ae.bytesPerElement,J=j===t.INT||j===t.UNSIGNED_INT||k.gpuType===gf;if(k.isInterleavedBufferAttribute){const ie=k.data,me=ie.stride,de=k.offset;if(ie.isInstancedInterleavedBuffer){for(let Te=0;Te<N.locationSize;Te++)u(N.location+Te,ie.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Te=0;Te<N.locationSize;Te++)v(N.location+Te);t.bindBuffer(t.ARRAY_BUFFER,ge);for(let Te=0;Te<N.locationSize;Te++)_(N.location+Te,Y/N.locationSize,j,X,me*Q,(de+Y/N.locationSize*Te)*Q,J)}else{if(k.isInstancedBufferAttribute){for(let ie=0;ie<N.locationSize;ie++)u(N.location+ie,k.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ie=0;ie<N.locationSize;ie++)v(N.location+ie);t.bindBuffer(t.ARRAY_BUFFER,ge);for(let ie=0;ie<N.locationSize;ie++)_(N.location+ie,Y/N.locationSize,j,X,Y*Q,Y/N.locationSize*ie*Q,J)}}else if(H!==void 0){const X=H[q];if(X!==void 0)switch(X.length){case 2:t.vertexAttrib2fv(N.location,X);break;case 3:t.vertexAttrib3fv(N.location,X);break;case 4:t.vertexAttrib4fv(N.location,X);break;default:t.vertexAttrib1fv(N.location,X)}}}}g()}function R(){T();for(const x in i){const S=i[x];for(const O in S){const D=S[O];for(const W in D)d(D[W].object),delete D[W];delete S[O]}delete i[x]}}function w(x){if(i[x.id]===void 0)return;const S=i[x.id];for(const O in S){const D=S[O];for(const W in D)d(D[W].object),delete D[W];delete S[O]}delete i[x.id]}function b(x){for(const S in i){const O=i[S];if(O[x.id]===void 0)continue;const D=O[x.id];for(const W in D)d(D[W].object),delete D[W];delete O[x.id]}}function T(){E(),a=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:T,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:b,initAttributes:y,enableAttribute:v,disableUnusedAttributes:g}}function yE(t,e,n){let i;function r(c){i=c}function s(c,d){t.drawArrays(i,c,d),n.update(d,i,1)}function a(c,d,f){f!==0&&(t.drawArraysInstanced(i,c,d,f),n.update(d,i,f))}function o(c,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,f);let p=0;for(let m=0;m<f;m++)p+=d[m];n.update(p,i,1)}function l(c,d,f,h){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)a(c[m],d[m],h[m]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,d,0,h,0,f);let m=0;for(let y=0;y<f;y++)m+=d[y]*h[y];n.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function xE(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(b){return!(b!==qn&&i.convert(b)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){const T=b===fo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Li&&i.convert(b)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Si&&!T)}function l(b){if(b==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const f=n.logarithmicDepthBuffer===!0,h=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),u=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,w=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:v,maxAttributes:u,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:R,maxSamples:w}}function SE(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new $i,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||i!==0||r;return r=h,i=f.length,p},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){n=d(f,h,0)},this.setState=function(f,h,p){const m=f.clippingPlanes,y=f.clipIntersection,v=f.clipShadows,u=t.get(f);if(!r||m===null||m.length===0||s&&!v)s?d(null):c();else{const g=s?0:i,_=g*4;let M=u.clippingState||null;l.value=M,M=d(m,h,_,p);for(let R=0;R!==_;++R)M[R]=n[R];u.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,h,p,m){const y=f!==null?f.length:0;let v=null;if(y!==0){if(v=l.value,m!==!0||v===null){const u=p+y*4,g=h.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<u)&&(v=new Float32Array(u));for(let _=0,M=p;_!==y;++_,M+=4)a.copy(f[_]).applyMatrix4(g,o),a.normal.toArray(v,M),v[M+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,v}}function ME(t){let e=new WeakMap;function n(a,o){return o===Bd?a.mapping=qs:o===Hd&&(a.mapping=$s),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Bd||o===Hd)if(e.has(a)){const l=e.get(a).texture;return n(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new DS(l.height);return c.fromEquirectangularTexture(t,a),e.set(a,c),a.addEventListener("dispose",r),n(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class EE extends Pv{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Rs=4,um=[.125,.215,.35,.446,.526,.582],Pr=20,Au=new EE,dm=new qe;let Cu=null,Ru=0,Pu=0,Nu=!1;const Cr=(1+Math.sqrt(5))/2,ps=1/Cr,hm=[new z(-Cr,ps,0),new z(Cr,ps,0),new z(-ps,0,Cr),new z(ps,0,Cr),new z(0,Cr,-ps),new z(0,Cr,ps),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)];class fm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){Cu=this._renderer.getRenderTarget(),Ru=this._renderer.getActiveCubeFace(),Pu=this._renderer.getActiveMipmapLevel(),Nu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Cu,Ru,Pu),this._renderer.xr.enabled=Nu,e.scissorTest=!1,al(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===qs||e.mapping===$s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Cu=this._renderer.getRenderTarget(),Ru=this._renderer.getActiveCubeFace(),Pu=this._renderer.getActiveMipmapLevel(),Nu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:fo,format:qn,colorSpace:na,depthBuffer:!1},r=pm(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pm(e,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wE(s)),this._blurMaterial=bE(s,e,n)}return r}_compileMaterial(e){const n=new Ht(this._lodPlanes[0],e);this._renderer.compile(n,Au)}_sceneToCubeUV(e,n,i,r){const o=new fn(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,h=d.toneMapping;d.getClearColor(dm),d.toneMapping=ur,d.autoClear=!1;const p=new Ti({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),m=new Ht(new vo,p);let y=!1;const v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,y=!0):(p.color.copy(dm),y=!0);for(let u=0;u<6;u++){const g=u%3;g===0?(o.up.set(0,l[u],0),o.lookAt(c[u],0,0)):g===1?(o.up.set(0,0,l[u]),o.lookAt(0,c[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,c[u]));const _=this._cubeSize;al(r,g*_,u>2?_:0,_,_),d.setRenderTarget(r),y&&d.render(m,o),d.render(e,o)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=h,d.autoClear=f,e.background=v}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===qs||e.mapping===$s;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=gm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mm());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Ht(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;al(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,Au)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=hm[(r-s-1)%hm.length];this._blur(e,s-1,s,a,o)}n.autoClear=i}_blur(e,n,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,f=new Ht(this._lodPlanes[r],c),h=c.uniforms,p=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Pr-1),y=s/m,v=isFinite(s)?1+Math.floor(d*y):Pr;v>Pr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Pr}`);const u=[];let g=0;for(let b=0;b<Pr;++b){const T=b/y,E=Math.exp(-T*T/2);u.push(E),b===0?g+=E:b<v&&(g+=2*E)}for(let b=0;b<u.length;b++)u[b]=u[b]/g;h.envMap.value=e.texture,h.samples.value=v,h.weights.value=u,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:_}=this;h.dTheta.value=m,h.mipInt.value=_-i;const M=this._sizeLods[r],R=3*M*(r>_-Rs?r-_+Rs:0),w=4*(this._cubeSize-M);al(n,R,w,3*M,2*M),l.setRenderTarget(n),l.render(f,Au)}}function wE(t){const e=[],n=[],i=[];let r=t;const s=t-Rs+1+um.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);n.push(o);let l=1/o;a>t-Rs?l=um[a-t+Rs-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),d=-c,f=1+c,h=[d,d,f,d,f,f,d,d,f,f,d,f],p=6,m=6,y=3,v=2,u=1,g=new Float32Array(y*m*p),_=new Float32Array(v*m*p),M=new Float32Array(u*m*p);for(let w=0;w<p;w++){const b=w%3*2/3-1,T=w>2?0:-1,E=[b,T,0,b+2/3,T,0,b+2/3,T+1,0,b,T,0,b+2/3,T+1,0,b,T+1,0];g.set(E,y*m*w),_.set(h,v*m*w);const x=[w,w,w,w,w,w];M.set(x,u*m*w)}const R=new at;R.setAttribute("position",new Ze(g,y)),R.setAttribute("uv",new Ze(_,v)),R.setAttribute("faceIndex",new Ze(M,u)),e.push(R),r>Rs&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function pm(t,e,n){const i=new Xr(t,e,n);return i.texture.mapping=bc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function al(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function bE(t,e,n){const i=new Float32Array(Pr),r=new z(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:Pr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Mf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:cr,depthTest:!1,depthWrite:!1})}function mm(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:cr,depthTest:!1,depthWrite:!1})}function gm(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cr,depthTest:!1,depthWrite:!1})}function Mf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function TE(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Bd||l===Hd,d=l===qs||l===$s;if(c||d){let f=e.get(o);const h=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return n===null&&(n=new fm(t)),f=c?n.fromEquirectangular(o,f):n.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{const p=o.image;return c&&p&&p.height>0||d&&p&&r(p)?(n===null&&(n=new fm(t)),f=c?n.fromEquirectangular(o):n.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function r(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function AE(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Na("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function CE(t,e,n,i){const r={},s=new WeakMap;function a(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const m in h.attributes)e.remove(h.attributes[m]);for(const m in h.morphAttributes){const y=h.morphAttributes[m];for(let v=0,u=y.length;v<u;v++)e.remove(y[v])}h.removeEventListener("dispose",a),delete r[h.id];const p=s.get(h);p&&(e.remove(p),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,n.memory.geometries--}function o(f,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,n.memory.geometries++),h}function l(f){const h=f.attributes;for(const m in h)e.update(h[m],t.ARRAY_BUFFER);const p=f.morphAttributes;for(const m in p){const y=p[m];for(let v=0,u=y.length;v<u;v++)e.update(y[v],t.ARRAY_BUFFER)}}function c(f){const h=[],p=f.index,m=f.attributes.position;let y=0;if(p!==null){const g=p.array;y=p.version;for(let _=0,M=g.length;_<M;_+=3){const R=g[_+0],w=g[_+1],b=g[_+2];h.push(R,w,w,b,b,R)}}else if(m!==void 0){const g=m.array;y=m.version;for(let _=0,M=g.length/3-1;_<M;_+=3){const R=_+0,w=_+1,b=_+2;h.push(R,w,w,b,b,R)}}else return;const v=new(Mv(h)?Cv:Av)(h,1);v.version=y;const u=s.get(f);u&&e.remove(u),s.set(f,v)}function d(f){const h=s.get(f);if(h){const p=f.index;p!==null&&h.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:o,update:l,getWireframeAttribute:d}}function RE(t,e,n){let i;function r(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,p){t.drawElements(i,p,s,h*a),n.update(p,i,1)}function c(h,p,m){m!==0&&(t.drawElementsInstanced(i,p,s,h*a,m),n.update(p,i,m))}function d(h,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,h,0,m);let v=0;for(let u=0;u<m;u++)v+=p[u];n.update(v,i,1)}function f(h,p,m,y){if(m===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let u=0;u<h.length;u++)c(h[u]/a,p[u],y[u]);else{v.multiDrawElementsInstancedWEBGL(i,p,0,s,h,0,y,0,m);let u=0;for(let g=0;g<m;g++)u+=p[g]*y[g];n.update(u,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function PE(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function NE(t,e,n){const i=new WeakMap,r=new Tt;function s(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0;let h=i.get(o);if(h===void 0||h.count!==f){let x=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",x)};var p=x;h!==void 0&&h.texture.dispose();const m=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let M=0;m===!0&&(M=1),y===!0&&(M=2),v===!0&&(M=3);let R=o.attributes.position.count*M,w=1;R>e.maxTextureSize&&(w=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const b=new Float32Array(R*w*4*f),T=new wv(b,R,w,f);T.type=Si,T.needsUpdate=!0;const E=M*4;for(let S=0;S<f;S++){const O=u[S],D=g[S],W=_[S],U=R*w*4*S;for(let H=0;H<O.count;H++){const q=H*E;m===!0&&(r.fromBufferAttribute(O,H),b[U+q+0]=r.x,b[U+q+1]=r.y,b[U+q+2]=r.z,b[U+q+3]=0),y===!0&&(r.fromBufferAttribute(D,H),b[U+q+4]=r.x,b[U+q+5]=r.y,b[U+q+6]=r.z,b[U+q+7]=0),v===!0&&(r.fromBufferAttribute(W,H),b[U+q+8]=r.x,b[U+q+9]=r.y,b[U+q+10]=r.z,b[U+q+11]=W.itemSize===4?r.w:1)}}h={count:f,texture:T,size:new Ve(R,w)},i.set(o,h),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];const y=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(t,"morphTargetBaseInfluence",y),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}return{update:s}}function LE(t,e,n,i){let r=new WeakMap;function s(l){const c=i.render.frame,d=l.geometry,f=e.get(l,d);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return f}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:a}}class Iv extends nn{constructor(e,n,i,r,s,a,o,l,c,d=Os){if(d!==Os&&d!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===Os&&(i=jr),i===void 0&&d===Zs&&(i=Ks),super(null,r,s,a,o,l,d,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=o!==void 0?o:Zn,this.minFilter=l!==void 0?l:Zn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const Uv=new nn,vm=new Iv(1,1),kv=new wv,Fv=new vS,Ov=new Nv,_m=[],ym=[],xm=new Float32Array(16),Sm=new Float32Array(9),Mm=new Float32Array(4);function ra(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=_m[r];if(s===void 0&&(s=new Float32Array(r),_m[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function Ut(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function kt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Rc(t,e){let n=ym[e];n===void 0&&(n=new Int32Array(e),ym[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function DE(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function IE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ut(n,e))return;t.uniform2fv(this.addr,e),kt(n,e)}}function UE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Ut(n,e))return;t.uniform3fv(this.addr,e),kt(n,e)}}function kE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ut(n,e))return;t.uniform4fv(this.addr,e),kt(n,e)}}function FE(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ut(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),kt(n,e)}else{if(Ut(n,i))return;Mm.set(i),t.uniformMatrix2fv(this.addr,!1,Mm),kt(n,i)}}function OE(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ut(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),kt(n,e)}else{if(Ut(n,i))return;Sm.set(i),t.uniformMatrix3fv(this.addr,!1,Sm),kt(n,i)}}function zE(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ut(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),kt(n,e)}else{if(Ut(n,i))return;xm.set(i),t.uniformMatrix4fv(this.addr,!1,xm),kt(n,i)}}function BE(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function HE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ut(n,e))return;t.uniform2iv(this.addr,e),kt(n,e)}}function VE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ut(n,e))return;t.uniform3iv(this.addr,e),kt(n,e)}}function GE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ut(n,e))return;t.uniform4iv(this.addr,e),kt(n,e)}}function WE(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function jE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ut(n,e))return;t.uniform2uiv(this.addr,e),kt(n,e)}}function XE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ut(n,e))return;t.uniform3uiv(this.addr,e),kt(n,e)}}function YE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ut(n,e))return;t.uniform4uiv(this.addr,e),kt(n,e)}}function qE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?(vm.compareFunction=Sv,s=vm):s=Uv,n.setTexture2D(e||s,r)}function $E(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Fv,r)}function KE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||Ov,r)}function ZE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||kv,r)}function QE(t){switch(t){case 5126:return DE;case 35664:return IE;case 35665:return UE;case 35666:return kE;case 35674:return FE;case 35675:return OE;case 35676:return zE;case 5124:case 35670:return BE;case 35667:case 35671:return HE;case 35668:case 35672:return VE;case 35669:case 35673:return GE;case 5125:return WE;case 36294:return jE;case 36295:return XE;case 36296:return YE;case 35678:case 36198:case 36298:case 36306:case 35682:return qE;case 35679:case 36299:case 36307:return $E;case 35680:case 36300:case 36308:case 36293:return KE;case 36289:case 36303:case 36311:case 36292:return ZE}}function JE(t,e){t.uniform1fv(this.addr,e)}function ew(t,e){const n=ra(e,this.size,2);t.uniform2fv(this.addr,n)}function tw(t,e){const n=ra(e,this.size,3);t.uniform3fv(this.addr,n)}function nw(t,e){const n=ra(e,this.size,4);t.uniform4fv(this.addr,n)}function iw(t,e){const n=ra(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function rw(t,e){const n=ra(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function sw(t,e){const n=ra(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function aw(t,e){t.uniform1iv(this.addr,e)}function ow(t,e){t.uniform2iv(this.addr,e)}function lw(t,e){t.uniform3iv(this.addr,e)}function cw(t,e){t.uniform4iv(this.addr,e)}function uw(t,e){t.uniform1uiv(this.addr,e)}function dw(t,e){t.uniform2uiv(this.addr,e)}function hw(t,e){t.uniform3uiv(this.addr,e)}function fw(t,e){t.uniform4uiv(this.addr,e)}function pw(t,e,n){const i=this.cache,r=e.length,s=Rc(n,r);Ut(i,s)||(t.uniform1iv(this.addr,s),kt(i,s));for(let a=0;a!==r;++a)n.setTexture2D(e[a]||Uv,s[a])}function mw(t,e,n){const i=this.cache,r=e.length,s=Rc(n,r);Ut(i,s)||(t.uniform1iv(this.addr,s),kt(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||Fv,s[a])}function gw(t,e,n){const i=this.cache,r=e.length,s=Rc(n,r);Ut(i,s)||(t.uniform1iv(this.addr,s),kt(i,s));for(let a=0;a!==r;++a)n.setTextureCube(e[a]||Ov,s[a])}function vw(t,e,n){const i=this.cache,r=e.length,s=Rc(n,r);Ut(i,s)||(t.uniform1iv(this.addr,s),kt(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||kv,s[a])}function _w(t){switch(t){case 5126:return JE;case 35664:return ew;case 35665:return tw;case 35666:return nw;case 35674:return iw;case 35675:return rw;case 35676:return sw;case 5124:case 35670:return aw;case 35667:case 35671:return ow;case 35668:case 35672:return lw;case 35669:case 35673:return cw;case 5125:return uw;case 36294:return dw;case 36295:return hw;case 36296:return fw;case 35678:case 36198:case 36298:case 36306:case 35682:return pw;case 35679:case 36299:case 36307:return mw;case 35680:case 36300:case 36308:case 36293:return gw;case 36289:case 36303:case 36311:case 36292:return vw}}class yw{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=QE(n.type)}}class xw{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=_w(n.type)}}class Sw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const Lu=/(\w+)(\])?(\[|\.)?/g;function Em(t,e){t.seq.push(e),t.map[e.id]=e}function Mw(t,e,n){const i=t.name,r=i.length;for(Lu.lastIndex=0;;){const s=Lu.exec(i),a=Lu.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Em(n,c===void 0?new yw(o,t,e):new xw(o,t,e));break}else{let f=n.map[o];f===void 0&&(f=new Sw(o),Em(n,f)),n=f}}}class Dl{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(n,r),a=e.getUniformLocation(n,s.name);Mw(s,a,this)}}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function wm(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const Ew=37297;let ww=0;function bw(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const bm=new We;function Tw(t){Je._getMatrix(bm,Je.workingColorSpace,t);const e=`mat3( ${bm.elements.map(n=>n.toFixed(4))} )`;switch(Je.getTransfer(t)){case Tc:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Tm(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+bw(t.getShaderSource(e),a)}else return r}function Aw(t,e){const n=Tw(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Cw(t,e){let n;switch(e){case Vx:n="Linear";break;case Gx:n="Reinhard";break;case Wx:n="Cineon";break;case jx:n="ACESFilmic";break;case Yx:n="AgX";break;case qx:n="Neutral";break;case Xx:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const ol=new z;function Rw(){Je.getLuminanceCoefficients(ol);const t=ol.x.toFixed(4),e=ol.y.toFixed(4),n=ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pw(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function Nw(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function Lw(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function La(t){return t!==""}function Am(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Cm(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Dw=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(t){return t.replace(Dw,Uw)}const Iw=new Map;function Uw(t,e){let n=Xe[e];if(n===void 0){const i=Iw.get(e);if(i!==void 0)n=Xe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return vh(n)}const kw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rm(t){return t.replace(kw,Fw)}function Fw(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Pm(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ow(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===lv?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===Sx?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===gi&&(e="SHADOWMAP_TYPE_VSM"),e}function zw(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case qs:case $s:e="ENVMAP_TYPE_CUBE";break;case bc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Bw(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case $s:e="ENVMAP_MODE_REFRACTION";break}return e}function Hw(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case cv:e="ENVMAP_BLENDING_MULTIPLY";break;case Bx:e="ENVMAP_BLENDING_MIX";break;case Hx:e="ENVMAP_BLENDING_ADD";break}return e}function Vw(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function Gw(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=Ow(n),c=zw(n),d=Bw(n),f=Hw(n),h=Vw(n),p=Pw(n),m=Nw(s),y=r.createProgram();let v,u,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(La).join(`
`),v.length>0&&(v+=`
`),u=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(La).join(`
`),u.length>0&&(u+=`
`)):(v=[Pm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),u=[Pm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",n.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ur?"#define TONE_MAPPING":"",n.toneMapping!==ur?Xe.tonemapping_pars_fragment:"",n.toneMapping!==ur?Cw("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Aw("linearToOutputTexel",n.outputColorSpace),Rw(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(La).join(`
`)),a=vh(a),a=Am(a,n),a=Cm(a,n),o=vh(o),o=Am(o,n),o=Cm(o,n),a=Rm(a),o=Rm(o),n.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,u=["#define varying in",n.glslVersion===Gp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Gp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const _=g+v+a,M=g+u+o,R=wm(r,r.VERTEX_SHADER,_),w=wm(r,r.FRAGMENT_SHADER,M);r.attachShader(y,R),r.attachShader(y,w),n.index0AttributeName!==void 0?r.bindAttribLocation(y,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function b(S){if(t.debug.checkShaderErrors){const O=r.getProgramInfoLog(y).trim(),D=r.getShaderInfoLog(R).trim(),W=r.getShaderInfoLog(w).trim();let U=!0,H=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(U=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,y,R,w);else{const q=Tm(r,R,"vertex"),N=Tm(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+O+`
`+q+`
`+N)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(D===""||W==="")&&(H=!1);H&&(S.diagnostics={runnable:U,programLog:O,vertexShader:{log:D,prefix:v},fragmentShader:{log:W,prefix:u}})}r.deleteShader(R),r.deleteShader(w),T=new Dl(r,y),E=Lw(r,y)}let T;this.getUniforms=function(){return T===void 0&&b(this),T};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let x=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(y,Ew)),x},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ww++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=R,this.fragmentShader=w,this}let Ww=0;class jw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new Xw(e),n.set(e,i)),i}}class Xw{constructor(e){this.id=Ww++,this.code=e,this.usedTimes=0}}function Yw(t,e,n,i,r,s,a){const o=new bv,l=new jw,c=new Set,d=[],f=r.logarithmicDepthBuffer,h=r.vertexTextures;let p=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){return c.add(E),E===0?"uv":`uv${E}`}function v(E,x,S,O,D){const W=O.fog,U=D.geometry,H=E.isMeshStandardMaterial?O.environment:null,q=(E.isMeshStandardMaterial?n:e).get(E.envMap||H),N=q&&q.mapping===bc?q.image.height:null,k=m[E.type];E.precision!==null&&(p=r.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const X=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Y=X!==void 0?X.length:0;let ae=0;U.morphAttributes.position!==void 0&&(ae=1),U.morphAttributes.normal!==void 0&&(ae=2),U.morphAttributes.color!==void 0&&(ae=3);let ge,j,Q,J;if(k){const Qe=ri[k];ge=Qe.vertexShader,j=Qe.fragmentShader}else ge=E.vertexShader,j=E.fragmentShader,l.update(E),Q=l.getVertexShaderID(E),J=l.getFragmentShaderID(E);const ie=t.getRenderTarget(),me=t.state.buffers.depth.getReversed(),de=D.isInstancedMesh===!0,Te=D.isBatchedMesh===!0,ue=!!E.map,Ie=!!E.matcap,Ke=!!q,F=!!E.aoMap,rt=!!E.lightMap,Oe=!!E.bumpMap,Be=!!E.normalMap,Le=!!E.displacementMap,je=!!E.emissiveMap,Ue=!!E.metalnessMap,P=!!E.roughnessMap,A=E.anisotropy>0,G=E.clearcoat>0,re=E.dispersion>0,se=E.iridescence>0,te=E.sheen>0,Ce=E.transmission>0,Me=A&&!!E.anisotropyMap,we=G&&!!E.clearcoatMap,Ye=G&&!!E.clearcoatNormalMap,fe=G&&!!E.clearcoatRoughnessMap,oe=se&&!!E.iridescenceMap,he=se&&!!E.iridescenceThicknessMap,xe=te&&!!E.sheenColorMap,le=te&&!!E.sheenRoughnessMap,Fe=!!E.specularMap,Ae=!!E.specularColorMap,ze=!!E.specularIntensityMap,I=Ce&&!!E.transmissionMap,ve=Ce&&!!E.thicknessMap,Z=!!E.gradientMap,ne=!!E.alphaMap,Se=E.alphaTest>0,_e=!!E.alphaHash,ke=!!E.extensions;let ot=ur;E.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(ot=t.toneMapping);const Ct={shaderID:k,shaderType:E.type,shaderName:E.name,vertexShader:ge,fragmentShader:j,defines:E.defines,customVertexShaderID:Q,customFragmentShaderID:J,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:Te,batchingColor:Te&&D._colorsTexture!==null,instancing:de,instancingColor:de&&D.instanceColor!==null,instancingMorph:de&&D.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ie===null?t.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:na,alphaToCoverage:!!E.alphaToCoverage,map:ue,matcap:Ie,envMap:Ke,envMapMode:Ke&&q.mapping,envMapCubeUVHeight:N,aoMap:F,lightMap:rt,bumpMap:Oe,normalMap:Be,displacementMap:h&&Le,emissiveMap:je,normalMapObjectSpace:Be&&E.normalMapType===Jx,normalMapTangentSpace:Be&&E.normalMapType===Qx,metalnessMap:Ue,roughnessMap:P,anisotropy:A,anisotropyMap:Me,clearcoat:G,clearcoatMap:we,clearcoatNormalMap:Ye,clearcoatRoughnessMap:fe,dispersion:re,iridescence:se,iridescenceMap:oe,iridescenceThicknessMap:he,sheen:te,sheenColorMap:xe,sheenRoughnessMap:le,specularMap:Fe,specularColorMap:Ae,specularIntensityMap:ze,transmission:Ce,transmissionMap:I,thicknessMap:ve,gradientMap:Z,opaque:E.transparent===!1&&E.blending===Fs&&E.alphaToCoverage===!1,alphaMap:ne,alphaTest:Se,alphaHash:_e,combine:E.combine,mapUv:ue&&y(E.map.channel),aoMapUv:F&&y(E.aoMap.channel),lightMapUv:rt&&y(E.lightMap.channel),bumpMapUv:Oe&&y(E.bumpMap.channel),normalMapUv:Be&&y(E.normalMap.channel),displacementMapUv:Le&&y(E.displacementMap.channel),emissiveMapUv:je&&y(E.emissiveMap.channel),metalnessMapUv:Ue&&y(E.metalnessMap.channel),roughnessMapUv:P&&y(E.roughnessMap.channel),anisotropyMapUv:Me&&y(E.anisotropyMap.channel),clearcoatMapUv:we&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&y(E.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:he&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:le&&y(E.sheenRoughnessMap.channel),specularMapUv:Fe&&y(E.specularMap.channel),specularColorMapUv:Ae&&y(E.specularColorMap.channel),specularIntensityMapUv:ze&&y(E.specularIntensityMap.channel),transmissionMapUv:I&&y(E.transmissionMap.channel),thicknessMapUv:ve&&y(E.thicknessMap.channel),alphaMapUv:ne&&y(E.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Be||A),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(ue||ne),fog:!!W,useFog:E.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:me,skinning:D.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:ae,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:t.shadowMap.enabled&&S.length>0,shadowMapType:t.shadowMap.type,toneMapping:ot,decodeVideoTexture:ue&&E.map.isVideoTexture===!0&&Je.getTransfer(E.map.colorSpace)===ct,decodeVideoTextureEmissive:je&&E.emissiveMap.isVideoTexture===!0&&Je.getTransfer(E.emissiveMap.colorSpace)===ct,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===en,flipSided:E.side===_n,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ke&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&E.extensions.multiDraw===!0||Te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ct.vertexUv1s=c.has(1),Ct.vertexUv2s=c.has(2),Ct.vertexUv3s=c.has(3),c.clear(),Ct}function u(E){const x=[];if(E.shaderID?x.push(E.shaderID):(x.push(E.customVertexShaderID),x.push(E.customFragmentShaderID)),E.defines!==void 0)for(const S in E.defines)x.push(S),x.push(E.defines[S]);return E.isRawShaderMaterial===!1&&(g(x,E),_(x,E),x.push(t.outputColorSpace)),x.push(E.customProgramCacheKey),x.join()}function g(E,x){E.push(x.precision),E.push(x.outputColorSpace),E.push(x.envMapMode),E.push(x.envMapCubeUVHeight),E.push(x.mapUv),E.push(x.alphaMapUv),E.push(x.lightMapUv),E.push(x.aoMapUv),E.push(x.bumpMapUv),E.push(x.normalMapUv),E.push(x.displacementMapUv),E.push(x.emissiveMapUv),E.push(x.metalnessMapUv),E.push(x.roughnessMapUv),E.push(x.anisotropyMapUv),E.push(x.clearcoatMapUv),E.push(x.clearcoatNormalMapUv),E.push(x.clearcoatRoughnessMapUv),E.push(x.iridescenceMapUv),E.push(x.iridescenceThicknessMapUv),E.push(x.sheenColorMapUv),E.push(x.sheenRoughnessMapUv),E.push(x.specularMapUv),E.push(x.specularColorMapUv),E.push(x.specularIntensityMapUv),E.push(x.transmissionMapUv),E.push(x.thicknessMapUv),E.push(x.combine),E.push(x.fogExp2),E.push(x.sizeAttenuation),E.push(x.morphTargetsCount),E.push(x.morphAttributeCount),E.push(x.numDirLights),E.push(x.numPointLights),E.push(x.numSpotLights),E.push(x.numSpotLightMaps),E.push(x.numHemiLights),E.push(x.numRectAreaLights),E.push(x.numDirLightShadows),E.push(x.numPointLightShadows),E.push(x.numSpotLightShadows),E.push(x.numSpotLightShadowsWithMaps),E.push(x.numLightProbes),E.push(x.shadowMapType),E.push(x.toneMapping),E.push(x.numClippingPlanes),E.push(x.numClipIntersection),E.push(x.depthPacking)}function _(E,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),E.push(o.mask)}function M(E){const x=m[E.type];let S;if(x){const O=ri[x];S=RS.clone(O.uniforms)}else S=E.uniforms;return S}function R(E,x){let S;for(let O=0,D=d.length;O<D;O++){const W=d[O];if(W.cacheKey===x){S=W,++S.usedTimes;break}}return S===void 0&&(S=new Gw(t,x,E,s),d.push(S)),S}function w(E){if(--E.usedTimes===0){const x=d.indexOf(E);d[x]=d[d.length-1],d.pop(),E.destroy()}}function b(E){l.remove(E)}function T(){l.dispose()}return{getParameters:v,getProgramCacheKey:u,getUniforms:M,acquireProgram:R,releaseProgram:w,releaseShaderCache:b,programs:d,dispose:T}}function qw(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function $w(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Nm(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Lm(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(f,h,p,m,y,v){let u=t[e];return u===void 0?(u={id:f.id,object:f,geometry:h,material:p,groupOrder:m,renderOrder:f.renderOrder,z:y,group:v},t[e]=u):(u.id=f.id,u.object=f,u.geometry=h,u.material=p,u.groupOrder=m,u.renderOrder=f.renderOrder,u.z=y,u.group=v),e++,u}function o(f,h,p,m,y,v){const u=a(f,h,p,m,y,v);p.transmission>0?i.push(u):p.transparent===!0?r.push(u):n.push(u)}function l(f,h,p,m,y,v){const u=a(f,h,p,m,y,v);p.transmission>0?i.unshift(u):p.transparent===!0?r.unshift(u):n.unshift(u)}function c(f,h){n.length>1&&n.sort(f||$w),i.length>1&&i.sort(h||Nm),r.length>1&&r.sort(h||Nm)}function d(){for(let f=e,h=t.length;f<h;f++){const p=t[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:d,sort:c}}function Kw(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new Lm,t.set(i,[a])):r>=s.length?(a=new Lm,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function Zw(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new z,color:new qe};break;case"SpotLight":n={position:new z,direction:new z,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new z,color:new qe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new z,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":n={color:new qe,position:new z,halfWidth:new z,halfHeight:new z};break}return t[e.id]=n,n}}}function Qw(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let Jw=0;function eb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function tb(t){const e=new Zw,n=Qw(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);const r=new z,s=new wt,a=new wt;function o(c){let d=0,f=0,h=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let p=0,m=0,y=0,v=0,u=0,g=0,_=0,M=0,R=0,w=0,b=0;c.sort(eb);for(let E=0,x=c.length;E<x;E++){const S=c[E],O=S.color,D=S.intensity,W=S.distance,U=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)d+=O.r*D,f+=O.g*D,h+=O.b*D;else if(S.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(S.sh.coefficients[H],D);b++}else if(S.isDirectionalLight){const H=e.get(S);if(H.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const q=S.shadow,N=n.get(S);N.shadowIntensity=q.intensity,N.shadowBias=q.bias,N.shadowNormalBias=q.normalBias,N.shadowRadius=q.radius,N.shadowMapSize=q.mapSize,i.directionalShadow[p]=N,i.directionalShadowMap[p]=U,i.directionalShadowMatrix[p]=S.shadow.matrix,g++}i.directional[p]=H,p++}else if(S.isSpotLight){const H=e.get(S);H.position.setFromMatrixPosition(S.matrixWorld),H.color.copy(O).multiplyScalar(D),H.distance=W,H.coneCos=Math.cos(S.angle),H.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),H.decay=S.decay,i.spot[y]=H;const q=S.shadow;if(S.map&&(i.spotLightMap[R]=S.map,R++,q.updateMatrices(S),S.castShadow&&w++),i.spotLightMatrix[y]=q.matrix,S.castShadow){const N=n.get(S);N.shadowIntensity=q.intensity,N.shadowBias=q.bias,N.shadowNormalBias=q.normalBias,N.shadowRadius=q.radius,N.shadowMapSize=q.mapSize,i.spotShadow[y]=N,i.spotShadowMap[y]=U,M++}y++}else if(S.isRectAreaLight){const H=e.get(S);H.color.copy(O).multiplyScalar(D),H.halfWidth.set(S.width*.5,0,0),H.halfHeight.set(0,S.height*.5,0),i.rectArea[v]=H,v++}else if(S.isPointLight){const H=e.get(S);if(H.color.copy(S.color).multiplyScalar(S.intensity),H.distance=S.distance,H.decay=S.decay,S.castShadow){const q=S.shadow,N=n.get(S);N.shadowIntensity=q.intensity,N.shadowBias=q.bias,N.shadowNormalBias=q.normalBias,N.shadowRadius=q.radius,N.shadowMapSize=q.mapSize,N.shadowCameraNear=q.camera.near,N.shadowCameraFar=q.camera.far,i.pointShadow[m]=N,i.pointShadowMap[m]=U,i.pointShadowMatrix[m]=S.shadow.matrix,_++}i.point[m]=H,m++}else if(S.isHemisphereLight){const H=e.get(S);H.skyColor.copy(S.color).multiplyScalar(D),H.groundColor.copy(S.groundColor).multiplyScalar(D),i.hemi[u]=H,u++}}v>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=h;const T=i.hash;(T.directionalLength!==p||T.pointLength!==m||T.spotLength!==y||T.rectAreaLength!==v||T.hemiLength!==u||T.numDirectionalShadows!==g||T.numPointShadows!==_||T.numSpotShadows!==M||T.numSpotMaps!==R||T.numLightProbes!==b)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=v,i.point.length=m,i.hemi.length=u,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=g,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=M+R-w,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=b,T.directionalLength=p,T.pointLength=m,T.spotLength=y,T.rectAreaLength=v,T.hemiLength=u,T.numDirectionalShadows=g,T.numPointShadows=_,T.numSpotShadows=M,T.numSpotMaps=R,T.numLightProbes=b,i.version=Jw++)}function l(c,d){let f=0,h=0,p=0,m=0,y=0;const v=d.matrixWorldInverse;for(let u=0,g=c.length;u<g;u++){const _=c[u];if(_.isDirectionalLight){const M=i.directional[f];M.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(v),f++}else if(_.isSpotLight){const M=i.spot[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(v),M.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(v),p++}else if(_.isRectAreaLight){const M=i.rectArea[m];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(v),a.identity(),s.copy(_.matrixWorld),s.premultiply(v),a.extractRotation(s),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){const M=i.point[h];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(v),h++}else if(_.isHemisphereLight){const M=i.hemi[y];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(v),y++}}}return{setup:o,setupView:l,state:i}}function Dm(t){const e=new tb(t),n=[],i=[];function r(d){c.camera=d,n.length=0,i.length=0}function s(d){n.push(d)}function a(d){i.push(d)}function o(){e.setup(n)}function l(d){e.setupView(n,d)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function nb(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Dm(t),e.set(r,[o])):s>=a.length?(o=new Dm(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}class ib extends ia{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Kx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class rb extends ia{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const sb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ab=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function ob(t,e,n){let i=new Lv;const r=new Ve,s=new Ve,a=new Tt,o=new ib({depthPacking:Zx}),l=new rb,c={},d=n.maxTextureSize,f={[fr]:_n,[_n]:fr,[en]:en},h=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:sb,fragmentShader:ab}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const m=new at;m.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Ht(m,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lv;let u=this.type;this.render=function(w,b,T){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||w.length===0)return;const E=t.getRenderTarget(),x=t.getActiveCubeFace(),S=t.getActiveMipmapLevel(),O=t.state;O.setBlending(cr),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const D=u!==gi&&this.type===gi,W=u===gi&&this.type!==gi;for(let U=0,H=w.length;U<H;U++){const q=w[U],N=q.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);const k=N.getFrameExtents();if(r.multiply(k),s.copy(N.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/k.x),r.x=s.x*k.x,N.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/k.y),r.y=s.y*k.y,N.mapSize.y=s.y)),N.map===null||D===!0||W===!0){const Y=this.type!==gi?{minFilter:Zn,magFilter:Zn}:{};N.map!==null&&N.map.dispose(),N.map=new Xr(r.x,r.y,Y),N.map.texture.name=q.name+".shadowMap",N.camera.updateProjectionMatrix()}t.setRenderTarget(N.map),t.clear();const X=N.getViewportCount();for(let Y=0;Y<X;Y++){const ae=N.getViewport(Y);a.set(s.x*ae.x,s.y*ae.y,s.x*ae.z,s.y*ae.w),O.viewport(a),N.updateMatrices(q,Y),i=N.getFrustum(),M(b,T,N.camera,q,this.type)}N.isPointLightShadow!==!0&&this.type===gi&&g(N,T),N.needsUpdate=!1}u=this.type,v.needsUpdate=!1,t.setRenderTarget(E,x,S)};function g(w,b){const T=e.update(y);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Xr(r.x,r.y)),h.uniforms.shadow_pass.value=w.map.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(b,null,T,h,y,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(b,null,T,p,y,null)}function _(w,b,T,E){let x=null;const S=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(S!==void 0)x=S;else if(x=T.isPointLight===!0?l:o,t.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const O=x.uuid,D=b.uuid;let W=c[O];W===void 0&&(W={},c[O]=W);let U=W[D];U===void 0&&(U=x.clone(),W[D]=U,b.addEventListener("dispose",R)),x=U}if(x.visible=b.visible,x.wireframe=b.wireframe,E===gi?x.side=b.shadowSide!==null?b.shadowSide:b.side:x.side=b.shadowSide!==null?b.shadowSide:f[b.side],x.alphaMap=b.alphaMap,x.alphaTest=b.alphaTest,x.map=b.map,x.clipShadows=b.clipShadows,x.clippingPlanes=b.clippingPlanes,x.clipIntersection=b.clipIntersection,x.displacementMap=b.displacementMap,x.displacementScale=b.displacementScale,x.displacementBias=b.displacementBias,x.wireframeLinewidth=b.wireframeLinewidth,x.linewidth=b.linewidth,T.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const O=t.properties.get(x);O.light=T}return x}function M(w,b,T,E,x){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===gi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);const D=e.update(w),W=w.material;if(Array.isArray(W)){const U=D.groups;for(let H=0,q=U.length;H<q;H++){const N=U[H],k=W[N.materialIndex];if(k&&k.visible){const X=_(w,k,E,x);w.onBeforeShadow(t,w,b,T,D,X,N),t.renderBufferDirect(T,null,D,X,w,N),w.onAfterShadow(t,w,b,T,D,X,N)}}}else if(W.visible){const U=_(w,W,E,x);w.onBeforeShadow(t,w,b,T,D,U,null),t.renderBufferDirect(T,null,D,U,w,null),w.onAfterShadow(t,w,b,T,D,U,null)}}const O=w.children;for(let D=0,W=O.length;D<W;D++)M(O[D],b,T,E,x)}function R(w){w.target.removeEventListener("dispose",R);for(const T in c){const E=c[T],x=w.target.uuid;x in E&&(E[x].dispose(),delete E[x])}}}const lb={[Dd]:Id,[Ud]:Od,[kd]:zd,[Ys]:Fd,[Id]:Dd,[Od]:Ud,[zd]:kd,[Fd]:Ys};function cb(t,e){function n(){let I=!1;const ve=new Tt;let Z=null;const ne=new Tt(0,0,0,0);return{setMask:function(Se){Z!==Se&&!I&&(t.colorMask(Se,Se,Se,Se),Z=Se)},setLocked:function(Se){I=Se},setClear:function(Se,_e,ke,ot,Ct){Ct===!0&&(Se*=ot,_e*=ot,ke*=ot),ve.set(Se,_e,ke,ot),ne.equals(ve)===!1&&(t.clearColor(Se,_e,ke,ot),ne.copy(ve))},reset:function(){I=!1,Z=null,ne.set(-1,0,0,0)}}}function i(){let I=!1,ve=!1,Z=null,ne=null,Se=null;return{setReversed:function(_e){if(ve!==_e){const ke=e.get("EXT_clip_control");ve?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT);const ot=Se;Se=null,this.setClear(ot)}ve=_e},getReversed:function(){return ve},setTest:function(_e){_e?ie(t.DEPTH_TEST):me(t.DEPTH_TEST)},setMask:function(_e){Z!==_e&&!I&&(t.depthMask(_e),Z=_e)},setFunc:function(_e){if(ve&&(_e=lb[_e]),ne!==_e){switch(_e){case Dd:t.depthFunc(t.NEVER);break;case Id:t.depthFunc(t.ALWAYS);break;case Ud:t.depthFunc(t.LESS);break;case Ys:t.depthFunc(t.LEQUAL);break;case kd:t.depthFunc(t.EQUAL);break;case Fd:t.depthFunc(t.GEQUAL);break;case Od:t.depthFunc(t.GREATER);break;case zd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ne=_e}},setLocked:function(_e){I=_e},setClear:function(_e){Se!==_e&&(ve&&(_e=1-_e),t.clearDepth(_e),Se=_e)},reset:function(){I=!1,Z=null,ne=null,Se=null,ve=!1}}}function r(){let I=!1,ve=null,Z=null,ne=null,Se=null,_e=null,ke=null,ot=null,Ct=null;return{setTest:function(Qe){I||(Qe?ie(t.STENCIL_TEST):me(t.STENCIL_TEST))},setMask:function(Qe){ve!==Qe&&!I&&(t.stencilMask(Qe),ve=Qe)},setFunc:function(Qe,Wt,on){(Z!==Qe||ne!==Wt||Se!==on)&&(t.stencilFunc(Qe,Wt,on),Z=Qe,ne=Wt,Se=on)},setOp:function(Qe,Wt,on){(_e!==Qe||ke!==Wt||ot!==on)&&(t.stencilOp(Qe,Wt,on),_e=Qe,ke=Wt,ot=on)},setLocked:function(Qe){I=Qe},setClear:function(Qe){Ct!==Qe&&(t.clearStencil(Qe),Ct=Qe)},reset:function(){I=!1,ve=null,Z=null,ne=null,Se=null,_e=null,ke=null,ot=null,Ct=null}}}const s=new n,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let d={},f={},h=new WeakMap,p=[],m=null,y=!1,v=null,u=null,g=null,_=null,M=null,R=null,w=null,b=new qe(0,0,0),T=0,E=!1,x=null,S=null,O=null,D=null,W=null;const U=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,q=0;const N=t.getParameter(t.VERSION);N.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(N)[1]),H=q>=1):N.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),H=q>=2);let k=null,X={};const Y=t.getParameter(t.SCISSOR_BOX),ae=t.getParameter(t.VIEWPORT),ge=new Tt().fromArray(Y),j=new Tt().fromArray(ae);function Q(I,ve,Z,ne){const Se=new Uint8Array(4),_e=t.createTexture();t.bindTexture(I,_e),t.texParameteri(I,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(I,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ke=0;ke<Z;ke++)I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY?t.texImage3D(ve,0,t.RGBA,1,1,ne,0,t.RGBA,t.UNSIGNED_BYTE,Se):t.texImage2D(ve+ke,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Se);return _e}const J={};J[t.TEXTURE_2D]=Q(t.TEXTURE_2D,t.TEXTURE_2D,1),J[t.TEXTURE_CUBE_MAP]=Q(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[t.TEXTURE_2D_ARRAY]=Q(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),J[t.TEXTURE_3D]=Q(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(t.DEPTH_TEST),a.setFunc(Ys),Oe(!1),Be(Op),ie(t.CULL_FACE),F(cr);function ie(I){d[I]!==!0&&(t.enable(I),d[I]=!0)}function me(I){d[I]!==!1&&(t.disable(I),d[I]=!1)}function de(I,ve){return f[I]!==ve?(t.bindFramebuffer(I,ve),f[I]=ve,I===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=ve),I===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=ve),!0):!1}function Te(I,ve){let Z=p,ne=!1;if(I){Z=h.get(ve),Z===void 0&&(Z=[],h.set(ve,Z));const Se=I.textures;if(Z.length!==Se.length||Z[0]!==t.COLOR_ATTACHMENT0){for(let _e=0,ke=Se.length;_e<ke;_e++)Z[_e]=t.COLOR_ATTACHMENT0+_e;Z.length=Se.length,ne=!0}}else Z[0]!==t.BACK&&(Z[0]=t.BACK,ne=!0);ne&&t.drawBuffers(Z)}function ue(I){return m!==I?(t.useProgram(I),m=I,!0):!1}const Ie={[Rr]:t.FUNC_ADD,[Ex]:t.FUNC_SUBTRACT,[wx]:t.FUNC_REVERSE_SUBTRACT};Ie[bx]=t.MIN,Ie[Tx]=t.MAX;const Ke={[Ax]:t.ZERO,[Cx]:t.ONE,[Rx]:t.SRC_COLOR,[Nd]:t.SRC_ALPHA,[Ux]:t.SRC_ALPHA_SATURATE,[Dx]:t.DST_COLOR,[Nx]:t.DST_ALPHA,[Px]:t.ONE_MINUS_SRC_COLOR,[Ld]:t.ONE_MINUS_SRC_ALPHA,[Ix]:t.ONE_MINUS_DST_COLOR,[Lx]:t.ONE_MINUS_DST_ALPHA,[kx]:t.CONSTANT_COLOR,[Fx]:t.ONE_MINUS_CONSTANT_COLOR,[Ox]:t.CONSTANT_ALPHA,[zx]:t.ONE_MINUS_CONSTANT_ALPHA};function F(I,ve,Z,ne,Se,_e,ke,ot,Ct,Qe){if(I===cr){y===!0&&(me(t.BLEND),y=!1);return}if(y===!1&&(ie(t.BLEND),y=!0),I!==Mx){if(I!==v||Qe!==E){if((u!==Rr||M!==Rr)&&(t.blendEquation(t.FUNC_ADD),u=Rr,M=Rr),Qe)switch(I){case Fs:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ci:t.blendFunc(t.ONE,t.ONE);break;case zp:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Bp:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Fs:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ci:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case zp:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Bp:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}g=null,_=null,R=null,w=null,b.set(0,0,0),T=0,v=I,E=Qe}return}Se=Se||ve,_e=_e||Z,ke=ke||ne,(ve!==u||Se!==M)&&(t.blendEquationSeparate(Ie[ve],Ie[Se]),u=ve,M=Se),(Z!==g||ne!==_||_e!==R||ke!==w)&&(t.blendFuncSeparate(Ke[Z],Ke[ne],Ke[_e],Ke[ke]),g=Z,_=ne,R=_e,w=ke),(ot.equals(b)===!1||Ct!==T)&&(t.blendColor(ot.r,ot.g,ot.b,Ct),b.copy(ot),T=Ct),v=I,E=!1}function rt(I,ve){I.side===en?me(t.CULL_FACE):ie(t.CULL_FACE);let Z=I.side===_n;ve&&(Z=!Z),Oe(Z),I.blending===Fs&&I.transparent===!1?F(cr):F(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);const ne=I.stencilWrite;o.setTest(ne),ne&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),je(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ie(t.SAMPLE_ALPHA_TO_COVERAGE):me(t.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(I){x!==I&&(I?t.frontFace(t.CW):t.frontFace(t.CCW),x=I)}function Be(I){I!==yx?(ie(t.CULL_FACE),I!==S&&(I===Op?t.cullFace(t.BACK):I===xx?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):me(t.CULL_FACE),S=I}function Le(I){I!==O&&(H&&t.lineWidth(I),O=I)}function je(I,ve,Z){I?(ie(t.POLYGON_OFFSET_FILL),(D!==ve||W!==Z)&&(t.polygonOffset(ve,Z),D=ve,W=Z)):me(t.POLYGON_OFFSET_FILL)}function Ue(I){I?ie(t.SCISSOR_TEST):me(t.SCISSOR_TEST)}function P(I){I===void 0&&(I=t.TEXTURE0+U-1),k!==I&&(t.activeTexture(I),k=I)}function A(I,ve,Z){Z===void 0&&(k===null?Z=t.TEXTURE0+U-1:Z=k);let ne=X[Z];ne===void 0&&(ne={type:void 0,texture:void 0},X[Z]=ne),(ne.type!==I||ne.texture!==ve)&&(k!==Z&&(t.activeTexture(Z),k=Z),t.bindTexture(I,ve||J[I]),ne.type=I,ne.texture=ve)}function G(){const I=X[k];I!==void 0&&I.type!==void 0&&(t.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function re(){try{t.compressedTexImage2D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function se(){try{t.compressedTexImage3D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function te(){try{t.texSubImage2D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ce(){try{t.texSubImage3D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Me(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function we(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ye(){try{t.texStorage2D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function fe(){try{t.texStorage3D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function oe(){try{t.texImage2D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function he(){try{t.texImage3D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xe(I){ge.equals(I)===!1&&(t.scissor(I.x,I.y,I.z,I.w),ge.copy(I))}function le(I){j.equals(I)===!1&&(t.viewport(I.x,I.y,I.z,I.w),j.copy(I))}function Fe(I,ve){let Z=c.get(ve);Z===void 0&&(Z=new WeakMap,c.set(ve,Z));let ne=Z.get(I);ne===void 0&&(ne=t.getUniformBlockIndex(ve,I.name),Z.set(I,ne))}function Ae(I,ve){const ne=c.get(ve).get(I);l.get(ve)!==ne&&(t.uniformBlockBinding(ve,ne,I.__bindingPointIndex),l.set(ve,ne))}function ze(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),d={},k=null,X={},f={},h=new WeakMap,p=[],m=null,y=!1,v=null,u=null,g=null,_=null,M=null,R=null,w=null,b=new qe(0,0,0),T=0,E=!1,x=null,S=null,O=null,D=null,W=null,ge.set(0,0,t.canvas.width,t.canvas.height),j.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ie,disable:me,bindFramebuffer:de,drawBuffers:Te,useProgram:ue,setBlending:F,setMaterial:rt,setFlipSided:Oe,setCullFace:Be,setLineWidth:Le,setPolygonOffset:je,setScissorTest:Ue,activeTexture:P,bindTexture:A,unbindTexture:G,compressedTexImage2D:re,compressedTexImage3D:se,texImage2D:oe,texImage3D:he,updateUBOMapping:Fe,uniformBlockBinding:Ae,texStorage2D:Ye,texStorage3D:fe,texSubImage2D:te,texSubImage3D:Ce,compressedTexSubImage2D:Me,compressedTexSubImage3D:we,scissor:xe,viewport:le,reset:ze}}function Im(t,e,n,i){const r=ub(i);switch(n){case pv:return t*e;case gv:return t*e;case vv:return t*e*2;case _v:return t*e/r.components*r.byteLength;case yf:return t*e/r.components*r.byteLength;case yv:return t*e*2/r.components*r.byteLength;case xf:return t*e*2/r.components*r.byteLength;case mv:return t*e*3/r.components*r.byteLength;case qn:return t*e*4/r.components*r.byteLength;case Sf:return t*e*4/r.components*r.byteLength;case Al:case Cl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Rl:case Pl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case jd:case Yd:return Math.max(t,16)*Math.max(e,8)/4;case Wd:case Xd:return Math.max(t,8)*Math.max(e,8)/2;case qd:case $d:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Kd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Zd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Qd:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Jd:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case eh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case th:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case nh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case ih:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case rh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case sh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case ah:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case oh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case lh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case ch:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case uh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Nl:case dh:case hh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case xv:case fh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case ph:case mh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function ub(t){switch(t){case Li:case dv:return{byteLength:1,components:1};case so:case hv:case fo:return{byteLength:2,components:1};case vf:case _f:return{byteLength:2,components:4};case jr:case gf:case Si:return{byteLength:4,components:1};case fv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}function db(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,d=new WeakMap;let f;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,A){return p?new OffscreenCanvas(P,A):sc("canvas")}function y(P,A,G){let re=1;const se=Ue(P);if((se.width>G||se.height>G)&&(re=G/Math.max(se.width,se.height)),re<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const te=Math.floor(re*se.width),Ce=Math.floor(re*se.height);f===void 0&&(f=m(te,Ce));const Me=A?m(te,Ce):f;return Me.width=te,Me.height=Ce,Me.getContext("2d").drawImage(P,0,0,te,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+te+"x"+Ce+")."),Me}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),P;return P}function v(P){return P.generateMipmaps}function u(P){t.generateMipmap(P)}function g(P){return P.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?t.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function _(P,A,G,re,se=!1){if(P!==null){if(t[P]!==void 0)return t[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let te=A;if(A===t.RED&&(G===t.FLOAT&&(te=t.R32F),G===t.HALF_FLOAT&&(te=t.R16F),G===t.UNSIGNED_BYTE&&(te=t.R8)),A===t.RED_INTEGER&&(G===t.UNSIGNED_BYTE&&(te=t.R8UI),G===t.UNSIGNED_SHORT&&(te=t.R16UI),G===t.UNSIGNED_INT&&(te=t.R32UI),G===t.BYTE&&(te=t.R8I),G===t.SHORT&&(te=t.R16I),G===t.INT&&(te=t.R32I)),A===t.RG&&(G===t.FLOAT&&(te=t.RG32F),G===t.HALF_FLOAT&&(te=t.RG16F),G===t.UNSIGNED_BYTE&&(te=t.RG8)),A===t.RG_INTEGER&&(G===t.UNSIGNED_BYTE&&(te=t.RG8UI),G===t.UNSIGNED_SHORT&&(te=t.RG16UI),G===t.UNSIGNED_INT&&(te=t.RG32UI),G===t.BYTE&&(te=t.RG8I),G===t.SHORT&&(te=t.RG16I),G===t.INT&&(te=t.RG32I)),A===t.RGB_INTEGER&&(G===t.UNSIGNED_BYTE&&(te=t.RGB8UI),G===t.UNSIGNED_SHORT&&(te=t.RGB16UI),G===t.UNSIGNED_INT&&(te=t.RGB32UI),G===t.BYTE&&(te=t.RGB8I),G===t.SHORT&&(te=t.RGB16I),G===t.INT&&(te=t.RGB32I)),A===t.RGBA_INTEGER&&(G===t.UNSIGNED_BYTE&&(te=t.RGBA8UI),G===t.UNSIGNED_SHORT&&(te=t.RGBA16UI),G===t.UNSIGNED_INT&&(te=t.RGBA32UI),G===t.BYTE&&(te=t.RGBA8I),G===t.SHORT&&(te=t.RGBA16I),G===t.INT&&(te=t.RGBA32I)),A===t.RGB&&G===t.UNSIGNED_INT_5_9_9_9_REV&&(te=t.RGB9_E5),A===t.RGBA){const Ce=se?Tc:Je.getTransfer(re);G===t.FLOAT&&(te=t.RGBA32F),G===t.HALF_FLOAT&&(te=t.RGBA16F),G===t.UNSIGNED_BYTE&&(te=Ce===ct?t.SRGB8_ALPHA8:t.RGBA8),G===t.UNSIGNED_SHORT_4_4_4_4&&(te=t.RGBA4),G===t.UNSIGNED_SHORT_5_5_5_1&&(te=t.RGB5_A1)}return(te===t.R16F||te===t.R32F||te===t.RG16F||te===t.RG32F||te===t.RGBA16F||te===t.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function M(P,A){let G;return P?A===null||A===jr||A===Ks?G=t.DEPTH24_STENCIL8:A===Si?G=t.DEPTH32F_STENCIL8:A===so&&(G=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===jr||A===Ks?G=t.DEPTH_COMPONENT24:A===Si?G=t.DEPTH_COMPONENT32F:A===so&&(G=t.DEPTH_COMPONENT16),G}function R(P,A){return v(P)===!0||P.isFramebufferTexture&&P.minFilter!==Zn&&P.minFilter!==ai?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function w(P){const A=P.target;A.removeEventListener("dispose",w),T(A),A.isVideoTexture&&d.delete(A)}function b(P){const A=P.target;A.removeEventListener("dispose",b),x(A)}function T(P){const A=i.get(P);if(A.__webglInit===void 0)return;const G=P.source,re=h.get(G);if(re){const se=re[A.__cacheKey];se.usedTimes--,se.usedTimes===0&&E(P),Object.keys(re).length===0&&h.delete(G)}i.remove(P)}function E(P){const A=i.get(P);t.deleteTexture(A.__webglTexture);const G=P.source,re=h.get(G);delete re[A.__cacheKey],a.memory.textures--}function x(P){const A=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(A.__webglFramebuffer[re]))for(let se=0;se<A.__webglFramebuffer[re].length;se++)t.deleteFramebuffer(A.__webglFramebuffer[re][se]);else t.deleteFramebuffer(A.__webglFramebuffer[re]);A.__webglDepthbuffer&&t.deleteRenderbuffer(A.__webglDepthbuffer[re])}else{if(Array.isArray(A.__webglFramebuffer))for(let re=0;re<A.__webglFramebuffer.length;re++)t.deleteFramebuffer(A.__webglFramebuffer[re]);else t.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&t.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&t.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let re=0;re<A.__webglColorRenderbuffer.length;re++)A.__webglColorRenderbuffer[re]&&t.deleteRenderbuffer(A.__webglColorRenderbuffer[re]);A.__webglDepthRenderbuffer&&t.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const G=P.textures;for(let re=0,se=G.length;re<se;re++){const te=i.get(G[re]);te.__webglTexture&&(t.deleteTexture(te.__webglTexture),a.memory.textures--),i.remove(G[re])}i.remove(P)}let S=0;function O(){S=0}function D(){const P=S;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),S+=1,P}function W(P){const A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function U(P,A){const G=i.get(P);if(P.isVideoTexture&&Le(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){const re=P.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(G,P,A);return}}n.bindTexture(t.TEXTURE_2D,G.__webglTexture,t.TEXTURE0+A)}function H(P,A){const G=i.get(P);if(P.version>0&&G.__version!==P.version){j(G,P,A);return}n.bindTexture(t.TEXTURE_2D_ARRAY,G.__webglTexture,t.TEXTURE0+A)}function q(P,A){const G=i.get(P);if(P.version>0&&G.__version!==P.version){j(G,P,A);return}n.bindTexture(t.TEXTURE_3D,G.__webglTexture,t.TEXTURE0+A)}function N(P,A){const G=i.get(P);if(P.version>0&&G.__version!==P.version){Q(G,P,A);return}n.bindTexture(t.TEXTURE_CUBE_MAP,G.__webglTexture,t.TEXTURE0+A)}const k={[Vd]:t.REPEAT,[Ir]:t.CLAMP_TO_EDGE,[Gd]:t.MIRRORED_REPEAT},X={[Zn]:t.NEAREST,[$x]:t.NEAREST_MIPMAP_NEAREST,[Ho]:t.NEAREST_MIPMAP_LINEAR,[ai]:t.LINEAR,[su]:t.LINEAR_MIPMAP_NEAREST,[Ur]:t.LINEAR_MIPMAP_LINEAR},Y={[eS]:t.NEVER,[aS]:t.ALWAYS,[tS]:t.LESS,[Sv]:t.LEQUAL,[nS]:t.EQUAL,[sS]:t.GEQUAL,[iS]:t.GREATER,[rS]:t.NOTEQUAL};function ae(P,A){if(A.type===Si&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===ai||A.magFilter===su||A.magFilter===Ho||A.magFilter===Ur||A.minFilter===ai||A.minFilter===su||A.minFilter===Ho||A.minFilter===Ur)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(P,t.TEXTURE_WRAP_S,k[A.wrapS]),t.texParameteri(P,t.TEXTURE_WRAP_T,k[A.wrapT]),(P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY)&&t.texParameteri(P,t.TEXTURE_WRAP_R,k[A.wrapR]),t.texParameteri(P,t.TEXTURE_MAG_FILTER,X[A.magFilter]),t.texParameteri(P,t.TEXTURE_MIN_FILTER,X[A.minFilter]),A.compareFunction&&(t.texParameteri(P,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(P,t.TEXTURE_COMPARE_FUNC,Y[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Zn||A.minFilter!==Ho&&A.minFilter!==Ur||A.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");t.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function ge(P,A){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",w));const re=A.source;let se=h.get(re);se===void 0&&(se={},h.set(re,se));const te=W(A);if(te!==P.__cacheKey){se[te]===void 0&&(se[te]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,G=!0),se[te].usedTimes++;const Ce=se[P.__cacheKey];Ce!==void 0&&(se[P.__cacheKey].usedTimes--,Ce.usedTimes===0&&E(A)),P.__cacheKey=te,P.__webglTexture=se[te].texture}return G}function j(P,A,G){let re=t.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(re=t.TEXTURE_2D_ARRAY),A.isData3DTexture&&(re=t.TEXTURE_3D);const se=ge(P,A),te=A.source;n.bindTexture(re,P.__webglTexture,t.TEXTURE0+G);const Ce=i.get(te);if(te.version!==Ce.__version||se===!0){n.activeTexture(t.TEXTURE0+G);const Me=Je.getPrimaries(Je.workingColorSpace),we=A.colorSpace===Qi?null:Je.getPrimaries(A.colorSpace),Ye=A.colorSpace===Qi||Me===we?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let fe=y(A.image,!1,r.maxTextureSize);fe=je(A,fe);const oe=s.convert(A.format,A.colorSpace),he=s.convert(A.type);let xe=_(A.internalFormat,oe,he,A.colorSpace,A.isVideoTexture);ae(re,A);let le;const Fe=A.mipmaps,Ae=A.isVideoTexture!==!0,ze=Ce.__version===void 0||se===!0,I=te.dataReady,ve=R(A,fe);if(A.isDepthTexture)xe=M(A.format===Zs,A.type),ze&&(Ae?n.texStorage2D(t.TEXTURE_2D,1,xe,fe.width,fe.height):n.texImage2D(t.TEXTURE_2D,0,xe,fe.width,fe.height,0,oe,he,null));else if(A.isDataTexture)if(Fe.length>0){Ae&&ze&&n.texStorage2D(t.TEXTURE_2D,ve,xe,Fe[0].width,Fe[0].height);for(let Z=0,ne=Fe.length;Z<ne;Z++)le=Fe[Z],Ae?I&&n.texSubImage2D(t.TEXTURE_2D,Z,0,0,le.width,le.height,oe,he,le.data):n.texImage2D(t.TEXTURE_2D,Z,xe,le.width,le.height,0,oe,he,le.data);A.generateMipmaps=!1}else Ae?(ze&&n.texStorage2D(t.TEXTURE_2D,ve,xe,fe.width,fe.height),I&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,fe.width,fe.height,oe,he,fe.data)):n.texImage2D(t.TEXTURE_2D,0,xe,fe.width,fe.height,0,oe,he,fe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ae&&ze&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ve,xe,Fe[0].width,Fe[0].height,fe.depth);for(let Z=0,ne=Fe.length;Z<ne;Z++)if(le=Fe[Z],A.format!==qn)if(oe!==null)if(Ae){if(I)if(A.layerUpdates.size>0){const Se=Im(le.width,le.height,A.format,A.type);for(const _e of A.layerUpdates){const ke=le.data.subarray(_e*Se/le.data.BYTES_PER_ELEMENT,(_e+1)*Se/le.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Z,0,0,_e,le.width,le.height,1,oe,ke)}A.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Z,0,0,0,le.width,le.height,fe.depth,oe,le.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,Z,xe,le.width,le.height,fe.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?I&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,Z,0,0,0,le.width,le.height,fe.depth,oe,he,le.data):n.texImage3D(t.TEXTURE_2D_ARRAY,Z,xe,le.width,le.height,fe.depth,0,oe,he,le.data)}else{Ae&&ze&&n.texStorage2D(t.TEXTURE_2D,ve,xe,Fe[0].width,Fe[0].height);for(let Z=0,ne=Fe.length;Z<ne;Z++)le=Fe[Z],A.format!==qn?oe!==null?Ae?I&&n.compressedTexSubImage2D(t.TEXTURE_2D,Z,0,0,le.width,le.height,oe,le.data):n.compressedTexImage2D(t.TEXTURE_2D,Z,xe,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?I&&n.texSubImage2D(t.TEXTURE_2D,Z,0,0,le.width,le.height,oe,he,le.data):n.texImage2D(t.TEXTURE_2D,Z,xe,le.width,le.height,0,oe,he,le.data)}else if(A.isDataArrayTexture)if(Ae){if(ze&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ve,xe,fe.width,fe.height,fe.depth),I)if(A.layerUpdates.size>0){const Z=Im(fe.width,fe.height,A.format,A.type);for(const ne of A.layerUpdates){const Se=fe.data.subarray(ne*Z/fe.data.BYTES_PER_ELEMENT,(ne+1)*Z/fe.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ne,fe.width,fe.height,1,oe,he,Se)}A.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,oe,he,fe.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,xe,fe.width,fe.height,fe.depth,0,oe,he,fe.data);else if(A.isData3DTexture)Ae?(ze&&n.texStorage3D(t.TEXTURE_3D,ve,xe,fe.width,fe.height,fe.depth),I&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,oe,he,fe.data)):n.texImage3D(t.TEXTURE_3D,0,xe,fe.width,fe.height,fe.depth,0,oe,he,fe.data);else if(A.isFramebufferTexture){if(ze)if(Ae)n.texStorage2D(t.TEXTURE_2D,ve,xe,fe.width,fe.height);else{let Z=fe.width,ne=fe.height;for(let Se=0;Se<ve;Se++)n.texImage2D(t.TEXTURE_2D,Se,xe,Z,ne,0,oe,he,null),Z>>=1,ne>>=1}}else if(Fe.length>0){if(Ae&&ze){const Z=Ue(Fe[0]);n.texStorage2D(t.TEXTURE_2D,ve,xe,Z.width,Z.height)}for(let Z=0,ne=Fe.length;Z<ne;Z++)le=Fe[Z],Ae?I&&n.texSubImage2D(t.TEXTURE_2D,Z,0,0,oe,he,le):n.texImage2D(t.TEXTURE_2D,Z,xe,oe,he,le);A.generateMipmaps=!1}else if(Ae){if(ze){const Z=Ue(fe);n.texStorage2D(t.TEXTURE_2D,ve,xe,Z.width,Z.height)}I&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,oe,he,fe)}else n.texImage2D(t.TEXTURE_2D,0,xe,oe,he,fe);v(A)&&u(re),Ce.__version=te.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Q(P,A,G){if(A.image.length!==6)return;const re=ge(P,A),se=A.source;n.bindTexture(t.TEXTURE_CUBE_MAP,P.__webglTexture,t.TEXTURE0+G);const te=i.get(se);if(se.version!==te.__version||re===!0){n.activeTexture(t.TEXTURE0+G);const Ce=Je.getPrimaries(Je.workingColorSpace),Me=A.colorSpace===Qi?null:Je.getPrimaries(A.colorSpace),we=A.colorSpace===Qi||Ce===Me?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);const Ye=A.isCompressedTexture||A.image[0].isCompressedTexture,fe=A.image[0]&&A.image[0].isDataTexture,oe=[];for(let ne=0;ne<6;ne++)!Ye&&!fe?oe[ne]=y(A.image[ne],!0,r.maxCubemapSize):oe[ne]=fe?A.image[ne].image:A.image[ne],oe[ne]=je(A,oe[ne]);const he=oe[0],xe=s.convert(A.format,A.colorSpace),le=s.convert(A.type),Fe=_(A.internalFormat,xe,le,A.colorSpace),Ae=A.isVideoTexture!==!0,ze=te.__version===void 0||re===!0,I=se.dataReady;let ve=R(A,he);ae(t.TEXTURE_CUBE_MAP,A);let Z;if(Ye){Ae&&ze&&n.texStorage2D(t.TEXTURE_CUBE_MAP,ve,Fe,he.width,he.height);for(let ne=0;ne<6;ne++){Z=oe[ne].mipmaps;for(let Se=0;Se<Z.length;Se++){const _e=Z[Se];A.format!==qn?xe!==null?Ae?I&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Se,0,0,_e.width,_e.height,xe,_e.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Se,Fe,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?I&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Se,0,0,_e.width,_e.height,xe,le,_e.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Se,Fe,_e.width,_e.height,0,xe,le,_e.data)}}}else{if(Z=A.mipmaps,Ae&&ze){Z.length>0&&ve++;const ne=Ue(oe[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,ve,Fe,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(fe){Ae?I&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,oe[ne].width,oe[ne].height,xe,le,oe[ne].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Fe,oe[ne].width,oe[ne].height,0,xe,le,oe[ne].data);for(let Se=0;Se<Z.length;Se++){const ke=Z[Se].image[ne].image;Ae?I&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Se+1,0,0,ke.width,ke.height,xe,le,ke.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Se+1,Fe,ke.width,ke.height,0,xe,le,ke.data)}}else{Ae?I&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,xe,le,oe[ne]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Fe,xe,le,oe[ne]);for(let Se=0;Se<Z.length;Se++){const _e=Z[Se];Ae?I&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Se+1,0,0,xe,le,_e.image[ne]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Se+1,Fe,xe,le,_e.image[ne])}}}v(A)&&u(t.TEXTURE_CUBE_MAP),te.__version=se.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function J(P,A,G,re,se,te){const Ce=s.convert(G.format,G.colorSpace),Me=s.convert(G.type),we=_(G.internalFormat,Ce,Me,G.colorSpace),Ye=i.get(A),fe=i.get(G);if(fe.__renderTarget=A,!Ye.__hasExternalTextures){const oe=Math.max(1,A.width>>te),he=Math.max(1,A.height>>te);se===t.TEXTURE_3D||se===t.TEXTURE_2D_ARRAY?n.texImage3D(se,te,we,oe,he,A.depth,0,Ce,Me,null):n.texImage2D(se,te,we,oe,he,0,Ce,Me,null)}n.bindFramebuffer(t.FRAMEBUFFER,P),Be(A)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,re,se,fe.__webglTexture,0,Oe(A)):(se===t.TEXTURE_2D||se>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,re,se,fe.__webglTexture,te),n.bindFramebuffer(t.FRAMEBUFFER,null)}function ie(P,A,G){if(t.bindRenderbuffer(t.RENDERBUFFER,P),A.depthBuffer){const re=A.depthTexture,se=re&&re.isDepthTexture?re.type:null,te=M(A.stencilBuffer,se),Ce=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Me=Oe(A);Be(A)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Me,te,A.width,A.height):G?t.renderbufferStorageMultisample(t.RENDERBUFFER,Me,te,A.width,A.height):t.renderbufferStorage(t.RENDERBUFFER,te,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Ce,t.RENDERBUFFER,P)}else{const re=A.textures;for(let se=0;se<re.length;se++){const te=re[se],Ce=s.convert(te.format,te.colorSpace),Me=s.convert(te.type),we=_(te.internalFormat,Ce,Me,te.colorSpace),Ye=Oe(A);G&&Be(A)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ye,we,A.width,A.height):Be(A)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ye,we,A.width,A.height):t.renderbufferStorage(t.RENDERBUFFER,we,A.width,A.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function me(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const re=i.get(A.depthTexture);re.__renderTarget=A,(!re.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),U(A.depthTexture,0);const se=re.__webglTexture,te=Oe(A);if(A.depthTexture.format===Os)Be(A)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,se,0,te):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,se,0);else if(A.depthTexture.format===Zs)Be(A)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,se,0,te):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function de(P){const A=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){const re=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),re){const se=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,re.removeEventListener("dispose",se)};re.addEventListener("dispose",se),A.__depthDisposeCallback=se}A.__boundDepthTexture=re}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");me(A.__webglFramebuffer,P)}else if(G){A.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer[re]),A.__webglDepthbuffer[re]===void 0)A.__webglDepthbuffer[re]=t.createRenderbuffer(),ie(A.__webglDepthbuffer[re],P,!1);else{const se=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,te=A.__webglDepthbuffer[re];t.bindRenderbuffer(t.RENDERBUFFER,te),t.framebufferRenderbuffer(t.FRAMEBUFFER,se,t.RENDERBUFFER,te)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=t.createRenderbuffer(),ie(A.__webglDepthbuffer,P,!1);else{const re=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,se=A.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,se),t.framebufferRenderbuffer(t.FRAMEBUFFER,re,t.RENDERBUFFER,se)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Te(P,A,G){const re=i.get(P);A!==void 0&&J(re.__webglFramebuffer,P,P.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),G!==void 0&&de(P)}function ue(P){const A=P.texture,G=i.get(P),re=i.get(A);P.addEventListener("dispose",b);const se=P.textures,te=P.isWebGLCubeRenderTarget===!0,Ce=se.length>1;if(Ce||(re.__webglTexture===void 0&&(re.__webglTexture=t.createTexture()),re.__version=A.version,a.memory.textures++),te){G.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer[Me]=[];for(let we=0;we<A.mipmaps.length;we++)G.__webglFramebuffer[Me][we]=t.createFramebuffer()}else G.__webglFramebuffer[Me]=t.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer=[];for(let Me=0;Me<A.mipmaps.length;Me++)G.__webglFramebuffer[Me]=t.createFramebuffer()}else G.__webglFramebuffer=t.createFramebuffer();if(Ce)for(let Me=0,we=se.length;Me<we;Me++){const Ye=i.get(se[Me]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=t.createTexture(),a.memory.textures++)}if(P.samples>0&&Be(P)===!1){G.__webglMultisampledFramebuffer=t.createFramebuffer(),G.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Me=0;Me<se.length;Me++){const we=se[Me];G.__webglColorRenderbuffer[Me]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,G.__webglColorRenderbuffer[Me]);const Ye=s.convert(we.format,we.colorSpace),fe=s.convert(we.type),oe=_(we.internalFormat,Ye,fe,we.colorSpace,P.isXRRenderTarget===!0),he=Oe(P);t.renderbufferStorageMultisample(t.RENDERBUFFER,he,oe,P.width,P.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Me,t.RENDERBUFFER,G.__webglColorRenderbuffer[Me])}t.bindRenderbuffer(t.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=t.createRenderbuffer(),ie(G.__webglDepthRenderbuffer,P,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(te){n.bindTexture(t.TEXTURE_CUBE_MAP,re.__webglTexture),ae(t.TEXTURE_CUBE_MAP,A);for(let Me=0;Me<6;Me++)if(A.mipmaps&&A.mipmaps.length>0)for(let we=0;we<A.mipmaps.length;we++)J(G.__webglFramebuffer[Me][we],P,A,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,we);else J(G.__webglFramebuffer[Me],P,A,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);v(A)&&u(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ce){for(let Me=0,we=se.length;Me<we;Me++){const Ye=se[Me],fe=i.get(Ye);n.bindTexture(t.TEXTURE_2D,fe.__webglTexture),ae(t.TEXTURE_2D,Ye),J(G.__webglFramebuffer,P,Ye,t.COLOR_ATTACHMENT0+Me,t.TEXTURE_2D,0),v(Ye)&&u(t.TEXTURE_2D)}n.unbindTexture()}else{let Me=t.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Me=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Me,re.__webglTexture),ae(Me,A),A.mipmaps&&A.mipmaps.length>0)for(let we=0;we<A.mipmaps.length;we++)J(G.__webglFramebuffer[we],P,A,t.COLOR_ATTACHMENT0,Me,we);else J(G.__webglFramebuffer,P,A,t.COLOR_ATTACHMENT0,Me,0);v(A)&&u(Me),n.unbindTexture()}P.depthBuffer&&de(P)}function Ie(P){const A=P.textures;for(let G=0,re=A.length;G<re;G++){const se=A[G];if(v(se)){const te=g(P),Ce=i.get(se).__webglTexture;n.bindTexture(te,Ce),u(te),n.unbindTexture()}}}const Ke=[],F=[];function rt(P){if(P.samples>0){if(Be(P)===!1){const A=P.textures,G=P.width,re=P.height;let se=t.COLOR_BUFFER_BIT;const te=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ce=i.get(P),Me=A.length>1;if(Me)for(let we=0;we<A.length;we++)n.bindFramebuffer(t.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+we,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Ce.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+we,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let we=0;we<A.length;we++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(se|=t.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(se|=t.STENCIL_BUFFER_BIT)),Me){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ce.__webglColorRenderbuffer[we]);const Ye=i.get(A[we]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ye,0)}t.blitFramebuffer(0,0,G,re,0,0,G,re,se,t.NEAREST),l===!0&&(Ke.length=0,F.length=0,Ke.push(t.COLOR_ATTACHMENT0+we),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ke.push(te),F.push(te),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,F)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ke))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Me)for(let we=0;we<A.length;we++){n.bindFramebuffer(t.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+we,t.RENDERBUFFER,Ce.__webglColorRenderbuffer[we]);const Ye=i.get(A[we]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Ce.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+we,t.TEXTURE_2D,Ye,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const A=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[A])}}}function Oe(P){return Math.min(r.maxSamples,P.samples)}function Be(P){const A=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Le(P){const A=a.render.frame;d.get(P)!==A&&(d.set(P,A),P.update())}function je(P,A){const G=P.colorSpace,re=P.format,se=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==na&&G!==Qi&&(Je.getTransfer(G)===ct?(re!==qn||se!==Li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),A}function Ue(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=O,this.setTexture2D=U,this.setTexture2DArray=H,this.setTexture3D=q,this.setTextureCube=N,this.rebindTextures=Te,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=Ie,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=J,this.useMultisampledRTT=Be}function hb(t,e){function n(i,r=Qi){let s;const a=Je.getTransfer(r);if(i===Li)return t.UNSIGNED_BYTE;if(i===vf)return t.UNSIGNED_SHORT_4_4_4_4;if(i===_f)return t.UNSIGNED_SHORT_5_5_5_1;if(i===fv)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===dv)return t.BYTE;if(i===hv)return t.SHORT;if(i===so)return t.UNSIGNED_SHORT;if(i===gf)return t.INT;if(i===jr)return t.UNSIGNED_INT;if(i===Si)return t.FLOAT;if(i===fo)return t.HALF_FLOAT;if(i===pv)return t.ALPHA;if(i===mv)return t.RGB;if(i===qn)return t.RGBA;if(i===gv)return t.LUMINANCE;if(i===vv)return t.LUMINANCE_ALPHA;if(i===Os)return t.DEPTH_COMPONENT;if(i===Zs)return t.DEPTH_STENCIL;if(i===_v)return t.RED;if(i===yf)return t.RED_INTEGER;if(i===yv)return t.RG;if(i===xf)return t.RG_INTEGER;if(i===Sf)return t.RGBA_INTEGER;if(i===Al||i===Cl||i===Rl||i===Pl)if(a===ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Al)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Cl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Rl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Al)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Cl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Rl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wd||i===jd||i===Xd||i===Yd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Wd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qd||i===$d||i===Kd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===qd||i===$d)return a===ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Kd)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Zd||i===Qd||i===Jd||i===eh||i===th||i===nh||i===ih||i===rh||i===sh||i===ah||i===oh||i===lh||i===ch||i===uh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Zd)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qd)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jd)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===eh)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===th)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nh)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ih)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rh)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sh)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ah)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oh)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lh)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ch)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===uh)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Nl||i===dh||i===hh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Nl)return a===ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xv||i===fh||i===ph||i===mh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Nl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===fh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ph)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ks?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}class fb extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ei extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pb={type:"move"};class Du{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const y of e.hand.values()){const v=n.getJointPose(y,i),u=this._getHandJoint(c,y);v!==null&&(u.matrix.fromArray(v.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=v.radius),u.visible=v!==null}const d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=d.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&h>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pb)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Ei;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const mb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class vb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){const r=new nn,s=e.properties.get(r);s.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new On({vertexShader:mb,fragmentShader:gb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ht(new Cc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _b extends Kr{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,d=null,f=null,h=null,p=null,m=null;const y=new vb,v=n.getContextAttributes();let u=null,g=null;const _=[],M=[],R=new Ve;let w=null;const b=new fn;b.viewport=new Tt;const T=new fn;T.viewport=new Tt;const E=[b,T],x=new fb;let S=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Q=_[j];return Q===void 0&&(Q=new Du,_[j]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(j){let Q=_[j];return Q===void 0&&(Q=new Du,_[j]=Q),Q.getGripSpace()},this.getHand=function(j){let Q=_[j];return Q===void 0&&(Q=new Du,_[j]=Q),Q.getHandSpace()};function D(j){const Q=M.indexOf(j.inputSource);if(Q===-1)return;const J=_[Q];J!==void 0&&(J.update(j.inputSource,j.frame,c||a),J.dispatchEvent({type:j.type,data:j.inputSource}))}function W(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",U);for(let j=0;j<_.length;j++){const Q=M[j];Q!==null&&(M[j]=null,_[j].disconnect(Q))}S=null,O=null,y.reset(),e.setRenderTarget(u),p=null,h=null,f=null,r=null,g=null,ge.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(u=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",W),r.addEventListener("inputsourceschange",U),v.xrCompatible!==!0&&await n.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(R),r.renderState.layers===void 0){const Q={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,Q),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),g=new Xr(p.framebufferWidth,p.framebufferHeight,{format:qn,type:Li,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let Q=null,J=null,ie=null;v.depth&&(ie=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Q=v.stencil?Zs:Os,J=v.stencil?Ks:jr);const me={colorFormat:n.RGBA8,depthFormat:ie,scaleFactor:s};f=new XRWebGLBinding(r,n),h=f.createProjectionLayer(me),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),g=new Xr(h.textureWidth,h.textureHeight,{format:qn,type:Li,depthTexture:new Iv(h.textureWidth,h.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ge.setContext(r),ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function U(j){for(let Q=0;Q<j.removed.length;Q++){const J=j.removed[Q],ie=M.indexOf(J);ie>=0&&(M[ie]=null,_[ie].disconnect(J))}for(let Q=0;Q<j.added.length;Q++){const J=j.added[Q];let ie=M.indexOf(J);if(ie===-1){for(let de=0;de<_.length;de++)if(de>=M.length){M.push(J),ie=de;break}else if(M[de]===null){M[de]=J,ie=de;break}if(ie===-1)break}const me=_[ie];me&&me.connect(J)}}const H=new z,q=new z;function N(j,Q,J){H.setFromMatrixPosition(Q.matrixWorld),q.setFromMatrixPosition(J.matrixWorld);const ie=H.distanceTo(q),me=Q.projectionMatrix.elements,de=J.projectionMatrix.elements,Te=me[14]/(me[10]-1),ue=me[14]/(me[10]+1),Ie=(me[9]+1)/me[5],Ke=(me[9]-1)/me[5],F=(me[8]-1)/me[0],rt=(de[8]+1)/de[0],Oe=Te*F,Be=Te*rt,Le=ie/(-F+rt),je=Le*-F;if(Q.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(je),j.translateZ(Le),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),me[10]===-1)j.projectionMatrix.copy(Q.projectionMatrix),j.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Ue=Te+Le,P=ue+Le,A=Oe-je,G=Be+(ie-je),re=Ie*ue/P*Ue,se=Ke*ue/P*Ue;j.projectionMatrix.makePerspective(A,G,re,se,Ue,P),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function k(j,Q){Q===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Q.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let Q=j.near,J=j.far;y.texture!==null&&(y.depthNear>0&&(Q=y.depthNear),y.depthFar>0&&(J=y.depthFar)),x.near=T.near=b.near=Q,x.far=T.far=b.far=J,(S!==x.near||O!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),S=x.near,O=x.far),b.layers.mask=j.layers.mask|2,T.layers.mask=j.layers.mask|4,x.layers.mask=b.layers.mask|T.layers.mask;const ie=j.parent,me=x.cameras;k(x,ie);for(let de=0;de<me.length;de++)k(me[de],ie);me.length===2?N(x,b,T):x.projectionMatrix.copy(b.projectionMatrix),X(j,x,ie)};function X(j,Q,J){J===null?j.matrix.copy(Q.matrixWorld):(j.matrix.copy(J.matrixWorld),j.matrix.invert(),j.matrix.multiply(Q.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Q.projectionMatrix),j.projectionMatrixInverse.copy(Q.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=gh*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(x)};let Y=null;function ae(j,Q){if(d=Q.getViewerPose(c||a),m=Q,d!==null){const J=d.views;p!==null&&(e.setRenderTargetFramebuffer(g,p.framebuffer),e.setRenderTarget(g));let ie=!1;J.length!==x.cameras.length&&(x.cameras.length=0,ie=!0);for(let de=0;de<J.length;de++){const Te=J[de];let ue=null;if(p!==null)ue=p.getViewport(Te);else{const Ke=f.getViewSubImage(h,Te);ue=Ke.viewport,de===0&&(e.setRenderTargetTextures(g,Ke.colorTexture,h.ignoreDepthValues?void 0:Ke.depthStencilTexture),e.setRenderTarget(g))}let Ie=E[de];Ie===void 0&&(Ie=new fn,Ie.layers.enable(de),Ie.viewport=new Tt,E[de]=Ie),Ie.matrix.fromArray(Te.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Te.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(ue.x,ue.y,ue.width,ue.height),de===0&&(x.matrix.copy(Ie.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ie===!0&&x.cameras.push(Ie)}const me=r.enabledFeatures;if(me&&me.includes("depth-sensing")){const de=f.getDepthInformation(J[0]);de&&de.isValid&&de.texture&&y.init(e,de,r.renderState)}}for(let J=0;J<_.length;J++){const ie=M[J],me=_[J];ie!==null&&me!==void 0&&me.update(ie,Q,c||a)}Y&&Y(j,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),m=null}const ge=new Dv;ge.setAnimationLoop(ae),this.setAnimationLoop=function(j){Y=j},this.dispose=function(){}}}const Er=new Di,yb=new wt;function xb(t,e){function n(v,u){v.matrixAutoUpdate===!0&&v.updateMatrix(),u.value.copy(v.matrix)}function i(v,u){u.color.getRGB(v.fogColor.value,Rv(t)),u.isFog?(v.fogNear.value=u.near,v.fogFar.value=u.far):u.isFogExp2&&(v.fogDensity.value=u.density)}function r(v,u,g,_,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(v,u):u.isMeshToonMaterial?(s(v,u),f(v,u)):u.isMeshPhongMaterial?(s(v,u),d(v,u)):u.isMeshStandardMaterial?(s(v,u),h(v,u),u.isMeshPhysicalMaterial&&p(v,u,M)):u.isMeshMatcapMaterial?(s(v,u),m(v,u)):u.isMeshDepthMaterial?s(v,u):u.isMeshDistanceMaterial?(s(v,u),y(v,u)):u.isMeshNormalMaterial?s(v,u):u.isLineBasicMaterial?(a(v,u),u.isLineDashedMaterial&&o(v,u)):u.isPointsMaterial?l(v,u,g,_):u.isSpriteMaterial?c(v,u):u.isShadowMaterial?(v.color.value.copy(u.color),v.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(v,u){v.opacity.value=u.opacity,u.color&&v.diffuse.value.copy(u.color),u.emissive&&v.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(v.map.value=u.map,n(u.map,v.mapTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,n(u.alphaMap,v.alphaMapTransform)),u.bumpMap&&(v.bumpMap.value=u.bumpMap,n(u.bumpMap,v.bumpMapTransform),v.bumpScale.value=u.bumpScale,u.side===_n&&(v.bumpScale.value*=-1)),u.normalMap&&(v.normalMap.value=u.normalMap,n(u.normalMap,v.normalMapTransform),v.normalScale.value.copy(u.normalScale),u.side===_n&&v.normalScale.value.negate()),u.displacementMap&&(v.displacementMap.value=u.displacementMap,n(u.displacementMap,v.displacementMapTransform),v.displacementScale.value=u.displacementScale,v.displacementBias.value=u.displacementBias),u.emissiveMap&&(v.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,v.emissiveMapTransform)),u.specularMap&&(v.specularMap.value=u.specularMap,n(u.specularMap,v.specularMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest);const g=e.get(u),_=g.envMap,M=g.envMapRotation;_&&(v.envMap.value=_,Er.copy(M),Er.x*=-1,Er.y*=-1,Er.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Er.y*=-1,Er.z*=-1),v.envMapRotation.value.setFromMatrix4(yb.makeRotationFromEuler(Er)),v.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=u.reflectivity,v.ior.value=u.ior,v.refractionRatio.value=u.refractionRatio),u.lightMap&&(v.lightMap.value=u.lightMap,v.lightMapIntensity.value=u.lightMapIntensity,n(u.lightMap,v.lightMapTransform)),u.aoMap&&(v.aoMap.value=u.aoMap,v.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,v.aoMapTransform))}function a(v,u){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,u.map&&(v.map.value=u.map,n(u.map,v.mapTransform))}function o(v,u){v.dashSize.value=u.dashSize,v.totalSize.value=u.dashSize+u.gapSize,v.scale.value=u.scale}function l(v,u,g,_){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,v.size.value=u.size*g,v.scale.value=_*.5,u.map&&(v.map.value=u.map,n(u.map,v.uvTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,n(u.alphaMap,v.alphaMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest)}function c(v,u){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,v.rotation.value=u.rotation,u.map&&(v.map.value=u.map,n(u.map,v.mapTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,n(u.alphaMap,v.alphaMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest)}function d(v,u){v.specular.value.copy(u.specular),v.shininess.value=Math.max(u.shininess,1e-4)}function f(v,u){u.gradientMap&&(v.gradientMap.value=u.gradientMap)}function h(v,u){v.metalness.value=u.metalness,u.metalnessMap&&(v.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,v.metalnessMapTransform)),v.roughness.value=u.roughness,u.roughnessMap&&(v.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,v.roughnessMapTransform)),u.envMap&&(v.envMapIntensity.value=u.envMapIntensity)}function p(v,u,g){v.ior.value=u.ior,u.sheen>0&&(v.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),v.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(v.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,v.sheenColorMapTransform)),u.sheenRoughnessMap&&(v.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,v.sheenRoughnessMapTransform))),u.clearcoat>0&&(v.clearcoat.value=u.clearcoat,v.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(v.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,v.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(v.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===_n&&v.clearcoatNormalScale.value.negate())),u.dispersion>0&&(v.dispersion.value=u.dispersion),u.iridescence>0&&(v.iridescence.value=u.iridescence,v.iridescenceIOR.value=u.iridescenceIOR,v.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(v.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,v.iridescenceMapTransform)),u.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),u.transmission>0&&(v.transmission.value=u.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),u.transmissionMap&&(v.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,v.transmissionMapTransform)),v.thickness.value=u.thickness,u.thicknessMap&&(v.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=u.attenuationDistance,v.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(v.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(v.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=u.specularIntensity,v.specularColor.value.copy(u.specularColor),u.specularColorMap&&(v.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,v.specularColorMapTransform)),u.specularIntensityMap&&(v.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,u){u.matcap&&(v.matcap.value=u.matcap)}function y(v,u){const g=e.get(u).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Sb(t,e,n,i){let r={},s={},a=[];const o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,_){const M=_.program;i.uniformBlockBinding(g,M)}function c(g,_){let M=r[g.id];M===void 0&&(m(g),M=d(g),r[g.id]=M,g.addEventListener("dispose",v));const R=_.program;i.updateUBOMapping(g,R);const w=e.render.frame;s[g.id]!==w&&(h(g),s[g.id]=w)}function d(g){const _=f();g.__bindingPointIndex=_;const M=t.createBuffer(),R=g.__size,w=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,R,w),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,_,M),M}function f(){for(let g=0;g<o;g++)if(a.indexOf(g)===-1)return a.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(g){const _=r[g.id],M=g.uniforms,R=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let w=0,b=M.length;w<b;w++){const T=Array.isArray(M[w])?M[w]:[M[w]];for(let E=0,x=T.length;E<x;E++){const S=T[E];if(p(S,w,E,R)===!0){const O=S.__offset,D=Array.isArray(S.value)?S.value:[S.value];let W=0;for(let U=0;U<D.length;U++){const H=D[U],q=y(H);typeof H=="number"||typeof H=="boolean"?(S.__data[0]=H,t.bufferSubData(t.UNIFORM_BUFFER,O+W,S.__data)):H.isMatrix3?(S.__data[0]=H.elements[0],S.__data[1]=H.elements[1],S.__data[2]=H.elements[2],S.__data[3]=0,S.__data[4]=H.elements[3],S.__data[5]=H.elements[4],S.__data[6]=H.elements[5],S.__data[7]=0,S.__data[8]=H.elements[6],S.__data[9]=H.elements[7],S.__data[10]=H.elements[8],S.__data[11]=0):(H.toArray(S.__data,W),W+=q.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,O,S.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(g,_,M,R){const w=g.value,b=_+"_"+M;if(R[b]===void 0)return typeof w=="number"||typeof w=="boolean"?R[b]=w:R[b]=w.clone(),!0;{const T=R[b];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return R[b]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function m(g){const _=g.uniforms;let M=0;const R=16;for(let b=0,T=_.length;b<T;b++){const E=Array.isArray(_[b])?_[b]:[_[b]];for(let x=0,S=E.length;x<S;x++){const O=E[x],D=Array.isArray(O.value)?O.value:[O.value];for(let W=0,U=D.length;W<U;W++){const H=D[W],q=y(H),N=M%R,k=N%q.boundary,X=N+k;M+=k,X!==0&&R-X<q.storage&&(M+=R-X),O.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=q.storage}}}const w=M%R;return w>0&&(M+=R-w),g.__size=M,g.__cache={},this}function y(g){const _={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(_.boundary=4,_.storage=4):g.isVector2?(_.boundary=8,_.storage=8):g.isVector3||g.isColor?(_.boundary=16,_.storage=12):g.isVector4?(_.boundary=16,_.storage=16):g.isMatrix3?(_.boundary=48,_.storage=48):g.isMatrix4?(_.boundary=64,_.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),_}function v(g){const _=g.target;_.removeEventListener("dispose",v);const M=a.indexOf(_.__bindingPointIndex);a.splice(M,1),t.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function u(){for(const g in r)t.deleteBuffer(r[g]);a=[],r={},s={}}return{bind:l,update:c,dispose:u}}class Ef{constructor(e={}){const{canvas:n=cS(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const m=new Uint32Array(4),y=new Int32Array(4);let v=null,u=null;const g=[],_=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Nn,this.toneMapping=ur,this.toneMappingExposure=1;const M=this;let R=!1,w=0,b=0,T=null,E=-1,x=null;const S=new Tt,O=new Tt;let D=null;const W=new qe(0);let U=0,H=n.width,q=n.height,N=1,k=null,X=null;const Y=new Tt(0,0,H,q),ae=new Tt(0,0,H,q);let ge=!1;const j=new Lv;let Q=!1,J=!1;const ie=new wt,me=new wt,de=new z,Te=new Tt,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ie=!1;function Ke(){return T===null?N:1}let F=i;function rt(C,B){return n.getContext(C,B)}try{const C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${mf}`),n.addEventListener("webglcontextlost",ne,!1),n.addEventListener("webglcontextrestored",Se,!1),n.addEventListener("webglcontextcreationerror",_e,!1),F===null){const B="webgl2";if(F=rt(B,C),F===null)throw rt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Oe,Be,Le,je,Ue,P,A,G,re,se,te,Ce,Me,we,Ye,fe,oe,he,xe,le,Fe,Ae,ze,I;function ve(){Oe=new AE(F),Oe.init(),Ae=new hb(F,Oe),Be=new xE(F,Oe,e,Ae),Le=new cb(F,Oe),Be.reverseDepthBuffer&&h&&Le.buffers.depth.setReversed(!0),je=new PE(F),Ue=new qw,P=new db(F,Oe,Le,Ue,Be,Ae,je),A=new ME(M),G=new TE(M),re=new kS(F),ze=new _E(F,re),se=new CE(F,re,je,ze),te=new LE(F,se,re,je),xe=new NE(F,Be,P),fe=new SE(Ue),Ce=new Yw(M,A,G,Oe,Be,ze,fe),Me=new xb(M,Ue),we=new Kw,Ye=new nb(Oe),he=new vE(M,A,G,Le,te,p,l),oe=new ob(M,te,Be),I=new Sb(F,je,Be,Le),le=new yE(F,Oe,je),Fe=new RE(F,Oe,je),je.programs=Ce.programs,M.capabilities=Be,M.extensions=Oe,M.properties=Ue,M.renderLists=we,M.shadowMap=oe,M.state=Le,M.info=je}ve();const Z=new _b(M,F);this.xr=Z,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const C=Oe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Oe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(C){C!==void 0&&(N=C,this.setSize(H,q,!1))},this.getSize=function(C){return C.set(H,q)},this.setSize=function(C,B,$=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=C,q=B,n.width=Math.floor(C*N),n.height=Math.floor(B*N),$===!0&&(n.style.width=C+"px",n.style.height=B+"px"),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(H*N,q*N).floor()},this.setDrawingBufferSize=function(C,B,$){H=C,q=B,N=$,n.width=Math.floor(C*$),n.height=Math.floor(B*$),this.setViewport(0,0,C,B)},this.getCurrentViewport=function(C){return C.copy(S)},this.getViewport=function(C){return C.copy(Y)},this.setViewport=function(C,B,$,K){C.isVector4?Y.set(C.x,C.y,C.z,C.w):Y.set(C,B,$,K),Le.viewport(S.copy(Y).multiplyScalar(N).round())},this.getScissor=function(C){return C.copy(ae)},this.setScissor=function(C,B,$,K){C.isVector4?ae.set(C.x,C.y,C.z,C.w):ae.set(C,B,$,K),Le.scissor(O.copy(ae).multiplyScalar(N).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(C){Le.setScissorTest(ge=C)},this.setOpaqueSort=function(C){k=C},this.setTransparentSort=function(C){X=C},this.getClearColor=function(C){return C.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor.apply(he,arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha.apply(he,arguments)},this.clear=function(C=!0,B=!0,$=!0){let K=0;if(C){let V=!1;if(T!==null){const pe=T.texture.format;V=pe===Sf||pe===xf||pe===yf}if(V){const pe=T.texture.type,Ee=pe===Li||pe===jr||pe===so||pe===Ks||pe===vf||pe===_f,Re=he.getClearColor(),Pe=he.getClearAlpha(),He=Re.r,Ge=Re.g,Ne=Re.b;Ee?(m[0]=He,m[1]=Ge,m[2]=Ne,m[3]=Pe,F.clearBufferuiv(F.COLOR,0,m)):(y[0]=He,y[1]=Ge,y[2]=Ne,y[3]=Pe,F.clearBufferiv(F.COLOR,0,y))}else K|=F.COLOR_BUFFER_BIT}B&&(K|=F.DEPTH_BUFFER_BIT),$&&(K|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ne,!1),n.removeEventListener("webglcontextrestored",Se,!1),n.removeEventListener("webglcontextcreationerror",_e,!1),we.dispose(),Ye.dispose(),Ue.dispose(),A.dispose(),G.dispose(),te.dispose(),ze.dispose(),I.dispose(),Ce.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",yo),Z.removeEventListener("sessionend",xo),ei.stop()};function ne(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const C=je.autoReset,B=oe.enabled,$=oe.autoUpdate,K=oe.needsUpdate,V=oe.type;ve(),je.autoReset=C,oe.enabled=B,oe.autoUpdate=$,oe.needsUpdate=K,oe.type=V}function _e(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ke(C){const B=C.target;B.removeEventListener("dispose",ke),ot(B)}function ot(C){Ct(C),Ue.remove(C)}function Ct(C){const B=Ue.get(C).programs;B!==void 0&&(B.forEach(function($){Ce.releaseProgram($)}),C.isShaderMaterial&&Ce.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,$,K,V,pe){B===null&&(B=ue);const Ee=V.isMesh&&V.matrixWorld.determinant()<0,Re=Cn(C,B,$,K,V);Le.setMaterial(K,Ee);let Pe=$.index,He=1;if(K.wireframe===!0){if(Pe=se.getWireframeAttribute($),Pe===void 0)return;He=2}const Ge=$.drawRange,Ne=$.attributes.position;let tt=Ge.start*He,dt=(Ge.start+Ge.count)*He;pe!==null&&(tt=Math.max(tt,pe.start*He),dt=Math.min(dt,(pe.start+pe.count)*He)),Pe!==null?(tt=Math.max(tt,0),dt=Math.min(dt,Pe.count)):Ne!=null&&(tt=Math.max(tt,0),dt=Math.min(dt,Ne.count));const ft=dt-tt;if(ft<0||ft===1/0)return;ze.setup(V,K,Re,$,Pe);let ln,nt=le;if(Pe!==null&&(ln=re.get(Pe),nt=Fe,nt.setIndex(ln)),V.isMesh)K.wireframe===!0?(Le.setLineWidth(K.wireframeLinewidth*Ke()),nt.setMode(F.LINES)):nt.setMode(F.TRIANGLES);else if(V.isLine){let De=K.linewidth;De===void 0&&(De=1),Le.setLineWidth(De*Ke()),V.isLineSegments?nt.setMode(F.LINES):V.isLineLoop?nt.setMode(F.LINE_LOOP):nt.setMode(F.LINE_STRIP)}else V.isPoints?nt.setMode(F.POINTS):V.isSprite&&nt.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)nt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))nt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const De=V._multiDrawStarts,ui=V._multiDrawCounts,it=V._multiDrawCount,zn=Pe?re.get(Pe).bytesPerElement:1,Jr=Ue.get(K).currentProgram.getUniforms();for(let yn=0;yn<it;yn++)Jr.setValue(F,"_gl_DrawID",yn),nt.render(De[yn]/zn,ui[yn])}else if(V.isInstancedMesh)nt.renderInstances(tt,ft,V.count);else if($.isInstancedBufferGeometry){const De=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,ui=Math.min($.instanceCount,De);nt.renderInstances(tt,ft,ui)}else nt.render(tt,ft)};function Qe(C,B,$){C.transparent===!0&&C.side===en&&C.forceSinglePass===!1?(C.side=_n,C.needsUpdate=!0,Qr(C,B,$),C.side=fr,C.needsUpdate=!0,Qr(C,B,$),C.side=en):Qr(C,B,$)}this.compile=function(C,B,$=null){$===null&&($=C),u=Ye.get($),u.init(B),_.push(u),$.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),C!==$&&C.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),u.setupLights();const K=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const pe=V.material;if(pe)if(Array.isArray(pe))for(let Ee=0;Ee<pe.length;Ee++){const Re=pe[Ee];Qe(Re,$,V),K.add(Re)}else Qe(pe,$,V),K.add(pe)}),_.pop(),u=null,K},this.compileAsync=function(C,B,$=null){const K=this.compile(C,B,$);return new Promise(V=>{function pe(){if(K.forEach(function(Ee){Ue.get(Ee).currentProgram.isReady()&&K.delete(Ee)}),K.size===0){V(C);return}setTimeout(pe,10)}Oe.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Wt=null;function on(C){Wt&&Wt(C)}function yo(){ei.stop()}function xo(){ei.start()}const ei=new Dv;ei.setAnimationLoop(on),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(C){Wt=C,Z.setAnimationLoop(C),C===null?ei.stop():ei.start()},Z.addEventListener("sessionstart",yo),Z.addEventListener("sessionend",xo),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(B),B=Z.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,B,T),u=Ye.get(C,_.length),u.init(B),_.push(u),me.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),j.setFromProjectionMatrix(me),J=this.localClippingEnabled,Q=fe.init(this.clippingPlanes,J),v=we.get(C,g.length),v.init(),g.push(v),Z.enabled===!0&&Z.isPresenting===!0){const pe=M.xr.getDepthSensingMesh();pe!==null&&sa(pe,B,-1/0,M.sortObjects)}sa(C,B,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(k,X),Ie=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Ie&&he.addToRenderList(v,C),this.info.render.frame++,Q===!0&&fe.beginShadows();const $=u.state.shadowsArray;oe.render($,C,B),Q===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=v.opaque,V=v.transmissive;if(u.setupLights(),B.isArrayCamera){const pe=B.cameras;if(V.length>0)for(let Ee=0,Re=pe.length;Ee<Re;Ee++){const Pe=pe[Ee];Nc(K,V,C,Pe)}Ie&&he.render(C);for(let Ee=0,Re=pe.length;Ee<Re;Ee++){const Pe=pe[Ee];So(v,C,Pe,Pe.viewport)}}else V.length>0&&Nc(K,V,C,B),Ie&&he.render(C),So(v,C,B);T!==null&&(P.updateMultisampleRenderTarget(T),P.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(M,C,B),ze.resetDefaultState(),E=-1,x=null,_.pop(),_.length>0?(u=_[_.length-1],Q===!0&&fe.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,g.pop(),g.length>0?v=g[g.length-1]:v=null};function sa(C,B,$,K){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)u.pushLight(C),C.castShadow&&u.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||j.intersectsSprite(C)){K&&Te.setFromMatrixPosition(C.matrixWorld).applyMatrix4(me);const Ee=te.update(C),Re=C.material;Re.visible&&v.push(C,Ee,Re,$,Te.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||j.intersectsObject(C))){const Ee=te.update(C),Re=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Te.copy(C.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Te.copy(Ee.boundingSphere.center)),Te.applyMatrix4(C.matrixWorld).applyMatrix4(me)),Array.isArray(Re)){const Pe=Ee.groups;for(let He=0,Ge=Pe.length;He<Ge;He++){const Ne=Pe[He],tt=Re[Ne.materialIndex];tt&&tt.visible&&v.push(C,Ee,tt,$,Te.z,Ne)}}else Re.visible&&v.push(C,Ee,Re,$,Te.z,null)}}const pe=C.children;for(let Ee=0,Re=pe.length;Ee<Re;Ee++)sa(pe[Ee],B,$,K)}function So(C,B,$,K){const V=C.opaque,pe=C.transmissive,Ee=C.transparent;u.setupLightsView($),Q===!0&&fe.setGlobalState(M.clippingPlanes,$),K&&Le.viewport(S.copy(K)),V.length>0&&Ui(V,B,$),pe.length>0&&Ui(pe,B,$),Ee.length>0&&Ui(Ee,B,$),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function Nc(C,B,$,K){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[K.id]===void 0&&(u.state.transmissionRenderTarget[K.id]=new Xr(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?fo:Li,minFilter:Ur,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));const pe=u.state.transmissionRenderTarget[K.id],Ee=K.viewport||S;pe.setSize(Ee.z,Ee.w);const Re=M.getRenderTarget();M.setRenderTarget(pe),M.getClearColor(W),U=M.getClearAlpha(),U<1&&M.setClearColor(16777215,.5),M.clear(),Ie&&he.render($);const Pe=M.toneMapping;M.toneMapping=ur;const He=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),u.setupLightsView(K),Q===!0&&fe.setGlobalState(M.clippingPlanes,K),Ui(C,$,K),P.updateMultisampleRenderTarget(pe),P.updateRenderTargetMipmap(pe),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Ne=0,tt=B.length;Ne<tt;Ne++){const dt=B[Ne],ft=dt.object,ln=dt.geometry,nt=dt.material,De=dt.group;if(nt.side===en&&ft.layers.test(K.layers)){const ui=nt.side;nt.side=_n,nt.needsUpdate=!0,aa(ft,$,K,ln,nt,De),nt.side=ui,nt.needsUpdate=!0,Ge=!0}}Ge===!0&&(P.updateMultisampleRenderTarget(pe),P.updateRenderTargetMipmap(pe))}M.setRenderTarget(Re),M.setClearColor(W,U),He!==void 0&&(K.viewport=He),M.toneMapping=Pe}function Ui(C,B,$){const K=B.isScene===!0?B.overrideMaterial:null;for(let V=0,pe=C.length;V<pe;V++){const Ee=C[V],Re=Ee.object,Pe=Ee.geometry,He=K===null?Ee.material:K,Ge=Ee.group;Re.layers.test($.layers)&&aa(Re,B,$,Pe,He,Ge)}}function aa(C,B,$,K,V,pe){C.onBeforeRender(M,B,$,K,V,pe),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(M,B,$,K,C,pe),V.transparent===!0&&V.side===en&&V.forceSinglePass===!1?(V.side=_n,V.needsUpdate=!0,M.renderBufferDirect($,B,K,V,C,pe),V.side=fr,V.needsUpdate=!0,M.renderBufferDirect($,B,K,V,C,pe),V.side=en):M.renderBufferDirect($,B,K,V,C,pe),C.onAfterRender(M,B,$,K,V,pe)}function Qr(C,B,$){B.isScene!==!0&&(B=ue);const K=Ue.get(C),V=u.state.lights,pe=u.state.shadowsArray,Ee=V.state.version,Re=Ce.getParameters(C,V.state,pe,B,$),Pe=Ce.getProgramCacheKey(Re);let He=K.programs;K.environment=C.isMeshStandardMaterial?B.environment:null,K.fog=B.fog,K.envMap=(C.isMeshStandardMaterial?G:A).get(C.envMap||K.environment),K.envMapRotation=K.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,He===void 0&&(C.addEventListener("dispose",ke),He=new Map,K.programs=He);let Ge=He.get(Pe);if(Ge!==void 0){if(K.currentProgram===Ge&&K.lightsStateVersion===Ee)return Eo(C,Re),Ge}else Re.uniforms=Ce.getUniforms(C),C.onBeforeCompile(Re,M),Ge=Ce.acquireProgram(Re,Pe),He.set(Pe,Ge),K.uniforms=Re.uniforms;const Ne=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ne.clippingPlanes=fe.uniform),Eo(C,Re),K.needsLights=Lc(C),K.lightsStateVersion=Ee,K.needsLights&&(Ne.ambientLightColor.value=V.state.ambient,Ne.lightProbe.value=V.state.probe,Ne.directionalLights.value=V.state.directional,Ne.directionalLightShadows.value=V.state.directionalShadow,Ne.spotLights.value=V.state.spot,Ne.spotLightShadows.value=V.state.spotShadow,Ne.rectAreaLights.value=V.state.rectArea,Ne.ltc_1.value=V.state.rectAreaLTC1,Ne.ltc_2.value=V.state.rectAreaLTC2,Ne.pointLights.value=V.state.point,Ne.pointLightShadows.value=V.state.pointShadow,Ne.hemisphereLights.value=V.state.hemi,Ne.directionalShadowMap.value=V.state.directionalShadowMap,Ne.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ne.spotShadowMap.value=V.state.spotShadowMap,Ne.spotLightMatrix.value=V.state.spotLightMatrix,Ne.spotLightMap.value=V.state.spotLightMap,Ne.pointShadowMap.value=V.state.pointShadowMap,Ne.pointShadowMatrix.value=V.state.pointShadowMatrix),K.currentProgram=Ge,K.uniformsList=null,Ge}function Mo(C){if(C.uniformsList===null){const B=C.currentProgram.getUniforms();C.uniformsList=Dl.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function Eo(C,B){const $=Ue.get(C);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function Cn(C,B,$,K,V){B.isScene!==!0&&(B=ue),P.resetTextureUnits();const pe=B.fog,Ee=K.isMeshStandardMaterial?B.environment:null,Re=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:na,Pe=(K.isMeshStandardMaterial?G:A).get(K.envMap||Ee),He=K.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ge=!!$.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ne=!!$.morphAttributes.position,tt=!!$.morphAttributes.normal,dt=!!$.morphAttributes.color;let ft=ur;K.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ft=M.toneMapping);const ln=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,nt=ln!==void 0?ln.length:0,De=Ue.get(K),ui=u.state.lights;if(Q===!0&&(J===!0||C!==x)){const Rn=C===x&&K.id===E;fe.setState(K,C,Rn)}let it=!1;K.version===De.__version?(De.needsLights&&De.lightsStateVersion!==ui.state.version||De.outputColorSpace!==Re||V.isBatchedMesh&&De.batching===!1||!V.isBatchedMesh&&De.batching===!0||V.isBatchedMesh&&De.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&De.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&De.instancing===!1||!V.isInstancedMesh&&De.instancing===!0||V.isSkinnedMesh&&De.skinning===!1||!V.isSkinnedMesh&&De.skinning===!0||V.isInstancedMesh&&De.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&De.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&De.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&De.instancingMorph===!1&&V.morphTexture!==null||De.envMap!==Pe||K.fog===!0&&De.fog!==pe||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==fe.numPlanes||De.numIntersection!==fe.numIntersection)||De.vertexAlphas!==He||De.vertexTangents!==Ge||De.morphTargets!==Ne||De.morphNormals!==tt||De.morphColors!==dt||De.toneMapping!==ft||De.morphTargetsCount!==nt)&&(it=!0):(it=!0,De.__version=K.version);let zn=De.currentProgram;it===!0&&(zn=Qr(K,B,V));let Jr=!1,yn=!1,oa=!1;const pt=zn.getUniforms(),ti=De.uniforms;if(Le.useProgram(zn.program)&&(Jr=!0,yn=!0,oa=!0),K.id!==E&&(E=K.id,yn=!0),Jr||x!==C){Le.buffers.depth.getReversed()?(ie.copy(C.projectionMatrix),dS(ie),hS(ie),pt.setValue(F,"projectionMatrix",ie)):pt.setValue(F,"projectionMatrix",C.projectionMatrix),pt.setValue(F,"viewMatrix",C.matrixWorldInverse);const ki=pt.map.cameraPosition;ki!==void 0&&ki.setValue(F,de.setFromMatrixPosition(C.matrixWorld)),Be.logarithmicDepthBuffer&&pt.setValue(F,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&pt.setValue(F,"isOrthographic",C.isOrthographicCamera===!0),x!==C&&(x=C,yn=!0,oa=!0)}if(V.isSkinnedMesh){pt.setOptional(F,V,"bindMatrix"),pt.setOptional(F,V,"bindMatrixInverse");const Rn=V.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),pt.setValue(F,"boneTexture",Rn.boneTexture,P))}V.isBatchedMesh&&(pt.setOptional(F,V,"batchingTexture"),pt.setValue(F,"batchingTexture",V._matricesTexture,P),pt.setOptional(F,V,"batchingIdTexture"),pt.setValue(F,"batchingIdTexture",V._indirectTexture,P),pt.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&pt.setValue(F,"batchingColorTexture",V._colorsTexture,P));const la=$.morphAttributes;if((la.position!==void 0||la.normal!==void 0||la.color!==void 0)&&xe.update(V,$,zn),(yn||De.receiveShadow!==V.receiveShadow)&&(De.receiveShadow=V.receiveShadow,pt.setValue(F,"receiveShadow",V.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(ti.envMap.value=Pe,ti.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&B.environment!==null&&(ti.envMapIntensity.value=B.environmentIntensity),yn&&(pt.setValue(F,"toneMappingExposure",M.toneMappingExposure),De.needsLights&&Af(ti,oa),pe&&K.fog===!0&&Me.refreshFogUniforms(ti,pe),Me.refreshMaterialUniforms(ti,K,N,q,u.state.transmissionRenderTarget[C.id]),Dl.upload(F,Mo(De),ti,P)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Dl.upload(F,Mo(De),ti,P),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&pt.setValue(F,"center",V.center),pt.setValue(F,"modelViewMatrix",V.modelViewMatrix),pt.setValue(F,"normalMatrix",V.normalMatrix),pt.setValue(F,"modelMatrix",V.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Rn=K.uniformsGroups;for(let ki=0,Fi=Rn.length;ki<Fi;ki++){const Cf=Rn[ki];I.update(Cf,zn),I.bind(Cf,zn)}}return zn}function Af(C,B){C.ambientLightColor.needsUpdate=B,C.lightProbe.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function Lc(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,B,$){Ue.get(C.texture).__webglTexture=B,Ue.get(C.depthTexture).__webglTexture=$;const K=Ue.get(C);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=$===void 0,K.__autoAllocateDepthBuffer||Oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,B){const $=Ue.get(C);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(C,B=0,$=0){T=C,w=B,b=$;let K=!0,V=null,pe=!1,Ee=!1;if(C){const Pe=Ue.get(C);if(Pe.__useDefaultFramebuffer!==void 0)Le.bindFramebuffer(F.FRAMEBUFFER,null),K=!1;else if(Pe.__webglFramebuffer===void 0)P.setupRenderTarget(C);else if(Pe.__hasExternalTextures)P.rebindTextures(C,Ue.get(C.texture).__webglTexture,Ue.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ne=C.depthTexture;if(Pe.__boundDepthTexture!==Ne){if(Ne!==null&&Ue.has(Ne)&&(C.width!==Ne.image.width||C.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(C)}}const He=C.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ee=!0);const Ge=Ue.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ge[B])?V=Ge[B][$]:V=Ge[B],pe=!0):C.samples>0&&P.useMultisampledRTT(C)===!1?V=Ue.get(C).__webglMultisampledFramebuffer:Array.isArray(Ge)?V=Ge[$]:V=Ge,S.copy(C.viewport),O.copy(C.scissor),D=C.scissorTest}else S.copy(Y).multiplyScalar(N).floor(),O.copy(ae).multiplyScalar(N).floor(),D=ge;if(Le.bindFramebuffer(F.FRAMEBUFFER,V)&&K&&Le.drawBuffers(C,V),Le.viewport(S),Le.scissor(O),Le.setScissorTest(D),pe){const Pe=Ue.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,Pe.__webglTexture,$)}else if(Ee){const Pe=Ue.get(C.texture),He=B||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pe.__webglTexture,$||0,He)}E=-1},this.readRenderTargetPixels=function(C,B,$,K,V,pe,Ee){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ue.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ee!==void 0&&(Re=Re[Ee]),Re){Le.bindFramebuffer(F.FRAMEBUFFER,Re);try{const Pe=C.texture,He=Pe.format,Ge=Pe.type;if(!Be.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-K&&$>=0&&$<=C.height-V&&F.readPixels(B,$,K,V,Ae.convert(He),Ae.convert(Ge),pe)}finally{const Pe=T!==null?Ue.get(T).__webglFramebuffer:null;Le.bindFramebuffer(F.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(C,B,$,K,V,pe,Ee){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ue.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ee!==void 0&&(Re=Re[Ee]),Re){const Pe=C.texture,He=Pe.format,Ge=Pe.type;if(!Be.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=C.width-K&&$>=0&&$<=C.height-V){Le.bindFramebuffer(F.FRAMEBUFFER,Re);const Ne=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ne),F.bufferData(F.PIXEL_PACK_BUFFER,pe.byteLength,F.STREAM_READ),F.readPixels(B,$,K,V,Ae.convert(He),Ae.convert(Ge),0);const tt=T!==null?Ue.get(T).__webglFramebuffer:null;Le.bindFramebuffer(F.FRAMEBUFFER,tt);const dt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await uS(F,dt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ne),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,pe),F.deleteBuffer(Ne),F.deleteSync(dt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,B=null,$=0){C.isTexture!==!0&&(Na("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,C=arguments[1]);const K=Math.pow(2,-$),V=Math.floor(C.image.width*K),pe=Math.floor(C.image.height*K),Ee=B!==null?B.x:0,Re=B!==null?B.y:0;P.setTexture2D(C,0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,Ee,Re,V,pe),Le.unbindTexture()},this.copyTextureToTexture=function(C,B,$=null,K=null,V=0){C.isTexture!==!0&&(Na("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,C=arguments[1],B=arguments[2],V=arguments[3]||0,$=null);let pe,Ee,Re,Pe,He,Ge,Ne,tt,dt;const ft=C.isCompressedTexture?C.mipmaps[V]:C.image;$!==null?(pe=$.max.x-$.min.x,Ee=$.max.y-$.min.y,Re=$.isBox3?$.max.z-$.min.z:1,Pe=$.min.x,He=$.min.y,Ge=$.isBox3?$.min.z:0):(pe=ft.width,Ee=ft.height,Re=ft.depth||1,Pe=0,He=0,Ge=0),K!==null?(Ne=K.x,tt=K.y,dt=K.z):(Ne=0,tt=0,dt=0);const ln=Ae.convert(B.format),nt=Ae.convert(B.type);let De;B.isData3DTexture?(P.setTexture3D(B,0),De=F.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(P.setTexture2DArray(B,0),De=F.TEXTURE_2D_ARRAY):(P.setTexture2D(B,0),De=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);const ui=F.getParameter(F.UNPACK_ROW_LENGTH),it=F.getParameter(F.UNPACK_IMAGE_HEIGHT),zn=F.getParameter(F.UNPACK_SKIP_PIXELS),Jr=F.getParameter(F.UNPACK_SKIP_ROWS),yn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ft.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ft.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Pe),F.pixelStorei(F.UNPACK_SKIP_ROWS,He),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ge);const oa=C.isDataArrayTexture||C.isData3DTexture,pt=B.isDataArrayTexture||B.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const ti=Ue.get(C),la=Ue.get(B),Rn=Ue.get(ti.__renderTarget),ki=Ue.get(la.__renderTarget);Le.bindFramebuffer(F.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Le.bindFramebuffer(F.DRAW_FRAMEBUFFER,ki.__webglFramebuffer);for(let Fi=0;Fi<Re;Fi++)oa&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ue.get(C).__webglTexture,V,Ge+Fi),C.isDepthTexture?(pt&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ue.get(B).__webglTexture,V,dt+Fi),F.blitFramebuffer(Pe,He,pe,Ee,Ne,tt,pe,Ee,F.DEPTH_BUFFER_BIT,F.NEAREST)):pt?F.copyTexSubImage3D(De,V,Ne,tt,dt+Fi,Pe,He,pe,Ee):F.copyTexSubImage2D(De,V,Ne,tt,dt+Fi,Pe,He,pe,Ee);Le.bindFramebuffer(F.READ_FRAMEBUFFER,null),Le.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else pt?C.isDataTexture||C.isData3DTexture?F.texSubImage3D(De,V,Ne,tt,dt,pe,Ee,Re,ln,nt,ft.data):B.isCompressedArrayTexture?F.compressedTexSubImage3D(De,V,Ne,tt,dt,pe,Ee,Re,ln,ft.data):F.texSubImage3D(De,V,Ne,tt,dt,pe,Ee,Re,ln,nt,ft):C.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,V,Ne,tt,pe,Ee,ln,nt,ft.data):C.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,V,Ne,tt,ft.width,ft.height,ln,ft.data):F.texSubImage2D(F.TEXTURE_2D,V,Ne,tt,pe,Ee,ln,nt,ft);F.pixelStorei(F.UNPACK_ROW_LENGTH,ui),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,it),F.pixelStorei(F.UNPACK_SKIP_PIXELS,zn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Jr),F.pixelStorei(F.UNPACK_SKIP_IMAGES,yn),V===0&&B.generateMipmaps&&F.generateMipmap(De),Le.unbindTexture()},this.copyTextureToTexture3D=function(C,B,$=null,K=null,V=0){return C.isTexture!==!0&&(Na("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,K=arguments[1]||null,C=arguments[2],B=arguments[3],V=arguments[4]||0),Na('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,B,$,K,V)},this.initRenderTarget=function(C){Ue.get(C).__webglFramebuffer===void 0&&P.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),Le.unbindTexture()},this.resetState=function(){w=0,b=0,T=null,Le.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=Je._getDrawingBufferColorSpace(e),n.unpackColorSpace=Je._getUnpackColorSpace()}}class wf extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class Ai extends ia{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ac=new z,oc=new z,Um=new wt,Ma=new Ac,ll=new go,Iu=new z,km=new z;class Or extends rn{constructor(e=new at,n=new Ai){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)ac.fromBufferAttribute(n,r-1),oc.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=ac.distanceTo(oc);e.setAttribute("lineDistance",new At(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ll.copy(i.boundingSphere),ll.applyMatrix4(r),ll.radius+=s,e.ray.intersectsSphere(ll)===!1)return;Um.copy(r).invert(),Ma.copy(e.ray).applyMatrix4(Um);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=i.index,h=i.attributes.position;if(d!==null){const p=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let y=p,v=m-1;y<v;y+=c){const u=d.getX(y),g=d.getX(y+1),_=cl(this,e,Ma,l,u,g);_&&n.push(_)}if(this.isLineLoop){const y=d.getX(m-1),v=d.getX(p),u=cl(this,e,Ma,l,y,v);u&&n.push(u)}}else{const p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let y=p,v=m-1;y<v;y+=c){const u=cl(this,e,Ma,l,y,y+1);u&&n.push(u)}if(this.isLineLoop){const y=cl(this,e,Ma,l,m-1,p);y&&n.push(y)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function cl(t,e,n,i,r,s){const a=t.geometry.attributes.position;if(ac.fromBufferAttribute(a,r),oc.fromBufferAttribute(a,s),n.distanceSqToSegment(ac,oc,Iu,km)>i)return;Iu.applyMatrix4(t.matrixWorld);const l=e.ray.origin.distanceTo(Iu);if(!(l<e.near||l>e.far))return{distance:l,point:km.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}const Fm=new z,Om=new z;class Pc extends Or{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,s=n.count;r<s;r+=2)Fm.fromBufferAttribute(n,r),Om.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Fm.distanceTo(Om);e.setAttribute("lineDistance",new At(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Zr extends ia{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const zm=new wt,_h=new Ac,ul=new go,dl=new z;class Jn extends rn{constructor(e=new at,n=new Zr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ul.copy(i.boundingSphere),ul.applyMatrix4(r),ul.radius+=s,e.ray.intersectsSphere(ul)===!1)return;zm.copy(r).invert(),_h.copy(e.ray).applyMatrix4(zm);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=h,y=p;m<y;m++){const v=c.getX(m);dl.fromBufferAttribute(f,v),Bm(dl,v,l,r,e,n,this)}}else{const h=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let m=h,y=p;m<y;m++)dl.fromBufferAttribute(f,m),Bm(dl,m,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Bm(t,e,n,i,r,s,a){const o=_h.distanceSqToPoint(t);if(o<n){const l=new z;_h.closestPointToPoint(t,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class zv extends nn{constructor(e,n,i,r,s,a,o,l,c){super(e,n,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ao extends at{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],a=[],o=[],l=[],c=new z,d=new Ve;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=n;f++,h+=3){const p=i+f/n*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[h]/e+1)/2,d.y=(a[h+1]/e+1)/2,l.push(d.x,d.y)}for(let f=1;f<=n;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new At(a,3)),this.setAttribute("normal",new At(o,3)),this.setAttribute("uv",new At(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ao(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class bf extends at{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],a=[];o(r),c(i),d(),this.setAttribute("position",new At(s,3)),this.setAttribute("normal",new At(s.slice(),3)),this.setAttribute("uv",new At(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(g){const _=new z,M=new z,R=new z;for(let w=0;w<n.length;w+=3)p(n[w+0],_),p(n[w+1],M),p(n[w+2],R),l(_,M,R,g)}function l(g,_,M,R){const w=R+1,b=[];for(let T=0;T<=w;T++){b[T]=[];const E=g.clone().lerp(M,T/w),x=_.clone().lerp(M,T/w),S=w-T;for(let O=0;O<=S;O++)O===0&&T===w?b[T][O]=E:b[T][O]=E.clone().lerp(x,O/S)}for(let T=0;T<w;T++)for(let E=0;E<2*(w-T)-1;E++){const x=Math.floor(E/2);E%2===0?(h(b[T][x+1]),h(b[T+1][x]),h(b[T][x])):(h(b[T][x+1]),h(b[T+1][x+1]),h(b[T+1][x]))}}function c(g){const _=new z;for(let M=0;M<s.length;M+=3)_.x=s[M+0],_.y=s[M+1],_.z=s[M+2],_.normalize().multiplyScalar(g),s[M+0]=_.x,s[M+1]=_.y,s[M+2]=_.z}function d(){const g=new z;for(let _=0;_<s.length;_+=3){g.x=s[_+0],g.y=s[_+1],g.z=s[_+2];const M=v(g)/2/Math.PI+.5,R=u(g)/Math.PI+.5;a.push(M,1-R)}m(),f()}function f(){for(let g=0;g<a.length;g+=6){const _=a[g+0],M=a[g+2],R=a[g+4],w=Math.max(_,M,R),b=Math.min(_,M,R);w>.9&&b<.1&&(_<.2&&(a[g+0]+=1),M<.2&&(a[g+2]+=1),R<.2&&(a[g+4]+=1))}}function h(g){s.push(g.x,g.y,g.z)}function p(g,_){const M=g*3;_.x=e[M+0],_.y=e[M+1],_.z=e[M+2]}function m(){const g=new z,_=new z,M=new z,R=new z,w=new Ve,b=new Ve,T=new Ve;for(let E=0,x=0;E<s.length;E+=9,x+=6){g.set(s[E+0],s[E+1],s[E+2]),_.set(s[E+3],s[E+4],s[E+5]),M.set(s[E+6],s[E+7],s[E+8]),w.set(a[x+0],a[x+1]),b.set(a[x+2],a[x+3]),T.set(a[x+4],a[x+5]),R.copy(g).add(_).add(M).divideScalar(3);const S=v(R);y(w,x+0,g,S),y(b,x+2,_,S),y(T,x+4,M,S)}}function y(g,_,M,R){R<0&&g.x===1&&(a[_]=g.x-1),M.x===0&&M.z===0&&(a[_]=R/2/Math.PI+.5)}function v(g){return Math.atan2(g.z,-g.x)}function u(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bf(e.vertices,e.indices,e.radius,e.details)}}class lc extends bf{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new lc(e.radius,e.detail)}}class _o extends at{constructor(e=.5,n=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],c=[],d=[];let f=e;const h=(n-e)/r,p=new z,m=new Ve;for(let y=0;y<=r;y++){for(let v=0;v<=i;v++){const u=s+v/i*a;p.x=f*Math.cos(u),p.y=f*Math.sin(u),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/n+1)/2,m.y=(p.y/n+1)/2,d.push(m.x,m.y)}f+=h}for(let y=0;y<r;y++){const v=y*(i+1);for(let u=0;u<i;u++){const g=u+v,_=g,M=g+i+1,R=g+i+2,w=g+1;o.push(_,M,w),o.push(M,R,w)}}this.setIndex(o),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(c,3)),this.setAttribute("uv",new At(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _o(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Mb extends at{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const n=[],i=new Set,r=new z,s=new z;if(e.index!==null){const a=e.attributes.position,o=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,d=l.length;c<d;++c){const f=l[c],h=f.start,p=f.count;for(let m=h,y=h+p;m<y;m+=3)for(let v=0;v<3;v++){const u=o.getX(m+v),g=o.getX(m+(v+1)%3);r.fromBufferAttribute(a,u),s.fromBufferAttribute(a,g),Hm(r,s,i)===!0&&(n.push(r.x,r.y,r.z),n.push(s.x,s.y,s.z))}}}else{const a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){const d=3*o+c,f=3*o+(c+1)%3;r.fromBufferAttribute(a,d),s.fromBufferAttribute(a,f),Hm(r,s,i)===!0&&(n.push(r.x,r.y,r.z),n.push(s.x,s.y,s.z))}}this.setAttribute("position",new At(n,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function Hm(t,e,n){const i=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`;return n.has(i)===!0||n.has(r)===!0?!1:(n.add(i),n.add(r),!0)}class Eb{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Vm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=Vm();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}function Vm(){return performance.now()}class Gm{constructor(e=1,n=0,i=0){return this.radius=e,this.phi=n,this.theta=i,this}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Jt(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class wb extends Kr{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mf);const Bv=[{id:"solar",name:"Solar System",nameCN:"太阳系",angle:.45,distance:8.5,armIndex:0,type:"G-type main-sequence",typeCN:"G型主序星",description:"Our home star system, located in the Orion Arm approximately 26,000 light-years from the Galactic Center. Contains 8 planets with Earth being the only known planet to harbor life.",descriptionCN:"我们的家园，位于猎户臂，距银河系中心约 26,000 光年。包含 8 颗行星，其中地球是唯一已知存在生命的星球。",isSpecial:"solar"},{id:"alpha-centauri",name:"Alpha Centauri",nameCN:"比邻星",angle:.35,distance:7.8,armIndex:0,type:"Triple star system",typeCN:"三合星系统",description:"The closest star system to Earth at 4.37 light-years away. Consists of three stars: Alpha Centauri A, Alpha Centauri B, and Proxima Centauri — a red dwarf that hosts at least two known exoplanets.",descriptionCN:"距离地球最近的恒星系，仅 4.37 光年。由三颗恒星组成：半人马座αA、半人马座αB 和比邻星——一颗拥有至少两颗已知系外行星的红矮星。"},{id:"sirius",name:"Sirius",nameCN:"天狼星",angle:Math.PI/2+.42,distance:10.2,armIndex:1,type:"Binary star system",typeCN:"双星系统",description:"The brightest star in Earth's night sky, located 8.6 light-years away. Sirius A is a main-sequence star twice as massive as the Sun, accompanied by white dwarf Sirius B.",descriptionCN:"地球夜空中最亮的恒星，距离 8.6 光年。天狼星A是一颗质量约为太阳两倍的主序星，伴星天狼星B是一颗白矮星。"},{id:"vega",name:"Vega",nameCN:"织女星",angle:Math.PI/2+.55,distance:9,armIndex:1,type:"A-type main-sequence",typeCN:"A型主序星",description:"One of the most studied stars, Vega is only 25 light-years away and was the first star after the Sun to be photographed. It has a debris disk suggesting a planetary system may be forming.",descriptionCN:"被研究最多的恒星之一，距地球仅 25 光年，是太阳之外第一颗被拍摄的恒星。其周围的碎片盘暗示可能正在形成行星系统。"},{id:"betelgeuse",name:"Betelgeuse",nameCN:"参宿四",angle:Math.PI+.5,distance:13.5,armIndex:2,type:"Red supergiant",typeCN:"红超巨星",description:"A red supergiant star in Orion, about 640 light-years away. One of the largest stars visible to the naked eye, it's expected to explode as a supernova within the next 100,000 years.",descriptionCN:"位于猎户座的红超巨星，距离约 640 光年。肉眼可见的最大恒星之一，预计在未来 10 万年内将以超新星爆发终结。"},{id:"rigel",name:"Rigel",nameCN:"参宿七",angle:Math.PI+.38,distance:12,armIndex:2,type:"Blue supergiant",typeCN:"蓝超巨星",description:"The brightest star in Orion, Rigel is a blue supergiant approximately 860 light-years from Earth. It is about 120,000 times more luminous than the Sun.",descriptionCN:"猎户座中最亮的恒星，距离地球约 860 光年的蓝超巨星。其亮度约为太阳的 120,000 倍。"},{id:"polaris",name:"Polaris",nameCN:"北极星",angle:3*Math.PI/2+.6,distance:13.2,armIndex:3,type:"Cepheid variable",typeCN:"造父变星",description:"The current North Star, Polaris is a multiple star system about 433 light-years away. It sits nearly directly above Earth's north rotational axis, making it a crucial navigational beacon.",descriptionCN:"当前的北极星，距离约 433 光年的多星系统。它几乎位于地球自转轴正上方，是重要的导航标志。"},{id:"capella",name:"Capella",nameCN:"五车二",angle:3*Math.PI/2+.3,distance:11.5,armIndex:3,type:"Binary star system",typeCN:"双星系统",description:"The brightest star in Auriga, Capella is actually a system of four stars — two giant binary pairs — located about 43 light-years from Earth.",descriptionCN:"御夫座最亮星，实际上是一个四星系统——两对巨星双星，距离地球约 43 光年。"},{id:"alnitak",name:"Alnitak",nameCN:"参宿一",angle:Math.PI+.6,distance:12.5,armIndex:2,type:"Blue supergiant",typeCN:"蓝超巨星",description:"The easternmost star of Orion's Belt, Alnitak (ζ Orionis) is a triple star system dominated by a blue supergiant about 1,260 light-years away. Its ultraviolet radiation ionizes the famous Flame Nebula (NGC 2024) and illuminates the Horsehead Nebula.",descriptionCN:"猎户座腰带最东侧的恒星，参宿一是一个三星系统，主星为蓝超巨星，距离约 1,260 光年。其强烈的紫外辐射电离了著名的火焰星云，并照亮了马头星云。"},{id:"alnilam",name:"Alnilam",nameCN:"参宿二",angle:Math.PI+.45,distance:13,armIndex:2,type:"Blue supergiant",typeCN:"蓝超巨星",description:"The central and brightest star of Orion's Belt, Alnilam (ε Orionis) is a blue supergiant approximately 2,000 light-years away. With a luminosity over 500,000 times that of the Sun, it is one of the most luminous stars known.",descriptionCN:"猎户座腰带正中最亮的恒星，参宿二是一颗蓝超巨星，距离约 2,000 光年。其光度超过太阳的 50 万倍，是已知最明亮的恒星之一。"},{id:"mintaka",name:"Mintaka",nameCN:"参宿三",angle:Math.PI+.3,distance:12.2,armIndex:2,type:"Binary star system",typeCN:"双星系统",description:"The westernmost star of Orion's Belt, Mintaka (δ Orionis) is a multiple star system about 1,200 light-years away. Its primary is a blue giant orbited by a close companion, with a more distant third star visible in small telescopes.",descriptionCN:"猎户座腰带最西侧的恒星，参宿三是一个多星系统，距离约 1,200 光年。主星为一颗蓝巨星，有一颗密近伴星绕转，小型望远镜中还能看到更远的第三颗星。"},{id:"antares",name:"Antares",nameCN:"心宿二",angle:3*Math.PI/2+.15,distance:10.8,armIndex:3,type:"Red supergiant",typeCN:"红超巨星",description:"The brightest star in Scorpius, Antares (α Scorpii) is a red supergiant about 550 light-years away. Often called the 'Heart of the Scorpion' for its striking red hue, its radius is approximately 680 times that of the Sun — if placed at the solar system's center, it would extend beyond the orbit of Mars.",descriptionCN:"天蝎座中最亮的恒星，心宿二是一颗红超巨星，距离约 550 光年。因其醒目的红色被称为'天蝎之心'，半径约为太阳的 680 倍——若置于太阳位置，将延伸至火星轨道之外。"},{id:"arcturus",name:"Arcturus",nameCN:"大角星",angle:Math.PI/2+.7,distance:8,armIndex:1,type:"Orange giant",typeCN:"橙色巨星",description:"The brightest star in the northern celestial hemisphere and the fourth-brightest in the night sky, Arcturus (α Bootis) is an orange giant just 37 light-years away. It is in a late stage of stellar evolution, having exhausted its core hydrogen and expanded to about 25 times the Sun's diameter.",descriptionCN:"北天最亮、全天第四亮的恒星，大角星是一颗橙色巨星，距地球仅 37 光年。它处于恒星演化的晚期阶段，核心氢已耗尽，膨胀至太阳直径的约 25 倍。"},{id:"stephenson-2-18",name:"Stephenson 2-18",nameCN:"史蒂文森 2-18",angle:3*Math.PI/2+.75,distance:13.2,armIndex:3,type:"Red hypergiant",typeCN:"红特超巨星",description:"One of the largest known stars in the universe, Stephenson 2-18 is a red hypergiant located in the open cluster Stephenson 2, roughly 20,000 light-years away. Its radius is estimated at 2,150 times that of the Sun — if placed at the center of the solar system, its photosphere would engulf Saturn's orbit.",descriptionCN:"已知宇宙中最大的恒星之一，史蒂文森 2-18 是一颗红特超巨星，位于疏散星团史蒂文森 2 中，距离约 20,000 光年。其半径估计为太阳的 2,150 倍——若置于太阳系中心，其光球层将吞没土星轨道。"},{id:"uy-scuti",name:"UY Scuti",nameCN:"盾牌座 UY",angle:Math.PI+.85,distance:13.8,armIndex:2,type:"Red supergiant",typeCN:"红超巨星",description:"Once considered the largest known star, UY Scuti is a pulsating red supergiant in the constellation Scutum, approximately 9,500 light-years away. Its radius varies but is estimated around 1,700 times that of the Sun. Despite its enormous size, UY Scuti has a relatively cool surface temperature of about 3,400 K.",descriptionCN:"曾被认定为已知最大恒星，盾牌座 UY 是一颗脉动红超巨星，位于盾牌座，距离约 9,500 光年。其半径虽有变化，但估计约为太阳的 1,700 倍。尽管体积惊人，其表面温度仅约 3,400 K。"},{id:"nml-cygni",name:"NML Cygni",nameCN:"天鹅座 NML",angle:Math.PI/2+.3,distance:12.8,armIndex:1,type:"Red hypergiant",typeCN:"红特超巨星",description:"NML Cygni is a red hypergiant in the constellation Cygnus, about 5,300 light-years from Earth. With an estimated radius of 1,640 solar radii, it is among the largest stars known. It is surrounded by a massive dust envelope and exhibits significant mass loss, losing the equivalent of the Sun's mass every 50,000 years.",descriptionCN:"天鹅座 NML 是一颗红特超巨星，位于天鹅座，距地球约 5,300 光年。估计半径约为太阳的 1,640 倍，是已知最大的恒星之一。其周围环绕着巨大的尘埃包层，质量损失显著——每 50,000 年损失相当于一个太阳的质量。"},{id:"altair",name:"Altair",nameCN:"牛郎星",angle:Math.PI/2+.85,distance:7.5,armIndex:1,type:"A-type main-sequence",typeCN:"A型主序星",description:"The brightest star in Aquila and the twelfth-brightest in the night sky, Altair (α Aquilae) is a rapidly rotating A-type main-sequence star just 17 light-years from Earth. It spins so fast — completing a rotation in about 10 hours — that its shape is significantly oblate, with an equatorial diameter 20% larger than its polar diameter. Together with Vega and Deneb, Altair forms the Summer Triangle.",descriptionCN:"天鹰座中最亮、夜空中第十二亮的恒星，牛郎星是一颗高速自转的 A 型主序星，距地球仅 17 光年。其自转速度极快——约 10 小时自转一周——导致其形状显著扁平，赤道直径比极直径大 20%。在中国神话中，牛郎星与织女星隔银河相望，共同构成了七夕传说的基础。"}];function bb(t,e){const n=[],i=t.camera,r=window.innerWidth,s=window.innerHeight,a=55,l=new z(0,0,0).clone().project(i),c=(l.x*.5+.5)*r,d=(-l.y*.5+.5)*s;for(const m of Bv){const y=m.angle+e,v=new z(m.distance*Math.cos(y),m.distance*Math.sin(y),0),u=v.clone();if(u.project(i),u.z>1||u.z<-1||Math.abs(u.x)>1.2||Math.abs(u.y)>1.2)continue;const g=(u.x*.5+.5)*r,_=(-u.y*.5+.5)*s;if(g<-50||g>r+50||_<-50||_>s+50)continue;const M=v.length();n.push({entry:m,screenPosition:{x:g,y:_},distance:M,rawX:g,rawY:_})}n.sort((m,y)=>m.distance-y.distance);const f=[];for(const m of n){if(m.entry.isSpecial==="solar"){f.push(m);continue}let y=!1;for(const v of f){const u=m.rawX-v.rawX,g=m.rawY-v.rawY;if(Math.sqrt(u*u+g*g)<a){y=!0;break}}y||f.push(m)}const p={entry:{id:"galactic-core",name:"Galactic Core",nameCN:"银核",angle:0,distance:0,armIndex:-1,type:"Supermassive Black Hole",description:"The Galactic Center is the rotational center of the Milky Way, home to Sagittarius A* — a supermassive black hole with a mass of approximately 4.3 million solar masses. Surrounded by dense star clusters, gas clouds, and intense radiation, it is one of the most energetic regions in our galaxy.",isSpecial:"core"},screenPosition:{x:c,y:d},distance:0};return{labels:f.map(({entry:m,screenPosition:y,distance:v})=>({entry:m,screenPosition:y,distance:v})),coreScreen:{x:c,y:d},coreLabel:p}}function Tb(t,e,n){const[i,r]=ee.useState([]),[s,a]=ee.useState(null),[o,l]=ee.useState({x:window.innerWidth/2,y:window.innerHeight/2}),c=ee.useCallback(()=>{if(!t.current||!e){r([]);return}const d=t.current,f=bb(d,n);r(f.labels),l(f.coreScreen),a(f.coreLabel)},[t,e,n]);return ee.useEffect(()=>{if(!e){r([]);return}let d;const f=()=>{c(),d=requestAnimationFrame(f)};return d=requestAnimationFrame(f),()=>cancelAnimationFrame(d)},[c,e]),{visibleLabels:i,coreScreen:o,coreLabel:s}}function Wm({label:t,coreScreen:e,onClick:n,onHoverChange:i}){const[r,s]=ee.useState(!1),a=ee.useRef(0),o=ee.useRef(!1),l=7,c="#e8503a",d="rgba(232,80,58,0.45)",f="rgba(232,80,58,0.60)",h=e.x,p=e.y,m=t.screenPosition.x-h,y=t.screenPosition.y-p,u=`${Math.round(t.distance*1.8)} kly`,g=t.screenPosition.x,_=t.screenPosition.y,M=ee.useCallback(()=>{a.current+=1,s(!0)},[]),R=ee.useCallback(()=>{a.current-=1,a.current<=0&&(a.current=0,s(!1))},[]);ee.useEffect(()=>{const U=a.current>0;U!==o.current&&(o.current=U,i(U,t.entry.name,t.entry.nameCN))},[r,i,t.entry.name,t.entry.nameCN]);const w=t.entry.isSpecial==="core",b=t.entry.isSpecial==="solar",T="#E8403A",E="rgba(232,64,58,0.55)",x="rgba(232,64,58,0.70)",S="#F59E0B",O="rgba(245,158,11,0.55)",D="rgba(245,158,11,0.70)";if(w)return L.jsxs("div",{className:"absolute z-[16] pointer-events-none",style:{left:0,top:0,width:"100%",height:"100%"},children:[L.jsxs("svg",{className:"absolute inset-0 pointer-events-none",style:{width:"100%",height:"100%"},children:[L.jsx("circle",{cx:g,cy:_,r:r?22:14,fill:"none",stroke:r?"rgba(232,64,58,0.35)":"rgba(232,64,58,0.12)",strokeWidth:r?1.5:.8,strokeDasharray:"3 4",style:{transition:"stroke 0.3s, stroke-width 0.3s, r 0.3s"}}),L.jsx("circle",{cx:g,cy:_,r:r?32:20,fill:"none",stroke:r?"rgba(232,64,58,0.14)":"rgba(232,64,58,0.05)",strokeWidth:.6,style:{transition:"stroke 0.3s, r 0.3s"}})]}),L.jsx("div",{className:"absolute",style:{left:g,top:_-52,width:1,height:52-12/2-4,background:`linear-gradient(to top, ${E}, rgba(232,64,58,0.06), transparent)`}}),L.jsxs("button",{onClick:q=>{q.stopPropagation(),n(t.entry.id)},onMouseEnter:M,onMouseLeave:R,className:"absolute pointer-events-auto cursor-pointer",style:{left:g-12/2,top:_-12/2,width:12,height:12},children:[L.jsx("div",{className:"absolute rounded-full transition-all duration-300",style:{inset:-6,border:r?"1.5px solid rgba(232,64,58,0.55)":"1px solid rgba(232,64,58,0.20)",boxShadow:r?"0 0 14px rgba(232,64,58,0.50)":"0 0 5px rgba(232,64,58,0.12)"}}),L.jsx("div",{className:"absolute inset-0 rounded-full transition-all duration-300",style:r?{backgroundColor:T,transform:"scale(1.3)",boxShadow:`0 0 14px ${x}, 0 0 28px rgba(232,64,58,0.35)`}:{backgroundColor:E,boxShadow:`0 0 6px ${E}`}})]}),L.jsxs("button",{onClick:q=>{q.stopPropagation(),n(t.entry.id)},onMouseEnter:M,onMouseLeave:R,className:"absolute pointer-events-auto cursor-pointer flex flex-col items-center",style:{left:g,top:_-52,transform:"translate(-50%, -100%)",whiteSpace:"nowrap"},children:[L.jsx("span",{className:"font-orbitron text-[15px] tracking-widest transition-all duration-300",style:{color:r?"#FF4444":"rgba(255,80,60,0.85)",...r?{textShadow:"0 0 14px rgba(232,64,58,0.90), 0 0 28px rgba(232,64,58,0.40)"}:{textShadow:"0 0 6px rgba(232,64,58,0.35)"}},children:t.entry.name}),L.jsx("span",{className:"font-noto text-[12px] tracking-wider transition-colors duration-300",style:{color:r?"rgba(255,80,60,0.90)":"rgba(255,80,60,0.60)"},children:t.entry.nameCN})]})]});if(b)return L.jsxs("div",{className:"absolute z-[15] pointer-events-none",style:{left:0,top:0,width:"100%",height:"100%"},children:[L.jsxs("svg",{className:"absolute inset-0 pointer-events-none",style:{width:"100%",height:"100%"},children:[L.jsx("line",{x1:h,y1:p,x2:g,y2:_,stroke:r?"rgba(245,158,11,0.55)":"rgba(245,158,11,0.16)",strokeWidth:r?1.3:.7,strokeDasharray:r?"4 3":"6 8",style:{transition:"stroke 0.3s, stroke-width 0.3s"}}),L.jsx("text",{x:h+m*.55+8,y:p+y*.55-6,fill:r?"rgba(255,170,40,0.95)":"rgba(245,158,11,0.50)",fontSize:"11",fontWeight:"bold",fontFamily:"Rajdhani, sans-serif",letterSpacing:"1.5",opacity:r?1:0,style:{transition:"fill 0.3s, opacity 0.3s"},children:u})]}),L.jsxs("svg",{className:"absolute inset-0 pointer-events-none",style:{width:"100%",height:"100%"},children:[L.jsx("circle",{cx:g,cy:_,r:r?20:12,fill:"none",stroke:r?"rgba(245,158,11,0.30)":"rgba(245,158,11,0.10)",strokeWidth:r?1.5:.8,strokeDasharray:"3 4",style:{transition:"stroke 0.3s, stroke-width 0.3s, r 0.3s"}}),L.jsx("circle",{cx:g,cy:_,r:r?30:18,fill:"none",stroke:r?"rgba(245,158,11,0.10)":"rgba(245,158,11,0.03)",strokeWidth:.6,style:{transition:"stroke 0.3s, r 0.3s"}})]}),L.jsx("div",{className:"absolute",style:{left:g,top:_-36,width:1,height:36-10/2-4,background:`linear-gradient(to top, ${O}, rgba(245,158,11,0.06), transparent)`}}),L.jsxs("button",{onClick:q=>{q.stopPropagation(),n(t.entry.id)},onMouseEnter:M,onMouseLeave:R,className:"absolute pointer-events-auto cursor-pointer",style:{left:g-10/2,top:_-10/2,width:10,height:10},children:[L.jsx("div",{className:"absolute rounded-full transition-all duration-300",style:{inset:-5,border:r?"1.5px solid rgba(245,158,11,0.55)":"1px solid rgba(245,158,11,0.22)",boxShadow:r?"0 0 12px rgba(245,158,11,0.45)":"0 0 4px rgba(245,158,11,0.12)"}}),L.jsx("div",{className:"absolute inset-0 rounded-full transition-all duration-300",style:r?{backgroundColor:S,transform:"scale(1.4)",boxShadow:`0 0 12px ${D}, 0 0 24px rgba(245,158,11,0.30)`}:{backgroundColor:O,boxShadow:`0 0 6px ${O}`}})]}),L.jsxs("button",{onClick:q=>{q.stopPropagation(),n(t.entry.id)},onMouseEnter:M,onMouseLeave:R,className:"absolute pointer-events-auto cursor-pointer flex flex-col items-center",style:{left:g,top:_-36,transform:"translate(-50%, -100%)",whiteSpace:"nowrap"},children:[L.jsx("span",{className:"font-orbitron text-[13px] tracking-widest transition-all duration-300",style:{color:r?"#FBBF24":"rgba(251,191,36,0.70)",...r?{textShadow:"0 0 10px rgba(245,158,11,0.80)"}:{textShadow:"0 0 4px rgba(245,158,11,0.20)"}},children:t.entry.name}),L.jsx("span",{className:"font-noto text-[10px] tracking-wider transition-colors duration-300",style:{color:r?"rgba(251,191,36,0.80)":"rgba(251,191,36,0.50)"},children:t.entry.nameCN})]})]});const W=30;return L.jsxs("div",{className:"absolute z-[15] pointer-events-none",style:{left:0,top:0,width:"100%",height:"100%"},children:[L.jsxs("svg",{className:"absolute inset-0 pointer-events-none",style:{width:"100%",height:"100%"},children:[L.jsx("line",{x1:h,y1:p,x2:g,y2:_,stroke:r?"rgba(232,80,58,0.55)":"rgba(232,80,58,0.14)",strokeWidth:r?1.2:.6,strokeDasharray:r?"4 3":"6 8",style:{transition:"stroke 0.3s, stroke-width 0.3s"}}),L.jsx("text",{x:h+m*.55+8,y:p+y*.55-6,fill:r?"rgba(255,120,80,0.95)":"rgba(232,80,58,0.50)",fontSize:"11",fontWeight:"bold",fontFamily:"Rajdhani, sans-serif",letterSpacing:"1.5",opacity:r?1:0,style:{transition:"fill 0.3s, opacity 0.3s"},children:u}),L.jsx("circle",{cx:h,cy:p,r:2.5,fill:"none",stroke:r?"rgba(232,80,58,0.55)":"rgba(232,80,58,0.15)",strokeWidth:.8,style:{transition:"stroke 0.3s"}})]}),L.jsx("div",{className:"absolute",style:{left:g,top:_-W,width:1,height:W-l/2-2,background:`linear-gradient(to top, ${d}, rgba(232,80,58,0.06), transparent)`}}),L.jsxs("button",{onClick:U=>{U.stopPropagation(),n(t.entry.id)},onMouseEnter:M,onMouseLeave:R,className:"absolute pointer-events-auto cursor-pointer",style:{left:g-l/2,top:_-l/2,width:l,height:l},children:[L.jsx("div",{className:"absolute rounded-full transition-all duration-300",style:{inset:-3,border:r?"1px solid rgba(232,80,58,0.55)":"1px solid rgba(232,80,58,0.20)",boxShadow:r?"0 0 8px rgba(232,80,58,0.40)":"0 0 3px rgba(232,80,58,0.10)"}}),L.jsx("div",{className:"absolute inset-0 rounded-full transition-all duration-300",style:r?{backgroundColor:c,transform:"scale(1.4)",boxShadow:`0 0 10px ${f}, 0 0 20px rgba(232,80,58,0.25)`}:{backgroundColor:d,boxShadow:`0 0 4px ${d}`}})]}),L.jsxs("button",{onClick:U=>{U.stopPropagation(),n(t.entry.id)},onMouseEnter:M,onMouseLeave:R,className:"absolute pointer-events-auto cursor-pointer flex flex-col items-center",style:{left:g,top:_-W,transform:"translate(-50%, -100%)",whiteSpace:"nowrap"},children:[L.jsx("span",{className:"font-orbitron text-[11px] tracking-wider transition-all duration-300",style:{color:r?c:"rgba(240,200,180,0.50)",...r?{textShadow:`0 0 8px ${f}`}:{}},children:t.entry.name}),L.jsx("span",{className:"font-noto text-[9px] tracking-wider transition-colors duration-300",style:{color:r?"rgba(240,200,180,0.65)":"rgba(200,150,130,0.25)"},children:t.entry.nameCN})]})]})}var Ab=`attribute float aSize;\r
attribute vec3 aColor;\r
attribute float aAlpha;\r
attribute float aWaveOffset;

varying vec3 vColor;\r
varying float vAlpha;\r
varying float vDistToCenter;\r
varying float vDepth;\r
varying float vSpeedBlur;\r
varying float vScatterIntensity;

uniform float uPixelRatio;\r
uniform float uSize;\r
uniform float uProgress;\r
uniform float uTime;\r
uniform float uScatter;

float hash(float n) {\r
  return fract(sin(n) * 43758.5453123);\r
}

void main() {\r
  vec3 targetPos = position;

  
  float scatterTrail = 0.0;\r
  if (uScatter > 0.001) {\r
    float r = length(targetPos.xy);\r
    vec3 scatterDir;\r
    if (r > 0.01) {\r
      scatterDir = normalize(vec3(targetPos.xy, targetPos.z * 0.05));\r
    } else {\r
      float ra = hash(aWaveOffset * 137.0) * 6.2832;\r
      scatterDir = normalize(vec3(cos(ra), sin(ra), 0.0));\r
    }

    float chaos = hash(aWaveOffset * 73.0 + floor(aWaveOffset * 10.0) * 0.618);\r
    float delay = chaos * 0.25 + smoothstep(0.0, 8.0, r) * 0.12;\r
    float speed = 0.6 + chaos * 0.4;\r
    float particleScatter = smoothstep(delay, delay + 0.15, uScatter * speed);\r
    float overshoot = sin(particleScatter * 3.14159) * 0.12 * (1.0 - particleScatter);

    float baseDist = 5.0 + chaos * 18.0;\r
    float radialBonus = r * 3.5;\r
    float scatterDist = baseDist + radialBonus;

    targetPos += scatterDir * (particleScatter + overshoot) * scatterDist;\r
    scatterTrail = (particleScatter - overshoot * 0.3);\r
  }\r
  vScatterIntensity = scatterTrail;

  vec3 pos;\r
  float rPos = length(targetPos.xy);

  
  float t = uProgress * uProgress * (3.0 - 2.0 * uProgress);\r
  float stagger = aWaveOffset * 0.12;\r
  float tStaggered = clamp((t - stagger) / (1.0 - stagger), 0.0, 1.0);

  pos = targetPos * tStaggered;

  
  float speedPeak = smoothstep(0.02, 0.15, tStaggered) * (1.0 - smoothstep(0.5, 0.85, tStaggered));\r
  vSpeedBlur = speedPeak * 0.9;

  
  float waveAmp = 0.06 * smoothstep(0.85, 1.0, tStaggered);\r
  float wave = sin(uTime * 0.8 + aWaveOffset) * waveAmp;\r
  float waveZ = cos(uTime * 0.65 + aWaveOffset * 1.7) * waveAmp * 0.5;

  if (rPos > 0.01) {\r
    pos.x += (pos.x / rPos) * wave;\r
    pos.y += (pos.y / rPos) * wave;\r
  }\r
  pos.z += waveZ;

  vec4 modelPosition = modelMatrix * vec4(pos, 1.0);\r
  vec4 viewPosition = viewMatrix * modelPosition;\r
  vec4 projectedPosition = projectionMatrix * viewPosition;

  gl_Position = projectedPosition;

  vColor = aColor;\r
  vAlpha = aAlpha;\r
  vDistToCenter = rPos;\r
  vDepth = -viewPosition.z;

  float sizeProgress = smoothstep(0.0, 0.4, tStaggered);\r
  gl_PointSize = uSize * uPixelRatio * aSize * 0.55;\r
  gl_PointSize *= (280.0 / -viewPosition.z);\r
  gl_PointSize = clamp(gl_PointSize, 1.0, 7.0);

  float scatterShrink = 1.0 - scatterTrail * 0.55;\r
  gl_PointSize *= mix(0.25, 1.0, sizeProgress) * scatterShrink;\r
}`,Cb=`varying vec3 vColor;\r
varying float vAlpha;\r
varying float vDistToCenter;\r
varying float vDepth;\r
varying float vSpeedBlur;\r
varying float vScatterIntensity;

uniform float uTime;\r
uniform float uProgress;\r
uniform float uGlobalOpacity;\r
uniform float uScatter;

void main() {\r
  vec2 uv = gl_PointCoord - 0.5;\r
  float dist = length(uv) * 2.0;

  
  float alpha = 1.0 - smoothstep(0.0, 1.0, dist);

  
  float core = smoothstep(0.85, 0.0, dist);\r
  float halo = exp(-dist * 2.5) * 0.35;

  
  if (uScatter > 0.01) {\r
    halo *= (1.0 - uScatter);\r
  }\r
  float combinedGlow = core + halo;

  
  if (vSpeedBlur > 0.01) {\r
    float stretch = 1.0 + vSpeedBlur * 6.0;\r
    float streakDist = abs(uv.x) * 2.0 * stretch;\r
    float streakAlpha = 1.0 - smoothstep(0.0, 1.0, streakDist);\r
    streakAlpha *= exp(-abs(uv.y) * 4.0 * stretch * 0.5);\r
    combinedGlow *= mix(1.0, streakAlpha, vSpeedBlur);\r
  }

  float progressFade = uProgress;\r
  float finalAlpha = alpha * combinedGlow * vAlpha * progressFade * 0.85 * uGlobalOpacity;

  
  finalAlpha *= 1.0 - vScatterIntensity * 0.96;

  if (finalAlpha < 0.001) discard;

  vec3 color = vColor;

  
  float warpBrightness = 1.0 + vSpeedBlur * 1.5;\r
  float brightness = mix(0.40, 1.0, exp(-dist * 3.5));\r
  color *= brightness * warpBrightness;

  
  color += vec3(0.05, 0.08, 0.18) * vSpeedBlur * vAlpha;\r
  color += vec3(0.03, 0.05, 0.10) * core * vAlpha * (1.0 - vSpeedBlur * 0.5);

  gl_FragColor = vec4(color, finalAlpha);\r
}`;function Rb(t){let e=t;return()=>(e=e*16807%2147483647,(e-1)/2147483646)}function un(t,e=0,n=1){let i=0,r=0;for(;i===0;)i=t();for(;r===0;)r=t();return e+n*Math.sqrt(-2*Math.log(i))*Math.cos(2*Math.PI*r)}function Uu(t,e,n){const i=e*Math.exp(n*t);return{r:i,x:i*Math.cos(t),y:i*Math.sin(t)}}function ji(t,e,n){return{r:t.r+(e.r-t.r)*n,g:t.g+(e.g-t.g)*n,b:t.b+(e.b-t.b)*n}}const hl={FOV:45,NEAR:.1,FAR:1e3,CAMERA_INITIAL_Z:14},Mt={ARM_SPREAD:.3,CORE_RADIUS:4,GALAXY_RADIUS:22,PARTICLE_COUNT:18e4,ROTATION_SPEED:15e-5};function Pb(){const t=Mt.PARTICLE_COUNT,e=Math.floor(t*.1),n=Math.floor(t*.6),i=Math.floor(n/4),r=Math.floor(t*.15),s=Math.floor(t*.08),a=Math.floor(t*.05),o=new Float32Array(t*3),l=new Float32Array(t*3),c=new Float32Array(t),d=new Float32Array(t),f=new Float32Array(t),h=[],p=Rb(42);let m=0;const y=w=>{const b=w/Mt.GALAXY_RADIUS,T=Math.exp(-b*b*5.5);return .02+T*.7+(1-T)*.04},v=1,u=.22,g=Math.log(Mt.GALAXY_RADIUS/v)/u,_=[0,Math.PI/2,Math.PI,Math.PI*1.5],M=[{id:"solar",name:"Solar System",nameCN:"太阳系",armIdx:0,fraction:.28},{id:"alpha-centauri",name:"Alpha Centauri",nameCN:"比邻星",armIdx:0,fraction:.18},{id:"sirius",name:"Sirius",nameCN:"天狼星",armIdx:1,fraction:.36},{id:"vega",name:"Vega",nameCN:"织女星",armIdx:1,fraction:.5},{id:"betelgeuse",name:"Betelgeuse",nameCN:"参宿四",armIdx:2,fraction:.42},{id:"rigel",name:"Rigel",nameCN:"参宿七",armIdx:2,fraction:.3},{id:"polaris",name:"Polaris",nameCN:"北极星",armIdx:3,fraction:.46},{id:"capella",name:"Capella",nameCN:"五车二",armIdx:3,fraction:.26}];for(let w=0;w<e;w++){const b=Math.abs(un(p,0,Mt.CORE_RADIUS*.35)),T=p()*Math.PI*2,E=(p()-.5)*Math.PI*.25,x=b*Math.cos(E);o[m*3]=x*Math.cos(T),o[m*3+1]=x*Math.sin(T),o[m*3+2]=b*Math.sin(E)*.45;const S=b/(Mt.CORE_RADIUS*.35),O=ji({r:1,g:1,b:.97},{r:.97,g:.95,b:.9},S);l[m*3]=O.r,l[m*3+1]=O.g,l[m*3+2]=O.b,c[m]=p()*.35+.8,d[m]=p()*.18+.52,f[m]=p()*Math.PI*2,m++}for(let w=0;w<4;w++){const b=_[w];for(let T=0;T<i;T++){const E=T/i,x=E*g,S=x+b,O=Uu(x,v,u),D=un(p,0,.08+E*.45),W=un(p,0,.06+E*.5),U=O.r+D,H=W/Math.max(U,.4),q=S+H,N=U*Math.cos(q),k=U*Math.sin(q),X=un(p,0,y(U))*Mt.ARM_SPREAD;o[m*3]=N,o[m*3+1]=k,o[m*3+2]=X;let Y;if(E<.1?Y=ji({r:.96,g:.94,b:.9},{r:.9,g:.88,b:.84},E/.1):E<.3?Y=ji({r:.9,g:.88,b:.84},{r:.8,g:.79,b:.78},(E-.1)/.2):E<.55?Y=ji({r:.8,g:.79,b:.78},{r:.62,g:.62,b:.65},(E-.3)/.25):Y=ji({r:.62,g:.62,b:.65},{r:.32,g:.32,b:.36},(E-.55)/.45),p()<.07&&E>.05&&E<.6){const ae=p()*.38+.22;Y={r:Math.max(Y.r*.65,.52),g:Math.max(Y.g*.72,.58),b:Math.min(Y.b+ae,1)}}p()<.04&&E>.03&&E<.7&&(Y={r:Math.min(Y.r+.16,1),g:Math.min(Y.g+.14,1),b:Math.min(Y.b+.13,1)}),l[m*3]=Y.r,l[m*3+1]=Y.g,l[m*3+2]=Y.b,c[m]=p()*.42+(1-E)*.4,d[m]=p()*.1+.24*(1-E*.3),f[m]=p()*Math.PI*2;for(const ae of M)if(ae.armIdx===w&&Math.abs(E-ae.fraction)<.005){const ge=ae.fraction*g,j=Uu(ge,v,u),Q=j.r*Math.cos(b+ge),J=j.r*Math.sin(b+ge);h.push({id:ae.id,name:ae.name,nameCN:ae.nameCN,position:new z(Q+un(p,0,.03),J+un(p,0,.03),0),angle:(b+ge)%(Math.PI*2),distance:Math.sqrt(Q*Q+J*J)})}m++}}for(let w=0;w<r;w++){const b=Math.floor(p()*4),T=_[b],E=Math.pow(p(),.65),x=E*g*(.8+p()*.4),S=(p()-.5)*Math.PI*.35,O=Uu(x,v,u),D=T+x+S,W=un(p,0,1.6+E*4),U=un(p,0,1.2+E*3.5),H=Math.max(.3,O.r+W),q=U/Math.max(H,.5),N=H*Math.cos(D+q),k=H*Math.sin(D+q);o[m*3]=N,o[m*3+1]=k;const X=Math.sqrt(N*N+k*k);o[m*3+2]=un(p,0,y(X)*1.5)*Mt.ARM_SPREAD;const Y=Math.min(X/(Mt.GALAXY_RADIUS*1.1),1),ae=ji({r:.38,g:.37,b:.39},{r:.15,g:.15,b:.17},Y),ge=p()<.04?.18:0;l[m*3]=Math.min(ae.r+ge,.68),l[m*3+1]=Math.min(ae.g+ge,.66),l[m*3+2]=Math.min(ae.b+ge,.71),c[m]=p()*.42+.08,d[m]=p()*.06+.022,f[m]=p()*Math.PI*2,m++}for(let w=0;w<a;w++){const b=p()*Math.PI*2,T=Mt.CORE_RADIUS*.3+p()*Mt.GALAXY_RADIUS*.85;o[m*3]=T*Math.cos(b),o[m*3+1]=T*Math.sin(b),o[m*3+2]=un(p,0,y(T)*.6),l[m*3]=.9+p()*.1,l[m*3+1]=.88+p()*.12,l[m*3+2]=.86+p()*.14,c[m]=p()*.25+.25,d[m]=p()*.35+.4,f[m]=p()*Math.PI*2,m++}for(let w=0;w<s;w++){const b=p()*Math.PI*2,T=Mt.GALAXY_RADIUS*(.65+p()*.8),E=T+un(p,0,T*.3);o[m*3]=E*Math.cos(b),o[m*3+1]=E*Math.sin(b),o[m*3+2]=un(p,0,y(E)*1.2);const x=Math.min(E/(Mt.GALAXY_RADIUS*1.4),1),S=ji({r:.24,g:.23,b:.26},{r:.06,g:.06,b:.08},x);l[m*3]=S.r,l[m*3+1]=S.g,l[m*3+2]=S.b,c[m]=p()*.3+.04,d[m]=p()*.04+.012,f[m]=p()*Math.PI*2,m++}const R=t-m;for(let w=0;w<R;w++){const b=p()*Math.PI*2,T=Math.abs(un(p,Mt.GALAXY_RADIUS*.85,16));o[m*3]=T*Math.cos(b),o[m*3+1]=T*Math.sin(b),o[m*3+2]=un(p,0,y(T)*.7);const E=Math.min(T/(Mt.GALAXY_RADIUS*1.5),1),x=ji({r:.15,g:.14,b:.17},{r:.03,g:.03,b:.04},E);l[m*3]=x.r,l[m*3+1]=x.g,l[m*3+2]=x.b,c[m]=p()*.12+.02,d[m]=p()*.02+.006,f[m]=p()*Math.PI*2,m++}return{positions:o,colors:l,sizes:c,alphas:d,waveOffsets:f,starLabels:h}}function Nb(t){const e=Pb(),n=new at;n.setAttribute("position",new Ze(e.positions,3)),n.setAttribute("aColor",new Ze(e.colors,3)),n.setAttribute("aSize",new Ze(e.sizes,1)),n.setAttribute("aAlpha",new Ze(e.alphas,1)),n.setAttribute("aWaveOffset",new Ze(e.waveOffsets,1));const i=new On({vertexShader:Ab,fragmentShader:Cb,uniforms:{uTime:{value:0},uProgress:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio,2)},uSize:{value:8},uGlobalOpacity:{value:1},uScatter:{value:0}},transparent:!0,depthWrite:!1,depthTest:!0,blending:ci}),r=new Jn(n,i);t.add(r);const s=Lb();t.add(s);const a=Db();return t.add(a),{points:r,material:i,geometry:n,data:e,backgroundStars:s,starCurtain:a}}let Ea=null;function Hv(){if(Ea)return Ea;const t=256,e=document.createElement("canvas");e.width=t,e.height=t;const n=e.getContext("2d"),i=n.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);return i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.06,"rgba(255,255,255,0.9)"),i.addColorStop(.18,"rgba(255,255,255,0.55)"),i.addColorStop(.4,"rgba(255,255,255,0.12)"),i.addColorStop(.7,"rgba(255,255,255,0.02)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,t,t),Ea=new zv(e),Ea.needsUpdate=!0,Ea}function Lb(){const e=new Float32Array(9e3),n=new Float32Array(3e3*3),i=new Float32Array(3e3);for(let a=0;a<3e3;a++){const o=Math.random()*Math.PI*2,l=Math.acos(2*Math.random()-1),c=100+Math.random()*80;e[a*3]=c*Math.sin(l)*Math.cos(o),e[a*3+1]=c*Math.sin(l)*Math.sin(o),e[a*3+2]=c*Math.cos(l);const d=Math.random();d<.55?(n[a*3]=.75+Math.random()*.25,n[a*3+1]=.73+Math.random()*.27,n[a*3+2]=.72+Math.random()*.28):d<.8?(n[a*3]=.88+Math.random()*.12,n[a*3+1]=.82+Math.random()*.15,n[a*3+2]=.68+Math.random()*.18):(n[a*3]=.55+Math.random()*.25,n[a*3+1]=.6+Math.random()*.25,n[a*3+2]=.8+Math.random()*.2),i[a]=Math.random()*1.5+.4}const r=new at;r.setAttribute("position",new Ze(e,3)),r.setAttribute("color",new Ze(n,3));const s=new Zr({size:.3,map:Hv(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:ci});return new Jn(r,s)}function Db(){const e=new Float32Array(36e3),n=new Float32Array(12e3*3),i=new Float32Array(12e3),r=120,s=80,a=100,o=-30;for(let d=0;d<12e3;d++){e[d*3]=(Math.random()-.5)*r,e[d*3+1]=(Math.random()-.5)*s,e[d*3+2]=(Math.random()-.5)*a+o;const f=Math.random();f<.6?i[d]=Math.random()*.08+.02:f<.9?i[d]=Math.random()*.25+.08:i[d]=Math.random()*.6+.25;const h=Math.random();if(h<.45){const p=.7+Math.random()*.3;n[d*3]=.7+Math.random()*.2,n[d*3+1]=.72+Math.random()*.2,n[d*3+2]=p}else h<.75?(n[d*3]=.75+Math.random()*.25,n[d*3+1]=.6+Math.random()*.2,n[d*3+2]=.4+Math.random()*.2):(n[d*3]=.45+Math.random()*.2,n[d*3+1]=.5+Math.random()*.25,n[d*3+2]=.8+Math.random()*.2)}const l=new at;l.setAttribute("position",new Ze(e,3)),l.setAttribute("color",new Ze(n,3));const c=new Zr({size:.22,map:Hv(),vertexColors:!0,transparent:!0,opacity:.85,depthWrite:!1,depthTest:!0,blending:ci});return new Jn(l,c)}function ms(t,e,n){t.uniforms.uTime.value=e,t.uniforms.uProgress.value=n}function jm(t,e){t.uniforms.uGlobalOpacity.value=Math.max(0,Math.min(1,e))}function Ib(t,e){t.uniforms.uScatter.value=Math.max(0,Math.min(1,e))}function Ub(t,e){e.remove(t.points),e.remove(t.backgroundStars),e.remove(t.starCurtain),t.geometry.dispose(),t.material.dispose(),t.backgroundStars.geometry.dispose(),t.backgroundStars.material.dispose(),t.starCurtain.geometry.dispose(),t.starCurtain.material.dispose()}const Xm={type:"change"},Tf={type:"start"},Vv={type:"end"},fl=new Ac,Ym=new $i,kb=Math.cos(70*lS.DEG2RAD),Nt=new z,dn=2*Math.PI,ut={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ku=1e-6;class Fb extends wb{constructor(e,n=null){super(e,n),this.state=ut.NONE,this.enabled=!0,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ks.ROTATE,MIDDLE:ks.DOLLY,RIGHT:ks.PAN},this.touches={ONE:Cs.ROTATE,TWO:Cs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new Yr,this._lastTargetPosition=new z,this._quat=new Yr().setFromUnitVectors(e.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Gm,this._sphericalDelta=new Gm,this._scale=1,this._panOffset=new z,this._rotateStart=new Ve,this._rotateEnd=new Ve,this._rotateDelta=new Ve,this._panStart=new Ve,this._panEnd=new Ve,this._panDelta=new Ve,this._dollyStart=new Ve,this._dollyEnd=new Ve,this._dollyDelta=new Ve,this._dollyDirection=new z,this._mouse=new Ve,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=zb.bind(this),this._onPointerDown=Ob.bind(this),this._onPointerUp=Bb.bind(this),this._onContextMenu=Yb.bind(this),this._onMouseWheel=Gb.bind(this),this._onKeyDown=Wb.bind(this),this._onTouchStart=jb.bind(this),this._onTouchMove=Xb.bind(this),this._onMouseDown=Hb.bind(this),this._onMouseMove=Vb.bind(this),this._interceptControlDown=qb.bind(this),this._interceptControlUp=$b.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Xm),this.update(),this.state=ut.NONE}update(e=null){const n=this.object.position;Nt.copy(n).sub(this.target),Nt.applyQuaternion(this._quat),this._spherical.setFromVector3(Nt),this.autoRotate&&this.state===ut.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=dn:i>Math.PI&&(i-=dn),r<-Math.PI?r+=dn:r>Math.PI&&(r-=dn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Nt.setFromSpherical(this._spherical),Nt.applyQuaternion(this._quatInverse),n.copy(this.target).add(Nt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Nt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new z(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Nt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(fl.origin.copy(this.object.position),fl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(fl.direction))<kb?this.object.lookAt(this.target):(Ym.setFromNormalAndCoplanarPoint(this.object.up,this.target),fl.intersectPlane(Ym,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>ku||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ku||this._lastTargetPosition.distanceToSquared(this.target)>ku?(this.dispatchEvent(Xm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?dn/60*this.autoRotateSpeed*e:dn/60/60*this.autoRotateSpeed}_getZoomScale(e){const n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){Nt.setFromMatrixColumn(n,0),Nt.multiplyScalar(-e),this._panOffset.add(Nt)}_panUp(e,n){this.screenSpacePanning===!0?Nt.setFromMatrixColumn(n,1):(Nt.setFromMatrixColumn(n,0),Nt.crossVectors(this.object.up,Nt)),Nt.multiplyScalar(e),this._panOffset.add(Nt)}_pan(e,n){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;Nt.copy(r).sub(this.target);let s=Nt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*n*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=n-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/n.clientHeight),this._rotateUp(dn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/n.clientHeight),this._rotateUp(dn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+n.x)*.5,o=(e.pageY+n.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new Ve,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){const n=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Ob(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t)))}function zb(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function Bb(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Vv),this.state=ut.NONE;break;case 1:const e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function Hb(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ks.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=ut.DOLLY;break;case ks.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=ut.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=ut.ROTATE}break;case ks.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=ut.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=ut.PAN}break;default:this.state=ut.NONE}this.state!==ut.NONE&&this.dispatchEvent(Tf)}function Vb(t){switch(this.state){case ut.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case ut.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case ut.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function Gb(t){this.enabled===!1||this.enableZoom===!1||this.state!==ut.NONE||(t.preventDefault(),this.dispatchEvent(Tf),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(Vv))}function Wb(t){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(t)}function jb(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case Cs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(t),this.state=ut.TOUCH_ROTATE;break;case Cs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(t),this.state=ut.TOUCH_PAN;break;default:this.state=ut.NONE}break;case 2:switch(this.touches.TWO){case Cs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=ut.TOUCH_DOLLY_PAN;break;case Cs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=ut.TOUCH_DOLLY_ROTATE;break;default:this.state=ut.NONE}break;default:this.state=ut.NONE}this.state!==ut.NONE&&this.dispatchEvent(Tf)}function Xb(t){switch(this._trackPointer(t),this.state){case ut.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case ut.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case ut.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case ut.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=ut.NONE}}function Yb(t){this.enabled!==!1&&t.preventDefault()}function qb(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $b(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Kb(t){const e=new fn(hl.FOV,window.innerWidth/window.innerHeight,hl.NEAR,hl.FAR),n=Math.PI/2-.44,i=hl.CAMERA_INITIAL_Z;e.position.set(0,i*Math.sin(n),i*Math.cos(n)),e.lookAt(0,0,0),e.up.set(0,0,1);const r=new Fb(e,t.domElement);return r.enableDamping=!0,r.dampingFactor=.05,r.minPolarAngle=n,r.maxPolarAngle=n,r.enablePan=!1,r.enableZoom=!1,r.minDistance=i,r.maxDistance=i,r.autoRotate=!0,r.autoRotateSpeed=.15,r.target.set(0,0,0),r.update(),{camera:e,controls:r}}function Zb(t,e){t.aspect=window.innerWidth/window.innerHeight,t.updateProjectionMatrix(),e.setSize(window.innerWidth,window.innerHeight)}function Qb(t,e){!t||!t.uniforms||(t.uniforms.uPixelRatio.value=Math.min(e,2))}function Jb({loading:t,transitionPhase:e,viewMode:n,onViewModeChange:i,onSelectStar:r,onCameraReady:s,onRotationUpdate:a,slowRotation:o=!1,zoomToStarId:l,onZoomComplete:c,onGalaxyHidden:d,reverseWarping:f=!1,onReverseComplete:h,onWarpComplete:p}){const m=ee.useRef(null),y=ee.useRef(null),v=ee.useRef(o);v.current=o;const u=ee.useRef(null),g=ee.useRef(e),_=ee.useRef(t);_.current=t;const M=ee.useRef(null),R=ee.useRef(!1);return ee.useEffect(()=>{const w=g.current;g.current=e,w==="idle"&&e==="expanding"&&u.current&&(u.current.isPlayingExpand=!0,u.current.expandProgress=0,u.current.isPlayingEntry=!0,u.current.entryProgress=.002,u.current.targetGalaxyOpacity=1,u.current.targetBgStarOpacity=1,R.current=!1),w==="expanding"&&e==="complete"&&u.current&&(u.current.isFadingIn=!1)},[e]),ee.useEffect(()=>{const w=u.current;if(w!=null&&w.galaxy){if(l){w.camera.controls.enabled=!1,w.camera.controls.autoRotate=!1,w.isFadingToStar=!0,w.isFadingBack=!1,w.hiddenNotified=!1,w.targetScatter=1,w.currentScatter=0,y.current&&(y.current.style.opacity="0.2",y.current.style.transition="opacity 0.0s",requestAnimationFrame(()=>{y.current&&(y.current.style.transition="opacity 0.4s ease-out",y.current.style.opacity="0")})),setTimeout(()=>{u.current&&(u.current.targetGalaxyOpacity=0,u.current.targetBgStarOpacity=1)},800);return}w.isFadingToStar&&(w.isFadingToStar=!1,w.isFadingBack=!0,w.targetGalaxyOpacity=1,w.targetBgStarOpacity=1,w.targetScatter=0,w.camera.controls.enabled=!0,w.camera.controls.autoRotate=!0,w.camera.controls.minDistance=w.defaultMinDist,w.camera.controls.maxDistance=w.defaultMaxDist)}},[l]),ee.useEffect(()=>{if(!f)return;const w=u.current;w!=null&&w.galaxy&&(w.camera.controls.enabled=!1,w.camera.controls.autoRotate=!1,w.isFadingToStar=!1,w.isFadingBack=!1,w.targetGalaxyOpacity=1,w.targetBgStarOpacity=1,w.targetScatter=0,w.currentScatter=0,w.isReversingWarp=!0,w.reverseProgress=0,w.reverseStartEntry=w.entryProgress)},[f]),ee.useEffect(()=>{if(!m.current)return;const w=new Ef({antialias:!0,alpha:!0,powerPreference:"high-performance"});w.setPixelRatio(Math.min(window.devicePixelRatio,2)),w.setSize(window.innerWidth,window.innerHeight),w.setClearColor(525316,1),w.domElement.style.touchAction="none",m.current.appendChild(w.domElement);const b=new wf,T=Kb(w),E=Nb(b),x=new Eb;M.current=x;const S={renderer:w,scene:b,camera:T,galaxy:E,animationId:0,entryProgress:0,isPlayingEntry:!1,expandProgress:0,isPlayingExpand:!1,currentSpeedMultiplier:1,currentAutoRotateSpeed:.15,fadeInProgress:0,isFadingIn:!1,galaxyOpacity:1,targetGalaxyOpacity:1,bgStarOpacity:1,targetBgStarOpacity:1,isFadingToStar:!1,isFadingBack:!1,hiddenNotified:!1,currentScatter:0,targetScatter:0,isReversingWarp:!1,reverseProgress:0,reverseStartEntry:1,defaultMinDist:T.controls.minDistance,defaultMaxDist:T.controls.maxDistance};u.current=S;const O=T.camera.position.length();s&&s(T);const D=1.5,W=1.5;let U=0;const H=4,q=()=>{const k=requestAnimationFrame(q);S.animationId=k,U++;const X=Math.min(x.getDelta(),.1),Y=x.getElapsedTime(),ae=S.isFadingBack?1.6:.5;S.galaxyOpacity+=(S.targetGalaxyOpacity-S.galaxyOpacity)*Math.min(ae*X,1),S.bgStarOpacity+=(S.targetBgStarOpacity-S.bgStarOpacity)*Math.min(ae*X,1);const ge=S.isFadingBack?5:.7;if(S.currentScatter+=(S.targetScatter-S.currentScatter)*Math.min(ge*X,1),S.isFadingBack&&S.currentScatter<.06&&(S.currentScatter=0),S.galaxy&&Ib(S.galaxy.material,S.currentScatter),S.galaxy&&(jm(S.galaxy.material,S.galaxyOpacity),S.galaxy.backgroundStars.material.opacity=S.bgStarOpacity,S.galaxy.starCurtain.material.opacity=S.bgStarOpacity*.95),S.isFadingToStar&&!S.hiddenNotified&&S.currentScatter>.35&&(S.hiddenNotified=!0,d&&d()),S.isFadingBack&&S.galaxyOpacity>.95&&S.currentScatter<.05&&(S.isFadingBack=!1,S.currentSpeedMultiplier=1,S.currentAutoRotateSpeed=.15,S.camera.controls.enabled=!0,S.camera.controls.autoRotate=!0,S.camera.controls.minDistance=S.defaultMinDist,S.camera.controls.maxDistance=S.defaultMaxDist,c()),S.isReversingWarp&&S.reverseProgress<1){let ue=S.reverseProgress+X/D;ue>1&&(ue=1),S.reverseProgress=ue;const Ie=Math.pow(ue,3),Ke=1-Ie*.97,F=O*Ke,Oe=T.camera.position.clone().normalize().multiplyScalar(F);T.camera.position.copy(Oe),T.camera.lookAt(0,0,0),S.camera.controls.target.set(0,0,0);const Be=S.reverseStartEntry;if(S.entryProgress=Be*(1-ue),S.entryProgress<.002&&(S.entryProgress=.002),ms(E.material,Y,S.entryProgress),S.targetGalaxyOpacity=Ie<.5?1:1-(Ie-.5)*2,E.starCurtain){const Le=1+Ie*8;E.starCurtain.rotation.z+=Mt.ROTATION_SPEED*Le*.6,E.starCurtain.rotation.x+=Mt.ROTATION_SPEED*Le*.15,E.backgroundStars.rotation.z+=Mt.ROTATION_SPEED*Le*.4}ue>=.998&&(S.reverseProgress=1,S.entryProgress=.002,S.targetGalaxyOpacity=0,S.galaxyOpacity=0,S.galaxy&&jm(S.galaxy.material,0),ms(E.material,Y,.002),requestAnimationFrame(()=>{S.isReversingWarp=!1,S.camera.controls.enabled=!0,S.camera.controls.autoRotate=!0,h&&h()}))}const j=S.isFadingToStar||S.isFadingBack;if(!S.isReversingWarp&&S.isPlayingExpand&&S.expandProgress<1&&!j){S.camera.controls.minDistance=.1,S.camera.controls.maxDistance=100;let ue=S.expandProgress+X/D;ue>1&&(ue=1),S.expandProgress=ue;const Ke=.05+(1-Math.pow(1-ue,3))*.95,F=O*Ke,Oe=T.camera.position.clone().normalize().multiplyScalar(F);T.camera.position.copy(Oe),T.camera.lookAt(0,0,0),S.camera.controls.target.set(0,0,0),ue>=.998&&(S.expandProgress=1,S.isPlayingExpand=!1,S.camera.controls.minDistance=O,S.camera.controls.maxDistance=O,S.camera.controls.enabled=!0,S.camera.controls.autoRotate=!0)}if(!S.isReversingWarp){if(S.isPlayingEntry&&S.entryProgress<1){let ue=S.entryProgress+X/W;ue>1&&(ue=1),S.entryProgress=ue;const Ie=1-Math.pow(1-ue,3);ms(E.material,Y,.002+.998*Ie),ue>=.998&&(S.entryProgress=1,S.isPlayingEntry=!1)}!S.isPlayingExpand&&!S.isPlayingEntry&&!R.current&&S.expandProgress>0&&(R.current=!0,p&&p()),S.entryProgress>=.998?ms(E.material,Y,1):g.current==="expanding"&&S.entryProgress>.01?ms(E.material,Y,S.entryProgress):ms(E.material,Y,.002)}const Q=g.current==="expanding"||S.isPlayingEntry,J=S.isFadingToStar;S.isFadingBack&&!v.current&&(S.currentSpeedMultiplier=1,S.currentAutoRotateSpeed=.15);const ie=v.current||Q||J||S.isReversingWarp?.02:1,me=v.current||Q||J||S.isReversingWarp?.02:.15,de=S.currentSpeedMultiplier<.3?.08:.015,Te=S.currentAutoRotateSpeed<.05?.08:.015;if(S.currentSpeedMultiplier+=(ie-S.currentSpeedMultiplier)*de,S.currentAutoRotateSpeed+=(me-S.currentAutoRotateSpeed)*Te,E.starCurtain&&!S.isReversingWarp){const ue=S.isFadingToStar?.02:S.currentSpeedMultiplier;E.starCurtain.rotation.z+=Mt.ROTATION_SPEED*ue*.15,E.starCurtain.rotation.x+=Mt.ROTATION_SPEED*ue*.04,E.backgroundStars.rotation.z+=Mt.ROTATION_SPEED*ue*.08,E.backgroundStars.rotation.y+=Mt.ROTATION_SPEED*ue*.05}if(E.points&&(S.entryProgress>.05||S.isReversingWarp)&&!S.isFadingToStar&&(S.galaxyOpacity>.05||S.isReversingWarp)){const ue=S.isReversingWarp?1:S.currentSpeedMultiplier;E.points.rotation.z+=Mt.ROTATION_SPEED*ue}if(S.camera.controls.autoRotateSpeed=S.currentAutoRotateSpeed,S.camera.controls.update(),S.currentScatter>.06&&!j){const ue=S.currentScatter*(1-S.currentScatter)*.08,Ie=Y*60;T.camera.position.x+=Math.sin(Ie*1.7)*ue,T.camera.position.y+=Math.cos(Ie*1.3)*ue,T.camera.position.z+=Math.sin(Ie*2.1)*ue*.3}w.render(b,T.camera),a&&E.points&&U%H===0&&a(E.points.rotation.z)},N=()=>{Zb(T.camera,w),Qb(E.material,window.devicePixelRatio)};return window.addEventListener("resize",N),q(),()=>{cancelAnimationFrame(S.animationId),window.removeEventListener("resize",N),S.galaxy&&Ub(S.galaxy,S.scene),S.renderer.dispose(),S.renderer.domElement.remove(),u.current=null}},[]),L.jsxs(L.Fragment,{children:[L.jsx("div",{ref:m,className:"absolute inset-0 w-full h-full",style:{touchAction:"none"}}),L.jsx("div",{ref:y,className:"absolute inset-0 pointer-events-none",style:{background:"radial-gradient(ellipse at center, rgba(180,200,255,0.6) 0%, rgba(100,140,220,0.2) 40%, transparent 70%)",opacity:0,zIndex:5}})]})}function eT({transitionPhase:t,onEnterClick:e}){const[n,i]=ee.useState(!1),[r,s]=ee.useState(!1),[a,o]=ee.useState(!1);return ee.useEffect(()=>{const l=requestAnimationFrame(()=>s(!0)),c=setTimeout(()=>o(!0),900);return()=>{cancelAnimationFrame(l),clearTimeout(c)}},[]),ee.useEffect(()=>{t==="expanding"&&i(!0)},[t]),L.jsxs("div",{className:"absolute inset-0 z-50 flex flex-col items-center justify-center cursor-pointer select-none",style:{opacity:1,transition:"opacity 0.6s ease-out 0.1s",pointerEvents:t==="expanding"?"none":"auto"},onClick:()=>{n||e()},children:[L.jsxs("div",{className:"relative mb-12",style:{transform:r?"scale(1)":"scale(0)",opacity:r?1:0,transition:"transform 0.7s cubic-bezier(0.34,1.56,0.64,1), opacity 0.5s ease-out",willChange:"transform, opacity"},children:[L.jsx("div",{className:"absolute inset-0 rounded-full",style:{width:80,height:80,marginLeft:-36,marginTop:-36,background:"radial-gradient(circle, rgba(232,64,58,0.15) 0%, transparent 70%)",animation:a?n?"warpRing 0.8s ease-out forwards":"breathePulse 3s ease-in-out infinite":"none",opacity:a&&n?1:.3}}),L.jsx("div",{className:"absolute inset-0 rounded-full",style:{width:24,height:24,marginLeft:-8,marginTop:-8,background:"radial-gradient(circle, rgba(255,100,70,0.30) 0%, rgba(232,64,58,0.12) 70%)",animation:a?n?"warpGlow 0.8s ease-out forwards":"breatheGlow 2.5s ease-in-out infinite":"none"}}),L.jsx("div",{className:"rounded-full",style:{width:8,height:8,marginLeft:0,marginTop:0,background:"radial-gradient(circle, rgba(255,200,170,1) 0%, rgba(232,80,58,0.9) 50%, transparent 100%)",boxShadow:"0 0 12px 3px rgba(232,64,58,0.30), 0 0 25px 6px rgba(180,30,10,0.12)",animation:a?n?"coreWarp 0.8s ease-out forwards":"coreFlicker 4s ease-in-out infinite":"none"}})]}),n?null:L.jsxs("div",{className:"text-center",style:{opacity:r?1:0,transition:"opacity 0.5s ease-out 0.35s"},children:[L.jsx("p",{className:"font-orbitron text-sm tracking-[0.3em] uppercase mb-1",style:{color:"rgba(232,100,60,0.60)",animation:a?"textBreath 3s ease-in-out infinite":"none"},children:"MILKY WAY"}),L.jsx("p",{className:"font-noto text-[10px] tracking-wider mb-1",style:{color:"rgba(220,110,80,0.45)",animation:a?"textBreath 3s ease-in-out infinite":"none"},children:"银河系"}),L.jsx("p",{className:"font-rajdhani text-xs tracking-wider",style:{color:"rgba(200,90,50,0.35)",animation:a?"textBreath 3s ease-in-out infinite":"none"},children:"点击进入"})]}),L.jsx("style",{children:`
        @keyframes breathePulse {
          0%, 100% { transform: scale(0.85); opacity: 0.10; }
          50% { transform: scale(1.15); opacity: 0.28; }
        }
        @keyframes breatheGlow {
          0%, 100% { transform: scale(0.9); opacity: 0.22; }
          50% { transform: scale(1.1); opacity: 0.48; }
        }
        @keyframes coreFlicker {
          0%, 100% { opacity: 0.7; transform: scale(0.95); }
          30% { opacity: 1.0; transform: scale(1.02); }
          60% { opacity: 0.75; transform: scale(0.97); }
        }
        @keyframes textBreath {
          0%, 100% { opacity: 0.30; }
          50% { opacity: 0.60; }
        }
        @keyframes warpRing {
          0% { transform: scale(1); opacity: 0.30; }
          20% { transform: scale(1.3); opacity: 0.80; }
          100% { transform: scale(0); opacity: 0; }
        }
        @keyframes warpGlow {
          0% { transform: scale(1); opacity: 0.45; }
          15% { transform: scale(1.5); opacity: 1.0; }
          100% { transform: scale(0); opacity: 0; }
        }
        @keyframes coreWarp {
          0% { transform: scale(1); opacity: 0.8; }
          15% { transform: scale(1.8); opacity: 1.0; }
          100% { transform: scale(0); opacity: 0; }
        }
      `})]})}/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tT=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Gv=(...t)=>t.filter((e,n,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var nT={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iT=ee.forwardRef(({color:t="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:i,className:r="",children:s,iconNode:a,...o},l)=>ee.createElement("svg",{ref:l,...nT,width:e,height:e,stroke:t,strokeWidth:i?Number(n)*24/Number(e):n,className:Gv("lucide",r),...o},[...a.map(([c,d])=>ee.createElement(c,d)),...Array.isArray(s)?s:[s]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vr=(t,e)=>{const n=ee.forwardRef(({className:i,...r},s)=>ee.createElement(iT,{ref:s,iconNode:e,className:Gv(`lucide-${tT(t)}`,i),...r}));return n.displayName=`${t}`,n};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rT=vr("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qm=vr("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sT=vr("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $m=vr("Globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aT=vr("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oT=vr("Minimize2",[["polyline",{points:"4 14 10 14 10 20",key:"11kfnr"}],["polyline",{points:"20 10 14 10 14 4",key:"rlmsce"}],["line",{x1:"14",x2:"21",y1:"10",y2:"3",key:"o5lafz"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lT=vr("PanelRightClose",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M15 3v18",key:"14nvp0"}],["path",{d:"m8 9 3 3-3 3",key:"12hl5m"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cT=vr("PanelRightOpen",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M15 3v18",key:"14nvp0"}],["path",{d:"m10 15-3-3 3-3",key:"1pgupc"}]]),uT={starId:"solar",starName:"Solar System",starColor:"#FFD700",asteroidBelts:[{id:"main-belt",name:"Asteroid Belt",nameCN:"主小行星带",innerRadius:3.4,outerRadius:4.6,particleCount:3e3,color:"#A0B8CC",opacity:.6,description:"The Main Asteroid Belt is a vast ring of rocky debris and dwarf planets orbiting between Mars and Jupiter. With over 1 million known asteroids larger than 1 km, the total mass is only about 4% of the Moon. Ceres, the largest object, accounts for roughly one-third of the belt's entire mass.",descriptionCN:"主小行星带是位于火星与木星之间的巨大岩石碎屑环带，已知直径超过1公里的天体超过百万颗，但其总质量仅约为月球的4%。谷神星是其中最大的天体，占据了整个小行星带约三分之一的质量。"},{id:"kuiper-belt",name:"Kuiper Belt",nameCN:"柯伊伯带",innerRadius:8.8,outerRadius:13,particleCount:5e3,color:"#8C9FB0",opacity:.35,description:"The Kuiper Belt extends beyond Neptune, stretching from 30 to 50 AU from the Sun. It contains hundreds of thousands of icy bodies, including Pluto, Haumea, and Makemake. This region is the source of short-period comets and represents a primordial remnant of the Solar System's formation.",descriptionCN:"柯伊伯带位于海王星轨道外侧，延伸至距太阳30至50天文单位。这里栖息着数十万颗冰质天体，冥王星、妊神星、鸟神星均源于此。该区域是短周期彗星的发源地，代表了太阳系形成之初的原始遗迹。"}],planets:[{id:"mercury",name:"Mercury",nameCN:"水星",orbitRadius:1.5,orbitSpeed:4.15,size:.3,distanceAU:.39,distanceLY:6e-6,period:"88 天",periodEN:"88 days",temperature:"-180°C to 430°C",temperatureEN:"-292°F to 800°F",type:"岩石行星",typeEN:"Terrestrial",color:"#C0C0C0",moons:0,hasRings:!1},{id:"venus",name:"Venus",nameCN:"金星",orbitRadius:2.2,orbitSpeed:1.62,size:.6,distanceAU:.72,distanceLY:11e-6,period:"225 天",periodEN:"225 days",temperature:"462°C (平均)",temperatureEN:"462°C (avg)",type:"岩石行星",typeEN:"Terrestrial",color:"#E8CDA0",moons:0,hasRings:!1},{id:"earth",name:"Earth",nameCN:"地球",orbitRadius:3,orbitSpeed:1,size:.65,distanceAU:1,distanceLY:16e-6,period:"365 天",periodEN:"365 days",temperature:"15°C (平均)",temperatureEN:"15°C (avg)",type:"岩石行星",typeEN:"Terrestrial",color:"#4B9CD3",moons:1,hasRings:!1},{id:"mars",name:"Mars",nameCN:"火星",orbitRadius:3.8,orbitSpeed:.53,size:.4,distanceAU:1.52,distanceLY:24e-6,period:"687 天",periodEN:"687 days",temperature:"-65°C (平均)",temperatureEN:"-65°C (avg)",type:"岩石行星",typeEN:"Terrestrial",color:"#C1440E",moons:2,hasRings:!1},{id:"jupiter",name:"Jupiter",nameCN:"木星",orbitRadius:5.5,orbitSpeed:.084,size:2,distanceAU:5.2,distanceLY:82e-6,period:"11.86 年",periodEN:"11.86 yr",temperature:"-110°C",temperatureEN:"-110°C",type:"气态巨行星",typeEN:"Gas Giant",color:"#C4B18E",moons:95,hasRings:!0},{id:"saturn",name:"Saturn",nameCN:"土星",orbitRadius:7,orbitSpeed:.034,size:1.7,distanceAU:9.54,distanceLY:15e-5,period:"29.46 年",periodEN:"29.46 yr",temperature:"-140°C",temperatureEN:"-140°C",type:"气态巨行星",typeEN:"Gas Giant",color:"#F4D58D",moons:146,hasRings:!0},{id:"uranus",name:"Uranus",nameCN:"天王星",orbitRadius:8.5,orbitSpeed:.012,size:1.2,distanceAU:19.2,distanceLY:3e-4,period:"84 年",periodEN:"84 yr",temperature:"-195°C",temperatureEN:"-195°C",type:"冰巨行星",typeEN:"Ice Giant",color:"#7EC8E3",moons:27,hasRings:!0},{id:"neptune",name:"Neptune",nameCN:"海王星",orbitRadius:10,orbitSpeed:.006,size:1.15,distanceAU:30.05,distanceLY:48e-5,period:"164.8 年",periodEN:"164.8 yr",temperature:"-200°C",temperatureEN:"-200°C",type:"冰巨行星",typeEN:"Ice Giant",color:"#4169E1",moons:16,hasRings:!1}]},dT={starId:"alpha-centauri",starName:"Alpha Centauri",starColor:"#FFF8DC",planets:[{id:"proxima-b",name:"Proxima b",nameCN:"比邻星b",orbitRadius:2.5,orbitSpeed:2.5,size:.4,distanceAU:.05,distanceLY:8e-7,period:"11.2 天",periodEN:"11.2 days",temperature:"-39°C (估算)",temperatureEN:"-39°C (est.)",type:"类地行星",typeEN:"Earth-like",color:"#6BA368",moons:0,hasRings:!1},{id:"proxima-c",name:"Proxima c",nameCN:"比邻星c",orbitRadius:5,orbitSpeed:.5,size:.7,distanceAU:1.5,distanceLY:24e-6,period:"5.2 年",periodEN:"5.2 yr",temperature:"-234°C",temperatureEN:"-234°C",type:"超级地球",typeEN:"Super-Earth",color:"#8B9DC3",moons:0,hasRings:!1}]},hT={sirius:{starId:"sirius",starName:"Sirius",starColor:"#F0F8FF",planets:[]},vega:{starId:"vega",starName:"Vega",starColor:"#E6E6FA",planets:[]},betelgeuse:{starId:"betelgeuse",starName:"Betelgeuse",starColor:"#FF6347",planets:[]},rigel:{starId:"rigel",starName:"Rigel",starColor:"#87CEEB",planets:[]},polaris:{starId:"polaris",starName:"Polaris",starColor:"#FFFACD",planets:[]},capella:{starId:"capella",starName:"Capella",starColor:"#FFDAB9",planets:[]},alnitak:{starId:"alnitak",starName:"Alnitak",starColor:"#87CEEB",planets:[]},alnilam:{starId:"alnilam",starName:"Alnilam",starColor:"#B0E0FF",planets:[]},mintaka:{starId:"mintaka",starName:"Mintaka",starColor:"#ADD8E6",planets:[]},antares:{starId:"antares",starName:"Antares",starColor:"#FF4500",planets:[]},arcturus:{starId:"arcturus",starName:"Arcturus",starColor:"#FFA500",planets:[]},"stephenson-2-18":{starId:"stephenson-2-18",starName:"Stephenson 2-18",starColor:"#DC143C",planets:[]},"uy-scuti":{starId:"uy-scuti",starName:"UY Scuti",starColor:"#FF6347",planets:[]},"nml-cygni":{starId:"nml-cygni",starName:"NML Cygni",starColor:"#B22222",planets:[]},altair:{starId:"altair",starName:"Altair",starColor:"#F0F8FF",planets:[]}};function yh(t){return t==="solar"?uT:t==="alpha-centauri"?dT:hT[t]||null}const fT={"galactic-core":{title:"Galactic Core",titleCN:"银河系中心",content:`The Galactic Center is the rotational center of the Milky Way galaxy, located approximately 26,000 light-years from Earth in the direction of the constellation Sagittarius. At its heart lies Sagittarius A* (Sgr A*), a supermassive black hole with a mass equivalent to approximately 4.3 million Suns, confirmed by decades of observations tracking the orbits of stars around it.

Surrounding Sgr A* is an extremely dense region of stars, gas, and dust. The central parsec contains over a million stars — a density millions of times greater than in our solar neighborhood. Massive star clusters such as the Arches and Quintuplet clusters reside here, containing some of the most massive and luminous stars known.

The core is shrouded in visible light by dense dust lanes, but infrared and radio observations have revealed its dynamic nature. Powerful magnetic fields thread through the region, and occasional X-ray flares are detected, likely caused by material falling into the black hole. In 2022, the Event Horizon Telescope collaboration released the first image of Sgr A*, confirming its shadow against the glowing accretion disk.

The Galactic Center is one of the most extreme environments in the Milky Way — a natural laboratory for studying black hole physics, stellar dynamics, and the evolution of galactic nuclei.`,contentCN:`银河系中心是银河系的旋转中心，位于人马座方向，距地球约 26,000 光年。其核心是人马座 A*（Sgr A*），一个超大质量黑洞，质量约为太阳的 430 万倍，这一结论已被数十年对其周围恒星轨道运动的观测所证实。

人马座 A* 周围是极其密集的恒星、气体和尘埃区域。中心秒差距内包含超过一百万颗恒星，密度比太阳邻域高出数百万倍。拱门星团和五重星团等大质量星团坐落于此，其中包含已知质量最大、最明亮的恒星。

银核在可见光波段被浓密的尘埃带遮蔽，但红外和射电观测揭示了其动态本质。强大的磁场贯穿该区域，偶尔探测到的 X 射线耀斑很可能是物质落入黑洞所致。2022 年，事件视界望远镜（EHT）合作组发布了人马座 A* 的首张图像，确认了其在发光吸积盘背景下的阴影。

银河系中心是银河系中最极端的环境之一——是研究黑洞物理、恒星动力学和星系核演化的天然实验室。`,imageUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Milky_Way_IR_Spitzer.jpg/640px-Milky_Way_IR_Spitzer.jpg",fallbackUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/EHT_Saggitarius_A%2A_black_hole.tif/lossy-page1-640px-EHT_Saggitarius_A%2A_black_hole.tif.jpg",imageCaption:"Milky Way Galactic Center",imageCaptionCN:"银河系中心区域",quickFacts:[{label:"Distance",value:"26,000 light-years"},{label:"Central Object",value:"Sgr A* (SMBH)"},{label:"Black Hole Mass",value:"4.3 million M☉"},{label:"Star Density",value:">1 million stars/pc³"},{label:"Constellation",value:"Sagittarius"}],quickFactsCN:[{label:"距离",value:"26,000 光年"},{label:"中心天体",value:"人马座 A*（超大质量黑洞）"},{label:"黑洞质量",value:"430 万 M☉"},{label:"恒星密度",value:">100 万颗/秒差距³"},{label:"所在星座",value:"人马座"}]},solar:{title:"Our Solar System",titleCN:"我们的太阳系",content:`The Solar System formed approximately 4.6 billion years ago from the gravitational collapse of a giant molecular cloud. The vast majority of the system's mass is in the Sun, with most of the remaining mass contained in Jupiter. The four inner terrestrial planets — Mercury, Venus, Earth, and Mars — are primarily composed of rock and metal. The four outer giant planets are substantially more massive: Jupiter and Saturn are gas giants, while Uranus and Neptune are ice giants.

Earth is unique in the Solar System as the only known planet to harbor life. The system also contains the asteroid belt between Mars and Jupiter, the Kuiper Belt beyond Neptune, and the distant Oort Cloud, home to long-period comets. NASA's Voyager 1, launched in 1977, became the first human-made object to enter interstellar space in 2012.`,contentCN:`太阳系约在 46 亿年前由一个巨大分子云的重力坍缩形成。系统绝大部分质量集中在太阳中，其余质量大部分由木星占据。四颗内层类地行星——水星、金星、地球和火星——主要由岩石和金属构成。四颗外层巨行星则庞大得多：木星和土星是气态巨行星，天王星和海王星是冰巨行星。

地球在太阳系中独一无二，是唯一已知存在生命的行星。系统还包括火星与木星之间的小行星带、海王星之外的柯伊伯带，以及遥远的奥尔特云——长周期彗星的发源地。NASA 于 1977 年发射的旅行者 1 号于 2012 年成为首个进入星际空间的人造物体。`,imageUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA%27s_Solar_Dynamics_Observatory_-_20100819.jpg/640px-The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA%27s_Solar_Dynamics_Observatory_-_20100819.jpg",fallbackUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Planets2013.svg/640px-Planets2013.svg.png",imageCaption:"The Sun — NASA SDO (Solar Dynamics Observatory)",imageCaptionCN:"太阳 — NASA 太阳动力学天文台 (SDO) 拍摄",quickFacts:[{label:"Age",value:"4.6 billion years"},{label:"Stars",value:"1 (G-type)"},{label:"Planets",value:"8"},{label:"Distance to GC",value:"26,000 ly"},{label:"Orbital Period",value:"225-250 million years"}],quickFactsCN:[{label:"年龄",value:"46 亿年"},{label:"恒星",value:"1 颗（G型）"},{label:"行星",value:"8 颗"},{label:"距银心距离",value:"26,000 光年"},{label:"公转周期",value:"2.25-2.5 亿年"}]},"alpha-centauri":{title:"Alpha Centauri System",titleCN:"半人马座α星系",content:`Alpha Centauri is the closest star system to the Solar System at 4.37 light-years away. It is a triple star system consisting of Alpha Centauri A (Rigil Kentaurus), Alpha Centauri B (Toliman), and Proxima Centauri — a small, faint red dwarf. Proxima Centauri is actually the closest of the three, at 4.24 light-years, making it the nearest known star to the Sun.

In 2016, astronomers discovered Proxima b, an Earth-sized exoplanet orbiting within Proxima Centauri's habitable zone. This discovery sparked tremendous excitement in the search for extraterrestrial life. More recently, a second candidate planet, Proxima c, was identified — a super-Earth or mini-Neptune orbiting much farther out. The breakthrough Starshot initiative aims to send tiny light-sail spacecraft to the Alpha Centauri system within a generation.`,contentCN:`半人马座α是距离太阳系最近的恒星系统，仅 4.37 光年。这是一个由三颗恒星组成的三合星系统：半人马座αA（南门二）、半人马座αB 和比邻星——一颗小而暗淡的红矮星。比邻星实际上是三者中最近的一颗，距太阳仅 4.24 光年，是已知距太阳最近的恒星。

2016 年，天文学家发现了比邻星 b，一颗位于比邻星宜居带内的地球大小的系外行星。这一发现在地外生命探索领域引起了巨大轰动。最近，第二颗候选行星比邻星 c 被确认——一颗更远的超级地球或迷你海王星。突破摄星计划旨在在一代人的时间内向半人马座α系统发射微型光帆探测器。`,imageUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Alpha_Centauri_relative_sizes.svg/640px-Alpha_Centauri_relative_sizes.svg.png",fallbackUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Alpha_Centauri_AB_over_lunar_limb.jpg/640px-Alpha_Centauri_AB_over_lunar_limb.jpg",imageCaption:"Alpha Centauri — Bright Binary Stars",imageCaptionCN:"半人马座α——明亮双星系统",quickFacts:[{label:"Distance",value:"4.37 light-years"},{label:"Stars",value:"3 (triple system)"},{label:"Known Planets",value:"2+"},{label:"Habitable Zone",value:"Yes (Proxima b)"},{label:"Star Types",value:"G2V, K1V, M5.5Ve"}],quickFactsCN:[{label:"距离",value:"4.37 光年"},{label:"恒星",value:"3 颗（三合星）"},{label:"已知行星",value:"2+ 颗"},{label:"宜居带",value:"有（比邻星 b）"},{label:"光谱类型",value:"G2V, K1V, M5.5Ve"}]},polaris:{title:"Polaris — The North Star",titleCN:"北极星——永恒的导航者",content:`Polaris, also designated Alpha Ursae Minoris, is the current North Star — positioned nearly directly above Earth's north rotational axis. It is a multiple star system located approximately 433 light-years away in the constellation Ursa Minor (Little Dipper).

The primary component, Polaris Aa, is a yellow-white supergiant (F7Ib) with a mass of approximately 5.4 solar masses and a luminosity roughly 1,260 times that of the Sun. Its radius is about 37.5 solar radii, meaning if placed at the Sun's position, it would extend beyond Mercury's orbit. Polaris Aa is also a classical Cepheid variable — the nearest and brightest of its kind — pulsating with a period of about 3.97 days, causing its brightness to vary by approximately 0.03 magnitudes.

【Historical & Cultural Significance】
For millennia, Polaris has served as a crucial navigational beacon. Ancient Phoenicians used it for maritime navigation, and escaped slaves in the American South followed the 'Drinking Gourd' (Big Dipper) to find the North Star leading to freedom. In Chinese astronomy, Polaris is known as 勾陈一 (Gou Chen Yi) and was regarded as the celestial emperor's throne. The star's apparent fixed position made it a symbol of constancy and reliability across cultures.

【Coordinates】RA: 2h 31m 49s | Dec: +89° 15′ 51″ — less than 1° from the true celestial north pole. Due to Earth's axial precession (a 26,000-year cycle), Polaris will not always be the North Star. Around 13,000 years from now, the brilliant Vega will take its place.`,contentCN:`北极星（勾陈一），位于小熊座，距地球约 433 光年，是当前最接近北天极的亮星。它是一个多星系统，主要由北极星 Aa、Ab 和北极星 B 组成。

主星北极星 Aa 是一颗黄白色超巨星（光谱型 F7Ib），质量约为太阳的 5.4 倍，光度约为太阳的 1,260 倍，半径约 37.5 倍太阳半径。若将其置于太阳位置，它将延伸到水星轨道之外。北极星 Aa 同时也是已知最近、最亮的经典造父变星，脉动周期约 3.97 天，亮度变化约 0.03 星等。

【历史与文化意义】
数千年来，北极星一直是至关重要的导航标志。古代腓尼基人利用它进行海上航行；在美国南方，逃亡的奴隶追随"饮水葫芦"（北斗七星）寻找北极星以获得自由。在中国古代天文学中，北极星被视为天帝的居所——紫微垣的中心，象征着至高无上的天极，故有"天上紫微宫，人间帝王家"之说。

【坐标】赤经：2h 31m 49s | 赤纬：+89° 15′ 51″——距真北天极不足 1°。由于地球自转轴的进动（周期约 26,000 年），北极星并非永远是北极星。约 13,000 年后，明亮的织女星将取而代之成为新的北极星。`,imageUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Polaris_and_Companions.jpg/640px-Polaris_and_Companions.jpg",fallbackUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Ursa_Minor_constellation_map.svg/640px-Ursa_Minor_constellation_map.svg.png",imageCaption:"Polaris — The North Star in Ursa Minor",imageCaptionCN:"北极星——小熊座中的指路明灯",quickFacts:[{label:"Distance",value:"433 light-years"},{label:"Mass",value:"5.4 M☉ (Aa)"},{label:"Luminosity",value:"1,260 L☉"},{label:"Radius",value:"37.5 R☉"},{label:"Variable Type",value:"Classical Cepheid"},{label:"Spectral Type",value:"F7Ib"}],quickFactsCN:[{label:"距离",value:"433 光年"},{label:"质量",value:"5.4 M☉ (Aa)"},{label:"光度",value:"1,260 L☉"},{label:"半径",value:"37.5 R☉"},{label:"变星类型",value:"经典造父变星"},{label:"光谱类型",value:"F7Ib"}]},vega:{title:"Vega — Jewel of the Summer Sky",titleCN:"织女星——夏日天穹的明珠",content:`Vega (Alpha Lyrae) is the brightest star in the constellation Lyra and the fifth-brightest star in the night sky. Located just 25 light-years from Earth, it is one of the most thoroughly studied stars in astronomy. Vega is a bluish-white main-sequence star (A0Va) with a mass approximately 2.1 times that of the Sun and a luminosity about 40 times greater. Its radius is roughly 2.3 solar radii, and its surface temperature is about 9,600 K — significantly hotter than the Sun's 5,778 K.

Vega holds a special place in astronomical history: in 1850, it became the first star other than the Sun to be photographed, and in 1872, the first to have its spectrum recorded. In 1983, the IRAS satellite discovered an infrared excess around Vega, revealing a dusty debris disk — the first evidence of a circumstellar disk around another star, suggesting a planetary system may be forming or already exists.

【The Legend of the Weaver Girl and the Cowherd】
In Chinese mythology, Vega represents 织女 (Zhīnǚ), the Weaver Girl — a celestial fairy who fell in love with 牛郎 (Niúláng), a mortal cowherd represented by the star Altair. Separated by the Queen Mother of the West, they were placed on opposite sides of the Silver River (the Milky Way). Once a year, on the seventh day of the seventh lunar month (七夕 Qixi Festival), magpies form a bridge across the Milky Way allowing the lovers to reunite. This romantic tale has been celebrated for over 2,600 years and is one of China's most beloved folk stories.

【Coordinates】RA: 18h 36m 56s | Dec: +38° 47′ 01″. Vega, together with Deneb and Altair, forms the prominent Summer Triangle asterism visible in the northern summer sky.`,contentCN:`织女星（天琴座α）是天琴座中最亮的恒星，也是夜空中第五亮的恒星。距地球仅 25 光年，是天文学中被研究得最透彻的恒星之一。织女星是一颗蓝白色主序星（光谱型 A0Va），质量约为太阳的 2.1 倍，光度约为太阳的 40 倍，半径约 2.3 倍太阳半径。其表面温度约 9,600 K，远高于太阳的 5,778 K。

织女星在天文史上有特殊地位：1850 年，它成为太阳之外第一颗被拍摄的恒星；1872 年，又成为第一颗被记录光谱的恒星。1983 年，IRAS 红外天文卫星探测到织女星周围存在红外超量辐射，揭示了其尘埃碎片盘——这是人类首次在其他恒星周围发现星周盘的证据，暗示可能存在正在形成的行星系统。

【牛郎织女的传说】
在中国神话中，织女星代表织女——一位天上的仙女，她爱上了由牛郎星（Altair，河鼓二）代表的凡人牛郎。两人被西王母分隔在银河两岸，每年农历七月初七（七夕），喜鹊搭成鹊桥，让这对恋人得以重逢。这个浪漫的传说已流传超过 2,600 年，是中国最受喜爱的民间故事之一。

【坐标】赤经：18h 36m 56s | 赤纬：+38° 47′ 01″。织女星与天津四（天鹅座α）和牛郎星（天鹰座α）共同构成了北半球夏季天空中最显著的"夏季大三角"。`,imageUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Vega_Spitzer.jpg/640px-Vega_Spitzer.jpg",fallbackUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Lyra_constellation_map.svg/640px-Lyra_constellation_map.svg.png",imageCaption:"Vega — Blue-White Star in Lyra",imageCaptionCN:"织女星——天琴座中的蓝白明星",quickFacts:[{label:"Distance",value:"25 light-years"},{label:"Mass",value:"2.1 M☉"},{label:"Luminosity",value:"40 L☉"},{label:"Radius",value:"2.3 R☉"},{label:"Temperature",value:"9,600 K"},{label:"Spectral Type",value:"A0Va"}],quickFactsCN:[{label:"距离",value:"25 光年"},{label:"质量",value:"2.1 M☉"},{label:"光度",value:"40 L☉"},{label:"半径",value:"2.3 R☉"},{label:"温度",value:"9,600 K"},{label:"光谱类型",value:"A0Va"}]},rigel:{title:"Rigel — The Blue Supergiant of Orion",titleCN:"参宿七——猎户座的蓝超巨星",content:`Rigel (Beta Orionis) is the brightest star in the constellation Orion and the seventh-brightest star in the night sky. Despite its Bayer designation 'Beta', it is almost always brighter than Betelgeuse (Alpha Orionis). Located approximately 860 light-years from Earth, Rigel is a blue-white supergiant (B8Ia) of extraordinary proportions.

With a mass of approximately 21 solar masses, Rigel shines with a staggering luminosity about 120,000 times that of the Sun, making it one of the most intrinsically luminous stars visible to the naked eye. If placed at the distance of Sirius (8.6 light-years), Rigel would appear as bright as a quarter of the full Moon. Its radius is roughly 79 times that of the Sun, and its surface temperature reaches about 12,100 K. Rigel is also a variable star with small irregular brightness fluctuations.

Rigel is actually a multiple star system. The primary component (Rigel A) is the blue supergiant, accompanied by Rigel B and Rigel C — a close binary pair of B-type main-sequence stars. There may also be a fourth component. The system is surrounded by a faint reflection nebula (IC 2118, the 'Witch Head Nebula') illuminated by Rigel's intense blue light.

【Mythological Context】
In the Orion constellation, Rigel marks the hunter's left foot (or knee in some depictions). The Arabic name 'Rijl Jauzah al Yusrā' means 'the left foot of the central one.' In Chinese astronomy, Rigel is 参宿七 (Shēnxiù Qī) — the seventh star of the Three Stars asterism (参宿), representing one of the 28 Chinese lunar mansions. Ancient Chinese considered the Three Stars (Orion's Belt) as a celestial marker of seasonal change.

【Coordinates】RA: 5h 14m 32s | Dec: −8° 12′ 06″. Rigel is expected to end its life in a spectacular supernova explosion within the next few million years, likely leaving behind a neutron star or black hole.`,contentCN:`参宿七（猎户座β）是猎户座中最亮的恒星，也是夜空中第七亮的恒星。尽管其拜耳编号为"β"，但它几乎总是比参宿四（猎户座α）更亮。参宿七距地球约 860 光年，是一颗极其壮观的蓝白色超巨星（光谱型 B8Ia）。

参宿七质量约为太阳的 21 倍，光度惊人地达到太阳的约 120,000 倍，是肉眼可见的最亮恒星之一。若将参宿七放在天狼星的距离（8.6 光年），它将亮如四分之一的满月。其半径约 79 倍太阳半径，表面温度约 12,100 K。参宿七也是一颗变星，存在不规则的小幅度亮度波动。

参宿七实际上是一个多星系统。主星（参宿七 A）是蓝超巨星，伴星参宿七 B 和参宿七 C 是一对 B 型主序星组成的密近双星系统，可能还存在第四颗伴星。该系统周围被一片暗淡的反射星云（IC 2118，俗称"女巫头星云"）所环绕，由参宿七强烈的蓝光照亮。

【文化意涵】
在猎户座中，参宿七代表猎人的左脚。其阿拉伯语名称"Rijl Jauzah al Yusrā"意为"中央者的左脚"。在中国天文学中，参宿七属于二十八宿中的参宿，与参宿四、参宿五共同构成"参"字的三星主体。古人观参宿以定时节，《诗经》中"绸缪束薪，三星在天"即指参宿三星。

【坐标】赤经：5h 14m 32s | 赤纬：−8° 12′ 06″。参宿七预计在未来几百万年内将以一场壮观的超新星爆发终结生命，很可能留下一颗中子星或黑洞。`,imageUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Rigel_blue_supergiant.jpg/640px-Rigel_blue_supergiant.jpg",fallbackUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Orion_constellation_map.svg/640px-Orion_constellation_map.svg.png",imageCaption:"Rigel — Blue Supergiant in Orion",imageCaptionCN:"参宿七——猎户座中的蓝超巨星",quickFacts:[{label:"Distance",value:"860 light-years"},{label:"Mass",value:"21 M☉"},{label:"Luminosity",value:"120,000 L☉"},{label:"Radius",value:"79 R☉"},{label:"Temperature",value:"12,100 K"},{label:"Spectral Type",value:"B8Ia"}],quickFactsCN:[{label:"距离",value:"860 光年"},{label:"质量",value:"21 M☉"},{label:"光度",value:"120,000 L☉"},{label:"半径",value:"79 R☉"},{label:"温度",value:"12,100 K"},{label:"光谱类型",value:"B8Ia"}]},capella:{title:"Capella — The Goat Star",titleCN:"五车二——御夫座的金色双星",content:`Capella (Alpha Aurigae) is the brightest star in the constellation Auriga (the Charioteer) and the sixth-brightest star in the night sky. Located just 43 light-years from Earth, it is actually a remarkable quadruple star system. The two primary components — Capella Aa and Capella Ab — are both yellow giant stars (G-type) in a tight binary orbit, each more than 10 times the diameter of the Sun.

Capella Aa has a mass of approximately 2.7 solar masses with a luminosity about 79 times that of the Sun, while Capella Ab has about 2.5 solar masses and 73 solar luminosities. Their radii are approximately 12 and 9 solar radii respectively. The pair orbits each other at a distance of only about 0.73 AU — closer than Venus is to the Sun — with a period of 104 days. These two giants are in a transitional evolutionary phase, having exhausted their core hydrogen and now burning helium into carbon and oxygen.

About 11,000 AU away orbits a second binary pair — Capella H and Capella L — two faint red dwarf stars (M-type) that complete an orbit around the main pair over millions of years. This hierarchical quadruple arrangement makes Capella one of the most architecturally fascinating stellar systems.

【Mythological & Cultural Significance】
Capella's name derives from the Latin 'capra,' meaning 'she-goat.' In Greek mythology, Auriga represents the charioteer Erichthonius, and Capella marks the goat Amalthea, who nursed the infant Zeus. In Chinese astronomy, Capella is known as 五车二 (Wŭ Chē Èr) — the second star of the Five Chariots asterism, part of the larger 毕宿 (Net) lunar mansion. Ancient Chinese astrologers associated it with military chariots and imperial power. In Hindu astronomy, Capella was identified as Brahmahridaya — the heart of Brahma.

【Coordinates】RA: 5h 16m 41s | Dec: +45° 59′ 53″. Due to its high northern declination, Capella is circumpolar for observers north of 44°N latitude, meaning it never sets below the horizon throughout the year.`,contentCN:`五车二（御夫座α）是御夫座中最亮的恒星，也是夜空中第六亮的恒星。距地球仅 43 光年，它实际上是一个非凡的四星系统。两颗主星——五车二 Aa 和五车二 Ab——均为黄色巨星（G 型），处于紧密的双星轨道中，直径均超过太阳的 10 倍。

五车二 Aa 质量约为太阳的 2.7 倍，光度约为太阳的 79 倍；五车二 Ab 质量约 2.5 倍太阳质量，光度约 73 倍太阳光度。它们的半径分别约为太阳的 12 倍和 9 倍。这对巨星以仅约 0.73 天文单位（比金星到太阳的距离还近）的距离相互绕转，周期仅 104 天。这两颗巨星正处于演化的过渡阶段——核心氢已耗尽，目前正在通过氦聚变为碳和氧来产生能量。

在约 11,000 天文单位外，还有第二对双星——五车二 H 和五车二 L——两颗暗淡的红矮星（M 型），绕主星对的公转周期长达数百万年。这种分层的四星结构使五车二成为宇宙中最迷人的多星系统之一。

【神话与文化意义】
"Capella"的名称源自拉丁语"山羊"。在希腊神话中，御夫座代表战车手厄里克托尼俄斯，而五车二则代表哺乳婴儿宙斯的母山羊阿玛尔忒亚。在中国天文学中，五车二属二十八宿中的毕宿，是"五车"星官的第二星，与古代战车和军力相关。《史记·天官书》有云："五车三星，一曰天库"。在印度天文学中，五车二被称为 Brahmahridaya——梵天之心。

【坐标】赤经：5h 16m 41s | 赤纬：+45° 59′ 53″。由于北赤纬极高，在北纬 44° 以北地区，五车二全年不落，是名副其实的"拱极星"。`,imageUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Capella.png/640px-Capella.png",fallbackUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Auriga_constellation_map.svg/640px-Auriga_constellation_map.svg.png",imageCaption:"Capella — Golden Binary System in Auriga",imageCaptionCN:"五车二——御夫座中的金色双星系统",quickFacts:[{label:"Distance",value:"43 light-years"},{label:"Mass (Aa+Ab)",value:"2.7 + 2.5 M☉"},{label:"Luminosity",value:"79 + 73 L☉"},{label:"Radius",value:"12 + 9 R☉"},{label:"Orbital Period",value:"104 days"},{label:"Spectral Type",value:"G3III + G0III"}],quickFactsCN:[{label:"距离",value:"43 光年"},{label:"质量 (Aa+Ab)",value:"2.7 + 2.5 M☉"},{label:"光度",value:"79 + 73 L☉"},{label:"半径",value:"12 + 9 R☉"},{label:"轨道周期",value:"104 天"},{label:"光谱类型",value:"G3III + G0III"}]},alnitak:{title:"Alnitak — Guardian of the Flame Nebula",titleCN:"参宿一——火焰星云的守护者",content:`Alnitak (ζ Orionis) is the easternmost and faintest of the three stars forming Orion's Belt. Despite being the 'faintest' belt star, Alnitak is still a brilliant blue supergiant of spectral type O9.7Ib, approximately 1,260 light-years away. It is actually a triple star system: the primary (Alnitak Aa) is the O-type supergiant, with a close B-type companion (Alnitak Ab) completing an orbit every 2,687 days, plus a more distant B-type star (Alnitak B).

Alnitak Aa is a truly impressive star — with a mass around 33 solar masses, it shines with a luminosity over 250,000 times that of the Sun. Its surface temperature reaches approximately 29,500 K, bathing surrounding nebulae in intense ultraviolet radiation. The star is expected to end its life as a spectacular supernova within a few million years.

【Surrounding Nebulosity】
Alnitak is intimately associated with two of the most photographed nebulae in the night sky. Immediately adjacent lies the Flame Nebula (NGC 2024), a glowing cloud of hydrogen gas ionized by Alnitak's intense radiation. Just to the south, the iconic Horsehead Nebula (Barnard 33) — a dark molecular cloud silhouetted against the bright emission nebula IC 434 — is also illuminated by this powerful star.

【Cultural Context】
In Chinese astronomy, Alnitak is 参宿一 (Shēnxiù Yī) — the first star of the 参宿 (Three Stars) lunar mansion. Together with Alnilam and Mintaka, it forms the celestial 'Three Stars' mentioned in the ancient poem 'Shi Jing': 'Tightly bound are the firewood bundles, the Three Stars are in the sky.' These three belt stars have been used as seasonal markers by cultures worldwide, from ancient Egyptians aligning pyramids to Aboriginal Australian dreamtime stories.`,contentCN:`参宿一（猎户座ζ）是猎户座腰带三星中最东侧、最暗的一颗。虽为"最暗"的腰带星，参宿一仍是一颗光谱型为 O9.7Ib 的明亮蓝超巨星，距地球约 1,260 光年。它实际上是一个三星系统：主星参宿一 Aa 是 O 型超巨星，有一颗 B 型近距伴星参宿一 Ab（轨道周期约 2,687 天），外加更远的 B 型恒星参宿一 B。

参宿一 Aa 是一颗令人印象深刻的恒星——质量约 33 倍太阳质量，光度超过太阳的 25 万倍，表面温度高达约 29,500 K，以强烈的紫外线辐射沐浴着周围的星云。这颗恒星预计在未来数百万年内以壮观超新星爆发终结。

【周围星云】
参宿一与夜空中拍摄最多的两个星云密切相关。紧邻其旁的是火焰星云（NGC 2024），一片被参宿一强烈辐射电离的发光氢气云。其南侧则是著名的马头星云（Barnard 33）——一团在明亮发射星云 IC 434 映衬下的暗分子云，同样被这颗强大的恒星照亮。

【文化意涵】
在中国天文学中，参宿一是二十八宿中参宿的第一星。与参宿二、参宿三共同构成《诗经》中"绸缪束薪，三星在天"所指的"三星"。这三颗腰带星被世界各地文化用作季节标志——从古埃及金字塔的排列到澳大利亚原住民的梦幻时代故事。`,imageUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Orion_Belt_2009-01-29.jpg/640px-Orion_Belt_2009-01-29.jpg",fallbackUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Orion_Head_to_Toe.jpg/640px-Orion_Head_to_Toe.jpg",imageCaption:"Alnitak — Blue Supergiant in Orion's Belt",imageCaptionCN:"参宿一——猎户座腰带中的蓝超巨星",quickFacts:[{label:"Distance",value:"1,260 light-years"},{label:"Mass",value:"33 M☉"},{label:"Luminosity",value:"250,000 L☉"},{label:"Temperature",value:"29,500 K"},{label:"Spectral Type",value:"O9.7Ib"},{label:"System",value:"Triple Star"}],quickFactsCN:[{label:"距离",value:"1,260 光年"},{label:"质量",value:"33 M☉"},{label:"光度",value:"250,000 L☉"},{label:"温度",value:"29,500 K"},{label:"光谱类型",value:"O9.7Ib"},{label:"系统",value:"三合星"}]},alnilam:{title:"Alnilam — The Brilliant Center of Orion's Belt",titleCN:"参宿二——猎户腰带正中的璀璨明珠",content:`Alnilam (ε Orionis) is the central and brightest star of Orion's Belt. This blue supergiant of spectral type B0Ia is located approximately 2,000 light-years from Earth. Despite being the most distant of the three belt stars, Alnilam is the brightest — a testament to its staggering luminosity, which is estimated at over 537,000 times that of the Sun.

With a mass of approximately 40 solar masses, Alnilam is among the most massive stars visible to the naked eye. Its radius is about 32 times that of the Sun, and its surface temperature blazes at around 27,500 K. The star emits a powerful stellar wind — losing mass at a rate roughly 20 million times that of the Sun, with wind velocities reaching 2,000 km/s. This stellar wind has blown a vast bubble in the surrounding interstellar medium, and Alnilam is surrounded by the diffuse reflection nebula NGC 1990.

【Evolution and Fate】
Alnilam is only about 5.7 million years old — an infant in cosmic terms. Blue supergiants of this mass live fast and die young. Within the next million years, Alnilam will likely evolve into a red supergiant before ending its life in a core-collapse supernova, leaving behind a neutron star or black hole. Its current blue supergiant phase may be a transitional stage as it evolves from the main sequence.

【Observational Significance】
Alnilam's spectrum has been used as a standard for classifying other B-type supergiants. Its brightness makes it an important calibrator for astrophysical instruments. The star's intense radiation ionizes surrounding interstellar material, making it a key object for studying the interaction between massive stars and their environments. Alnilam is also slightly variable in brightness, exhibiting micro-variability typical of luminous blue supergiants.`,contentCN:`参宿二（猎户座ε）是猎户座腰带正中最亮的一颗恒星。这颗光谱型为 B0Ia 的蓝超巨星距地球约 2,000 光年。虽然它是腰带三星中最远的一颗，参宿二却是最亮的——这充分证明了其惊人的光度，估计超过太阳的 537,000 倍。

质量约 40 倍太阳质量，参宿二是肉眼可见的最大质量恒星之一。其半径约为太阳的 32 倍，表面温度约 27,500 K。该恒星发出强大的星风——物质损失率约为太阳的 2,000 万倍，风速高达每秒 2,000 公里。这股星风在周围星际介质中吹出了一个巨大的气泡，参宿二被弥漫的反射星云 NGC 1990 所环绕。

【演化与命运】
参宿二的年龄仅约 570 万年——以宇宙尺度而言尚在"婴儿期"。如此大质量的蓝超巨星生得快、死得早。在未来百万年内，参宿二很可能演化为红超巨星，最终以核心坍缩型超新星终结生命，留下一颗中子星或黑洞。其当前的蓝超巨星阶段可能是离开主序后的过渡时期。

【观测意义】
参宿二的光谱已被用作其他 B 型超巨星分类的标准。其亮度使其成为天文物理仪器的重要校准源。该恒星的强烈辐射电离着周围星际物质，使其成为研究大质量恒星与其环境相互作用的关键目标。参宿二的亮度还有轻微变化，表现出亮蓝超巨星典型的微变特征。`,imageUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Orion_Belt_%281%29.jpg/640px-Orion_Belt_%281%29.jpg",fallbackUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Orion_Head_to_Toe.jpg/640px-Orion_Head_to_Toe.jpg",imageCaption:"Alnilam — Central Blue Supergiant in Orion's Belt",imageCaptionCN:"参宿二——猎户腰带中央最亮的蓝超巨星",quickFacts:[{label:"Distance",value:"2,000 light-years"},{label:"Mass",value:"40 M☉"},{label:"Luminosity",value:"537,000 L☉"},{label:"Temperature",value:"27,500 K"},{label:"Spectral Type",value:"B0Ia"},{label:"Age",value:"5.7 million years"}],quickFactsCN:[{label:"距离",value:"2,000 光年"},{label:"质量",value:"40 M☉"},{label:"光度",value:"537,000 L☉"},{label:"温度",value:"27,500 K"},{label:"光谱类型",value:"B0Ia"},{label:"年龄",value:"570 万年"}]},mintaka:{title:"Mintaka — The Western Star of Orion's Belt",titleCN:"参宿三——猎户腰带西端的双星",content:`Mintaka (δ Orionis) is the westernmost star of Orion's Belt and the only belt star not classified as a single supergiant — it is instead a remarkable multiple star system. Located approximately 1,200 light-years away, Mintaka consists of at least five stellar components arranged in a hierarchical system.

The primary pair, Mintaka Aa and Ab, consists of an O-type bright giant (spectral type O9.5II) and a B-type star (B0.5III) in a tight 5.73-day orbit. This close binary spins so rapidly that the primary star has been significantly flattened. A more distant B-type companion (Mintaka B) orbits at roughly 0.26 arcseconds, visible in amateur telescopes as a 14th-magnitude point of light. Even further out lies a faint companion (Mintaka C) of 6.5 magnitude, easily resolved with binoculars.

【Unique Eclipse】
Mintaka A's close binary nature makes it an eclipsing binary — the two stars periodically pass in front of each other from our line of sight, causing a slight but measurable dip in the system's total brightness. This occurs with a precise 5.732-day periodicity, making Mintaka a valuable calibrator for stellar evolution models.

【Astrophysical Significance】
Mintaka's position almost exactly on the celestial equator (declination −0° 17′ 57″) makes it a historically important navigational star. Ancient astronomers used it to mark the celestial equator, and it has been employed for centuries in celestial navigation. The system's complex dynamics provide a natural laboratory for studying the evolution of massive multiple star systems and the effects of tidal interactions between closely orbiting massive stars.`,contentCN:`参宿三（猎户座δ）是猎户座腰带最西侧的恒星，也是唯一不归类为单颗超巨星的腰带星——它是一个非凡的多星系统。距地球约 1,200 光年，参宿三至少包含五个恒星组分，排列成层级多星系统。

主星对参宿三 Aa 和 Ab 由一颗 O 型亮巨星（光谱型 O9.5II）和一颗 B 型恒星（B0.5III）组成，以仅 5.73 天的周期紧密绕转。这对比邻双星旋转极快，主星已显著变扁。更远处有一颗 B 型伴星（参宿三 B）在约 0.26 角秒的距离绕转，业余望远镜中呈现为 14 等小光点。更外围还有一颗 6.5 等的暗淡伴星（参宿三 C），双筒望远镜即可轻易分辨。

【独特的交食现象】
参宿三 A 的密近双星特性使其成为一颗食双星——两颗恒星周期性地从我们视线方向上互相遮拦，导致系统总亮度出现微小但可测量的下降。这一现象以精确的 5.732 天周期重复，使参宿三成为恒星演化模型的宝贵校准源。

【天体物理意义】
参宿三几乎精确位于天赤道上（赤纬 −0° 17′ 57″），使其成为历史上重要的导航星。古代天文学家曾用其标记天赤道，数百年来被广泛应用于天文导航。该系统的复杂动力学为研究大质量多星系统演化以及密近大质量恒星间潮汐相互作用提供了天然实验室。`,imageUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Mintaka_Star.jpg/640px-Mintaka_Star.jpg",fallbackUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Orion_constellation_map.svg/640px-Orion_constellation_map.svg.png",imageCaption:"Mintaka — Eclipsing Binary on the Celestial Equator",imageCaptionCN:"参宿三——天赤道上的食双星",quickFacts:[{label:"Distance",value:"1,200 light-years"},{label:"Mass (Aa+Ab)",value:"24 + 8 M☉"},{label:"Orbital Period",value:"5.73 days"},{label:"Spectral Type",value:"O9.5II + B0.5III"},{label:"Declination",value:"−0° 17′ 57″"},{label:"System",value:"Multiple (5+ stars)"}],quickFactsCN:[{label:"距离",value:"1,200 光年"},{label:"质量 (Aa+Ab)",value:"24 + 8 M☉"},{label:"轨道周期",value:"5.73 天"},{label:"光谱类型",value:"O9.5II + B0.5III"},{label:"赤纬",value:"−0° 17′ 57″"},{label:"系统",value:"多星（5+ 颗）"}]},antares:{title:"Antares — The Heart of the Scorpion",titleCN:"心宿二——天蝎之心，火星的对手",content:`Antares (α Scorpii) is the brightest star in the constellation Scorpius and the fifteenth-brightest star in the night sky. Its name derives from the Greek 'Anti-Ares' meaning 'rival of Mars,' given its striking reddish hue that closely resembles the Red Planet. Located about 550 light-years away, Antares is a red supergiant of spectral type M1.5Iab-Ib, in the late stages of stellar evolution.

Antares is a truly colossal star. Its radius is approximately 680 times that of the Sun — if placed at the center of our solar system, its surface would extend beyond the orbit of Mars. Despite its enormous volume, its mass is 'only' about 12-15 solar masses, meaning its average density is incredibly low — the outer layers are essentially a vacuum by terrestrial standards. Its surface temperature is a relatively cool 3,600 K, giving it its characteristic orange-red glow, yet its total luminosity exceeds 75,000 times that of the Sun.

【Binary Companion】
Antares has a hot blue-white companion star, Antares B (spectral type B2.5V), orbiting at a separation of about 529 AU. Antares B shines at magnitude 5.5 — visible in small telescopes — and appears green in contrast to the bright red primary, creating one of the most beautiful color contrasts in the night sky. The companion orbits with a period of about 2,500 years.

【Chinese Astronomy — 心宿二】
In Chinese astronomy, Antares is 心宿二 (Xīnxiù Èr) — the second star of the Heart mansion (心宿), one of the 28 lunar mansions. It was also known as 大火 (Dà Huǒ), meaning 'Great Fire,' and was one of the most important seasonal marker stars. Ancient Chinese astrologers associated it with the emperor's right minister, and its heliacal rising marked the beginning of the agricultural season. The phrase '七月流火' (In July the Fire Star declines) in the Book of Songs refers to Antares moving westward after sunset, signaling the arrival of autumn.

【Future Supernova】
Antares is expected to explode as a core-collapse supernova within the next million years. The explosion will be visible in daylight from Earth and will briefly outshine the entire Milky Way galaxy. The remnant will likely be a neutron star, given its mass range.`,contentCN:`心宿二（天蝎座α）是天蝎座中最亮的恒星，也是夜空中第十五亮的恒星。其名源自希腊语"Anti-Ares"，意为"火星的对手"，因其醒目的红色与火星极为相似。心宿二距地球约 550 光年，是一颗光谱型 M1.5Iab-Ib 的红超巨星，处于恒星演化的晚期阶段。

心宿二是一颗真正巨大的恒星。其半径约为太阳的 680 倍——若置于太阳系中心，其表面将延伸至火星轨道之外。尽管体积惊人，其质量"仅"约 12-15 倍太阳质量，意味着平均密度极低——外层按地球标准基本上是真空。其表面温度相对较"凉"，约 3,600 K，赋予其特有的橙红色光芒，然而其总光度超过太阳 75,000 倍。

【双星伴星】
心宿二有一颗炽热的蓝白色伴星心宿二 B（光谱型 B2.5V），在约 529 天文单位的距离绕转。心宿二 B 亮度为 5.5 等——小型望远镜即可见——在明亮红色的主星旁呈现绿色，形成夜空中最美丽的色彩对比之一。伴星轨道周期约 2,500 年。

【中国天文学——心宿二】
在中国天文学中，心宿二是二十八宿中心宿的第二星，又称"大火"，是最重要的季节标志星之一。古代星占家将其与天子右相相联系，其晨出东方标志着农耕季节的开始。《诗经》中"七月流火"即指心宿二日落后西移，宣告秋天来临。

【未来的超新星】
心宿二预计在未来百万年内以核心坍缩超新星的形式爆发。爆炸将在白昼可见，亮度短暂超过整个银河系。考虑到其质量范围，遗骸很可能是一颗中子星。`,imageUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Antares_and_its_surroundings.jpg/640px-Antares_and_its_surroundings.jpg",fallbackUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Scorpius_constellation_map.svg/640px-Scorpius_constellation_map.svg.png",imageCaption:"Antares — The Red Supergiant in Scorpius",imageCaptionCN:"心宿二——天蝎座中的红超巨星",quickFacts:[{label:"Distance",value:"550 light-years"},{label:"Mass",value:"12-15 M☉"},{label:"Radius",value:"680 R☉"},{label:"Luminosity",value:"75,000 L☉"},{label:"Temperature",value:"3,600 K"},{label:"Spectral Type",value:"M1.5Iab-Ib"}],quickFactsCN:[{label:"距离",value:"550 光年"},{label:"质量",value:"12-15 M☉"},{label:"半径",value:"680 R☉"},{label:"光度",value:"75,000 L☉"},{label:"温度",value:"3,600 K"},{label:"光谱类型",value:"M1.5Iab-Ib"}]},arcturus:{title:"Arcturus — Guardian of the Bear",titleCN:"大角星——北天亮星，北斗的守望者",content:`Arcturus (α Bootis) is the brightest star in the northern celestial hemisphere and the fourth-brightest star in the entire night sky. Located just 37 light-years from Earth in the constellation Boötes (the Herdsman), Arcturus is an orange giant of spectral type K1.5III — a star that has evolved off the main sequence and entered its giant phase.

With a mass of approximately 1.1 solar masses, Arcturus was once a Sun-like star. Now, having exhausted its core hydrogen, it has expanded to about 25 times the Sun's diameter and shines with a luminosity roughly 170 times that of the Sun. Its surface temperature has cooled to about 4,300 K, giving it its characteristic golden-orange hue. Arcturus is a population II star, meaning it is metal-poor compared to the Sun, and it moves in a highly inclined galactic orbit — evidence that it may have originated from a smaller galaxy that merged with the Milky Way billions of years ago.

【Arcturus Stream】
Arcturus is the brightest member of the 'Arcturus Stream' — a group of about 50 stars sharing similar motion through space. These stars are thought to be the remnants of a dwarf galaxy that was absorbed by the Milky Way. This makes Arcturus an extragalactic visitor, born in another galaxy before being captured by ours.

【Historical Significance】
Arcturus has been known since antiquity. Its name comes from the Greek 'Arktouros,' meaning 'Guardian of the Bear,' referring to its position near the constellations Ursa Major and Ursa Minor. In ancient times, its heliacal rising marked the onset of spring. In 1933, light from Arcturus was focused through a telescope to trigger a photocell that switched on the lights of the Chicago World's Fair — a poetic use of ancient starlight that had begun its journey during the previous World's Fair in 1893.

【Finding Arcturus】
You can locate Arcturus by following the arc of the Big Dipper's handle — a well-known astronomical mnemonic: 'Arc to Arcturus, then speed on to Spica.' Arcturus is unmistakable due to its bright orange color and prominence in the spring and summer evening sky of the Northern Hemisphere.`,contentCN:`大角星（牧夫座α）是北天最亮的恒星，也是全天第四亮星。位于牧夫座，距地球仅 37 光年，大角星是一颗光谱型 K1.5III 的橙色巨星——这是一颗已离开主序进入巨星阶段的恒星。

质量约 1.1 倍太阳质量，大角星曾经是一颗类似太阳的恒星。如今核心氢已耗尽，它已膨胀至太阳直径的约 25 倍，光度约为太阳的 170 倍。表面温度降至约 4,300 K，呈现特有的金橙色。大角星是一颗星族 II 恒星，意味着其金属含量远低于太阳，且在高度倾斜的银道轨道上运动——这暗示它可能起源于数十亿年前与银河系合并的一个较小星系。

【大角星流】
大角星是"大角星流"中最亮的成员——这是一个由约 50 颗在空间中共享相似运动轨迹的恒星组成的星群。这些恒星被认为是一个被银河系吸收的矮星系遗迹。这使得大角星成为一个来自河外星系的"访客"，诞生于另一个星系后被我们的银河系捕获。

【历史意义】
大角星自古便为人所知。其名源自希腊语"Arktouros"，意为"熊之守护者"，指其靠近大熊座和小熊座的位置。在古代，其偕日升标志着春季的开始。1933 年，来自大角星的光芒通过望远镜聚焦，触发光电管点亮了芝加哥世界博览会的灯光——这是一个诗意的运用，这些古老星光在上一次 1893 年世博会时便已踏上旅程。

【如何找到大角星】
你可以沿北斗七星斗柄的弧线找到大角星——著名的天文口诀："沿弧寻大角，疾驰至角宿。"大角星因其明亮的橙色和突出于北半球春夏夜空中而不可被误认。`,imageUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Arcturus-star.jpg/640px-Arcturus-star.jpg",fallbackUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Bo%C3%B6tes_constellation_map.svg/640px-Bo%C3%B6tes_constellation_map.svg.png",imageCaption:"Arcturus — Bright Orange Giant in Boötes",imageCaptionCN:"大角星——牧夫座中明亮的橙色巨星",quickFacts:[{label:"Distance",value:"37 light-years"},{label:"Mass",value:"1.1 M☉"},{label:"Radius",value:"25 R☉"},{label:"Luminosity",value:"170 L☉"},{label:"Temperature",value:"4,300 K"},{label:"Spectral Type",value:"K1.5III"}],quickFactsCN:[{label:"距离",value:"37 光年"},{label:"质量",value:"1.1 M☉"},{label:"半径",value:"25 R☉"},{label:"光度",value:"170 L☉"},{label:"温度",value:"4,300 K"},{label:"光谱类型",value:"K1.5III"}]},"stephenson-2-18":{title:"Stephenson 2-18 — Among the Largest Known Stars",titleCN:"史蒂文森 2-18——已知最大恒星之一",content:`Stephenson 2-18 (St2-18) is a red hypergiant star located in the open cluster Stephenson 2 in the constellation Scutum, approximately 20,000 light-years from Earth. It is among the largest stars ever discovered, with an estimated radius of about 2,150 times that of the Sun — a volume so immense that if placed at the center of our solar system, its photosphere would extend beyond Saturn's orbit.

Discovered in 1990 by American astronomer Charles Bruce Stephenson, this star belongs to one of the most massive open clusters in the Milky Way. Stephenson 2-18 is a spectral type M6 star, with a surface temperature of only about 3,200 K — cooler than many brown dwarfs. Despite its low temperature, its sheer size makes its total luminosity approximately 440,000 times that of the Sun.

【Evolutionary State】
Stephenson 2-18 is in an extremely late stage of stellar evolution. Having exhausted its core hydrogen and helium, it is now fusing heavier elements in shells around an increasingly dense core. The star experiences enormous mass loss through powerful stellar winds, ejecting the equivalent of our Sun's entire mass every few thousand years. It is shrouded in a thick envelope of expelled gas and dust, making precise measurements challenging.

【Size in Perspective】
To comprehend the scale of Stephenson 2-18: light takes only 1.3 seconds to travel around the Sun's equator, but 14.4 minutes to circle St2-18. A commercial airliner flying along its surface would take over 1,100 years to complete one circumnavigation. The star's volume could contain about 10 billion Suns. Whether St2-18 truly holds the title of 'largest known star' remains debated — stellar radius measurements for such distant, enshrouded objects have significant uncertainties — but it is undoubtedly among the most voluminous stars cataloged.`,contentCN:`史蒂文森 2-18（St2-18）是一颗红特超巨星，位于盾牌座的疏散星团史蒂文森 2 中，距地球约 20,000 光年。它是迄今发现的最大恒星之一，估计半径约为太阳的 2,150 倍——其体量之大，若置于太阳系中心，光球层将延伸至土星轨道之外。

由美国天文学家查尔斯·布鲁斯·史蒂文森于 1990 年发现，这颗恒星属于银河系中质量最大的疏散星团之一。史蒂文森 2-18 光谱型为 M6，表面温度仅约 3,200 K——比许多褐矮星还冷。尽管温度低，其庞大的体量使总光度达到太阳的约 440,000 倍。

【演化阶段】
史蒂文森 2-18 处于恒星演化的极晚期阶段。核心氢和氦已耗尽，现正通过壳层燃烧融合更重的元素。该恒星通过强大的星风经历着巨大的质量损失，每几千年就喷出相当于一整个太阳的质量。它被甩出的气体和尘埃厚包层所笼罩，使得精确测量极具挑战性。

【尺寸的透视】
要理解史蒂文森 2-18 的尺度：光绕太阳赤道一周仅需 1.3 秒，而绕 St2-18 一周则需 14.4 分钟。一架商用客机沿其表面飞行需要超过 1,100 年才能完成一圈。该恒星的体积可容纳约 100 亿个太阳。St2-18 是否真正享有"已知最大恒星"的称号仍存争议——对于如此遥远且被尘埃包裹的天体，半径测量存在显著不确定性——但毫无疑问它是已被编录的体量最庞大的恒星之一。`,imageUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Star-sizes.jpg/640px-Star-sizes.jpg",fallbackUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Comparison_of_star_sizes.jpg/640px-Comparison_of_star_sizes.jpg",imageCaption:"Stephenson 2-18 — Red Hypergiant Size Comparison",imageCaptionCN:"史蒂文森 2-18——红特超巨星大小对比（含其他著名恒星）",quickFacts:[{label:"Distance",value:"~20,000 light-years"},{label:"Radius",value:"~2,150 R☉"},{label:"Luminosity",value:"~440,000 L☉"},{label:"Temperature",value:"3,200 K"},{label:"Spectral Type",value:"M6 (Red Hypergiant)"},{label:"Volume",value:"~10 billion Suns"}],quickFactsCN:[{label:"距离",value:"~20,000 光年"},{label:"半径",value:"~2,150 R☉"},{label:"光度",value:"~440,000 L☉"},{label:"温度",value:"3,200 K"},{label:"光谱类型",value:"M6（红特超巨星）"},{label:"体积",value:"~100 亿个太阳"}]},"uy-scuti":{title:"UY Scuti — The Variable Giant of Scutum",titleCN:"盾牌座 UY——盾牌座中的脉动巨星",content:`UY Scuti is a pulsating red supergiant star in the constellation Scutum, approximately 9,500 light-years from Earth. It gained widespread fame in 2012 when a study estimated its radius at 1,708 solar radii — briefly making it the largest known star at that time. While more recent measurements suggest its radius may be somewhat smaller, around 755 solar radii, UY Scuti remains one of the most voluminous stars ever discovered.

The star is classified as a semiregular variable of spectral type M2-M4Ia-Iab. Its brightness varies with a period of approximately 740 days, fluctuating by about 2.5 magnitudes. This pulsation is characteristic of evolved red supergiants approaching the end of their lives. The star's surface temperature is a mere 3,400 K, yet its enormous surface area results in a bolometric luminosity about 340,000 times that of the Sun.

【The Radius Controversy】
The debate over UY Scuti's true size highlights the challenges of measuring extremely large, distant stars. Red supergiants have diffuse, poorly defined surfaces that can vary significantly over time. Different measurement techniques — from direct interferometry to spectral modeling — can yield different results depending on the wavelength used and the assumptions made about the star's atmospheric structure. Rather than a single definitive radius, UY Scuti's size is better described as a range that changes with its pulsation cycle.

【Mass Loss and Evolution】
Like all red supergiants, UY Scuti is shedding mass at an enormous rate — approximately 5.8 × 10⁻⁵ solar masses per year. This material forms a dusty envelope around the star, contributing to the interstellar medium and eventually seeding future generations of stars and planets. UY Scuti is expected to end its life as a core-collapse supernova within the next million years, likely leaving behind a neutron star given its estimated initial mass of 7-10 solar masses.`,contentCN:`盾牌座 UY 是一颗脉动红超巨星，位于盾牌座，距地球约 9,500 光年。2012 年一项研究估算其半径为 1,708 倍太阳半径后，它一度成为当时已知最大的恒星，名声大噪。尽管最新测量表明其半径可能更小，约 755 倍太阳半径，但它仍是迄今发现体量最庞大的恒星之一。

该恒星被归类为光谱型 M2-M4Ia-Iab 的半规则变星。亮度以约 740 天的周期变化，波动幅度约 2.5 星等。这种脉动是接近生命终点的演化红超巨星的典型特征。恒星表面温度仅约 3,400 K，然而其巨大的表面积导致辐射热光度约为太阳的 340,000 倍。

【半径之争】
关于盾牌座 UY 真实大小的争论凸显了测量极远极大恒星的挑战。红超巨星具有弥散的、界限不清的表面，且随时间变化显著。不同的测量技术——从直接干涉测量到光谱建模——可能因波长选择和恒星大气结构假设不同而得出不同结果。与其说盾牌座 UY 有一个确定的半径值，不如说其大小是一个随脉动周期变化的范围。

【质量损失与演化】
与所有红超巨星一样，盾牌座 UY 正以巨大速率流失质量——每年约 5.8 × 10⁻⁵ 太阳质量。这些物质在恒星周围形成尘埃包层，为星际介质做出贡献，最终将成为下一代恒星和行星的种子。盾牌座 UY 预计在未来百万年内以核心坍缩超新星终结，考虑到其初始质量估计为 7-10 倍太阳质量，很可能留下一颗中子星。`,imageUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/UY_Scuti_Size_Comparison.png/640px-UY_Scuti_Size_Comparison.png",fallbackUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Star-sizes.jpg/640px-Star-sizes.jpg",imageCaption:"UY Scuti — Size comparison with other giant stars",imageCaptionCN:"盾牌座 UY——与其他巨星的大小比较",quickFacts:[{label:"Distance",value:"~9,500 light-years"},{label:"Radius",value:"755-1,708 R☉ (pulsating)"},{label:"Luminosity",value:"340,000 L☉"},{label:"Temperature",value:"3,400 K"},{label:"Pulsation Period",value:"~740 days"},{label:"Spectral Type",value:"M2-M4Ia-Iab"}],quickFactsCN:[{label:"距离",value:"~9,500 光年"},{label:"半径",value:"755-1,708 R☉（脉动）"},{label:"光度",value:"340,000 L☉"},{label:"温度",value:"3,400 K"},{label:"脉动周期",value:"~740 天"},{label:"光谱类型",value:"M2-M4Ia-Iab"}]},"nml-cygni":{title:"NML Cygni — The Dust-Shrouded Hypergiant",titleCN:"天鹅座 NML——尘埃裹挟的红特超巨星",content:`NML Cygni (V1489 Cygni) is a red hypergiant star in the constellation Cygnus, approximately 5,300 light-years from Earth. It was discovered in 1965 by Neugebauer, Martz, and Leighton during an infrared sky survey — hence the name 'NML.' The star is among the most luminous cool stars known, with a bolometric luminosity approaching 270,000 times that of the Sun.

NML Cygni is one of the largest stars by radius, estimated at approximately 1,640 solar radii. If it replaced the Sun, its surface would extend well past the orbit of Jupiter. Despite its enormous size, the star is invisible to the naked eye — not because it is faint, but because it is surrounded by an extremely thick cocoon of circumstellar dust that absorbs nearly all its visible light and re-emits it in the infrared. In fact, NML Cygni is one of the brightest objects in the sky at infrared wavelengths.

【Titanic Mass Loss】
NML Cygni's most remarkable characteristic is its staggering mass loss rate — approximately 2 × 10⁻⁴ solar masses per year, among the highest known for any star. At this rate, it loses the equivalent mass of the Sun every 5,000 years. The expelled material forms a complex, asymmetric nebula rich in molecules such as H₂O, SiO, and CO, making it a prime target for astrochemistry studies. Understanding how such extreme mass loss occurs is crucial for models of late-stage stellar evolution.

【Chemistry Laboratory in Space】
The dense shell around NML Cygni contains a rich variety of molecules, including water vapor, silicon monoxide, carbon monoxide, hydrogen cyanide, and complex organic compounds. This chemical factory in space provides astronomers with a unique opportunity to study the formation of molecules in circumstellar environments — the very processes that eventually enrich the interstellar medium with the building blocks for planets and life.`,contentCN:`天鹅座 NML（V1489 Cygni）是一颗位于天鹅座的红特超巨星，距地球约 5,300 光年。它于 1965 年由 Neugebauer、Martz 和 Leighton 在一次红外巡天中发现——"NML"即由此得名。该恒星是已知最明亮的低温恒星之一，辐射热光度接近太阳的 270,000 倍。

天鹅座 NML 是已知半径最大的恒星之一，估计约 1,640 倍太阳半径。若取代太阳，其表面将远超出木星轨道。然而尽管体量巨大，该星肉眼不可见——并非因其暗淡，而是因为它被极厚的星周尘埃包层所包裹，吸收了几乎所有可见光并以红外线重新辐射。事实上，天鹅座 NML 在红外波段是天空中最明亮的天体之一。

【巨量质量损失】
天鹅座 NML 最显著的特征是其惊人的质量损失率——每年约 2 × 10⁻⁴ 太阳质量，为已知恒星中最高之一。照此速度，每 5,000 年便损失相当于整个太阳的质量。被甩出的物质形成了富含 H₂O、SiO 和 CO 等分子的复杂不对称星云，使其成为天体化学研究的首要目标。理解如此极端的质量损失如何发生，对于晚期恒星演化模型至关重要。

【太空中的化学实验室】
天鹅座 NML 周围的致密壳层包含丰富的分子种类，包括水蒸气、一氧化硅、一氧化碳、氰化氢以及复杂的有机化合物。这座太空中的化学工厂为天文学家提供了研究星周环境中分子形成的独特机会——这些过程最终以行星和生命的基本建造砖块丰富了星际介质。`,imageUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/NML_Cygni_visual_band.jpg/640px-NML_Cygni_visual_band.jpg",fallbackUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Cygnus_constellation_map.svg/640px-Cygnus_constellation_map.svg.png",imageCaption:"NML Cygni — Infrared View of the Hypergiant",imageCaptionCN:"天鹅座 NML——红特超巨星的红外观测",quickFacts:[{label:"Distance",value:"~5,300 light-years"},{label:"Radius",value:"~1,640 R☉"},{label:"Luminosity",value:"270,000 L☉"},{label:"Mass Loss Rate",value:"2×10⁻⁴ M☉/yr"},{label:"Temperature",value:"3,300 K"},{label:"Spectral Type",value:"M4.5-M7.9I"}],quickFactsCN:[{label:"距离",value:"~5,300 光年"},{label:"半径",value:"~1,640 R☉"},{label:"光度",value:"270,000 L☉"},{label:"质量损失率",value:"2×10⁻⁴ M☉/年"},{label:"温度",value:"3,300 K"},{label:"光谱类型",value:"M4.5-M7.9I"}]},altair:{title:"Altair — The Rapidly Spinning Star of the Eagle",titleCN:"牛郎星——高速自转的天鹰之星",content:`Altair (α Aquilae) is the brightest star in the constellation Aquila (the Eagle) and the twelfth-brightest star in the night sky. Located just 16.7 light-years from Earth, it is one of our closest stellar neighbors. Altair is an A-type main-sequence star (spectral type A7V) with a mass approximately 1.8 times that of the Sun and a luminosity about 10.6 times greater. Its surface temperature reaches approximately 7,700 K, giving it a brilliant white appearance.

【Extreme Rotation】
Altair's most extraordinary feature is its incredibly rapid rotation. While the Sun completes one rotation in about 27 days, Altair spins with an equatorial velocity of approximately 286 km/s — completing a full rotation in just 8.9 hours. This extreme rotation has physically deformed the star into an oblate spheroid: Altair's equatorial diameter is about 20-25% larger than its polar diameter. In 2007, astronomers using the CHARA Array interferometer successfully resolved Altair's flattened shape — the first direct image of stellar oblateness.

This rapid rotation also creates a phenomenon known as gravity darkening: the poles are significantly hotter and brighter than the equator. Altair's poles reach temperatures of about 8,500 K, while the equator is a relatively cooler 6,900 K. The star is spinning at roughly 90% of its breakup velocity — any faster, and centrifugal forces would tear it apart.

【Altair in the Summer Triangle】
Altair forms the southern vertex of the Summer Triangle asterism, along with Vega (织女星) and Deneb (天津四). This prominent triangle dominates the northern summer sky and serves as a guidepost for locating constellations in the summer Milky Way. Altair is flanked by two fainter stars, Alshain (β Aquilae) and Tarazed (γ Aquilae), creating a distinctive line that makes the Eagle easy to identify.

【The Legend of the Cowherd and Weaver Girl】
In Chinese mythology, Altair represents 牛郎 (Niúláng), the Cowherd. He was a mortal who fell deeply in love with 织女 (Zhīnǚ), the Weaver Girl represented by Vega — a celestial fairy and daughter of the Heavenly Emperor. The lovers were forcibly separated by the Queen Mother of the West, who used her hairpin to create the Silver River (the Milky Way) between them. However, touched by their devotion, the magpies of the world took pity and once a year, on the seventh day of the seventh lunar month (七夕 Qixi Festival), they form a bridge across the Milky Way so the lovers can reunite for a single night. This romantic tale, dating back over 2,600 years to the Han Dynasty, is one of China's Four Great Folktales and continues to be celebrated as a festival of love.`,contentCN:`牛郎星（天鹰座α）是天鹰座中最亮的恒星，也是夜空中第十二亮的恒星。距地球仅 16.7 光年，是我们最近的恒星邻居之一。牛郎星是一颗 A 型主序星（光谱型 A7V），质量约为太阳的 1.8 倍，光度约 10.6 倍。表面温度约 7,700 K，呈现璀璨的白色光芒。

【极速自转】
牛郎星最非凡的特征是其惊人的高速自转。太阳约 27 天自转一周，而牛郎星的赤道自转速度约为每秒 286 公里——仅需 8.9 小时即可完成一次自转。这一极端自转已将恒星物理变形为扁球体：牛郎星的赤道直径比极直径大约 20-25%。2007 年，天文学家使用 CHARA 阵列干涉仪成功解析出牛郎星的扁平形状——这是人类首次直接拍摄到恒星的扁率。

这种高速自转还产生了一种称为"重力昏暗"的现象：两极比赤道更热更亮。牛郎星两极温度约达 8,500 K，而赤道则相对"凉爽"，约 6,900 K。该恒星正以约 90% 的极限解体速度旋转——再快一点，离心力就会将其撕裂。

【夏季大三角中的牛郎星】
牛郎星与织女星（天琴座α）和天津四（天鹅座α）共同构成了夏季大三角星群的南顶点。这个突出的大三角主宰着北半球夏季夜空，是定位夏季银河中各星座的绝佳路标。牛郎星两侧是两颗较暗的恒星——河鼓一（天鹰座β）和河鼓三（天鹰座γ），形成一道独特的直线，使天鹰座易于辨认。

【牛郎织女的传说】
在中国神话中，牛郎星代表牛郎——一位凡间牧牛少年。他深深爱上了由织女星代表的织女——一位天上的仙女，天帝的女儿。西王母强行将这对恋人分开，用发簪在他们之间划出一道银河。然而，被他们的深情所感动，天下喜鹊心生怜悯，每年农历七月初七（七夕），喜鹊们在银河上搭起鹊桥，让这对恋人得以一夜重逢。这个浪漫的传说可追溯至汉朝，距今已有 2,600 多年历史，是中国四大民间传说之一，至今仍作为爱情的节日广为庆祝。`,imageUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Altair-Chara.jpg/640px-Altair-Chara.jpg",fallbackUrl:"https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Aquila_constellation_map.svg/640px-Aquila_constellation_map.svg.png",imageCaption:"Altair — The Rapidly Rotating Star in Aquila",imageCaptionCN:"牛郎星——天鹰座中高速自转的恒星",quickFacts:[{label:"Distance",value:"16.7 light-years"},{label:"Mass",value:"1.8 M☉"},{label:"Rotation Period",value:"8.9 hours"},{label:"Equator Velocity",value:"286 km/s"},{label:"Luminosity",value:"10.6 L☉"},{label:"Spectral Type",value:"A7V"}],quickFactsCN:[{label:"距离",value:"16.7 光年"},{label:"质量",value:"1.8 M☉"},{label:"自转周期",value:"8.9 小时"},{label:"赤道速度",value:"286 km/s"},{label:"光度",value:"10.6 L☉"},{label:"光谱类型",value:"A7V"}]}};function pT(t){return fT[t]||null}function Wv(t){return t==="galactic-core"?{id:"galactic-core",name:"Galactic Core",nameCN:"银核",angle:0,distance:0,armIndex:-1,type:"Supermassive Black Hole",typeCN:"超大质量黑洞",description:"The Galactic Center is the rotational center of the Milky Way, home to Sagittarius A* — a supermassive black hole with a mass of approximately 4.3 million solar masses. Surrounded by dense star clusters, gas clouds, and intense radiation, it is one of the most energetic regions in our galaxy.",descriptionCN:"银河系中心是银河系的旋转中心，人马座 A* 的超大质量黑洞坐落于此，质量约为太阳的 430 万倍。周围环绕着密集的星团、气体云和强烈辐射，是本星系中最活跃的区域之一。",isSpecial:"core"}:Bv.find(e=>e.id===t)||null}const wa={distance:{zh:"距离",en:"Distance"},diameter:{zh:"直径",en:"Diameter"},orbitalPeriod:{zh:"公转周期",en:"Orbital Period"},temperature:{zh:"温度",en:"Temperature"},moons:{zh:"颗卫星",en:"moons"}};function mT({planet:t,lang:e="zh"}){const n=e==="zh"?t.nameCN:t.name,i=e==="en";return L.jsx("div",{className:"glass-panel rounded-xl p-3 hover:bg-white/5 transition-all cursor-pointer group",children:L.jsxs("div",{className:"flex items-start gap-3",children:[L.jsx("div",{className:"w-8 h-8 rounded-full shrink-0 mt-0.5 flex items-center justify-center",style:{backgroundColor:t.color+"30",boxShadow:`0 0 12px ${t.color}40`},children:L.jsx("div",{className:"w-4 h-4 rounded-full",style:{backgroundColor:t.color}})}),L.jsxs("div",{className:"flex-1 min-w-0",children:[L.jsx("div",{className:"flex items-center justify-between",children:L.jsx("h4",{className:`text-xs text-white/80 group-hover:text-white transition-colors ${i?"font-orbitron":"font-noto font-medium"}`,children:n})}),L.jsxs("div",{className:"grid grid-cols-2 gap-x-4 gap-y-1 mt-2",children:[L.jsxs("div",{className:"flex items-center justify-between",children:[L.jsx("span",{className:"font-rajdhani text-[10px] text-white/25",children:wa.distance[e]}),L.jsxs("span",{className:"font-orbitron text-[10px] text-space-accent/60",children:[t.distanceAU," AU"]})]}),L.jsxs("div",{className:"flex items-center justify-between",children:[L.jsx("span",{className:"font-rajdhani text-[10px] text-white/25",children:wa.diameter[e]}),L.jsxs("span",{className:"font-orbitron text-[10px] text-space-accent/60",children:[t.size.toFixed(1),"×"]})]}),L.jsxs("div",{className:"flex items-center justify-between",children:[L.jsx("span",{className:"font-rajdhani text-[10px] text-white/25",children:wa.orbitalPeriod[e]}),L.jsx("span",{className:"font-orbitron text-[10px] text-space-amber/60",children:e==="zh"?t.period:t.periodEN})]}),L.jsxs("div",{className:"flex items-center justify-between",children:[L.jsx("span",{className:"font-rajdhani text-[10px] text-white/25",children:wa.temperature[e]}),L.jsx("span",{className:"font-orbitron text-[10px] text-white/40",children:e==="zh"?t.temperature:t.temperatureEN})]})]}),L.jsxs("div",{className:"flex items-center gap-3 mt-2",children:[L.jsx("span",{className:"font-rajdhani text-[10px] text-white/20 uppercase",children:e==="zh"?t.type:t.typeEN}),t.moons>0&&L.jsxs("span",{className:"font-orbitron text-[10px] text-white/20",children:[t.moons," ",wa.moons[e]]})]})]})]})})}const gT={background:"rgba(8,4,4,0.92)",borderLeft:"1px solid rgba(200,70,30,0.12)",backdropFilter:"blur(20px)"},pl={background:"rgba(16,8,6,0.55)",border:"1px solid rgba(200,70,30,0.06)"},wr="#e8503a",br="rgba(232,80,58,0.55)",vT={backToGalaxy:{zh:"返回银河系",en:"Back to Galaxy"},quickFacts:{zh:"基础数据",en:"Quick Facts"},starSystemIntro:{zh:"恒星系介绍",en:"Star System"},astronomicalKnowledge:{zh:"天文知识",en:"Astronomical Knowledge"},planetDetail:{zh:"行星详情",en:"Planet Detail"},planetarySystem:{zh:"行星系统",en:"Planetary System"},backToList:{zh:"返回列表",en:"Back to List"},distance:{zh:"距离",en:"Distance"},diameter:{zh:"直径",en:"Diameter"},orbitalPeriod:{zh:"公转周期",en:"Orbital Period"},temperature:{zh:"温度",en:"Temperature"},moons:{zh:"卫星",en:"Moons"},rings:{zh:"光环",en:"Rings"},color:{zh:"颜色",en:"Color"},yes:{zh:"有",en:"Yes"},no:{zh:"无",en:"No"},dataSource:{zh:"数据来源: NASA / ESA / SIMBAD / JPL",en:"DATA SOURCE: NASA / ESA / SIMBAD / JPL"},tapToExpand:{zh:"点击展开",en:"Tap to Expand"},galaxyInfo:{zh:"银河信息",en:"GALAXY INFO"},blackHoleTitle:{zh:"人马座 A* — 超大质量黑洞",en:"Sagittarius A* — Supermassive Black Hole"},blackHoleSection:{zh:"黑洞结构",en:"BLACK HOLE STRUCTURE"},blackHoleMass:{zh:"质量",en:"Mass"},blackHoleEvidence:{zh:"观测证据",en:"Observational Evidence"},blackHoleLocation:{zh:"位置",en:"Location"},blackHoleLocationValue:{zh:"银河系中心",en:"Galactic Center"},noPlanetMessage:{zh:`尚未探测到确认的系外行星。
该恒星系有待 JWST 等先进望远镜进一步观测。`,en:`No confirmed exoplanets detected yet.
This star system awaits further observation by advanced telescopes like JWST.`},earthUnit:{zh:"倍地球",en:"× Earth"},minimize:{zh:"最小化",en:"Minimize"},expand:{zh:"展开",en:"Expand"},cardIntro:{zh:"恒星介绍",en:"STAR INTRO"},cardPlanets:{zh:"行星系统",en:"PLANETS"},cardAsteroids:{zh:"小行星带",en:"ASTEROID BELT"},cardBlackHole:{zh:"黑洞结构",en:"BLACK HOLE"}};function lt(t,e){return vT[t][e]}function Xi({label:t,value:e}){return L.jsxs("div",{className:"rounded-lg px-3 py-2",style:{background:"rgba(16,8,6,0.35)",border:"1px solid rgba(200,70,30,0.04)"},children:[L.jsx("p",{className:"font-orbitron text-[8px] uppercase tracking-wider text-white/20",children:t}),L.jsx("p",{className:"font-rajdhani text-xs text-white/70 mt-0.5 font-semibold",children:e})]})}function _T({src:t,fallbackSrc:e,alt:n}){return L.jsxs("div",{className:"rounded-lg overflow-hidden relative",style:{background:"linear-gradient(135deg, #0a0a1a 0%, #1a0a2e 40%, #0a1a2e 60%, #0d0d1a 100%)"},children:[L.jsx("div",{className:"absolute inset-0 opacity-30",style:{background:"radial-gradient(ellipse at 30% 50%, rgba(232,80,58,0.08) 0%, transparent 70%), radial-gradient(ellipse at 70% 30%, rgba(100,140,220,0.06) 0%, transparent 60%)"}}),L.jsx("img",{src:t,alt:n,className:"w-full h-36 object-cover opacity-75 relative z-[1]",loading:"lazy",onError:i=>{const r=i.target;r.dataset.retried!=="true"&&e?(r.dataset.retried="true",r.src=e):r.style.display="none"}})]})}function Fu({cardId:t,isMinimized:e,onClick:n,lang:i}){return L.jsx("button",{onClick:r=>{r.stopPropagation(),n()},className:"absolute top-3 left-3 z-10 text-white/20 hover:text-[#e8503a] transition-colors cursor-pointer p-1 rounded-full hover:bg-white/5",title:lt(e?"expand":"minimize",i),children:L.jsx(oT,{className:"w-3.5 h-3.5",style:{transform:e?"rotate(180deg)":"rotate(0deg)",transition:"transform 450ms cubic-bezier(0.34, 1.56, 0.64, 1)"}})})}function yT({viewMode:t,selectedStar:e,visible:n=!0,selectedPlanetId:i,onPlanetSelect:r,onPlanetDeselect:s,lang:a,onLangChange:o,sidebarCollapsed:l,onSidebarCollapsedChange:c}){const d=!!i,[f,h]=ee.useState(!1),[p,m]=ee.useState({}),y=l!==void 0?l:f,v=D=>{c?c(D):h(D)},u=ee.useCallback(D=>p[D]===!0,[p]),g=ee.useCallback(D=>{m(W=>{const U={...W};return U[D]?delete U[D]:U[D]=!0,U})},[]),_=Object.entries(p).filter(([,D])=>D).map(([D])=>D),M=_.length>0,R=ee.useRef([]),w=_.filter(D=>!R.current.includes(D));if(ee.useEffect(()=>{R.current=[..._]}),t==="galaxy")return L.jsx("div",{className:"absolute right-0 top-0 bottom-0 z-20 flex items-center",children:L.jsxs("div",{className:"rounded-l-xl px-2 py-8 flex flex-col items-center gap-3 hover:bg-white/5 transition-all group cursor-pointer",style:gT,children:[L.jsx(aT,{className:"w-4 h-4 text-[#d0a090]/30 group-hover:text-[#e8503a] transition-colors"}),L.jsx("span",{className:"font-orbitron text-[10px] text-white/18 group-hover:text-white/45 transition-colors tracking-widest",style:{writingMode:"vertical-rl"},children:lt("galaxyInfo",a)})]})});if(!e)return null;const b=yh(e),T=pT(e),E=Wv(e),x=b==null?void 0:b.planets.find(D=>D.id===i),S={intro:{zh:"恒星介绍",en:"STAR INTRO"},planets:{zh:"行星系统",en:"PLANETS"},blackhole:{zh:"黑洞结构",en:"BLACK HOLE"}},O=a==="zh"?(E==null?void 0:E.nameCN)||(b==null?void 0:b.starName)||"":(E==null?void 0:E.name)||(b==null?void 0:b.starName)||"";return L.jsxs("div",{className:"absolute right-0 top-0 bottom-0 z-30 overflow-hidden",style:{width:y?"48px":"380px",background:y?"rgba(8,4,4,0.92)":"linear-gradient(to left, rgba(8,3,3,0.96), rgba(8,3,3,0.88), transparent)",borderLeft:"1px solid rgba(200,70,30,0.12)",backdropFilter:"blur(20px)",WebkitBackdropFilter:"blur(20px)",opacity:n?1:0,transition:"width 550ms cubic-bezier(0.22, 0.61, 0.36, 1), opacity 600ms cubic-bezier(0.22, 0.61, 0.36, 1), background 550ms ease",pointerEvents:n?"auto":"none"},children:[L.jsxs("div",{className:"absolute inset-0 flex flex-col items-center justify-between py-6",style:{opacity:y?1:0,pointerEvents:y?"auto":"none",transition:"opacity 400ms cubic-bezier(0.22, 0.61, 0.36, 1) 150ms",transitionDelay:y?"200ms":"0ms"},children:[L.jsx("button",{onClick:()=>v(!1),className:"text-white/30 hover:text-[#e8503a] transition-colors cursor-pointer p-1",title:lt("expand",a),children:L.jsx(cT,{className:"w-4 h-4"})}),L.jsx("div",{className:"flex-1 flex items-center justify-center",children:L.jsx("span",{className:"font-orbitron text-[11px] text-white/25 tracking-widest select-none",style:{writingMode:"vertical-rl",textOrientation:"mixed"},children:O})}),L.jsx("div",{className:"w-2 h-2 rounded-full",style:{backgroundColor:(b==null?void 0:b.starColor)||wr}}),L.jsx("button",{onClick:()=>o(a==="zh"?"en":"zh"),className:"text-white/25 hover:text-white/55 transition-colors cursor-pointer p-1",title:a==="zh"?"Switch to English":"切换到中文",children:L.jsx($m,{className:"w-3.5 h-3.5"})})]}),L.jsxs("div",{className:"flex flex-col h-full",style:{width:"380px",opacity:y?0:1,pointerEvents:y?"none":"auto",transition:"opacity 400ms cubic-bezier(0.22, 0.61, 0.36, 1) 150ms",transitionDelay:y?"0ms":"200ms"},children:[L.jsxs("div",{className:"p-5 shrink-0",style:{borderBottom:"1px solid rgba(200,70,30,0.08)"},children:[L.jsxs("div",{className:"flex items-center justify-between mb-4",children:[L.jsx("button",{onClick:()=>v(!0),className:"text-white/30 hover:text-[#e8503a] transition-colors cursor-pointer p-0.5",title:lt("minimize",a),children:L.jsx(lT,{className:"w-4 h-4"})}),L.jsxs("button",{onClick:()=>o(a==="zh"?"en":"zh"),className:"flex items-center gap-1.5 px-2.5 py-1 rounded-md text-white/35 hover:text-white/75 hover:bg-white/5 transition-all cursor-pointer",title:a==="zh"?"Switch to English":"切换到中文",children:[L.jsx($m,{className:"w-3.5 h-3.5"}),L.jsx("span",{className:"font-orbitron text-[10px] tracking-wider",children:a==="zh"?"EN":"中文"})]})]}),L.jsxs("div",{children:[L.jsx("div",{className:"w-8 h-px mb-3",style:{background:`linear-gradient(to right, ${wr}, transparent)`}}),a==="zh"?L.jsx("h2",{className:"font-noto text-xl tracking-wider leading-tight font-bold",style:{color:wr},children:(E==null?void 0:E.nameCN)||(b==null?void 0:b.starName)||""}):L.jsx("h2",{className:"font-orbitron text-xl tracking-wider leading-tight",style:{color:wr},children:(E==null?void 0:E.name)||(b==null?void 0:b.starName)||"Unknown"}),L.jsxs("div",{className:"flex items-center gap-2 mt-1.5",children:[L.jsx("span",{className:"w-1.5 h-1.5 rounded-full shrink-0",style:{backgroundColor:(b==null?void 0:b.starColor)||wr}}),L.jsx("p",{className:"font-rajdhani text-xs text-white/30 tracking-wide",children:a==="zh"?(E==null?void 0:E.typeCN)||"":(E==null?void 0:E.type)||""})]})]})]}),L.jsxs("div",{className:"flex-1 flex overflow-hidden",children:[L.jsxs("div",{className:"flex-1 overflow-y-auto p-5 space-y-5",children:[L.jsxs("div",{className:"rounded-xl overflow-hidden relative",style:pl,children:[L.jsx(Fu,{cardId:"intro",isMinimized:u("intro"),onClick:()=>g("intro"),lang:a}),L.jsxs("button",{onClick:()=>{if(u("intro")){g("intro");return}d&&s&&s()},className:"w-full flex items-center justify-between p-4 hover:bg-white/[0.02] transition-colors cursor-pointer",children:[L.jsxs("div",{className:"flex items-center gap-2.5 ml-6",children:[L.jsx("div",{className:"w-1 h-4 rounded-full",style:{backgroundColor:br}}),L.jsx("h3",{className:"font-orbitron text-[13px] tracking-wider uppercase",style:{color:br},children:lt("starSystemIntro",a)})]}),u("intro")?L.jsx(qm,{className:"w-4 h-4 text-white/25"}):d?L.jsx(qm,{className:"w-4 h-4 text-white/25"}):L.jsx(sT,{className:"w-4 h-4 text-white/25"})]}),L.jsx("div",{className:"overflow-hidden",style:{maxHeight:d||u("intro")?"0px":"3000px",opacity:d||u("intro")?0:1,transition:"max-height 600ms cubic-bezier(0.22, 0.61, 0.36, 1), opacity 500ms cubic-bezier(0.22, 0.61, 0.36, 1)"},children:L.jsxs("div",{className:"px-4 pb-4 space-y-4",children:[T&&L.jsxs("div",{children:[L.jsx(_T,{src:T.imageUrl,fallbackSrc:T.fallbackUrl,alt:a==="zh"?T.titleCN:T.title}),L.jsx("p",{className:"p-2 text-[9px] text-white/22 font-rajdhani italic",children:a==="zh"?T.imageCaptionCN:T.imageCaption})]}),T&&(a==="zh"?T.quickFactsCN:T.quickFacts).length>0&&L.jsxs("div",{children:[L.jsx("h4",{className:"font-orbitron text-[13px] tracking-wider mb-2 uppercase",style:{color:"rgba(230,130,80,0.40)"},children:lt("quickFacts",a)}),L.jsx("div",{className:"grid grid-cols-2 gap-1.5",children:(a==="zh"?T.quickFactsCN:T.quickFacts).map((D,W)=>L.jsxs("div",{className:"rounded-lg px-3 py-2",style:{background:"rgba(16,8,6,0.35)",border:"1px solid rgba(200,70,30,0.04)"},children:[L.jsx("p",{className:"font-orbitron text-[12px] uppercase tracking-wider",style:{color:br},children:D.label}),L.jsx("p",{className:"font-rajdhani text-[11px] text-white/80 mt-0.5 font-semibold",children:D.value})]},W))})]}),(E==null?void 0:E.description)&&L.jsx("div",{className:"rounded-lg p-3",style:{background:"rgba(8,4,4,0.35)"},children:L.jsx("p",{className:`text-[13px] text-white/42 leading-relaxed ${a==="zh"?"font-noto":"font-rajdhani"}`,children:a==="zh"&&E.descriptionCN||E.description})}),(T==null?void 0:T.content)&&L.jsxs("div",{className:"rounded-lg p-3",style:{background:"rgba(8,4,4,0.35)"},children:[L.jsx("h4",{className:"font-orbitron text-[13px] tracking-wider mb-2.5 uppercase",style:{color:"rgba(230,130,80,0.55)"},children:lt("astronomicalKnowledge",a)}),L.jsx("p",{className:`text-[12px] text-white/30 leading-relaxed whitespace-pre-line text-justify ${a==="zh"?"font-noto":"font-rajdhani"}`,children:a==="zh"&&T.contentCN||T.content})]})]})})]}),b&&b.planets.length>0&&L.jsxs("div",{className:"rounded-xl overflow-hidden relative",style:pl,children:[L.jsx(Fu,{cardId:"planets",isMinimized:u("planets"),onClick:()=>g("planets"),lang:a}),L.jsxs("div",{className:"flex items-center gap-2 p-4 pb-2",children:[L.jsx("span",{className:"w-1.5 h-1.5 rounded-full ml-6",style:{backgroundColor:d&&(x==null?void 0:x.color)||wr}}),L.jsx("h3",{className:"font-orbitron text-[13px] tracking-wider uppercase",style:{color:br},children:lt(d?"planetDetail":"planetarySystem",a)}),d&&s&&L.jsxs("button",{onClick:s,className:"ml-auto flex items-center gap-0.5 font-rajdhani text-[10px] text-white/25 hover:text-white/55 transition-colors cursor-pointer",children:[L.jsx(rT,{className:"w-3 h-3"}),lt("backToList",a)]})]}),L.jsxs("div",{className:"overflow-hidden",style:{maxHeight:u("planets")?"0px":"3000px",opacity:u("planets")?0:1,transition:"max-height 600ms cubic-bezier(0.22, 0.61, 0.36, 1), opacity 500ms cubic-bezier(0.22, 0.61, 0.36, 1)"},children:[L.jsx("div",{className:"overflow-hidden",style:{maxHeight:d?"0px":"3000px",opacity:d?0:1,transition:"max-height 600ms cubic-bezier(0.22, 0.61, 0.36, 1), opacity 500ms cubic-bezier(0.22, 0.61, 0.36, 1)"},children:L.jsx("div",{className:"px-4 pb-4 space-y-1.5",children:b.planets.map(D=>L.jsx("div",{onClick:()=>r==null?void 0:r(D.id),className:`transition-all duration-300 rounded-xl ${r?"cursor-pointer":""}`,children:L.jsx(mT,{planet:D,lang:a})},D.id))})}),L.jsx("div",{className:"overflow-hidden",style:{maxHeight:d?"600px":"0px",opacity:d?1:0,transition:"max-height 550ms cubic-bezier(0.22, 0.61, 0.36, 1), opacity 450ms cubic-bezier(0.22, 0.61, 0.36, 1)"},children:x&&L.jsxs("div",{className:"px-4 pb-4",children:[L.jsxs("div",{className:"flex items-center gap-4 mb-4",children:[L.jsxs("div",{className:"relative w-14 h-14 rounded-full shrink-0 flex items-center justify-center",style:{backgroundColor:x.color+"25",boxShadow:`0 0 30px ${x.color}40, 0 0 60px ${x.color}15`},children:[L.jsx("div",{className:"w-7 h-7 rounded-full",style:{backgroundColor:x.color}}),x.hasRings&&L.jsx("div",{className:"absolute w-10 h-2 rounded-full -rotate-[30deg] opacity-30",style:{background:`linear-gradient(90deg, transparent, ${x.color}, transparent)`}})]}),L.jsxs("div",{children:[L.jsx("h4",{className:a==="zh"?"font-noto text-sm text-white/85 font-bold":"font-orbitron text-sm text-white/85",children:a==="zh"?x.nameCN:x.name}),L.jsx("span",{className:"font-rajdhani text-[10px] text-white/25 uppercase",children:a==="zh"?x.type:x.typeEN})]})]}),L.jsxs("div",{className:"grid grid-cols-2 gap-x-3 gap-y-2.5",children:[L.jsx(Xi,{label:lt("distance",a),value:`${x.distanceAU} AU`}),L.jsx(Xi,{label:lt("diameter",a),value:a==="zh"?`${x.size.toFixed(1)} 倍地球`:`${x.size.toFixed(1)}× Earth`}),L.jsx(Xi,{label:lt("orbitalPeriod",a),value:a==="zh"?x.period:x.periodEN}),L.jsx(Xi,{label:lt("temperature",a),value:a==="zh"?x.temperature:x.temperatureEN}),x.moons>0&&L.jsx(Xi,{label:lt("moons",a),value:`${x.moons}`}),x.hasRings&&L.jsx(Xi,{label:lt("rings",a),value:lt("yes",a)})]}),L.jsx("div",{className:"mt-4 pt-3",style:{borderTop:"1px solid rgba(200,70,30,0.06)"},children:L.jsxs("div",{className:"flex items-center gap-2",children:[L.jsx("span",{className:"font-rajdhani text-[9px] text-white/20",children:lt("color",a)}),L.jsx("div",{className:"flex-1 h-1 rounded-full",style:{background:`linear-gradient(to right, ${x.color}88, ${x.color}22)`}})]})})]})})]})]}),e==="galactic-core"&&L.jsxs("div",{className:"rounded-xl overflow-hidden relative",style:pl,children:[L.jsx(Fu,{cardId:"blackhole",isMinimized:u("blackhole"),onClick:()=>g("blackhole"),lang:a}),L.jsxs("div",{className:"flex items-center gap-2 p-4 pb-2",children:[L.jsx("span",{className:"w-1 h-4 rounded-full ml-6",style:{backgroundColor:br}}),L.jsx("h3",{className:"font-orbitron text-[13px] tracking-wider uppercase",style:{color:br},children:lt("blackHoleSection",a)})]}),L.jsx("div",{className:"overflow-hidden",style:{maxHeight:u("blackhole")?"0px":"600px",opacity:u("blackhole")?0:1,transition:"max-height 600ms cubic-bezier(0.22, 0.61, 0.36, 1), opacity 500ms cubic-bezier(0.22, 0.61, 0.36, 1)"},children:L.jsx("div",{className:"px-4 pb-4 space-y-3",children:L.jsxs("div",{className:"rounded-lg p-3 space-y-2.5",style:{background:"rgba(8,4,4,0.35)"},children:[L.jsx("h4",{className:"font-orbitron text-[13px] tracking-wider uppercase",style:{color:br},children:lt("blackHoleTitle",a)}),L.jsxs("p",{className:"text-[13px] leading-relaxed",style:{color:"rgba(255,220,200,0.55)"},children:["银核最核心、最具标志性的存在，是一个名为",L.jsx("span",{className:"font-semibold",style:{color:"rgba(255,180,120,0.75)"},children:"「人马座A*」"}),"（Sagittarius A*）的超大质量黑洞。"]}),L.jsxs("div",{className:"grid grid-cols-2 gap-1.5 pt-1",children:[L.jsx(Xi,{label:lt("blackHoleMass",a),value:a==="zh"?"≈ 430万 M☉":"≈ 4.3M Solar Masses"}),L.jsx(Xi,{label:lt("blackHoleLocation",a),value:lt("blackHoleLocationValue",a)})]}),L.jsxs("div",{className:"rounded-md p-2.5 mt-1",style:{background:"rgba(16,8,6,0.45)",borderLeft:"2px solid rgba(232,80,58,0.25)"},children:[L.jsx("p",{className:"font-orbitron text-[12px] tracking-wider mb-1 uppercase",style:{color:"rgba(230,130,80,0.50)"},children:lt("blackHoleEvidence",a)}),L.jsx("p",{className:"text-[12px] leading-relaxed",style:{color:"rgba(255,255,255,0.30)"},children:a==="zh"?"凭借其强大的引力，它控制着整个银河系的运转。天文学家通过观测发现，银核附近的一些恒星正以超乎想象的速度围绕一个看不见的点高速旋转，这为超大质量黑洞的存在提供了决定性证据。":"With immense gravitational power, it governs the entire Milky Way's rotation. Astronomers have observed stars near the core orbiting an invisible point at extraordinary speeds — decisive evidence of a supermassive black hole."})]})]})})})]}),b&&b.planets.length===0&&L.jsx("div",{className:"rounded-xl p-5 text-center",style:pl,children:L.jsx("p",{className:`text-xs text-white/25 leading-relaxed whitespace-pre-line ${a==="zh"?"font-noto":"font-rajdhani"}`,children:lt("noPlanetMessage",a)})})]}),L.jsx("style",{children:`
            @keyframes sidebar-slide-in {
              from { opacity: 0; transform: translateX(16px); }
              to   { opacity: 1; transform: translateX(0px); }
            }
          `}),L.jsxs("div",{className:"shrink-0 flex flex-col items-center gap-2 overflow-hidden",style:{width:M?"38px":"0px",opacity:M?1:0,paddingTop:M?"12px":"0px",paddingBottom:M?"12px":"0px",paddingLeft:M?"4px":"0px",paddingRight:M?"4px":"0px",background:M?"rgba(8,4,4,0.78)":"transparent",borderLeft:M?"1px solid rgba(200,70,30,0.10)":"1px solid transparent",pointerEvents:M?"auto":"none",transition:"width 380ms cubic-bezier(0.22, 0.61, 0.36, 1), opacity 320ms cubic-bezier(0.22, 0.61, 0.36, 1), padding 380ms cubic-bezier(0.22, 0.61, 0.36, 1), border-color 380ms ease, background 380ms ease"},children:[_.map((D,W)=>{var H,q;const U=w.includes(D);return L.jsx("button",{onClick:()=>g(D),className:"flex-1 flex items-center justify-center w-full rounded-md hover:bg-white/5 cursor-pointer group py-2 overflow-hidden",title:`${lt("expand",a)}: ${((H=S[D])==null?void 0:H[a])||D}`,style:{writingMode:"vertical-rl",textOrientation:"mixed",...U?{animation:`sidebar-slide-in 450ms cubic-bezier(0.34, 1.56, 0.64, 1) ${W*80}ms both`}:{}},children:L.jsx("span",{className:"font-orbitron text-[9px] text-white/25 group-hover:text-[#e8503a] transition-colors tracking-widest leading-relaxed whitespace-nowrap",children:((q=S[D])==null?void 0:q[a])||D})},D)}),L.jsx("div",{className:"w-1 h-1 rounded-full bg-white/10 shrink-0",style:{opacity:M?1:0,transform:M?"scale(1)":"scale(0)",transition:"opacity 320ms cubic-bezier(0.22, 0.61, 0.36, 1) 120ms, transform 350ms cubic-bezier(0.34, 1.56, 0.64, 1) 120ms"}})]})]}),L.jsx("div",{className:"p-3 shrink-0",style:{borderTop:"1px solid rgba(200,70,30,0.05)"},children:L.jsx("p",{className:"font-orbitron text-[8px] text-white/10 text-center tracking-widest",children:lt("dataSource",a)})})]})]})}let ba=null;function xT(){if(ba)return ba;const t=256,e=document.createElement("canvas");e.width=t,e.height=t;const n=e.getContext("2d"),i=n.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);return i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.06,"rgba(255,255,255,0.9)"),i.addColorStop(.18,"rgba(255,255,255,0.55)"),i.addColorStop(.4,"rgba(255,255,255,0.12)"),i.addColorStop(.7,"rgba(255,255,255,0.02)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,t,t),ba=new zv(e),ba.needsUpdate=!0,ba}function ST(t){const e=new Float32Array(t*3),n=new Float32Array(t*3),i=90,r=63,s=-55,a=-10;for(let c=0;c<t;c++){e[c*3]=(Math.random()-.5)*i,e[c*3+1]=(Math.random()-.5)*r,e[c*3+2]=s+Math.random()*(a-s);const d=.3+Math.random()*.7;n[c*3]=d*(.8+Math.random()*.2),n[c*3+1]=d*(.75+Math.random()*.2),n[c*3+2]=d*(.7+Math.random()*.3)}const o=new at;o.setAttribute("position",new Ze(e,3)),o.setAttribute("color",new Ze(n,3));const l=new Zr({size:.08,map:xT(),vertexColors:!0,transparent:!0,opacity:.75,depthWrite:!1,blending:ci});return new Jn(o,l)}function MT(t,e,n){const i=new Float32Array(e*3),r=new Float32Array(e*3);for(let h=0;h<e;h++){const p=Math.random()*Math.PI*2,m=Math.acos(2*Math.random()-1),y=t*(.4+Math.random()*1);i[h*3]=y*Math.sin(m)*Math.cos(p),i[h*3+1]=y*Math.sin(m)*Math.sin(p),i[h*3+2]=y*Math.cos(m);const v=.15+Math.random()*.35;r[h*3]=v,r[h*3+1]=v,r[h*3+2]=v}const s=new at;s.setAttribute("position",new Ze(i,3)),s.setAttribute("color",new Ze(r,3));const a=new Zr({size:.015,vertexColors:!0,transparent:!0,opacity:.6,depthWrite:!1}),o=new Jn(s,a),l=[];for(let h=0;h<n;h++){const p=Math.floor(Math.random()*e);let m=Math.floor(Math.random()*e);for(;m===p;)m=Math.floor(Math.random()*e);l.push(i[p*3],i[p*3+1],i[p*3+2],i[m*3],i[m*3+1],i[m*3+2])}const c=new at;c.setAttribute("position",new At(l,3));const d=new Ai({color:4478310,transparent:!0,opacity:.12,depthWrite:!1}),f=new Pc(c,d);return{dots:o,lines:f}}function ET(t,e,n=2){const i=new Ei,r=new lc(t,n),s=new Zr({color:new qe(e),size:.04,transparent:!0,opacity:.9,depthWrite:!1}),a=new Jn(r.clone(),s);i.add(a);const o=new Mb(r),l=new Ai({color:new qe(e),transparent:!0,opacity:.25,depthWrite:!1}),c=new Pc(o,l);i.add(c);const d=new lc(t*.35,1),f=new Ti({color:new qe(e),transparent:!0,opacity:.08,depthWrite:!1}),h=new Ht(d,f);return i.add(h),{group:i,points:a,wires:c,coreMesh:h}}function wT(t){const n=[];for(let a=0;a<=256;a++){const o=a/256*Math.PI*2;n.push(new z(Math.cos(o)*t,Math.sin(o)*t,0))}const i=new at().setFromPoints(n),r=new Ai({color:8952491,transparent:!0,opacity:.42,depthWrite:!1});return{line:new Or(i,r),material:r}}function bT(t,e){const n=[],i=t*.035;for(let a=0;a<e;a++){const o=a/e*Math.PI*2,l=Math.cos(o)*t,c=Math.sin(o)*t,d=Math.cos(o)*i,f=Math.sin(o)*i;n.push(l,c,0,l+d,c+f,0)}const r=new at;r.setAttribute("position",new At(n,3));const s=new Ai({color:6715272,transparent:!0,opacity:.28,depthWrite:!1});return new Pc(r,s)}function TT(t){const e=t.particleCount,n=new Float32Array(e*3),i=new Float32Array(e*3),r=new qe(t.color);for(let o=0;o<e;o++){const l=Math.random()*Math.PI*2,c=Math.random(),d=t.innerRadius+(t.outerRadius-t.innerRadius)*Math.pow(c,.7),f=(t.outerRadius-t.innerRadius)*.06,h=(Math.random()-.5)*f,p=(t.outerRadius-t.innerRadius)*.04,m=(Math.random()-.5)*p,y=.5+Math.random()*.5;n[o*3]=Math.cos(l)*d+(Math.random()-.5)*.1,n[o*3+1]=Math.sin(l)*d+(Math.random()-.5)*.1,n[o*3+2]=m,n[o*3+2]=h,i[o*3]=r.r*y,i[o*3+1]=r.g*y,i[o*3+2]=r.b*y}const s=new at;s.setAttribute("position",new Ze(n,3)),s.setAttribute("color",new Ze(i,3));const a=new Zr({size:.04,vertexColors:!0,transparent:!0,opacity:t.opacity??.3,depthWrite:!1,blending:ci});return new Jn(s,a)}function AT(t,e){const n=new Ei,i=new _o(t*.9,t,48),r=new Ti({color:new qe(e),transparent:!0,opacity:.55,depthWrite:!1,side:en}),s=new Ht(i,r);n.add(s);const a=new ao(t*.7,32),o=new Ti({color:new qe(e),transparent:!0,opacity:.12,depthWrite:!1,side:en}),l=new Ht(a,o);n.add(l);const c=new ao(t*.18,16),d=new Ti({color:16777215,transparent:!0,opacity:.8,depthWrite:!1,side:en}),f=new Ht(c,d);return n.add(f),{group:n,ring:s,dot:f,fill:l}}function CT(t){const e=new Ei,n=t*.14,i=new ao(n,12),r=new Ti({color:13421772,transparent:!0,opacity:.7,depthWrite:!1,side:en}),s=new Ht(i,r);e.add(s);const a=t*1,o=new _o(a*.95,a*1.05,32),l=new Ti({color:8952234,transparent:!0,opacity:.2,depthWrite:!1,side:en}),c=new Ht(o,l);return c.position.z=-.001,e.add(c),s.position.x=a,s.position.z=.001,{group:e,dot:s}}function RT(t,e){const n=new Ei,i=[];for(let r=0;r<e;r++){const s=r/e*Math.PI*2,a=[new z(0,0,0),new z(Math.cos(s)*t,Math.sin(s)*t,0)],o=new at().setFromPoints(a),l=new Ai({color:5596791,transparent:!0,opacity:.15,depthWrite:!1}),c=new Or(o,l);n.add(c),i.push(c)}return{group:n,lines:i}}function PT({starId:t,visible:e=!0,lang:n="zh",onPlanetClick:i,onStarClick:r}){const s=ee.useRef(null),a=ee.useRef(null),o=ee.useRef(i),l=ee.useRef(r),c=ee.useRef(n);ee.useEffect(()=>{o.current=i},[i]),ee.useEffect(()=>{l.current=r},[r]),ee.useEffect(()=>{c.current=n},[n]);const d=ee.useRef(null);return ee.useEffect(()=>{if(!s.current)return;const f=s.current,h=yh(t);if(!h)return;const p=h.starColor,m=new Ef({antialias:!0,alpha:!0,powerPreference:"high-performance"});m.setPixelRatio(Math.min(window.devicePixelRatio,2)),m.setSize(window.innerWidth,window.innerHeight),m.setClearColor(0,0),f.appendChild(m.domElement),m.domElement.style.position="absolute",m.domElement.style.top="0",m.domElement.style.left="0",m.domElement.style.width="100%",m.domElement.style.height="100%";const y=N=>{var j;if(!d.current)return;const k=d.current;if(k.targetOpacity<.6)return;const X=45;let Y=1/0,ae=null;for(const Q of k.planetObjects){const J=Q.group.position.clone();if(J.project(k.camera),J.z>1)continue;const ie=(J.x*.5+.5)*window.innerWidth,me=(-J.y*.5+.5)*window.innerHeight,de=N.clientX-ie,Te=N.clientY-me,ue=Math.sqrt(de*de+Te*Te);ue<Y&&ue<X&&(Y=ue,ae=Q.id)}const ge=new z(0,0,0);if(ge.project(k.camera),ge.z<1){const Q=(ge.x*.5+.5)*window.innerWidth,J=(-ge.y*.5+.5)*window.innerHeight,ie=N.clientX-Q,me=N.clientY-J,de=Math.sqrt(ie*ie+me*me);if(de<55&&(!ae||de<Y)){(j=l.current)==null||j.call(l);return}}ae&&o.current&&o.current(ae)};f.addEventListener("click",y),m.domElement.style.cursor="pointer";const v=new wf,u=new fn(50,window.innerWidth/window.innerHeight,.1,200);u.position.set(0,4,14),u.lookAt(0,0,0);const g=ST(8e3);v.add(g);const{dots:_,lines:M}=MT(30,400,60);v.add(_),v.add(M);const R=h.planets.length>0?.8:1,{group:w,points:b,wires:T,coreMesh:E}=ET(R,p,2);v.add(w);let x=[];if(h.planets.length>0){const N=Math.max(...h.planets.map(X=>X.orbitRadius))*1.15,k=RT(N,24);v.add(k.group),x=k.lines}const S=[],O=[],D=[];for(const N of h.planets){const k=N.orbitRadius*.85,X=.12+N.size*.08,{line:Y,material:ae}=wT(k);v.add(Y),S.push({line:Y,material:ae,radius:k});const ge=bT(k,36);v.add(ge);const{group:j,ring:Q,dot:J,fill:ie}=AT(X,N.color);if(j.position.set(k,0,0),v.add(j),O.push({group:j,ring:Q,dot:J,fill:ie,orbitRadius:k,angle:Math.random()*Math.PI*2,speed:Math.min(N.orbitSpeed,1.5)*.25,name:N.name,nameCN:N.nameCN,distanceAU:N.distanceAU,id:N.id}),N.hasRings){const de=new _o(X*1.4,X*1.8,48),Te=new Ti({color:N.color,transparent:!0,opacity:.2,depthWrite:!1,side:en}),ue=new Ht(de,Te);ue.rotation.x=Math.PI/2.5,j.add(ue)}const me=N.moons;for(let de=0;de<Math.min(me,4);de++){const{group:Te,dot:ue}=CT(X);Te.position.z=.001,j.add(Te),D.push({group:Te,dot:ue,parentPlanet:j,orbitRadius:X*1,angle:de*(Math.PI*2/Math.min(me,4)),speed:1.5+Math.random()*2})}}const W=[];if(h.asteroidBelts)for(const N of h.asteroidBelts){const k=TT(N);v.add(k),W.push({points:k,belt:N})}const U={renderer:m,scene:v,camera:u,starGroup:w,starPoints:b,starWires:T,starCoreMesh:E,starBaseSize:R,orbitLines:S,planetObjects:O,moonObjects:D,bgDots:_,bgLines:M,radialLines:x,starCurtain:g,asteroidBelts:W,animationId:0,startTime:performance.now(),lastTime:performance.now(),opacity:0,targetOpacity:1,assembleProgress:0,targetAssemble:1};d.current=U;const H=()=>{U.animationId=requestAnimationFrame(H);const N=performance.now();let k=N-U.lastTime;k>100&&(k=16),U.lastTime=N;const X=(N-U.startTime)*.001,ae=U.targetOpacity<U.opacity?3.5:1.2;U.opacity+=(U.targetOpacity-U.opacity)*Math.min(ae*k*.001,1),U.assembleProgress+=(U.targetAssemble-U.assembleProgress)*Math.min(ae*k*.001,1);const ge=U.opacity,j=U.assembleProgress,Q=1-Math.pow(1-j,3);if(ge<.003){m.render(v,u);return}const J=1+(1-Q)*1.5;w.scale.setScalar(J),w.rotation.x=X*.12,w.rotation.y=X*.18;const ie=1+Math.sin(X*.8)*.04*Q;w.scale.setScalar(J*ie),b.material.opacity=.9*ge*Q,T.material.opacity=.25*ge*Q,E.material.opacity=.08*ge*Q;const me=k*.001;S.forEach((de,Te)=>{const ue=O[Te],Ie=.7+Te/Math.max(S.length-1,1)*.3,Ke=Q*Ie,F=1+(1-Ke)*.5;if(de.line.scale.setScalar(F),de.material.opacity=.42*ge*Ke,ue){ue.angle+=ue.speed*me*Q;const rt=ue.orbitRadius*F;ue.group.position.x=Math.cos(ue.angle)*rt,ue.group.position.y=Math.sin(ue.angle)*rt,ue.group.rotation.z=-ue.angle;const Oe=.3+Q*.7;ue.group.scale.setScalar(Oe);const Be=ge*Q;ue.ring.material.opacity=.55*Be,ue.fill.material.opacity=.12*Be,ue.dot.material.opacity=.8*Be}}),g.material.opacity=.75*ge,g.rotation.y+=k*3e-5,g.rotation.x+=k*1e-5,_.material.opacity=.6*ge*Q,M.material.opacity=.12*ge*Q;for(const de of x)de.material.opacity=.15*ge*Q;for(const de of D)de.angle+=de.speed*me*Q,de.dot.position.x=Math.cos(de.angle)*de.orbitRadius,de.dot.position.y=Math.sin(de.angle)*de.orbitRadius,de.dot.material.opacity=.7*ge*Q;for(const de of W)de.points.rotation.z+=me*.02*Q,de.points.material.opacity=(de.belt.opacity??.3)*ge*Q;m.render(v,u)};H();const q=()=>{u.aspect=window.innerWidth/window.innerHeight,u.updateProjectionMatrix(),m.setSize(window.innerWidth,window.innerHeight)};return window.addEventListener("resize",q),()=>{f.removeEventListener("click",y),cancelAnimationFrame(U.animationId),window.removeEventListener("resize",q),m.dispose(),m.domElement.remove();const N=k=>{for((k instanceof Jn||k instanceof Ht||k instanceof Or||k instanceof Pc)&&(k.geometry.dispose(),Array.isArray(k.material)?k.material.forEach(X=>X.dispose()):k.material.dispose());k.children.length>0;)N(k.children[0]),k.remove(k.children[0])};v.traverse(N),d.current=null}},[t]),ee.useEffect(()=>{if(!d.current||!a.current)return;const f=a.current,p=setInterval(()=>{if(!d.current)return;const m=d.current,y=window.innerWidth,v=window.innerHeight;let u="";const g=c.current==="zh";for(let M=0;M<m.orbitLines.length;M++){const R=m.orbitLines[M],w=new z(R.radius*R.line.scale.x,0,0);w.project(m.camera);const b=(w.x*.5+.5)*y,T=(-w.y*.5+.5)*v;if(w.z<1&&b>0&&b<y&&T>0&&T<v){const E=m.opacity*m.assembleProgress,x=m.planetObjects[M],S=x?x.distanceAU.toFixed(1):"";u+=`
            <div style="
              position: absolute;
              left: ${b}px;
              top: ${T}px;
              transform: translate(12px, -50%);
              pointer-events: none;
              white-space: nowrap;
              opacity: ${E*.75};
              transition: opacity 0.3s;
            ">
              <span style="
                font-family: 'Orbitron', monospace;
                font-size: 7px;
                letter-spacing: 0.12em;
                color: rgba(100,130,160,0.5);
                text-shadow: 0 0 4px rgba(80,120,160,0.25);
              ">${S?S+" AU":""}</span>
            </div>`}}const _=new z(0,0,0);if(_.project(m.camera),_.z<1){const M=(_.x*.5+.5)*y,R=m.starBaseSize*m.starGroup.scale.y,w=new z(0,-R,0);w.project(m.camera);const T=(-w.y*.5+.5)*v+12,E=m.opacity*m.assembleProgress,x=yh(t),S=Wv(t),O=t==="solar"?g?"太阳":"Sun":g?(S==null?void 0:S.nameCN)||(x==null?void 0:x.starName)||"":(x==null?void 0:x.starName)||(S==null?void 0:S.name)||"";u+=`
          <div style="
            position: absolute;
            left: ${M}px;
            top: ${T}px;
            transform: translateX(-50%);
            pointer-events: none;
            white-space: nowrap;
            opacity: ${E*.9};
            transition: opacity 0.3s;
          ">
            <span style="
              font-family: ${g?"'Noto Sans SC', sans-serif":"'Orbitron', monospace"};
              font-size: ${g?"14px":"12px"};
              font-weight: 700;
              letter-spacing: ${g?"0.08em":"0.2em"};
              text-transform: ${g?"none":"uppercase"};
              color: rgba(255,180,120,0.75);
              text-shadow: 0 0 16px rgba(232,80,58,0.4), 0 0 32px rgba(220,60,30,0.15);
            ">${O}</span>
          </div>`}for(const M of m.planetObjects){const R=M.group.position.clone();R.project(m.camera);const w=(R.x*.5+.5)*y,b=(-R.y*.5+.5)*v;if(R.z<1){const T=m.opacity*m.assembleProgress,E=g?M.nameCN:M.name,x=g?"'Noto Sans SC', sans-serif":"'Orbitron', monospace",S=g?"11px":"9px",O=g?"0.05em":"0.15em",D=g?"none":"uppercase";u+=`
            <div style="
              position: absolute;
              left: ${w}px;
              top: ${b+20}px;
              transform: translateX(-50%);
              pointer-events: none;
              white-space: nowrap;
              opacity: ${T*.8};
              transition: opacity 0.3s;
            ">
              <span style="
                font-family: ${x};
                font-size: ${S};
                letter-spacing: ${O};
                text-transform: ${D};
                color: rgba(140,170,200,0.7);
                text-shadow: 0 0 8px rgba(100,150,200,0.3);
              ">${E}</span>
            </div>`}}f.innerHTML=u},50);return()=>{clearInterval(p),f&&(f.innerHTML="")}},[]),ee.useEffect(()=>{d.current&&(d.current.targetOpacity=e?1:0,d.current.targetAssemble=e?1:0,e||(d.current.startTime=performance.now()))},[e]),L.jsxs("div",{className:"absolute inset-0 z-10",style:{pointerEvents:e?"auto":"none"},children:[L.jsx("div",{ref:s,className:"absolute inset-0",style:{pointerEvents:e?"auto":"none"}}),L.jsx("div",{ref:a,className:"absolute inset-0",style:{pointerEvents:"none"}})]})}function zr(t,e){const i=.08+Math.min(t/e,1)*.87;return[1,i,i]}function NT(t,e,n,i){const r=new Ei,s=[],a=.15,o=t*.78,l=t*.72;function c(p){return-5/(p+a)}const d=new Ai({vertexColors:!0,transparent:!0,opacity:.72}),f=new Ai({vertexColors:!0,transparent:!0,opacity:.72});for(let p=0;p<n;p++){const m=p/n*Math.PI*2,y=[],v=60;for(let R=0;R<=v;R++){const b=Math.pow(R/v,1.5)*o;y.push(new z(b*Math.cos(m),c(b),b*Math.sin(m)))}const u=new at().setFromPoints(y),g=new Float32Array(y.length*3);for(let R=0;R<y.length;R++){const w=Math.sqrt(y[R].x**2+y[R].z**2),[b,T,E]=zr(w,t);g[R*3]=b,g[R*3+1]=T,g[R*3+2]=E}u.setAttribute("color",new Ze(g,3));const _=new Or(u,d);r.add(_);const M=new Float32Array(y.length*3);for(let R=0;R<y.length;R++)M[R*3]=y[R].x,M[R*3+1]=y[R].y,M[R*3+2]=y[R].z;s.push({line:_,basePositions:M,baseColors:new Float32Array(g),type:"radial",angle:m,radius:0})}for(let p=1;p<=i;p++){let m;p<=i*.6?m=Math.pow(p/(i*.6),2)*.4:m=.4+(p-i*.6)/(i*.4)*.6;const y=m*l;if(y<.05)continue;const v=c(y),u=[],g=128;for(let x=0;x<=g;x++){const S=x/g*Math.PI*2;u.push(new z(y*Math.cos(S),v,y*Math.sin(S)))}const _=new at().setFromPoints(u),[M,R,w]=zr(y,t),b=new Float32Array(u.length*3);for(let x=0;x<u.length;x++)b[x*3]=M,b[x*3+1]=R,b[x*3+2]=w;_.setAttribute("color",new Ze(b,3));const T=new Or(_,f);r.add(T);const E=new Float32Array(u.length*3);for(let x=0;x<u.length;x++)E[x*3]=u[x].x,E[x*3+1]=u[x].y,E[x*3+2]=u[x].z;s.push({line:T,basePositions:E,baseColors:new Float32Array(b),type:"ring",angle:0,radius:y})}const h=new Ai({vertexColors:!0,transparent:!0,opacity:.85});for(let p=1;p<=8;p++){const m=.04+p*.055,y=c(m),v=[];for(let T=0;T<=96;T++){const E=T/96*Math.PI*2;v.push(new z(m*Math.cos(E),y,m*Math.sin(E)))}const u=new at().setFromPoints(v),[g,_,M]=zr(m,t),R=new Float32Array(v.length*3);for(let T=0;T<v.length;T++)R[T*3]=g,R[T*3+1]=_,R[T*3+2]=M;u.setAttribute("color",new Ze(R,3));const w=new Or(u,h);r.add(w);const b=new Float32Array(v.length*3);for(let T=0;T<v.length;T++)b[T*3]=v[T].x,b[T*3+1]=v[T].y,b[T*3+2]=v[T].z;s.push({line:w,basePositions:b,baseColors:new Float32Array(R),type:"ring",angle:0,radius:m})}return{group:r,lineData:s}}function LT(t,e,n,i){const r=[];function s(h){return(Math.random()-.5)*h}for(const h of t){const p=h.basePositions.length/3,m=h.basePositions;if(h.type==="radial"){const y=Math.floor(p*.6);for(let w=y;w<p;w++){const b=m[w*3],T=m[w*3+1],E=m[w*3+2],S=Math.sqrt(b*b+E*E)/e,O=5+Math.floor(50*Math.pow(S,3)),D=Math.min(O,50),W=.02+S*.35;for(let U=0;U<D;U++){const H=b+s(W),q=E+s(W);r.push({baseX:H,baseY:T+s(W*.7),baseZ:q,baseRadius:Math.sqrt(H*H+q*q),baseAngle:Math.atan2(q,H),orbitSpeed:.002+Math.random()*.006,phase:Math.random()*Math.PI*2})}}const v=p-1,u=m[v*3];m[v*3+1];const g=m[v*3+2],_=Math.sqrt(u*u+g*g),M=Math.atan2(g,u),R=50;for(let w=0;w<R;w++){const b=Math.pow((w+1)/R,.45),T=_+b*(e-_),E=-5/(T+i),x=.03+b*.45,S=T*Math.cos(M)+s(x),O=T*Math.sin(M)+s(x);r.push({baseX:S,baseY:E+s(x*.7),baseZ:O,baseRadius:Math.sqrt(S*S+O*O),baseAngle:Math.atan2(O,S),orbitSpeed:.002+Math.random()*.006,phase:Math.random()*Math.PI*2})}}if(h.type==="ring"&&h.radius>e*.4)for(let y=0;y<p;y+=2){const v=m[y*3],u=m[y*3+1],g=m[y*3+2],M=Math.sqrt(v*v+g*g)/e,R=2+Math.floor(25*Math.pow(M,3)),w=Math.min(R,25),b=.02+M*.3;for(let T=0;T<w;T++){const E=v+s(b),x=g+s(b);r.push({baseX:E,baseY:u+s(b*.7),baseZ:x,baseRadius:Math.sqrt(E*E+x*x),baseAngle:Math.atan2(x,E),orbitSpeed:.002+Math.random()*.006,phase:Math.random()*Math.PI*2})}}}const a=r.length,o=new Float32Array(a*3),l=new Float32Array(a*3),c=new Float32Array(a);for(let h=0;h<a;h++){const p=Math.min(Math.sqrt(r[h].baseX**2+r[h].baseZ**2),e);o[h*3]=r[h].baseX,o[h*3+1]=r[h].baseY,o[h*3+2]=r[h].baseZ;const[m,y,v]=zr(p,e);l[h*3]=m,l[h*3+1]=y,l[h*3+2]=v;const u=Math.min(p/e,1);c[h]=.09+u*.38}const d=new at;d.setAttribute("position",new Ze(o,3)),d.setAttribute("color",new Ze(l,3)),d.setAttribute("size",new Ze(c,1));const f=new On({uniforms:{uPR:{value:Math.min(window.devicePixelRatio,2)}},vertexShader:`
      attribute float size;
      attribute vec3 color;
      uniform float uPR;
      varying vec3 vColor;
      void main() {
        vColor = color;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * uPR * (60.0 / -mv.z);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      varying vec3 vColor;
      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;
        float a = smoothstep(0.5, 0.05, d) * 0.55;
        gl_FragColor = vec4(vColor, a);
      }
    `,transparent:!0,depthWrite:!1,blending:ci});return{points:new Jn(d,f),refs:r}}function DT(t,e,n,i){const r=new Float32Array(t*5),s=new Float32Array(t*3),a=new Float32Array(t*3),o=new Float32Array(t);for(let d=0;d<t;d++){const f=.55+Math.pow(Math.random(),.55)*.45,h=f*e,p=Math.random()*Math.PI*2,m=-5/(h+i);r[d*5]=p,r[d*5+1]=h,r[d*5+2]=1e-4+Math.random()*3e-4,r[d*5+3]=m,r[d*5+4]=Math.random()*Math.PI*2,s[d*3]=h*Math.cos(p),s[d*3+1]=m,s[d*3+2]=h*Math.sin(p);const[y,v,u]=zr(h,e);a[d*3]=y,a[d*3+1]=v,a[d*3+2]=u,o[d]=.07+f*.26}const l=new at;l.setAttribute("position",new Ze(s,3)),l.setAttribute("color",new Ze(a,3)),l.setAttribute("size",new Ze(o,1));const c=new On({uniforms:{uPR:{value:Math.min(window.devicePixelRatio,2)}},vertexShader:`
      attribute float size;
      attribute vec3 color;
      uniform float uPR;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vColor = color;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * uPR * (70.0 / -mv.z);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      varying vec3 vColor;
      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;
        float a = smoothstep(0.5, 0.02, d) * 0.45;
        gl_FragColor = vec4(vColor, a);
      }
    `,transparent:!0,depthWrite:!1,blending:ci});return{points:new Jn(l,c),data:r}}function IT(t){const e=new Float32Array(t*3),n=new Float32Array(t);for(let s=0;s<t;s++){const a=Math.random()*Math.PI*2,o=Math.acos(2*Math.random()-1),l=40+Math.random()*30;e[s*3]=l*Math.sin(o)*Math.cos(a),e[s*3+1]=(Math.random()-.35)*25,e[s*3+2]=l*Math.sin(o)*Math.sin(a),n[s]=.12+Math.random()*.4}const i=new at;i.setAttribute("position",new Ze(e,3)),i.setAttribute("size",new Ze(n,1));const r=new On({uniforms:{uPR:{value:Math.min(window.devicePixelRatio,2)}},vertexShader:`
      attribute float size;
      uniform float uPR;
      void main() {
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * uPR * (50.0 / -mvPos.z);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;
        float a = smoothstep(0.5, 0.1, d) * 0.4;
        gl_FragColor = vec4(vec3(0.7, 0.78, 0.94), a);
      }
    `,transparent:!0,depthWrite:!1,blending:ci});return new Jn(i,r)}function UT({visible:t=!0}){const e=ee.useRef(null),n=ee.useRef("entering"),i=ee.useRef(null),r=ee.useRef(null);return ee.useEffect(()=>{if(!e.current)return;const s=e.current,a=new Ef({antialias:!0,alpha:!1});a.setPixelRatio(Math.min(window.devicePixelRatio,2)),a.setSize(window.innerWidth,window.innerHeight),a.setClearColor(197384,1),Object.assign(a.domElement.style,{position:"absolute",top:0,left:0,width:"100%",height:"100%"}),s.appendChild(a.domElement);const o=new wf;o.background=new qe(197384);const l=new fn(42,window.innerWidth/window.innerHeight,.1,500);l.position.set(0,4.5,14),l.lookAt(0,-1.2,0);const c=7,d=5,f=.15,h=IT(1200);o.add(h);const{group:p,lineData:m}=NT(c,d,28,18);o.add(p);const{points:y,refs:v}=LT(m,c,d,f);o.add(y);const{points:u,data:g}=DT(5e3,c,d,f);o.add(u);const R={renderer:a,scene:o,camera:l,id:0,lineData:m,edgeParticles:y,particleRefs:v,spiralParticles:u,spiralData:g,MAX_R:c,DEPTH:d,EPS:f,phaseStartTime:performance.now()*.001,entryDuration:1.8,exitDuration:1.35};i.current=R,n.current="entering";const w=()=>{R.id=requestAnimationFrame(w);const T=performance.now()*.001,E=T,x=n.current,S=(T-R.phaseStartTime)/(x==="entering"?R.entryDuration:R.exitDuration),O=Math.max(0,Math.min(S,1));let D;x==="entering"?D=1-Math.pow(1-O,4):x==="exiting"?D=Math.pow(O,4):D=1;const W=x==="exiting"?1-D:D;x==="entering"&&O>=1&&(n.current="stable"),r.current&&x==="exiting"&&(r.current.style.opacity=String(1-O)),R.lineData.forEach(U=>{const H=U.line.geometry.attributes.position.array,q=H.length/3;for(let N=0;N<q;N++){const k=(Math.sin(N*127.1+U.angle*42.7+U.radius*91.3)*43758.5453%1+1)%1,X=k*Math.PI*2,Y=8+k*18,ae=Y*Math.cos(X),ge=3+k*7,j=Y*Math.sin(X);H[N*3]=ae+(U.basePositions[N*3]-ae)*W,H[N*3+1]=ge+(U.basePositions[N*3+1]-ge)*W,H[N*3+2]=j+(U.basePositions[N*3+2]-j)*W;const Q=H[N*3],J=H[N*3+2],ie=Math.sqrt(Q*Q+J*J),me=Math.atan2(J,Q),de=.18*Math.pow(Math.min(ie/R.MAX_R,1),1.4)*W,Te=Math.sin(ie*4.5-E*1.2+me*2.8)*.6+Math.sin(ie*8+E*.9+me*5)*.35+Math.sin(ie*2.2-E*.5+me*1.5)*.3+Math.cos(ie*6+E*1.5-me*3.5)*.3;H[N*3+1]+=Te/3.5*de;const ue=.03*Math.pow(Math.min(ie/R.MAX_R,1),2)*W;H[N*3]+=Math.sin(ie*6-E*.8+me)*ue,H[N*3+2]+=Math.cos(ie*6+E*.8+me)*ue}U.line.geometry.attributes.position.needsUpdate=!0,U.line.geometry.computeBoundingSphere()});{const U=R.edgeParticles.geometry.attributes.position.array,H=R.edgeParticles.geometry.attributes.color.array,q=U.length/3;for(let N=0;N<q;N++){const k=R.particleRefs[N];let X=k.baseAngle+E*k.orbitSpeed*.25,Y=k.baseRadius-6e-5*k.orbitSpeed;Y<.03&&(Y=k.baseRadius,X=k.baseAngle);const ae=(Math.sin(N*97.3+k.phase*53.7)*43758.5453%1+1)%1,ge=ae*Math.PI*2,j=8+ae*18,Q=j*Math.cos(ge),J=3+ae*7,ie=j*Math.sin(ge),me=Y*Math.cos(X),de=k.baseY,Te=Y*Math.sin(X);U[N*3]=Q+(me-Q)*W,U[N*3+1]=J+(de-J)*W,U[N*3+2]=ie+(Te-ie)*W;const ue=.015*W;U[N*3]+=Math.sin(E*.7+k.phase)*ue,U[N*3+1]+=Math.cos(E*.5+k.phase*1.3)*ue*.6,U[N*3+2]+=Math.sin(E*.6+k.phase*.8)*ue;const[Ie,Ke,F]=zr(Y,R.MAX_R);H[N*3]=Ie,H[N*3+1]=Ke,H[N*3+2]=F}R.edgeParticles.geometry.attributes.position.needsUpdate=!0,R.edgeParticles.geometry.attributes.color.needsUpdate=!0}{const U=R.spiralParticles.geometry.attributes.position.array,H=R.spiralParticles.geometry.attributes.color.array,q=U.length/3,N=R.spiralData;for(let k=0;k<q;k++){let X=N[k*5],Y=N[k*5+1];const ae=N[k*5+2],ge=N[k*5+4];X+=E*ae*.006,Y-=4e-7*ae,Y<.1&&(Y=R.MAX_R*.7+Math.random()*R.MAX_R*.3,X=Math.random()*Math.PI*2),N[k*5]=X,N[k*5+1]=Y;const j=(Math.sin(k*73.1+ge*41.9)*43758.5453%1+1)%1,Q=j*Math.PI*2,J=8+j*20,ie=J*Math.cos(Q),me=3+j*8,de=J*Math.sin(Q),Te=-R.DEPTH/(Y+R.EPS),ue=Y*Math.cos(X),Ie=Te,Ke=Y*Math.sin(X);U[k*3]=ie+(ue-ie)*W,U[k*3+1]=me+(Ie-me)*W,U[k*3+2]=de+(Ke-de)*W;const[F,rt,Oe]=zr(Y,R.MAX_R);H[k*3]=F,H[k*3+1]=rt,H[k*3+2]=Oe}R.spiralParticles.geometry.attributes.position.needsUpdate=!0,R.spiralParticles.geometry.attributes.color.needsUpdate=!0}h.rotation.y+=3e-5,a.render(o,l)};w();const b=()=>{l.aspect=window.innerWidth/window.innerHeight,l.updateProjectionMatrix(),a.setSize(window.innerWidth,window.innerHeight)};return window.addEventListener("resize",b),()=>{cancelAnimationFrame(R.id),window.removeEventListener("resize",b),a.domElement.remove(),o.traverse(T=>{T.geometry&&T.geometry.dispose();const E=T.material;E&&(Array.isArray(E)?E.forEach(x=>x.dispose()):E.dispose())}),a.dispose()}},[]),ee.useEffect(()=>{!t&&i.current&&(n.current="exiting",i.current.phaseStartTime=performance.now()*.001)},[t]),L.jsx("div",{ref:r,className:"absolute inset-0 z-10 bg-[#030308]",style:{transition:"opacity 0.15s ease-out"},children:L.jsx("div",{ref:e,className:"absolute inset-0"})})}function kT(t,e){const n=[],i=Math.PI*(3-Math.sqrt(5));for(let r=0;r<t;r++){const s=1-r/(t-1)*2,a=Math.sqrt(1-s*s),o=i*r;n.push({x:Math.cos(o)*a*e,y:s*e,z:Math.sin(o)*a*e})}return n}function FT(t,e){const n=[],i=t.length;for(let r=0;r<i;r++)for(let s=r+2;s<i;s++){const a=t[r].x-t[s].x,o=t[r].y-t[s].y,l=t[r].z-t[s].z,c=a*a+o*o+l*l;c<e*e&&c>.001&&n.push([r,s])}return n}const Ta=280,Lt=42,OT=22;function vt(t,e,n){return t+(e-t)*n}function zT({visibleLabels:t,coreScreen:e,coreLabel:n,onReturn:i,externalHoveredName:r,externalHoveredNameCN:s}){const a=ee.useRef(null),o=ee.useRef(null),l=ee.useRef({x:-9999,y:-9999,prevX:-9999,prevY:-9999}),c=ee.useRef(r),d=ee.useRef(0),f=ee.useRef(0),h=ee.useRef(0),p=ee.useRef(0),m=ee.useRef("idle"),y=ee.useRef(0),v=ee.useRef(0),[u,g]=ee.useState("idle"),[_,M]=ee.useState(""),[R,w]=ee.useState("");ee.useEffect(()=>{c.current=r},[r]),ee.useEffect(()=>{r?(m.current="hover",g("star"),M(r),w(s||"")):(m.current="idle",g("idle"),M(""),w(""))},[r,s]);const b=ee.useRef(null);if(!b.current){const x=kT(Ta,Lt),S=FT(x,OT),O=new Float32Array(Ta*3),D=new Float32Array(Ta),W=new Float32Array(Ta);for(let U=0;U<Ta;U++)O[U*3]=Math.random()*Math.PI*2,O[U*3+1]=Math.random()*Math.PI*2,O[U*3+2]=Math.random()*Math.PI*2,D[U]=Math.random()*Math.PI*2,W[U]=.6+Math.random()*1.4;b.current={basePoints:x,edges:S,noiseOffsets:O,sonarPhases:D,sonarSpeeds:W}}ee.useEffect(()=>{const x=S=>{const O=l.current,D=S.clientX-O.x,W=S.clientY-O.y;d.current=Math.min(Math.sqrt(D*D+W*W),40),l.current={x:S.clientX,y:S.clientY,prevX:O.x,prevY:O.y}};return window.addEventListener("mousemove",x),()=>window.removeEventListener("mousemove",x)},[]);const T=ee.useCallback(()=>{if(!o.current)return;const x=!!c.current,S=l.current.x,O=l.current.y,D=o.current.getBoundingClientRect(),W=D.left+D.width/2,U=D.top+D.height/2;if(Math.hypot(S-W,O-U)<95){m.current="hover",g("radar");return}const q=75;if(n){const N=n.screenPosition.x,k=n.screenPosition.y;if(Math.hypot(S-N,O-k)<q){m.current="hover",g("star"),x||(M(n.entry.name),w(n.entry.nameCN));return}}for(const N of t){const k=N.screenPosition.x,X=N.screenPosition.y;if(Math.hypot(S-k,O-X)<q){m.current="hover",g("star"),x||(M(N.entry.name),w(N.entry.nameCN));return}}m.current="idle",g("idle")},[t,n]);ee.useEffect(()=>{const x=a.current;if(!x||!b.current)return;const S=x.getContext("2d");if(!S)return;const O=b.current,D=x.width,W=x.height,U=D/2,H=W/2,q=.04,N=.88,k=10,X=()=>{p.current+=.016;const Y=p.current;S.clearRect(0,0,D,W);const ae=d.current,ge=Math.min(ae/k,1);ge>f.current?f.current=vt(f.current,ge,.18):f.current*=N;const j=f.current,Q=m.current==="hover"?1:0;y.current=vt(y.current,Q,q);const J=y.current,ie=Lt*1.45,me=S.createRadialGradient(U,H,Lt*.25,U,H,ie);me.addColorStop(0,`rgba(160,75,55,${vt(.1,.18,J)})`),me.addColorStop(.4,`rgba(140,65,50,${vt(.06,.1,J)})`),me.addColorStop(.7,`rgba(110,55,42,${vt(.025,.04,J)})`),me.addColorStop(1,"rgba(90,45,35,0)"),S.fillStyle=me,S.beginPath(),S.arc(U,H,ie,0,Math.PI*2),S.fill();const de=S.createRadialGradient(U,H,ie*.7,U,H,ie*1.25);de.addColorStop(0,"rgba(130,60,48,0)"),de.addColorStop(.5,`rgba(120,55,44,${vt(.01,.03,J)})`),de.addColorStop(1,"rgba(100,48,38,0)"),S.fillStyle=de,S.beginPath(),S.arc(U,H,ie*1.25,0,Math.PI*2),S.fill();const Te=vt(.007,.003,J),ue=232,Ie=80,Ke=58,F=Math.round(J*30);v.current*=.96;const rt=v.current,Oe=Math.round(vt(ue+F,255,rt)),Be=Math.round(vt(Ie+Math.round(J*20),255,rt)),Le=Math.round(vt(Ke,255,rt)),je=`${Oe},${Be},${Le}`,Ue=vt(.08,.22,J),P=vt(.15,.45,J)+rt*.7,A=Math.pow(j,.6)*.55,G=[];for(let oe=0;oe<O.basePoints.length;oe++){const he=O.basePoints[oe],xe=O.noiseOffsets,le=Math.cos(Y*Te*60),Fe=Math.sin(Y*Te*60);let Ae=he.x*le+he.z*Fe,ze=he.y,I=-he.x*Fe+he.z*le;const ve=.35,Z=Math.cos(ve),ne=Math.sin(ve),Se=ze*Z-I*ne,_e=ze*ne+I*Z;ze=Se,I=_e;const ke=Math.sqrt(Ae*Ae+ze*ze+I*I),ot=ke>.001?1/ke:1,Ct=Ae*ot,Qe=ze*ot,Wt=I*ot,on=Math.sin(Y*.8+xe[oe*3]*6)*Math.cos(Y*.6+xe[oe*3+1]*5),yo=Math.sin(Y*2+xe[oe*3+1]*8)*Math.cos(Y*1.6+xe[oe*3+2]*7)*Math.sin(Y*1.2+xe[oe*3]*4),xo=Math.sin(Y*5+xe[oe*3+2]*13)*Math.cos(Y*4.2+xe[oe*3]*11);let ei=0;for(let Cn=0;Cn<3;Cn++){const Lc=(Y*1.8*(1+Cn*.35)+Cn*2.1)%8%4*(Lt*.4),C=Math.abs(ke-Lc),B=10+Cn*5,$=Math.exp(-(C*C)/(B*B)),K=Math.sin(Y*O.sonarSpeeds[oe]*2.4+O.sonarPhases[oe]+Cn*1.7);ei+=$*K}const sa=on*.45+yo*.25+xo*.08+ei*.15,So=j*(Math.sin(Y*8+xe[oe*3]*19)*.3+Math.cos(Y*13+xe[oe*3+1]*27)*.18+Math.sin(Y*17+xe[oe*3+2]*31)*.1),Ui=(sa*(1+j*2)+So)*A*Lt;if(Ae+=Ct*Ui,ze+=Qe*Ui,I+=Wt*Ui,J>.01){const Cn=vt(1,.9,J);Ae*=Cn,ze*=Cn,I*=Cn}const aa=1/(1+I*.02),Qr=U+Ae*aa,Mo=H+ze*aa,Eo=(I+Lt)/(Lt*2);G.push({px:Qr,py:Mo,z:I,brightness:Eo})}S.lineWidth=.3+J*.12;for(const[oe,he]of O.edges){const xe=G[oe],le=G[he];if(xe.z<-Lt*.45||le.z<-Lt*.45)continue;const Fe=(xe.brightness+le.brightness)*.5,Ae=Math.pow(Fe,1.4),ze=Ue*Ae*(.5+J*.5);ze<.01||(S.strokeStyle=`rgba(${je},${ze})`,S.beginPath(),S.moveTo(xe.px,xe.py),S.lineTo(le.px,le.py),S.stroke())}for(let oe=0;oe<G.length;oe++){const he=G[oe];if(he.z<-Lt*.4)continue;const xe=Math.pow(he.brightness,1.3),le=vt(.18,.4,J)+xe*vt(.55,.5,J),Fe=vt(.4,.7,J)+xe*vt(1,.8,J),Ae=Fe*vt(1.5,2.8,J)*(1+rt*1.8),ze=P*le*vt(.15,.35,J)*xe,I=S.createRadialGradient(he.px,he.py,0,he.px,he.py,Ae);I.addColorStop(0,`rgba(${je},${ze})`),I.addColorStop(1,`rgba(${je},0)`),S.fillStyle=I,S.beginPath(),S.arc(he.px,he.py,Ae,0,Math.PI*2),S.fill(),S.fillStyle=`rgba(${je},${le})`,S.beginPath(),S.arc(he.px,he.py,Fe,0,Math.PI*2),S.fill()}const re=vt(.06,.22,J);S.strokeStyle=`rgba(${je},${re})`,S.lineWidth=.5,S.setLineDash([4,6]),S.beginPath(),S.arc(U,H,Lt+10,0,Math.PI*2),S.stroke(),S.setLineDash([2,4]),S.beginPath(),S.arc(U,H,Lt+20,0,Math.PI*2),S.stroke(),S.setLineDash([]),S.strokeStyle=`rgba(${je},${vt(.04,.08,J)})`,S.lineWidth=.4;const se=Lt+16;S.beginPath(),S.moveTo(U-se,H),S.lineTo(U+se,H),S.moveTo(U,H-se),S.lineTo(U,H+se),S.stroke();for(let oe=0;oe<24;oe++){const he=oe/24*Math.PI*2+Y*.05,xe=Lt+8,le=Lt+14,Fe=vt(.05,.2,J);S.strokeStyle=`rgba(${je},${Fe})`,S.lineWidth=oe%6===0?1.2:.5,S.beginPath(),S.moveTo(U+Math.cos(he)*xe,H+Math.sin(he)*xe),S.lineTo(U+Math.cos(he)*le,H+Math.sin(he)*le),S.stroke()}const te=vt(.22,.4,J),Ce=vt(.35,.55,J),Me=Y*12,we=(oe,he,xe,le=100)=>{const Fe=Math.cos(he),Ae=Math.sin(he),ze=Math.cos(xe),I=Math.sin(xe),ve=[];for(let Z=0;Z<=le;Z++){const ne=Z/le*Math.PI*2;let Se=Math.cos(ne)*oe,_e=Math.sin(ne)*oe,ke=0;const ot=_e*Fe-ke*Ae,Ct=_e*Ae+ke*Fe;_e=ot,ke=Ct;const Qe=Se*ze+ke*I,Wt=-Se*I+ke*ze,on=1/(1+Wt*.008);ve.push({x:U+Qe*on,y:H+_e*on,z:Wt})}return ve},Ye=Y*Te*60,fe=[{r:Lt+11,tilt:.35,yaw:Ye},{r:Lt+6,tilt:1.25,yaw:Ye*1.4+.8},{r:Lt+13,tilt:-.75,yaw:-Ye*.65+2.1}];for(const oe of fe){const he=we(oe.r,oe.tilt,oe.yaw);S.save(),S.setLineDash([3,10]),S.lineDashOffset=-Me,S.strokeStyle=`rgba(${je},${te})`,S.lineWidth=.7,S.beginPath(),S.moveTo(he[0].x,he[0].y);for(let le=1;le<he.length;le++)S.lineTo(he[le].x,he[le].y);S.stroke(),S.setLineDash([]),S.strokeStyle=`rgba(${je},${te*.5})`,S.lineWidth=2.5,S.beginPath(),S.moveTo(he[0].x,he[0].y);for(let le=1;le<he.length;le++)S.lineTo(he[le].x,he[le].y);S.stroke(),S.restore();const xe=8;for(let le=0;le<xe;le++){const Fe=Math.floor(le/xe*he.length)%he.length,Ae=he[Fe];if(Ae.z<-Lt*.3)continue;const ze=1.4+J*.5,I=S.createRadialGradient(Ae.x,Ae.y,0,Ae.x,Ae.y,ze*4);I.addColorStop(0,`rgba(${je},${Ce})`),I.addColorStop(1,"rgba(0,0,0,0)"),S.fillStyle=I,S.beginPath(),S.arc(Ae.x,Ae.y,ze*4,0,Math.PI*2),S.fill(),S.fillStyle=`rgba(${je},${Ce*1.2})`,S.beginPath(),S.arc(Ae.x,Ae.y,ze,0,Math.PI*2),S.fill()}}T(),h.current=requestAnimationFrame(X)};return X(),()=>cancelAnimationFrame(h.current)},[T,u]);const E=ee.useCallback(x=>{x.stopPropagation(),v.current=1,i()},[i]);return L.jsxs("div",{ref:o,className:"absolute bottom-6 left-1/2 -translate-x-1/2 z-[18]",style:{width:180,height:160},children:[(u==="star"||u==="radar"||r)&&L.jsxs("div",{className:"absolute left-0 right-0 top-0 pointer-events-none flex flex-col items-center transition-opacity duration-300",style:{transform:"translateY(-100%)",paddingTop:8,opacity:1},children:[(u==="star"||r&&u!=="radar")&&L.jsxs(L.Fragment,{children:[L.jsx("span",{className:"font-orbitron text-xs tracking-widest uppercase text-center",style:{color:"#E8503A",textShadow:"0 0 8px rgba(232,80,58,0.5), 0 0 16px rgba(232,80,58,0.2)"},children:_||r}),L.jsx("span",{className:"font-noto text-[10px] tracking-wider mt-0.5 text-center",style:{color:"rgba(240,120,90,0.65)"},children:R||s})]}),u==="radar"&&!r&&L.jsx("span",{className:"font-orbitron text-[11px] tracking-[0.2em] uppercase text-center",style:{color:"#E8503A",textShadow:"0 0 8px rgba(232,80,58,0.5), 0 0 16px rgba(232,80,58,0.15)"},children:"RETURN 返回"})]}),L.jsx("canvas",{ref:a,width:180,height:160,onClick:E,className:"cursor-pointer",style:{touchAction:"none"}})]})}function BT(){const[t,e]=ee.useState(!0),[n,i]=ee.useState("idle"),[r,s]=ee.useState("galaxy"),[a,o]=ee.useState(null),[l,c]=ee.useState(0),[d,f]=ee.useState(!1),[h,p]=ee.useState(""),[m,y]=ee.useState(""),[v,u]=ee.useState(!1),[g,_]=ee.useState(!0),[M,R]=ee.useState(!1),[w,b]=ee.useState(0),[T,E]=ee.useState(null),[x,S]=ee.useState("zh"),[O,D]=ee.useState(!1),[W,U]=ee.useState(null),[H,q]=ee.useState(!1),[N,k]=ee.useState(!1),[X,Y]=ee.useState(!1),ae=ee.useRef(null),ge=ee.useRef(null);ee.useEffect(()=>{if(!t){const P=setTimeout(()=>b(1),100);return()=>clearTimeout(P)}},[t]);const j=ee.useCallback(()=>{i("expanding")},[]),Q=ee.useCallback(()=>{k(!1),Y(!1),f(!1),E(null),b(0),ge.current&&clearTimeout(ge.current),ge.current=setTimeout(()=>{R(!0)},650)},[]),J=ee.useCallback(()=>{ge.current&&clearTimeout(ge.current),b(0),R(!1),i("idle"),e(!0),s("galaxy"),o(null),E(null),U(null),q(!1)},[]),ie=ee.useCallback(()=>{k(!1),Y(!1),f(!1),p(""),y(""),E(null),u(!0),U(null),_(!1),q(!1),setTimeout(()=>{s("galaxy"),o(null),u(!1),_(!0)},1450)},[]),me=ee.useCallback(()=>{f(!1),_(!0),s("starsystem"),requestAnimationFrame(()=>{k(!0),Y(!0),u(!1)}),q(!1)},[]),de=ee.useCallback(()=>{u(!1)},[]),Te=ee.useCallback(P=>{E(A=>A===P?null:P),D(!1)},[]),ue=ee.useCallback(()=>{E(null)},[]),Ie=ee.useCallback(()=>{E(null),D(!1)},[]),Ke=ee.useCallback(()=>{i("complete"),e(!1)},[]),{visibleLabels:F,coreScreen:rt,coreLabel:Oe}=Tb(ae,r==="galaxy"&&!t,l),Be=ee.useCallback(P=>{ae.current=P},[]),Le=ee.useCallback(P=>{c(P)},[]),je=ee.useCallback((P,A,G)=>{f(P),P&&A?(p(A),y(G||"")):P||(p(""),y(""))},[]),Ue=ee.useCallback(P=>{r==="starsystem"||H||(f(!1),p(""),y(""),u(!0),o(P),q(!0),D(!1),U(P))},[r,H]);return L.jsxs("div",{className:"relative w-full h-full overflow-hidden bg-[#080404]",children:[L.jsx(Jb,{loading:t,transitionPhase:n,viewMode:r,onViewModeChange:s,onSelectStar:o,onCameraReady:Be,onRotationUpdate:Le,slowRotation:d||H,zoomToStarId:W,onZoomComplete:de,onGalaxyHidden:me,reverseWarping:M,onReverseComplete:J,onWarpComplete:Ke}),H&&L.jsx("div",{className:"absolute inset-0 z-[5] pointer-events-none transition-opacity duration-1000",style:{backdropFilter:"blur(4px) brightness(0.75)",WebkitBackdropFilter:"blur(4px) brightness(0.75)",opacity:N?1:0}}),t&&L.jsx(eT,{transitionPhase:n,onEnterClick:j}),!t&&L.jsxs(L.Fragment,{children:[L.jsxs("div",{style:{opacity:w,transition:"opacity 650ms ease-in-out",pointerEvents:w>.05?"auto":"none"},children:[r==="galaxy"&&!H&&!v&&!M&&L.jsxs(L.Fragment,{children:[Oe&&L.jsx(Wm,{label:Oe,coreScreen:rt,onClick:Ue,onHoverChange:je},"galactic-core"),F.map(P=>L.jsx(Wm,{label:P,coreScreen:rt,onClick:Ue,onHoverChange:je},P.entry.id))]}),r==="galaxy"&&!M&&L.jsx("div",{className:"absolute top-0 left-0 right-0 z-20 pointer-events-none flex flex-col items-center pt-5",children:x==="zh"?L.jsx(L.Fragment,{children:L.jsx("h1",{className:"font-noto text-sm tracking-[0.25em] font-bold",style:{color:"rgba(232,80,58,0.60)",textShadow:"0 0 12px rgba(220,60,30,0.25)"},children:"银河系"})}):L.jsx(L.Fragment,{children:L.jsx("h1",{className:"font-orbitron text-sm tracking-[0.35em] uppercase",style:{color:"rgba(232,80,58,0.60)",textShadow:"0 0 12px rgba(220,60,30,0.25)"},children:"MILKY WAY"})})})]}),!M&&L.jsx(zT,{visibleLabels:r==="galaxy"?F:[],coreScreen:rt,coreLabel:r==="galaxy"?Oe:null,onReturn:r==="galaxy"?Q:ie,externalHoveredName:h,externalHoveredNameCN:m}),r==="starsystem"&&a&&a!=="galactic-core"&&L.jsx(PT,{starId:a,visible:g,lang:x,onPlanetClick:Te,onStarClick:Ie}),r==="starsystem"&&a==="galactic-core"&&L.jsx(UT,{visible:g}),L.jsx(yT,{viewMode:r,selectedStar:a,visible:X,selectedPlanetId:T,onPlanetSelect:Te,onPlanetDeselect:ue,lang:x,onLangChange:S,sidebarCollapsed:O,onSidebarCollapsedChange:D})]})]})}Ou.createRoot(document.getElementById("root")).render(L.jsx(o_.StrictMode,{children:L.jsx(BT,{})}));
