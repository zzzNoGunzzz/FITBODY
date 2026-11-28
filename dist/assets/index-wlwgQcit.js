(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const u of c.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(o){if(o.ep)return;o.ep=!0;const c=t(o);fetch(o.href,c)}})();function b_(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Cu={exports:{}},pt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xp;function R_(){if(Xp)return pt;Xp=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),c=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),y=Symbol.iterator;function g(I){return I===null||typeof I!="object"?null:(I=y&&I[y]||I["@@iterator"],typeof I=="function"?I:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,N={};function v(I,re,Ne){this.props=I,this.context=re,this.refs=N,this.updater=Ne||S}v.prototype.isReactComponent={},v.prototype.setState=function(I,re){if(typeof I!="object"&&typeof I!="function"&&I!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,I,re,"setState")},v.prototype.forceUpdate=function(I){this.updater.enqueueForceUpdate(this,I,"forceUpdate")};function _(){}_.prototype=v.prototype;function P(I,re,Ne){this.props=I,this.context=re,this.refs=N,this.updater=Ne||S}var F=P.prototype=new _;F.constructor=P,E(F,v.prototype),F.isPureReactComponent=!0;var b=Array.isArray,U=Object.prototype.hasOwnProperty,L={current:null},M={key:!0,ref:!0,__self:!0,__source:!0};function R(I,re,Ne){var oe,ge={},Me=null,Ue=null;if(re!=null)for(oe in re.ref!==void 0&&(Ue=re.ref),re.key!==void 0&&(Me=""+re.key),re)U.call(re,oe)&&!M.hasOwnProperty(oe)&&(ge[oe]=re[oe]);var _e=arguments.length-2;if(_e===1)ge.children=Ne;else if(1<_e){for(var ze=Array(_e),yt=0;yt<_e;yt++)ze[yt]=arguments[yt+2];ge.children=ze}if(I&&I.defaultProps)for(oe in _e=I.defaultProps,_e)ge[oe]===void 0&&(ge[oe]=_e[oe]);return{$$typeof:s,type:I,key:Me,ref:Ue,props:ge,_owner:L.current}}function G(I,re){return{$$typeof:s,type:I.type,key:re,ref:I.ref,props:I.props,_owner:I._owner}}function H(I){return typeof I=="object"&&I!==null&&I.$$typeof===s}function X(I){var re={"=":"=0",":":"=2"};return"$"+I.replace(/[=:]/g,function(Ne){return re[Ne]})}var Z=/\/+/g;function J(I,re){return typeof I=="object"&&I!==null&&I.key!=null?X(""+I.key):re.toString(36)}function z(I,re,Ne,oe,ge){var Me=typeof I;(Me==="undefined"||Me==="boolean")&&(I=null);var Ue=!1;if(I===null)Ue=!0;else switch(Me){case"string":case"number":Ue=!0;break;case"object":switch(I.$$typeof){case s:case e:Ue=!0}}if(Ue)return Ue=I,ge=ge(Ue),I=oe===""?"."+J(Ue,0):oe,b(ge)?(Ne="",I!=null&&(Ne=I.replace(Z,"$&/")+"/"),z(ge,re,Ne,"",function(yt){return yt})):ge!=null&&(H(ge)&&(ge=G(ge,Ne+(!ge.key||Ue&&Ue.key===ge.key?"":(""+ge.key).replace(Z,"$&/")+"/")+I)),re.push(ge)),1;if(Ue=0,oe=oe===""?".":oe+":",b(I))for(var _e=0;_e<I.length;_e++){Me=I[_e];var ze=oe+J(Me,_e);Ue+=z(Me,re,Ne,ze,ge)}else if(ze=g(I),typeof ze=="function")for(I=ze.call(I),_e=0;!(Me=I.next()).done;)Me=Me.value,ze=oe+J(Me,_e++),Ue+=z(Me,re,Ne,ze,ge);else if(Me==="object")throw re=String(I),Error("Objects are not valid as a React child (found: "+(re==="[object Object]"?"object with keys {"+Object.keys(I).join(", ")+"}":re)+"). If you meant to render a collection of children, use an array instead.");return Ue}function k(I,re,Ne){if(I==null)return I;var oe=[],ge=0;return z(I,oe,"","",function(Me){return re.call(Ne,Me,ge++)}),oe}function ae(I){if(I._status===-1){var re=I._result;re=re(),re.then(function(Ne){(I._status===0||I._status===-1)&&(I._status=1,I._result=Ne)},function(Ne){(I._status===0||I._status===-1)&&(I._status=2,I._result=Ne)}),I._status===-1&&(I._status=0,I._result=re)}if(I._status===1)return I._result.default;throw I._result}var K={current:null},ee={transition:null},$={ReactCurrentDispatcher:K,ReactCurrentBatchConfig:ee,ReactCurrentOwner:L};function Q(){throw Error("act(...) is not supported in production builds of React.")}return pt.Children={map:k,forEach:function(I,re,Ne){k(I,function(){re.apply(this,arguments)},Ne)},count:function(I){var re=0;return k(I,function(){re++}),re},toArray:function(I){return k(I,function(re){return re})||[]},only:function(I){if(!H(I))throw Error("React.Children.only expected to receive a single React element child.");return I}},pt.Component=v,pt.Fragment=t,pt.Profiler=o,pt.PureComponent=P,pt.StrictMode=r,pt.Suspense=m,pt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=$,pt.act=Q,pt.cloneElement=function(I,re,Ne){if(I==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+I+".");var oe=E({},I.props),ge=I.key,Me=I.ref,Ue=I._owner;if(re!=null){if(re.ref!==void 0&&(Me=re.ref,Ue=L.current),re.key!==void 0&&(ge=""+re.key),I.type&&I.type.defaultProps)var _e=I.type.defaultProps;for(ze in re)U.call(re,ze)&&!M.hasOwnProperty(ze)&&(oe[ze]=re[ze]===void 0&&_e!==void 0?_e[ze]:re[ze])}var ze=arguments.length-2;if(ze===1)oe.children=Ne;else if(1<ze){_e=Array(ze);for(var yt=0;yt<ze;yt++)_e[yt]=arguments[yt+2];oe.children=_e}return{$$typeof:s,type:I.type,key:ge,ref:Me,props:oe,_owner:Ue}},pt.createContext=function(I){return I={$$typeof:u,_currentValue:I,_currentValue2:I,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},I.Provider={$$typeof:c,_context:I},I.Consumer=I},pt.createElement=R,pt.createFactory=function(I){var re=R.bind(null,I);return re.type=I,re},pt.createRef=function(){return{current:null}},pt.forwardRef=function(I){return{$$typeof:d,render:I}},pt.isValidElement=H,pt.lazy=function(I){return{$$typeof:x,_payload:{_status:-1,_result:I},_init:ae}},pt.memo=function(I,re){return{$$typeof:p,type:I,compare:re===void 0?null:re}},pt.startTransition=function(I){var re=ee.transition;ee.transition={};try{I()}finally{ee.transition=re}},pt.unstable_act=Q,pt.useCallback=function(I,re){return K.current.useCallback(I,re)},pt.useContext=function(I){return K.current.useContext(I)},pt.useDebugValue=function(){},pt.useDeferredValue=function(I){return K.current.useDeferredValue(I)},pt.useEffect=function(I,re){return K.current.useEffect(I,re)},pt.useId=function(){return K.current.useId()},pt.useImperativeHandle=function(I,re,Ne){return K.current.useImperativeHandle(I,re,Ne)},pt.useInsertionEffect=function(I,re){return K.current.useInsertionEffect(I,re)},pt.useLayoutEffect=function(I,re){return K.current.useLayoutEffect(I,re)},pt.useMemo=function(I,re){return K.current.useMemo(I,re)},pt.useReducer=function(I,re,Ne){return K.current.useReducer(I,re,Ne)},pt.useRef=function(I){return K.current.useRef(I)},pt.useState=function(I){return K.current.useState(I)},pt.useSyncExternalStore=function(I,re,Ne){return K.current.useSyncExternalStore(I,re,Ne)},pt.useTransition=function(){return K.current.useTransition()},pt.version="18.3.1",pt}var qp;function tg(){return qp||(qp=1,Cu.exports=R_()),Cu.exports}var St=tg();const C=b_(St);var al={},bu={exports:{}},Wn={},Ru={exports:{}},Pu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yp;function P_(){return Yp||(Yp=1,(function(s){function e(ee,$){var Q=ee.length;ee.push($);e:for(;0<Q;){var I=Q-1>>>1,re=ee[I];if(0<o(re,$))ee[I]=$,ee[Q]=re,Q=I;else break e}}function t(ee){return ee.length===0?null:ee[0]}function r(ee){if(ee.length===0)return null;var $=ee[0],Q=ee.pop();if(Q!==$){ee[0]=Q;e:for(var I=0,re=ee.length,Ne=re>>>1;I<Ne;){var oe=2*(I+1)-1,ge=ee[oe],Me=oe+1,Ue=ee[Me];if(0>o(ge,Q))Me<re&&0>o(Ue,ge)?(ee[I]=Ue,ee[Me]=Q,I=Me):(ee[I]=ge,ee[oe]=Q,I=oe);else if(Me<re&&0>o(Ue,Q))ee[I]=Ue,ee[Me]=Q,I=Me;else break e}}return $}function o(ee,$){var Q=ee.sortIndex-$.sortIndex;return Q!==0?Q:ee.id-$.id}if(typeof performance=="object"&&typeof performance.now=="function"){var c=performance;s.unstable_now=function(){return c.now()}}else{var u=Date,d=u.now();s.unstable_now=function(){return u.now()-d}}var m=[],p=[],x=1,y=null,g=3,S=!1,E=!1,N=!1,v=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function F(ee){for(var $=t(p);$!==null;){if($.callback===null)r(p);else if($.startTime<=ee)r(p),$.sortIndex=$.expirationTime,e(m,$);else break;$=t(p)}}function b(ee){if(N=!1,F(ee),!E)if(t(m)!==null)E=!0,ae(U);else{var $=t(p);$!==null&&K(b,$.startTime-ee)}}function U(ee,$){E=!1,N&&(N=!1,_(R),R=-1),S=!0;var Q=g;try{for(F($),y=t(m);y!==null&&(!(y.expirationTime>$)||ee&&!X());){var I=y.callback;if(typeof I=="function"){y.callback=null,g=y.priorityLevel;var re=I(y.expirationTime<=$);$=s.unstable_now(),typeof re=="function"?y.callback=re:y===t(m)&&r(m),F($)}else r(m);y=t(m)}if(y!==null)var Ne=!0;else{var oe=t(p);oe!==null&&K(b,oe.startTime-$),Ne=!1}return Ne}finally{y=null,g=Q,S=!1}}var L=!1,M=null,R=-1,G=5,H=-1;function X(){return!(s.unstable_now()-H<G)}function Z(){if(M!==null){var ee=s.unstable_now();H=ee;var $=!0;try{$=M(!0,ee)}finally{$?J():(L=!1,M=null)}}else L=!1}var J;if(typeof P=="function")J=function(){P(Z)};else if(typeof MessageChannel<"u"){var z=new MessageChannel,k=z.port2;z.port1.onmessage=Z,J=function(){k.postMessage(null)}}else J=function(){v(Z,0)};function ae(ee){M=ee,L||(L=!0,J())}function K(ee,$){R=v(function(){ee(s.unstable_now())},$)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(ee){ee.callback=null},s.unstable_continueExecution=function(){E||S||(E=!0,ae(U))},s.unstable_forceFrameRate=function(ee){0>ee||125<ee?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):G=0<ee?Math.floor(1e3/ee):5},s.unstable_getCurrentPriorityLevel=function(){return g},s.unstable_getFirstCallbackNode=function(){return t(m)},s.unstable_next=function(ee){switch(g){case 1:case 2:case 3:var $=3;break;default:$=g}var Q=g;g=$;try{return ee()}finally{g=Q}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(ee,$){switch(ee){case 1:case 2:case 3:case 4:case 5:break;default:ee=3}var Q=g;g=ee;try{return $()}finally{g=Q}},s.unstable_scheduleCallback=function(ee,$,Q){var I=s.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?I+Q:I):Q=I,ee){case 1:var re=-1;break;case 2:re=250;break;case 5:re=1073741823;break;case 4:re=1e4;break;default:re=5e3}return re=Q+re,ee={id:x++,callback:$,priorityLevel:ee,startTime:Q,expirationTime:re,sortIndex:-1},Q>I?(ee.sortIndex=Q,e(p,ee),t(m)===null&&ee===t(p)&&(N?(_(R),R=-1):N=!0,K(b,Q-I))):(ee.sortIndex=re,e(m,ee),E||S||(E=!0,ae(U))),ee},s.unstable_shouldYield=X,s.unstable_wrapCallback=function(ee){var $=g;return function(){var Q=g;g=$;try{return ee.apply(this,arguments)}finally{g=Q}}}})(Pu)),Pu}var Kp;function N_(){return Kp||(Kp=1,Ru.exports=P_()),Ru.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $p;function D_(){if($p)return Wn;$p=1;var s=tg(),e=N_();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function c(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),m=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,x={},y={};function g(n){return m.call(y,n)?!0:m.call(x,n)?!1:p.test(n)?y[n]=!0:(x[n]=!0,!1)}function S(n,i,a,l){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return l?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,i,a,l){if(i===null||typeof i>"u"||S(n,i,a,l))return!0;if(l)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function N(n,i,a,l,h,f,T){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=l,this.attributeNamespace=h,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=f,this.removeEmptyString=T}var v={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){v[n]=new N(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];v[i]=new N(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){v[n]=new N(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){v[n]=new N(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){v[n]=new N(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){v[n]=new N(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){v[n]=new N(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){v[n]=new N(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){v[n]=new N(n,5,!1,n.toLowerCase(),null,!1,!1)});var _=/[\-:]([a-z])/g;function P(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(_,P);v[i]=new N(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(_,P);v[i]=new N(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(_,P);v[i]=new N(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){v[n]=new N(n,1,!1,n.toLowerCase(),null,!1,!1)}),v.xlinkHref=new N("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){v[n]=new N(n,1,!1,n.toLowerCase(),null,!0,!0)});function F(n,i,a,l){var h=v.hasOwnProperty(i)?v[i]:null;(h!==null?h.type!==0:l||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,a,h,l)&&(a=null),l||h===null?g(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):h.mustUseProperty?n[h.propertyName]=a===null?h.type===3?!1:"":a:(i=h.attributeName,l=h.attributeNamespace,a===null?n.removeAttribute(i):(h=h.type,a=h===3||h===4&&a===!0?"":""+a,l?n.setAttributeNS(l,i,a):n.setAttribute(i,a))))}var b=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,U=Symbol.for("react.element"),L=Symbol.for("react.portal"),M=Symbol.for("react.fragment"),R=Symbol.for("react.strict_mode"),G=Symbol.for("react.profiler"),H=Symbol.for("react.provider"),X=Symbol.for("react.context"),Z=Symbol.for("react.forward_ref"),J=Symbol.for("react.suspense"),z=Symbol.for("react.suspense_list"),k=Symbol.for("react.memo"),ae=Symbol.for("react.lazy"),K=Symbol.for("react.offscreen"),ee=Symbol.iterator;function $(n){return n===null||typeof n!="object"?null:(n=ee&&n[ee]||n["@@iterator"],typeof n=="function"?n:null)}var Q=Object.assign,I;function re(n){if(I===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);I=i&&i[1]||""}return`
`+I+n}var Ne=!1;function oe(n,i){if(!n||Ne)return"";Ne=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ue){var l=ue}Reflect.construct(n,[],i)}else{try{i.call()}catch(ue){l=ue}n.call(i.prototype)}else{try{throw Error()}catch(ue){l=ue}n()}}catch(ue){if(ue&&l&&typeof ue.stack=="string"){for(var h=ue.stack.split(`
`),f=l.stack.split(`
`),T=h.length-1,O=f.length-1;1<=T&&0<=O&&h[T]!==f[O];)O--;for(;1<=T&&0<=O;T--,O--)if(h[T]!==f[O]){if(T!==1||O!==1)do if(T--,O--,0>O||h[T]!==f[O]){var W=`
`+h[T].replace(" at new "," at ");return n.displayName&&W.includes("<anonymous>")&&(W=W.replace("<anonymous>",n.displayName)),W}while(1<=T&&0<=O);break}}}finally{Ne=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?re(n):""}function ge(n){switch(n.tag){case 5:return re(n.type);case 16:return re("Lazy");case 13:return re("Suspense");case 19:return re("SuspenseList");case 0:case 2:case 15:return n=oe(n.type,!1),n;case 11:return n=oe(n.type.render,!1),n;case 1:return n=oe(n.type,!0),n;default:return""}}function Me(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case M:return"Fragment";case L:return"Portal";case G:return"Profiler";case R:return"StrictMode";case J:return"Suspense";case z:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case X:return(n.displayName||"Context")+".Consumer";case H:return(n._context.displayName||"Context")+".Provider";case Z:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case k:return i=n.displayName||null,i!==null?i:Me(n.type)||"Memo";case ae:i=n._payload,n=n._init;try{return Me(n(i))}catch{}}return null}function Ue(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Me(i);case 8:return i===R?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function _e(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function ze(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function yt(n){var i=ze(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),l=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var h=a.get,f=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return h.call(this)},set:function(T){l=""+T,f.call(this,T)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return l},setValue:function(T){l=""+T},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function je(n){n._valueTracker||(n._valueTracker=yt(n))}function Et(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),l="";return n&&(l=ze(n)?n.checked?"true":"false":n.value),n=l,n!==a?(i.setValue(n),!0):!1}function Tt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function ht(n,i){var a=i.checked;return Q({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function tn(n,i){var a=i.defaultValue==null?"":i.defaultValue,l=i.checked!=null?i.checked:i.defaultChecked;a=_e(i.value!=null?i.value:a),n._wrapperState={initialChecked:l,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function $t(n,i){i=i.checked,i!=null&&F(n,"checked",i,!1)}function pn(n,i){$t(n,i);var a=_e(i.value),l=i.type;if(a!=null)l==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(l==="submit"||l==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?kn(n,i.type,a):i.hasOwnProperty("defaultValue")&&kn(n,i.type,_e(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Ft(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var l=i.type;if(!(l!=="submit"&&l!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function kn(n,i,a){(i!=="number"||Tt(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var zt=Array.isArray;function sn(n,i,a,l){if(n=n.options,i){i={};for(var h=0;h<a.length;h++)i["$"+a[h]]=!0;for(a=0;a<n.length;a++)h=i.hasOwnProperty("$"+n[a].value),n[a].selected!==h&&(n[a].selected=h),h&&l&&(n[a].defaultSelected=!0)}else{for(a=""+_e(a),i=null,h=0;h<n.length;h++){if(n[h].value===a){n[h].selected=!0,l&&(n[h].defaultSelected=!0);return}i!==null||n[h].disabled||(i=n[h])}i!==null&&(i.selected=!0)}}function Tn(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return Q({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Dn(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(zt(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:_e(a)}}function Y(n,i){var a=_e(i.value),l=_e(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),l!=null&&(n.defaultValue=""+l)}function Ln(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function Lt(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Dt(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?Lt(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Le,Zt=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,l,h){MSApp.execUnsafeLocalFunction(function(){return n(i,a,l,h)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Le=Le||document.createElement("div"),Le.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Le.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function Je(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var nt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},D=["Webkit","ms","Moz","O"];Object.keys(nt).forEach(function(n){D.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),nt[i]=nt[n]})});function w(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||nt.hasOwnProperty(n)&&nt[n]?(""+i).trim():i+"px"}function ne(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var l=a.indexOf("--")===0,h=w(a,i[a],l);a==="float"&&(a="cssFloat"),l?n.setProperty(a,h):n[a]=h}}var Se=Q({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function me(n,i){if(i){if(Se[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function Ce(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pe=null;function de(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var fe=null,we=null,B=null;function pe(n){if(n=va(n)){if(typeof fe!="function")throw Error(t(280));var i=n.stateNode;i&&(i=So(i),fe(n.stateNode,n.type,i))}}function he(n){we?B?B.push(n):B=[n]:we=n}function Re(){if(we){var n=we,i=B;if(B=we=null,pe(n),i)for(n=0;n<i.length;n++)pe(i[n])}}function Te(n,i){return n(i)}function be(){}var Ke=!1;function ct(n,i,a){if(Ke)return n(i,a);Ke=!0;try{return Te(n,i,a)}finally{Ke=!1,(we!==null||B!==null)&&(be(),Re())}}function ye(n,i){var a=n.stateNode;if(a===null)return null;var l=So(a);if(l===null)return null;a=l[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(n=n.type,l=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!l;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var Qe=!1;if(d)try{var st={};Object.defineProperty(st,"passive",{get:function(){Qe=!0}}),window.addEventListener("test",st,st),window.removeEventListener("test",st,st)}catch{Qe=!1}function Oe(n,i,a,l,h,f,T,O,W){var ue=Array.prototype.slice.call(arguments,3);try{i.apply(a,ue)}catch(xe){this.onError(xe)}}var _t=!1,Xt=null,$n=!1,ss=null,Js={onError:function(n){_t=!0,Xt=n}};function Ql(n,i,a,l,h,f,T,O,W){_t=!1,Xt=null,Oe.apply(Js,arguments)}function to(n,i,a,l,h,f,T,O,W){if(Ql.apply(this,arguments),_t){if(_t){var ue=Xt;_t=!1,Xt=null}else throw Error(t(198));$n||($n=!0,ss=ue)}}function wi(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function Ai(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function as(n){if(wi(n)!==n)throw Error(t(188))}function no(n){var i=n.alternate;if(!i){if(i=wi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,l=i;;){var h=a.return;if(h===null)break;var f=h.alternate;if(f===null){if(l=h.return,l!==null){a=l;continue}break}if(h.child===f.child){for(f=h.child;f;){if(f===a)return as(h),n;if(f===l)return as(h),i;f=f.sibling}throw Error(t(188))}if(a.return!==l.return)a=h,l=f;else{for(var T=!1,O=h.child;O;){if(O===a){T=!0,a=h,l=f;break}if(O===l){T=!0,l=h,a=f;break}O=O.sibling}if(!T){for(O=f.child;O;){if(O===a){T=!0,a=f,l=h;break}if(O===l){T=!0,l=f,a=h;break}O=O.sibling}if(!T)throw Error(t(189))}}if(a.alternate!==l)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function js(n){return n=no(n),n!==null?Or(n):null}function Or(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Or(n);if(i!==null)return i;n=n.sibling}return null}var ea=e.unstable_scheduleCallback,ta=e.unstable_cancelCallback,kr=e.unstable_shouldYield,Jl=e.unstable_requestPaint,Ht=e.unstable_now,io=e.unstable_getCurrentPriorityLevel,na=e.unstable_ImmediatePriority,ro=e.unstable_UserBlockingPriority,os=e.unstable_NormalPriority,so=e.unstable_LowPriority,A=e.unstable_IdlePriority,V=null,le=null;function te(n){if(le&&typeof le.onCommitFiberRoot=="function")try{le.onCommitFiberRoot(V,n,void 0,(n.current.flags&128)===128)}catch{}}var j=Math.clz32?Math.clz32:De,Ie=Math.log,He=Math.LN2;function De(n){return n>>>=0,n===0?32:31-(Ie(n)/He|0)|0}var Fe=64,Ve=4194304;function it(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function ut(n,i){var a=n.pendingLanes;if(a===0)return 0;var l=0,h=n.suspendedLanes,f=n.pingedLanes,T=a&268435455;if(T!==0){var O=T&~h;O!==0?l=it(O):(f&=T,f!==0&&(l=it(f)))}else T=a&~h,T!==0?l=it(T):f!==0&&(l=it(f));if(l===0)return 0;if(i!==0&&i!==l&&(i&h)===0&&(h=l&-l,f=i&-i,h>=f||h===16&&(f&4194240)!==0))return i;if((l&4)!==0&&(l|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=l;0<i;)a=31-j(i),h=1<<a,l|=n[a],i&=~h;return l}function We(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ft(n,i){for(var a=n.suspendedLanes,l=n.pingedLanes,h=n.expirationTimes,f=n.pendingLanes;0<f;){var T=31-j(f),O=1<<T,W=h[T];W===-1?((O&a)===0||(O&l)!==0)&&(h[T]=We(O,i)):W<=i&&(n.expiredLanes|=O),f&=~O}}function Gt(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Pt(){var n=Fe;return Fe<<=1,(Fe&4194240)===0&&(Fe=64),n}function bt(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function Qt(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-j(i),n[i]=a}function Xe(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var l=n.eventTimes;for(n=n.expirationTimes;0<a;){var h=31-j(a),f=1<<h;i[h]=0,l[h]=-1,n[h]=-1,a&=~f}}function an(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var l=31-j(a),h=1<<l;h&i|n[l]&i&&(n[l]|=i),a&=~h}}var $e=0;function Ci(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var on,or,hi,bi,gt,jt=!1,wn=[],wt=null,It=null,mn=null,lr=new Map,ia=new Map,cr=[],Zg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Cd(n,i){switch(n){case"focusin":case"focusout":wt=null;break;case"dragenter":case"dragleave":It=null;break;case"mouseover":case"mouseout":mn=null;break;case"pointerover":case"pointerout":lr.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":ia.delete(i.pointerId)}}function ra(n,i,a,l,h,f){return n===null||n.nativeEvent!==f?(n={blockedOn:i,domEventName:a,eventSystemFlags:l,nativeEvent:f,targetContainers:[h]},i!==null&&(i=va(i),i!==null&&or(i)),n):(n.eventSystemFlags|=l,i=n.targetContainers,h!==null&&i.indexOf(h)===-1&&i.push(h),n)}function Qg(n,i,a,l,h){switch(i){case"focusin":return wt=ra(wt,n,i,a,l,h),!0;case"dragenter":return It=ra(It,n,i,a,l,h),!0;case"mouseover":return mn=ra(mn,n,i,a,l,h),!0;case"pointerover":var f=h.pointerId;return lr.set(f,ra(lr.get(f)||null,n,i,a,l,h)),!0;case"gotpointercapture":return f=h.pointerId,ia.set(f,ra(ia.get(f)||null,n,i,a,l,h)),!0}return!1}function bd(n){var i=Br(n.target);if(i!==null){var a=wi(i);if(a!==null){if(i=a.tag,i===13){if(i=Ai(a),i!==null){n.blockedOn=i,gt(n.priority,function(){hi(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function ao(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=ec(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var l=new a.constructor(a.type,a);Pe=l,a.target.dispatchEvent(l),Pe=null}else return i=va(a),i!==null&&or(i),n.blockedOn=a,!1;i.shift()}return!0}function Rd(n,i,a){ao(n)&&a.delete(i)}function Jg(){jt=!1,wt!==null&&ao(wt)&&(wt=null),It!==null&&ao(It)&&(It=null),mn!==null&&ao(mn)&&(mn=null),lr.forEach(Rd),ia.forEach(Rd)}function sa(n,i){n.blockedOn===i&&(n.blockedOn=null,jt||(jt=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Jg)))}function aa(n){function i(h){return sa(h,n)}if(0<wn.length){sa(wn[0],n);for(var a=1;a<wn.length;a++){var l=wn[a];l.blockedOn===n&&(l.blockedOn=null)}}for(wt!==null&&sa(wt,n),It!==null&&sa(It,n),mn!==null&&sa(mn,n),lr.forEach(i),ia.forEach(i),a=0;a<cr.length;a++)l=cr[a],l.blockedOn===n&&(l.blockedOn=null);for(;0<cr.length&&(a=cr[0],a.blockedOn===null);)bd(a),a.blockedOn===null&&cr.shift()}var ls=b.ReactCurrentBatchConfig,oo=!0;function jg(n,i,a,l){var h=$e,f=ls.transition;ls.transition=null;try{$e=1,jl(n,i,a,l)}finally{$e=h,ls.transition=f}}function e0(n,i,a,l){var h=$e,f=ls.transition;ls.transition=null;try{$e=4,jl(n,i,a,l)}finally{$e=h,ls.transition=f}}function jl(n,i,a,l){if(oo){var h=ec(n,i,a,l);if(h===null)_c(n,i,l,lo,a),Cd(n,l);else if(Qg(h,n,i,a,l))l.stopPropagation();else if(Cd(n,l),i&4&&-1<Zg.indexOf(n)){for(;h!==null;){var f=va(h);if(f!==null&&on(f),f=ec(n,i,a,l),f===null&&_c(n,i,l,lo,a),f===h)break;h=f}h!==null&&l.stopPropagation()}else _c(n,i,l,null,a)}}var lo=null;function ec(n,i,a,l){if(lo=null,n=de(l),n=Br(n),n!==null)if(i=wi(n),i===null)n=null;else if(a=i.tag,a===13){if(n=Ai(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return lo=n,null}function Pd(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(io()){case na:return 1;case ro:return 4;case os:case so:return 16;case A:return 536870912;default:return 16}default:return 16}}var ur=null,tc=null,co=null;function Nd(){if(co)return co;var n,i=tc,a=i.length,l,h="value"in ur?ur.value:ur.textContent,f=h.length;for(n=0;n<a&&i[n]===h[n];n++);var T=a-n;for(l=1;l<=T&&i[a-l]===h[f-l];l++);return co=h.slice(n,1<l?1-l:void 0)}function uo(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function ho(){return!0}function Dd(){return!1}function Zn(n){function i(a,l,h,f,T){this._reactName=a,this._targetInst=h,this.type=l,this.nativeEvent=f,this.target=T,this.currentTarget=null;for(var O in n)n.hasOwnProperty(O)&&(a=n[O],this[O]=a?a(f):f[O]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?ho:Dd,this.isPropagationStopped=Dd,this}return Q(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=ho)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=ho)},persist:function(){},isPersistent:ho}),i}var cs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},nc=Zn(cs),oa=Q({},cs,{view:0,detail:0}),t0=Zn(oa),ic,rc,la,fo=Q({},oa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ac,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==la&&(la&&n.type==="mousemove"?(ic=n.screenX-la.screenX,rc=n.screenY-la.screenY):rc=ic=0,la=n),ic)},movementY:function(n){return"movementY"in n?n.movementY:rc}}),Ld=Zn(fo),n0=Q({},fo,{dataTransfer:0}),i0=Zn(n0),r0=Q({},oa,{relatedTarget:0}),sc=Zn(r0),s0=Q({},cs,{animationName:0,elapsedTime:0,pseudoElement:0}),a0=Zn(s0),o0=Q({},cs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),l0=Zn(o0),c0=Q({},cs,{data:0}),Id=Zn(c0),u0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},h0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},d0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function f0(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=d0[n])?!!i[n]:!1}function ac(){return f0}var p0=Q({},oa,{key:function(n){if(n.key){var i=u0[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=uo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?h0[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ac,charCode:function(n){return n.type==="keypress"?uo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?uo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),m0=Zn(p0),g0=Q({},fo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ud=Zn(g0),_0=Q({},oa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ac}),v0=Zn(_0),x0=Q({},cs,{propertyName:0,elapsedTime:0,pseudoElement:0}),y0=Zn(x0),S0=Q({},fo,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),M0=Zn(S0),E0=[9,13,27,32],oc=d&&"CompositionEvent"in window,ca=null;d&&"documentMode"in document&&(ca=document.documentMode);var T0=d&&"TextEvent"in window&&!ca,Fd=d&&(!oc||ca&&8<ca&&11>=ca),Od=" ",kd=!1;function Bd(n,i){switch(n){case"keyup":return E0.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function zd(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var us=!1;function w0(n,i){switch(n){case"compositionend":return zd(i);case"keypress":return i.which!==32?null:(kd=!0,Od);case"textInput":return n=i.data,n===Od&&kd?null:n;default:return null}}function A0(n,i){if(us)return n==="compositionend"||!oc&&Bd(n,i)?(n=Nd(),co=tc=ur=null,us=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Fd&&i.locale!=="ko"?null:i.data;default:return null}}var C0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Hd(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!C0[n.type]:i==="textarea"}function Gd(n,i,a,l){he(l),i=vo(i,"onChange"),0<i.length&&(a=new nc("onChange","change",null,a,l),n.push({event:a,listeners:i}))}var ua=null,ha=null;function b0(n){of(n,0)}function po(n){var i=ms(n);if(Et(i))return n}function R0(n,i){if(n==="change")return i}var Vd=!1;if(d){var lc;if(d){var cc="oninput"in document;if(!cc){var Wd=document.createElement("div");Wd.setAttribute("oninput","return;"),cc=typeof Wd.oninput=="function"}lc=cc}else lc=!1;Vd=lc&&(!document.documentMode||9<document.documentMode)}function Xd(){ua&&(ua.detachEvent("onpropertychange",qd),ha=ua=null)}function qd(n){if(n.propertyName==="value"&&po(ha)){var i=[];Gd(i,ha,n,de(n)),ct(b0,i)}}function P0(n,i,a){n==="focusin"?(Xd(),ua=i,ha=a,ua.attachEvent("onpropertychange",qd)):n==="focusout"&&Xd()}function N0(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return po(ha)}function D0(n,i){if(n==="click")return po(i)}function L0(n,i){if(n==="input"||n==="change")return po(i)}function I0(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var di=typeof Object.is=="function"?Object.is:I0;function da(n,i){if(di(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),l=Object.keys(i);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var h=a[l];if(!m.call(i,h)||!di(n[h],i[h]))return!1}return!0}function Yd(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Kd(n,i){var a=Yd(n);n=0;for(var l;a;){if(a.nodeType===3){if(l=n+a.textContent.length,n<=i&&l>=i)return{node:a,offset:i-n};n=l}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Yd(a)}}function $d(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?$d(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Zd(){for(var n=window,i=Tt();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Tt(n.document)}return i}function uc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function U0(n){var i=Zd(),a=n.focusedElem,l=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&$d(a.ownerDocument.documentElement,a)){if(l!==null&&uc(a)){if(i=l.start,n=l.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var h=a.textContent.length,f=Math.min(l.start,h);l=l.end===void 0?f:Math.min(l.end,h),!n.extend&&f>l&&(h=l,l=f,f=h),h=Kd(a,f);var T=Kd(a,l);h&&T&&(n.rangeCount!==1||n.anchorNode!==h.node||n.anchorOffset!==h.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(i=i.createRange(),i.setStart(h.node,h.offset),n.removeAllRanges(),f>l?(n.addRange(i),n.extend(T.node,T.offset)):(i.setEnd(T.node,T.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var F0=d&&"documentMode"in document&&11>=document.documentMode,hs=null,hc=null,fa=null,dc=!1;function Qd(n,i,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;dc||hs==null||hs!==Tt(l)||(l=hs,"selectionStart"in l&&uc(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),fa&&da(fa,l)||(fa=l,l=vo(hc,"onSelect"),0<l.length&&(i=new nc("onSelect","select",null,i,a),n.push({event:i,listeners:l}),i.target=hs)))}function mo(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var ds={animationend:mo("Animation","AnimationEnd"),animationiteration:mo("Animation","AnimationIteration"),animationstart:mo("Animation","AnimationStart"),transitionend:mo("Transition","TransitionEnd")},fc={},Jd={};d&&(Jd=document.createElement("div").style,"AnimationEvent"in window||(delete ds.animationend.animation,delete ds.animationiteration.animation,delete ds.animationstart.animation),"TransitionEvent"in window||delete ds.transitionend.transition);function go(n){if(fc[n])return fc[n];if(!ds[n])return n;var i=ds[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in Jd)return fc[n]=i[a];return n}var jd=go("animationend"),ef=go("animationiteration"),tf=go("animationstart"),nf=go("transitionend"),rf=new Map,sf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function hr(n,i){rf.set(n,i),c(i,[n])}for(var pc=0;pc<sf.length;pc++){var mc=sf[pc],O0=mc.toLowerCase(),k0=mc[0].toUpperCase()+mc.slice(1);hr(O0,"on"+k0)}hr(jd,"onAnimationEnd"),hr(ef,"onAnimationIteration"),hr(tf,"onAnimationStart"),hr("dblclick","onDoubleClick"),hr("focusin","onFocus"),hr("focusout","onBlur"),hr(nf,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),c("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),c("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),c("onBeforeInput",["compositionend","keypress","textInput","paste"]),c("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var pa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),B0=new Set("cancel close invalid load scroll toggle".split(" ").concat(pa));function af(n,i,a){var l=n.type||"unknown-event";n.currentTarget=a,to(l,i,void 0,n),n.currentTarget=null}function of(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var l=n[a],h=l.event;l=l.listeners;e:{var f=void 0;if(i)for(var T=l.length-1;0<=T;T--){var O=l[T],W=O.instance,ue=O.currentTarget;if(O=O.listener,W!==f&&h.isPropagationStopped())break e;af(h,O,ue),f=W}else for(T=0;T<l.length;T++){if(O=l[T],W=O.instance,ue=O.currentTarget,O=O.listener,W!==f&&h.isPropagationStopped())break e;af(h,O,ue),f=W}}}if($n)throw n=ss,$n=!1,ss=null,n}function kt(n,i){var a=i[Ec];a===void 0&&(a=i[Ec]=new Set);var l=n+"__bubble";a.has(l)||(lf(i,n,2,!1),a.add(l))}function gc(n,i,a){var l=0;i&&(l|=4),lf(a,n,l,i)}var _o="_reactListening"+Math.random().toString(36).slice(2);function ma(n){if(!n[_o]){n[_o]=!0,r.forEach(function(a){a!=="selectionchange"&&(B0.has(a)||gc(a,!1,n),gc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[_o]||(i[_o]=!0,gc("selectionchange",!1,i))}}function lf(n,i,a,l){switch(Pd(i)){case 1:var h=jg;break;case 4:h=e0;break;default:h=jl}a=h.bind(null,i,a,n),h=void 0,!Qe||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(h=!0),l?h!==void 0?n.addEventListener(i,a,{capture:!0,passive:h}):n.addEventListener(i,a,!0):h!==void 0?n.addEventListener(i,a,{passive:h}):n.addEventListener(i,a,!1)}function _c(n,i,a,l,h){var f=l;if((i&1)===0&&(i&2)===0&&l!==null)e:for(;;){if(l===null)return;var T=l.tag;if(T===3||T===4){var O=l.stateNode.containerInfo;if(O===h||O.nodeType===8&&O.parentNode===h)break;if(T===4)for(T=l.return;T!==null;){var W=T.tag;if((W===3||W===4)&&(W=T.stateNode.containerInfo,W===h||W.nodeType===8&&W.parentNode===h))return;T=T.return}for(;O!==null;){if(T=Br(O),T===null)return;if(W=T.tag,W===5||W===6){l=f=T;continue e}O=O.parentNode}}l=l.return}ct(function(){var ue=f,xe=de(a),Ee=[];e:{var ve=rf.get(n);if(ve!==void 0){var Be=nc,qe=n;switch(n){case"keypress":if(uo(a)===0)break e;case"keydown":case"keyup":Be=m0;break;case"focusin":qe="focus",Be=sc;break;case"focusout":qe="blur",Be=sc;break;case"beforeblur":case"afterblur":Be=sc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Be=Ld;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Be=i0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Be=v0;break;case jd:case ef:case tf:Be=a0;break;case nf:Be=y0;break;case"scroll":Be=t0;break;case"wheel":Be=M0;break;case"copy":case"cut":case"paste":Be=l0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Be=Ud}var Ye=(i&4)!==0,en=!Ye&&n==="scroll",ie=Ye?ve!==null?ve+"Capture":null:ve;Ye=[];for(var q=ue,ce;q!==null;){ce=q;var Ae=ce.stateNode;if(ce.tag===5&&Ae!==null&&(ce=Ae,ie!==null&&(Ae=ye(q,ie),Ae!=null&&Ye.push(ga(q,Ae,ce)))),en)break;q=q.return}0<Ye.length&&(ve=new Be(ve,qe,null,a,xe),Ee.push({event:ve,listeners:Ye}))}}if((i&7)===0){e:{if(ve=n==="mouseover"||n==="pointerover",Be=n==="mouseout"||n==="pointerout",ve&&a!==Pe&&(qe=a.relatedTarget||a.fromElement)&&(Br(qe)||qe[Gi]))break e;if((Be||ve)&&(ve=xe.window===xe?xe:(ve=xe.ownerDocument)?ve.defaultView||ve.parentWindow:window,Be?(qe=a.relatedTarget||a.toElement,Be=ue,qe=qe?Br(qe):null,qe!==null&&(en=wi(qe),qe!==en||qe.tag!==5&&qe.tag!==6)&&(qe=null)):(Be=null,qe=ue),Be!==qe)){if(Ye=Ld,Ae="onMouseLeave",ie="onMouseEnter",q="mouse",(n==="pointerout"||n==="pointerover")&&(Ye=Ud,Ae="onPointerLeave",ie="onPointerEnter",q="pointer"),en=Be==null?ve:ms(Be),ce=qe==null?ve:ms(qe),ve=new Ye(Ae,q+"leave",Be,a,xe),ve.target=en,ve.relatedTarget=ce,Ae=null,Br(xe)===ue&&(Ye=new Ye(ie,q+"enter",qe,a,xe),Ye.target=ce,Ye.relatedTarget=en,Ae=Ye),en=Ae,Be&&qe)t:{for(Ye=Be,ie=qe,q=0,ce=Ye;ce;ce=fs(ce))q++;for(ce=0,Ae=ie;Ae;Ae=fs(Ae))ce++;for(;0<q-ce;)Ye=fs(Ye),q--;for(;0<ce-q;)ie=fs(ie),ce--;for(;q--;){if(Ye===ie||ie!==null&&Ye===ie.alternate)break t;Ye=fs(Ye),ie=fs(ie)}Ye=null}else Ye=null;Be!==null&&cf(Ee,ve,Be,Ye,!1),qe!==null&&en!==null&&cf(Ee,en,qe,Ye,!0)}}e:{if(ve=ue?ms(ue):window,Be=ve.nodeName&&ve.nodeName.toLowerCase(),Be==="select"||Be==="input"&&ve.type==="file")var Ze=R0;else if(Hd(ve))if(Vd)Ze=L0;else{Ze=N0;var et=P0}else(Be=ve.nodeName)&&Be.toLowerCase()==="input"&&(ve.type==="checkbox"||ve.type==="radio")&&(Ze=D0);if(Ze&&(Ze=Ze(n,ue))){Gd(Ee,Ze,a,xe);break e}et&&et(n,ve,ue),n==="focusout"&&(et=ve._wrapperState)&&et.controlled&&ve.type==="number"&&kn(ve,"number",ve.value)}switch(et=ue?ms(ue):window,n){case"focusin":(Hd(et)||et.contentEditable==="true")&&(hs=et,hc=ue,fa=null);break;case"focusout":fa=hc=hs=null;break;case"mousedown":dc=!0;break;case"contextmenu":case"mouseup":case"dragend":dc=!1,Qd(Ee,a,xe);break;case"selectionchange":if(F0)break;case"keydown":case"keyup":Qd(Ee,a,xe)}var tt;if(oc)e:{switch(n){case"compositionstart":var at="onCompositionStart";break e;case"compositionend":at="onCompositionEnd";break e;case"compositionupdate":at="onCompositionUpdate";break e}at=void 0}else us?Bd(n,a)&&(at="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(at="onCompositionStart");at&&(Fd&&a.locale!=="ko"&&(us||at!=="onCompositionStart"?at==="onCompositionEnd"&&us&&(tt=Nd()):(ur=xe,tc="value"in ur?ur.value:ur.textContent,us=!0)),et=vo(ue,at),0<et.length&&(at=new Id(at,n,null,a,xe),Ee.push({event:at,listeners:et}),tt?at.data=tt:(tt=zd(a),tt!==null&&(at.data=tt)))),(tt=T0?w0(n,a):A0(n,a))&&(ue=vo(ue,"onBeforeInput"),0<ue.length&&(xe=new Id("onBeforeInput","beforeinput",null,a,xe),Ee.push({event:xe,listeners:ue}),xe.data=tt))}of(Ee,i)})}function ga(n,i,a){return{instance:n,listener:i,currentTarget:a}}function vo(n,i){for(var a=i+"Capture",l=[];n!==null;){var h=n,f=h.stateNode;h.tag===5&&f!==null&&(h=f,f=ye(n,a),f!=null&&l.unshift(ga(n,f,h)),f=ye(n,i),f!=null&&l.push(ga(n,f,h))),n=n.return}return l}function fs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function cf(n,i,a,l,h){for(var f=i._reactName,T=[];a!==null&&a!==l;){var O=a,W=O.alternate,ue=O.stateNode;if(W!==null&&W===l)break;O.tag===5&&ue!==null&&(O=ue,h?(W=ye(a,f),W!=null&&T.unshift(ga(a,W,O))):h||(W=ye(a,f),W!=null&&T.push(ga(a,W,O)))),a=a.return}T.length!==0&&n.push({event:i,listeners:T})}var z0=/\r\n?/g,H0=/\u0000|\uFFFD/g;function uf(n){return(typeof n=="string"?n:""+n).replace(z0,`
`).replace(H0,"")}function xo(n,i,a){if(i=uf(i),uf(n)!==i&&a)throw Error(t(425))}function yo(){}var vc=null,xc=null;function yc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Sc=typeof setTimeout=="function"?setTimeout:void 0,G0=typeof clearTimeout=="function"?clearTimeout:void 0,hf=typeof Promise=="function"?Promise:void 0,V0=typeof queueMicrotask=="function"?queueMicrotask:typeof hf<"u"?function(n){return hf.resolve(null).then(n).catch(W0)}:Sc;function W0(n){setTimeout(function(){throw n})}function Mc(n,i){var a=i,l=0;do{var h=a.nextSibling;if(n.removeChild(a),h&&h.nodeType===8)if(a=h.data,a==="/$"){if(l===0){n.removeChild(h),aa(i);return}l--}else a!=="$"&&a!=="$?"&&a!=="$!"||l++;a=h}while(a);aa(i)}function dr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function df(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var ps=Math.random().toString(36).slice(2),Ri="__reactFiber$"+ps,_a="__reactProps$"+ps,Gi="__reactContainer$"+ps,Ec="__reactEvents$"+ps,X0="__reactListeners$"+ps,q0="__reactHandles$"+ps;function Br(n){var i=n[Ri];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Gi]||a[Ri]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=df(n);n!==null;){if(a=n[Ri])return a;n=df(n)}return i}n=a,a=n.parentNode}return null}function va(n){return n=n[Ri]||n[Gi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ms(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function So(n){return n[_a]||null}var Tc=[],gs=-1;function fr(n){return{current:n}}function Bt(n){0>gs||(n.current=Tc[gs],Tc[gs]=null,gs--)}function Ot(n,i){gs++,Tc[gs]=n.current,n.current=i}var pr={},An=fr(pr),Bn=fr(!1),zr=pr;function _s(n,i){var a=n.type.contextTypes;if(!a)return pr;var l=n.stateNode;if(l&&l.__reactInternalMemoizedUnmaskedChildContext===i)return l.__reactInternalMemoizedMaskedChildContext;var h={},f;for(f in a)h[f]=i[f];return l&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=h),h}function zn(n){return n=n.childContextTypes,n!=null}function Mo(){Bt(Bn),Bt(An)}function ff(n,i,a){if(An.current!==pr)throw Error(t(168));Ot(An,i),Ot(Bn,a)}function pf(n,i,a){var l=n.stateNode;if(i=i.childContextTypes,typeof l.getChildContext!="function")return a;l=l.getChildContext();for(var h in l)if(!(h in i))throw Error(t(108,Ue(n)||"Unknown",h));return Q({},a,l)}function Eo(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||pr,zr=An.current,Ot(An,n),Ot(Bn,Bn.current),!0}function mf(n,i,a){var l=n.stateNode;if(!l)throw Error(t(169));a?(n=pf(n,i,zr),l.__reactInternalMemoizedMergedChildContext=n,Bt(Bn),Bt(An),Ot(An,n)):Bt(Bn),Ot(Bn,a)}var Vi=null,To=!1,wc=!1;function gf(n){Vi===null?Vi=[n]:Vi.push(n)}function Y0(n){To=!0,gf(n)}function mr(){if(!wc&&Vi!==null){wc=!0;var n=0,i=$e;try{var a=Vi;for($e=1;n<a.length;n++){var l=a[n];do l=l(!0);while(l!==null)}Vi=null,To=!1}catch(h){throw Vi!==null&&(Vi=Vi.slice(n+1)),ea(na,mr),h}finally{$e=i,wc=!1}}return null}var vs=[],xs=0,wo=null,Ao=0,ri=[],si=0,Hr=null,Wi=1,Xi="";function Gr(n,i){vs[xs++]=Ao,vs[xs++]=wo,wo=n,Ao=i}function _f(n,i,a){ri[si++]=Wi,ri[si++]=Xi,ri[si++]=Hr,Hr=n;var l=Wi;n=Xi;var h=32-j(l)-1;l&=~(1<<h),a+=1;var f=32-j(i)+h;if(30<f){var T=h-h%5;f=(l&(1<<T)-1).toString(32),l>>=T,h-=T,Wi=1<<32-j(i)+h|a<<h|l,Xi=f+n}else Wi=1<<f|a<<h|l,Xi=n}function Ac(n){n.return!==null&&(Gr(n,1),_f(n,1,0))}function Cc(n){for(;n===wo;)wo=vs[--xs],vs[xs]=null,Ao=vs[--xs],vs[xs]=null;for(;n===Hr;)Hr=ri[--si],ri[si]=null,Xi=ri[--si],ri[si]=null,Wi=ri[--si],ri[si]=null}var Qn=null,Jn=null,Vt=!1,fi=null;function vf(n,i){var a=ci(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function xf(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Qn=n,Jn=dr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Qn=n,Jn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Hr!==null?{id:Wi,overflow:Xi}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=ci(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Qn=n,Jn=null,!0):!1;default:return!1}}function bc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Rc(n){if(Vt){var i=Jn;if(i){var a=i;if(!xf(n,i)){if(bc(n))throw Error(t(418));i=dr(a.nextSibling);var l=Qn;i&&xf(n,i)?vf(l,a):(n.flags=n.flags&-4097|2,Vt=!1,Qn=n)}}else{if(bc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Vt=!1,Qn=n}}}function yf(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Qn=n}function Co(n){if(n!==Qn)return!1;if(!Vt)return yf(n),Vt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!yc(n.type,n.memoizedProps)),i&&(i=Jn)){if(bc(n))throw Sf(),Error(t(418));for(;i;)vf(n,i),i=dr(i.nextSibling)}if(yf(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){Jn=dr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}Jn=null}}else Jn=Qn?dr(n.stateNode.nextSibling):null;return!0}function Sf(){for(var n=Jn;n;)n=dr(n.nextSibling)}function ys(){Jn=Qn=null,Vt=!1}function Pc(n){fi===null?fi=[n]:fi.push(n)}var K0=b.ReactCurrentBatchConfig;function xa(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var l=a.stateNode}if(!l)throw Error(t(147,n));var h=l,f=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===f?i.ref:(i=function(T){var O=h.refs;T===null?delete O[f]:O[f]=T},i._stringRef=f,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function bo(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Mf(n){var i=n._init;return i(n._payload)}function Ef(n){function i(ie,q){if(n){var ce=ie.deletions;ce===null?(ie.deletions=[q],ie.flags|=16):ce.push(q)}}function a(ie,q){if(!n)return null;for(;q!==null;)i(ie,q),q=q.sibling;return null}function l(ie,q){for(ie=new Map;q!==null;)q.key!==null?ie.set(q.key,q):ie.set(q.index,q),q=q.sibling;return ie}function h(ie,q){return ie=Er(ie,q),ie.index=0,ie.sibling=null,ie}function f(ie,q,ce){return ie.index=ce,n?(ce=ie.alternate,ce!==null?(ce=ce.index,ce<q?(ie.flags|=2,q):ce):(ie.flags|=2,q)):(ie.flags|=1048576,q)}function T(ie){return n&&ie.alternate===null&&(ie.flags|=2),ie}function O(ie,q,ce,Ae){return q===null||q.tag!==6?(q=Su(ce,ie.mode,Ae),q.return=ie,q):(q=h(q,ce),q.return=ie,q)}function W(ie,q,ce,Ae){var Ze=ce.type;return Ze===M?xe(ie,q,ce.props.children,Ae,ce.key):q!==null&&(q.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===ae&&Mf(Ze)===q.type)?(Ae=h(q,ce.props),Ae.ref=xa(ie,q,ce),Ae.return=ie,Ae):(Ae=Jo(ce.type,ce.key,ce.props,null,ie.mode,Ae),Ae.ref=xa(ie,q,ce),Ae.return=ie,Ae)}function ue(ie,q,ce,Ae){return q===null||q.tag!==4||q.stateNode.containerInfo!==ce.containerInfo||q.stateNode.implementation!==ce.implementation?(q=Mu(ce,ie.mode,Ae),q.return=ie,q):(q=h(q,ce.children||[]),q.return=ie,q)}function xe(ie,q,ce,Ae,Ze){return q===null||q.tag!==7?(q=Zr(ce,ie.mode,Ae,Ze),q.return=ie,q):(q=h(q,ce),q.return=ie,q)}function Ee(ie,q,ce){if(typeof q=="string"&&q!==""||typeof q=="number")return q=Su(""+q,ie.mode,ce),q.return=ie,q;if(typeof q=="object"&&q!==null){switch(q.$$typeof){case U:return ce=Jo(q.type,q.key,q.props,null,ie.mode,ce),ce.ref=xa(ie,null,q),ce.return=ie,ce;case L:return q=Mu(q,ie.mode,ce),q.return=ie,q;case ae:var Ae=q._init;return Ee(ie,Ae(q._payload),ce)}if(zt(q)||$(q))return q=Zr(q,ie.mode,ce,null),q.return=ie,q;bo(ie,q)}return null}function ve(ie,q,ce,Ae){var Ze=q!==null?q.key:null;if(typeof ce=="string"&&ce!==""||typeof ce=="number")return Ze!==null?null:O(ie,q,""+ce,Ae);if(typeof ce=="object"&&ce!==null){switch(ce.$$typeof){case U:return ce.key===Ze?W(ie,q,ce,Ae):null;case L:return ce.key===Ze?ue(ie,q,ce,Ae):null;case ae:return Ze=ce._init,ve(ie,q,Ze(ce._payload),Ae)}if(zt(ce)||$(ce))return Ze!==null?null:xe(ie,q,ce,Ae,null);bo(ie,ce)}return null}function Be(ie,q,ce,Ae,Ze){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return ie=ie.get(ce)||null,O(q,ie,""+Ae,Ze);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case U:return ie=ie.get(Ae.key===null?ce:Ae.key)||null,W(q,ie,Ae,Ze);case L:return ie=ie.get(Ae.key===null?ce:Ae.key)||null,ue(q,ie,Ae,Ze);case ae:var et=Ae._init;return Be(ie,q,ce,et(Ae._payload),Ze)}if(zt(Ae)||$(Ae))return ie=ie.get(ce)||null,xe(q,ie,Ae,Ze,null);bo(q,Ae)}return null}function qe(ie,q,ce,Ae){for(var Ze=null,et=null,tt=q,at=q=0,vn=null;tt!==null&&at<ce.length;at++){tt.index>at?(vn=tt,tt=null):vn=tt.sibling;var At=ve(ie,tt,ce[at],Ae);if(At===null){tt===null&&(tt=vn);break}n&&tt&&At.alternate===null&&i(ie,tt),q=f(At,q,at),et===null?Ze=At:et.sibling=At,et=At,tt=vn}if(at===ce.length)return a(ie,tt),Vt&&Gr(ie,at),Ze;if(tt===null){for(;at<ce.length;at++)tt=Ee(ie,ce[at],Ae),tt!==null&&(q=f(tt,q,at),et===null?Ze=tt:et.sibling=tt,et=tt);return Vt&&Gr(ie,at),Ze}for(tt=l(ie,tt);at<ce.length;at++)vn=Be(tt,ie,at,ce[at],Ae),vn!==null&&(n&&vn.alternate!==null&&tt.delete(vn.key===null?at:vn.key),q=f(vn,q,at),et===null?Ze=vn:et.sibling=vn,et=vn);return n&&tt.forEach(function(Tr){return i(ie,Tr)}),Vt&&Gr(ie,at),Ze}function Ye(ie,q,ce,Ae){var Ze=$(ce);if(typeof Ze!="function")throw Error(t(150));if(ce=Ze.call(ce),ce==null)throw Error(t(151));for(var et=Ze=null,tt=q,at=q=0,vn=null,At=ce.next();tt!==null&&!At.done;at++,At=ce.next()){tt.index>at?(vn=tt,tt=null):vn=tt.sibling;var Tr=ve(ie,tt,At.value,Ae);if(Tr===null){tt===null&&(tt=vn);break}n&&tt&&Tr.alternate===null&&i(ie,tt),q=f(Tr,q,at),et===null?Ze=Tr:et.sibling=Tr,et=Tr,tt=vn}if(At.done)return a(ie,tt),Vt&&Gr(ie,at),Ze;if(tt===null){for(;!At.done;at++,At=ce.next())At=Ee(ie,At.value,Ae),At!==null&&(q=f(At,q,at),et===null?Ze=At:et.sibling=At,et=At);return Vt&&Gr(ie,at),Ze}for(tt=l(ie,tt);!At.done;at++,At=ce.next())At=Be(tt,ie,at,At.value,Ae),At!==null&&(n&&At.alternate!==null&&tt.delete(At.key===null?at:At.key),q=f(At,q,at),et===null?Ze=At:et.sibling=At,et=At);return n&&tt.forEach(function(C_){return i(ie,C_)}),Vt&&Gr(ie,at),Ze}function en(ie,q,ce,Ae){if(typeof ce=="object"&&ce!==null&&ce.type===M&&ce.key===null&&(ce=ce.props.children),typeof ce=="object"&&ce!==null){switch(ce.$$typeof){case U:e:{for(var Ze=ce.key,et=q;et!==null;){if(et.key===Ze){if(Ze=ce.type,Ze===M){if(et.tag===7){a(ie,et.sibling),q=h(et,ce.props.children),q.return=ie,ie=q;break e}}else if(et.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===ae&&Mf(Ze)===et.type){a(ie,et.sibling),q=h(et,ce.props),q.ref=xa(ie,et,ce),q.return=ie,ie=q;break e}a(ie,et);break}else i(ie,et);et=et.sibling}ce.type===M?(q=Zr(ce.props.children,ie.mode,Ae,ce.key),q.return=ie,ie=q):(Ae=Jo(ce.type,ce.key,ce.props,null,ie.mode,Ae),Ae.ref=xa(ie,q,ce),Ae.return=ie,ie=Ae)}return T(ie);case L:e:{for(et=ce.key;q!==null;){if(q.key===et)if(q.tag===4&&q.stateNode.containerInfo===ce.containerInfo&&q.stateNode.implementation===ce.implementation){a(ie,q.sibling),q=h(q,ce.children||[]),q.return=ie,ie=q;break e}else{a(ie,q);break}else i(ie,q);q=q.sibling}q=Mu(ce,ie.mode,Ae),q.return=ie,ie=q}return T(ie);case ae:return et=ce._init,en(ie,q,et(ce._payload),Ae)}if(zt(ce))return qe(ie,q,ce,Ae);if($(ce))return Ye(ie,q,ce,Ae);bo(ie,ce)}return typeof ce=="string"&&ce!==""||typeof ce=="number"?(ce=""+ce,q!==null&&q.tag===6?(a(ie,q.sibling),q=h(q,ce),q.return=ie,ie=q):(a(ie,q),q=Su(ce,ie.mode,Ae),q.return=ie,ie=q),T(ie)):a(ie,q)}return en}var Ss=Ef(!0),Tf=Ef(!1),Ro=fr(null),Po=null,Ms=null,Nc=null;function Dc(){Nc=Ms=Po=null}function Lc(n){var i=Ro.current;Bt(Ro),n._currentValue=i}function Ic(n,i,a){for(;n!==null;){var l=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),n===a)break;n=n.return}}function Es(n,i){Po=n,Nc=Ms=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Hn=!0),n.firstContext=null)}function ai(n){var i=n._currentValue;if(Nc!==n)if(n={context:n,memoizedValue:i,next:null},Ms===null){if(Po===null)throw Error(t(308));Ms=n,Po.dependencies={lanes:0,firstContext:n}}else Ms=Ms.next=n;return i}var Vr=null;function Uc(n){Vr===null?Vr=[n]:Vr.push(n)}function wf(n,i,a,l){var h=i.interleaved;return h===null?(a.next=a,Uc(i)):(a.next=h.next,h.next=a),i.interleaved=a,qi(n,l)}function qi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var gr=!1;function Fc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Af(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Yi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function _r(n,i,a){var l=n.updateQueue;if(l===null)return null;if(l=l.shared,(Mt&2)!==0){var h=l.pending;return h===null?i.next=i:(i.next=h.next,h.next=i),l.pending=i,qi(n,a)}return h=l.interleaved,h===null?(i.next=i,Uc(l)):(i.next=h.next,h.next=i),l.interleaved=i,qi(n,a)}function No(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var l=i.lanes;l&=n.pendingLanes,a|=l,i.lanes=a,an(n,a)}}function Cf(n,i){var a=n.updateQueue,l=n.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var h=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var T={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};f===null?h=f=T:f=f.next=T,a=a.next}while(a!==null);f===null?h=f=i:f=f.next=i}else h=f=i;a={baseState:l.baseState,firstBaseUpdate:h,lastBaseUpdate:f,shared:l.shared,effects:l.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function Do(n,i,a,l){var h=n.updateQueue;gr=!1;var f=h.firstBaseUpdate,T=h.lastBaseUpdate,O=h.shared.pending;if(O!==null){h.shared.pending=null;var W=O,ue=W.next;W.next=null,T===null?f=ue:T.next=ue,T=W;var xe=n.alternate;xe!==null&&(xe=xe.updateQueue,O=xe.lastBaseUpdate,O!==T&&(O===null?xe.firstBaseUpdate=ue:O.next=ue,xe.lastBaseUpdate=W))}if(f!==null){var Ee=h.baseState;T=0,xe=ue=W=null,O=f;do{var ve=O.lane,Be=O.eventTime;if((l&ve)===ve){xe!==null&&(xe=xe.next={eventTime:Be,lane:0,tag:O.tag,payload:O.payload,callback:O.callback,next:null});e:{var qe=n,Ye=O;switch(ve=i,Be=a,Ye.tag){case 1:if(qe=Ye.payload,typeof qe=="function"){Ee=qe.call(Be,Ee,ve);break e}Ee=qe;break e;case 3:qe.flags=qe.flags&-65537|128;case 0:if(qe=Ye.payload,ve=typeof qe=="function"?qe.call(Be,Ee,ve):qe,ve==null)break e;Ee=Q({},Ee,ve);break e;case 2:gr=!0}}O.callback!==null&&O.lane!==0&&(n.flags|=64,ve=h.effects,ve===null?h.effects=[O]:ve.push(O))}else Be={eventTime:Be,lane:ve,tag:O.tag,payload:O.payload,callback:O.callback,next:null},xe===null?(ue=xe=Be,W=Ee):xe=xe.next=Be,T|=ve;if(O=O.next,O===null){if(O=h.shared.pending,O===null)break;ve=O,O=ve.next,ve.next=null,h.lastBaseUpdate=ve,h.shared.pending=null}}while(!0);if(xe===null&&(W=Ee),h.baseState=W,h.firstBaseUpdate=ue,h.lastBaseUpdate=xe,i=h.shared.interleaved,i!==null){h=i;do T|=h.lane,h=h.next;while(h!==i)}else f===null&&(h.shared.lanes=0);qr|=T,n.lanes=T,n.memoizedState=Ee}}function bf(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var l=n[i],h=l.callback;if(h!==null){if(l.callback=null,l=a,typeof h!="function")throw Error(t(191,h));h.call(l)}}}var ya={},Pi=fr(ya),Sa=fr(ya),Ma=fr(ya);function Wr(n){if(n===ya)throw Error(t(174));return n}function Oc(n,i){switch(Ot(Ma,i),Ot(Sa,n),Ot(Pi,ya),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Dt(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Dt(i,n)}Bt(Pi),Ot(Pi,i)}function Ts(){Bt(Pi),Bt(Sa),Bt(Ma)}function Rf(n){Wr(Ma.current);var i=Wr(Pi.current),a=Dt(i,n.type);i!==a&&(Ot(Sa,n),Ot(Pi,a))}function kc(n){Sa.current===n&&(Bt(Pi),Bt(Sa))}var qt=fr(0);function Lo(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Bc=[];function zc(){for(var n=0;n<Bc.length;n++)Bc[n]._workInProgressVersionPrimary=null;Bc.length=0}var Io=b.ReactCurrentDispatcher,Hc=b.ReactCurrentBatchConfig,Xr=0,Yt=null,ln=null,gn=null,Uo=!1,Ea=!1,Ta=0,$0=0;function Cn(){throw Error(t(321))}function Gc(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!di(n[a],i[a]))return!1;return!0}function Vc(n,i,a,l,h,f){if(Xr=f,Yt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Io.current=n===null||n.memoizedState===null?j0:e_,n=a(l,h),Ea){f=0;do{if(Ea=!1,Ta=0,25<=f)throw Error(t(301));f+=1,gn=ln=null,i.updateQueue=null,Io.current=t_,n=a(l,h)}while(Ea)}if(Io.current=ko,i=ln!==null&&ln.next!==null,Xr=0,gn=ln=Yt=null,Uo=!1,i)throw Error(t(300));return n}function Wc(){var n=Ta!==0;return Ta=0,n}function Ni(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?Yt.memoizedState=gn=n:gn=gn.next=n,gn}function oi(){if(ln===null){var n=Yt.alternate;n=n!==null?n.memoizedState:null}else n=ln.next;var i=gn===null?Yt.memoizedState:gn.next;if(i!==null)gn=i,ln=n;else{if(n===null)throw Error(t(310));ln=n,n={memoizedState:ln.memoizedState,baseState:ln.baseState,baseQueue:ln.baseQueue,queue:ln.queue,next:null},gn===null?Yt.memoizedState=gn=n:gn=gn.next=n}return gn}function wa(n,i){return typeof i=="function"?i(n):i}function Xc(n){var i=oi(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var l=ln,h=l.baseQueue,f=a.pending;if(f!==null){if(h!==null){var T=h.next;h.next=f.next,f.next=T}l.baseQueue=h=f,a.pending=null}if(h!==null){f=h.next,l=l.baseState;var O=T=null,W=null,ue=f;do{var xe=ue.lane;if((Xr&xe)===xe)W!==null&&(W=W.next={lane:0,action:ue.action,hasEagerState:ue.hasEagerState,eagerState:ue.eagerState,next:null}),l=ue.hasEagerState?ue.eagerState:n(l,ue.action);else{var Ee={lane:xe,action:ue.action,hasEagerState:ue.hasEagerState,eagerState:ue.eagerState,next:null};W===null?(O=W=Ee,T=l):W=W.next=Ee,Yt.lanes|=xe,qr|=xe}ue=ue.next}while(ue!==null&&ue!==f);W===null?T=l:W.next=O,di(l,i.memoizedState)||(Hn=!0),i.memoizedState=l,i.baseState=T,i.baseQueue=W,a.lastRenderedState=l}if(n=a.interleaved,n!==null){h=n;do f=h.lane,Yt.lanes|=f,qr|=f,h=h.next;while(h!==n)}else h===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function qc(n){var i=oi(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var l=a.dispatch,h=a.pending,f=i.memoizedState;if(h!==null){a.pending=null;var T=h=h.next;do f=n(f,T.action),T=T.next;while(T!==h);di(f,i.memoizedState)||(Hn=!0),i.memoizedState=f,i.baseQueue===null&&(i.baseState=f),a.lastRenderedState=f}return[f,l]}function Pf(){}function Nf(n,i){var a=Yt,l=oi(),h=i(),f=!di(l.memoizedState,h);if(f&&(l.memoizedState=h,Hn=!0),l=l.queue,Yc(If.bind(null,a,l,n),[n]),l.getSnapshot!==i||f||gn!==null&&gn.memoizedState.tag&1){if(a.flags|=2048,Aa(9,Lf.bind(null,a,l,h,i),void 0,null),_n===null)throw Error(t(349));(Xr&30)!==0||Df(a,i,h)}return h}function Df(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Yt.updateQueue,i===null?(i={lastEffect:null,stores:null},Yt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function Lf(n,i,a,l){i.value=a,i.getSnapshot=l,Uf(i)&&Ff(n)}function If(n,i,a){return a(function(){Uf(i)&&Ff(n)})}function Uf(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!di(n,a)}catch{return!0}}function Ff(n){var i=qi(n,1);i!==null&&_i(i,n,1,-1)}function Of(n){var i=Ni();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:wa,lastRenderedState:n},i.queue=n,n=n.dispatch=J0.bind(null,Yt,n),[i.memoizedState,n]}function Aa(n,i,a,l){return n={tag:n,create:i,destroy:a,deps:l,next:null},i=Yt.updateQueue,i===null?(i={lastEffect:null,stores:null},Yt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(l=a.next,a.next=n,n.next=l,i.lastEffect=n)),n}function kf(){return oi().memoizedState}function Fo(n,i,a,l){var h=Ni();Yt.flags|=n,h.memoizedState=Aa(1|i,a,void 0,l===void 0?null:l)}function Oo(n,i,a,l){var h=oi();l=l===void 0?null:l;var f=void 0;if(ln!==null){var T=ln.memoizedState;if(f=T.destroy,l!==null&&Gc(l,T.deps)){h.memoizedState=Aa(i,a,f,l);return}}Yt.flags|=n,h.memoizedState=Aa(1|i,a,f,l)}function Bf(n,i){return Fo(8390656,8,n,i)}function Yc(n,i){return Oo(2048,8,n,i)}function zf(n,i){return Oo(4,2,n,i)}function Hf(n,i){return Oo(4,4,n,i)}function Gf(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Vf(n,i,a){return a=a!=null?a.concat([n]):null,Oo(4,4,Gf.bind(null,i,n),a)}function Kc(){}function Wf(n,i){var a=oi();i=i===void 0?null:i;var l=a.memoizedState;return l!==null&&i!==null&&Gc(i,l[1])?l[0]:(a.memoizedState=[n,i],n)}function Xf(n,i){var a=oi();i=i===void 0?null:i;var l=a.memoizedState;return l!==null&&i!==null&&Gc(i,l[1])?l[0]:(n=n(),a.memoizedState=[n,i],n)}function qf(n,i,a){return(Xr&21)===0?(n.baseState&&(n.baseState=!1,Hn=!0),n.memoizedState=a):(di(a,i)||(a=Pt(),Yt.lanes|=a,qr|=a,n.baseState=!0),i)}function Z0(n,i){var a=$e;$e=a!==0&&4>a?a:4,n(!0);var l=Hc.transition;Hc.transition={};try{n(!1),i()}finally{$e=a,Hc.transition=l}}function Yf(){return oi().memoizedState}function Q0(n,i,a){var l=Sr(n);if(a={lane:l,action:a,hasEagerState:!1,eagerState:null,next:null},Kf(n))$f(i,a);else if(a=wf(n,i,a,l),a!==null){var h=Un();_i(a,n,l,h),Zf(a,i,l)}}function J0(n,i,a){var l=Sr(n),h={lane:l,action:a,hasEagerState:!1,eagerState:null,next:null};if(Kf(n))$f(i,h);else{var f=n.alternate;if(n.lanes===0&&(f===null||f.lanes===0)&&(f=i.lastRenderedReducer,f!==null))try{var T=i.lastRenderedState,O=f(T,a);if(h.hasEagerState=!0,h.eagerState=O,di(O,T)){var W=i.interleaved;W===null?(h.next=h,Uc(i)):(h.next=W.next,W.next=h),i.interleaved=h;return}}catch{}finally{}a=wf(n,i,h,l),a!==null&&(h=Un(),_i(a,n,l,h),Zf(a,i,l))}}function Kf(n){var i=n.alternate;return n===Yt||i!==null&&i===Yt}function $f(n,i){Ea=Uo=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function Zf(n,i,a){if((a&4194240)!==0){var l=i.lanes;l&=n.pendingLanes,a|=l,i.lanes=a,an(n,a)}}var ko={readContext:ai,useCallback:Cn,useContext:Cn,useEffect:Cn,useImperativeHandle:Cn,useInsertionEffect:Cn,useLayoutEffect:Cn,useMemo:Cn,useReducer:Cn,useRef:Cn,useState:Cn,useDebugValue:Cn,useDeferredValue:Cn,useTransition:Cn,useMutableSource:Cn,useSyncExternalStore:Cn,useId:Cn,unstable_isNewReconciler:!1},j0={readContext:ai,useCallback:function(n,i){return Ni().memoizedState=[n,i===void 0?null:i],n},useContext:ai,useEffect:Bf,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,Fo(4194308,4,Gf.bind(null,i,n),a)},useLayoutEffect:function(n,i){return Fo(4194308,4,n,i)},useInsertionEffect:function(n,i){return Fo(4,2,n,i)},useMemo:function(n,i){var a=Ni();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var l=Ni();return i=a!==void 0?a(i):i,l.memoizedState=l.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},l.queue=n,n=n.dispatch=Q0.bind(null,Yt,n),[l.memoizedState,n]},useRef:function(n){var i=Ni();return n={current:n},i.memoizedState=n},useState:Of,useDebugValue:Kc,useDeferredValue:function(n){return Ni().memoizedState=n},useTransition:function(){var n=Of(!1),i=n[0];return n=Z0.bind(null,n[1]),Ni().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var l=Yt,h=Ni();if(Vt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),_n===null)throw Error(t(349));(Xr&30)!==0||Df(l,i,a)}h.memoizedState=a;var f={value:a,getSnapshot:i};return h.queue=f,Bf(If.bind(null,l,f,n),[n]),l.flags|=2048,Aa(9,Lf.bind(null,l,f,a,i),void 0,null),a},useId:function(){var n=Ni(),i=_n.identifierPrefix;if(Vt){var a=Xi,l=Wi;a=(l&~(1<<32-j(l)-1)).toString(32)+a,i=":"+i+"R"+a,a=Ta++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=$0++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},e_={readContext:ai,useCallback:Wf,useContext:ai,useEffect:Yc,useImperativeHandle:Vf,useInsertionEffect:zf,useLayoutEffect:Hf,useMemo:Xf,useReducer:Xc,useRef:kf,useState:function(){return Xc(wa)},useDebugValue:Kc,useDeferredValue:function(n){var i=oi();return qf(i,ln.memoizedState,n)},useTransition:function(){var n=Xc(wa)[0],i=oi().memoizedState;return[n,i]},useMutableSource:Pf,useSyncExternalStore:Nf,useId:Yf,unstable_isNewReconciler:!1},t_={readContext:ai,useCallback:Wf,useContext:ai,useEffect:Yc,useImperativeHandle:Vf,useInsertionEffect:zf,useLayoutEffect:Hf,useMemo:Xf,useReducer:qc,useRef:kf,useState:function(){return qc(wa)},useDebugValue:Kc,useDeferredValue:function(n){var i=oi();return ln===null?i.memoizedState=n:qf(i,ln.memoizedState,n)},useTransition:function(){var n=qc(wa)[0],i=oi().memoizedState;return[n,i]},useMutableSource:Pf,useSyncExternalStore:Nf,useId:Yf,unstable_isNewReconciler:!1};function pi(n,i){if(n&&n.defaultProps){i=Q({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function $c(n,i,a,l){i=n.memoizedState,a=a(l,i),a=a==null?i:Q({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var Bo={isMounted:function(n){return(n=n._reactInternals)?wi(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var l=Un(),h=Sr(n),f=Yi(l,h);f.payload=i,a!=null&&(f.callback=a),i=_r(n,f,h),i!==null&&(_i(i,n,h,l),No(i,n,h))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var l=Un(),h=Sr(n),f=Yi(l,h);f.tag=1,f.payload=i,a!=null&&(f.callback=a),i=_r(n,f,h),i!==null&&(_i(i,n,h,l),No(i,n,h))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Un(),l=Sr(n),h=Yi(a,l);h.tag=2,i!=null&&(h.callback=i),i=_r(n,h,l),i!==null&&(_i(i,n,l,a),No(i,n,l))}};function Qf(n,i,a,l,h,f,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(l,f,T):i.prototype&&i.prototype.isPureReactComponent?!da(a,l)||!da(h,f):!0}function Jf(n,i,a){var l=!1,h=pr,f=i.contextType;return typeof f=="object"&&f!==null?f=ai(f):(h=zn(i)?zr:An.current,l=i.contextTypes,f=(l=l!=null)?_s(n,h):pr),i=new i(a,f),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Bo,n.stateNode=i,i._reactInternals=n,l&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=h,n.__reactInternalMemoizedMaskedChildContext=f),i}function jf(n,i,a,l){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,l),i.state!==n&&Bo.enqueueReplaceState(i,i.state,null)}function Zc(n,i,a,l){var h=n.stateNode;h.props=a,h.state=n.memoizedState,h.refs={},Fc(n);var f=i.contextType;typeof f=="object"&&f!==null?h.context=ai(f):(f=zn(i)?zr:An.current,h.context=_s(n,f)),h.state=n.memoizedState,f=i.getDerivedStateFromProps,typeof f=="function"&&($c(n,i,f,a),h.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(i=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),i!==h.state&&Bo.enqueueReplaceState(h,h.state,null),Do(n,a,h,l),h.state=n.memoizedState),typeof h.componentDidMount=="function"&&(n.flags|=4194308)}function ws(n,i){try{var a="",l=i;do a+=ge(l),l=l.return;while(l);var h=a}catch(f){h=`
Error generating stack: `+f.message+`
`+f.stack}return{value:n,source:i,stack:h,digest:null}}function Qc(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function Jc(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var n_=typeof WeakMap=="function"?WeakMap:Map;function ep(n,i,a){a=Yi(-1,a),a.tag=3,a.payload={element:null};var l=i.value;return a.callback=function(){qo||(qo=!0,fu=l),Jc(n,i)},a}function tp(n,i,a){a=Yi(-1,a),a.tag=3;var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var h=i.value;a.payload=function(){return l(h)},a.callback=function(){Jc(n,i)}}var f=n.stateNode;return f!==null&&typeof f.componentDidCatch=="function"&&(a.callback=function(){Jc(n,i),typeof l!="function"&&(xr===null?xr=new Set([this]):xr.add(this));var T=i.stack;this.componentDidCatch(i.value,{componentStack:T!==null?T:""})}),a}function np(n,i,a){var l=n.pingCache;if(l===null){l=n.pingCache=new n_;var h=new Set;l.set(i,h)}else h=l.get(i),h===void 0&&(h=new Set,l.set(i,h));h.has(a)||(h.add(a),n=g_.bind(null,n,i,a),i.then(n,n))}function ip(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function rp(n,i,a,l,h){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Yi(-1,1),i.tag=2,_r(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=h,n)}var i_=b.ReactCurrentOwner,Hn=!1;function In(n,i,a,l){i.child=n===null?Tf(i,null,a,l):Ss(i,n.child,a,l)}function sp(n,i,a,l,h){a=a.render;var f=i.ref;return Es(i,h),l=Vc(n,i,a,l,f,h),a=Wc(),n!==null&&!Hn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~h,Ki(n,i,h)):(Vt&&a&&Ac(i),i.flags|=1,In(n,i,l,h),i.child)}function ap(n,i,a,l,h){if(n===null){var f=a.type;return typeof f=="function"&&!yu(f)&&f.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=f,op(n,i,f,l,h)):(n=Jo(a.type,null,l,i,i.mode,h),n.ref=i.ref,n.return=i,i.child=n)}if(f=n.child,(n.lanes&h)===0){var T=f.memoizedProps;if(a=a.compare,a=a!==null?a:da,a(T,l)&&n.ref===i.ref)return Ki(n,i,h)}return i.flags|=1,n=Er(f,l),n.ref=i.ref,n.return=i,i.child=n}function op(n,i,a,l,h){if(n!==null){var f=n.memoizedProps;if(da(f,l)&&n.ref===i.ref)if(Hn=!1,i.pendingProps=l=f,(n.lanes&h)!==0)(n.flags&131072)!==0&&(Hn=!0);else return i.lanes=n.lanes,Ki(n,i,h)}return jc(n,i,a,l,h)}function lp(n,i,a){var l=i.pendingProps,h=l.children,f=n!==null?n.memoizedState:null;if(l.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ot(Cs,jn),jn|=a;else{if((a&1073741824)===0)return n=f!==null?f.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Ot(Cs,jn),jn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},l=f!==null?f.baseLanes:a,Ot(Cs,jn),jn|=l}else f!==null?(l=f.baseLanes|a,i.memoizedState=null):l=a,Ot(Cs,jn),jn|=l;return In(n,i,h,a),i.child}function cp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function jc(n,i,a,l,h){var f=zn(a)?zr:An.current;return f=_s(i,f),Es(i,h),a=Vc(n,i,a,l,f,h),l=Wc(),n!==null&&!Hn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~h,Ki(n,i,h)):(Vt&&l&&Ac(i),i.flags|=1,In(n,i,a,h),i.child)}function up(n,i,a,l,h){if(zn(a)){var f=!0;Eo(i)}else f=!1;if(Es(i,h),i.stateNode===null)Ho(n,i),Jf(i,a,l),Zc(i,a,l,h),l=!0;else if(n===null){var T=i.stateNode,O=i.memoizedProps;T.props=O;var W=T.context,ue=a.contextType;typeof ue=="object"&&ue!==null?ue=ai(ue):(ue=zn(a)?zr:An.current,ue=_s(i,ue));var xe=a.getDerivedStateFromProps,Ee=typeof xe=="function"||typeof T.getSnapshotBeforeUpdate=="function";Ee||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(O!==l||W!==ue)&&jf(i,T,l,ue),gr=!1;var ve=i.memoizedState;T.state=ve,Do(i,l,T,h),W=i.memoizedState,O!==l||ve!==W||Bn.current||gr?(typeof xe=="function"&&($c(i,a,xe,l),W=i.memoizedState),(O=gr||Qf(i,a,O,l,ve,W,ue))?(Ee||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(i.flags|=4194308)):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=W),T.props=l,T.state=W,T.context=ue,l=O):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{T=i.stateNode,Af(n,i),O=i.memoizedProps,ue=i.type===i.elementType?O:pi(i.type,O),T.props=ue,Ee=i.pendingProps,ve=T.context,W=a.contextType,typeof W=="object"&&W!==null?W=ai(W):(W=zn(a)?zr:An.current,W=_s(i,W));var Be=a.getDerivedStateFromProps;(xe=typeof Be=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(O!==Ee||ve!==W)&&jf(i,T,l,W),gr=!1,ve=i.memoizedState,T.state=ve,Do(i,l,T,h);var qe=i.memoizedState;O!==Ee||ve!==qe||Bn.current||gr?(typeof Be=="function"&&($c(i,a,Be,l),qe=i.memoizedState),(ue=gr||Qf(i,a,ue,l,ve,qe,W)||!1)?(xe||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(l,qe,W),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(l,qe,W)),typeof T.componentDidUpdate=="function"&&(i.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof T.componentDidUpdate!="function"||O===n.memoizedProps&&ve===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&ve===n.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=qe),T.props=l,T.state=qe,T.context=W,l=ue):(typeof T.componentDidUpdate!="function"||O===n.memoizedProps&&ve===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&ve===n.memoizedState||(i.flags|=1024),l=!1)}return eu(n,i,a,l,f,h)}function eu(n,i,a,l,h,f){cp(n,i);var T=(i.flags&128)!==0;if(!l&&!T)return h&&mf(i,a,!1),Ki(n,i,f);l=i.stateNode,i_.current=i;var O=T&&typeof a.getDerivedStateFromError!="function"?null:l.render();return i.flags|=1,n!==null&&T?(i.child=Ss(i,n.child,null,f),i.child=Ss(i,null,O,f)):In(n,i,O,f),i.memoizedState=l.state,h&&mf(i,a,!0),i.child}function hp(n){var i=n.stateNode;i.pendingContext?ff(n,i.pendingContext,i.pendingContext!==i.context):i.context&&ff(n,i.context,!1),Oc(n,i.containerInfo)}function dp(n,i,a,l,h){return ys(),Pc(h),i.flags|=256,In(n,i,a,l),i.child}var tu={dehydrated:null,treeContext:null,retryLane:0};function nu(n){return{baseLanes:n,cachePool:null,transitions:null}}function fp(n,i,a){var l=i.pendingProps,h=qt.current,f=!1,T=(i.flags&128)!==0,O;if((O=T)||(O=n!==null&&n.memoizedState===null?!1:(h&2)!==0),O?(f=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(h|=1),Ot(qt,h&1),n===null)return Rc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(T=l.children,n=l.fallback,f?(l=i.mode,f=i.child,T={mode:"hidden",children:T},(l&1)===0&&f!==null?(f.childLanes=0,f.pendingProps=T):f=jo(T,l,0,null),n=Zr(n,l,a,null),f.return=i,n.return=i,f.sibling=n,i.child=f,i.child.memoizedState=nu(a),i.memoizedState=tu,n):iu(i,T));if(h=n.memoizedState,h!==null&&(O=h.dehydrated,O!==null))return r_(n,i,T,l,O,h,a);if(f){f=l.fallback,T=i.mode,h=n.child,O=h.sibling;var W={mode:"hidden",children:l.children};return(T&1)===0&&i.child!==h?(l=i.child,l.childLanes=0,l.pendingProps=W,i.deletions=null):(l=Er(h,W),l.subtreeFlags=h.subtreeFlags&14680064),O!==null?f=Er(O,f):(f=Zr(f,T,a,null),f.flags|=2),f.return=i,l.return=i,l.sibling=f,i.child=l,l=f,f=i.child,T=n.child.memoizedState,T=T===null?nu(a):{baseLanes:T.baseLanes|a,cachePool:null,transitions:T.transitions},f.memoizedState=T,f.childLanes=n.childLanes&~a,i.memoizedState=tu,l}return f=n.child,n=f.sibling,l=Er(f,{mode:"visible",children:l.children}),(i.mode&1)===0&&(l.lanes=a),l.return=i,l.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=l,i.memoizedState=null,l}function iu(n,i){return i=jo({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function zo(n,i,a,l){return l!==null&&Pc(l),Ss(i,n.child,null,a),n=iu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function r_(n,i,a,l,h,f,T){if(a)return i.flags&256?(i.flags&=-257,l=Qc(Error(t(422))),zo(n,i,T,l)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(f=l.fallback,h=i.mode,l=jo({mode:"visible",children:l.children},h,0,null),f=Zr(f,h,T,null),f.flags|=2,l.return=i,f.return=i,l.sibling=f,i.child=l,(i.mode&1)!==0&&Ss(i,n.child,null,T),i.child.memoizedState=nu(T),i.memoizedState=tu,f);if((i.mode&1)===0)return zo(n,i,T,null);if(h.data==="$!"){if(l=h.nextSibling&&h.nextSibling.dataset,l)var O=l.dgst;return l=O,f=Error(t(419)),l=Qc(f,l,void 0),zo(n,i,T,l)}if(O=(T&n.childLanes)!==0,Hn||O){if(l=_n,l!==null){switch(T&-T){case 4:h=2;break;case 16:h=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:h=32;break;case 536870912:h=268435456;break;default:h=0}h=(h&(l.suspendedLanes|T))!==0?0:h,h!==0&&h!==f.retryLane&&(f.retryLane=h,qi(n,h),_i(l,n,h,-1))}return xu(),l=Qc(Error(t(421))),zo(n,i,T,l)}return h.data==="$?"?(i.flags|=128,i.child=n.child,i=__.bind(null,n),h._reactRetry=i,null):(n=f.treeContext,Jn=dr(h.nextSibling),Qn=i,Vt=!0,fi=null,n!==null&&(ri[si++]=Wi,ri[si++]=Xi,ri[si++]=Hr,Wi=n.id,Xi=n.overflow,Hr=i),i=iu(i,l.children),i.flags|=4096,i)}function pp(n,i,a){n.lanes|=i;var l=n.alternate;l!==null&&(l.lanes|=i),Ic(n.return,i,a)}function ru(n,i,a,l,h){var f=n.memoizedState;f===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:h}:(f.isBackwards=i,f.rendering=null,f.renderingStartTime=0,f.last=l,f.tail=a,f.tailMode=h)}function mp(n,i,a){var l=i.pendingProps,h=l.revealOrder,f=l.tail;if(In(n,i,l.children,a),l=qt.current,(l&2)!==0)l=l&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&pp(n,a,i);else if(n.tag===19)pp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}l&=1}if(Ot(qt,l),(i.mode&1)===0)i.memoizedState=null;else switch(h){case"forwards":for(a=i.child,h=null;a!==null;)n=a.alternate,n!==null&&Lo(n)===null&&(h=a),a=a.sibling;a=h,a===null?(h=i.child,i.child=null):(h=a.sibling,a.sibling=null),ru(i,!1,h,a,f);break;case"backwards":for(a=null,h=i.child,i.child=null;h!==null;){if(n=h.alternate,n!==null&&Lo(n)===null){i.child=h;break}n=h.sibling,h.sibling=a,a=h,h=n}ru(i,!0,a,null,f);break;case"together":ru(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Ho(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Ki(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),qr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Er(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Er(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function s_(n,i,a){switch(i.tag){case 3:hp(i),ys();break;case 5:Rf(i);break;case 1:zn(i.type)&&Eo(i);break;case 4:Oc(i,i.stateNode.containerInfo);break;case 10:var l=i.type._context,h=i.memoizedProps.value;Ot(Ro,l._currentValue),l._currentValue=h;break;case 13:if(l=i.memoizedState,l!==null)return l.dehydrated!==null?(Ot(qt,qt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?fp(n,i,a):(Ot(qt,qt.current&1),n=Ki(n,i,a),n!==null?n.sibling:null);Ot(qt,qt.current&1);break;case 19:if(l=(a&i.childLanes)!==0,(n.flags&128)!==0){if(l)return mp(n,i,a);i.flags|=128}if(h=i.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),Ot(qt,qt.current),l)break;return null;case 22:case 23:return i.lanes=0,lp(n,i,a)}return Ki(n,i,a)}var gp,su,_p,vp;gp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},su=function(){},_p=function(n,i,a,l){var h=n.memoizedProps;if(h!==l){n=i.stateNode,Wr(Pi.current);var f=null;switch(a){case"input":h=ht(n,h),l=ht(n,l),f=[];break;case"select":h=Q({},h,{value:void 0}),l=Q({},l,{value:void 0}),f=[];break;case"textarea":h=Tn(n,h),l=Tn(n,l),f=[];break;default:typeof h.onClick!="function"&&typeof l.onClick=="function"&&(n.onclick=yo)}me(a,l);var T;a=null;for(ue in h)if(!l.hasOwnProperty(ue)&&h.hasOwnProperty(ue)&&h[ue]!=null)if(ue==="style"){var O=h[ue];for(T in O)O.hasOwnProperty(T)&&(a||(a={}),a[T]="")}else ue!=="dangerouslySetInnerHTML"&&ue!=="children"&&ue!=="suppressContentEditableWarning"&&ue!=="suppressHydrationWarning"&&ue!=="autoFocus"&&(o.hasOwnProperty(ue)?f||(f=[]):(f=f||[]).push(ue,null));for(ue in l){var W=l[ue];if(O=h!=null?h[ue]:void 0,l.hasOwnProperty(ue)&&W!==O&&(W!=null||O!=null))if(ue==="style")if(O){for(T in O)!O.hasOwnProperty(T)||W&&W.hasOwnProperty(T)||(a||(a={}),a[T]="");for(T in W)W.hasOwnProperty(T)&&O[T]!==W[T]&&(a||(a={}),a[T]=W[T])}else a||(f||(f=[]),f.push(ue,a)),a=W;else ue==="dangerouslySetInnerHTML"?(W=W?W.__html:void 0,O=O?O.__html:void 0,W!=null&&O!==W&&(f=f||[]).push(ue,W)):ue==="children"?typeof W!="string"&&typeof W!="number"||(f=f||[]).push(ue,""+W):ue!=="suppressContentEditableWarning"&&ue!=="suppressHydrationWarning"&&(o.hasOwnProperty(ue)?(W!=null&&ue==="onScroll"&&kt("scroll",n),f||O===W||(f=[])):(f=f||[]).push(ue,W))}a&&(f=f||[]).push("style",a);var ue=f;(i.updateQueue=ue)&&(i.flags|=4)}},vp=function(n,i,a,l){a!==l&&(i.flags|=4)};function Ca(n,i){if(!Vt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:l.sibling=null}}function bn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,l=0;if(i)for(var h=n.child;h!==null;)a|=h.lanes|h.childLanes,l|=h.subtreeFlags&14680064,l|=h.flags&14680064,h.return=n,h=h.sibling;else for(h=n.child;h!==null;)a|=h.lanes|h.childLanes,l|=h.subtreeFlags,l|=h.flags,h.return=n,h=h.sibling;return n.subtreeFlags|=l,n.childLanes=a,i}function a_(n,i,a){var l=i.pendingProps;switch(Cc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return bn(i),null;case 1:return zn(i.type)&&Mo(),bn(i),null;case 3:return l=i.stateNode,Ts(),Bt(Bn),Bt(An),zc(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(n===null||n.child===null)&&(Co(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,fi!==null&&(gu(fi),fi=null))),su(n,i),bn(i),null;case 5:kc(i);var h=Wr(Ma.current);if(a=i.type,n!==null&&i.stateNode!=null)_p(n,i,a,l,h),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!l){if(i.stateNode===null)throw Error(t(166));return bn(i),null}if(n=Wr(Pi.current),Co(i)){l=i.stateNode,a=i.type;var f=i.memoizedProps;switch(l[Ri]=i,l[_a]=f,n=(i.mode&1)!==0,a){case"dialog":kt("cancel",l),kt("close",l);break;case"iframe":case"object":case"embed":kt("load",l);break;case"video":case"audio":for(h=0;h<pa.length;h++)kt(pa[h],l);break;case"source":kt("error",l);break;case"img":case"image":case"link":kt("error",l),kt("load",l);break;case"details":kt("toggle",l);break;case"input":tn(l,f),kt("invalid",l);break;case"select":l._wrapperState={wasMultiple:!!f.multiple},kt("invalid",l);break;case"textarea":Dn(l,f),kt("invalid",l)}me(a,f),h=null;for(var T in f)if(f.hasOwnProperty(T)){var O=f[T];T==="children"?typeof O=="string"?l.textContent!==O&&(f.suppressHydrationWarning!==!0&&xo(l.textContent,O,n),h=["children",O]):typeof O=="number"&&l.textContent!==""+O&&(f.suppressHydrationWarning!==!0&&xo(l.textContent,O,n),h=["children",""+O]):o.hasOwnProperty(T)&&O!=null&&T==="onScroll"&&kt("scroll",l)}switch(a){case"input":je(l),Ft(l,f,!0);break;case"textarea":je(l),Ln(l);break;case"select":case"option":break;default:typeof f.onClick=="function"&&(l.onclick=yo)}l=h,i.updateQueue=l,l!==null&&(i.flags|=4)}else{T=h.nodeType===9?h:h.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Lt(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof l.is=="string"?n=T.createElement(a,{is:l.is}):(n=T.createElement(a),a==="select"&&(T=n,l.multiple?T.multiple=!0:l.size&&(T.size=l.size))):n=T.createElementNS(n,a),n[Ri]=i,n[_a]=l,gp(n,i,!1,!1),i.stateNode=n;e:{switch(T=Ce(a,l),a){case"dialog":kt("cancel",n),kt("close",n),h=l;break;case"iframe":case"object":case"embed":kt("load",n),h=l;break;case"video":case"audio":for(h=0;h<pa.length;h++)kt(pa[h],n);h=l;break;case"source":kt("error",n),h=l;break;case"img":case"image":case"link":kt("error",n),kt("load",n),h=l;break;case"details":kt("toggle",n),h=l;break;case"input":tn(n,l),h=ht(n,l),kt("invalid",n);break;case"option":h=l;break;case"select":n._wrapperState={wasMultiple:!!l.multiple},h=Q({},l,{value:void 0}),kt("invalid",n);break;case"textarea":Dn(n,l),h=Tn(n,l),kt("invalid",n);break;default:h=l}me(a,h),O=h;for(f in O)if(O.hasOwnProperty(f)){var W=O[f];f==="style"?ne(n,W):f==="dangerouslySetInnerHTML"?(W=W?W.__html:void 0,W!=null&&Zt(n,W)):f==="children"?typeof W=="string"?(a!=="textarea"||W!=="")&&Je(n,W):typeof W=="number"&&Je(n,""+W):f!=="suppressContentEditableWarning"&&f!=="suppressHydrationWarning"&&f!=="autoFocus"&&(o.hasOwnProperty(f)?W!=null&&f==="onScroll"&&kt("scroll",n):W!=null&&F(n,f,W,T))}switch(a){case"input":je(n),Ft(n,l,!1);break;case"textarea":je(n),Ln(n);break;case"option":l.value!=null&&n.setAttribute("value",""+_e(l.value));break;case"select":n.multiple=!!l.multiple,f=l.value,f!=null?sn(n,!!l.multiple,f,!1):l.defaultValue!=null&&sn(n,!!l.multiple,l.defaultValue,!0);break;default:typeof h.onClick=="function"&&(n.onclick=yo)}switch(a){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}}l&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return bn(i),null;case 6:if(n&&i.stateNode!=null)vp(n,i,n.memoizedProps,l);else{if(typeof l!="string"&&i.stateNode===null)throw Error(t(166));if(a=Wr(Ma.current),Wr(Pi.current),Co(i)){if(l=i.stateNode,a=i.memoizedProps,l[Ri]=i,(f=l.nodeValue!==a)&&(n=Qn,n!==null))switch(n.tag){case 3:xo(l.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&xo(l.nodeValue,a,(n.mode&1)!==0)}f&&(i.flags|=4)}else l=(a.nodeType===9?a:a.ownerDocument).createTextNode(l),l[Ri]=i,i.stateNode=l}return bn(i),null;case 13:if(Bt(qt),l=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Vt&&Jn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Sf(),ys(),i.flags|=98560,f=!1;else if(f=Co(i),l!==null&&l.dehydrated!==null){if(n===null){if(!f)throw Error(t(318));if(f=i.memoizedState,f=f!==null?f.dehydrated:null,!f)throw Error(t(317));f[Ri]=i}else ys(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;bn(i),f=!1}else fi!==null&&(gu(fi),fi=null),f=!0;if(!f)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(l=l!==null,l!==(n!==null&&n.memoizedState!==null)&&l&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(qt.current&1)!==0?cn===0&&(cn=3):xu())),i.updateQueue!==null&&(i.flags|=4),bn(i),null);case 4:return Ts(),su(n,i),n===null&&ma(i.stateNode.containerInfo),bn(i),null;case 10:return Lc(i.type._context),bn(i),null;case 17:return zn(i.type)&&Mo(),bn(i),null;case 19:if(Bt(qt),f=i.memoizedState,f===null)return bn(i),null;if(l=(i.flags&128)!==0,T=f.rendering,T===null)if(l)Ca(f,!1);else{if(cn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(T=Lo(n),T!==null){for(i.flags|=128,Ca(f,!1),l=T.updateQueue,l!==null&&(i.updateQueue=l,i.flags|=4),i.subtreeFlags=0,l=a,a=i.child;a!==null;)f=a,n=l,f.flags&=14680066,T=f.alternate,T===null?(f.childLanes=0,f.lanes=n,f.child=null,f.subtreeFlags=0,f.memoizedProps=null,f.memoizedState=null,f.updateQueue=null,f.dependencies=null,f.stateNode=null):(f.childLanes=T.childLanes,f.lanes=T.lanes,f.child=T.child,f.subtreeFlags=0,f.deletions=null,f.memoizedProps=T.memoizedProps,f.memoizedState=T.memoizedState,f.updateQueue=T.updateQueue,f.type=T.type,n=T.dependencies,f.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Ot(qt,qt.current&1|2),i.child}n=n.sibling}f.tail!==null&&Ht()>bs&&(i.flags|=128,l=!0,Ca(f,!1),i.lanes=4194304)}else{if(!l)if(n=Lo(T),n!==null){if(i.flags|=128,l=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Ca(f,!0),f.tail===null&&f.tailMode==="hidden"&&!T.alternate&&!Vt)return bn(i),null}else 2*Ht()-f.renderingStartTime>bs&&a!==1073741824&&(i.flags|=128,l=!0,Ca(f,!1),i.lanes=4194304);f.isBackwards?(T.sibling=i.child,i.child=T):(a=f.last,a!==null?a.sibling=T:i.child=T,f.last=T)}return f.tail!==null?(i=f.tail,f.rendering=i,f.tail=i.sibling,f.renderingStartTime=Ht(),i.sibling=null,a=qt.current,Ot(qt,l?a&1|2:a&1),i):(bn(i),null);case 22:case 23:return vu(),l=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==l&&(i.flags|=8192),l&&(i.mode&1)!==0?(jn&1073741824)!==0&&(bn(i),i.subtreeFlags&6&&(i.flags|=8192)):bn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function o_(n,i){switch(Cc(i),i.tag){case 1:return zn(i.type)&&Mo(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Ts(),Bt(Bn),Bt(An),zc(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return kc(i),null;case 13:if(Bt(qt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));ys()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Bt(qt),null;case 4:return Ts(),null;case 10:return Lc(i.type._context),null;case 22:case 23:return vu(),null;case 24:return null;default:return null}}var Go=!1,Rn=!1,l_=typeof WeakSet=="function"?WeakSet:Set,Ge=null;function As(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(l){Jt(n,i,l)}else a.current=null}function au(n,i,a){try{a()}catch(l){Jt(n,i,l)}}var xp=!1;function c_(n,i){if(vc=oo,n=Zd(),uc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var h=l.anchorOffset,f=l.focusNode;l=l.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break e}var T=0,O=-1,W=-1,ue=0,xe=0,Ee=n,ve=null;t:for(;;){for(var Be;Ee!==a||h!==0&&Ee.nodeType!==3||(O=T+h),Ee!==f||l!==0&&Ee.nodeType!==3||(W=T+l),Ee.nodeType===3&&(T+=Ee.nodeValue.length),(Be=Ee.firstChild)!==null;)ve=Ee,Ee=Be;for(;;){if(Ee===n)break t;if(ve===a&&++ue===h&&(O=T),ve===f&&++xe===l&&(W=T),(Be=Ee.nextSibling)!==null)break;Ee=ve,ve=Ee.parentNode}Ee=Be}a=O===-1||W===-1?null:{start:O,end:W}}else a=null}a=a||{start:0,end:0}}else a=null;for(xc={focusedElem:n,selectionRange:a},oo=!1,Ge=i;Ge!==null;)if(i=Ge,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Ge=n;else for(;Ge!==null;){i=Ge;try{var qe=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(qe!==null){var Ye=qe.memoizedProps,en=qe.memoizedState,ie=i.stateNode,q=ie.getSnapshotBeforeUpdate(i.elementType===i.type?Ye:pi(i.type,Ye),en);ie.__reactInternalSnapshotBeforeUpdate=q}break;case 3:var ce=i.stateNode.containerInfo;ce.nodeType===1?ce.textContent="":ce.nodeType===9&&ce.documentElement&&ce.removeChild(ce.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ae){Jt(i,i.return,Ae)}if(n=i.sibling,n!==null){n.return=i.return,Ge=n;break}Ge=i.return}return qe=xp,xp=!1,qe}function ba(n,i,a){var l=i.updateQueue;if(l=l!==null?l.lastEffect:null,l!==null){var h=l=l.next;do{if((h.tag&n)===n){var f=h.destroy;h.destroy=void 0,f!==void 0&&au(i,a,f)}h=h.next}while(h!==l)}}function Vo(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var l=a.create;a.destroy=l()}a=a.next}while(a!==i)}}function ou(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function yp(n){var i=n.alternate;i!==null&&(n.alternate=null,yp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ri],delete i[_a],delete i[Ec],delete i[X0],delete i[q0])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Sp(n){return n.tag===5||n.tag===3||n.tag===4}function Mp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Sp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function lu(n,i,a){var l=n.tag;if(l===5||l===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=yo));else if(l!==4&&(n=n.child,n!==null))for(lu(n,i,a),n=n.sibling;n!==null;)lu(n,i,a),n=n.sibling}function cu(n,i,a){var l=n.tag;if(l===5||l===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(l!==4&&(n=n.child,n!==null))for(cu(n,i,a),n=n.sibling;n!==null;)cu(n,i,a),n=n.sibling}var yn=null,mi=!1;function vr(n,i,a){for(a=a.child;a!==null;)Ep(n,i,a),a=a.sibling}function Ep(n,i,a){if(le&&typeof le.onCommitFiberUnmount=="function")try{le.onCommitFiberUnmount(V,a)}catch{}switch(a.tag){case 5:Rn||As(a,i);case 6:var l=yn,h=mi;yn=null,vr(n,i,a),yn=l,mi=h,yn!==null&&(mi?(n=yn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):yn.removeChild(a.stateNode));break;case 18:yn!==null&&(mi?(n=yn,a=a.stateNode,n.nodeType===8?Mc(n.parentNode,a):n.nodeType===1&&Mc(n,a),aa(n)):Mc(yn,a.stateNode));break;case 4:l=yn,h=mi,yn=a.stateNode.containerInfo,mi=!0,vr(n,i,a),yn=l,mi=h;break;case 0:case 11:case 14:case 15:if(!Rn&&(l=a.updateQueue,l!==null&&(l=l.lastEffect,l!==null))){h=l=l.next;do{var f=h,T=f.destroy;f=f.tag,T!==void 0&&((f&2)!==0||(f&4)!==0)&&au(a,i,T),h=h.next}while(h!==l)}vr(n,i,a);break;case 1:if(!Rn&&(As(a,i),l=a.stateNode,typeof l.componentWillUnmount=="function"))try{l.props=a.memoizedProps,l.state=a.memoizedState,l.componentWillUnmount()}catch(O){Jt(a,i,O)}vr(n,i,a);break;case 21:vr(n,i,a);break;case 22:a.mode&1?(Rn=(l=Rn)||a.memoizedState!==null,vr(n,i,a),Rn=l):vr(n,i,a);break;default:vr(n,i,a)}}function Tp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new l_),i.forEach(function(l){var h=v_.bind(null,n,l);a.has(l)||(a.add(l),l.then(h,h))})}}function gi(n,i){var a=i.deletions;if(a!==null)for(var l=0;l<a.length;l++){var h=a[l];try{var f=n,T=i,O=T;e:for(;O!==null;){switch(O.tag){case 5:yn=O.stateNode,mi=!1;break e;case 3:yn=O.stateNode.containerInfo,mi=!0;break e;case 4:yn=O.stateNode.containerInfo,mi=!0;break e}O=O.return}if(yn===null)throw Error(t(160));Ep(f,T,h),yn=null,mi=!1;var W=h.alternate;W!==null&&(W.return=null),h.return=null}catch(ue){Jt(h,i,ue)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)wp(i,n),i=i.sibling}function wp(n,i){var a=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(gi(i,n),Di(n),l&4){try{ba(3,n,n.return),Vo(3,n)}catch(Ye){Jt(n,n.return,Ye)}try{ba(5,n,n.return)}catch(Ye){Jt(n,n.return,Ye)}}break;case 1:gi(i,n),Di(n),l&512&&a!==null&&As(a,a.return);break;case 5:if(gi(i,n),Di(n),l&512&&a!==null&&As(a,a.return),n.flags&32){var h=n.stateNode;try{Je(h,"")}catch(Ye){Jt(n,n.return,Ye)}}if(l&4&&(h=n.stateNode,h!=null)){var f=n.memoizedProps,T=a!==null?a.memoizedProps:f,O=n.type,W=n.updateQueue;if(n.updateQueue=null,W!==null)try{O==="input"&&f.type==="radio"&&f.name!=null&&$t(h,f),Ce(O,T);var ue=Ce(O,f);for(T=0;T<W.length;T+=2){var xe=W[T],Ee=W[T+1];xe==="style"?ne(h,Ee):xe==="dangerouslySetInnerHTML"?Zt(h,Ee):xe==="children"?Je(h,Ee):F(h,xe,Ee,ue)}switch(O){case"input":pn(h,f);break;case"textarea":Y(h,f);break;case"select":var ve=h._wrapperState.wasMultiple;h._wrapperState.wasMultiple=!!f.multiple;var Be=f.value;Be!=null?sn(h,!!f.multiple,Be,!1):ve!==!!f.multiple&&(f.defaultValue!=null?sn(h,!!f.multiple,f.defaultValue,!0):sn(h,!!f.multiple,f.multiple?[]:"",!1))}h[_a]=f}catch(Ye){Jt(n,n.return,Ye)}}break;case 6:if(gi(i,n),Di(n),l&4){if(n.stateNode===null)throw Error(t(162));h=n.stateNode,f=n.memoizedProps;try{h.nodeValue=f}catch(Ye){Jt(n,n.return,Ye)}}break;case 3:if(gi(i,n),Di(n),l&4&&a!==null&&a.memoizedState.isDehydrated)try{aa(i.containerInfo)}catch(Ye){Jt(n,n.return,Ye)}break;case 4:gi(i,n),Di(n);break;case 13:gi(i,n),Di(n),h=n.child,h.flags&8192&&(f=h.memoizedState!==null,h.stateNode.isHidden=f,!f||h.alternate!==null&&h.alternate.memoizedState!==null||(du=Ht())),l&4&&Tp(n);break;case 22:if(xe=a!==null&&a.memoizedState!==null,n.mode&1?(Rn=(ue=Rn)||xe,gi(i,n),Rn=ue):gi(i,n),Di(n),l&8192){if(ue=n.memoizedState!==null,(n.stateNode.isHidden=ue)&&!xe&&(n.mode&1)!==0)for(Ge=n,xe=n.child;xe!==null;){for(Ee=Ge=xe;Ge!==null;){switch(ve=Ge,Be=ve.child,ve.tag){case 0:case 11:case 14:case 15:ba(4,ve,ve.return);break;case 1:As(ve,ve.return);var qe=ve.stateNode;if(typeof qe.componentWillUnmount=="function"){l=ve,a=ve.return;try{i=l,qe.props=i.memoizedProps,qe.state=i.memoizedState,qe.componentWillUnmount()}catch(Ye){Jt(l,a,Ye)}}break;case 5:As(ve,ve.return);break;case 22:if(ve.memoizedState!==null){bp(Ee);continue}}Be!==null?(Be.return=ve,Ge=Be):bp(Ee)}xe=xe.sibling}e:for(xe=null,Ee=n;;){if(Ee.tag===5){if(xe===null){xe=Ee;try{h=Ee.stateNode,ue?(f=h.style,typeof f.setProperty=="function"?f.setProperty("display","none","important"):f.display="none"):(O=Ee.stateNode,W=Ee.memoizedProps.style,T=W!=null&&W.hasOwnProperty("display")?W.display:null,O.style.display=w("display",T))}catch(Ye){Jt(n,n.return,Ye)}}}else if(Ee.tag===6){if(xe===null)try{Ee.stateNode.nodeValue=ue?"":Ee.memoizedProps}catch(Ye){Jt(n,n.return,Ye)}}else if((Ee.tag!==22&&Ee.tag!==23||Ee.memoizedState===null||Ee===n)&&Ee.child!==null){Ee.child.return=Ee,Ee=Ee.child;continue}if(Ee===n)break e;for(;Ee.sibling===null;){if(Ee.return===null||Ee.return===n)break e;xe===Ee&&(xe=null),Ee=Ee.return}xe===Ee&&(xe=null),Ee.sibling.return=Ee.return,Ee=Ee.sibling}}break;case 19:gi(i,n),Di(n),l&4&&Tp(n);break;case 21:break;default:gi(i,n),Di(n)}}function Di(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Sp(a)){var l=a;break e}a=a.return}throw Error(t(160))}switch(l.tag){case 5:var h=l.stateNode;l.flags&32&&(Je(h,""),l.flags&=-33);var f=Mp(n);cu(n,f,h);break;case 3:case 4:var T=l.stateNode.containerInfo,O=Mp(n);lu(n,O,T);break;default:throw Error(t(161))}}catch(W){Jt(n,n.return,W)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function u_(n,i,a){Ge=n,Ap(n)}function Ap(n,i,a){for(var l=(n.mode&1)!==0;Ge!==null;){var h=Ge,f=h.child;if(h.tag===22&&l){var T=h.memoizedState!==null||Go;if(!T){var O=h.alternate,W=O!==null&&O.memoizedState!==null||Rn;O=Go;var ue=Rn;if(Go=T,(Rn=W)&&!ue)for(Ge=h;Ge!==null;)T=Ge,W=T.child,T.tag===22&&T.memoizedState!==null?Rp(h):W!==null?(W.return=T,Ge=W):Rp(h);for(;f!==null;)Ge=f,Ap(f),f=f.sibling;Ge=h,Go=O,Rn=ue}Cp(n)}else(h.subtreeFlags&8772)!==0&&f!==null?(f.return=h,Ge=f):Cp(n)}}function Cp(n){for(;Ge!==null;){var i=Ge;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Rn||Vo(5,i);break;case 1:var l=i.stateNode;if(i.flags&4&&!Rn)if(a===null)l.componentDidMount();else{var h=i.elementType===i.type?a.memoizedProps:pi(i.type,a.memoizedProps);l.componentDidUpdate(h,a.memoizedState,l.__reactInternalSnapshotBeforeUpdate)}var f=i.updateQueue;f!==null&&bf(i,f,l);break;case 3:var T=i.updateQueue;if(T!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}bf(i,T,a)}break;case 5:var O=i.stateNode;if(a===null&&i.flags&4){a=O;var W=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":W.autoFocus&&a.focus();break;case"img":W.src&&(a.src=W.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ue=i.alternate;if(ue!==null){var xe=ue.memoizedState;if(xe!==null){var Ee=xe.dehydrated;Ee!==null&&aa(Ee)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Rn||i.flags&512&&ou(i)}catch(ve){Jt(i,i.return,ve)}}if(i===n){Ge=null;break}if(a=i.sibling,a!==null){a.return=i.return,Ge=a;break}Ge=i.return}}function bp(n){for(;Ge!==null;){var i=Ge;if(i===n){Ge=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Ge=a;break}Ge=i.return}}function Rp(n){for(;Ge!==null;){var i=Ge;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{Vo(4,i)}catch(W){Jt(i,a,W)}break;case 1:var l=i.stateNode;if(typeof l.componentDidMount=="function"){var h=i.return;try{l.componentDidMount()}catch(W){Jt(i,h,W)}}var f=i.return;try{ou(i)}catch(W){Jt(i,f,W)}break;case 5:var T=i.return;try{ou(i)}catch(W){Jt(i,T,W)}}}catch(W){Jt(i,i.return,W)}if(i===n){Ge=null;break}var O=i.sibling;if(O!==null){O.return=i.return,Ge=O;break}Ge=i.return}}var h_=Math.ceil,Wo=b.ReactCurrentDispatcher,uu=b.ReactCurrentOwner,li=b.ReactCurrentBatchConfig,Mt=0,_n=null,nn=null,Sn=0,jn=0,Cs=fr(0),cn=0,Ra=null,qr=0,Xo=0,hu=0,Pa=null,Gn=null,du=0,bs=1/0,$i=null,qo=!1,fu=null,xr=null,Yo=!1,yr=null,Ko=0,Na=0,pu=null,$o=-1,Zo=0;function Un(){return(Mt&6)!==0?Ht():$o!==-1?$o:$o=Ht()}function Sr(n){return(n.mode&1)===0?1:(Mt&2)!==0&&Sn!==0?Sn&-Sn:K0.transition!==null?(Zo===0&&(Zo=Pt()),Zo):(n=$e,n!==0||(n=window.event,n=n===void 0?16:Pd(n.type)),n)}function _i(n,i,a,l){if(50<Na)throw Na=0,pu=null,Error(t(185));Qt(n,a,l),((Mt&2)===0||n!==_n)&&(n===_n&&((Mt&2)===0&&(Xo|=a),cn===4&&Mr(n,Sn)),Vn(n,l),a===1&&Mt===0&&(i.mode&1)===0&&(bs=Ht()+500,To&&mr()))}function Vn(n,i){var a=n.callbackNode;ft(n,i);var l=ut(n,n===_n?Sn:0);if(l===0)a!==null&&ta(a),n.callbackNode=null,n.callbackPriority=0;else if(i=l&-l,n.callbackPriority!==i){if(a!=null&&ta(a),i===1)n.tag===0?Y0(Np.bind(null,n)):gf(Np.bind(null,n)),V0(function(){(Mt&6)===0&&mr()}),a=null;else{switch(Ci(l)){case 1:a=na;break;case 4:a=ro;break;case 16:a=os;break;case 536870912:a=A;break;default:a=os}a=Bp(a,Pp.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function Pp(n,i){if($o=-1,Zo=0,(Mt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Rs()&&n.callbackNode!==a)return null;var l=ut(n,n===_n?Sn:0);if(l===0)return null;if((l&30)!==0||(l&n.expiredLanes)!==0||i)i=Qo(n,l);else{i=l;var h=Mt;Mt|=2;var f=Lp();(_n!==n||Sn!==i)&&($i=null,bs=Ht()+500,Kr(n,i));do try{p_();break}catch(O){Dp(n,O)}while(!0);Dc(),Wo.current=f,Mt=h,nn!==null?i=0:(_n=null,Sn=0,i=cn)}if(i!==0){if(i===2&&(h=Gt(n),h!==0&&(l=h,i=mu(n,h))),i===1)throw a=Ra,Kr(n,0),Mr(n,l),Vn(n,Ht()),a;if(i===6)Mr(n,l);else{if(h=n.current.alternate,(l&30)===0&&!d_(h)&&(i=Qo(n,l),i===2&&(f=Gt(n),f!==0&&(l=f,i=mu(n,f))),i===1))throw a=Ra,Kr(n,0),Mr(n,l),Vn(n,Ht()),a;switch(n.finishedWork=h,n.finishedLanes=l,i){case 0:case 1:throw Error(t(345));case 2:$r(n,Gn,$i);break;case 3:if(Mr(n,l),(l&130023424)===l&&(i=du+500-Ht(),10<i)){if(ut(n,0)!==0)break;if(h=n.suspendedLanes,(h&l)!==l){Un(),n.pingedLanes|=n.suspendedLanes&h;break}n.timeoutHandle=Sc($r.bind(null,n,Gn,$i),i);break}$r(n,Gn,$i);break;case 4:if(Mr(n,l),(l&4194240)===l)break;for(i=n.eventTimes,h=-1;0<l;){var T=31-j(l);f=1<<T,T=i[T],T>h&&(h=T),l&=~f}if(l=h,l=Ht()-l,l=(120>l?120:480>l?480:1080>l?1080:1920>l?1920:3e3>l?3e3:4320>l?4320:1960*h_(l/1960))-l,10<l){n.timeoutHandle=Sc($r.bind(null,n,Gn,$i),l);break}$r(n,Gn,$i);break;case 5:$r(n,Gn,$i);break;default:throw Error(t(329))}}}return Vn(n,Ht()),n.callbackNode===a?Pp.bind(null,n):null}function mu(n,i){var a=Pa;return n.current.memoizedState.isDehydrated&&(Kr(n,i).flags|=256),n=Qo(n,i),n!==2&&(i=Gn,Gn=a,i!==null&&gu(i)),n}function gu(n){Gn===null?Gn=n:Gn.push.apply(Gn,n)}function d_(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var l=0;l<a.length;l++){var h=a[l],f=h.getSnapshot;h=h.value;try{if(!di(f(),h))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Mr(n,i){for(i&=~hu,i&=~Xo,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-j(i),l=1<<a;n[a]=-1,i&=~l}}function Np(n){if((Mt&6)!==0)throw Error(t(327));Rs();var i=ut(n,0);if((i&1)===0)return Vn(n,Ht()),null;var a=Qo(n,i);if(n.tag!==0&&a===2){var l=Gt(n);l!==0&&(i=l,a=mu(n,l))}if(a===1)throw a=Ra,Kr(n,0),Mr(n,i),Vn(n,Ht()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,$r(n,Gn,$i),Vn(n,Ht()),null}function _u(n,i){var a=Mt;Mt|=1;try{return n(i)}finally{Mt=a,Mt===0&&(bs=Ht()+500,To&&mr())}}function Yr(n){yr!==null&&yr.tag===0&&(Mt&6)===0&&Rs();var i=Mt;Mt|=1;var a=li.transition,l=$e;try{if(li.transition=null,$e=1,n)return n()}finally{$e=l,li.transition=a,Mt=i,(Mt&6)===0&&mr()}}function vu(){jn=Cs.current,Bt(Cs)}function Kr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,G0(a)),nn!==null)for(a=nn.return;a!==null;){var l=a;switch(Cc(l),l.tag){case 1:l=l.type.childContextTypes,l!=null&&Mo();break;case 3:Ts(),Bt(Bn),Bt(An),zc();break;case 5:kc(l);break;case 4:Ts();break;case 13:Bt(qt);break;case 19:Bt(qt);break;case 10:Lc(l.type._context);break;case 22:case 23:vu()}a=a.return}if(_n=n,nn=n=Er(n.current,null),Sn=jn=i,cn=0,Ra=null,hu=Xo=qr=0,Gn=Pa=null,Vr!==null){for(i=0;i<Vr.length;i++)if(a=Vr[i],l=a.interleaved,l!==null){a.interleaved=null;var h=l.next,f=a.pending;if(f!==null){var T=f.next;f.next=h,l.next=T}a.pending=l}Vr=null}return n}function Dp(n,i){do{var a=nn;try{if(Dc(),Io.current=ko,Uo){for(var l=Yt.memoizedState;l!==null;){var h=l.queue;h!==null&&(h.pending=null),l=l.next}Uo=!1}if(Xr=0,gn=ln=Yt=null,Ea=!1,Ta=0,uu.current=null,a===null||a.return===null){cn=1,Ra=i,nn=null;break}e:{var f=n,T=a.return,O=a,W=i;if(i=Sn,O.flags|=32768,W!==null&&typeof W=="object"&&typeof W.then=="function"){var ue=W,xe=O,Ee=xe.tag;if((xe.mode&1)===0&&(Ee===0||Ee===11||Ee===15)){var ve=xe.alternate;ve?(xe.updateQueue=ve.updateQueue,xe.memoizedState=ve.memoizedState,xe.lanes=ve.lanes):(xe.updateQueue=null,xe.memoizedState=null)}var Be=ip(T);if(Be!==null){Be.flags&=-257,rp(Be,T,O,f,i),Be.mode&1&&np(f,ue,i),i=Be,W=ue;var qe=i.updateQueue;if(qe===null){var Ye=new Set;Ye.add(W),i.updateQueue=Ye}else qe.add(W);break e}else{if((i&1)===0){np(f,ue,i),xu();break e}W=Error(t(426))}}else if(Vt&&O.mode&1){var en=ip(T);if(en!==null){(en.flags&65536)===0&&(en.flags|=256),rp(en,T,O,f,i),Pc(ws(W,O));break e}}f=W=ws(W,O),cn!==4&&(cn=2),Pa===null?Pa=[f]:Pa.push(f),f=T;do{switch(f.tag){case 3:f.flags|=65536,i&=-i,f.lanes|=i;var ie=ep(f,W,i);Cf(f,ie);break e;case 1:O=W;var q=f.type,ce=f.stateNode;if((f.flags&128)===0&&(typeof q.getDerivedStateFromError=="function"||ce!==null&&typeof ce.componentDidCatch=="function"&&(xr===null||!xr.has(ce)))){f.flags|=65536,i&=-i,f.lanes|=i;var Ae=tp(f,O,i);Cf(f,Ae);break e}}f=f.return}while(f!==null)}Up(a)}catch(Ze){i=Ze,nn===a&&a!==null&&(nn=a=a.return);continue}break}while(!0)}function Lp(){var n=Wo.current;return Wo.current=ko,n===null?ko:n}function xu(){(cn===0||cn===3||cn===2)&&(cn=4),_n===null||(qr&268435455)===0&&(Xo&268435455)===0||Mr(_n,Sn)}function Qo(n,i){var a=Mt;Mt|=2;var l=Lp();(_n!==n||Sn!==i)&&($i=null,Kr(n,i));do try{f_();break}catch(h){Dp(n,h)}while(!0);if(Dc(),Mt=a,Wo.current=l,nn!==null)throw Error(t(261));return _n=null,Sn=0,cn}function f_(){for(;nn!==null;)Ip(nn)}function p_(){for(;nn!==null&&!kr();)Ip(nn)}function Ip(n){var i=kp(n.alternate,n,jn);n.memoizedProps=n.pendingProps,i===null?Up(n):nn=i,uu.current=null}function Up(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=a_(a,i,jn),a!==null){nn=a;return}}else{if(a=o_(a,i),a!==null){a.flags&=32767,nn=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{cn=6,nn=null;return}}if(i=i.sibling,i!==null){nn=i;return}nn=i=n}while(i!==null);cn===0&&(cn=5)}function $r(n,i,a){var l=$e,h=li.transition;try{li.transition=null,$e=1,m_(n,i,a,l)}finally{li.transition=h,$e=l}return null}function m_(n,i,a,l){do Rs();while(yr!==null);if((Mt&6)!==0)throw Error(t(327));a=n.finishedWork;var h=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var f=a.lanes|a.childLanes;if(Xe(n,f),n===_n&&(nn=_n=null,Sn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Yo||(Yo=!0,Bp(os,function(){return Rs(),null})),f=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||f){f=li.transition,li.transition=null;var T=$e;$e=1;var O=Mt;Mt|=4,uu.current=null,c_(n,a),wp(a,n),U0(xc),oo=!!vc,xc=vc=null,n.current=a,u_(a),Jl(),Mt=O,$e=T,li.transition=f}else n.current=a;if(Yo&&(Yo=!1,yr=n,Ko=h),f=n.pendingLanes,f===0&&(xr=null),te(a.stateNode),Vn(n,Ht()),i!==null)for(l=n.onRecoverableError,a=0;a<i.length;a++)h=i[a],l(h.value,{componentStack:h.stack,digest:h.digest});if(qo)throw qo=!1,n=fu,fu=null,n;return(Ko&1)!==0&&n.tag!==0&&Rs(),f=n.pendingLanes,(f&1)!==0?n===pu?Na++:(Na=0,pu=n):Na=0,mr(),null}function Rs(){if(yr!==null){var n=Ci(Ko),i=li.transition,a=$e;try{if(li.transition=null,$e=16>n?16:n,yr===null)var l=!1;else{if(n=yr,yr=null,Ko=0,(Mt&6)!==0)throw Error(t(331));var h=Mt;for(Mt|=4,Ge=n.current;Ge!==null;){var f=Ge,T=f.child;if((Ge.flags&16)!==0){var O=f.deletions;if(O!==null){for(var W=0;W<O.length;W++){var ue=O[W];for(Ge=ue;Ge!==null;){var xe=Ge;switch(xe.tag){case 0:case 11:case 15:ba(8,xe,f)}var Ee=xe.child;if(Ee!==null)Ee.return=xe,Ge=Ee;else for(;Ge!==null;){xe=Ge;var ve=xe.sibling,Be=xe.return;if(yp(xe),xe===ue){Ge=null;break}if(ve!==null){ve.return=Be,Ge=ve;break}Ge=Be}}}var qe=f.alternate;if(qe!==null){var Ye=qe.child;if(Ye!==null){qe.child=null;do{var en=Ye.sibling;Ye.sibling=null,Ye=en}while(Ye!==null)}}Ge=f}}if((f.subtreeFlags&2064)!==0&&T!==null)T.return=f,Ge=T;else e:for(;Ge!==null;){if(f=Ge,(f.flags&2048)!==0)switch(f.tag){case 0:case 11:case 15:ba(9,f,f.return)}var ie=f.sibling;if(ie!==null){ie.return=f.return,Ge=ie;break e}Ge=f.return}}var q=n.current;for(Ge=q;Ge!==null;){T=Ge;var ce=T.child;if((T.subtreeFlags&2064)!==0&&ce!==null)ce.return=T,Ge=ce;else e:for(T=q;Ge!==null;){if(O=Ge,(O.flags&2048)!==0)try{switch(O.tag){case 0:case 11:case 15:Vo(9,O)}}catch(Ze){Jt(O,O.return,Ze)}if(O===T){Ge=null;break e}var Ae=O.sibling;if(Ae!==null){Ae.return=O.return,Ge=Ae;break e}Ge=O.return}}if(Mt=h,mr(),le&&typeof le.onPostCommitFiberRoot=="function")try{le.onPostCommitFiberRoot(V,n)}catch{}l=!0}return l}finally{$e=a,li.transition=i}}return!1}function Fp(n,i,a){i=ws(a,i),i=ep(n,i,1),n=_r(n,i,1),i=Un(),n!==null&&(Qt(n,1,i),Vn(n,i))}function Jt(n,i,a){if(n.tag===3)Fp(n,n,a);else for(;i!==null;){if(i.tag===3){Fp(i,n,a);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(xr===null||!xr.has(l))){n=ws(a,n),n=tp(i,n,1),i=_r(i,n,1),n=Un(),i!==null&&(Qt(i,1,n),Vn(i,n));break}}i=i.return}}function g_(n,i,a){var l=n.pingCache;l!==null&&l.delete(i),i=Un(),n.pingedLanes|=n.suspendedLanes&a,_n===n&&(Sn&a)===a&&(cn===4||cn===3&&(Sn&130023424)===Sn&&500>Ht()-du?Kr(n,0):hu|=a),Vn(n,i)}function Op(n,i){i===0&&((n.mode&1)===0?i=1:(i=Ve,Ve<<=1,(Ve&130023424)===0&&(Ve=4194304)));var a=Un();n=qi(n,i),n!==null&&(Qt(n,i,a),Vn(n,a))}function __(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),Op(n,a)}function v_(n,i){var a=0;switch(n.tag){case 13:var l=n.stateNode,h=n.memoizedState;h!==null&&(a=h.retryLane);break;case 19:l=n.stateNode;break;default:throw Error(t(314))}l!==null&&l.delete(i),Op(n,a)}var kp;kp=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Bn.current)Hn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return Hn=!1,s_(n,i,a);Hn=(n.flags&131072)!==0}else Hn=!1,Vt&&(i.flags&1048576)!==0&&_f(i,Ao,i.index);switch(i.lanes=0,i.tag){case 2:var l=i.type;Ho(n,i),n=i.pendingProps;var h=_s(i,An.current);Es(i,a),h=Vc(null,i,l,n,h,a);var f=Wc();return i.flags|=1,typeof h=="object"&&h!==null&&typeof h.render=="function"&&h.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,zn(l)?(f=!0,Eo(i)):f=!1,i.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,Fc(i),h.updater=Bo,i.stateNode=h,h._reactInternals=i,Zc(i,l,n,a),i=eu(null,i,l,!0,f,a)):(i.tag=0,Vt&&f&&Ac(i),In(null,i,h,a),i=i.child),i;case 16:l=i.elementType;e:{switch(Ho(n,i),n=i.pendingProps,h=l._init,l=h(l._payload),i.type=l,h=i.tag=y_(l),n=pi(l,n),h){case 0:i=jc(null,i,l,n,a);break e;case 1:i=up(null,i,l,n,a);break e;case 11:i=sp(null,i,l,n,a);break e;case 14:i=ap(null,i,l,pi(l.type,n),a);break e}throw Error(t(306,l,""))}return i;case 0:return l=i.type,h=i.pendingProps,h=i.elementType===l?h:pi(l,h),jc(n,i,l,h,a);case 1:return l=i.type,h=i.pendingProps,h=i.elementType===l?h:pi(l,h),up(n,i,l,h,a);case 3:e:{if(hp(i),n===null)throw Error(t(387));l=i.pendingProps,f=i.memoizedState,h=f.element,Af(n,i),Do(i,l,null,a);var T=i.memoizedState;if(l=T.element,f.isDehydrated)if(f={element:l,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},i.updateQueue.baseState=f,i.memoizedState=f,i.flags&256){h=ws(Error(t(423)),i),i=dp(n,i,l,a,h);break e}else if(l!==h){h=ws(Error(t(424)),i),i=dp(n,i,l,a,h);break e}else for(Jn=dr(i.stateNode.containerInfo.firstChild),Qn=i,Vt=!0,fi=null,a=Tf(i,null,l,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(ys(),l===h){i=Ki(n,i,a);break e}In(n,i,l,a)}i=i.child}return i;case 5:return Rf(i),n===null&&Rc(i),l=i.type,h=i.pendingProps,f=n!==null?n.memoizedProps:null,T=h.children,yc(l,h)?T=null:f!==null&&yc(l,f)&&(i.flags|=32),cp(n,i),In(n,i,T,a),i.child;case 6:return n===null&&Rc(i),null;case 13:return fp(n,i,a);case 4:return Oc(i,i.stateNode.containerInfo),l=i.pendingProps,n===null?i.child=Ss(i,null,l,a):In(n,i,l,a),i.child;case 11:return l=i.type,h=i.pendingProps,h=i.elementType===l?h:pi(l,h),sp(n,i,l,h,a);case 7:return In(n,i,i.pendingProps,a),i.child;case 8:return In(n,i,i.pendingProps.children,a),i.child;case 12:return In(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(l=i.type._context,h=i.pendingProps,f=i.memoizedProps,T=h.value,Ot(Ro,l._currentValue),l._currentValue=T,f!==null)if(di(f.value,T)){if(f.children===h.children&&!Bn.current){i=Ki(n,i,a);break e}}else for(f=i.child,f!==null&&(f.return=i);f!==null;){var O=f.dependencies;if(O!==null){T=f.child;for(var W=O.firstContext;W!==null;){if(W.context===l){if(f.tag===1){W=Yi(-1,a&-a),W.tag=2;var ue=f.updateQueue;if(ue!==null){ue=ue.shared;var xe=ue.pending;xe===null?W.next=W:(W.next=xe.next,xe.next=W),ue.pending=W}}f.lanes|=a,W=f.alternate,W!==null&&(W.lanes|=a),Ic(f.return,a,i),O.lanes|=a;break}W=W.next}}else if(f.tag===10)T=f.type===i.type?null:f.child;else if(f.tag===18){if(T=f.return,T===null)throw Error(t(341));T.lanes|=a,O=T.alternate,O!==null&&(O.lanes|=a),Ic(T,a,i),T=f.sibling}else T=f.child;if(T!==null)T.return=f;else for(T=f;T!==null;){if(T===i){T=null;break}if(f=T.sibling,f!==null){f.return=T.return,T=f;break}T=T.return}f=T}In(n,i,h.children,a),i=i.child}return i;case 9:return h=i.type,l=i.pendingProps.children,Es(i,a),h=ai(h),l=l(h),i.flags|=1,In(n,i,l,a),i.child;case 14:return l=i.type,h=pi(l,i.pendingProps),h=pi(l.type,h),ap(n,i,l,h,a);case 15:return op(n,i,i.type,i.pendingProps,a);case 17:return l=i.type,h=i.pendingProps,h=i.elementType===l?h:pi(l,h),Ho(n,i),i.tag=1,zn(l)?(n=!0,Eo(i)):n=!1,Es(i,a),Jf(i,l,h),Zc(i,l,h,a),eu(null,i,l,!0,n,a);case 19:return mp(n,i,a);case 22:return lp(n,i,a)}throw Error(t(156,i.tag))};function Bp(n,i){return ea(n,i)}function x_(n,i,a,l){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ci(n,i,a,l){return new x_(n,i,a,l)}function yu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function y_(n){if(typeof n=="function")return yu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Z)return 11;if(n===k)return 14}return 2}function Er(n,i){var a=n.alternate;return a===null?(a=ci(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function Jo(n,i,a,l,h,f){var T=2;if(l=n,typeof n=="function")yu(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case M:return Zr(a.children,h,f,i);case R:T=8,h|=8;break;case G:return n=ci(12,a,i,h|2),n.elementType=G,n.lanes=f,n;case J:return n=ci(13,a,i,h),n.elementType=J,n.lanes=f,n;case z:return n=ci(19,a,i,h),n.elementType=z,n.lanes=f,n;case K:return jo(a,h,f,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case H:T=10;break e;case X:T=9;break e;case Z:T=11;break e;case k:T=14;break e;case ae:T=16,l=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ci(T,a,i,h),i.elementType=n,i.type=l,i.lanes=f,i}function Zr(n,i,a,l){return n=ci(7,n,l,i),n.lanes=a,n}function jo(n,i,a,l){return n=ci(22,n,l,i),n.elementType=K,n.lanes=a,n.stateNode={isHidden:!1},n}function Su(n,i,a){return n=ci(6,n,null,i),n.lanes=a,n}function Mu(n,i,a){return i=ci(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function S_(n,i,a,l,h){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=bt(0),this.expirationTimes=bt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bt(0),this.identifierPrefix=l,this.onRecoverableError=h,this.mutableSourceEagerHydrationData=null}function Eu(n,i,a,l,h,f,T,O,W){return n=new S_(n,i,a,O,W),i===1?(i=1,f===!0&&(i|=8)):i=0,f=ci(3,null,null,i),n.current=f,f.stateNode=n,f.memoizedState={element:l,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Fc(f),n}function M_(n,i,a){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:L,key:l==null?null:""+l,children:n,containerInfo:i,implementation:a}}function zp(n){if(!n)return pr;n=n._reactInternals;e:{if(wi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(zn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(zn(a))return pf(n,a,i)}return i}function Hp(n,i,a,l,h,f,T,O,W){return n=Eu(a,l,!0,n,h,f,T,O,W),n.context=zp(null),a=n.current,l=Un(),h=Sr(a),f=Yi(l,h),f.callback=i??null,_r(a,f,h),n.current.lanes=h,Qt(n,h,l),Vn(n,l),n}function el(n,i,a,l){var h=i.current,f=Un(),T=Sr(h);return a=zp(a),i.context===null?i.context=a:i.pendingContext=a,i=Yi(f,T),i.payload={element:n},l=l===void 0?null:l,l!==null&&(i.callback=l),n=_r(h,i,T),n!==null&&(_i(n,h,T,f),No(n,h,T)),T}function tl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Gp(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Tu(n,i){Gp(n,i),(n=n.alternate)&&Gp(n,i)}function E_(){return null}var Vp=typeof reportError=="function"?reportError:function(n){console.error(n)};function wu(n){this._internalRoot=n}nl.prototype.render=wu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));el(n,i,null,null)},nl.prototype.unmount=wu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Yr(function(){el(null,n,null,null)}),i[Gi]=null}};function nl(n){this._internalRoot=n}nl.prototype.unstable_scheduleHydration=function(n){if(n){var i=bi();n={blockedOn:null,target:n,priority:i};for(var a=0;a<cr.length&&i!==0&&i<cr[a].priority;a++);cr.splice(a,0,n),a===0&&bd(n)}};function Au(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function il(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Wp(){}function T_(n,i,a,l,h){if(h){if(typeof l=="function"){var f=l;l=function(){var ue=tl(T);f.call(ue)}}var T=Hp(i,l,n,0,null,!1,!1,"",Wp);return n._reactRootContainer=T,n[Gi]=T.current,ma(n.nodeType===8?n.parentNode:n),Yr(),T}for(;h=n.lastChild;)n.removeChild(h);if(typeof l=="function"){var O=l;l=function(){var ue=tl(W);O.call(ue)}}var W=Eu(n,0,!1,null,null,!1,!1,"",Wp);return n._reactRootContainer=W,n[Gi]=W.current,ma(n.nodeType===8?n.parentNode:n),Yr(function(){el(i,W,a,l)}),W}function rl(n,i,a,l,h){var f=a._reactRootContainer;if(f){var T=f;if(typeof h=="function"){var O=h;h=function(){var W=tl(T);O.call(W)}}el(i,T,n,h)}else T=T_(a,i,n,h,l);return tl(T)}on=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=it(i.pendingLanes);a!==0&&(an(i,a|1),Vn(i,Ht()),(Mt&6)===0&&(bs=Ht()+500,mr()))}break;case 13:Yr(function(){var l=qi(n,1);if(l!==null){var h=Un();_i(l,n,1,h)}}),Tu(n,1)}},or=function(n){if(n.tag===13){var i=qi(n,134217728);if(i!==null){var a=Un();_i(i,n,134217728,a)}Tu(n,134217728)}},hi=function(n){if(n.tag===13){var i=Sr(n),a=qi(n,i);if(a!==null){var l=Un();_i(a,n,i,l)}Tu(n,i)}},bi=function(){return $e},gt=function(n,i){var a=$e;try{return $e=n,i()}finally{$e=a}},fe=function(n,i,a){switch(i){case"input":if(pn(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var l=a[i];if(l!==n&&l.form===n.form){var h=So(l);if(!h)throw Error(t(90));Et(l),pn(l,h)}}}break;case"textarea":Y(n,a);break;case"select":i=a.value,i!=null&&sn(n,!!a.multiple,i,!1)}},Te=_u,be=Yr;var w_={usingClientEntryPoint:!1,Events:[va,ms,So,he,Re,_u]},Da={findFiberByHostInstance:Br,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},A_={bundleType:Da.bundleType,version:Da.version,rendererPackageName:Da.rendererPackageName,rendererConfig:Da.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:b.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=js(n),n===null?null:n.stateNode},findFiberByHostInstance:Da.findFiberByHostInstance||E_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var sl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!sl.isDisabled&&sl.supportsFiber)try{V=sl.inject(A_),le=sl}catch{}}return Wn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=w_,Wn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Au(i))throw Error(t(200));return M_(n,i,null,a)},Wn.createRoot=function(n,i){if(!Au(n))throw Error(t(299));var a=!1,l="",h=Vp;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onRecoverableError!==void 0&&(h=i.onRecoverableError)),i=Eu(n,1,!1,null,null,a,!1,l,h),n[Gi]=i.current,ma(n.nodeType===8?n.parentNode:n),new wu(i)},Wn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=js(i),n=n===null?null:n.stateNode,n},Wn.flushSync=function(n){return Yr(n)},Wn.hydrate=function(n,i,a){if(!il(i))throw Error(t(200));return rl(null,n,i,!0,a)},Wn.hydrateRoot=function(n,i,a){if(!Au(n))throw Error(t(405));var l=a!=null&&a.hydratedSources||null,h=!1,f="",T=Vp;if(a!=null&&(a.unstable_strictMode===!0&&(h=!0),a.identifierPrefix!==void 0&&(f=a.identifierPrefix),a.onRecoverableError!==void 0&&(T=a.onRecoverableError)),i=Hp(i,null,n,1,a??null,h,!1,f,T),n[Gi]=i.current,ma(n),l)for(n=0;n<l.length;n++)a=l[n],h=a._getVersion,h=h(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,h]:i.mutableSourceEagerHydrationData.push(a,h);return new nl(i)},Wn.render=function(n,i,a){if(!il(i))throw Error(t(200));return rl(null,n,i,!1,a)},Wn.unmountComponentAtNode=function(n){if(!il(n))throw Error(t(40));return n._reactRootContainer?(Yr(function(){rl(null,null,n,!1,function(){n._reactRootContainer=null,n[Gi]=null})}),!0):!1},Wn.unstable_batchedUpdates=_u,Wn.unstable_renderSubtreeIntoContainer=function(n,i,a,l){if(!il(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return rl(n,i,a,!1,l)},Wn.version="18.3.1-next-f1338f8080-20240426",Wn}var Zp;function L_(){if(Zp)return bu.exports;Zp=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),bu.exports=D_(),bu.exports}var Qp;function I_(){if(Qp)return al;Qp=1;var s=L_();return al.createRoot=s.createRoot,al.hydrateRoot=s.hydrateRoot,al}var U_=I_();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F_=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),ng=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var O_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k_=St.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:c,iconNode:u,...d},m)=>St.createElement("svg",{ref:m,...O_,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:ng("lucide",o),...d},[...u.map(([p,x])=>St.createElement(p,x)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ut=(s,e)=>{const t=St.forwardRef(({className:r,...o},c)=>St.createElement(k_,{ref:c,iconNode:e,className:ng(`lucide-${F_(s)}`,r),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B_=Ut("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z_=Ut("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ga=Ut("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H_=Ut("Bell",[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G_=Ut("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ol=Ut("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V_=Ut("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nu=Ut("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W_=Ut("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Va=Ut("Clock3",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16.5 12",key:"1aq6pp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nr=Ut("Dumbbell",[["path",{d:"M14.4 14.4 9.6 9.6",key:"ic80wn"}],["path",{d:"M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z",key:"nnl7wr"}],["path",{d:"m21.5 21.5-1.4-1.4",key:"1f1ice"}],["path",{d:"M3.9 3.9 2.5 2.5",key:"1evmna"}],["path",{d:"M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z",key:"yhosts"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X_=Ut("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zl=Ut("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q_=Ut("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y_=Ut("Move",[["path",{d:"M12 2v20",key:"t6zp3m"}],["path",{d:"m15 19-3 3-3-3",key:"11eu04"}],["path",{d:"m19 9 3 3-3 3",key:"1mg7y2"}],["path",{d:"M2 12h20",key:"9i4pu4"}],["path",{d:"m5 9-3 3 3 3",key:"j64kie"}],["path",{d:"m9 5 3-3 3 3",key:"l8vdw6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K_=Ut("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Du=Ut("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ig=Ut("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $_=Ut("RotateCw",[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jp=Ut("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z_=Ut("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rg=Ut("Shirt",[["path",{d:"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z",key:"1wgbhj"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q_=Ut("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fh=Ut("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J_=Ut("Timer",[["line",{x1:"10",x2:"14",y1:"2",y2:"2",key:"14vaq8"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11",key:"17fdiu"}],["circle",{cx:"12",cy:"14",r:"8",key:"1e1u0o"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lu=Ut("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j_=Ut("Youtube",[["path",{d:"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",key:"1q2vi4"}],["path",{d:"m10 15 5-3-5-3z",key:"1jp15x"}]]);function ev(s=0){if(s<60)return`${s} phút`;const e=Math.floor(s/60),t=s%60;return t?`${e} giờ ${t} phút`:`${e} giờ`}function tv(s){return new Intl.DateTimeFormat("vi-VN",{weekday:"long",day:"numeric",month:"long"}).format(new Date(s))}function nv({saved:s,stats:e,activeSession:t,onStartWorkout:r,onCompleteWorkout:o,onCancelWorkout:c,onChooseExercises:u}){var P,F,b,U,L,M,R;const[d,m]=St.useState(Date.now()),p=e.lastSession,x=[...new Set(s.map(G=>G.group).filter(Boolean))],y=(t==null?void 0:t.exercises)||(s.length?s:(p==null?void 0:p.exercises)||[]),g=(t==null?void 0:t.groups)||(s.length?x:(p==null?void 0:p.groups)||[]),S=e.weeklyGoal,E=t?Math.max(0,Math.floor((d-t.startedAt)/1e3)):0,N=`${Math.floor(E/60)}:${String(E%60).padStart(2,"0")}`;St.useEffect(()=>{if(!t)return;m(Date.now());const G=window.setInterval(()=>m(Date.now()),1e3);return()=>window.clearInterval(G)},[t]);function v(){t?o():y.length?r(y):u()}const _=t?"Hoàn thành buổi tập":s.length?"Bắt đầu buổi tập hôm nay":(P=p==null?void 0:p.exercises)!=null&&P.length?"Tập lại buổi gần nhất":"Tạo buổi tập";return C.createElement(C.Fragment,null,C.createElement("section",{className:"dashboard-intro"},C.createElement("div",{className:"eyebrow"},C.createElement(fh,{size:14})," TỔNG QUAN HOẠT ĐỘNG"),C.createElement("h1",null,"Hôm nay tập gì, ",C.createElement("span",null,"tuần này ra sao?")),C.createElement("p",null,"Theo dõi tiến độ và tiếp tục buổi tập của bạn ngay tại đây.")),C.createElement("section",{className:`dashboard-hero ${t?"is-active":""}`},C.createElement("div",{className:"dashboard-hero-copy"},C.createElement("div",{className:"dashboard-kicker"},t?"BUỔI TẬP ĐANG DIỄN RA":"KẾ HOẠCH HÔM NAY"),C.createElement("h2",null,t?"Bạn đang làm rất tốt!":"Sẵn sàng cho buổi tập hôm nay?"),C.createElement("p",null,t?`${t.exercises.length} bài tập trong danh sách · Thời gian ${N}`:s.length?`${s.length} bài tập đang chờ bạn hoàn thành.`:(F=p==null?void 0:p.exercises)!=null&&F.length?"Bạn có thể tập lại danh sách từ buổi gần nhất.":"Chọn bài tập để tạo kế hoạch phù hợp với bạn."),C.createElement("div",{className:"dashboard-group-row"},C.createElement("span",{className:"dashboard-group-label"},"Nhóm cơ dự kiến"),g.length?g.slice(0,3).map(G=>C.createElement("span",{className:"dashboard-group-chip",key:G},G)):C.createElement("span",{className:"dashboard-no-plan"},"Chưa có kế hoạch"),g.length>3&&C.createElement("span",{className:"dashboard-group-chip"},"+",g.length-3)),C.createElement("div",{className:"dashboard-hero-actions"},C.createElement("button",{className:"dashboard-primary-button",onClick:v},t?C.createElement(W_,{size:17}):s.length?C.createElement(K_,{size:17,fill:"currentColor"}):(b=p==null?void 0:p.exercises)!=null&&b.length?C.createElement(ig,{size:17}):C.createElement(nr,{size:17}),_,!t&&C.createElement(Ga,{size:16})),t&&C.createElement("button",{className:"dashboard-cancel-button",onClick:c},"Hủy buổi tập"))),C.createElement("div",{className:"dashboard-goal-card"},C.createElement("div",{className:"dashboard-goal-icon"},C.createElement(zl,{size:20})),C.createElement("span",null,"MỤC TIÊU TUẦN"),C.createElement("strong",null,e.sessionsThisWeek,C.createElement("small",null," / ",S," buổi")),C.createElement("div",{className:"dashboard-goal-track"},C.createElement("span",{style:{width:`${Math.min(e.sessionsThisWeek/S*100,100)}%`}})),C.createElement("small",null,e.sessionsThisWeek>=S?"Đã đạt mục tiêu tuần!":`Còn ${S-e.sessionsThisWeek} buổi để đạt mục tiêu`))),C.createElement("section",{className:"dashboard-kpis","aria-label":"Thống kê tuần này"},C.createElement("article",{className:"dashboard-kpi"},C.createElement("div",{className:"dashboard-kpi-icon"},C.createElement(nr,{size:17})),C.createElement("span",null,"BUỔI TẬP"),C.createElement("strong",null,e.sessionsThisWeek,C.createElement("small",null," / ",S)),C.createElement("p",null,"Hoàn thành tuần này")),C.createElement("article",{className:"dashboard-kpi"},C.createElement("div",{className:"dashboard-kpi-icon"},C.createElement(Va,{size:17})),C.createElement("span",null,"THỜI GIAN TẬP"),C.createElement("strong",null,e.minutesThisWeek,C.createElement("small",null," phút")),C.createElement("p",null,"Tổng thời lượng tuần này")),C.createElement("article",{className:"dashboard-kpi"},C.createElement("div",{className:"dashboard-kpi-icon"},C.createElement(zl,{size:17})),C.createElement("span",null,"CHUỖI DUY TRÌ"),C.createElement("strong",null,e.streak,C.createElement("small",null," ngày")),C.createElement("p",null,e.streak?"Tiếp tục giữ nhịp nhé!":"Bắt đầu chuỗi của bạn hôm nay")),C.createElement("article",{className:"dashboard-kpi dashboard-kpi-muscle"},C.createElement("div",{className:"dashboard-kpi-icon"},C.createElement(fh,{size:17})),C.createElement("span",null,"NHÓM CƠ GẦN NHẤT"),C.createElement("strong",null,((L=(U=e.lastSession)==null?void 0:U.groups)==null?void 0:L.join(" · "))||"Chưa có"),C.createElement("p",null,e.lastSession?"Từ buổi tập hoàn thành gần nhất":"Ghi nhận buổi tập đầu tiên"))),C.createElement("section",{className:"dashboard-panels"},C.createElement("article",{className:"dashboard-panel"},C.createElement("div",{className:"dashboard-panel-heading"},C.createElement("div",null,C.createElement("div",{className:"section-kicker"},"TIẾP NỐI NHANH"),C.createElement("h2",null,s.length?"Bài tập đã lưu":p?"Buổi tập mẫu gần nhất":"Bắt đầu kế hoạch của bạn")),y.length>0&&C.createElement("span",{className:"dashboard-item-count"},y.length," bài")),y.length?C.createElement(C.Fragment,null,C.createElement("div",{className:"dashboard-exercise-list"},y.slice(0,4).map((G,H)=>C.createElement("div",{className:"dashboard-exercise-row",key:`${G.name}-${H}`},C.createElement("span",{className:"dashboard-exercise-number"},String(H+1).padStart(2,"0")),C.createElement("span",{className:"dashboard-exercise-copy"},C.createElement("strong",null,G.name),C.createElement("small",null,G.group||"Bài tập")),C.createElement("span",{className:"dashboard-exercise-time"},G.time||""))),y.length>4&&C.createElement("div",{className:"dashboard-list-more"},"Còn ",y.length-4," bài trong danh sách")),C.createElement("button",{className:"dashboard-panel-action",onClick:v},t?"Hoàn thành buổi tập":s.length?"Bắt đầu danh sách này":"Tập lại buổi này",C.createElement(Ga,{size:15}))):C.createElement("div",{className:"dashboard-empty"},C.createElement(nr,{size:22}),C.createElement("p",null,"Chưa có bài tập lưu hoặc buổi tập mẫu."),C.createElement("button",{className:"dashboard-panel-action",onClick:u},"Chọn bài tập đầu tiên",C.createElement(Ga,{size:15})))),C.createElement("article",{className:"dashboard-panel dashboard-recent-panel"},C.createElement("div",{className:"dashboard-panel-heading"},C.createElement("div",null,C.createElement("div",{className:"section-kicker"},"HOẠT ĐỘNG GẦN ĐÂY"),C.createElement("h2",null,"Buổi tập gần nhất")),C.createElement("div",{className:"dashboard-recent-icon"},C.createElement(Va,{size:17}))),p?C.createElement("div",{className:"dashboard-recent-details"},C.createElement("strong",null,tv(p.completedAt)),C.createElement("div",{className:"dashboard-recent-metrics"},C.createElement("span",null,C.createElement(nr,{size:14}),p.exerciseCount||((M=p.exercises)==null?void 0:M.length)||0," bài"),C.createElement("span",null,C.createElement(Va,{size:14}),ev(p.durationMinutes))),C.createElement("div",{className:"dashboard-recent-groups"},(R=p.groups)!=null&&R.length?p.groups.map(G=>C.createElement("span",{key:G},G)):C.createElement("span",null,"Chưa ghi nhận nhóm cơ"))):C.createElement("div",{className:"dashboard-empty dashboard-recent-empty"},C.createElement("p",null,"Chưa có buổi tập nào được ghi nhận."),C.createElement("small",null,"Hoàn thành một buổi tập để xem lại tiến độ tại đây.")))),C.createElement("footer",{className:"page-footer"},C.createElement("span",null,"FITBODY ",C.createElement("span",{className:"footer-separator"},"·")," Tập luyện theo cách của bạn"),C.createElement("span",null,C.createElement("span",{className:"footer-dot"})," Lưu tự động trên thiết bị")))}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rd="187",Ws={ROTATE:0,DOLLY:1,PAN:2},Vs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},iv=0,jp=1,rv=2,Dl=1,sv=2,ka=3,ns=0,Kn=1,qn=2,Xs=0,Wa=1,em=2,tm=3,nm=4,av=5,Gs=100,ov=101,lv=102,cv=103,uv=104,hv=200,dv=201,fv=202,pv=203,sg=204,ag=205,mv=206,gv=207,_v=208,vv=209,xv=210,yv=211,Sv=212,Mv=213,Ev=214,ph=0,mh=1,gh=2,Xa=3,_h=4,vh=5,xh=6,yh=7,og=0,Tv=1,wv=2,rr=0,lg=1,cg=2,ug=3,sd=4,hg=5,dg=6,fg=7,pg=300,Ys=301,qa=302,Iu=303,Uu=304,Sh=1e3,ir=1001,Mh=1002,Mn=1003,Av=1004,ll=1005,Yn=1006,Fu=1007,Nr=1008,ii=1009,mg=1010,gg=1011,Ya=1012,ad=1013,zi=1014,Oi=1015,Hi=1016,od=1017,ld=1018,Ks=1020,_g=35902,vg=35899,xg=1021,yg=1022,ki=1023,Lr=1026,Dr=1027,Sg=1028,cd=1029,is=1030,ud=1031,hd=1033,Ll=33776,Il=33777,Ul=33778,Fl=33779,Eh=35840,Th=35841,wh=35842,Ah=35843,Ch=36196,bh=37492,Rh=37496,Ph=37488,Nh=37489,Hl=37490,Dh=37491,Lh=37808,Ih=37809,Uh=37810,Fh=37811,Oh=37812,kh=37813,Bh=37814,zh=37815,Hh=37816,Gh=37817,Vh=37818,Wh=37819,Xh=37820,qh=37821,Yh=36492,Kh=36494,$h=36495,Zh=36283,Qh=36284,Gl=36285,Jh=36286,Cv=3200,jh=0,bv=1,Pr="",ni="srgb",Vl="srgb-linear",Wl="linear",Nt="srgb",Ou=7680,Rv=519,Pv=512,Nv=513,Dv=514,Mg=515,Lv=516,Iv=517,Eg=518,Tg=519,Uv=35044,im="300 es",Ei=2e3,Ka=2001;function Fv(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Xl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ov(){const s=Xl("canvas");return s.style.display="block",s}const rm={};function sm(...s){const e="THREE."+s.shift();console.log(e,...s)}function wg(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ot(...s){s=wg(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ct(...s){s=wg(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Ol(...s){const e=s.join(" ");e in rm||(rm[e]=!0,ot(...s))}function kv(s,e,t){return new Promise(function(r,o){function c(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(c,t);break;default:r()}}setTimeout(c,t)})}const Bv={[ph]:ph,[gh]:xh,[_h]:_h,[Xa]:vh,[mh]:mh,[xh]:gh,[yh]:yh,[vh]:Xa};class Fr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const c=o.indexOf(t);c!==-1&&o.splice(c,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let c=0,u=o.length;c<u;c++)o[c].call(this,e);e.target=null}}}const Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kl=Math.PI/180,ed=180/Math.PI;function Za(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Pn[s&255]+Pn[s>>8&255]+Pn[s>>16&255]+Pn[s>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[r&255]+Pn[r>>8&255]+Pn[r>>16&255]+Pn[r>>24&255]).toLowerCase()}function mt(s,e,t){return Math.max(e,Math.min(t,s))}function zv(s,e){return(s%e+e)%e}function ku(s,e,t){return(1-t)*s+t*e}function Hv(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function dd(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gv(s,e){if(e.constructor===Float32Array)return s;const t=dd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Vv(s,e){if(e.constructor===Float32Array)return s;const t=dd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const Wv={DEG2RAD:kl},Ed=class Ed{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(mt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(mt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),c=this.x-e.x,u=this.y-e.y;return this.x=c*r-u*o+e.x,this.y=c*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ed.prototype.isVector2=!0;let rt=Ed;class Ir{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,c,u,d){let m=r[o+0],p=r[o+1],x=r[o+2],y=r[o+3],g=c[u+0],S=c[u+1],E=c[u+2],N=c[u+3];if(y!==N||m!==g||p!==S||x!==E){let v=m*g+p*S+x*E+y*N;v<0&&(g=-g,S=-S,E=-E,N=-N,v=-v);let _=1-d;if(v<.9995){const P=Math.acos(v),F=Math.sin(P);_=Math.sin(_*P)/F,d=Math.sin(d*P)/F,m=m*_+g*d,p=p*_+S*d,x=x*_+E*d,y=y*_+N*d}else{m=m*_+g*d,p=p*_+S*d,x=x*_+E*d,y=y*_+N*d;const P=1/Math.sqrt(m*m+p*p+x*x+y*y);m*=P,p*=P,x*=P,y*=P}}e[t]=m,e[t+1]=p,e[t+2]=x,e[t+3]=y}static multiplyQuaternionsFlat(e,t,r,o,c,u){const d=r[o],m=r[o+1],p=r[o+2],x=r[o+3],y=c[u],g=c[u+1],S=c[u+2],E=c[u+3];return e[t]=d*E+x*y+m*S-p*g,e[t+1]=m*E+x*g+p*y-d*S,e[t+2]=p*E+x*S+d*g-m*y,e[t+3]=x*E-d*y-m*g-p*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,c=e._z,u=e._order,d=Math.cos,m=Math.sin,p=d(r/2),x=d(o/2),y=d(c/2),g=m(r/2),S=m(o/2),E=m(c/2);switch(u){case"XYZ":this._x=g*x*y+p*S*E,this._y=p*S*y-g*x*E,this._z=p*x*E+g*S*y,this._w=p*x*y-g*S*E;break;case"YXZ":this._x=g*x*y+p*S*E,this._y=p*S*y-g*x*E,this._z=p*x*E-g*S*y,this._w=p*x*y+g*S*E;break;case"ZXY":this._x=g*x*y-p*S*E,this._y=p*S*y+g*x*E,this._z=p*x*E+g*S*y,this._w=p*x*y-g*S*E;break;case"ZYX":this._x=g*x*y-p*S*E,this._y=p*S*y+g*x*E,this._z=p*x*E-g*S*y,this._w=p*x*y+g*S*E;break;case"YZX":this._x=g*x*y+p*S*E,this._y=p*S*y+g*x*E,this._z=p*x*E-g*S*y,this._w=p*x*y-g*S*E;break;case"XZY":this._x=g*x*y-p*S*E,this._y=p*S*y-g*x*E,this._z=p*x*E+g*S*y,this._w=p*x*y+g*S*E;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],c=t[8],u=t[1],d=t[5],m=t[9],p=t[2],x=t[6],y=t[10],g=r+d+y;if(g>0){const S=.5/Math.sqrt(g+1);this._w=.25/S,this._x=(x-m)*S,this._y=(c-p)*S,this._z=(u-o)*S}else if(r>d&&r>y){const S=2*Math.sqrt(1+r-d-y);this._w=(x-m)/S,this._x=.25*S,this._y=(o+u)/S,this._z=(c+p)/S}else if(d>y){const S=2*Math.sqrt(1+d-r-y);this._w=(c-p)/S,this._x=(o+u)/S,this._y=.25*S,this._z=(m+x)/S}else{const S=2*Math.sqrt(1+y-r-d);this._w=(u-o)/S,this._x=(c+p)/S,this._y=(m+x)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,c=e._z,u=e._w,d=t._x,m=t._y,p=t._z,x=t._w;return this._x=r*x+u*d+o*p-c*m,this._y=o*x+u*m+c*d-r*p,this._z=c*x+u*p+r*m-o*d,this._w=u*x-r*d-o*m-c*p,this._onChangeCallback(),this}slerp(e,t){let r=e._x,o=e._y,c=e._z,u=e._w,d=this.dot(e);d<0&&(r=-r,o=-o,c=-c,u=-u,d=-d);let m=1-t;if(d<.9995){const p=Math.acos(d),x=Math.sin(p);m=Math.sin(m*p)/x,t=Math.sin(t*p)/x,this._x=this._x*m+r*t,this._y=this._y*m+o*t,this._z=this._z*m+c*t,this._w=this._w*m+u*t,this._onChangeCallback()}else this._x=this._x*m+r*t,this._y=this._y*m+o*t,this._z=this._z*m+c*t,this._w=this._w*m+u*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),c*Math.sin(t),c*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Td=class Td{constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(am.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(am.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,c=e.elements;return this.x=c[0]*t+c[3]*r+c[6]*o,this.y=c[1]*t+c[4]*r+c[7]*o,this.z=c[2]*t+c[5]*r+c[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,c=e.elements,u=1/(c[3]*t+c[7]*r+c[11]*o+c[15]);return this.x=(c[0]*t+c[4]*r+c[8]*o+c[12])*u,this.y=(c[1]*t+c[5]*r+c[9]*o+c[13])*u,this.z=(c[2]*t+c[6]*r+c[10]*o+c[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,c=e.x,u=e.y,d=e.z,m=e.w,p=2*(u*o-d*r),x=2*(d*t-c*o),y=2*(c*r-u*t);return this.x=t+m*p+u*y-d*x,this.y=r+m*x+d*p-c*y,this.z=o+m*y+c*x-u*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,c=e.elements;return this.x=c[0]*t+c[4]*r+c[8]*o,this.y=c[1]*t+c[5]*r+c[9]*o,this.z=c[2]*t+c[6]*r+c[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(mt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,c=e.z,u=t.x,d=t.y,m=t.z;return this.x=o*m-c*d,this.y=c*u-r*m,this.z=r*d-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Bu.copy(this).projectOnVector(e),this.sub(Bu)}reflect(e){return this.sub(Bu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(mt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Td.prototype.isVector3=!0;let se=Td;const Bu=new se,am=new Ir,wd=class wd{constructor(e,t,r,o,c,u,d,m,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,c,u,d,m,p)}set(e,t,r,o,c,u,d,m,p){const x=this.elements;return x[0]=e,x[1]=o,x[2]=d,x[3]=t,x[4]=c,x[5]=m,x[6]=r,x[7]=u,x[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,c=this.elements,u=r[0],d=r[3],m=r[6],p=r[1],x=r[4],y=r[7],g=r[2],S=r[5],E=r[8],N=o[0],v=o[3],_=o[6],P=o[1],F=o[4],b=o[7],U=o[2],L=o[5],M=o[8];return c[0]=u*N+d*P+m*U,c[3]=u*v+d*F+m*L,c[6]=u*_+d*b+m*M,c[1]=p*N+x*P+y*U,c[4]=p*v+x*F+y*L,c[7]=p*_+x*b+y*M,c[2]=g*N+S*P+E*U,c[5]=g*v+S*F+E*L,c[8]=g*_+S*b+E*M,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],c=e[3],u=e[4],d=e[5],m=e[6],p=e[7],x=e[8];return t*u*x-t*d*p-r*c*x+r*d*m+o*c*p-o*u*m}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],c=e[3],u=e[4],d=e[5],m=e[6],p=e[7],x=e[8],y=x*u-d*p,g=d*m-x*c,S=p*c-u*m,E=t*y+r*g+o*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const N=1/E;return e[0]=y*N,e[1]=(o*p-x*r)*N,e[2]=(d*r-o*u)*N,e[3]=g*N,e[4]=(x*t-o*m)*N,e[5]=(o*c-d*t)*N,e[6]=S*N,e[7]=(r*m-p*t)*N,e[8]=(u*t-r*c)*N,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,c,u,d){const m=Math.cos(c),p=Math.sin(c);return this.set(r*m,r*p,-r*(m*u+p*d)+u+e,-o*p,o*m,-o*(-p*u+m*d)+d+t,0,0,1),this}scale(e,t){return Ol("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zu.makeScale(e,t)),this}rotate(e){return Ol("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zu.makeRotation(-e)),this}translate(e,t){return Ol("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};wd.prototype.isMatrix3=!0;let lt=wd;const zu=new lt,om=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lm=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xv(){const s={enabled:!0,workingColorSpace:Vl,spaces:{},convert:function(o,c,u){return this.enabled===!1||c===u||!c||!u||(this.spaces[c].transfer===Nt&&(o.r=sr(o.r),o.g=sr(o.g),o.b=sr(o.b)),this.spaces[c].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[c].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Nt&&(o.r=qs(o.r),o.g=qs(o.g),o.b=qs(o.b))),o},workingToColorSpace:function(o,c){return this.convert(o,this.workingColorSpace,c)},colorSpaceToWorking:function(o,c){return this.convert(o,c,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Pr?Wl:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,c=this.workingColorSpace){return o.fromArray(this.spaces[c].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,c,u){return o.copy(this.spaces[u].fromXYZ).multiply(this.spaces[c].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[Vl]:{primaries:e,whitePoint:r,transfer:Wl,toXYZ:om,fromXYZ:lm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:e,whitePoint:r,transfer:Nt,toXYZ:om,fromXYZ:lm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),s}const vt=Xv();function sr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function qs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ps;class qv{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Ps===void 0&&(Ps=Xl("canvas")),Ps.width=e.width,Ps.height=e.height;const o=Ps.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=Ps}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Xl("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),c=o.data;for(let u=0;u<c.length;u++)c[u]=sr(c[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(sr(t[r]/255)*255):t[r]=sr(t[r]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Yv=0;class fd{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yv++}),this.uuid=Za(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let c;if(Array.isArray(o)){c=[];for(let u=0,d=o.length;u<d;u++)o[u].isDataTexture?c.push(Hu(o[u].image)):c.push(Hu(o[u]))}else c=Hu(o);r.url=c}return t||(e.images[this.uuid]=r),r}}function Hu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?qv.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}let Kv=0;const Gu=new se;class On extends Fr{constructor(e=On.DEFAULT_IMAGE,t=On.DEFAULT_MAPPING,r=ir,o=ir,c=Yn,u=Nr,d=ki,m=ii,p=On.DEFAULT_ANISOTROPY,x=Pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kv++}),this.uuid=Za(),this.name="",this.source=new fd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=c,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=m,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gu).x}get height(){return this.source.getSize(Gu).y}get depth(){return this.source.getSize(Gu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sh:e.x=e.x-Math.floor(e.x);break;case ir:e.x=e.x<0?0:1;break;case Mh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sh:e.y=e.y-Math.floor(e.y);break;case ir:e.y=e.y<0?0:1;break;case Mh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=pg;On.DEFAULT_ANISOTROPY=1;const Ad=class Ad{constructor(e=0,t=0,r=0,o=1){this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,c=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*c,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*c,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*c,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,c;const m=e.elements,p=m[0],x=m[4],y=m[8],g=m[1],S=m[5],E=m[9],N=m[2],v=m[6],_=m[10];if(Math.abs(x-g)<.01&&Math.abs(y-N)<.01&&Math.abs(E-v)<.01){if(Math.abs(x+g)<.1&&Math.abs(y+N)<.1&&Math.abs(E+v)<.1&&Math.abs(p+S+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const F=(p+1)/2,b=(S+1)/2,U=(_+1)/2,L=(x+g)/4,M=(y+N)/4,R=(E+v)/4;return F>b&&F>U?F<.01?(r=0,o=.707106781,c=.707106781):(r=Math.sqrt(F),o=L/r,c=M/r):b>U?b<.01?(r=.707106781,o=0,c=.707106781):(o=Math.sqrt(b),r=L/o,c=R/o):U<.01?(r=.707106781,o=.707106781,c=0):(c=Math.sqrt(U),r=M/c,o=R/c),this.set(r,o,c,t),this}let P=Math.sqrt((v-E)*(v-E)+(y-N)*(y-N)+(g-x)*(g-x));return Math.abs(P)<.001&&(P=1),this.x=(v-E)/P,this.y=(y-N)/P,this.z=(g-x)/P,this.w=Math.acos((p+S+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(mt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ad.prototype.isVector4=!0;let Kt=Ad;class $v extends Fr{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];const o=r.count;for(let c=0;c<o;c++)this.textures[c]=new On({width:e,height:t,depth:r.depth}),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,c=this.textures.length;o<c;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new fd(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bi extends $v{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class Ag extends On{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zv extends On{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Yl=class Yl{constructor(e,t,r,o,c,u,d,m,p,x,y,g,S,E,N,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,c,u,d,m,p,x,y,g,S,E,N,v)}set(e,t,r,o,c,u,d,m,p,x,y,g,S,E,N,v){const _=this.elements;return _[0]=e,_[4]=t,_[8]=r,_[12]=o,_[1]=c,_[5]=u,_[9]=d,_[13]=m,_[2]=p,_[6]=x,_[10]=y,_[14]=g,_[3]=S,_[7]=E,_[11]=N,_[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yl().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,r=e.elements,o=1/Ns.setFromMatrixColumn(e,0).length(),c=1/Ns.setFromMatrixColumn(e,1).length(),u=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*c,t[5]=r[5]*c,t[6]=r[6]*c,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,c=e.z,u=Math.cos(r),d=Math.sin(r),m=Math.cos(o),p=Math.sin(o),x=Math.cos(c),y=Math.sin(c);if(e.order==="XYZ"){const g=u*x,S=u*y,E=d*x,N=d*y;t[0]=m*x,t[4]=-m*y,t[8]=p,t[1]=S+E*p,t[5]=g-N*p,t[9]=-d*m,t[2]=N-g*p,t[6]=E+S*p,t[10]=u*m}else if(e.order==="YXZ"){const g=m*x,S=m*y,E=p*x,N=p*y;t[0]=g+N*d,t[4]=E*d-S,t[8]=u*p,t[1]=u*y,t[5]=u*x,t[9]=-d,t[2]=S*d-E,t[6]=N+g*d,t[10]=u*m}else if(e.order==="ZXY"){const g=m*x,S=m*y,E=p*x,N=p*y;t[0]=g-N*d,t[4]=-u*y,t[8]=E+S*d,t[1]=S+E*d,t[5]=u*x,t[9]=N-g*d,t[2]=-u*p,t[6]=d,t[10]=u*m}else if(e.order==="ZYX"){const g=u*x,S=u*y,E=d*x,N=d*y;t[0]=m*x,t[4]=E*p-S,t[8]=g*p+N,t[1]=m*y,t[5]=N*p+g,t[9]=S*p-E,t[2]=-p,t[6]=d*m,t[10]=u*m}else if(e.order==="YZX"){const g=u*m,S=u*p,E=d*m,N=d*p;t[0]=m*x,t[4]=N-g*y,t[8]=E*y+S,t[1]=y,t[5]=u*x,t[9]=-d*x,t[2]=-p*x,t[6]=S*y+E,t[10]=g-N*y}else if(e.order==="XZY"){const g=u*m,S=u*p,E=d*m,N=d*p;t[0]=m*x,t[4]=-y,t[8]=p*x,t[1]=g*y+N,t[5]=u*x,t[9]=S*y-E,t[2]=E*y-S,t[6]=d*x,t[10]=N*y+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qv,e,Jv)}lookAt(e,t,r){const o=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),wr.crossVectors(r,ei),wr.lengthSq()===0&&(Math.abs(r.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),wr.crossVectors(r,ei)),wr.normalize(),cl.crossVectors(ei,wr),o[0]=wr.x,o[4]=cl.x,o[8]=ei.x,o[1]=wr.y,o[5]=cl.y,o[9]=ei.y,o[2]=wr.z,o[6]=cl.z,o[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,c=this.elements,u=r[0],d=r[4],m=r[8],p=r[12],x=r[1],y=r[5],g=r[9],S=r[13],E=r[2],N=r[6],v=r[10],_=r[14],P=r[3],F=r[7],b=r[11],U=r[15],L=o[0],M=o[4],R=o[8],G=o[12],H=o[1],X=o[5],Z=o[9],J=o[13],z=o[2],k=o[6],ae=o[10],K=o[14],ee=o[3],$=o[7],Q=o[11],I=o[15];return c[0]=u*L+d*H+m*z+p*ee,c[4]=u*M+d*X+m*k+p*$,c[8]=u*R+d*Z+m*ae+p*Q,c[12]=u*G+d*J+m*K+p*I,c[1]=x*L+y*H+g*z+S*ee,c[5]=x*M+y*X+g*k+S*$,c[9]=x*R+y*Z+g*ae+S*Q,c[13]=x*G+y*J+g*K+S*I,c[2]=E*L+N*H+v*z+_*ee,c[6]=E*M+N*X+v*k+_*$,c[10]=E*R+N*Z+v*ae+_*Q,c[14]=E*G+N*J+v*K+_*I,c[3]=P*L+F*H+b*z+U*ee,c[7]=P*M+F*X+b*k+U*$,c[11]=P*R+F*Z+b*ae+U*Q,c[15]=P*G+F*J+b*K+U*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],c=e[12],u=e[1],d=e[5],m=e[9],p=e[13],x=e[2],y=e[6],g=e[10],S=e[14],E=e[3],N=e[7],v=e[11],_=e[15],P=m*S-p*g,F=d*S-p*y,b=d*g-m*y,U=u*S-p*x,L=u*g-m*x,M=u*y-d*x;return t*(N*P-v*F+_*b)-r*(E*P-v*U+_*L)+o*(E*F-N*U+_*M)-c*(E*b-N*L+v*M)}determinantAffine(){const e=this.elements,t=e[0],r=e[4],o=e[8],c=e[1],u=e[5],d=e[9],m=e[2],p=e[6],x=e[10];return t*(u*x-d*p)-r*(c*x-d*m)+o*(c*p-u*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],c=e[3],u=e[4],d=e[5],m=e[6],p=e[7],x=e[8],y=e[9],g=e[10],S=e[11],E=e[12],N=e[13],v=e[14],_=e[15],P=t*d-r*u,F=t*m-o*u,b=t*p-c*u,U=r*m-o*d,L=r*p-c*d,M=o*p-c*m,R=x*N-y*E,G=x*v-g*E,H=x*_-S*E,X=y*v-g*N,Z=y*_-S*N,J=g*_-S*v,z=P*J-F*Z+b*X+U*H-L*G+M*R;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/z;return e[0]=(d*J-m*Z+p*X)*k,e[1]=(o*Z-r*J-c*X)*k,e[2]=(N*M-v*L+_*U)*k,e[3]=(g*L-y*M-S*U)*k,e[4]=(m*H-u*J-p*G)*k,e[5]=(t*J-o*H+c*G)*k,e[6]=(v*b-E*M-_*F)*k,e[7]=(x*M-g*b+S*F)*k,e[8]=(u*Z-d*H+p*R)*k,e[9]=(r*H-t*Z-c*R)*k,e[10]=(E*L-N*b+_*P)*k,e[11]=(y*b-x*L-S*P)*k,e[12]=(d*G-u*X-m*R)*k,e[13]=(t*X-r*G+o*R)*k,e[14]=(N*F-E*U-v*P)*k,e[15]=(x*U-y*F+g*P)*k,this}scale(e){const t=this.elements,r=e.x,o=e.y,c=e.z;return t[0]*=r,t[4]*=o,t[8]*=c,t[1]*=r,t[5]*=o,t[9]*=c,t[2]*=r,t[6]*=o,t[10]*=c,t[3]*=r,t[7]*=o,t[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),c=1-r,u=e.x,d=e.y,m=e.z,p=c*u,x=c*d;return this.set(p*u+r,p*d-o*m,p*m+o*d,0,p*d+o*m,x*d+r,x*m-o*u,0,p*m-o*d,x*m+o*u,c*m*m+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,c,u){return this.set(1,r,c,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,c=t._x,u=t._y,d=t._z,m=t._w,p=c+c,x=u+u,y=d+d,g=c*p,S=c*x,E=c*y,N=u*x,v=u*y,_=d*y,P=m*p,F=m*x,b=m*y,U=r.x,L=r.y,M=r.z;return o[0]=(1-(N+_))*U,o[1]=(S+b)*U,o[2]=(E-F)*U,o[3]=0,o[4]=(S-b)*L,o[5]=(1-(g+_))*L,o[6]=(v+P)*L,o[7]=0,o[8]=(E+F)*M,o[9]=(v-P)*M,o[10]=(1-(g+N))*M,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const c=this.determinantAffine();if(c===0)return r.set(1,1,1),t.identity(),this;let u=Ns.set(o[0],o[1],o[2]).length();const d=Ns.set(o[4],o[5],o[6]).length(),m=Ns.set(o[8],o[9],o[10]).length();c<0&&(u=-u),vi.copy(this);const p=1/u,x=1/d,y=1/m;return vi.elements[0]*=p,vi.elements[1]*=p,vi.elements[2]*=p,vi.elements[4]*=x,vi.elements[5]*=x,vi.elements[6]*=x,vi.elements[8]*=y,vi.elements[9]*=y,vi.elements[10]*=y,t.setFromRotationMatrix(vi),r.x=u,r.y=d,r.z=m,this}makePerspective(e,t,r,o,c,u,d=Ei,m=!1){const p=this.elements,x=2*c/(t-e),y=2*c/(r-o),g=(t+e)/(t-e),S=(r+o)/(r-o);let E,N;if(m)E=c/(u-c),N=u*c/(u-c);else if(d===Ei)E=-(u+c)/(u-c),N=-2*u*c/(u-c);else if(d===Ka)E=-u/(u-c),N=-u*c/(u-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=x,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=y,p[9]=S,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=N,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,t,r,o,c,u,d=Ei,m=!1){const p=this.elements,x=2/(t-e),y=2/(r-o),g=-(t+e)/(t-e),S=-(r+o)/(r-o);let E,N;if(m)E=1/(u-c),N=u/(u-c);else if(d===Ei)E=-2/(u-c),N=-(u+c)/(u-c);else if(d===Ka)E=-1/(u-c),N=-c/(u-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=x,p[4]=0,p[8]=0,p[12]=g,p[1]=0,p[5]=y,p[9]=0,p[13]=S,p[2]=0,p[6]=0,p[10]=E,p[14]=N,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}};Yl.prototype.isMatrix4=!0;let Wt=Yl;const Ns=new se,vi=new Wt,Qv=new se(0,0,0),Jv=new se(1,1,1),wr=new se,cl=new se,ei=new se,cm=new Wt,um=new Ir;class Ur{constructor(e=0,t=0,r=0,o=Ur.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,c=o[0],u=o[4],d=o[8],m=o[1],p=o[5],x=o[9],y=o[2],g=o[6],S=o[10];switch(t){case"XYZ":this._y=Math.asin(mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-x,S),this._z=Math.atan2(-u,c)):(this._x=Math.atan2(g,p),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-y,c),this._z=0);break;case"ZXY":this._x=Math.asin(mt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-y,S),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-mt(y,-1,1)),Math.abs(y)<.9999999?(this._x=Math.atan2(g,S),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(mt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-x,p),this._y=Math.atan2(-y,c)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(g,p),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-x,S),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return cm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return um.setFromEuler(this),this.setFromQuaternion(um,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ur.DEFAULT_ORDER="XYZ";class pd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let jv=0;const hm=new se,Ds=new Ir,Zi=new Wt,ul=new se,La=new se,ex=new se,tx=new Ir,dm=new se(1,0,0),fm=new se(0,1,0),pm=new se(0,0,1),mm={type:"added"},nx={type:"removed"},Ls={type:"childadded",child:null},Vu={type:"childremoved",child:null};class En extends Fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jv++}),this.uuid=Za(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=En.DEFAULT_UP.clone();const e=new se,t=new Ur,r=new Ir,o=new se(1,1,1);function c(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(c),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Wt},normalMatrix:{value:new lt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=En.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(dm,e)}rotateY(e){return this.rotateOnAxis(fm,e)}rotateZ(e){return this.rotateOnAxis(pm,e)}translateOnAxis(e,t){return hm.copy(e).applyQuaternion(this.quaternion),this.position.add(hm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dm,e)}translateY(e){return this.translateOnAxis(fm,e)}translateZ(e){return this.translateOnAxis(pm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?ul.copy(e):ul.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),La.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(La,ul,this.up):Zi.lookAt(ul,La,this.up),this.quaternion.setFromRotationMatrix(Zi),o&&(Zi.extractRotation(o.matrixWorld),Ds.setFromRotationMatrix(Zi),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mm),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):Ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nx),Vu.child=e,this.dispatchEvent(Vu),Vu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mm),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let c=0,u=o.length;c<u;c++)o[c].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,e,ex),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,tx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,r=e.y,o=e.z,c=this.matrix.elements;c[12]+=t-c[0]*t-c[4]*r-c[8]*o,c[13]+=r-c[1]*t-c[5]*r-c[9]*o,c[14]+=o-c[2]*t-c[6]*r-c[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){const c=this.children;for(let u=0,d=c.length;u<d;u++)c[u].updateWorldMatrix(!1,!0,r)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(d=>({...d})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function c(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let p=0,x=m.length;p<x;p++){const y=m[p];c(e.shapes,y)}else c(e.shapes,m)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,p=this.material.length;m<p;m++)d.push(c(e.materials,this.material[m]));o.material=d}else o.material=c(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];o.animations.push(c(e.animations,m))}}if(t){const d=u(e.geometries),m=u(e.materials),p=u(e.textures),x=u(e.images),y=u(e.shapes),g=u(e.skeletons),S=u(e.animations),E=u(e.nodes);d.length>0&&(r.geometries=d),m.length>0&&(r.materials=m),p.length>0&&(r.textures=p),x.length>0&&(r.images=x),y.length>0&&(r.shapes=y),g.length>0&&(r.skeletons=g),S.length>0&&(r.animations=S),E.length>0&&(r.nodes=E)}return r.object=o,r;function u(d){const m=[];for(const p in d){const x=d[p];delete x.metadata,m.push(x)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}En.DEFAULT_UP=new se(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ba extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ix={type:"move"};class Wu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ba,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ba,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new se,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new se),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ba,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new se,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new se,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,c=null,u=null;const d=this._targetRay,m=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){u=!0;for(const N of e.hand.values()){const v=t.getJointPose(N,r),_=this._getHandJoint(p,N);v!==null&&(_.matrix.fromArray(v.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=v.radius),_.visible=v!==null}const x=p.joints["index-finger-tip"],y=p.joints["thumb-tip"],g=x.position.distanceTo(y.position),S=.02,E=.005;p.inputState.pinching&&g>S+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&g<=S-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(c=t.getPose(e.gripSpace,r),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:e,target:this})));d!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&c!==null&&(o=c),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(ix)))}return d!==null&&(d.visible=o!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Ba;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const Cg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ar={h:0,s:0,l:0},hl={h:0,s:0,l:0};function Xu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class xt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,o=vt.workingColorSpace){return this.r=e,this.g=t,this.b=r,vt.colorSpaceToWorking(this,o),this}setHSL(e,t,r,o=vt.workingColorSpace){if(e=zv(e,1),t=mt(t,0,1),r=mt(r,0,1),t===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+t):r+t-r*t,u=2*r-c;this.r=Xu(u,c,e+1/3),this.g=Xu(u,c,e),this.b=Xu(u,c,e-1/3)}return vt.colorSpaceToWorking(this,o),this}setStyle(e,t=ni){function r(c){c!==void 0&&parseFloat(c)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const u=o[1],d=o[2];switch(u){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,t);if(c=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(100,parseFloat(c[1]))/100,Math.min(100,parseFloat(c[2]))/100,Math.min(100,parseFloat(c[3]))/100,t);break;case"hsl":case"hsla":if(c=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=o[1],u=c.length;if(u===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(c,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ni){const r=Cg[e.toLowerCase()];return r!==void 0?this.setHex(r,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ni){return vt.workingToColorSpace(Nn.copy(this),e),Math.round(mt(Nn.r*255,0,255))*65536+Math.round(mt(Nn.g*255,0,255))*256+Math.round(mt(Nn.b*255,0,255))}getHexString(e=ni){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(Nn.copy(this),t);const r=Nn.r,o=Nn.g,c=Nn.b,u=Math.max(r,o,c),d=Math.min(r,o,c);let m,p;const x=(d+u)/2;if(d===u)m=0,p=0;else{const y=u-d;switch(p=x<=.5?y/(u+d):y/(2-u-d),u){case r:m=(o-c)/y+(o<c?6:0);break;case o:m=(c-r)/y+2;break;case c:m=(r-o)/y+4;break}m/=6}return e.h=m,e.s=p,e.l=x,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=ni){vt.workingToColorSpace(Nn.copy(this),e);const t=Nn.r,r=Nn.g,o=Nn.b;return e!==ni?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Ar),this.setHSL(Ar.h+e,Ar.s+t,Ar.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Ar),e.getHSL(hl);const r=ku(Ar.h,hl.h,t),o=ku(Ar.s,hl.s,t),c=ku(Ar.l,hl.l,t);return this.setHSL(r,o,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,c=e.elements;return this.r=c[0]*t+c[3]*r+c[6]*o,this.g=c[1]*t+c[4]*r+c[7]*o,this.b=c[2]*t+c[5]*r+c[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nn=new xt;xt.NAMES=Cg;class rx extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ur,this.environmentIntensity=1,this.environmentRotation=new Ur,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const xi=new se,Qi=new se,qu=new se,Ji=new se,Is=new se,Us=new se,gm=new se,Yu=new se,Ku=new se,$u=new se,Zu=new Kt,Qu=new Kt,Ju=new Kt;class Mi{constructor(e=new se,t=new se,r=new se){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),xi.subVectors(e,t),o.cross(xi);const c=o.lengthSq();return c>0?o.multiplyScalar(1/Math.sqrt(c)):o.set(0,0,0)}static getBarycoord(e,t,r,o,c){xi.subVectors(o,t),Qi.subVectors(r,t),qu.subVectors(e,t);const u=xi.dot(xi),d=xi.dot(Qi),m=xi.dot(qu),p=Qi.dot(Qi),x=Qi.dot(qu),y=u*p-d*d;if(y===0)return c.set(0,0,0),null;const g=1/y,S=(p*m-d*x)*g,E=(u*x-d*m)*g;return c.set(1-S-E,E,S)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,r,o,c,u,d,m){return this.getBarycoord(e,t,r,o,Ji)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,Ji.x),m.addScaledVector(u,Ji.y),m.addScaledVector(d,Ji.z),m)}static getInterpolatedAttribute(e,t,r,o,c,u){return Zu.setScalar(0),Qu.setScalar(0),Ju.setScalar(0),Zu.fromBufferAttribute(e,t),Qu.fromBufferAttribute(e,r),Ju.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(Zu,c.x),u.addScaledVector(Qu,c.y),u.addScaledVector(Ju,c.z),u}static isFrontFacing(e,t,r,o){return xi.subVectors(r,t),Qi.subVectors(e,t),xi.cross(Qi).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),xi.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Mi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Mi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,c){return Mi.getInterpolation(e,this.a,this.b,this.c,t,r,o,c)}containsPoint(e){return Mi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Mi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,c=this.c;let u,d;Is.subVectors(o,r),Us.subVectors(c,r),Yu.subVectors(e,r);const m=Is.dot(Yu),p=Us.dot(Yu);if(m<=0&&p<=0)return t.copy(r);Ku.subVectors(e,o);const x=Is.dot(Ku),y=Us.dot(Ku);if(x>=0&&y<=x)return t.copy(o);const g=m*y-x*p;if(g<=0&&m>=0&&x<=0&&m-x>0)return u=m/(m-x),t.copy(r).addScaledVector(Is,u);$u.subVectors(e,c);const S=Is.dot($u),E=Us.dot($u);if(E>=0&&S<=E)return t.copy(c);const N=S*p-m*E;if(N<=0&&p>=0&&E<=0)return d=p/(p-E),t.copy(r).addScaledVector(Us,d);const v=x*E-S*y;if(v<=0&&y-x>=0&&S-E>=0)return gm.subVectors(c,o),d=(y-x)/(y-x+(S-E)),t.copy(o).addScaledVector(gm,d);const _=1/(v+N+g);return u=N*_,d=g*_,t.copy(r).addScaledVector(Is,u).addScaledVector(Us,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Qa{constructor(e=new se(1/0,1/0,1/0),t=new se(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(t===!0&&c!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let u=0,d=c.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,yi):yi.fromBufferAttribute(c,u),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),dl.copy(r.boundingBox)),dl.applyMatrix4(e.matrixWorld),this.union(dl)}const o=e.children;for(let c=0,u=o.length;c<u;c++)this.expandByObject(o[c],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ia),fl.subVectors(this.max,Ia),Fs.subVectors(e.a,Ia),Os.subVectors(e.b,Ia),ks.subVectors(e.c,Ia),Cr.subVectors(Os,Fs),br.subVectors(ks,Os),Qr.subVectors(Fs,ks);let t=[0,-Cr.z,Cr.y,0,-br.z,br.y,0,-Qr.z,Qr.y,Cr.z,0,-Cr.x,br.z,0,-br.x,Qr.z,0,-Qr.x,-Cr.y,Cr.x,0,-br.y,br.x,0,-Qr.y,Qr.x,0];return!ju(t,Fs,Os,ks,fl)||(t=[1,0,0,0,1,0,0,0,1],!ju(t,Fs,Os,ks,fl))?!1:(pl.crossVectors(Cr,br),t=[pl.x,pl.y,pl.z],ju(t,Fs,Os,ks,fl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ji=[new se,new se,new se,new se,new se,new se,new se,new se],yi=new se,dl=new Qa,Fs=new se,Os=new se,ks=new se,Cr=new se,br=new se,Qr=new se,Ia=new se,fl=new se,pl=new se,Jr=new se;function ju(s,e,t,r,o){for(let c=0,u=s.length-3;c<=u;c+=3){Jr.fromArray(s,c);const d=o.x*Math.abs(Jr.x)+o.y*Math.abs(Jr.y)+o.z*Math.abs(Jr.z),m=e.dot(Jr),p=t.dot(Jr),x=r.dot(Jr);if(Math.max(-Math.max(m,p,x),Math.min(m,p,x))>d)return!1}return!0}const rn=new se,ml=new rt;let sx=0;class ts extends Fr{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Uv,this.updateRanges=[],this.gpuType=Oi,this.version=0,this._normalizationScale=e!==void 0?dd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,c=this.itemSize;o<c;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)ml.fromBufferAttribute(this,t),ml.applyMatrix3(e),this.setXY(t,ml.x,ml.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,c){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o),c=this._normalize(c)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gv(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vv(e,this.array)}}class bg extends ts{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class Rg extends ts{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class hn extends ts{constructor(e,t,r){super(new Float32Array(e),t,r)}}const ax=new Qa,Ua=new se,eh=new se;class md{constructor(e=new se,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):ax.setFromPoints(e).getCenter(r);let o=0;for(let c=0,u=e.length;c<u;c++)o=Math.max(o,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ua.subVectors(e,this.center);const t=Ua.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(Ua,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ua.copy(e.center).add(eh)),this.expandByPoint(Ua.copy(e.center).sub(eh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let ox=0;const ui=new Wt,th=new En,Bs=new se,ti=new Qa,Fa=new Qa,xn=new se;class Ti extends Fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Za(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fv(e)?Rg:bg)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new lt().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,r){return ui.makeTranslation(e,t,r),this.applyMatrix4(ui),this}scale(e,t,r){return ui.makeScale(e,t,r),this.applyMatrix4(ui),this}lookAt(e){return th.lookAt(e),th.updateMatrix(),this.applyMatrix4(th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,c=e.length;o<c;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new hn(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const c=e[o];t.setXYZ(o,c.x,c.y,c.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new se(-1/0,-1/0,-1/0),new se(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const c=t[r];ti.setFromBufferAttribute(c),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new md);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new se,1/0);return}if(e){const r=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let c=0,u=t.length;c<u;c++){const d=t[c];Fa.setFromBufferAttribute(d),this.morphTargetsRelative?(xn.addVectors(ti.min,Fa.min),ti.expandByPoint(xn),xn.addVectors(ti.max,Fa.max),ti.expandByPoint(xn)):(ti.expandByPoint(Fa.min),ti.expandByPoint(Fa.max))}ti.getCenter(r);let o=0;for(let c=0,u=e.count;c<u;c++)xn.fromBufferAttribute(e,c),o=Math.max(o,r.distanceToSquared(xn));if(t)for(let c=0,u=t.length;c<u;c++){const d=t[c],m=this.morphTargetsRelative;for(let p=0,x=d.count;p<x;p++)xn.fromBufferAttribute(d,p),m&&(Bs.fromBufferAttribute(e,p),xn.add(Bs)),o=Math.max(o,r.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,c=t.uv;let u=this.getAttribute("tangent");(u===void 0||u.count!==r.count)&&(u=new ts(new Float32Array(4*r.count),4),this.setAttribute("tangent",u));const d=[],m=[],p=new Uint8Array(r.count);for(let G=0;G<r.count;G++)d[G]=new se,m[G]=new se;const x=new se,y=new se,g=new se,S=new rt,E=new rt,N=new rt,v=new se,_=new se;function P(G,H,X){p[G]=p[H]=p[X]=1,x.fromBufferAttribute(r,G),y.fromBufferAttribute(r,H),g.fromBufferAttribute(r,X),S.fromBufferAttribute(c,G),E.fromBufferAttribute(c,H),N.fromBufferAttribute(c,X),y.sub(x),g.sub(x),E.sub(S),N.sub(S);const Z=1/(E.x*N.y-N.x*E.y);isFinite(Z)&&(v.copy(y).multiplyScalar(N.y).addScaledVector(g,-E.y).multiplyScalar(Z),_.copy(g).multiplyScalar(E.x).addScaledVector(y,-N.x).multiplyScalar(Z),d[G].add(v),d[H].add(v),d[X].add(v),m[G].add(_),m[H].add(_),m[X].add(_))}let F=this.groups;F.length===0&&(F=[{start:0,count:e.count}]);for(let G=0,H=F.length;G<H;++G){const X=F[G],Z=X.start,J=X.count;for(let z=Z,k=Z+J;z<k;z+=3)P(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const b=new se,U=new se,L=new se,M=new se;function R(G){L.fromBufferAttribute(o,G),M.copy(L);const H=d[G];b.copy(H),b.sub(L.multiplyScalar(L.dot(H))).normalize(),U.crossVectors(M,H);const Z=U.dot(m[G])<0?-1:1;u.setXYZW(G,b.x,b.y,b.z,Z)}for(let G=0,H=r.count;G<H;++G)p[G]&&R(G);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new ts(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let g=0,S=r.count;g<S;g++)r.setXYZ(g,0,0,0);const o=new se,c=new se,u=new se,d=new se,m=new se,p=new se,x=new se,y=new se;if(e)for(let g=0,S=e.count;g<S;g+=3){const E=e.getX(g+0),N=e.getX(g+1),v=e.getX(g+2);o.fromBufferAttribute(t,E),c.fromBufferAttribute(t,N),u.fromBufferAttribute(t,v),x.subVectors(u,c),y.subVectors(o,c),x.cross(y),d.fromBufferAttribute(r,E),m.fromBufferAttribute(r,N),p.fromBufferAttribute(r,v),d.add(x),m.add(x),p.add(x),r.setXYZ(E,d.x,d.y,d.z),r.setXYZ(N,m.x,m.y,m.z),r.setXYZ(v,p.x,p.y,p.z)}else for(let g=0,S=t.count;g<S;g+=3)o.fromBufferAttribute(t,g+0),c.fromBufferAttribute(t,g+1),u.fromBufferAttribute(t,g+2),x.subVectors(u,c),y.subVectors(o,c),x.cross(y),r.setXYZ(g+0,x.x,x.y,x.z),r.setXYZ(g+1,x.x,x.y,x.z),r.setXYZ(g+2,x.x,x.y,x.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(d,m){const p=d.array,x=d.itemSize,y=d.normalized,g=new p.constructor(m.length*x);let S=0,E=0;for(let N=0,v=m.length;N<v;N++){d.isInterleavedBufferAttribute?S=m[N]*d.data.stride+d.offset:S=m[N]*x;for(let _=0;_<x;_++)g[E++]=p[S++]}return new ts(g,x,y)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ti,r=this.index.array,o=this.attributes;for(const d in o){const m=o[d],p=e(m,r);t.setAttribute(d,p)}const c=this.morphAttributes;for(const d in c){const m=[],p=c[d];for(let x=0,y=p.length;x<y;x++){const g=p[x],S=e(g,r);m.push(S)}t.morphAttributes[d]=m}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,m=u.length;d<m;d++){const p=u[d];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const m in r){const p=r[m];e.data.attributes[m]=p.toJSON(e.data)}const o={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],x=[];for(let y=0,g=p.length;y<g;y++){const S=p[y];x.push(S.toJSON(e.data))}x.length>0&&(o[m]=x,c=!0)}c&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const o=e.attributes;for(const p in o){const x=o[p];this.setAttribute(p,x.clone(t))}const c=e.morphAttributes;for(const p in c){const x=[],y=c[p];for(let g=0,S=y.length;g<S;g++)x.push(y[g].clone(t));this.morphAttributes[p]=x}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let p=0,x=u.length;p<x;p++){const y=u[p];this.addGroup(y.start,y.count,y.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const nh=new se,lx=new se,cx=new lt;class tr{constructor(e=new se(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=nh.subVectors(r,t).cross(lx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){const o=e.delta(nh),c=this.normal.dot(o);if(c===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/c;return r===!0&&(u<0||u>1)?null:t.copy(e.start).addScaledVector(o,u)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||cx.getNormalMatrix(e),o=this.coplanarPoint(nh).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let ux=0;class Ja extends Fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=Za(),this.name="",this.type="Material",this.blending=Wa,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sg,this.blendDst=ag,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Xa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ou,this.stencilZFail=Ou,this.stencilZPass=Ou,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector2&&r&&r.isVector2||o&&o.isEuler&&r&&r.isEuler||o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(c=>c.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(c){const u=[];for(const d in c){const m=c[d];delete m.metadata,u.push(m)}return u}if(t){const c=o(e.textures),u=o(e.images);c.length>0&&(r.textures=c),u.length>0&&(r.images=u)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new tr().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new rt().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let c=0;c!==o;++c)r[c]=t[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const er=new se,ih=new se,gl=new se,_l=new se;class gd{constructor(e=new se,t=new se(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,er)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=er.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(er.copy(this.origin).addScaledVector(this.direction,t),er.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){ih.copy(e).add(t).multiplyScalar(.5),gl.copy(t).sub(e).normalize(),_l.copy(this.origin).sub(ih);const c=e.distanceTo(t)*.5,u=-this.direction.dot(gl),d=_l.dot(this.direction),m=-_l.dot(gl),p=_l.lengthSq(),x=Math.abs(1-u*u);let y,g,S,E;if(x>0)if(y=u*m-d,g=u*d-m,E=c*x,y>=0)if(g>=-E)if(g<=E){const N=1/x;y*=N,g*=N,S=y*(y+u*g+2*d)+g*(u*y+g+2*m)+p}else g=c,y=Math.max(0,-(u*g+d)),S=-y*y+g*(g+2*m)+p;else g=-c,y=Math.max(0,-(u*g+d)),S=-y*y+g*(g+2*m)+p;else g<=-E?(y=Math.max(0,-(-u*c+d)),g=y>0?-c:Math.min(Math.max(-c,-m),c),S=-y*y+g*(g+2*m)+p):g<=E?(y=0,g=Math.min(Math.max(-c,-m),c),S=g*(g+2*m)+p):(y=Math.max(0,-(u*c+d)),g=y>0?c:Math.min(Math.max(-c,-m),c),S=-y*y+g*(g+2*m)+p);else g=u>0?-c:c,y=Math.max(0,-(u*g+d)),S=-y*y+g*(g+2*m)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,y),o&&o.copy(ih).addScaledVector(gl,g),S}intersectSphere(e,t){if(e.radius<0)return null;er.subVectors(e.center,this.origin);const r=er.dot(this.direction),o=er.dot(er)-r*r,c=e.radius*e.radius;if(o>c)return null;const u=Math.sqrt(c-o),d=r-u,m=r+u;return m<0?null:d<0?this.at(m,t):this.at(d,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,c,u,d,m;const p=1/this.direction.x,x=1/this.direction.y,y=1/this.direction.z,g=this.origin;return p>=0?(r=(e.min.x-g.x)*p,o=(e.max.x-g.x)*p):(r=(e.max.x-g.x)*p,o=(e.min.x-g.x)*p),x>=0?(c=(e.min.y-g.y)*x,u=(e.max.y-g.y)*x):(c=(e.max.y-g.y)*x,u=(e.min.y-g.y)*x),r>u||c>o||((c>r||isNaN(r))&&(r=c),(u<o||isNaN(o))&&(o=u),y>=0?(d=(e.min.z-g.z)*y,m=(e.max.z-g.z)*y):(d=(e.max.z-g.z)*y,m=(e.min.z-g.z)*y),r>m||d>o)||((d>r||r!==r)&&(r=d),(m<o||o!==o)&&(o=m),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,er)!==null}intersectTriangle(e,t,r,o,c){const u=this.origin,d=this.direction,m=d.x,p=d.y,x=d.z,y=e.x-u.x,g=e.y-u.y,S=e.z-u.z,E=t.x-u.x,N=t.y-u.y,v=t.z-u.z,_=r.x-u.x,P=r.y-u.y,F=r.z-u.z,b=Math.abs(m),U=Math.abs(p),L=Math.abs(x);let M,R,G,H,X,Z,J,z,k,ae,K,ee;if(b>=U&&b>=L?(G=m,Z=y,k=E,ee=_,m>=0?(M=p,R=x,H=g,X=S,J=N,z=v,ae=P,K=F):(M=x,R=p,H=S,X=g,J=v,z=N,ae=F,K=P)):U>=L?(G=p,Z=g,k=N,ee=P,p>=0?(M=x,R=m,H=S,X=y,J=v,z=E,ae=F,K=_):(M=m,R=x,H=y,X=S,J=E,z=v,ae=_,K=F)):(G=x,Z=S,k=v,ee=F,x>=0?(M=m,R=p,H=y,X=g,J=E,z=N,ae=_,K=P):(M=p,R=m,H=g,X=y,J=N,z=E,ae=P,K=_)),G===0)return null;const $=M/G,Q=R/G,I=1/G,re=H-$*Z,Ne=X-Q*Z,oe=J-$*k,ge=z-Q*k,Me=ae-$*ee,Ue=K-Q*ee,_e=Me*ge-Ue*oe,ze=re*Ue-Ne*Me,yt=oe*Ne-ge*re;if(o){if(_e<0||ze<0||yt<0)return null}else if((_e<0||ze<0||yt<0)&&(_e>0||ze>0||yt>0))return null;const je=_e+ze+yt;if(je===0)return null;const Et=I*(_e*Z+ze*k+yt*ee);return(je>0?Et<0:Et>0)?null:this.at(Et/je,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pg extends Ja{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ur,this.combine=og,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _m=new Wt,jr=new gd,vl=new md,vm=new se,xl=new se,yl=new se,Sl=new se,rh=new se,Ml=new se,xm=new se,El=new se;class ar extends En{constructor(e=new Ti,t=new Pg){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const d=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,c=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(c&&d){Ml.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const x=d[m],y=c[m];x!==0&&(rh.fromBufferAttribute(y,e),u?Ml.addScaledVector(rh,x):Ml.addScaledVector(rh.sub(t),x))}t.add(Ml)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.material,c=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),vl.copy(r.boundingSphere),vl.applyMatrix4(c),jr.copy(e.ray).recast(e.near),!(vl.containsPoint(jr.origin)===!1&&(jr.intersectSphere(vl,vm)===null||jr.origin.distanceToSquared(vm)>(e.far-e.near)**2))&&(_m.copy(c).invert(),jr.copy(e.ray).applyMatrix4(_m),!(r.boundingBox!==null&&jr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,jr)))}_computeIntersections(e,t,r){let o;const c=this.geometry,u=this.material,d=c.index,m=c.attributes.position,p=c.attributes.uv,x=c.attributes.uv1,y=c.attributes.normal,g=c.groups,S=c.drawRange;if(d!==null)if(Array.isArray(u))for(let E=0,N=g.length;E<N;E++){const v=g[E],_=u[v.materialIndex],P=Math.max(v.start,S.start),F=Math.min(d.count,Math.min(v.start+v.count,S.start+S.count));for(let b=P,U=F;b<U;b+=3){const L=d.getX(b),M=d.getX(b+1),R=d.getX(b+2);o=Tl(this,_,e,r,p,x,y,L,M,R),o&&(o.faceIndex=Math.floor(b/3),o.face.materialIndex=v.materialIndex,t.push(o))}}else{const E=Math.max(0,S.start),N=Math.min(d.count,S.start+S.count);for(let v=E,_=N;v<_;v+=3){const P=d.getX(v),F=d.getX(v+1),b=d.getX(v+2);o=Tl(this,u,e,r,p,x,y,P,F,b),o&&(o.faceIndex=Math.floor(v/3),t.push(o))}}else if(m!==void 0)if(Array.isArray(u))for(let E=0,N=g.length;E<N;E++){const v=g[E],_=u[v.materialIndex],P=Math.max(v.start,S.start),F=Math.min(m.count,Math.min(v.start+v.count,S.start+S.count));for(let b=P,U=F;b<U;b+=3){const L=b,M=b+1,R=b+2;o=Tl(this,_,e,r,p,x,y,L,M,R),o&&(o.faceIndex=Math.floor(b/3),o.face.materialIndex=v.materialIndex,t.push(o))}}else{const E=Math.max(0,S.start),N=Math.min(m.count,S.start+S.count);for(let v=E,_=N;v<_;v+=3){const P=v,F=v+1,b=v+2;o=Tl(this,u,e,r,p,x,y,P,F,b),o&&(o.faceIndex=Math.floor(v/3),t.push(o))}}}}function hx(s,e,t,r,o,c,u,d){let m;if(e.side===Kn?m=r.intersectTriangle(u,c,o,!0,d):m=r.intersectTriangle(o,c,u,e.side===ns,d),m===null)return null;El.copy(d),El.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(El);return p<t.near||p>t.far?null:{distance:p,point:El.clone(),object:s}}function Tl(s,e,t,r,o,c,u,d,m,p){s.getVertexPosition(d,xl),s.getVertexPosition(m,yl),s.getVertexPosition(p,Sl);const x=hx(s,e,t,r,xl,yl,Sl,xm);if(x){const y=new se;Mi.getBarycoord(xm,xl,yl,Sl,y),o&&(x.uv=Mi.getInterpolatedAttribute(o,d,m,p,y,new rt)),c&&(x.uv1=Mi.getInterpolatedAttribute(c,d,m,p,y,new rt)),u&&(x.normal=Mi.getInterpolatedAttribute(u,d,m,p,y,new se),x.normal.dot(r.direction)>0&&x.normal.multiplyScalar(-1));const g={a:d,b:m,c:p,normal:new se,materialIndex:0};Mi.getNormal(xl,yl,Sl,g.normal),x.face=g,x.barycoord=y}return x}class dx extends On{constructor(e=null,t=1,r=1,o,c,u,d,m,p=Mn,x=Mn,y,g){super(null,u,d,m,p,x,o,c,y,g),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const es=new md,fx=new rt(.5,.5),wl=new se;class $a{constructor(e=new tr,t=new tr,r=new tr,o=new tr,c=new tr,u=new tr){this.planes=[e,t,r,o,c,u]}set(e,t,r,o,c,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(o),d[4].copy(c),d[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Ei,r=!1){const o=this.planes,c=e.elements,u=c[0],d=c[1],m=c[2],p=c[3],x=c[4],y=c[5],g=c[6],S=c[7],E=c[8],N=c[9],v=c[10],_=c[11],P=c[12],F=c[13],b=c[14],U=c[15];if(o[0].setComponents(p-u,S-x,_-E,U-P).normalize(),o[1].setComponents(p+u,S+x,_+E,U+P).normalize(),o[2].setComponents(p+d,S+y,_+N,U+F).normalize(),o[3].setComponents(p-d,S-y,_-N,U-F).normalize(),r)o[4].setComponents(m,g,v,b).normalize(),o[5].setComponents(p-m,S-g,_-v,U-b).normalize();else if(o[4].setComponents(p-m,S-g,_-v,U-b).normalize(),t===Ei)o[5].setComponents(p+m,S+g,_+v,U+b).normalize();else if(t===Ka)o[5].setComponents(m,g,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);const t=fx.distanceTo(e.center);return es.radius=.7071067811865476+t,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let c=0;c<6;c++)if(t[c].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(wl.x=o.normal.x>0?e.max.x:e.min.x,wl.y=o.normal.y>0?e.max.y:e.min.y,wl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(wl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ym=new Wt;class _d{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,r=this._frustums;for(let o=0;o<t.length;o++){const c=t[o];ym.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),r[o]===void 0&&(r[o]=new $a),r[o].setFromProjectionMatrix(ym,c.coordinateSystem,c.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,r=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new $a),t[o].copy(r[o]);return this._count=e._count,this}clone(){return new _d().copy(this)}}class Ng extends On{constructor(e=[],t=Ys,r,o,c,u,d,m,p,x){super(e,t,r,o,c,u,d,m,p,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class $s extends On{constructor(e,t,r=zi,o,c,u,d=Mn,m=Mn,p,x=Lr,y=1){if(x!==Lr&&x!==Dr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:e,height:t,depth:y};super(g,o,c,u,d,m,x,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Dg extends $s{constructor(e,t=zi,r=Ys,o,c,u=Mn,d=Mn,m,p=Lr){const x={width:e,height:e,depth:1},y=[x,x,x,x,x,x];super(e,e,t,r,o,c,u,d,m,p),this.image=y,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Lg extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ja extends Ti{constructor(e=1,t=1,r=1,o=1,c=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:c,depthSegments:u};const d=this;o=Math.floor(o),c=Math.floor(c),u=Math.floor(u);const m=[],p=[],x=[],y=[];let g=0,S=0;E("z","y","x",-1,-1,r,t,e,u,c,0),E("z","y","x",1,-1,r,t,-e,u,c,1),E("x","z","y",1,1,e,r,t,o,u,2),E("x","z","y",1,-1,e,r,-t,o,u,3),E("x","y","z",1,-1,e,t,r,o,c,4),E("x","y","z",-1,-1,e,t,-r,o,c,5),this.setIndex(m),this.setAttribute("position",new hn(p,3)),this.setAttribute("normal",new hn(x,3)),this.setAttribute("uv",new hn(y,2));function E(N,v,_,P,F,b,U,L,M,R,G){const H=b/M,X=U/R,Z=b/2,J=U/2,z=L/2,k=M+1,ae=R+1;let K=0,ee=0;const $=new se;for(let Q=0;Q<ae;Q++){const I=Q*X-J;for(let re=0;re<k;re++){const Ne=re*H-Z;$[N]=Ne*P,$[v]=I*F,$[_]=z,p.push($.x,$.y,$.z),$[N]=0,$[v]=0,$[_]=L>0?1:-1,x.push($.x,$.y,$.z),y.push(re/M),y.push(1-Q/R),K+=1}}for(let Q=0;Q<R;Q++)for(let I=0;I<M;I++){const re=g+I+k*Q,Ne=g+I+k*(Q+1),oe=g+(I+1)+k*(Q+1),ge=g+(I+1)+k*Q;m.push(re,Ne,ge),m.push(Ne,oe,ge),ee+=6}d.addGroup(S,ee,G),S+=ee,g+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ja(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class vd extends Ti{constructor(e=1,t=32,r=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:r,thetaLength:o},t=Math.max(3,t);const c=[],u=[],d=[],m=[],p=new se,x=new rt;u.push(0,0,0),d.push(0,0,1),m.push(.5,.5);for(let y=0,g=3;y<=t;y++,g+=3){const S=r+y/t*o;p.x=e*Math.cos(S),p.y=e*Math.sin(S),u.push(p.x,p.y,p.z),d.push(0,0,1),x.x=(u[g]/e+1)/2,x.y=(u[g+1]/e+1)/2,m.push(x.x,x.y)}for(let y=1;y<=t;y++)c.push(y,y+1,0);this.setIndex(c),this.setAttribute("position",new hn(u,3)),this.setAttribute("normal",new hn(d,3)),this.setAttribute("uv",new hn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vd(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class xd extends Ti{constructor(e=1,t=1,r=1,o=32,c=1,u=!1,d=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:c,openEnded:u,thetaStart:d,thetaLength:m};const p=this;o=Math.floor(o),c=Math.floor(c);const x=[],y=[],g=[],S=[];let E=0;const N=[],v=r/2;let _=0;P(),u===!1&&(e>0&&F(!0),t>0&&F(!1)),this.setIndex(x),this.setAttribute("position",new hn(y,3)),this.setAttribute("normal",new hn(g,3)),this.setAttribute("uv",new hn(S,2));function P(){const b=new se,U=new se;let L=0;const M=(t-e)/r;for(let R=0;R<=c;R++){const G=[],H=R/c,X=H*(t-e)+e;for(let Z=0;Z<=o;Z++){const J=Z/o,z=J*m+d,k=Math.sin(z),ae=Math.cos(z);U.x=X*k,U.y=-H*r+v,U.z=X*ae,y.push(U.x,U.y,U.z),b.set(k,M,ae).normalize(),g.push(b.x,b.y,b.z),S.push(J,1-H),G.push(E++)}N.push(G)}for(let R=0;R<o;R++)for(let G=0;G<c;G++){const H=N[G][R],X=N[G+1][R],Z=N[G+1][R+1],J=N[G][R+1];(e>0||G!==0)&&(x.push(H,X,J),L+=3),(t>0||G!==c-1)&&(x.push(X,Z,J),L+=3)}p.addGroup(_,L,0),_+=L}function F(b){const U=E,L=new rt,M=new se;let R=0;const G=b===!0?e:t,H=b===!0?1:-1;for(let Z=1;Z<=o;Z++)y.push(0,v*H,0),g.push(0,H,0),S.push(.5,.5),E++;const X=E;for(let Z=0;Z<=o;Z++){const z=Z/o*m+d,k=Math.cos(z),ae=Math.sin(z);M.x=G*ae,M.y=v*H,M.z=G*k,y.push(M.x,M.y,M.z),g.push(0,H,0),L.x=k*.5+.5,L.y=ae*.5*H+.5,S.push(L.x,L.y),E++}for(let Z=0;Z<o;Z++){const J=U+Z,z=X+Z;b===!0?x.push(z,z+1,J):x.push(z+1,z,J),R+=3}p.addGroup(_,R,b===!0?1:2),_+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xd(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Kl extends Ti{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const c=e/2,u=t/2,d=Math.floor(r),m=Math.floor(o),p=d+1,x=m+1,y=e/d,g=t/m,S=[],E=[],N=[],v=[];for(let _=0;_<x;_++){const P=_*g-u;for(let F=0;F<p;F++){const b=F*y-c;E.push(b,-P,0),N.push(0,0,1),v.push(F/d),v.push(1-_/m)}}for(let _=0;_<m;_++)for(let P=0;P<d;P++){const F=P+p*_,b=P+p*(_+1),U=P+1+p*(_+1),L=P+1+p*_;S.push(F,b,L),S.push(b,U,L)}this.setIndex(S),this.setAttribute("position",new hn(E,3)),this.setAttribute("normal",new hn(N,3)),this.setAttribute("uv",new hn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kl(e.width,e.height,e.widthSegments,e.heightSegments)}}class yd extends Ti{constructor(e=1,t=32,r=16,o=0,c=Math.PI*2,u=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:c,thetaStart:u,thetaLength:d},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const m=Math.min(u+d,Math.PI);let p=0;const x=[],y=new se,g=new se,S=[],E=[],N=[],v=[];for(let _=0;_<=r;_++){const P=[],F=_/r,b=u+F*d,U=e*Math.cos(b),L=Math.sqrt(e*e-U*U);let M=0;_===0&&u===0?M=.5/t:_===r&&m===Math.PI&&(M=-.5/t);for(let R=0;R<=t;R++){const G=R/t,H=o+G*c;y.x=-L*Math.cos(H),y.y=U,y.z=L*Math.sin(H),E.push(y.x,y.y,y.z),g.copy(y).normalize(),N.push(g.x,g.y,g.z),v.push(G+M,1-F),P.push(p++)}x.push(P)}for(let _=0;_<r;_++)for(let P=0;P<t;P++){const F=x[_][P+1],b=x[_][P],U=x[_+1][P],L=x[_+1][P+1];(_!==0||u>0)&&S.push(F,b,L),(_!==r-1||m<Math.PI)&&S.push(b,U,L)}this.setIndex(S),this.setAttribute("position",new hn(E,3)),this.setAttribute("normal",new hn(N,3)),this.setAttribute("uv",new hn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yd(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Zs(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];if(Sm(o))o.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone();else if(Array.isArray(o))if(Sm(o[0])){const c=[];for(let u=0,d=o.length;u<d;u++)c[u]=o[u].clone();e[t][r]=c}else e[t][r]=o.slice();else e[t][r]=o}}return e}function Fn(s){const e={};for(let t=0;t<s.length;t++){const r=Zs(s[t]);for(const o in r)e[o]=r[o]}return e}function Sm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function px(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ig(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}const mx={clone:Zs,merge:Fn};var gx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_x=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rs extends Ja{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gx,this.fragmentShader=_x,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=px(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const r in e.uniforms){const o=e.uniforms[r];switch(this.uniforms[r]={},o.type){case"t":this.uniforms[r].value=t[o.value]||null;break;case"c":this.uniforms[r].value=new xt().setHex(o.value);break;case"v2":this.uniforms[r].value=new rt().fromArray(o.value);break;case"v3":this.uniforms[r].value=new se().fromArray(o.value);break;case"v4":this.uniforms[r].value=new Kt().fromArray(o.value);break;case"m3":this.uniforms[r].value=new lt().fromArray(o.value);break;case"m4":this.uniforms[r].value=new Wt().fromArray(o.value);break;default:this.uniforms[r].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class vx extends rs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Li extends Ja{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jh,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ur,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class xx extends Ja{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class yx extends Ja{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ug extends En{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Sx extends Ug{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const sh=new Wt,Mm=new se,Em=new se;class Mx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $a,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Mm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mm),Em.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Em),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,o){sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(sh,e.coordinateSystem,e.reversedDepth);const c=this._frameExtents,u=o?o.z/c.x:1,d=o?o.w/c.y:1,m=o?o.x/c.x:0,p=o?o.y/c.y:0;e.coordinateSystem===Ka||e.reversedDepth?t.set(.5*u,0,0,.5*u+m,0,.5*d,0,.5*d+p,0,0,1,0,0,0,0,1):t.set(.5*u,0,0,.5*u+m,0,.5*d,0,.5*d+p,0,0,.5,.5,0,0,0,1),t.multiply(sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Al=new se,Cl=new Ir,Ii=new se;class Fg extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Al,Cl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,Cl,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){super.updateWorldMatrix(e,t,r),this.matrixWorld.decompose(Al,Cl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,Cl,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Rr=new se,Tm=new rt,wm=new rt;class Si extends Fg{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ed*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(kl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ed*2*Math.atan(Math.tan(kl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z),Rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z)}getViewSize(e,t){return this.getViewBounds(e,Tm,wm),t.subVectors(wm,Tm)}setViewOffset(e,t,r,o,c,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(kl*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,c=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const m=u.fullWidth,p=u.fullHeight;c+=u.offsetX*o/m,t-=u.offsetY*r/p,o*=u.width/m,r*=u.height/p}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+o,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Og extends Fg{constructor(e=-1,t=1,r=1,o=-1,c=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=c,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,c,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let c=r-e,u=r+e,d=o+t,m=o-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,u=c+p*this.view.width,d-=x*this.view.offsetY,m=d-x*this.view.height}this.projectionMatrix.makeOrthographic(c,u,d,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Ex extends Mx{constructor(){super(new Og(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ah extends Ug{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new Ex}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const zs=-90,Hs=1;class td extends En{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Si(zs,Hs,e,t);o.layers=this.layers,this.add(o);const c=new Si(zs,Hs,e,t);c.layers=this.layers,this.add(c);const u=new Si(zs,Hs,e,t);u.layers=this.layers,this.add(u);const d=new Si(zs,Hs,e,t);d.layers=this.layers,this.add(d);const m=new Si(zs,Hs,e,t);m.layers=this.layers,this.add(m);const p=new Si(zs,Hs,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,c,u,d,m]=t;for(const p of t)this.remove(p);if(e===Ei)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Ka)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,u,d,m,p,x]=this.children,y=e.getRenderTarget(),g=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const N=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(r,0,o),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(r,1,o),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(r,2,o),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(r,3,o),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),e.setRenderTarget(r,4,o),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),r.texture.mipmapsAutoUpdate=N,e.setRenderTarget(r,5,o),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,x),e.setRenderTarget(y,g,S),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class Tx extends Si{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Am=new Wt;class wx{constructor(e,t,r=0,o=1/0){this.ray=new gd(e,t),this.near=r,this.far=o,this.camera=null,this.layers=new pd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ct("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Am.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Am),this}intersectObject(e,t=!0,r=[]){return nd(e,this,r,t),r.sort(Cm),r}intersectObjects(e,t=!0,r=[]){for(let o=0,c=e.length;o<c;o++)nd(e[o],this,r,t);return r.sort(Cm),r}}function Cm(s,e){return s.distance-e.distance}function nd(s,e,t,r){let o=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(o=!1),o===!0&&r===!0){const c=s.children;for(let u=0,d=c.length;u<d;u++)nd(c[u],e,t,!0)}}class bm{constructor(e=1,t=0,r=0){this.radius=e,this.phi=t,this.theta=r}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=mt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(mt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Ax extends Fr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Rm(s,e,t,r){const o=Cx(r);switch(t){case xg:return s*e;case Sg:return s*e/o.components*o.byteLength;case cd:return s*e/o.components*o.byteLength;case is:return s*e*2/o.components*o.byteLength;case ud:return s*e*2/o.components*o.byteLength;case yg:return s*e*3/o.components*o.byteLength;case ki:return s*e*4/o.components*o.byteLength;case hd:return s*e*4/o.components*o.byteLength;case Ll:case Il:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ul:case Fl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Th:case Ah:return Math.max(s,16)*Math.max(e,8)/4;case Eh:case wh:return Math.max(s,8)*Math.max(e,8)/2;case Ch:case bh:case Ph:case Nh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Rh:case Hl:case Dh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Lh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ih:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Uh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Oh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case kh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Bh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case zh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Hh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Gh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Vh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Wh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Xh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case qh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Yh:case Kh:case $h:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Zh:case Qh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Gl:case Jh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cx(s){switch(s){case ii:case mg:return{byteLength:1,components:1};case Ya:case gg:case Hi:return{byteLength:2,components:1};case od:case ld:return{byteLength:2,components:4};case zi:case ad:case Oi:return{byteLength:4,components:1};case _g:case vg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rd}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rd);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function kg(){let s=null,e=!1,t=null,r=null;function o(c,u){r=s.requestAnimationFrame(o),t(c,u)}return{start:function(){e!==!0&&t!==null&&s!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){t=c},setContext:function(c){s=c}}}function bx(s){const e=new WeakMap;function t(d,m){const p=d.array,x=d.usage,y=p.byteLength,g=s.createBuffer();s.bindBuffer(m,g),s.bufferData(m,p,x),d.onUploadCallback();let S;if(p instanceof Float32Array)S=s.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)S=s.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?S=s.HALF_FLOAT:S=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)S=s.SHORT;else if(p instanceof Uint32Array)S=s.UNSIGNED_INT;else if(p instanceof Int32Array)S=s.INT;else if(p instanceof Int8Array)S=s.BYTE;else if(p instanceof Uint8Array)S=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)S=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:g,type:S,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:y}}function r(d,m,p){const x=m.array,y=m.updateRanges;if(s.bindBuffer(p,d),y.length===0)s.bufferSubData(p,0,x);else{y.sort((S,E)=>S.start-E.start);let g=0;for(let S=1;S<y.length;S++){const E=y[g],N=y[S];N.start<=E.start+E.count+1?E.count=Math.max(E.count,N.start+N.count-E.start):(++g,y[g]=N)}y.length=g+1;for(let S=0,E=y.length;S<E;S++){const N=y[S];s.bufferSubData(p,N.start*x.BYTES_PER_ELEMENT,x,N.start,N.count)}m.clearUpdateRanges()}m.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=e.get(d);m&&(s.deleteBuffer(m.buffer),e.delete(d))}function u(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const x=e.get(d);(!x||x.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,t(d,m));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,d,m),p.version=d.version}}return{get:o,remove:c,update:u}}var Rx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Px=`#ifdef USE_ALPHAHASH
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
#endif`,Nx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ix=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ux=`#ifdef USE_AOMAP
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
#endif`,Fx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ox=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,kx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gx=`#ifdef USE_IRIDESCENCE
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
#endif`,Vx=`#ifdef USE_BUMPMAP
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
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Jx=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,jx=`vec3 transformedNormal = objectNormal;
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
#endif`,ey=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ty=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ny=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ry="gl_FragColor = linearToOutputTexel( gl_FragColor );",sy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ay=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,oy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ly=`#ifdef USE_ENVMAP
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
#endif`,cy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,hy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,py=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,my=`#ifdef USE_GRADIENTMAP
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
}`,gy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_y=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xy=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,yy=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Sy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,My=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ey=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Ay=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Cy=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,by=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ry=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Py=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ny=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ly=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Uy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Oy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ky=`#if defined( USE_POINTS_UV )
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
#endif`,By=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gy=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wy=`#ifdef USE_MORPHTARGETS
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
#endif`,Xy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Yy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qy=`#ifdef USE_NORMALMAP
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
#endif`,Jy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,rS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,aS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uS=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,hS=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,dS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,fS=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,pS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mS=`#ifdef USE_SKINNING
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
#endif`,gS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_S=`#ifdef USE_SKINNING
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
#endif`,vS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,SS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,MS=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ES=`#ifdef USE_TRANSMISSION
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
#endif`,TS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,wS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,AS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,CS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const bS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,RS=`uniform sampler2D t2D;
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
}`,PS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NS=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IS=`#include <common>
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
}`,US=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,FS=`#define DISTANCE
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
}`,OS=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,kS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,BS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zS=`uniform float scale;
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
}`,HS=`uniform vec3 diffuse;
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
}`,GS=`#include <common>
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
}`,VS=`uniform vec3 diffuse;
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
}`,WS=`#define LAMBERT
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
}`,XS=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,qS=`#define MATCAP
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
}`,YS=`#define MATCAP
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
}`,KS=`#define NORMAL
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
}`,$S=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ZS=`#define PHONG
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
}`,QS=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,JS=`#define STANDARD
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
}`,jS=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,eM=`#define TOON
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
}`,tM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,nM=`uniform float size;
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
}`,iM=`uniform vec3 diffuse;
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
}`,rM=`#include <common>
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
}`,sM=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,aM=`uniform float rotation;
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
}`,oM=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:Rx,alphahash_pars_fragment:Px,alphamap_fragment:Nx,alphamap_pars_fragment:Dx,alphatest_fragment:Lx,alphatest_pars_fragment:Ix,aomap_fragment:Ux,aomap_pars_fragment:Fx,batching_pars_vertex:Ox,batching_vertex:kx,begin_vertex:Bx,beginnormal_vertex:zx,bsdfs:Hx,iridescence_fragment:Gx,bumpmap_pars_fragment:Vx,clipping_planes_fragment:Wx,clipping_planes_pars_fragment:Xx,clipping_planes_pars_vertex:qx,clipping_planes_vertex:Yx,color_fragment:Kx,color_pars_fragment:$x,color_pars_vertex:Zx,color_vertex:Qx,common:Jx,defaultnormal_vertex:jx,displacementmap_pars_vertex:ey,displacementmap_vertex:ty,emissivemap_fragment:ny,emissivemap_pars_fragment:iy,colorspace_fragment:ry,colorspace_pars_fragment:sy,envmap_fragment:ay,envmap_common_pars_fragment:oy,envmap_pars_fragment:ly,envmap_pars_vertex:cy,envmap_physical_pars_fragment:yy,envmap_vertex:uy,fog_vertex:hy,fog_pars_vertex:dy,fog_fragment:fy,fog_pars_fragment:py,gradientmap_pars_fragment:my,lightmap_pars_fragment:gy,lights_lambert_fragment:_y,lights_lambert_pars_fragment:vy,lights_pars_begin:xy,lights_toon_fragment:Sy,lights_toon_pars_fragment:My,lights_phong_fragment:Ey,lights_phong_pars_fragment:Ty,lights_physical_fragment:wy,lights_physical_pars_fragment:Ay,lights_fragment_begin:Cy,lights_fragment_maps:by,lights_fragment_end:Ry,lightprobes_pars_fragment:Py,logdepthbuf_fragment:Ny,logdepthbuf_pars_fragment:Dy,logdepthbuf_pars_vertex:Ly,logdepthbuf_vertex:Iy,map_fragment:Uy,map_pars_fragment:Fy,map_particle_fragment:Oy,map_particle_pars_fragment:ky,metalnessmap_fragment:By,metalnessmap_pars_fragment:zy,morphinstance_vertex:Hy,morphcolor_vertex:Gy,morphnormal_vertex:Vy,morphtarget_pars_vertex:Wy,morphtarget_vertex:Xy,normal_fragment_begin:qy,normal_fragment_maps:Yy,normal_pars_fragment:Ky,normal_pars_vertex:$y,normal_vertex:Zy,normalmap_pars_fragment:Qy,clearcoat_normal_fragment_begin:Jy,clearcoat_normal_fragment_maps:jy,clearcoat_pars_fragment:eS,iridescence_pars_fragment:tS,opaque_fragment:nS,packing:iS,premultiplied_alpha_fragment:rS,project_vertex:sS,dithering_fragment:aS,dithering_pars_fragment:oS,roughnessmap_fragment:lS,roughnessmap_pars_fragment:cS,shadowmap_pars_fragment:uS,shadowmap_pars_vertex:hS,shadowmap_vertex:dS,shadowmask_pars_fragment:fS,skinbase_vertex:pS,skinning_pars_vertex:mS,skinning_vertex:gS,skinnormal_vertex:_S,specularmap_fragment:vS,specularmap_pars_fragment:xS,tonemapping_fragment:yS,tonemapping_pars_fragment:SS,transmission_fragment:MS,transmission_pars_fragment:ES,uv_pars_fragment:TS,uv_pars_vertex:wS,uv_vertex:AS,worldpos_vertex:CS,background_vert:bS,background_frag:RS,backgroundCube_vert:PS,backgroundCube_frag:NS,cube_vert:DS,cube_frag:LS,depth_vert:IS,depth_frag:US,distance_vert:FS,distance_frag:OS,equirect_vert:kS,equirect_frag:BS,linedashed_vert:zS,linedashed_frag:HS,meshbasic_vert:GS,meshbasic_frag:VS,meshlambert_vert:WS,meshlambert_frag:XS,meshmatcap_vert:qS,meshmatcap_frag:YS,meshnormal_vert:KS,meshnormal_frag:$S,meshphong_vert:ZS,meshphong_frag:QS,meshphysical_vert:JS,meshphysical_frag:jS,meshtoon_vert:eM,meshtoon_frag:tM,points_vert:nM,points_frag:iM,shadow_vert:rM,shadow_frag:sM,sprite_vert:aM,sprite_frag:oM},ke={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Fi={basic:{uniforms:Fn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Fn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Fn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Fn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Fn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new xt(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Fn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Fn([ke.points,ke.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Fn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Fn([ke.common,ke.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Fn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Fn([ke.sprite,ke.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:Fn([ke.common,ke.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:Fn([ke.lights,ke.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Fi.physical={uniforms:Fn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};const bl={r:0,b:0,g:0},lM=new Wt,Bg=new lt;Bg.set(-1,0,0,0,1,0,0,0,1);function cM(s,e,t,r,o,c){const u=new xt(0);let d=o===!0?0:1,m,p,x=null,y=0,g=null;function S(P){let F=P.isScene===!0?P.background:null;if(F&&F.isTexture){const b=P.backgroundBlurriness>0;F=e.get(F,b)}return F}function E(P){let F=!1;const b=S(P);b===null?v(u,d):b&&b.isColor&&(v(b,1),F=!0);const U=s.xr.getEnvironmentBlendMode();U==="additive"?t.buffers.color.setClear(0,0,0,1,c):U==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,c),(s.autoClear||F)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function N(P,F){const b=S(F);b&&b.isCubeTexture?(p===void 0&&(p=new ar(new ja(1,1,1),new rs({name:"BackgroundCubeMaterial",uniforms:Zs(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(U,L,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),p.material.uniforms.envMap.value=b,p.material.uniforms.backgroundBlurriness.value=F.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(lM.makeRotationFromEuler(F.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(Bg),p.material.toneMapped=vt.getTransfer(b.colorSpace)!==Nt,(x!==b||y!==b.version||g!==s.toneMapping)&&(p.material.needsUpdate=!0,x=b,y=b.version,g=s.toneMapping),p.layers.enableAll(),P.unshift(p,p.geometry,p.material,0,0,null)):b&&b.isTexture&&(m===void 0&&(m=new ar(new Kl(2,2),new rs({name:"BackgroundMaterial",uniforms:Zs(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(m)),m.material.uniforms.t2D.value=b,m.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,m.material.toneMapped=vt.getTransfer(b.colorSpace)!==Nt,b.matrixAutoUpdate===!0&&b.updateMatrix(),m.material.uniforms.uvTransform.value.copy(b.matrix),(x!==b||y!==b.version||g!==s.toneMapping)&&(m.material.needsUpdate=!0,x=b,y=b.version,g=s.toneMapping),m.layers.enableAll(),P.unshift(m,m.geometry,m.material,0,0,null))}function v(P,F){P.getRGB(bl,Ig(s)),t.buffers.color.setClear(bl.r,bl.g,bl.b,F,c)}function _(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return u},setClearColor:function(P,F=1){u.set(P),d=F,v(u,d)},getClearAlpha:function(){return d},setClearAlpha:function(P){d=P,v(u,d)},render:E,addToRenderList:N,dispose:_}}function uM(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=g(null);let c=o,u=!1;function d(X,Z,J,z,k){let ae=!1;const K=y(X,z,J,Z);c!==K&&(c=K,p(c.object)),ae=S(X,z,J,k),ae&&E(X,z,J,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(ae||u)&&(u=!1,b(X,Z,J,z),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function m(){return s.createVertexArray()}function p(X){return s.bindVertexArray(X)}function x(X){return s.deleteVertexArray(X)}function y(X,Z,J,z){const k=z.wireframe===!0;let ae=r[Z.id];ae===void 0&&(ae={},r[Z.id]=ae);const K=X.isInstancedMesh===!0?X.id:0;let ee=ae[K];ee===void 0&&(ee={},ae[K]=ee);let $=ee[J.id];$===void 0&&($={},ee[J.id]=$);let Q=$[k];return Q===void 0&&(Q=g(m()),$[k]=Q),Q}function g(X){const Z=[],J=[],z=[];for(let k=0;k<t;k++)Z[k]=0,J[k]=0,z[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:J,attributeDivisors:z,object:X,attributes:{},index:null}}function S(X,Z,J,z){const k=c.attributes,ae=Z.attributes;let K=0;const ee=J.getAttributes();for(const $ in ee)if(ee[$].location>=0){const I=k[$];let re=ae[$];if(re===void 0&&($==="instanceMatrix"&&X.instanceMatrix&&(re=X.instanceMatrix),$==="instanceColor"&&X.instanceColor&&(re=X.instanceColor)),I===void 0||I.attribute!==re||re&&I.data!==re.data)return!0;K++}return c.attributesNum!==K||c.index!==z}function E(X,Z,J,z){const k={},ae=Z.attributes;let K=0;const ee=J.getAttributes();for(const $ in ee)if(ee[$].location>=0){let I=ae[$];I===void 0&&($==="instanceMatrix"&&X.instanceMatrix&&(I=X.instanceMatrix),$==="instanceColor"&&X.instanceColor&&(I=X.instanceColor));const re={};re.attribute=I,I&&I.data&&(re.data=I.data),k[$]=re,K++}c.attributes=k,c.attributesNum=K,c.index=z}function N(){const X=c.newAttributes;for(let Z=0,J=X.length;Z<J;Z++)X[Z]=0}function v(X){_(X,0)}function _(X,Z){const J=c.newAttributes,z=c.enabledAttributes,k=c.attributeDivisors;J[X]=1,z[X]===0&&(s.enableVertexAttribArray(X),z[X]=1),k[X]!==Z&&(s.vertexAttribDivisor(X,Z),k[X]=Z)}function P(){const X=c.newAttributes,Z=c.enabledAttributes;for(let J=0,z=Z.length;J<z;J++)Z[J]!==X[J]&&(s.disableVertexAttribArray(J),Z[J]=0)}function F(X,Z,J,z,k,ae,K){K===!0?s.vertexAttribIPointer(X,Z,J,k,ae):s.vertexAttribPointer(X,Z,J,z,k,ae)}function b(X,Z,J,z){N();const k=z.attributes,ae=J.getAttributes(),K=Z.defaultAttributeValues;for(const ee in ae){const $=ae[ee];if($.location>=0){let Q=k[ee];if(Q===void 0&&(ee==="instanceMatrix"&&X.instanceMatrix&&(Q=X.instanceMatrix),ee==="instanceColor"&&X.instanceColor&&(Q=X.instanceColor)),Q!==void 0){const I=Q.normalized,re=Q.itemSize,Ne=e.get(Q);if(Ne===void 0)continue;const oe=Ne.buffer,ge=Ne.type,Me=Ne.bytesPerElement,Ue=ge===s.INT||ge===s.UNSIGNED_INT||Q.gpuType===ad;if(Q.isInterleavedBufferAttribute){const _e=Q.data,ze=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,yt=Q.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let je=0;je<$.locationSize;je++)_($.location+je,_e.meshPerAttribute);X.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let je=0;je<$.locationSize;je++)v($.location+je);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let je=0;je<$.locationSize;je++)F($.location+je,re/$.locationSize,ge,I,ze*Me,(yt+re/$.locationSize*je)*Me,Ue)}else{if(Q.isInstancedBufferAttribute){for(let _e=0;_e<$.locationSize;_e++)_($.location+_e,Q.meshPerAttribute);X.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let _e=0;_e<$.locationSize;_e++)v($.location+_e);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let _e=0;_e<$.locationSize;_e++)F($.location+_e,re/$.locationSize,ge,I,re*Me,re/$.locationSize*_e*Me,Ue)}}else if(K!==void 0){const I=K[ee];if(I!==void 0)switch(I.length){case 2:s.vertexAttrib2fv($.location,I);break;case 3:s.vertexAttrib3fv($.location,I);break;case 4:s.vertexAttrib4fv($.location,I);break;default:s.vertexAttrib1fv($.location,I)}}}}P()}function U(){G();for(const X in r){const Z=r[X];for(const J in Z){const z=Z[J];for(const k in z){const ae=z[k];for(const K in ae)x(ae[K].object),delete ae[K];delete z[k]}}delete r[X]}}function L(X){if(r[X.id]===void 0)return;const Z=r[X.id];for(const J in Z){const z=Z[J];for(const k in z){const ae=z[k];for(const K in ae)x(ae[K].object),delete ae[K];delete z[k]}}delete r[X.id]}function M(X){for(const Z in r){const J=r[Z];for(const z in J){const k=J[z];if(k[X.id]===void 0)continue;const ae=k[X.id];for(const K in ae)x(ae[K].object),delete ae[K];delete k[X.id]}}}function R(X){for(const Z in r){const J=r[Z],z=X.isInstancedMesh===!0?X.id:0,k=J[z];if(k!==void 0){for(const ae in k){const K=k[ae];for(const ee in K)x(K[ee].object),delete K[ee];delete k[ae]}delete J[z],Object.keys(J).length===0&&delete r[Z]}}}function G(){H(),u=!0,c!==o&&(c=o,p(c.object))}function H(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:G,resetDefaultState:H,dispose:U,releaseStatesOfGeometry:L,releaseStatesOfObject:R,releaseStatesOfProgram:M,initAttributes:N,enableAttribute:v,disableUnusedAttributes:P}}function hM(s,e,t){let r;function o(m){r=m}function c(m,p){s.drawArrays(r,m,p),t.update(p,r,1)}function u(m,p,x){x!==0&&(s.drawArraysInstanced(r,m,p,x),t.update(p,r,x))}function d(m,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,p,0,x);let g=0;for(let S=0;S<x;S++)g+=p[S];t.update(g,r,1)}this.setMode=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=d}function dM(s,e,t,r){let o;function c(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(M){return!(M!==ki&&r.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(M){const R=M===Hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==ii&&M!==Oi&&!R&&r.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function m(M){if(M==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const x=m(p);x!==p&&(ot("WebGLRenderer:",p,"not supported, using",x,"instead."),p=x);const y=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&y===!1;t.reversedDepthBuffer===!0&&y===!1&&ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&y===!0&&ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const S=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),N=s.getParameter(s.MAX_TEXTURE_SIZE),v=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),P=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),F=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),U=s.getParameter(s.MAX_SAMPLES),L=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:u,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:g,reversedDepthBuffer:y,maxTextures:S,maxVertexTextures:E,maxTextureSize:N,maxCubemapSize:v,maxAttributes:_,maxVertexUniforms:P,maxVaryings:F,maxFragmentUniforms:b,maxSamples:U,samples:L}}function fM(s){const e=this;let t=null,r=0,o=!1,c=!1;const u=new tr,d=new lt,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(y,g){const S=y.length!==0||g||r!==0||o;return o=g,r=y.length,S},this.beginShadows=function(){c=!0,x(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(y,g){t=x(y,g,0)},this.setState=function(y,g,S){const E=y.clippingPlanes,N=y.clipIntersection,v=y.clipShadows,_=s.get(y);if(!o||E===null||E.length===0||c&&!v)c?x(null):p();else{const P=c?0:r,F=P*4;let b=_.clippingState||null;m.value=b,b=x(E,g,F,S);for(let U=0;U!==F;++U)b[U]=t[U];_.clippingState=b,this.numIntersection=N?this.numPlanes:0,this.numPlanes+=P}};function p(){m.value!==t&&(m.value=t,m.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function x(y,g,S,E){const N=y!==null?y.length:0;let v=null;if(N!==0){if(v=m.value,E!==!0||v===null){const _=S+N*4,P=g.matrixWorldInverse;d.getNormalMatrix(P),(v===null||v.length<_)&&(v=new Float32Array(_));for(let F=0,b=S;F!==N;++F,b+=4)u.copy(y[F]).applyMatrix4(P,d),u.normal.toArray(v,b),v[b+3]=u.constant}m.value=v,m.needsUpdate=!0}return e.numPlanes=N,e.numIntersection=0,v}}class Sd extends Bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new Ng(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new ja(5,5,5),c=new rs({name:"CubemapFromEquirect",uniforms:Zs(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Kn,blending:Xs});c.uniforms.tEquirect.value=t;const u=new ar(o,c),d=t.minFilter;return t.minFilter===Nr&&(t.minFilter=Yn),new td(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,r=!0,o=!0){const c=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(c)}}const Pm=256,pM=3,mM=20,zg=256,Hg=16,gM=3,_M=new se,vM=new xt;class ql{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new td(1,10,null),this._boxMesh=new ar(new ja(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,r=.1,o=100,c={}){const{size:u=256,position:d=_M}=c,m=this._renderer;this._setSize(u);const p=this._allocateTarget(),x=this._getSourceTarget(!0);t>0&&(x.texture.mipmapsAutoUpdate=!1);const y=m.autoClear,g=m.autoClearColor,S=m.autoClearDepth,E=m.autoClearStencil,N=e.background;m.autoClear=!0,m.autoClearColor=!0,m.autoClearDepth=!0,m.autoClearStencil=!0,N===null&&(e.background=m.getClearColor(vM));const v=new td(r,o,x);return v.position.copy(d),v.update(m,e),m.autoClear=y,m.autoClearColor=g,m.autoClearDepth=S,m.autoClearStencil=E,e.background=N,t>0&&(x.texture.mipmapsAutoUpdate=!0,this._blur(p,t)),this._applyPMREM(p),p}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pm,Hv(e))}_fromTexture(e,t){e.mapping===Ys||e.mapping===qa?this._setSize(e.image.length===0?Pm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,t=Nm(e,!1,!1),r=Math.log2(e)-pM;for(let o=0;o<=r;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==t||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Nm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,r){const o=this._boxMesh,c=this._cubeCamera;o.material=r,c.renderTarget=e,c.activeMipmapLevel=t;const u=e.width>>t;e.viewport.set(0,0,u,u),c.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ys||e.mapping===qa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=xM(),this._integrationMaterial=yM());const t=this._cubeSize,r=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const c=this._integrationMaterial.uniforms;c.envMap.value=this._sourceTarget.texture,c.sourceLod.value=Math.log2(t/Hg);for(let u=0;u<=r;u++){const d=ql.lodToRoughness(u,r);if(u>r-gM)c.roughness.value=d,this._renderCube(e,u,this._integrationMaterial);else{const m=d>0?Math.log2(t)+.5*Math.log2(6/(zg*Math.pow(d,4)))+.5:0;o.roughness.value=d,o.lodBias.value=m,this._renderCube(e,u,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=SM());const r=this._blurMaterial,o=r.uniforms,c=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=c.texture,this._renderCube(e,0,r),o.envMap.value=e.texture,this._renderCube(c,0,r)}}function Nm(s,e,t){return new Sd(s,{minFilter:Nr,generateMipmaps:e,type:Hi,colorSpace:Vl,depthBuffer:t})}function eo(s,e,t){return new rs({name:s,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:Kn,blending:Xs,depthTest:!1,depthWrite:!1})}function xM(){return eo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function yM(){return eo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function SM(){return eo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Dm(){return eo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Lm(){return eo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function MM(s){let e=new WeakMap,t=new WeakMap,r=null;function o(g,S=!1){return g==null?null:S?u(g):c(g)}function c(g){if(g&&g.isTexture){const S=g.mapping;if(S===Iu||S===Uu)if(e.has(g)){const E=e.get(g).texture;return d(E,g.mapping)}else{const E=g.image;if(E&&E.height>0){const N=new Sd(E.height);return N.fromEquirectangularTexture(s,g),e.set(g,N),g.addEventListener("dispose",p),d(N.texture,g.mapping)}else return null}}return g}function u(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){const S=g.mapping,E=S===Iu||S===Uu,N=S===Ys||S===qa;if(E||N){let v=t.get(g);const _=v!==void 0?v.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==_)return r===null&&(r=new ql(s)),v=E?r.fromEquirectangular(g,v):r.fromCubemap(g,v),v.texture.pmremVersion=g.pmremVersion,t.set(g,v),v.texture;if(v!==void 0)return v.texture;{const P=g.image;return E&&P&&P.height>0||N&&P&&m(P)?(r===null&&(r=new ql(s)),v=E?r.fromEquirectangular(g):r.fromCubemap(g),v.texture.pmremVersion=g.pmremVersion,t.set(g,v),g.addEventListener("dispose",x),v.texture):null}}}return g}function d(g,S){return S===Iu?g.mapping=Ys:S===Uu&&(g.mapping=qa),g}function m(g){let S=0;const E=6;for(let N=0;N<E;N++)g[N]!==void 0&&S++;return S===E}function p(g){const S=g.target;S.removeEventListener("dispose",p);const E=e.get(S);E!==void 0&&(e.delete(S),E.dispose())}function x(g){const S=g.target;S.removeEventListener("dispose",x);const E=t.get(S);E!==void 0&&(t.delete(S),E.dispose())}function y(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:y}}function EM(s){const e={};function t(r){if(e[r]!==void 0)return e[r];const o=s.getExtension(r);return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&Ol("WebGLRenderer: "+r+" extension not supported."),o}}}function TM(s,e,t,r){const o={},c=new WeakMap,u=new FinalizationRegistry(E=>delete o[E]);function d(E){m(E.target)}function m(E){E.index!==null&&e.remove(E.index);for(const v in E.attributes)e.remove(E.attributes[v]);E.removeEventListener("dispose",d),delete o[E.id],u.unregister(E);const N=c.get(E);N&&(e.remove(N),c.delete(E)),r.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,t.memory.geometries--}function p(E,N){return o[N.id]!==void 0||(N.addEventListener("dispose",d),o[N.id]=new WeakRef(N),u.register(N,N.id,N),t.memory.geometries++),N}function x(E){const N=E.attributes;for(const v in N)e.update(N[v],s.ARRAY_BUFFER)}function y(E){const N=E.index,v=E.attributes.position;let _=0;if(v===void 0)return;const P=N!==null?N.array.length:v.array.length/3-1,F=v.count>=65535?Rg:bg,b=new F(Math.ceil(P/3)*6,1),U=b.array;if(N!==null){const M=N.array;_=N.version;for(let R=0,G=0;R<P;R+=3){const H=M[R+0],X=M[R+1],Z=M[R+2];U[G++]=H,U[G++]=X,U[G++]=X,U[G++]=Z,U[G++]=Z,U[G++]=H}}else{_=v.version;for(let M=0,R=0;M<P;M+=3){const G=M+0,H=M+1,X=M+2;U[R++]=G,U[R++]=H,U[R++]=H,U[R++]=X,U[R++]=X,U[R++]=G}}b.version=_;const L=c.get(E);L&&e.remove(L),c.set(E,b)}function g(E){const N=c.get(E);if(N){const v=E.index;v!==null&&N.version<v.version&&y(E)}else y(E);return c.get(E)}function S(){for(const E in o){const N=o[E].deref();N!==void 0&&m(N)}}return{get:p,update:x,getWireframeAttribute:g,dispose:S}}function wM(s,e,t){let r;function o(y){r=y}let c,u;function d(y){c=y.type,u=y.bytesPerElement}function m(y,g){s.drawElements(r,g,c,y*u),t.update(g,r,1)}function p(y,g,S){S!==0&&(s.drawElementsInstanced(r,g,c,y*u,S),t.update(g,r,S))}function x(y,g,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,g,0,c,y,0,S);let N=0;for(let v=0;v<S;v++)N+=g[v];t.update(N,r,1)}this.setMode=o,this.setIndex=d,this.render=m,this.renderInstances=p,this.renderMultiDraw=x}function AM(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,u,d){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=d*(c/3);break;case s.LINES:t.lines+=d*(c/2);break;case s.LINE_STRIP:t.lines+=d*(c-1);break;case s.LINE_LOOP:t.lines+=d*c;break;case s.POINTS:t.points+=d*c;break;default:Ct("WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function CM(s,e,t){const r=new WeakMap,o=new Kt;function c(u,d,m){const p=u.morphTargetInfluences,x=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,y=x!==void 0?x.length:0;let g=r.get(d);if(g===void 0||g.count!==y){let H=function(){R.dispose(),r.delete(d),d.removeEventListener("dispose",H)};var S=H;g!==void 0&&g.texture.dispose();const E=d.morphAttributes.position!==void 0,N=d.morphAttributes.normal!==void 0,v=d.morphAttributes.color!==void 0,_=d.morphAttributes.position||[],P=d.morphAttributes.normal||[],F=d.morphAttributes.color||[];let b=0;E===!0&&(b=1),N===!0&&(b=2),v===!0&&(b=3);let U=d.attributes.position.count*b,L=1;U>e.maxTextureSize&&(L=Math.ceil(U/e.maxTextureSize),U=e.maxTextureSize);const M=new Float32Array(U*L*4*y),R=new Ag(M,U,L,y);R.type=Oi,R.needsUpdate=!0;const G=b*4;for(let X=0;X<y;X++){const Z=_[X],J=P[X],z=F[X],k=U*L*4*X;for(let ae=0;ae<Z.count;ae++){const K=ae*G;E===!0&&(o.fromBufferAttribute(Z,ae),M[k+K+0]=o.x,M[k+K+1]=o.y,M[k+K+2]=o.z,M[k+K+3]=0),N===!0&&(o.fromBufferAttribute(J,ae),M[k+K+4]=o.x,M[k+K+5]=o.y,M[k+K+6]=o.z,M[k+K+7]=0),v===!0&&(o.fromBufferAttribute(z,ae),M[k+K+8]=o.x,M[k+K+9]=o.y,M[k+K+10]=o.z,M[k+K+11]=z.itemSize===4?o.w:1)}}g={count:y,texture:R,size:new rt(U,L)},r.set(d,g),d.addEventListener("dispose",H)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)m.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let E=0;for(let v=0;v<p.length;v++)E+=p[v];const N=d.morphTargetsRelative?1:1-E;m.getUniforms().setValue(s,"morphTargetBaseInfluence",N),m.getUniforms().setValue(s,"morphTargetInfluences",p)}m.getUniforms().setValue(s,"morphTargetsTexture",g.texture,t),m.getUniforms().setValue(s,"morphTargetsTextureSize",g.size)}return{update:c}}function bM(s,e,t,r,o){let c=new WeakMap;function u(p){const x=o.render.frame,y=p.geometry,g=e.get(p,y);if(c.get(g)!==x&&(e.update(g),c.set(g,x)),p.isInstancedMesh&&(p.hasEventListener("dispose",m)===!1&&p.addEventListener("dispose",m),c.get(p)!==x&&(t.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,s.ARRAY_BUFFER),c.set(p,x))),p.isSkinnedMesh){const S=p.skeleton;c.get(S)!==x&&(S.update(),c.set(S,x))}return g}function d(){c=new WeakMap}function m(p){const x=p.target;x.removeEventListener("dispose",m),r.releaseStatesOfObject(x),t.remove(x.instanceMatrix),x.instanceColor!==null&&t.remove(x.instanceColor)}return{update:u,dispose:d}}const RM={[lg]:"LINEAR_TONE_MAPPING",[cg]:"REINHARD_TONE_MAPPING",[ug]:"CINEON_TONE_MAPPING",[sd]:"ACES_FILMIC_TONE_MAPPING",[dg]:"AGX_TONE_MAPPING",[fg]:"NEUTRAL_TONE_MAPPING",[hg]:"CUSTOM_TONE_MAPPING"};function PM(s,e,t,r,o,c){const u=new Bi(e,t,{type:s,depthBuffer:o,stencilBuffer:c,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,m=null,p=null;const x=new Ti;x.setAttribute("position",new hn([-1,3,0,-1,-1,0,3,-1,0],3)),x.setAttribute("uv",new hn([0,2,0,0,2,0],2));const y=new vx({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),g=new ar(x,y),S=new Og(-1,1,1,-1,0,1);let E=null,N=null,v=!1,_,P=null,F=[],b=!1;this.setSize=function(U,L){u.setSize(U,L),d!==null&&d.setSize(U,L),m!==null&&m.setSize(U,L);for(let M=0;M<F.length;M++){const R=F[M];R.setSize&&R.setSize(U,L)}},this.setEffects=function(U){F=U,b=F.length>0&&F[0].isRenderPass===!0;const L=u.width,M=u.height;F.length>0&&d===null&&(d=new Bi(L,M,{type:Hi,depthBuffer:!1,stencilBuffer:!1}),m=new Bi(L,M,{type:Hi,depthBuffer:!1,stencilBuffer:!1}));const R=o===!0&&F.some(G=>G.needsDepthTexture===!0);R!==(u.depthTexture!==null)&&(R===!0&&p===null&&(p=new $s(L,M),c===!0&&(p.format=Dr,p.type=Ks)),u.dispose(),u.depthTexture=R?p:null,u.resolveDepthBuffer=R,u.storeMultisampledDepthBuffer=R);for(let G=0;G<F.length;G++){const H=F[G];H.setSize&&H.setSize(L,M),R&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(p)}},this.begin=function(U,L){if(v||U.toneMapping===rr&&F.length===0)return!1;if(P=L,L!==null){const M=L.width,R=L.height;(u.width!==M||u.height!==R)&&this.setSize(M,R)}return b===!1&&U.setRenderTarget(u),_=U.toneMapping,U.toneMapping=rr,!0},this.hasRenderPass=function(){return b},this.end=function(U,L){U.toneMapping=_,v=!0;let M=u,R=d;for(let G=0;G<F.length;G++){const H=F[G];H.enabled!==!1&&(H.render(U,R,M,L),H.needsSwap!==!1&&(M=R,R=R===d?m:d))}if(E!==U.outputColorSpace||N!==U.toneMapping){E=U.outputColorSpace,N=U.toneMapping,y.defines={},vt.getTransfer(E)===Nt&&(y.defines.SRGB_TRANSFER="");const G=RM[N];G&&(y.defines[G]=""),y.needsUpdate=!0}y.uniforms.tDiffuse.value=M.texture,U.setRenderTarget(P),U.render(g,S),P=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){u.dispose(),d!==null&&d.dispose(),m!==null&&m.dispose(),x.dispose(),y.dispose()}}const Gg=new On,Vg=new $s(1,1),Wg=new Dg(1),Xg=new Ag,qg=new Zv,Yg=new Ng,Im=[],Um=[],Fm=new Float32Array(16),Om=new Float32Array(9),km=new Float32Array(4);function Qs(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let c=Im[o];if(c===void 0&&(c=new Float32Array(o),Im[o]=c),e!==0){r.toArray(c,0);for(let u=1,d=0;u!==e;++u)d+=t,s[u].toArray(c,d)}return c}function dn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function fn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function $l(s,e){let t=Um[e];t===void 0&&(t=new Int32Array(e),Um[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function NM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function DM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;s.uniform2fv(this.addr,e),fn(t,e)}}function LM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;s.uniform3fv(this.addr,e),fn(t,e)}}function IM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;s.uniform4fv(this.addr,e),fn(t,e)}}function UM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(dn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,r))return;km.set(r),s.uniformMatrix2fv(this.addr,!1,km),fn(t,r)}}function FM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(dn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,r))return;Om.set(r),s.uniformMatrix3fv(this.addr,!1,Om),fn(t,r)}}function OM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(dn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,r))return;Fm.set(r),s.uniformMatrix4fv(this.addr,!1,Fm),fn(t,r)}}function kM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function BM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;s.uniform2iv(this.addr,e),fn(t,e)}}function zM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;s.uniform3iv(this.addr,e),fn(t,e)}}function HM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;s.uniform4iv(this.addr,e),fn(t,e)}}function GM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function VM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;s.uniform2uiv(this.addr,e),fn(t,e)}}function WM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;s.uniform3uiv(this.addr,e),fn(t,e)}}function XM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;s.uniform4uiv(this.addr,e),fn(t,e)}}function Zl(s){return s.version===0&&(s.compareFunction=Tg,s.needsUpdate=!0),s}function qM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let c;this.type===s.SAMPLER_2D_SHADOW?c=Zl(Vg):c=Gg,t.setTexture2D(e||c,o)}function YM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||qg,o)}function KM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let c;this.type===s.SAMPLER_CUBE_SHADOW?c=Zl(Wg):c=Yg,t.setTextureCube(e||c,o)}function $M(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||Xg,o)}function ZM(s){switch(s){case 5126:return NM;case 35664:return DM;case 35665:return LM;case 35666:return IM;case 35674:return UM;case 35675:return FM;case 35676:return OM;case 5124:case 35670:return kM;case 35667:case 35671:return BM;case 35668:case 35672:return zM;case 35669:case 35673:return HM;case 5125:return GM;case 36294:return VM;case 36295:return WM;case 36296:return XM;case 35678:case 36198:case 36298:case 36306:case 35682:return qM;case 35679:case 36299:case 36307:return YM;case 35680:case 36300:case 36308:case 36293:return KM;case 36289:case 36303:case 36311:case 36292:return $M}}function QM(s,e){s.uniform1fv(this.addr,e)}function JM(s,e){const t=Qs(e,this.size,2);s.uniform2fv(this.addr,t)}function jM(s,e){const t=Qs(e,this.size,3);s.uniform3fv(this.addr,t)}function eE(s,e){const t=Qs(e,this.size,4);s.uniform4fv(this.addr,t)}function tE(s,e){const t=Qs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function nE(s,e){const t=Qs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function iE(s,e){const t=Qs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function rE(s,e){s.uniform1iv(this.addr,e)}function sE(s,e){s.uniform2iv(this.addr,e)}function aE(s,e){s.uniform3iv(this.addr,e)}function oE(s,e){s.uniform4iv(this.addr,e)}function lE(s,e){s.uniform1uiv(this.addr,e)}function cE(s,e){s.uniform2uiv(this.addr,e)}function uE(s,e){s.uniform3uiv(this.addr,e)}function hE(s,e){s.uniform4uiv(this.addr,e)}function dE(s,e,t){const r=this.cache,o=e.length,c=$l(t,o);dn(r,c)||(s.uniform1iv(this.addr,c),fn(r,c));let u;this.type===s.SAMPLER_2D_SHADOW?u=Zl(Vg):u=Gg;for(let d=0;d!==o;++d)t.setTexture2D(e[d]||u,c[d])}function fE(s,e,t){const r=this.cache,o=e.length,c=$l(t,o);dn(r,c)||(s.uniform1iv(this.addr,c),fn(r,c));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||qg,c[u])}function pE(s,e,t){const r=this.cache,o=e.length,c=$l(t,o);dn(r,c)||(s.uniform1iv(this.addr,c),fn(r,c));let u;this.type===s.SAMPLER_CUBE_SHADOW?u=Zl(Wg):u=Yg;for(let d=0;d!==o;++d)t.setTextureCube(e[d]||u,c[d])}function mE(s,e,t){const r=this.cache,o=e.length,c=$l(t,o);dn(r,c)||(s.uniform1iv(this.addr,c),fn(r,c));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||Xg,c[u])}function gE(s){switch(s){case 5126:return QM;case 35664:return JM;case 35665:return jM;case 35666:return eE;case 35674:return tE;case 35675:return nE;case 35676:return iE;case 5124:case 35670:return rE;case 35667:case 35671:return sE;case 35668:case 35672:return aE;case 35669:case 35673:return oE;case 5125:return lE;case 36294:return cE;case 36295:return uE;case 36296:return hE;case 35678:case 36198:case 36298:case 36306:case 35682:return dE;case 35679:case 36299:case 36307:return fE;case 35680:case 36300:case 36308:case 36293:return pE;case 36289:case 36303:case 36311:case 36292:return mE}}class _E{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=ZM(t.type)}}class vE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gE(t.type)}}class xE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let c=0,u=o.length;c!==u;++c){const d=o[c];d.setValue(e,t[d.id],r)}}}const oh=/(\w+)(\])?(\[|\.)?/g;function Bm(s,e){s.seq.push(e),s.map[e.id]=e}function yE(s,e,t){const r=s.name,o=r.length;for(oh.lastIndex=0;;){const c=oh.exec(r),u=oh.lastIndex;let d=c[1];const m=c[2]==="]",p=c[3];if(m&&(d=d|0),p===void 0||p==="["&&u+2===o){Bm(t,p===void 0?new _E(d,s,e):new vE(d,s,e));break}else{let y=t.map[d];y===void 0&&(y=new xE(d),Bm(t,y)),t=y}}}class Bl{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){const d=e.getActiveUniform(t,u),m=e.getUniformLocation(t,d.name);yE(d,m,this)}const o=[],c=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(u):c.push(u);o.length>0&&(this.seq=o.concat(c))}setValue(e,t,r,o){const c=this.map[t];c!==void 0&&c.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let c=0,u=t.length;c!==u;++c){const d=t[c],m=r[d.id];m.needsUpdate!==!1&&d.setValue(e,m.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,c=e.length;o!==c;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function zm(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const SE=37297;let ME=0;function EE(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),c=Math.min(e+6,t.length);for(let u=o;u<c;u++){const d=u+1;r.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return r.join(`
`)}const Hm=new lt;function TE(s){vt._getMatrix(Hm,vt.workingColorSpace,s);const e=`mat3( ${Hm.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(s)){case Wl:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Gm(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),c=(s.getShaderInfoLog(e)||"").trim();if(r&&c==="")return"";const u=/ERROR: 0:(\d+)/.exec(c);if(u){const d=parseInt(u[1]);return t.toUpperCase()+`

`+c+`

`+EE(s.getShaderSource(e),d)}else return c}function wE(s,e){const t=TE(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const AE={[lg]:"Linear",[cg]:"Reinhard",[ug]:"Cineon",[sd]:"ACESFilmic",[dg]:"AgX",[fg]:"Neutral",[hg]:"Custom"};function CE(s,e){const t=AE[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Rl=new se;function bE(){vt.getLuminanceCoefficients(Rl);const s=Rl.x.toFixed(4),e=Rl.y.toFixed(4),t=Rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function RE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(za).join(`
`)}function PE(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function NE(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const c=s.getActiveAttrib(e,o),u=c.name;let d=1;c.type===s.FLOAT_MAT2&&(d=2),c.type===s.FLOAT_MAT3&&(d=3),c.type===s.FLOAT_MAT4&&(d=4),t[u]={type:c.type,location:s.getAttribLocation(e,u),locationSize:d}}return t}function za(s){return s!==""}function Vm(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const DE=/^[ \t]*#include +<([\w\d./]+)>/gm;function id(s){return s.replace(DE,LE)}function LE(s,e){const t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return id(t)}const IE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xm(s){return s.replace(IE,UE)}function UE(s,e,t,r){let o="";for(let c=parseInt(e);c<parseInt(t);c++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return o}function qm(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const FE={[Dl]:"SHADOWMAP_TYPE_PCF",[ka]:"SHADOWMAP_TYPE_VSM"};function OE(s){return FE[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const kE={[qa]:"ENVMAP_MODE_REFRACTION"};function BE(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":kE[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const zE={[og]:"ENVMAP_BLENDING_MULTIPLY",[Tv]:"ENVMAP_BLENDING_MIX",[wv]:"ENVMAP_BLENDING_ADD"};function HE(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":zE[s.combine]||"ENVMAP_BLENDING_NONE"}function GE(s,e,t,r){const o=s.getContext(),c=t.defines;let u=t.vertexShader,d=t.fragmentShader;const m=OE(t),p=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",x=BE(t),y=HE(t),g=RE(t),S=PE(c),E=o.createProgram();let N,v,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(N=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(za).join(`
`),N.length>0&&(N+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(za).join(`
`),v.length>0&&(v+=`
`)):(N=[qm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+x:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+m:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(za).join(`
`),v=[qm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+x:"",t.envMap?"#define "+y:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+m:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rr?"#define TONE_MAPPING":"",t.toneMapping!==rr?dt.tonemapping_pars_fragment:"",t.toneMapping!==rr?CE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,wE("linearToOutputTexel",t.outputColorSpace),bE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(za).join(`
`)),u=id(u),u=Vm(u,t),u=Wm(u,t),d=id(d),d=Vm(d,t),d=Wm(d,t),u=Xm(u),d=Xm(d),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,N=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+N,v=["#define varying in",t.glslVersion===im?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===im?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const P=_+N+u,F=_+v+d,b=zm(o,o.VERTEX_SHADER,P),U=zm(o,o.FRAGMENT_SHADER,F);o.attachShader(E,b),o.attachShader(E,U),t.index0AttributeName!==void 0?o.bindAttribLocation(E,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E);function L(H){if(s.debug.checkShaderErrors){const X=o.getProgramInfoLog(E)||"",Z=o.getShaderInfoLog(b)||"",J=o.getShaderInfoLog(U)||"",z=X.trim(),k=Z.trim(),ae=J.trim();let K=!0,ee=!0;if(o.getProgramParameter(E,o.LINK_STATUS)===!1)if(K=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,E,b,U);else{const $=Gm(o,b,"vertex"),Q=Gm(o,U,"fragment");Ct("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+z+`
`+$+`
`+Q)}else z!==""?ot("WebGLProgram: Program Info Log:",z):(k===""||ae==="")&&(ee=!1);ee&&(H.diagnostics={runnable:K,programLog:z,vertexShader:{log:k,prefix:N},fragmentShader:{log:ae,prefix:v}})}o.deleteShader(b),o.deleteShader(U),M=new Bl(o,E),R=NE(o,E)}let M;this.getUniforms=function(){return M===void 0&&L(this),M};let R;this.getAttributes=function(){return R===void 0&&L(this),R};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=o.getProgramParameter(E,SE)),G},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ME++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=b,this.fragmentShader=U,this}let VE=0;class WE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new XE(e),t.set(e,r)),r}}class XE{constructor(e){this.id=VE++,this.code=e,this.usedTimes=0}}function qE(s){return s===is||s===Hl||s===Gl}function YE(s,e,t,r,o,c){const u=new pd,d=new WE,m=new Set,p=[],x=new Map,y=r.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(M){return m.add(M),M===0?"uv":`uv${M}`}function E(M,R,G,H,X,Z){const J=H.fog,z=X.geometry,k=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?H.environment:null,ae=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,K=e.get(M.envMap||k,ae),ee=g[M.type];let $=r.precision;M.precision!==null&&($=r.getMaxPrecision(M.precision),$!==M.precision&&ot("WebGLProgram.getParameters:",M.precision,"not supported, using",$,"instead."));const Q=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,I=Q!==void 0?Q.length:0;let re=0;z.morphAttributes.position!==void 0&&(re=1),z.morphAttributes.normal!==void 0&&(re=2),z.morphAttributes.color!==void 0&&(re=3);let Ne,oe,ge,Me;if(ee){const Oe=Fi[ee];Ne=Oe.vertexShader,oe=Oe.fragmentShader}else{Ne=M.vertexShader,oe=M.fragmentShader;const Oe=d.getVertexShaderStage(M),_t=d.getFragmentShaderStage(M);d.update(M,Oe,_t),ge=Oe.id,Me=_t.id}const Ue=s.getRenderTarget(),_e=s.state.buffers.depth.getReversed(),ze=X.isInstancedMesh===!0,yt=X.isBatchedMesh===!0,je=!!M.map,Et=!!M.matcap,Tt=!!K,ht=Tt&&K.isPMREMTexture===!0,tn=!!M.aoMap,$t=!!M.lightMap,pn=!!M.bumpMap&&M.wireframe===!1,Ft=!!M.normalMap,kn=!!M.displacementMap,zt=!!M.emissiveMap,sn=!!M.metalnessMap,Tn=!!M.roughnessMap,Dn=M.anisotropy>0,Y=M.clearcoat>0,Ln=M.diffuseRoughness>0,Lt=M.dispersion>0,Dt=M.retroreflectivity>0,Le=M.iridescence>0,Zt=M.sheen>0,Je=M.transmission>0,nt=Dn&&!!M.anisotropyMap,D=Y&&!!M.clearcoatMap,w=Y&&!!M.clearcoatNormalMap,ne=Y&&!!M.clearcoatRoughnessMap,Se=Ln&&!!M.diffuseRoughnessMap,me=Le&&!!M.iridescenceMap,Ce=Le&&!!M.iridescenceThicknessMap,Pe=Zt&&!!M.sheenColorMap,de=Zt&&!!M.sheenRoughnessMap,fe=!!M.specularMap,we=!!M.specularColorMap,B=!!M.specularIntensityMap,pe=Je&&!!M.transmissionMap,he=Je&&!!M.thicknessMap,Re=!!M.gradientMap,Te=!!M.alphaMap,be=M.alphaTest>0,Ke=!!M.alphaHash,ct=!!M.extensions;let ye=rr;M.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(ye=s.toneMapping);const Qe=ht?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,st={shaderID:ee,shaderType:M.type,shaderName:M.name,vertexShader:Ne,fragmentShader:oe,defines:M.defines,customVertexShaderID:ge,customFragmentShaderID:Me,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:$,batching:yt,batchingColor:yt&&X._colorsTexture!==null,instancing:ze,instancingColor:ze&&X.instanceColor!==null,instancingMorph:ze&&X.morphTexture!==null,outputColorSpace:Ue===null?s.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:je,matcap:Et,envMap:Tt,envMapMode:Tt&&K.mapping,envMapPMREM:ht,envMapMaxLod:ht?Qe.length-1:null,envMapSize:ht?Qe[0].width:null,aoMap:tn,lightMap:$t,bumpMap:pn,normalMap:Ft,displacementMap:kn,emissiveMap:zt,normalMapObjectSpace:Ft&&M.normalMapType===bv,normalMapTangentSpace:Ft&&M.normalMapType===jh,packedNormalMap:Ft&&M.normalMapType===jh&&qE(M.normalMap.format),metalnessMap:sn,roughnessMap:Tn,anisotropy:Dn,anisotropyMap:nt,clearcoat:Y,clearcoatMap:D,clearcoatNormalMap:w,clearcoatRoughnessMap:ne,diffuseRoughness:Ln,diffuseRoughnessMap:Se,dispersion:Lt,retroreflection:Dt,iridescence:Le,iridescenceMap:me,iridescenceThicknessMap:Ce,sheen:Zt,sheenColorMap:Pe,sheenRoughnessMap:de,specularMap:fe,specularColorMap:we,specularIntensityMap:B,transmission:Je,transmissionMap:pe,thicknessMap:he,gradientMap:Re,opaque:M.transparent===!1&&M.blending===Wa&&M.alphaToCoverage===!1,alphaMap:Te,alphaTest:be,alphaHash:Ke,combine:M.combine,mapUv:je&&S(M.map.channel),aoMapUv:tn&&S(M.aoMap.channel),lightMapUv:$t&&S(M.lightMap.channel),bumpMapUv:pn&&S(M.bumpMap.channel),normalMapUv:Ft&&S(M.normalMap.channel),displacementMapUv:kn&&S(M.displacementMap.channel),emissiveMapUv:zt&&S(M.emissiveMap.channel),metalnessMapUv:sn&&S(M.metalnessMap.channel),roughnessMapUv:Tn&&S(M.roughnessMap.channel),anisotropyMapUv:nt&&S(M.anisotropyMap.channel),clearcoatMapUv:D&&S(M.clearcoatMap.channel),clearcoatNormalMapUv:w&&S(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&S(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&S(M.diffuseRoughnessMap.channel),iridescenceMapUv:me&&S(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&S(M.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&S(M.sheenColorMap.channel),sheenRoughnessMapUv:de&&S(M.sheenRoughnessMap.channel),specularMapUv:fe&&S(M.specularMap.channel),specularColorMapUv:we&&S(M.specularColorMap.channel),specularIntensityMapUv:B&&S(M.specularIntensityMap.channel),transmissionMapUv:pe&&S(M.transmissionMap.channel),thicknessMapUv:he&&S(M.thicknessMap.channel),alphaMapUv:Te&&S(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ft||Dn),vertexNormals:!!z.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!z.attributes.uv&&(je||Te),fog:!!J,useFog:M.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||z.attributes.normal===void 0&&Ft===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:y,reversedDepthBuffer:_e,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:re,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:Z.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&G.length>0,shadowMapType:s.shadowMap.type,toneMapping:ye,decodeVideoTexture:je&&M.map.isVideoTexture===!0&&vt.getTransfer(M.map.colorSpace)===Nt,decodeVideoTextureEmissive:zt&&M.emissiveMap.isVideoTexture===!0&&vt.getTransfer(M.emissiveMap.colorSpace)===Nt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===qn,flipSided:M.side===Kn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ct&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&M.extensions.multiDraw===!0||yt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return st.vertexUv1s=m.has(1),st.vertexUv2s=m.has(2),st.vertexUv3s=m.has(3),m.clear(),st}function N(M){const R=[];if(M.shaderID?R.push(M.shaderID):(R.push(M.customVertexShaderID),R.push(M.customFragmentShaderID)),M.defines!==void 0)for(const G in M.defines)R.push(G),R.push(M.defines[G]);return M.isRawShaderMaterial===!1&&(v(R,M),_(R,M),R.push(s.outputColorSpace)),R.push(M.customProgramCacheKey),R.join()}function v(M,R){M.push(R.precision),M.push(R.outputColorSpace),M.push(R.envMapMode),M.push(R.envMapPMREM),M.push(R.envMapMaxLod),M.push(R.envMapSize),M.push(R.mapUv),M.push(R.alphaMapUv),M.push(R.lightMapUv),M.push(R.aoMapUv),M.push(R.bumpMapUv),M.push(R.normalMapUv),M.push(R.displacementMapUv),M.push(R.emissiveMapUv),M.push(R.metalnessMapUv),M.push(R.roughnessMapUv),M.push(R.anisotropyMapUv),M.push(R.clearcoatMapUv),M.push(R.clearcoatNormalMapUv),M.push(R.clearcoatRoughnessMapUv),M.push(R.diffuseRoughnessMapUv),M.push(R.iridescenceMapUv),M.push(R.iridescenceThicknessMapUv),M.push(R.sheenColorMapUv),M.push(R.sheenRoughnessMapUv),M.push(R.specularMapUv),M.push(R.specularColorMapUv),M.push(R.specularIntensityMapUv),M.push(R.transmissionMapUv),M.push(R.thicknessMapUv),M.push(R.combine),M.push(R.fogExp2),M.push(R.sizeAttenuation),M.push(R.morphTargetsCount),M.push(R.numSunLights),M.push(R.numDirLights),M.push(R.numPointLights),M.push(R.numSpotLights),M.push(R.numSpotLightMaps),M.push(R.numHemiLights),M.push(R.numRectAreaLights),M.push(R.numSunLightShadows),M.push(R.numDirLightShadows),M.push(R.numPointLightShadows),M.push(R.numSpotLightShadows),M.push(R.numSpotLightShadowsWithMaps),M.push(R.numLightProbes),M.push(R.numLightProbeGrids),M.push(R.shadowMapType),M.push(R.toneMapping),M.push(R.numClippingPlanes),M.push(R.numClipIntersection),M.push(R.depthPacking)}function _(M,R){u.disableAll(),R.instancing&&u.enable(0),R.instancingColor&&u.enable(1),R.instancingMorph&&u.enable(2),R.matcap&&u.enable(3),R.envMap&&u.enable(4),R.normalMapObjectSpace&&u.enable(5),R.normalMapTangentSpace&&u.enable(6),R.clearcoat&&u.enable(7),R.iridescence&&u.enable(8),R.alphaTest&&u.enable(9),R.vertexColors&&u.enable(10),R.vertexAlphas&&u.enable(11),R.vertexUv1s&&u.enable(12),R.vertexUv2s&&u.enable(13),R.vertexUv3s&&u.enable(14),R.vertexTangents&&u.enable(15),R.anisotropy&&u.enable(16),R.alphaHash&&u.enable(17),R.batching&&u.enable(18),R.dispersion&&u.enable(19),R.retroreflection&&u.enable(24),R.diffuseRoughness&&u.enable(25),R.batchingColor&&u.enable(20),R.gradientMap&&u.enable(21),R.packedNormalMap&&u.enable(22),R.vertexNormals&&u.enable(23),M.push(u.mask),u.disableAll(),R.fog&&u.enable(0),R.useFog&&u.enable(1),R.flatShading&&u.enable(2),R.logarithmicDepthBuffer&&u.enable(3),R.reversedDepthBuffer&&u.enable(4),R.skinning&&u.enable(5),R.morphTargets&&u.enable(6),R.morphNormals&&u.enable(7),R.morphColors&&u.enable(8),R.premultipliedAlpha&&u.enable(9),R.shadowMapEnabled&&u.enable(10),R.doubleSided&&u.enable(11),R.flipSided&&u.enable(12),R.useDepthPacking&&u.enable(13),R.dithering&&u.enable(14),R.transmission&&u.enable(15),R.sheen&&u.enable(16),R.opaque&&u.enable(17),R.pointsUvs&&u.enable(18),R.decodeVideoTexture&&u.enable(19),R.decodeVideoTextureEmissive&&u.enable(20),R.alphaToCoverage&&u.enable(21),R.numLightProbeGrids>0&&u.enable(22),R.hasPositionAttribute&&u.enable(23),M.push(u.mask)}function P(M){const R=g[M.type];let G;if(R){const H=Fi[R];G=mx.clone(H.uniforms)}else G=M.uniforms;return G}function F(M,R){let G=x.get(R);return G!==void 0?++G.usedTimes:(G=new GE(s,R,M,o),p.push(G),x.set(R,G)),G}function b(M){if(--M.usedTimes===0){const R=p.indexOf(M);p[R]=p[p.length-1],p.pop(),x.delete(M.cacheKey),M.destroy()}}function U(M){d.remove(M)}function L(){d.dispose()}return{getParameters:E,getProgramCacheKey:N,getUniforms:P,acquireProgram:F,releaseProgram:b,releaseShaderCache:U,programs:p,dispose:L}}function KE(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let d=s.get(u);return d===void 0&&(d={},s.set(u,d)),d}function r(u){s.delete(u)}function o(u,d,m){s.get(u)[d]=m}function c(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:c}}function $E(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Ym(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Km(){const s=[];let e=0;const t=[],r=[],o=[];function c(){e=0,t.length=0,r.length=0,o.length=0}function u(g){let S=0;return g.isInstancedMesh&&(S+=2),g.isSkinnedMesh&&(S+=1),S}function d(g,S,E,N,v,_){let P=s[e];return P===void 0?(P={id:g.id,object:g,geometry:S,material:E,materialVariant:u(g),groupOrder:N,renderOrder:g.renderOrder,z:v,group:_},s[e]=P):(P.id=g.id,P.object=g,P.geometry=S,P.material=E,P.materialVariant=u(g),P.groupOrder=N,P.renderOrder=g.renderOrder,P.z=v,P.group=_),e++,P}function m(g,S,E,N,v,_,P){P.reversedDepth===!0&&(v=-v);const F=d(g,S,E,N,v,_);E.transmission>0?r.push(F):E.transparent===!0?o.push(F):t.push(F)}function p(g,S,E,N,v,_){const P=d(g,S,E,N,v,_);E.transmission>0?r.unshift(P):E.transparent===!0?o.unshift(P):t.unshift(P)}function x(g,S){t.length>1&&t.sort(g||$E),r.length>1&&r.sort(S||Ym),o.length>1&&o.sort(S||Ym)}function y(){for(let g=e,S=s.length;g<S;g++){const E=s[g];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:r,transparent:o,init:c,push:m,unshift:p,finish:y,sort:x}}function ZE(){let s=new WeakMap;function e(r,o){const c=s.get(r);let u;return c===void 0?(u=new Km,s.set(r,[u])):o>=c.length?(u=new Km,c.push(u)):u=c[o],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function QE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new se,color:new xt};break;case"SpotLight":t={position:new se,direction:new se,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new se,color:new xt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new se,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":t={color:new xt,position:new se,halfWidth:new se,halfHeight:new se};break}return s[e.id]=t,t}}}function JE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let jE=0;function e1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function t1(s){const e=new QE,t=JE(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new se);const o=new se,c=new Wt,u=new Wt;function d(p){let x=0,y=0,g=0;for(let Z=0;Z<9;Z++)r.probe[Z].set(0,0,0);let S=0,E=0,N=0,v=0,_=0,P=0,F=0,b=0,U=0,L=0,M=0,R=0,G=0,H=0;p.sort(e1);for(let Z=0,J=p.length;Z<J;Z++){const z=p[Z],k=z.color,ae=z.intensity,K=z.distance;let ee=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===is?ee=z.shadow.map.texture:ee=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)x+=k.r*ae,y+=k.g*ae,g+=k.b*ae;else if(z.isLightProbe){for(let $=0;$<9;$++)r.probe[$].addScaledVector(z.sh.coefficients[$],ae);H++}else if(z.isSunLight){const $=e.get(z);if($.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const Q=z.shadow,I=t.get(z);I.shadowIntensity=Q.intensity,I.shadowBias=Q.bias,I.shadowNormalBias=Q.normalBias,I.shadowRadius=Q.radius,I.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),r.sunShadow[E]=I,r.sunShadowMap[E]=ee;const re=Q.getViewportCount();for(let Ne=0;Ne<re;Ne++)r.sunShadowMatrix[N+Ne]=Q.getMatrix(Ne),r.sunShadowCascade[N+Ne]=Q._cascadeData[Ne];N+=re,E++}r.sun[S]=$,S++}else if(z.isDirectionalLight){const $=e.get(z);if($.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const Q=z.shadow,I=t.get(z);I.shadowIntensity=Q.intensity,I.shadowBias=Q.bias,I.shadowNormalBias=Q.normalBias,I.shadowRadius=Q.radius,I.shadowMapSize=Q.mapSize,r.directionalShadow[v]=I,r.directionalShadowMap[v]=ee,r.directionalShadowMatrix[v]=z.shadow.matrix,U++}r.directional[v]=$,v++}else if(z.isSpotLight){const $=e.get(z);$.position.setFromMatrixPosition(z.matrixWorld),$.color.copy(k).multiplyScalar(ae),$.distance=K,$.coneCos=Math.cos(z.angle),$.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),$.decay=z.decay,r.spot[P]=$;const Q=z.shadow;if(z.map&&(r.spotLightMap[R]=z.map,R++,Q.updateMatrices(z),z.castShadow&&G++),r.spotLightMatrix[P]=Q.matrix,z.castShadow){const I=t.get(z);I.shadowIntensity=Q.intensity,I.shadowBias=Q.bias,I.shadowNormalBias=Q.normalBias,I.shadowRadius=Q.radius,I.shadowMapSize=Q.mapSize,r.spotShadow[P]=I,r.spotShadowMap[P]=ee,M++}P++}else if(z.isRectAreaLight){const $=e.get(z);$.color.copy(k).multiplyScalar(ae),$.halfWidth.set(z.width*.5,0,0),$.halfHeight.set(0,z.height*.5,0),r.rectArea[F]=$,F++}else if(z.isPointLight){const $=e.get(z);if($.color.copy(z.color).multiplyScalar(z.intensity),$.distance=z.distance,$.decay=z.decay,z.castShadow){const Q=z.shadow,I=t.get(z);I.shadowIntensity=Q.intensity,I.shadowBias=Q.bias,I.shadowNormalBias=Q.normalBias,I.shadowRadius=Q.radius,I.shadowMapSize=Q.mapSize,I.shadowCameraNear=Q.camera.near,I.shadowCameraFar=Q.camera.far,r.pointShadow[_]=I,r.pointShadowMap[_]=ee,r.pointShadowMatrix[_]=z.shadow.matrix,L++}r.point[_]=$,_++}else if(z.isHemisphereLight){const $=e.get(z);$.skyColor.copy(z.color).multiplyScalar(ae),$.groundColor.copy(z.groundColor).multiplyScalar(ae),r.hemi[b]=$,b++}}F>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ke.LTC_FLOAT_1,r.rectAreaLTC2=ke.LTC_FLOAT_2):(r.rectAreaLTC1=ke.LTC_HALF_1,r.rectAreaLTC2=ke.LTC_HALF_2)),r.ambient[0]=x,r.ambient[1]=y,r.ambient[2]=g;const X=r.hash;(X.sunLength!==S||X.directionalLength!==v||X.pointLength!==_||X.spotLength!==P||X.rectAreaLength!==F||X.hemiLength!==b||X.numSunShadows!==E||X.numDirectionalShadows!==U||X.numPointShadows!==L||X.numSpotShadows!==M||X.numSpotMaps!==R||X.numLightProbes!==H)&&(r.sun.length=S,r.directional.length=v,r.spot.length=P,r.rectArea.length=F,r.point.length=_,r.hemi.length=b,r.sunShadow.length=E,r.sunShadowMap.length=E,r.sunShadowMatrix.length=N,r.sunShadowCascade.length=N,r.directionalShadow.length=U,r.directionalShadowMap.length=U,r.directionalShadowMatrix.length=U,r.pointShadow.length=L,r.pointShadowMap.length=L,r.pointShadowMatrix.length=L,r.spotShadow.length=M,r.spotShadowMap.length=M,r.spotLightMatrix.length=M+R-G,r.spotLightMap.length=R,r.numSpotLightShadowsWithMaps=G,r.numLightProbes=H,X.sunLength=S,X.directionalLength=v,X.pointLength=_,X.spotLength=P,X.rectAreaLength=F,X.hemiLength=b,X.numSunShadows=E,X.numDirectionalShadows=U,X.numPointShadows=L,X.numSpotShadows=M,X.numSpotMaps=R,X.numLightProbes=H,r.version=jE++)}function m(p,x){let y=0,g=0,S=0,E=0,N=0,v=0;const _=x.matrixWorldInverse;for(let P=0,F=p.length;P<F;P++){const b=p[P];if(b.isSunLight){const U=r.sun[y];U.direction.setFromMatrixPosition(b.matrixWorld),U.direction.transformDirection(_),y++}else if(b.isDirectionalLight){const U=r.directional[g];U.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),U.direction.sub(o),U.direction.transformDirection(_),g++}else if(b.isSpotLight){const U=r.spot[E];U.position.setFromMatrixPosition(b.matrixWorld),U.position.applyMatrix4(_),U.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),U.direction.sub(o),U.direction.transformDirection(_),E++}else if(b.isRectAreaLight){const U=r.rectArea[N];U.position.setFromMatrixPosition(b.matrixWorld),U.position.applyMatrix4(_),u.identity(),c.copy(b.matrixWorld),c.premultiply(_),u.extractRotation(c),U.halfWidth.set(b.width*.5,0,0),U.halfHeight.set(0,b.height*.5,0),U.halfWidth.applyMatrix4(u),U.halfHeight.applyMatrix4(u),N++}else if(b.isPointLight){const U=r.point[S];U.position.setFromMatrixPosition(b.matrixWorld),U.position.applyMatrix4(_),S++}else if(b.isHemisphereLight){const U=r.hemi[v];U.direction.setFromMatrixPosition(b.matrixWorld),U.direction.transformDirection(_),v++}}}return{setup:d,setupView:m,state:r}}function $m(s){const e=new t1(s),t=[],r=[],o=[];function c(y){x.camera=y,t.length=0,r.length=0,o.length=0}function u(y){y.isLightProbeGrid?o.push(y):t.push(y)}function d(y){r.push(y)}function m(){e.setup(t),o.sort((y,g)=>y.priority-g.priority||y.id-g.id)}function p(y){e.setupView(t,y)}const x={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:x,setupLights:m,setupLightsView:p,pushLight:u,pushShadow:d}}function n1(s){let e=new WeakMap;function t(o,c=0){const u=e.get(o);let d;return u===void 0?(d=new $m(s),e.set(o,[d])):c>=u.length?(d=new $m(s),u.push(d)):d=u[c],d}function r(){e=new WeakMap}return{get:t,dispose:r}}const i1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,s1=[new se(1,0,0),new se(-1,0,0),new se(0,1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1)],a1=[new se(0,-1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1),new se(0,-1,0),new se(0,-1,0)],Zm=new Wt,Oa=new se,lh=new se;function o1(s,e,t){let r=new $a;const o=new rt,c=new rt,u=new Kt,d=new xx,m=new yx,p={},x=t.maxTextureSize,y={[ns]:Kn,[Kn]:ns,[qn]:qn},g=new rs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:i1,fragmentShader:r1}),S=g.clone();S.defines.HORIZONTAL_PASS=1;const E=new Ti;E.setAttribute("position",new ts(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const N=new ar(E,g),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dl;let _=this.type;this.render=function(L,M,R){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||L.length===0)return;this.type===sv&&(ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dl);const G=s.getRenderTarget(),H=s.getActiveCubeFace(),X=s.getActiveMipmapLevel(),Z=s.state;Z.setBlending(Xs),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const J=_!==this.type;J&&M.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(k=>k.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,k=L.length;z<k;z++){const ae=L[z],K=ae.shadow;if(K===void 0){ot("WebGLShadowMap:",ae,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;o.copy(K.mapSize);const ee=K.getFrameExtents();o.multiply(ee),c.copy(K.mapSize),(o.x>x||o.y>x)&&(o.x>x&&(c.x=Math.floor(x/ee.x),o.x=c.x*ee.x,K.mapSize.x=c.x),o.y>x&&(c.y=Math.floor(x/ee.y),o.y=c.y*ee.y,K.mapSize.y=c.y));const $=s.state.buffers.depth.getReversed();if(K.camera._reversedDepth=$,K.map===null||J===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===ka){if(ae.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new Bi(o.x,o.y,{format:is,type:Hi,minFilter:Yn,magFilter:Yn,generateMipmaps:!1}),K.map.texture.name=ae.name+".shadowMap",K.map.depthTexture=new $s(o.x,o.y,Oi),K.map.depthTexture.name=ae.name+".shadowMapDepth",K.map.depthTexture.format=Lr,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Mn,K.map.depthTexture.magFilter=Mn}else ae.isPointLight?(K.map=new Sd(o.x),K.map.depthTexture=new Dg(o.x,zi)):(K.map=new Bi(o.x,o.y),K.map.depthTexture=new $s(o.x,o.y,zi)),K.map.depthTexture.name=ae.name+".shadowMap",K.map.depthTexture.format=Lr,this.type===Dl?(K.map.depthTexture.compareFunction=$?Eg:Mg,K.map.depthTexture.minFilter=Yn,K.map.depthTexture.magFilter=Yn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Mn,K.map.depthTexture.magFilter=Mn);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==o.x||K.map.height!==o.y)&&K.map.setSize(o.x,o.y);const Q=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();ae.isPointLight!==!0&&K.updateMatrices(ae,R);const I=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:R.layers;for(let re=0;re<Q;re++){const Ne=K.getCamera(re);if(ae.isPointLight){const oe=K.camera,ge=K.matrix,Me=ae.distance||oe.far;Me!==oe.far&&(oe.far=Me,oe.updateProjectionMatrix()),Oa.setFromMatrixPosition(ae.matrixWorld),oe.position.copy(Oa),lh.copy(oe.position),lh.add(s1[re]),oe.up.copy(a1[re]),oe.lookAt(lh),oe.updateMatrixWorld(),ge.makeTranslation(-Oa.x,-Oa.y,-Oa.z),Zm.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Zm,oe.coordinateSystem,oe.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)s.setRenderTarget(K.map,re),s.clear();else{re===0&&(s.setRenderTarget(K.map),s.clear());const oe=K.getViewport(re);u.set(c.x*oe.x,c.y*oe.y,c.x*oe.z,c.y*oe.w),Z.viewport(u)}r=K.getFrustum(re),b(M,R,Ne,ae,I,this.type)}K.isPointLightShadow!==!0&&this.type===ka&&P(K,R),K.needsUpdate=!1}_=this.type,v.needsUpdate=!1,s.setRenderTarget(G,H,X)};function P(L,M){const R=e.update(N);g.defines.VSM_SAMPLES!==L.blurSamples&&(g.defines.VSM_SAMPLES=L.blurSamples,S.defines.VSM_SAMPLES=L.blurSamples,g.needsUpdate=!0,S.needsUpdate=!0),L.mapPass===null?L.mapPass=new Bi(o.x,o.y,{format:is,type:Hi}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),g.uniforms.shadow_pass.value=L.map.depthTexture,g.uniforms.resolution.value.set(L.map.width,L.map.height),g.uniforms.radius.value=L.radius,s.setRenderTarget(L.mapPass),s.clear(),s.renderBufferDirect(M,null,R,g,N,null),S.uniforms.shadow_pass.value=L.mapPass.texture,S.uniforms.resolution.value.set(L.map.width,L.map.height),S.uniforms.radius.value=L.radius,s.setRenderTarget(L.map),s.clear(),s.renderBufferDirect(M,null,R,S,N,null)}function F(L,M,R,G){let H=null;const X=R.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(X!==void 0)H=X;else if(H=R.isPointLight===!0?m:d,s.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const Z=H.uuid,J=M.uuid;let z=p[Z];z===void 0&&(z={},p[Z]=z);let k=z[J];k===void 0&&(k=H.clone(),z[J]=k,M.addEventListener("dispose",U)),H=k}if(H.visible=M.visible,H.wireframe=M.wireframe,G===ka?H.side=M.shadowSide!==null?M.shadowSide:M.side:H.side=M.shadowSide!==null?M.shadowSide:y[M.side],H.alphaMap=M.alphaMap,H.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,H.map=M.map,H.clipShadows=M.clipShadows,H.clippingPlanes=M.clippingPlanes,H.clipIntersection=M.clipIntersection,H.displacementMap=M.displacementMap,H.displacementScale=M.displacementScale,H.displacementBias=M.displacementBias,H.wireframeLinewidth=M.wireframeLinewidth,H.linewidth=M.linewidth,R.isPointLight===!0&&H.isMeshDistanceMaterial===!0){const Z=s.properties.get(H);Z.light=R}return H}function b(L,M,R,G,H,X){if(L.visible===!1)return;if(L.layers.test(H)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&X===ka)&&(!L.frustumCulled||L.intersectsFrustum(r))){L.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,L.matrixWorld);const z=e.update(L),k=L.material;if(Array.isArray(k)){const ae=z.groups;for(let K=0,ee=ae.length;K<ee;K++){const $=ae[K],Q=k[$.materialIndex];if(Q&&Q.visible){const I=F(L,Q,G,X);L.onBeforeShadow(s,L,M,R,z,I,$),s.renderBufferDirect(R,null,z,I,L,$),L.onAfterShadow(s,L,M,R,z,I,$)}}}else if(k.visible){const ae=F(L,k,G,X);L.onBeforeShadow(s,L,M,R,z,ae,null),s.renderBufferDirect(R,null,z,ae,L,null),L.onAfterShadow(s,L,M,R,z,ae,null)}}const J=L.children;for(let z=0,k=J.length;z<k;z++)b(J[z],M,R,G,H,X)}function U(L){L.target.removeEventListener("dispose",U);for(const R in p){const G=p[R],H=L.target.uuid;H in G&&(G[H].dispose(),delete G[H])}}}function l1(s,e){function t(){let B=!1;const pe=new Kt;let he=null;const Re=new Kt(0,0,0,0);return{setMask:function(Te){he!==Te&&!B&&(s.colorMask(Te,Te,Te,Te),he=Te)},setLocked:function(Te){B=Te},setClear:function(Te,be,Ke,ct,ye){ye===!0&&(Te*=ct,be*=ct,Ke*=ct),pe.set(Te,be,Ke,ct),Re.equals(pe)===!1&&(s.clearColor(Te,be,Ke,ct),Re.copy(pe))},reset:function(){B=!1,he=null,Re.set(-1,0,0,0)}}}function r(){let B=!1,pe=!1,he=null,Re=null,Te=null;return{setReversed:function(be){if(pe!==be){const Ke=e.get("EXT_clip_control");be?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),pe=be;const ct=Te;Te=null,this.setClear(ct)}},getReversed:function(){return pe},setTest:function(be){be?_e(s.DEPTH_TEST):ze(s.DEPTH_TEST)},setMask:function(be){he!==be&&!B&&(s.depthMask(be),he=be)},setFunc:function(be){if(pe&&(be=Bv[be]),Re!==be){switch(be){case ph:s.depthFunc(s.NEVER);break;case mh:s.depthFunc(s.ALWAYS);break;case gh:s.depthFunc(s.LESS);break;case Xa:s.depthFunc(s.LEQUAL);break;case _h:s.depthFunc(s.EQUAL);break;case vh:s.depthFunc(s.GEQUAL);break;case xh:s.depthFunc(s.GREATER);break;case yh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Re=be}},setLocked:function(be){B=be},setClear:function(be){Te!==be&&(Te=be,pe&&(be=1-be),s.clearDepth(be))},reset:function(){B=!1,he=null,Re=null,Te=null,pe=!1}}}function o(){let B=!1,pe=null,he=null,Re=null,Te=null,be=null,Ke=null,ct=null,ye=null;return{setTest:function(Qe){B||(Qe?_e(s.STENCIL_TEST):ze(s.STENCIL_TEST))},setMask:function(Qe){pe!==Qe&&!B&&(s.stencilMask(Qe),pe=Qe)},setFunc:function(Qe,st,Oe){(he!==Qe||Re!==st||Te!==Oe)&&(s.stencilFunc(Qe,st,Oe),he=Qe,Re=st,Te=Oe)},setOp:function(Qe,st,Oe){(be!==Qe||Ke!==st||ct!==Oe)&&(s.stencilOp(Qe,st,Oe),be=Qe,Ke=st,ct=Oe)},setLocked:function(Qe){B=Qe},setClear:function(Qe){ye!==Qe&&(s.clearStencil(Qe),ye=Qe)},reset:function(){B=!1,pe=null,he=null,Re=null,Te=null,be=null,Ke=null,ct=null,ye=null}}}const c=new t,u=new r,d=new o;let m={};const p=new WeakMap;let x={},y={},g={},S=new WeakMap,E=[],N=null,v=!1,_=null,P=null,F=null,b=null,U=null,L=null,M=null,R=new xt(0,0,0),G=0,H=!1,X=null,Z=null,J=null,z=null,k=null;const ae=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,ee=0;const $=s.getParameter(s.VERSION);$.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec($)[1]),K=ee>=1):$.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),K=ee>=2);let Q=null,I={};const re=s.getParameter(s.SCISSOR_BOX),Ne=s.getParameter(s.VIEWPORT),oe=new Kt().fromArray(re),ge=new Kt().fromArray(Ne);function Me(B,pe,he,Re){const Te=new Uint8Array(4),be=s.createTexture();s.bindTexture(B,be),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ke=0;Ke<he;Ke++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(pe,0,s.RGBA,1,1,Re,0,s.RGBA,s.UNSIGNED_BYTE,Te):s.texImage2D(pe+Ke,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Te);return be}const Ue={};Ue[s.TEXTURE_2D]=Me(s.TEXTURE_2D,s.TEXTURE_2D,1),Ue[s.TEXTURE_CUBE_MAP]=Me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[s.TEXTURE_2D_ARRAY]=Me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ue[s.TEXTURE_3D]=Me(s.TEXTURE_3D,s.TEXTURE_3D,1,1),c.setClear(0,0,0,1),u.setClear(1),d.setClear(0),_e(s.DEPTH_TEST),u.setFunc(Xa),pn(!1),Ft(jp),_e(s.CULL_FACE),tn(Xs);function _e(B){x[B]!==!0&&(s.enable(B),x[B]=!0)}function ze(B){x[B]!==!1&&(s.disable(B),x[B]=!1)}function yt(B,pe){return g[B]!==pe?(s.bindFramebuffer(B,pe),g[B]=pe,B===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=pe),B===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=pe),!0):!1}function je(B,pe){let he=E,Re=!1;if(B){he=S.get(pe),he===void 0&&(he=[],S.set(pe,he));const Te=B.textures;if(he.length!==Te.length||he[0]!==s.COLOR_ATTACHMENT0){for(let be=0,Ke=Te.length;be<Ke;be++)he[be]=s.COLOR_ATTACHMENT0+be;he.length=Te.length,Re=!0}}else he[0]!==s.BACK&&(he[0]=s.BACK,Re=!0);Re&&s.drawBuffers(he)}function Et(B){return N!==B?(s.useProgram(B),N=B,!0):!1}const Tt={[Gs]:s.FUNC_ADD,[ov]:s.FUNC_SUBTRACT,[lv]:s.FUNC_REVERSE_SUBTRACT};Tt[cv]=s.MIN,Tt[uv]=s.MAX;const ht={[hv]:s.ZERO,[dv]:s.ONE,[fv]:s.SRC_COLOR,[sg]:s.SRC_ALPHA,[xv]:s.SRC_ALPHA_SATURATE,[_v]:s.DST_COLOR,[mv]:s.DST_ALPHA,[pv]:s.ONE_MINUS_SRC_COLOR,[ag]:s.ONE_MINUS_SRC_ALPHA,[vv]:s.ONE_MINUS_DST_COLOR,[gv]:s.ONE_MINUS_DST_ALPHA,[yv]:s.CONSTANT_COLOR,[Sv]:s.ONE_MINUS_CONSTANT_COLOR,[Mv]:s.CONSTANT_ALPHA,[Ev]:s.ONE_MINUS_CONSTANT_ALPHA};function tn(B,pe,he,Re,Te,be,Ke,ct,ye,Qe){if(B===Xs){v===!0&&(ze(s.BLEND),v=!1);return}if(v===!1&&(_e(s.BLEND),v=!0),B!==av){if(B!==_||Qe!==H){if((P!==Gs||U!==Gs)&&(s.blendEquation(s.FUNC_ADD),P=Gs,U=Gs),Qe)switch(B){case Wa:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case em:s.blendFunc(s.ONE,s.ONE);break;case tm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case nm:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ct("WebGLState: Invalid blending: ",B);break}else switch(B){case Wa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case em:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case tm:Ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nm:Ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ct("WebGLState: Invalid blending: ",B);break}F=null,b=null,L=null,M=null,R.set(0,0,0),G=0,_=B,H=Qe}return}Te=Te||pe,be=be||he,Ke=Ke||Re,(pe!==P||Te!==U)&&(s.blendEquationSeparate(Tt[pe],Tt[Te]),P=pe,U=Te),(he!==F||Re!==b||be!==L||Ke!==M)&&(s.blendFuncSeparate(ht[he],ht[Re],ht[be],ht[Ke]),F=he,b=Re,L=be,M=Ke),(ct.equals(R)===!1||ye!==G)&&(s.blendColor(ct.r,ct.g,ct.b,ye),R.copy(ct),G=ye),_=B,H=!1}function $t(B,pe){B.side===qn?ze(s.CULL_FACE):_e(s.CULL_FACE);let he=B.side===Kn;pe&&(he=!he),pn(he),B.blending===Wa&&B.transparent===!1?tn(Xs):tn(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),u.setFunc(B.depthFunc),u.setTest(B.depthTest),u.setMask(B.depthWrite),c.setMask(B.colorWrite);const Re=B.stencilWrite;d.setTest(Re),Re&&(d.setMask(B.stencilWriteMask),d.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),d.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),zt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):ze(s.SAMPLE_ALPHA_TO_COVERAGE)}function pn(B){X!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),X=B)}function Ft(B){B!==iv?(_e(s.CULL_FACE),B!==Z&&(B===jp?s.cullFace(s.BACK):B===rv?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ze(s.CULL_FACE),Z=B}function kn(B){B!==J&&(K&&s.lineWidth(B),J=B)}function zt(B,pe,he){B?(_e(s.POLYGON_OFFSET_FILL),(z!==pe||k!==he)&&(z=pe,k=he,u.getReversed()&&(pe=-pe,he=-he),s.polygonOffset(pe,he))):ze(s.POLYGON_OFFSET_FILL)}function sn(B){B?_e(s.SCISSOR_TEST):ze(s.SCISSOR_TEST)}function Tn(B){B===void 0&&(B=s.TEXTURE0+ae-1),Q!==B&&(s.activeTexture(B),Q=B)}function Dn(B,pe,he){he===void 0&&(Q===null?he=s.TEXTURE0+ae-1:he=Q);let Re=I[he];Re===void 0&&(Re={type:void 0,texture:void 0},I[he]=Re),(Re.type!==B||Re.texture!==pe)&&(Q!==he&&(s.activeTexture(he),Q=he),s.bindTexture(B,pe||Ue[B]),Re.type=B,Re.texture=pe)}function Y(){const B=I[Q];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Ln(){try{s.compressedTexImage2D(...arguments)}catch(B){Ct("WebGLState:",B)}}function Lt(){try{s.compressedTexImage3D(...arguments)}catch(B){Ct("WebGLState:",B)}}function Dt(){try{s.texSubImage2D(...arguments)}catch(B){Ct("WebGLState:",B)}}function Le(){try{s.texSubImage3D(...arguments)}catch(B){Ct("WebGLState:",B)}}function Zt(){try{s.compressedTexSubImage2D(...arguments)}catch(B){Ct("WebGLState:",B)}}function Je(){try{s.compressedTexSubImage3D(...arguments)}catch(B){Ct("WebGLState:",B)}}function nt(){try{s.texStorage2D(...arguments)}catch(B){Ct("WebGLState:",B)}}function D(){try{s.texStorage3D(...arguments)}catch(B){Ct("WebGLState:",B)}}function w(){try{s.texImage2D(...arguments)}catch(B){Ct("WebGLState:",B)}}function ne(){try{s.texImage3D(...arguments)}catch(B){Ct("WebGLState:",B)}}function Se(B){return y[B]!==void 0?y[B]:s.getParameter(B)}function me(B,pe){y[B]!==pe&&(s.pixelStorei(B,pe),y[B]=pe)}function Ce(B){oe.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),oe.copy(B))}function Pe(B){ge.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),ge.copy(B))}function de(B,pe){let he=p.get(pe);he===void 0&&(he=new WeakMap,p.set(pe,he));let Re=he.get(B);Re===void 0&&(Re=s.getUniformBlockIndex(pe,B.name),s.uniformBlockBinding(pe,Re,Re),he.set(B,Re))}function fe(B,pe,he){const Te=p.get(pe).get(B);m[Te]!==he&&(s.bindBufferBase(s.UNIFORM_BUFFER,Te,he),m[Te]=he)}function we(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),x={},y={},Q=null,I={},g={},m={},S=new WeakMap,E=[],N=null,v=!1,_=null,P=null,F=null,b=null,U=null,L=null,M=null,R=new xt(0,0,0),G=0,H=!1,X=null,Z=null,J=null,z=null,k=null,oe.set(0,0,s.canvas.width,s.canvas.height),ge.set(0,0,s.canvas.width,s.canvas.height),c.reset(),u.reset(),d.reset()}return{buffers:{color:c,depth:u,stencil:d},enable:_e,disable:ze,bindFramebuffer:yt,drawBuffers:je,useProgram:Et,setBlending:tn,setMaterial:$t,setFlipSided:pn,setCullFace:Ft,setLineWidth:kn,setPolygonOffset:zt,setScissorTest:sn,activeTexture:Tn,bindTexture:Dn,unbindTexture:Y,compressedTexImage2D:Ln,compressedTexImage3D:Lt,texImage2D:w,texImage3D:ne,pixelStorei:me,getParameter:Se,updateUBOMapping:de,uniformBlockBinding:fe,texStorage2D:nt,texStorage3D:D,texSubImage2D:Dt,texSubImage3D:Le,compressedTexSubImage2D:Zt,compressedTexSubImage3D:Je,scissor:Ce,viewport:Pe,reset:we}}function c1(s,e,t,r,o,c,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new rt,x=new WeakMap,y=new Set;let g;const S=new WeakMap,E=new Set,N=new FinalizationRegistry(D=>E.delete(D));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(D,w){return v?new OffscreenCanvas(D,w):Xl("canvas")}function P(D,w,ne){let Se=1;const me=nt(D);if((me.width>ne||me.height>ne)&&(Se=ne/Math.max(me.width,me.height)),Se<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Ce=Math.floor(Se*me.width),Pe=Math.floor(Se*me.height);g===void 0&&(g=_(Ce,Pe));const de=w?_(Ce,Pe):g;return de.width=Ce,de.height=Pe,de.getContext("2d").drawImage(D,0,0,Ce,Pe),ot("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Ce+"x"+Pe+")."),de}else return"data"in D&&ot("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),D;return D}function F(D){return D.generateMipmaps}function b(D){s.generateMipmap(D)}function U(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function L(D,w,ne,Se,me,Ce=!1){if(D!==null){if(s[D]!==void 0)return s[D];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Pe;Se&&(Pe=e.get("EXT_texture_norm16"),Pe||ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=w;if(w===s.RED&&(ne===s.FLOAT&&(de=s.R32F),ne===s.HALF_FLOAT&&(de=s.R16F),ne===s.UNSIGNED_BYTE&&(de=s.R8),ne===s.UNSIGNED_SHORT&&Pe&&(de=Pe.R16_EXT),ne===s.SHORT&&Pe&&(de=Pe.R16_SNORM_EXT)),w===s.RED_INTEGER&&(ne===s.UNSIGNED_BYTE&&(de=s.R8UI),ne===s.UNSIGNED_SHORT&&(de=s.R16UI),ne===s.UNSIGNED_INT&&(de=s.R32UI),ne===s.BYTE&&(de=s.R8I),ne===s.SHORT&&(de=s.R16I),ne===s.INT&&(de=s.R32I)),w===s.RG&&(ne===s.FLOAT&&(de=s.RG32F),ne===s.HALF_FLOAT&&(de=s.RG16F),ne===s.UNSIGNED_BYTE&&(de=s.RG8),ne===s.UNSIGNED_SHORT&&Pe&&(de=Pe.RG16_EXT),ne===s.SHORT&&Pe&&(de=Pe.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(ne===s.UNSIGNED_BYTE&&(de=s.RG8UI),ne===s.UNSIGNED_SHORT&&(de=s.RG16UI),ne===s.UNSIGNED_INT&&(de=s.RG32UI),ne===s.BYTE&&(de=s.RG8I),ne===s.SHORT&&(de=s.RG16I),ne===s.INT&&(de=s.RG32I)),w===s.RGB_INTEGER&&(ne===s.UNSIGNED_BYTE&&(de=s.RGB8UI),ne===s.UNSIGNED_SHORT&&(de=s.RGB16UI),ne===s.UNSIGNED_INT&&(de=s.RGB32UI),ne===s.BYTE&&(de=s.RGB8I),ne===s.SHORT&&(de=s.RGB16I),ne===s.INT&&(de=s.RGB32I)),w===s.RGBA_INTEGER&&(ne===s.UNSIGNED_BYTE&&(de=s.RGBA8UI),ne===s.UNSIGNED_SHORT&&(de=s.RGBA16UI),ne===s.UNSIGNED_INT&&(de=s.RGBA32UI),ne===s.BYTE&&(de=s.RGBA8I),ne===s.SHORT&&(de=s.RGBA16I),ne===s.INT&&(de=s.RGBA32I)),w===s.RGB&&(ne===s.UNSIGNED_SHORT&&Pe&&(de=Pe.RGB16_EXT),ne===s.SHORT&&Pe&&(de=Pe.RGB16_SNORM_EXT),ne===s.UNSIGNED_INT_5_9_9_9_REV&&(de=s.RGB9_E5),ne===s.UNSIGNED_INT_10F_11F_11F_REV&&(de=s.R11F_G11F_B10F)),w===s.RGBA){const fe=Ce?Wl:vt.getTransfer(me);ne===s.FLOAT&&(de=s.RGBA32F),ne===s.HALF_FLOAT&&(de=s.RGBA16F),ne===s.UNSIGNED_BYTE&&(de=fe===Nt?s.SRGB8_ALPHA8:s.RGBA8),ne===s.UNSIGNED_SHORT&&Pe&&(de=Pe.RGBA16_EXT),ne===s.SHORT&&Pe&&(de=Pe.RGBA16_SNORM_EXT),ne===s.UNSIGNED_SHORT_4_4_4_4&&(de=s.RGBA4),ne===s.UNSIGNED_SHORT_5_5_5_1&&(de=s.RGB5_A1)}return(de===s.R16F||de===s.R32F||de===s.RG16F||de===s.RG32F||de===s.RGBA16F||de===s.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function M(D,w){let ne;return D?w===null||w===zi||w===Ks?ne=s.DEPTH24_STENCIL8:w===Oi?ne=s.DEPTH32F_STENCIL8:w===Ya&&(ne=s.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===zi||w===Ks?ne=s.DEPTH_COMPONENT24:w===Oi?ne=s.DEPTH_COMPONENT32F:w===Ya&&(ne=s.DEPTH_COMPONENT16),ne}function R(D,w){return F(D)===!0||D.isFramebufferTexture&&D.minFilter!==Mn&&D.minFilter!==Yn?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function G(D){const w=new WeakRef(D);r.get(D).__ref=w,E.add(w),N.register(D,w,w)}function H(D){const w=r.get(D).__ref;w!==void 0&&(E.delete(w),N.unregister(w))}function X(D){J(D.target)}function Z(D){z(D.target)}function J(D){D.removeEventListener("dispose",X),H(D),ae(D),D.isVideoTexture&&x.delete(D),D.isHTMLTexture&&y.delete(D)}function z(D){D.removeEventListener("dispose",Z),H(D),ee(D)}function k(){for(const D of E){const w=D.deref();w!==void 0&&(w.isRenderTarget===!0?z(w):J(w))}E.clear(),y.clear()}function ae(D){const w=r.get(D);if(w.__webglInit===void 0)return;const ne=D.source,Se=S.get(ne);if(Se){const me=Se[w.__cacheKey];me.usedTimes--,me.usedTimes===0&&K(D),Object.keys(Se).length===0&&S.delete(ne)}r.remove(D)}function K(D){const w=r.get(D);s.deleteTexture(w.__webglTexture);const ne=D.source,Se=S.get(ne);delete Se[w.__cacheKey],u.memory.textures--}function ee(D){const w=r.get(D);w.__depthDisposeCallback&&w.__depthDisposeCallback();const ne=D.depthTexture;if(ne&&ne.renderTarget===D&&J(ne),D.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(w.__webglFramebuffer[me]))for(let Ce=0;Ce<w.__webglFramebuffer[me].length;Ce++)s.deleteFramebuffer(w.__webglFramebuffer[me][Ce]);else s.deleteFramebuffer(w.__webglFramebuffer[me]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[me])}else{if(Array.isArray(w.__webglFramebuffer))for(let me=0;me<w.__webglFramebuffer.length;me++)s.deleteFramebuffer(w.__webglFramebuffer[me]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let me=0;me<w.__webglColorRenderbuffer.length;me++)w.__webglColorRenderbuffer[me]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[me]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const Se=D.textures;for(let me=0,Ce=Se.length;me<Ce;me++){const Pe=r.get(Se[me]);Pe.__webglTexture&&(s.deleteTexture(Pe.__webglTexture),u.memory.textures--),r.remove(Se[me])}r.remove(D)}let $=0;function Q(){$=0}function I(){return $}function re(D){$=D}function Ne(){const D=$;return D>=o.maxTextures&&ot("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+o.maxTextures),$+=1,D}function oe(D){const w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.mipmapsAutoUpdate),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function ge(D,w){const ne=r.get(D);if(D.isVideoTexture&&Zt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&ne.__version!==D.version){const Se=D.image;if(Se===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{$t(ne,D,w);return}}else D.isExternalTexture&&(ne.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,ne.__webglTexture,s.TEXTURE0+w)}function Me(D,w){const ne=r.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ne.__version!==D.version){$t(ne,D,w);return}else D.isExternalTexture&&(ne.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,ne.__webglTexture,s.TEXTURE0+w)}function Ue(D,w){const ne=r.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ne.__version!==D.version){$t(ne,D,w);return}t.bindTexture(s.TEXTURE_3D,ne.__webglTexture,s.TEXTURE0+w)}function _e(D,w){const ne=r.get(D);if(D.version>0&&ne.__version!==D.version){pn(ne,D,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture,s.TEXTURE0+w)}const ze={[Sh]:s.REPEAT,[ir]:s.CLAMP_TO_EDGE,[Mh]:s.MIRRORED_REPEAT},yt={[Mn]:s.NEAREST,[Av]:s.NEAREST_MIPMAP_NEAREST,[ll]:s.NEAREST_MIPMAP_LINEAR,[Yn]:s.LINEAR,[Fu]:s.LINEAR_MIPMAP_NEAREST,[Nr]:s.LINEAR_MIPMAP_LINEAR},je={[Pv]:s.NEVER,[Tg]:s.ALWAYS,[Nv]:s.LESS,[Mg]:s.LEQUAL,[Dv]:s.EQUAL,[Eg]:s.GEQUAL,[Lv]:s.GREATER,[Iv]:s.NOTEQUAL};function Et(D,w){if(w.type===Oi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Yn||w.magFilter===Fu||w.magFilter===ll||w.magFilter===Nr||w.minFilter===Yn||w.minFilter===Fu||w.minFilter===ll||w.minFilter===Nr)&&ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,ze[w.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,ze[w.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,ze[w.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,yt[w.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,yt[w.minFilter]),w.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,je[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Mn||w.minFilter!==ll&&w.minFilter!==Nr||w.type===Oi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||r.get(w).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,o.getMaxAnisotropy())),r.get(w).__currentAnisotropy=w.anisotropy}}}function Tt(D,w){let ne=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",X),G(w));const Se=w.source;let me=S.get(Se);me===void 0&&(me={},S.set(Se,me));const Ce=oe(w);if(Ce!==D.__cacheKey){me[Ce]===void 0&&(me[Ce]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,ne=!0),me[Ce].usedTimes++;const Pe=me[D.__cacheKey];Pe!==void 0&&(me[D.__cacheKey].usedTimes--,Pe.usedTimes===0&&K(w)),D.__cacheKey=Ce,D.__webglTexture=me[Ce].texture}return ne}function ht(D,w,ne){return Math.floor(Math.floor(D/ne)/w)}function tn(D,w,ne,Se){const Ce=D.updateRanges;if(Ce.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,ne,Se,w.data);else{Ce.sort((B,pe)=>B.start-pe.start);let Pe=0;for(let B=1;B<Ce.length;B++){const pe=Ce[Pe],he=Ce[B],Re=pe.start+pe.count,Te=ht(he.start,w.width,4),be=ht(pe.start,w.width,4);he.start<=Re+1&&Te===be&&ht(he.start+he.count-1,w.width,4)===Te?pe.count=Math.max(pe.count,he.start+he.count-pe.start):(++Pe,Ce[Pe]=he)}Ce.length=Pe+1;const de=t.getParameter(s.UNPACK_ROW_LENGTH),fe=t.getParameter(s.UNPACK_SKIP_PIXELS),we=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let B=0,pe=Ce.length;B<pe;B++){const he=Ce[B],Re=Math.floor(he.start/4),Te=Math.ceil(he.count/4),be=Re%w.width,Ke=Math.floor(Re/w.width),ct=Te,ye=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,be),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ke),t.texSubImage2D(s.TEXTURE_2D,0,be,Ke,ct,ye,ne,Se,w.data)}D.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,de),t.pixelStorei(s.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(s.UNPACK_SKIP_ROWS,we)}}function $t(D,w,ne){let Se=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Se=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Se=s.TEXTURE_3D);const me=Tt(D,w),Ce=w.source;t.bindTexture(Se,D.__webglTexture,s.TEXTURE0+ne);const Pe=r.get(Ce);if(Ce.version!==Pe.__version||me===!0){if(t.activeTexture(s.TEXTURE0+ne),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const ye=vt.getPrimaries(vt.workingColorSpace),Qe=w.colorSpace===Pr?null:vt.getPrimaries(w.colorSpace),st=w.colorSpace===Pr||ye===Qe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let fe=P(w.image,!1,o.maxTextureSize);fe=Je(w,fe);const we=c.convert(w.format,w.colorSpace),B=c.convert(w.type);let pe=L(w.internalFormat,we,B,w.normalized,w.colorSpace,w.isVideoTexture);Et(Se,w);let he;const Re=w.mipmaps,Te=w.isVideoTexture!==!0,be=Pe.__version===void 0||me===!0,Ke=Ce.dataReady,ct=R(w,fe);if(w.isDepthTexture)pe=M(w.format===Dr,w.type),be&&(Te?t.texStorage2D(s.TEXTURE_2D,1,pe,fe.width,fe.height):t.texImage2D(s.TEXTURE_2D,0,pe,fe.width,fe.height,0,we,B,null));else if(w.isDataTexture)if(Re.length>0){Te&&be&&t.texStorage2D(s.TEXTURE_2D,ct,pe,Re[0].width,Re[0].height);for(let ye=0,Qe=Re.length;ye<Qe;ye++)he=Re[ye],Te?Ke&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,he.width,he.height,we,B,he.data):t.texImage2D(s.TEXTURE_2D,ye,pe,he.width,he.height,0,we,B,he.data);w.generateMipmaps=!1}else Te?(be&&t.texStorage2D(s.TEXTURE_2D,ct,pe,fe.width,fe.height),Ke&&tn(w,fe,we,B)):t.texImage2D(s.TEXTURE_2D,0,pe,fe.width,fe.height,0,we,B,fe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Te&&be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ct,pe,Re[0].width,Re[0].height,fe.depth);for(let ye=0,Qe=Re.length;ye<Qe;ye++)if(he=Re[ye],w.format!==ki)if(we!==null)if(Te){if(Ke)if(w.layerUpdates.size>0){const st=Rm(he.width,he.height,w.format,w.type);for(const Oe of w.layerUpdates){const _t=he.data.subarray(Oe*st/he.data.BYTES_PER_ELEMENT,(Oe+1)*st/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,Oe,he.width,he.height,1,we,_t)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,0,he.width,he.height,fe.depth,we,he.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ye,pe,he.width,he.height,fe.depth,0,he.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Ke&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,0,he.width,he.height,fe.depth,we,B,he.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ye,pe,he.width,he.height,fe.depth,0,we,B,he.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Te&&be&&t.texStorage2D(s.TEXTURE_2D,ct,pe,Re[0].width,Re[0].height);for(let ye=0,Qe=Re.length;ye<Qe;ye++)he=Re[ye],w.format!==ki?we!==null?Te?Ke&&t.compressedTexSubImage2D(s.TEXTURE_2D,ye,0,0,he.width,he.height,we,he.data):t.compressedTexImage2D(s.TEXTURE_2D,ye,pe,he.width,he.height,0,he.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Ke&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,he.width,he.height,we,B,he.data):t.texImage2D(s.TEXTURE_2D,ye,pe,he.width,he.height,0,we,B,he.data)}else if(w.isDataArrayTexture)if(Te){if(be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ct,pe,fe.width,fe.height,fe.depth),Ke)if(w.layerUpdates.size>0){const ye=Rm(fe.width,fe.height,w.format,w.type);for(const Qe of w.layerUpdates){const st=fe.data.subarray(Qe*ye/fe.data.BYTES_PER_ELEMENT,(Qe+1)*ye/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Qe,fe.width,fe.height,1,we,B,st)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,we,B,fe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,pe,fe.width,fe.height,fe.depth,0,we,B,fe.data);else if(w.isData3DTexture)Te?(be&&t.texStorage3D(s.TEXTURE_3D,ct,pe,fe.width,fe.height,fe.depth),Ke&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,we,B,fe.data)):t.texImage3D(s.TEXTURE_3D,0,pe,fe.width,fe.height,fe.depth,0,we,B,fe.data);else if(w.isFramebufferTexture){if(be)if(Te)t.texStorage2D(s.TEXTURE_2D,ct,pe,fe.width,fe.height);else{let ye=fe.width,Qe=fe.height;for(let st=0;st<ct;st++)t.texImage2D(s.TEXTURE_2D,st,pe,ye,Qe,0,we,B,null),ye>>=1,Qe>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){const ye=s.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),fe.parentNode!==ye){ye.appendChild(fe),y.add(w),ye.onpaint=Qe=>{const st=Qe.changedElements;for(const Oe of y)st.includes(Oe.image)&&(Oe.needsUpdate=!0)},ye.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,fe);else{const st=s.RGBA,Oe=s.RGBA,_t=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,st,Oe,_t,fe)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Re.length>0){if(Te&&be){const ye=nt(Re[0]);t.texStorage2D(s.TEXTURE_2D,ct,pe,ye.width,ye.height)}for(let ye=0,Qe=Re.length;ye<Qe;ye++)he=Re[ye],Te?Ke&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,we,B,he):t.texImage2D(s.TEXTURE_2D,ye,pe,we,B,he);w.generateMipmaps=!1}else if(Te){if(be){const ye=nt(fe);t.texStorage2D(s.TEXTURE_2D,ct,pe,ye.width,ye.height)}Ke&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,we,B,fe)}else t.texImage2D(s.TEXTURE_2D,0,pe,we,B,fe);F(w)&&w.mipmapsAutoUpdate===!0&&b(Se),Pe.__version=Ce.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function pn(D,w,ne){if(w.image.length!==6)return;const Se=Tt(D,w),me=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+ne);const Ce=r.get(me);if(me.version!==Ce.__version||Se===!0){t.activeTexture(s.TEXTURE0+ne);const Pe=vt.getPrimaries(vt.workingColorSpace),de=w.colorSpace===Pr?null:vt.getPrimaries(w.colorSpace),fe=w.colorSpace===Pr||Pe===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const we=w.isCompressedTexture||w.image[0].isCompressedTexture,B=w.image[0]&&w.image[0].isDataTexture,pe=[];for(let Oe=0;Oe<6;Oe++)!we&&!B?pe[Oe]=P(w.image[Oe],!0,o.maxCubemapSize):pe[Oe]=B?w.image[Oe].image:w.image[Oe],pe[Oe]=Je(w,pe[Oe]);const he=pe[0],Re=c.convert(w.format,w.colorSpace),Te=c.convert(w.type);let be=L(w.internalFormat,Re,Te,w.normalized,w.colorSpace);const Ke=w.isVideoTexture!==!0,ct=Ce.__version===void 0||Se===!0,ye=me.dataReady;let Qe=R(w,he);Et(s.TEXTURE_CUBE_MAP,w);let st;if(w.isDepthTexture){if(be=M(w.format===Dr,w.type),ct)if(Ke)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,be,he.width,he.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,be,he.width,he.height,0,Re,Te,null)}else if(we){Ke&&ct&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Qe,be,he.width,he.height);for(let Oe=0;Oe<6;Oe++){st=pe[Oe].mipmaps;for(let _t=0;_t<st.length;_t++){const Xt=st[_t];w.format!==ki?Re!==null?Ke?ye&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,_t,0,0,Xt.width,Xt.height,Re,Xt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,_t,be,Xt.width,Xt.height,0,Xt.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,_t,0,0,Xt.width,Xt.height,Re,Te,Xt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,_t,be,Xt.width,Xt.height,0,Re,Te,Xt.data)}}}else{if(st=w.mipmaps,Ke&&ct){st.length>0&&Qe++;const Oe=nt(pe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Qe,be,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(B){Ke?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,pe[Oe].width,pe[Oe].height,Re,Te,pe[Oe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,be,pe[Oe].width,pe[Oe].height,0,Re,Te,pe[Oe].data);for(let _t=0;_t<st.length;_t++){const $n=st[_t].image[Oe].image;Ke?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,_t+1,0,0,$n.width,$n.height,Re,Te,$n.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,_t+1,be,$n.width,$n.height,0,Re,Te,$n.data)}}else{Ke?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,Re,Te,pe[Oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,be,Re,Te,pe[Oe]);for(let _t=0;_t<st.length;_t++){const Xt=st[_t];Ke?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,_t+1,0,0,Re,Te,Xt.image[Oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,_t+1,be,Re,Te,Xt.image[Oe])}}}F(w)&&w.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),Ce.__version=me.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Ft(D,w,ne,Se,me,Ce){const Pe=c.convert(ne.format,ne.colorSpace),de=c.convert(ne.type),fe=L(ne.internalFormat,Pe,de,ne.normalized,ne.colorSpace),we=r.get(w),B=r.get(ne);if(B.__renderTarget=w,!we.__hasExternalTextures){const pe=Math.max(1,w.width>>Ce),he=Math.max(1,w.height>>Ce);me===s.TEXTURE_3D||me===s.TEXTURE_2D_ARRAY?t.texImage3D(me,Ce,fe,pe,he,w.depth,0,Pe,de,null):t.texImage2D(me,Ce,fe,pe,he,0,Pe,de,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),Le(w)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Se,me,B.__webglTexture,0,Dt(w)):(me===s.TEXTURE_2D||me>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Se,me,B.__webglTexture,Ce),t.bindFramebuffer(s.FRAMEBUFFER,null)}function kn(D,w,ne){if(s.bindRenderbuffer(s.RENDERBUFFER,D),w.depthBuffer){const Se=w.depthTexture,me=Se&&Se.isDepthTexture?Se.type:null,Ce=M(w.stencilBuffer,me),Pe=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Le(w)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Dt(w),Ce,w.width,w.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,Dt(w),Ce,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Ce,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Pe,s.RENDERBUFFER,D)}else{const Se=w.textures;for(let me=0;me<Se.length;me++){const Ce=Se[me],Pe=c.convert(Ce.format,Ce.colorSpace),de=c.convert(Ce.type),fe=L(Ce.internalFormat,Pe,de,Ce.normalized,Ce.colorSpace);Le(w)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Dt(w),fe,w.width,w.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,Dt(w),fe,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,fe,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function zt(D,w,ne){const Se=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const me=r.get(w.depthTexture);me.__renderTarget=w;const Ce=Se?w.depthTexture.image[0]:w.depthTexture.image;(!me.__webglTexture||Ce.width!==w.width||Ce.height!==w.height)&&(Ce.width=w.width,Ce.height=w.height,w.depthTexture.needsUpdate=!0),Se?_e(w.depthTexture,0):ge(w.depthTexture,0);const Pe=me.__webglTexture,de=Dt(w),fe=Se?s.TEXTURE_CUBE_MAP_POSITIVE_X+ne:s.TEXTURE_2D,we=w.depthTexture.format===Dr?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===Lr)Le(w)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,we,fe,Pe,0,de):s.framebufferTexture2D(s.FRAMEBUFFER,we,fe,Pe,0);else if(w.depthTexture.format===Dr)Le(w)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,we,fe,Pe,0,de):s.framebufferTexture2D(s.FRAMEBUFFER,we,fe,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function sn(D){const w=r.get(D),ne=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){const Se=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Se){const me=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Se.removeEventListener("dispose",me)};Se.addEventListener("dispose",me),w.__depthDisposeCallback=me}w.__boundDepthTexture=Se}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if(ne)for(let Se=0;Se<6;Se++)zt(w.__webglFramebuffer[Se],D,Se);else D.texture.mipmaps.length>0?zt(w.__webglFramebuffer[0],D,0):zt(w.__webglFramebuffer,D,0);else if(ne){w.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[Se]),w.__webglDepthbuffer[Se]===void 0)w.__webglDepthbuffer[Se]=s.createRenderbuffer(),kn(w.__webglDepthbuffer[Se],D,!1);else{const me=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=w.__webglDepthbuffer[Se];s.bindRenderbuffer(s.RENDERBUFFER,Ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,Ce)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),kn(w.__webglDepthbuffer,D,!1);else{const me=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,Ce)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Tn(D,w,ne){const Se=r.get(D);w!==void 0&&Ft(Se.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ne!==void 0&&sn(D)}function Dn(D){const w=D.texture,ne=r.get(D),Se=r.get(w);D.addEventListener("dispose",Z),G(D);const me=D.textures,Ce=D.isWebGLCubeRenderTarget===!0,Pe=me.length>1;if(Pe||(Se.__webglTexture===void 0&&(Se.__webglTexture=s.createTexture()),Se.__version=w.version,u.memory.textures++),Ce){ne.__webglFramebuffer=[];for(let de=0;de<6;de++)if(w.mipmaps.length>0){ne.__webglFramebuffer[de]=[];for(let fe=0;fe<w.mipmaps.length;fe++)ne.__webglFramebuffer[de][fe]=s.createFramebuffer()}else ne.__webglFramebuffer[de]=s.createFramebuffer()}else{if(w.mipmaps.length>0){ne.__webglFramebuffer=[];for(let de=0;de<w.mipmaps.length;de++)ne.__webglFramebuffer[de]=s.createFramebuffer()}else ne.__webglFramebuffer=s.createFramebuffer();if(Pe)for(let de=0,fe=me.length;de<fe;de++){const we=r.get(me[de]);we.__webglTexture===void 0&&(we.__webglTexture=s.createTexture(),u.memory.textures++)}if(D.samples>0&&Le(D)===!1){ne.__webglMultisampledFramebuffer=s.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let de=0;de<me.length;de++){const fe=me[de];ne.__webglColorRenderbuffer[de]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ne.__webglColorRenderbuffer[de]);const we=c.convert(fe.format,fe.colorSpace),B=c.convert(fe.type),pe=L(fe.internalFormat,we,B,fe.normalized,fe.colorSpace,D.isXRRenderTarget===!0),he=Dt(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,he,pe,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,ne.__webglColorRenderbuffer[de])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(ne.__webglDepthRenderbuffer=s.createRenderbuffer(),kn(ne.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ce){t.bindTexture(s.TEXTURE_CUBE_MAP,Se.__webglTexture),Et(s.TEXTURE_CUBE_MAP,w);for(let de=0;de<6;de++)if(w.mipmaps.length>0)for(let fe=0;fe<w.mipmaps.length;fe++)Ft(ne.__webglFramebuffer[de][fe],D,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,fe);else Ft(ne.__webglFramebuffer[de],D,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);F(w)?b(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let de=0,fe=me.length;de<fe;de++){const we=me[de],B=r.get(we);let pe=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(pe=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(pe,B.__webglTexture),Et(pe,we),Ft(ne.__webglFramebuffer,D,we,s.COLOR_ATTACHMENT0+de,pe,0),F(we)&&b(pe)}t.unbindTexture()}else{let de=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(de=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(de,Se.__webglTexture),Et(de,w),w.mipmaps.length>0)for(let fe=0;fe<w.mipmaps.length;fe++)Ft(ne.__webglFramebuffer[fe],D,w,s.COLOR_ATTACHMENT0,de,fe);else Ft(ne.__webglFramebuffer,D,w,s.COLOR_ATTACHMENT0,de,0);F(w)?b(de):w.mipmaps.length>0&&s.texParameteri(de,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&sn(D)}function Y(D){const w=D.textures;for(let ne=0,Se=w.length;ne<Se;ne++){const me=w[ne];if(F(me)&&me.mipmapsAutoUpdate===!0){const Ce=U(D),Pe=r.get(me).__webglTexture;t.bindTexture(Ce,Pe),b(Ce),t.unbindTexture()}}}const Ln=[];function Lt(D){if(D.samples>0){if(Le(D)===!1){const w=D.textures,ne=D.width,Se=D.height;let me=s.COLOR_BUFFER_BIT;const Ce=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=r.get(D),de=w.length>1;if(de)for(let we=0;we<w.length;we++)t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let we=0;we<w.length;we++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(me|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(me|=s.STENCIL_BUFFER_BIT)),de){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[we]);const B=r.get(w[we]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,B,0)}s.blitFramebuffer(0,0,ne,Se,0,0,ne,Se,me,s.NEAREST),m===!0&&(Ln.length=0,Ln.push(s.COLOR_ATTACHMENT0+we),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ln.push(Ce),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ln))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),de)for(let we=0;we<w.length;we++){t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[we]);const B=r.get(w[we]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,B,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&m){const w=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Dt(D){return Math.min(o.maxSamples,D.samples)}function Le(D){const w=r.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Zt(D){const w=u.render.frame;x.get(D)!==w&&(x.set(D,w),D.update())}function Je(D,w){const ne=D.colorSpace,Se=D.format,me=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ne!==Vl&&ne!==Pr&&(vt.getTransfer(ne)===Nt?(Se!==ki||me!==ii)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ct("WebGLTextures: Unsupported texture color space:",ne)),w}function nt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(p.width=D.naturalWidth||D.width,p.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(p.width=D.displayWidth,p.height=D.displayHeight):(p.width=D.width,p.height=D.height),p}this.allocateTextureUnit=Ne,this.resetTextureUnits=Q,this.getTextureUnits=I,this.setTextureUnits=re,this.setTexture2D=ge,this.setTexture2DArray=Me,this.setTexture3D=Ue,this.setTextureCube=_e,this.rebindTextures=Tn,this.setupRenderTarget=Dn,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=sn,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=Le,this.dispose=k}function u1(s,e){function t(r,o=Pr){let c;const u=vt.getTransfer(o);if(r===ii)return s.UNSIGNED_BYTE;if(r===od)return s.UNSIGNED_SHORT_4_4_4_4;if(r===ld)return s.UNSIGNED_SHORT_5_5_5_1;if(r===_g)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===vg)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===mg)return s.BYTE;if(r===gg)return s.SHORT;if(r===Ya)return s.UNSIGNED_SHORT;if(r===ad)return s.INT;if(r===zi)return s.UNSIGNED_INT;if(r===Oi)return s.FLOAT;if(r===Hi)return s.HALF_FLOAT;if(r===xg)return s.ALPHA;if(r===yg)return s.RGB;if(r===ki)return s.RGBA;if(r===Lr)return s.DEPTH_COMPONENT;if(r===Dr)return s.DEPTH_STENCIL;if(r===Sg)return s.RED;if(r===cd)return s.RED_INTEGER;if(r===is)return s.RG;if(r===ud)return s.RG_INTEGER;if(r===hd)return s.RGBA_INTEGER;if(r===Ll||r===Il||r===Ul||r===Fl)if(u===Nt)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===Ll)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Il)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ul)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Fl)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===Ll)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Il)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ul)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Fl)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Eh||r===Th||r===wh||r===Ah)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===Eh)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Th)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===wh)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ah)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ch||r===bh||r===Rh||r===Ph||r===Nh||r===Hl||r===Dh)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===Ch||r===bh)return u===Nt?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===Rh)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(r===Ph)return c.COMPRESSED_R11_EAC;if(r===Nh)return c.COMPRESSED_SIGNED_R11_EAC;if(r===Hl)return c.COMPRESSED_RG11_EAC;if(r===Dh)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Lh||r===Ih||r===Uh||r===Fh||r===Oh||r===kh||r===Bh||r===zh||r===Hh||r===Gh||r===Vh||r===Wh||r===Xh||r===qh)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===Lh)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ih)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Uh)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Fh)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Oh)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===kh)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Bh)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===zh)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Hh)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Gh)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Vh)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Wh)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Xh)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===qh)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Yh||r===Kh||r===$h)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===Yh)return u===Nt?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Kh)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===$h)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Zh||r===Qh||r===Gl||r===Jh)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===Zh)return c.COMPRESSED_RED_RGTC1_EXT;if(r===Qh)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Gl)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Jh)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ks?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const h1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d1=`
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

}`;class f1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new Lg(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new rs({vertexShader:h1,fragmentShader:d1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ar(new Kl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class p1 extends Fr{constructor(e,t){super();const r=this;let o=null,c=1,u=null,d="local-floor",m=1,p=null,x=null,y=null,g=null,S=null,E=null;const N=typeof XRWebGLBinding<"u",v=new f1,_={},P=t.getContextAttributes();let F=null,b=null;const U=[],L=[],M=new rt;let R=null,G=null;const H=new Si;H.viewport=new Kt;const X=new Si;X.viewport=new Kt;const Z=[H,X],J=new Tx;let z=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let ge=U[oe];return ge===void 0&&(ge=new Wu,U[oe]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(oe){let ge=U[oe];return ge===void 0&&(ge=new Wu,U[oe]=ge),ge.getGripSpace()},this.getHand=function(oe){let ge=U[oe];return ge===void 0&&(ge=new Wu,U[oe]=ge),ge.getHandSpace()};function ae(oe){const ge=L.indexOf(oe.inputSource);if(ge===-1)return;const Me=U[ge];Me!==void 0&&(Me.update(oe.inputSource,oe.frame,p||u),Me.dispatchEvent({type:oe.type,data:oe.inputSource}))}function K(){o.removeEventListener("select",ae),o.removeEventListener("selectstart",ae),o.removeEventListener("selectend",ae),o.removeEventListener("squeeze",ae),o.removeEventListener("squeezestart",ae),o.removeEventListener("squeezeend",ae),o.removeEventListener("end",K),o.removeEventListener("inputsourceschange",ee);for(let oe=0;oe<U.length;oe++){const ge=L[oe];ge!==null&&(L[oe]=null,U[oe].disconnect(ge))}z=null,k=null,v.reset();for(const oe in _)delete _[oe];if(e.setRenderTarget(F),S=null,g=null,y=null,o=null,b=null,Ne.stop(),r.isPresenting=!1,e.setPixelRatio(R),e.setSize(M.width,M.height,!1),G!==null){const oe=G.camera;oe.fov=G.fov,oe.zoom=G.zoom,oe.updateProjectionMatrix(),G=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){c=oe,r.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){d=oe,r.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(oe){p=oe},this.getBaseLayer=function(){return g!==null?g:S},this.getBinding=function(){return y===null&&N&&(y=new XRWebGLBinding(o,t)),y},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(oe){if(o=oe,o!==null){if(F=e.getRenderTarget(),o.addEventListener("select",ae),o.addEventListener("selectstart",ae),o.addEventListener("selectend",ae),o.addEventListener("squeeze",ae),o.addEventListener("squeezestart",ae),o.addEventListener("squeezeend",ae),o.addEventListener("end",K),o.addEventListener("inputsourceschange",ee),P.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(M),N&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Ue=null,_e=null;P.depth&&(_e=P.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=P.stencil?Dr:Lr,Ue=P.stencil?Ks:zi);const ze={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:c};y=this.getBinding(),g=y.createProjectionLayer(ze),o.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),b=new Bi(g.textureWidth,g.textureHeight,{format:ki,type:ii,depthTexture:new $s(g.textureWidth,g.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:P.stencil,colorSpace:e.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{const Me={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:c};S=new XRWebGLLayer(o,t,Me),o.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),b=new Bi(S.framebufferWidth,S.framebufferHeight,{format:ki,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1,storeMultisampledDepthBuffer:S.ignoreDepthValues===!1,storeMultisampledStencilBuffer:S.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(m),p=null,u=await o.requestReferenceSpace(d),Ne.setContext(o),Ne.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ee(oe){for(let ge=0;ge<oe.removed.length;ge++){const Me=oe.removed[ge],Ue=L.indexOf(Me);Ue>=0&&(L[Ue]=null,U[Ue].disconnect(Me))}for(let ge=0;ge<oe.added.length;ge++){const Me=oe.added[ge];let Ue=L.indexOf(Me);if(Ue===-1){for(let ze=0;ze<U.length;ze++)if(ze>=L.length){L.push(Me),Ue=ze;break}else if(L[ze]===null){L[ze]=Me,Ue=ze;break}if(Ue===-1)break}const _e=U[Ue];_e&&_e.connect(Me)}}function $(oe,ge){ge===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(ge.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(o===null)return;let ge=oe.near,Me=oe.far;v.texture!==null&&(v.depthNear>0&&(ge=v.depthNear),v.depthFar>0&&(Me=v.depthFar)),J.near=X.near=H.near=ge,J.far=X.far=H.far=Me,(z!==J.near||k!==J.far)&&(o.updateRenderState({depthNear:J.near,depthFar:J.far}),z=J.near,k=J.far),J.layers.mask=oe.layers.mask|6,H.layers.mask=J.layers.mask&-5,X.layers.mask=J.layers.mask&-3;const Ue=oe.parent,_e=J.cameras;$(J,Ue);for(let ze=0;ze<_e.length;ze++)$(_e[ze],Ue);J.projectionMatrix.copy(H.projectionMatrix),J.projectionMatrixInverse.copy(H.projectionMatrixInverse),G===null&&oe.isPerspectiveCamera&&(G={camera:oe,fov:oe.fov,zoom:oe.zoom}),Q(oe,J,Ue)};function Q(oe,ge,Me){Me===null?oe.matrix.copy(ge.matrixWorld):(oe.matrix.copy(Me.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(ge.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(ge.projectionMatrix),oe.projectionMatrixInverse.copy(ge.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=ed*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(g===null&&S===null))return m},this.setFoveation=function(oe){m=oe,g!==null&&(g.fixedFoveation=oe),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=oe)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(J)},this.getCameraTexture=function(oe){return _[oe]};let I=null;function re(oe,ge){if(x=ge.getViewerPose(p||u),E=ge,x!==null){const Me=x.views;S!==null&&(e.setRenderTargetFramebuffer(b,S.framebuffer),e.setRenderTarget(b));let Ue=!1;Me.length!==J.cameras.length&&(J.cameras.length=0,Ue=!0);for(let je=0;je<Me.length;je++){const Et=Me[je];let Tt=null;if(S!==null)Tt=S.getViewport(Et);else{const tn=y.getViewSubImage(g,Et);Tt=tn.viewport,je===0&&(e.setRenderTargetTextures(b,tn.colorTexture,tn.depthStencilTexture),e.setRenderTarget(b))}let ht=Z[je];ht===void 0&&(ht=new Si,ht.layers.enable(je),ht.viewport=new Kt,Z[je]=ht),ht.matrix.fromArray(Et.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(Et.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),je===0&&(J.matrix.copy(ht.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),Ue===!0&&J.cameras.push(ht)}const _e=o.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&N){y=r.getBinding();const je=y.getDepthInformation(Me[0]);je&&je.isValid&&je.texture&&v.init(je,o.renderState)}if(_e&&_e.includes("camera-access")&&N){e.state.unbindTexture(),y=r.getBinding();for(let je=0;je<Me.length;je++){const Et=Me[je].camera;if(Et){let Tt=_[Et];Tt||(Tt=new Lg,_[Et]=Tt);const ht=y.getCameraImage(Et);Tt.sourceTexture=ht}}}}for(let Me=0;Me<U.length;Me++){const Ue=L[Me],_e=U[Me];Ue!==null&&_e!==void 0&&_e.update(Ue,ge,p||u)}I&&I(oe,ge),ge.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ge}),E=null}const Ne=new kg;Ne.setAnimationLoop(re),this.setAnimationLoop=function(oe){I=oe},this.dispose=function(){}}}const m1=new Wt,Kg=new lt;Kg.set(-1,0,0,0,1,0,0,0,1);function g1(s,e){function t(v,_){v.matrixAutoUpdate===!0&&v.updateMatrix(),_.value.copy(v.matrix)}function r(v,_){_.color.getRGB(v.fogColor.value,Ig(s)),_.isFog?(v.fogNear.value=_.near,v.fogFar.value=_.far):_.isFogExp2&&(v.fogDensity.value=_.density)}function o(v,_,P,F,b){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?c(v,_):_.isMeshLambertMaterial?(c(v,_),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(c(v,_),y(v,_)):_.isMeshPhongMaterial?(c(v,_),x(v,_),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(c(v,_),g(v,_),_.isMeshPhysicalMaterial&&S(v,_,b)):_.isMeshMatcapMaterial?(c(v,_),E(v,_)):_.isMeshDepthMaterial?c(v,_):_.isMeshDistanceMaterial?(c(v,_),N(v,_)):_.isMeshNormalMaterial?c(v,_):_.isLineBasicMaterial?(u(v,_),_.isLineDashedMaterial&&d(v,_)):_.isPointsMaterial?m(v,_,P,F):_.isSpriteMaterial?p(v,_):_.isShadowMaterial?(v.color.value.copy(_.color),v.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function c(v,_){v.opacity.value=_.opacity,_.color&&v.diffuse.value.copy(_.color),_.emissive&&v.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(v.map.value=_.map,t(_.map,v.mapTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,t(_.alphaMap,v.alphaMapTransform)),_.bumpMap&&(v.bumpMap.value=_.bumpMap,t(_.bumpMap,v.bumpMapTransform),v.bumpScale.value=_.bumpScale,_.side===Kn&&(v.bumpScale.value*=-1)),_.normalMap&&(v.normalMap.value=_.normalMap,t(_.normalMap,v.normalMapTransform),v.normalScale.value.copy(_.normalScale),_.side===Kn&&v.normalScale.value.negate()),_.displacementMap&&(v.displacementMap.value=_.displacementMap,t(_.displacementMap,v.displacementMapTransform),v.displacementScale.value=_.displacementScale,v.displacementBias.value=_.displacementBias),_.emissiveMap&&(v.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,v.emissiveMapTransform)),_.specularMap&&(v.specularMap.value=_.specularMap,t(_.specularMap,v.specularMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest);const P=e.get(_),F=P.envMap,b=P.envMapRotation;F&&(v.envMap.value=F,v.envMapRotation.value.setFromMatrix4(m1.makeRotationFromEuler(b)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Kg),v.reflectivity.value=_.reflectivity,v.ior.value=_.ior,v.refractionRatio.value=_.refractionRatio),_.lightMap&&(v.lightMap.value=_.lightMap,v.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,v.lightMapTransform)),_.aoMap&&(v.aoMap.value=_.aoMap,v.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,v.aoMapTransform))}function u(v,_){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,_.map&&(v.map.value=_.map,t(_.map,v.mapTransform))}function d(v,_){v.dashSize.value=_.dashSize,v.totalSize.value=_.dashSize+_.gapSize,v.scale.value=_.scale}function m(v,_,P,F){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,v.size.value=_.size*P,v.scale.value=F*.5,_.map&&(v.map.value=_.map,t(_.map,v.uvTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,t(_.alphaMap,v.alphaMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest)}function p(v,_){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,v.rotation.value=_.rotation,_.map&&(v.map.value=_.map,t(_.map,v.mapTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,t(_.alphaMap,v.alphaMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest)}function x(v,_){v.specular.value.copy(_.specular),v.shininess.value=Math.max(_.shininess,1e-4)}function y(v,_){_.gradientMap&&(v.gradientMap.value=_.gradientMap)}function g(v,_){v.metalness.value=_.metalness,_.metalnessMap&&(v.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,v.metalnessMapTransform)),v.roughness.value=_.roughness,_.roughnessMap&&(v.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,v.roughnessMapTransform)),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)}function S(v,_,P){v.ior.value=_.ior,_.diffuseRoughness>0&&(v.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),_.sheen>0&&(v.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),v.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(v.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,v.sheenColorMapTransform)),_.sheenRoughnessMap&&(v.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,v.sheenRoughnessMapTransform))),_.clearcoat>0&&(v.clearcoat.value=_.clearcoat,v.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(v.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,v.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(v.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Kn&&v.clearcoatNormalScale.value.negate())),_.dispersion>0&&(v.dispersion.value=_.dispersion),_.retroreflectivity>0&&(v.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(v.iridescence.value=_.iridescence,v.iridescenceIOR.value=_.iridescenceIOR,v.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(v.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,v.iridescenceMapTransform)),_.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),_.transmission>0&&(v.transmission.value=_.transmission,v.transmissionSamplerMap.value=P.texture,v.transmissionSamplerSize.value.set(P.width,P.height),_.transmissionMap&&(v.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,v.transmissionMapTransform)),v.thickness.value=_.thickness,_.thicknessMap&&(v.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=_.attenuationDistance,v.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(v.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(v.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=_.specularIntensity,v.specularColor.value.copy(_.specularColor),_.specularColorMap&&(v.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,v.specularColorMapTransform)),_.specularIntensityMap&&(v.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,v.specularIntensityMapTransform))}function E(v,_){_.matcap&&(v.matcap.value=_.matcap)}function N(v,_){const P=e.get(_).light;v.referencePosition.value.setFromMatrixPosition(P.matrixWorld),v.nearDistance.value=P.shadow.camera.near,v.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function _1(s,e,t,r){let o={},c={};function u(P,F){const b=F.program;r.uniformBlockBinding(P,b,o[P.id])}function d(P,F){let b=o[P.id];b===void 0&&(E(P),b=m(P),o[P.id]=b,P.addEventListener("dispose",v));const U=F.program;r.updateUBOMapping(P,U);const L=e.render.frame;c[P.id]!==L&&(p(P),c[P.id]=L)}function m(P){const F=s.createBuffer(),b=P.__size,U=P.usage;return s.bindBuffer(s.UNIFORM_BUFFER,F),s.bufferData(s.UNIFORM_BUFFER,b,U),s.bindBuffer(s.UNIFORM_BUFFER,null),F}function p(P){const F=o[P.id],b=P.uniforms,U=P.__cache;s.bindBuffer(s.UNIFORM_BUFFER,F);for(let L=0,M=b.length;L<M;L++){const R=b[L];if(Array.isArray(R))for(let G=0,H=R.length;G<H;G++)x(R[G],L,G,U);else x(R,L,0,U)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function x(P,F,b,U){if(g(P,F,b,U)===!0){const L=P.__offset,M=P.value;if(Array.isArray(M)){let R=0;for(let G=0;G<M.length;G++){const H=M[G],X=N(H,!0);y(H,P.__data,R),R+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else y(M,P.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,L,P.__data)}}function y(P,F,b){typeof P=="number"||typeof P=="boolean"?F[b]=P:P.isMatrix3?(F[b]=P.elements[0],F[b+1]=P.elements[1],F[b+2]=P.elements[2],F[b+3]=0,F[b+4]=P.elements[3],F[b+5]=P.elements[4],F[b+6]=P.elements[5],F[b+7]=0,F[b+8]=P.elements[6],F[b+9]=P.elements[7],F[b+10]=P.elements[8],F[b+11]=0):ArrayBuffer.isView(P)?F.set(P.subarray(0,F.length-b),b):P.toArray(F,b)}function g(P,F,b,U){const L=P.value,M=F+"_"+b;if(Array.isArray(L)){U[M]===void 0&&(U[M]=[]);const R=U[M];let G=!1;for(let H=0;H<L.length;H++)S(L[H],R,H)===!0&&(G=!0);return G}return S(L,U,M)}function S(P,F,b){if(F[b]===void 0)return typeof P=="number"||typeof P=="boolean"?F[b]=P:ArrayBuffer.isView(P)?F[b]=P.slice():F[b]=P.clone(),!0;{const U=F[b];if(typeof P=="number"||typeof P=="boolean"){if(U!==P)return F[b]=P,!0}else{if(ArrayBuffer.isView(P))return!0;if(U.equals(P)===!1)return U.copy(P),!0}}return!1}function E(P){const F=P.uniforms;let b=0;const U=16;for(let M=0,R=F.length;M<R;M++){const G=Array.isArray(F[M])?F[M]:[F[M]];for(let H=0,X=G.length;H<X;H++){const Z=G[H],J=Array.isArray(Z.value)?Z.value:[Z.value],z=Array.isArray(F[M])||Array.isArray(Z.value);let k=b;for(let K=0,ee=J.length;K<ee;K++){const $=J[K],Q=N($,z),I=b%U,re=I%Q.boundary,Ne=I+re;b+=re,Ne!==0&&U-Ne<Q.storage&&(b+=U-Ne),K===0&&(k=b),b+=Q.storage}const ae=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new ae((b-k)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=k}}const L=b%U;return L>0&&(b+=U-L),P.__size=b,P.__cache={},this}function N(P,F){const b={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(b.boundary=4,b.storage=4):P.isVector2?(b.boundary=8,b.storage=8):P.isVector3||P.isColor?(b.boundary=16,b.storage=12):P.isVector4?(b.boundary=16,b.storage=16):P.isMatrix3?(b.boundary=16,b.storage=48):P.isMatrix4?(b.boundary=16,b.storage=64):P.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(P)?(b.boundary=16,b.storage=P.byteLength):ot("WebGLRenderer: Unsupported uniform value type.",P),F===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function v(P){const F=P.target;F.removeEventListener("dispose",v),s.deleteBuffer(o[F.id]),delete o[F.id],delete c[F.id]}function _(){for(const P in o)s.deleteBuffer(o[P]);o={},c={}}return{bind:u,update:d,dispose:_}}const v1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ui=null;function x1(){return Ui===null&&(Ui=new dx(v1,16,16,is,Hi),Ui.name="DFG_LUT",Ui.minFilter=Yn,Ui.magFilter=Yn,Ui.wrapS=ir,Ui.wrapT=ir,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}class y1{constructor(e={}){const{canvas:t=Ov(),context:r=null,depth:o=!0,stencil:c=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:y=!1,reversedDepthBuffer:g=!1,outputBufferType:S=ii}=e;this.isWebGLRenderer=!0;let E;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=r.getContextAttributes().alpha}else E=u;const N=S,v=new Set([hd,ud,cd]),_=new Set([ii,zi,Ya,Ks,od,ld]),P=new Uint32Array(4),F=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]};let U=null,L=null;const M=[],R=[];let G=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const H=this;let X=!1,Z=null,J=null,z=null,k=null;this._outputColorSpace=ni;let ae=0,K=0,ee=null,$=-1,Q=null;const I=new Kt,re=new Kt;let Ne=null;const oe=new xt(0);let ge=0,Me=t.width,Ue=t.height,_e=1,ze=null,yt=null;const je=new Kt(0,0,Me,Ue),Et=new Kt(0,0,Me,Ue);let Tt=!1;const ht=new $a,tn=new _d;let $t=!1,pn=!1;const Ft=new Wt,kn=new se,zt=new Kt,sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Tn=!1;function Dn(){return ee===null?_e:1}let Y=r;function Ln(A,V){return t.getContext(A,V)}let Lt,Dt,Le,Zt,Je,nt,D,w,ne,Se,me,Ce,Pe,de,fe,we,B,pe,he,Re,Te,be,Ke;try{const A={alpha:!0,depth:o,stencil:c,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:x,failIfMajorPerformanceCaveat:y};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${rd}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),Y===null){const V="webgl2";if(Y=Ln(V,A),Y===null)throw Ln(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ct()}catch(A){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),Ct("WebGLRenderer: "+A.message),A}function ct(){Lt=new EM(Y),Lt.init(),Te=new u1(Y,Lt),Dt=new dM(Y,Lt,e,Te),Le=new l1(Y,Lt),Dt.reversedDepthBuffer&&g&&Le.buffers.depth.setReversed(!0),J=Y.createFramebuffer(),z=Y.createFramebuffer(),k=Y.createFramebuffer(),Zt=new AM(Y),Je=new KE,nt=new c1(Y,Lt,Le,Je,Dt,Te,Zt),D=new MM(H),w=new bx(Y),be=new uM(Y,w),ne=new TM(Y,w,Zt,be),Se=new bM(Y,ne,w,be,Zt),pe=new CM(Y,Dt,nt),fe=new fM(Je),me=new YE(H,D,Lt,Dt,be,fe),Ce=new g1(H,Je),Pe=new ZE,de=new n1(Lt),B=new cM(H,D,Le,Se,E,m),we=new o1(H,Se,Dt),Ke=new _1(Y,Zt,Dt,Le),he=new hM(Y,Lt,Zt),Re=new wM(Y,Lt,Zt),Zt.programs=me.programs,H.capabilities=Dt,H.extensions=Lt,H.properties=Je,H.renderLists=Pe,H.shadowMap=we,H.state=Le,H.info=Zt}N!==ii&&(G=new PM(N,t.width,t.height,d,o,c));const ye=new p1(H,Y);this.xr=ye,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const A=Lt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Lt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(A){A!==void 0&&(_e=A,this.setSize(Me,Ue,!1))},this.getSize=function(A){return A.set(Me,Ue)},this.setSize=function(A,V,le=!0){if(ye.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=A,Ue=V,t.width=Math.floor(A*_e),t.height=Math.floor(V*_e),le===!0&&(t.style.width=A+"px",t.style.height=V+"px"),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(Me*_e,Ue*_e).floor()},this.setDrawingBufferSize=function(A,V,le){Me=A,Ue=V,_e=le,t.width=Math.floor(A*le),t.height=Math.floor(V*le),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(N===ii){Ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(I)},this.getViewport=function(A){return A.copy(je)},this.setViewport=function(A,V,le,te){A.isVector4?je.set(A.x,A.y,A.z,A.w):je.set(A,V,le,te),Le.viewport(I.copy(je).multiplyScalar(Dn()).round())},this.getScissor=function(A){return A.copy(Et)},this.setScissor=function(A,V,le,te){A.isVector4?Et.set(A.x,A.y,A.z,A.w):Et.set(A,V,le,te),Le.scissor(re.copy(Et).multiplyScalar(Dn()).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(A){Le.setScissorTest(Tt=A)},this.setOpaqueSort=function(A){ze=A},this.setTransparentSort=function(A){yt=A},this.getClearColor=function(A){return A.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,le=!0){let te=0;if(A){let j=!1;if(ee!==null){const Ie=ee.texture.format;j=v.has(Ie)}if(j){const Ie=ee.texture.type,He=_.has(Ie),De=B.getClearColor(),Fe=B.getClearAlpha(),Ve=De.r,it=De.g,ut=De.b;He?(P[0]=Ve,P[1]=it,P[2]=ut,P[3]=Fe,Y.clearBufferuiv(Y.COLOR,0,P)):(F[0]=Ve,F[1]=it,F[2]=ut,F[3]=Fe,Y.clearBufferiv(Y.COLOR,0,F))}else te|=Y.COLOR_BUFFER_BIT}V&&(te|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(te|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&Y.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),Z=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),B.dispose(),Pe.dispose(),de.dispose(),nt.dispose(),Je.dispose(),D.dispose(),Se.dispose(),ne.dispose(),be.dispose(),Ke.dispose(),me.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",to),ye.removeEventListener("sessionend",wi),Ai.stop()};function Qe(A){A.preventDefault(),sm("WebGLRenderer: Context Lost."),X=!0}function st(){sm("WebGLRenderer: Context Restored."),X=!1;const A=Zt.autoReset,V=we.enabled,le=we.autoUpdate,te=we.needsUpdate,j=we.type;ct(),Zt.autoReset=A,we.enabled=V,we.autoUpdate=le,we.needsUpdate=te,we.type=j}function Oe(A){Ct("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function _t(A){const V=A.target;V.removeEventListener("dispose",_t),Xt(V)}function Xt(A){$n(A),Je.remove(A)}function $n(A){const V=Je.get(A).programs;V!==void 0&&(V.forEach(function(le){me.releaseProgram(le)}),A.isShaderMaterial&&me.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,le,te,j,Ie){V===null&&(V=sn);const He=j.isMesh&&j.matrixWorld.determinantAffine()<0,De=na(A,V,le,te,j);Le.setMaterial(te,He);let Fe=le.index,Ve=1;if(te.wireframe===!0){if(Fe=ne.getWireframeAttribute(le),Fe===void 0)return;Ve=2}const it=le.drawRange,ut=le.attributes.position;let We=it.start*Ve,ft=(it.start+it.count)*Ve;Ie!==null&&(We=Math.max(We,Ie.start*Ve),ft=Math.min(ft,(Ie.start+Ie.count)*Ve)),Fe!==null?(We=Math.max(We,0),ft=Math.min(ft,Fe.count)):ut!=null&&(We=Math.max(We,0),ft=Math.min(ft,ut.count));const Gt=ft-We;if(Gt<0||Gt===1/0)return;be.setup(j,te,De,le,Fe);let Pt,bt=he;if(Fe!==null&&(Pt=w.get(Fe),bt=Re,bt.setIndex(Pt)),j.isMesh)te.wireframe===!0?(Le.setLineWidth(te.wireframeLinewidth*Dn()),bt.setMode(Y.LINES)):bt.setMode(Y.TRIANGLES);else if(j.isLine){let Qt=te.linewidth;Qt===void 0&&(Qt=1),Le.setLineWidth(Qt*Dn()),j.isLineSegments?bt.setMode(Y.LINES):j.isLineLoop?bt.setMode(Y.LINE_LOOP):bt.setMode(Y.LINE_STRIP)}else j.isPoints?bt.setMode(Y.POINTS):j.isSprite&&bt.setMode(Y.TRIANGLES);if(j.isBatchedMesh)if(Lt.get("WEBGL_multi_draw"))bt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Qt=j._multiDrawStarts,Xe=j._multiDrawCounts,an=j._multiDrawCount,$e=Fe?w.get(Fe).bytesPerElement:1,Ci=Je.get(te).currentProgram.getUniforms();for(let on=0;on<an;on++)Ci.setValue(Y,"_gl_DrawID",on),bt.render(Qt[on]/$e,Xe[on])}else if(j.isInstancedMesh)bt.renderInstances(We,Gt,j.count);else if(le.isInstancedBufferGeometry){const Qt=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Xe=Math.min(le.instanceCount,Qt);bt.renderInstances(We,Gt,Xe)}else bt.render(We,Gt)};function ss(A,V,le,te){Z!==null&&A.isNodeMaterial&&Z.setObject(te,A),$t===!0&&fe.setState(A,le,!1),A.transparent===!0&&A.side===qn&&A.forceSinglePass===!1?(A.side=Kn,A.needsUpdate=!0,kr(A,V,te),A.side=ns,A.needsUpdate=!0,kr(A,V,te),A.side=qn):kr(A,V,te)}this.compile=function(A,V,le=null){le===null&&(le=A),Z!==null&&Z.renderStart(A,V,le),L=de.get(le),L.init(V),R.push(L),le.traverseVisible(function(j){j.isLight&&j.layers.test(V.layers)&&(L.pushLight(j),j.castShadow&&L.pushShadow(j))}),A!==le&&A.traverseVisible(function(j){j.isLight&&j.layers.test(V.layers)&&(L.pushLight(j),j.castShadow&&L.pushShadow(j))}),L.setupLights(),Z!==null&&Z.updateLights(L.state.lightsArray),pn=this.localClippingEnabled,$t=fe.init(this.clippingPlanes,pn),$t===!0&&fe.setGlobalState(this.clippingPlanes,V),Z!==null&&we.render(L.state.shadowsArray,le,V);const te=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Ie=j.material;if(Ie)if(Array.isArray(Ie))for(let He=0;He<Ie.length;He++){const De=Ie[He];ss(De,le,V,j),te.add(De)}else ss(Ie,le,V,j),te.add(Ie)}),L=R.pop(),Z!==null&&Z.renderEnd(),te},this.compileAsync=function(A,V,le=null){const te=this.compile(A,V,le);return new Promise(j=>{function Ie(){if(te.forEach(function(He){const Fe=Je.get(He).currentProgram;(Fe===void 0||Fe.isReady())&&te.delete(He)}),te.size===0){j(A);return}setTimeout(Ie,10)}Lt.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let Js=null;function Ql(A){Js&&Js(A)}function to(){Ai.stop()}function wi(){Ai.start()}const Ai=new kg;Ai.setAnimationLoop(Ql),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(A){Js=A,ye.setAnimationLoop(A),A===null?Ai.stop():Ai.start()},ye.addEventListener("sessionstart",to),ye.addEventListener("sessionend",wi),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){Ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;Z!==null&&Z.renderStart(A,V);const le=ye.enabled===!0&&ye.isPresenting===!0,te=G!==null&&(ee===null||le)&&G.begin(H,ee);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(V),V=ye.getCamera()),A.isScene===!0&&A.onBeforeRender(H,A,V,ee),L=de.get(A,R.length),L.init(V),L.state.textureUnits=nt.getTextureUnits(),R.push(L),Ft.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?tn.setFromArrayCamera(V):ht.setFromProjectionMatrix(Ft,Ei,V.reversedDepth),pn=this.localClippingEnabled,$t=fe.init(this.clippingPlanes,pn),U=Pe.get(A,M.length),U.init(),M.push(U),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){const He=H.xr.getDepthSensingMesh();He!==null&&as(He,V,-1/0,H.sortObjects)}as(A,V,0,H.sortObjects),U.finish(),Z!==null&&Z.updateLights(L.state.lightsArray),H.sortObjects===!0&&U.sort(ze,yt),Tn=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Tn&&B.addToRenderList(U,A),this.info.autoReset===!0&&this.info.reset(),$t===!0&&fe.beginShadows();const j=L.state.shadowsArray;if(we.render(j,A,V),$t===!0&&fe.endShadows(),(te&&G.hasRenderPass())===!1){const He=U.opaque,De=U.transmissive;if(L.setupLights(),V.isArrayCamera){const Fe=V.cameras;if(De.length>0)for(let Ve=0,it=Fe.length;Ve<it;Ve++){const ut=Fe[Ve];js(He,De,A,ut)}Tn&&B.render(A);for(let Ve=0,it=Fe.length;Ve<it;Ve++){const ut=Fe[Ve];no(U,A,ut,ut.viewport)}}else De.length>0&&js(He,De,A,V),Tn&&B.render(A),no(U,A,V)}ee!==null&&K===0&&(nt.updateMultisampleRenderTarget(ee),nt.updateRenderTargetMipmap(ee)),te&&G.end(H),A.isScene===!0&&A.onAfterRender(H,A,V),be.resetDefaultState(),$=-1,Q=null,R.pop(),R.length>0?(L=R[R.length-1],nt.setTextureUnits(L.state.textureUnits),$t===!0&&fe.setGlobalState(H.clippingPlanes,L.state.camera)):L=null,M.pop(),M.length>0?U=M[M.length-1]:U=null,Z!==null&&Z.renderEnd()};function as(A,V,le,te){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)le=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)L.pushLight(A),A.castShadow&&L.pushShadow(A);else if(A.isSprite){const He=V.isArrayCamera?tn:ht;if(!A.frustumCulled||A.intersectsFrustum(He)){te&&zt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ft);const De=Se.update(A),Fe=A.material;Fe.visible&&U.push(A,De,Fe,le,zt.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){const He=V.isArrayCamera?tn:ht;if(!A.frustumCulled||A.intersectsFrustum(He)){const De=Se.update(A),Fe=A.material;if(te&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),zt.copy(A.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),zt.copy(De.boundingSphere.center)),zt.applyMatrix4(A.matrixWorld).applyMatrix4(Ft)),Array.isArray(Fe)){const Ve=De.groups;for(let it=0,ut=Ve.length;it<ut;it++){const We=Ve[it],ft=Fe[We.materialIndex];ft&&ft.visible&&U.push(A,De,ft,le,zt.z,We,V)}}else Fe.visible&&U.push(A,De,Fe,le,zt.z,null,V)}}}const Ie=A.children;for(let He=0,De=Ie.length;He<De;He++)as(Ie[He],V,le,te)}function no(A,V,le,te){const{opaque:j,transmissive:Ie,transparent:He}=A;L.setupLightsView(le),$t===!0&&fe.setGlobalState(H.clippingPlanes,le),te&&Le.viewport(I.copy(te)),j.length>0&&Or(j,V,le),Ie.length>0&&Or(Ie,V,le),He.length>0&&Or(He,V,le),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function js(A,V,le,te){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[te.id]===void 0){const We=Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[te.id]=new Bi(1,1,{generateMipmaps:!0,type:We?Hi:ii,minFilter:Nr,samples:Math.max(4,Dt.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}const Ie=L.state.transmissionRenderTarget[te.id],He=te.viewport||I;Ie.setSize(He.z*H.transmissionResolutionScale,He.w*H.transmissionResolutionScale);const De=H.getRenderTarget(),Fe=H.getActiveCubeFace(),Ve=H.getActiveMipmapLevel();H.setRenderTarget(Ie),H.getClearColor(oe),ge=H.getClearAlpha(),ge<1&&H.setClearColor(16777215,.5),H.clear(),Tn&&B.render(le);const it=H.toneMapping;H.toneMapping=rr;const ut=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),L.setupLightsView(te),$t===!0&&fe.setGlobalState(H.clippingPlanes,te),Or(A,le,te),nt.updateMultisampleRenderTarget(Ie),nt.updateRenderTargetMipmap(Ie),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let ft=0,Gt=V.length;ft<Gt;ft++){const Pt=V[ft],{object:bt,geometry:Qt,material:Xe,group:an}=Pt;if(Xe.side===qn&&bt.layers.test(te.layers)){const $e=Xe.side;Xe.side=Kn,Xe.needsUpdate=!0,ea(bt,le,te,Qt,Xe,an),Xe.side=$e,Xe.needsUpdate=!0,We=!0}}We===!0&&(nt.updateMultisampleRenderTarget(Ie),nt.updateRenderTargetMipmap(Ie))}H.setRenderTarget(De,Fe,Ve),H.setClearColor(oe,ge),ut!==void 0&&(te.viewport=ut),H.toneMapping=it}function Or(A,V,le){const te=V.isScene===!0?V.overrideMaterial:null;for(let j=0,Ie=A.length;j<Ie;j++){const He=A[j],{object:De,geometry:Fe,group:Ve}=He;let it=He.material;it.allowOverride===!0&&te!==null&&(it=te),De.layers.test(le.layers)&&ea(De,V,le,Fe,it,Ve)}}function ea(A,V,le,te,j,Ie){Z!==null&&j.isNodeMaterial&&Z.setObject(A,j),A.onBeforeRender(H,V,le,te,j,Ie),A.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(H,V,le,te,A,Ie),j.transparent===!0&&j.side===qn&&j.forceSinglePass===!1?(j.side=Kn,j.needsUpdate=!0,H.renderBufferDirect(le,V,te,j,A,Ie),j.side=ns,j.needsUpdate=!0,H.renderBufferDirect(le,V,te,j,A,Ie),j.side=qn):H.renderBufferDirect(le,V,te,j,A,Ie),A.onAfterRender(H,V,le,te,j,Ie)}function ta(A){let V=0;for(const le of A)le.texture!==null&&V++;return V}function kr(A,V,le){V.isScene!==!0&&(V=sn);const te=Je.get(A),j=L.state.lights,Ie=L.state.shadowsArray,He=j.state.version,De=me.getParameters(A,j.state,Ie,V,le,L.state.lightProbeGridArray),Fe=me.getProgramCacheKey(De);let Ve=te.programs;te.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,te.fog=V.fog;const it=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;te.envMap=D.get(A.envMap||te.environment,it),te.envMapRotation=te.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,Ve===void 0&&(A.addEventListener("dispose",_t),Ve=new Map,te.programs=Ve,te.programVariants=new Map);let ut=Ve.get(Fe);if(ut!==void 0){if(te.currentProgram===ut&&te.lightsStateVersion===He)return io(A,De),ut}else De.uniforms=me.getUniforms(A),Z!==null&&A.isNodeMaterial&&Z.build(A,le,De),A.onBeforeCompile(De,H),ut=me.acquireProgram(De,Fe),Ve.set(Fe,ut),te.uniforms=De.uniforms;const We=te.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(We.clippingPlanes=fe.uniform),io(A,De),te.needsLights=os(A),te.lightsStateVersion=He,te.needsLights&&(We.ambientLightColor.value=j.state.ambient,We.lightProbe.value=j.state.probe,We.sunLights.value=j.state.sun,We.sunLightShadows.value=j.state.sunShadow,We.directionalLights.value=j.state.directional,We.directionalLightShadows.value=j.state.directionalShadow,We.spotLights.value=j.state.spot,We.spotLightShadows.value=j.state.spotShadow,We.rectAreaLights.value=j.state.rectArea,We.ltc_1.value=j.state.rectAreaLTC1,We.ltc_2.value=j.state.rectAreaLTC2,We.pointLights.value=j.state.point,We.pointLightShadows.value=j.state.pointShadow,We.hemisphereLights.value=j.state.hemi,We.sunShadowMatrix.value=j.state.sunShadowMatrix,We.sunShadowCascade.value=j.state.sunShadowCascade,We.directionalShadowMatrix.value=j.state.directionalShadowMatrix,We.spotLightMatrix.value=j.state.spotLightMatrix,We.spotLightMap.value=j.state.spotLightMap,We.pointShadowMatrix.value=j.state.pointShadowMatrix),te.numLightProbeGrids=ta(L.state.lightProbeGridArray),te.currentProgram=ut,te.uniformsList=null,ut}function Jl(A,V,le,te,j){const Ie=Je.get(A),He=Ie.currentProgram.id+","+te+","+j;let De=Ie.programVariants.get(He);return De===void 0?(De=kr(A,V,le),Ie.programVariants.set(He,De)):(Ie.currentProgram=De,Ie.uniformsList=null,Ie.outputColorSpace=te,Ie.toneMapping=j),De}function Ht(A){if(A.uniformsList===null){const V=A.currentProgram.getUniforms();A.uniformsList=Bl.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function io(A,V){const le=Je.get(A);le.outputColorSpace=V.outputColorSpace,le.batching=V.batching,le.batchingColor=V.batchingColor,le.instancing=V.instancing,le.instancingColor=V.instancingColor,le.instancingMorph=V.instancingMorph,le.skinning=V.skinning,le.morphTargets=V.morphTargets,le.morphNormals=V.morphNormals,le.morphColors=V.morphColors,le.morphTargetsCount=V.morphTargetsCount,le.numClippingPlanes=V.numClippingPlanes,le.numIntersection=V.numClipIntersection,le.vertexAlphas=V.vertexAlphas,le.vertexTangents=V.vertexTangents,le.toneMapping=V.toneMapping}function na(A,V,le,te,j){V.isScene!==!0&&(V=sn),nt.resetTextureUnits();const Ie=V.fog,He=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?V.environment:null,De=ee===null?H.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:vt.workingColorSpace,Fe=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,Ve=D.get(te.envMap||He,Fe),it=te.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,ut=!!le.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),We=!!le.morphAttributes.position,ft=!!le.morphAttributes.normal,Gt=!!le.morphAttributes.color;let Pt=rr;te.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Pt=H.toneMapping);const bt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Qt=bt!==void 0?bt.length:0,Xe=Je.get(te),an=L.state.lights;if($t===!0&&(pn===!0||A!==Q)){const wt=A===Q&&te.id===$;fe.setState(te,A,wt)}let $e=!1,Ci=!1;te.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==an.state.version||j.isBatchedMesh&&Xe.batching===!1||!j.isBatchedMesh&&Xe.batching===!0||j.isBatchedMesh&&Xe.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Xe.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Xe.instancing===!1||!j.isInstancedMesh&&Xe.instancing===!0||j.isSkinnedMesh&&Xe.skinning===!1||!j.isSkinnedMesh&&Xe.skinning===!0||j.isInstancedMesh&&Xe.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Xe.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Xe.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Xe.instancingMorph===!1&&j.morphTexture!==null||Xe.envMap!==Ve||te.fog===!0&&Xe.fog!==Ie||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==fe.numPlanes||Xe.numIntersection!==fe.numIntersection)||Xe.vertexAlphas!==it||Xe.vertexTangents!==ut||Xe.morphTargets!==We||Xe.morphNormals!==ft||Xe.morphColors!==Gt||Xe.morphTargetsCount!==Qt||Xe.numLightProbeGrids!==ta(L.state.lightProbeGridArray)?$e=!0:(Xe.outputColorSpace!==De||Xe.toneMapping!==Pt)&&(Ci=!0):($e=!0,Xe.__version=te.version);let on=Xe.currentProgram;($e===!0||Ci===!0)&&(on=Ci===!0?Jl(te,V,j,De,Pt):kr(te,V,j),Z&&te.isNodeMaterial&&Z.onUpdateProgram(te,on,Xe));let or=!1,hi=!1,bi=!1;const gt=on.getUniforms(),jt=Xe.uniforms;if(Le.useProgram(on.program)&&(or=!0,hi=!0,bi=!0),te.id!==$&&($=te.id,hi=!0),or||Q!==A){Le.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),gt.setValue(Y,"projectionMatrix",A.projectionMatrix),gt.setValue(Y,"viewMatrix",A.matrixWorldInverse);const It=gt.map.cameraPosition;It!==void 0&&It.setValue(Y,kn.setFromMatrixPosition(A.matrixWorld)),Dt.logarithmicDepthBuffer&&gt.setValue(Y,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&gt.setValue(Y,"isOrthographic",A.isOrthographicCamera===!0),Q!==A&&(Q=A,hi=!0,bi=!0)}if(Xe.needsLights&&(an.state.sunShadowMap.length>0&&gt.setValue(Y,"sunShadowMap",an.state.sunShadowMap,nt),an.state.directionalShadowMap.length>0&&gt.setValue(Y,"directionalShadowMap",an.state.directionalShadowMap,nt),an.state.spotShadowMap.length>0&&gt.setValue(Y,"spotShadowMap",an.state.spotShadowMap,nt),an.state.pointShadowMap.length>0&&gt.setValue(Y,"pointShadowMap",an.state.pointShadowMap,nt)),j.isSkinnedMesh){gt.setOptional(Y,j,"bindMatrix"),gt.setOptional(Y,j,"bindMatrixInverse");const wt=j.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),gt.setValue(Y,"boneTexture",wt.boneTexture,nt))}j.isBatchedMesh&&(gt.setOptional(Y,j,"batchingTexture"),gt.setValue(Y,"batchingTexture",j._matricesTexture,nt),gt.setOptional(Y,j,"batchingIdTexture"),gt.setValue(Y,"batchingIdTexture",j._indirectTexture,nt),gt.setOptional(Y,j,"batchingColorTexture"),j._colorsTexture!==null&&gt.setValue(Y,"batchingColorTexture",j._colorsTexture,nt));const wn=le.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&pe.update(j,le,on),(hi||Xe.receiveShadow!==j.receiveShadow)&&(Xe.receiveShadow=j.receiveShadow,gt.setValue(Y,"receiveShadow",j.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&V.environment!==null&&(jt.envMapIntensity.value=V.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=x1()),hi){if(gt.setValue(Y,"toneMappingExposure",H.toneMappingExposure),Xe.needsLights&&ro(jt,bi),Ie&&te.fog===!0&&Ce.refreshFogUniforms(jt,Ie),Ce.refreshMaterialUniforms(jt,te,_e,Ue,L.state.transmissionRenderTarget[A.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){const wt=b;let It=0;for(const mn of L.state.lightProbeGridArray)mn.texture!==null&&(wt.textures[It]=mn.texture,wt.min[It]=mn.boundingBox.min,wt.max[It]=mn.boundingBox.max,wt.resolution[It]=mn.resolution,It++);for(const mn in wt)wt[mn].length=It;jt.probesSH.value=wt.textures,jt.probesMin.value=wt.min,jt.probesMax.value=wt.max,jt.probesResolution.value=wt.resolution}Bl.upload(Y,Ht(Xe),jt,nt)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Bl.upload(Y,Ht(Xe),jt,nt),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&gt.setValue(Y,"center",j.center),gt.setValue(Y,"modelViewMatrix",j.modelViewMatrix),gt.setValue(Y,"normalMatrix",j.normalMatrix),gt.setValue(Y,"modelMatrix",j.matrixWorld),te.uniformsGroups!==void 0){const wt=te.uniformsGroups;for(let It=0,mn=wt.length;It<mn;It++){const lr=wt[It];Ke.update(lr,on),Ke.bind(lr,on)}}return on}function ro(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.sunLights.needsUpdate=V,A.sunLightShadows.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function os(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(A,V,le){const te=Je.get(A);te.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),Je.get(A.texture).__webglTexture=V,Je.get(A.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:le,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){const le=Je.get(A);le.__webglFramebuffer=V,le.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,le=0){ee=A,ae=V,K=le;let te=null,j=!1,Ie=!1;if(A){const De=Je.get(A);if(De.__useDefaultFramebuffer!==void 0){Le.bindFramebuffer(Y.FRAMEBUFFER,De.__webglFramebuffer),I.copy(A.viewport),re.copy(A.scissor),Ne=A.scissorTest,Le.viewport(I),Le.scissor(re),Le.setScissorTest(Ne),$=-1;return}else if(De.__webglFramebuffer===void 0)nt.setupRenderTarget(A);else if(De.__hasExternalTextures)nt.rebindTextures(A,Je.get(A.texture).__webglTexture,Je.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const it=A.depthTexture;if(De.__boundDepthTexture!==it){if(it!==null&&Je.has(it)&&(A.width!==it.image.width||A.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(A)}}const Fe=A.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ie=!0);const Ve=Je.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ve[V])?te=Ve[V][le]:te=Ve[V],j=!0):A.samples>0&&nt.useMultisampledRTT(A)===!1?te=Je.get(A).__webglMultisampledFramebuffer:Array.isArray(Ve)?te=Ve[le]:te=Ve,I.copy(A.viewport),re.copy(A.scissor),Ne=A.scissorTest}else I.copy(je).multiplyScalar(_e).floor(),re.copy(Et).multiplyScalar(_e).floor(),Ne=Tt;if(le!==0&&(te=J),Le.bindFramebuffer(Y.FRAMEBUFFER,te)&&Le.drawBuffers(A,te),Le.viewport(I),Le.scissor(re),Le.setScissorTest(Ne),j){const De=Je.get(A.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+V,De.__webglTexture,le)}else if(Ie){const De=V;for(let Fe=0;Fe<A.textures.length;Fe++){const Ve=Je.get(A.textures[Fe]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Fe,Ve.__webglTexture,le,De)}}else if(A!==null&&le!==0){const De=Je.get(A.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,De.__webglTexture,le)}$=-1};function so(A){const V=Je.get(A);return(V.__readFormat!==A.format||V.__readType!==A.type)&&(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=Dt.textureFormatReadable(A.format),V.__typeReadable=Dt.textureTypeReadable(A.type)),V}this.readRenderTargetPixels=function(A,V,le,te,j,Ie,He,De=0){if(!(A&&A.isWebGLRenderTarget)){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Je.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(Fe=Fe[He],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){Le.bindFramebuffer(Y.FRAMEBUFFER,Fe);try{const Ve=A.textures[De],it=Ve.format,ut=Ve.type;A.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+De);const We=so(Ve);if(We.__formatReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-te&&le>=0&&le<=A.height-j&&Y.readPixels(V,le,te,j,Te.convert(it),Te.convert(ut),Ie)}finally{const Ve=ee!==null?Je.get(ee).__webglFramebuffer:null;Le.bindFramebuffer(Y.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(A,V,le,te,j,Ie,He,De=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Je.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(Fe=Fe[He],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(V>=0&&V<=A.width-te&&le>=0&&le<=A.height-j){Le.bindFramebuffer(Y.FRAMEBUFFER,Fe);const Ve=A.textures[De],it=Ve.format,ut=Ve.type;A.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+De);const We=so(Ve);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ft=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,ft),Y.bufferData(Y.PIXEL_PACK_BUFFER,Ie.byteLength,Y.STREAM_READ),Y.readPixels(V,le,te,j,Te.convert(it),Te.convert(ut),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);const Gt=ee!==null?Je.get(ee).__webglFramebuffer:null;Le.bindFramebuffer(Y.FRAMEBUFFER,Gt);const Pt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await kv(Y,Pt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,ft),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Ie),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(ft),Y.deleteSync(Pt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,le=0){const te=Math.pow(2,-le),j=Math.floor(A.image.width*te),Ie=Math.floor(A.image.height*te),He=V!==null?V.x:0,De=V!==null?V.y:0;nt.setTexture2D(A,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,le,0,0,He,De,j,Ie),Le.unbindTexture()},this.copyTextureToTexture=function(A,V,le=null,te=null,j=0,Ie=0){let He,De,Fe,Ve,it,ut,We,ft,Gt;const Pt=A.isCompressedTexture?A.mipmaps[Ie]:A.image;if(le!==null)He=le.max.x-le.min.x,De=le.max.y-le.min.y,Fe=le.isBox3?le.max.z-le.min.z:1,Ve=le.min.x,it=le.min.y,ut=le.isBox3?le.min.z:0;else{const gt=Math.pow(2,-j);He=Math.floor(Pt.width*gt),De=Math.floor(Pt.height*gt),A.isDataArrayTexture?Fe=Pt.depth:A.isData3DTexture?Fe=Math.floor(Pt.depth*gt):Fe=1,Ve=0,it=0,ut=0}te!==null?(We=te.x,ft=te.y,Gt=te.z):(We=0,ft=0,Gt=0);const bt=Te.convert(V.format),Qt=Te.convert(V.type);let Xe;V.isData3DTexture?(nt.setTexture3D(V,0),Xe=Y.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(nt.setTexture2DArray(V,0),Xe=Y.TEXTURE_2D_ARRAY):(nt.setTexture2D(V,0),Xe=Y.TEXTURE_2D),Le.activeTexture(Y.TEXTURE0),Le.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,V.flipY),Le.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Le.pixelStorei(Y.UNPACK_ALIGNMENT,V.unpackAlignment);const an=Le.getParameter(Y.UNPACK_ROW_LENGTH),$e=Le.getParameter(Y.UNPACK_IMAGE_HEIGHT),Ci=Le.getParameter(Y.UNPACK_SKIP_PIXELS),on=Le.getParameter(Y.UNPACK_SKIP_ROWS),or=Le.getParameter(Y.UNPACK_SKIP_IMAGES);Le.pixelStorei(Y.UNPACK_ROW_LENGTH,Pt.width),Le.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Pt.height),Le.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ve),Le.pixelStorei(Y.UNPACK_SKIP_ROWS,it),Le.pixelStorei(Y.UNPACK_SKIP_IMAGES,ut);const hi=A.isDataArrayTexture||A.isData3DTexture,bi=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){const gt=Je.get(A),jt=Je.get(V),wn=Je.get(gt.__renderTarget),wt=Je.get(jt.__renderTarget);Le.bindFramebuffer(Y.READ_FRAMEBUFFER,wn.__webglFramebuffer),Le.bindFramebuffer(Y.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let It=0;It<Fe;It++)hi&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Je.get(A).__webglTexture,j,ut+It),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Je.get(V).__webglTexture,Ie,Gt+It)),Y.blitFramebuffer(Ve,it,Ve+He,it+De,We,ft,We+He,ft+De,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Le.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Le.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||Je.has(A)){const gt=Je.get(A),jt=Je.get(V);Le.bindFramebuffer(Y.READ_FRAMEBUFFER,z),Le.bindFramebuffer(Y.DRAW_FRAMEBUFFER,k);for(let wn=0;wn<Fe;wn++)hi?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,gt.__webglTexture,j,ut+wn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,gt.__webglTexture,j),bi?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,jt.__webglTexture,Ie,Gt+wn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,jt.__webglTexture,Ie),j!==0?Y.blitFramebuffer(Ve,it,Ve+He,it+De,We,ft,We+He,ft+De,Y.COLOR_BUFFER_BIT,Y.NEAREST):bi?Y.copyTexSubImage3D(Xe,Ie,We,ft,Gt+wn,Ve,it,He,De):Y.copyTexSubImage2D(Xe,Ie,We,ft,Ve,it,He,De);Le.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Le.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else bi?A.isDataTexture||A.isData3DTexture?Y.texSubImage3D(Xe,Ie,We,ft,Gt,He,De,Fe,bt,Qt,Pt.data):V.isCompressedArrayTexture?Y.compressedTexSubImage3D(Xe,Ie,We,ft,Gt,He,De,Fe,bt,Pt.data):Y.texSubImage3D(Xe,Ie,We,ft,Gt,He,De,Fe,bt,Qt,Pt):A.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Ie,We,ft,He,De,bt,Qt,Pt.data):A.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Ie,We,ft,Pt.width,Pt.height,bt,Pt.data):Y.texSubImage2D(Y.TEXTURE_2D,Ie,We,ft,He,De,bt,Qt,Pt);Le.pixelStorei(Y.UNPACK_ROW_LENGTH,an),Le.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,$e),Le.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ci),Le.pixelStorei(Y.UNPACK_SKIP_ROWS,on),Le.pixelStorei(Y.UNPACK_SKIP_IMAGES,or),Ie===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&Y.generateMipmap(Xe),Le.unbindTexture()},this.initRenderTarget=function(A){Je.get(A).__webglFramebuffer===void 0&&nt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?nt.setTextureCube(A,0):A.isData3DTexture?nt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?nt.setTexture2DArray(A,0):nt.setTexture2D(A,0),Le.unbindTexture()},this.resetState=function(){ae=0,K=0,ee=null,Le.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}}const Qm={type:"change"},Md={type:"start"},$g={type:"end"},Pl=new gd,Jm=new tr,S1=Math.cos(70*Wv.DEG2RAD),un=new se,Xn=2*Math.PI,Rt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ch=1e-6;class M1 extends Ax{constructor(e,t=null){super(e,t),this.state=Rt.NONE,this.target=new se,this.cursor=new se,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ws.ROTATE,MIDDLE:Ws.DOLLY,RIGHT:Ws.PAN},this.touches={ONE:Vs.ROTATE,TWO:Vs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new se,this._lastQuaternion=new Ir,this._lastTargetPosition=new se,this._quat=new Ir().setFromUnitVectors(e.up,new se(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new bm,this._sphericalDelta=new bm,this._scale=1,this._panOffset=new se,this._rotateStart=new rt,this._rotateEnd=new rt,this._rotateDelta=new rt,this._panStart=new rt,this._panEnd=new rt,this._panDelta=new rt,this._dollyStart=new rt,this._dollyEnd=new rt,this._dollyDelta=new rt,this._dollyDirection=new se,this._mouse=new rt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=T1.bind(this),this._onPointerDown=E1.bind(this),this._onPointerUp=w1.bind(this),this._onContextMenu=D1.bind(this),this._onMouseWheel=b1.bind(this),this._onKeyDown=R1.bind(this),this._onTouchStart=P1.bind(this),this._onTouchMove=N1.bind(this),this._onMouseDown=A1.bind(this),this._onMouseMove=C1.bind(this),this._interceptControlDown=L1.bind(this),this._interceptControlUp=I1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Rt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Qm),this.update(),this.state=Rt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;un.copy(t).sub(this.target),un.applyQuaternion(this._quat),this._spherical.setFromVector3(un),this.autoRotate&&this.state===Rt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(r)&&isFinite(o)&&(r<-Math.PI?r+=Xn:r>Math.PI&&(r-=Xn),o<-Math.PI?o+=Xn:o>Math.PI&&(o-=Xn),r<=o?this._spherical.theta=Math.max(r,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+o)/2?Math.max(r,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let c=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),c=u!=this._spherical.radius}if(un.setFromSpherical(this._spherical),un.applyQuaternion(this._quatInverse),t.copy(this.target).add(un),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const d=un.length();u=this._clampDistance(d*this._scale);const m=d-u;this.object.position.addScaledVector(this._dollyDirection,m),this.object.updateMatrixWorld(),c=!!m}else if(this.object.isOrthographicCamera){const d=new se(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const m=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),c=m!==this.object.zoom;const p=new se(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),u=un.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(Pl.origin.copy(this.object.position),Pl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Pl.direction))<S1?this.object.lookAt(this.target):(Jm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Pl.intersectPlane(Jm,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),c=!0)}return this._scale=1,this._performCursorZoom=!1,c||this._lastPosition.distanceToSquared(this.object.position)>ch||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ch||this._lastTargetPosition.distanceToSquared(this.target)>ch?(this.dispatchEvent(Qm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Xn/60*this.autoRotateSpeed*e:Xn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){un.setFromMatrixColumn(t,0),un.multiplyScalar(-e),this._panOffset.add(un)}_panUp(e,t){this.screenSpacePanning===!0?un.setFromMatrixColumn(t,1):(un.setFromMatrixColumn(t,0),un.crossVectors(this.object.up,un)),un.multiplyScalar(e),this._panOffset.add(un)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;un.copy(o).sub(this.target);let c=un.length();c*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*c/r.clientHeight,this.object.matrix),this._panUp(2*t*c/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),o=e-r.left,c=t-r.top,u=r.width,d=r.height;this._mouse.x=o/u*2-1,this._mouse.y=-(c/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Xn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Xn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(r,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(r,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,c=Math.sqrt(r*r+o*o);this._dollyStart.set(0,c)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),o=.5*(e.pageX+r.x),c=.5*(e.pageY+r.y);this._rotateEnd.set(o,c)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Xn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Xn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(r,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,c=Math.sqrt(r*r+o*o);this._dollyEnd.set(0,c),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(e.pageX+t.x)*.5,d=(e.pageY+t.y)*.5;this._updateZoomParameters(u,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new rt,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function E1(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function T1(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function w1(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent($g),this.state=Rt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function A1(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ws.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Rt.DOLLY;break;case Ws.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Rt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Rt.ROTATE}break;case Ws.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Rt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Rt.PAN}break;default:this.state=Rt.NONE}this.state!==Rt.NONE&&this.dispatchEvent(Md)}function C1(s){switch(this.state){case Rt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Rt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Rt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function b1(s){this.enabled===!1||this.enableZoom===!1||this.state!==Rt.NONE||(s.preventDefault(),this.dispatchEvent(Md),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent($g))}function R1(s){this.enabled!==!1&&this._handleKeyDown(s)}function P1(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Vs.ROTATE:if(this.enableRotate===!1){this.state=Rt.NONE;break}this._handleTouchStartRotate(s),this.state=Rt.TOUCH_ROTATE;break;case Vs.PAN:if(this.enablePan===!1){this.state=Rt.NONE;break}this._handleTouchStartPan(s),this.state=Rt.TOUCH_PAN;break;default:this.state=Rt.NONE}break;case 2:switch(this.touches.TWO){case Vs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Rt.TOUCH_DOLLY_PAN;break;case Vs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Rt.TOUCH_DOLLY_ROTATE;break;default:this.state=Rt.NONE}break;default:this.state=Rt.NONE}this.state!==Rt.NONE&&this.dispatchEvent(Md)}function N1(s){switch(this._trackPointer(s),this.state){case Rt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Rt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Rt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Rt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Rt.NONE}}function D1(s){this.enabled!==!1&&s.preventDefault()}function L1(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function I1(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Nl(s,e=32){const t=[],r=[];s.forEach(({y:c,width:u,depth:d},m)=>{for(let p=0;p<e;p+=1){const x=p/e*Math.PI*2;if(t.push(Math.cos(x)*u,c,Math.sin(x)*d),m<s.length-1){const y=m*e+p,g=m*e+(p+1)%e,S=y+e,E=g+e;r.push(y,S,g,g,S,E)}}});const o=new Ti;return o.setAttribute("position",new hn(t,3)),o.setIndex(r),o.computeVertexNormals(),o}function U1(s){const e=new Ba,t=new Li({color:"#c98c67",roughness:.62,metalness:0}),r=new Li({color:"#d99d76",roughness:.58}),o=new Li({color:"#2d211b",roughness:.8}),c=new Li({color:"#f5f6f7",roughness:.78}),u=s==="tank-shorts"?new Li({color:"#283747",roughness:.82}):s==="sport-joggers"?new Li({color:"#4d806a",roughness:.8}):c,d=s==="sport-joggers"?new Li({color:"#33443d",roughness:.82}):c,m=new Li({color:"#f5eee4",roughness:.4}),p=new Li({color:"#30231d",roughness:.35}),x=new Li({color:"#343a40",roughness:.8});function y(b,U,L,M){const R=U.clone(),G=new ar(b,R);return G.position.set(...L),G.castShadow=!0,G.receiveShadow=!0,M&&(G.userData.muscleGroup=M,G.userData.baseColor=R.color.clone(),G.userData.baseEmissive=R.emissive.clone()),e.add(G),G}function g(b,U,L,M){const R=y(new yd(1,28,20),b,U,M);return R.scale.set(...L),R}function S(b,U,L,M,R,G){const H=new se(...U),X=new se(...L),Z=new se().subVectors(X,H),J=new xd(R,M,Z.length(),20,1),z=y(J,b,H.clone().add(X).multiplyScalar(.5).toArray(),G);return z.quaternion.setFromUnitVectors(new se(0,1,0),Z.normalize()),z}const E=y(Nl([{y:3.42,width:.48,depth:.31},{y:3.78,width:.54,depth:.34},{y:4.12,width:.61,depth:.36},{y:4.46,width:.73,depth:.37},{y:4.82,width:.82,depth:.37},{y:5.12,width:.86,depth:.34},{y:5.32,width:.68,depth:.29}]),t,[0,0,0]);E.userData.muscleGroup="chest",E.userData.baseColor=E.material.color.clone(),E.userData.baseEmissive=E.material.emissive.clone(),S(r,[0,5.28,0],[0,5.82,0],.24,.2),g(r,[0,6.28,0],[.39,.5,.34]),g(t,[0,6.07,.045],[.33,.3,.32]),g(o,[0,6.61,-.015],[.41,.23,.35]),g(o,[-.31,6.43,-.01],[.1,.23,.32]),g(o,[.31,6.43,-.01],[.1,.23,.32]);for(const b of[-1,1])g(t,[b*.39,6.29,0],[.09,.15,.1]),g(m,[b*.145,6.34,.306],[.073,.044,.028]),g(p,[b*.145,6.34,.333],[.025,.034,.015]),g(r,[b*.79,5.08,0],[.38,.37,.35],"shoulders"),g(r,[b*1.02,4.58,.015],[.28,.46,.29],"arms"),S(t,[b*.84,5.08,0],[b*1.06,4.43,0],.3,.23,"arms"),g(t,[b*1.06,4.4,0],[.24,.24,.24],"arms"),S(t,[b*1.06,4.38,0],[b*1.02,3.48,.04],.22,.14,"arms"),g(r,[b*1.02,3.42,.05],[.15,.2,.14],"arms"),g(t,[b*1.01,3.18,.06],[.16,.23,.12],"arms"),g(r,[b*.29,2.45,0],[.34,.88,.32],"legs"),g(t,[b*.29,1.62,.015],[.23,.26,.24],"legs"),S(t,[b*.29,1.57,0],[b*.32,.42,.01],.21,.13,"legs"),g(r,[b*.32,.9,0],[.2,.47,.23],"legs"),g(x,[b*.32,.2,.14],[.2,.13,.38],"legs"),g(c,[b*.32,.1,.16],[.205,.055,.38],"legs");const N=u,v=y(Nl([{y:4.22,width:.64,depth:.375},{y:4.48,width:.75,depth:.39},{y:4.84,width:.84,depth:.39},{y:5.12,width:.88,depth:.36},{y:5.33,width:.69,depth:.31}]),N,[0,0,0],"chest");v.material.side=qn;const _=y(Nl([{y:3.76,width:.54,depth:.35},{y:4.02,width:.58,depth:.36},{y:4.24,width:.64,depth:.375}]),u,[0,0,0],"core");if(_.material.side=qn,s!=="tank-shorts")for(const b of[-1,1]){const U=S(u,[b*.8,5.02,0],[b*.94,4.68,0],.34,.29,"shoulders");U.material.side=qn}else for(const b of[-1,1])S(u,[b*.28,5.35,0],[b*.38,4.98,.02],.12,.12,"chest");const P=y(Nl([{y:2.55,width:.55,depth:.34},{y:2.84,width:.57,depth:.36},{y:3.15,width:.56,depth:.36},{y:3.43,width:.51,depth:.32}]),d,[0,0,0],"legs");P.material.side=qn;for(const b of[-1,1]){const U=S(d,[b*.29,3.1,0],[b*.3,2.57,0],.33,.3,"legs");U.material.side=qn}g(r,[0,6.22,.325],[.06,.1,.075]);const F=new ar(new vd(1.05,48),new Pg({color:"#101112",transparent:!0,opacity:.42}));return F.rotation.x=-Math.PI/2,F.position.set(0,.035,0),e.add(F),e}function jm({selected:s,onSelect:e,outfit:t,selectable:r=!0}){const o=St.useRef(null),c=St.useRef(null),u=St.useRef(null),d=St.useRef(e),[m,p]=St.useState("");d.current=e,St.useEffect(()=>{const y=o.current;if(!y)return;let g;try{g=new y1({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch(J){console.error("Unable to initialize the 3D workout model.",J),p("Mô hình 3D không thể khởi tạo trên trình duyệt này.");return}p(""),g.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),g.setClearColor(0,0),g.outputColorSpace=ni,g.toneMapping=sd,g.toneMappingExposure=1.18,g.domElement.className="human-3d-canvas",g.domElement.setAttribute("aria-label","Mô hình 3D chàng trai tập luyện. Kéo để xoay."),y.appendChild(g.domElement);const S=new rx,E=new Si(32,1,.1,50);E.position.set(4.5,4.5,10.5);const N=new Sx(16771797,3682618,2.1);S.add(N);const v=new ah(16770762,3.4);v.position.set(-4,8,7),S.add(v);const _=new ah(13163775,1.4);_.position.set(5,4,4),S.add(_);const P=new ah(16761975,2.2);P.position.set(1,6,-5),S.add(P);const F=U1(t);S.add(F),c.current=F;const b=new M1(E,g.domElement);b.target.set(0,3.35,0),b.enableDamping=!0,b.dampingFactor=.075,b.enablePan=!1,b.minDistance=7.5,b.maxDistance=15,b.minPolarAngle=.55,b.maxPolarAngle=Math.PI-.55,b.rotateSpeed=.72,u.current=b;const U=new ResizeObserver(()=>{const J=Math.max(y.clientWidth,1),z=Math.max(y.clientHeight,1);E.aspect=J/z,E.updateProjectionMatrix(),g.setSize(J,z,!1)});U.observe(y);let L=0;const M=()=>{b.update(),g.render(S,E),L=window.requestAnimationFrame(M)};M();const R=new wx,G=new rt;let H=null;function X(J){H={x:J.clientX,y:J.clientY}}function Z(J){if(!r||!H)return;const z=Math.hypot(J.clientX-H.x,J.clientY-H.y);if(H=null,z>6)return;const k=g.domElement.getBoundingClientRect();G.set((J.clientX-k.left)/k.width*2-1,-((J.clientY-k.top)/k.height)*2+1),R.setFromCamera(G,E);const ae=R.intersectObjects(F.children,!1).find($=>$.object.userData.muscleGroup);if(!ae)return;let K=ae.object.userData.muscleGroup;const ee=F.worldToLocal(ae.point.clone());K==="chest"&&ee.z<-.02&&(K="back"),d.current(K)}return g.domElement.addEventListener("pointerdown",X),g.domElement.addEventListener("pointerup",Z),()=>{window.cancelAnimationFrame(L),U.disconnect(),g.domElement.removeEventListener("pointerdown",X),g.domElement.removeEventListener("pointerup",Z),b.dispose(),u.current=null,c.current=null,F.traverse(J=>{J.isMesh&&(J.geometry.dispose(),Array.isArray(J.material)?J.material.forEach(z=>z.dispose()):J.material.dispose())}),g.dispose(),g.domElement.remove()}},[t,r]),St.useEffect(()=>{const y=c.current;if(!y)return;const g=new xt("#ff1616");y.traverse(S=>{if(!S.isMesh||!S.userData.muscleGroup||!S.material.emissive)return;S.material.color.copy(S.userData.baseColor),S.material.emissive.copy(S.userData.baseEmissive),S.material.emissiveIntensity=0,(s==="back"&&S.userData.muscleGroup==="chest"?"back":S.userData.muscleGroup)===s&&(S.material.color.lerp(g,.72),S.material.emissive.set("#ff1616"),S.material.emissiveIntensity=.9)})},[s,t]);function x(y){u.current&&(u.current.rotateLeft(y*Math.PI/5),u.current.update())}return C.createElement("div",{className:`human-3d-view ${r?"":"preview"}`},C.createElement("div",{className:"human-3d-stage",ref:o},m&&C.createElement("div",{className:"human-3d-error",role:"status"},m)),r&&C.createElement("div",{className:"human-3d-controls"},C.createElement("button",{type:"button",onClick:()=>x(1),"aria-label":"Xoay mô hình sang trái",title:"Xoay sang trái"},C.createElement(ig,{size:14})),C.createElement("button",{type:"button",onClick:()=>x(-1),"aria-label":"Xoay mô hình sang phải",title:"Xoay sang phải"},C.createElement($_,{size:14}))))}const uh=[{id:"chest",label:"Ngực",en:"CHEST",x:50,y:28,side:"front",icon:"◉",exercises:[{name:"Chống đẩy cơ bản",detail:"Ngực · Vai · Tay sau",level:"Cơ bản",sets:"3 hiệp × 10–15 lần",equipment:"Không cần dụng cụ",time:"8 phút"},{name:"Chống đẩy rộng tay",detail:"Ngực ngoài · Vai",level:"Cơ bản",sets:"3 hiệp × 8–12 lần",equipment:"Không cần dụng cụ",time:"7 phút"},{name:"Chống đẩy dốc lên",detail:"Ngực dưới · Tay sau",level:"Dễ",sets:"3 hiệp × 12 lần",equipment:"Ghế hoặc bục thấp",time:"6 phút"},{name:"Chống đẩy gối",detail:"Ngực · Vai · Tay sau",level:"Dễ",sets:"3 hiệp × 8–12 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút"},{name:"Ép ngực nằm với chai nước",detail:"Ngực · Tay sau",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Hai chai nước",time:"7 phút"},{name:"Chống đẩy dốc xuống",detail:"Ngực trên · Vai · Tay sau",level:"Trung bình",sets:"3 hiệp × 6–10 lần",equipment:"Ghế chắc chắn",time:"8 phút",description:"Đặt bàn chân lên bục thấp, hai tay dưới vai. Hạ ngực có kiểm soát rồi đẩy lên, giữ thân người thẳng."},{name:"Chống đẩy nhịp chậm",detail:"Ngực · Vai · Tay sau",level:"Trung bình",sets:"3 hiệp × 6–10 lần",equipment:"Không cần dụng cụ",time:"8 phút",description:"Hạ người trong khoảng ba giây, dừng ngắn rồi đẩy lên bình thường. Giữ bụng siết và lưng thẳng."},{name:"Chống đẩy giữ đáy",detail:"Ngực · Vai · Tay sau",level:"Trung bình",sets:"3 hiệp × 6–8 lần",equipment:"Không cần dụng cụ",time:"8 phút",description:"Hạ người đến vị trí thoải mái, giữ một đến hai giây rồi đẩy lên. Không để hông chùng xuống."},{name:"Chống đẩy tay so le",detail:"Ngực · Tay sau · Core",level:"Trung bình",sets:"3 hiệp × 8 lần mỗi bên",equipment:"Không cần dụng cụ",time:"8 phút",description:"Đặt một tay cao hơn tay kia một chút, thực hiện một lần chống đẩy rồi đổi vị trí tay. Giữ thân người ổn định."},{name:"Chống đẩy tì tường",detail:"Ngực · Vai · Tay sau",level:"Dễ",sets:"3 hiệp × 12–15 lần",equipment:"Bức tường trống",time:"5 phút",description:"Đặt hai tay lên tường ngang ngực, bước chân lùi ra sau. Gập khuỷu tay đưa ngực gần tường rồi đẩy về."},{name:"Chống đẩy tường rộng tay",detail:"Ngực ngoài · Vai",level:"Dễ",sets:"3 hiệp × 12 lần",equipment:"Bức tường trống",time:"5 phút",description:"Đặt tay rộng hơn vai trên tường, gập khuỷu tay để đưa ngực về phía tường rồi đẩy ra. Giữ thân người thẳng."},{name:"Ép ngực đẳng trường",detail:"Ngực · Vai trước",level:"Dễ",sets:"3 hiệp × 20–30 giây",equipment:"Không cần dụng cụ",time:"4 phút",description:"Ép hai lòng bàn tay vào nhau trước ngực, giữ lực đều và thở bình thường trong suốt thời gian giữ."},{name:"Fly ngực nằm với chai nước",detail:"Ngực · Vai trước",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Hai chai nước",time:"7 phút",description:"Nằm ngửa, đưa hai tay lên trên ngực với khuỷu hơi cong. Mở tay sang hai bên trong tầm thoải mái rồi khép lại."},{name:"Ép ngực đứng với khăn",detail:"Ngực · Vai",level:"Dễ",sets:"3 hiệp × 20 giây",equipment:"Khăn tập",time:"4 phút",description:"Giữ khăn trước ngực, kéo hai đầu khăn sang hai bên đồng thời siết ngực. Giữ vai thư giãn và thở đều."},{name:"Chống đẩy một tay tì tường",detail:"Ngực · Vai · Core",level:"Trung bình",sets:"3 hiệp × 6–8 lần mỗi bên",equipment:"Bức tường trống",time:"6 phút",description:"Đứng gần tường, đặt một tay lên tường và tay còn lại sau lưng. Gập rồi duỗi khuỷu tay có kiểm soát, đổi bên."},{name:"Chống đẩy tay hẹp",detail:"Ngực trong · Tay sau",level:"Trung bình",sets:"3 hiệp × 6–10 lần",equipment:"Không cần dụng cụ",time:"8 phút",description:"Đặt hai tay gần nhau dưới ngực nhưng không cần chụm thành hình kim cương. Hạ thân người rồi đẩy lên."},{name:"Chống đẩy gối rộng tay",detail:"Ngực ngoài · Vai",level:"Dễ",sets:"3 hiệp × 10–12 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Chống tay rộng hơn vai và đặt đầu gối trên sàn. Hạ ngực có kiểm soát, giữ lưng thẳng rồi đẩy lên."},{name:"Pullover nằm với chai nước",detail:"Ngực · Lưng trên",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Một chai nước nhẹ",time:"6 phút",description:"Nằm ngửa, giữ chai nước bằng hai tay phía trên ngực. Đưa tay ra sau đầu trong tầm thoải mái rồi kéo về."},{name:"Chống đẩy người nhện",detail:"Ngực · Vai · Core",level:"Trung bình",sets:"3 hiệp × 6–8 lần mỗi bên",equipment:"Không cần dụng cụ",time:"8 phút",description:"Khi hạ người trong tư thế chống đẩy, đưa một gối về phía khuỷu tay cùng bên. Đẩy lên, đưa chân về và đổi bên."},{name:"Chống đẩy dốc lên rộng tay",detail:"Ngực · Vai",level:"Dễ",sets:"3 hiệp × 10–12 lần",equipment:"Bàn hoặc bục chắc chắn",time:"6 phút",description:"Đặt tay rộng hơn vai trên mặt bục chắc chắn, lùi chân để thân người thẳng. Hạ ngực về bục rồi đẩy lên."}]},{id:"shoulders",label:"Vai",en:"SHOULDERS",x:38,y:18,side:"front",icon:"✳",exercises:[{name:"Pike push-up",detail:"Vai · Tay sau",level:"Trung bình",sets:"3 hiệp × 6–10 lần",equipment:"Không cần dụng cụ",time:"8 phút"},{name:"Nâng tay ngang",detail:"Vai giữa",level:"Cơ bản",sets:"3 hiệp × 12–15 lần",equipment:"Chai nước (tùy chọn)",time:"6 phút"},{name:"Chạm vai plank",detail:"Vai · Core",level:"Cơ bản",sets:"3 hiệp × 20 lần",equipment:"Không cần dụng cụ",time:"5 phút"},{name:"Nâng tay trước",detail:"Vai trước",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Chai nước (tùy chọn)",time:"6 phút"},{name:"Xoay ngoài vai nằm nghiêng",detail:"Vai sau · Cơ xoay vai",level:"Dễ",sets:"3 hiệp × 10–12 lần mỗi bên",equipment:"Chai nước nhẹ (tùy chọn)",time:"6 phút"},{name:"Xoay vòng vai nhỏ",detail:"Vai · Cơ quanh khớp vai",level:"Dễ",sets:"3 hiệp × 20 giây mỗi chiều",equipment:"Không cần dụng cụ",time:"4 phút",description:"Dang tay sang hai bên ở tầm thấp và vẽ vòng tròn nhỏ, chậm. Đổi chiều, dừng nếu thấy đau hoặc khó chịu."},{name:"Trượt tay trên tường",detail:"Vai · Lưng trên",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Bức tường trống",time:"5 phút",description:"Tựa lưng vào tường, đặt cẳng tay lên tường rồi trượt tay lên cao trong tầm thoải mái và hạ xuống."},{name:"Wall angel",detail:"Vai sau · Lưng trên",level:"Cơ bản",sets:"3 hiệp × 8–10 lần",equipment:"Bức tường trống",time:"5 phút",description:"Tựa lưng vào tường, đặt tay tạo hình chữ W. Trượt tay lên thành chữ Y rồi trở lại, không cố ép nếu vai căng."},{name:"Nâng tay chữ Y đứng",detail:"Vai · Lưng trên",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Không cần dụng cụ",time:"5 phút",description:"Đứng thẳng, nâng hai tay chếch lên tạo hình chữ Y, ngón cái hướng lên. Hạ tay chậm và tránh nhún vai."},{name:"Nâng tay chữ T nằm sấp",detail:"Vai sau · Lưng trên",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm sấp, dang hai tay sang ngang thành chữ T và nâng nhẹ khỏi sàn. Siết nhẹ bả vai rồi hạ xuống."},{name:"Nâng tay chữ W nằm sấp",detail:"Vai sau · Lưng trên",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm sấp, gập khuỷu tay tạo hình chữ W. Nâng nhẹ khuỷu tay và bàn tay, siết bả vai rồi hạ xuống."},{name:"Dang tay sau với chai nước",detail:"Vai sau · Lưng trên",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Hai chai nước nhẹ",time:"6 phút",description:"Gập hông nhẹ, giữ lưng trung lập và cầm chai nước. Dang tay sang hai bên rồi hạ xuống chậm."},{name:"Nâng tay chéo chữ X",detail:"Vai · Lưng trên",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Không cần dụng cụ",time:"5 phút",description:"Đứng thẳng, lần lượt nâng một tay chếch lên trên và tay kia chếch xuống dưới thành hình chữ X, rồi đổi bên."},{name:"Đẩy vai với chai nước",detail:"Vai trước · Vai giữa · Tay sau",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Hai chai nước nhẹ",time:"7 phút",description:"Đưa chai nước lên ngang vai, lòng bàn tay hướng về trước. Đẩy lên cao trong tầm thoải mái rồi hạ về."},{name:"Đẩy vai luân phiên",detail:"Vai · Core",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Hai chai nước nhẹ",time:"7 phút",description:"Giữ chai nước ngang vai, lần lượt đẩy từng tay lên cao. Siết bụng để hạn chế nghiêng người."},{name:"Giữ tư thế Pike",detail:"Vai · Tay sau · Core",level:"Trung bình",sets:"3 hiệp × 20–30 giây",equipment:"Không cần dụng cụ",time:"5 phút",description:"Chống tay và chân xuống sàn, nâng hông thành chữ V ngược. Giữ vai hoạt động và phân bố lực đều hai tay."},{name:"Plank lên xuống",detail:"Vai · Tay sau · Core",level:"Trung bình",sets:"3 hiệp × 8 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"7 phút",description:"Từ plank cẳng tay, lần lượt chống từng tay lên thành plank cao rồi hạ xuống. Giữ hông ít xoay nhất có thể."},{name:"Chống đẩy bả vai",detail:"Vai · Lưng trên · Core",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Không cần dụng cụ",time:"6 phút",description:"Vào tư thế plank cao, giữ khuỷu tay thẳng. Hạ ngực nhẹ giữa hai vai rồi đẩy bả vai ra xa nhau."},{name:"Kéo khăn qua đầu",detail:"Vai · Lưng trên",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Khăn tập",time:"5 phút",description:"Giữ khăn với hai tay rộng, nâng qua đầu rồi đưa ra sau trong tầm vai thoải mái. Giữ khuỷu tay mềm và không ép quá mức."},{name:"Giữ tay chữ T",detail:"Vai giữa · Vai sau",level:"Dễ",sets:"3 hiệp × 15–20 giây",equipment:"Không cần dụng cụ",time:"4 phút",description:"Dang tay ngang vai, lòng bàn tay hướng xuống và giữ tư thế. Thả lỏng cổ, thở đều, hạ tay nếu mỏi."}]},{id:"arms",label:"Tay",en:"ARMS",x:31,y:29,side:"front",icon:"↗",exercises:[{name:"Dip với ghế",detail:"Tay sau · Vai",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Ghế chắc chắn",time:"7 phút"},{name:"Curl tay với chai nước",detail:"Tay trước",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Chai nước",time:"6 phút"},{name:"Chống đẩy kim cương",detail:"Tay sau · Ngực",level:"Trung bình",sets:"3 hiệp × 6–10 lần",equipment:"Không cần dụng cụ",time:"8 phút"},{name:"Duỗi tay sau qua đầu",detail:"Tay sau",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Một chai nước",time:"6 phút"},{name:"Cuốn búa với chai nước",detail:"Tay trước · Cẳng tay",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Hai chai nước",time:"6 phút"},{name:"Đá tay sau với chai nước",detail:"Tay sau",level:"Cơ bản",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Một chai nước nhẹ",time:"6 phút",description:"Gập người nhẹ, giữ khuỷu tay sát thân. Duỗi cẳng tay ra sau rồi gập lại chậm, không vung vai."},{name:"Curl tay tập trung",detail:"Tay trước",level:"Cơ bản",sets:"3 hiệp × 10–12 lần mỗi bên",equipment:"Chai nước",time:"6 phút",description:"Ngồi vững, tựa khuỷu tay vào mặt trong đùi. Cuốn chai nước lên gần vai rồi hạ xuống có kiểm soát."},{name:"Curl tay ngược",detail:"Cẳng tay · Tay trước",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Hai chai nước nhẹ",time:"6 phút",description:"Cầm chai nước với lòng bàn tay hướng xuống. Gập khuỷu tay đưa chai lên rồi hạ chậm, giữ cổ tay thẳng."},{name:"Cuốn cổ tay",detail:"Cẳng tay",level:"Dễ",sets:"3 hiệp × 15 lần",equipment:"Chai nước nhẹ",time:"5 phút",description:"Ngồi, đặt cẳng tay lên đùi và để cổ tay vượt mép gối. Cuốn cổ tay lên rồi hạ xuống nhẹ nhàng."},{name:"Duỗi cổ tay ngược",detail:"Cẳng tay · Cổ tay",level:"Dễ",sets:"3 hiệp × 12 lần",equipment:"Chai nước nhẹ",time:"5 phút",description:"Đặt cẳng tay lên đùi, lòng bàn tay úp. Nâng mu bàn tay lên trong tầm thoải mái rồi hạ từ từ."},{name:"Giữ cuốn tay đẳng trường",detail:"Tay trước · Cẳng tay",level:"Dễ",sets:"3 hiệp × 20 giây mỗi bên",equipment:"Chai nước nhẹ",time:"5 phút",description:"Giữ chai nước khi khuỷu tay gập khoảng 90 độ. Giữ thân người yên và đổi tay sau mỗi lượt."},{name:"Duỗi tay sau nằm với chai nước",detail:"Tay sau",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Hai chai nước nhẹ",time:"6 phút",description:"Nằm ngửa, giữ chai nước phía trên vai. Gập khuỷu để hạ chai cạnh đầu rồi duỗi tay trở lại."},{name:"Cuốn tay kháng lực bằng khăn",detail:"Tay trước · Cẳng tay",level:"Dễ",sets:"3 hiệp × 15–20 giây",equipment:"Khăn tập",time:"5 phút",description:"Đứng lên giữa khăn và giữ hai đầu khăn. Kéo tay lên trong khi chân tạo lực cản nhẹ, giữ khuỷu sát thân."},{name:"Duỗi tay sau tì tường",detail:"Tay sau · Vai",level:"Dễ",sets:"3 hiệp × 10–12 lần",equipment:"Bức tường trống",time:"5 phút",description:"Đứng cách tường một bước, đặt hai tay lên tường ngang trán. Gập khuỷu đưa người về trước rồi đẩy ra."},{name:"Curl tay chéo thân",detail:"Tay trước · Cẳng tay",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Hai chai nước nhẹ",time:"6 phút",description:"Cầm chai nước, lòng bàn tay hướng vào trong. Cuốn tay chéo về phía vai đối diện rồi hạ chậm."},{name:"Curl Zottman với chai nước",detail:"Tay trước · Cẳng tay",level:"Trung bình",sets:"3 hiệp × 8–10 lần",equipment:"Hai chai nước nhẹ",time:"7 phút",description:"Cuốn chai lên với lòng bàn tay hướng lên, xoay cổ tay hướng xuống ở đỉnh rồi hạ chậm. Dùng tải nhẹ."},{name:"Duỗi một tay sau qua đầu",detail:"Tay sau",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Một chai nước nhẹ",time:"6 phút",description:"Cầm một chai nước trên đầu bằng một tay, gập khuỷu hạ chai sau đầu rồi duỗi tay lên. Giữ khuỷu ổn định."},{name:"Kẹp khăn trước ngực",detail:"Tay trước · Ngực",level:"Dễ",sets:"3 hiệp × 20 giây",equipment:"Khăn tập",time:"4 phút",description:"Giữ khăn trước ngực, kéo hai đầu khăn ra ngoài trong khi vẫn giữ khuỷu gập. Duy trì lực vừa phải và thở đều."},{name:"Chống đẩy tay hẹp vào tường",detail:"Tay sau · Ngực",level:"Dễ",sets:"3 hiệp × 12 lần",equipment:"Bức tường trống",time:"5 phút",description:"Đặt hai tay gần nhau trên tường ngang ngực. Gập khuỷu tay sát thân để đưa người về phía tường rồi đẩy ra."},{name:"Gập cổ tay với khăn",detail:"Cẳng tay · Cổ tay",level:"Dễ",sets:"3 hiệp × 12 lần",equipment:"Khăn tập",time:"5 phút",description:"Nắm khăn bằng hai tay và kéo nhẹ hai đầu ngược chiều nhau. Gập rồi duỗi cổ tay có kiểm soát, không giật mạnh."}]},{id:"core",label:"Bụng & Core",en:"CORE",x:50,y:35,side:"front",icon:"▦",exercises:[{name:"Plank cơ bản",detail:"Bụng · Core toàn thân",level:"Cơ bản",sets:"3 hiệp × 30–45 giây",equipment:"Không cần dụng cụ",time:"5 phút"},{name:"Gập bụng",detail:"Cơ bụng trên",level:"Cơ bản",sets:"3 hiệp × 15 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút"},{name:"Dead bug",detail:"Core sâu · Lưng dưới",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút"},{name:"Plank nghiêng",detail:"Cơ liên sườn · Core",level:"Trung bình",sets:"3 hiệp × 20–30 giây mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"6 phút"},{name:"Nâng gối co bụng",detail:"Bụng dưới · Core",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút"},{name:"Gập bụng đạp xe",detail:"Bụng · Cơ liên sườn",level:"Cơ bản",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"7 phút",description:"Nằm ngửa, đưa khuỷu tay về phía gối đối diện trong khi duỗi chân còn lại. Xoay từ thân người, không kéo cổ."},{name:"Gập bụng ngược",detail:"Bụng dưới · Core",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm ngửa, co gối và kéo gối về phía ngực bằng cơ bụng. Hạ chân chậm, tránh đung đưa."},{name:"Chạm mũi chân",detail:"Bụng trên · Core",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm ngửa, nâng chân hướng lên trên. Nâng vai và đưa tay về phía mũi chân, sau đó hạ vai từ từ."},{name:"Chạm gót nằm ngửa",detail:"Cơ liên sườn · Bụng",level:"Dễ",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm ngửa co gối, nâng nhẹ vai khỏi sàn. Nghiêng người lần lượt chạm tay vào gót chân hai bên."},{name:"Đá chân nhỏ",detail:"Bụng dưới · Core",level:"Cơ bản",sets:"3 hiệp × 20 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm ngửa, siết bụng và luân phiên nâng hạ hai chân trong tầm kiểm soát. Giữ lưng dưới áp nhẹ xuống sàn."},{name:"Đá chân cắt kéo",detail:"Bụng dưới · Đùi trước",level:"Cơ bản",sets:"3 hiệp × 20 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm ngửa, nâng chân khỏi sàn và luân phiên bắt chéo chân. Giữ chuyển động nhỏ, dừng nếu lưng dưới khó chịu."},{name:"Xoay thân ngồi",detail:"Cơ liên sườn · Core",level:"Cơ bản",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Không cần dụng cụ",time:"6 phút",description:"Ngồi co gối, ngả nhẹ thân người với lưng thẳng. Xoay vai sang hai bên có kiểm soát, không vặn mạnh vùng lưng."},{name:"Mountain climber",detail:"Core · Vai · Tim mạch",level:"Trung bình",sets:"3 hiệp × 20 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút",description:"Vào tư thế plank cao, lần lượt kéo gối về phía ngực. Giữ vai trên cổ tay và điều chỉnh tốc độ phù hợp."},{name:"Mountain climber chéo",detail:"Cơ liên sườn · Core · Vai",level:"Trung bình",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút",description:"Từ plank cao, đưa gối chéo về phía khuỷu tay đối diện rồi đổi bên. Giữ thân người ổn định."},{name:"Hollow hold",detail:"Bụng · Core sâu",level:"Trung bình",sets:"3 hiệp × 15–25 giây",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm ngửa, siết bụng và nâng nhẹ vai cùng chân khỏi sàn. Co gối để giảm độ khó, giữ lưng dưới áp sàn."},{name:"Co gối ngồi",detail:"Bụng dưới · Core",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Ngồi hơi ngả người, chống tay nhẹ phía sau. Co hai gối về ngực rồi duỗi ra mà không để chân chạm sàn."},{name:"Gập bụng nghiêng đứng",detail:"Cơ liên sườn · Core",level:"Dễ",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Không cần dụng cụ",time:"5 phút",description:"Đứng thẳng, đặt tay sau đầu. Nâng gối sang bên và hạ khuỷu tay cùng phía về gần nhau, rồi đổi bên."},{name:"Bear plank giữ tĩnh",detail:"Core · Vai · Đùi",level:"Cơ bản",sets:"3 hiệp × 20–30 giây",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Ở tư thế bốn điểm, nâng đầu gối khỏi sàn vài centimet. Giữ lưng phẳng, bụng siết và thở đều."},{name:"Plank kéo gối về khuỷu",detail:"Bụng · Cơ liên sườn · Vai",level:"Trung bình",sets:"3 hiệp × 8 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút",description:"Từ plank cao, đưa một gối về phía khuỷu cùng bên rồi trở lại. Giữ hông ổn định và đổi bên."},{name:"Plank chạm đầu gối",detail:"Core · Vai",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Giữ tư thế plank cao, lần lượt hạ một gối chạm nhẹ sàn rồi nâng lên. Siết bụng để giữ lưng trung lập."},{name:"Gập bụng chữ V co gối",detail:"Bụng · Core",level:"Trung bình",sets:"3 hiệp × 8–10 lần",equipment:"Thảm tập (tùy chọn)",time:"7 phút",description:"Ngồi ngả nhẹ, đồng thời nâng thân và kéo gối về phía ngực. Co gối để kiểm soát động tác và giữ thăng bằng."}]},{id:"legs",label:"Chân",en:"LEGS",x:43,y:61,side:"front",icon:"⌁",exercises:[{name:"Squat cơ bản",detail:"Đùi trước · Mông",level:"Cơ bản",sets:"3 hiệp × 12–15 lần",equipment:"Không cần dụng cụ",time:"8 phút"},{name:"Lunge tại chỗ",detail:"Đùi · Mông · Thăng bằng",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Không cần dụng cụ",time:"8 phút"},{name:"Glute bridge",detail:"Mông · Đùi sau",level:"Cơ bản",sets:"3 hiệp × 15 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút"},{name:"Ngồi dựa tường",detail:"Đùi trước · Mông",level:"Cơ bản",sets:"3 hiệp × 30–45 giây",equipment:"Bức tường trống",time:"6 phút"},{name:"Nhón gót đứng",detail:"Bắp chân",level:"Cơ bản",sets:"3 hiệp × 15 lần",equipment:"Không cần dụng cụ",time:"5 phút"},{name:"Sumo squat",detail:"Đùi trong · Mông",level:"Cơ bản",sets:"3 hiệp × 12–15 lần",equipment:"Không cần dụng cụ",time:"7 phút",description:"Đứng rộng hơn vai, mũi chân hướng chéo ra ngoài. Hạ hông giữa hai chân rồi đứng lên, giữ gối cùng hướng mũi chân."},{name:"Squat nhún ngắn",detail:"Đùi trước · Mông",level:"Trung bình",sets:"3 hiệp × 12 lần",equipment:"Không cần dụng cụ",time:"7 phút",description:"Hạ xuống tư thế squat vừa phải rồi nhún lên xuống trong biên độ nhỏ. Giữ gót chân trên sàn và lưng trung lập."},{name:"Lunge lùi",detail:"Đùi · Mông · Thăng bằng",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút",description:"Bước một chân ra sau, hạ người trong tầm thoải mái rồi đẩy chân trước để đứng lên. Đổi bên và giữ thân người thẳng."},{name:"Lunge ngang",detail:"Đùi trong · Mông",level:"Cơ bản",sets:"3 hiệp × 8–10 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút",description:"Bước rộng sang một bên, đẩy hông ra sau và gập gối chân bước. Chân còn lại duỗi thoải mái, rồi đẩy về giữa."},{name:"Split squat tại chỗ",detail:"Đùi trước · Mông",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút",description:"Đứng hai chân trước sau, hạ hông thẳng xuống trong tầm kiểm soát rồi đứng lên. Giữ bàn chân trước ổn định."},{name:"Bước lên bục thấp",detail:"Đùi · Mông · Bắp chân",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Bục thấp chắc chắn",time:"7 phút",description:"Bước một chân lên bục thấp chắc chắn, đẩy người đứng lên rồi bước xuống chậm. Đổi chân dẫn và giữ bục không trượt."},{name:"Glute bridge một chân",detail:"Mông · Đùi sau · Core",level:"Trung bình",sets:"3 hiệp × 8–10 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"7 phút",description:"Nằm ngửa co một gối, chân kia nâng nhẹ. Siết mông nâng hông, giữ hông cân bằng rồi hạ xuống."},{name:"Đá chân sau",detail:"Mông · Đùi sau",level:"Dễ",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Ở tư thế bốn điểm, siết mông đưa một chân ra sau và lên nhẹ, giữ gối cong. Hạ xuống có kiểm soát rồi đổi bên."},{name:"Mở gối ngang",detail:"Mông bên · Hông",level:"Dễ",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Ở tư thế bốn điểm, giữ gối gập và mở một chân sang bên trong tầm thoải mái. Giữ hông ổn định rồi đổi bên."},{name:"Nâng chân nằm nghiêng",detail:"Mông bên · Đùi ngoài",level:"Dễ",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm nghiêng, duỗi chân trên và nâng lên vừa phải rồi hạ chậm. Giữ mũi chân hướng về trước, đổi bên."},{name:"Nhón gót một chân",detail:"Bắp chân · Cổ chân",level:"Cơ bản",sets:"3 hiệp × 10–12 lần mỗi bên",equipment:"Ghế hoặc tường để vịn",time:"5 phút",description:"Đứng một chân, vịn nhẹ để giữ thăng bằng. Nâng gót lên rồi hạ xuống chậm, đổi chân sau mỗi hiệp."},{name:"Đi bộ gót chân nâng",detail:"Bắp chân · Cổ chân",level:"Dễ",sets:"3 hiệp × 20 bước",equipment:"Không cần dụng cụ",time:"5 phút",description:"Đi những bước ngắn với gót chân nâng khỏi sàn, giữ người thẳng và bước trong không gian an toàn."},{name:"Cuộn gân kheo bằng bước chân",detail:"Đùi sau · Mông",level:"Trung bình",sets:"3 hiệp × 6–8 lần",equipment:"Thảm tập (tùy chọn)",time:"7 phút",description:"Nằm ngửa co gối, nâng hông nhẹ. Từ từ bước từng gót chân ra xa rồi bước về, dừng nếu mất kiểm soát."},{name:"Hip hinge một chân",detail:"Đùi sau · Mông · Thăng bằng",level:"Trung bình",sets:"3 hiệp × 8 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút",description:"Đứng một chân, hơi gập gối và đẩy hông ra sau khi thân nghiêng về trước. Trở lại bằng cách siết mông, đổi bên."},{name:"Clamshell mở gối",detail:"Mông bên · Hông",level:"Dễ",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm nghiêng, co gối và giữ hai bàn chân chạm nhau. Mở gối trên lên rồi hạ chậm, không xoay hông ra sau."},{name:"Squat giữ tĩnh",detail:"Đùi trước · Mông · Core",level:"Cơ bản",sets:"3 hiệp × 20–30 giây",equipment:"Không cần dụng cụ",time:"5 phút",description:"Hạ vào tư thế squat thoải mái và giữ, đầu gối hướng cùng mũi chân. Đứng lên nếu tư thế gây đau hoặc mất ổn định."}]},{id:"back",label:"Lưng",en:"BACK",x:50,y:34,side:"back",icon:"↔",exercises:[{name:"Superman hold",detail:"Lưng dưới · Mông",level:"Cơ bản",sets:"3 hiệp × 20–30 giây",equipment:"Thảm tập (tùy chọn)",time:"6 phút"},{name:"Bird dog",detail:"Lưng · Core · Thăng bằng",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút"},{name:"Reverse snow angel",detail:"Lưng trên · Vai sau",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Không cần dụng cụ",time:"6 phút"},{name:"Gập hông không tạ",detail:"Lưng dưới · Đùi sau · Mông",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Không cần dụng cụ",time:"6 phút"},{name:"Nâng tay chữ Y-T-W",detail:"Lưng trên · Vai sau",level:"Cơ bản",sets:"3 hiệp × 8 vòng",equipment:"Thảm tập (tùy chọn)",time:"7 phút"},{name:"Prone cobra",detail:"Lưng trên · Vai sau",level:"Dễ",sets:"3 hiệp × 15–20 giây",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm sấp, tay dọc thân và lòng bàn tay hướng xuống. Nâng nhẹ ngực, xoay vai mở ra và siết bả vai."},{name:"Bơi trên sàn",detail:"Lưng trên · Lưng dưới",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm sấp, nâng nhẹ tay và chân đối diện rồi đổi bên như động tác bơi. Giữ cổ trung lập và chuyển động nhỏ."},{name:"Nâng tay chữ W",detail:"Lưng trên · Vai sau",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm sấp, gập khuỷu tạo chữ W và nâng nhẹ tay khỏi sàn. Siết bả vai rồi hạ xuống chậm."},{name:"Nâng tay chữ Y",detail:"Lưng trên · Vai sau",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm sấp với tay chếch qua đầu tạo chữ Y. Nâng tay nhẹ khỏi sàn, giữ cổ thư giãn rồi hạ xuống."},{name:"Nâng tay chữ T",detail:"Lưng trên · Vai sau",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm sấp, dang tay sang ngang thành chữ T. Nâng nhẹ tay và siết bả vai, tránh nhún vai về phía tai."},{name:"Superman kéo khuỷu",detail:"Lưng trên · Lưng dưới",level:"Cơ bản",sets:"3 hiệp × 10 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm sấp, nâng nhẹ ngực và tay. Kéo khuỷu về phía hông như động tác chèo rồi duỗi tay ra trước."},{name:"Kéo khăn ngồi",detail:"Lưng giữa · Tay trước",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Khăn tập",time:"6 phút",description:"Ngồi duỗi chân, vòng khăn quanh bàn chân và giữ hai đầu. Kéo khuỷu về sau trong khi khăn tạo lực cản nhẹ."},{name:"Kéo ba lô cúi người",detail:"Lưng giữa · Tay trước",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Ba lô nhẹ",time:"7 phút",description:"Gập hông với lưng trung lập, cầm ba lô nhẹ và kéo về phía bụng. Hạ xuống chậm, không giật người."},{name:"Kéo ba lô một tay",detail:"Lưng giữa · Tay trước",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Ba lô nhẹ · Ghế chắc chắn",time:"7 phút",description:"Một tay chống lên ghế chắc chắn, tay kia kéo ba lô nhẹ về phía hông. Giữ lưng ổn định rồi đổi bên."},{name:"Kéo khăn đẳng trường",detail:"Lưng giữa · Vai sau",level:"Dễ",sets:"3 hiệp × 20 giây",equipment:"Khăn tập",time:"5 phút",description:"Giữ khăn trước ngực, kéo hai đầu ra ngoài và đồng thời đưa khuỷu tay ra sau. Siết bả vai, giữ nhịp thở đều."},{name:"Kéo khuỷu nằm sấp",detail:"Lưng trên · Vai sau",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm sấp, đặt tay cạnh đầu. Kéo khuỷu về phía hông và siết bả vai, sau đó duỗi tay về trước."},{name:"Mèo-bò",detail:"Lưng · Core · Độ linh hoạt",level:"Dễ",sets:"3 hiệp × 8–10 lần",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Ở tư thế bốn điểm, luân phiên cong lưng lên và hạ bụng nhẹ xuống. Di chuyển chậm theo nhịp thở, không ép biên độ."},{name:"Ép bả vai đứng",detail:"Lưng giữa · Vai sau",level:"Dễ",sets:"3 hiệp × 12 lần",equipment:"Không cần dụng cụ",time:"5 phút",description:"Đứng thẳng, kéo hai bả vai nhẹ về phía nhau và giữ thoáng chốc rồi thả lỏng. Không ưỡn lưng quá mức."},{name:"Trượt tường cho lưng trên",detail:"Lưng trên · Vai",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Bức tường trống",time:"5 phút",description:"Tựa lưng vào tường, giữ tay áp tường trong khả năng. Trượt tay lên xuống chậm, không cố nếu vai bị đau."},{name:"Kéo chai nước cúi người",detail:"Lưng giữa · Tay trước",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Hai chai nước",time:"6 phút",description:"Gập hông nhẹ, giữ lưng thẳng và cầm chai nước. Kéo khuỷu tay về phía sau rồi hạ chai xuống có kiểm soát."},{name:"Tư thế em bé thư giãn lưng",detail:"Lưng · Hông · Độ linh hoạt",level:"Dễ",sets:"3 hiệp × 20–30 giây",equipment:"Thảm tập (tùy chọn)",time:"4 phút",description:"Quỳ gối, từ từ đưa hông về gót chân và vươn tay về trước trong tầm thoải mái. Thở chậm, không ép nếu đau gối."}]}],F1=[{label:"Tổng quan",icon:q_},{label:"Chọn bài tập",icon:nr},{label:"Lịch sử tập",icon:G_},{label:"Trang phục",icon:rg}],O1={"Chống đẩy cơ bản":"Hạ thân người bằng cách gập khuỷu tay, sau đó đẩy lên trở lại. Giữ cơ thể thành một đường thẳng và siết bụng trong suốt động tác.","Chống đẩy rộng tay":"Thực hiện chống đẩy với hai tay đặt rộng hơn vai. Hạ ngực có kiểm soát và tránh để khuỷu tay mở quá rộng.","Chống đẩy dốc lên":"Đặt hai tay lên ghế hoặc bục chắc chắn, giữ thân người thẳng rồi hạ ngực về phía điểm tựa trước khi đẩy lên.","Chống đẩy gối":"Chống hai tay và đầu gối xuống sàn, giữ lưng thẳng rồi hạ ngực về phía sàn và đẩy người lên. Siết bụng để tránh võng lưng.","Ép ngực nằm với chai nước":"Nằm ngửa, giữ chai nước trên ngực với khuỷu tay gập nhẹ. Đẩy hai tay lên rồi hạ chậm về hai bên ngực.","Pike push-up":"Bắt đầu ở tư thế chữ V ngược, gập khuỷu tay để đưa đầu về gần sàn rồi đẩy người trở lại. Giữ hông cao và chuyển động có kiểm soát.","Nâng tay ngang":"Đứng thẳng, nâng hai tay sang ngang đến ngang vai rồi từ từ hạ xuống. Có thể dùng chai nước nhẹ và tránh nhún vai.","Chạm vai plank":"Ở tư thế plank cao, lần lượt chạm tay vào vai đối diện. Siết bụng và hạn chế xoay hông khi đổi bên.","Nâng tay trước":"Đứng thẳng, nâng hai tay ra trước đến ngang vai rồi hạ xuống chậm. Dùng chai nước nhẹ nếu phù hợp và không ngả người.","Xoay ngoài vai nằm nghiêng":"Nằm nghiêng, giữ khuỷu tay sát thân và gập 90 độ. Xoay cẳng tay lên nhẹ nhàng rồi hạ xuống, dùng tải rất nhẹ hoặc không tải.","Dip với ghế":"Chống tay lên ghế chắc chắn phía sau, gập khuỷu tay để hạ người rồi đẩy lên. Giữ vai ổn định và không hạ quá sâu.","Curl tay với chai nước":"Giữ khuỷu tay sát thân, cuốn chai nước về phía vai rồi hạ xuống chậm rãi mà không đung đưa người.","Chống đẩy kim cương":"Đặt hai tay gần nhau dưới ngực, tạo hình kim cương bằng ngón cái và ngón trỏ. Hạ người có kiểm soát rồi đẩy lên.","Duỗi tay sau qua đầu":"Cầm một chai nước bằng hai tay phía trên đầu, gập khuỷu tay để hạ chai ra sau rồi duỗi tay trở lại. Giữ khuỷu tay hướng về trước.","Cuốn búa với chai nước":"Đứng thẳng, giữ chai nước với lòng bàn tay hướng vào nhau. Gập khuỷu tay đưa chai lên rồi hạ xuống từ từ.","Plank cơ bản":"Chống cẳng tay và mũi chân, giữ thân người thẳng, siết bụng và mông. Dừng lại nếu lưng dưới bị võng hoặc đau.","Gập bụng":"Nằm ngửa, gập gối và nâng nhẹ vai khỏi sàn bằng cơ bụng. Không kéo cổ và hạ người xuống từ từ.","Dead bug":"Nằm ngửa, giữ lưng dưới áp nhẹ xuống sàn rồi duỗi tay và chân đối diện. Trở về tư thế ban đầu và đổi bên.","Plank nghiêng":"Chống một cẳng tay, xếp chân và nâng hông để thân người tạo thành đường thẳng. Giữ vai ổn định, sau đó đổi bên.","Nâng gối co bụng":"Nằm ngửa, gập gối và nâng chân về phía thân người bằng cách siết bụng. Hạ chân chậm, giữ lưng dưới áp nhẹ xuống sàn.","Squat cơ bản":"Đứng rộng bằng vai, đẩy hông ra sau và gập gối để hạ người. Giữ ngực mở, đầu gối hướng cùng chiều mũi chân rồi đứng lên.","Lunge tại chỗ":"Bước một chân lên trước, hạ hông đến khi hai gối gập thoải mái rồi đẩy về vị trí ban đầu. Giữ thân người vững và đổi bên.","Glute bridge":"Nằm ngửa co gối, siết mông để nâng hông đến khi thân người thẳng từ vai đến gối, sau đó hạ xuống có kiểm soát.","Ngồi dựa tường":"Tựa lưng vào tường, bước chân ra trước rồi trượt xuống đến tư thế ngồi thoải mái. Giữ đầu gối trên cổ chân và lưng áp tường.","Nhón gót đứng":"Đứng thẳng, bám nhẹ vào điểm tựa nếu cần. Nâng gót lên cao, giữ thoáng chốc rồi hạ xuống có kiểm soát.","Superman hold":"Nằm sấp, siết cơ lưng và mông để nâng nhẹ tay cùng chân khỏi sàn. Giữ cổ trung lập, không cố ưỡn quá mức.","Bird dog":"Ở tư thế bốn điểm, duỗi tay và chân đối diện trong khi giữ lưng và hông ổn định. Trở về chậm rồi đổi bên.","Reverse snow angel":"Nằm sấp, nâng nhẹ tay khỏi sàn và quét tay từ cạnh hông lên qua đầu rồi trở lại. Giữ vai thư giãn và chuyển động chậm.","Gập hông không tạ":"Đứng chân rộng bằng hông, đẩy hông ra sau và hơi gập gối trong khi giữ lưng trung lập. Siết mông để đứng thẳng trở lại.","Nâng tay chữ Y-T-W":"Nằm sấp, lần lượt đưa tay thành hình chữ Y, T và W, nâng nhẹ khỏi sàn. Giữ cổ thư giãn và siết nhẹ vùng lưng trên."},hh=[{id:"tee-shorts",label:"Áo thun trắng · Quần đùi trắng"},{id:"tank-shorts",label:"Áo ba lỗ · Quần đùi"},{id:"sport-joggers",label:"Áo thể thao · Quần dài"}],eg="fitbody-workout-history",Ha=4;function dh(s){return`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`}function k1(s){const e=new Date,t=s.filter(m=>m.completedAt&&!Number.isNaN(new Date(m.completedAt).getTime())).sort((m,p)=>new Date(p.completedAt)-new Date(m.completedAt)),r=new Date(e.getFullYear(),e.getMonth(),e.getDate()-(e.getDay()+6)%7),o=t.filter(m=>{const p=new Date(m.completedAt);return p>=r&&p<=e}),c=new Set(t.map(m=>dh(new Date(m.completedAt)))),u=new Date(e.getFullYear(),e.getMonth(),e.getDate());c.has(dh(u))||u.setDate(u.getDate()-1);let d=0;for(;c.has(dh(u));)d+=1,u.setDate(u.getDate()-1);return{weeklyGoal:Ha,sessionsThisWeek:o.length,minutesThisWeek:o.reduce((m,p)=>m+(Number(p.durationMinutes)||0),0),streak:d,lastSession:t[0]||null}}function B1(){const[s,e]=St.useState("chest"),[t,r]=St.useState(()=>{const k=localStorage.getItem("fitbody-outfit-style-v2");return hh.some(ae=>ae.id===k)?k:hh[0].id}),[o,c]=St.useState(""),[u,d]=St.useState(()=>JSON.parse(localStorage.getItem("fitbody-workout")||"[]")),[m,p]=St.useState(()=>JSON.parse(localStorage.getItem(eg)||"[]")),[x,y]=St.useState(null),[g,S]=St.useState(""),[E,N]=St.useState(null),[v,_]=St.useState(!1),[P,F]=St.useState("Tổng quan"),[b,U]=St.useState("Tổng quan"),[L,M]=St.useState("Tất cả"),R=uh.find(k=>k.id===s)||uh[0],G=St.useMemo(()=>k1(m),[m]),H=St.useMemo(()=>R.exercises.filter(k=>{const ae=`${k.name} ${k.detail} ${k.equipment}`.toLowerCase().includes(o.toLowerCase()),K=L==="Tất cả"||k.level===L;return ae&&K}),[R,o,L]);St.useEffect(()=>{localStorage.setItem("fitbody-workout",JSON.stringify(u))},[u]),St.useEffect(()=>{localStorage.setItem(eg,JSON.stringify(m))},[m]),St.useEffect(()=>{localStorage.setItem("fitbody-outfit-style-v2",t)},[t]),St.useEffect(()=>{if(!g)return;const k=setTimeout(()=>S(""),2400);return()=>clearTimeout(k)},[g]),St.useEffect(()=>{if(!E&&!v)return;function k(ae){ae.key==="Escape"&&(N(null),v&&(_(!1),F(b)))}return document.addEventListener("keydown",k),()=>document.removeEventListener("keydown",k)},[E,v,b]);function X(){_(!1),F(b)}function Z(k){const ae=u.some(K=>K.name===k.name);d(ae?u.filter(K=>K.name!==k.name):[...u,{...k,group:R.label}]),S(ae?"Đã xóa khỏi danh sách tập":"Đã thêm vào danh sách tập")}function J(k=u){if(!k.length){F("Chọn bài tập");return}y({startedAt:Date.now(),exercises:k.map(ae=>({...ae})),groups:[...new Set(k.map(ae=>ae.group).filter(Boolean))]}),F("Tổng quan")}function z(){if(!x)return;const k={id:`${Date.now()}`,completedAt:new Date().toISOString(),durationMinutes:Math.max(1,Math.round((Date.now()-x.startedAt)/6e4)),exerciseCount:x.exercises.length,exercises:x.exercises,groups:x.groups};p(ae=>[k,...ae]),y(null)}return C.createElement("div",{className:"app-shell"},C.createElement("aside",{className:"sidebar"},C.createElement("div",{className:"brand"},C.createElement("div",{className:"brand-mark"},C.createElement(nr,{size:21,strokeWidth:2.8})),C.createElement("span",null,"FITBODY"),C.createElement("button",{className:"collapse-btn","aria-label":"Thu gọn menu"},C.createElement(z_,{size:16}))),C.createElement("div",{className:"side-caption"},"KHÔNG GIAN TẬP LUYỆN"),C.createElement("nav",{className:"main-nav"},F1.map(({label:k,icon:ae})=>C.createElement("button",{key:k,onClick:()=>{k==="Trang phục"?(U(P),F(k),_(!0)):k==="Lịch sử tập"?S(`Bạn có ${m.length} buổi tập đã hoàn thành`):F(k)},className:`nav-item ${P===k?"selected":""}`},C.createElement(ae,{size:18}),C.createElement("span",null,k),k==="Chọn bài tập"&&C.createElement(Nu,{className:"nav-arrow",size:17})))),C.createElement("div",{className:"sidebar-spacer"}),C.createElement("div",{className:"weekly-card"},C.createElement("div",{className:"weekly-top"},C.createElement("span",null,"Tuần này"),C.createElement("span",{className:"week-dots"},C.createElement("i",null),C.createElement("i",null),C.createElement("i",null),C.createElement("i",null),C.createElement("i",null),C.createElement("i",null),C.createElement("i",null))),C.createElement("div",{className:"weekly-number"},G.sessionsThisWeek,C.createElement("span",null," / ",Ha," buổi tập")),C.createElement("div",{className:"weekly-track"},C.createElement("span",{style:{width:`${Math.min(G.sessionsThisWeek/Ha*100,100)}%`}})),C.createElement("div",{className:"weekly-note"},C.createElement(zl,{size:13})," ",G.sessionsThisWeek>=Ha?"Đã đạt mục tiêu tuần!":`Còn ${Ha-G.sessionsThisWeek} buổi để đạt mục tiêu`)),C.createElement("button",{className:"profile"},C.createElement("div",{className:"avatar"},"B"),C.createElement("div",null,C.createElement("strong",null,"Buổi tập của bạn"),C.createElement("small",null,"Chế độ cá nhân")),C.createElement(V_,{size:16})),C.createElement("button",{className:"settings-link"},C.createElement(Z_,{size:16})," Cài đặt")),C.createElement("main",{className:"main-area"},C.createElement("header",{className:"topbar"},C.createElement("div",{className:"breadcrumbs"},"Tập luyện ",C.createElement(Nu,{size:14})," ",C.createElement("span",null,P)),C.createElement("div",{className:"top-actions"},C.createElement("div",{className:"today-pill"},C.createElement("span",{className:"live-dot"})," HÔM NAY ",C.createElement("strong",null,new Intl.DateTimeFormat("vi-VN",{day:"2-digit",month:"2-digit"}).format(new Date))),C.createElement("button",{className:"icon-button","aria-label":"Thông báo"},C.createElement(H_,{size:18}),C.createElement("i",null)),C.createElement("div",{className:"top-avatar"},"B"))),C.createElement("div",{className:"page-content"},P==="Tổng quan"?C.createElement(nv,{saved:u,stats:G,activeSession:x,onStartWorkout:J,onCompleteWorkout:z,onCancelWorkout:()=>y(null),onChooseExercises:()=>F("Chọn bài tập")}):C.createElement(C.Fragment,null,C.createElement("section",{className:"welcome-row"},C.createElement("div",null,C.createElement("div",{className:"eyebrow"},C.createElement(Q_,{size:14})," KHỞI ĐẦU BUỔI TẬP"),C.createElement("h1",null,"Chọn nhóm cơ ",C.createElement("span",null,"hôm nay")),C.createElement("p",null,"Chạm vào vùng cơ thể để khám phá các bài tập phù hợp với bạn.")),C.createElement("div",{className:"streak-badge"},C.createElement("div",{className:"streak-icon"},C.createElement(zl,{size:20,fill:"currentColor"})),C.createElement("div",null,C.createElement("strong",null,"Ngày mới, năng lượng mới"),C.createElement("small",null,"Mỗi lần tập là một bước tiến.")))),C.createElement("section",{className:"workout-layout"},C.createElement("div",{className:"anatomy-panel panel"},C.createElement("div",{className:"panel-heading"},C.createElement("div",null,C.createElement("div",{className:"section-kicker"},"BẢN ĐỒ CƠ THỂ 3D"),C.createElement("h2",null,"Chọn vùng muốn tập")),C.createElement("div",{className:"model-drag-hint"},C.createElement(Y_,{size:14})," Kéo để xoay")),C.createElement("div",{className:"anatomy-content"},C.createElement("div",{className:"figure-wrap"},C.createElement(jm,{selected:s,onSelect:e,outfit:t}),C.createElement("div",{className:"figure-hint"},C.createElement("span",{className:"hint-dot"})," Kéo mô hình để xem mọi góc")),C.createElement("div",{className:"muscle-list"},uh.map(k=>C.createElement("button",{key:k.id,className:`muscle-item ${s===k.id?"active":""}`,onClick:()=>e(k.id)},C.createElement("span",{className:"muscle-icon"},k.icon),C.createElement("span",{className:"muscle-copy"},C.createElement("strong",null,k.label),C.createElement("small",null,k.en)),C.createElement(Nu,{size:16}))))),C.createElement("div",{className:"anatomy-footer"},C.createElement("div",{className:"info-icon"},C.createElement(B_,{size:17})),C.createElement("span",null,"Chọn một nhóm cơ để xem bài tập gợi ý dành cho bạn."))),C.createElement("section",{className:"suggestions-panel panel"},C.createElement("div",{className:"suggestion-head"},C.createElement("div",null,C.createElement("div",{className:"section-kicker"},"GỢI Ý CHO BẠN"),C.createElement("h2",null,R.label,C.createElement("span",{className:"exercise-count"},H.length," bài"))),C.createElement("div",{className:"target-icon"},C.createElement(fh,{size:19}))),C.createElement("p",{className:"suggestion-subtitle"},"Bài tập tại nhà · Không cần phòng gym"),C.createElement("div",{className:"suggestion-controls"},C.createElement("label",{className:"search-box"},C.createElement(Jp,{size:16}),C.createElement("input",{value:o,onChange:k=>c(k.target.value),placeholder:"Tìm bài tập..."}),C.createElement("kbd",null,"⌘ K")),C.createElement("select",{value:L,onChange:k=>M(k.target.value),"aria-label":"Lọc theo độ khó"},C.createElement("option",null,"Tất cả"),C.createElement("option",null,"Cơ bản"),C.createElement("option",null,"Dễ"),C.createElement("option",null,"Trung bình"))),C.createElement("div",{className:"exercise-list"},H.length?H.map((k,ae)=>{const K=u.some(ee=>ee.name===k.name);return C.createElement("article",{className:"exercise-card",key:k.name},C.createElement("div",{className:"exercise-index"},"0",ae+1),C.createElement("button",{className:"exercise-details-button",onClick:()=>N({...k,group:R.label}),"aria-label":`Xem chi tiết bài ${k.name}`},C.createElement("div",{className:"exercise-body"},C.createElement("div",{className:"exercise-title-row"},C.createElement("h3",null,k.name),C.createElement("span",{className:`level level-${k.level==="Trung bình"?"mid":"easy"}`},k.level)),C.createElement("p",null,k.detail),C.createElement("div",{className:"exercise-meta"},C.createElement("span",null,C.createElement(nr,{size:13}),k.sets),C.createElement("span",null,C.createElement(Va,{size:13}),k.time)),C.createElement("div",{className:"equipment-label"},k.equipment))),C.createElement("button",{className:`add-exercise ${K?"added":""}`,onClick:()=>Z(k),"aria-label":K?"Xóa khỏi danh sách tập":"Thêm vào danh sách tập"},K?C.createElement(ol,{size:17}):C.createElement(Du,{size:18})))}):C.createElement("div",{className:"empty-state"},C.createElement(Jp,{size:23}),C.createElement("strong",null,"Chưa tìm thấy bài tập"),C.createElement("span",null,"Thử từ khóa khác hoặc đổi bộ lọc nhé."))),C.createElement("button",{className:"see-all",onClick:()=>S(`Đang hiển thị gợi ý cho nhóm cơ ${R.label}`)},"Khám phá nhóm cơ ",R.label,C.createElement(Ga,{size:16})))),C.createElement("section",{className:"bottom-row"},C.createElement("div",{className:"saved-panel panel"},C.createElement("div",{className:"saved-title"},C.createElement("div",{className:"saved-icon"},C.createElement(nr,{size:16})),C.createElement("div",null,C.createElement("h3",null,"Danh sách tập của bạn"),C.createElement("p",null,"Các bài tập bạn đã chọn cho buổi tập")),C.createElement("span",{className:"saved-count"},u.length)),u.length?C.createElement("div",{className:"saved-chips"},u.slice(0,4).map(k=>C.createElement("span",{key:k.name},k.name,C.createElement("button",{onClick:()=>Z(k),"aria-label":`Xóa ${k.name}`},C.createElement(Lu,{size:12})))),u.length>4&&C.createElement("span",{className:"more-chip"},"+",u.length-4," bài khác")):C.createElement("div",{className:"saved-empty"},"Nhấn ",C.createElement("span",{className:"plus-inline"},C.createElement(Du,{size:12}))," ở bài tập gợi ý để thêm vào danh sách.")),C.createElement("div",{className:"session-card"},C.createElement("div",{className:"session-symbol"},C.createElement(J_,{size:19})),C.createElement("div",{className:"session-copy"},C.createElement("strong",null,x?"Buổi tập đang diễn ra":"Sẵn sàng bắt đầu?"),C.createElement("span",null,x?`${x.exercises.length} bài tập đang thực hiện`:u.length?`${u.length} bài tập đã được chọn`:"Chọn bài tập để lên kế hoạch buổi tập")),C.createElement("button",{onClick:()=>x?F("Tổng quan"):u.length?J(u):S("Hãy thêm ít nhất một bài tập trước nhé")},x?"Tiếp tục":u.length?"Bắt đầu tập":"Tạo buổi tập"," ",C.createElement(Ga,{size:15})))),C.createElement("footer",{className:"page-footer"},C.createElement("span",null,"FITBODY ",C.createElement("span",{className:"footer-separator"},"·")," Tập luyện theo cách của bạn"),C.createElement("span",null,C.createElement("span",{className:"footer-dot"})," Lưu tự động trên thiết bị"))))),v&&C.createElement("div",{className:"exercise-modal-backdrop",onMouseDown:k=>{k.target===k.currentTarget&&X()}},C.createElement("section",{className:"exercise-modal outfit-modal",role:"dialog","aria-modal":"true","aria-labelledby":"outfit-modal-title"},C.createElement("button",{className:"exercise-modal-close",onClick:X,"aria-label":"Đóng tủ trang phục"},C.createElement(Lu,{size:19})),C.createElement("div",{className:"section-kicker"},"TÙY CHỈNH NHÂN VẬT"),C.createElement("h2",{id:"outfit-modal-title"},"Tủ trang phục"),C.createElement("p",{className:"outfit-modal-description"},"Chọn trang phục cho chàng trai FITBODY. Bộ đồ của bạn sẽ được lưu tự động."),C.createElement("div",{className:"wardrobe-layout"},C.createElement("div",{className:"wardrobe-preview"},C.createElement("div",{className:"figure-label"},"XEM TRƯỚC"),C.createElement(jm,{selected:s,onSelect:e,outfit:t,selectable:!1})),C.createElement("div",{className:"wardrobe-options"},hh.map(k=>C.createElement("button",{key:k.id,className:`outfit-option ${t===k.id?"active":""}`,onClick:()=>r(k.id),"aria-pressed":t===k.id},C.createElement("span",{className:"outfit-option-icon"},C.createElement(rg,{size:17})),C.createElement("span",{className:"outfit-option-copy"},C.createElement("strong",null,k.label),C.createElement("small",null,t===k.id?"Đang mặc":"Chọn trang phục")),t===k.id&&C.createElement(ol,{size:16}))))),C.createElement("button",{className:"modal-save-button",onClick:X},"Hoàn tất"))),E&&C.createElement("div",{className:"exercise-modal-backdrop",onMouseDown:k=>{k.target===k.currentTarget&&N(null)}},C.createElement("section",{className:"exercise-modal",role:"dialog","aria-modal":"true","aria-labelledby":"exercise-modal-title"},C.createElement("button",{className:"exercise-modal-close",onClick:()=>N(null),"aria-label":"Đóng chi tiết bài tập"},C.createElement(Lu,{size:19})),C.createElement("div",{className:"section-kicker"},"CHI TIẾT BÀI TẬP · ",E.group.toUpperCase()),C.createElement("h2",{id:"exercise-modal-title"},E.name),C.createElement("div",{className:"exercise-modal-meta"},C.createElement("span",null,C.createElement(nr,{size:14}),E.sets),C.createElement("span",null,C.createElement(Va,{size:14}),E.time),C.createElement("span",null,E.level)),C.createElement("div",{className:"exercise-modal-section"},C.createElement("h3",null,"Mô tả bài tập"),C.createElement("p",null,E.description||O1[E.name])),C.createElement("div",{className:"exercise-modal-section"},C.createElement("h3",null,"Nhóm cơ tác động"),C.createElement("div",{className:"muscle-tags"},E.detail.split(" · ").map(k=>C.createElement("span",{key:k},k)))),C.createElement("div",{className:"exercise-modal-section"},C.createElement("h3",null,"Dụng cụ"),C.createElement("p",null,E.equipment)),C.createElement("div",{className:"exercise-modal-section video-guides"},C.createElement("h3",null,C.createElement(j_,{size:17})," Video hướng dẫn trên YouTube"),C.createElement("div",{className:"video-guide-links"},[{label:"Hướng dẫn tiếng Việt",query:`${E.name} hướng dẫn tập đúng kỹ thuật`},{label:"Video hướng dẫn kỹ thuật",query:`${E.name} exercise tutorial proper form`}].map(({label:k,query:ae})=>C.createElement("a",{key:k,href:`https://www.youtube.com/results?search_query=${encodeURIComponent(ae)}`,target:"_blank",rel:"noreferrer"},C.createElement("span",{className:"video-play"},"▶"),C.createElement("span",null,k,C.createElement("small",null,"Mở kết quả video trên YouTube")),C.createElement(X_,{size:15}))))),C.createElement("button",{className:"modal-save-button",onClick:()=>Z(E)},u.some(k=>k.name===E.name)?C.createElement(ol,{size:16}):C.createElement(Du,{size:16}),u.some(k=>k.name===E.name)?"Đã thêm vào danh sách tập":"Thêm vào danh sách tập"))),g&&C.createElement("div",{className:"toast"},C.createElement(ol,{size:16}),g))}U_.createRoot(document.getElementById("root")).render(C.createElement(C.StrictMode,null,C.createElement(B1,null)));
