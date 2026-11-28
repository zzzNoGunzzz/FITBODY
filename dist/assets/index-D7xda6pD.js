(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const u of c.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(o){if(o.ep)return;o.ep=!0;const c=t(o);fetch(o.href,c)}})();function E_(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Eu={exports:{}},pt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bp;function T_(){if(Bp)return pt;Bp=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),c=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),S=Symbol.iterator;function g(D){return D===null||typeof D!="object"?null:(D=S&&D[S]||D["@@iterator"],typeof D=="function"?D:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,N={};function y(D,ie,Ne){this.props=D,this.context=ie,this.refs=N,this.updater=Ne||M}y.prototype.isReactComponent={},y.prototype.setState=function(D,ie){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,ie,"setState")},y.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function v(){}v.prototype=y.prototype;function P(D,ie,Ne){this.props=D,this.context=ie,this.refs=N,this.updater=Ne||M}var F=P.prototype=new v;F.constructor=P,w(F,y.prototype),F.isPureReactComponent=!0;var R=Array.isArray,I=Object.prototype.hasOwnProperty,C={current:null},x={key:!0,ref:!0,__self:!0,__source:!0};function b(D,ie,Ne){var se,ge={},Me=null,Ue=null;if(ie!=null)for(se in ie.ref!==void 0&&(Ue=ie.ref),ie.key!==void 0&&(Me=""+ie.key),ie)I.call(ie,se)&&!x.hasOwnProperty(se)&&(ge[se]=ie[se]);var _e=arguments.length-2;if(_e===1)ge.children=Ne;else if(1<_e){for(var ze=Array(_e),yt=0;yt<_e;yt++)ze[yt]=arguments[yt+2];ge.children=ze}if(D&&D.defaultProps)for(se in _e=D.defaultProps,_e)ge[se]===void 0&&(ge[se]=_e[se]);return{$$typeof:s,type:D,key:Me,ref:Ue,props:ge,_owner:C.current}}function W(D,ie){return{$$typeof:s,type:D.type,key:ie,ref:D.ref,props:D.props,_owner:D._owner}}function z(D){return typeof D=="object"&&D!==null&&D.$$typeof===s}function V(D){var ie={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(Ne){return ie[Ne]})}var $=/\/+/g;function J(D,ie){return typeof D=="object"&&D!==null&&D.key!=null?V(""+D.key):ie.toString(36)}function B(D,ie,Ne,se,ge){var Me=typeof D;(Me==="undefined"||Me==="boolean")&&(D=null);var Ue=!1;if(D===null)Ue=!0;else switch(Me){case"string":case"number":Ue=!0;break;case"object":switch(D.$$typeof){case s:case e:Ue=!0}}if(Ue)return Ue=D,ge=ge(Ue),D=se===""?"."+J(Ue,0):se,R(ge)?(Ne="",D!=null&&(Ne=D.replace($,"$&/")+"/"),B(ge,ie,Ne,"",function(yt){return yt})):ge!=null&&(z(ge)&&(ge=W(ge,Ne+(!ge.key||Ue&&Ue.key===ge.key?"":(""+ge.key).replace($,"$&/")+"/")+D)),ie.push(ge)),1;if(Ue=0,se=se===""?".":se+":",R(D))for(var _e=0;_e<D.length;_e++){Me=D[_e];var ze=se+J(Me,_e);Ue+=B(Me,ie,Ne,ze,ge)}else if(ze=g(D),typeof ze=="function")for(D=ze.call(D),_e=0;!(Me=D.next()).done;)Me=Me.value,ze=se+J(Me,_e++),Ue+=B(Me,ie,Ne,ze,ge);else if(Me==="object")throw ie=String(D),Error("Objects are not valid as a React child (found: "+(ie==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":ie)+"). If you meant to render a collection of children, use an array instead.");return Ue}function ae(D,ie,Ne){if(D==null)return D;var se=[],ge=0;return B(D,se,"","",function(Me){return ie.call(Ne,Me,ge++)}),se}function ue(D){if(D._status===-1){var ie=D._result;ie=ie(),ie.then(function(Ne){(D._status===0||D._status===-1)&&(D._status=1,D._result=Ne)},function(Ne){(D._status===0||D._status===-1)&&(D._status=2,D._result=Ne)}),D._status===-1&&(D._status=0,D._result=ie)}if(D._status===1)return D._result.default;throw D._result}var K={current:null},j={transition:null},Y={ReactCurrentDispatcher:K,ReactCurrentBatchConfig:j,ReactCurrentOwner:C};function Z(){throw Error("act(...) is not supported in production builds of React.")}return pt.Children={map:ae,forEach:function(D,ie,Ne){ae(D,function(){ie.apply(this,arguments)},Ne)},count:function(D){var ie=0;return ae(D,function(){ie++}),ie},toArray:function(D){return ae(D,function(ie){return ie})||[]},only:function(D){if(!z(D))throw Error("React.Children.only expected to receive a single React element child.");return D}},pt.Component=y,pt.Fragment=t,pt.Profiler=o,pt.PureComponent=P,pt.StrictMode=r,pt.Suspense=m,pt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Y,pt.act=Z,pt.cloneElement=function(D,ie,Ne){if(D==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+D+".");var se=w({},D.props),ge=D.key,Me=D.ref,Ue=D._owner;if(ie!=null){if(ie.ref!==void 0&&(Me=ie.ref,Ue=C.current),ie.key!==void 0&&(ge=""+ie.key),D.type&&D.type.defaultProps)var _e=D.type.defaultProps;for(ze in ie)I.call(ie,ze)&&!x.hasOwnProperty(ze)&&(se[ze]=ie[ze]===void 0&&_e!==void 0?_e[ze]:ie[ze])}var ze=arguments.length-2;if(ze===1)se.children=Ne;else if(1<ze){_e=Array(ze);for(var yt=0;yt<ze;yt++)_e[yt]=arguments[yt+2];se.children=_e}return{$$typeof:s,type:D.type,key:ge,ref:Me,props:se,_owner:Ue}},pt.createContext=function(D){return D={$$typeof:u,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},D.Provider={$$typeof:c,_context:D},D.Consumer=D},pt.createElement=b,pt.createFactory=function(D){var ie=b.bind(null,D);return ie.type=D,ie},pt.createRef=function(){return{current:null}},pt.forwardRef=function(D){return{$$typeof:d,render:D}},pt.isValidElement=z,pt.lazy=function(D){return{$$typeof:_,_payload:{_status:-1,_result:D},_init:ue}},pt.memo=function(D,ie){return{$$typeof:p,type:D,compare:ie===void 0?null:ie}},pt.startTransition=function(D){var ie=j.transition;j.transition={};try{D()}finally{j.transition=ie}},pt.unstable_act=Z,pt.useCallback=function(D,ie){return K.current.useCallback(D,ie)},pt.useContext=function(D){return K.current.useContext(D)},pt.useDebugValue=function(){},pt.useDeferredValue=function(D){return K.current.useDeferredValue(D)},pt.useEffect=function(D,ie){return K.current.useEffect(D,ie)},pt.useId=function(){return K.current.useId()},pt.useImperativeHandle=function(D,ie,Ne){return K.current.useImperativeHandle(D,ie,Ne)},pt.useInsertionEffect=function(D,ie){return K.current.useInsertionEffect(D,ie)},pt.useLayoutEffect=function(D,ie){return K.current.useLayoutEffect(D,ie)},pt.useMemo=function(D,ie){return K.current.useMemo(D,ie)},pt.useReducer=function(D,ie,Ne){return K.current.useReducer(D,ie,Ne)},pt.useRef=function(D){return K.current.useRef(D)},pt.useState=function(D){return K.current.useState(D)},pt.useSyncExternalStore=function(D,ie,Ne){return K.current.useSyncExternalStore(D,ie,Ne)},pt.useTransition=function(){return K.current.useTransition()},pt.version="18.3.1",pt}var zp;function Qm(){return zp||(zp=1,Eu.exports=T_()),Eu.exports}var It=Qm();const k=E_(It);var il={},Tu={exports:{}},Wn={},wu={exports:{}},Au={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hp;function w_(){return Hp||(Hp=1,(function(s){function e(j,Y){var Z=j.length;j.push(Y);e:for(;0<Z;){var D=Z-1>>>1,ie=j[D];if(0<o(ie,Y))j[D]=Y,j[Z]=ie,Z=D;else break e}}function t(j){return j.length===0?null:j[0]}function r(j){if(j.length===0)return null;var Y=j[0],Z=j.pop();if(Z!==Y){j[0]=Z;e:for(var D=0,ie=j.length,Ne=ie>>>1;D<Ne;){var se=2*(D+1)-1,ge=j[se],Me=se+1,Ue=j[Me];if(0>o(ge,Z))Me<ie&&0>o(Ue,ge)?(j[D]=Ue,j[Me]=Z,D=Me):(j[D]=ge,j[se]=Z,D=se);else if(Me<ie&&0>o(Ue,Z))j[D]=Ue,j[Me]=Z,D=Me;else break e}}return Y}function o(j,Y){var Z=j.sortIndex-Y.sortIndex;return Z!==0?Z:j.id-Y.id}if(typeof performance=="object"&&typeof performance.now=="function"){var c=performance;s.unstable_now=function(){return c.now()}}else{var u=Date,d=u.now();s.unstable_now=function(){return u.now()-d}}var m=[],p=[],_=1,S=null,g=3,M=!1,w=!1,N=!1,y=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function F(j){for(var Y=t(p);Y!==null;){if(Y.callback===null)r(p);else if(Y.startTime<=j)r(p),Y.sortIndex=Y.expirationTime,e(m,Y);else break;Y=t(p)}}function R(j){if(N=!1,F(j),!w)if(t(m)!==null)w=!0,ue(I);else{var Y=t(p);Y!==null&&K(R,Y.startTime-j)}}function I(j,Y){w=!1,N&&(N=!1,v(b),b=-1),M=!0;var Z=g;try{for(F(Y),S=t(m);S!==null&&(!(S.expirationTime>Y)||j&&!V());){var D=S.callback;if(typeof D=="function"){S.callback=null,g=S.priorityLevel;var ie=D(S.expirationTime<=Y);Y=s.unstable_now(),typeof ie=="function"?S.callback=ie:S===t(m)&&r(m),F(Y)}else r(m);S=t(m)}if(S!==null)var Ne=!0;else{var se=t(p);se!==null&&K(R,se.startTime-Y),Ne=!1}return Ne}finally{S=null,g=Z,M=!1}}var C=!1,x=null,b=-1,W=5,z=-1;function V(){return!(s.unstable_now()-z<W)}function $(){if(x!==null){var j=s.unstable_now();z=j;var Y=!0;try{Y=x(!0,j)}finally{Y?J():(C=!1,x=null)}}else C=!1}var J;if(typeof P=="function")J=function(){P($)};else if(typeof MessageChannel<"u"){var B=new MessageChannel,ae=B.port2;B.port1.onmessage=$,J=function(){ae.postMessage(null)}}else J=function(){y($,0)};function ue(j){x=j,C||(C=!0,J())}function K(j,Y){b=y(function(){j(s.unstable_now())},Y)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(j){j.callback=null},s.unstable_continueExecution=function(){w||M||(w=!0,ue(I))},s.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):W=0<j?Math.floor(1e3/j):5},s.unstable_getCurrentPriorityLevel=function(){return g},s.unstable_getFirstCallbackNode=function(){return t(m)},s.unstable_next=function(j){switch(g){case 1:case 2:case 3:var Y=3;break;default:Y=g}var Z=g;g=Y;try{return j()}finally{g=Z}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(j,Y){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var Z=g;g=j;try{return Y()}finally{g=Z}},s.unstable_scheduleCallback=function(j,Y,Z){var D=s.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?D+Z:D):Z=D,j){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=Z+ie,j={id:_++,callback:Y,priorityLevel:j,startTime:Z,expirationTime:ie,sortIndex:-1},Z>D?(j.sortIndex=Z,e(p,j),t(m)===null&&j===t(p)&&(N?(v(b),b=-1):N=!0,K(R,Z-D))):(j.sortIndex=ie,e(m,j),w||M||(w=!0,ue(I))),j},s.unstable_shouldYield=V,s.unstable_wrapCallback=function(j){var Y=g;return function(){var Z=g;g=Y;try{return j.apply(this,arguments)}finally{g=Z}}}})(Au)),Au}var Gp;function A_(){return Gp||(Gp=1,wu.exports=w_()),wu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vp;function C_(){if(Vp)return Wn;Vp=1;var s=Qm(),e=A_();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function c(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),m=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,_={},S={};function g(n){return m.call(S,n)?!0:m.call(_,n)?!1:p.test(n)?S[n]=!0:(_[n]=!0,!1)}function M(n,i,a,l){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return l?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function w(n,i,a,l){if(i===null||typeof i>"u"||M(n,i,a,l))return!0;if(l)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function N(n,i,a,l,h,f,E){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=l,this.attributeNamespace=h,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=f,this.removeEmptyString=E}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){y[n]=new N(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];y[i]=new N(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){y[n]=new N(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){y[n]=new N(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){y[n]=new N(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){y[n]=new N(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){y[n]=new N(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){y[n]=new N(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){y[n]=new N(n,5,!1,n.toLowerCase(),null,!1,!1)});var v=/[\-:]([a-z])/g;function P(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(v,P);y[i]=new N(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(v,P);y[i]=new N(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(v,P);y[i]=new N(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){y[n]=new N(n,1,!1,n.toLowerCase(),null,!1,!1)}),y.xlinkHref=new N("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){y[n]=new N(n,1,!1,n.toLowerCase(),null,!0,!0)});function F(n,i,a,l){var h=y.hasOwnProperty(i)?y[i]:null;(h!==null?h.type!==0:l||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(w(i,a,h,l)&&(a=null),l||h===null?g(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):h.mustUseProperty?n[h.propertyName]=a===null?h.type===3?!1:"":a:(i=h.attributeName,l=h.attributeNamespace,a===null?n.removeAttribute(i):(h=h.type,a=h===3||h===4&&a===!0?"":""+a,l?n.setAttributeNS(l,i,a):n.setAttribute(i,a))))}var R=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,I=Symbol.for("react.element"),C=Symbol.for("react.portal"),x=Symbol.for("react.fragment"),b=Symbol.for("react.strict_mode"),W=Symbol.for("react.profiler"),z=Symbol.for("react.provider"),V=Symbol.for("react.context"),$=Symbol.for("react.forward_ref"),J=Symbol.for("react.suspense"),B=Symbol.for("react.suspense_list"),ae=Symbol.for("react.memo"),ue=Symbol.for("react.lazy"),K=Symbol.for("react.offscreen"),j=Symbol.iterator;function Y(n){return n===null||typeof n!="object"?null:(n=j&&n[j]||n["@@iterator"],typeof n=="function"?n:null)}var Z=Object.assign,D;function ie(n){if(D===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);D=i&&i[1]||""}return`
`+D+n}var Ne=!1;function se(n,i){if(!n||Ne)return"";Ne=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ce){var l=ce}Reflect.construct(n,[],i)}else{try{i.call()}catch(ce){l=ce}n.call(i.prototype)}else{try{throw Error()}catch(ce){l=ce}n()}}catch(ce){if(ce&&l&&typeof ce.stack=="string"){for(var h=ce.stack.split(`
`),f=l.stack.split(`
`),E=h.length-1,U=f.length-1;1<=E&&0<=U&&h[E]!==f[U];)U--;for(;1<=E&&0<=U;E--,U--)if(h[E]!==f[U]){if(E!==1||U!==1)do if(E--,U--,0>U||h[E]!==f[U]){var G=`
`+h[E].replace(" at new "," at ");return n.displayName&&G.includes("<anonymous>")&&(G=G.replace("<anonymous>",n.displayName)),G}while(1<=E&&0<=U);break}}}finally{Ne=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?ie(n):""}function ge(n){switch(n.tag){case 5:return ie(n.type);case 16:return ie("Lazy");case 13:return ie("Suspense");case 19:return ie("SuspenseList");case 0:case 2:case 15:return n=se(n.type,!1),n;case 11:return n=se(n.type.render,!1),n;case 1:return n=se(n.type,!0),n;default:return""}}function Me(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case x:return"Fragment";case C:return"Portal";case W:return"Profiler";case b:return"StrictMode";case J:return"Suspense";case B:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case V:return(n.displayName||"Context")+".Consumer";case z:return(n._context.displayName||"Context")+".Provider";case $:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ae:return i=n.displayName||null,i!==null?i:Me(n.type)||"Memo";case ue:i=n._payload,n=n._init;try{return Me(n(i))}catch{}}return null}function Ue(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Me(i);case 8:return i===b?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function _e(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function ze(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function yt(n){var i=ze(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),l=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var h=a.get,f=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return h.call(this)},set:function(E){l=""+E,f.call(this,E)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return l},setValue:function(E){l=""+E},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function je(n){n._valueTracker||(n._valueTracker=yt(n))}function Mt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),l="";return n&&(l=ze(n)?n.checked?"true":"false":n.value),n=l,n!==a?(i.setValue(n),!0):!1}function Et(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function ht(n,i){var a=i.checked;return Z({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function tn(n,i){var a=i.defaultValue==null?"":i.defaultValue,l=i.checked!=null?i.checked:i.defaultChecked;a=_e(i.value!=null?i.value:a),n._wrapperState={initialChecked:l,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function $t(n,i){i=i.checked,i!=null&&F(n,"checked",i,!1)}function pn(n,i){$t(n,i);var a=_e(i.value),l=i.type;if(a!=null)l==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(l==="submit"||l==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?kn(n,i.type,a):i.hasOwnProperty("defaultValue")&&kn(n,i.type,_e(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Ut(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var l=i.type;if(!(l!=="submit"&&l!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function kn(n,i,a){(i!=="number"||Et(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var zt=Array.isArray;function sn(n,i,a,l){if(n=n.options,i){i={};for(var h=0;h<a.length;h++)i["$"+a[h]]=!0;for(a=0;a<n.length;a++)h=i.hasOwnProperty("$"+n[a].value),n[a].selected!==h&&(n[a].selected=h),h&&l&&(n[a].defaultSelected=!0)}else{for(a=""+_e(a),i=null,h=0;h<n.length;h++){if(n[h].value===a){n[h].selected=!0,l&&(n[h].defaultSelected=!0);return}i!==null||n[h].disabled||(i=n[h])}i!==null&&(i.selected=!0)}}function Tn(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return Z({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Ln(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(zt(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:_e(a)}}function q(n,i){var a=_e(i.value),l=_e(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),l!=null&&(n.defaultValue=""+l)}function Dn(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function Lt(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Nt(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?Lt(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var De,Zt=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,l,h){MSApp.execUnsafeLocalFunction(function(){return n(i,a,l,h)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(De=De||document.createElement("div"),De.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=De.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function Je(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var nt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},L=["Webkit","ms","Moz","O"];Object.keys(nt).forEach(function(n){L.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),nt[i]=nt[n]})});function T(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||nt.hasOwnProperty(n)&&nt[n]?(""+i).trim():i+"px"}function te(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var l=a.indexOf("--")===0,h=T(a,i[a],l);a==="float"&&(a="cssFloat"),l?n.setProperty(a,h):n[a]=h}}var Se=Z({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function me(n,i){if(i){if(Se[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function Ce(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pe=null;function de(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var fe=null,we=null,O=null;function pe(n){if(n=_a(n)){if(typeof fe!="function")throw Error(t(280));var i=n.stateNode;i&&(i=vo(i),fe(n.stateNode,n.type,i))}}function he(n){we?O?O.push(n):O=[n]:we=n}function be(){if(we){var n=we,i=O;if(O=we=null,pe(n),i)for(n=0;n<i.length;n++)pe(i[n])}}function Te(n,i){return n(i)}function Re(){}var Ke=!1;function ct(n,i,a){if(Ke)return n(i,a);Ke=!0;try{return Te(n,i,a)}finally{Ke=!1,(we!==null||O!==null)&&(Re(),be())}}function ye(n,i){var a=n.stateNode;if(a===null)return null;var l=vo(a);if(l===null)return null;a=l[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(n=n.type,l=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!l;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var Qe=!1;if(d)try{var st={};Object.defineProperty(st,"passive",{get:function(){Qe=!0}}),window.addEventListener("test",st,st),window.removeEventListener("test",st,st)}catch{Qe=!1}function Oe(n,i,a,l,h,f,E,U,G){var ce=Array.prototype.slice.call(arguments,3);try{i.apply(a,ce)}catch(xe){this.onError(xe)}}var _t=!1,Xt=null,$n=!1,rs=null,Qs={onError:function(n){_t=!0,Xt=n}};function Yl(n,i,a,l,h,f,E,U,G){_t=!1,Xt=null,Oe.apply(Qs,arguments)}function Ja(n,i,a,l,h,f,E,U,G){if(Yl.apply(this,arguments),_t){if(_t){var ce=Xt;_t=!1,Xt=null}else throw Error(t(198));$n||($n=!0,rs=ce)}}function wi(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function Ai(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function ss(n){if(wi(n)!==n)throw Error(t(188))}function ja(n){var i=n.alternate;if(!i){if(i=wi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,l=i;;){var h=a.return;if(h===null)break;var f=h.alternate;if(f===null){if(l=h.return,l!==null){a=l;continue}break}if(h.child===f.child){for(f=h.child;f;){if(f===a)return ss(h),n;if(f===l)return ss(h),i;f=f.sibling}throw Error(t(188))}if(a.return!==l.return)a=h,l=f;else{for(var E=!1,U=h.child;U;){if(U===a){E=!0,a=h,l=f;break}if(U===l){E=!0,l=h,a=f;break}U=U.sibling}if(!E){for(U=f.child;U;){if(U===a){E=!0,a=f,l=h;break}if(U===l){E=!0,l=f,a=h;break}U=U.sibling}if(!E)throw Error(t(189))}}if(a.alternate!==l)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function Js(n){return n=ja(n),n!==null?Fr(n):null}function Fr(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Fr(n);if(i!==null)return i;n=n.sibling}return null}var js=e.unstable_scheduleCallback,ea=e.unstable_cancelCallback,Or=e.unstable_shouldYield,Kl=e.unstable_requestPaint,Ht=e.unstable_now,eo=e.unstable_getCurrentPriorityLevel,ta=e.unstable_ImmediatePriority,to=e.unstable_UserBlockingPriority,as=e.unstable_NormalPriority,no=e.unstable_LowPriority,A=e.unstable_IdlePriority,H=null,oe=null;function ee(n){if(oe&&typeof oe.onCommitFiberRoot=="function")try{oe.onCommitFiberRoot(H,n,void 0,(n.current.flags&128)===128)}catch{}}var Q=Math.clz32?Math.clz32:Le,Ie=Math.log,He=Math.LN2;function Le(n){return n>>>=0,n===0?32:31-(Ie(n)/He|0)|0}var Fe=64,Ve=4194304;function it(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function ut(n,i){var a=n.pendingLanes;if(a===0)return 0;var l=0,h=n.suspendedLanes,f=n.pingedLanes,E=a&268435455;if(E!==0){var U=E&~h;U!==0?l=it(U):(f&=E,f!==0&&(l=it(f)))}else E=a&~h,E!==0?l=it(E):f!==0&&(l=it(f));if(l===0)return 0;if(i!==0&&i!==l&&(i&h)===0&&(h=l&-l,f=i&-i,h>=f||h===16&&(f&4194240)!==0))return i;if((l&4)!==0&&(l|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=l;0<i;)a=31-Q(i),h=1<<a,l|=n[a],i&=~h;return l}function We(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ft(n,i){for(var a=n.suspendedLanes,l=n.pingedLanes,h=n.expirationTimes,f=n.pendingLanes;0<f;){var E=31-Q(f),U=1<<E,G=h[E];G===-1?((U&a)===0||(U&l)!==0)&&(h[E]=We(U,i)):G<=i&&(n.expiredLanes|=U),f&=~U}}function Gt(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function bt(){var n=Fe;return Fe<<=1,(Fe&4194240)===0&&(Fe=64),n}function Ct(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function Qt(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-Q(i),n[i]=a}function Xe(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var l=n.eventTimes;for(n=n.expirationTimes;0<a;){var h=31-Q(a),f=1<<h;i[h]=0,l[h]=-1,n[h]=-1,a&=~f}}function an(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var l=31-Q(a),h=1<<l;h&i|n[l]&i&&(n[l]|=i),a&=~h}}var $e=0;function Ci(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var on,ar,hi,Ri,gt,jt=!1,wn=[],Tt=null,Dt=null,mn=null,or=new Map,na=new Map,lr=[],Xg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Sd(n,i){switch(n){case"focusin":case"focusout":Tt=null;break;case"dragenter":case"dragleave":Dt=null;break;case"mouseover":case"mouseout":mn=null;break;case"pointerover":case"pointerout":or.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":na.delete(i.pointerId)}}function ia(n,i,a,l,h,f){return n===null||n.nativeEvent!==f?(n={blockedOn:i,domEventName:a,eventSystemFlags:l,nativeEvent:f,targetContainers:[h]},i!==null&&(i=_a(i),i!==null&&ar(i)),n):(n.eventSystemFlags|=l,i=n.targetContainers,h!==null&&i.indexOf(h)===-1&&i.push(h),n)}function qg(n,i,a,l,h){switch(i){case"focusin":return Tt=ia(Tt,n,i,a,l,h),!0;case"dragenter":return Dt=ia(Dt,n,i,a,l,h),!0;case"mouseover":return mn=ia(mn,n,i,a,l,h),!0;case"pointerover":var f=h.pointerId;return or.set(f,ia(or.get(f)||null,n,i,a,l,h)),!0;case"gotpointercapture":return f=h.pointerId,na.set(f,ia(na.get(f)||null,n,i,a,l,h)),!0}return!1}function Md(n){var i=kr(n.target);if(i!==null){var a=wi(i);if(a!==null){if(i=a.tag,i===13){if(i=Ai(a),i!==null){n.blockedOn=i,gt(n.priority,function(){hi(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function io(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=Zl(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var l=new a.constructor(a.type,a);Pe=l,a.target.dispatchEvent(l),Pe=null}else return i=_a(a),i!==null&&ar(i),n.blockedOn=a,!1;i.shift()}return!0}function Ed(n,i,a){io(n)&&a.delete(i)}function Yg(){jt=!1,Tt!==null&&io(Tt)&&(Tt=null),Dt!==null&&io(Dt)&&(Dt=null),mn!==null&&io(mn)&&(mn=null),or.forEach(Ed),na.forEach(Ed)}function ra(n,i){n.blockedOn===i&&(n.blockedOn=null,jt||(jt=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Yg)))}function sa(n){function i(h){return ra(h,n)}if(0<wn.length){ra(wn[0],n);for(var a=1;a<wn.length;a++){var l=wn[a];l.blockedOn===n&&(l.blockedOn=null)}}for(Tt!==null&&ra(Tt,n),Dt!==null&&ra(Dt,n),mn!==null&&ra(mn,n),or.forEach(i),na.forEach(i),a=0;a<lr.length;a++)l=lr[a],l.blockedOn===n&&(l.blockedOn=null);for(;0<lr.length&&(a=lr[0],a.blockedOn===null);)Md(a),a.blockedOn===null&&lr.shift()}var os=R.ReactCurrentBatchConfig,ro=!0;function Kg(n,i,a,l){var h=$e,f=os.transition;os.transition=null;try{$e=1,$l(n,i,a,l)}finally{$e=h,os.transition=f}}function $g(n,i,a,l){var h=$e,f=os.transition;os.transition=null;try{$e=4,$l(n,i,a,l)}finally{$e=h,os.transition=f}}function $l(n,i,a,l){if(ro){var h=Zl(n,i,a,l);if(h===null)fc(n,i,l,so,a),Sd(n,l);else if(qg(h,n,i,a,l))l.stopPropagation();else if(Sd(n,l),i&4&&-1<Xg.indexOf(n)){for(;h!==null;){var f=_a(h);if(f!==null&&on(f),f=Zl(n,i,a,l),f===null&&fc(n,i,l,so,a),f===h)break;h=f}h!==null&&l.stopPropagation()}else fc(n,i,l,null,a)}}var so=null;function Zl(n,i,a,l){if(so=null,n=de(l),n=kr(n),n!==null)if(i=wi(n),i===null)n=null;else if(a=i.tag,a===13){if(n=Ai(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return so=n,null}function Td(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(eo()){case ta:return 1;case to:return 4;case as:case no:return 16;case A:return 536870912;default:return 16}default:return 16}}var cr=null,Ql=null,ao=null;function wd(){if(ao)return ao;var n,i=Ql,a=i.length,l,h="value"in cr?cr.value:cr.textContent,f=h.length;for(n=0;n<a&&i[n]===h[n];n++);var E=a-n;for(l=1;l<=E&&i[a-l]===h[f-l];l++);return ao=h.slice(n,1<l?1-l:void 0)}function oo(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function lo(){return!0}function Ad(){return!1}function Zn(n){function i(a,l,h,f,E){this._reactName=a,this._targetInst=h,this.type=l,this.nativeEvent=f,this.target=E,this.currentTarget=null;for(var U in n)n.hasOwnProperty(U)&&(a=n[U],this[U]=a?a(f):f[U]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?lo:Ad,this.isPropagationStopped=Ad,this}return Z(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=lo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=lo)},persist:function(){},isPersistent:lo}),i}var ls={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Jl=Zn(ls),aa=Z({},ls,{view:0,detail:0}),Zg=Zn(aa),jl,ec,oa,co=Z({},aa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:nc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==oa&&(oa&&n.type==="mousemove"?(jl=n.screenX-oa.screenX,ec=n.screenY-oa.screenY):ec=jl=0,oa=n),jl)},movementY:function(n){return"movementY"in n?n.movementY:ec}}),Cd=Zn(co),Qg=Z({},co,{dataTransfer:0}),Jg=Zn(Qg),jg=Z({},aa,{relatedTarget:0}),tc=Zn(jg),e0=Z({},ls,{animationName:0,elapsedTime:0,pseudoElement:0}),t0=Zn(e0),n0=Z({},ls,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),i0=Zn(n0),r0=Z({},ls,{data:0}),Rd=Zn(r0),s0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},a0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},o0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function l0(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=o0[n])?!!i[n]:!1}function nc(){return l0}var c0=Z({},aa,{key:function(n){if(n.key){var i=s0[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=oo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?a0[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:nc,charCode:function(n){return n.type==="keypress"?oo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?oo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),u0=Zn(c0),h0=Z({},co,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),bd=Zn(h0),d0=Z({},aa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:nc}),f0=Zn(d0),p0=Z({},ls,{propertyName:0,elapsedTime:0,pseudoElement:0}),m0=Zn(p0),g0=Z({},co,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),_0=Zn(g0),v0=[9,13,27,32],ic=d&&"CompositionEvent"in window,la=null;d&&"documentMode"in document&&(la=document.documentMode);var x0=d&&"TextEvent"in window&&!la,Pd=d&&(!ic||la&&8<la&&11>=la),Nd=" ",Ld=!1;function Dd(n,i){switch(n){case"keyup":return v0.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Id(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var cs=!1;function y0(n,i){switch(n){case"compositionend":return Id(i);case"keypress":return i.which!==32?null:(Ld=!0,Nd);case"textInput":return n=i.data,n===Nd&&Ld?null:n;default:return null}}function S0(n,i){if(cs)return n==="compositionend"||!ic&&Dd(n,i)?(n=wd(),ao=Ql=cr=null,cs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Pd&&i.locale!=="ko"?null:i.data;default:return null}}var M0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ud(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!M0[n.type]:i==="textarea"}function Fd(n,i,a,l){he(l),i=mo(i,"onChange"),0<i.length&&(a=new Jl("onChange","change",null,a,l),n.push({event:a,listeners:i}))}var ca=null,ua=null;function E0(n){ef(n,0)}function uo(n){var i=ps(n);if(Mt(i))return n}function T0(n,i){if(n==="change")return i}var Od=!1;if(d){var rc;if(d){var sc="oninput"in document;if(!sc){var kd=document.createElement("div");kd.setAttribute("oninput","return;"),sc=typeof kd.oninput=="function"}rc=sc}else rc=!1;Od=rc&&(!document.documentMode||9<document.documentMode)}function Bd(){ca&&(ca.detachEvent("onpropertychange",zd),ua=ca=null)}function zd(n){if(n.propertyName==="value"&&uo(ua)){var i=[];Fd(i,ua,n,de(n)),ct(E0,i)}}function w0(n,i,a){n==="focusin"?(Bd(),ca=i,ua=a,ca.attachEvent("onpropertychange",zd)):n==="focusout"&&Bd()}function A0(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return uo(ua)}function C0(n,i){if(n==="click")return uo(i)}function R0(n,i){if(n==="input"||n==="change")return uo(i)}function b0(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var di=typeof Object.is=="function"?Object.is:b0;function ha(n,i){if(di(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),l=Object.keys(i);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var h=a[l];if(!m.call(i,h)||!di(n[h],i[h]))return!1}return!0}function Hd(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Gd(n,i){var a=Hd(n);n=0;for(var l;a;){if(a.nodeType===3){if(l=n+a.textContent.length,n<=i&&l>=i)return{node:a,offset:i-n};n=l}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Hd(a)}}function Vd(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Vd(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Wd(){for(var n=window,i=Et();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Et(n.document)}return i}function ac(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function P0(n){var i=Wd(),a=n.focusedElem,l=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&Vd(a.ownerDocument.documentElement,a)){if(l!==null&&ac(a)){if(i=l.start,n=l.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var h=a.textContent.length,f=Math.min(l.start,h);l=l.end===void 0?f:Math.min(l.end,h),!n.extend&&f>l&&(h=l,l=f,f=h),h=Gd(a,f);var E=Gd(a,l);h&&E&&(n.rangeCount!==1||n.anchorNode!==h.node||n.anchorOffset!==h.offset||n.focusNode!==E.node||n.focusOffset!==E.offset)&&(i=i.createRange(),i.setStart(h.node,h.offset),n.removeAllRanges(),f>l?(n.addRange(i),n.extend(E.node,E.offset)):(i.setEnd(E.node,E.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var N0=d&&"documentMode"in document&&11>=document.documentMode,us=null,oc=null,da=null,lc=!1;function Xd(n,i,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;lc||us==null||us!==Et(l)||(l=us,"selectionStart"in l&&ac(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),da&&ha(da,l)||(da=l,l=mo(oc,"onSelect"),0<l.length&&(i=new Jl("onSelect","select",null,i,a),n.push({event:i,listeners:l}),i.target=us)))}function ho(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var hs={animationend:ho("Animation","AnimationEnd"),animationiteration:ho("Animation","AnimationIteration"),animationstart:ho("Animation","AnimationStart"),transitionend:ho("Transition","TransitionEnd")},cc={},qd={};d&&(qd=document.createElement("div").style,"AnimationEvent"in window||(delete hs.animationend.animation,delete hs.animationiteration.animation,delete hs.animationstart.animation),"TransitionEvent"in window||delete hs.transitionend.transition);function fo(n){if(cc[n])return cc[n];if(!hs[n])return n;var i=hs[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in qd)return cc[n]=i[a];return n}var Yd=fo("animationend"),Kd=fo("animationiteration"),$d=fo("animationstart"),Zd=fo("transitionend"),Qd=new Map,Jd="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ur(n,i){Qd.set(n,i),c(i,[n])}for(var uc=0;uc<Jd.length;uc++){var hc=Jd[uc],L0=hc.toLowerCase(),D0=hc[0].toUpperCase()+hc.slice(1);ur(L0,"on"+D0)}ur(Yd,"onAnimationEnd"),ur(Kd,"onAnimationIteration"),ur($d,"onAnimationStart"),ur("dblclick","onDoubleClick"),ur("focusin","onFocus"),ur("focusout","onBlur"),ur(Zd,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),c("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),c("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),c("onBeforeInput",["compositionend","keypress","textInput","paste"]),c("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var fa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),I0=new Set("cancel close invalid load scroll toggle".split(" ").concat(fa));function jd(n,i,a){var l=n.type||"unknown-event";n.currentTarget=a,Ja(l,i,void 0,n),n.currentTarget=null}function ef(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var l=n[a],h=l.event;l=l.listeners;e:{var f=void 0;if(i)for(var E=l.length-1;0<=E;E--){var U=l[E],G=U.instance,ce=U.currentTarget;if(U=U.listener,G!==f&&h.isPropagationStopped())break e;jd(h,U,ce),f=G}else for(E=0;E<l.length;E++){if(U=l[E],G=U.instance,ce=U.currentTarget,U=U.listener,G!==f&&h.isPropagationStopped())break e;jd(h,U,ce),f=G}}}if($n)throw n=rs,$n=!1,rs=null,n}function Ot(n,i){var a=i[xc];a===void 0&&(a=i[xc]=new Set);var l=n+"__bubble";a.has(l)||(tf(i,n,2,!1),a.add(l))}function dc(n,i,a){var l=0;i&&(l|=4),tf(a,n,l,i)}var po="_reactListening"+Math.random().toString(36).slice(2);function pa(n){if(!n[po]){n[po]=!0,r.forEach(function(a){a!=="selectionchange"&&(I0.has(a)||dc(a,!1,n),dc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[po]||(i[po]=!0,dc("selectionchange",!1,i))}}function tf(n,i,a,l){switch(Td(i)){case 1:var h=Kg;break;case 4:h=$g;break;default:h=$l}a=h.bind(null,i,a,n),h=void 0,!Qe||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(h=!0),l?h!==void 0?n.addEventListener(i,a,{capture:!0,passive:h}):n.addEventListener(i,a,!0):h!==void 0?n.addEventListener(i,a,{passive:h}):n.addEventListener(i,a,!1)}function fc(n,i,a,l,h){var f=l;if((i&1)===0&&(i&2)===0&&l!==null)e:for(;;){if(l===null)return;var E=l.tag;if(E===3||E===4){var U=l.stateNode.containerInfo;if(U===h||U.nodeType===8&&U.parentNode===h)break;if(E===4)for(E=l.return;E!==null;){var G=E.tag;if((G===3||G===4)&&(G=E.stateNode.containerInfo,G===h||G.nodeType===8&&G.parentNode===h))return;E=E.return}for(;U!==null;){if(E=kr(U),E===null)return;if(G=E.tag,G===5||G===6){l=f=E;continue e}U=U.parentNode}}l=l.return}ct(function(){var ce=f,xe=de(a),Ee=[];e:{var ve=Qd.get(n);if(ve!==void 0){var Be=Jl,qe=n;switch(n){case"keypress":if(oo(a)===0)break e;case"keydown":case"keyup":Be=u0;break;case"focusin":qe="focus",Be=tc;break;case"focusout":qe="blur",Be=tc;break;case"beforeblur":case"afterblur":Be=tc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Be=Cd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Be=Jg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Be=f0;break;case Yd:case Kd:case $d:Be=t0;break;case Zd:Be=m0;break;case"scroll":Be=Zg;break;case"wheel":Be=_0;break;case"copy":case"cut":case"paste":Be=i0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Be=bd}var Ye=(i&4)!==0,en=!Ye&&n==="scroll",ne=Ye?ve!==null?ve+"Capture":null:ve;Ye=[];for(var X=ce,le;X!==null;){le=X;var Ae=le.stateNode;if(le.tag===5&&Ae!==null&&(le=Ae,ne!==null&&(Ae=ye(X,ne),Ae!=null&&Ye.push(ma(X,Ae,le)))),en)break;X=X.return}0<Ye.length&&(ve=new Be(ve,qe,null,a,xe),Ee.push({event:ve,listeners:Ye}))}}if((i&7)===0){e:{if(ve=n==="mouseover"||n==="pointerover",Be=n==="mouseout"||n==="pointerout",ve&&a!==Pe&&(qe=a.relatedTarget||a.fromElement)&&(kr(qe)||qe[Gi]))break e;if((Be||ve)&&(ve=xe.window===xe?xe:(ve=xe.ownerDocument)?ve.defaultView||ve.parentWindow:window,Be?(qe=a.relatedTarget||a.toElement,Be=ce,qe=qe?kr(qe):null,qe!==null&&(en=wi(qe),qe!==en||qe.tag!==5&&qe.tag!==6)&&(qe=null)):(Be=null,qe=ce),Be!==qe)){if(Ye=Cd,Ae="onMouseLeave",ne="onMouseEnter",X="mouse",(n==="pointerout"||n==="pointerover")&&(Ye=bd,Ae="onPointerLeave",ne="onPointerEnter",X="pointer"),en=Be==null?ve:ps(Be),le=qe==null?ve:ps(qe),ve=new Ye(Ae,X+"leave",Be,a,xe),ve.target=en,ve.relatedTarget=le,Ae=null,kr(xe)===ce&&(Ye=new Ye(ne,X+"enter",qe,a,xe),Ye.target=le,Ye.relatedTarget=en,Ae=Ye),en=Ae,Be&&qe)t:{for(Ye=Be,ne=qe,X=0,le=Ye;le;le=ds(le))X++;for(le=0,Ae=ne;Ae;Ae=ds(Ae))le++;for(;0<X-le;)Ye=ds(Ye),X--;for(;0<le-X;)ne=ds(ne),le--;for(;X--;){if(Ye===ne||ne!==null&&Ye===ne.alternate)break t;Ye=ds(Ye),ne=ds(ne)}Ye=null}else Ye=null;Be!==null&&nf(Ee,ve,Be,Ye,!1),qe!==null&&en!==null&&nf(Ee,en,qe,Ye,!0)}}e:{if(ve=ce?ps(ce):window,Be=ve.nodeName&&ve.nodeName.toLowerCase(),Be==="select"||Be==="input"&&ve.type==="file")var Ze=T0;else if(Ud(ve))if(Od)Ze=R0;else{Ze=A0;var et=w0}else(Be=ve.nodeName)&&Be.toLowerCase()==="input"&&(ve.type==="checkbox"||ve.type==="radio")&&(Ze=C0);if(Ze&&(Ze=Ze(n,ce))){Fd(Ee,Ze,a,xe);break e}et&&et(n,ve,ce),n==="focusout"&&(et=ve._wrapperState)&&et.controlled&&ve.type==="number"&&kn(ve,"number",ve.value)}switch(et=ce?ps(ce):window,n){case"focusin":(Ud(et)||et.contentEditable==="true")&&(us=et,oc=ce,da=null);break;case"focusout":da=oc=us=null;break;case"mousedown":lc=!0;break;case"contextmenu":case"mouseup":case"dragend":lc=!1,Xd(Ee,a,xe);break;case"selectionchange":if(N0)break;case"keydown":case"keyup":Xd(Ee,a,xe)}var tt;if(ic)e:{switch(n){case"compositionstart":var at="onCompositionStart";break e;case"compositionend":at="onCompositionEnd";break e;case"compositionupdate":at="onCompositionUpdate";break e}at=void 0}else cs?Dd(n,a)&&(at="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(at="onCompositionStart");at&&(Pd&&a.locale!=="ko"&&(cs||at!=="onCompositionStart"?at==="onCompositionEnd"&&cs&&(tt=wd()):(cr=xe,Ql="value"in cr?cr.value:cr.textContent,cs=!0)),et=mo(ce,at),0<et.length&&(at=new Rd(at,n,null,a,xe),Ee.push({event:at,listeners:et}),tt?at.data=tt:(tt=Id(a),tt!==null&&(at.data=tt)))),(tt=x0?y0(n,a):S0(n,a))&&(ce=mo(ce,"onBeforeInput"),0<ce.length&&(xe=new Rd("onBeforeInput","beforeinput",null,a,xe),Ee.push({event:xe,listeners:ce}),xe.data=tt))}ef(Ee,i)})}function ma(n,i,a){return{instance:n,listener:i,currentTarget:a}}function mo(n,i){for(var a=i+"Capture",l=[];n!==null;){var h=n,f=h.stateNode;h.tag===5&&f!==null&&(h=f,f=ye(n,a),f!=null&&l.unshift(ma(n,f,h)),f=ye(n,i),f!=null&&l.push(ma(n,f,h))),n=n.return}return l}function ds(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function nf(n,i,a,l,h){for(var f=i._reactName,E=[];a!==null&&a!==l;){var U=a,G=U.alternate,ce=U.stateNode;if(G!==null&&G===l)break;U.tag===5&&ce!==null&&(U=ce,h?(G=ye(a,f),G!=null&&E.unshift(ma(a,G,U))):h||(G=ye(a,f),G!=null&&E.push(ma(a,G,U)))),a=a.return}E.length!==0&&n.push({event:i,listeners:E})}var U0=/\r\n?/g,F0=/\u0000|\uFFFD/g;function rf(n){return(typeof n=="string"?n:""+n).replace(U0,`
`).replace(F0,"")}function go(n,i,a){if(i=rf(i),rf(n)!==i&&a)throw Error(t(425))}function _o(){}var pc=null,mc=null;function gc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var _c=typeof setTimeout=="function"?setTimeout:void 0,O0=typeof clearTimeout=="function"?clearTimeout:void 0,sf=typeof Promise=="function"?Promise:void 0,k0=typeof queueMicrotask=="function"?queueMicrotask:typeof sf<"u"?function(n){return sf.resolve(null).then(n).catch(B0)}:_c;function B0(n){setTimeout(function(){throw n})}function vc(n,i){var a=i,l=0;do{var h=a.nextSibling;if(n.removeChild(a),h&&h.nodeType===8)if(a=h.data,a==="/$"){if(l===0){n.removeChild(h),sa(i);return}l--}else a!=="$"&&a!=="$?"&&a!=="$!"||l++;a=h}while(a);sa(i)}function hr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function af(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var fs=Math.random().toString(36).slice(2),bi="__reactFiber$"+fs,ga="__reactProps$"+fs,Gi="__reactContainer$"+fs,xc="__reactEvents$"+fs,z0="__reactListeners$"+fs,H0="__reactHandles$"+fs;function kr(n){var i=n[bi];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Gi]||a[bi]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=af(n);n!==null;){if(a=n[bi])return a;n=af(n)}return i}n=a,a=n.parentNode}return null}function _a(n){return n=n[bi]||n[Gi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ps(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function vo(n){return n[ga]||null}var yc=[],ms=-1;function dr(n){return{current:n}}function kt(n){0>ms||(n.current=yc[ms],yc[ms]=null,ms--)}function Ft(n,i){ms++,yc[ms]=n.current,n.current=i}var fr={},An=dr(fr),Bn=dr(!1),Br=fr;function gs(n,i){var a=n.type.contextTypes;if(!a)return fr;var l=n.stateNode;if(l&&l.__reactInternalMemoizedUnmaskedChildContext===i)return l.__reactInternalMemoizedMaskedChildContext;var h={},f;for(f in a)h[f]=i[f];return l&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=h),h}function zn(n){return n=n.childContextTypes,n!=null}function xo(){kt(Bn),kt(An)}function of(n,i,a){if(An.current!==fr)throw Error(t(168));Ft(An,i),Ft(Bn,a)}function lf(n,i,a){var l=n.stateNode;if(i=i.childContextTypes,typeof l.getChildContext!="function")return a;l=l.getChildContext();for(var h in l)if(!(h in i))throw Error(t(108,Ue(n)||"Unknown",h));return Z({},a,l)}function yo(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||fr,Br=An.current,Ft(An,n),Ft(Bn,Bn.current),!0}function cf(n,i,a){var l=n.stateNode;if(!l)throw Error(t(169));a?(n=lf(n,i,Br),l.__reactInternalMemoizedMergedChildContext=n,kt(Bn),kt(An),Ft(An,n)):kt(Bn),Ft(Bn,a)}var Vi=null,So=!1,Sc=!1;function uf(n){Vi===null?Vi=[n]:Vi.push(n)}function G0(n){So=!0,uf(n)}function pr(){if(!Sc&&Vi!==null){Sc=!0;var n=0,i=$e;try{var a=Vi;for($e=1;n<a.length;n++){var l=a[n];do l=l(!0);while(l!==null)}Vi=null,So=!1}catch(h){throw Vi!==null&&(Vi=Vi.slice(n+1)),js(ta,pr),h}finally{$e=i,Sc=!1}}return null}var _s=[],vs=0,Mo=null,Eo=0,ri=[],si=0,zr=null,Wi=1,Xi="";function Hr(n,i){_s[vs++]=Eo,_s[vs++]=Mo,Mo=n,Eo=i}function hf(n,i,a){ri[si++]=Wi,ri[si++]=Xi,ri[si++]=zr,zr=n;var l=Wi;n=Xi;var h=32-Q(l)-1;l&=~(1<<h),a+=1;var f=32-Q(i)+h;if(30<f){var E=h-h%5;f=(l&(1<<E)-1).toString(32),l>>=E,h-=E,Wi=1<<32-Q(i)+h|a<<h|l,Xi=f+n}else Wi=1<<f|a<<h|l,Xi=n}function Mc(n){n.return!==null&&(Hr(n,1),hf(n,1,0))}function Ec(n){for(;n===Mo;)Mo=_s[--vs],_s[vs]=null,Eo=_s[--vs],_s[vs]=null;for(;n===zr;)zr=ri[--si],ri[si]=null,Xi=ri[--si],ri[si]=null,Wi=ri[--si],ri[si]=null}var Qn=null,Jn=null,Vt=!1,fi=null;function df(n,i){var a=ci(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function ff(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Qn=n,Jn=hr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Qn=n,Jn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=zr!==null?{id:Wi,overflow:Xi}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=ci(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Qn=n,Jn=null,!0):!1;default:return!1}}function Tc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function wc(n){if(Vt){var i=Jn;if(i){var a=i;if(!ff(n,i)){if(Tc(n))throw Error(t(418));i=hr(a.nextSibling);var l=Qn;i&&ff(n,i)?df(l,a):(n.flags=n.flags&-4097|2,Vt=!1,Qn=n)}}else{if(Tc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Vt=!1,Qn=n}}}function pf(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Qn=n}function To(n){if(n!==Qn)return!1;if(!Vt)return pf(n),Vt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!gc(n.type,n.memoizedProps)),i&&(i=Jn)){if(Tc(n))throw mf(),Error(t(418));for(;i;)df(n,i),i=hr(i.nextSibling)}if(pf(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){Jn=hr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}Jn=null}}else Jn=Qn?hr(n.stateNode.nextSibling):null;return!0}function mf(){for(var n=Jn;n;)n=hr(n.nextSibling)}function xs(){Jn=Qn=null,Vt=!1}function Ac(n){fi===null?fi=[n]:fi.push(n)}var V0=R.ReactCurrentBatchConfig;function va(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var l=a.stateNode}if(!l)throw Error(t(147,n));var h=l,f=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===f?i.ref:(i=function(E){var U=h.refs;E===null?delete U[f]:U[f]=E},i._stringRef=f,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function wo(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function gf(n){var i=n._init;return i(n._payload)}function _f(n){function i(ne,X){if(n){var le=ne.deletions;le===null?(ne.deletions=[X],ne.flags|=16):le.push(X)}}function a(ne,X){if(!n)return null;for(;X!==null;)i(ne,X),X=X.sibling;return null}function l(ne,X){for(ne=new Map;X!==null;)X.key!==null?ne.set(X.key,X):ne.set(X.index,X),X=X.sibling;return ne}function h(ne,X){return ne=Mr(ne,X),ne.index=0,ne.sibling=null,ne}function f(ne,X,le){return ne.index=le,n?(le=ne.alternate,le!==null?(le=le.index,le<X?(ne.flags|=2,X):le):(ne.flags|=2,X)):(ne.flags|=1048576,X)}function E(ne){return n&&ne.alternate===null&&(ne.flags|=2),ne}function U(ne,X,le,Ae){return X===null||X.tag!==6?(X=_u(le,ne.mode,Ae),X.return=ne,X):(X=h(X,le),X.return=ne,X)}function G(ne,X,le,Ae){var Ze=le.type;return Ze===x?xe(ne,X,le.props.children,Ae,le.key):X!==null&&(X.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===ue&&gf(Ze)===X.type)?(Ae=h(X,le.props),Ae.ref=va(ne,X,le),Ae.return=ne,Ae):(Ae=$o(le.type,le.key,le.props,null,ne.mode,Ae),Ae.ref=va(ne,X,le),Ae.return=ne,Ae)}function ce(ne,X,le,Ae){return X===null||X.tag!==4||X.stateNode.containerInfo!==le.containerInfo||X.stateNode.implementation!==le.implementation?(X=vu(le,ne.mode,Ae),X.return=ne,X):(X=h(X,le.children||[]),X.return=ne,X)}function xe(ne,X,le,Ae,Ze){return X===null||X.tag!==7?(X=$r(le,ne.mode,Ae,Ze),X.return=ne,X):(X=h(X,le),X.return=ne,X)}function Ee(ne,X,le){if(typeof X=="string"&&X!==""||typeof X=="number")return X=_u(""+X,ne.mode,le),X.return=ne,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case I:return le=$o(X.type,X.key,X.props,null,ne.mode,le),le.ref=va(ne,null,X),le.return=ne,le;case C:return X=vu(X,ne.mode,le),X.return=ne,X;case ue:var Ae=X._init;return Ee(ne,Ae(X._payload),le)}if(zt(X)||Y(X))return X=$r(X,ne.mode,le,null),X.return=ne,X;wo(ne,X)}return null}function ve(ne,X,le,Ae){var Ze=X!==null?X.key:null;if(typeof le=="string"&&le!==""||typeof le=="number")return Ze!==null?null:U(ne,X,""+le,Ae);if(typeof le=="object"&&le!==null){switch(le.$$typeof){case I:return le.key===Ze?G(ne,X,le,Ae):null;case C:return le.key===Ze?ce(ne,X,le,Ae):null;case ue:return Ze=le._init,ve(ne,X,Ze(le._payload),Ae)}if(zt(le)||Y(le))return Ze!==null?null:xe(ne,X,le,Ae,null);wo(ne,le)}return null}function Be(ne,X,le,Ae,Ze){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return ne=ne.get(le)||null,U(X,ne,""+Ae,Ze);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case I:return ne=ne.get(Ae.key===null?le:Ae.key)||null,G(X,ne,Ae,Ze);case C:return ne=ne.get(Ae.key===null?le:Ae.key)||null,ce(X,ne,Ae,Ze);case ue:var et=Ae._init;return Be(ne,X,le,et(Ae._payload),Ze)}if(zt(Ae)||Y(Ae))return ne=ne.get(le)||null,xe(X,ne,Ae,Ze,null);wo(X,Ae)}return null}function qe(ne,X,le,Ae){for(var Ze=null,et=null,tt=X,at=X=0,vn=null;tt!==null&&at<le.length;at++){tt.index>at?(vn=tt,tt=null):vn=tt.sibling;var wt=ve(ne,tt,le[at],Ae);if(wt===null){tt===null&&(tt=vn);break}n&&tt&&wt.alternate===null&&i(ne,tt),X=f(wt,X,at),et===null?Ze=wt:et.sibling=wt,et=wt,tt=vn}if(at===le.length)return a(ne,tt),Vt&&Hr(ne,at),Ze;if(tt===null){for(;at<le.length;at++)tt=Ee(ne,le[at],Ae),tt!==null&&(X=f(tt,X,at),et===null?Ze=tt:et.sibling=tt,et=tt);return Vt&&Hr(ne,at),Ze}for(tt=l(ne,tt);at<le.length;at++)vn=Be(tt,ne,at,le[at],Ae),vn!==null&&(n&&vn.alternate!==null&&tt.delete(vn.key===null?at:vn.key),X=f(vn,X,at),et===null?Ze=vn:et.sibling=vn,et=vn);return n&&tt.forEach(function(Er){return i(ne,Er)}),Vt&&Hr(ne,at),Ze}function Ye(ne,X,le,Ae){var Ze=Y(le);if(typeof Ze!="function")throw Error(t(150));if(le=Ze.call(le),le==null)throw Error(t(151));for(var et=Ze=null,tt=X,at=X=0,vn=null,wt=le.next();tt!==null&&!wt.done;at++,wt=le.next()){tt.index>at?(vn=tt,tt=null):vn=tt.sibling;var Er=ve(ne,tt,wt.value,Ae);if(Er===null){tt===null&&(tt=vn);break}n&&tt&&Er.alternate===null&&i(ne,tt),X=f(Er,X,at),et===null?Ze=Er:et.sibling=Er,et=Er,tt=vn}if(wt.done)return a(ne,tt),Vt&&Hr(ne,at),Ze;if(tt===null){for(;!wt.done;at++,wt=le.next())wt=Ee(ne,wt.value,Ae),wt!==null&&(X=f(wt,X,at),et===null?Ze=wt:et.sibling=wt,et=wt);return Vt&&Hr(ne,at),Ze}for(tt=l(ne,tt);!wt.done;at++,wt=le.next())wt=Be(tt,ne,at,wt.value,Ae),wt!==null&&(n&&wt.alternate!==null&&tt.delete(wt.key===null?at:wt.key),X=f(wt,X,at),et===null?Ze=wt:et.sibling=wt,et=wt);return n&&tt.forEach(function(M_){return i(ne,M_)}),Vt&&Hr(ne,at),Ze}function en(ne,X,le,Ae){if(typeof le=="object"&&le!==null&&le.type===x&&le.key===null&&(le=le.props.children),typeof le=="object"&&le!==null){switch(le.$$typeof){case I:e:{for(var Ze=le.key,et=X;et!==null;){if(et.key===Ze){if(Ze=le.type,Ze===x){if(et.tag===7){a(ne,et.sibling),X=h(et,le.props.children),X.return=ne,ne=X;break e}}else if(et.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===ue&&gf(Ze)===et.type){a(ne,et.sibling),X=h(et,le.props),X.ref=va(ne,et,le),X.return=ne,ne=X;break e}a(ne,et);break}else i(ne,et);et=et.sibling}le.type===x?(X=$r(le.props.children,ne.mode,Ae,le.key),X.return=ne,ne=X):(Ae=$o(le.type,le.key,le.props,null,ne.mode,Ae),Ae.ref=va(ne,X,le),Ae.return=ne,ne=Ae)}return E(ne);case C:e:{for(et=le.key;X!==null;){if(X.key===et)if(X.tag===4&&X.stateNode.containerInfo===le.containerInfo&&X.stateNode.implementation===le.implementation){a(ne,X.sibling),X=h(X,le.children||[]),X.return=ne,ne=X;break e}else{a(ne,X);break}else i(ne,X);X=X.sibling}X=vu(le,ne.mode,Ae),X.return=ne,ne=X}return E(ne);case ue:return et=le._init,en(ne,X,et(le._payload),Ae)}if(zt(le))return qe(ne,X,le,Ae);if(Y(le))return Ye(ne,X,le,Ae);wo(ne,le)}return typeof le=="string"&&le!==""||typeof le=="number"?(le=""+le,X!==null&&X.tag===6?(a(ne,X.sibling),X=h(X,le),X.return=ne,ne=X):(a(ne,X),X=_u(le,ne.mode,Ae),X.return=ne,ne=X),E(ne)):a(ne,X)}return en}var ys=_f(!0),vf=_f(!1),Ao=dr(null),Co=null,Ss=null,Cc=null;function Rc(){Cc=Ss=Co=null}function bc(n){var i=Ao.current;kt(Ao),n._currentValue=i}function Pc(n,i,a){for(;n!==null;){var l=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),n===a)break;n=n.return}}function Ms(n,i){Co=n,Cc=Ss=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Hn=!0),n.firstContext=null)}function ai(n){var i=n._currentValue;if(Cc!==n)if(n={context:n,memoizedValue:i,next:null},Ss===null){if(Co===null)throw Error(t(308));Ss=n,Co.dependencies={lanes:0,firstContext:n}}else Ss=Ss.next=n;return i}var Gr=null;function Nc(n){Gr===null?Gr=[n]:Gr.push(n)}function xf(n,i,a,l){var h=i.interleaved;return h===null?(a.next=a,Nc(i)):(a.next=h.next,h.next=a),i.interleaved=a,qi(n,l)}function qi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var mr=!1;function Lc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function yf(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Yi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function gr(n,i,a){var l=n.updateQueue;if(l===null)return null;if(l=l.shared,(St&2)!==0){var h=l.pending;return h===null?i.next=i:(i.next=h.next,h.next=i),l.pending=i,qi(n,a)}return h=l.interleaved,h===null?(i.next=i,Nc(l)):(i.next=h.next,h.next=i),l.interleaved=i,qi(n,a)}function Ro(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var l=i.lanes;l&=n.pendingLanes,a|=l,i.lanes=a,an(n,a)}}function Sf(n,i){var a=n.updateQueue,l=n.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var h=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var E={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};f===null?h=f=E:f=f.next=E,a=a.next}while(a!==null);f===null?h=f=i:f=f.next=i}else h=f=i;a={baseState:l.baseState,firstBaseUpdate:h,lastBaseUpdate:f,shared:l.shared,effects:l.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function bo(n,i,a,l){var h=n.updateQueue;mr=!1;var f=h.firstBaseUpdate,E=h.lastBaseUpdate,U=h.shared.pending;if(U!==null){h.shared.pending=null;var G=U,ce=G.next;G.next=null,E===null?f=ce:E.next=ce,E=G;var xe=n.alternate;xe!==null&&(xe=xe.updateQueue,U=xe.lastBaseUpdate,U!==E&&(U===null?xe.firstBaseUpdate=ce:U.next=ce,xe.lastBaseUpdate=G))}if(f!==null){var Ee=h.baseState;E=0,xe=ce=G=null,U=f;do{var ve=U.lane,Be=U.eventTime;if((l&ve)===ve){xe!==null&&(xe=xe.next={eventTime:Be,lane:0,tag:U.tag,payload:U.payload,callback:U.callback,next:null});e:{var qe=n,Ye=U;switch(ve=i,Be=a,Ye.tag){case 1:if(qe=Ye.payload,typeof qe=="function"){Ee=qe.call(Be,Ee,ve);break e}Ee=qe;break e;case 3:qe.flags=qe.flags&-65537|128;case 0:if(qe=Ye.payload,ve=typeof qe=="function"?qe.call(Be,Ee,ve):qe,ve==null)break e;Ee=Z({},Ee,ve);break e;case 2:mr=!0}}U.callback!==null&&U.lane!==0&&(n.flags|=64,ve=h.effects,ve===null?h.effects=[U]:ve.push(U))}else Be={eventTime:Be,lane:ve,tag:U.tag,payload:U.payload,callback:U.callback,next:null},xe===null?(ce=xe=Be,G=Ee):xe=xe.next=Be,E|=ve;if(U=U.next,U===null){if(U=h.shared.pending,U===null)break;ve=U,U=ve.next,ve.next=null,h.lastBaseUpdate=ve,h.shared.pending=null}}while(!0);if(xe===null&&(G=Ee),h.baseState=G,h.firstBaseUpdate=ce,h.lastBaseUpdate=xe,i=h.shared.interleaved,i!==null){h=i;do E|=h.lane,h=h.next;while(h!==i)}else f===null&&(h.shared.lanes=0);Xr|=E,n.lanes=E,n.memoizedState=Ee}}function Mf(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var l=n[i],h=l.callback;if(h!==null){if(l.callback=null,l=a,typeof h!="function")throw Error(t(191,h));h.call(l)}}}var xa={},Pi=dr(xa),ya=dr(xa),Sa=dr(xa);function Vr(n){if(n===xa)throw Error(t(174));return n}function Dc(n,i){switch(Ft(Sa,i),Ft(ya,n),Ft(Pi,xa),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Nt(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Nt(i,n)}kt(Pi),Ft(Pi,i)}function Es(){kt(Pi),kt(ya),kt(Sa)}function Ef(n){Vr(Sa.current);var i=Vr(Pi.current),a=Nt(i,n.type);i!==a&&(Ft(ya,n),Ft(Pi,a))}function Ic(n){ya.current===n&&(kt(Pi),kt(ya))}var qt=dr(0);function Po(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Uc=[];function Fc(){for(var n=0;n<Uc.length;n++)Uc[n]._workInProgressVersionPrimary=null;Uc.length=0}var No=R.ReactCurrentDispatcher,Oc=R.ReactCurrentBatchConfig,Wr=0,Yt=null,ln=null,gn=null,Lo=!1,Ma=!1,Ea=0,W0=0;function Cn(){throw Error(t(321))}function kc(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!di(n[a],i[a]))return!1;return!0}function Bc(n,i,a,l,h,f){if(Wr=f,Yt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,No.current=n===null||n.memoizedState===null?K0:$0,n=a(l,h),Ma){f=0;do{if(Ma=!1,Ea=0,25<=f)throw Error(t(301));f+=1,gn=ln=null,i.updateQueue=null,No.current=Z0,n=a(l,h)}while(Ma)}if(No.current=Uo,i=ln!==null&&ln.next!==null,Wr=0,gn=ln=Yt=null,Lo=!1,i)throw Error(t(300));return n}function zc(){var n=Ea!==0;return Ea=0,n}function Ni(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?Yt.memoizedState=gn=n:gn=gn.next=n,gn}function oi(){if(ln===null){var n=Yt.alternate;n=n!==null?n.memoizedState:null}else n=ln.next;var i=gn===null?Yt.memoizedState:gn.next;if(i!==null)gn=i,ln=n;else{if(n===null)throw Error(t(310));ln=n,n={memoizedState:ln.memoizedState,baseState:ln.baseState,baseQueue:ln.baseQueue,queue:ln.queue,next:null},gn===null?Yt.memoizedState=gn=n:gn=gn.next=n}return gn}function Ta(n,i){return typeof i=="function"?i(n):i}function Hc(n){var i=oi(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var l=ln,h=l.baseQueue,f=a.pending;if(f!==null){if(h!==null){var E=h.next;h.next=f.next,f.next=E}l.baseQueue=h=f,a.pending=null}if(h!==null){f=h.next,l=l.baseState;var U=E=null,G=null,ce=f;do{var xe=ce.lane;if((Wr&xe)===xe)G!==null&&(G=G.next={lane:0,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null}),l=ce.hasEagerState?ce.eagerState:n(l,ce.action);else{var Ee={lane:xe,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null};G===null?(U=G=Ee,E=l):G=G.next=Ee,Yt.lanes|=xe,Xr|=xe}ce=ce.next}while(ce!==null&&ce!==f);G===null?E=l:G.next=U,di(l,i.memoizedState)||(Hn=!0),i.memoizedState=l,i.baseState=E,i.baseQueue=G,a.lastRenderedState=l}if(n=a.interleaved,n!==null){h=n;do f=h.lane,Yt.lanes|=f,Xr|=f,h=h.next;while(h!==n)}else h===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function Gc(n){var i=oi(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var l=a.dispatch,h=a.pending,f=i.memoizedState;if(h!==null){a.pending=null;var E=h=h.next;do f=n(f,E.action),E=E.next;while(E!==h);di(f,i.memoizedState)||(Hn=!0),i.memoizedState=f,i.baseQueue===null&&(i.baseState=f),a.lastRenderedState=f}return[f,l]}function Tf(){}function wf(n,i){var a=Yt,l=oi(),h=i(),f=!di(l.memoizedState,h);if(f&&(l.memoizedState=h,Hn=!0),l=l.queue,Vc(Rf.bind(null,a,l,n),[n]),l.getSnapshot!==i||f||gn!==null&&gn.memoizedState.tag&1){if(a.flags|=2048,wa(9,Cf.bind(null,a,l,h,i),void 0,null),_n===null)throw Error(t(349));(Wr&30)!==0||Af(a,i,h)}return h}function Af(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Yt.updateQueue,i===null?(i={lastEffect:null,stores:null},Yt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function Cf(n,i,a,l){i.value=a,i.getSnapshot=l,bf(i)&&Pf(n)}function Rf(n,i,a){return a(function(){bf(i)&&Pf(n)})}function bf(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!di(n,a)}catch{return!0}}function Pf(n){var i=qi(n,1);i!==null&&_i(i,n,1,-1)}function Nf(n){var i=Ni();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ta,lastRenderedState:n},i.queue=n,n=n.dispatch=Y0.bind(null,Yt,n),[i.memoizedState,n]}function wa(n,i,a,l){return n={tag:n,create:i,destroy:a,deps:l,next:null},i=Yt.updateQueue,i===null?(i={lastEffect:null,stores:null},Yt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(l=a.next,a.next=n,n.next=l,i.lastEffect=n)),n}function Lf(){return oi().memoizedState}function Do(n,i,a,l){var h=Ni();Yt.flags|=n,h.memoizedState=wa(1|i,a,void 0,l===void 0?null:l)}function Io(n,i,a,l){var h=oi();l=l===void 0?null:l;var f=void 0;if(ln!==null){var E=ln.memoizedState;if(f=E.destroy,l!==null&&kc(l,E.deps)){h.memoizedState=wa(i,a,f,l);return}}Yt.flags|=n,h.memoizedState=wa(1|i,a,f,l)}function Df(n,i){return Do(8390656,8,n,i)}function Vc(n,i){return Io(2048,8,n,i)}function If(n,i){return Io(4,2,n,i)}function Uf(n,i){return Io(4,4,n,i)}function Ff(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Of(n,i,a){return a=a!=null?a.concat([n]):null,Io(4,4,Ff.bind(null,i,n),a)}function Wc(){}function kf(n,i){var a=oi();i=i===void 0?null:i;var l=a.memoizedState;return l!==null&&i!==null&&kc(i,l[1])?l[0]:(a.memoizedState=[n,i],n)}function Bf(n,i){var a=oi();i=i===void 0?null:i;var l=a.memoizedState;return l!==null&&i!==null&&kc(i,l[1])?l[0]:(n=n(),a.memoizedState=[n,i],n)}function zf(n,i,a){return(Wr&21)===0?(n.baseState&&(n.baseState=!1,Hn=!0),n.memoizedState=a):(di(a,i)||(a=bt(),Yt.lanes|=a,Xr|=a,n.baseState=!0),i)}function X0(n,i){var a=$e;$e=a!==0&&4>a?a:4,n(!0);var l=Oc.transition;Oc.transition={};try{n(!1),i()}finally{$e=a,Oc.transition=l}}function Hf(){return oi().memoizedState}function q0(n,i,a){var l=yr(n);if(a={lane:l,action:a,hasEagerState:!1,eagerState:null,next:null},Gf(n))Vf(i,a);else if(a=xf(n,i,a,l),a!==null){var h=Un();_i(a,n,l,h),Wf(a,i,l)}}function Y0(n,i,a){var l=yr(n),h={lane:l,action:a,hasEagerState:!1,eagerState:null,next:null};if(Gf(n))Vf(i,h);else{var f=n.alternate;if(n.lanes===0&&(f===null||f.lanes===0)&&(f=i.lastRenderedReducer,f!==null))try{var E=i.lastRenderedState,U=f(E,a);if(h.hasEagerState=!0,h.eagerState=U,di(U,E)){var G=i.interleaved;G===null?(h.next=h,Nc(i)):(h.next=G.next,G.next=h),i.interleaved=h;return}}catch{}finally{}a=xf(n,i,h,l),a!==null&&(h=Un(),_i(a,n,l,h),Wf(a,i,l))}}function Gf(n){var i=n.alternate;return n===Yt||i!==null&&i===Yt}function Vf(n,i){Ma=Lo=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function Wf(n,i,a){if((a&4194240)!==0){var l=i.lanes;l&=n.pendingLanes,a|=l,i.lanes=a,an(n,a)}}var Uo={readContext:ai,useCallback:Cn,useContext:Cn,useEffect:Cn,useImperativeHandle:Cn,useInsertionEffect:Cn,useLayoutEffect:Cn,useMemo:Cn,useReducer:Cn,useRef:Cn,useState:Cn,useDebugValue:Cn,useDeferredValue:Cn,useTransition:Cn,useMutableSource:Cn,useSyncExternalStore:Cn,useId:Cn,unstable_isNewReconciler:!1},K0={readContext:ai,useCallback:function(n,i){return Ni().memoizedState=[n,i===void 0?null:i],n},useContext:ai,useEffect:Df,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,Do(4194308,4,Ff.bind(null,i,n),a)},useLayoutEffect:function(n,i){return Do(4194308,4,n,i)},useInsertionEffect:function(n,i){return Do(4,2,n,i)},useMemo:function(n,i){var a=Ni();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var l=Ni();return i=a!==void 0?a(i):i,l.memoizedState=l.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},l.queue=n,n=n.dispatch=q0.bind(null,Yt,n),[l.memoizedState,n]},useRef:function(n){var i=Ni();return n={current:n},i.memoizedState=n},useState:Nf,useDebugValue:Wc,useDeferredValue:function(n){return Ni().memoizedState=n},useTransition:function(){var n=Nf(!1),i=n[0];return n=X0.bind(null,n[1]),Ni().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var l=Yt,h=Ni();if(Vt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),_n===null)throw Error(t(349));(Wr&30)!==0||Af(l,i,a)}h.memoizedState=a;var f={value:a,getSnapshot:i};return h.queue=f,Df(Rf.bind(null,l,f,n),[n]),l.flags|=2048,wa(9,Cf.bind(null,l,f,a,i),void 0,null),a},useId:function(){var n=Ni(),i=_n.identifierPrefix;if(Vt){var a=Xi,l=Wi;a=(l&~(1<<32-Q(l)-1)).toString(32)+a,i=":"+i+"R"+a,a=Ea++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=W0++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},$0={readContext:ai,useCallback:kf,useContext:ai,useEffect:Vc,useImperativeHandle:Of,useInsertionEffect:If,useLayoutEffect:Uf,useMemo:Bf,useReducer:Hc,useRef:Lf,useState:function(){return Hc(Ta)},useDebugValue:Wc,useDeferredValue:function(n){var i=oi();return zf(i,ln.memoizedState,n)},useTransition:function(){var n=Hc(Ta)[0],i=oi().memoizedState;return[n,i]},useMutableSource:Tf,useSyncExternalStore:wf,useId:Hf,unstable_isNewReconciler:!1},Z0={readContext:ai,useCallback:kf,useContext:ai,useEffect:Vc,useImperativeHandle:Of,useInsertionEffect:If,useLayoutEffect:Uf,useMemo:Bf,useReducer:Gc,useRef:Lf,useState:function(){return Gc(Ta)},useDebugValue:Wc,useDeferredValue:function(n){var i=oi();return ln===null?i.memoizedState=n:zf(i,ln.memoizedState,n)},useTransition:function(){var n=Gc(Ta)[0],i=oi().memoizedState;return[n,i]},useMutableSource:Tf,useSyncExternalStore:wf,useId:Hf,unstable_isNewReconciler:!1};function pi(n,i){if(n&&n.defaultProps){i=Z({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function Xc(n,i,a,l){i=n.memoizedState,a=a(l,i),a=a==null?i:Z({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var Fo={isMounted:function(n){return(n=n._reactInternals)?wi(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var l=Un(),h=yr(n),f=Yi(l,h);f.payload=i,a!=null&&(f.callback=a),i=gr(n,f,h),i!==null&&(_i(i,n,h,l),Ro(i,n,h))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var l=Un(),h=yr(n),f=Yi(l,h);f.tag=1,f.payload=i,a!=null&&(f.callback=a),i=gr(n,f,h),i!==null&&(_i(i,n,h,l),Ro(i,n,h))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Un(),l=yr(n),h=Yi(a,l);h.tag=2,i!=null&&(h.callback=i),i=gr(n,h,l),i!==null&&(_i(i,n,l,a),Ro(i,n,l))}};function Xf(n,i,a,l,h,f,E){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(l,f,E):i.prototype&&i.prototype.isPureReactComponent?!ha(a,l)||!ha(h,f):!0}function qf(n,i,a){var l=!1,h=fr,f=i.contextType;return typeof f=="object"&&f!==null?f=ai(f):(h=zn(i)?Br:An.current,l=i.contextTypes,f=(l=l!=null)?gs(n,h):fr),i=new i(a,f),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Fo,n.stateNode=i,i._reactInternals=n,l&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=h,n.__reactInternalMemoizedMaskedChildContext=f),i}function Yf(n,i,a,l){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,l),i.state!==n&&Fo.enqueueReplaceState(i,i.state,null)}function qc(n,i,a,l){var h=n.stateNode;h.props=a,h.state=n.memoizedState,h.refs={},Lc(n);var f=i.contextType;typeof f=="object"&&f!==null?h.context=ai(f):(f=zn(i)?Br:An.current,h.context=gs(n,f)),h.state=n.memoizedState,f=i.getDerivedStateFromProps,typeof f=="function"&&(Xc(n,i,f,a),h.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(i=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),i!==h.state&&Fo.enqueueReplaceState(h,h.state,null),bo(n,a,h,l),h.state=n.memoizedState),typeof h.componentDidMount=="function"&&(n.flags|=4194308)}function Ts(n,i){try{var a="",l=i;do a+=ge(l),l=l.return;while(l);var h=a}catch(f){h=`
Error generating stack: `+f.message+`
`+f.stack}return{value:n,source:i,stack:h,digest:null}}function Yc(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function Kc(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var Q0=typeof WeakMap=="function"?WeakMap:Map;function Kf(n,i,a){a=Yi(-1,a),a.tag=3,a.payload={element:null};var l=i.value;return a.callback=function(){Vo||(Vo=!0,cu=l),Kc(n,i)},a}function $f(n,i,a){a=Yi(-1,a),a.tag=3;var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var h=i.value;a.payload=function(){return l(h)},a.callback=function(){Kc(n,i)}}var f=n.stateNode;return f!==null&&typeof f.componentDidCatch=="function"&&(a.callback=function(){Kc(n,i),typeof l!="function"&&(vr===null?vr=new Set([this]):vr.add(this));var E=i.stack;this.componentDidCatch(i.value,{componentStack:E!==null?E:""})}),a}function Zf(n,i,a){var l=n.pingCache;if(l===null){l=n.pingCache=new Q0;var h=new Set;l.set(i,h)}else h=l.get(i),h===void 0&&(h=new Set,l.set(i,h));h.has(a)||(h.add(a),n=h_.bind(null,n,i,a),i.then(n,n))}function Qf(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Jf(n,i,a,l,h){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Yi(-1,1),i.tag=2,gr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=h,n)}var J0=R.ReactCurrentOwner,Hn=!1;function In(n,i,a,l){i.child=n===null?vf(i,null,a,l):ys(i,n.child,a,l)}function jf(n,i,a,l,h){a=a.render;var f=i.ref;return Ms(i,h),l=Bc(n,i,a,l,f,h),a=zc(),n!==null&&!Hn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~h,Ki(n,i,h)):(Vt&&a&&Mc(i),i.flags|=1,In(n,i,l,h),i.child)}function ep(n,i,a,l,h){if(n===null){var f=a.type;return typeof f=="function"&&!gu(f)&&f.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=f,tp(n,i,f,l,h)):(n=$o(a.type,null,l,i,i.mode,h),n.ref=i.ref,n.return=i,i.child=n)}if(f=n.child,(n.lanes&h)===0){var E=f.memoizedProps;if(a=a.compare,a=a!==null?a:ha,a(E,l)&&n.ref===i.ref)return Ki(n,i,h)}return i.flags|=1,n=Mr(f,l),n.ref=i.ref,n.return=i,i.child=n}function tp(n,i,a,l,h){if(n!==null){var f=n.memoizedProps;if(ha(f,l)&&n.ref===i.ref)if(Hn=!1,i.pendingProps=l=f,(n.lanes&h)!==0)(n.flags&131072)!==0&&(Hn=!0);else return i.lanes=n.lanes,Ki(n,i,h)}return $c(n,i,a,l,h)}function np(n,i,a){var l=i.pendingProps,h=l.children,f=n!==null?n.memoizedState:null;if(l.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ft(As,jn),jn|=a;else{if((a&1073741824)===0)return n=f!==null?f.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Ft(As,jn),jn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},l=f!==null?f.baseLanes:a,Ft(As,jn),jn|=l}else f!==null?(l=f.baseLanes|a,i.memoizedState=null):l=a,Ft(As,jn),jn|=l;return In(n,i,h,a),i.child}function ip(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function $c(n,i,a,l,h){var f=zn(a)?Br:An.current;return f=gs(i,f),Ms(i,h),a=Bc(n,i,a,l,f,h),l=zc(),n!==null&&!Hn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~h,Ki(n,i,h)):(Vt&&l&&Mc(i),i.flags|=1,In(n,i,a,h),i.child)}function rp(n,i,a,l,h){if(zn(a)){var f=!0;yo(i)}else f=!1;if(Ms(i,h),i.stateNode===null)ko(n,i),qf(i,a,l),qc(i,a,l,h),l=!0;else if(n===null){var E=i.stateNode,U=i.memoizedProps;E.props=U;var G=E.context,ce=a.contextType;typeof ce=="object"&&ce!==null?ce=ai(ce):(ce=zn(a)?Br:An.current,ce=gs(i,ce));var xe=a.getDerivedStateFromProps,Ee=typeof xe=="function"||typeof E.getSnapshotBeforeUpdate=="function";Ee||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(U!==l||G!==ce)&&Yf(i,E,l,ce),mr=!1;var ve=i.memoizedState;E.state=ve,bo(i,l,E,h),G=i.memoizedState,U!==l||ve!==G||Bn.current||mr?(typeof xe=="function"&&(Xc(i,a,xe,l),G=i.memoizedState),(U=mr||Xf(i,a,U,l,ve,G,ce))?(Ee||typeof E.UNSAFE_componentWillMount!="function"&&typeof E.componentWillMount!="function"||(typeof E.componentWillMount=="function"&&E.componentWillMount(),typeof E.UNSAFE_componentWillMount=="function"&&E.UNSAFE_componentWillMount()),typeof E.componentDidMount=="function"&&(i.flags|=4194308)):(typeof E.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=G),E.props=l,E.state=G,E.context=ce,l=U):(typeof E.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{E=i.stateNode,yf(n,i),U=i.memoizedProps,ce=i.type===i.elementType?U:pi(i.type,U),E.props=ce,Ee=i.pendingProps,ve=E.context,G=a.contextType,typeof G=="object"&&G!==null?G=ai(G):(G=zn(a)?Br:An.current,G=gs(i,G));var Be=a.getDerivedStateFromProps;(xe=typeof Be=="function"||typeof E.getSnapshotBeforeUpdate=="function")||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(U!==Ee||ve!==G)&&Yf(i,E,l,G),mr=!1,ve=i.memoizedState,E.state=ve,bo(i,l,E,h);var qe=i.memoizedState;U!==Ee||ve!==qe||Bn.current||mr?(typeof Be=="function"&&(Xc(i,a,Be,l),qe=i.memoizedState),(ce=mr||Xf(i,a,ce,l,ve,qe,G)||!1)?(xe||typeof E.UNSAFE_componentWillUpdate!="function"&&typeof E.componentWillUpdate!="function"||(typeof E.componentWillUpdate=="function"&&E.componentWillUpdate(l,qe,G),typeof E.UNSAFE_componentWillUpdate=="function"&&E.UNSAFE_componentWillUpdate(l,qe,G)),typeof E.componentDidUpdate=="function"&&(i.flags|=4),typeof E.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof E.componentDidUpdate!="function"||U===n.memoizedProps&&ve===n.memoizedState||(i.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||U===n.memoizedProps&&ve===n.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=qe),E.props=l,E.state=qe,E.context=G,l=ce):(typeof E.componentDidUpdate!="function"||U===n.memoizedProps&&ve===n.memoizedState||(i.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||U===n.memoizedProps&&ve===n.memoizedState||(i.flags|=1024),l=!1)}return Zc(n,i,a,l,f,h)}function Zc(n,i,a,l,h,f){ip(n,i);var E=(i.flags&128)!==0;if(!l&&!E)return h&&cf(i,a,!1),Ki(n,i,f);l=i.stateNode,J0.current=i;var U=E&&typeof a.getDerivedStateFromError!="function"?null:l.render();return i.flags|=1,n!==null&&E?(i.child=ys(i,n.child,null,f),i.child=ys(i,null,U,f)):In(n,i,U,f),i.memoizedState=l.state,h&&cf(i,a,!0),i.child}function sp(n){var i=n.stateNode;i.pendingContext?of(n,i.pendingContext,i.pendingContext!==i.context):i.context&&of(n,i.context,!1),Dc(n,i.containerInfo)}function ap(n,i,a,l,h){return xs(),Ac(h),i.flags|=256,In(n,i,a,l),i.child}var Qc={dehydrated:null,treeContext:null,retryLane:0};function Jc(n){return{baseLanes:n,cachePool:null,transitions:null}}function op(n,i,a){var l=i.pendingProps,h=qt.current,f=!1,E=(i.flags&128)!==0,U;if((U=E)||(U=n!==null&&n.memoizedState===null?!1:(h&2)!==0),U?(f=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(h|=1),Ft(qt,h&1),n===null)return wc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(E=l.children,n=l.fallback,f?(l=i.mode,f=i.child,E={mode:"hidden",children:E},(l&1)===0&&f!==null?(f.childLanes=0,f.pendingProps=E):f=Zo(E,l,0,null),n=$r(n,l,a,null),f.return=i,n.return=i,f.sibling=n,i.child=f,i.child.memoizedState=Jc(a),i.memoizedState=Qc,n):jc(i,E));if(h=n.memoizedState,h!==null&&(U=h.dehydrated,U!==null))return j0(n,i,E,l,U,h,a);if(f){f=l.fallback,E=i.mode,h=n.child,U=h.sibling;var G={mode:"hidden",children:l.children};return(E&1)===0&&i.child!==h?(l=i.child,l.childLanes=0,l.pendingProps=G,i.deletions=null):(l=Mr(h,G),l.subtreeFlags=h.subtreeFlags&14680064),U!==null?f=Mr(U,f):(f=$r(f,E,a,null),f.flags|=2),f.return=i,l.return=i,l.sibling=f,i.child=l,l=f,f=i.child,E=n.child.memoizedState,E=E===null?Jc(a):{baseLanes:E.baseLanes|a,cachePool:null,transitions:E.transitions},f.memoizedState=E,f.childLanes=n.childLanes&~a,i.memoizedState=Qc,l}return f=n.child,n=f.sibling,l=Mr(f,{mode:"visible",children:l.children}),(i.mode&1)===0&&(l.lanes=a),l.return=i,l.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=l,i.memoizedState=null,l}function jc(n,i){return i=Zo({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Oo(n,i,a,l){return l!==null&&Ac(l),ys(i,n.child,null,a),n=jc(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function j0(n,i,a,l,h,f,E){if(a)return i.flags&256?(i.flags&=-257,l=Yc(Error(t(422))),Oo(n,i,E,l)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(f=l.fallback,h=i.mode,l=Zo({mode:"visible",children:l.children},h,0,null),f=$r(f,h,E,null),f.flags|=2,l.return=i,f.return=i,l.sibling=f,i.child=l,(i.mode&1)!==0&&ys(i,n.child,null,E),i.child.memoizedState=Jc(E),i.memoizedState=Qc,f);if((i.mode&1)===0)return Oo(n,i,E,null);if(h.data==="$!"){if(l=h.nextSibling&&h.nextSibling.dataset,l)var U=l.dgst;return l=U,f=Error(t(419)),l=Yc(f,l,void 0),Oo(n,i,E,l)}if(U=(E&n.childLanes)!==0,Hn||U){if(l=_n,l!==null){switch(E&-E){case 4:h=2;break;case 16:h=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:h=32;break;case 536870912:h=268435456;break;default:h=0}h=(h&(l.suspendedLanes|E))!==0?0:h,h!==0&&h!==f.retryLane&&(f.retryLane=h,qi(n,h),_i(l,n,h,-1))}return mu(),l=Yc(Error(t(421))),Oo(n,i,E,l)}return h.data==="$?"?(i.flags|=128,i.child=n.child,i=d_.bind(null,n),h._reactRetry=i,null):(n=f.treeContext,Jn=hr(h.nextSibling),Qn=i,Vt=!0,fi=null,n!==null&&(ri[si++]=Wi,ri[si++]=Xi,ri[si++]=zr,Wi=n.id,Xi=n.overflow,zr=i),i=jc(i,l.children),i.flags|=4096,i)}function lp(n,i,a){n.lanes|=i;var l=n.alternate;l!==null&&(l.lanes|=i),Pc(n.return,i,a)}function eu(n,i,a,l,h){var f=n.memoizedState;f===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:h}:(f.isBackwards=i,f.rendering=null,f.renderingStartTime=0,f.last=l,f.tail=a,f.tailMode=h)}function cp(n,i,a){var l=i.pendingProps,h=l.revealOrder,f=l.tail;if(In(n,i,l.children,a),l=qt.current,(l&2)!==0)l=l&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&lp(n,a,i);else if(n.tag===19)lp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}l&=1}if(Ft(qt,l),(i.mode&1)===0)i.memoizedState=null;else switch(h){case"forwards":for(a=i.child,h=null;a!==null;)n=a.alternate,n!==null&&Po(n)===null&&(h=a),a=a.sibling;a=h,a===null?(h=i.child,i.child=null):(h=a.sibling,a.sibling=null),eu(i,!1,h,a,f);break;case"backwards":for(a=null,h=i.child,i.child=null;h!==null;){if(n=h.alternate,n!==null&&Po(n)===null){i.child=h;break}n=h.sibling,h.sibling=a,a=h,h=n}eu(i,!0,a,null,f);break;case"together":eu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function ko(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Ki(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Xr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Mr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Mr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function e_(n,i,a){switch(i.tag){case 3:sp(i),xs();break;case 5:Ef(i);break;case 1:zn(i.type)&&yo(i);break;case 4:Dc(i,i.stateNode.containerInfo);break;case 10:var l=i.type._context,h=i.memoizedProps.value;Ft(Ao,l._currentValue),l._currentValue=h;break;case 13:if(l=i.memoizedState,l!==null)return l.dehydrated!==null?(Ft(qt,qt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?op(n,i,a):(Ft(qt,qt.current&1),n=Ki(n,i,a),n!==null?n.sibling:null);Ft(qt,qt.current&1);break;case 19:if(l=(a&i.childLanes)!==0,(n.flags&128)!==0){if(l)return cp(n,i,a);i.flags|=128}if(h=i.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),Ft(qt,qt.current),l)break;return null;case 22:case 23:return i.lanes=0,np(n,i,a)}return Ki(n,i,a)}var up,tu,hp,dp;up=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},tu=function(){},hp=function(n,i,a,l){var h=n.memoizedProps;if(h!==l){n=i.stateNode,Vr(Pi.current);var f=null;switch(a){case"input":h=ht(n,h),l=ht(n,l),f=[];break;case"select":h=Z({},h,{value:void 0}),l=Z({},l,{value:void 0}),f=[];break;case"textarea":h=Tn(n,h),l=Tn(n,l),f=[];break;default:typeof h.onClick!="function"&&typeof l.onClick=="function"&&(n.onclick=_o)}me(a,l);var E;a=null;for(ce in h)if(!l.hasOwnProperty(ce)&&h.hasOwnProperty(ce)&&h[ce]!=null)if(ce==="style"){var U=h[ce];for(E in U)U.hasOwnProperty(E)&&(a||(a={}),a[E]="")}else ce!=="dangerouslySetInnerHTML"&&ce!=="children"&&ce!=="suppressContentEditableWarning"&&ce!=="suppressHydrationWarning"&&ce!=="autoFocus"&&(o.hasOwnProperty(ce)?f||(f=[]):(f=f||[]).push(ce,null));for(ce in l){var G=l[ce];if(U=h!=null?h[ce]:void 0,l.hasOwnProperty(ce)&&G!==U&&(G!=null||U!=null))if(ce==="style")if(U){for(E in U)!U.hasOwnProperty(E)||G&&G.hasOwnProperty(E)||(a||(a={}),a[E]="");for(E in G)G.hasOwnProperty(E)&&U[E]!==G[E]&&(a||(a={}),a[E]=G[E])}else a||(f||(f=[]),f.push(ce,a)),a=G;else ce==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,U=U?U.__html:void 0,G!=null&&U!==G&&(f=f||[]).push(ce,G)):ce==="children"?typeof G!="string"&&typeof G!="number"||(f=f||[]).push(ce,""+G):ce!=="suppressContentEditableWarning"&&ce!=="suppressHydrationWarning"&&(o.hasOwnProperty(ce)?(G!=null&&ce==="onScroll"&&Ot("scroll",n),f||U===G||(f=[])):(f=f||[]).push(ce,G))}a&&(f=f||[]).push("style",a);var ce=f;(i.updateQueue=ce)&&(i.flags|=4)}},dp=function(n,i,a,l){a!==l&&(i.flags|=4)};function Aa(n,i){if(!Vt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:l.sibling=null}}function Rn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,l=0;if(i)for(var h=n.child;h!==null;)a|=h.lanes|h.childLanes,l|=h.subtreeFlags&14680064,l|=h.flags&14680064,h.return=n,h=h.sibling;else for(h=n.child;h!==null;)a|=h.lanes|h.childLanes,l|=h.subtreeFlags,l|=h.flags,h.return=n,h=h.sibling;return n.subtreeFlags|=l,n.childLanes=a,i}function t_(n,i,a){var l=i.pendingProps;switch(Ec(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Rn(i),null;case 1:return zn(i.type)&&xo(),Rn(i),null;case 3:return l=i.stateNode,Es(),kt(Bn),kt(An),Fc(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(n===null||n.child===null)&&(To(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,fi!==null&&(du(fi),fi=null))),tu(n,i),Rn(i),null;case 5:Ic(i);var h=Vr(Sa.current);if(a=i.type,n!==null&&i.stateNode!=null)hp(n,i,a,l,h),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!l){if(i.stateNode===null)throw Error(t(166));return Rn(i),null}if(n=Vr(Pi.current),To(i)){l=i.stateNode,a=i.type;var f=i.memoizedProps;switch(l[bi]=i,l[ga]=f,n=(i.mode&1)!==0,a){case"dialog":Ot("cancel",l),Ot("close",l);break;case"iframe":case"object":case"embed":Ot("load",l);break;case"video":case"audio":for(h=0;h<fa.length;h++)Ot(fa[h],l);break;case"source":Ot("error",l);break;case"img":case"image":case"link":Ot("error",l),Ot("load",l);break;case"details":Ot("toggle",l);break;case"input":tn(l,f),Ot("invalid",l);break;case"select":l._wrapperState={wasMultiple:!!f.multiple},Ot("invalid",l);break;case"textarea":Ln(l,f),Ot("invalid",l)}me(a,f),h=null;for(var E in f)if(f.hasOwnProperty(E)){var U=f[E];E==="children"?typeof U=="string"?l.textContent!==U&&(f.suppressHydrationWarning!==!0&&go(l.textContent,U,n),h=["children",U]):typeof U=="number"&&l.textContent!==""+U&&(f.suppressHydrationWarning!==!0&&go(l.textContent,U,n),h=["children",""+U]):o.hasOwnProperty(E)&&U!=null&&E==="onScroll"&&Ot("scroll",l)}switch(a){case"input":je(l),Ut(l,f,!0);break;case"textarea":je(l),Dn(l);break;case"select":case"option":break;default:typeof f.onClick=="function"&&(l.onclick=_o)}l=h,i.updateQueue=l,l!==null&&(i.flags|=4)}else{E=h.nodeType===9?h:h.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Lt(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=E.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof l.is=="string"?n=E.createElement(a,{is:l.is}):(n=E.createElement(a),a==="select"&&(E=n,l.multiple?E.multiple=!0:l.size&&(E.size=l.size))):n=E.createElementNS(n,a),n[bi]=i,n[ga]=l,up(n,i,!1,!1),i.stateNode=n;e:{switch(E=Ce(a,l),a){case"dialog":Ot("cancel",n),Ot("close",n),h=l;break;case"iframe":case"object":case"embed":Ot("load",n),h=l;break;case"video":case"audio":for(h=0;h<fa.length;h++)Ot(fa[h],n);h=l;break;case"source":Ot("error",n),h=l;break;case"img":case"image":case"link":Ot("error",n),Ot("load",n),h=l;break;case"details":Ot("toggle",n),h=l;break;case"input":tn(n,l),h=ht(n,l),Ot("invalid",n);break;case"option":h=l;break;case"select":n._wrapperState={wasMultiple:!!l.multiple},h=Z({},l,{value:void 0}),Ot("invalid",n);break;case"textarea":Ln(n,l),h=Tn(n,l),Ot("invalid",n);break;default:h=l}me(a,h),U=h;for(f in U)if(U.hasOwnProperty(f)){var G=U[f];f==="style"?te(n,G):f==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,G!=null&&Zt(n,G)):f==="children"?typeof G=="string"?(a!=="textarea"||G!=="")&&Je(n,G):typeof G=="number"&&Je(n,""+G):f!=="suppressContentEditableWarning"&&f!=="suppressHydrationWarning"&&f!=="autoFocus"&&(o.hasOwnProperty(f)?G!=null&&f==="onScroll"&&Ot("scroll",n):G!=null&&F(n,f,G,E))}switch(a){case"input":je(n),Ut(n,l,!1);break;case"textarea":je(n),Dn(n);break;case"option":l.value!=null&&n.setAttribute("value",""+_e(l.value));break;case"select":n.multiple=!!l.multiple,f=l.value,f!=null?sn(n,!!l.multiple,f,!1):l.defaultValue!=null&&sn(n,!!l.multiple,l.defaultValue,!0);break;default:typeof h.onClick=="function"&&(n.onclick=_o)}switch(a){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}}l&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Rn(i),null;case 6:if(n&&i.stateNode!=null)dp(n,i,n.memoizedProps,l);else{if(typeof l!="string"&&i.stateNode===null)throw Error(t(166));if(a=Vr(Sa.current),Vr(Pi.current),To(i)){if(l=i.stateNode,a=i.memoizedProps,l[bi]=i,(f=l.nodeValue!==a)&&(n=Qn,n!==null))switch(n.tag){case 3:go(l.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&go(l.nodeValue,a,(n.mode&1)!==0)}f&&(i.flags|=4)}else l=(a.nodeType===9?a:a.ownerDocument).createTextNode(l),l[bi]=i,i.stateNode=l}return Rn(i),null;case 13:if(kt(qt),l=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Vt&&Jn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)mf(),xs(),i.flags|=98560,f=!1;else if(f=To(i),l!==null&&l.dehydrated!==null){if(n===null){if(!f)throw Error(t(318));if(f=i.memoizedState,f=f!==null?f.dehydrated:null,!f)throw Error(t(317));f[bi]=i}else xs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Rn(i),f=!1}else fi!==null&&(du(fi),fi=null),f=!0;if(!f)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(l=l!==null,l!==(n!==null&&n.memoizedState!==null)&&l&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(qt.current&1)!==0?cn===0&&(cn=3):mu())),i.updateQueue!==null&&(i.flags|=4),Rn(i),null);case 4:return Es(),tu(n,i),n===null&&pa(i.stateNode.containerInfo),Rn(i),null;case 10:return bc(i.type._context),Rn(i),null;case 17:return zn(i.type)&&xo(),Rn(i),null;case 19:if(kt(qt),f=i.memoizedState,f===null)return Rn(i),null;if(l=(i.flags&128)!==0,E=f.rendering,E===null)if(l)Aa(f,!1);else{if(cn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(E=Po(n),E!==null){for(i.flags|=128,Aa(f,!1),l=E.updateQueue,l!==null&&(i.updateQueue=l,i.flags|=4),i.subtreeFlags=0,l=a,a=i.child;a!==null;)f=a,n=l,f.flags&=14680066,E=f.alternate,E===null?(f.childLanes=0,f.lanes=n,f.child=null,f.subtreeFlags=0,f.memoizedProps=null,f.memoizedState=null,f.updateQueue=null,f.dependencies=null,f.stateNode=null):(f.childLanes=E.childLanes,f.lanes=E.lanes,f.child=E.child,f.subtreeFlags=0,f.deletions=null,f.memoizedProps=E.memoizedProps,f.memoizedState=E.memoizedState,f.updateQueue=E.updateQueue,f.type=E.type,n=E.dependencies,f.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Ft(qt,qt.current&1|2),i.child}n=n.sibling}f.tail!==null&&Ht()>Cs&&(i.flags|=128,l=!0,Aa(f,!1),i.lanes=4194304)}else{if(!l)if(n=Po(E),n!==null){if(i.flags|=128,l=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Aa(f,!0),f.tail===null&&f.tailMode==="hidden"&&!E.alternate&&!Vt)return Rn(i),null}else 2*Ht()-f.renderingStartTime>Cs&&a!==1073741824&&(i.flags|=128,l=!0,Aa(f,!1),i.lanes=4194304);f.isBackwards?(E.sibling=i.child,i.child=E):(a=f.last,a!==null?a.sibling=E:i.child=E,f.last=E)}return f.tail!==null?(i=f.tail,f.rendering=i,f.tail=i.sibling,f.renderingStartTime=Ht(),i.sibling=null,a=qt.current,Ft(qt,l?a&1|2:a&1),i):(Rn(i),null);case 22:case 23:return pu(),l=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==l&&(i.flags|=8192),l&&(i.mode&1)!==0?(jn&1073741824)!==0&&(Rn(i),i.subtreeFlags&6&&(i.flags|=8192)):Rn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function n_(n,i){switch(Ec(i),i.tag){case 1:return zn(i.type)&&xo(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Es(),kt(Bn),kt(An),Fc(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return Ic(i),null;case 13:if(kt(qt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));xs()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return kt(qt),null;case 4:return Es(),null;case 10:return bc(i.type._context),null;case 22:case 23:return pu(),null;case 24:return null;default:return null}}var Bo=!1,bn=!1,i_=typeof WeakSet=="function"?WeakSet:Set,Ge=null;function ws(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(l){Jt(n,i,l)}else a.current=null}function nu(n,i,a){try{a()}catch(l){Jt(n,i,l)}}var fp=!1;function r_(n,i){if(pc=ro,n=Wd(),ac(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var h=l.anchorOffset,f=l.focusNode;l=l.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break e}var E=0,U=-1,G=-1,ce=0,xe=0,Ee=n,ve=null;t:for(;;){for(var Be;Ee!==a||h!==0&&Ee.nodeType!==3||(U=E+h),Ee!==f||l!==0&&Ee.nodeType!==3||(G=E+l),Ee.nodeType===3&&(E+=Ee.nodeValue.length),(Be=Ee.firstChild)!==null;)ve=Ee,Ee=Be;for(;;){if(Ee===n)break t;if(ve===a&&++ce===h&&(U=E),ve===f&&++xe===l&&(G=E),(Be=Ee.nextSibling)!==null)break;Ee=ve,ve=Ee.parentNode}Ee=Be}a=U===-1||G===-1?null:{start:U,end:G}}else a=null}a=a||{start:0,end:0}}else a=null;for(mc={focusedElem:n,selectionRange:a},ro=!1,Ge=i;Ge!==null;)if(i=Ge,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Ge=n;else for(;Ge!==null;){i=Ge;try{var qe=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(qe!==null){var Ye=qe.memoizedProps,en=qe.memoizedState,ne=i.stateNode,X=ne.getSnapshotBeforeUpdate(i.elementType===i.type?Ye:pi(i.type,Ye),en);ne.__reactInternalSnapshotBeforeUpdate=X}break;case 3:var le=i.stateNode.containerInfo;le.nodeType===1?le.textContent="":le.nodeType===9&&le.documentElement&&le.removeChild(le.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ae){Jt(i,i.return,Ae)}if(n=i.sibling,n!==null){n.return=i.return,Ge=n;break}Ge=i.return}return qe=fp,fp=!1,qe}function Ca(n,i,a){var l=i.updateQueue;if(l=l!==null?l.lastEffect:null,l!==null){var h=l=l.next;do{if((h.tag&n)===n){var f=h.destroy;h.destroy=void 0,f!==void 0&&nu(i,a,f)}h=h.next}while(h!==l)}}function zo(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var l=a.create;a.destroy=l()}a=a.next}while(a!==i)}}function iu(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function pp(n){var i=n.alternate;i!==null&&(n.alternate=null,pp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[bi],delete i[ga],delete i[xc],delete i[z0],delete i[H0])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function mp(n){return n.tag===5||n.tag===3||n.tag===4}function gp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||mp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function ru(n,i,a){var l=n.tag;if(l===5||l===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=_o));else if(l!==4&&(n=n.child,n!==null))for(ru(n,i,a),n=n.sibling;n!==null;)ru(n,i,a),n=n.sibling}function su(n,i,a){var l=n.tag;if(l===5||l===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(l!==4&&(n=n.child,n!==null))for(su(n,i,a),n=n.sibling;n!==null;)su(n,i,a),n=n.sibling}var yn=null,mi=!1;function _r(n,i,a){for(a=a.child;a!==null;)_p(n,i,a),a=a.sibling}function _p(n,i,a){if(oe&&typeof oe.onCommitFiberUnmount=="function")try{oe.onCommitFiberUnmount(H,a)}catch{}switch(a.tag){case 5:bn||ws(a,i);case 6:var l=yn,h=mi;yn=null,_r(n,i,a),yn=l,mi=h,yn!==null&&(mi?(n=yn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):yn.removeChild(a.stateNode));break;case 18:yn!==null&&(mi?(n=yn,a=a.stateNode,n.nodeType===8?vc(n.parentNode,a):n.nodeType===1&&vc(n,a),sa(n)):vc(yn,a.stateNode));break;case 4:l=yn,h=mi,yn=a.stateNode.containerInfo,mi=!0,_r(n,i,a),yn=l,mi=h;break;case 0:case 11:case 14:case 15:if(!bn&&(l=a.updateQueue,l!==null&&(l=l.lastEffect,l!==null))){h=l=l.next;do{var f=h,E=f.destroy;f=f.tag,E!==void 0&&((f&2)!==0||(f&4)!==0)&&nu(a,i,E),h=h.next}while(h!==l)}_r(n,i,a);break;case 1:if(!bn&&(ws(a,i),l=a.stateNode,typeof l.componentWillUnmount=="function"))try{l.props=a.memoizedProps,l.state=a.memoizedState,l.componentWillUnmount()}catch(U){Jt(a,i,U)}_r(n,i,a);break;case 21:_r(n,i,a);break;case 22:a.mode&1?(bn=(l=bn)||a.memoizedState!==null,_r(n,i,a),bn=l):_r(n,i,a);break;default:_r(n,i,a)}}function vp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new i_),i.forEach(function(l){var h=f_.bind(null,n,l);a.has(l)||(a.add(l),l.then(h,h))})}}function gi(n,i){var a=i.deletions;if(a!==null)for(var l=0;l<a.length;l++){var h=a[l];try{var f=n,E=i,U=E;e:for(;U!==null;){switch(U.tag){case 5:yn=U.stateNode,mi=!1;break e;case 3:yn=U.stateNode.containerInfo,mi=!0;break e;case 4:yn=U.stateNode.containerInfo,mi=!0;break e}U=U.return}if(yn===null)throw Error(t(160));_p(f,E,h),yn=null,mi=!1;var G=h.alternate;G!==null&&(G.return=null),h.return=null}catch(ce){Jt(h,i,ce)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)xp(i,n),i=i.sibling}function xp(n,i){var a=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(gi(i,n),Li(n),l&4){try{Ca(3,n,n.return),zo(3,n)}catch(Ye){Jt(n,n.return,Ye)}try{Ca(5,n,n.return)}catch(Ye){Jt(n,n.return,Ye)}}break;case 1:gi(i,n),Li(n),l&512&&a!==null&&ws(a,a.return);break;case 5:if(gi(i,n),Li(n),l&512&&a!==null&&ws(a,a.return),n.flags&32){var h=n.stateNode;try{Je(h,"")}catch(Ye){Jt(n,n.return,Ye)}}if(l&4&&(h=n.stateNode,h!=null)){var f=n.memoizedProps,E=a!==null?a.memoizedProps:f,U=n.type,G=n.updateQueue;if(n.updateQueue=null,G!==null)try{U==="input"&&f.type==="radio"&&f.name!=null&&$t(h,f),Ce(U,E);var ce=Ce(U,f);for(E=0;E<G.length;E+=2){var xe=G[E],Ee=G[E+1];xe==="style"?te(h,Ee):xe==="dangerouslySetInnerHTML"?Zt(h,Ee):xe==="children"?Je(h,Ee):F(h,xe,Ee,ce)}switch(U){case"input":pn(h,f);break;case"textarea":q(h,f);break;case"select":var ve=h._wrapperState.wasMultiple;h._wrapperState.wasMultiple=!!f.multiple;var Be=f.value;Be!=null?sn(h,!!f.multiple,Be,!1):ve!==!!f.multiple&&(f.defaultValue!=null?sn(h,!!f.multiple,f.defaultValue,!0):sn(h,!!f.multiple,f.multiple?[]:"",!1))}h[ga]=f}catch(Ye){Jt(n,n.return,Ye)}}break;case 6:if(gi(i,n),Li(n),l&4){if(n.stateNode===null)throw Error(t(162));h=n.stateNode,f=n.memoizedProps;try{h.nodeValue=f}catch(Ye){Jt(n,n.return,Ye)}}break;case 3:if(gi(i,n),Li(n),l&4&&a!==null&&a.memoizedState.isDehydrated)try{sa(i.containerInfo)}catch(Ye){Jt(n,n.return,Ye)}break;case 4:gi(i,n),Li(n);break;case 13:gi(i,n),Li(n),h=n.child,h.flags&8192&&(f=h.memoizedState!==null,h.stateNode.isHidden=f,!f||h.alternate!==null&&h.alternate.memoizedState!==null||(lu=Ht())),l&4&&vp(n);break;case 22:if(xe=a!==null&&a.memoizedState!==null,n.mode&1?(bn=(ce=bn)||xe,gi(i,n),bn=ce):gi(i,n),Li(n),l&8192){if(ce=n.memoizedState!==null,(n.stateNode.isHidden=ce)&&!xe&&(n.mode&1)!==0)for(Ge=n,xe=n.child;xe!==null;){for(Ee=Ge=xe;Ge!==null;){switch(ve=Ge,Be=ve.child,ve.tag){case 0:case 11:case 14:case 15:Ca(4,ve,ve.return);break;case 1:ws(ve,ve.return);var qe=ve.stateNode;if(typeof qe.componentWillUnmount=="function"){l=ve,a=ve.return;try{i=l,qe.props=i.memoizedProps,qe.state=i.memoizedState,qe.componentWillUnmount()}catch(Ye){Jt(l,a,Ye)}}break;case 5:ws(ve,ve.return);break;case 22:if(ve.memoizedState!==null){Mp(Ee);continue}}Be!==null?(Be.return=ve,Ge=Be):Mp(Ee)}xe=xe.sibling}e:for(xe=null,Ee=n;;){if(Ee.tag===5){if(xe===null){xe=Ee;try{h=Ee.stateNode,ce?(f=h.style,typeof f.setProperty=="function"?f.setProperty("display","none","important"):f.display="none"):(U=Ee.stateNode,G=Ee.memoizedProps.style,E=G!=null&&G.hasOwnProperty("display")?G.display:null,U.style.display=T("display",E))}catch(Ye){Jt(n,n.return,Ye)}}}else if(Ee.tag===6){if(xe===null)try{Ee.stateNode.nodeValue=ce?"":Ee.memoizedProps}catch(Ye){Jt(n,n.return,Ye)}}else if((Ee.tag!==22&&Ee.tag!==23||Ee.memoizedState===null||Ee===n)&&Ee.child!==null){Ee.child.return=Ee,Ee=Ee.child;continue}if(Ee===n)break e;for(;Ee.sibling===null;){if(Ee.return===null||Ee.return===n)break e;xe===Ee&&(xe=null),Ee=Ee.return}xe===Ee&&(xe=null),Ee.sibling.return=Ee.return,Ee=Ee.sibling}}break;case 19:gi(i,n),Li(n),l&4&&vp(n);break;case 21:break;default:gi(i,n),Li(n)}}function Li(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(mp(a)){var l=a;break e}a=a.return}throw Error(t(160))}switch(l.tag){case 5:var h=l.stateNode;l.flags&32&&(Je(h,""),l.flags&=-33);var f=gp(n);su(n,f,h);break;case 3:case 4:var E=l.stateNode.containerInfo,U=gp(n);ru(n,U,E);break;default:throw Error(t(161))}}catch(G){Jt(n,n.return,G)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function s_(n,i,a){Ge=n,yp(n)}function yp(n,i,a){for(var l=(n.mode&1)!==0;Ge!==null;){var h=Ge,f=h.child;if(h.tag===22&&l){var E=h.memoizedState!==null||Bo;if(!E){var U=h.alternate,G=U!==null&&U.memoizedState!==null||bn;U=Bo;var ce=bn;if(Bo=E,(bn=G)&&!ce)for(Ge=h;Ge!==null;)E=Ge,G=E.child,E.tag===22&&E.memoizedState!==null?Ep(h):G!==null?(G.return=E,Ge=G):Ep(h);for(;f!==null;)Ge=f,yp(f),f=f.sibling;Ge=h,Bo=U,bn=ce}Sp(n)}else(h.subtreeFlags&8772)!==0&&f!==null?(f.return=h,Ge=f):Sp(n)}}function Sp(n){for(;Ge!==null;){var i=Ge;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:bn||zo(5,i);break;case 1:var l=i.stateNode;if(i.flags&4&&!bn)if(a===null)l.componentDidMount();else{var h=i.elementType===i.type?a.memoizedProps:pi(i.type,a.memoizedProps);l.componentDidUpdate(h,a.memoizedState,l.__reactInternalSnapshotBeforeUpdate)}var f=i.updateQueue;f!==null&&Mf(i,f,l);break;case 3:var E=i.updateQueue;if(E!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}Mf(i,E,a)}break;case 5:var U=i.stateNode;if(a===null&&i.flags&4){a=U;var G=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":G.autoFocus&&a.focus();break;case"img":G.src&&(a.src=G.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ce=i.alternate;if(ce!==null){var xe=ce.memoizedState;if(xe!==null){var Ee=xe.dehydrated;Ee!==null&&sa(Ee)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}bn||i.flags&512&&iu(i)}catch(ve){Jt(i,i.return,ve)}}if(i===n){Ge=null;break}if(a=i.sibling,a!==null){a.return=i.return,Ge=a;break}Ge=i.return}}function Mp(n){for(;Ge!==null;){var i=Ge;if(i===n){Ge=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Ge=a;break}Ge=i.return}}function Ep(n){for(;Ge!==null;){var i=Ge;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{zo(4,i)}catch(G){Jt(i,a,G)}break;case 1:var l=i.stateNode;if(typeof l.componentDidMount=="function"){var h=i.return;try{l.componentDidMount()}catch(G){Jt(i,h,G)}}var f=i.return;try{iu(i)}catch(G){Jt(i,f,G)}break;case 5:var E=i.return;try{iu(i)}catch(G){Jt(i,E,G)}}}catch(G){Jt(i,i.return,G)}if(i===n){Ge=null;break}var U=i.sibling;if(U!==null){U.return=i.return,Ge=U;break}Ge=i.return}}var a_=Math.ceil,Ho=R.ReactCurrentDispatcher,au=R.ReactCurrentOwner,li=R.ReactCurrentBatchConfig,St=0,_n=null,nn=null,Sn=0,jn=0,As=dr(0),cn=0,Ra=null,Xr=0,Go=0,ou=0,ba=null,Gn=null,lu=0,Cs=1/0,$i=null,Vo=!1,cu=null,vr=null,Wo=!1,xr=null,Xo=0,Pa=0,uu=null,qo=-1,Yo=0;function Un(){return(St&6)!==0?Ht():qo!==-1?qo:qo=Ht()}function yr(n){return(n.mode&1)===0?1:(St&2)!==0&&Sn!==0?Sn&-Sn:V0.transition!==null?(Yo===0&&(Yo=bt()),Yo):(n=$e,n!==0||(n=window.event,n=n===void 0?16:Td(n.type)),n)}function _i(n,i,a,l){if(50<Pa)throw Pa=0,uu=null,Error(t(185));Qt(n,a,l),((St&2)===0||n!==_n)&&(n===_n&&((St&2)===0&&(Go|=a),cn===4&&Sr(n,Sn)),Vn(n,l),a===1&&St===0&&(i.mode&1)===0&&(Cs=Ht()+500,So&&pr()))}function Vn(n,i){var a=n.callbackNode;ft(n,i);var l=ut(n,n===_n?Sn:0);if(l===0)a!==null&&ea(a),n.callbackNode=null,n.callbackPriority=0;else if(i=l&-l,n.callbackPriority!==i){if(a!=null&&ea(a),i===1)n.tag===0?G0(wp.bind(null,n)):uf(wp.bind(null,n)),k0(function(){(St&6)===0&&pr()}),a=null;else{switch(Ci(l)){case 1:a=ta;break;case 4:a=to;break;case 16:a=as;break;case 536870912:a=A;break;default:a=as}a=Dp(a,Tp.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function Tp(n,i){if(qo=-1,Yo=0,(St&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Rs()&&n.callbackNode!==a)return null;var l=ut(n,n===_n?Sn:0);if(l===0)return null;if((l&30)!==0||(l&n.expiredLanes)!==0||i)i=Ko(n,l);else{i=l;var h=St;St|=2;var f=Cp();(_n!==n||Sn!==i)&&($i=null,Cs=Ht()+500,Yr(n,i));do try{c_();break}catch(U){Ap(n,U)}while(!0);Rc(),Ho.current=f,St=h,nn!==null?i=0:(_n=null,Sn=0,i=cn)}if(i!==0){if(i===2&&(h=Gt(n),h!==0&&(l=h,i=hu(n,h))),i===1)throw a=Ra,Yr(n,0),Sr(n,l),Vn(n,Ht()),a;if(i===6)Sr(n,l);else{if(h=n.current.alternate,(l&30)===0&&!o_(h)&&(i=Ko(n,l),i===2&&(f=Gt(n),f!==0&&(l=f,i=hu(n,f))),i===1))throw a=Ra,Yr(n,0),Sr(n,l),Vn(n,Ht()),a;switch(n.finishedWork=h,n.finishedLanes=l,i){case 0:case 1:throw Error(t(345));case 2:Kr(n,Gn,$i);break;case 3:if(Sr(n,l),(l&130023424)===l&&(i=lu+500-Ht(),10<i)){if(ut(n,0)!==0)break;if(h=n.suspendedLanes,(h&l)!==l){Un(),n.pingedLanes|=n.suspendedLanes&h;break}n.timeoutHandle=_c(Kr.bind(null,n,Gn,$i),i);break}Kr(n,Gn,$i);break;case 4:if(Sr(n,l),(l&4194240)===l)break;for(i=n.eventTimes,h=-1;0<l;){var E=31-Q(l);f=1<<E,E=i[E],E>h&&(h=E),l&=~f}if(l=h,l=Ht()-l,l=(120>l?120:480>l?480:1080>l?1080:1920>l?1920:3e3>l?3e3:4320>l?4320:1960*a_(l/1960))-l,10<l){n.timeoutHandle=_c(Kr.bind(null,n,Gn,$i),l);break}Kr(n,Gn,$i);break;case 5:Kr(n,Gn,$i);break;default:throw Error(t(329))}}}return Vn(n,Ht()),n.callbackNode===a?Tp.bind(null,n):null}function hu(n,i){var a=ba;return n.current.memoizedState.isDehydrated&&(Yr(n,i).flags|=256),n=Ko(n,i),n!==2&&(i=Gn,Gn=a,i!==null&&du(i)),n}function du(n){Gn===null?Gn=n:Gn.push.apply(Gn,n)}function o_(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var l=0;l<a.length;l++){var h=a[l],f=h.getSnapshot;h=h.value;try{if(!di(f(),h))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Sr(n,i){for(i&=~ou,i&=~Go,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-Q(i),l=1<<a;n[a]=-1,i&=~l}}function wp(n){if((St&6)!==0)throw Error(t(327));Rs();var i=ut(n,0);if((i&1)===0)return Vn(n,Ht()),null;var a=Ko(n,i);if(n.tag!==0&&a===2){var l=Gt(n);l!==0&&(i=l,a=hu(n,l))}if(a===1)throw a=Ra,Yr(n,0),Sr(n,i),Vn(n,Ht()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Kr(n,Gn,$i),Vn(n,Ht()),null}function fu(n,i){var a=St;St|=1;try{return n(i)}finally{St=a,St===0&&(Cs=Ht()+500,So&&pr())}}function qr(n){xr!==null&&xr.tag===0&&(St&6)===0&&Rs();var i=St;St|=1;var a=li.transition,l=$e;try{if(li.transition=null,$e=1,n)return n()}finally{$e=l,li.transition=a,St=i,(St&6)===0&&pr()}}function pu(){jn=As.current,kt(As)}function Yr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,O0(a)),nn!==null)for(a=nn.return;a!==null;){var l=a;switch(Ec(l),l.tag){case 1:l=l.type.childContextTypes,l!=null&&xo();break;case 3:Es(),kt(Bn),kt(An),Fc();break;case 5:Ic(l);break;case 4:Es();break;case 13:kt(qt);break;case 19:kt(qt);break;case 10:bc(l.type._context);break;case 22:case 23:pu()}a=a.return}if(_n=n,nn=n=Mr(n.current,null),Sn=jn=i,cn=0,Ra=null,ou=Go=Xr=0,Gn=ba=null,Gr!==null){for(i=0;i<Gr.length;i++)if(a=Gr[i],l=a.interleaved,l!==null){a.interleaved=null;var h=l.next,f=a.pending;if(f!==null){var E=f.next;f.next=h,l.next=E}a.pending=l}Gr=null}return n}function Ap(n,i){do{var a=nn;try{if(Rc(),No.current=Uo,Lo){for(var l=Yt.memoizedState;l!==null;){var h=l.queue;h!==null&&(h.pending=null),l=l.next}Lo=!1}if(Wr=0,gn=ln=Yt=null,Ma=!1,Ea=0,au.current=null,a===null||a.return===null){cn=1,Ra=i,nn=null;break}e:{var f=n,E=a.return,U=a,G=i;if(i=Sn,U.flags|=32768,G!==null&&typeof G=="object"&&typeof G.then=="function"){var ce=G,xe=U,Ee=xe.tag;if((xe.mode&1)===0&&(Ee===0||Ee===11||Ee===15)){var ve=xe.alternate;ve?(xe.updateQueue=ve.updateQueue,xe.memoizedState=ve.memoizedState,xe.lanes=ve.lanes):(xe.updateQueue=null,xe.memoizedState=null)}var Be=Qf(E);if(Be!==null){Be.flags&=-257,Jf(Be,E,U,f,i),Be.mode&1&&Zf(f,ce,i),i=Be,G=ce;var qe=i.updateQueue;if(qe===null){var Ye=new Set;Ye.add(G),i.updateQueue=Ye}else qe.add(G);break e}else{if((i&1)===0){Zf(f,ce,i),mu();break e}G=Error(t(426))}}else if(Vt&&U.mode&1){var en=Qf(E);if(en!==null){(en.flags&65536)===0&&(en.flags|=256),Jf(en,E,U,f,i),Ac(Ts(G,U));break e}}f=G=Ts(G,U),cn!==4&&(cn=2),ba===null?ba=[f]:ba.push(f),f=E;do{switch(f.tag){case 3:f.flags|=65536,i&=-i,f.lanes|=i;var ne=Kf(f,G,i);Sf(f,ne);break e;case 1:U=G;var X=f.type,le=f.stateNode;if((f.flags&128)===0&&(typeof X.getDerivedStateFromError=="function"||le!==null&&typeof le.componentDidCatch=="function"&&(vr===null||!vr.has(le)))){f.flags|=65536,i&=-i,f.lanes|=i;var Ae=$f(f,U,i);Sf(f,Ae);break e}}f=f.return}while(f!==null)}bp(a)}catch(Ze){i=Ze,nn===a&&a!==null&&(nn=a=a.return);continue}break}while(!0)}function Cp(){var n=Ho.current;return Ho.current=Uo,n===null?Uo:n}function mu(){(cn===0||cn===3||cn===2)&&(cn=4),_n===null||(Xr&268435455)===0&&(Go&268435455)===0||Sr(_n,Sn)}function Ko(n,i){var a=St;St|=2;var l=Cp();(_n!==n||Sn!==i)&&($i=null,Yr(n,i));do try{l_();break}catch(h){Ap(n,h)}while(!0);if(Rc(),St=a,Ho.current=l,nn!==null)throw Error(t(261));return _n=null,Sn=0,cn}function l_(){for(;nn!==null;)Rp(nn)}function c_(){for(;nn!==null&&!Or();)Rp(nn)}function Rp(n){var i=Lp(n.alternate,n,jn);n.memoizedProps=n.pendingProps,i===null?bp(n):nn=i,au.current=null}function bp(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=t_(a,i,jn),a!==null){nn=a;return}}else{if(a=n_(a,i),a!==null){a.flags&=32767,nn=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{cn=6,nn=null;return}}if(i=i.sibling,i!==null){nn=i;return}nn=i=n}while(i!==null);cn===0&&(cn=5)}function Kr(n,i,a){var l=$e,h=li.transition;try{li.transition=null,$e=1,u_(n,i,a,l)}finally{li.transition=h,$e=l}return null}function u_(n,i,a,l){do Rs();while(xr!==null);if((St&6)!==0)throw Error(t(327));a=n.finishedWork;var h=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var f=a.lanes|a.childLanes;if(Xe(n,f),n===_n&&(nn=_n=null,Sn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Wo||(Wo=!0,Dp(as,function(){return Rs(),null})),f=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||f){f=li.transition,li.transition=null;var E=$e;$e=1;var U=St;St|=4,au.current=null,r_(n,a),xp(a,n),P0(mc),ro=!!pc,mc=pc=null,n.current=a,s_(a),Kl(),St=U,$e=E,li.transition=f}else n.current=a;if(Wo&&(Wo=!1,xr=n,Xo=h),f=n.pendingLanes,f===0&&(vr=null),ee(a.stateNode),Vn(n,Ht()),i!==null)for(l=n.onRecoverableError,a=0;a<i.length;a++)h=i[a],l(h.value,{componentStack:h.stack,digest:h.digest});if(Vo)throw Vo=!1,n=cu,cu=null,n;return(Xo&1)!==0&&n.tag!==0&&Rs(),f=n.pendingLanes,(f&1)!==0?n===uu?Pa++:(Pa=0,uu=n):Pa=0,pr(),null}function Rs(){if(xr!==null){var n=Ci(Xo),i=li.transition,a=$e;try{if(li.transition=null,$e=16>n?16:n,xr===null)var l=!1;else{if(n=xr,xr=null,Xo=0,(St&6)!==0)throw Error(t(331));var h=St;for(St|=4,Ge=n.current;Ge!==null;){var f=Ge,E=f.child;if((Ge.flags&16)!==0){var U=f.deletions;if(U!==null){for(var G=0;G<U.length;G++){var ce=U[G];for(Ge=ce;Ge!==null;){var xe=Ge;switch(xe.tag){case 0:case 11:case 15:Ca(8,xe,f)}var Ee=xe.child;if(Ee!==null)Ee.return=xe,Ge=Ee;else for(;Ge!==null;){xe=Ge;var ve=xe.sibling,Be=xe.return;if(pp(xe),xe===ce){Ge=null;break}if(ve!==null){ve.return=Be,Ge=ve;break}Ge=Be}}}var qe=f.alternate;if(qe!==null){var Ye=qe.child;if(Ye!==null){qe.child=null;do{var en=Ye.sibling;Ye.sibling=null,Ye=en}while(Ye!==null)}}Ge=f}}if((f.subtreeFlags&2064)!==0&&E!==null)E.return=f,Ge=E;else e:for(;Ge!==null;){if(f=Ge,(f.flags&2048)!==0)switch(f.tag){case 0:case 11:case 15:Ca(9,f,f.return)}var ne=f.sibling;if(ne!==null){ne.return=f.return,Ge=ne;break e}Ge=f.return}}var X=n.current;for(Ge=X;Ge!==null;){E=Ge;var le=E.child;if((E.subtreeFlags&2064)!==0&&le!==null)le.return=E,Ge=le;else e:for(E=X;Ge!==null;){if(U=Ge,(U.flags&2048)!==0)try{switch(U.tag){case 0:case 11:case 15:zo(9,U)}}catch(Ze){Jt(U,U.return,Ze)}if(U===E){Ge=null;break e}var Ae=U.sibling;if(Ae!==null){Ae.return=U.return,Ge=Ae;break e}Ge=U.return}}if(St=h,pr(),oe&&typeof oe.onPostCommitFiberRoot=="function")try{oe.onPostCommitFiberRoot(H,n)}catch{}l=!0}return l}finally{$e=a,li.transition=i}}return!1}function Pp(n,i,a){i=Ts(a,i),i=Kf(n,i,1),n=gr(n,i,1),i=Un(),n!==null&&(Qt(n,1,i),Vn(n,i))}function Jt(n,i,a){if(n.tag===3)Pp(n,n,a);else for(;i!==null;){if(i.tag===3){Pp(i,n,a);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(vr===null||!vr.has(l))){n=Ts(a,n),n=$f(i,n,1),i=gr(i,n,1),n=Un(),i!==null&&(Qt(i,1,n),Vn(i,n));break}}i=i.return}}function h_(n,i,a){var l=n.pingCache;l!==null&&l.delete(i),i=Un(),n.pingedLanes|=n.suspendedLanes&a,_n===n&&(Sn&a)===a&&(cn===4||cn===3&&(Sn&130023424)===Sn&&500>Ht()-lu?Yr(n,0):ou|=a),Vn(n,i)}function Np(n,i){i===0&&((n.mode&1)===0?i=1:(i=Ve,Ve<<=1,(Ve&130023424)===0&&(Ve=4194304)));var a=Un();n=qi(n,i),n!==null&&(Qt(n,i,a),Vn(n,a))}function d_(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),Np(n,a)}function f_(n,i){var a=0;switch(n.tag){case 13:var l=n.stateNode,h=n.memoizedState;h!==null&&(a=h.retryLane);break;case 19:l=n.stateNode;break;default:throw Error(t(314))}l!==null&&l.delete(i),Np(n,a)}var Lp;Lp=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Bn.current)Hn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return Hn=!1,e_(n,i,a);Hn=(n.flags&131072)!==0}else Hn=!1,Vt&&(i.flags&1048576)!==0&&hf(i,Eo,i.index);switch(i.lanes=0,i.tag){case 2:var l=i.type;ko(n,i),n=i.pendingProps;var h=gs(i,An.current);Ms(i,a),h=Bc(null,i,l,n,h,a);var f=zc();return i.flags|=1,typeof h=="object"&&h!==null&&typeof h.render=="function"&&h.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,zn(l)?(f=!0,yo(i)):f=!1,i.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,Lc(i),h.updater=Fo,i.stateNode=h,h._reactInternals=i,qc(i,l,n,a),i=Zc(null,i,l,!0,f,a)):(i.tag=0,Vt&&f&&Mc(i),In(null,i,h,a),i=i.child),i;case 16:l=i.elementType;e:{switch(ko(n,i),n=i.pendingProps,h=l._init,l=h(l._payload),i.type=l,h=i.tag=m_(l),n=pi(l,n),h){case 0:i=$c(null,i,l,n,a);break e;case 1:i=rp(null,i,l,n,a);break e;case 11:i=jf(null,i,l,n,a);break e;case 14:i=ep(null,i,l,pi(l.type,n),a);break e}throw Error(t(306,l,""))}return i;case 0:return l=i.type,h=i.pendingProps,h=i.elementType===l?h:pi(l,h),$c(n,i,l,h,a);case 1:return l=i.type,h=i.pendingProps,h=i.elementType===l?h:pi(l,h),rp(n,i,l,h,a);case 3:e:{if(sp(i),n===null)throw Error(t(387));l=i.pendingProps,f=i.memoizedState,h=f.element,yf(n,i),bo(i,l,null,a);var E=i.memoizedState;if(l=E.element,f.isDehydrated)if(f={element:l,isDehydrated:!1,cache:E.cache,pendingSuspenseBoundaries:E.pendingSuspenseBoundaries,transitions:E.transitions},i.updateQueue.baseState=f,i.memoizedState=f,i.flags&256){h=Ts(Error(t(423)),i),i=ap(n,i,l,a,h);break e}else if(l!==h){h=Ts(Error(t(424)),i),i=ap(n,i,l,a,h);break e}else for(Jn=hr(i.stateNode.containerInfo.firstChild),Qn=i,Vt=!0,fi=null,a=vf(i,null,l,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(xs(),l===h){i=Ki(n,i,a);break e}In(n,i,l,a)}i=i.child}return i;case 5:return Ef(i),n===null&&wc(i),l=i.type,h=i.pendingProps,f=n!==null?n.memoizedProps:null,E=h.children,gc(l,h)?E=null:f!==null&&gc(l,f)&&(i.flags|=32),ip(n,i),In(n,i,E,a),i.child;case 6:return n===null&&wc(i),null;case 13:return op(n,i,a);case 4:return Dc(i,i.stateNode.containerInfo),l=i.pendingProps,n===null?i.child=ys(i,null,l,a):In(n,i,l,a),i.child;case 11:return l=i.type,h=i.pendingProps,h=i.elementType===l?h:pi(l,h),jf(n,i,l,h,a);case 7:return In(n,i,i.pendingProps,a),i.child;case 8:return In(n,i,i.pendingProps.children,a),i.child;case 12:return In(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(l=i.type._context,h=i.pendingProps,f=i.memoizedProps,E=h.value,Ft(Ao,l._currentValue),l._currentValue=E,f!==null)if(di(f.value,E)){if(f.children===h.children&&!Bn.current){i=Ki(n,i,a);break e}}else for(f=i.child,f!==null&&(f.return=i);f!==null;){var U=f.dependencies;if(U!==null){E=f.child;for(var G=U.firstContext;G!==null;){if(G.context===l){if(f.tag===1){G=Yi(-1,a&-a),G.tag=2;var ce=f.updateQueue;if(ce!==null){ce=ce.shared;var xe=ce.pending;xe===null?G.next=G:(G.next=xe.next,xe.next=G),ce.pending=G}}f.lanes|=a,G=f.alternate,G!==null&&(G.lanes|=a),Pc(f.return,a,i),U.lanes|=a;break}G=G.next}}else if(f.tag===10)E=f.type===i.type?null:f.child;else if(f.tag===18){if(E=f.return,E===null)throw Error(t(341));E.lanes|=a,U=E.alternate,U!==null&&(U.lanes|=a),Pc(E,a,i),E=f.sibling}else E=f.child;if(E!==null)E.return=f;else for(E=f;E!==null;){if(E===i){E=null;break}if(f=E.sibling,f!==null){f.return=E.return,E=f;break}E=E.return}f=E}In(n,i,h.children,a),i=i.child}return i;case 9:return h=i.type,l=i.pendingProps.children,Ms(i,a),h=ai(h),l=l(h),i.flags|=1,In(n,i,l,a),i.child;case 14:return l=i.type,h=pi(l,i.pendingProps),h=pi(l.type,h),ep(n,i,l,h,a);case 15:return tp(n,i,i.type,i.pendingProps,a);case 17:return l=i.type,h=i.pendingProps,h=i.elementType===l?h:pi(l,h),ko(n,i),i.tag=1,zn(l)?(n=!0,yo(i)):n=!1,Ms(i,a),qf(i,l,h),qc(i,l,h,a),Zc(null,i,l,!0,n,a);case 19:return cp(n,i,a);case 22:return np(n,i,a)}throw Error(t(156,i.tag))};function Dp(n,i){return js(n,i)}function p_(n,i,a,l){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ci(n,i,a,l){return new p_(n,i,a,l)}function gu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function m_(n){if(typeof n=="function")return gu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===$)return 11;if(n===ae)return 14}return 2}function Mr(n,i){var a=n.alternate;return a===null?(a=ci(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function $o(n,i,a,l,h,f){var E=2;if(l=n,typeof n=="function")gu(n)&&(E=1);else if(typeof n=="string")E=5;else e:switch(n){case x:return $r(a.children,h,f,i);case b:E=8,h|=8;break;case W:return n=ci(12,a,i,h|2),n.elementType=W,n.lanes=f,n;case J:return n=ci(13,a,i,h),n.elementType=J,n.lanes=f,n;case B:return n=ci(19,a,i,h),n.elementType=B,n.lanes=f,n;case K:return Zo(a,h,f,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case z:E=10;break e;case V:E=9;break e;case $:E=11;break e;case ae:E=14;break e;case ue:E=16,l=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ci(E,a,i,h),i.elementType=n,i.type=l,i.lanes=f,i}function $r(n,i,a,l){return n=ci(7,n,l,i),n.lanes=a,n}function Zo(n,i,a,l){return n=ci(22,n,l,i),n.elementType=K,n.lanes=a,n.stateNode={isHidden:!1},n}function _u(n,i,a){return n=ci(6,n,null,i),n.lanes=a,n}function vu(n,i,a){return i=ci(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function g_(n,i,a,l,h){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ct(0),this.expirationTimes=Ct(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ct(0),this.identifierPrefix=l,this.onRecoverableError=h,this.mutableSourceEagerHydrationData=null}function xu(n,i,a,l,h,f,E,U,G){return n=new g_(n,i,a,U,G),i===1?(i=1,f===!0&&(i|=8)):i=0,f=ci(3,null,null,i),n.current=f,f.stateNode=n,f.memoizedState={element:l,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Lc(f),n}function __(n,i,a){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:C,key:l==null?null:""+l,children:n,containerInfo:i,implementation:a}}function Ip(n){if(!n)return fr;n=n._reactInternals;e:{if(wi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(zn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(zn(a))return lf(n,a,i)}return i}function Up(n,i,a,l,h,f,E,U,G){return n=xu(a,l,!0,n,h,f,E,U,G),n.context=Ip(null),a=n.current,l=Un(),h=yr(a),f=Yi(l,h),f.callback=i??null,gr(a,f,h),n.current.lanes=h,Qt(n,h,l),Vn(n,l),n}function Qo(n,i,a,l){var h=i.current,f=Un(),E=yr(h);return a=Ip(a),i.context===null?i.context=a:i.pendingContext=a,i=Yi(f,E),i.payload={element:n},l=l===void 0?null:l,l!==null&&(i.callback=l),n=gr(h,i,E),n!==null&&(_i(n,h,E,f),Ro(n,h,E)),E}function Jo(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Fp(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function yu(n,i){Fp(n,i),(n=n.alternate)&&Fp(n,i)}function v_(){return null}var Op=typeof reportError=="function"?reportError:function(n){console.error(n)};function Su(n){this._internalRoot=n}jo.prototype.render=Su.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));Qo(n,i,null,null)},jo.prototype.unmount=Su.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;qr(function(){Qo(null,n,null,null)}),i[Gi]=null}};function jo(n){this._internalRoot=n}jo.prototype.unstable_scheduleHydration=function(n){if(n){var i=Ri();n={blockedOn:null,target:n,priority:i};for(var a=0;a<lr.length&&i!==0&&i<lr[a].priority;a++);lr.splice(a,0,n),a===0&&Md(n)}};function Mu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function el(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function kp(){}function x_(n,i,a,l,h){if(h){if(typeof l=="function"){var f=l;l=function(){var ce=Jo(E);f.call(ce)}}var E=Up(i,l,n,0,null,!1,!1,"",kp);return n._reactRootContainer=E,n[Gi]=E.current,pa(n.nodeType===8?n.parentNode:n),qr(),E}for(;h=n.lastChild;)n.removeChild(h);if(typeof l=="function"){var U=l;l=function(){var ce=Jo(G);U.call(ce)}}var G=xu(n,0,!1,null,null,!1,!1,"",kp);return n._reactRootContainer=G,n[Gi]=G.current,pa(n.nodeType===8?n.parentNode:n),qr(function(){Qo(i,G,a,l)}),G}function tl(n,i,a,l,h){var f=a._reactRootContainer;if(f){var E=f;if(typeof h=="function"){var U=h;h=function(){var G=Jo(E);U.call(G)}}Qo(i,E,n,h)}else E=x_(a,i,n,h,l);return Jo(E)}on=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=it(i.pendingLanes);a!==0&&(an(i,a|1),Vn(i,Ht()),(St&6)===0&&(Cs=Ht()+500,pr()))}break;case 13:qr(function(){var l=qi(n,1);if(l!==null){var h=Un();_i(l,n,1,h)}}),yu(n,1)}},ar=function(n){if(n.tag===13){var i=qi(n,134217728);if(i!==null){var a=Un();_i(i,n,134217728,a)}yu(n,134217728)}},hi=function(n){if(n.tag===13){var i=yr(n),a=qi(n,i);if(a!==null){var l=Un();_i(a,n,i,l)}yu(n,i)}},Ri=function(){return $e},gt=function(n,i){var a=$e;try{return $e=n,i()}finally{$e=a}},fe=function(n,i,a){switch(i){case"input":if(pn(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var l=a[i];if(l!==n&&l.form===n.form){var h=vo(l);if(!h)throw Error(t(90));Mt(l),pn(l,h)}}}break;case"textarea":q(n,a);break;case"select":i=a.value,i!=null&&sn(n,!!a.multiple,i,!1)}},Te=fu,Re=qr;var y_={usingClientEntryPoint:!1,Events:[_a,ps,vo,he,be,fu]},Na={findFiberByHostInstance:kr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},S_={bundleType:Na.bundleType,version:Na.version,rendererPackageName:Na.rendererPackageName,rendererConfig:Na.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:R.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Js(n),n===null?null:n.stateNode},findFiberByHostInstance:Na.findFiberByHostInstance||v_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var nl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!nl.isDisabled&&nl.supportsFiber)try{H=nl.inject(S_),oe=nl}catch{}}return Wn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=y_,Wn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Mu(i))throw Error(t(200));return __(n,i,null,a)},Wn.createRoot=function(n,i){if(!Mu(n))throw Error(t(299));var a=!1,l="",h=Op;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onRecoverableError!==void 0&&(h=i.onRecoverableError)),i=xu(n,1,!1,null,null,a,!1,l,h),n[Gi]=i.current,pa(n.nodeType===8?n.parentNode:n),new Su(i)},Wn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=Js(i),n=n===null?null:n.stateNode,n},Wn.flushSync=function(n){return qr(n)},Wn.hydrate=function(n,i,a){if(!el(i))throw Error(t(200));return tl(null,n,i,!0,a)},Wn.hydrateRoot=function(n,i,a){if(!Mu(n))throw Error(t(405));var l=a!=null&&a.hydratedSources||null,h=!1,f="",E=Op;if(a!=null&&(a.unstable_strictMode===!0&&(h=!0),a.identifierPrefix!==void 0&&(f=a.identifierPrefix),a.onRecoverableError!==void 0&&(E=a.onRecoverableError)),i=Up(i,null,n,1,a??null,h,!1,f,E),n[Gi]=i.current,pa(n),l)for(n=0;n<l.length;n++)a=l[n],h=a._getVersion,h=h(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,h]:i.mutableSourceEagerHydrationData.push(a,h);return new jo(i)},Wn.render=function(n,i,a){if(!el(i))throw Error(t(200));return tl(null,n,i,!1,a)},Wn.unmountComponentAtNode=function(n){if(!el(n))throw Error(t(40));return n._reactRootContainer?(qr(function(){tl(null,null,n,!1,function(){n._reactRootContainer=null,n[Gi]=null})}),!0):!1},Wn.unstable_batchedUpdates=fu,Wn.unstable_renderSubtreeIntoContainer=function(n,i,a,l){if(!el(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return tl(n,i,a,!1,l)},Wn.version="18.3.1-next-f1338f8080-20240426",Wn}var Wp;function R_(){if(Wp)return Tu.exports;Wp=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Tu.exports=C_(),Tu.exports}var Xp;function b_(){if(Xp)return il;Xp=1;var s=R_();return il.createRoot=s.createRoot,il.hydrateRoot=s.hydrateRoot,il}var P_=b_();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N_=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Jm=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var L_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D_=It.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:c,iconNode:u,...d},m)=>It.createElement("svg",{ref:m,...L_,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:Jm("lucide",o),...d},[...u.map(([p,_])=>It.createElement(p,_)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bt=(s,e)=>{const t=It.forwardRef(({className:r,...o},c)=>It.createElement(D_,{ref:c,iconNode:e,className:Jm(`lucide-${N_(s)}`,r),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I_=Bt("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U_=Bt("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qp=Bt("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F_=Bt("Bell",[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O_=Bt("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rl=Bt("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k_=Bt("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cu=Bt("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yp=Bt("Clock3",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16.5 12",key:"1aq6pp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oa=Bt("Dumbbell",[["path",{d:"M14.4 14.4 9.6 9.6",key:"ic80wn"}],["path",{d:"M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z",key:"nnl7wr"}],["path",{d:"m21.5 21.5-1.4-1.4",key:"1f1ice"}],["path",{d:"M3.9 3.9 2.5 2.5",key:"1evmna"}],["path",{d:"M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z",key:"yhosts"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B_=Bt("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kp=Bt("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z_=Bt("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H_=Bt("Move",[["path",{d:"M12 2v20",key:"t6zp3m"}],["path",{d:"m15 19-3 3-3-3",key:"11eu04"}],["path",{d:"m19 9 3 3-3 3",key:"1mg7y2"}],["path",{d:"M2 12h20",key:"9i4pu4"}],["path",{d:"m5 9-3 3 3 3",key:"j64kie"}],["path",{d:"m9 5 3-3 3 3",key:"l8vdw6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ru=Bt("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G_=Bt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V_=Bt("RotateCw",[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $p=Bt("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W_=Bt("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jm=Bt("Shirt",[["path",{d:"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z",key:"1wgbhj"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X_=Bt("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q_=Bt("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y_=Bt("Timer",[["line",{x1:"10",x2:"14",y1:"2",y2:"2",key:"14vaq8"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11",key:"17fdiu"}],["circle",{cx:"12",cy:"14",r:"8",key:"1e1u0o"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bu=Bt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K_=Bt("Youtube",[["path",{d:"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",key:"1q2vi4"}],["path",{d:"m10 15 5-3-5-3z",key:"1jp15x"}]]);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jh="187",Vs={ROTATE:0,DOLLY:1,PAN:2},Gs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$_=0,Zp=1,Z_=2,bl=1,Q_=2,ka=3,ts=0,Kn=1,qn=2,Ws=0,Ha=1,Qp=2,Jp=3,jp=4,J_=5,Hs=100,j_=101,ev=102,tv=103,nv=104,iv=200,rv=201,sv=202,av=203,eg=204,tg=205,ov=206,lv=207,cv=208,uv=209,hv=210,dv=211,fv=212,pv=213,mv=214,lh=0,ch=1,uh=2,Ga=3,hh=4,dh=5,fh=6,ph=7,ng=0,gv=1,_v=2,ir=0,ig=1,rg=2,sg=3,jh=4,ag=5,og=6,lg=7,cg=300,qs=301,Va=302,Pu=303,Nu=304,mh=1e3,nr=1001,gh=1002,Mn=1003,vv=1004,sl=1005,Yn=1006,Lu=1007,Pr=1008,ii=1009,ug=1010,hg=1011,Wa=1012,ed=1013,zi=1014,Oi=1015,Hi=1016,td=1017,nd=1018,Ys=1020,dg=35902,fg=35899,pg=1021,mg=1022,ki=1023,Lr=1026,Nr=1027,gg=1028,id=1029,ns=1030,rd=1031,sd=1033,Pl=33776,Nl=33777,Ll=33778,Dl=33779,_h=35840,vh=35841,xh=35842,yh=35843,Sh=36196,Mh=37492,Eh=37496,Th=37488,wh=37489,Ol=37490,Ah=37491,Ch=37808,Rh=37809,bh=37810,Ph=37811,Nh=37812,Lh=37813,Dh=37814,Ih=37815,Uh=37816,Fh=37817,Oh=37818,kh=37819,Bh=37820,zh=37821,Hh=36492,Gh=36494,Vh=36495,Wh=36283,Xh=36284,kl=36285,qh=36286,xv=3200,Yh=0,yv=1,br="",ni="srgb",Bl="srgb-linear",zl="linear",Pt="srgb",Du=7680,Sv=519,Mv=512,Ev=513,Tv=514,_g=515,wv=516,Av=517,vg=518,xg=519,Cv=35044,em="300 es",Ei=2e3,Xa=2001;function Rv(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Hl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function bv(){const s=Hl("canvas");return s.style.display="block",s}const tm={};function nm(...s){const e="THREE."+s.shift();console.log(e,...s)}function yg(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ot(...s){s=yg(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function At(...s){s=yg(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Il(...s){const e=s.join(" ");e in tm||(tm[e]=!0,ot(...s))}function Pv(s,e,t){return new Promise(function(r,o){function c(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(c,t);break;default:r()}}setTimeout(c,t)})}const Nv={[lh]:lh,[uh]:fh,[hh]:hh,[Ga]:dh,[ch]:ch,[fh]:uh,[ph]:ph,[dh]:Ga};class Ur{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const c=o.indexOf(t);c!==-1&&o.splice(c,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let c=0,u=o.length;c<u;c++)o[c].call(this,e);e.target=null}}}const Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ul=Math.PI/180,Kh=180/Math.PI;function Ya(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Pn[s&255]+Pn[s>>8&255]+Pn[s>>16&255]+Pn[s>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[r&255]+Pn[r>>8&255]+Pn[r>>16&255]+Pn[r>>24&255]).toLowerCase()}function mt(s,e,t){return Math.max(e,Math.min(t,s))}function Lv(s,e){return(s%e+e)%e}function Iu(s,e,t){return(1-t)*s+t*e}function Dv(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ad(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Iv(s,e){if(e.constructor===Float32Array)return s;const t=ad(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Uv(s,e){if(e.constructor===Float32Array)return s;const t=ad(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const Fv={DEG2RAD:Ul},_d=class _d{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(mt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(mt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),c=this.x-e.x,u=this.y-e.y;return this.x=c*r-u*o+e.x,this.y=c*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_d.prototype.isVector2=!0;let rt=_d;class Dr{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,c,u,d){let m=r[o+0],p=r[o+1],_=r[o+2],S=r[o+3],g=c[u+0],M=c[u+1],w=c[u+2],N=c[u+3];if(S!==N||m!==g||p!==M||_!==w){let y=m*g+p*M+_*w+S*N;y<0&&(g=-g,M=-M,w=-w,N=-N,y=-y);let v=1-d;if(y<.9995){const P=Math.acos(y),F=Math.sin(P);v=Math.sin(v*P)/F,d=Math.sin(d*P)/F,m=m*v+g*d,p=p*v+M*d,_=_*v+w*d,S=S*v+N*d}else{m=m*v+g*d,p=p*v+M*d,_=_*v+w*d,S=S*v+N*d;const P=1/Math.sqrt(m*m+p*p+_*_+S*S);m*=P,p*=P,_*=P,S*=P}}e[t]=m,e[t+1]=p,e[t+2]=_,e[t+3]=S}static multiplyQuaternionsFlat(e,t,r,o,c,u){const d=r[o],m=r[o+1],p=r[o+2],_=r[o+3],S=c[u],g=c[u+1],M=c[u+2],w=c[u+3];return e[t]=d*w+_*S+m*M-p*g,e[t+1]=m*w+_*g+p*S-d*M,e[t+2]=p*w+_*M+d*g-m*S,e[t+3]=_*w-d*S-m*g-p*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,c=e._z,u=e._order,d=Math.cos,m=Math.sin,p=d(r/2),_=d(o/2),S=d(c/2),g=m(r/2),M=m(o/2),w=m(c/2);switch(u){case"XYZ":this._x=g*_*S+p*M*w,this._y=p*M*S-g*_*w,this._z=p*_*w+g*M*S,this._w=p*_*S-g*M*w;break;case"YXZ":this._x=g*_*S+p*M*w,this._y=p*M*S-g*_*w,this._z=p*_*w-g*M*S,this._w=p*_*S+g*M*w;break;case"ZXY":this._x=g*_*S-p*M*w,this._y=p*M*S+g*_*w,this._z=p*_*w+g*M*S,this._w=p*_*S-g*M*w;break;case"ZYX":this._x=g*_*S-p*M*w,this._y=p*M*S+g*_*w,this._z=p*_*w-g*M*S,this._w=p*_*S+g*M*w;break;case"YZX":this._x=g*_*S+p*M*w,this._y=p*M*S+g*_*w,this._z=p*_*w-g*M*S,this._w=p*_*S-g*M*w;break;case"XZY":this._x=g*_*S-p*M*w,this._y=p*M*S-g*_*w,this._z=p*_*w+g*M*S,this._w=p*_*S+g*M*w;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],c=t[8],u=t[1],d=t[5],m=t[9],p=t[2],_=t[6],S=t[10],g=r+d+S;if(g>0){const M=.5/Math.sqrt(g+1);this._w=.25/M,this._x=(_-m)*M,this._y=(c-p)*M,this._z=(u-o)*M}else if(r>d&&r>S){const M=2*Math.sqrt(1+r-d-S);this._w=(_-m)/M,this._x=.25*M,this._y=(o+u)/M,this._z=(c+p)/M}else if(d>S){const M=2*Math.sqrt(1+d-r-S);this._w=(c-p)/M,this._x=(o+u)/M,this._y=.25*M,this._z=(m+_)/M}else{const M=2*Math.sqrt(1+S-r-d);this._w=(u-o)/M,this._x=(c+p)/M,this._y=(m+_)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,c=e._z,u=e._w,d=t._x,m=t._y,p=t._z,_=t._w;return this._x=r*_+u*d+o*p-c*m,this._y=o*_+u*m+c*d-r*p,this._z=c*_+u*p+r*m-o*d,this._w=u*_-r*d-o*m-c*p,this._onChangeCallback(),this}slerp(e,t){let r=e._x,o=e._y,c=e._z,u=e._w,d=this.dot(e);d<0&&(r=-r,o=-o,c=-c,u=-u,d=-d);let m=1-t;if(d<.9995){const p=Math.acos(d),_=Math.sin(p);m=Math.sin(m*p)/_,t=Math.sin(t*p)/_,this._x=this._x*m+r*t,this._y=this._y*m+o*t,this._z=this._z*m+c*t,this._w=this._w*m+u*t,this._onChangeCallback()}else this._x=this._x*m+r*t,this._y=this._y*m+o*t,this._z=this._z*m+c*t,this._w=this._w*m+u*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),c*Math.sin(t),c*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const vd=class vd{constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(im.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(im.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,c=e.elements;return this.x=c[0]*t+c[3]*r+c[6]*o,this.y=c[1]*t+c[4]*r+c[7]*o,this.z=c[2]*t+c[5]*r+c[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,c=e.elements,u=1/(c[3]*t+c[7]*r+c[11]*o+c[15]);return this.x=(c[0]*t+c[4]*r+c[8]*o+c[12])*u,this.y=(c[1]*t+c[5]*r+c[9]*o+c[13])*u,this.z=(c[2]*t+c[6]*r+c[10]*o+c[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,c=e.x,u=e.y,d=e.z,m=e.w,p=2*(u*o-d*r),_=2*(d*t-c*o),S=2*(c*r-u*t);return this.x=t+m*p+u*S-d*_,this.y=r+m*_+d*p-c*S,this.z=o+m*S+c*_-u*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,c=e.elements;return this.x=c[0]*t+c[4]*r+c[8]*o,this.y=c[1]*t+c[5]*r+c[9]*o,this.z=c[2]*t+c[6]*r+c[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(mt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,c=e.z,u=t.x,d=t.y,m=t.z;return this.x=o*m-c*d,this.y=c*u-r*m,this.z=r*d-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Uu.copy(this).projectOnVector(e),this.sub(Uu)}reflect(e){return this.sub(Uu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(mt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vd.prototype.isVector3=!0;let re=vd;const Uu=new re,im=new Dr,xd=class xd{constructor(e,t,r,o,c,u,d,m,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,c,u,d,m,p)}set(e,t,r,o,c,u,d,m,p){const _=this.elements;return _[0]=e,_[1]=o,_[2]=d,_[3]=t,_[4]=c,_[5]=m,_[6]=r,_[7]=u,_[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,c=this.elements,u=r[0],d=r[3],m=r[6],p=r[1],_=r[4],S=r[7],g=r[2],M=r[5],w=r[8],N=o[0],y=o[3],v=o[6],P=o[1],F=o[4],R=o[7],I=o[2],C=o[5],x=o[8];return c[0]=u*N+d*P+m*I,c[3]=u*y+d*F+m*C,c[6]=u*v+d*R+m*x,c[1]=p*N+_*P+S*I,c[4]=p*y+_*F+S*C,c[7]=p*v+_*R+S*x,c[2]=g*N+M*P+w*I,c[5]=g*y+M*F+w*C,c[8]=g*v+M*R+w*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],c=e[3],u=e[4],d=e[5],m=e[6],p=e[7],_=e[8];return t*u*_-t*d*p-r*c*_+r*d*m+o*c*p-o*u*m}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],c=e[3],u=e[4],d=e[5],m=e[6],p=e[7],_=e[8],S=_*u-d*p,g=d*m-_*c,M=p*c-u*m,w=t*S+r*g+o*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);const N=1/w;return e[0]=S*N,e[1]=(o*p-_*r)*N,e[2]=(d*r-o*u)*N,e[3]=g*N,e[4]=(_*t-o*m)*N,e[5]=(o*c-d*t)*N,e[6]=M*N,e[7]=(r*m-p*t)*N,e[8]=(u*t-r*c)*N,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,c,u,d){const m=Math.cos(c),p=Math.sin(c);return this.set(r*m,r*p,-r*(m*u+p*d)+u+e,-o*p,o*m,-o*(-p*u+m*d)+d+t,0,0,1),this}scale(e,t){return Il("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fu.makeScale(e,t)),this}rotate(e){return Il("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fu.makeRotation(-e)),this}translate(e,t){return Il("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};xd.prototype.isMatrix3=!0;let lt=xd;const Fu=new lt,rm=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sm=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ov(){const s={enabled:!0,workingColorSpace:Bl,spaces:{},convert:function(o,c,u){return this.enabled===!1||c===u||!c||!u||(this.spaces[c].transfer===Pt&&(o.r=rr(o.r),o.g=rr(o.g),o.b=rr(o.b)),this.spaces[c].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[c].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Pt&&(o.r=Xs(o.r),o.g=Xs(o.g),o.b=Xs(o.b))),o},workingToColorSpace:function(o,c){return this.convert(o,this.workingColorSpace,c)},colorSpaceToWorking:function(o,c){return this.convert(o,c,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===br?zl:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,c=this.workingColorSpace){return o.fromArray(this.spaces[c].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,c,u){return o.copy(this.spaces[u].fromXYZ).multiply(this.spaces[c].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[Bl]:{primaries:e,whitePoint:r,transfer:zl,toXYZ:rm,fromXYZ:sm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:e,whitePoint:r,transfer:Pt,toXYZ:rm,fromXYZ:sm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),s}const vt=Ov();function rr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Xs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let bs;class kv{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{bs===void 0&&(bs=Hl("canvas")),bs.width=e.width,bs.height=e.height;const o=bs.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=bs}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Hl("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),c=o.data;for(let u=0;u<c.length;u++)c[u]=rr(c[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(rr(t[r]/255)*255):t[r]=rr(t[r]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Bv=0;class od{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bv++}),this.uuid=Ya(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let c;if(Array.isArray(o)){c=[];for(let u=0,d=o.length;u<d;u++)o[u].isDataTexture?c.push(Ou(o[u].image)):c.push(Ou(o[u]))}else c=Ou(o);r.url=c}return t||(e.images[this.uuid]=r),r}}function Ou(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?kv.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}let zv=0;const ku=new re;class On extends Ur{constructor(e=On.DEFAULT_IMAGE,t=On.DEFAULT_MAPPING,r=nr,o=nr,c=Yn,u=Pr,d=ki,m=ii,p=On.DEFAULT_ANISOTROPY,_=br){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zv++}),this.uuid=Ya(),this.name="",this.source=new od(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=c,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=m,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ku).x}get height(){return this.source.getSize(ku).y}get depth(){return this.source.getSize(ku).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mh:e.x=e.x-Math.floor(e.x);break;case nr:e.x=e.x<0?0:1;break;case gh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mh:e.y=e.y-Math.floor(e.y);break;case nr:e.y=e.y<0?0:1;break;case gh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=cg;On.DEFAULT_ANISOTROPY=1;const yd=class yd{constructor(e=0,t=0,r=0,o=1){this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,c=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*c,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*c,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*c,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,c;const m=e.elements,p=m[0],_=m[4],S=m[8],g=m[1],M=m[5],w=m[9],N=m[2],y=m[6],v=m[10];if(Math.abs(_-g)<.01&&Math.abs(S-N)<.01&&Math.abs(w-y)<.01){if(Math.abs(_+g)<.1&&Math.abs(S+N)<.1&&Math.abs(w+y)<.1&&Math.abs(p+M+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const F=(p+1)/2,R=(M+1)/2,I=(v+1)/2,C=(_+g)/4,x=(S+N)/4,b=(w+y)/4;return F>R&&F>I?F<.01?(r=0,o=.707106781,c=.707106781):(r=Math.sqrt(F),o=C/r,c=x/r):R>I?R<.01?(r=.707106781,o=0,c=.707106781):(o=Math.sqrt(R),r=C/o,c=b/o):I<.01?(r=.707106781,o=.707106781,c=0):(c=Math.sqrt(I),r=x/c,o=b/c),this.set(r,o,c,t),this}let P=Math.sqrt((y-w)*(y-w)+(S-N)*(S-N)+(g-_)*(g-_));return Math.abs(P)<.001&&(P=1),this.x=(y-w)/P,this.y=(S-N)/P,this.z=(g-_)/P,this.w=Math.acos((p+M+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(mt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yd.prototype.isVector4=!0;let Kt=yd;class Hv extends Ur{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];const o=r.count;for(let c=0;c<o;c++)this.textures[c]=new On({width:e,height:t,depth:r.depth}),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,c=this.textures.length;o<c;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new od(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bi extends Hv{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class Sg extends On{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gv extends On{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Vl=class Vl{constructor(e,t,r,o,c,u,d,m,p,_,S,g,M,w,N,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,c,u,d,m,p,_,S,g,M,w,N,y)}set(e,t,r,o,c,u,d,m,p,_,S,g,M,w,N,y){const v=this.elements;return v[0]=e,v[4]=t,v[8]=r,v[12]=o,v[1]=c,v[5]=u,v[9]=d,v[13]=m,v[2]=p,v[6]=_,v[10]=S,v[14]=g,v[3]=M,v[7]=w,v[11]=N,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vl().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,r=e.elements,o=1/Ps.setFromMatrixColumn(e,0).length(),c=1/Ps.setFromMatrixColumn(e,1).length(),u=1/Ps.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*c,t[5]=r[5]*c,t[6]=r[6]*c,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,c=e.z,u=Math.cos(r),d=Math.sin(r),m=Math.cos(o),p=Math.sin(o),_=Math.cos(c),S=Math.sin(c);if(e.order==="XYZ"){const g=u*_,M=u*S,w=d*_,N=d*S;t[0]=m*_,t[4]=-m*S,t[8]=p,t[1]=M+w*p,t[5]=g-N*p,t[9]=-d*m,t[2]=N-g*p,t[6]=w+M*p,t[10]=u*m}else if(e.order==="YXZ"){const g=m*_,M=m*S,w=p*_,N=p*S;t[0]=g+N*d,t[4]=w*d-M,t[8]=u*p,t[1]=u*S,t[5]=u*_,t[9]=-d,t[2]=M*d-w,t[6]=N+g*d,t[10]=u*m}else if(e.order==="ZXY"){const g=m*_,M=m*S,w=p*_,N=p*S;t[0]=g-N*d,t[4]=-u*S,t[8]=w+M*d,t[1]=M+w*d,t[5]=u*_,t[9]=N-g*d,t[2]=-u*p,t[6]=d,t[10]=u*m}else if(e.order==="ZYX"){const g=u*_,M=u*S,w=d*_,N=d*S;t[0]=m*_,t[4]=w*p-M,t[8]=g*p+N,t[1]=m*S,t[5]=N*p+g,t[9]=M*p-w,t[2]=-p,t[6]=d*m,t[10]=u*m}else if(e.order==="YZX"){const g=u*m,M=u*p,w=d*m,N=d*p;t[0]=m*_,t[4]=N-g*S,t[8]=w*S+M,t[1]=S,t[5]=u*_,t[9]=-d*_,t[2]=-p*_,t[6]=M*S+w,t[10]=g-N*S}else if(e.order==="XZY"){const g=u*m,M=u*p,w=d*m,N=d*p;t[0]=m*_,t[4]=-S,t[8]=p*_,t[1]=g*S+N,t[5]=u*_,t[9]=M*S-w,t[2]=w*S-M,t[6]=d*_,t[10]=N*S+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vv,e,Wv)}lookAt(e,t,r){const o=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Tr.crossVectors(r,ei),Tr.lengthSq()===0&&(Math.abs(r.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Tr.crossVectors(r,ei)),Tr.normalize(),al.crossVectors(ei,Tr),o[0]=Tr.x,o[4]=al.x,o[8]=ei.x,o[1]=Tr.y,o[5]=al.y,o[9]=ei.y,o[2]=Tr.z,o[6]=al.z,o[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,c=this.elements,u=r[0],d=r[4],m=r[8],p=r[12],_=r[1],S=r[5],g=r[9],M=r[13],w=r[2],N=r[6],y=r[10],v=r[14],P=r[3],F=r[7],R=r[11],I=r[15],C=o[0],x=o[4],b=o[8],W=o[12],z=o[1],V=o[5],$=o[9],J=o[13],B=o[2],ae=o[6],ue=o[10],K=o[14],j=o[3],Y=o[7],Z=o[11],D=o[15];return c[0]=u*C+d*z+m*B+p*j,c[4]=u*x+d*V+m*ae+p*Y,c[8]=u*b+d*$+m*ue+p*Z,c[12]=u*W+d*J+m*K+p*D,c[1]=_*C+S*z+g*B+M*j,c[5]=_*x+S*V+g*ae+M*Y,c[9]=_*b+S*$+g*ue+M*Z,c[13]=_*W+S*J+g*K+M*D,c[2]=w*C+N*z+y*B+v*j,c[6]=w*x+N*V+y*ae+v*Y,c[10]=w*b+N*$+y*ue+v*Z,c[14]=w*W+N*J+y*K+v*D,c[3]=P*C+F*z+R*B+I*j,c[7]=P*x+F*V+R*ae+I*Y,c[11]=P*b+F*$+R*ue+I*Z,c[15]=P*W+F*J+R*K+I*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],c=e[12],u=e[1],d=e[5],m=e[9],p=e[13],_=e[2],S=e[6],g=e[10],M=e[14],w=e[3],N=e[7],y=e[11],v=e[15],P=m*M-p*g,F=d*M-p*S,R=d*g-m*S,I=u*M-p*_,C=u*g-m*_,x=u*S-d*_;return t*(N*P-y*F+v*R)-r*(w*P-y*I+v*C)+o*(w*F-N*I+v*x)-c*(w*R-N*C+y*x)}determinantAffine(){const e=this.elements,t=e[0],r=e[4],o=e[8],c=e[1],u=e[5],d=e[9],m=e[2],p=e[6],_=e[10];return t*(u*_-d*p)-r*(c*_-d*m)+o*(c*p-u*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],c=e[3],u=e[4],d=e[5],m=e[6],p=e[7],_=e[8],S=e[9],g=e[10],M=e[11],w=e[12],N=e[13],y=e[14],v=e[15],P=t*d-r*u,F=t*m-o*u,R=t*p-c*u,I=r*m-o*d,C=r*p-c*d,x=o*p-c*m,b=_*N-S*w,W=_*y-g*w,z=_*v-M*w,V=S*y-g*N,$=S*v-M*N,J=g*v-M*y,B=P*J-F*$+R*V+I*z-C*W+x*b;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const ae=1/B;return e[0]=(d*J-m*$+p*V)*ae,e[1]=(o*$-r*J-c*V)*ae,e[2]=(N*x-y*C+v*I)*ae,e[3]=(g*C-S*x-M*I)*ae,e[4]=(m*z-u*J-p*W)*ae,e[5]=(t*J-o*z+c*W)*ae,e[6]=(y*R-w*x-v*F)*ae,e[7]=(_*x-g*R+M*F)*ae,e[8]=(u*$-d*z+p*b)*ae,e[9]=(r*z-t*$-c*b)*ae,e[10]=(w*C-N*R+v*P)*ae,e[11]=(S*R-_*C-M*P)*ae,e[12]=(d*W-u*V-m*b)*ae,e[13]=(t*V-r*W+o*b)*ae,e[14]=(N*F-w*I-y*P)*ae,e[15]=(_*I-S*F+g*P)*ae,this}scale(e){const t=this.elements,r=e.x,o=e.y,c=e.z;return t[0]*=r,t[4]*=o,t[8]*=c,t[1]*=r,t[5]*=o,t[9]*=c,t[2]*=r,t[6]*=o,t[10]*=c,t[3]*=r,t[7]*=o,t[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),c=1-r,u=e.x,d=e.y,m=e.z,p=c*u,_=c*d;return this.set(p*u+r,p*d-o*m,p*m+o*d,0,p*d+o*m,_*d+r,_*m-o*u,0,p*m-o*d,_*m+o*u,c*m*m+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,c,u){return this.set(1,r,c,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,c=t._x,u=t._y,d=t._z,m=t._w,p=c+c,_=u+u,S=d+d,g=c*p,M=c*_,w=c*S,N=u*_,y=u*S,v=d*S,P=m*p,F=m*_,R=m*S,I=r.x,C=r.y,x=r.z;return o[0]=(1-(N+v))*I,o[1]=(M+R)*I,o[2]=(w-F)*I,o[3]=0,o[4]=(M-R)*C,o[5]=(1-(g+v))*C,o[6]=(y+P)*C,o[7]=0,o[8]=(w+F)*x,o[9]=(y-P)*x,o[10]=(1-(g+N))*x,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const c=this.determinantAffine();if(c===0)return r.set(1,1,1),t.identity(),this;let u=Ps.set(o[0],o[1],o[2]).length();const d=Ps.set(o[4],o[5],o[6]).length(),m=Ps.set(o[8],o[9],o[10]).length();c<0&&(u=-u),vi.copy(this);const p=1/u,_=1/d,S=1/m;return vi.elements[0]*=p,vi.elements[1]*=p,vi.elements[2]*=p,vi.elements[4]*=_,vi.elements[5]*=_,vi.elements[6]*=_,vi.elements[8]*=S,vi.elements[9]*=S,vi.elements[10]*=S,t.setFromRotationMatrix(vi),r.x=u,r.y=d,r.z=m,this}makePerspective(e,t,r,o,c,u,d=Ei,m=!1){const p=this.elements,_=2*c/(t-e),S=2*c/(r-o),g=(t+e)/(t-e),M=(r+o)/(r-o);let w,N;if(m)w=c/(u-c),N=u*c/(u-c);else if(d===Ei)w=-(u+c)/(u-c),N=-2*u*c/(u-c);else if(d===Xa)w=-u/(u-c),N=-u*c/(u-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=S,p[9]=M,p[13]=0,p[2]=0,p[6]=0,p[10]=w,p[14]=N,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,t,r,o,c,u,d=Ei,m=!1){const p=this.elements,_=2/(t-e),S=2/(r-o),g=-(t+e)/(t-e),M=-(r+o)/(r-o);let w,N;if(m)w=1/(u-c),N=u/(u-c);else if(d===Ei)w=-2/(u-c),N=-(u+c)/(u-c);else if(d===Xa)w=-1/(u-c),N=-c/(u-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=0,p[12]=g,p[1]=0,p[5]=S,p[9]=0,p[13]=M,p[2]=0,p[6]=0,p[10]=w,p[14]=N,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}};Vl.prototype.isMatrix4=!0;let Wt=Vl;const Ps=new re,vi=new Wt,Vv=new re(0,0,0),Wv=new re(1,1,1),Tr=new re,al=new re,ei=new re,am=new Wt,om=new Dr;class Ir{constructor(e=0,t=0,r=0,o=Ir.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,c=o[0],u=o[4],d=o[8],m=o[1],p=o[5],_=o[9],S=o[2],g=o[6],M=o[10];switch(t){case"XYZ":this._y=Math.asin(mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,M),this._z=Math.atan2(-u,c)):(this._x=Math.atan2(g,p),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-S,c),this._z=0);break;case"ZXY":this._x=Math.asin(mt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-S,M),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-mt(S,-1,1)),Math.abs(S)<.9999999?(this._x=Math.atan2(g,M),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(mt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-_,p),this._y=Math.atan2(-S,c)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(g,p),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-_,M),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return am.makeRotationFromQuaternion(e),this.setFromRotationMatrix(am,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return om.setFromEuler(this),this.setFromQuaternion(om,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ir.DEFAULT_ORDER="XYZ";class ld{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Xv=0;const lm=new re,Ns=new Dr,Zi=new Wt,ol=new re,La=new re,qv=new re,Yv=new Dr,cm=new re(1,0,0),um=new re(0,1,0),hm=new re(0,0,1),dm={type:"added"},Kv={type:"removed"},Ls={type:"childadded",child:null},Bu={type:"childremoved",child:null};class En extends Ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xv++}),this.uuid=Ya(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=En.DEFAULT_UP.clone();const e=new re,t=new Ir,r=new Dr,o=new re(1,1,1);function c(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(c),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Wt},normalMatrix:{value:new lt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=En.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ld,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis(cm,e)}rotateY(e){return this.rotateOnAxis(um,e)}rotateZ(e){return this.rotateOnAxis(hm,e)}translateOnAxis(e,t){return lm.copy(e).applyQuaternion(this.quaternion),this.position.add(lm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cm,e)}translateY(e){return this.translateOnAxis(um,e)}translateZ(e){return this.translateOnAxis(hm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?ol.copy(e):ol.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),La.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(La,ol,this.up):Zi.lookAt(ol,La,this.up),this.quaternion.setFromRotationMatrix(Zi),o&&(Zi.extractRotation(o.matrixWorld),Ns.setFromRotationMatrix(Zi),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(At("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dm),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):At("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kv),Bu.child=e,this.dispatchEvent(Bu),Bu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dm),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let c=0,u=o.length;c<u;c++)o[c].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,e,qv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,Yv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,r=e.y,o=e.z,c=this.matrix.elements;c[12]+=t-c[0]*t-c[4]*r-c[8]*o,c[13]+=r-c[1]*t-c[5]*r-c[9]*o,c[14]+=o-c[2]*t-c[6]*r-c[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){const c=this.children;for(let u=0,d=c.length;u<d;u++)c[u].updateWorldMatrix(!1,!0,r)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(d=>({...d})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function c(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let p=0,_=m.length;p<_;p++){const S=m[p];c(e.shapes,S)}else c(e.shapes,m)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,p=this.material.length;m<p;m++)d.push(c(e.materials,this.material[m]));o.material=d}else o.material=c(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];o.animations.push(c(e.animations,m))}}if(t){const d=u(e.geometries),m=u(e.materials),p=u(e.textures),_=u(e.images),S=u(e.shapes),g=u(e.skeletons),M=u(e.animations),w=u(e.nodes);d.length>0&&(r.geometries=d),m.length>0&&(r.materials=m),p.length>0&&(r.textures=p),_.length>0&&(r.images=_),S.length>0&&(r.shapes=S),g.length>0&&(r.skeletons=g),M.length>0&&(r.animations=M),w.length>0&&(r.nodes=w)}return r.object=o,r;function u(d){const m=[];for(const p in d){const _=d[p];delete _.metadata,m.push(_)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}En.DEFAULT_UP=new re(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ba extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $v={type:"move"};class zu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ba,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ba,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new re,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new re),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ba,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new re,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new re,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,c=null,u=null;const d=this._targetRay,m=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){u=!0;for(const N of e.hand.values()){const y=t.getJointPose(N,r),v=this._getHandJoint(p,N);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}const _=p.joints["index-finger-tip"],S=p.joints["thumb-tip"],g=_.position.distanceTo(S.position),M=.02,w=.005;p.inputState.pinching&&g>M+w?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&g<=M-w&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(c=t.getPose(e.gripSpace,r),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:e,target:this})));d!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&c!==null&&(o=c),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent($v)))}return d!==null&&(d.visible=o!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Ba;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const Mg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wr={h:0,s:0,l:0},ll={h:0,s:0,l:0};function Hu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class xt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,o=vt.workingColorSpace){return this.r=e,this.g=t,this.b=r,vt.colorSpaceToWorking(this,o),this}setHSL(e,t,r,o=vt.workingColorSpace){if(e=Lv(e,1),t=mt(t,0,1),r=mt(r,0,1),t===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+t):r+t-r*t,u=2*r-c;this.r=Hu(u,c,e+1/3),this.g=Hu(u,c,e),this.b=Hu(u,c,e-1/3)}return vt.colorSpaceToWorking(this,o),this}setStyle(e,t=ni){function r(c){c!==void 0&&parseFloat(c)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const u=o[1],d=o[2];switch(u){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,t);if(c=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(100,parseFloat(c[1]))/100,Math.min(100,parseFloat(c[2]))/100,Math.min(100,parseFloat(c[3]))/100,t);break;case"hsl":case"hsla":if(c=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=o[1],u=c.length;if(u===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(c,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ni){const r=Mg[e.toLowerCase()];return r!==void 0?this.setHex(r,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}copyLinearToSRGB(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ni){return vt.workingToColorSpace(Nn.copy(this),e),Math.round(mt(Nn.r*255,0,255))*65536+Math.round(mt(Nn.g*255,0,255))*256+Math.round(mt(Nn.b*255,0,255))}getHexString(e=ni){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(Nn.copy(this),t);const r=Nn.r,o=Nn.g,c=Nn.b,u=Math.max(r,o,c),d=Math.min(r,o,c);let m,p;const _=(d+u)/2;if(d===u)m=0,p=0;else{const S=u-d;switch(p=_<=.5?S/(u+d):S/(2-u-d),u){case r:m=(o-c)/S+(o<c?6:0);break;case o:m=(c-r)/S+2;break;case c:m=(r-o)/S+4;break}m/=6}return e.h=m,e.s=p,e.l=_,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=ni){vt.workingToColorSpace(Nn.copy(this),e);const t=Nn.r,r=Nn.g,o=Nn.b;return e!==ni?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(wr),this.setHSL(wr.h+e,wr.s+t,wr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(wr),e.getHSL(ll);const r=Iu(wr.h,ll.h,t),o=Iu(wr.s,ll.s,t),c=Iu(wr.l,ll.l,t);return this.setHSL(r,o,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,c=e.elements;return this.r=c[0]*t+c[3]*r+c[6]*o,this.g=c[1]*t+c[4]*r+c[7]*o,this.b=c[2]*t+c[5]*r+c[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nn=new xt;xt.NAMES=Mg;class Zv extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ir,this.environmentIntensity=1,this.environmentRotation=new Ir,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const xi=new re,Qi=new re,Gu=new re,Ji=new re,Ds=new re,Is=new re,fm=new re,Vu=new re,Wu=new re,Xu=new re,qu=new Kt,Yu=new Kt,Ku=new Kt;class Mi{constructor(e=new re,t=new re,r=new re){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),xi.subVectors(e,t),o.cross(xi);const c=o.lengthSq();return c>0?o.multiplyScalar(1/Math.sqrt(c)):o.set(0,0,0)}static getBarycoord(e,t,r,o,c){xi.subVectors(o,t),Qi.subVectors(r,t),Gu.subVectors(e,t);const u=xi.dot(xi),d=xi.dot(Qi),m=xi.dot(Gu),p=Qi.dot(Qi),_=Qi.dot(Gu),S=u*p-d*d;if(S===0)return c.set(0,0,0),null;const g=1/S,M=(p*m-d*_)*g,w=(u*_-d*m)*g;return c.set(1-M-w,w,M)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,r,o,c,u,d,m){return this.getBarycoord(e,t,r,o,Ji)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,Ji.x),m.addScaledVector(u,Ji.y),m.addScaledVector(d,Ji.z),m)}static getInterpolatedAttribute(e,t,r,o,c,u){return qu.setScalar(0),Yu.setScalar(0),Ku.setScalar(0),qu.fromBufferAttribute(e,t),Yu.fromBufferAttribute(e,r),Ku.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(qu,c.x),u.addScaledVector(Yu,c.y),u.addScaledVector(Ku,c.z),u}static isFrontFacing(e,t,r,o){return xi.subVectors(r,t),Qi.subVectors(e,t),xi.cross(Qi).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),xi.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Mi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Mi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,c){return Mi.getInterpolation(e,this.a,this.b,this.c,t,r,o,c)}containsPoint(e){return Mi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Mi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,c=this.c;let u,d;Ds.subVectors(o,r),Is.subVectors(c,r),Vu.subVectors(e,r);const m=Ds.dot(Vu),p=Is.dot(Vu);if(m<=0&&p<=0)return t.copy(r);Wu.subVectors(e,o);const _=Ds.dot(Wu),S=Is.dot(Wu);if(_>=0&&S<=_)return t.copy(o);const g=m*S-_*p;if(g<=0&&m>=0&&_<=0&&m-_>0)return u=m/(m-_),t.copy(r).addScaledVector(Ds,u);Xu.subVectors(e,c);const M=Ds.dot(Xu),w=Is.dot(Xu);if(w>=0&&M<=w)return t.copy(c);const N=M*p-m*w;if(N<=0&&p>=0&&w<=0)return d=p/(p-w),t.copy(r).addScaledVector(Is,d);const y=_*w-M*S;if(y<=0&&S-_>=0&&M-w>=0)return fm.subVectors(c,o),d=(S-_)/(S-_+(M-w)),t.copy(o).addScaledVector(fm,d);const v=1/(y+N+g);return u=N*v,d=g*v,t.copy(r).addScaledVector(Ds,u).addScaledVector(Is,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ka{constructor(e=new re(1/0,1/0,1/0),t=new re(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(t===!0&&c!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let u=0,d=c.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,yi):yi.fromBufferAttribute(c,u),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),cl.copy(r.boundingBox)),cl.applyMatrix4(e.matrixWorld),this.union(cl)}const o=e.children;for(let c=0,u=o.length;c<u;c++)this.expandByObject(o[c],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Da),ul.subVectors(this.max,Da),Us.subVectors(e.a,Da),Fs.subVectors(e.b,Da),Os.subVectors(e.c,Da),Ar.subVectors(Fs,Us),Cr.subVectors(Os,Fs),Zr.subVectors(Us,Os);let t=[0,-Ar.z,Ar.y,0,-Cr.z,Cr.y,0,-Zr.z,Zr.y,Ar.z,0,-Ar.x,Cr.z,0,-Cr.x,Zr.z,0,-Zr.x,-Ar.y,Ar.x,0,-Cr.y,Cr.x,0,-Zr.y,Zr.x,0];return!$u(t,Us,Fs,Os,ul)||(t=[1,0,0,0,1,0,0,0,1],!$u(t,Us,Fs,Os,ul))?!1:(hl.crossVectors(Ar,Cr),t=[hl.x,hl.y,hl.z],$u(t,Us,Fs,Os,ul))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ji=[new re,new re,new re,new re,new re,new re,new re,new re],yi=new re,cl=new Ka,Us=new re,Fs=new re,Os=new re,Ar=new re,Cr=new re,Zr=new re,Da=new re,ul=new re,hl=new re,Qr=new re;function $u(s,e,t,r,o){for(let c=0,u=s.length-3;c<=u;c+=3){Qr.fromArray(s,c);const d=o.x*Math.abs(Qr.x)+o.y*Math.abs(Qr.y)+o.z*Math.abs(Qr.z),m=e.dot(Qr),p=t.dot(Qr),_=r.dot(Qr);if(Math.max(-Math.max(m,p,_),Math.min(m,p,_))>d)return!1}return!0}const rn=new re,dl=new rt;let Qv=0;class es extends Ur{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Cv,this.updateRanges=[],this.gpuType=Oi,this.version=0,this._normalizationScale=e!==void 0?ad(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,c=this.itemSize;o<c;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)dl.fromBufferAttribute(this,t),dl.applyMatrix3(e),this.setXY(t,dl.x,dl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,c){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o),c=this._normalize(c)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Iv(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Uv(e,this.array)}}class Eg extends es{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class Tg extends es{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class hn extends es{constructor(e,t,r){super(new Float32Array(e),t,r)}}const Jv=new Ka,Ia=new re,Zu=new re;class cd{constructor(e=new re,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Jv.setFromPoints(e).getCenter(r);let o=0;for(let c=0,u=e.length;c<u;c++)o=Math.max(o,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ia.subVectors(e,this.center);const t=Ia.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(Ia,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ia.copy(e.center).add(Zu)),this.expandByPoint(Ia.copy(e.center).sub(Zu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let jv=0;const ui=new Wt,Qu=new En,ks=new re,ti=new Ka,Ua=new Ka,xn=new re;class Ti extends Ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jv++}),this.uuid=Ya(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rv(e)?Tg:Eg)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new lt().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,r){return ui.makeTranslation(e,t,r),this.applyMatrix4(ui),this}scale(e,t,r){return ui.makeScale(e,t,r),this.applyMatrix4(ui),this}lookAt(e){return Qu.lookAt(e),Qu.updateMatrix(),this.applyMatrix4(Qu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,c=e.length;o<c;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new hn(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const c=e[o];t.setXYZ(o,c.x,c.y,c.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ka);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new re(-1/0,-1/0,-1/0),new re(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const c=t[r];ti.setFromBufferAttribute(c),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&At('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cd);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new re,1/0);return}if(e){const r=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let c=0,u=t.length;c<u;c++){const d=t[c];Ua.setFromBufferAttribute(d),this.morphTargetsRelative?(xn.addVectors(ti.min,Ua.min),ti.expandByPoint(xn),xn.addVectors(ti.max,Ua.max),ti.expandByPoint(xn)):(ti.expandByPoint(Ua.min),ti.expandByPoint(Ua.max))}ti.getCenter(r);let o=0;for(let c=0,u=e.count;c<u;c++)xn.fromBufferAttribute(e,c),o=Math.max(o,r.distanceToSquared(xn));if(t)for(let c=0,u=t.length;c<u;c++){const d=t[c],m=this.morphTargetsRelative;for(let p=0,_=d.count;p<_;p++)xn.fromBufferAttribute(d,p),m&&(ks.fromBufferAttribute(e,p),xn.add(ks)),o=Math.max(o,r.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&At('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){At("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,c=t.uv;let u=this.getAttribute("tangent");(u===void 0||u.count!==r.count)&&(u=new es(new Float32Array(4*r.count),4),this.setAttribute("tangent",u));const d=[],m=[],p=new Uint8Array(r.count);for(let W=0;W<r.count;W++)d[W]=new re,m[W]=new re;const _=new re,S=new re,g=new re,M=new rt,w=new rt,N=new rt,y=new re,v=new re;function P(W,z,V){p[W]=p[z]=p[V]=1,_.fromBufferAttribute(r,W),S.fromBufferAttribute(r,z),g.fromBufferAttribute(r,V),M.fromBufferAttribute(c,W),w.fromBufferAttribute(c,z),N.fromBufferAttribute(c,V),S.sub(_),g.sub(_),w.sub(M),N.sub(M);const $=1/(w.x*N.y-N.x*w.y);isFinite($)&&(y.copy(S).multiplyScalar(N.y).addScaledVector(g,-w.y).multiplyScalar($),v.copy(g).multiplyScalar(w.x).addScaledVector(S,-N.x).multiplyScalar($),d[W].add(y),d[z].add(y),d[V].add(y),m[W].add(v),m[z].add(v),m[V].add(v))}let F=this.groups;F.length===0&&(F=[{start:0,count:e.count}]);for(let W=0,z=F.length;W<z;++W){const V=F[W],$=V.start,J=V.count;for(let B=$,ae=$+J;B<ae;B+=3)P(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const R=new re,I=new re,C=new re,x=new re;function b(W){C.fromBufferAttribute(o,W),x.copy(C);const z=d[W];R.copy(z),R.sub(C.multiplyScalar(C.dot(z))).normalize(),I.crossVectors(x,z);const $=I.dot(m[W])<0?-1:1;u.setXYZW(W,R.x,R.y,R.z,$)}for(let W=0,z=r.count;W<z;++W)p[W]&&b(W);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new es(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let g=0,M=r.count;g<M;g++)r.setXYZ(g,0,0,0);const o=new re,c=new re,u=new re,d=new re,m=new re,p=new re,_=new re,S=new re;if(e)for(let g=0,M=e.count;g<M;g+=3){const w=e.getX(g+0),N=e.getX(g+1),y=e.getX(g+2);o.fromBufferAttribute(t,w),c.fromBufferAttribute(t,N),u.fromBufferAttribute(t,y),_.subVectors(u,c),S.subVectors(o,c),_.cross(S),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,N),p.fromBufferAttribute(r,y),d.add(_),m.add(_),p.add(_),r.setXYZ(w,d.x,d.y,d.z),r.setXYZ(N,m.x,m.y,m.z),r.setXYZ(y,p.x,p.y,p.z)}else for(let g=0,M=t.count;g<M;g+=3)o.fromBufferAttribute(t,g+0),c.fromBufferAttribute(t,g+1),u.fromBufferAttribute(t,g+2),_.subVectors(u,c),S.subVectors(o,c),_.cross(S),r.setXYZ(g+0,_.x,_.y,_.z),r.setXYZ(g+1,_.x,_.y,_.z),r.setXYZ(g+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(d,m){const p=d.array,_=d.itemSize,S=d.normalized,g=new p.constructor(m.length*_);let M=0,w=0;for(let N=0,y=m.length;N<y;N++){d.isInterleavedBufferAttribute?M=m[N]*d.data.stride+d.offset:M=m[N]*_;for(let v=0;v<_;v++)g[w++]=p[M++]}return new es(g,_,S)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ti,r=this.index.array,o=this.attributes;for(const d in o){const m=o[d],p=e(m,r);t.setAttribute(d,p)}const c=this.morphAttributes;for(const d in c){const m=[],p=c[d];for(let _=0,S=p.length;_<S;_++){const g=p[_],M=e(g,r);m.push(M)}t.morphAttributes[d]=m}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,m=u.length;d<m;d++){const p=u[d];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const m in r){const p=r[m];e.data.attributes[m]=p.toJSON(e.data)}const o={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],_=[];for(let S=0,g=p.length;S<g;S++){const M=p[S];_.push(M.toJSON(e.data))}_.length>0&&(o[m]=_,c=!0)}c&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const o=e.attributes;for(const p in o){const _=o[p];this.setAttribute(p,_.clone(t))}const c=e.morphAttributes;for(const p in c){const _=[],S=c[p];for(let g=0,M=S.length;g<M;g++)_.push(S[g].clone(t));this.morphAttributes[p]=_}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let p=0,_=u.length;p<_;p++){const S=u[p];this.addGroup(S.start,S.count,S.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ju=new re,ex=new re,tx=new lt;class tr{constructor(e=new re(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=Ju.subVectors(r,t).cross(ex.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){const o=e.delta(Ju),c=this.normal.dot(o);if(c===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/c;return r===!0&&(u<0||u>1)?null:t.copy(e.start).addScaledVector(o,u)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||tx.getNormalMatrix(e),o=this.coplanarPoint(Ju).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let nx=0;class $a extends Ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=Ya(),this.name="",this.type="Material",this.blending=Ha,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eg,this.blendDst=tg,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Ga,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Du,this.stencilZFail=Du,this.stencilZPass=Du,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector2&&r&&r.isVector2||o&&o.isEuler&&r&&r.isEuler||o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(c=>c.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(c){const u=[];for(const d in c){const m=c[d];delete m.metadata,u.push(m)}return u}if(t){const c=o(e.textures),u=o(e.images);c.length>0&&(r.textures=c),u.length>0&&(r.images=u)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new tr().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new rt().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let c=0;c!==o;++c)r[c]=t[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const er=new re,ju=new re,fl=new re,pl=new re;class ud{constructor(e=new re,t=new re(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,er)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=er.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(er.copy(this.origin).addScaledVector(this.direction,t),er.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){ju.copy(e).add(t).multiplyScalar(.5),fl.copy(t).sub(e).normalize(),pl.copy(this.origin).sub(ju);const c=e.distanceTo(t)*.5,u=-this.direction.dot(fl),d=pl.dot(this.direction),m=-pl.dot(fl),p=pl.lengthSq(),_=Math.abs(1-u*u);let S,g,M,w;if(_>0)if(S=u*m-d,g=u*d-m,w=c*_,S>=0)if(g>=-w)if(g<=w){const N=1/_;S*=N,g*=N,M=S*(S+u*g+2*d)+g*(u*S+g+2*m)+p}else g=c,S=Math.max(0,-(u*g+d)),M=-S*S+g*(g+2*m)+p;else g=-c,S=Math.max(0,-(u*g+d)),M=-S*S+g*(g+2*m)+p;else g<=-w?(S=Math.max(0,-(-u*c+d)),g=S>0?-c:Math.min(Math.max(-c,-m),c),M=-S*S+g*(g+2*m)+p):g<=w?(S=0,g=Math.min(Math.max(-c,-m),c),M=g*(g+2*m)+p):(S=Math.max(0,-(u*c+d)),g=S>0?c:Math.min(Math.max(-c,-m),c),M=-S*S+g*(g+2*m)+p);else g=u>0?-c:c,S=Math.max(0,-(u*g+d)),M=-S*S+g*(g+2*m)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,S),o&&o.copy(ju).addScaledVector(fl,g),M}intersectSphere(e,t){if(e.radius<0)return null;er.subVectors(e.center,this.origin);const r=er.dot(this.direction),o=er.dot(er)-r*r,c=e.radius*e.radius;if(o>c)return null;const u=Math.sqrt(c-o),d=r-u,m=r+u;return m<0?null:d<0?this.at(m,t):this.at(d,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,c,u,d,m;const p=1/this.direction.x,_=1/this.direction.y,S=1/this.direction.z,g=this.origin;return p>=0?(r=(e.min.x-g.x)*p,o=(e.max.x-g.x)*p):(r=(e.max.x-g.x)*p,o=(e.min.x-g.x)*p),_>=0?(c=(e.min.y-g.y)*_,u=(e.max.y-g.y)*_):(c=(e.max.y-g.y)*_,u=(e.min.y-g.y)*_),r>u||c>o||((c>r||isNaN(r))&&(r=c),(u<o||isNaN(o))&&(o=u),S>=0?(d=(e.min.z-g.z)*S,m=(e.max.z-g.z)*S):(d=(e.max.z-g.z)*S,m=(e.min.z-g.z)*S),r>m||d>o)||((d>r||r!==r)&&(r=d),(m<o||o!==o)&&(o=m),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,er)!==null}intersectTriangle(e,t,r,o,c){const u=this.origin,d=this.direction,m=d.x,p=d.y,_=d.z,S=e.x-u.x,g=e.y-u.y,M=e.z-u.z,w=t.x-u.x,N=t.y-u.y,y=t.z-u.z,v=r.x-u.x,P=r.y-u.y,F=r.z-u.z,R=Math.abs(m),I=Math.abs(p),C=Math.abs(_);let x,b,W,z,V,$,J,B,ae,ue,K,j;if(R>=I&&R>=C?(W=m,$=S,ae=w,j=v,m>=0?(x=p,b=_,z=g,V=M,J=N,B=y,ue=P,K=F):(x=_,b=p,z=M,V=g,J=y,B=N,ue=F,K=P)):I>=C?(W=p,$=g,ae=N,j=P,p>=0?(x=_,b=m,z=M,V=S,J=y,B=w,ue=F,K=v):(x=m,b=_,z=S,V=M,J=w,B=y,ue=v,K=F)):(W=_,$=M,ae=y,j=F,_>=0?(x=m,b=p,z=S,V=g,J=w,B=N,ue=v,K=P):(x=p,b=m,z=g,V=S,J=N,B=w,ue=P,K=v)),W===0)return null;const Y=x/W,Z=b/W,D=1/W,ie=z-Y*$,Ne=V-Z*$,se=J-Y*ae,ge=B-Z*ae,Me=ue-Y*j,Ue=K-Z*j,_e=Me*ge-Ue*se,ze=ie*Ue-Ne*Me,yt=se*Ne-ge*ie;if(o){if(_e<0||ze<0||yt<0)return null}else if((_e<0||ze<0||yt<0)&&(_e>0||ze>0||yt>0))return null;const je=_e+ze+yt;if(je===0)return null;const Mt=D*(_e*$+ze*ae+yt*j);return(je>0?Mt<0:Mt>0)?null:this.at(Mt/je,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class wg extends $a{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ir,this.combine=ng,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const pm=new Wt,Jr=new ud,ml=new cd,mm=new re,gl=new re,_l=new re,vl=new re,eh=new re,xl=new re,gm=new re,yl=new re;class sr extends En{constructor(e=new Ti,t=new wg){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const d=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,c=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(c&&d){xl.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const _=d[m],S=c[m];_!==0&&(eh.fromBufferAttribute(S,e),u?xl.addScaledVector(eh,_):xl.addScaledVector(eh.sub(t),_))}t.add(xl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.material,c=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),ml.copy(r.boundingSphere),ml.applyMatrix4(c),Jr.copy(e.ray).recast(e.near),!(ml.containsPoint(Jr.origin)===!1&&(Jr.intersectSphere(ml,mm)===null||Jr.origin.distanceToSquared(mm)>(e.far-e.near)**2))&&(pm.copy(c).invert(),Jr.copy(e.ray).applyMatrix4(pm),!(r.boundingBox!==null&&Jr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Jr)))}_computeIntersections(e,t,r){let o;const c=this.geometry,u=this.material,d=c.index,m=c.attributes.position,p=c.attributes.uv,_=c.attributes.uv1,S=c.attributes.normal,g=c.groups,M=c.drawRange;if(d!==null)if(Array.isArray(u))for(let w=0,N=g.length;w<N;w++){const y=g[w],v=u[y.materialIndex],P=Math.max(y.start,M.start),F=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let R=P,I=F;R<I;R+=3){const C=d.getX(R),x=d.getX(R+1),b=d.getX(R+2);o=Sl(this,v,e,r,p,_,S,C,x,b),o&&(o.faceIndex=Math.floor(R/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const w=Math.max(0,M.start),N=Math.min(d.count,M.start+M.count);for(let y=w,v=N;y<v;y+=3){const P=d.getX(y),F=d.getX(y+1),R=d.getX(y+2);o=Sl(this,u,e,r,p,_,S,P,F,R),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}else if(m!==void 0)if(Array.isArray(u))for(let w=0,N=g.length;w<N;w++){const y=g[w],v=u[y.materialIndex],P=Math.max(y.start,M.start),F=Math.min(m.count,Math.min(y.start+y.count,M.start+M.count));for(let R=P,I=F;R<I;R+=3){const C=R,x=R+1,b=R+2;o=Sl(this,v,e,r,p,_,S,C,x,b),o&&(o.faceIndex=Math.floor(R/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const w=Math.max(0,M.start),N=Math.min(m.count,M.start+M.count);for(let y=w,v=N;y<v;y+=3){const P=y,F=y+1,R=y+2;o=Sl(this,u,e,r,p,_,S,P,F,R),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}}}function ix(s,e,t,r,o,c,u,d){let m;if(e.side===Kn?m=r.intersectTriangle(u,c,o,!0,d):m=r.intersectTriangle(o,c,u,e.side===ts,d),m===null)return null;yl.copy(d),yl.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(yl);return p<t.near||p>t.far?null:{distance:p,point:yl.clone(),object:s}}function Sl(s,e,t,r,o,c,u,d,m,p){s.getVertexPosition(d,gl),s.getVertexPosition(m,_l),s.getVertexPosition(p,vl);const _=ix(s,e,t,r,gl,_l,vl,gm);if(_){const S=new re;Mi.getBarycoord(gm,gl,_l,vl,S),o&&(_.uv=Mi.getInterpolatedAttribute(o,d,m,p,S,new rt)),c&&(_.uv1=Mi.getInterpolatedAttribute(c,d,m,p,S,new rt)),u&&(_.normal=Mi.getInterpolatedAttribute(u,d,m,p,S,new re),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const g={a:d,b:m,c:p,normal:new re,materialIndex:0};Mi.getNormal(gl,_l,vl,g.normal),_.face=g,_.barycoord=S}return _}class rx extends On{constructor(e=null,t=1,r=1,o,c,u,d,m,p=Mn,_=Mn,S,g){super(null,u,d,m,p,_,o,c,S,g),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const jr=new cd,sx=new rt(.5,.5),Ml=new re;class qa{constructor(e=new tr,t=new tr,r=new tr,o=new tr,c=new tr,u=new tr){this.planes=[e,t,r,o,c,u]}set(e,t,r,o,c,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(o),d[4].copy(c),d[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Ei,r=!1){const o=this.planes,c=e.elements,u=c[0],d=c[1],m=c[2],p=c[3],_=c[4],S=c[5],g=c[6],M=c[7],w=c[8],N=c[9],y=c[10],v=c[11],P=c[12],F=c[13],R=c[14],I=c[15];if(o[0].setComponents(p-u,M-_,v-w,I-P).normalize(),o[1].setComponents(p+u,M+_,v+w,I+P).normalize(),o[2].setComponents(p+d,M+S,v+N,I+F).normalize(),o[3].setComponents(p-d,M-S,v-N,I-F).normalize(),r)o[4].setComponents(m,g,y,R).normalize(),o[5].setComponents(p-m,M-g,v-y,I-R).normalize();else if(o[4].setComponents(p-m,M-g,v-y,I-R).normalize(),t===Ei)o[5].setComponents(p+m,M+g,v+y,I+R).normalize();else if(t===Xa)o[5].setComponents(m,g,y,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(jr)}intersectsSprite(e){jr.center.set(0,0,0);const t=sx.distanceTo(e.center);return jr.radius=.7071067811865476+t,jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(jr)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let c=0;c<6;c++)if(t[c].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Ml.x=o.normal.x>0?e.max.x:e.min.x,Ml.y=o.normal.y>0?e.max.y:e.min.y,Ml.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Ml)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const _m=new Wt;class hd{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,r=this._frustums;for(let o=0;o<t.length;o++){const c=t[o];_m.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),r[o]===void 0&&(r[o]=new qa),r[o].setFromProjectionMatrix(_m,c.coordinateSystem,c.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,r=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new qa),t[o].copy(r[o]);return this._count=e._count,this}clone(){return new hd().copy(this)}}class Ag extends On{constructor(e=[],t=qs,r,o,c,u,d,m,p,_){super(e,t,r,o,c,u,d,m,p,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ks extends On{constructor(e,t,r=zi,o,c,u,d=Mn,m=Mn,p,_=Lr,S=1){if(_!==Lr&&_!==Nr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:e,height:t,depth:S};super(g,o,c,u,d,m,_,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new od(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Cg extends Ks{constructor(e,t=zi,r=qs,o,c,u=Mn,d=Mn,m,p=Lr){const _={width:e,height:e,depth:1},S=[_,_,_,_,_,_];super(e,e,t,r,o,c,u,d,m,p),this.image=S,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Rg extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Za extends Ti{constructor(e=1,t=1,r=1,o=1,c=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:c,depthSegments:u};const d=this;o=Math.floor(o),c=Math.floor(c),u=Math.floor(u);const m=[],p=[],_=[],S=[];let g=0,M=0;w("z","y","x",-1,-1,r,t,e,u,c,0),w("z","y","x",1,-1,r,t,-e,u,c,1),w("x","z","y",1,1,e,r,t,o,u,2),w("x","z","y",1,-1,e,r,-t,o,u,3),w("x","y","z",1,-1,e,t,r,o,c,4),w("x","y","z",-1,-1,e,t,-r,o,c,5),this.setIndex(m),this.setAttribute("position",new hn(p,3)),this.setAttribute("normal",new hn(_,3)),this.setAttribute("uv",new hn(S,2));function w(N,y,v,P,F,R,I,C,x,b,W){const z=R/x,V=I/b,$=R/2,J=I/2,B=C/2,ae=x+1,ue=b+1;let K=0,j=0;const Y=new re;for(let Z=0;Z<ue;Z++){const D=Z*V-J;for(let ie=0;ie<ae;ie++){const Ne=ie*z-$;Y[N]=Ne*P,Y[y]=D*F,Y[v]=B,p.push(Y.x,Y.y,Y.z),Y[N]=0,Y[y]=0,Y[v]=C>0?1:-1,_.push(Y.x,Y.y,Y.z),S.push(ie/x),S.push(1-Z/b),K+=1}}for(let Z=0;Z<b;Z++)for(let D=0;D<x;D++){const ie=g+D+ae*Z,Ne=g+D+ae*(Z+1),se=g+(D+1)+ae*(Z+1),ge=g+(D+1)+ae*Z;m.push(ie,Ne,ge),m.push(Ne,se,ge),j+=6}d.addGroup(M,j,W),M+=j,g+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Za(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class dd extends Ti{constructor(e=1,t=32,r=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:r,thetaLength:o},t=Math.max(3,t);const c=[],u=[],d=[],m=[],p=new re,_=new rt;u.push(0,0,0),d.push(0,0,1),m.push(.5,.5);for(let S=0,g=3;S<=t;S++,g+=3){const M=r+S/t*o;p.x=e*Math.cos(M),p.y=e*Math.sin(M),u.push(p.x,p.y,p.z),d.push(0,0,1),_.x=(u[g]/e+1)/2,_.y=(u[g+1]/e+1)/2,m.push(_.x,_.y)}for(let S=1;S<=t;S++)c.push(S,S+1,0);this.setIndex(c),this.setAttribute("position",new hn(u,3)),this.setAttribute("normal",new hn(d,3)),this.setAttribute("uv",new hn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dd(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class fd extends Ti{constructor(e=1,t=1,r=1,o=32,c=1,u=!1,d=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:c,openEnded:u,thetaStart:d,thetaLength:m};const p=this;o=Math.floor(o),c=Math.floor(c);const _=[],S=[],g=[],M=[];let w=0;const N=[],y=r/2;let v=0;P(),u===!1&&(e>0&&F(!0),t>0&&F(!1)),this.setIndex(_),this.setAttribute("position",new hn(S,3)),this.setAttribute("normal",new hn(g,3)),this.setAttribute("uv",new hn(M,2));function P(){const R=new re,I=new re;let C=0;const x=(t-e)/r;for(let b=0;b<=c;b++){const W=[],z=b/c,V=z*(t-e)+e;for(let $=0;$<=o;$++){const J=$/o,B=J*m+d,ae=Math.sin(B),ue=Math.cos(B);I.x=V*ae,I.y=-z*r+y,I.z=V*ue,S.push(I.x,I.y,I.z),R.set(ae,x,ue).normalize(),g.push(R.x,R.y,R.z),M.push(J,1-z),W.push(w++)}N.push(W)}for(let b=0;b<o;b++)for(let W=0;W<c;W++){const z=N[W][b],V=N[W+1][b],$=N[W+1][b+1],J=N[W][b+1];(e>0||W!==0)&&(_.push(z,V,J),C+=3),(t>0||W!==c-1)&&(_.push(V,$,J),C+=3)}p.addGroup(v,C,0),v+=C}function F(R){const I=w,C=new rt,x=new re;let b=0;const W=R===!0?e:t,z=R===!0?1:-1;for(let $=1;$<=o;$++)S.push(0,y*z,0),g.push(0,z,0),M.push(.5,.5),w++;const V=w;for(let $=0;$<=o;$++){const B=$/o*m+d,ae=Math.cos(B),ue=Math.sin(B);x.x=W*ue,x.y=y*z,x.z=W*ae,S.push(x.x,x.y,x.z),g.push(0,z,0),C.x=ae*.5+.5,C.y=ue*.5*z+.5,M.push(C.x,C.y),w++}for(let $=0;$<o;$++){const J=I+$,B=V+$;R===!0?_.push(B,B+1,J):_.push(B+1,B,J),b+=3}p.addGroup(v,b,R===!0?1:2),v+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fd(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wl extends Ti{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const c=e/2,u=t/2,d=Math.floor(r),m=Math.floor(o),p=d+1,_=m+1,S=e/d,g=t/m,M=[],w=[],N=[],y=[];for(let v=0;v<_;v++){const P=v*g-u;for(let F=0;F<p;F++){const R=F*S-c;w.push(R,-P,0),N.push(0,0,1),y.push(F/d),y.push(1-v/m)}}for(let v=0;v<m;v++)for(let P=0;P<d;P++){const F=P+p*v,R=P+p*(v+1),I=P+1+p*(v+1),C=P+1+p*v;M.push(F,R,C),M.push(R,I,C)}this.setIndex(M),this.setAttribute("position",new hn(w,3)),this.setAttribute("normal",new hn(N,3)),this.setAttribute("uv",new hn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wl(e.width,e.height,e.widthSegments,e.heightSegments)}}class pd extends Ti{constructor(e=1,t=32,r=16,o=0,c=Math.PI*2,u=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:c,thetaStart:u,thetaLength:d},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const m=Math.min(u+d,Math.PI);let p=0;const _=[],S=new re,g=new re,M=[],w=[],N=[],y=[];for(let v=0;v<=r;v++){const P=[],F=v/r,R=u+F*d,I=e*Math.cos(R),C=Math.sqrt(e*e-I*I);let x=0;v===0&&u===0?x=.5/t:v===r&&m===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){const W=b/t,z=o+W*c;S.x=-C*Math.cos(z),S.y=I,S.z=C*Math.sin(z),w.push(S.x,S.y,S.z),g.copy(S).normalize(),N.push(g.x,g.y,g.z),y.push(W+x,1-F),P.push(p++)}_.push(P)}for(let v=0;v<r;v++)for(let P=0;P<t;P++){const F=_[v][P+1],R=_[v][P],I=_[v+1][P],C=_[v+1][P+1];(v!==0||u>0)&&M.push(F,R,C),(v!==r-1||m<Math.PI)&&M.push(R,I,C)}this.setIndex(M),this.setAttribute("position",new hn(w,3)),this.setAttribute("normal",new hn(N,3)),this.setAttribute("uv",new hn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pd(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function $s(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];if(vm(o))o.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone();else if(Array.isArray(o))if(vm(o[0])){const c=[];for(let u=0,d=o.length;u<d;u++)c[u]=o[u].clone();e[t][r]=c}else e[t][r]=o.slice();else e[t][r]=o}}return e}function Fn(s){const e={};for(let t=0;t<s.length;t++){const r=$s(s[t]);for(const o in r)e[o]=r[o]}return e}function vm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function ax(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function bg(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}const ox={clone:$s,merge:Fn};var lx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class is extends $a{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lx,this.fragmentShader=cx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=ax(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const r in e.uniforms){const o=e.uniforms[r];switch(this.uniforms[r]={},o.type){case"t":this.uniforms[r].value=t[o.value]||null;break;case"c":this.uniforms[r].value=new xt().setHex(o.value);break;case"v2":this.uniforms[r].value=new rt().fromArray(o.value);break;case"v3":this.uniforms[r].value=new re().fromArray(o.value);break;case"v4":this.uniforms[r].value=new Kt().fromArray(o.value);break;case"m3":this.uniforms[r].value=new lt().fromArray(o.value);break;case"m4":this.uniforms[r].value=new Wt().fromArray(o.value);break;default:this.uniforms[r].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ux extends is{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Di extends $a{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yh,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ir,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class hx extends $a{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class dx extends $a{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Pg extends En{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class fx extends Pg{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const th=new Wt,xm=new re,ym=new re;class px{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qa,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;xm.setFromMatrixPosition(e.matrixWorld),t.position.copy(xm),ym.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ym),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,o){th.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(th,e.coordinateSystem,e.reversedDepth);const c=this._frameExtents,u=o?o.z/c.x:1,d=o?o.w/c.y:1,m=o?o.x/c.x:0,p=o?o.y/c.y:0;e.coordinateSystem===Xa||e.reversedDepth?t.set(.5*u,0,0,.5*u+m,0,.5*d,0,.5*d+p,0,0,1,0,0,0,0,1):t.set(.5*u,0,0,.5*u+m,0,.5*d,0,.5*d+p,0,0,.5,.5,0,0,0,1),t.multiply(th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const El=new re,Tl=new Dr,Ii=new re;class Ng extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(El,Tl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(El,Tl,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){super.updateWorldMatrix(e,t,r),this.matrixWorld.decompose(El,Tl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(El,Tl,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Rr=new re,Sm=new rt,Mm=new rt;class Si extends Ng{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Kh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ul*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Kh*2*Math.atan(Math.tan(Ul*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z),Rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z)}getViewSize(e,t){return this.getViewBounds(e,Sm,Mm),t.subVectors(Mm,Sm)}setViewOffset(e,t,r,o,c,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ul*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,c=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const m=u.fullWidth,p=u.fullHeight;c+=u.offsetX*o/m,t-=u.offsetY*r/p,o*=u.width/m,r*=u.height/p}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+o,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Lg extends Ng{constructor(e=-1,t=1,r=1,o=-1,c=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=c,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,c,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let c=r-e,u=r+e,d=o+t,m=o-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,u=c+p*this.view.width,d-=_*this.view.offsetY,m=d-_*this.view.height}this.projectionMatrix.makeOrthographic(c,u,d,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class mx extends px{constructor(){super(new Lg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class nh extends Pg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new mx}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Bs=-90,zs=1;class $h extends En{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Si(Bs,zs,e,t);o.layers=this.layers,this.add(o);const c=new Si(Bs,zs,e,t);c.layers=this.layers,this.add(c);const u=new Si(Bs,zs,e,t);u.layers=this.layers,this.add(u);const d=new Si(Bs,zs,e,t);d.layers=this.layers,this.add(d);const m=new Si(Bs,zs,e,t);m.layers=this.layers,this.add(m);const p=new Si(Bs,zs,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,c,u,d,m]=t;for(const p of t)this.remove(p);if(e===Ei)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Xa)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,u,d,m,p,_]=this.children,S=e.getRenderTarget(),g=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;const N=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(r,0,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(r,1,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(r,2,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(r,3,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),e.setRenderTarget(r,4,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),r.texture.mipmapsAutoUpdate=N,e.setRenderTarget(r,5,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,_),e.setRenderTarget(S,g,M),e.xr.enabled=w,r.texture.needsPMREMUpdate=!0}}class gx extends Si{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Em=new Wt;class _x{constructor(e,t,r=0,o=1/0){this.ray=new ud(e,t),this.near=r,this.far=o,this.camera=null,this.layers=new ld,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):At("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Em.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Em),this}intersectObject(e,t=!0,r=[]){return Zh(e,this,r,t),r.sort(Tm),r}intersectObjects(e,t=!0,r=[]){for(let o=0,c=e.length;o<c;o++)Zh(e[o],this,r,t);return r.sort(Tm),r}}function Tm(s,e){return s.distance-e.distance}function Zh(s,e,t,r){let o=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(o=!1),o===!0&&r===!0){const c=s.children;for(let u=0,d=c.length;u<d;u++)Zh(c[u],e,t,!0)}}class wm{constructor(e=1,t=0,r=0){this.radius=e,this.phi=t,this.theta=r}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=mt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(mt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class vx extends Ur{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Am(s,e,t,r){const o=xx(r);switch(t){case pg:return s*e;case gg:return s*e/o.components*o.byteLength;case id:return s*e/o.components*o.byteLength;case ns:return s*e*2/o.components*o.byteLength;case rd:return s*e*2/o.components*o.byteLength;case mg:return s*e*3/o.components*o.byteLength;case ki:return s*e*4/o.components*o.byteLength;case sd:return s*e*4/o.components*o.byteLength;case Pl:case Nl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ll:case Dl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case vh:case yh:return Math.max(s,16)*Math.max(e,8)/4;case _h:case xh:return Math.max(s,8)*Math.max(e,8)/2;case Sh:case Mh:case Th:case wh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Eh:case Ol:case Ah:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ch:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Rh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case bh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ph:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Lh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ih:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Uh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Oh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case kh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Bh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case zh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Hh:case Gh:case Vh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Wh:case Xh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case kl:case qh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xx(s){switch(s){case ii:case ug:return{byteLength:1,components:1};case Wa:case hg:case Hi:return{byteLength:2,components:1};case td:case nd:return{byteLength:2,components:4};case zi:case ed:case Oi:return{byteLength:4,components:1};case dg:case fg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jh}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Dg(){let s=null,e=!1,t=null,r=null;function o(c,u){r=s.requestAnimationFrame(o),t(c,u)}return{start:function(){e!==!0&&t!==null&&s!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){t=c},setContext:function(c){s=c}}}function yx(s){const e=new WeakMap;function t(d,m){const p=d.array,_=d.usage,S=p.byteLength,g=s.createBuffer();s.bindBuffer(m,g),s.bufferData(m,p,_),d.onUploadCallback();let M;if(p instanceof Float32Array)M=s.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)M=s.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?M=s.HALF_FLOAT:M=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)M=s.SHORT;else if(p instanceof Uint32Array)M=s.UNSIGNED_INT;else if(p instanceof Int32Array)M=s.INT;else if(p instanceof Int8Array)M=s.BYTE;else if(p instanceof Uint8Array)M=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)M=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:g,type:M,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:S}}function r(d,m,p){const _=m.array,S=m.updateRanges;if(s.bindBuffer(p,d),S.length===0)s.bufferSubData(p,0,_);else{S.sort((M,w)=>M.start-w.start);let g=0;for(let M=1;M<S.length;M++){const w=S[g],N=S[M];N.start<=w.start+w.count+1?w.count=Math.max(w.count,N.start+N.count-w.start):(++g,S[g]=N)}S.length=g+1;for(let M=0,w=S.length;M<w;M++){const N=S[M];s.bufferSubData(p,N.start*_.BYTES_PER_ELEMENT,_,N.start,N.count)}m.clearUpdateRanges()}m.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=e.get(d);m&&(s.deleteBuffer(m.buffer),e.delete(d))}function u(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,t(d,m));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,d,m),p.version=d.version}}return{get:o,remove:c,update:u}}var Sx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mx=`#ifdef USE_ALPHAHASH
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
#endif`,Ex=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ax=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cx=`#ifdef USE_AOMAP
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
#endif`,Rx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bx=`#ifdef USE_BATCHING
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
#endif`,Px=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ix=`#ifdef USE_IRIDESCENCE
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
#endif`,Ux=`#ifdef USE_BUMPMAP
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
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wx=`#define PI 3.141592653589793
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
} // validated`,Xx=`vec3 transformedNormal = objectNormal;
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
#endif`,qx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$x=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jx=`#ifdef USE_ENVMAP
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
#endif`,jx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ey=`#ifdef USE_ENVMAP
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
#endif`,ty=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ny=`#ifdef USE_ENVMAP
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
#endif`,iy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ry=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ay=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,oy=`#ifdef USE_GRADIENTMAP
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
}`,ly=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dy=`#ifdef USE_ENVMAP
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
#endif`,fy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,my=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_y=`PhysicalMaterial material;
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
#endif`,vy=`uniform sampler2D dfgLUT;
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
}`,xy=`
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
#endif`,yy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,My=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ey=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ty=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ay=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ry=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,by=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Py=`#if defined( USE_POINTS_UV )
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
#endif`,Ny=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ly=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Iy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Uy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fy=`#ifdef USE_MORPHTARGETS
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
#endif`,Oy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ky=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,By=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vy=`#ifdef USE_NORMALMAP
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
#endif`,Wy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ky=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$y=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sS=`float getShadowMask() {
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
}`,aS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,oS=`#ifdef USE_SKINNING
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
#endif`,lS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cS=`#ifdef USE_SKINNING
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
#endif`,uS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pS=`#ifdef USE_TRANSMISSION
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
#endif`,mS=`#ifdef USE_TRANSMISSION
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
#endif`,gS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_S=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,SS=`uniform sampler2D t2D;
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
}`,MS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ES=`uniform float backgroundBlurriness;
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
}`,TS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AS=`#include <common>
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
}`,CS=`#if DEPTH_PACKING == 3200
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
}`,RS=`#define DISTANCE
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
}`,bS=`#define DISTANCE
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
}`,PS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,NS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LS=`uniform float scale;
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
}`,DS=`uniform vec3 diffuse;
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
}`,IS=`#include <common>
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
}`,US=`uniform vec3 diffuse;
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
}`,FS=`#define LAMBERT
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
}`,OS=`#define LAMBERT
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
}`,kS=`#define MATCAP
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
}`,BS=`#define MATCAP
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
}`,zS=`#define NORMAL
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
}`,HS=`#define NORMAL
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
}`,GS=`#define PHONG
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
}`,VS=`#define PHONG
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
}`,WS=`#define STANDARD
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
}`,XS=`#define STANDARD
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
}`,qS=`#define TOON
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
}`,YS=`#define TOON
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
}`,KS=`uniform float size;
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
}`,$S=`uniform vec3 diffuse;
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
}`,ZS=`#include <common>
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
}`,QS=`uniform vec3 color;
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
}`,JS=`uniform float rotation;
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
}`,jS=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:Sx,alphahash_pars_fragment:Mx,alphamap_fragment:Ex,alphamap_pars_fragment:Tx,alphatest_fragment:wx,alphatest_pars_fragment:Ax,aomap_fragment:Cx,aomap_pars_fragment:Rx,batching_pars_vertex:bx,batching_vertex:Px,begin_vertex:Nx,beginnormal_vertex:Lx,bsdfs:Dx,iridescence_fragment:Ix,bumpmap_pars_fragment:Ux,clipping_planes_fragment:Fx,clipping_planes_pars_fragment:Ox,clipping_planes_pars_vertex:kx,clipping_planes_vertex:Bx,color_fragment:zx,color_pars_fragment:Hx,color_pars_vertex:Gx,color_vertex:Vx,common:Wx,defaultnormal_vertex:Xx,displacementmap_pars_vertex:qx,displacementmap_vertex:Yx,emissivemap_fragment:Kx,emissivemap_pars_fragment:$x,colorspace_fragment:Zx,colorspace_pars_fragment:Qx,envmap_fragment:Jx,envmap_common_pars_fragment:jx,envmap_pars_fragment:ey,envmap_pars_vertex:ty,envmap_physical_pars_fragment:dy,envmap_vertex:ny,fog_vertex:iy,fog_pars_vertex:ry,fog_fragment:sy,fog_pars_fragment:ay,gradientmap_pars_fragment:oy,lightmap_pars_fragment:ly,lights_lambert_fragment:cy,lights_lambert_pars_fragment:uy,lights_pars_begin:hy,lights_toon_fragment:fy,lights_toon_pars_fragment:py,lights_phong_fragment:my,lights_phong_pars_fragment:gy,lights_physical_fragment:_y,lights_physical_pars_fragment:vy,lights_fragment_begin:xy,lights_fragment_maps:yy,lights_fragment_end:Sy,lightprobes_pars_fragment:My,logdepthbuf_fragment:Ey,logdepthbuf_pars_fragment:Ty,logdepthbuf_pars_vertex:wy,logdepthbuf_vertex:Ay,map_fragment:Cy,map_pars_fragment:Ry,map_particle_fragment:by,map_particle_pars_fragment:Py,metalnessmap_fragment:Ny,metalnessmap_pars_fragment:Ly,morphinstance_vertex:Dy,morphcolor_vertex:Iy,morphnormal_vertex:Uy,morphtarget_pars_vertex:Fy,morphtarget_vertex:Oy,normal_fragment_begin:ky,normal_fragment_maps:By,normal_pars_fragment:zy,normal_pars_vertex:Hy,normal_vertex:Gy,normalmap_pars_fragment:Vy,clearcoat_normal_fragment_begin:Wy,clearcoat_normal_fragment_maps:Xy,clearcoat_pars_fragment:qy,iridescence_pars_fragment:Yy,opaque_fragment:Ky,packing:$y,premultiplied_alpha_fragment:Zy,project_vertex:Qy,dithering_fragment:Jy,dithering_pars_fragment:jy,roughnessmap_fragment:eS,roughnessmap_pars_fragment:tS,shadowmap_pars_fragment:nS,shadowmap_pars_vertex:iS,shadowmap_vertex:rS,shadowmask_pars_fragment:sS,skinbase_vertex:aS,skinning_pars_vertex:oS,skinning_vertex:lS,skinnormal_vertex:cS,specularmap_fragment:uS,specularmap_pars_fragment:hS,tonemapping_fragment:dS,tonemapping_pars_fragment:fS,transmission_fragment:pS,transmission_pars_fragment:mS,uv_pars_fragment:gS,uv_pars_vertex:_S,uv_vertex:vS,worldpos_vertex:xS,background_vert:yS,background_frag:SS,backgroundCube_vert:MS,backgroundCube_frag:ES,cube_vert:TS,cube_frag:wS,depth_vert:AS,depth_frag:CS,distance_vert:RS,distance_frag:bS,equirect_vert:PS,equirect_frag:NS,linedashed_vert:LS,linedashed_frag:DS,meshbasic_vert:IS,meshbasic_frag:US,meshlambert_vert:FS,meshlambert_frag:OS,meshmatcap_vert:kS,meshmatcap_frag:BS,meshnormal_vert:zS,meshnormal_frag:HS,meshphong_vert:GS,meshphong_frag:VS,meshphysical_vert:WS,meshphysical_frag:XS,meshtoon_vert:qS,meshtoon_frag:YS,points_vert:KS,points_frag:$S,shadow_vert:ZS,shadow_frag:QS,sprite_vert:JS,sprite_frag:jS},ke={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Fi={basic:{uniforms:Fn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Fn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Fn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Fn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Fn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new xt(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Fn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Fn([ke.points,ke.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Fn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Fn([ke.common,ke.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Fn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Fn([ke.sprite,ke.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:Fn([ke.common,ke.displacementmap,{referencePosition:{value:new re},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:Fn([ke.lights,ke.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Fi.physical={uniforms:Fn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};const wl={r:0,b:0,g:0},eM=new Wt,Ig=new lt;Ig.set(-1,0,0,0,1,0,0,0,1);function tM(s,e,t,r,o,c){const u=new xt(0);let d=o===!0?0:1,m,p,_=null,S=0,g=null;function M(P){let F=P.isScene===!0?P.background:null;if(F&&F.isTexture){const R=P.backgroundBlurriness>0;F=e.get(F,R)}return F}function w(P){let F=!1;const R=M(P);R===null?y(u,d):R&&R.isColor&&(y(R,1),F=!0);const I=s.xr.getEnvironmentBlendMode();I==="additive"?t.buffers.color.setClear(0,0,0,1,c):I==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,c),(s.autoClear||F)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function N(P,F){const R=M(F);R&&R.isCubeTexture?(p===void 0&&(p=new sr(new Za(1,1,1),new is({name:"BackgroundCubeMaterial",uniforms:$s(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(I,C,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),p.material.uniforms.envMap.value=R,p.material.uniforms.backgroundBlurriness.value=F.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(eM.makeRotationFromEuler(F.backgroundRotation)).transpose(),R.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(Ig),p.material.toneMapped=vt.getTransfer(R.colorSpace)!==Pt,(_!==R||S!==R.version||g!==s.toneMapping)&&(p.material.needsUpdate=!0,_=R,S=R.version,g=s.toneMapping),p.layers.enableAll(),P.unshift(p,p.geometry,p.material,0,0,null)):R&&R.isTexture&&(m===void 0&&(m=new sr(new Wl(2,2),new is({name:"BackgroundMaterial",uniforms:$s(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(m)),m.material.uniforms.t2D.value=R,m.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,m.material.toneMapped=vt.getTransfer(R.colorSpace)!==Pt,R.matrixAutoUpdate===!0&&R.updateMatrix(),m.material.uniforms.uvTransform.value.copy(R.matrix),(_!==R||S!==R.version||g!==s.toneMapping)&&(m.material.needsUpdate=!0,_=R,S=R.version,g=s.toneMapping),m.layers.enableAll(),P.unshift(m,m.geometry,m.material,0,0,null))}function y(P,F){P.getRGB(wl,bg(s)),t.buffers.color.setClear(wl.r,wl.g,wl.b,F,c)}function v(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return u},setClearColor:function(P,F=1){u.set(P),d=F,y(u,d)},getClearAlpha:function(){return d},setClearAlpha:function(P){d=P,y(u,d)},render:w,addToRenderList:N,dispose:v}}function nM(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=g(null);let c=o,u=!1;function d(V,$,J,B,ae){let ue=!1;const K=S(V,B,J,$);c!==K&&(c=K,p(c.object)),ue=M(V,B,J,ae),ue&&w(V,B,J,ae),ae!==null&&e.update(ae,s.ELEMENT_ARRAY_BUFFER),(ue||u)&&(u=!1,R(V,$,J,B),ae!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ae).buffer))}function m(){return s.createVertexArray()}function p(V){return s.bindVertexArray(V)}function _(V){return s.deleteVertexArray(V)}function S(V,$,J,B){const ae=B.wireframe===!0;let ue=r[$.id];ue===void 0&&(ue={},r[$.id]=ue);const K=V.isInstancedMesh===!0?V.id:0;let j=ue[K];j===void 0&&(j={},ue[K]=j);let Y=j[J.id];Y===void 0&&(Y={},j[J.id]=Y);let Z=Y[ae];return Z===void 0&&(Z=g(m()),Y[ae]=Z),Z}function g(V){const $=[],J=[],B=[];for(let ae=0;ae<t;ae++)$[ae]=0,J[ae]=0,B[ae]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:J,attributeDivisors:B,object:V,attributes:{},index:null}}function M(V,$,J,B){const ae=c.attributes,ue=$.attributes;let K=0;const j=J.getAttributes();for(const Y in j)if(j[Y].location>=0){const D=ae[Y];let ie=ue[Y];if(ie===void 0&&(Y==="instanceMatrix"&&V.instanceMatrix&&(ie=V.instanceMatrix),Y==="instanceColor"&&V.instanceColor&&(ie=V.instanceColor)),D===void 0||D.attribute!==ie||ie&&D.data!==ie.data)return!0;K++}return c.attributesNum!==K||c.index!==B}function w(V,$,J,B){const ae={},ue=$.attributes;let K=0;const j=J.getAttributes();for(const Y in j)if(j[Y].location>=0){let D=ue[Y];D===void 0&&(Y==="instanceMatrix"&&V.instanceMatrix&&(D=V.instanceMatrix),Y==="instanceColor"&&V.instanceColor&&(D=V.instanceColor));const ie={};ie.attribute=D,D&&D.data&&(ie.data=D.data),ae[Y]=ie,K++}c.attributes=ae,c.attributesNum=K,c.index=B}function N(){const V=c.newAttributes;for(let $=0,J=V.length;$<J;$++)V[$]=0}function y(V){v(V,0)}function v(V,$){const J=c.newAttributes,B=c.enabledAttributes,ae=c.attributeDivisors;J[V]=1,B[V]===0&&(s.enableVertexAttribArray(V),B[V]=1),ae[V]!==$&&(s.vertexAttribDivisor(V,$),ae[V]=$)}function P(){const V=c.newAttributes,$=c.enabledAttributes;for(let J=0,B=$.length;J<B;J++)$[J]!==V[J]&&(s.disableVertexAttribArray(J),$[J]=0)}function F(V,$,J,B,ae,ue,K){K===!0?s.vertexAttribIPointer(V,$,J,ae,ue):s.vertexAttribPointer(V,$,J,B,ae,ue)}function R(V,$,J,B){N();const ae=B.attributes,ue=J.getAttributes(),K=$.defaultAttributeValues;for(const j in ue){const Y=ue[j];if(Y.location>=0){let Z=ae[j];if(Z===void 0&&(j==="instanceMatrix"&&V.instanceMatrix&&(Z=V.instanceMatrix),j==="instanceColor"&&V.instanceColor&&(Z=V.instanceColor)),Z!==void 0){const D=Z.normalized,ie=Z.itemSize,Ne=e.get(Z);if(Ne===void 0)continue;const se=Ne.buffer,ge=Ne.type,Me=Ne.bytesPerElement,Ue=ge===s.INT||ge===s.UNSIGNED_INT||Z.gpuType===ed;if(Z.isInterleavedBufferAttribute){const _e=Z.data,ze=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,yt=Z.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let je=0;je<Y.locationSize;je++)v(Y.location+je,_e.meshPerAttribute);V.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let je=0;je<Y.locationSize;je++)y(Y.location+je);s.bindBuffer(s.ARRAY_BUFFER,se);for(let je=0;je<Y.locationSize;je++)F(Y.location+je,ie/Y.locationSize,ge,D,ze*Me,(yt+ie/Y.locationSize*je)*Me,Ue)}else{if(Z.isInstancedBufferAttribute){for(let _e=0;_e<Y.locationSize;_e++)v(Y.location+_e,Z.meshPerAttribute);V.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let _e=0;_e<Y.locationSize;_e++)y(Y.location+_e);s.bindBuffer(s.ARRAY_BUFFER,se);for(let _e=0;_e<Y.locationSize;_e++)F(Y.location+_e,ie/Y.locationSize,ge,D,ie*Me,ie/Y.locationSize*_e*Me,Ue)}}else if(K!==void 0){const D=K[j];if(D!==void 0)switch(D.length){case 2:s.vertexAttrib2fv(Y.location,D);break;case 3:s.vertexAttrib3fv(Y.location,D);break;case 4:s.vertexAttrib4fv(Y.location,D);break;default:s.vertexAttrib1fv(Y.location,D)}}}}P()}function I(){W();for(const V in r){const $=r[V];for(const J in $){const B=$[J];for(const ae in B){const ue=B[ae];for(const K in ue)_(ue[K].object),delete ue[K];delete B[ae]}}delete r[V]}}function C(V){if(r[V.id]===void 0)return;const $=r[V.id];for(const J in $){const B=$[J];for(const ae in B){const ue=B[ae];for(const K in ue)_(ue[K].object),delete ue[K];delete B[ae]}}delete r[V.id]}function x(V){for(const $ in r){const J=r[$];for(const B in J){const ae=J[B];if(ae[V.id]===void 0)continue;const ue=ae[V.id];for(const K in ue)_(ue[K].object),delete ue[K];delete ae[V.id]}}}function b(V){for(const $ in r){const J=r[$],B=V.isInstancedMesh===!0?V.id:0,ae=J[B];if(ae!==void 0){for(const ue in ae){const K=ae[ue];for(const j in K)_(K[j].object),delete K[j];delete ae[ue]}delete J[B],Object.keys(J).length===0&&delete r[$]}}}function W(){z(),u=!0,c!==o&&(c=o,p(c.object))}function z(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:W,resetDefaultState:z,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:N,enableAttribute:y,disableUnusedAttributes:P}}function iM(s,e,t){let r;function o(m){r=m}function c(m,p){s.drawArrays(r,m,p),t.update(p,r,1)}function u(m,p,_){_!==0&&(s.drawArraysInstanced(r,m,p,_),t.update(p,r,_))}function d(m,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,p,0,_);let g=0;for(let M=0;M<_;M++)g+=p[M];t.update(g,r,1)}this.setMode=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=d}function rM(s,e,t,r){let o;function c(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(x){return!(x!==ki&&r.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(x){const b=x===Hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ii&&x!==Oi&&!b&&r.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function m(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const _=m(p);_!==p&&(ot("WebGLRenderer:",p,"not supported, using",_,"instead."),p=_);const S=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&S===!1;t.reversedDepthBuffer===!0&&S===!1&&ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&S===!0&&ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const M=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),N=s.getParameter(s.MAX_TEXTURE_SIZE),y=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),P=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),F=s.getParameter(s.MAX_VARYING_VECTORS),R=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),I=s.getParameter(s.MAX_SAMPLES),C=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:u,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:g,reversedDepthBuffer:S,maxTextures:M,maxVertexTextures:w,maxTextureSize:N,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:P,maxVaryings:F,maxFragmentUniforms:R,maxSamples:I,samples:C}}function sM(s){const e=this;let t=null,r=0,o=!1,c=!1;const u=new tr,d=new lt,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(S,g){const M=S.length!==0||g||r!==0||o;return o=g,r=S.length,M},this.beginShadows=function(){c=!0,_(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(S,g){t=_(S,g,0)},this.setState=function(S,g,M){const w=S.clippingPlanes,N=S.clipIntersection,y=S.clipShadows,v=s.get(S);if(!o||w===null||w.length===0||c&&!y)c?_(null):p();else{const P=c?0:r,F=P*4;let R=v.clippingState||null;m.value=R,R=_(w,g,F,M);for(let I=0;I!==F;++I)R[I]=t[I];v.clippingState=R,this.numIntersection=N?this.numPlanes:0,this.numPlanes+=P}};function p(){m.value!==t&&(m.value=t,m.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function _(S,g,M,w){const N=S!==null?S.length:0;let y=null;if(N!==0){if(y=m.value,w!==!0||y===null){const v=M+N*4,P=g.matrixWorldInverse;d.getNormalMatrix(P),(y===null||y.length<v)&&(y=new Float32Array(v));for(let F=0,R=M;F!==N;++F,R+=4)u.copy(S[F]).applyMatrix4(P,d),u.normal.toArray(y,R),y[R+3]=u.constant}m.value=y,m.needsUpdate=!0}return e.numPlanes=N,e.numIntersection=0,y}}class md extends Bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new Ag(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Za(5,5,5),c=new is({name:"CubemapFromEquirect",uniforms:$s(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Kn,blending:Ws});c.uniforms.tEquirect.value=t;const u=new sr(o,c),d=t.minFilter;return t.minFilter===Pr&&(t.minFilter=Yn),new $h(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,r=!0,o=!0){const c=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(c)}}const Cm=256,aM=3,oM=20,Ug=256,Fg=16,lM=3,cM=new re,uM=new xt;class Gl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $h(1,10,null),this._boxMesh=new sr(new Za(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,r=.1,o=100,c={}){const{size:u=256,position:d=cM}=c,m=this._renderer;this._setSize(u);const p=this._allocateTarget(),_=this._getSourceTarget(!0);t>0&&(_.texture.mipmapsAutoUpdate=!1);const S=m.autoClear,g=m.autoClearColor,M=m.autoClearDepth,w=m.autoClearStencil,N=e.background;m.autoClear=!0,m.autoClearColor=!0,m.autoClearDepth=!0,m.autoClearStencil=!0,N===null&&(e.background=m.getClearColor(uM));const y=new $h(r,o,_);return y.position.copy(d),y.update(m,e),m.autoClear=S,m.autoClearColor=g,m.autoClearDepth=M,m.autoClearStencil=w,e.background=N,t>0&&(_.texture.mipmapsAutoUpdate=!0,this._blur(p,t)),this._applyPMREM(p),p}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cm,Dv(e))}_fromTexture(e,t){e.mapping===qs||e.mapping===Va?this._setSize(e.image.length===0?Cm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,t=Rm(e,!1,!1),r=Math.log2(e)-aM;for(let o=0;o<=r;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==t||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Rm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,r){const o=this._boxMesh,c=this._cubeCamera;o.material=r,c.renderTarget=e,c.activeMipmapLevel=t;const u=e.width>>t;e.viewport.set(0,0,u,u),c.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===qs||e.mapping===Va?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hM(),this._integrationMaterial=dM());const t=this._cubeSize,r=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const c=this._integrationMaterial.uniforms;c.envMap.value=this._sourceTarget.texture,c.sourceLod.value=Math.log2(t/Fg);for(let u=0;u<=r;u++){const d=Gl.lodToRoughness(u,r);if(u>r-lM)c.roughness.value=d,this._renderCube(e,u,this._integrationMaterial);else{const m=d>0?Math.log2(t)+.5*Math.log2(6/(Ug*Math.pow(d,4)))+.5:0;o.roughness.value=d,o.lodBias.value=m,this._renderCube(e,u,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fM());const r=this._blurMaterial,o=r.uniforms,c=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=c.texture,this._renderCube(e,0,r),o.envMap.value=e.texture,this._renderCube(c,0,r)}}function Rm(s,e,t){return new md(s,{minFilter:Pr,generateMipmaps:e,type:Hi,colorSpace:Bl,depthBuffer:t})}function Qa(s,e,t){return new is({name:s,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:Kn,blending:Ws,depthTest:!1,depthWrite:!1})}function hM(){return Qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ug}u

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
	`)}function dM(){return Qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fg}},`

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
	`)}function fM(){return Qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${oM}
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
	`)}function bm(){return Qa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pm(){return Qa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function pM(s){let e=new WeakMap,t=new WeakMap,r=null;function o(g,M=!1){return g==null?null:M?u(g):c(g)}function c(g){if(g&&g.isTexture){const M=g.mapping;if(M===Pu||M===Nu)if(e.has(g)){const w=e.get(g).texture;return d(w,g.mapping)}else{const w=g.image;if(w&&w.height>0){const N=new md(w.height);return N.fromEquirectangularTexture(s,g),e.set(g,N),g.addEventListener("dispose",p),d(N.texture,g.mapping)}else return null}}return g}function u(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){const M=g.mapping,w=M===Pu||M===Nu,N=M===qs||M===Va;if(w||N){let y=t.get(g);const v=y!==void 0?y.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==v)return r===null&&(r=new Gl(s)),y=w?r.fromEquirectangular(g,y):r.fromCubemap(g,y),y.texture.pmremVersion=g.pmremVersion,t.set(g,y),y.texture;if(y!==void 0)return y.texture;{const P=g.image;return w&&P&&P.height>0||N&&P&&m(P)?(r===null&&(r=new Gl(s)),y=w?r.fromEquirectangular(g):r.fromCubemap(g),y.texture.pmremVersion=g.pmremVersion,t.set(g,y),g.addEventListener("dispose",_),y.texture):null}}}return g}function d(g,M){return M===Pu?g.mapping=qs:M===Nu&&(g.mapping=Va),g}function m(g){let M=0;const w=6;for(let N=0;N<w;N++)g[N]!==void 0&&M++;return M===w}function p(g){const M=g.target;M.removeEventListener("dispose",p);const w=e.get(M);w!==void 0&&(e.delete(M),w.dispose())}function _(g){const M=g.target;M.removeEventListener("dispose",_);const w=t.get(M);w!==void 0&&(t.delete(M),w.dispose())}function S(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:S}}function mM(s){const e={};function t(r){if(e[r]!==void 0)return e[r];const o=s.getExtension(r);return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&Il("WebGLRenderer: "+r+" extension not supported."),o}}}function gM(s,e,t,r){const o={},c=new WeakMap,u=new FinalizationRegistry(w=>delete o[w]);function d(w){m(w.target)}function m(w){w.index!==null&&e.remove(w.index);for(const y in w.attributes)e.remove(w.attributes[y]);w.removeEventListener("dispose",d),delete o[w.id],u.unregister(w);const N=c.get(w);N&&(e.remove(N),c.delete(w)),r.releaseStatesOfGeometry(w),w.isInstancedBufferGeometry===!0&&delete w._maxInstanceCount,t.memory.geometries--}function p(w,N){return o[N.id]!==void 0||(N.addEventListener("dispose",d),o[N.id]=new WeakRef(N),u.register(N,N.id,N),t.memory.geometries++),N}function _(w){const N=w.attributes;for(const y in N)e.update(N[y],s.ARRAY_BUFFER)}function S(w){const N=w.index,y=w.attributes.position;let v=0;if(y===void 0)return;const P=N!==null?N.array.length:y.array.length/3-1,F=y.count>=65535?Tg:Eg,R=new F(Math.ceil(P/3)*6,1),I=R.array;if(N!==null){const x=N.array;v=N.version;for(let b=0,W=0;b<P;b+=3){const z=x[b+0],V=x[b+1],$=x[b+2];I[W++]=z,I[W++]=V,I[W++]=V,I[W++]=$,I[W++]=$,I[W++]=z}}else{v=y.version;for(let x=0,b=0;x<P;x+=3){const W=x+0,z=x+1,V=x+2;I[b++]=W,I[b++]=z,I[b++]=z,I[b++]=V,I[b++]=V,I[b++]=W}}R.version=v;const C=c.get(w);C&&e.remove(C),c.set(w,R)}function g(w){const N=c.get(w);if(N){const y=w.index;y!==null&&N.version<y.version&&S(w)}else S(w);return c.get(w)}function M(){for(const w in o){const N=o[w].deref();N!==void 0&&m(N)}}return{get:p,update:_,getWireframeAttribute:g,dispose:M}}function _M(s,e,t){let r;function o(S){r=S}let c,u;function d(S){c=S.type,u=S.bytesPerElement}function m(S,g){s.drawElements(r,g,c,S*u),t.update(g,r,1)}function p(S,g,M){M!==0&&(s.drawElementsInstanced(r,g,c,S*u,M),t.update(g,r,M))}function _(S,g,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,g,0,c,S,0,M);let N=0;for(let y=0;y<M;y++)N+=g[y];t.update(N,r,1)}this.setMode=o,this.setIndex=d,this.render=m,this.renderInstances=p,this.renderMultiDraw=_}function vM(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,u,d){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=d*(c/3);break;case s.LINES:t.lines+=d*(c/2);break;case s.LINE_STRIP:t.lines+=d*(c-1);break;case s.LINE_LOOP:t.lines+=d*c;break;case s.POINTS:t.points+=d*c;break;default:At("WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function xM(s,e,t){const r=new WeakMap,o=new Kt;function c(u,d,m){const p=u.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,S=_!==void 0?_.length:0;let g=r.get(d);if(g===void 0||g.count!==S){let z=function(){b.dispose(),r.delete(d),d.removeEventListener("dispose",z)};var M=z;g!==void 0&&g.texture.dispose();const w=d.morphAttributes.position!==void 0,N=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,v=d.morphAttributes.position||[],P=d.morphAttributes.normal||[],F=d.morphAttributes.color||[];let R=0;w===!0&&(R=1),N===!0&&(R=2),y===!0&&(R=3);let I=d.attributes.position.count*R,C=1;I>e.maxTextureSize&&(C=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const x=new Float32Array(I*C*4*S),b=new Sg(x,I,C,S);b.type=Oi,b.needsUpdate=!0;const W=R*4;for(let V=0;V<S;V++){const $=v[V],J=P[V],B=F[V],ae=I*C*4*V;for(let ue=0;ue<$.count;ue++){const K=ue*W;w===!0&&(o.fromBufferAttribute($,ue),x[ae+K+0]=o.x,x[ae+K+1]=o.y,x[ae+K+2]=o.z,x[ae+K+3]=0),N===!0&&(o.fromBufferAttribute(J,ue),x[ae+K+4]=o.x,x[ae+K+5]=o.y,x[ae+K+6]=o.z,x[ae+K+7]=0),y===!0&&(o.fromBufferAttribute(B,ue),x[ae+K+8]=o.x,x[ae+K+9]=o.y,x[ae+K+10]=o.z,x[ae+K+11]=B.itemSize===4?o.w:1)}}g={count:S,texture:b,size:new rt(I,C)},r.set(d,g),d.addEventListener("dispose",z)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)m.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let w=0;for(let y=0;y<p.length;y++)w+=p[y];const N=d.morphTargetsRelative?1:1-w;m.getUniforms().setValue(s,"morphTargetBaseInfluence",N),m.getUniforms().setValue(s,"morphTargetInfluences",p)}m.getUniforms().setValue(s,"morphTargetsTexture",g.texture,t),m.getUniforms().setValue(s,"morphTargetsTextureSize",g.size)}return{update:c}}function yM(s,e,t,r,o){let c=new WeakMap;function u(p){const _=o.render.frame,S=p.geometry,g=e.get(p,S);if(c.get(g)!==_&&(e.update(g),c.set(g,_)),p.isInstancedMesh&&(p.hasEventListener("dispose",m)===!1&&p.addEventListener("dispose",m),c.get(p)!==_&&(t.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,s.ARRAY_BUFFER),c.set(p,_))),p.isSkinnedMesh){const M=p.skeleton;c.get(M)!==_&&(M.update(),c.set(M,_))}return g}function d(){c=new WeakMap}function m(p){const _=p.target;_.removeEventListener("dispose",m),r.releaseStatesOfObject(_),t.remove(_.instanceMatrix),_.instanceColor!==null&&t.remove(_.instanceColor)}return{update:u,dispose:d}}const SM={[ig]:"LINEAR_TONE_MAPPING",[rg]:"REINHARD_TONE_MAPPING",[sg]:"CINEON_TONE_MAPPING",[jh]:"ACES_FILMIC_TONE_MAPPING",[og]:"AGX_TONE_MAPPING",[lg]:"NEUTRAL_TONE_MAPPING",[ag]:"CUSTOM_TONE_MAPPING"};function MM(s,e,t,r,o,c){const u=new Bi(e,t,{type:s,depthBuffer:o,stencilBuffer:c,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,m=null,p=null;const _=new Ti;_.setAttribute("position",new hn([-1,3,0,-1,-1,0,3,-1,0],3)),_.setAttribute("uv",new hn([0,2,0,0,2,0],2));const S=new ux({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new sr(_,S),M=new Lg(-1,1,1,-1,0,1);let w=null,N=null,y=!1,v,P=null,F=[],R=!1;this.setSize=function(I,C){u.setSize(I,C),d!==null&&d.setSize(I,C),m!==null&&m.setSize(I,C);for(let x=0;x<F.length;x++){const b=F[x];b.setSize&&b.setSize(I,C)}},this.setEffects=function(I){F=I,R=F.length>0&&F[0].isRenderPass===!0;const C=u.width,x=u.height;F.length>0&&d===null&&(d=new Bi(C,x,{type:Hi,depthBuffer:!1,stencilBuffer:!1}),m=new Bi(C,x,{type:Hi,depthBuffer:!1,stencilBuffer:!1}));const b=o===!0&&F.some(W=>W.needsDepthTexture===!0);b!==(u.depthTexture!==null)&&(b===!0&&p===null&&(p=new Ks(C,x),c===!0&&(p.format=Nr,p.type=Ys)),u.dispose(),u.depthTexture=b?p:null,u.resolveDepthBuffer=b,u.storeMultisampledDepthBuffer=b);for(let W=0;W<F.length;W++){const z=F[W];z.setSize&&z.setSize(C,x),b&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(p)}},this.begin=function(I,C){if(y||I.toneMapping===ir&&F.length===0)return!1;if(P=C,C!==null){const x=C.width,b=C.height;(u.width!==x||u.height!==b)&&this.setSize(x,b)}return R===!1&&I.setRenderTarget(u),v=I.toneMapping,I.toneMapping=ir,!0},this.hasRenderPass=function(){return R},this.end=function(I,C){I.toneMapping=v,y=!0;let x=u,b=d;for(let W=0;W<F.length;W++){const z=F[W];z.enabled!==!1&&(z.render(I,b,x,C),z.needsSwap!==!1&&(x=b,b=b===d?m:d))}if(w!==I.outputColorSpace||N!==I.toneMapping){w=I.outputColorSpace,N=I.toneMapping,S.defines={},vt.getTransfer(w)===Pt&&(S.defines.SRGB_TRANSFER="");const W=SM[N];W&&(S.defines[W]=""),S.needsUpdate=!0}S.uniforms.tDiffuse.value=x.texture,I.setRenderTarget(P),I.render(g,M),P=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){u.dispose(),d!==null&&d.dispose(),m!==null&&m.dispose(),_.dispose(),S.dispose()}}const Og=new On,kg=new Ks(1,1),Bg=new Cg(1),zg=new Sg,Hg=new Gv,Gg=new Ag,Nm=[],Lm=[],Dm=new Float32Array(16),Im=new Float32Array(9),Um=new Float32Array(4);function Zs(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let c=Nm[o];if(c===void 0&&(c=new Float32Array(o),Nm[o]=c),e!==0){r.toArray(c,0);for(let u=1,d=0;u!==e;++u)d+=t,s[u].toArray(c,d)}return c}function dn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function fn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function Xl(s,e){let t=Lm[e];t===void 0&&(t=new Int32Array(e),Lm[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function EM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function TM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;s.uniform2fv(this.addr,e),fn(t,e)}}function wM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;s.uniform3fv(this.addr,e),fn(t,e)}}function AM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;s.uniform4fv(this.addr,e),fn(t,e)}}function CM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(dn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,r))return;Um.set(r),s.uniformMatrix2fv(this.addr,!1,Um),fn(t,r)}}function RM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(dn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,r))return;Im.set(r),s.uniformMatrix3fv(this.addr,!1,Im),fn(t,r)}}function bM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(dn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,r))return;Dm.set(r),s.uniformMatrix4fv(this.addr,!1,Dm),fn(t,r)}}function PM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function NM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;s.uniform2iv(this.addr,e),fn(t,e)}}function LM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;s.uniform3iv(this.addr,e),fn(t,e)}}function DM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;s.uniform4iv(this.addr,e),fn(t,e)}}function IM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function UM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;s.uniform2uiv(this.addr,e),fn(t,e)}}function FM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;s.uniform3uiv(this.addr,e),fn(t,e)}}function OM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;s.uniform4uiv(this.addr,e),fn(t,e)}}function ql(s){return s.version===0&&(s.compareFunction=xg,s.needsUpdate=!0),s}function kM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let c;this.type===s.SAMPLER_2D_SHADOW?c=ql(kg):c=Og,t.setTexture2D(e||c,o)}function BM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||Hg,o)}function zM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let c;this.type===s.SAMPLER_CUBE_SHADOW?c=ql(Bg):c=Gg,t.setTextureCube(e||c,o)}function HM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||zg,o)}function GM(s){switch(s){case 5126:return EM;case 35664:return TM;case 35665:return wM;case 35666:return AM;case 35674:return CM;case 35675:return RM;case 35676:return bM;case 5124:case 35670:return PM;case 35667:case 35671:return NM;case 35668:case 35672:return LM;case 35669:case 35673:return DM;case 5125:return IM;case 36294:return UM;case 36295:return FM;case 36296:return OM;case 35678:case 36198:case 36298:case 36306:case 35682:return kM;case 35679:case 36299:case 36307:return BM;case 35680:case 36300:case 36308:case 36293:return zM;case 36289:case 36303:case 36311:case 36292:return HM}}function VM(s,e){s.uniform1fv(this.addr,e)}function WM(s,e){const t=Zs(e,this.size,2);s.uniform2fv(this.addr,t)}function XM(s,e){const t=Zs(e,this.size,3);s.uniform3fv(this.addr,t)}function qM(s,e){const t=Zs(e,this.size,4);s.uniform4fv(this.addr,t)}function YM(s,e){const t=Zs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function KM(s,e){const t=Zs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function $M(s,e){const t=Zs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function ZM(s,e){s.uniform1iv(this.addr,e)}function QM(s,e){s.uniform2iv(this.addr,e)}function JM(s,e){s.uniform3iv(this.addr,e)}function jM(s,e){s.uniform4iv(this.addr,e)}function eE(s,e){s.uniform1uiv(this.addr,e)}function tE(s,e){s.uniform2uiv(this.addr,e)}function nE(s,e){s.uniform3uiv(this.addr,e)}function iE(s,e){s.uniform4uiv(this.addr,e)}function rE(s,e,t){const r=this.cache,o=e.length,c=Xl(t,o);dn(r,c)||(s.uniform1iv(this.addr,c),fn(r,c));let u;this.type===s.SAMPLER_2D_SHADOW?u=ql(kg):u=Og;for(let d=0;d!==o;++d)t.setTexture2D(e[d]||u,c[d])}function sE(s,e,t){const r=this.cache,o=e.length,c=Xl(t,o);dn(r,c)||(s.uniform1iv(this.addr,c),fn(r,c));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||Hg,c[u])}function aE(s,e,t){const r=this.cache,o=e.length,c=Xl(t,o);dn(r,c)||(s.uniform1iv(this.addr,c),fn(r,c));let u;this.type===s.SAMPLER_CUBE_SHADOW?u=ql(Bg):u=Gg;for(let d=0;d!==o;++d)t.setTextureCube(e[d]||u,c[d])}function oE(s,e,t){const r=this.cache,o=e.length,c=Xl(t,o);dn(r,c)||(s.uniform1iv(this.addr,c),fn(r,c));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||zg,c[u])}function lE(s){switch(s){case 5126:return VM;case 35664:return WM;case 35665:return XM;case 35666:return qM;case 35674:return YM;case 35675:return KM;case 35676:return $M;case 5124:case 35670:return ZM;case 35667:case 35671:return QM;case 35668:case 35672:return JM;case 35669:case 35673:return jM;case 5125:return eE;case 36294:return tE;case 36295:return nE;case 36296:return iE;case 35678:case 36198:case 36298:case 36306:case 35682:return rE;case 35679:case 36299:case 36307:return sE;case 35680:case 36300:case 36308:case 36293:return aE;case 36289:case 36303:case 36311:case 36292:return oE}}class cE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=GM(t.type)}}class uE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lE(t.type)}}class hE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let c=0,u=o.length;c!==u;++c){const d=o[c];d.setValue(e,t[d.id],r)}}}const ih=/(\w+)(\])?(\[|\.)?/g;function Fm(s,e){s.seq.push(e),s.map[e.id]=e}function dE(s,e,t){const r=s.name,o=r.length;for(ih.lastIndex=0;;){const c=ih.exec(r),u=ih.lastIndex;let d=c[1];const m=c[2]==="]",p=c[3];if(m&&(d=d|0),p===void 0||p==="["&&u+2===o){Fm(t,p===void 0?new cE(d,s,e):new uE(d,s,e));break}else{let S=t.map[d];S===void 0&&(S=new hE(d),Fm(t,S)),t=S}}}class Fl{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){const d=e.getActiveUniform(t,u),m=e.getUniformLocation(t,d.name);dE(d,m,this)}const o=[],c=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(u):c.push(u);o.length>0&&(this.seq=o.concat(c))}setValue(e,t,r,o){const c=this.map[t];c!==void 0&&c.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let c=0,u=t.length;c!==u;++c){const d=t[c],m=r[d.id];m.needsUpdate!==!1&&d.setValue(e,m.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,c=e.length;o!==c;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function Om(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const fE=37297;let pE=0;function mE(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),c=Math.min(e+6,t.length);for(let u=o;u<c;u++){const d=u+1;r.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return r.join(`
`)}const km=new lt;function gE(s){vt._getMatrix(km,vt.workingColorSpace,s);const e=`mat3( ${km.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(s)){case zl:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Bm(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),c=(s.getShaderInfoLog(e)||"").trim();if(r&&c==="")return"";const u=/ERROR: 0:(\d+)/.exec(c);if(u){const d=parseInt(u[1]);return t.toUpperCase()+`

`+c+`

`+mE(s.getShaderSource(e),d)}else return c}function _E(s,e){const t=gE(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const vE={[ig]:"Linear",[rg]:"Reinhard",[sg]:"Cineon",[jh]:"ACESFilmic",[og]:"AgX",[lg]:"Neutral",[ag]:"Custom"};function xE(s,e){const t=vE[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Al=new re;function yE(){vt.getLuminanceCoefficients(Al);const s=Al.x.toFixed(4),e=Al.y.toFixed(4),t=Al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function SE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(za).join(`
`)}function ME(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function EE(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const c=s.getActiveAttrib(e,o),u=c.name;let d=1;c.type===s.FLOAT_MAT2&&(d=2),c.type===s.FLOAT_MAT3&&(d=3),c.type===s.FLOAT_MAT4&&(d=4),t[u]={type:c.type,location:s.getAttribLocation(e,u),locationSize:d}}return t}function za(s){return s!==""}function zm(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Hm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const TE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qh(s){return s.replace(TE,wE)}function wE(s,e){const t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qh(t)}const AE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gm(s){return s.replace(AE,CE)}function CE(s,e,t,r){let o="";for(let c=parseInt(e);c<parseInt(t);c++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return o}function Vm(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}const RE={[bl]:"SHADOWMAP_TYPE_PCF",[ka]:"SHADOWMAP_TYPE_VSM"};function bE(s){return RE[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const PE={[Va]:"ENVMAP_MODE_REFRACTION"};function NE(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":PE[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const LE={[ng]:"ENVMAP_BLENDING_MULTIPLY",[gv]:"ENVMAP_BLENDING_MIX",[_v]:"ENVMAP_BLENDING_ADD"};function DE(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":LE[s.combine]||"ENVMAP_BLENDING_NONE"}function IE(s,e,t,r){const o=s.getContext(),c=t.defines;let u=t.vertexShader,d=t.fragmentShader;const m=bE(t),p=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",_=NE(t),S=DE(t),g=SE(t),M=ME(c),w=o.createProgram();let N,y,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(N=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(za).join(`
`),N.length>0&&(N+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(za).join(`
`),y.length>0&&(y+=`
`)):(N=[Vm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+_:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+m:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(za).join(`
`),y=[Vm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+_:"",t.envMap?"#define "+S:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+m:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ir?"#define TONE_MAPPING":"",t.toneMapping!==ir?dt.tonemapping_pars_fragment:"",t.toneMapping!==ir?xE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,_E("linearToOutputTexel",t.outputColorSpace),yE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(za).join(`
`)),u=Qh(u),u=zm(u,t),u=Hm(u,t),d=Qh(d),d=zm(d,t),d=Hm(d,t),u=Gm(u),d=Gm(d),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,N=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+N,y=["#define varying in",t.glslVersion===em?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===em?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const P=v+N+u,F=v+y+d,R=Om(o,o.VERTEX_SHADER,P),I=Om(o,o.FRAGMENT_SHADER,F);o.attachShader(w,R),o.attachShader(w,I),t.index0AttributeName!==void 0?o.bindAttribLocation(w,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(w,0,"position"),o.linkProgram(w);function C(z){if(s.debug.checkShaderErrors){const V=o.getProgramInfoLog(w)||"",$=o.getShaderInfoLog(R)||"",J=o.getShaderInfoLog(I)||"",B=V.trim(),ae=$.trim(),ue=J.trim();let K=!0,j=!0;if(o.getProgramParameter(w,o.LINK_STATUS)===!1)if(K=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,w,R,I);else{const Y=Bm(o,R,"vertex"),Z=Bm(o,I,"fragment");At("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(w,o.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+B+`
`+Y+`
`+Z)}else B!==""?ot("WebGLProgram: Program Info Log:",B):(ae===""||ue==="")&&(j=!1);j&&(z.diagnostics={runnable:K,programLog:B,vertexShader:{log:ae,prefix:N},fragmentShader:{log:ue,prefix:y}})}o.deleteShader(R),o.deleteShader(I),x=new Fl(o,w),b=EE(o,w)}let x;this.getUniforms=function(){return x===void 0&&C(this),x};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let W=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=o.getProgramParameter(w,fE)),W},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pE++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=R,this.fragmentShader=I,this}let UE=0;class FE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new OE(e),t.set(e,r)),r}}class OE{constructor(e){this.id=UE++,this.code=e,this.usedTimes=0}}function kE(s){return s===ns||s===Ol||s===kl}function BE(s,e,t,r,o,c){const u=new ld,d=new FE,m=new Set,p=[],_=new Map,S=r.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(x){return m.add(x),x===0?"uv":`uv${x}`}function w(x,b,W,z,V,$){const J=z.fog,B=V.geometry,ae=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?z.environment:null,ue=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,K=e.get(x.envMap||ae,ue),j=g[x.type];let Y=r.precision;x.precision!==null&&(Y=r.getMaxPrecision(x.precision),Y!==x.precision&&ot("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));const Z=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,D=Z!==void 0?Z.length:0;let ie=0;B.morphAttributes.position!==void 0&&(ie=1),B.morphAttributes.normal!==void 0&&(ie=2),B.morphAttributes.color!==void 0&&(ie=3);let Ne,se,ge,Me;if(j){const Oe=Fi[j];Ne=Oe.vertexShader,se=Oe.fragmentShader}else{Ne=x.vertexShader,se=x.fragmentShader;const Oe=d.getVertexShaderStage(x),_t=d.getFragmentShaderStage(x);d.update(x,Oe,_t),ge=Oe.id,Me=_t.id}const Ue=s.getRenderTarget(),_e=s.state.buffers.depth.getReversed(),ze=V.isInstancedMesh===!0,yt=V.isBatchedMesh===!0,je=!!x.map,Mt=!!x.matcap,Et=!!K,ht=Et&&K.isPMREMTexture===!0,tn=!!x.aoMap,$t=!!x.lightMap,pn=!!x.bumpMap&&x.wireframe===!1,Ut=!!x.normalMap,kn=!!x.displacementMap,zt=!!x.emissiveMap,sn=!!x.metalnessMap,Tn=!!x.roughnessMap,Ln=x.anisotropy>0,q=x.clearcoat>0,Dn=x.diffuseRoughness>0,Lt=x.dispersion>0,Nt=x.retroreflectivity>0,De=x.iridescence>0,Zt=x.sheen>0,Je=x.transmission>0,nt=Ln&&!!x.anisotropyMap,L=q&&!!x.clearcoatMap,T=q&&!!x.clearcoatNormalMap,te=q&&!!x.clearcoatRoughnessMap,Se=Dn&&!!x.diffuseRoughnessMap,me=De&&!!x.iridescenceMap,Ce=De&&!!x.iridescenceThicknessMap,Pe=Zt&&!!x.sheenColorMap,de=Zt&&!!x.sheenRoughnessMap,fe=!!x.specularMap,we=!!x.specularColorMap,O=!!x.specularIntensityMap,pe=Je&&!!x.transmissionMap,he=Je&&!!x.thicknessMap,be=!!x.gradientMap,Te=!!x.alphaMap,Re=x.alphaTest>0,Ke=!!x.alphaHash,ct=!!x.extensions;let ye=ir;x.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(ye=s.toneMapping);const Qe=ht?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,st={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Ne,fragmentShader:se,defines:x.defines,customVertexShaderID:ge,customFragmentShaderID:Me,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:yt,batchingColor:yt&&V._colorsTexture!==null,instancing:ze,instancingColor:ze&&V.instanceColor!==null,instancingMorph:ze&&V.morphTexture!==null,outputColorSpace:Ue===null?s.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:je,matcap:Mt,envMap:Et,envMapMode:Et&&K.mapping,envMapPMREM:ht,envMapMaxLod:ht?Qe.length-1:null,envMapSize:ht?Qe[0].width:null,aoMap:tn,lightMap:$t,bumpMap:pn,normalMap:Ut,displacementMap:kn,emissiveMap:zt,normalMapObjectSpace:Ut&&x.normalMapType===yv,normalMapTangentSpace:Ut&&x.normalMapType===Yh,packedNormalMap:Ut&&x.normalMapType===Yh&&kE(x.normalMap.format),metalnessMap:sn,roughnessMap:Tn,anisotropy:Ln,anisotropyMap:nt,clearcoat:q,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:te,diffuseRoughness:Dn,diffuseRoughnessMap:Se,dispersion:Lt,retroreflection:Nt,iridescence:De,iridescenceMap:me,iridescenceThicknessMap:Ce,sheen:Zt,sheenColorMap:Pe,sheenRoughnessMap:de,specularMap:fe,specularColorMap:we,specularIntensityMap:O,transmission:Je,transmissionMap:pe,thicknessMap:he,gradientMap:be,opaque:x.transparent===!1&&x.blending===Ha&&x.alphaToCoverage===!1,alphaMap:Te,alphaTest:Re,alphaHash:Ke,combine:x.combine,mapUv:je&&M(x.map.channel),aoMapUv:tn&&M(x.aoMap.channel),lightMapUv:$t&&M(x.lightMap.channel),bumpMapUv:pn&&M(x.bumpMap.channel),normalMapUv:Ut&&M(x.normalMap.channel),displacementMapUv:kn&&M(x.displacementMap.channel),emissiveMapUv:zt&&M(x.emissiveMap.channel),metalnessMapUv:sn&&M(x.metalnessMap.channel),roughnessMapUv:Tn&&M(x.roughnessMap.channel),anisotropyMapUv:nt&&M(x.anisotropyMap.channel),clearcoatMapUv:L&&M(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&M(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&M(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&M(x.diffuseRoughnessMap.channel),iridescenceMapUv:me&&M(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&M(x.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&M(x.sheenColorMap.channel),sheenRoughnessMapUv:de&&M(x.sheenRoughnessMap.channel),specularMapUv:fe&&M(x.specularMap.channel),specularColorMapUv:we&&M(x.specularColorMap.channel),specularIntensityMapUv:O&&M(x.specularIntensityMap.channel),transmissionMapUv:pe&&M(x.transmissionMap.channel),thicknessMapUv:he&&M(x.thicknessMap.channel),alphaMapUv:Te&&M(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ut||Ln),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!B.attributes.uv&&(je||Te),fog:!!J,useFog:x.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&Ut===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:S,reversedDepthBuffer:_e,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:ie,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:$.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&W.length>0,shadowMapType:s.shadowMap.type,toneMapping:ye,decodeVideoTexture:je&&x.map.isVideoTexture===!0&&vt.getTransfer(x.map.colorSpace)===Pt,decodeVideoTextureEmissive:zt&&x.emissiveMap.isVideoTexture===!0&&vt.getTransfer(x.emissiveMap.colorSpace)===Pt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===qn,flipSided:x.side===Kn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ct&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&x.extensions.multiDraw===!0||yt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return st.vertexUv1s=m.has(1),st.vertexUv2s=m.has(2),st.vertexUv3s=m.has(3),m.clear(),st}function N(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const W in x.defines)b.push(W),b.push(x.defines[W]);return x.isRawShaderMaterial===!1&&(y(b,x),v(b,x),b.push(s.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function y(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function v(x,b){u.disableAll(),b.instancing&&u.enable(0),b.instancingColor&&u.enable(1),b.instancingMorph&&u.enable(2),b.matcap&&u.enable(3),b.envMap&&u.enable(4),b.normalMapObjectSpace&&u.enable(5),b.normalMapTangentSpace&&u.enable(6),b.clearcoat&&u.enable(7),b.iridescence&&u.enable(8),b.alphaTest&&u.enable(9),b.vertexColors&&u.enable(10),b.vertexAlphas&&u.enable(11),b.vertexUv1s&&u.enable(12),b.vertexUv2s&&u.enable(13),b.vertexUv3s&&u.enable(14),b.vertexTangents&&u.enable(15),b.anisotropy&&u.enable(16),b.alphaHash&&u.enable(17),b.batching&&u.enable(18),b.dispersion&&u.enable(19),b.retroreflection&&u.enable(24),b.diffuseRoughness&&u.enable(25),b.batchingColor&&u.enable(20),b.gradientMap&&u.enable(21),b.packedNormalMap&&u.enable(22),b.vertexNormals&&u.enable(23),x.push(u.mask),u.disableAll(),b.fog&&u.enable(0),b.useFog&&u.enable(1),b.flatShading&&u.enable(2),b.logarithmicDepthBuffer&&u.enable(3),b.reversedDepthBuffer&&u.enable(4),b.skinning&&u.enable(5),b.morphTargets&&u.enable(6),b.morphNormals&&u.enable(7),b.morphColors&&u.enable(8),b.premultipliedAlpha&&u.enable(9),b.shadowMapEnabled&&u.enable(10),b.doubleSided&&u.enable(11),b.flipSided&&u.enable(12),b.useDepthPacking&&u.enable(13),b.dithering&&u.enable(14),b.transmission&&u.enable(15),b.sheen&&u.enable(16),b.opaque&&u.enable(17),b.pointsUvs&&u.enable(18),b.decodeVideoTexture&&u.enable(19),b.decodeVideoTextureEmissive&&u.enable(20),b.alphaToCoverage&&u.enable(21),b.numLightProbeGrids>0&&u.enable(22),b.hasPositionAttribute&&u.enable(23),x.push(u.mask)}function P(x){const b=g[x.type];let W;if(b){const z=Fi[b];W=ox.clone(z.uniforms)}else W=x.uniforms;return W}function F(x,b){let W=_.get(b);return W!==void 0?++W.usedTimes:(W=new IE(s,b,x,o),p.push(W),_.set(b,W)),W}function R(x){if(--x.usedTimes===0){const b=p.indexOf(x);p[b]=p[p.length-1],p.pop(),_.delete(x.cacheKey),x.destroy()}}function I(x){d.remove(x)}function C(){d.dispose()}return{getParameters:w,getProgramCacheKey:N,getUniforms:P,acquireProgram:F,releaseProgram:R,releaseShaderCache:I,programs:p,dispose:C}}function zE(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let d=s.get(u);return d===void 0&&(d={},s.set(u,d)),d}function r(u){s.delete(u)}function o(u,d,m){s.get(u)[d]=m}function c(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:c}}function HE(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Wm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Xm(){const s=[];let e=0;const t=[],r=[],o=[];function c(){e=0,t.length=0,r.length=0,o.length=0}function u(g){let M=0;return g.isInstancedMesh&&(M+=2),g.isSkinnedMesh&&(M+=1),M}function d(g,M,w,N,y,v){let P=s[e];return P===void 0?(P={id:g.id,object:g,geometry:M,material:w,materialVariant:u(g),groupOrder:N,renderOrder:g.renderOrder,z:y,group:v},s[e]=P):(P.id=g.id,P.object=g,P.geometry=M,P.material=w,P.materialVariant=u(g),P.groupOrder=N,P.renderOrder=g.renderOrder,P.z=y,P.group=v),e++,P}function m(g,M,w,N,y,v,P){P.reversedDepth===!0&&(y=-y);const F=d(g,M,w,N,y,v);w.transmission>0?r.push(F):w.transparent===!0?o.push(F):t.push(F)}function p(g,M,w,N,y,v){const P=d(g,M,w,N,y,v);w.transmission>0?r.unshift(P):w.transparent===!0?o.unshift(P):t.unshift(P)}function _(g,M){t.length>1&&t.sort(g||HE),r.length>1&&r.sort(M||Wm),o.length>1&&o.sort(M||Wm)}function S(){for(let g=e,M=s.length;g<M;g++){const w=s[g];if(w.id===null)break;w.id=null,w.object=null,w.geometry=null,w.material=null,w.group=null}}return{opaque:t,transmissive:r,transparent:o,init:c,push:m,unshift:p,finish:S,sort:_}}function GE(){let s=new WeakMap;function e(r,o){const c=s.get(r);let u;return c===void 0?(u=new Xm,s.set(r,[u])):o>=c.length?(u=new Xm,c.push(u)):u=c[o],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function VE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new re,color:new xt};break;case"SpotLight":t={position:new re,direction:new re,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new re,color:new xt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new re,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":t={color:new xt,position:new re,halfWidth:new re,halfHeight:new re};break}return s[e.id]=t,t}}}function WE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let XE=0;function qE(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function YE(s){const e=new VE,t=WE(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new re);const o=new re,c=new Wt,u=new Wt;function d(p){let _=0,S=0,g=0;for(let $=0;$<9;$++)r.probe[$].set(0,0,0);let M=0,w=0,N=0,y=0,v=0,P=0,F=0,R=0,I=0,C=0,x=0,b=0,W=0,z=0;p.sort(qE);for(let $=0,J=p.length;$<J;$++){const B=p[$],ae=B.color,ue=B.intensity,K=B.distance;let j=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===ns?j=B.shadow.map.texture:j=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)_+=ae.r*ue,S+=ae.g*ue,g+=ae.b*ue;else if(B.isLightProbe){for(let Y=0;Y<9;Y++)r.probe[Y].addScaledVector(B.sh.coefficients[Y],ue);z++}else if(B.isSunLight){const Y=e.get(B);if(Y.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const Z=B.shadow,D=t.get(B);D.shadowIntensity=Z.intensity,D.shadowBias=Z.bias,D.shadowNormalBias=Z.normalBias,D.shadowRadius=Z.radius,D.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),r.sunShadow[w]=D,r.sunShadowMap[w]=j;const ie=Z.getViewportCount();for(let Ne=0;Ne<ie;Ne++)r.sunShadowMatrix[N+Ne]=Z.getMatrix(Ne),r.sunShadowCascade[N+Ne]=Z._cascadeData[Ne];N+=ie,w++}r.sun[M]=Y,M++}else if(B.isDirectionalLight){const Y=e.get(B);if(Y.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const Z=B.shadow,D=t.get(B);D.shadowIntensity=Z.intensity,D.shadowBias=Z.bias,D.shadowNormalBias=Z.normalBias,D.shadowRadius=Z.radius,D.shadowMapSize=Z.mapSize,r.directionalShadow[y]=D,r.directionalShadowMap[y]=j,r.directionalShadowMatrix[y]=B.shadow.matrix,I++}r.directional[y]=Y,y++}else if(B.isSpotLight){const Y=e.get(B);Y.position.setFromMatrixPosition(B.matrixWorld),Y.color.copy(ae).multiplyScalar(ue),Y.distance=K,Y.coneCos=Math.cos(B.angle),Y.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),Y.decay=B.decay,r.spot[P]=Y;const Z=B.shadow;if(B.map&&(r.spotLightMap[b]=B.map,b++,Z.updateMatrices(B),B.castShadow&&W++),r.spotLightMatrix[P]=Z.matrix,B.castShadow){const D=t.get(B);D.shadowIntensity=Z.intensity,D.shadowBias=Z.bias,D.shadowNormalBias=Z.normalBias,D.shadowRadius=Z.radius,D.shadowMapSize=Z.mapSize,r.spotShadow[P]=D,r.spotShadowMap[P]=j,x++}P++}else if(B.isRectAreaLight){const Y=e.get(B);Y.color.copy(ae).multiplyScalar(ue),Y.halfWidth.set(B.width*.5,0,0),Y.halfHeight.set(0,B.height*.5,0),r.rectArea[F]=Y,F++}else if(B.isPointLight){const Y=e.get(B);if(Y.color.copy(B.color).multiplyScalar(B.intensity),Y.distance=B.distance,Y.decay=B.decay,B.castShadow){const Z=B.shadow,D=t.get(B);D.shadowIntensity=Z.intensity,D.shadowBias=Z.bias,D.shadowNormalBias=Z.normalBias,D.shadowRadius=Z.radius,D.shadowMapSize=Z.mapSize,D.shadowCameraNear=Z.camera.near,D.shadowCameraFar=Z.camera.far,r.pointShadow[v]=D,r.pointShadowMap[v]=j,r.pointShadowMatrix[v]=B.shadow.matrix,C++}r.point[v]=Y,v++}else if(B.isHemisphereLight){const Y=e.get(B);Y.skyColor.copy(B.color).multiplyScalar(ue),Y.groundColor.copy(B.groundColor).multiplyScalar(ue),r.hemi[R]=Y,R++}}F>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ke.LTC_FLOAT_1,r.rectAreaLTC2=ke.LTC_FLOAT_2):(r.rectAreaLTC1=ke.LTC_HALF_1,r.rectAreaLTC2=ke.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=S,r.ambient[2]=g;const V=r.hash;(V.sunLength!==M||V.directionalLength!==y||V.pointLength!==v||V.spotLength!==P||V.rectAreaLength!==F||V.hemiLength!==R||V.numSunShadows!==w||V.numDirectionalShadows!==I||V.numPointShadows!==C||V.numSpotShadows!==x||V.numSpotMaps!==b||V.numLightProbes!==z)&&(r.sun.length=M,r.directional.length=y,r.spot.length=P,r.rectArea.length=F,r.point.length=v,r.hemi.length=R,r.sunShadow.length=w,r.sunShadowMap.length=w,r.sunShadowMatrix.length=N,r.sunShadowCascade.length=N,r.directionalShadow.length=I,r.directionalShadowMap.length=I,r.directionalShadowMatrix.length=I,r.pointShadow.length=C,r.pointShadowMap.length=C,r.pointShadowMatrix.length=C,r.spotShadow.length=x,r.spotShadowMap.length=x,r.spotLightMatrix.length=x+b-W,r.spotLightMap.length=b,r.numSpotLightShadowsWithMaps=W,r.numLightProbes=z,V.sunLength=M,V.directionalLength=y,V.pointLength=v,V.spotLength=P,V.rectAreaLength=F,V.hemiLength=R,V.numSunShadows=w,V.numDirectionalShadows=I,V.numPointShadows=C,V.numSpotShadows=x,V.numSpotMaps=b,V.numLightProbes=z,r.version=XE++)}function m(p,_){let S=0,g=0,M=0,w=0,N=0,y=0;const v=_.matrixWorldInverse;for(let P=0,F=p.length;P<F;P++){const R=p[P];if(R.isSunLight){const I=r.sun[S];I.direction.setFromMatrixPosition(R.matrixWorld),I.direction.transformDirection(v),S++}else if(R.isDirectionalLight){const I=r.directional[g];I.direction.setFromMatrixPosition(R.matrixWorld),o.setFromMatrixPosition(R.target.matrixWorld),I.direction.sub(o),I.direction.transformDirection(v),g++}else if(R.isSpotLight){const I=r.spot[w];I.position.setFromMatrixPosition(R.matrixWorld),I.position.applyMatrix4(v),I.direction.setFromMatrixPosition(R.matrixWorld),o.setFromMatrixPosition(R.target.matrixWorld),I.direction.sub(o),I.direction.transformDirection(v),w++}else if(R.isRectAreaLight){const I=r.rectArea[N];I.position.setFromMatrixPosition(R.matrixWorld),I.position.applyMatrix4(v),u.identity(),c.copy(R.matrixWorld),c.premultiply(v),u.extractRotation(c),I.halfWidth.set(R.width*.5,0,0),I.halfHeight.set(0,R.height*.5,0),I.halfWidth.applyMatrix4(u),I.halfHeight.applyMatrix4(u),N++}else if(R.isPointLight){const I=r.point[M];I.position.setFromMatrixPosition(R.matrixWorld),I.position.applyMatrix4(v),M++}else if(R.isHemisphereLight){const I=r.hemi[y];I.direction.setFromMatrixPosition(R.matrixWorld),I.direction.transformDirection(v),y++}}}return{setup:d,setupView:m,state:r}}function qm(s){const e=new YE(s),t=[],r=[],o=[];function c(S){_.camera=S,t.length=0,r.length=0,o.length=0}function u(S){S.isLightProbeGrid?o.push(S):t.push(S)}function d(S){r.push(S)}function m(){e.setup(t),o.sort((S,g)=>S.priority-g.priority||S.id-g.id)}function p(S){e.setupView(t,S)}const _={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:_,setupLights:m,setupLightsView:p,pushLight:u,pushShadow:d}}function KE(s){let e=new WeakMap;function t(o,c=0){const u=e.get(o);let d;return u===void 0?(d=new qm(s),e.set(o,[d])):c>=u.length?(d=new qm(s),u.push(d)):d=u[c],d}function r(){e=new WeakMap}return{get:t,dispose:r}}const $E=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ZE=`uniform sampler2D shadow_pass;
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
}`,QE=[new re(1,0,0),new re(-1,0,0),new re(0,1,0),new re(0,-1,0),new re(0,0,1),new re(0,0,-1)],JE=[new re(0,-1,0),new re(0,-1,0),new re(0,0,1),new re(0,0,-1),new re(0,-1,0),new re(0,-1,0)],Ym=new Wt,Fa=new re,rh=new re;function jE(s,e,t){let r=new qa;const o=new rt,c=new rt,u=new Kt,d=new hx,m=new dx,p={},_=t.maxTextureSize,S={[ts]:Kn,[Kn]:ts,[qn]:qn},g=new is({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:$E,fragmentShader:ZE}),M=g.clone();M.defines.HORIZONTAL_PASS=1;const w=new Ti;w.setAttribute("position",new es(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const N=new sr(w,g),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bl;let v=this.type;this.render=function(C,x,b){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||C.length===0)return;this.type===Q_&&(ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bl);const W=s.getRenderTarget(),z=s.getActiveCubeFace(),V=s.getActiveMipmapLevel(),$=s.state;$.setBlending(Ws),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const J=v!==this.type;J&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(ae=>ae.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,ae=C.length;B<ae;B++){const ue=C[B],K=ue.shadow;if(K===void 0){ot("WebGLShadowMap:",ue,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;o.copy(K.mapSize);const j=K.getFrameExtents();o.multiply(j),c.copy(K.mapSize),(o.x>_||o.y>_)&&(o.x>_&&(c.x=Math.floor(_/j.x),o.x=c.x*j.x,K.mapSize.x=c.x),o.y>_&&(c.y=Math.floor(_/j.y),o.y=c.y*j.y,K.mapSize.y=c.y));const Y=s.state.buffers.depth.getReversed();if(K.camera._reversedDepth=Y,K.map===null||J===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===ka){if(ue.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new Bi(o.x,o.y,{format:ns,type:Hi,minFilter:Yn,magFilter:Yn,generateMipmaps:!1}),K.map.texture.name=ue.name+".shadowMap",K.map.depthTexture=new Ks(o.x,o.y,Oi),K.map.depthTexture.name=ue.name+".shadowMapDepth",K.map.depthTexture.format=Lr,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Mn,K.map.depthTexture.magFilter=Mn}else ue.isPointLight?(K.map=new md(o.x),K.map.depthTexture=new Cg(o.x,zi)):(K.map=new Bi(o.x,o.y),K.map.depthTexture=new Ks(o.x,o.y,zi)),K.map.depthTexture.name=ue.name+".shadowMap",K.map.depthTexture.format=Lr,this.type===bl?(K.map.depthTexture.compareFunction=Y?vg:_g,K.map.depthTexture.minFilter=Yn,K.map.depthTexture.magFilter=Yn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Mn,K.map.depthTexture.magFilter=Mn);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==o.x||K.map.height!==o.y)&&K.map.setSize(o.x,o.y);const Z=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();ue.isPointLight!==!0&&K.updateMatrices(ue,b);const D=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:b.layers;for(let ie=0;ie<Z;ie++){const Ne=K.getCamera(ie);if(ue.isPointLight){const se=K.camera,ge=K.matrix,Me=ue.distance||se.far;Me!==se.far&&(se.far=Me,se.updateProjectionMatrix()),Fa.setFromMatrixPosition(ue.matrixWorld),se.position.copy(Fa),rh.copy(se.position),rh.add(QE[ie]),se.up.copy(JE[ie]),se.lookAt(rh),se.updateMatrixWorld(),ge.makeTranslation(-Fa.x,-Fa.y,-Fa.z),Ym.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Ym,se.coordinateSystem,se.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)s.setRenderTarget(K.map,ie),s.clear();else{ie===0&&(s.setRenderTarget(K.map),s.clear());const se=K.getViewport(ie);u.set(c.x*se.x,c.y*se.y,c.x*se.z,c.y*se.w),$.viewport(u)}r=K.getFrustum(ie),R(x,b,Ne,ue,D,this.type)}K.isPointLightShadow!==!0&&this.type===ka&&P(K,b),K.needsUpdate=!1}v=this.type,y.needsUpdate=!1,s.setRenderTarget(W,z,V)};function P(C,x){const b=e.update(N);g.defines.VSM_SAMPLES!==C.blurSamples&&(g.defines.VSM_SAMPLES=C.blurSamples,M.defines.VSM_SAMPLES=C.blurSamples,g.needsUpdate=!0,M.needsUpdate=!0),C.mapPass===null?C.mapPass=new Bi(o.x,o.y,{format:ns,type:Hi}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),g.uniforms.shadow_pass.value=C.map.depthTexture,g.uniforms.resolution.value.set(C.map.width,C.map.height),g.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(x,null,b,g,N,null),M.uniforms.shadow_pass.value=C.mapPass.texture,M.uniforms.resolution.value.set(C.map.width,C.map.height),M.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(x,null,b,M,N,null)}function F(C,x,b,W){let z=null;const V=b.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(V!==void 0)z=V;else if(z=b.isPointLight===!0?m:d,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const $=z.uuid,J=x.uuid;let B=p[$];B===void 0&&(B={},p[$]=B);let ae=B[J];ae===void 0&&(ae=z.clone(),B[J]=ae,x.addEventListener("dispose",I)),z=ae}if(z.visible=x.visible,z.wireframe=x.wireframe,W===ka?z.side=x.shadowSide!==null?x.shadowSide:x.side:z.side=x.shadowSide!==null?x.shadowSide:S[x.side],z.alphaMap=x.alphaMap,z.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,z.map=x.map,z.clipShadows=x.clipShadows,z.clippingPlanes=x.clippingPlanes,z.clipIntersection=x.clipIntersection,z.displacementMap=x.displacementMap,z.displacementScale=x.displacementScale,z.displacementBias=x.displacementBias,z.wireframeLinewidth=x.wireframeLinewidth,z.linewidth=x.linewidth,b.isPointLight===!0&&z.isMeshDistanceMaterial===!0){const $=s.properties.get(z);$.light=b}return z}function R(C,x,b,W,z,V){if(C.visible===!1)return;if(C.layers.test(z)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&V===ka)&&(!C.frustumCulled||C.intersectsFrustum(r))){C.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,C.matrixWorld);const B=e.update(C),ae=C.material;if(Array.isArray(ae)){const ue=B.groups;for(let K=0,j=ue.length;K<j;K++){const Y=ue[K],Z=ae[Y.materialIndex];if(Z&&Z.visible){const D=F(C,Z,W,V);C.onBeforeShadow(s,C,x,b,B,D,Y),s.renderBufferDirect(b,null,B,D,C,Y),C.onAfterShadow(s,C,x,b,B,D,Y)}}}else if(ae.visible){const ue=F(C,ae,W,V);C.onBeforeShadow(s,C,x,b,B,ue,null),s.renderBufferDirect(b,null,B,ue,C,null),C.onAfterShadow(s,C,x,b,B,ue,null)}}const J=C.children;for(let B=0,ae=J.length;B<ae;B++)R(J[B],x,b,W,z,V)}function I(C){C.target.removeEventListener("dispose",I);for(const b in p){const W=p[b],z=C.target.uuid;z in W&&(W[z].dispose(),delete W[z])}}}function e1(s,e){function t(){let O=!1;const pe=new Kt;let he=null;const be=new Kt(0,0,0,0);return{setMask:function(Te){he!==Te&&!O&&(s.colorMask(Te,Te,Te,Te),he=Te)},setLocked:function(Te){O=Te},setClear:function(Te,Re,Ke,ct,ye){ye===!0&&(Te*=ct,Re*=ct,Ke*=ct),pe.set(Te,Re,Ke,ct),be.equals(pe)===!1&&(s.clearColor(Te,Re,Ke,ct),be.copy(pe))},reset:function(){O=!1,he=null,be.set(-1,0,0,0)}}}function r(){let O=!1,pe=!1,he=null,be=null,Te=null;return{setReversed:function(Re){if(pe!==Re){const Ke=e.get("EXT_clip_control");Re?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),pe=Re;const ct=Te;Te=null,this.setClear(ct)}},getReversed:function(){return pe},setTest:function(Re){Re?_e(s.DEPTH_TEST):ze(s.DEPTH_TEST)},setMask:function(Re){he!==Re&&!O&&(s.depthMask(Re),he=Re)},setFunc:function(Re){if(pe&&(Re=Nv[Re]),be!==Re){switch(Re){case lh:s.depthFunc(s.NEVER);break;case ch:s.depthFunc(s.ALWAYS);break;case uh:s.depthFunc(s.LESS);break;case Ga:s.depthFunc(s.LEQUAL);break;case hh:s.depthFunc(s.EQUAL);break;case dh:s.depthFunc(s.GEQUAL);break;case fh:s.depthFunc(s.GREATER);break;case ph:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}be=Re}},setLocked:function(Re){O=Re},setClear:function(Re){Te!==Re&&(Te=Re,pe&&(Re=1-Re),s.clearDepth(Re))},reset:function(){O=!1,he=null,be=null,Te=null,pe=!1}}}function o(){let O=!1,pe=null,he=null,be=null,Te=null,Re=null,Ke=null,ct=null,ye=null;return{setTest:function(Qe){O||(Qe?_e(s.STENCIL_TEST):ze(s.STENCIL_TEST))},setMask:function(Qe){pe!==Qe&&!O&&(s.stencilMask(Qe),pe=Qe)},setFunc:function(Qe,st,Oe){(he!==Qe||be!==st||Te!==Oe)&&(s.stencilFunc(Qe,st,Oe),he=Qe,be=st,Te=Oe)},setOp:function(Qe,st,Oe){(Re!==Qe||Ke!==st||ct!==Oe)&&(s.stencilOp(Qe,st,Oe),Re=Qe,Ke=st,ct=Oe)},setLocked:function(Qe){O=Qe},setClear:function(Qe){ye!==Qe&&(s.clearStencil(Qe),ye=Qe)},reset:function(){O=!1,pe=null,he=null,be=null,Te=null,Re=null,Ke=null,ct=null,ye=null}}}const c=new t,u=new r,d=new o;let m={};const p=new WeakMap;let _={},S={},g={},M=new WeakMap,w=[],N=null,y=!1,v=null,P=null,F=null,R=null,I=null,C=null,x=null,b=new xt(0,0,0),W=0,z=!1,V=null,$=null,J=null,B=null,ae=null;const ue=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,j=0;const Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Y)[1]),K=j>=1):Y.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),K=j>=2);let Z=null,D={};const ie=s.getParameter(s.SCISSOR_BOX),Ne=s.getParameter(s.VIEWPORT),se=new Kt().fromArray(ie),ge=new Kt().fromArray(Ne);function Me(O,pe,he,be){const Te=new Uint8Array(4),Re=s.createTexture();s.bindTexture(O,Re),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ke=0;Ke<he;Ke++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(pe,0,s.RGBA,1,1,be,0,s.RGBA,s.UNSIGNED_BYTE,Te):s.texImage2D(pe+Ke,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Te);return Re}const Ue={};Ue[s.TEXTURE_2D]=Me(s.TEXTURE_2D,s.TEXTURE_2D,1),Ue[s.TEXTURE_CUBE_MAP]=Me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[s.TEXTURE_2D_ARRAY]=Me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ue[s.TEXTURE_3D]=Me(s.TEXTURE_3D,s.TEXTURE_3D,1,1),c.setClear(0,0,0,1),u.setClear(1),d.setClear(0),_e(s.DEPTH_TEST),u.setFunc(Ga),pn(!1),Ut(Zp),_e(s.CULL_FACE),tn(Ws);function _e(O){_[O]!==!0&&(s.enable(O),_[O]=!0)}function ze(O){_[O]!==!1&&(s.disable(O),_[O]=!1)}function yt(O,pe){return g[O]!==pe?(s.bindFramebuffer(O,pe),g[O]=pe,O===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=pe),O===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=pe),!0):!1}function je(O,pe){let he=w,be=!1;if(O){he=M.get(pe),he===void 0&&(he=[],M.set(pe,he));const Te=O.textures;if(he.length!==Te.length||he[0]!==s.COLOR_ATTACHMENT0){for(let Re=0,Ke=Te.length;Re<Ke;Re++)he[Re]=s.COLOR_ATTACHMENT0+Re;he.length=Te.length,be=!0}}else he[0]!==s.BACK&&(he[0]=s.BACK,be=!0);be&&s.drawBuffers(he)}function Mt(O){return N!==O?(s.useProgram(O),N=O,!0):!1}const Et={[Hs]:s.FUNC_ADD,[j_]:s.FUNC_SUBTRACT,[ev]:s.FUNC_REVERSE_SUBTRACT};Et[tv]=s.MIN,Et[nv]=s.MAX;const ht={[iv]:s.ZERO,[rv]:s.ONE,[sv]:s.SRC_COLOR,[eg]:s.SRC_ALPHA,[hv]:s.SRC_ALPHA_SATURATE,[cv]:s.DST_COLOR,[ov]:s.DST_ALPHA,[av]:s.ONE_MINUS_SRC_COLOR,[tg]:s.ONE_MINUS_SRC_ALPHA,[uv]:s.ONE_MINUS_DST_COLOR,[lv]:s.ONE_MINUS_DST_ALPHA,[dv]:s.CONSTANT_COLOR,[fv]:s.ONE_MINUS_CONSTANT_COLOR,[pv]:s.CONSTANT_ALPHA,[mv]:s.ONE_MINUS_CONSTANT_ALPHA};function tn(O,pe,he,be,Te,Re,Ke,ct,ye,Qe){if(O===Ws){y===!0&&(ze(s.BLEND),y=!1);return}if(y===!1&&(_e(s.BLEND),y=!0),O!==J_){if(O!==v||Qe!==z){if((P!==Hs||I!==Hs)&&(s.blendEquation(s.FUNC_ADD),P=Hs,I=Hs),Qe)switch(O){case Ha:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qp:s.blendFunc(s.ONE,s.ONE);break;case Jp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case jp:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:At("WebGLState: Invalid blending: ",O);break}else switch(O){case Ha:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qp:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Jp:At("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jp:At("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:At("WebGLState: Invalid blending: ",O);break}F=null,R=null,C=null,x=null,b.set(0,0,0),W=0,v=O,z=Qe}return}Te=Te||pe,Re=Re||he,Ke=Ke||be,(pe!==P||Te!==I)&&(s.blendEquationSeparate(Et[pe],Et[Te]),P=pe,I=Te),(he!==F||be!==R||Re!==C||Ke!==x)&&(s.blendFuncSeparate(ht[he],ht[be],ht[Re],ht[Ke]),F=he,R=be,C=Re,x=Ke),(ct.equals(b)===!1||ye!==W)&&(s.blendColor(ct.r,ct.g,ct.b,ye),b.copy(ct),W=ye),v=O,z=!1}function $t(O,pe){O.side===qn?ze(s.CULL_FACE):_e(s.CULL_FACE);let he=O.side===Kn;pe&&(he=!he),pn(he),O.blending===Ha&&O.transparent===!1?tn(Ws):tn(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),u.setFunc(O.depthFunc),u.setTest(O.depthTest),u.setMask(O.depthWrite),c.setMask(O.colorWrite);const be=O.stencilWrite;d.setTest(be),be&&(d.setMask(O.stencilWriteMask),d.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),d.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),zt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):ze(s.SAMPLE_ALPHA_TO_COVERAGE)}function pn(O){V!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),V=O)}function Ut(O){O!==$_?(_e(s.CULL_FACE),O!==$&&(O===Zp?s.cullFace(s.BACK):O===Z_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ze(s.CULL_FACE),$=O}function kn(O){O!==J&&(K&&s.lineWidth(O),J=O)}function zt(O,pe,he){O?(_e(s.POLYGON_OFFSET_FILL),(B!==pe||ae!==he)&&(B=pe,ae=he,u.getReversed()&&(pe=-pe,he=-he),s.polygonOffset(pe,he))):ze(s.POLYGON_OFFSET_FILL)}function sn(O){O?_e(s.SCISSOR_TEST):ze(s.SCISSOR_TEST)}function Tn(O){O===void 0&&(O=s.TEXTURE0+ue-1),Z!==O&&(s.activeTexture(O),Z=O)}function Ln(O,pe,he){he===void 0&&(Z===null?he=s.TEXTURE0+ue-1:he=Z);let be=D[he];be===void 0&&(be={type:void 0,texture:void 0},D[he]=be),(be.type!==O||be.texture!==pe)&&(Z!==he&&(s.activeTexture(he),Z=he),s.bindTexture(O,pe||Ue[O]),be.type=O,be.texture=pe)}function q(){const O=D[Z];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Dn(){try{s.compressedTexImage2D(...arguments)}catch(O){At("WebGLState:",O)}}function Lt(){try{s.compressedTexImage3D(...arguments)}catch(O){At("WebGLState:",O)}}function Nt(){try{s.texSubImage2D(...arguments)}catch(O){At("WebGLState:",O)}}function De(){try{s.texSubImage3D(...arguments)}catch(O){At("WebGLState:",O)}}function Zt(){try{s.compressedTexSubImage2D(...arguments)}catch(O){At("WebGLState:",O)}}function Je(){try{s.compressedTexSubImage3D(...arguments)}catch(O){At("WebGLState:",O)}}function nt(){try{s.texStorage2D(...arguments)}catch(O){At("WebGLState:",O)}}function L(){try{s.texStorage3D(...arguments)}catch(O){At("WebGLState:",O)}}function T(){try{s.texImage2D(...arguments)}catch(O){At("WebGLState:",O)}}function te(){try{s.texImage3D(...arguments)}catch(O){At("WebGLState:",O)}}function Se(O){return S[O]!==void 0?S[O]:s.getParameter(O)}function me(O,pe){S[O]!==pe&&(s.pixelStorei(O,pe),S[O]=pe)}function Ce(O){se.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),se.copy(O))}function Pe(O){ge.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),ge.copy(O))}function de(O,pe){let he=p.get(pe);he===void 0&&(he=new WeakMap,p.set(pe,he));let be=he.get(O);be===void 0&&(be=s.getUniformBlockIndex(pe,O.name),s.uniformBlockBinding(pe,be,be),he.set(O,be))}function fe(O,pe,he){const Te=p.get(pe).get(O);m[Te]!==he&&(s.bindBufferBase(s.UNIFORM_BUFFER,Te,he),m[Te]=he)}function we(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),_={},S={},Z=null,D={},g={},m={},M=new WeakMap,w=[],N=null,y=!1,v=null,P=null,F=null,R=null,I=null,C=null,x=null,b=new xt(0,0,0),W=0,z=!1,V=null,$=null,J=null,B=null,ae=null,se.set(0,0,s.canvas.width,s.canvas.height),ge.set(0,0,s.canvas.width,s.canvas.height),c.reset(),u.reset(),d.reset()}return{buffers:{color:c,depth:u,stencil:d},enable:_e,disable:ze,bindFramebuffer:yt,drawBuffers:je,useProgram:Mt,setBlending:tn,setMaterial:$t,setFlipSided:pn,setCullFace:Ut,setLineWidth:kn,setPolygonOffset:zt,setScissorTest:sn,activeTexture:Tn,bindTexture:Ln,unbindTexture:q,compressedTexImage2D:Dn,compressedTexImage3D:Lt,texImage2D:T,texImage3D:te,pixelStorei:me,getParameter:Se,updateUBOMapping:de,uniformBlockBinding:fe,texStorage2D:nt,texStorage3D:L,texSubImage2D:Nt,texSubImage3D:De,compressedTexSubImage2D:Zt,compressedTexSubImage3D:Je,scissor:Ce,viewport:Pe,reset:we}}function t1(s,e,t,r,o,c,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new rt,_=new WeakMap,S=new Set;let g;const M=new WeakMap,w=new Set,N=new FinalizationRegistry(L=>w.delete(L));let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,T){return y?new OffscreenCanvas(L,T):Hl("canvas")}function P(L,T,te){let Se=1;const me=nt(L);if((me.width>te||me.height>te)&&(Se=te/Math.max(me.width,me.height)),Se<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Ce=Math.floor(Se*me.width),Pe=Math.floor(Se*me.height);g===void 0&&(g=v(Ce,Pe));const de=T?v(Ce,Pe):g;return de.width=Ce,de.height=Pe,de.getContext("2d").drawImage(L,0,0,Ce,Pe),ot("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Ce+"x"+Pe+")."),de}else return"data"in L&&ot("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),L;return L}function F(L){return L.generateMipmaps}function R(L){s.generateMipmap(L)}function I(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function C(L,T,te,Se,me,Ce=!1){if(L!==null){if(s[L]!==void 0)return s[L];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Pe;Se&&(Pe=e.get("EXT_texture_norm16"),Pe||ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=T;if(T===s.RED&&(te===s.FLOAT&&(de=s.R32F),te===s.HALF_FLOAT&&(de=s.R16F),te===s.UNSIGNED_BYTE&&(de=s.R8),te===s.UNSIGNED_SHORT&&Pe&&(de=Pe.R16_EXT),te===s.SHORT&&Pe&&(de=Pe.R16_SNORM_EXT)),T===s.RED_INTEGER&&(te===s.UNSIGNED_BYTE&&(de=s.R8UI),te===s.UNSIGNED_SHORT&&(de=s.R16UI),te===s.UNSIGNED_INT&&(de=s.R32UI),te===s.BYTE&&(de=s.R8I),te===s.SHORT&&(de=s.R16I),te===s.INT&&(de=s.R32I)),T===s.RG&&(te===s.FLOAT&&(de=s.RG32F),te===s.HALF_FLOAT&&(de=s.RG16F),te===s.UNSIGNED_BYTE&&(de=s.RG8),te===s.UNSIGNED_SHORT&&Pe&&(de=Pe.RG16_EXT),te===s.SHORT&&Pe&&(de=Pe.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(te===s.UNSIGNED_BYTE&&(de=s.RG8UI),te===s.UNSIGNED_SHORT&&(de=s.RG16UI),te===s.UNSIGNED_INT&&(de=s.RG32UI),te===s.BYTE&&(de=s.RG8I),te===s.SHORT&&(de=s.RG16I),te===s.INT&&(de=s.RG32I)),T===s.RGB_INTEGER&&(te===s.UNSIGNED_BYTE&&(de=s.RGB8UI),te===s.UNSIGNED_SHORT&&(de=s.RGB16UI),te===s.UNSIGNED_INT&&(de=s.RGB32UI),te===s.BYTE&&(de=s.RGB8I),te===s.SHORT&&(de=s.RGB16I),te===s.INT&&(de=s.RGB32I)),T===s.RGBA_INTEGER&&(te===s.UNSIGNED_BYTE&&(de=s.RGBA8UI),te===s.UNSIGNED_SHORT&&(de=s.RGBA16UI),te===s.UNSIGNED_INT&&(de=s.RGBA32UI),te===s.BYTE&&(de=s.RGBA8I),te===s.SHORT&&(de=s.RGBA16I),te===s.INT&&(de=s.RGBA32I)),T===s.RGB&&(te===s.UNSIGNED_SHORT&&Pe&&(de=Pe.RGB16_EXT),te===s.SHORT&&Pe&&(de=Pe.RGB16_SNORM_EXT),te===s.UNSIGNED_INT_5_9_9_9_REV&&(de=s.RGB9_E5),te===s.UNSIGNED_INT_10F_11F_11F_REV&&(de=s.R11F_G11F_B10F)),T===s.RGBA){const fe=Ce?zl:vt.getTransfer(me);te===s.FLOAT&&(de=s.RGBA32F),te===s.HALF_FLOAT&&(de=s.RGBA16F),te===s.UNSIGNED_BYTE&&(de=fe===Pt?s.SRGB8_ALPHA8:s.RGBA8),te===s.UNSIGNED_SHORT&&Pe&&(de=Pe.RGBA16_EXT),te===s.SHORT&&Pe&&(de=Pe.RGBA16_SNORM_EXT),te===s.UNSIGNED_SHORT_4_4_4_4&&(de=s.RGBA4),te===s.UNSIGNED_SHORT_5_5_5_1&&(de=s.RGB5_A1)}return(de===s.R16F||de===s.R32F||de===s.RG16F||de===s.RG32F||de===s.RGBA16F||de===s.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function x(L,T){let te;return L?T===null||T===zi||T===Ys?te=s.DEPTH24_STENCIL8:T===Oi?te=s.DEPTH32F_STENCIL8:T===Wa&&(te=s.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===zi||T===Ys?te=s.DEPTH_COMPONENT24:T===Oi?te=s.DEPTH_COMPONENT32F:T===Wa&&(te=s.DEPTH_COMPONENT16),te}function b(L,T){return F(L)===!0||L.isFramebufferTexture&&L.minFilter!==Mn&&L.minFilter!==Yn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function W(L){const T=new WeakRef(L);r.get(L).__ref=T,w.add(T),N.register(L,T,T)}function z(L){const T=r.get(L).__ref;T!==void 0&&(w.delete(T),N.unregister(T))}function V(L){J(L.target)}function $(L){B(L.target)}function J(L){L.removeEventListener("dispose",V),z(L),ue(L),L.isVideoTexture&&_.delete(L),L.isHTMLTexture&&S.delete(L)}function B(L){L.removeEventListener("dispose",$),z(L),j(L)}function ae(){for(const L of w){const T=L.deref();T!==void 0&&(T.isRenderTarget===!0?B(T):J(T))}w.clear(),S.clear()}function ue(L){const T=r.get(L);if(T.__webglInit===void 0)return;const te=L.source,Se=M.get(te);if(Se){const me=Se[T.__cacheKey];me.usedTimes--,me.usedTimes===0&&K(L),Object.keys(Se).length===0&&M.delete(te)}r.remove(L)}function K(L){const T=r.get(L);s.deleteTexture(T.__webglTexture);const te=L.source,Se=M.get(te);delete Se[T.__cacheKey],u.memory.textures--}function j(L){const T=r.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();const te=L.depthTexture;if(te&&te.renderTarget===L&&J(te),L.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(T.__webglFramebuffer[me]))for(let Ce=0;Ce<T.__webglFramebuffer[me].length;Ce++)s.deleteFramebuffer(T.__webglFramebuffer[me][Ce]);else s.deleteFramebuffer(T.__webglFramebuffer[me]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[me])}else{if(Array.isArray(T.__webglFramebuffer))for(let me=0;me<T.__webglFramebuffer.length;me++)s.deleteFramebuffer(T.__webglFramebuffer[me]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let me=0;me<T.__webglColorRenderbuffer.length;me++)T.__webglColorRenderbuffer[me]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[me]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Se=L.textures;for(let me=0,Ce=Se.length;me<Ce;me++){const Pe=r.get(Se[me]);Pe.__webglTexture&&(s.deleteTexture(Pe.__webglTexture),u.memory.textures--),r.remove(Se[me])}r.remove(L)}let Y=0;function Z(){Y=0}function D(){return Y}function ie(L){Y=L}function Ne(){const L=Y;return L>=o.maxTextures&&ot("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+o.maxTextures),Y+=1,L}function se(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function ge(L,T){const te=r.get(L);if(L.isVideoTexture&&Zt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&te.__version!==L.version){const Se=L.image;if(Se===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{$t(te,L,T);return}}else L.isExternalTexture&&(te.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,te.__webglTexture,s.TEXTURE0+T)}function Me(L,T){const te=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&te.__version!==L.version){$t(te,L,T);return}else L.isExternalTexture&&(te.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,te.__webglTexture,s.TEXTURE0+T)}function Ue(L,T){const te=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&te.__version!==L.version){$t(te,L,T);return}t.bindTexture(s.TEXTURE_3D,te.__webglTexture,s.TEXTURE0+T)}function _e(L,T){const te=r.get(L);if(L.version>0&&te.__version!==L.version){pn(te,L,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture,s.TEXTURE0+T)}const ze={[mh]:s.REPEAT,[nr]:s.CLAMP_TO_EDGE,[gh]:s.MIRRORED_REPEAT},yt={[Mn]:s.NEAREST,[vv]:s.NEAREST_MIPMAP_NEAREST,[sl]:s.NEAREST_MIPMAP_LINEAR,[Yn]:s.LINEAR,[Lu]:s.LINEAR_MIPMAP_NEAREST,[Pr]:s.LINEAR_MIPMAP_LINEAR},je={[Mv]:s.NEVER,[xg]:s.ALWAYS,[Ev]:s.LESS,[_g]:s.LEQUAL,[Tv]:s.EQUAL,[vg]:s.GEQUAL,[wv]:s.GREATER,[Av]:s.NOTEQUAL};function Mt(L,T){if(T.type===Oi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Yn||T.magFilter===Lu||T.magFilter===sl||T.magFilter===Pr||T.minFilter===Yn||T.minFilter===Lu||T.minFilter===sl||T.minFilter===Pr)&&ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,ze[T.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,ze[T.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,ze[T.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,yt[T.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,yt[T.minFilter]),T.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,je[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Mn||T.minFilter!==sl&&T.minFilter!==Pr||T.type===Oi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,o.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function Et(L,T){let te=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",V),W(T));const Se=T.source;let me=M.get(Se);me===void 0&&(me={},M.set(Se,me));const Ce=se(T);if(Ce!==L.__cacheKey){me[Ce]===void 0&&(me[Ce]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,te=!0),me[Ce].usedTimes++;const Pe=me[L.__cacheKey];Pe!==void 0&&(me[L.__cacheKey].usedTimes--,Pe.usedTimes===0&&K(T)),L.__cacheKey=Ce,L.__webglTexture=me[Ce].texture}return te}function ht(L,T,te){return Math.floor(Math.floor(L/te)/T)}function tn(L,T,te,Se){const Ce=L.updateRanges;if(Ce.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,te,Se,T.data);else{Ce.sort((O,pe)=>O.start-pe.start);let Pe=0;for(let O=1;O<Ce.length;O++){const pe=Ce[Pe],he=Ce[O],be=pe.start+pe.count,Te=ht(he.start,T.width,4),Re=ht(pe.start,T.width,4);he.start<=be+1&&Te===Re&&ht(he.start+he.count-1,T.width,4)===Te?pe.count=Math.max(pe.count,he.start+he.count-pe.start):(++Pe,Ce[Pe]=he)}Ce.length=Pe+1;const de=t.getParameter(s.UNPACK_ROW_LENGTH),fe=t.getParameter(s.UNPACK_SKIP_PIXELS),we=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let O=0,pe=Ce.length;O<pe;O++){const he=Ce[O],be=Math.floor(he.start/4),Te=Math.ceil(he.count/4),Re=be%T.width,Ke=Math.floor(be/T.width),ct=Te,ye=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ke),t.texSubImage2D(s.TEXTURE_2D,0,Re,Ke,ct,ye,te,Se,T.data)}L.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,de),t.pixelStorei(s.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(s.UNPACK_SKIP_ROWS,we)}}function $t(L,T,te){let Se=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Se=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Se=s.TEXTURE_3D);const me=Et(L,T),Ce=T.source;t.bindTexture(Se,L.__webglTexture,s.TEXTURE0+te);const Pe=r.get(Ce);if(Ce.version!==Pe.__version||me===!0){if(t.activeTexture(s.TEXTURE0+te),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ye=vt.getPrimaries(vt.workingColorSpace),Qe=T.colorSpace===br?null:vt.getPrimaries(T.colorSpace),st=T.colorSpace===br||ye===Qe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let fe=P(T.image,!1,o.maxTextureSize);fe=Je(T,fe);const we=c.convert(T.format,T.colorSpace),O=c.convert(T.type);let pe=C(T.internalFormat,we,O,T.normalized,T.colorSpace,T.isVideoTexture);Mt(Se,T);let he;const be=T.mipmaps,Te=T.isVideoTexture!==!0,Re=Pe.__version===void 0||me===!0,Ke=Ce.dataReady,ct=b(T,fe);if(T.isDepthTexture)pe=x(T.format===Nr,T.type),Re&&(Te?t.texStorage2D(s.TEXTURE_2D,1,pe,fe.width,fe.height):t.texImage2D(s.TEXTURE_2D,0,pe,fe.width,fe.height,0,we,O,null));else if(T.isDataTexture)if(be.length>0){Te&&Re&&t.texStorage2D(s.TEXTURE_2D,ct,pe,be[0].width,be[0].height);for(let ye=0,Qe=be.length;ye<Qe;ye++)he=be[ye],Te?Ke&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,he.width,he.height,we,O,he.data):t.texImage2D(s.TEXTURE_2D,ye,pe,he.width,he.height,0,we,O,he.data);T.generateMipmaps=!1}else Te?(Re&&t.texStorage2D(s.TEXTURE_2D,ct,pe,fe.width,fe.height),Ke&&tn(T,fe,we,O)):t.texImage2D(s.TEXTURE_2D,0,pe,fe.width,fe.height,0,we,O,fe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Te&&Re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ct,pe,be[0].width,be[0].height,fe.depth);for(let ye=0,Qe=be.length;ye<Qe;ye++)if(he=be[ye],T.format!==ki)if(we!==null)if(Te){if(Ke)if(T.layerUpdates.size>0){const st=Am(he.width,he.height,T.format,T.type);for(const Oe of T.layerUpdates){const _t=he.data.subarray(Oe*st/he.data.BYTES_PER_ELEMENT,(Oe+1)*st/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,Oe,he.width,he.height,1,we,_t)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,0,he.width,he.height,fe.depth,we,he.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ye,pe,he.width,he.height,fe.depth,0,he.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Ke&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,0,he.width,he.height,fe.depth,we,O,he.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ye,pe,he.width,he.height,fe.depth,0,we,O,he.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Te&&Re&&t.texStorage2D(s.TEXTURE_2D,ct,pe,be[0].width,be[0].height);for(let ye=0,Qe=be.length;ye<Qe;ye++)he=be[ye],T.format!==ki?we!==null?Te?Ke&&t.compressedTexSubImage2D(s.TEXTURE_2D,ye,0,0,he.width,he.height,we,he.data):t.compressedTexImage2D(s.TEXTURE_2D,ye,pe,he.width,he.height,0,he.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Ke&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,he.width,he.height,we,O,he.data):t.texImage2D(s.TEXTURE_2D,ye,pe,he.width,he.height,0,we,O,he.data)}else if(T.isDataArrayTexture)if(Te){if(Re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ct,pe,fe.width,fe.height,fe.depth),Ke)if(T.layerUpdates.size>0){const ye=Am(fe.width,fe.height,T.format,T.type);for(const Qe of T.layerUpdates){const st=fe.data.subarray(Qe*ye/fe.data.BYTES_PER_ELEMENT,(Qe+1)*ye/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Qe,fe.width,fe.height,1,we,O,st)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,we,O,fe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,pe,fe.width,fe.height,fe.depth,0,we,O,fe.data);else if(T.isData3DTexture)Te?(Re&&t.texStorage3D(s.TEXTURE_3D,ct,pe,fe.width,fe.height,fe.depth),Ke&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,we,O,fe.data)):t.texImage3D(s.TEXTURE_3D,0,pe,fe.width,fe.height,fe.depth,0,we,O,fe.data);else if(T.isFramebufferTexture){if(Re)if(Te)t.texStorage2D(s.TEXTURE_2D,ct,pe,fe.width,fe.height);else{let ye=fe.width,Qe=fe.height;for(let st=0;st<ct;st++)t.texImage2D(s.TEXTURE_2D,st,pe,ye,Qe,0,we,O,null),ye>>=1,Qe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){const ye=s.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),fe.parentNode!==ye){ye.appendChild(fe),S.add(T),ye.onpaint=Qe=>{const st=Qe.changedElements;for(const Oe of S)st.includes(Oe.image)&&(Oe.needsUpdate=!0)},ye.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,fe);else{const st=s.RGBA,Oe=s.RGBA,_t=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,st,Oe,_t,fe)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(be.length>0){if(Te&&Re){const ye=nt(be[0]);t.texStorage2D(s.TEXTURE_2D,ct,pe,ye.width,ye.height)}for(let ye=0,Qe=be.length;ye<Qe;ye++)he=be[ye],Te?Ke&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,we,O,he):t.texImage2D(s.TEXTURE_2D,ye,pe,we,O,he);T.generateMipmaps=!1}else if(Te){if(Re){const ye=nt(fe);t.texStorage2D(s.TEXTURE_2D,ct,pe,ye.width,ye.height)}Ke&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,we,O,fe)}else t.texImage2D(s.TEXTURE_2D,0,pe,we,O,fe);F(T)&&T.mipmapsAutoUpdate===!0&&R(Se),Pe.__version=Ce.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function pn(L,T,te){if(T.image.length!==6)return;const Se=Et(L,T),me=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+te);const Ce=r.get(me);if(me.version!==Ce.__version||Se===!0){t.activeTexture(s.TEXTURE0+te);const Pe=vt.getPrimaries(vt.workingColorSpace),de=T.colorSpace===br?null:vt.getPrimaries(T.colorSpace),fe=T.colorSpace===br||Pe===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const we=T.isCompressedTexture||T.image[0].isCompressedTexture,O=T.image[0]&&T.image[0].isDataTexture,pe=[];for(let Oe=0;Oe<6;Oe++)!we&&!O?pe[Oe]=P(T.image[Oe],!0,o.maxCubemapSize):pe[Oe]=O?T.image[Oe].image:T.image[Oe],pe[Oe]=Je(T,pe[Oe]);const he=pe[0],be=c.convert(T.format,T.colorSpace),Te=c.convert(T.type);let Re=C(T.internalFormat,be,Te,T.normalized,T.colorSpace);const Ke=T.isVideoTexture!==!0,ct=Ce.__version===void 0||Se===!0,ye=me.dataReady;let Qe=b(T,he);Mt(s.TEXTURE_CUBE_MAP,T);let st;if(T.isDepthTexture){if(Re=x(T.format===Nr,T.type),ct)if(Ke)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Re,he.width,he.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Re,he.width,he.height,0,be,Te,null)}else if(we){Ke&&ct&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Qe,Re,he.width,he.height);for(let Oe=0;Oe<6;Oe++){st=pe[Oe].mipmaps;for(let _t=0;_t<st.length;_t++){const Xt=st[_t];T.format!==ki?be!==null?Ke?ye&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,_t,0,0,Xt.width,Xt.height,be,Xt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,_t,Re,Xt.width,Xt.height,0,Xt.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,_t,0,0,Xt.width,Xt.height,be,Te,Xt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,_t,Re,Xt.width,Xt.height,0,be,Te,Xt.data)}}}else{if(st=T.mipmaps,Ke&&ct){st.length>0&&Qe++;const Oe=nt(pe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Qe,Re,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(O){Ke?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,pe[Oe].width,pe[Oe].height,be,Te,pe[Oe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Re,pe[Oe].width,pe[Oe].height,0,be,Te,pe[Oe].data);for(let _t=0;_t<st.length;_t++){const $n=st[_t].image[Oe].image;Ke?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,_t+1,0,0,$n.width,$n.height,be,Te,$n.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,_t+1,Re,$n.width,$n.height,0,be,Te,$n.data)}}else{Ke?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,be,Te,pe[Oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Re,be,Te,pe[Oe]);for(let _t=0;_t<st.length;_t++){const Xt=st[_t];Ke?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,_t+1,0,0,be,Te,Xt.image[Oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,_t+1,Re,be,Te,Xt.image[Oe])}}}F(T)&&T.mipmapsAutoUpdate===!0&&R(s.TEXTURE_CUBE_MAP),Ce.__version=me.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Ut(L,T,te,Se,me,Ce){const Pe=c.convert(te.format,te.colorSpace),de=c.convert(te.type),fe=C(te.internalFormat,Pe,de,te.normalized,te.colorSpace),we=r.get(T),O=r.get(te);if(O.__renderTarget=T,!we.__hasExternalTextures){const pe=Math.max(1,T.width>>Ce),he=Math.max(1,T.height>>Ce);me===s.TEXTURE_3D||me===s.TEXTURE_2D_ARRAY?t.texImage3D(me,Ce,fe,pe,he,T.depth,0,Pe,de,null):t.texImage2D(me,Ce,fe,pe,he,0,Pe,de,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),De(T)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Se,me,O.__webglTexture,0,Nt(T)):(me===s.TEXTURE_2D||me>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Se,me,O.__webglTexture,Ce),t.bindFramebuffer(s.FRAMEBUFFER,null)}function kn(L,T,te){if(s.bindRenderbuffer(s.RENDERBUFFER,L),T.depthBuffer){const Se=T.depthTexture,me=Se&&Se.isDepthTexture?Se.type:null,Ce=x(T.stencilBuffer,me),Pe=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;De(T)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Nt(T),Ce,T.width,T.height):te?s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt(T),Ce,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Ce,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Pe,s.RENDERBUFFER,L)}else{const Se=T.textures;for(let me=0;me<Se.length;me++){const Ce=Se[me],Pe=c.convert(Ce.format,Ce.colorSpace),de=c.convert(Ce.type),fe=C(Ce.internalFormat,Pe,de,Ce.normalized,Ce.colorSpace);De(T)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Nt(T),fe,T.width,T.height):te?s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt(T),fe,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,fe,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function zt(L,T,te){const Se=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const me=r.get(T.depthTexture);me.__renderTarget=T;const Ce=Se?T.depthTexture.image[0]:T.depthTexture.image;(!me.__webglTexture||Ce.width!==T.width||Ce.height!==T.height)&&(Ce.width=T.width,Ce.height=T.height,T.depthTexture.needsUpdate=!0),Se?_e(T.depthTexture,0):ge(T.depthTexture,0);const Pe=me.__webglTexture,de=Nt(T),fe=Se?s.TEXTURE_CUBE_MAP_POSITIVE_X+te:s.TEXTURE_2D,we=T.depthTexture.format===Nr?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Lr)De(T)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,we,fe,Pe,0,de):s.framebufferTexture2D(s.FRAMEBUFFER,we,fe,Pe,0);else if(T.depthTexture.format===Nr)De(T)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,we,fe,Pe,0,de):s.framebufferTexture2D(s.FRAMEBUFFER,we,fe,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function sn(L){const T=r.get(L),te=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const Se=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Se){const me=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Se.removeEventListener("dispose",me)};Se.addEventListener("dispose",me),T.__depthDisposeCallback=me}T.__boundDepthTexture=Se}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(te)for(let Se=0;Se<6;Se++)zt(T.__webglFramebuffer[Se],L,Se);else L.texture.mipmaps.length>0?zt(T.__webglFramebuffer[0],L,0):zt(T.__webglFramebuffer,L,0);else if(te){T.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[Se]),T.__webglDepthbuffer[Se]===void 0)T.__webglDepthbuffer[Se]=s.createRenderbuffer(),kn(T.__webglDepthbuffer[Se],L,!1);else{const me=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=T.__webglDepthbuffer[Se];s.bindRenderbuffer(s.RENDERBUFFER,Ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,Ce)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),kn(T.__webglDepthbuffer,L,!1);else{const me=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,Ce)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Tn(L,T,te){const Se=r.get(L);T!==void 0&&Ut(Se.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),te!==void 0&&sn(L)}function Ln(L){const T=L.texture,te=r.get(L),Se=r.get(T);L.addEventListener("dispose",$),W(L);const me=L.textures,Ce=L.isWebGLCubeRenderTarget===!0,Pe=me.length>1;if(Pe||(Se.__webglTexture===void 0&&(Se.__webglTexture=s.createTexture()),Se.__version=T.version,u.memory.textures++),Ce){te.__webglFramebuffer=[];for(let de=0;de<6;de++)if(T.mipmaps.length>0){te.__webglFramebuffer[de]=[];for(let fe=0;fe<T.mipmaps.length;fe++)te.__webglFramebuffer[de][fe]=s.createFramebuffer()}else te.__webglFramebuffer[de]=s.createFramebuffer()}else{if(T.mipmaps.length>0){te.__webglFramebuffer=[];for(let de=0;de<T.mipmaps.length;de++)te.__webglFramebuffer[de]=s.createFramebuffer()}else te.__webglFramebuffer=s.createFramebuffer();if(Pe)for(let de=0,fe=me.length;de<fe;de++){const we=r.get(me[de]);we.__webglTexture===void 0&&(we.__webglTexture=s.createTexture(),u.memory.textures++)}if(L.samples>0&&De(L)===!1){te.__webglMultisampledFramebuffer=s.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let de=0;de<me.length;de++){const fe=me[de];te.__webglColorRenderbuffer[de]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,te.__webglColorRenderbuffer[de]);const we=c.convert(fe.format,fe.colorSpace),O=c.convert(fe.type),pe=C(fe.internalFormat,we,O,fe.normalized,fe.colorSpace,L.isXRRenderTarget===!0),he=Nt(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,he,pe,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,te.__webglColorRenderbuffer[de])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(te.__webglDepthRenderbuffer=s.createRenderbuffer(),kn(te.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ce){t.bindTexture(s.TEXTURE_CUBE_MAP,Se.__webglTexture),Mt(s.TEXTURE_CUBE_MAP,T);for(let de=0;de<6;de++)if(T.mipmaps.length>0)for(let fe=0;fe<T.mipmaps.length;fe++)Ut(te.__webglFramebuffer[de][fe],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,fe);else Ut(te.__webglFramebuffer[de],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);F(T)?R(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let de=0,fe=me.length;de<fe;de++){const we=me[de],O=r.get(we);let pe=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(pe=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(pe,O.__webglTexture),Mt(pe,we),Ut(te.__webglFramebuffer,L,we,s.COLOR_ATTACHMENT0+de,pe,0),F(we)&&R(pe)}t.unbindTexture()}else{let de=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(de=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(de,Se.__webglTexture),Mt(de,T),T.mipmaps.length>0)for(let fe=0;fe<T.mipmaps.length;fe++)Ut(te.__webglFramebuffer[fe],L,T,s.COLOR_ATTACHMENT0,de,fe);else Ut(te.__webglFramebuffer,L,T,s.COLOR_ATTACHMENT0,de,0);F(T)?R(de):T.mipmaps.length>0&&s.texParameteri(de,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&sn(L)}function q(L){const T=L.textures;for(let te=0,Se=T.length;te<Se;te++){const me=T[te];if(F(me)&&me.mipmapsAutoUpdate===!0){const Ce=I(L),Pe=r.get(me).__webglTexture;t.bindTexture(Ce,Pe),R(Ce),t.unbindTexture()}}}const Dn=[];function Lt(L){if(L.samples>0){if(De(L)===!1){const T=L.textures,te=L.width,Se=L.height;let me=s.COLOR_BUFFER_BIT;const Ce=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=r.get(L),de=T.length>1;if(de)for(let we=0;we<T.length;we++)t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let we=0;we<T.length;we++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(me|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(me|=s.STENCIL_BUFFER_BIT)),de){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[we]);const O=r.get(T[we]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,O,0)}s.blitFramebuffer(0,0,te,Se,0,0,te,Se,me,s.NEAREST),m===!0&&(Dn.length=0,Dn.push(s.COLOR_ATTACHMENT0+we),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Dn.push(Ce),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Dn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),de)for(let we=0;we<T.length;we++){t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[we]);const O=r.get(T[we]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,O,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&m){const T=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Nt(L){return Math.min(o.maxSamples,L.samples)}function De(L){const T=r.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Zt(L){const T=u.render.frame;_.get(L)!==T&&(_.set(L,T),L.update())}function Je(L,T){const te=L.colorSpace,Se=L.format,me=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||te!==Bl&&te!==br&&(vt.getTransfer(te)===Pt?(Se!==ki||me!==ii)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):At("WebGLTextures: Unsupported texture color space:",te)),T}function nt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(p.width=L.naturalWidth||L.width,p.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(p.width=L.displayWidth,p.height=L.displayHeight):(p.width=L.width,p.height=L.height),p}this.allocateTextureUnit=Ne,this.resetTextureUnits=Z,this.getTextureUnits=D,this.setTextureUnits=ie,this.setTexture2D=ge,this.setTexture2DArray=Me,this.setTexture3D=Ue,this.setTextureCube=_e,this.rebindTextures=Tn,this.setupRenderTarget=Ln,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=sn,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=De,this.dispose=ae}function n1(s,e){function t(r,o=br){let c;const u=vt.getTransfer(o);if(r===ii)return s.UNSIGNED_BYTE;if(r===td)return s.UNSIGNED_SHORT_4_4_4_4;if(r===nd)return s.UNSIGNED_SHORT_5_5_5_1;if(r===dg)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===fg)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===ug)return s.BYTE;if(r===hg)return s.SHORT;if(r===Wa)return s.UNSIGNED_SHORT;if(r===ed)return s.INT;if(r===zi)return s.UNSIGNED_INT;if(r===Oi)return s.FLOAT;if(r===Hi)return s.HALF_FLOAT;if(r===pg)return s.ALPHA;if(r===mg)return s.RGB;if(r===ki)return s.RGBA;if(r===Lr)return s.DEPTH_COMPONENT;if(r===Nr)return s.DEPTH_STENCIL;if(r===gg)return s.RED;if(r===id)return s.RED_INTEGER;if(r===ns)return s.RG;if(r===rd)return s.RG_INTEGER;if(r===sd)return s.RGBA_INTEGER;if(r===Pl||r===Nl||r===Ll||r===Dl)if(u===Pt)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===Pl)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Nl)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ll)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Dl)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===Pl)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Nl)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ll)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Dl)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===_h||r===vh||r===xh||r===yh)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===_h)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===vh)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===xh)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===yh)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Sh||r===Mh||r===Eh||r===Th||r===wh||r===Ol||r===Ah)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===Sh||r===Mh)return u===Pt?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===Eh)return u===Pt?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(r===Th)return c.COMPRESSED_R11_EAC;if(r===wh)return c.COMPRESSED_SIGNED_R11_EAC;if(r===Ol)return c.COMPRESSED_RG11_EAC;if(r===Ah)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Ch||r===Rh||r===bh||r===Ph||r===Nh||r===Lh||r===Dh||r===Ih||r===Uh||r===Fh||r===Oh||r===kh||r===Bh||r===zh)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===Ch)return u===Pt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Rh)return u===Pt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===bh)return u===Pt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ph)return u===Pt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Nh)return u===Pt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Lh)return u===Pt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Dh)return u===Pt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ih)return u===Pt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Uh)return u===Pt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Fh)return u===Pt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Oh)return u===Pt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===kh)return u===Pt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Bh)return u===Pt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===zh)return u===Pt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Hh||r===Gh||r===Vh)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===Hh)return u===Pt?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Gh)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Vh)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Wh||r===Xh||r===kl||r===qh)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===Wh)return c.COMPRESSED_RED_RGTC1_EXT;if(r===Xh)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===kl)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===qh)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ys?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const i1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r1=`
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

}`;class s1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new Rg(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new is({vertexShader:i1,fragmentShader:r1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new sr(new Wl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class a1 extends Ur{constructor(e,t){super();const r=this;let o=null,c=1,u=null,d="local-floor",m=1,p=null,_=null,S=null,g=null,M=null,w=null;const N=typeof XRWebGLBinding<"u",y=new s1,v={},P=t.getContextAttributes();let F=null,R=null;const I=[],C=[],x=new rt;let b=null,W=null;const z=new Si;z.viewport=new Kt;const V=new Si;V.viewport=new Kt;const $=[z,V],J=new gx;let B=null,ae=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let ge=I[se];return ge===void 0&&(ge=new zu,I[se]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(se){let ge=I[se];return ge===void 0&&(ge=new zu,I[se]=ge),ge.getGripSpace()},this.getHand=function(se){let ge=I[se];return ge===void 0&&(ge=new zu,I[se]=ge),ge.getHandSpace()};function ue(se){const ge=C.indexOf(se.inputSource);if(ge===-1)return;const Me=I[ge];Me!==void 0&&(Me.update(se.inputSource,se.frame,p||u),Me.dispatchEvent({type:se.type,data:se.inputSource}))}function K(){o.removeEventListener("select",ue),o.removeEventListener("selectstart",ue),o.removeEventListener("selectend",ue),o.removeEventListener("squeeze",ue),o.removeEventListener("squeezestart",ue),o.removeEventListener("squeezeend",ue),o.removeEventListener("end",K),o.removeEventListener("inputsourceschange",j);for(let se=0;se<I.length;se++){const ge=C[se];ge!==null&&(C[se]=null,I[se].disconnect(ge))}B=null,ae=null,y.reset();for(const se in v)delete v[se];if(e.setRenderTarget(F),M=null,g=null,S=null,o=null,R=null,Ne.stop(),r.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),W!==null){const se=W.camera;se.fov=W.fov,se.zoom=W.zoom,se.updateProjectionMatrix(),W=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){c=se,r.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){d=se,r.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(se){p=se},this.getBaseLayer=function(){return g!==null?g:M},this.getBinding=function(){return S===null&&N&&(S=new XRWebGLBinding(o,t)),S},this.getFrame=function(){return w},this.getSession=function(){return o},this.setSession=async function(se){if(o=se,o!==null){if(F=e.getRenderTarget(),o.addEventListener("select",ue),o.addEventListener("selectstart",ue),o.addEventListener("selectend",ue),o.addEventListener("squeeze",ue),o.addEventListener("squeezestart",ue),o.addEventListener("squeezeend",ue),o.addEventListener("end",K),o.addEventListener("inputsourceschange",j),P.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),N&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Ue=null,_e=null;P.depth&&(_e=P.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=P.stencil?Nr:Lr,Ue=P.stencil?Ys:zi);const ze={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:c};S=this.getBinding(),g=S.createProjectionLayer(ze),o.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),R=new Bi(g.textureWidth,g.textureHeight,{format:ki,type:ii,depthTexture:new Ks(g.textureWidth,g.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:P.stencil,colorSpace:e.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{const Me={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:c};M=new XRWebGLLayer(o,t,Me),o.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),R=new Bi(M.framebufferWidth,M.framebufferHeight,{format:ki,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(m),p=null,u=await o.requestReferenceSpace(d),Ne.setContext(o),Ne.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function j(se){for(let ge=0;ge<se.removed.length;ge++){const Me=se.removed[ge],Ue=C.indexOf(Me);Ue>=0&&(C[Ue]=null,I[Ue].disconnect(Me))}for(let ge=0;ge<se.added.length;ge++){const Me=se.added[ge];let Ue=C.indexOf(Me);if(Ue===-1){for(let ze=0;ze<I.length;ze++)if(ze>=C.length){C.push(Me),Ue=ze;break}else if(C[ze]===null){C[ze]=Me,Ue=ze;break}if(Ue===-1)break}const _e=I[Ue];_e&&_e.connect(Me)}}function Y(se,ge){ge===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(ge.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(o===null)return;let ge=se.near,Me=se.far;y.texture!==null&&(y.depthNear>0&&(ge=y.depthNear),y.depthFar>0&&(Me=y.depthFar)),J.near=V.near=z.near=ge,J.far=V.far=z.far=Me,(B!==J.near||ae!==J.far)&&(o.updateRenderState({depthNear:J.near,depthFar:J.far}),B=J.near,ae=J.far),J.layers.mask=se.layers.mask|6,z.layers.mask=J.layers.mask&-5,V.layers.mask=J.layers.mask&-3;const Ue=se.parent,_e=J.cameras;Y(J,Ue);for(let ze=0;ze<_e.length;ze++)Y(_e[ze],Ue);J.projectionMatrix.copy(z.projectionMatrix),J.projectionMatrixInverse.copy(z.projectionMatrixInverse),W===null&&se.isPerspectiveCamera&&(W={camera:se,fov:se.fov,zoom:se.zoom}),Z(se,J,Ue)};function Z(se,ge,Me){Me===null?se.matrix.copy(ge.matrixWorld):(se.matrix.copy(Me.matrixWorld),se.matrix.invert(),se.matrix.multiply(ge.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(ge.projectionMatrix),se.projectionMatrixInverse.copy(ge.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=Kh*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(g===null&&M===null))return m},this.setFoveation=function(se){m=se,g!==null&&(g.fixedFoveation=se),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=se)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(J)},this.getCameraTexture=function(se){return v[se]};let D=null;function ie(se,ge){if(_=ge.getViewerPose(p||u),w=ge,_!==null){const Me=_.views;M!==null&&(e.setRenderTargetFramebuffer(R,M.framebuffer),e.setRenderTarget(R));let Ue=!1;Me.length!==J.cameras.length&&(J.cameras.length=0,Ue=!0);for(let je=0;je<Me.length;je++){const Mt=Me[je];let Et=null;if(M!==null)Et=M.getViewport(Mt);else{const tn=S.getViewSubImage(g,Mt);Et=tn.viewport,je===0&&(e.setRenderTargetTextures(R,tn.colorTexture,tn.depthStencilTexture),e.setRenderTarget(R))}let ht=$[je];ht===void 0&&(ht=new Si,ht.layers.enable(je),ht.viewport=new Kt,$[je]=ht),ht.matrix.fromArray(Mt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(Mt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(Et.x,Et.y,Et.width,Et.height),je===0&&(J.matrix.copy(ht.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),Ue===!0&&J.cameras.push(ht)}const _e=o.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&N){S=r.getBinding();const je=S.getDepthInformation(Me[0]);je&&je.isValid&&je.texture&&y.init(je,o.renderState)}if(_e&&_e.includes("camera-access")&&N){e.state.unbindTexture(),S=r.getBinding();for(let je=0;je<Me.length;je++){const Mt=Me[je].camera;if(Mt){let Et=v[Mt];Et||(Et=new Rg,v[Mt]=Et);const ht=S.getCameraImage(Mt);Et.sourceTexture=ht}}}}for(let Me=0;Me<I.length;Me++){const Ue=C[Me],_e=I[Me];Ue!==null&&_e!==void 0&&_e.update(Ue,ge,p||u)}D&&D(se,ge),ge.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ge}),w=null}const Ne=new Dg;Ne.setAnimationLoop(ie),this.setAnimationLoop=function(se){D=se},this.dispose=function(){}}}const o1=new Wt,Vg=new lt;Vg.set(-1,0,0,0,1,0,0,0,1);function l1(s,e){function t(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function r(y,v){v.color.getRGB(y.fogColor.value,bg(s)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function o(y,v,P,F,R){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?c(y,v):v.isMeshLambertMaterial?(c(y,v),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(c(y,v),S(y,v)):v.isMeshPhongMaterial?(c(y,v),_(y,v),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(c(y,v),g(y,v),v.isMeshPhysicalMaterial&&M(y,v,R)):v.isMeshMatcapMaterial?(c(y,v),w(y,v)):v.isMeshDepthMaterial?c(y,v):v.isMeshDistanceMaterial?(c(y,v),N(y,v)):v.isMeshNormalMaterial?c(y,v):v.isLineBasicMaterial?(u(y,v),v.isLineDashedMaterial&&d(y,v)):v.isPointsMaterial?m(y,v,P,F):v.isSpriteMaterial?p(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function c(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,t(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,t(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===Kn&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,t(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===Kn&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,t(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,t(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);const P=e.get(v),F=P.envMap,R=P.envMapRotation;F&&(y.envMap.value=F,y.envMapRotation.value.setFromMatrix4(o1.makeRotationFromEuler(R)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Vg),y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap&&(y.lightMap.value=v.lightMap,y.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,y.lightMapTransform)),v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,y.aoMapTransform))}function u(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,t(v.map,y.mapTransform))}function d(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function m(y,v,P,F){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*P,y.scale.value=F*.5,v.map&&(y.map.value=v.map,t(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function p(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,t(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function _(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function S(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function g(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,y.roughnessMapTransform)),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function M(y,v,P){y.ior.value=v.ior,v.diffuseRoughness>0&&(y.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Kn&&y.clearcoatNormalScale.value.negate())),v.dispersion>0&&(y.dispersion.value=v.dispersion),v.retroreflectivity>0&&(y.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=P.texture,y.transmissionSamplerSize.value.set(P.width,P.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,y.specularIntensityMapTransform))}function w(y,v){v.matcap&&(y.matcap.value=v.matcap)}function N(y,v){const P=e.get(v).light;y.referencePosition.value.setFromMatrixPosition(P.matrixWorld),y.nearDistance.value=P.shadow.camera.near,y.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function c1(s,e,t,r){let o={},c={};function u(P,F){const R=F.program;r.uniformBlockBinding(P,R,o[P.id])}function d(P,F){let R=o[P.id];R===void 0&&(w(P),R=m(P),o[P.id]=R,P.addEventListener("dispose",y));const I=F.program;r.updateUBOMapping(P,I);const C=e.render.frame;c[P.id]!==C&&(p(P),c[P.id]=C)}function m(P){const F=s.createBuffer(),R=P.__size,I=P.usage;return s.bindBuffer(s.UNIFORM_BUFFER,F),s.bufferData(s.UNIFORM_BUFFER,R,I),s.bindBuffer(s.UNIFORM_BUFFER,null),F}function p(P){const F=o[P.id],R=P.uniforms,I=P.__cache;s.bindBuffer(s.UNIFORM_BUFFER,F);for(let C=0,x=R.length;C<x;C++){const b=R[C];if(Array.isArray(b))for(let W=0,z=b.length;W<z;W++)_(b[W],C,W,I);else _(b,C,0,I)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function _(P,F,R,I){if(g(P,F,R,I)===!0){const C=P.__offset,x=P.value;if(Array.isArray(x)){let b=0;for(let W=0;W<x.length;W++){const z=x[W],V=N(z,!0);S(z,P.__data,b),b+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else S(x,P.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,C,P.__data)}}function S(P,F,R){typeof P=="number"||typeof P=="boolean"?F[R]=P:P.isMatrix3?(F[R]=P.elements[0],F[R+1]=P.elements[1],F[R+2]=P.elements[2],F[R+3]=0,F[R+4]=P.elements[3],F[R+5]=P.elements[4],F[R+6]=P.elements[5],F[R+7]=0,F[R+8]=P.elements[6],F[R+9]=P.elements[7],F[R+10]=P.elements[8],F[R+11]=0):ArrayBuffer.isView(P)?F.set(P.subarray(0,F.length-R),R):P.toArray(F,R)}function g(P,F,R,I){const C=P.value,x=F+"_"+R;if(Array.isArray(C)){I[x]===void 0&&(I[x]=[]);const b=I[x];let W=!1;for(let z=0;z<C.length;z++)M(C[z],b,z)===!0&&(W=!0);return W}return M(C,I,x)}function M(P,F,R){if(F[R]===void 0)return typeof P=="number"||typeof P=="boolean"?F[R]=P:ArrayBuffer.isView(P)?F[R]=P.slice():F[R]=P.clone(),!0;{const I=F[R];if(typeof P=="number"||typeof P=="boolean"){if(I!==P)return F[R]=P,!0}else{if(ArrayBuffer.isView(P))return!0;if(I.equals(P)===!1)return I.copy(P),!0}}return!1}function w(P){const F=P.uniforms;let R=0;const I=16;for(let x=0,b=F.length;x<b;x++){const W=Array.isArray(F[x])?F[x]:[F[x]];for(let z=0,V=W.length;z<V;z++){const $=W[z],J=Array.isArray($.value)?$.value:[$.value],B=Array.isArray(F[x])||Array.isArray($.value);let ae=R;for(let K=0,j=J.length;K<j;K++){const Y=J[K],Z=N(Y,B),D=R%I,ie=D%Z.boundary,Ne=D+ie;R+=ie,Ne!==0&&I-Ne<Z.storage&&(R+=I-Ne),K===0&&(ae=R),R+=Z.storage}const ue=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new ue((R-ae)/Float32Array.BYTES_PER_ELEMENT),$.__offset=ae}}const C=R%I;return C>0&&(R+=I-C),P.__size=R,P.__cache={},this}function N(P,F){const R={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(R.boundary=4,R.storage=4):P.isVector2?(R.boundary=8,R.storage=8):P.isVector3||P.isColor?(R.boundary=16,R.storage=12):P.isVector4?(R.boundary=16,R.storage=16):P.isMatrix3?(R.boundary=16,R.storage=48):P.isMatrix4?(R.boundary=16,R.storage=64):P.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(P)?(R.boundary=16,R.storage=P.byteLength):ot("WebGLRenderer: Unsupported uniform value type.",P),F===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function y(P){const F=P.target;F.removeEventListener("dispose",y),s.deleteBuffer(o[F.id]),delete o[F.id],delete c[F.id]}function v(){for(const P in o)s.deleteBuffer(o[P]);o={},c={}}return{bind:u,update:d,dispose:v}}const u1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ui=null;function h1(){return Ui===null&&(Ui=new rx(u1,16,16,ns,Hi),Ui.name="DFG_LUT",Ui.minFilter=Yn,Ui.magFilter=Yn,Ui.wrapS=nr,Ui.wrapT=nr,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}class d1{constructor(e={}){const{canvas:t=bv(),context:r=null,depth:o=!0,stencil:c=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:S=!1,reversedDepthBuffer:g=!1,outputBufferType:M=ii}=e;this.isWebGLRenderer=!0;let w;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");w=r.getContextAttributes().alpha}else w=u;const N=M,y=new Set([sd,rd,id]),v=new Set([ii,zi,Wa,Ys,td,nd]),P=new Uint32Array(4),F=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[]};let I=null,C=null;const x=[],b=[];let W=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ir,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const z=this;let V=!1,$=null,J=null,B=null,ae=null;this._outputColorSpace=ni;let ue=0,K=0,j=null,Y=-1,Z=null;const D=new Kt,ie=new Kt;let Ne=null;const se=new xt(0);let ge=0,Me=t.width,Ue=t.height,_e=1,ze=null,yt=null;const je=new Kt(0,0,Me,Ue),Mt=new Kt(0,0,Me,Ue);let Et=!1;const ht=new qa,tn=new hd;let $t=!1,pn=!1;const Ut=new Wt,kn=new re,zt=new Kt,sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Tn=!1;function Ln(){return j===null?_e:1}let q=r;function Dn(A,H){return t.getContext(A,H)}let Lt,Nt,De,Zt,Je,nt,L,T,te,Se,me,Ce,Pe,de,fe,we,O,pe,he,be,Te,Re,Ke;try{const A={alpha:!0,depth:o,stencil:c,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:_,failIfMajorPerformanceCaveat:S};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Jh}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),q===null){const H="webgl2";if(q=Dn(H,A),q===null)throw Dn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ct()}catch(A){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),At("WebGLRenderer: "+A.message),A}function ct(){Lt=new mM(q),Lt.init(),Te=new n1(q,Lt),Nt=new rM(q,Lt,e,Te),De=new e1(q,Lt),Nt.reversedDepthBuffer&&g&&De.buffers.depth.setReversed(!0),J=q.createFramebuffer(),B=q.createFramebuffer(),ae=q.createFramebuffer(),Zt=new vM(q),Je=new zE,nt=new t1(q,Lt,De,Je,Nt,Te,Zt),L=new pM(z),T=new yx(q),Re=new nM(q,T),te=new gM(q,T,Zt,Re),Se=new yM(q,te,T,Re,Zt),pe=new xM(q,Nt,nt),fe=new sM(Je),me=new BE(z,L,Lt,Nt,Re,fe),Ce=new l1(z,Je),Pe=new GE,de=new KE(Lt),O=new tM(z,L,De,Se,w,m),we=new jE(z,Se,Nt),Ke=new c1(q,Zt,Nt,De),he=new iM(q,Lt,Zt),be=new _M(q,Lt,Zt),Zt.programs=me.programs,z.capabilities=Nt,z.extensions=Lt,z.properties=Je,z.renderLists=Pe,z.shadowMap=we,z.state=De,z.info=Zt}N!==ii&&(W=new MM(N,t.width,t.height,d,o,c));const ye=new a1(z,q);this.xr=ye,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const A=Lt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Lt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(A){A!==void 0&&(_e=A,this.setSize(Me,Ue,!1))},this.getSize=function(A){return A.set(Me,Ue)},this.setSize=function(A,H,oe=!0){if(ye.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=A,Ue=H,t.width=Math.floor(A*_e),t.height=Math.floor(H*_e),oe===!0&&(t.style.width=A+"px",t.style.height=H+"px"),W!==null&&W.setSize(t.width,t.height),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(Me*_e,Ue*_e).floor()},this.setDrawingBufferSize=function(A,H,oe){Me=A,Ue=H,_e=oe,t.width=Math.floor(A*oe),t.height=Math.floor(H*oe),this.setViewport(0,0,A,H)},this.setEffects=function(A){if(N===ii){At("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}W.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(D)},this.getViewport=function(A){return A.copy(je)},this.setViewport=function(A,H,oe,ee){A.isVector4?je.set(A.x,A.y,A.z,A.w):je.set(A,H,oe,ee),De.viewport(D.copy(je).multiplyScalar(Ln()).round())},this.getScissor=function(A){return A.copy(Mt)},this.setScissor=function(A,H,oe,ee){A.isVector4?Mt.set(A.x,A.y,A.z,A.w):Mt.set(A,H,oe,ee),De.scissor(ie.copy(Mt).multiplyScalar(Ln()).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(A){De.setScissorTest(Et=A)},this.setOpaqueSort=function(A){ze=A},this.setTransparentSort=function(A){yt=A},this.getClearColor=function(A){return A.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,oe=!0){let ee=0;if(A){let Q=!1;if(j!==null){const Ie=j.texture.format;Q=y.has(Ie)}if(Q){const Ie=j.texture.type,He=v.has(Ie),Le=O.getClearColor(),Fe=O.getClearAlpha(),Ve=Le.r,it=Le.g,ut=Le.b;He?(P[0]=Ve,P[1]=it,P[2]=ut,P[3]=Fe,q.clearBufferuiv(q.COLOR,0,P)):(F[0]=Ve,F[1]=it,F[2]=ut,F[3]=Fe,q.clearBufferiv(q.COLOR,0,F))}else ee|=q.COLOR_BUFFER_BIT}H&&(ee|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(ee|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&q.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),$=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),O.dispose(),Pe.dispose(),de.dispose(),nt.dispose(),Je.dispose(),L.dispose(),Se.dispose(),te.dispose(),Re.dispose(),Ke.dispose(),me.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Ja),ye.removeEventListener("sessionend",wi),Ai.stop()};function Qe(A){A.preventDefault(),nm("WebGLRenderer: Context Lost."),V=!0}function st(){nm("WebGLRenderer: Context Restored."),V=!1;const A=Zt.autoReset,H=we.enabled,oe=we.autoUpdate,ee=we.needsUpdate,Q=we.type;ct(),Zt.autoReset=A,we.enabled=H,we.autoUpdate=oe,we.needsUpdate=ee,we.type=Q}function Oe(A){At("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function _t(A){const H=A.target;H.removeEventListener("dispose",_t),Xt(H)}function Xt(A){$n(A),Je.remove(A)}function $n(A){const H=Je.get(A).programs;H!==void 0&&(H.forEach(function(oe){me.releaseProgram(oe)}),A.isShaderMaterial&&me.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,oe,ee,Q,Ie){H===null&&(H=sn);const He=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Le=ta(A,H,oe,ee,Q);De.setMaterial(ee,He);let Fe=oe.index,Ve=1;if(ee.wireframe===!0){if(Fe=te.getWireframeAttribute(oe),Fe===void 0)return;Ve=2}const it=oe.drawRange,ut=oe.attributes.position;let We=it.start*Ve,ft=(it.start+it.count)*Ve;Ie!==null&&(We=Math.max(We,Ie.start*Ve),ft=Math.min(ft,(Ie.start+Ie.count)*Ve)),Fe!==null?(We=Math.max(We,0),ft=Math.min(ft,Fe.count)):ut!=null&&(We=Math.max(We,0),ft=Math.min(ft,ut.count));const Gt=ft-We;if(Gt<0||Gt===1/0)return;Re.setup(Q,ee,Le,oe,Fe);let bt,Ct=he;if(Fe!==null&&(bt=T.get(Fe),Ct=be,Ct.setIndex(bt)),Q.isMesh)ee.wireframe===!0?(De.setLineWidth(ee.wireframeLinewidth*Ln()),Ct.setMode(q.LINES)):Ct.setMode(q.TRIANGLES);else if(Q.isLine){let Qt=ee.linewidth;Qt===void 0&&(Qt=1),De.setLineWidth(Qt*Ln()),Q.isLineSegments?Ct.setMode(q.LINES):Q.isLineLoop?Ct.setMode(q.LINE_LOOP):Ct.setMode(q.LINE_STRIP)}else Q.isPoints?Ct.setMode(q.POINTS):Q.isSprite&&Ct.setMode(q.TRIANGLES);if(Q.isBatchedMesh)if(Lt.get("WEBGL_multi_draw"))Ct.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Qt=Q._multiDrawStarts,Xe=Q._multiDrawCounts,an=Q._multiDrawCount,$e=Fe?T.get(Fe).bytesPerElement:1,Ci=Je.get(ee).currentProgram.getUniforms();for(let on=0;on<an;on++)Ci.setValue(q,"_gl_DrawID",on),Ct.render(Qt[on]/$e,Xe[on])}else if(Q.isInstancedMesh)Ct.renderInstances(We,Gt,Q.count);else if(oe.isInstancedBufferGeometry){const Qt=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Xe=Math.min(oe.instanceCount,Qt);Ct.renderInstances(We,Gt,Xe)}else Ct.render(We,Gt)};function rs(A,H,oe,ee){$!==null&&A.isNodeMaterial&&$.setObject(ee,A),$t===!0&&fe.setState(A,oe,!1),A.transparent===!0&&A.side===qn&&A.forceSinglePass===!1?(A.side=Kn,A.needsUpdate=!0,Or(A,H,ee),A.side=ts,A.needsUpdate=!0,Or(A,H,ee),A.side=qn):Or(A,H,ee)}this.compile=function(A,H,oe=null){oe===null&&(oe=A),$!==null&&$.renderStart(A,H,oe),C=de.get(oe),C.init(H),b.push(C),oe.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(C.pushLight(Q),Q.castShadow&&C.pushShadow(Q))}),A!==oe&&A.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(C.pushLight(Q),Q.castShadow&&C.pushShadow(Q))}),C.setupLights(),$!==null&&$.updateLights(C.state.lightsArray),pn=this.localClippingEnabled,$t=fe.init(this.clippingPlanes,pn),$t===!0&&fe.setGlobalState(this.clippingPlanes,H),$!==null&&we.render(C.state.shadowsArray,oe,H);const ee=new Set;return A.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Ie=Q.material;if(Ie)if(Array.isArray(Ie))for(let He=0;He<Ie.length;He++){const Le=Ie[He];rs(Le,oe,H,Q),ee.add(Le)}else rs(Ie,oe,H,Q),ee.add(Ie)}),C=b.pop(),$!==null&&$.renderEnd(),ee},this.compileAsync=function(A,H,oe=null){const ee=this.compile(A,H,oe);return new Promise(Q=>{function Ie(){if(ee.forEach(function(He){const Fe=Je.get(He).currentProgram;(Fe===void 0||Fe.isReady())&&ee.delete(He)}),ee.size===0){Q(A);return}setTimeout(Ie,10)}Lt.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let Qs=null;function Yl(A){Qs&&Qs(A)}function Ja(){Ai.stop()}function wi(){Ai.start()}const Ai=new Dg;Ai.setAnimationLoop(Yl),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(A){Qs=A,ye.setAnimationLoop(A),A===null?Ai.stop():Ai.start()},ye.addEventListener("sessionstart",Ja),ye.addEventListener("sessionend",wi),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){At("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;$!==null&&$.renderStart(A,H);const oe=ye.enabled===!0&&ye.isPresenting===!0,ee=W!==null&&(j===null||oe)&&W.begin(z,j);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(W===null||W.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(H),H=ye.getCamera()),A.isScene===!0&&A.onBeforeRender(z,A,H,j),C=de.get(A,b.length),C.init(H),C.state.textureUnits=nt.getTextureUnits(),b.push(C),Ut.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?tn.setFromArrayCamera(H):ht.setFromProjectionMatrix(Ut,Ei,H.reversedDepth),pn=this.localClippingEnabled,$t=fe.init(this.clippingPlanes,pn),I=Pe.get(A,x.length),I.init(),x.push(I),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){const He=z.xr.getDepthSensingMesh();He!==null&&ss(He,H,-1/0,z.sortObjects)}ss(A,H,0,z.sortObjects),I.finish(),$!==null&&$.updateLights(C.state.lightsArray),z.sortObjects===!0&&I.sort(ze,yt),Tn=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Tn&&O.addToRenderList(I,A),this.info.autoReset===!0&&this.info.reset(),$t===!0&&fe.beginShadows();const Q=C.state.shadowsArray;if(we.render(Q,A,H),$t===!0&&fe.endShadows(),(ee&&W.hasRenderPass())===!1){const He=I.opaque,Le=I.transmissive;if(C.setupLights(),H.isArrayCamera){const Fe=H.cameras;if(Le.length>0)for(let Ve=0,it=Fe.length;Ve<it;Ve++){const ut=Fe[Ve];Js(He,Le,A,ut)}Tn&&O.render(A);for(let Ve=0,it=Fe.length;Ve<it;Ve++){const ut=Fe[Ve];ja(I,A,ut,ut.viewport)}}else Le.length>0&&Js(He,Le,A,H),Tn&&O.render(A),ja(I,A,H)}j!==null&&K===0&&(nt.updateMultisampleRenderTarget(j),nt.updateRenderTargetMipmap(j)),ee&&W.end(z),A.isScene===!0&&A.onAfterRender(z,A,H),Re.resetDefaultState(),Y=-1,Z=null,b.pop(),b.length>0?(C=b[b.length-1],nt.setTextureUnits(C.state.textureUnits),$t===!0&&fe.setGlobalState(z.clippingPlanes,C.state.camera)):C=null,x.pop(),x.length>0?I=x[x.length-1]:I=null,$!==null&&$.renderEnd()};function ss(A,H,oe,ee){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)oe=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)C.pushLight(A),A.castShadow&&C.pushShadow(A);else if(A.isSprite){const He=H.isArrayCamera?tn:ht;if(!A.frustumCulled||A.intersectsFrustum(He)){ee&&zt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ut);const Le=Se.update(A),Fe=A.material;Fe.visible&&I.push(A,Le,Fe,oe,zt.z,null,H)}}else if(A.isMesh||A.isLine||A.isPoints){const He=H.isArrayCamera?tn:ht;if(!A.frustumCulled||A.intersectsFrustum(He)){const Le=Se.update(A),Fe=A.material;if(ee&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),zt.copy(A.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),zt.copy(Le.boundingSphere.center)),zt.applyMatrix4(A.matrixWorld).applyMatrix4(Ut)),Array.isArray(Fe)){const Ve=Le.groups;for(let it=0,ut=Ve.length;it<ut;it++){const We=Ve[it],ft=Fe[We.materialIndex];ft&&ft.visible&&I.push(A,Le,ft,oe,zt.z,We,H)}}else Fe.visible&&I.push(A,Le,Fe,oe,zt.z,null,H)}}}const Ie=A.children;for(let He=0,Le=Ie.length;He<Le;He++)ss(Ie[He],H,oe,ee)}function ja(A,H,oe,ee){const{opaque:Q,transmissive:Ie,transparent:He}=A;C.setupLightsView(oe),$t===!0&&fe.setGlobalState(z.clippingPlanes,oe),ee&&De.viewport(D.copy(ee)),Q.length>0&&Fr(Q,H,oe),Ie.length>0&&Fr(Ie,H,oe),He.length>0&&Fr(He,H,oe),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Js(A,H,oe,ee){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[ee.id]===void 0){const We=Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[ee.id]=new Bi(1,1,{generateMipmaps:!0,type:We?Hi:ii,minFilter:Pr,samples:Math.max(4,Nt.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}const Ie=C.state.transmissionRenderTarget[ee.id],He=ee.viewport||D;Ie.setSize(He.z*z.transmissionResolutionScale,He.w*z.transmissionResolutionScale);const Le=z.getRenderTarget(),Fe=z.getActiveCubeFace(),Ve=z.getActiveMipmapLevel();z.setRenderTarget(Ie),z.getClearColor(se),ge=z.getClearAlpha(),ge<1&&z.setClearColor(16777215,.5),z.clear(),Tn&&O.render(oe);const it=z.toneMapping;z.toneMapping=ir;const ut=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),C.setupLightsView(ee),$t===!0&&fe.setGlobalState(z.clippingPlanes,ee),Fr(A,oe,ee),nt.updateMultisampleRenderTarget(Ie),nt.updateRenderTargetMipmap(Ie),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let ft=0,Gt=H.length;ft<Gt;ft++){const bt=H[ft],{object:Ct,geometry:Qt,material:Xe,group:an}=bt;if(Xe.side===qn&&Ct.layers.test(ee.layers)){const $e=Xe.side;Xe.side=Kn,Xe.needsUpdate=!0,js(Ct,oe,ee,Qt,Xe,an),Xe.side=$e,Xe.needsUpdate=!0,We=!0}}We===!0&&(nt.updateMultisampleRenderTarget(Ie),nt.updateRenderTargetMipmap(Ie))}z.setRenderTarget(Le,Fe,Ve),z.setClearColor(se,ge),ut!==void 0&&(ee.viewport=ut),z.toneMapping=it}function Fr(A,H,oe){const ee=H.isScene===!0?H.overrideMaterial:null;for(let Q=0,Ie=A.length;Q<Ie;Q++){const He=A[Q],{object:Le,geometry:Fe,group:Ve}=He;let it=He.material;it.allowOverride===!0&&ee!==null&&(it=ee),Le.layers.test(oe.layers)&&js(Le,H,oe,Fe,it,Ve)}}function js(A,H,oe,ee,Q,Ie){$!==null&&Q.isNodeMaterial&&$.setObject(A,Q),A.onBeforeRender(z,H,oe,ee,Q,Ie),A.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Q.onBeforeRender(z,H,oe,ee,A,Ie),Q.transparent===!0&&Q.side===qn&&Q.forceSinglePass===!1?(Q.side=Kn,Q.needsUpdate=!0,z.renderBufferDirect(oe,H,ee,Q,A,Ie),Q.side=ts,Q.needsUpdate=!0,z.renderBufferDirect(oe,H,ee,Q,A,Ie),Q.side=qn):z.renderBufferDirect(oe,H,ee,Q,A,Ie),A.onAfterRender(z,H,oe,ee,Q,Ie)}function ea(A){let H=0;for(const oe of A)oe.texture!==null&&H++;return H}function Or(A,H,oe){H.isScene!==!0&&(H=sn);const ee=Je.get(A),Q=C.state.lights,Ie=C.state.shadowsArray,He=Q.state.version,Le=me.getParameters(A,Q.state,Ie,H,oe,C.state.lightProbeGridArray),Fe=me.getProgramCacheKey(Le);let Ve=ee.programs;ee.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,ee.fog=H.fog;const it=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ee.envMap=L.get(A.envMap||ee.environment,it),ee.envMapRotation=ee.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,Ve===void 0&&(A.addEventListener("dispose",_t),Ve=new Map,ee.programs=Ve,ee.programVariants=new Map);let ut=Ve.get(Fe);if(ut!==void 0){if(ee.currentProgram===ut&&ee.lightsStateVersion===He)return eo(A,Le),ut}else Le.uniforms=me.getUniforms(A),$!==null&&A.isNodeMaterial&&$.build(A,oe,Le),A.onBeforeCompile(Le,z),ut=me.acquireProgram(Le,Fe),Ve.set(Fe,ut),ee.uniforms=Le.uniforms;const We=ee.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(We.clippingPlanes=fe.uniform),eo(A,Le),ee.needsLights=as(A),ee.lightsStateVersion=He,ee.needsLights&&(We.ambientLightColor.value=Q.state.ambient,We.lightProbe.value=Q.state.probe,We.sunLights.value=Q.state.sun,We.sunLightShadows.value=Q.state.sunShadow,We.directionalLights.value=Q.state.directional,We.directionalLightShadows.value=Q.state.directionalShadow,We.spotLights.value=Q.state.spot,We.spotLightShadows.value=Q.state.spotShadow,We.rectAreaLights.value=Q.state.rectArea,We.ltc_1.value=Q.state.rectAreaLTC1,We.ltc_2.value=Q.state.rectAreaLTC2,We.pointLights.value=Q.state.point,We.pointLightShadows.value=Q.state.pointShadow,We.hemisphereLights.value=Q.state.hemi,We.sunShadowMatrix.value=Q.state.sunShadowMatrix,We.sunShadowCascade.value=Q.state.sunShadowCascade,We.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,We.spotLightMatrix.value=Q.state.spotLightMatrix,We.spotLightMap.value=Q.state.spotLightMap,We.pointShadowMatrix.value=Q.state.pointShadowMatrix),ee.numLightProbeGrids=ea(C.state.lightProbeGridArray),ee.currentProgram=ut,ee.uniformsList=null,ut}function Kl(A,H,oe,ee,Q){const Ie=Je.get(A),He=Ie.currentProgram.id+","+ee+","+Q;let Le=Ie.programVariants.get(He);return Le===void 0?(Le=Or(A,H,oe),Ie.programVariants.set(He,Le)):(Ie.currentProgram=Le,Ie.uniformsList=null,Ie.outputColorSpace=ee,Ie.toneMapping=Q),Le}function Ht(A){if(A.uniformsList===null){const H=A.currentProgram.getUniforms();A.uniformsList=Fl.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function eo(A,H){const oe=Je.get(A);oe.outputColorSpace=H.outputColorSpace,oe.batching=H.batching,oe.batchingColor=H.batchingColor,oe.instancing=H.instancing,oe.instancingColor=H.instancingColor,oe.instancingMorph=H.instancingMorph,oe.skinning=H.skinning,oe.morphTargets=H.morphTargets,oe.morphNormals=H.morphNormals,oe.morphColors=H.morphColors,oe.morphTargetsCount=H.morphTargetsCount,oe.numClippingPlanes=H.numClippingPlanes,oe.numIntersection=H.numClipIntersection,oe.vertexAlphas=H.vertexAlphas,oe.vertexTangents=H.vertexTangents,oe.toneMapping=H.toneMapping}function ta(A,H,oe,ee,Q){H.isScene!==!0&&(H=sn),nt.resetTextureUnits();const Ie=H.fog,He=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?H.environment:null,Le=j===null?z.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:vt.workingColorSpace,Fe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Ve=L.get(ee.envMap||He,Fe),it=ee.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,ut=!!oe.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),We=!!oe.morphAttributes.position,ft=!!oe.morphAttributes.normal,Gt=!!oe.morphAttributes.color;let bt=ir;ee.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(bt=z.toneMapping);const Ct=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Qt=Ct!==void 0?Ct.length:0,Xe=Je.get(ee),an=C.state.lights;if($t===!0&&(pn===!0||A!==Z)){const Tt=A===Z&&ee.id===Y;fe.setState(ee,A,Tt)}let $e=!1,Ci=!1;ee.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==an.state.version||Q.isBatchedMesh&&Xe.batching===!1||!Q.isBatchedMesh&&Xe.batching===!0||Q.isBatchedMesh&&Xe.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Xe.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Xe.instancing===!1||!Q.isInstancedMesh&&Xe.instancing===!0||Q.isSkinnedMesh&&Xe.skinning===!1||!Q.isSkinnedMesh&&Xe.skinning===!0||Q.isInstancedMesh&&Xe.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Xe.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Xe.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Xe.instancingMorph===!1&&Q.morphTexture!==null||Xe.envMap!==Ve||ee.fog===!0&&Xe.fog!==Ie||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==fe.numPlanes||Xe.numIntersection!==fe.numIntersection)||Xe.vertexAlphas!==it||Xe.vertexTangents!==ut||Xe.morphTargets!==We||Xe.morphNormals!==ft||Xe.morphColors!==Gt||Xe.morphTargetsCount!==Qt||Xe.numLightProbeGrids!==ea(C.state.lightProbeGridArray)?$e=!0:(Xe.outputColorSpace!==Le||Xe.toneMapping!==bt)&&(Ci=!0):($e=!0,Xe.__version=ee.version);let on=Xe.currentProgram;($e===!0||Ci===!0)&&(on=Ci===!0?Kl(ee,H,Q,Le,bt):Or(ee,H,Q),$&&ee.isNodeMaterial&&$.onUpdateProgram(ee,on,Xe));let ar=!1,hi=!1,Ri=!1;const gt=on.getUniforms(),jt=Xe.uniforms;if(De.useProgram(on.program)&&(ar=!0,hi=!0,Ri=!0),ee.id!==Y&&(Y=ee.id,hi=!0),ar||Z!==A){De.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),gt.setValue(q,"projectionMatrix",A.projectionMatrix),gt.setValue(q,"viewMatrix",A.matrixWorldInverse);const Dt=gt.map.cameraPosition;Dt!==void 0&&Dt.setValue(q,kn.setFromMatrixPosition(A.matrixWorld)),Nt.logarithmicDepthBuffer&&gt.setValue(q,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&gt.setValue(q,"isOrthographic",A.isOrthographicCamera===!0),Z!==A&&(Z=A,hi=!0,Ri=!0)}if(Xe.needsLights&&(an.state.sunShadowMap.length>0&&gt.setValue(q,"sunShadowMap",an.state.sunShadowMap,nt),an.state.directionalShadowMap.length>0&&gt.setValue(q,"directionalShadowMap",an.state.directionalShadowMap,nt),an.state.spotShadowMap.length>0&&gt.setValue(q,"spotShadowMap",an.state.spotShadowMap,nt),an.state.pointShadowMap.length>0&&gt.setValue(q,"pointShadowMap",an.state.pointShadowMap,nt)),Q.isSkinnedMesh){gt.setOptional(q,Q,"bindMatrix"),gt.setOptional(q,Q,"bindMatrixInverse");const Tt=Q.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),gt.setValue(q,"boneTexture",Tt.boneTexture,nt))}Q.isBatchedMesh&&(gt.setOptional(q,Q,"batchingTexture"),gt.setValue(q,"batchingTexture",Q._matricesTexture,nt),gt.setOptional(q,Q,"batchingIdTexture"),gt.setValue(q,"batchingIdTexture",Q._indirectTexture,nt),gt.setOptional(q,Q,"batchingColorTexture"),Q._colorsTexture!==null&&gt.setValue(q,"batchingColorTexture",Q._colorsTexture,nt));const wn=oe.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&pe.update(Q,oe,on),(hi||Xe.receiveShadow!==Q.receiveShadow)&&(Xe.receiveShadow=Q.receiveShadow,gt.setValue(q,"receiveShadow",Q.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&H.environment!==null&&(jt.envMapIntensity.value=H.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=h1()),hi){if(gt.setValue(q,"toneMappingExposure",z.toneMappingExposure),Xe.needsLights&&to(jt,Ri),Ie&&ee.fog===!0&&Ce.refreshFogUniforms(jt,Ie),Ce.refreshMaterialUniforms(jt,ee,_e,Ue,C.state.transmissionRenderTarget[A.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){const Tt=R;let Dt=0;for(const mn of C.state.lightProbeGridArray)mn.texture!==null&&(Tt.textures[Dt]=mn.texture,Tt.min[Dt]=mn.boundingBox.min,Tt.max[Dt]=mn.boundingBox.max,Tt.resolution[Dt]=mn.resolution,Dt++);for(const mn in Tt)Tt[mn].length=Dt;jt.probesSH.value=Tt.textures,jt.probesMin.value=Tt.min,jt.probesMax.value=Tt.max,jt.probesResolution.value=Tt.resolution}Fl.upload(q,Ht(Xe),jt,nt)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Fl.upload(q,Ht(Xe),jt,nt),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&gt.setValue(q,"center",Q.center),gt.setValue(q,"modelViewMatrix",Q.modelViewMatrix),gt.setValue(q,"normalMatrix",Q.normalMatrix),gt.setValue(q,"modelMatrix",Q.matrixWorld),ee.uniformsGroups!==void 0){const Tt=ee.uniformsGroups;for(let Dt=0,mn=Tt.length;Dt<mn;Dt++){const or=Tt[Dt];Ke.update(or,on),Ke.bind(or,on)}}return on}function to(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.sunLights.needsUpdate=H,A.sunLightShadows.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function as(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(A,H,oe){const ee=Je.get(A);ee.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Je.get(A.texture).__webglTexture=H,Je.get(A.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:oe,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){const oe=Je.get(A);oe.__webglFramebuffer=H,oe.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,oe=0){j=A,ue=H,K=oe;let ee=null,Q=!1,Ie=!1;if(A){const Le=Je.get(A);if(Le.__useDefaultFramebuffer!==void 0){De.bindFramebuffer(q.FRAMEBUFFER,Le.__webglFramebuffer),D.copy(A.viewport),ie.copy(A.scissor),Ne=A.scissorTest,De.viewport(D),De.scissor(ie),De.setScissorTest(Ne),Y=-1;return}else if(Le.__webglFramebuffer===void 0)nt.setupRenderTarget(A);else if(Le.__hasExternalTextures)nt.rebindTextures(A,Je.get(A.texture).__webglTexture,Je.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const it=A.depthTexture;if(Le.__boundDepthTexture!==it){if(it!==null&&Je.has(it)&&(A.width!==it.image.width||A.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(A)}}const Fe=A.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ie=!0);const Ve=Je.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ve[H])?ee=Ve[H][oe]:ee=Ve[H],Q=!0):A.samples>0&&nt.useMultisampledRTT(A)===!1?ee=Je.get(A).__webglMultisampledFramebuffer:Array.isArray(Ve)?ee=Ve[oe]:ee=Ve,D.copy(A.viewport),ie.copy(A.scissor),Ne=A.scissorTest}else D.copy(je).multiplyScalar(_e).floor(),ie.copy(Mt).multiplyScalar(_e).floor(),Ne=Et;if(oe!==0&&(ee=J),De.bindFramebuffer(q.FRAMEBUFFER,ee)&&De.drawBuffers(A,ee),De.viewport(D),De.scissor(ie),De.setScissorTest(Ne),Q){const Le=Je.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+H,Le.__webglTexture,oe)}else if(Ie){const Le=H;for(let Fe=0;Fe<A.textures.length;Fe++){const Ve=Je.get(A.textures[Fe]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Fe,Ve.__webglTexture,oe,Le)}}else if(A!==null&&oe!==0){const Le=Je.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Le.__webglTexture,oe)}Y=-1};function no(A){const H=Je.get(A);return(H.__readFormat!==A.format||H.__readType!==A.type)&&(H.__readFormat=A.format,H.__readType=A.type,H.__formatReadable=Nt.textureFormatReadable(A.format),H.__typeReadable=Nt.textureTypeReadable(A.type)),H}this.readRenderTargetPixels=function(A,H,oe,ee,Q,Ie,He,Le=0){if(!(A&&A.isWebGLRenderTarget)){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Je.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(Fe=Fe[He],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){De.bindFramebuffer(q.FRAMEBUFFER,Fe);try{const Ve=A.textures[Le],it=Ve.format,ut=Ve.type;A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Le);const We=no(Ve);if(We.__formatReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-ee&&oe>=0&&oe<=A.height-Q&&q.readPixels(H,oe,ee,Q,Te.convert(it),Te.convert(ut),Ie)}finally{const Ve=j!==null?Je.get(j).__webglFramebuffer:null;De.bindFramebuffer(q.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(A,H,oe,ee,Q,Ie,He,Le=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Je.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(Fe=Fe[He],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(H>=0&&H<=A.width-ee&&oe>=0&&oe<=A.height-Q){De.bindFramebuffer(q.FRAMEBUFFER,Fe);const Ve=A.textures[Le],it=Ve.format,ut=Ve.type;A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Le);const We=no(Ve);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ft=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,ft),q.bufferData(q.PIXEL_PACK_BUFFER,Ie.byteLength,q.STREAM_READ),q.readPixels(H,oe,ee,Q,Te.convert(it),Te.convert(ut),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);const Gt=j!==null?Je.get(j).__webglFramebuffer:null;De.bindFramebuffer(q.FRAMEBUFFER,Gt);const bt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Pv(q,bt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,ft),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ie),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(ft),q.deleteSync(bt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,oe=0){const ee=Math.pow(2,-oe),Q=Math.floor(A.image.width*ee),Ie=Math.floor(A.image.height*ee),He=H!==null?H.x:0,Le=H!==null?H.y:0;nt.setTexture2D(A,0),q.copyTexSubImage2D(q.TEXTURE_2D,oe,0,0,He,Le,Q,Ie),De.unbindTexture()},this.copyTextureToTexture=function(A,H,oe=null,ee=null,Q=0,Ie=0){let He,Le,Fe,Ve,it,ut,We,ft,Gt;const bt=A.isCompressedTexture?A.mipmaps[Ie]:A.image;if(oe!==null)He=oe.max.x-oe.min.x,Le=oe.max.y-oe.min.y,Fe=oe.isBox3?oe.max.z-oe.min.z:1,Ve=oe.min.x,it=oe.min.y,ut=oe.isBox3?oe.min.z:0;else{const gt=Math.pow(2,-Q);He=Math.floor(bt.width*gt),Le=Math.floor(bt.height*gt),A.isDataArrayTexture?Fe=bt.depth:A.isData3DTexture?Fe=Math.floor(bt.depth*gt):Fe=1,Ve=0,it=0,ut=0}ee!==null?(We=ee.x,ft=ee.y,Gt=ee.z):(We=0,ft=0,Gt=0);const Ct=Te.convert(H.format),Qt=Te.convert(H.type);let Xe;H.isData3DTexture?(nt.setTexture3D(H,0),Xe=q.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(nt.setTexture2DArray(H,0),Xe=q.TEXTURE_2D_ARRAY):(nt.setTexture2D(H,0),Xe=q.TEXTURE_2D),De.activeTexture(q.TEXTURE0),De.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,H.flipY),De.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),De.pixelStorei(q.UNPACK_ALIGNMENT,H.unpackAlignment);const an=De.getParameter(q.UNPACK_ROW_LENGTH),$e=De.getParameter(q.UNPACK_IMAGE_HEIGHT),Ci=De.getParameter(q.UNPACK_SKIP_PIXELS),on=De.getParameter(q.UNPACK_SKIP_ROWS),ar=De.getParameter(q.UNPACK_SKIP_IMAGES);De.pixelStorei(q.UNPACK_ROW_LENGTH,bt.width),De.pixelStorei(q.UNPACK_IMAGE_HEIGHT,bt.height),De.pixelStorei(q.UNPACK_SKIP_PIXELS,Ve),De.pixelStorei(q.UNPACK_SKIP_ROWS,it),De.pixelStorei(q.UNPACK_SKIP_IMAGES,ut);const hi=A.isDataArrayTexture||A.isData3DTexture,Ri=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){const gt=Je.get(A),jt=Je.get(H),wn=Je.get(gt.__renderTarget),Tt=Je.get(jt.__renderTarget);De.bindFramebuffer(q.READ_FRAMEBUFFER,wn.__webglFramebuffer),De.bindFramebuffer(q.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Dt=0;Dt<Fe;Dt++)hi&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Je.get(A).__webglTexture,Q,ut+Dt),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Je.get(H).__webglTexture,Ie,Gt+Dt)),q.blitFramebuffer(Ve,it,Ve+He,it+Le,We,ft,We+He,ft+Le,q.DEPTH_BUFFER_BIT,q.NEAREST);De.bindFramebuffer(q.READ_FRAMEBUFFER,null),De.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(Q!==0||A.isRenderTargetTexture||Je.has(A)){const gt=Je.get(A),jt=Je.get(H);De.bindFramebuffer(q.READ_FRAMEBUFFER,B),De.bindFramebuffer(q.DRAW_FRAMEBUFFER,ae);for(let wn=0;wn<Fe;wn++)hi?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,gt.__webglTexture,Q,ut+wn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,gt.__webglTexture,Q),Ri?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,jt.__webglTexture,Ie,Gt+wn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,jt.__webglTexture,Ie),Q!==0?q.blitFramebuffer(Ve,it,Ve+He,it+Le,We,ft,We+He,ft+Le,q.COLOR_BUFFER_BIT,q.NEAREST):Ri?q.copyTexSubImage3D(Xe,Ie,We,ft,Gt+wn,Ve,it,He,Le):q.copyTexSubImage2D(Xe,Ie,We,ft,Ve,it,He,Le);De.bindFramebuffer(q.READ_FRAMEBUFFER,null),De.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Ri?A.isDataTexture||A.isData3DTexture?q.texSubImage3D(Xe,Ie,We,ft,Gt,He,Le,Fe,Ct,Qt,bt.data):H.isCompressedArrayTexture?q.compressedTexSubImage3D(Xe,Ie,We,ft,Gt,He,Le,Fe,Ct,bt.data):q.texSubImage3D(Xe,Ie,We,ft,Gt,He,Le,Fe,Ct,Qt,bt):A.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Ie,We,ft,He,Le,Ct,Qt,bt.data):A.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Ie,We,ft,bt.width,bt.height,Ct,bt.data):q.texSubImage2D(q.TEXTURE_2D,Ie,We,ft,He,Le,Ct,Qt,bt);De.pixelStorei(q.UNPACK_ROW_LENGTH,an),De.pixelStorei(q.UNPACK_IMAGE_HEIGHT,$e),De.pixelStorei(q.UNPACK_SKIP_PIXELS,Ci),De.pixelStorei(q.UNPACK_SKIP_ROWS,on),De.pixelStorei(q.UNPACK_SKIP_IMAGES,ar),Ie===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&q.generateMipmap(Xe),De.unbindTexture()},this.initRenderTarget=function(A){Je.get(A).__webglFramebuffer===void 0&&nt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?nt.setTextureCube(A,0):A.isData3DTexture?nt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?nt.setTexture2DArray(A,0):nt.setTexture2D(A,0),De.unbindTexture()},this.resetState=function(){ue=0,K=0,j=null,De.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}}const Km={type:"change"},gd={type:"start"},Wg={type:"end"},Cl=new ud,$m=new tr,f1=Math.cos(70*Fv.DEG2RAD),un=new re,Xn=2*Math.PI,Rt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},sh=1e-6;class p1 extends vx{constructor(e,t=null){super(e,t),this.state=Rt.NONE,this.target=new re,this.cursor=new re,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vs.ROTATE,MIDDLE:Vs.DOLLY,RIGHT:Vs.PAN},this.touches={ONE:Gs.ROTATE,TWO:Gs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new re,this._lastQuaternion=new Dr,this._lastTargetPosition=new re,this._quat=new Dr().setFromUnitVectors(e.up,new re(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new wm,this._sphericalDelta=new wm,this._scale=1,this._panOffset=new re,this._rotateStart=new rt,this._rotateEnd=new rt,this._rotateDelta=new rt,this._panStart=new rt,this._panEnd=new rt,this._panDelta=new rt,this._dollyStart=new rt,this._dollyEnd=new rt,this._dollyDelta=new rt,this._dollyDirection=new re,this._mouse=new rt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=g1.bind(this),this._onPointerDown=m1.bind(this),this._onPointerUp=_1.bind(this),this._onContextMenu=T1.bind(this),this._onMouseWheel=y1.bind(this),this._onKeyDown=S1.bind(this),this._onTouchStart=M1.bind(this),this._onTouchMove=E1.bind(this),this._onMouseDown=v1.bind(this),this._onMouseMove=x1.bind(this),this._interceptControlDown=w1.bind(this),this._interceptControlUp=A1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Rt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Km),this.update(),this.state=Rt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;un.copy(t).sub(this.target),un.applyQuaternion(this._quat),this._spherical.setFromVector3(un),this.autoRotate&&this.state===Rt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(r)&&isFinite(o)&&(r<-Math.PI?r+=Xn:r>Math.PI&&(r-=Xn),o<-Math.PI?o+=Xn:o>Math.PI&&(o-=Xn),r<=o?this._spherical.theta=Math.max(r,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+o)/2?Math.max(r,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let c=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),c=u!=this._spherical.radius}if(un.setFromSpherical(this._spherical),un.applyQuaternion(this._quatInverse),t.copy(this.target).add(un),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const d=un.length();u=this._clampDistance(d*this._scale);const m=d-u;this.object.position.addScaledVector(this._dollyDirection,m),this.object.updateMatrixWorld(),c=!!m}else if(this.object.isOrthographicCamera){const d=new re(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const m=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),c=m!==this.object.zoom;const p=new re(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),u=un.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(Cl.origin.copy(this.object.position),Cl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Cl.direction))<f1?this.object.lookAt(this.target):($m.setFromNormalAndCoplanarPoint(this.object.up,this.target),Cl.intersectPlane($m,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),c=!0)}return this._scale=1,this._performCursorZoom=!1,c||this._lastPosition.distanceToSquared(this.object.position)>sh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>sh||this._lastTargetPosition.distanceToSquared(this.target)>sh?(this.dispatchEvent(Km),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Xn/60*this.autoRotateSpeed*e:Xn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){un.setFromMatrixColumn(t,0),un.multiplyScalar(-e),this._panOffset.add(un)}_panUp(e,t){this.screenSpacePanning===!0?un.setFromMatrixColumn(t,1):(un.setFromMatrixColumn(t,0),un.crossVectors(this.object.up,un)),un.multiplyScalar(e),this._panOffset.add(un)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;un.copy(o).sub(this.target);let c=un.length();c*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*c/r.clientHeight,this.object.matrix),this._panUp(2*t*c/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),o=e-r.left,c=t-r.top,u=r.width,d=r.height;this._mouse.x=o/u*2-1,this._mouse.y=-(c/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Xn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Xn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(r,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(r,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,c=Math.sqrt(r*r+o*o);this._dollyStart.set(0,c)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),o=.5*(e.pageX+r.x),c=.5*(e.pageY+r.y);this._rotateEnd.set(o,c)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Xn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Xn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(r,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,c=Math.sqrt(r*r+o*o);this._dollyEnd.set(0,c),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(e.pageX+t.x)*.5,d=(e.pageY+t.y)*.5;this._updateZoomParameters(u,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new rt,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function m1(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function g1(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function _1(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wg),this.state=Rt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function v1(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Vs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Rt.DOLLY;break;case Vs.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Rt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Rt.ROTATE}break;case Vs.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Rt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Rt.PAN}break;default:this.state=Rt.NONE}this.state!==Rt.NONE&&this.dispatchEvent(gd)}function x1(s){switch(this.state){case Rt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Rt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Rt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function y1(s){this.enabled===!1||this.enableZoom===!1||this.state!==Rt.NONE||(s.preventDefault(),this.dispatchEvent(gd),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Wg))}function S1(s){this.enabled!==!1&&this._handleKeyDown(s)}function M1(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Gs.ROTATE:if(this.enableRotate===!1){this.state=Rt.NONE;break}this._handleTouchStartRotate(s),this.state=Rt.TOUCH_ROTATE;break;case Gs.PAN:if(this.enablePan===!1){this.state=Rt.NONE;break}this._handleTouchStartPan(s),this.state=Rt.TOUCH_PAN;break;default:this.state=Rt.NONE}break;case 2:switch(this.touches.TWO){case Gs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Rt.TOUCH_DOLLY_PAN;break;case Gs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Rt.TOUCH_DOLLY_ROTATE;break;default:this.state=Rt.NONE}break;default:this.state=Rt.NONE}this.state!==Rt.NONE&&this.dispatchEvent(gd)}function E1(s){switch(this._trackPointer(s),this.state){case Rt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Rt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Rt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Rt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Rt.NONE}}function T1(s){this.enabled!==!1&&s.preventDefault()}function w1(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function A1(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Rl(s,e=32){const t=[],r=[];s.forEach(({y:c,width:u,depth:d},m)=>{for(let p=0;p<e;p+=1){const _=p/e*Math.PI*2;if(t.push(Math.cos(_)*u,c,Math.sin(_)*d),m<s.length-1){const S=m*e+p,g=m*e+(p+1)%e,M=S+e,w=g+e;r.push(S,M,g,g,M,w)}}});const o=new Ti;return o.setAttribute("position",new hn(t,3)),o.setIndex(r),o.computeVertexNormals(),o}function C1(s){const e=new Ba,t=new Di({color:"#c98c67",roughness:.62,metalness:0}),r=new Di({color:"#d99d76",roughness:.58}),o=new Di({color:"#2d211b",roughness:.8}),c=new Di({color:"#f5f6f7",roughness:.78}),u=s==="tank-shorts"?new Di({color:"#283747",roughness:.82}):s==="sport-joggers"?new Di({color:"#4d806a",roughness:.8}):c,d=s==="sport-joggers"?new Di({color:"#33443d",roughness:.82}):c,m=new Di({color:"#f5eee4",roughness:.4}),p=new Di({color:"#30231d",roughness:.35}),_=new Di({color:"#343a40",roughness:.8});function S(R,I,C,x){const b=I.clone(),W=new sr(R,b);return W.position.set(...C),W.castShadow=!0,W.receiveShadow=!0,x&&(W.userData.muscleGroup=x,W.userData.baseColor=b.color.clone(),W.userData.baseEmissive=b.emissive.clone()),e.add(W),W}function g(R,I,C,x){const b=S(new pd(1,28,20),R,I,x);return b.scale.set(...C),b}function M(R,I,C,x,b,W){const z=new re(...I),V=new re(...C),$=new re().subVectors(V,z),J=new fd(b,x,$.length(),20,1),B=S(J,R,z.clone().add(V).multiplyScalar(.5).toArray(),W);return B.quaternion.setFromUnitVectors(new re(0,1,0),$.normalize()),B}const w=S(Rl([{y:3.42,width:.48,depth:.31},{y:3.78,width:.54,depth:.34},{y:4.12,width:.61,depth:.36},{y:4.46,width:.73,depth:.37},{y:4.82,width:.82,depth:.37},{y:5.12,width:.86,depth:.34},{y:5.32,width:.68,depth:.29}]),t,[0,0,0]);w.userData.muscleGroup="chest",w.userData.baseColor=w.material.color.clone(),w.userData.baseEmissive=w.material.emissive.clone(),M(r,[0,5.28,0],[0,5.82,0],.24,.2),g(r,[0,6.28,0],[.39,.5,.34]),g(t,[0,6.07,.045],[.33,.3,.32]),g(o,[0,6.61,-.015],[.41,.23,.35]),g(o,[-.31,6.43,-.01],[.1,.23,.32]),g(o,[.31,6.43,-.01],[.1,.23,.32]);for(const R of[-1,1])g(t,[R*.39,6.29,0],[.09,.15,.1]),g(m,[R*.145,6.34,.306],[.073,.044,.028]),g(p,[R*.145,6.34,.333],[.025,.034,.015]),g(r,[R*.79,5.08,0],[.38,.37,.35],"shoulders"),g(r,[R*1.02,4.58,.015],[.28,.46,.29],"arms"),M(t,[R*.84,5.08,0],[R*1.06,4.43,0],.3,.23,"arms"),g(t,[R*1.06,4.4,0],[.24,.24,.24],"arms"),M(t,[R*1.06,4.38,0],[R*1.02,3.48,.04],.22,.14,"arms"),g(r,[R*1.02,3.42,.05],[.15,.2,.14],"arms"),g(t,[R*1.01,3.18,.06],[.16,.23,.12],"arms"),g(r,[R*.29,2.45,0],[.34,.88,.32],"legs"),g(t,[R*.29,1.62,.015],[.23,.26,.24],"legs"),M(t,[R*.29,1.57,0],[R*.32,.42,.01],.21,.13,"legs"),g(r,[R*.32,.9,0],[.2,.47,.23],"legs"),g(_,[R*.32,.2,.14],[.2,.13,.38],"legs"),g(c,[R*.32,.1,.16],[.205,.055,.38],"legs");const N=u,y=S(Rl([{y:4.22,width:.64,depth:.375},{y:4.48,width:.75,depth:.39},{y:4.84,width:.84,depth:.39},{y:5.12,width:.88,depth:.36},{y:5.33,width:.69,depth:.31}]),N,[0,0,0],"chest");y.material.side=qn;const v=S(Rl([{y:3.76,width:.54,depth:.35},{y:4.02,width:.58,depth:.36},{y:4.24,width:.64,depth:.375}]),u,[0,0,0],"core");if(v.material.side=qn,s!=="tank-shorts")for(const R of[-1,1]){const I=M(u,[R*.8,5.02,0],[R*.94,4.68,0],.34,.29,"shoulders");I.material.side=qn}else for(const R of[-1,1])M(u,[R*.28,5.35,0],[R*.38,4.98,.02],.12,.12,"chest");const P=S(Rl([{y:2.55,width:.55,depth:.34},{y:2.84,width:.57,depth:.36},{y:3.15,width:.56,depth:.36},{y:3.43,width:.51,depth:.32}]),d,[0,0,0],"legs");P.material.side=qn;for(const R of[-1,1]){const I=M(d,[R*.29,3.1,0],[R*.3,2.57,0],.33,.3,"legs");I.material.side=qn}g(r,[0,6.22,.325],[.06,.1,.075]);const F=new sr(new dd(1.05,48),new wg({color:"#101112",transparent:!0,opacity:.42}));return F.rotation.x=-Math.PI/2,F.position.set(0,.035,0),e.add(F),e}function Zm({selected:s,onSelect:e,outfit:t,selectable:r=!0}){const o=It.useRef(null),c=It.useRef(null),u=It.useRef(null),d=It.useRef(e),[m,p]=It.useState("");d.current=e,It.useEffect(()=>{const S=o.current;if(!S)return;let g;try{g=new d1({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch(J){console.error("Unable to initialize the 3D workout model.",J),p("Mô hình 3D không thể khởi tạo trên trình duyệt này.");return}p(""),g.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),g.setClearColor(0,0),g.outputColorSpace=ni,g.toneMapping=jh,g.toneMappingExposure=1.18,g.domElement.className="human-3d-canvas",g.domElement.setAttribute("aria-label","Mô hình 3D chàng trai tập luyện. Kéo để xoay."),S.appendChild(g.domElement);const M=new Zv,w=new Si(32,1,.1,50);w.position.set(4.5,4.5,10.5);const N=new fx(16771797,3682618,2.1);M.add(N);const y=new nh(16770762,3.4);y.position.set(-4,8,7),M.add(y);const v=new nh(13163775,1.4);v.position.set(5,4,4),M.add(v);const P=new nh(16761975,2.2);P.position.set(1,6,-5),M.add(P);const F=C1(t);M.add(F),c.current=F;const R=new p1(w,g.domElement);R.target.set(0,3.35,0),R.enableDamping=!0,R.dampingFactor=.075,R.enablePan=!1,R.minDistance=7.5,R.maxDistance=15,R.minPolarAngle=.55,R.maxPolarAngle=Math.PI-.55,R.rotateSpeed=.72,u.current=R;const I=new ResizeObserver(()=>{const J=Math.max(S.clientWidth,1),B=Math.max(S.clientHeight,1);w.aspect=J/B,w.updateProjectionMatrix(),g.setSize(J,B,!1)});I.observe(S);let C=0;const x=()=>{R.update(),g.render(M,w),C=window.requestAnimationFrame(x)};x();const b=new _x,W=new rt;let z=null;function V(J){z={x:J.clientX,y:J.clientY}}function $(J){if(!r||!z)return;const B=Math.hypot(J.clientX-z.x,J.clientY-z.y);if(z=null,B>6)return;const ae=g.domElement.getBoundingClientRect();W.set((J.clientX-ae.left)/ae.width*2-1,-((J.clientY-ae.top)/ae.height)*2+1),b.setFromCamera(W,w);const ue=b.intersectObjects(F.children,!1).find(Y=>Y.object.userData.muscleGroup);if(!ue)return;let K=ue.object.userData.muscleGroup;const j=F.worldToLocal(ue.point.clone());K==="chest"&&j.z<-.02&&(K="back"),d.current(K)}return g.domElement.addEventListener("pointerdown",V),g.domElement.addEventListener("pointerup",$),()=>{window.cancelAnimationFrame(C),I.disconnect(),g.domElement.removeEventListener("pointerdown",V),g.domElement.removeEventListener("pointerup",$),R.dispose(),u.current=null,c.current=null,F.traverse(J=>{J.isMesh&&(J.geometry.dispose(),Array.isArray(J.material)?J.material.forEach(B=>B.dispose()):J.material.dispose())}),g.dispose(),g.domElement.remove()}},[t,r]),It.useEffect(()=>{const S=c.current;if(!S)return;const g=new xt("#ff1616");S.traverse(M=>{if(!M.isMesh||!M.userData.muscleGroup||!M.material.emissive)return;M.material.color.copy(M.userData.baseColor),M.material.emissive.copy(M.userData.baseEmissive),M.material.emissiveIntensity=0,(s==="back"&&M.userData.muscleGroup==="chest"?"back":M.userData.muscleGroup)===s&&(M.material.color.lerp(g,.72),M.material.emissive.set("#ff1616"),M.material.emissiveIntensity=.9)})},[s,t]);function _(S){u.current&&(u.current.rotateLeft(S*Math.PI/5),u.current.update())}return k.createElement("div",{className:`human-3d-view ${r?"":"preview"}`},k.createElement("div",{className:"human-3d-stage",ref:o},m&&k.createElement("div",{className:"human-3d-error",role:"status"},m)),r&&k.createElement("div",{className:"human-3d-controls"},k.createElement("button",{type:"button",onClick:()=>_(1),"aria-label":"Xoay mô hình sang trái",title:"Xoay sang trái"},k.createElement(G_,{size:14})),k.createElement("button",{type:"button",onClick:()=>_(-1),"aria-label":"Xoay mô hình sang phải",title:"Xoay sang phải"},k.createElement(V_,{size:14}))))}const ah=[{id:"chest",label:"Ngực",en:"CHEST",x:50,y:28,side:"front",icon:"◉",exercises:[{name:"Chống đẩy cơ bản",detail:"Ngực · Vai · Tay sau",level:"Cơ bản",sets:"3 hiệp × 10–15 lần",equipment:"Không cần dụng cụ",time:"8 phút"},{name:"Chống đẩy rộng tay",detail:"Ngực ngoài · Vai",level:"Cơ bản",sets:"3 hiệp × 8–12 lần",equipment:"Không cần dụng cụ",time:"7 phút"},{name:"Chống đẩy dốc lên",detail:"Ngực dưới · Tay sau",level:"Dễ",sets:"3 hiệp × 12 lần",equipment:"Ghế hoặc bục thấp",time:"6 phút"},{name:"Chống đẩy gối",detail:"Ngực · Vai · Tay sau",level:"Dễ",sets:"3 hiệp × 8–12 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút"},{name:"Ép ngực nằm với chai nước",detail:"Ngực · Tay sau",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Hai chai nước",time:"7 phút"},{name:"Chống đẩy dốc xuống",detail:"Ngực trên · Vai · Tay sau",level:"Trung bình",sets:"3 hiệp × 6–10 lần",equipment:"Ghế chắc chắn",time:"8 phút",description:"Đặt bàn chân lên bục thấp, hai tay dưới vai. Hạ ngực có kiểm soát rồi đẩy lên, giữ thân người thẳng."},{name:"Chống đẩy nhịp chậm",detail:"Ngực · Vai · Tay sau",level:"Trung bình",sets:"3 hiệp × 6–10 lần",equipment:"Không cần dụng cụ",time:"8 phút",description:"Hạ người trong khoảng ba giây, dừng ngắn rồi đẩy lên bình thường. Giữ bụng siết và lưng thẳng."},{name:"Chống đẩy giữ đáy",detail:"Ngực · Vai · Tay sau",level:"Trung bình",sets:"3 hiệp × 6–8 lần",equipment:"Không cần dụng cụ",time:"8 phút",description:"Hạ người đến vị trí thoải mái, giữ một đến hai giây rồi đẩy lên. Không để hông chùng xuống."},{name:"Chống đẩy tay so le",detail:"Ngực · Tay sau · Core",level:"Trung bình",sets:"3 hiệp × 8 lần mỗi bên",equipment:"Không cần dụng cụ",time:"8 phút",description:"Đặt một tay cao hơn tay kia một chút, thực hiện một lần chống đẩy rồi đổi vị trí tay. Giữ thân người ổn định."},{name:"Chống đẩy tì tường",detail:"Ngực · Vai · Tay sau",level:"Dễ",sets:"3 hiệp × 12–15 lần",equipment:"Bức tường trống",time:"5 phút",description:"Đặt hai tay lên tường ngang ngực, bước chân lùi ra sau. Gập khuỷu tay đưa ngực gần tường rồi đẩy về."},{name:"Chống đẩy tường rộng tay",detail:"Ngực ngoài · Vai",level:"Dễ",sets:"3 hiệp × 12 lần",equipment:"Bức tường trống",time:"5 phút",description:"Đặt tay rộng hơn vai trên tường, gập khuỷu tay để đưa ngực về phía tường rồi đẩy ra. Giữ thân người thẳng."},{name:"Ép ngực đẳng trường",detail:"Ngực · Vai trước",level:"Dễ",sets:"3 hiệp × 20–30 giây",equipment:"Không cần dụng cụ",time:"4 phút",description:"Ép hai lòng bàn tay vào nhau trước ngực, giữ lực đều và thở bình thường trong suốt thời gian giữ."},{name:"Fly ngực nằm với chai nước",detail:"Ngực · Vai trước",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Hai chai nước",time:"7 phút",description:"Nằm ngửa, đưa hai tay lên trên ngực với khuỷu hơi cong. Mở tay sang hai bên trong tầm thoải mái rồi khép lại."},{name:"Ép ngực đứng với khăn",detail:"Ngực · Vai",level:"Dễ",sets:"3 hiệp × 20 giây",equipment:"Khăn tập",time:"4 phút",description:"Giữ khăn trước ngực, kéo hai đầu khăn sang hai bên đồng thời siết ngực. Giữ vai thư giãn và thở đều."},{name:"Chống đẩy một tay tì tường",detail:"Ngực · Vai · Core",level:"Trung bình",sets:"3 hiệp × 6–8 lần mỗi bên",equipment:"Bức tường trống",time:"6 phút",description:"Đứng gần tường, đặt một tay lên tường và tay còn lại sau lưng. Gập rồi duỗi khuỷu tay có kiểm soát, đổi bên."},{name:"Chống đẩy tay hẹp",detail:"Ngực trong · Tay sau",level:"Trung bình",sets:"3 hiệp × 6–10 lần",equipment:"Không cần dụng cụ",time:"8 phút",description:"Đặt hai tay gần nhau dưới ngực nhưng không cần chụm thành hình kim cương. Hạ thân người rồi đẩy lên."},{name:"Chống đẩy gối rộng tay",detail:"Ngực ngoài · Vai",level:"Dễ",sets:"3 hiệp × 10–12 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Chống tay rộng hơn vai và đặt đầu gối trên sàn. Hạ ngực có kiểm soát, giữ lưng thẳng rồi đẩy lên."},{name:"Pullover nằm với chai nước",detail:"Ngực · Lưng trên",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Một chai nước nhẹ",time:"6 phút",description:"Nằm ngửa, giữ chai nước bằng hai tay phía trên ngực. Đưa tay ra sau đầu trong tầm thoải mái rồi kéo về."},{name:"Chống đẩy người nhện",detail:"Ngực · Vai · Core",level:"Trung bình",sets:"3 hiệp × 6–8 lần mỗi bên",equipment:"Không cần dụng cụ",time:"8 phút",description:"Khi hạ người trong tư thế chống đẩy, đưa một gối về phía khuỷu tay cùng bên. Đẩy lên, đưa chân về và đổi bên."},{name:"Chống đẩy dốc lên rộng tay",detail:"Ngực · Vai",level:"Dễ",sets:"3 hiệp × 10–12 lần",equipment:"Bàn hoặc bục chắc chắn",time:"6 phút",description:"Đặt tay rộng hơn vai trên mặt bục chắc chắn, lùi chân để thân người thẳng. Hạ ngực về bục rồi đẩy lên."}]},{id:"shoulders",label:"Vai",en:"SHOULDERS",x:38,y:18,side:"front",icon:"✳",exercises:[{name:"Pike push-up",detail:"Vai · Tay sau",level:"Trung bình",sets:"3 hiệp × 6–10 lần",equipment:"Không cần dụng cụ",time:"8 phút"},{name:"Nâng tay ngang",detail:"Vai giữa",level:"Cơ bản",sets:"3 hiệp × 12–15 lần",equipment:"Chai nước (tùy chọn)",time:"6 phút"},{name:"Chạm vai plank",detail:"Vai · Core",level:"Cơ bản",sets:"3 hiệp × 20 lần",equipment:"Không cần dụng cụ",time:"5 phút"},{name:"Nâng tay trước",detail:"Vai trước",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Chai nước (tùy chọn)",time:"6 phút"},{name:"Xoay ngoài vai nằm nghiêng",detail:"Vai sau · Cơ xoay vai",level:"Dễ",sets:"3 hiệp × 10–12 lần mỗi bên",equipment:"Chai nước nhẹ (tùy chọn)",time:"6 phút"},{name:"Xoay vòng vai nhỏ",detail:"Vai · Cơ quanh khớp vai",level:"Dễ",sets:"3 hiệp × 20 giây mỗi chiều",equipment:"Không cần dụng cụ",time:"4 phút",description:"Dang tay sang hai bên ở tầm thấp và vẽ vòng tròn nhỏ, chậm. Đổi chiều, dừng nếu thấy đau hoặc khó chịu."},{name:"Trượt tay trên tường",detail:"Vai · Lưng trên",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Bức tường trống",time:"5 phút",description:"Tựa lưng vào tường, đặt cẳng tay lên tường rồi trượt tay lên cao trong tầm thoải mái và hạ xuống."},{name:"Wall angel",detail:"Vai sau · Lưng trên",level:"Cơ bản",sets:"3 hiệp × 8–10 lần",equipment:"Bức tường trống",time:"5 phút",description:"Tựa lưng vào tường, đặt tay tạo hình chữ W. Trượt tay lên thành chữ Y rồi trở lại, không cố ép nếu vai căng."},{name:"Nâng tay chữ Y đứng",detail:"Vai · Lưng trên",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Không cần dụng cụ",time:"5 phút",description:"Đứng thẳng, nâng hai tay chếch lên tạo hình chữ Y, ngón cái hướng lên. Hạ tay chậm và tránh nhún vai."},{name:"Nâng tay chữ T nằm sấp",detail:"Vai sau · Lưng trên",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm sấp, dang hai tay sang ngang thành chữ T và nâng nhẹ khỏi sàn. Siết nhẹ bả vai rồi hạ xuống."},{name:"Nâng tay chữ W nằm sấp",detail:"Vai sau · Lưng trên",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm sấp, gập khuỷu tay tạo hình chữ W. Nâng nhẹ khuỷu tay và bàn tay, siết bả vai rồi hạ xuống."},{name:"Dang tay sau với chai nước",detail:"Vai sau · Lưng trên",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Hai chai nước nhẹ",time:"6 phút",description:"Gập hông nhẹ, giữ lưng trung lập và cầm chai nước. Dang tay sang hai bên rồi hạ xuống chậm."},{name:"Nâng tay chéo chữ X",detail:"Vai · Lưng trên",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Không cần dụng cụ",time:"5 phút",description:"Đứng thẳng, lần lượt nâng một tay chếch lên trên và tay kia chếch xuống dưới thành hình chữ X, rồi đổi bên."},{name:"Đẩy vai với chai nước",detail:"Vai trước · Vai giữa · Tay sau",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Hai chai nước nhẹ",time:"7 phút",description:"Đưa chai nước lên ngang vai, lòng bàn tay hướng về trước. Đẩy lên cao trong tầm thoải mái rồi hạ về."},{name:"Đẩy vai luân phiên",detail:"Vai · Core",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Hai chai nước nhẹ",time:"7 phút",description:"Giữ chai nước ngang vai, lần lượt đẩy từng tay lên cao. Siết bụng để hạn chế nghiêng người."},{name:"Giữ tư thế Pike",detail:"Vai · Tay sau · Core",level:"Trung bình",sets:"3 hiệp × 20–30 giây",equipment:"Không cần dụng cụ",time:"5 phút",description:"Chống tay và chân xuống sàn, nâng hông thành chữ V ngược. Giữ vai hoạt động và phân bố lực đều hai tay."},{name:"Plank lên xuống",detail:"Vai · Tay sau · Core",level:"Trung bình",sets:"3 hiệp × 8 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"7 phút",description:"Từ plank cẳng tay, lần lượt chống từng tay lên thành plank cao rồi hạ xuống. Giữ hông ít xoay nhất có thể."},{name:"Chống đẩy bả vai",detail:"Vai · Lưng trên · Core",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Không cần dụng cụ",time:"6 phút",description:"Vào tư thế plank cao, giữ khuỷu tay thẳng. Hạ ngực nhẹ giữa hai vai rồi đẩy bả vai ra xa nhau."},{name:"Kéo khăn qua đầu",detail:"Vai · Lưng trên",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Khăn tập",time:"5 phút",description:"Giữ khăn với hai tay rộng, nâng qua đầu rồi đưa ra sau trong tầm vai thoải mái. Giữ khuỷu tay mềm và không ép quá mức."},{name:"Giữ tay chữ T",detail:"Vai giữa · Vai sau",level:"Dễ",sets:"3 hiệp × 15–20 giây",equipment:"Không cần dụng cụ",time:"4 phút",description:"Dang tay ngang vai, lòng bàn tay hướng xuống và giữ tư thế. Thả lỏng cổ, thở đều, hạ tay nếu mỏi."}]},{id:"arms",label:"Tay",en:"ARMS",x:31,y:29,side:"front",icon:"↗",exercises:[{name:"Dip với ghế",detail:"Tay sau · Vai",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Ghế chắc chắn",time:"7 phút"},{name:"Curl tay với chai nước",detail:"Tay trước",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Chai nước",time:"6 phút"},{name:"Chống đẩy kim cương",detail:"Tay sau · Ngực",level:"Trung bình",sets:"3 hiệp × 6–10 lần",equipment:"Không cần dụng cụ",time:"8 phút"},{name:"Duỗi tay sau qua đầu",detail:"Tay sau",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Một chai nước",time:"6 phút"},{name:"Cuốn búa với chai nước",detail:"Tay trước · Cẳng tay",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Hai chai nước",time:"6 phút"},{name:"Đá tay sau với chai nước",detail:"Tay sau",level:"Cơ bản",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Một chai nước nhẹ",time:"6 phút",description:"Gập người nhẹ, giữ khuỷu tay sát thân. Duỗi cẳng tay ra sau rồi gập lại chậm, không vung vai."},{name:"Curl tay tập trung",detail:"Tay trước",level:"Cơ bản",sets:"3 hiệp × 10–12 lần mỗi bên",equipment:"Chai nước",time:"6 phút",description:"Ngồi vững, tựa khuỷu tay vào mặt trong đùi. Cuốn chai nước lên gần vai rồi hạ xuống có kiểm soát."},{name:"Curl tay ngược",detail:"Cẳng tay · Tay trước",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Hai chai nước nhẹ",time:"6 phút",description:"Cầm chai nước với lòng bàn tay hướng xuống. Gập khuỷu tay đưa chai lên rồi hạ chậm, giữ cổ tay thẳng."},{name:"Cuốn cổ tay",detail:"Cẳng tay",level:"Dễ",sets:"3 hiệp × 15 lần",equipment:"Chai nước nhẹ",time:"5 phút",description:"Ngồi, đặt cẳng tay lên đùi và để cổ tay vượt mép gối. Cuốn cổ tay lên rồi hạ xuống nhẹ nhàng."},{name:"Duỗi cổ tay ngược",detail:"Cẳng tay · Cổ tay",level:"Dễ",sets:"3 hiệp × 12 lần",equipment:"Chai nước nhẹ",time:"5 phút",description:"Đặt cẳng tay lên đùi, lòng bàn tay úp. Nâng mu bàn tay lên trong tầm thoải mái rồi hạ từ từ."},{name:"Giữ cuốn tay đẳng trường",detail:"Tay trước · Cẳng tay",level:"Dễ",sets:"3 hiệp × 20 giây mỗi bên",equipment:"Chai nước nhẹ",time:"5 phút",description:"Giữ chai nước khi khuỷu tay gập khoảng 90 độ. Giữ thân người yên và đổi tay sau mỗi lượt."},{name:"Duỗi tay sau nằm với chai nước",detail:"Tay sau",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Hai chai nước nhẹ",time:"6 phút",description:"Nằm ngửa, giữ chai nước phía trên vai. Gập khuỷu để hạ chai cạnh đầu rồi duỗi tay trở lại."},{name:"Cuốn tay kháng lực bằng khăn",detail:"Tay trước · Cẳng tay",level:"Dễ",sets:"3 hiệp × 15–20 giây",equipment:"Khăn tập",time:"5 phút",description:"Đứng lên giữa khăn và giữ hai đầu khăn. Kéo tay lên trong khi chân tạo lực cản nhẹ, giữ khuỷu sát thân."},{name:"Duỗi tay sau tì tường",detail:"Tay sau · Vai",level:"Dễ",sets:"3 hiệp × 10–12 lần",equipment:"Bức tường trống",time:"5 phút",description:"Đứng cách tường một bước, đặt hai tay lên tường ngang trán. Gập khuỷu đưa người về trước rồi đẩy ra."},{name:"Curl tay chéo thân",detail:"Tay trước · Cẳng tay",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Hai chai nước nhẹ",time:"6 phút",description:"Cầm chai nước, lòng bàn tay hướng vào trong. Cuốn tay chéo về phía vai đối diện rồi hạ chậm."},{name:"Curl Zottman với chai nước",detail:"Tay trước · Cẳng tay",level:"Trung bình",sets:"3 hiệp × 8–10 lần",equipment:"Hai chai nước nhẹ",time:"7 phút",description:"Cuốn chai lên với lòng bàn tay hướng lên, xoay cổ tay hướng xuống ở đỉnh rồi hạ chậm. Dùng tải nhẹ."},{name:"Duỗi một tay sau qua đầu",detail:"Tay sau",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Một chai nước nhẹ",time:"6 phút",description:"Cầm một chai nước trên đầu bằng một tay, gập khuỷu hạ chai sau đầu rồi duỗi tay lên. Giữ khuỷu ổn định."},{name:"Kẹp khăn trước ngực",detail:"Tay trước · Ngực",level:"Dễ",sets:"3 hiệp × 20 giây",equipment:"Khăn tập",time:"4 phút",description:"Giữ khăn trước ngực, kéo hai đầu khăn ra ngoài trong khi vẫn giữ khuỷu gập. Duy trì lực vừa phải và thở đều."},{name:"Chống đẩy tay hẹp vào tường",detail:"Tay sau · Ngực",level:"Dễ",sets:"3 hiệp × 12 lần",equipment:"Bức tường trống",time:"5 phút",description:"Đặt hai tay gần nhau trên tường ngang ngực. Gập khuỷu tay sát thân để đưa người về phía tường rồi đẩy ra."},{name:"Gập cổ tay với khăn",detail:"Cẳng tay · Cổ tay",level:"Dễ",sets:"3 hiệp × 12 lần",equipment:"Khăn tập",time:"5 phút",description:"Nắm khăn bằng hai tay và kéo nhẹ hai đầu ngược chiều nhau. Gập rồi duỗi cổ tay có kiểm soát, không giật mạnh."}]},{id:"core",label:"Bụng & Core",en:"CORE",x:50,y:35,side:"front",icon:"▦",exercises:[{name:"Plank cơ bản",detail:"Bụng · Core toàn thân",level:"Cơ bản",sets:"3 hiệp × 30–45 giây",equipment:"Không cần dụng cụ",time:"5 phút"},{name:"Gập bụng",detail:"Cơ bụng trên",level:"Cơ bản",sets:"3 hiệp × 15 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút"},{name:"Dead bug",detail:"Core sâu · Lưng dưới",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút"},{name:"Plank nghiêng",detail:"Cơ liên sườn · Core",level:"Trung bình",sets:"3 hiệp × 20–30 giây mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"6 phút"},{name:"Nâng gối co bụng",detail:"Bụng dưới · Core",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút"},{name:"Gập bụng đạp xe",detail:"Bụng · Cơ liên sườn",level:"Cơ bản",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"7 phút",description:"Nằm ngửa, đưa khuỷu tay về phía gối đối diện trong khi duỗi chân còn lại. Xoay từ thân người, không kéo cổ."},{name:"Gập bụng ngược",detail:"Bụng dưới · Core",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm ngửa, co gối và kéo gối về phía ngực bằng cơ bụng. Hạ chân chậm, tránh đung đưa."},{name:"Chạm mũi chân",detail:"Bụng trên · Core",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm ngửa, nâng chân hướng lên trên. Nâng vai và đưa tay về phía mũi chân, sau đó hạ vai từ từ."},{name:"Chạm gót nằm ngửa",detail:"Cơ liên sườn · Bụng",level:"Dễ",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm ngửa co gối, nâng nhẹ vai khỏi sàn. Nghiêng người lần lượt chạm tay vào gót chân hai bên."},{name:"Đá chân nhỏ",detail:"Bụng dưới · Core",level:"Cơ bản",sets:"3 hiệp × 20 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm ngửa, siết bụng và luân phiên nâng hạ hai chân trong tầm kiểm soát. Giữ lưng dưới áp nhẹ xuống sàn."},{name:"Đá chân cắt kéo",detail:"Bụng dưới · Đùi trước",level:"Cơ bản",sets:"3 hiệp × 20 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm ngửa, nâng chân khỏi sàn và luân phiên bắt chéo chân. Giữ chuyển động nhỏ, dừng nếu lưng dưới khó chịu."},{name:"Xoay thân ngồi",detail:"Cơ liên sườn · Core",level:"Cơ bản",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Không cần dụng cụ",time:"6 phút",description:"Ngồi co gối, ngả nhẹ thân người với lưng thẳng. Xoay vai sang hai bên có kiểm soát, không vặn mạnh vùng lưng."},{name:"Mountain climber",detail:"Core · Vai · Tim mạch",level:"Trung bình",sets:"3 hiệp × 20 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút",description:"Vào tư thế plank cao, lần lượt kéo gối về phía ngực. Giữ vai trên cổ tay và điều chỉnh tốc độ phù hợp."},{name:"Mountain climber chéo",detail:"Cơ liên sườn · Core · Vai",level:"Trung bình",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút",description:"Từ plank cao, đưa gối chéo về phía khuỷu tay đối diện rồi đổi bên. Giữ thân người ổn định."},{name:"Hollow hold",detail:"Bụng · Core sâu",level:"Trung bình",sets:"3 hiệp × 15–25 giây",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm ngửa, siết bụng và nâng nhẹ vai cùng chân khỏi sàn. Co gối để giảm độ khó, giữ lưng dưới áp sàn."},{name:"Co gối ngồi",detail:"Bụng dưới · Core",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Ngồi hơi ngả người, chống tay nhẹ phía sau. Co hai gối về ngực rồi duỗi ra mà không để chân chạm sàn."},{name:"Gập bụng nghiêng đứng",detail:"Cơ liên sườn · Core",level:"Dễ",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Không cần dụng cụ",time:"5 phút",description:"Đứng thẳng, đặt tay sau đầu. Nâng gối sang bên và hạ khuỷu tay cùng phía về gần nhau, rồi đổi bên."},{name:"Bear plank giữ tĩnh",detail:"Core · Vai · Đùi",level:"Cơ bản",sets:"3 hiệp × 20–30 giây",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Ở tư thế bốn điểm, nâng đầu gối khỏi sàn vài centimet. Giữ lưng phẳng, bụng siết và thở đều."},{name:"Plank kéo gối về khuỷu",detail:"Bụng · Cơ liên sườn · Vai",level:"Trung bình",sets:"3 hiệp × 8 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút",description:"Từ plank cao, đưa một gối về phía khuỷu cùng bên rồi trở lại. Giữ hông ổn định và đổi bên."},{name:"Plank chạm đầu gối",detail:"Core · Vai",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Giữ tư thế plank cao, lần lượt hạ một gối chạm nhẹ sàn rồi nâng lên. Siết bụng để giữ lưng trung lập."},{name:"Gập bụng chữ V co gối",detail:"Bụng · Core",level:"Trung bình",sets:"3 hiệp × 8–10 lần",equipment:"Thảm tập (tùy chọn)",time:"7 phút",description:"Ngồi ngả nhẹ, đồng thời nâng thân và kéo gối về phía ngực. Co gối để kiểm soát động tác và giữ thăng bằng."}]},{id:"legs",label:"Chân",en:"LEGS",x:43,y:61,side:"front",icon:"⌁",exercises:[{name:"Squat cơ bản",detail:"Đùi trước · Mông",level:"Cơ bản",sets:"3 hiệp × 12–15 lần",equipment:"Không cần dụng cụ",time:"8 phút"},{name:"Lunge tại chỗ",detail:"Đùi · Mông · Thăng bằng",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Không cần dụng cụ",time:"8 phút"},{name:"Glute bridge",detail:"Mông · Đùi sau",level:"Cơ bản",sets:"3 hiệp × 15 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút"},{name:"Ngồi dựa tường",detail:"Đùi trước · Mông",level:"Cơ bản",sets:"3 hiệp × 30–45 giây",equipment:"Bức tường trống",time:"6 phút"},{name:"Nhón gót đứng",detail:"Bắp chân",level:"Cơ bản",sets:"3 hiệp × 15 lần",equipment:"Không cần dụng cụ",time:"5 phút"},{name:"Sumo squat",detail:"Đùi trong · Mông",level:"Cơ bản",sets:"3 hiệp × 12–15 lần",equipment:"Không cần dụng cụ",time:"7 phút",description:"Đứng rộng hơn vai, mũi chân hướng chéo ra ngoài. Hạ hông giữa hai chân rồi đứng lên, giữ gối cùng hướng mũi chân."},{name:"Squat nhún ngắn",detail:"Đùi trước · Mông",level:"Trung bình",sets:"3 hiệp × 12 lần",equipment:"Không cần dụng cụ",time:"7 phút",description:"Hạ xuống tư thế squat vừa phải rồi nhún lên xuống trong biên độ nhỏ. Giữ gót chân trên sàn và lưng trung lập."},{name:"Lunge lùi",detail:"Đùi · Mông · Thăng bằng",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút",description:"Bước một chân ra sau, hạ người trong tầm thoải mái rồi đẩy chân trước để đứng lên. Đổi bên và giữ thân người thẳng."},{name:"Lunge ngang",detail:"Đùi trong · Mông",level:"Cơ bản",sets:"3 hiệp × 8–10 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút",description:"Bước rộng sang một bên, đẩy hông ra sau và gập gối chân bước. Chân còn lại duỗi thoải mái, rồi đẩy về giữa."},{name:"Split squat tại chỗ",detail:"Đùi trước · Mông",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút",description:"Đứng hai chân trước sau, hạ hông thẳng xuống trong tầm kiểm soát rồi đứng lên. Giữ bàn chân trước ổn định."},{name:"Bước lên bục thấp",detail:"Đùi · Mông · Bắp chân",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Bục thấp chắc chắn",time:"7 phút",description:"Bước một chân lên bục thấp chắc chắn, đẩy người đứng lên rồi bước xuống chậm. Đổi chân dẫn và giữ bục không trượt."},{name:"Glute bridge một chân",detail:"Mông · Đùi sau · Core",level:"Trung bình",sets:"3 hiệp × 8–10 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"7 phút",description:"Nằm ngửa co một gối, chân kia nâng nhẹ. Siết mông nâng hông, giữ hông cân bằng rồi hạ xuống."},{name:"Đá chân sau",detail:"Mông · Đùi sau",level:"Dễ",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Ở tư thế bốn điểm, siết mông đưa một chân ra sau và lên nhẹ, giữ gối cong. Hạ xuống có kiểm soát rồi đổi bên."},{name:"Mở gối ngang",detail:"Mông bên · Hông",level:"Dễ",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Ở tư thế bốn điểm, giữ gối gập và mở một chân sang bên trong tầm thoải mái. Giữ hông ổn định rồi đổi bên."},{name:"Nâng chân nằm nghiêng",detail:"Mông bên · Đùi ngoài",level:"Dễ",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm nghiêng, duỗi chân trên và nâng lên vừa phải rồi hạ chậm. Giữ mũi chân hướng về trước, đổi bên."},{name:"Nhón gót một chân",detail:"Bắp chân · Cổ chân",level:"Cơ bản",sets:"3 hiệp × 10–12 lần mỗi bên",equipment:"Ghế hoặc tường để vịn",time:"5 phút",description:"Đứng một chân, vịn nhẹ để giữ thăng bằng. Nâng gót lên rồi hạ xuống chậm, đổi chân sau mỗi hiệp."},{name:"Đi bộ gót chân nâng",detail:"Bắp chân · Cổ chân",level:"Dễ",sets:"3 hiệp × 20 bước",equipment:"Không cần dụng cụ",time:"5 phút",description:"Đi những bước ngắn với gót chân nâng khỏi sàn, giữ người thẳng và bước trong không gian an toàn."},{name:"Cuộn gân kheo bằng bước chân",detail:"Đùi sau · Mông",level:"Trung bình",sets:"3 hiệp × 6–8 lần",equipment:"Thảm tập (tùy chọn)",time:"7 phút",description:"Nằm ngửa co gối, nâng hông nhẹ. Từ từ bước từng gót chân ra xa rồi bước về, dừng nếu mất kiểm soát."},{name:"Hip hinge một chân",detail:"Đùi sau · Mông · Thăng bằng",level:"Trung bình",sets:"3 hiệp × 8 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút",description:"Đứng một chân, hơi gập gối và đẩy hông ra sau khi thân nghiêng về trước. Trở lại bằng cách siết mông, đổi bên."},{name:"Clamshell mở gối",detail:"Mông bên · Hông",level:"Dễ",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm nghiêng, co gối và giữ hai bàn chân chạm nhau. Mở gối trên lên rồi hạ chậm, không xoay hông ra sau."},{name:"Squat giữ tĩnh",detail:"Đùi trước · Mông · Core",level:"Cơ bản",sets:"3 hiệp × 20–30 giây",equipment:"Không cần dụng cụ",time:"5 phút",description:"Hạ vào tư thế squat thoải mái và giữ, đầu gối hướng cùng mũi chân. Đứng lên nếu tư thế gây đau hoặc mất ổn định."}]},{id:"back",label:"Lưng",en:"BACK",x:50,y:34,side:"back",icon:"↔",exercises:[{name:"Superman hold",detail:"Lưng dưới · Mông",level:"Cơ bản",sets:"3 hiệp × 20–30 giây",equipment:"Thảm tập (tùy chọn)",time:"6 phút"},{name:"Bird dog",detail:"Lưng · Core · Thăng bằng",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút"},{name:"Reverse snow angel",detail:"Lưng trên · Vai sau",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Không cần dụng cụ",time:"6 phút"},{name:"Gập hông không tạ",detail:"Lưng dưới · Đùi sau · Mông",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Không cần dụng cụ",time:"6 phút"},{name:"Nâng tay chữ Y-T-W",detail:"Lưng trên · Vai sau",level:"Cơ bản",sets:"3 hiệp × 8 vòng",equipment:"Thảm tập (tùy chọn)",time:"7 phút"},{name:"Prone cobra",detail:"Lưng trên · Vai sau",level:"Dễ",sets:"3 hiệp × 15–20 giây",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm sấp, tay dọc thân và lòng bàn tay hướng xuống. Nâng nhẹ ngực, xoay vai mở ra và siết bả vai."},{name:"Bơi trên sàn",detail:"Lưng trên · Lưng dưới",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm sấp, nâng nhẹ tay và chân đối diện rồi đổi bên như động tác bơi. Giữ cổ trung lập và chuyển động nhỏ."},{name:"Nâng tay chữ W",detail:"Lưng trên · Vai sau",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm sấp, gập khuỷu tạo chữ W và nâng nhẹ tay khỏi sàn. Siết bả vai rồi hạ xuống chậm."},{name:"Nâng tay chữ Y",detail:"Lưng trên · Vai sau",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm sấp với tay chếch qua đầu tạo chữ Y. Nâng tay nhẹ khỏi sàn, giữ cổ thư giãn rồi hạ xuống."},{name:"Nâng tay chữ T",detail:"Lưng trên · Vai sau",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm sấp, dang tay sang ngang thành chữ T. Nâng nhẹ tay và siết bả vai, tránh nhún vai về phía tai."},{name:"Superman kéo khuỷu",detail:"Lưng trên · Lưng dưới",level:"Cơ bản",sets:"3 hiệp × 10 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm sấp, nâng nhẹ ngực và tay. Kéo khuỷu về phía hông như động tác chèo rồi duỗi tay ra trước."},{name:"Kéo khăn ngồi",detail:"Lưng giữa · Tay trước",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Khăn tập",time:"6 phút",description:"Ngồi duỗi chân, vòng khăn quanh bàn chân và giữ hai đầu. Kéo khuỷu về sau trong khi khăn tạo lực cản nhẹ."},{name:"Kéo ba lô cúi người",detail:"Lưng giữa · Tay trước",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Ba lô nhẹ",time:"7 phút",description:"Gập hông với lưng trung lập, cầm ba lô nhẹ và kéo về phía bụng. Hạ xuống chậm, không giật người."},{name:"Kéo ba lô một tay",detail:"Lưng giữa · Tay trước",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Ba lô nhẹ · Ghế chắc chắn",time:"7 phút",description:"Một tay chống lên ghế chắc chắn, tay kia kéo ba lô nhẹ về phía hông. Giữ lưng ổn định rồi đổi bên."},{name:"Kéo khăn đẳng trường",detail:"Lưng giữa · Vai sau",level:"Dễ",sets:"3 hiệp × 20 giây",equipment:"Khăn tập",time:"5 phút",description:"Giữ khăn trước ngực, kéo hai đầu ra ngoài và đồng thời đưa khuỷu tay ra sau. Siết bả vai, giữ nhịp thở đều."},{name:"Kéo khuỷu nằm sấp",detail:"Lưng trên · Vai sau",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm sấp, đặt tay cạnh đầu. Kéo khuỷu về phía hông và siết bả vai, sau đó duỗi tay về trước."},{name:"Mèo-bò",detail:"Lưng · Core · Độ linh hoạt",level:"Dễ",sets:"3 hiệp × 8–10 lần",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Ở tư thế bốn điểm, luân phiên cong lưng lên và hạ bụng nhẹ xuống. Di chuyển chậm theo nhịp thở, không ép biên độ."},{name:"Ép bả vai đứng",detail:"Lưng giữa · Vai sau",level:"Dễ",sets:"3 hiệp × 12 lần",equipment:"Không cần dụng cụ",time:"5 phút",description:"Đứng thẳng, kéo hai bả vai nhẹ về phía nhau và giữ thoáng chốc rồi thả lỏng. Không ưỡn lưng quá mức."},{name:"Trượt tường cho lưng trên",detail:"Lưng trên · Vai",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Bức tường trống",time:"5 phút",description:"Tựa lưng vào tường, giữ tay áp tường trong khả năng. Trượt tay lên xuống chậm, không cố nếu vai bị đau."},{name:"Kéo chai nước cúi người",detail:"Lưng giữa · Tay trước",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Hai chai nước",time:"6 phút",description:"Gập hông nhẹ, giữ lưng thẳng và cầm chai nước. Kéo khuỷu tay về phía sau rồi hạ chai xuống có kiểm soát."},{name:"Tư thế em bé thư giãn lưng",detail:"Lưng · Hông · Độ linh hoạt",level:"Dễ",sets:"3 hiệp × 20–30 giây",equipment:"Thảm tập (tùy chọn)",time:"4 phút",description:"Quỳ gối, từ từ đưa hông về gót chân và vươn tay về trước trong tầm thoải mái. Thở chậm, không ép nếu đau gối."}]}],R1=[{label:"Tổng quan",icon:z_},{label:"Chọn bài tập",icon:Oa},{label:"Lịch sử tập",icon:O_},{label:"Trang phục",icon:jm}],b1={"Chống đẩy cơ bản":"Hạ thân người bằng cách gập khuỷu tay, sau đó đẩy lên trở lại. Giữ cơ thể thành một đường thẳng và siết bụng trong suốt động tác.","Chống đẩy rộng tay":"Thực hiện chống đẩy với hai tay đặt rộng hơn vai. Hạ ngực có kiểm soát và tránh để khuỷu tay mở quá rộng.","Chống đẩy dốc lên":"Đặt hai tay lên ghế hoặc bục chắc chắn, giữ thân người thẳng rồi hạ ngực về phía điểm tựa trước khi đẩy lên.","Chống đẩy gối":"Chống hai tay và đầu gối xuống sàn, giữ lưng thẳng rồi hạ ngực về phía sàn và đẩy người lên. Siết bụng để tránh võng lưng.","Ép ngực nằm với chai nước":"Nằm ngửa, giữ chai nước trên ngực với khuỷu tay gập nhẹ. Đẩy hai tay lên rồi hạ chậm về hai bên ngực.","Pike push-up":"Bắt đầu ở tư thế chữ V ngược, gập khuỷu tay để đưa đầu về gần sàn rồi đẩy người trở lại. Giữ hông cao và chuyển động có kiểm soát.","Nâng tay ngang":"Đứng thẳng, nâng hai tay sang ngang đến ngang vai rồi từ từ hạ xuống. Có thể dùng chai nước nhẹ và tránh nhún vai.","Chạm vai plank":"Ở tư thế plank cao, lần lượt chạm tay vào vai đối diện. Siết bụng và hạn chế xoay hông khi đổi bên.","Nâng tay trước":"Đứng thẳng, nâng hai tay ra trước đến ngang vai rồi hạ xuống chậm. Dùng chai nước nhẹ nếu phù hợp và không ngả người.","Xoay ngoài vai nằm nghiêng":"Nằm nghiêng, giữ khuỷu tay sát thân và gập 90 độ. Xoay cẳng tay lên nhẹ nhàng rồi hạ xuống, dùng tải rất nhẹ hoặc không tải.","Dip với ghế":"Chống tay lên ghế chắc chắn phía sau, gập khuỷu tay để hạ người rồi đẩy lên. Giữ vai ổn định và không hạ quá sâu.","Curl tay với chai nước":"Giữ khuỷu tay sát thân, cuốn chai nước về phía vai rồi hạ xuống chậm rãi mà không đung đưa người.","Chống đẩy kim cương":"Đặt hai tay gần nhau dưới ngực, tạo hình kim cương bằng ngón cái và ngón trỏ. Hạ người có kiểm soát rồi đẩy lên.","Duỗi tay sau qua đầu":"Cầm một chai nước bằng hai tay phía trên đầu, gập khuỷu tay để hạ chai ra sau rồi duỗi tay trở lại. Giữ khuỷu tay hướng về trước.","Cuốn búa với chai nước":"Đứng thẳng, giữ chai nước với lòng bàn tay hướng vào nhau. Gập khuỷu tay đưa chai lên rồi hạ xuống từ từ.","Plank cơ bản":"Chống cẳng tay và mũi chân, giữ thân người thẳng, siết bụng và mông. Dừng lại nếu lưng dưới bị võng hoặc đau.","Gập bụng":"Nằm ngửa, gập gối và nâng nhẹ vai khỏi sàn bằng cơ bụng. Không kéo cổ và hạ người xuống từ từ.","Dead bug":"Nằm ngửa, giữ lưng dưới áp nhẹ xuống sàn rồi duỗi tay và chân đối diện. Trở về tư thế ban đầu và đổi bên.","Plank nghiêng":"Chống một cẳng tay, xếp chân và nâng hông để thân người tạo thành đường thẳng. Giữ vai ổn định, sau đó đổi bên.","Nâng gối co bụng":"Nằm ngửa, gập gối và nâng chân về phía thân người bằng cách siết bụng. Hạ chân chậm, giữ lưng dưới áp nhẹ xuống sàn.","Squat cơ bản":"Đứng rộng bằng vai, đẩy hông ra sau và gập gối để hạ người. Giữ ngực mở, đầu gối hướng cùng chiều mũi chân rồi đứng lên.","Lunge tại chỗ":"Bước một chân lên trước, hạ hông đến khi hai gối gập thoải mái rồi đẩy về vị trí ban đầu. Giữ thân người vững và đổi bên.","Glute bridge":"Nằm ngửa co gối, siết mông để nâng hông đến khi thân người thẳng từ vai đến gối, sau đó hạ xuống có kiểm soát.","Ngồi dựa tường":"Tựa lưng vào tường, bước chân ra trước rồi trượt xuống đến tư thế ngồi thoải mái. Giữ đầu gối trên cổ chân và lưng áp tường.","Nhón gót đứng":"Đứng thẳng, bám nhẹ vào điểm tựa nếu cần. Nâng gót lên cao, giữ thoáng chốc rồi hạ xuống có kiểm soát.","Superman hold":"Nằm sấp, siết cơ lưng và mông để nâng nhẹ tay cùng chân khỏi sàn. Giữ cổ trung lập, không cố ưỡn quá mức.","Bird dog":"Ở tư thế bốn điểm, duỗi tay và chân đối diện trong khi giữ lưng và hông ổn định. Trở về chậm rồi đổi bên.","Reverse snow angel":"Nằm sấp, nâng nhẹ tay khỏi sàn và quét tay từ cạnh hông lên qua đầu rồi trở lại. Giữ vai thư giãn và chuyển động chậm.","Gập hông không tạ":"Đứng chân rộng bằng hông, đẩy hông ra sau và hơi gập gối trong khi giữ lưng trung lập. Siết mông để đứng thẳng trở lại.","Nâng tay chữ Y-T-W":"Nằm sấp, lần lượt đưa tay thành hình chữ Y, T và W, nâng nhẹ khỏi sàn. Giữ cổ thư giãn và siết nhẹ vùng lưng trên."},oh=[{id:"tee-shorts",label:"Áo thun trắng · Quần đùi trắng"},{id:"tank-shorts",label:"Áo ba lỗ · Quần đùi"},{id:"sport-joggers",label:"Áo thể thao · Quần dài"}];function P1(){const[s,e]=It.useState("chest"),[t,r]=It.useState(()=>{const C=localStorage.getItem("fitbody-outfit-style-v2");return oh.some(x=>x.id===C)?C:oh[0].id}),[o,c]=It.useState(""),[u,d]=It.useState(()=>JSON.parse(localStorage.getItem("fitbody-workout")||"[]")),[m,p]=It.useState(""),[_,S]=It.useState(null),[g,M]=It.useState(!1),[w,N]=It.useState("Chọn bài tập"),[y,v]=It.useState("Tất cả"),P=ah.find(C=>C.id===s)||ah[0],F=It.useMemo(()=>P.exercises.filter(C=>{const x=`${C.name} ${C.detail} ${C.equipment}`.toLowerCase().includes(o.toLowerCase()),b=y==="Tất cả"||C.level===y;return x&&b}),[P,o,y]);It.useEffect(()=>{localStorage.setItem("fitbody-workout",JSON.stringify(u))},[u]),It.useEffect(()=>{localStorage.setItem("fitbody-outfit-style-v2",t)},[t]),It.useEffect(()=>{if(!m)return;const C=setTimeout(()=>p(""),2400);return()=>clearTimeout(C)},[m]),It.useEffect(()=>{if(!_&&!g)return;function C(x){x.key==="Escape"&&(S(null),g&&(M(!1),N("Chọn bài tập")))}return document.addEventListener("keydown",C),()=>document.removeEventListener("keydown",C)},[_,g]);function R(){M(!1),N("Chọn bài tập")}function I(C){const x=u.some(b=>b.name===C.name);d(x?u.filter(b=>b.name!==C.name):[...u,{...C,group:P.label}]),p(x?"Đã xóa khỏi danh sách tập":"Đã thêm vào danh sách tập")}return k.createElement("div",{className:"app-shell"},k.createElement("aside",{className:"sidebar"},k.createElement("div",{className:"brand"},k.createElement("div",{className:"brand-mark"},k.createElement(Oa,{size:21,strokeWidth:2.8})),k.createElement("span",null,"FITBODY"),k.createElement("button",{className:"collapse-btn","aria-label":"Thu gọn menu"},k.createElement(U_,{size:16}))),k.createElement("div",{className:"side-caption"},"KHÔNG GIAN TẬP LUYỆN"),k.createElement("nav",{className:"main-nav"},R1.map(({label:C,icon:x})=>k.createElement("button",{key:C,onClick:()=>{N(C),C==="Trang phục"?M(!0):C!=="Chọn bài tập"&&p(C==="Tổng quan"?"Bảng tổng quan sẽ sớm có mặt":`Bạn có ${u.length} bài tập đã lưu`)},className:`nav-item ${w===C?"selected":""}`},k.createElement(x,{size:18}),k.createElement("span",null,C),C==="Chọn bài tập"&&k.createElement(Cu,{className:"nav-arrow",size:17})))),k.createElement("div",{className:"sidebar-spacer"}),k.createElement("div",{className:"weekly-card"},k.createElement("div",{className:"weekly-top"},k.createElement("span",null,"Tuần này"),k.createElement("span",{className:"week-dots"},k.createElement("i",null),k.createElement("i",null),k.createElement("i",null),k.createElement("i",null),k.createElement("i",null),k.createElement("i",null),k.createElement("i",null))),k.createElement("div",{className:"weekly-number"},u.length,k.createElement("span",null," bài tập đã lưu")),k.createElement("div",{className:"weekly-track"},k.createElement("span",{style:{width:`${Math.min(u.length*12,100)}%`}})),k.createElement("div",{className:"weekly-note"},k.createElement(Kp,{size:13})," Bắt đầu xây dựng thói quen!")),k.createElement("button",{className:"profile"},k.createElement("div",{className:"avatar"},"B"),k.createElement("div",null,k.createElement("strong",null,"Buổi tập của bạn"),k.createElement("small",null,"Chế độ cá nhân")),k.createElement(k_,{size:16})),k.createElement("button",{className:"settings-link"},k.createElement(W_,{size:16})," Cài đặt")),k.createElement("main",{className:"main-area"},k.createElement("header",{className:"topbar"},k.createElement("div",{className:"breadcrumbs"},"Tập luyện ",k.createElement(Cu,{size:14})," ",k.createElement("span",null,"Chọn bài tập")),k.createElement("div",{className:"top-actions"},k.createElement("div",{className:"today-pill"},k.createElement("span",{className:"live-dot"})," HÔM NAY ",k.createElement("strong",null,new Intl.DateTimeFormat("vi-VN",{day:"2-digit",month:"2-digit"}).format(new Date))),k.createElement("button",{className:"icon-button","aria-label":"Thông báo"},k.createElement(F_,{size:18}),k.createElement("i",null)),k.createElement("div",{className:"top-avatar"},"B"))),k.createElement("div",{className:"page-content"},k.createElement("section",{className:"welcome-row"},k.createElement("div",null,k.createElement("div",{className:"eyebrow"},k.createElement(X_,{size:14})," KHỞI ĐẦU BUỔI TẬP"),k.createElement("h1",null,"Chọn nhóm cơ ",k.createElement("span",null,"hôm nay")),k.createElement("p",null,"Chạm vào vùng cơ thể để khám phá các bài tập phù hợp với bạn.")),k.createElement("div",{className:"streak-badge"},k.createElement("div",{className:"streak-icon"},k.createElement(Kp,{size:20,fill:"currentColor"})),k.createElement("div",null,k.createElement("strong",null,"Ngày mới, năng lượng mới"),k.createElement("small",null,"Mỗi lần tập là một bước tiến.")))),k.createElement("section",{className:"workout-layout"},k.createElement("div",{className:"anatomy-panel panel"},k.createElement("div",{className:"panel-heading"},k.createElement("div",null,k.createElement("div",{className:"section-kicker"},"BẢN ĐỒ CƠ THỂ 3D"),k.createElement("h2",null,"Chọn vùng muốn tập")),k.createElement("div",{className:"model-drag-hint"},k.createElement(H_,{size:14})," Kéo để xoay")),k.createElement("div",{className:"anatomy-content"},k.createElement("div",{className:"figure-wrap"},k.createElement(Zm,{selected:s,onSelect:e,outfit:t}),k.createElement("div",{className:"figure-hint"},k.createElement("span",{className:"hint-dot"})," Kéo mô hình để xem mọi góc")),k.createElement("div",{className:"muscle-list"},ah.map(C=>k.createElement("button",{key:C.id,className:`muscle-item ${s===C.id?"active":""}`,onClick:()=>e(C.id)},k.createElement("span",{className:"muscle-icon"},C.icon),k.createElement("span",{className:"muscle-copy"},k.createElement("strong",null,C.label),k.createElement("small",null,C.en)),k.createElement(Cu,{size:16}))))),k.createElement("div",{className:"anatomy-footer"},k.createElement("div",{className:"info-icon"},k.createElement(I_,{size:17})),k.createElement("span",null,"Chọn một nhóm cơ để xem bài tập gợi ý dành cho bạn."))),k.createElement("section",{className:"suggestions-panel panel"},k.createElement("div",{className:"suggestion-head"},k.createElement("div",null,k.createElement("div",{className:"section-kicker"},"GỢI Ý CHO BẠN"),k.createElement("h2",null,P.label,k.createElement("span",{className:"exercise-count"},F.length," bài"))),k.createElement("div",{className:"target-icon"},k.createElement(q_,{size:19}))),k.createElement("p",{className:"suggestion-subtitle"},"Bài tập tại nhà · Không cần phòng gym"),k.createElement("div",{className:"suggestion-controls"},k.createElement("label",{className:"search-box"},k.createElement($p,{size:16}),k.createElement("input",{value:o,onChange:C=>c(C.target.value),placeholder:"Tìm bài tập..."}),k.createElement("kbd",null,"⌘ K")),k.createElement("select",{value:y,onChange:C=>v(C.target.value),"aria-label":"Lọc theo độ khó"},k.createElement("option",null,"Tất cả"),k.createElement("option",null,"Cơ bản"),k.createElement("option",null,"Dễ"),k.createElement("option",null,"Trung bình"))),k.createElement("div",{className:"exercise-list"},F.length?F.map((C,x)=>{const b=u.some(W=>W.name===C.name);return k.createElement("article",{className:"exercise-card",key:C.name},k.createElement("div",{className:"exercise-index"},"0",x+1),k.createElement("button",{className:"exercise-details-button",onClick:()=>S({...C,group:P.label}),"aria-label":`Xem chi tiết bài ${C.name}`},k.createElement("div",{className:"exercise-body"},k.createElement("div",{className:"exercise-title-row"},k.createElement("h3",null,C.name),k.createElement("span",{className:`level level-${C.level==="Trung bình"?"mid":"easy"}`},C.level)),k.createElement("p",null,C.detail),k.createElement("div",{className:"exercise-meta"},k.createElement("span",null,k.createElement(Oa,{size:13}),C.sets),k.createElement("span",null,k.createElement(Yp,{size:13}),C.time)),k.createElement("div",{className:"equipment-label"},C.equipment))),k.createElement("button",{className:`add-exercise ${b?"added":""}`,onClick:()=>I(C),"aria-label":b?"Xóa khỏi danh sách tập":"Thêm vào danh sách tập"},b?k.createElement(rl,{size:17}):k.createElement(Ru,{size:18})))}):k.createElement("div",{className:"empty-state"},k.createElement($p,{size:23}),k.createElement("strong",null,"Chưa tìm thấy bài tập"),k.createElement("span",null,"Thử từ khóa khác hoặc đổi bộ lọc nhé."))),k.createElement("button",{className:"see-all",onClick:()=>p(`Đang hiển thị gợi ý cho nhóm cơ ${P.label}`)},"Khám phá nhóm cơ ",P.label,k.createElement(qp,{size:16})))),k.createElement("section",{className:"bottom-row"},k.createElement("div",{className:"saved-panel panel"},k.createElement("div",{className:"saved-title"},k.createElement("div",{className:"saved-icon"},k.createElement(Oa,{size:16})),k.createElement("div",null,k.createElement("h3",null,"Danh sách tập của bạn"),k.createElement("p",null,"Các bài tập bạn đã chọn cho buổi tập")),k.createElement("span",{className:"saved-count"},u.length)),u.length?k.createElement("div",{className:"saved-chips"},u.slice(0,4).map(C=>k.createElement("span",{key:C.name},C.name,k.createElement("button",{onClick:()=>I(C),"aria-label":`Xóa ${C.name}`},k.createElement(bu,{size:12})))),u.length>4&&k.createElement("span",{className:"more-chip"},"+",u.length-4," bài khác")):k.createElement("div",{className:"saved-empty"},"Nhấn ",k.createElement("span",{className:"plus-inline"},k.createElement(Ru,{size:12}))," ở bài tập gợi ý để thêm vào danh sách.")),k.createElement("div",{className:"session-card"},k.createElement("div",{className:"session-symbol"},k.createElement(Y_,{size:19})),k.createElement("div",{className:"session-copy"},k.createElement("strong",null,"Sẵn sàng bắt đầu?"),k.createElement("span",null,u.length?`${u.length} bài tập đã được chọn`:"Chọn bài tập để lên kế hoạch buổi tập")),k.createElement("button",{onClick:()=>p(u.length?"Bộ đếm giờ buổi tập sẽ sớm có mặt!":"Hãy thêm ít nhất một bài tập trước nhé")},"Tạo buổi tập ",k.createElement(qp,{size:15})))),k.createElement("footer",{className:"page-footer"},k.createElement("span",null,"FITBODY ",k.createElement("span",{className:"footer-separator"},"·")," Tập luyện theo cách của bạn"),k.createElement("span",null,k.createElement("span",{className:"footer-dot"})," Lưu tự động trên thiết bị")))),g&&k.createElement("div",{className:"exercise-modal-backdrop",onMouseDown:C=>{C.target===C.currentTarget&&R()}},k.createElement("section",{className:"exercise-modal outfit-modal",role:"dialog","aria-modal":"true","aria-labelledby":"outfit-modal-title"},k.createElement("button",{className:"exercise-modal-close",onClick:R,"aria-label":"Đóng tủ trang phục"},k.createElement(bu,{size:19})),k.createElement("div",{className:"section-kicker"},"TÙY CHỈNH NHÂN VẬT"),k.createElement("h2",{id:"outfit-modal-title"},"Tủ trang phục"),k.createElement("p",{className:"outfit-modal-description"},"Chọn trang phục cho chàng trai FITBODY. Bộ đồ của bạn sẽ được lưu tự động."),k.createElement("div",{className:"wardrobe-layout"},k.createElement("div",{className:"wardrobe-preview"},k.createElement("div",{className:"figure-label"},"XEM TRƯỚC"),k.createElement(Zm,{selected:s,onSelect:e,outfit:t,selectable:!1})),k.createElement("div",{className:"wardrobe-options"},oh.map(C=>k.createElement("button",{key:C.id,className:`outfit-option ${t===C.id?"active":""}`,onClick:()=>r(C.id),"aria-pressed":t===C.id},k.createElement("span",{className:"outfit-option-icon"},k.createElement(jm,{size:17})),k.createElement("span",{className:"outfit-option-copy"},k.createElement("strong",null,C.label),k.createElement("small",null,t===C.id?"Đang mặc":"Chọn trang phục")),t===C.id&&k.createElement(rl,{size:16}))))),k.createElement("button",{className:"modal-save-button",onClick:R},"Hoàn tất"))),_&&k.createElement("div",{className:"exercise-modal-backdrop",onMouseDown:C=>{C.target===C.currentTarget&&S(null)}},k.createElement("section",{className:"exercise-modal",role:"dialog","aria-modal":"true","aria-labelledby":"exercise-modal-title"},k.createElement("button",{className:"exercise-modal-close",onClick:()=>S(null),"aria-label":"Đóng chi tiết bài tập"},k.createElement(bu,{size:19})),k.createElement("div",{className:"section-kicker"},"CHI TIẾT BÀI TẬP · ",_.group.toUpperCase()),k.createElement("h2",{id:"exercise-modal-title"},_.name),k.createElement("div",{className:"exercise-modal-meta"},k.createElement("span",null,k.createElement(Oa,{size:14}),_.sets),k.createElement("span",null,k.createElement(Yp,{size:14}),_.time),k.createElement("span",null,_.level)),k.createElement("div",{className:"exercise-modal-section"},k.createElement("h3",null,"Mô tả bài tập"),k.createElement("p",null,_.description||b1[_.name])),k.createElement("div",{className:"exercise-modal-section"},k.createElement("h3",null,"Nhóm cơ tác động"),k.createElement("div",{className:"muscle-tags"},_.detail.split(" · ").map(C=>k.createElement("span",{key:C},C)))),k.createElement("div",{className:"exercise-modal-section"},k.createElement("h3",null,"Dụng cụ"),k.createElement("p",null,_.equipment)),k.createElement("div",{className:"exercise-modal-section video-guides"},k.createElement("h3",null,k.createElement(K_,{size:17})," Video hướng dẫn trên YouTube"),k.createElement("div",{className:"video-guide-links"},[{label:"Hướng dẫn tiếng Việt",query:`${_.name} hướng dẫn tập đúng kỹ thuật`},{label:"Video hướng dẫn kỹ thuật",query:`${_.name} exercise tutorial proper form`}].map(({label:C,query:x})=>k.createElement("a",{key:C,href:`https://www.youtube.com/results?search_query=${encodeURIComponent(x)}`,target:"_blank",rel:"noreferrer"},k.createElement("span",{className:"video-play"},"▶"),k.createElement("span",null,C,k.createElement("small",null,"Mở kết quả video trên YouTube")),k.createElement(B_,{size:15}))))),k.createElement("button",{className:"modal-save-button",onClick:()=>I(_)},u.some(C=>C.name===_.name)?k.createElement(rl,{size:16}):k.createElement(Ru,{size:16}),u.some(C=>C.name===_.name)?"Đã thêm vào danh sách tập":"Thêm vào danh sách tập"))),m&&k.createElement("div",{className:"toast"},k.createElement(rl,{size:16}),m))}P_.createRoot(document.getElementById("root")).render(k.createElement(k.StrictMode,null,k.createElement(P1,null)));
