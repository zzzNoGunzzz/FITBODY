(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const u of c.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(o){if(o.ep)return;o.ep=!0;const c=t(o);fetch(o.href,c)}})();function qv(a){return a&&a.__esModule&&Object.prototype.hasOwnProperty.call(a,"default")?a.default:a}var Uu={exports:{}},yt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jp;function Yv(){if(jp)return yt;jp=1;var a=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),c=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),S=Symbol.iterator;function v(I){return I===null||typeof I!="object"?null:(I=S&&I[S]||I["@@iterator"],typeof I=="function"?I:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,P={};function x(I,ne,Ce){this.props=I,this.context=ne,this.refs=P,this.updater=Ce||M}x.prototype.isReactComponent={},x.prototype.setState=function(I,ne){if(typeof I!="object"&&typeof I!="function"&&I!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,I,ne,"setState")},x.prototype.forceUpdate=function(I){this.updater.enqueueForceUpdate(this,I,"forceUpdate")};function y(){}y.prototype=x.prototype;function N(I,ne,Ce){this.props=I,this.context=ne,this.refs=P,this.updater=Ce||M}var k=N.prototype=new y;k.constructor=N,T(k,x.prototype),k.isPureReactComponent=!0;var C=Array.isArray,U=Object.prototype.hasOwnProperty,D={current:null},E={key:!0,ref:!0,__self:!0,__source:!0};function R(I,ne,Ce){var re,ve={},Se=null,Fe=null;if(ne!=null)for(re in ne.ref!==void 0&&(Fe=ne.ref),ne.key!==void 0&&(Se=""+ne.key),ne)U.call(ne,re)&&!E.hasOwnProperty(re)&&(ve[re]=ne[re]);var _e=arguments.length-2;if(_e===1)ve.children=Ce;else if(1<_e){for(var ze=Array(_e),Et=0;Et<_e;Et++)ze[Et]=arguments[Et+2];ve.children=ze}if(I&&I.defaultProps)for(re in _e=I.defaultProps,_e)ve[re]===void 0&&(ve[re]=_e[re]);return{$$typeof:a,type:I,key:Se,ref:Fe,props:ve,_owner:D.current}}function H(I,ne){return{$$typeof:a,type:I.type,key:ne,ref:I.ref,props:I.props,_owner:I._owner}}function B(I){return typeof I=="object"&&I!==null&&I.$$typeof===a}function F(I){var ne={"=":"=0",":":"=2"};return"$"+I.replace(/[=:]/g,function(Ce){return ne[Ce]})}var V=/\/+/g;function J(I,ne){return typeof I=="object"&&I!==null&&I.key!=null?F(""+I.key):ne.toString(36)}function z(I,ne,Ce,re,ve){var Se=typeof I;(Se==="undefined"||Se==="boolean")&&(I=null);var Fe=!1;if(I===null)Fe=!0;else switch(Se){case"string":case"number":Fe=!0;break;case"object":switch(I.$$typeof){case a:case e:Fe=!0}}if(Fe)return Fe=I,ve=ve(Fe),I=re===""?"."+J(Fe,0):re,C(ve)?(Ce="",I!=null&&(Ce=I.replace(V,"$&/")+"/"),z(ve,ne,Ce,"",function(Et){return Et})):ve!=null&&(B(ve)&&(ve=H(ve,Ce+(!ve.key||Fe&&Fe.key===ve.key?"":(""+ve.key).replace(V,"$&/")+"/")+I)),ne.push(ve)),1;if(Fe=0,re=re===""?".":re+":",C(I))for(var _e=0;_e<I.length;_e++){Se=I[_e];var ze=re+J(Se,_e);Fe+=z(Se,ne,Ce,ze,ve)}else if(ze=v(I),typeof ze=="function")for(I=ze.call(I),_e=0;!(Se=I.next()).done;)Se=Se.value,ze=re+J(Se,_e++),Fe+=z(Se,ne,Ce,ze,ve);else if(Se==="object")throw ne=String(I),Error("Objects are not valid as a React child (found: "+(ne==="[object Object]"?"object with keys {"+Object.keys(I).join(", ")+"}":ne)+"). If you meant to render a collection of children, use an array instead.");return Fe}function Q(I,ne,Ce){if(I==null)return I;var re=[],ve=0;return z(I,re,"","",function(Se){return ne.call(Ce,Se,ve++)}),re}function ue(I){if(I._status===-1){var ne=I._result;ne=ne(),ne.then(function(Ce){(I._status===0||I._status===-1)&&(I._status=1,I._result=Ce)},function(Ce){(I._status===0||I._status===-1)&&(I._status=2,I._result=Ce)}),I._status===-1&&(I._status=0,I._result=ne)}if(I._status===1)return I._result.default;throw I._result}var $={current:null},j={transition:null},K={ReactCurrentDispatcher:$,ReactCurrentBatchConfig:j,ReactCurrentOwner:D};function Z(){throw Error("act(...) is not supported in production builds of React.")}return yt.Children={map:Q,forEach:function(I,ne,Ce){Q(I,function(){ne.apply(this,arguments)},Ce)},count:function(I){var ne=0;return Q(I,function(){ne++}),ne},toArray:function(I){return Q(I,function(ne){return ne})||[]},only:function(I){if(!B(I))throw Error("React.Children.only expected to receive a single React element child.");return I}},yt.Component=x,yt.Fragment=t,yt.Profiler=o,yt.PureComponent=N,yt.StrictMode=r,yt.Suspense=g,yt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=K,yt.act=Z,yt.cloneElement=function(I,ne,Ce){if(I==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+I+".");var re=T({},I.props),ve=I.key,Se=I.ref,Fe=I._owner;if(ne!=null){if(ne.ref!==void 0&&(Se=ne.ref,Fe=D.current),ne.key!==void 0&&(ve=""+ne.key),I.type&&I.type.defaultProps)var _e=I.type.defaultProps;for(ze in ne)U.call(ne,ze)&&!E.hasOwnProperty(ze)&&(re[ze]=ne[ze]===void 0&&_e!==void 0?_e[ze]:ne[ze])}var ze=arguments.length-2;if(ze===1)re.children=Ce;else if(1<ze){_e=Array(ze);for(var Et=0;Et<ze;Et++)_e[Et]=arguments[Et+2];re.children=_e}return{$$typeof:a,type:I.type,key:ve,ref:Se,props:re,_owner:Fe}},yt.createContext=function(I){return I={$$typeof:u,_currentValue:I,_currentValue2:I,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},I.Provider={$$typeof:c,_context:I},I.Consumer=I},yt.createElement=R,yt.createFactory=function(I){var ne=R.bind(null,I);return ne.type=I,ne},yt.createRef=function(){return{current:null}},yt.forwardRef=function(I){return{$$typeof:d,render:I}},yt.isValidElement=B,yt.lazy=function(I){return{$$typeof:_,_payload:{_status:-1,_result:I},_init:ue}},yt.memo=function(I,ne){return{$$typeof:m,type:I,compare:ne===void 0?null:ne}},yt.startTransition=function(I){var ne=j.transition;j.transition={};try{I()}finally{j.transition=ne}},yt.unstable_act=Z,yt.useCallback=function(I,ne){return $.current.useCallback(I,ne)},yt.useContext=function(I){return $.current.useContext(I)},yt.useDebugValue=function(){},yt.useDeferredValue=function(I){return $.current.useDeferredValue(I)},yt.useEffect=function(I,ne){return $.current.useEffect(I,ne)},yt.useId=function(){return $.current.useId()},yt.useImperativeHandle=function(I,ne,Ce){return $.current.useImperativeHandle(I,ne,Ce)},yt.useInsertionEffect=function(I,ne){return $.current.useInsertionEffect(I,ne)},yt.useLayoutEffect=function(I,ne){return $.current.useLayoutEffect(I,ne)},yt.useMemo=function(I,ne){return $.current.useMemo(I,ne)},yt.useReducer=function(I,ne,Ce){return $.current.useReducer(I,ne,Ce)},yt.useRef=function(I){return $.current.useRef(I)},yt.useState=function(I){return $.current.useState(I)},yt.useSyncExternalStore=function(I,ne,Ce){return $.current.useSyncExternalStore(I,ne,Ce)},yt.useTransition=function(){return $.current.useTransition()},yt.version="18.3.1",yt}var em;function vg(){return em||(em=1,Uu.exports=Yv()),Uu.exports}var st=vg();const f=qv(st);var hl={},Fu={exports:{}},Wn={},Ou={exports:{}},ku={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var tm;function Kv(){return tm||(tm=1,(function(a){function e(j,K){var Z=j.length;j.push(K);e:for(;0<Z;){var I=Z-1>>>1,ne=j[I];if(0<o(ne,K))j[I]=K,j[Z]=ne,Z=I;else break e}}function t(j){return j.length===0?null:j[0]}function r(j){if(j.length===0)return null;var K=j[0],Z=j.pop();if(Z!==K){j[0]=Z;e:for(var I=0,ne=j.length,Ce=ne>>>1;I<Ce;){var re=2*(I+1)-1,ve=j[re],Se=re+1,Fe=j[Se];if(0>o(ve,Z))Se<ne&&0>o(Fe,ve)?(j[I]=Fe,j[Se]=Z,I=Se):(j[I]=ve,j[re]=Z,I=re);else if(Se<ne&&0>o(Fe,Z))j[I]=Fe,j[Se]=Z,I=Se;else break e}}return K}function o(j,K){var Z=j.sortIndex-K.sortIndex;return Z!==0?Z:j.id-K.id}if(typeof performance=="object"&&typeof performance.now=="function"){var c=performance;a.unstable_now=function(){return c.now()}}else{var u=Date,d=u.now();a.unstable_now=function(){return u.now()-d}}var g=[],m=[],_=1,S=null,v=3,M=!1,T=!1,P=!1,x=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function k(j){for(var K=t(m);K!==null;){if(K.callback===null)r(m);else if(K.startTime<=j)r(m),K.sortIndex=K.expirationTime,e(g,K);else break;K=t(m)}}function C(j){if(P=!1,k(j),!T)if(t(g)!==null)T=!0,ue(U);else{var K=t(m);K!==null&&$(C,K.startTime-j)}}function U(j,K){T=!1,P&&(P=!1,y(R),R=-1),M=!0;var Z=v;try{for(k(K),S=t(g);S!==null&&(!(S.expirationTime>K)||j&&!F());){var I=S.callback;if(typeof I=="function"){S.callback=null,v=S.priorityLevel;var ne=I(S.expirationTime<=K);K=a.unstable_now(),typeof ne=="function"?S.callback=ne:S===t(g)&&r(g),k(K)}else r(g);S=t(g)}if(S!==null)var Ce=!0;else{var re=t(m);re!==null&&$(C,re.startTime-K),Ce=!1}return Ce}finally{S=null,v=Z,M=!1}}var D=!1,E=null,R=-1,H=5,B=-1;function F(){return!(a.unstable_now()-B<H)}function V(){if(E!==null){var j=a.unstable_now();B=j;var K=!0;try{K=E(!0,j)}finally{K?J():(D=!1,E=null)}}else D=!1}var J;if(typeof N=="function")J=function(){N(V)};else if(typeof MessageChannel<"u"){var z=new MessageChannel,Q=z.port2;z.port1.onmessage=V,J=function(){Q.postMessage(null)}}else J=function(){x(V,0)};function ue(j){E=j,D||(D=!0,J())}function $(j,K){R=x(function(){j(a.unstable_now())},K)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(j){j.callback=null},a.unstable_continueExecution=function(){T||M||(T=!0,ue(U))},a.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<j?Math.floor(1e3/j):5},a.unstable_getCurrentPriorityLevel=function(){return v},a.unstable_getFirstCallbackNode=function(){return t(g)},a.unstable_next=function(j){switch(v){case 1:case 2:case 3:var K=3;break;default:K=v}var Z=v;v=K;try{return j()}finally{v=Z}},a.unstable_pauseExecution=function(){},a.unstable_requestPaint=function(){},a.unstable_runWithPriority=function(j,K){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var Z=v;v=j;try{return K()}finally{v=Z}},a.unstable_scheduleCallback=function(j,K,Z){var I=a.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?I+Z:I):Z=I,j){case 1:var ne=-1;break;case 2:ne=250;break;case 5:ne=1073741823;break;case 4:ne=1e4;break;default:ne=5e3}return ne=Z+ne,j={id:_++,callback:K,priorityLevel:j,startTime:Z,expirationTime:ne,sortIndex:-1},Z>I?(j.sortIndex=Z,e(m,j),t(g)===null&&j===t(m)&&(P?(y(R),R=-1):P=!0,$(C,Z-I))):(j.sortIndex=ne,e(g,j),T||M||(T=!0,ue(U))),j},a.unstable_shouldYield=F,a.unstable_wrapCallback=function(j){var K=v;return function(){var Z=v;v=K;try{return j.apply(this,arguments)}finally{v=Z}}}})(ku)),ku}var nm;function $v(){return nm||(nm=1,Ou.exports=Kv()),Ou.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var im;function Zv(){if(im)return Wn;im=1;var a=vg(),e=$v();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,s=1;s<arguments.length;s++)i+="&args[]="+encodeURIComponent(arguments[s]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function c(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),g=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,_={},S={};function v(n){return g.call(S,n)?!0:g.call(_,n)?!1:m.test(n)?S[n]=!0:(_[n]=!0,!1)}function M(n,i,s,l){if(s!==null&&s.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return l?!1:s!==null?!s.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function T(n,i,s,l){if(i===null||typeof i>"u"||M(n,i,s,l))return!0;if(l)return!1;if(s!==null)switch(s.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function P(n,i,s,l,h,p,w){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=l,this.attributeNamespace=h,this.mustUseProperty=s,this.propertyName=n,this.type=i,this.sanitizeURL=p,this.removeEmptyString=w}var x={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){x[n]=new P(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];x[i]=new P(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){x[n]=new P(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){x[n]=new P(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){x[n]=new P(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){x[n]=new P(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){x[n]=new P(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){x[n]=new P(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){x[n]=new P(n,5,!1,n.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function N(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(y,N);x[i]=new P(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(y,N);x[i]=new P(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(y,N);x[i]=new P(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){x[n]=new P(n,1,!1,n.toLowerCase(),null,!1,!1)}),x.xlinkHref=new P("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){x[n]=new P(n,1,!1,n.toLowerCase(),null,!0,!0)});function k(n,i,s,l){var h=x.hasOwnProperty(i)?x[i]:null;(h!==null?h.type!==0:l||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(T(i,s,h,l)&&(s=null),l||h===null?v(i)&&(s===null?n.removeAttribute(i):n.setAttribute(i,""+s)):h.mustUseProperty?n[h.propertyName]=s===null?h.type===3?!1:"":s:(i=h.attributeName,l=h.attributeNamespace,s===null?n.removeAttribute(i):(h=h.type,s=h===3||h===4&&s===!0?"":""+s,l?n.setAttributeNS(l,i,s):n.setAttribute(i,s))))}var C=a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,U=Symbol.for("react.element"),D=Symbol.for("react.portal"),E=Symbol.for("react.fragment"),R=Symbol.for("react.strict_mode"),H=Symbol.for("react.profiler"),B=Symbol.for("react.provider"),F=Symbol.for("react.context"),V=Symbol.for("react.forward_ref"),J=Symbol.for("react.suspense"),z=Symbol.for("react.suspense_list"),Q=Symbol.for("react.memo"),ue=Symbol.for("react.lazy"),$=Symbol.for("react.offscreen"),j=Symbol.iterator;function K(n){return n===null||typeof n!="object"?null:(n=j&&n[j]||n["@@iterator"],typeof n=="function"?n:null)}var Z=Object.assign,I;function ne(n){if(I===void 0)try{throw Error()}catch(s){var i=s.stack.trim().match(/\n( *(at )?)/);I=i&&i[1]||""}return`
`+I+n}var Ce=!1;function re(n,i){if(!n||Ce)return"";Ce=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(he){var l=he}Reflect.construct(n,[],i)}else{try{i.call()}catch(he){l=he}n.call(i.prototype)}else{try{throw Error()}catch(he){l=he}n()}}catch(he){if(he&&l&&typeof he.stack=="string"){for(var h=he.stack.split(`
`),p=l.stack.split(`
`),w=h.length-1,O=p.length-1;1<=w&&0<=O&&h[w]!==p[O];)O--;for(;1<=w&&0<=O;w--,O--)if(h[w]!==p[O]){if(w!==1||O!==1)do if(w--,O--,0>O||h[w]!==p[O]){var X=`
`+h[w].replace(" at new "," at ");return n.displayName&&X.includes("<anonymous>")&&(X=X.replace("<anonymous>",n.displayName)),X}while(1<=w&&0<=O);break}}}finally{Ce=!1,Error.prepareStackTrace=s}return(n=n?n.displayName||n.name:"")?ne(n):""}function ve(n){switch(n.tag){case 5:return ne(n.type);case 16:return ne("Lazy");case 13:return ne("Suspense");case 19:return ne("SuspenseList");case 0:case 2:case 15:return n=re(n.type,!1),n;case 11:return n=re(n.type.render,!1),n;case 1:return n=re(n.type,!0),n;default:return""}}function Se(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case E:return"Fragment";case D:return"Portal";case H:return"Profiler";case R:return"StrictMode";case J:return"Suspense";case z:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case F:return(n.displayName||"Context")+".Consumer";case B:return(n._context.displayName||"Context")+".Provider";case V:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Q:return i=n.displayName||null,i!==null?i:Se(n.type)||"Memo";case ue:i=n._payload,n=n._init;try{return Se(n(i))}catch{}}return null}function Fe(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Se(i);case 8:return i===R?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function _e(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function ze(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Et(n){var i=ze(n)?"checked":"value",s=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),l=""+n[i];if(!n.hasOwnProperty(i)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var h=s.get,p=s.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return h.call(this)},set:function(w){l=""+w,p.call(this,w)}}),Object.defineProperty(n,i,{enumerable:s.enumerable}),{getValue:function(){return l},setValue:function(w){l=""+w},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function tt(n){n._valueTracker||(n._valueTracker=Et(n))}function Mt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var s=i.getValue(),l="";return n&&(l=ze(n)?n.checked?"true":"false":n.value),n=l,n!==s?(i.setValue(n),!0):!1}function Ct(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function te(n,i){var s=i.checked;return Z({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:s??n._wrapperState.initialChecked})}function Je(n,i){var s=i.defaultValue==null?"":i.defaultValue,l=i.checked!=null?i.checked:i.defaultChecked;s=_e(i.value!=null?i.value:s),n._wrapperState={initialChecked:l,initialValue:s,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function ot(n,i){i=i.checked,i!=null&&k(n,"checked",i,!1)}function gt(n,i){ot(n,i);var s=_e(i.value),l=i.type;if(s!=null)l==="number"?(s===0&&n.value===""||n.value!=s)&&(n.value=""+s):n.value!==""+s&&(n.value=""+s);else if(l==="submit"||l==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Zt(n,i.type,s):i.hasOwnProperty("defaultValue")&&Zt(n,i.type,_e(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function vt(n,i,s){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var l=i.type;if(!(l!=="submit"&&l!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,s||i===n.value||(n.value=i),n.defaultValue=i}s=n.name,s!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,s!==""&&(n.name=s)}function Zt(n,i,s){(i!=="number"||Ct(n.ownerDocument)!==n)&&(s==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+s&&(n.defaultValue=""+s))}var Ht=Array.isArray;function Gt(n,i,s,l){if(n=n.options,i){i={};for(var h=0;h<s.length;h++)i["$"+s[h]]=!0;for(s=0;s<n.length;s++)h=i.hasOwnProperty("$"+n[s].value),n[s].selected!==h&&(n[s].selected=h),h&&l&&(n[s].defaultSelected=!0)}else{for(s=""+_e(s),i=null,h=0;h<n.length;h++){if(n[h].value===s){n[h].selected=!0,l&&(n[h].defaultSelected=!0);return}i!==null||n[h].disabled||(i=n[h])}i!==null&&(i.selected=!0)}}function Xt(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return Z({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function cn(n,i){var s=i.value;if(s==null){if(s=i.children,i=i.defaultValue,s!=null){if(i!=null)throw Error(t(92));if(Ht(s)){if(1<s.length)throw Error(t(93));s=s[0]}i=s}i==null&&(i=""),s=i}n._wrapperState={initialValue:_e(s)}}function q(n,i){var s=_e(i.value),l=_e(i.defaultValue);s!=null&&(s=""+s,s!==n.value&&(n.value=s),i.defaultValue==null&&n.defaultValue!==s&&(n.defaultValue=s)),l!=null&&(n.defaultValue=""+l)}function In(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function kt(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ot(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?kt(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ie,tn=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,s,l,h){MSApp.execUnsafeLocalFunction(function(){return n(i,s,l,h)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Ie=Ie||document.createElement("div"),Ie.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Ie.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function et(n,i){if(i){var s=n.firstChild;if(s&&s===n.lastChild&&s.nodeType===3){s.nodeValue=i;return}}n.textContent=i}var rt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},L=["Webkit","ms","Moz","O"];Object.keys(rt).forEach(function(n){L.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),rt[i]=rt[n]})});function b(n,i,s){return i==null||typeof i=="boolean"||i===""?"":s||typeof i!="number"||i===0||rt.hasOwnProperty(n)&&rt[n]?(""+i).trim():i+"px"}function ae(n,i){n=n.style;for(var s in i)if(i.hasOwnProperty(s)){var l=s.indexOf("--")===0,h=b(s,i[s],l);s==="float"&&(s="cssFloat"),l?n.setProperty(s,h):n[s]=h}}var Me=Z({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ge(n,i){if(i){if(Me[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function Re(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var De=null;function fe(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var pe=null,be=null,G=null;function me(n){if(n=Ms(n)){if(typeof pe!="function")throw Error(t(280));var i=n.stateNode;i&&(i=bo(i),pe(n.stateNode,n.type,i))}}function de(n){be?G?G.push(n):G=[n]:be=n}function Pe(){if(be){var n=be,i=G;if(G=be=null,me(n),i)for(n=0;n<i.length;n++)me(i[n])}}function we(n,i){return n(i)}function Ne(){}var $e=!1;function ft(n,i,s){if($e)return n(i,s);$e=!0;try{return we(n,i,s)}finally{$e=!1,(be!==null||G!==null)&&(Ne(),Pe())}}function Ee(n,i){var s=n.stateNode;if(s===null)return null;var l=bo(s);if(l===null)return null;s=l[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(n=n.type,l=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!l;break e;default:n=!1}if(n)return null;if(s&&typeof s!="function")throw Error(t(231,i,typeof s));return s}var je=!1;if(d)try{var ct={};Object.defineProperty(ct,"passive",{get:function(){je=!0}}),window.addEventListener("test",ct,ct),window.removeEventListener("test",ct,ct)}catch{je=!1}function ke(n,i,s,l,h,p,w,O,X){var he=Array.prototype.slice.call(arguments,3);try{i.apply(s,he)}catch(xe){this.onError(xe)}}var wt=!1,Qt=null,$n=!1,ca=null,is={onError:function(n){wt=!0,Qt=n}};function ac(n,i,s,l,h,p,w,O,X){wt=!1,Qt=null,ke.apply(is,arguments)}function so(n,i,s,l,h,p,w,O,X){if(ac.apply(this,arguments),wt){if(wt){var he=Qt;wt=!1,Qt=null}else throw Error(t(198));$n||($n=!0,ca=he)}}function bi(n){var i=n,s=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(s=i.return),n=i.return;while(n)}return i.tag===3?s:null}function Ai(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function ua(n){if(bi(n)!==n)throw Error(t(188))}function oo(n){var i=n.alternate;if(!i){if(i=bi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var s=n,l=i;;){var h=s.return;if(h===null)break;var p=h.alternate;if(p===null){if(l=h.return,l!==null){s=l;continue}break}if(h.child===p.child){for(p=h.child;p;){if(p===s)return ua(h),n;if(p===l)return ua(h),i;p=p.sibling}throw Error(t(188))}if(s.return!==l.return)s=h,l=p;else{for(var w=!1,O=h.child;O;){if(O===s){w=!0,s=h,l=p;break}if(O===l){w=!0,l=h,s=p;break}O=O.sibling}if(!w){for(O=p.child;O;){if(O===s){w=!0,s=p,l=h;break}if(O===l){w=!0,l=p,s=h;break}O=O.sibling}if(!w)throw Error(t(189))}}if(s.alternate!==l)throw Error(t(190))}if(s.tag!==3)throw Error(t(188));return s.stateNode.current===s?n:i}function rs(n){return n=oo(n),n!==null?Br(n):null}function Br(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Br(n);if(i!==null)return i;n=n.sibling}return null}var as=e.unstable_scheduleCallback,ss=e.unstable_cancelCallback,zr=e.unstable_shouldYield,sc=e.unstable_requestPaint,qt=e.unstable_now,lo=e.unstable_getCurrentPriorityLevel,os=e.unstable_ImmediatePriority,co=e.unstable_UserBlockingPriority,ha=e.unstable_NormalPriority,uo=e.unstable_LowPriority,A=e.unstable_IdlePriority,W=null,le=null;function ie(n){if(le&&typeof le.onCommitFiberRoot=="function")try{le.onCommitFiberRoot(W,n,void 0,(n.current.flags&128)===128)}catch{}}var ee=Math.clz32?Math.clz32:Le,Ue=Math.log,Ge=Math.LN2;function Le(n){return n>>>=0,n===0?32:31-(Ue(n)/Ge|0)|0}var Oe=64,We=4194304;function at(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function pt(n,i){var s=n.pendingLanes;if(s===0)return 0;var l=0,h=n.suspendedLanes,p=n.pingedLanes,w=s&268435455;if(w!==0){var O=w&~h;O!==0?l=at(O):(p&=w,p!==0&&(l=at(p)))}else w=s&~h,w!==0?l=at(w):p!==0&&(l=at(p));if(l===0)return 0;if(i!==0&&i!==l&&(i&h)===0&&(h=l&-l,p=i&-i,h>=p||h===16&&(p&4194240)!==0))return i;if((l&4)!==0&&(l|=s&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=l;0<i;)s=31-ee(i),h=1<<s,l|=n[s],i&=~h;return l}function Xe(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function _t(n,i){for(var s=n.suspendedLanes,l=n.pingedLanes,h=n.expirationTimes,p=n.pendingLanes;0<p;){var w=31-ee(p),O=1<<w,X=h[w];X===-1?((O&s)===0||(O&l)!==0)&&(h[w]=Xe(O,i)):X<=i&&(n.expiredLanes|=O),p&=~O}}function Yt(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Ut(){var n=Oe;return Oe<<=1,(Oe&4194240)===0&&(Oe=64),n}function Lt(n){for(var i=[],s=0;31>s;s++)i.push(n);return i}function nn(n,i,s){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-ee(i),n[i]=s}function qe(n,i){var s=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var l=n.eventTimes;for(n=n.expirationTimes;0<s;){var h=31-ee(s),p=1<<h;i[h]=0,l[h]=-1,n[h]=-1,s&=~p}}function un(n,i){var s=n.entangledLanes|=i;for(n=n.entanglements;s;){var l=31-ee(s),h=1<<l;h&i|n[l]&i&&(n[l]|=i),s&=~h}}var Ze=0;function Ci(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var hn,lr,di,Ri,Tt,an=!1,An=[],Nt=null,Bt=null,_n=null,cr=new Map,ls=new Map,ur=[],p0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ud(n,i){switch(n){case"focusin":case"focusout":Nt=null;break;case"dragenter":case"dragleave":Bt=null;break;case"mouseover":case"mouseout":_n=null;break;case"pointerover":case"pointerout":cr.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":ls.delete(i.pointerId)}}function cs(n,i,s,l,h,p){return n===null||n.nativeEvent!==p?(n={blockedOn:i,domEventName:s,eventSystemFlags:l,nativeEvent:p,targetContainers:[h]},i!==null&&(i=Ms(i),i!==null&&lr(i)),n):(n.eventSystemFlags|=l,i=n.targetContainers,h!==null&&i.indexOf(h)===-1&&i.push(h),n)}function m0(n,i,s,l,h){switch(i){case"focusin":return Nt=cs(Nt,n,i,s,l,h),!0;case"dragenter":return Bt=cs(Bt,n,i,s,l,h),!0;case"mouseover":return _n=cs(_n,n,i,s,l,h),!0;case"pointerover":var p=h.pointerId;return cr.set(p,cs(cr.get(p)||null,n,i,s,l,h)),!0;case"gotpointercapture":return p=h.pointerId,ls.set(p,cs(ls.get(p)||null,n,i,s,l,h)),!0}return!1}function Fd(n){var i=Hr(n.target);if(i!==null){var s=bi(i);if(s!==null){if(i=s.tag,i===13){if(i=Ai(s),i!==null){n.blockedOn=i,Tt(n.priority,function(){di(s)});return}}else if(i===3&&s.stateNode.current.memoizedState.isDehydrated){n.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}n.blockedOn=null}function ho(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var s=lc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(s===null){s=n.nativeEvent;var l=new s.constructor(s.type,s);De=l,s.target.dispatchEvent(l),De=null}else return i=Ms(s),i!==null&&lr(i),n.blockedOn=s,!1;i.shift()}return!0}function Od(n,i,s){ho(n)&&s.delete(i)}function g0(){an=!1,Nt!==null&&ho(Nt)&&(Nt=null),Bt!==null&&ho(Bt)&&(Bt=null),_n!==null&&ho(_n)&&(_n=null),cr.forEach(Od),ls.forEach(Od)}function us(n,i){n.blockedOn===i&&(n.blockedOn=null,an||(an=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,g0)))}function hs(n){function i(h){return us(h,n)}if(0<An.length){us(An[0],n);for(var s=1;s<An.length;s++){var l=An[s];l.blockedOn===n&&(l.blockedOn=null)}}for(Nt!==null&&us(Nt,n),Bt!==null&&us(Bt,n),_n!==null&&us(_n,n),cr.forEach(i),ls.forEach(i),s=0;s<ur.length;s++)l=ur[s],l.blockedOn===n&&(l.blockedOn=null);for(;0<ur.length&&(s=ur[0],s.blockedOn===null);)Fd(s),s.blockedOn===null&&ur.shift()}var da=C.ReactCurrentBatchConfig,fo=!0;function v0(n,i,s,l){var h=Ze,p=da.transition;da.transition=null;try{Ze=1,oc(n,i,s,l)}finally{Ze=h,da.transition=p}}function _0(n,i,s,l){var h=Ze,p=da.transition;da.transition=null;try{Ze=4,oc(n,i,s,l)}finally{Ze=h,da.transition=p}}function oc(n,i,s,l){if(fo){var h=lc(n,i,s,l);if(h===null)wc(n,i,l,po,s),Ud(n,l);else if(m0(h,n,i,s,l))l.stopPropagation();else if(Ud(n,l),i&4&&-1<p0.indexOf(n)){for(;h!==null;){var p=Ms(h);if(p!==null&&hn(p),p=lc(n,i,s,l),p===null&&wc(n,i,l,po,s),p===h)break;h=p}h!==null&&l.stopPropagation()}else wc(n,i,l,null,s)}}var po=null;function lc(n,i,s,l){if(po=null,n=fe(l),n=Hr(n),n!==null)if(i=bi(n),i===null)n=null;else if(s=i.tag,s===13){if(n=Ai(i),n!==null)return n;n=null}else if(s===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return po=n,null}function kd(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(lo()){case os:return 1;case co:return 4;case ha:case uo:return 16;case A:return 536870912;default:return 16}default:return 16}}var hr=null,cc=null,mo=null;function Bd(){if(mo)return mo;var n,i=cc,s=i.length,l,h="value"in hr?hr.value:hr.textContent,p=h.length;for(n=0;n<s&&i[n]===h[n];n++);var w=s-n;for(l=1;l<=w&&i[s-l]===h[p-l];l++);return mo=h.slice(n,1<l?1-l:void 0)}function go(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function vo(){return!0}function zd(){return!1}function Zn(n){function i(s,l,h,p,w){this._reactName=s,this._targetInst=h,this.type=l,this.nativeEvent=p,this.target=w,this.currentTarget=null;for(var O in n)n.hasOwnProperty(O)&&(s=n[O],this[O]=s?s(p):p[O]);return this.isDefaultPrevented=(p.defaultPrevented!=null?p.defaultPrevented:p.returnValue===!1)?vo:zd,this.isPropagationStopped=zd,this}return Z(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=vo)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=vo)},persist:function(){},isPersistent:vo}),i}var fa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},uc=Zn(fa),ds=Z({},fa,{view:0,detail:0}),y0=Zn(ds),hc,dc,fs,_o=Z({},ds,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:pc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==fs&&(fs&&n.type==="mousemove"?(hc=n.screenX-fs.screenX,dc=n.screenY-fs.screenY):dc=hc=0,fs=n),hc)},movementY:function(n){return"movementY"in n?n.movementY:dc}}),Hd=Zn(_o),x0=Z({},_o,{dataTransfer:0}),S0=Zn(x0),E0=Z({},ds,{relatedTarget:0}),fc=Zn(E0),M0=Z({},fa,{animationName:0,elapsedTime:0,pseudoElement:0}),T0=Zn(M0),w0=Z({},fa,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),b0=Zn(w0),A0=Z({},fa,{data:0}),Gd=Zn(A0),C0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},R0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},N0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function P0(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=N0[n])?!!i[n]:!1}function pc(){return P0}var D0=Z({},ds,{key:function(n){if(n.key){var i=C0[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=go(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?R0[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:pc,charCode:function(n){return n.type==="keypress"?go(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?go(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),L0=Zn(D0),I0=Z({},_o,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Vd=Zn(I0),U0=Z({},ds,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:pc}),F0=Zn(U0),O0=Z({},fa,{propertyName:0,elapsedTime:0,pseudoElement:0}),k0=Zn(O0),B0=Z({},_o,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),z0=Zn(B0),H0=[9,13,27,32],mc=d&&"CompositionEvent"in window,ps=null;d&&"documentMode"in document&&(ps=document.documentMode);var G0=d&&"TextEvent"in window&&!ps,Wd=d&&(!mc||ps&&8<ps&&11>=ps),Xd=" ",qd=!1;function Yd(n,i){switch(n){case"keyup":return H0.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Kd(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var pa=!1;function V0(n,i){switch(n){case"compositionend":return Kd(i);case"keypress":return i.which!==32?null:(qd=!0,Xd);case"textInput":return n=i.data,n===Xd&&qd?null:n;default:return null}}function W0(n,i){if(pa)return n==="compositionend"||!mc&&Yd(n,i)?(n=Bd(),mo=cc=hr=null,pa=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Wd&&i.locale!=="ko"?null:i.data;default:return null}}var X0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function $d(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!X0[n.type]:i==="textarea"}function Zd(n,i,s,l){de(l),i=Mo(i,"onChange"),0<i.length&&(s=new uc("onChange","change",null,s,l),n.push({event:s,listeners:i}))}var ms=null,gs=null;function q0(n){mf(n,0)}function yo(n){var i=ya(n);if(Mt(i))return n}function Y0(n,i){if(n==="change")return i}var Qd=!1;if(d){var gc;if(d){var vc="oninput"in document;if(!vc){var Jd=document.createElement("div");Jd.setAttribute("oninput","return;"),vc=typeof Jd.oninput=="function"}gc=vc}else gc=!1;Qd=gc&&(!document.documentMode||9<document.documentMode)}function jd(){ms&&(ms.detachEvent("onpropertychange",ef),gs=ms=null)}function ef(n){if(n.propertyName==="value"&&yo(gs)){var i=[];Zd(i,gs,n,fe(n)),ft(q0,i)}}function K0(n,i,s){n==="focusin"?(jd(),ms=i,gs=s,ms.attachEvent("onpropertychange",ef)):n==="focusout"&&jd()}function $0(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return yo(gs)}function Z0(n,i){if(n==="click")return yo(i)}function Q0(n,i){if(n==="input"||n==="change")return yo(i)}function J0(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var fi=typeof Object.is=="function"?Object.is:J0;function vs(n,i){if(fi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var s=Object.keys(n),l=Object.keys(i);if(s.length!==l.length)return!1;for(l=0;l<s.length;l++){var h=s[l];if(!g.call(i,h)||!fi(n[h],i[h]))return!1}return!0}function tf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function nf(n,i){var s=tf(n);n=0;for(var l;s;){if(s.nodeType===3){if(l=n+s.textContent.length,n<=i&&l>=i)return{node:s,offset:i-n};n=l}e:{for(;s;){if(s.nextSibling){s=s.nextSibling;break e}s=s.parentNode}s=void 0}s=tf(s)}}function rf(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?rf(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function af(){for(var n=window,i=Ct();i instanceof n.HTMLIFrameElement;){try{var s=typeof i.contentWindow.location.href=="string"}catch{s=!1}if(s)n=i.contentWindow;else break;i=Ct(n.document)}return i}function _c(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function j0(n){var i=af(),s=n.focusedElem,l=n.selectionRange;if(i!==s&&s&&s.ownerDocument&&rf(s.ownerDocument.documentElement,s)){if(l!==null&&_c(s)){if(i=l.start,n=l.end,n===void 0&&(n=i),"selectionStart"in s)s.selectionStart=i,s.selectionEnd=Math.min(n,s.value.length);else if(n=(i=s.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var h=s.textContent.length,p=Math.min(l.start,h);l=l.end===void 0?p:Math.min(l.end,h),!n.extend&&p>l&&(h=l,l=p,p=h),h=nf(s,p);var w=nf(s,l);h&&w&&(n.rangeCount!==1||n.anchorNode!==h.node||n.anchorOffset!==h.offset||n.focusNode!==w.node||n.focusOffset!==w.offset)&&(i=i.createRange(),i.setStart(h.node,h.offset),n.removeAllRanges(),p>l?(n.addRange(i),n.extend(w.node,w.offset)):(i.setEnd(w.node,w.offset),n.addRange(i)))}}for(i=[],n=s;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<i.length;s++)n=i[s],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var ev=d&&"documentMode"in document&&11>=document.documentMode,ma=null,yc=null,_s=null,xc=!1;function sf(n,i,s){var l=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;xc||ma==null||ma!==Ct(l)||(l=ma,"selectionStart"in l&&_c(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),_s&&vs(_s,l)||(_s=l,l=Mo(yc,"onSelect"),0<l.length&&(i=new uc("onSelect","select",null,i,s),n.push({event:i,listeners:l}),i.target=ma)))}function xo(n,i){var s={};return s[n.toLowerCase()]=i.toLowerCase(),s["Webkit"+n]="webkit"+i,s["Moz"+n]="moz"+i,s}var ga={animationend:xo("Animation","AnimationEnd"),animationiteration:xo("Animation","AnimationIteration"),animationstart:xo("Animation","AnimationStart"),transitionend:xo("Transition","TransitionEnd")},Sc={},of={};d&&(of=document.createElement("div").style,"AnimationEvent"in window||(delete ga.animationend.animation,delete ga.animationiteration.animation,delete ga.animationstart.animation),"TransitionEvent"in window||delete ga.transitionend.transition);function So(n){if(Sc[n])return Sc[n];if(!ga[n])return n;var i=ga[n],s;for(s in i)if(i.hasOwnProperty(s)&&s in of)return Sc[n]=i[s];return n}var lf=So("animationend"),cf=So("animationiteration"),uf=So("animationstart"),hf=So("transitionend"),df=new Map,ff="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function dr(n,i){df.set(n,i),c(i,[n])}for(var Ec=0;Ec<ff.length;Ec++){var Mc=ff[Ec],tv=Mc.toLowerCase(),nv=Mc[0].toUpperCase()+Mc.slice(1);dr(tv,"on"+nv)}dr(lf,"onAnimationEnd"),dr(cf,"onAnimationIteration"),dr(uf,"onAnimationStart"),dr("dblclick","onDoubleClick"),dr("focusin","onFocus"),dr("focusout","onBlur"),dr(hf,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),c("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),c("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),c("onBeforeInput",["compositionend","keypress","textInput","paste"]),c("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ys="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),iv=new Set("cancel close invalid load scroll toggle".split(" ").concat(ys));function pf(n,i,s){var l=n.type||"unknown-event";n.currentTarget=s,so(l,i,void 0,n),n.currentTarget=null}function mf(n,i){i=(i&4)!==0;for(var s=0;s<n.length;s++){var l=n[s],h=l.event;l=l.listeners;e:{var p=void 0;if(i)for(var w=l.length-1;0<=w;w--){var O=l[w],X=O.instance,he=O.currentTarget;if(O=O.listener,X!==p&&h.isPropagationStopped())break e;pf(h,O,he),p=X}else for(w=0;w<l.length;w++){if(O=l[w],X=O.instance,he=O.currentTarget,O=O.listener,X!==p&&h.isPropagationStopped())break e;pf(h,O,he),p=X}}}if($n)throw n=ca,$n=!1,ca=null,n}function Vt(n,i){var s=i[Pc];s===void 0&&(s=i[Pc]=new Set);var l=n+"__bubble";s.has(l)||(gf(i,n,2,!1),s.add(l))}function Tc(n,i,s){var l=0;i&&(l|=4),gf(s,n,l,i)}var Eo="_reactListening"+Math.random().toString(36).slice(2);function xs(n){if(!n[Eo]){n[Eo]=!0,r.forEach(function(s){s!=="selectionchange"&&(iv.has(s)||Tc(s,!1,n),Tc(s,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Eo]||(i[Eo]=!0,Tc("selectionchange",!1,i))}}function gf(n,i,s,l){switch(kd(i)){case 1:var h=v0;break;case 4:h=_0;break;default:h=oc}s=h.bind(null,i,s,n),h=void 0,!je||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(h=!0),l?h!==void 0?n.addEventListener(i,s,{capture:!0,passive:h}):n.addEventListener(i,s,!0):h!==void 0?n.addEventListener(i,s,{passive:h}):n.addEventListener(i,s,!1)}function wc(n,i,s,l,h){var p=l;if((i&1)===0&&(i&2)===0&&l!==null)e:for(;;){if(l===null)return;var w=l.tag;if(w===3||w===4){var O=l.stateNode.containerInfo;if(O===h||O.nodeType===8&&O.parentNode===h)break;if(w===4)for(w=l.return;w!==null;){var X=w.tag;if((X===3||X===4)&&(X=w.stateNode.containerInfo,X===h||X.nodeType===8&&X.parentNode===h))return;w=w.return}for(;O!==null;){if(w=Hr(O),w===null)return;if(X=w.tag,X===5||X===6){l=p=w;continue e}O=O.parentNode}}l=l.return}ft(function(){var he=p,xe=fe(s),Te=[];e:{var ye=df.get(n);if(ye!==void 0){var He=uc,Ye=n;switch(n){case"keypress":if(go(s)===0)break e;case"keydown":case"keyup":He=L0;break;case"focusin":Ye="focus",He=fc;break;case"focusout":Ye="blur",He=fc;break;case"beforeblur":case"afterblur":He=fc;break;case"click":if(s.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":He=Hd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":He=S0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":He=F0;break;case lf:case cf:case uf:He=T0;break;case hf:He=k0;break;case"scroll":He=y0;break;case"wheel":He=z0;break;case"copy":case"cut":case"paste":He=b0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":He=Vd}var Ke=(i&4)!==0,sn=!Ke&&n==="scroll",se=Ke?ye!==null?ye+"Capture":null:ye;Ke=[];for(var Y=he,ce;Y!==null;){ce=Y;var Ae=ce.stateNode;if(ce.tag===5&&Ae!==null&&(ce=Ae,se!==null&&(Ae=Ee(Y,se),Ae!=null&&Ke.push(Ss(Y,Ae,ce)))),sn)break;Y=Y.return}0<Ke.length&&(ye=new He(ye,Ye,null,s,xe),Te.push({event:ye,listeners:Ke}))}}if((i&7)===0){e:{if(ye=n==="mouseover"||n==="pointerover",He=n==="mouseout"||n==="pointerout",ye&&s!==De&&(Ye=s.relatedTarget||s.fromElement)&&(Hr(Ye)||Ye[Vi]))break e;if((He||ye)&&(ye=xe.window===xe?xe:(ye=xe.ownerDocument)?ye.defaultView||ye.parentWindow:window,He?(Ye=s.relatedTarget||s.toElement,He=he,Ye=Ye?Hr(Ye):null,Ye!==null&&(sn=bi(Ye),Ye!==sn||Ye.tag!==5&&Ye.tag!==6)&&(Ye=null)):(He=null,Ye=he),He!==Ye)){if(Ke=Hd,Ae="onMouseLeave",se="onMouseEnter",Y="mouse",(n==="pointerout"||n==="pointerover")&&(Ke=Vd,Ae="onPointerLeave",se="onPointerEnter",Y="pointer"),sn=He==null?ye:ya(He),ce=Ye==null?ye:ya(Ye),ye=new Ke(Ae,Y+"leave",He,s,xe),ye.target=sn,ye.relatedTarget=ce,Ae=null,Hr(xe)===he&&(Ke=new Ke(se,Y+"enter",Ye,s,xe),Ke.target=ce,Ke.relatedTarget=sn,Ae=Ke),sn=Ae,He&&Ye)t:{for(Ke=He,se=Ye,Y=0,ce=Ke;ce;ce=va(ce))Y++;for(ce=0,Ae=se;Ae;Ae=va(Ae))ce++;for(;0<Y-ce;)Ke=va(Ke),Y--;for(;0<ce-Y;)se=va(se),ce--;for(;Y--;){if(Ke===se||se!==null&&Ke===se.alternate)break t;Ke=va(Ke),se=va(se)}Ke=null}else Ke=null;He!==null&&vf(Te,ye,He,Ke,!1),Ye!==null&&sn!==null&&vf(Te,sn,Ye,Ke,!0)}}e:{if(ye=he?ya(he):window,He=ye.nodeName&&ye.nodeName.toLowerCase(),He==="select"||He==="input"&&ye.type==="file")var Qe=Y0;else if($d(ye))if(Qd)Qe=Q0;else{Qe=$0;var nt=K0}else(He=ye.nodeName)&&He.toLowerCase()==="input"&&(ye.type==="checkbox"||ye.type==="radio")&&(Qe=Z0);if(Qe&&(Qe=Qe(n,he))){Zd(Te,Qe,s,xe);break e}nt&&nt(n,ye,he),n==="focusout"&&(nt=ye._wrapperState)&&nt.controlled&&ye.type==="number"&&Zt(ye,"number",ye.value)}switch(nt=he?ya(he):window,n){case"focusin":($d(nt)||nt.contentEditable==="true")&&(ma=nt,yc=he,_s=null);break;case"focusout":_s=yc=ma=null;break;case"mousedown":xc=!0;break;case"contextmenu":case"mouseup":case"dragend":xc=!1,sf(Te,s,xe);break;case"selectionchange":if(ev)break;case"keydown":case"keyup":sf(Te,s,xe)}var it;if(mc)e:{switch(n){case"compositionstart":var ut="onCompositionStart";break e;case"compositionend":ut="onCompositionEnd";break e;case"compositionupdate":ut="onCompositionUpdate";break e}ut=void 0}else pa?Yd(n,s)&&(ut="onCompositionEnd"):n==="keydown"&&s.keyCode===229&&(ut="onCompositionStart");ut&&(Wd&&s.locale!=="ko"&&(pa||ut!=="onCompositionStart"?ut==="onCompositionEnd"&&pa&&(it=Bd()):(hr=xe,cc="value"in hr?hr.value:hr.textContent,pa=!0)),nt=Mo(he,ut),0<nt.length&&(ut=new Gd(ut,n,null,s,xe),Te.push({event:ut,listeners:nt}),it?ut.data=it:(it=Kd(s),it!==null&&(ut.data=it)))),(it=G0?V0(n,s):W0(n,s))&&(he=Mo(he,"onBeforeInput"),0<he.length&&(xe=new Gd("onBeforeInput","beforeinput",null,s,xe),Te.push({event:xe,listeners:he}),xe.data=it))}mf(Te,i)})}function Ss(n,i,s){return{instance:n,listener:i,currentTarget:s}}function Mo(n,i){for(var s=i+"Capture",l=[];n!==null;){var h=n,p=h.stateNode;h.tag===5&&p!==null&&(h=p,p=Ee(n,s),p!=null&&l.unshift(Ss(n,p,h)),p=Ee(n,i),p!=null&&l.push(Ss(n,p,h))),n=n.return}return l}function va(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function vf(n,i,s,l,h){for(var p=i._reactName,w=[];s!==null&&s!==l;){var O=s,X=O.alternate,he=O.stateNode;if(X!==null&&X===l)break;O.tag===5&&he!==null&&(O=he,h?(X=Ee(s,p),X!=null&&w.unshift(Ss(s,X,O))):h||(X=Ee(s,p),X!=null&&w.push(Ss(s,X,O)))),s=s.return}w.length!==0&&n.push({event:i,listeners:w})}var rv=/\r\n?/g,av=/\u0000|\uFFFD/g;function _f(n){return(typeof n=="string"?n:""+n).replace(rv,`
`).replace(av,"")}function To(n,i,s){if(i=_f(i),_f(n)!==i&&s)throw Error(t(425))}function wo(){}var bc=null,Ac=null;function Cc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Rc=typeof setTimeout=="function"?setTimeout:void 0,sv=typeof clearTimeout=="function"?clearTimeout:void 0,yf=typeof Promise=="function"?Promise:void 0,ov=typeof queueMicrotask=="function"?queueMicrotask:typeof yf<"u"?function(n){return yf.resolve(null).then(n).catch(lv)}:Rc;function lv(n){setTimeout(function(){throw n})}function Nc(n,i){var s=i,l=0;do{var h=s.nextSibling;if(n.removeChild(s),h&&h.nodeType===8)if(s=h.data,s==="/$"){if(l===0){n.removeChild(h),hs(i);return}l--}else s!=="$"&&s!=="$?"&&s!=="$!"||l++;s=h}while(s);hs(i)}function fr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function xf(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var s=n.data;if(s==="$"||s==="$!"||s==="$?"){if(i===0)return n;i--}else s==="/$"&&i++}n=n.previousSibling}return null}var _a=Math.random().toString(36).slice(2),Ni="__reactFiber$"+_a,Es="__reactProps$"+_a,Vi="__reactContainer$"+_a,Pc="__reactEvents$"+_a,cv="__reactListeners$"+_a,uv="__reactHandles$"+_a;function Hr(n){var i=n[Ni];if(i)return i;for(var s=n.parentNode;s;){if(i=s[Vi]||s[Ni]){if(s=i.alternate,i.child!==null||s!==null&&s.child!==null)for(n=xf(n);n!==null;){if(s=n[Ni])return s;n=xf(n)}return i}n=s,s=n.parentNode}return null}function Ms(n){return n=n[Ni]||n[Vi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ya(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function bo(n){return n[Es]||null}var Dc=[],xa=-1;function pr(n){return{current:n}}function Wt(n){0>xa||(n.current=Dc[xa],Dc[xa]=null,xa--)}function zt(n,i){xa++,Dc[xa]=n.current,n.current=i}var mr={},Cn=pr(mr),Bn=pr(!1),Gr=mr;function Sa(n,i){var s=n.type.contextTypes;if(!s)return mr;var l=n.stateNode;if(l&&l.__reactInternalMemoizedUnmaskedChildContext===i)return l.__reactInternalMemoizedMaskedChildContext;var h={},p;for(p in s)h[p]=i[p];return l&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=h),h}function zn(n){return n=n.childContextTypes,n!=null}function Ao(){Wt(Bn),Wt(Cn)}function Sf(n,i,s){if(Cn.current!==mr)throw Error(t(168));zt(Cn,i),zt(Bn,s)}function Ef(n,i,s){var l=n.stateNode;if(i=i.childContextTypes,typeof l.getChildContext!="function")return s;l=l.getChildContext();for(var h in l)if(!(h in i))throw Error(t(108,Fe(n)||"Unknown",h));return Z({},s,l)}function Co(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||mr,Gr=Cn.current,zt(Cn,n),zt(Bn,Bn.current),!0}function Mf(n,i,s){var l=n.stateNode;if(!l)throw Error(t(169));s?(n=Ef(n,i,Gr),l.__reactInternalMemoizedMergedChildContext=n,Wt(Bn),Wt(Cn),zt(Cn,n)):Wt(Bn),zt(Bn,s)}var Wi=null,Ro=!1,Lc=!1;function Tf(n){Wi===null?Wi=[n]:Wi.push(n)}function hv(n){Ro=!0,Tf(n)}function gr(){if(!Lc&&Wi!==null){Lc=!0;var n=0,i=Ze;try{var s=Wi;for(Ze=1;n<s.length;n++){var l=s[n];do l=l(!0);while(l!==null)}Wi=null,Ro=!1}catch(h){throw Wi!==null&&(Wi=Wi.slice(n+1)),as(os,gr),h}finally{Ze=i,Lc=!1}}return null}var Ea=[],Ma=0,No=null,Po=0,ai=[],si=0,Vr=null,Xi=1,qi="";function Wr(n,i){Ea[Ma++]=Po,Ea[Ma++]=No,No=n,Po=i}function wf(n,i,s){ai[si++]=Xi,ai[si++]=qi,ai[si++]=Vr,Vr=n;var l=Xi;n=qi;var h=32-ee(l)-1;l&=~(1<<h),s+=1;var p=32-ee(i)+h;if(30<p){var w=h-h%5;p=(l&(1<<w)-1).toString(32),l>>=w,h-=w,Xi=1<<32-ee(i)+h|s<<h|l,qi=p+n}else Xi=1<<p|s<<h|l,qi=n}function Ic(n){n.return!==null&&(Wr(n,1),wf(n,1,0))}function Uc(n){for(;n===No;)No=Ea[--Ma],Ea[Ma]=null,Po=Ea[--Ma],Ea[Ma]=null;for(;n===Vr;)Vr=ai[--si],ai[si]=null,qi=ai[--si],ai[si]=null,Xi=ai[--si],ai[si]=null}var Qn=null,Jn=null,Kt=!1,pi=null;function bf(n,i){var s=ui(5,null,null,0);s.elementType="DELETED",s.stateNode=i,s.return=n,i=n.deletions,i===null?(n.deletions=[s],n.flags|=16):i.push(s)}function Af(n,i){switch(n.tag){case 5:var s=n.type;return i=i.nodeType!==1||s.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Qn=n,Jn=fr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Qn=n,Jn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(s=Vr!==null?{id:Xi,overflow:qi}:null,n.memoizedState={dehydrated:i,treeContext:s,retryLane:1073741824},s=ui(18,null,null,0),s.stateNode=i,s.return=n,n.child=s,Qn=n,Jn=null,!0):!1;default:return!1}}function Fc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Oc(n){if(Kt){var i=Jn;if(i){var s=i;if(!Af(n,i)){if(Fc(n))throw Error(t(418));i=fr(s.nextSibling);var l=Qn;i&&Af(n,i)?bf(l,s):(n.flags=n.flags&-4097|2,Kt=!1,Qn=n)}}else{if(Fc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Kt=!1,Qn=n}}}function Cf(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Qn=n}function Do(n){if(n!==Qn)return!1;if(!Kt)return Cf(n),Kt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Cc(n.type,n.memoizedProps)),i&&(i=Jn)){if(Fc(n))throw Rf(),Error(t(418));for(;i;)bf(n,i),i=fr(i.nextSibling)}if(Cf(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var s=n.data;if(s==="/$"){if(i===0){Jn=fr(n.nextSibling);break e}i--}else s!=="$"&&s!=="$!"&&s!=="$?"||i++}n=n.nextSibling}Jn=null}}else Jn=Qn?fr(n.stateNode.nextSibling):null;return!0}function Rf(){for(var n=Jn;n;)n=fr(n.nextSibling)}function Ta(){Jn=Qn=null,Kt=!1}function kc(n){pi===null?pi=[n]:pi.push(n)}var dv=C.ReactCurrentBatchConfig;function Ts(n,i,s){if(n=s.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(s._owner){if(s=s._owner,s){if(s.tag!==1)throw Error(t(309));var l=s.stateNode}if(!l)throw Error(t(147,n));var h=l,p=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===p?i.ref:(i=function(w){var O=h.refs;w===null?delete O[p]:O[p]=w},i._stringRef=p,i)}if(typeof n!="string")throw Error(t(284));if(!s._owner)throw Error(t(290,n))}return n}function Lo(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Nf(n){var i=n._init;return i(n._payload)}function Pf(n){function i(se,Y){if(n){var ce=se.deletions;ce===null?(se.deletions=[Y],se.flags|=16):ce.push(Y)}}function s(se,Y){if(!n)return null;for(;Y!==null;)i(se,Y),Y=Y.sibling;return null}function l(se,Y){for(se=new Map;Y!==null;)Y.key!==null?se.set(Y.key,Y):se.set(Y.index,Y),Y=Y.sibling;return se}function h(se,Y){return se=Tr(se,Y),se.index=0,se.sibling=null,se}function p(se,Y,ce){return se.index=ce,n?(ce=se.alternate,ce!==null?(ce=ce.index,ce<Y?(se.flags|=2,Y):ce):(se.flags|=2,Y)):(se.flags|=1048576,Y)}function w(se){return n&&se.alternate===null&&(se.flags|=2),se}function O(se,Y,ce,Ae){return Y===null||Y.tag!==6?(Y=Ru(ce,se.mode,Ae),Y.return=se,Y):(Y=h(Y,ce),Y.return=se,Y)}function X(se,Y,ce,Ae){var Qe=ce.type;return Qe===E?xe(se,Y,ce.props.children,Ae,ce.key):Y!==null&&(Y.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===ue&&Nf(Qe)===Y.type)?(Ae=h(Y,ce.props),Ae.ref=Ts(se,Y,ce),Ae.return=se,Ae):(Ae=il(ce.type,ce.key,ce.props,null,se.mode,Ae),Ae.ref=Ts(se,Y,ce),Ae.return=se,Ae)}function he(se,Y,ce,Ae){return Y===null||Y.tag!==4||Y.stateNode.containerInfo!==ce.containerInfo||Y.stateNode.implementation!==ce.implementation?(Y=Nu(ce,se.mode,Ae),Y.return=se,Y):(Y=h(Y,ce.children||[]),Y.return=se,Y)}function xe(se,Y,ce,Ae,Qe){return Y===null||Y.tag!==7?(Y=Jr(ce,se.mode,Ae,Qe),Y.return=se,Y):(Y=h(Y,ce),Y.return=se,Y)}function Te(se,Y,ce){if(typeof Y=="string"&&Y!==""||typeof Y=="number")return Y=Ru(""+Y,se.mode,ce),Y.return=se,Y;if(typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case U:return ce=il(Y.type,Y.key,Y.props,null,se.mode,ce),ce.ref=Ts(se,null,Y),ce.return=se,ce;case D:return Y=Nu(Y,se.mode,ce),Y.return=se,Y;case ue:var Ae=Y._init;return Te(se,Ae(Y._payload),ce)}if(Ht(Y)||K(Y))return Y=Jr(Y,se.mode,ce,null),Y.return=se,Y;Lo(se,Y)}return null}function ye(se,Y,ce,Ae){var Qe=Y!==null?Y.key:null;if(typeof ce=="string"&&ce!==""||typeof ce=="number")return Qe!==null?null:O(se,Y,""+ce,Ae);if(typeof ce=="object"&&ce!==null){switch(ce.$$typeof){case U:return ce.key===Qe?X(se,Y,ce,Ae):null;case D:return ce.key===Qe?he(se,Y,ce,Ae):null;case ue:return Qe=ce._init,ye(se,Y,Qe(ce._payload),Ae)}if(Ht(ce)||K(ce))return Qe!==null?null:xe(se,Y,ce,Ae,null);Lo(se,ce)}return null}function He(se,Y,ce,Ae,Qe){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return se=se.get(ce)||null,O(Y,se,""+Ae,Qe);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case U:return se=se.get(Ae.key===null?ce:Ae.key)||null,X(Y,se,Ae,Qe);case D:return se=se.get(Ae.key===null?ce:Ae.key)||null,he(Y,se,Ae,Qe);case ue:var nt=Ae._init;return He(se,Y,ce,nt(Ae._payload),Qe)}if(Ht(Ae)||K(Ae))return se=se.get(ce)||null,xe(Y,se,Ae,Qe,null);Lo(Y,Ae)}return null}function Ye(se,Y,ce,Ae){for(var Qe=null,nt=null,it=Y,ut=Y=0,Sn=null;it!==null&&ut<ce.length;ut++){it.index>ut?(Sn=it,it=null):Sn=it.sibling;var Pt=ye(se,it,ce[ut],Ae);if(Pt===null){it===null&&(it=Sn);break}n&&it&&Pt.alternate===null&&i(se,it),Y=p(Pt,Y,ut),nt===null?Qe=Pt:nt.sibling=Pt,nt=Pt,it=Sn}if(ut===ce.length)return s(se,it),Kt&&Wr(se,ut),Qe;if(it===null){for(;ut<ce.length;ut++)it=Te(se,ce[ut],Ae),it!==null&&(Y=p(it,Y,ut),nt===null?Qe=it:nt.sibling=it,nt=it);return Kt&&Wr(se,ut),Qe}for(it=l(se,it);ut<ce.length;ut++)Sn=He(it,se,ut,ce[ut],Ae),Sn!==null&&(n&&Sn.alternate!==null&&it.delete(Sn.key===null?ut:Sn.key),Y=p(Sn,Y,ut),nt===null?Qe=Sn:nt.sibling=Sn,nt=Sn);return n&&it.forEach(function(wr){return i(se,wr)}),Kt&&Wr(se,ut),Qe}function Ke(se,Y,ce,Ae){var Qe=K(ce);if(typeof Qe!="function")throw Error(t(150));if(ce=Qe.call(ce),ce==null)throw Error(t(151));for(var nt=Qe=null,it=Y,ut=Y=0,Sn=null,Pt=ce.next();it!==null&&!Pt.done;ut++,Pt=ce.next()){it.index>ut?(Sn=it,it=null):Sn=it.sibling;var wr=ye(se,it,Pt.value,Ae);if(wr===null){it===null&&(it=Sn);break}n&&it&&wr.alternate===null&&i(se,it),Y=p(wr,Y,ut),nt===null?Qe=wr:nt.sibling=wr,nt=wr,it=Sn}if(Pt.done)return s(se,it),Kt&&Wr(se,ut),Qe;if(it===null){for(;!Pt.done;ut++,Pt=ce.next())Pt=Te(se,Pt.value,Ae),Pt!==null&&(Y=p(Pt,Y,ut),nt===null?Qe=Pt:nt.sibling=Pt,nt=Pt);return Kt&&Wr(se,ut),Qe}for(it=l(se,it);!Pt.done;ut++,Pt=ce.next())Pt=He(it,se,ut,Pt.value,Ae),Pt!==null&&(n&&Pt.alternate!==null&&it.delete(Pt.key===null?ut:Pt.key),Y=p(Pt,Y,ut),nt===null?Qe=Pt:nt.sibling=Pt,nt=Pt);return n&&it.forEach(function(Xv){return i(se,Xv)}),Kt&&Wr(se,ut),Qe}function sn(se,Y,ce,Ae){if(typeof ce=="object"&&ce!==null&&ce.type===E&&ce.key===null&&(ce=ce.props.children),typeof ce=="object"&&ce!==null){switch(ce.$$typeof){case U:e:{for(var Qe=ce.key,nt=Y;nt!==null;){if(nt.key===Qe){if(Qe=ce.type,Qe===E){if(nt.tag===7){s(se,nt.sibling),Y=h(nt,ce.props.children),Y.return=se,se=Y;break e}}else if(nt.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===ue&&Nf(Qe)===nt.type){s(se,nt.sibling),Y=h(nt,ce.props),Y.ref=Ts(se,nt,ce),Y.return=se,se=Y;break e}s(se,nt);break}else i(se,nt);nt=nt.sibling}ce.type===E?(Y=Jr(ce.props.children,se.mode,Ae,ce.key),Y.return=se,se=Y):(Ae=il(ce.type,ce.key,ce.props,null,se.mode,Ae),Ae.ref=Ts(se,Y,ce),Ae.return=se,se=Ae)}return w(se);case D:e:{for(nt=ce.key;Y!==null;){if(Y.key===nt)if(Y.tag===4&&Y.stateNode.containerInfo===ce.containerInfo&&Y.stateNode.implementation===ce.implementation){s(se,Y.sibling),Y=h(Y,ce.children||[]),Y.return=se,se=Y;break e}else{s(se,Y);break}else i(se,Y);Y=Y.sibling}Y=Nu(ce,se.mode,Ae),Y.return=se,se=Y}return w(se);case ue:return nt=ce._init,sn(se,Y,nt(ce._payload),Ae)}if(Ht(ce))return Ye(se,Y,ce,Ae);if(K(ce))return Ke(se,Y,ce,Ae);Lo(se,ce)}return typeof ce=="string"&&ce!==""||typeof ce=="number"?(ce=""+ce,Y!==null&&Y.tag===6?(s(se,Y.sibling),Y=h(Y,ce),Y.return=se,se=Y):(s(se,Y),Y=Ru(ce,se.mode,Ae),Y.return=se,se=Y),w(se)):s(se,Y)}return sn}var wa=Pf(!0),Df=Pf(!1),Io=pr(null),Uo=null,ba=null,Bc=null;function zc(){Bc=ba=Uo=null}function Hc(n){var i=Io.current;Wt(Io),n._currentValue=i}function Gc(n,i,s){for(;n!==null;){var l=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),n===s)break;n=n.return}}function Aa(n,i){Uo=n,Bc=ba=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Hn=!0),n.firstContext=null)}function oi(n){var i=n._currentValue;if(Bc!==n)if(n={context:n,memoizedValue:i,next:null},ba===null){if(Uo===null)throw Error(t(308));ba=n,Uo.dependencies={lanes:0,firstContext:n}}else ba=ba.next=n;return i}var Xr=null;function Vc(n){Xr===null?Xr=[n]:Xr.push(n)}function Lf(n,i,s,l){var h=i.interleaved;return h===null?(s.next=s,Vc(i)):(s.next=h.next,h.next=s),i.interleaved=s,Yi(n,l)}function Yi(n,i){n.lanes|=i;var s=n.alternate;for(s!==null&&(s.lanes|=i),s=n,n=n.return;n!==null;)n.childLanes|=i,s=n.alternate,s!==null&&(s.childLanes|=i),s=n,n=n.return;return s.tag===3?s.stateNode:null}var vr=!1;function Wc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function If(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Ki(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function _r(n,i,s){var l=n.updateQueue;if(l===null)return null;if(l=l.shared,(Rt&2)!==0){var h=l.pending;return h===null?i.next=i:(i.next=h.next,h.next=i),l.pending=i,Yi(n,s)}return h=l.interleaved,h===null?(i.next=i,Vc(l)):(i.next=h.next,h.next=i),l.interleaved=i,Yi(n,s)}function Fo(n,i,s){if(i=i.updateQueue,i!==null&&(i=i.shared,(s&4194240)!==0)){var l=i.lanes;l&=n.pendingLanes,s|=l,i.lanes=s,un(n,s)}}function Uf(n,i){var s=n.updateQueue,l=n.alternate;if(l!==null&&(l=l.updateQueue,s===l)){var h=null,p=null;if(s=s.firstBaseUpdate,s!==null){do{var w={eventTime:s.eventTime,lane:s.lane,tag:s.tag,payload:s.payload,callback:s.callback,next:null};p===null?h=p=w:p=p.next=w,s=s.next}while(s!==null);p===null?h=p=i:p=p.next=i}else h=p=i;s={baseState:l.baseState,firstBaseUpdate:h,lastBaseUpdate:p,shared:l.shared,effects:l.effects},n.updateQueue=s;return}n=s.lastBaseUpdate,n===null?s.firstBaseUpdate=i:n.next=i,s.lastBaseUpdate=i}function Oo(n,i,s,l){var h=n.updateQueue;vr=!1;var p=h.firstBaseUpdate,w=h.lastBaseUpdate,O=h.shared.pending;if(O!==null){h.shared.pending=null;var X=O,he=X.next;X.next=null,w===null?p=he:w.next=he,w=X;var xe=n.alternate;xe!==null&&(xe=xe.updateQueue,O=xe.lastBaseUpdate,O!==w&&(O===null?xe.firstBaseUpdate=he:O.next=he,xe.lastBaseUpdate=X))}if(p!==null){var Te=h.baseState;w=0,xe=he=X=null,O=p;do{var ye=O.lane,He=O.eventTime;if((l&ye)===ye){xe!==null&&(xe=xe.next={eventTime:He,lane:0,tag:O.tag,payload:O.payload,callback:O.callback,next:null});e:{var Ye=n,Ke=O;switch(ye=i,He=s,Ke.tag){case 1:if(Ye=Ke.payload,typeof Ye=="function"){Te=Ye.call(He,Te,ye);break e}Te=Ye;break e;case 3:Ye.flags=Ye.flags&-65537|128;case 0:if(Ye=Ke.payload,ye=typeof Ye=="function"?Ye.call(He,Te,ye):Ye,ye==null)break e;Te=Z({},Te,ye);break e;case 2:vr=!0}}O.callback!==null&&O.lane!==0&&(n.flags|=64,ye=h.effects,ye===null?h.effects=[O]:ye.push(O))}else He={eventTime:He,lane:ye,tag:O.tag,payload:O.payload,callback:O.callback,next:null},xe===null?(he=xe=He,X=Te):xe=xe.next=He,w|=ye;if(O=O.next,O===null){if(O=h.shared.pending,O===null)break;ye=O,O=ye.next,ye.next=null,h.lastBaseUpdate=ye,h.shared.pending=null}}while(!0);if(xe===null&&(X=Te),h.baseState=X,h.firstBaseUpdate=he,h.lastBaseUpdate=xe,i=h.shared.interleaved,i!==null){h=i;do w|=h.lane,h=h.next;while(h!==i)}else p===null&&(h.shared.lanes=0);Kr|=w,n.lanes=w,n.memoizedState=Te}}function Ff(n,i,s){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var l=n[i],h=l.callback;if(h!==null){if(l.callback=null,l=s,typeof h!="function")throw Error(t(191,h));h.call(l)}}}var ws={},Pi=pr(ws),bs=pr(ws),As=pr(ws);function qr(n){if(n===ws)throw Error(t(174));return n}function Xc(n,i){switch(zt(As,i),zt(bs,n),zt(Pi,ws),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ot(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Ot(i,n)}Wt(Pi),zt(Pi,i)}function Ca(){Wt(Pi),Wt(bs),Wt(As)}function Of(n){qr(As.current);var i=qr(Pi.current),s=Ot(i,n.type);i!==s&&(zt(bs,n),zt(Pi,s))}function qc(n){bs.current===n&&(Wt(Pi),Wt(bs))}var Jt=pr(0);function ko(n){for(var i=n;i!==null;){if(i.tag===13){var s=i.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||s.data==="$?"||s.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Yc=[];function Kc(){for(var n=0;n<Yc.length;n++)Yc[n]._workInProgressVersionPrimary=null;Yc.length=0}var Bo=C.ReactCurrentDispatcher,$c=C.ReactCurrentBatchConfig,Yr=0,jt=null,dn=null,yn=null,zo=!1,Cs=!1,Rs=0,fv=0;function Rn(){throw Error(t(321))}function Zc(n,i){if(i===null)return!1;for(var s=0;s<i.length&&s<n.length;s++)if(!fi(n[s],i[s]))return!1;return!0}function Qc(n,i,s,l,h,p){if(Yr=p,jt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Bo.current=n===null||n.memoizedState===null?vv:_v,n=s(l,h),Cs){p=0;do{if(Cs=!1,Rs=0,25<=p)throw Error(t(301));p+=1,yn=dn=null,i.updateQueue=null,Bo.current=yv,n=s(l,h)}while(Cs)}if(Bo.current=Vo,i=dn!==null&&dn.next!==null,Yr=0,yn=dn=jt=null,zo=!1,i)throw Error(t(300));return n}function Jc(){var n=Rs!==0;return Rs=0,n}function Di(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return yn===null?jt.memoizedState=yn=n:yn=yn.next=n,yn}function li(){if(dn===null){var n=jt.alternate;n=n!==null?n.memoizedState:null}else n=dn.next;var i=yn===null?jt.memoizedState:yn.next;if(i!==null)yn=i,dn=n;else{if(n===null)throw Error(t(310));dn=n,n={memoizedState:dn.memoizedState,baseState:dn.baseState,baseQueue:dn.baseQueue,queue:dn.queue,next:null},yn===null?jt.memoizedState=yn=n:yn=yn.next=n}return yn}function Ns(n,i){return typeof i=="function"?i(n):i}function jc(n){var i=li(),s=i.queue;if(s===null)throw Error(t(311));s.lastRenderedReducer=n;var l=dn,h=l.baseQueue,p=s.pending;if(p!==null){if(h!==null){var w=h.next;h.next=p.next,p.next=w}l.baseQueue=h=p,s.pending=null}if(h!==null){p=h.next,l=l.baseState;var O=w=null,X=null,he=p;do{var xe=he.lane;if((Yr&xe)===xe)X!==null&&(X=X.next={lane:0,action:he.action,hasEagerState:he.hasEagerState,eagerState:he.eagerState,next:null}),l=he.hasEagerState?he.eagerState:n(l,he.action);else{var Te={lane:xe,action:he.action,hasEagerState:he.hasEagerState,eagerState:he.eagerState,next:null};X===null?(O=X=Te,w=l):X=X.next=Te,jt.lanes|=xe,Kr|=xe}he=he.next}while(he!==null&&he!==p);X===null?w=l:X.next=O,fi(l,i.memoizedState)||(Hn=!0),i.memoizedState=l,i.baseState=w,i.baseQueue=X,s.lastRenderedState=l}if(n=s.interleaved,n!==null){h=n;do p=h.lane,jt.lanes|=p,Kr|=p,h=h.next;while(h!==n)}else h===null&&(s.lanes=0);return[i.memoizedState,s.dispatch]}function eu(n){var i=li(),s=i.queue;if(s===null)throw Error(t(311));s.lastRenderedReducer=n;var l=s.dispatch,h=s.pending,p=i.memoizedState;if(h!==null){s.pending=null;var w=h=h.next;do p=n(p,w.action),w=w.next;while(w!==h);fi(p,i.memoizedState)||(Hn=!0),i.memoizedState=p,i.baseQueue===null&&(i.baseState=p),s.lastRenderedState=p}return[p,l]}function kf(){}function Bf(n,i){var s=jt,l=li(),h=i(),p=!fi(l.memoizedState,h);if(p&&(l.memoizedState=h,Hn=!0),l=l.queue,tu(Gf.bind(null,s,l,n),[n]),l.getSnapshot!==i||p||yn!==null&&yn.memoizedState.tag&1){if(s.flags|=2048,Ps(9,Hf.bind(null,s,l,h,i),void 0,null),xn===null)throw Error(t(349));(Yr&30)!==0||zf(s,i,h)}return h}function zf(n,i,s){n.flags|=16384,n={getSnapshot:i,value:s},i=jt.updateQueue,i===null?(i={lastEffect:null,stores:null},jt.updateQueue=i,i.stores=[n]):(s=i.stores,s===null?i.stores=[n]:s.push(n))}function Hf(n,i,s,l){i.value=s,i.getSnapshot=l,Vf(i)&&Wf(n)}function Gf(n,i,s){return s(function(){Vf(i)&&Wf(n)})}function Vf(n){var i=n.getSnapshot;n=n.value;try{var s=i();return!fi(n,s)}catch{return!0}}function Wf(n){var i=Yi(n,1);i!==null&&_i(i,n,1,-1)}function Xf(n){var i=Di();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ns,lastRenderedState:n},i.queue=n,n=n.dispatch=gv.bind(null,jt,n),[i.memoizedState,n]}function Ps(n,i,s,l){return n={tag:n,create:i,destroy:s,deps:l,next:null},i=jt.updateQueue,i===null?(i={lastEffect:null,stores:null},jt.updateQueue=i,i.lastEffect=n.next=n):(s=i.lastEffect,s===null?i.lastEffect=n.next=n:(l=s.next,s.next=n,n.next=l,i.lastEffect=n)),n}function qf(){return li().memoizedState}function Ho(n,i,s,l){var h=Di();jt.flags|=n,h.memoizedState=Ps(1|i,s,void 0,l===void 0?null:l)}function Go(n,i,s,l){var h=li();l=l===void 0?null:l;var p=void 0;if(dn!==null){var w=dn.memoizedState;if(p=w.destroy,l!==null&&Zc(l,w.deps)){h.memoizedState=Ps(i,s,p,l);return}}jt.flags|=n,h.memoizedState=Ps(1|i,s,p,l)}function Yf(n,i){return Ho(8390656,8,n,i)}function tu(n,i){return Go(2048,8,n,i)}function Kf(n,i){return Go(4,2,n,i)}function $f(n,i){return Go(4,4,n,i)}function Zf(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Qf(n,i,s){return s=s!=null?s.concat([n]):null,Go(4,4,Zf.bind(null,i,n),s)}function nu(){}function Jf(n,i){var s=li();i=i===void 0?null:i;var l=s.memoizedState;return l!==null&&i!==null&&Zc(i,l[1])?l[0]:(s.memoizedState=[n,i],n)}function jf(n,i){var s=li();i=i===void 0?null:i;var l=s.memoizedState;return l!==null&&i!==null&&Zc(i,l[1])?l[0]:(n=n(),s.memoizedState=[n,i],n)}function ep(n,i,s){return(Yr&21)===0?(n.baseState&&(n.baseState=!1,Hn=!0),n.memoizedState=s):(fi(s,i)||(s=Ut(),jt.lanes|=s,Kr|=s,n.baseState=!0),i)}function pv(n,i){var s=Ze;Ze=s!==0&&4>s?s:4,n(!0);var l=$c.transition;$c.transition={};try{n(!1),i()}finally{Ze=s,$c.transition=l}}function tp(){return li().memoizedState}function mv(n,i,s){var l=Er(n);if(s={lane:l,action:s,hasEagerState:!1,eagerState:null,next:null},np(n))ip(i,s);else if(s=Lf(n,i,s,l),s!==null){var h=Fn();_i(s,n,l,h),rp(s,i,l)}}function gv(n,i,s){var l=Er(n),h={lane:l,action:s,hasEagerState:!1,eagerState:null,next:null};if(np(n))ip(i,h);else{var p=n.alternate;if(n.lanes===0&&(p===null||p.lanes===0)&&(p=i.lastRenderedReducer,p!==null))try{var w=i.lastRenderedState,O=p(w,s);if(h.hasEagerState=!0,h.eagerState=O,fi(O,w)){var X=i.interleaved;X===null?(h.next=h,Vc(i)):(h.next=X.next,X.next=h),i.interleaved=h;return}}catch{}finally{}s=Lf(n,i,h,l),s!==null&&(h=Fn(),_i(s,n,l,h),rp(s,i,l))}}function np(n){var i=n.alternate;return n===jt||i!==null&&i===jt}function ip(n,i){Cs=zo=!0;var s=n.pending;s===null?i.next=i:(i.next=s.next,s.next=i),n.pending=i}function rp(n,i,s){if((s&4194240)!==0){var l=i.lanes;l&=n.pendingLanes,s|=l,i.lanes=s,un(n,s)}}var Vo={readContext:oi,useCallback:Rn,useContext:Rn,useEffect:Rn,useImperativeHandle:Rn,useInsertionEffect:Rn,useLayoutEffect:Rn,useMemo:Rn,useReducer:Rn,useRef:Rn,useState:Rn,useDebugValue:Rn,useDeferredValue:Rn,useTransition:Rn,useMutableSource:Rn,useSyncExternalStore:Rn,useId:Rn,unstable_isNewReconciler:!1},vv={readContext:oi,useCallback:function(n,i){return Di().memoizedState=[n,i===void 0?null:i],n},useContext:oi,useEffect:Yf,useImperativeHandle:function(n,i,s){return s=s!=null?s.concat([n]):null,Ho(4194308,4,Zf.bind(null,i,n),s)},useLayoutEffect:function(n,i){return Ho(4194308,4,n,i)},useInsertionEffect:function(n,i){return Ho(4,2,n,i)},useMemo:function(n,i){var s=Di();return i=i===void 0?null:i,n=n(),s.memoizedState=[n,i],n},useReducer:function(n,i,s){var l=Di();return i=s!==void 0?s(i):i,l.memoizedState=l.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},l.queue=n,n=n.dispatch=mv.bind(null,jt,n),[l.memoizedState,n]},useRef:function(n){var i=Di();return n={current:n},i.memoizedState=n},useState:Xf,useDebugValue:nu,useDeferredValue:function(n){return Di().memoizedState=n},useTransition:function(){var n=Xf(!1),i=n[0];return n=pv.bind(null,n[1]),Di().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,s){var l=jt,h=Di();if(Kt){if(s===void 0)throw Error(t(407));s=s()}else{if(s=i(),xn===null)throw Error(t(349));(Yr&30)!==0||zf(l,i,s)}h.memoizedState=s;var p={value:s,getSnapshot:i};return h.queue=p,Yf(Gf.bind(null,l,p,n),[n]),l.flags|=2048,Ps(9,Hf.bind(null,l,p,s,i),void 0,null),s},useId:function(){var n=Di(),i=xn.identifierPrefix;if(Kt){var s=qi,l=Xi;s=(l&~(1<<32-ee(l)-1)).toString(32)+s,i=":"+i+"R"+s,s=Rs++,0<s&&(i+="H"+s.toString(32)),i+=":"}else s=fv++,i=":"+i+"r"+s.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},_v={readContext:oi,useCallback:Jf,useContext:oi,useEffect:tu,useImperativeHandle:Qf,useInsertionEffect:Kf,useLayoutEffect:$f,useMemo:jf,useReducer:jc,useRef:qf,useState:function(){return jc(Ns)},useDebugValue:nu,useDeferredValue:function(n){var i=li();return ep(i,dn.memoizedState,n)},useTransition:function(){var n=jc(Ns)[0],i=li().memoizedState;return[n,i]},useMutableSource:kf,useSyncExternalStore:Bf,useId:tp,unstable_isNewReconciler:!1},yv={readContext:oi,useCallback:Jf,useContext:oi,useEffect:tu,useImperativeHandle:Qf,useInsertionEffect:Kf,useLayoutEffect:$f,useMemo:jf,useReducer:eu,useRef:qf,useState:function(){return eu(Ns)},useDebugValue:nu,useDeferredValue:function(n){var i=li();return dn===null?i.memoizedState=n:ep(i,dn.memoizedState,n)},useTransition:function(){var n=eu(Ns)[0],i=li().memoizedState;return[n,i]},useMutableSource:kf,useSyncExternalStore:Bf,useId:tp,unstable_isNewReconciler:!1};function mi(n,i){if(n&&n.defaultProps){i=Z({},i),n=n.defaultProps;for(var s in n)i[s]===void 0&&(i[s]=n[s]);return i}return i}function iu(n,i,s,l){i=n.memoizedState,s=s(l,i),s=s==null?i:Z({},i,s),n.memoizedState=s,n.lanes===0&&(n.updateQueue.baseState=s)}var Wo={isMounted:function(n){return(n=n._reactInternals)?bi(n)===n:!1},enqueueSetState:function(n,i,s){n=n._reactInternals;var l=Fn(),h=Er(n),p=Ki(l,h);p.payload=i,s!=null&&(p.callback=s),i=_r(n,p,h),i!==null&&(_i(i,n,h,l),Fo(i,n,h))},enqueueReplaceState:function(n,i,s){n=n._reactInternals;var l=Fn(),h=Er(n),p=Ki(l,h);p.tag=1,p.payload=i,s!=null&&(p.callback=s),i=_r(n,p,h),i!==null&&(_i(i,n,h,l),Fo(i,n,h))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var s=Fn(),l=Er(n),h=Ki(s,l);h.tag=2,i!=null&&(h.callback=i),i=_r(n,h,l),i!==null&&(_i(i,n,l,s),Fo(i,n,l))}};function ap(n,i,s,l,h,p,w){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(l,p,w):i.prototype&&i.prototype.isPureReactComponent?!vs(s,l)||!vs(h,p):!0}function sp(n,i,s){var l=!1,h=mr,p=i.contextType;return typeof p=="object"&&p!==null?p=oi(p):(h=zn(i)?Gr:Cn.current,l=i.contextTypes,p=(l=l!=null)?Sa(n,h):mr),i=new i(s,p),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Wo,n.stateNode=i,i._reactInternals=n,l&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=h,n.__reactInternalMemoizedMaskedChildContext=p),i}function op(n,i,s,l){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(s,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(s,l),i.state!==n&&Wo.enqueueReplaceState(i,i.state,null)}function ru(n,i,s,l){var h=n.stateNode;h.props=s,h.state=n.memoizedState,h.refs={},Wc(n);var p=i.contextType;typeof p=="object"&&p!==null?h.context=oi(p):(p=zn(i)?Gr:Cn.current,h.context=Sa(n,p)),h.state=n.memoizedState,p=i.getDerivedStateFromProps,typeof p=="function"&&(iu(n,i,p,s),h.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(i=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),i!==h.state&&Wo.enqueueReplaceState(h,h.state,null),Oo(n,s,h,l),h.state=n.memoizedState),typeof h.componentDidMount=="function"&&(n.flags|=4194308)}function Ra(n,i){try{var s="",l=i;do s+=ve(l),l=l.return;while(l);var h=s}catch(p){h=`
Error generating stack: `+p.message+`
`+p.stack}return{value:n,source:i,stack:h,digest:null}}function au(n,i,s){return{value:n,source:null,stack:s??null,digest:i??null}}function su(n,i){try{console.error(i.value)}catch(s){setTimeout(function(){throw s})}}var xv=typeof WeakMap=="function"?WeakMap:Map;function lp(n,i,s){s=Ki(-1,s),s.tag=3,s.payload={element:null};var l=i.value;return s.callback=function(){Qo||(Qo=!0,Su=l),su(n,i)},s}function cp(n,i,s){s=Ki(-1,s),s.tag=3;var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var h=i.value;s.payload=function(){return l(h)},s.callback=function(){su(n,i)}}var p=n.stateNode;return p!==null&&typeof p.componentDidCatch=="function"&&(s.callback=function(){su(n,i),typeof l!="function"&&(xr===null?xr=new Set([this]):xr.add(this));var w=i.stack;this.componentDidCatch(i.value,{componentStack:w!==null?w:""})}),s}function up(n,i,s){var l=n.pingCache;if(l===null){l=n.pingCache=new xv;var h=new Set;l.set(i,h)}else h=l.get(i),h===void 0&&(h=new Set,l.set(i,h));h.has(s)||(h.add(s),n=Iv.bind(null,n,i,s),i.then(n,n))}function hp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function dp(n,i,s,l,h){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,s.flags|=131072,s.flags&=-52805,s.tag===1&&(s.alternate===null?s.tag=17:(i=Ki(-1,1),i.tag=2,_r(s,i,1))),s.lanes|=1),n):(n.flags|=65536,n.lanes=h,n)}var Sv=C.ReactCurrentOwner,Hn=!1;function Un(n,i,s,l){i.child=n===null?Df(i,null,s,l):wa(i,n.child,s,l)}function fp(n,i,s,l,h){s=s.render;var p=i.ref;return Aa(i,h),l=Qc(n,i,s,l,p,h),s=Jc(),n!==null&&!Hn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~h,$i(n,i,h)):(Kt&&s&&Ic(i),i.flags|=1,Un(n,i,l,h),i.child)}function pp(n,i,s,l,h){if(n===null){var p=s.type;return typeof p=="function"&&!Cu(p)&&p.defaultProps===void 0&&s.compare===null&&s.defaultProps===void 0?(i.tag=15,i.type=p,mp(n,i,p,l,h)):(n=il(s.type,null,l,i,i.mode,h),n.ref=i.ref,n.return=i,i.child=n)}if(p=n.child,(n.lanes&h)===0){var w=p.memoizedProps;if(s=s.compare,s=s!==null?s:vs,s(w,l)&&n.ref===i.ref)return $i(n,i,h)}return i.flags|=1,n=Tr(p,l),n.ref=i.ref,n.return=i,i.child=n}function mp(n,i,s,l,h){if(n!==null){var p=n.memoizedProps;if(vs(p,l)&&n.ref===i.ref)if(Hn=!1,i.pendingProps=l=p,(n.lanes&h)!==0)(n.flags&131072)!==0&&(Hn=!0);else return i.lanes=n.lanes,$i(n,i,h)}return ou(n,i,s,l,h)}function gp(n,i,s){var l=i.pendingProps,h=l.children,p=n!==null?n.memoizedState:null;if(l.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},zt(Pa,jn),jn|=s;else{if((s&1073741824)===0)return n=p!==null?p.baseLanes|s:s,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,zt(Pa,jn),jn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},l=p!==null?p.baseLanes:s,zt(Pa,jn),jn|=l}else p!==null?(l=p.baseLanes|s,i.memoizedState=null):l=s,zt(Pa,jn),jn|=l;return Un(n,i,h,s),i.child}function vp(n,i){var s=i.ref;(n===null&&s!==null||n!==null&&n.ref!==s)&&(i.flags|=512,i.flags|=2097152)}function ou(n,i,s,l,h){var p=zn(s)?Gr:Cn.current;return p=Sa(i,p),Aa(i,h),s=Qc(n,i,s,l,p,h),l=Jc(),n!==null&&!Hn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~h,$i(n,i,h)):(Kt&&l&&Ic(i),i.flags|=1,Un(n,i,s,h),i.child)}function _p(n,i,s,l,h){if(zn(s)){var p=!0;Co(i)}else p=!1;if(Aa(i,h),i.stateNode===null)qo(n,i),sp(i,s,l),ru(i,s,l,h),l=!0;else if(n===null){var w=i.stateNode,O=i.memoizedProps;w.props=O;var X=w.context,he=s.contextType;typeof he=="object"&&he!==null?he=oi(he):(he=zn(s)?Gr:Cn.current,he=Sa(i,he));var xe=s.getDerivedStateFromProps,Te=typeof xe=="function"||typeof w.getSnapshotBeforeUpdate=="function";Te||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(O!==l||X!==he)&&op(i,w,l,he),vr=!1;var ye=i.memoizedState;w.state=ye,Oo(i,l,w,h),X=i.memoizedState,O!==l||ye!==X||Bn.current||vr?(typeof xe=="function"&&(iu(i,s,xe,l),X=i.memoizedState),(O=vr||ap(i,s,O,l,ye,X,he))?(Te||typeof w.UNSAFE_componentWillMount!="function"&&typeof w.componentWillMount!="function"||(typeof w.componentWillMount=="function"&&w.componentWillMount(),typeof w.UNSAFE_componentWillMount=="function"&&w.UNSAFE_componentWillMount()),typeof w.componentDidMount=="function"&&(i.flags|=4194308)):(typeof w.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=X),w.props=l,w.state=X,w.context=he,l=O):(typeof w.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{w=i.stateNode,If(n,i),O=i.memoizedProps,he=i.type===i.elementType?O:mi(i.type,O),w.props=he,Te=i.pendingProps,ye=w.context,X=s.contextType,typeof X=="object"&&X!==null?X=oi(X):(X=zn(s)?Gr:Cn.current,X=Sa(i,X));var He=s.getDerivedStateFromProps;(xe=typeof He=="function"||typeof w.getSnapshotBeforeUpdate=="function")||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(O!==Te||ye!==X)&&op(i,w,l,X),vr=!1,ye=i.memoizedState,w.state=ye,Oo(i,l,w,h);var Ye=i.memoizedState;O!==Te||ye!==Ye||Bn.current||vr?(typeof He=="function"&&(iu(i,s,He,l),Ye=i.memoizedState),(he=vr||ap(i,s,he,l,ye,Ye,X)||!1)?(xe||typeof w.UNSAFE_componentWillUpdate!="function"&&typeof w.componentWillUpdate!="function"||(typeof w.componentWillUpdate=="function"&&w.componentWillUpdate(l,Ye,X),typeof w.UNSAFE_componentWillUpdate=="function"&&w.UNSAFE_componentWillUpdate(l,Ye,X)),typeof w.componentDidUpdate=="function"&&(i.flags|=4),typeof w.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof w.componentDidUpdate!="function"||O===n.memoizedProps&&ye===n.memoizedState||(i.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&ye===n.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=Ye),w.props=l,w.state=Ye,w.context=X,l=he):(typeof w.componentDidUpdate!="function"||O===n.memoizedProps&&ye===n.memoizedState||(i.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&ye===n.memoizedState||(i.flags|=1024),l=!1)}return lu(n,i,s,l,p,h)}function lu(n,i,s,l,h,p){vp(n,i);var w=(i.flags&128)!==0;if(!l&&!w)return h&&Mf(i,s,!1),$i(n,i,p);l=i.stateNode,Sv.current=i;var O=w&&typeof s.getDerivedStateFromError!="function"?null:l.render();return i.flags|=1,n!==null&&w?(i.child=wa(i,n.child,null,p),i.child=wa(i,null,O,p)):Un(n,i,O,p),i.memoizedState=l.state,h&&Mf(i,s,!0),i.child}function yp(n){var i=n.stateNode;i.pendingContext?Sf(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Sf(n,i.context,!1),Xc(n,i.containerInfo)}function xp(n,i,s,l,h){return Ta(),kc(h),i.flags|=256,Un(n,i,s,l),i.child}var cu={dehydrated:null,treeContext:null,retryLane:0};function uu(n){return{baseLanes:n,cachePool:null,transitions:null}}function Sp(n,i,s){var l=i.pendingProps,h=Jt.current,p=!1,w=(i.flags&128)!==0,O;if((O=w)||(O=n!==null&&n.memoizedState===null?!1:(h&2)!==0),O?(p=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(h|=1),zt(Jt,h&1),n===null)return Oc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(w=l.children,n=l.fallback,p?(l=i.mode,p=i.child,w={mode:"hidden",children:w},(l&1)===0&&p!==null?(p.childLanes=0,p.pendingProps=w):p=rl(w,l,0,null),n=Jr(n,l,s,null),p.return=i,n.return=i,p.sibling=n,i.child=p,i.child.memoizedState=uu(s),i.memoizedState=cu,n):hu(i,w));if(h=n.memoizedState,h!==null&&(O=h.dehydrated,O!==null))return Ev(n,i,w,l,O,h,s);if(p){p=l.fallback,w=i.mode,h=n.child,O=h.sibling;var X={mode:"hidden",children:l.children};return(w&1)===0&&i.child!==h?(l=i.child,l.childLanes=0,l.pendingProps=X,i.deletions=null):(l=Tr(h,X),l.subtreeFlags=h.subtreeFlags&14680064),O!==null?p=Tr(O,p):(p=Jr(p,w,s,null),p.flags|=2),p.return=i,l.return=i,l.sibling=p,i.child=l,l=p,p=i.child,w=n.child.memoizedState,w=w===null?uu(s):{baseLanes:w.baseLanes|s,cachePool:null,transitions:w.transitions},p.memoizedState=w,p.childLanes=n.childLanes&~s,i.memoizedState=cu,l}return p=n.child,n=p.sibling,l=Tr(p,{mode:"visible",children:l.children}),(i.mode&1)===0&&(l.lanes=s),l.return=i,l.sibling=null,n!==null&&(s=i.deletions,s===null?(i.deletions=[n],i.flags|=16):s.push(n)),i.child=l,i.memoizedState=null,l}function hu(n,i){return i=rl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Xo(n,i,s,l){return l!==null&&kc(l),wa(i,n.child,null,s),n=hu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function Ev(n,i,s,l,h,p,w){if(s)return i.flags&256?(i.flags&=-257,l=au(Error(t(422))),Xo(n,i,w,l)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(p=l.fallback,h=i.mode,l=rl({mode:"visible",children:l.children},h,0,null),p=Jr(p,h,w,null),p.flags|=2,l.return=i,p.return=i,l.sibling=p,i.child=l,(i.mode&1)!==0&&wa(i,n.child,null,w),i.child.memoizedState=uu(w),i.memoizedState=cu,p);if((i.mode&1)===0)return Xo(n,i,w,null);if(h.data==="$!"){if(l=h.nextSibling&&h.nextSibling.dataset,l)var O=l.dgst;return l=O,p=Error(t(419)),l=au(p,l,void 0),Xo(n,i,w,l)}if(O=(w&n.childLanes)!==0,Hn||O){if(l=xn,l!==null){switch(w&-w){case 4:h=2;break;case 16:h=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:h=32;break;case 536870912:h=268435456;break;default:h=0}h=(h&(l.suspendedLanes|w))!==0?0:h,h!==0&&h!==p.retryLane&&(p.retryLane=h,Yi(n,h),_i(l,n,h,-1))}return Au(),l=au(Error(t(421))),Xo(n,i,w,l)}return h.data==="$?"?(i.flags|=128,i.child=n.child,i=Uv.bind(null,n),h._reactRetry=i,null):(n=p.treeContext,Jn=fr(h.nextSibling),Qn=i,Kt=!0,pi=null,n!==null&&(ai[si++]=Xi,ai[si++]=qi,ai[si++]=Vr,Xi=n.id,qi=n.overflow,Vr=i),i=hu(i,l.children),i.flags|=4096,i)}function Ep(n,i,s){n.lanes|=i;var l=n.alternate;l!==null&&(l.lanes|=i),Gc(n.return,i,s)}function du(n,i,s,l,h){var p=n.memoizedState;p===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:s,tailMode:h}:(p.isBackwards=i,p.rendering=null,p.renderingStartTime=0,p.last=l,p.tail=s,p.tailMode=h)}function Mp(n,i,s){var l=i.pendingProps,h=l.revealOrder,p=l.tail;if(Un(n,i,l.children,s),l=Jt.current,(l&2)!==0)l=l&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Ep(n,s,i);else if(n.tag===19)Ep(n,s,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}l&=1}if(zt(Jt,l),(i.mode&1)===0)i.memoizedState=null;else switch(h){case"forwards":for(s=i.child,h=null;s!==null;)n=s.alternate,n!==null&&ko(n)===null&&(h=s),s=s.sibling;s=h,s===null?(h=i.child,i.child=null):(h=s.sibling,s.sibling=null),du(i,!1,h,s,p);break;case"backwards":for(s=null,h=i.child,i.child=null;h!==null;){if(n=h.alternate,n!==null&&ko(n)===null){i.child=h;break}n=h.sibling,h.sibling=s,s=h,h=n}du(i,!0,s,null,p);break;case"together":du(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function qo(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function $i(n,i,s){if(n!==null&&(i.dependencies=n.dependencies),Kr|=i.lanes,(s&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,s=Tr(n,n.pendingProps),i.child=s,s.return=i;n.sibling!==null;)n=n.sibling,s=s.sibling=Tr(n,n.pendingProps),s.return=i;s.sibling=null}return i.child}function Mv(n,i,s){switch(i.tag){case 3:yp(i),Ta();break;case 5:Of(i);break;case 1:zn(i.type)&&Co(i);break;case 4:Xc(i,i.stateNode.containerInfo);break;case 10:var l=i.type._context,h=i.memoizedProps.value;zt(Io,l._currentValue),l._currentValue=h;break;case 13:if(l=i.memoizedState,l!==null)return l.dehydrated!==null?(zt(Jt,Jt.current&1),i.flags|=128,null):(s&i.child.childLanes)!==0?Sp(n,i,s):(zt(Jt,Jt.current&1),n=$i(n,i,s),n!==null?n.sibling:null);zt(Jt,Jt.current&1);break;case 19:if(l=(s&i.childLanes)!==0,(n.flags&128)!==0){if(l)return Mp(n,i,s);i.flags|=128}if(h=i.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),zt(Jt,Jt.current),l)break;return null;case 22:case 23:return i.lanes=0,gp(n,i,s)}return $i(n,i,s)}var Tp,fu,wp,bp;Tp=function(n,i){for(var s=i.child;s!==null;){if(s.tag===5||s.tag===6)n.appendChild(s.stateNode);else if(s.tag!==4&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return;s=s.return}s.sibling.return=s.return,s=s.sibling}},fu=function(){},wp=function(n,i,s,l){var h=n.memoizedProps;if(h!==l){n=i.stateNode,qr(Pi.current);var p=null;switch(s){case"input":h=te(n,h),l=te(n,l),p=[];break;case"select":h=Z({},h,{value:void 0}),l=Z({},l,{value:void 0}),p=[];break;case"textarea":h=Xt(n,h),l=Xt(n,l),p=[];break;default:typeof h.onClick!="function"&&typeof l.onClick=="function"&&(n.onclick=wo)}ge(s,l);var w;s=null;for(he in h)if(!l.hasOwnProperty(he)&&h.hasOwnProperty(he)&&h[he]!=null)if(he==="style"){var O=h[he];for(w in O)O.hasOwnProperty(w)&&(s||(s={}),s[w]="")}else he!=="dangerouslySetInnerHTML"&&he!=="children"&&he!=="suppressContentEditableWarning"&&he!=="suppressHydrationWarning"&&he!=="autoFocus"&&(o.hasOwnProperty(he)?p||(p=[]):(p=p||[]).push(he,null));for(he in l){var X=l[he];if(O=h!=null?h[he]:void 0,l.hasOwnProperty(he)&&X!==O&&(X!=null||O!=null))if(he==="style")if(O){for(w in O)!O.hasOwnProperty(w)||X&&X.hasOwnProperty(w)||(s||(s={}),s[w]="");for(w in X)X.hasOwnProperty(w)&&O[w]!==X[w]&&(s||(s={}),s[w]=X[w])}else s||(p||(p=[]),p.push(he,s)),s=X;else he==="dangerouslySetInnerHTML"?(X=X?X.__html:void 0,O=O?O.__html:void 0,X!=null&&O!==X&&(p=p||[]).push(he,X)):he==="children"?typeof X!="string"&&typeof X!="number"||(p=p||[]).push(he,""+X):he!=="suppressContentEditableWarning"&&he!=="suppressHydrationWarning"&&(o.hasOwnProperty(he)?(X!=null&&he==="onScroll"&&Vt("scroll",n),p||O===X||(p=[])):(p=p||[]).push(he,X))}s&&(p=p||[]).push("style",s);var he=p;(i.updateQueue=he)&&(i.flags|=4)}},bp=function(n,i,s,l){s!==l&&(i.flags|=4)};function Ds(n,i){if(!Kt)switch(n.tailMode){case"hidden":i=n.tail;for(var s=null;i!==null;)i.alternate!==null&&(s=i),i=i.sibling;s===null?n.tail=null:s.sibling=null;break;case"collapsed":s=n.tail;for(var l=null;s!==null;)s.alternate!==null&&(l=s),s=s.sibling;l===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:l.sibling=null}}function Nn(n){var i=n.alternate!==null&&n.alternate.child===n.child,s=0,l=0;if(i)for(var h=n.child;h!==null;)s|=h.lanes|h.childLanes,l|=h.subtreeFlags&14680064,l|=h.flags&14680064,h.return=n,h=h.sibling;else for(h=n.child;h!==null;)s|=h.lanes|h.childLanes,l|=h.subtreeFlags,l|=h.flags,h.return=n,h=h.sibling;return n.subtreeFlags|=l,n.childLanes=s,i}function Tv(n,i,s){var l=i.pendingProps;switch(Uc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Nn(i),null;case 1:return zn(i.type)&&Ao(),Nn(i),null;case 3:return l=i.stateNode,Ca(),Wt(Bn),Wt(Cn),Kc(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(n===null||n.child===null)&&(Do(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,pi!==null&&(Tu(pi),pi=null))),fu(n,i),Nn(i),null;case 5:qc(i);var h=qr(As.current);if(s=i.type,n!==null&&i.stateNode!=null)wp(n,i,s,l,h),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!l){if(i.stateNode===null)throw Error(t(166));return Nn(i),null}if(n=qr(Pi.current),Do(i)){l=i.stateNode,s=i.type;var p=i.memoizedProps;switch(l[Ni]=i,l[Es]=p,n=(i.mode&1)!==0,s){case"dialog":Vt("cancel",l),Vt("close",l);break;case"iframe":case"object":case"embed":Vt("load",l);break;case"video":case"audio":for(h=0;h<ys.length;h++)Vt(ys[h],l);break;case"source":Vt("error",l);break;case"img":case"image":case"link":Vt("error",l),Vt("load",l);break;case"details":Vt("toggle",l);break;case"input":Je(l,p),Vt("invalid",l);break;case"select":l._wrapperState={wasMultiple:!!p.multiple},Vt("invalid",l);break;case"textarea":cn(l,p),Vt("invalid",l)}ge(s,p),h=null;for(var w in p)if(p.hasOwnProperty(w)){var O=p[w];w==="children"?typeof O=="string"?l.textContent!==O&&(p.suppressHydrationWarning!==!0&&To(l.textContent,O,n),h=["children",O]):typeof O=="number"&&l.textContent!==""+O&&(p.suppressHydrationWarning!==!0&&To(l.textContent,O,n),h=["children",""+O]):o.hasOwnProperty(w)&&O!=null&&w==="onScroll"&&Vt("scroll",l)}switch(s){case"input":tt(l),vt(l,p,!0);break;case"textarea":tt(l),In(l);break;case"select":case"option":break;default:typeof p.onClick=="function"&&(l.onclick=wo)}l=h,i.updateQueue=l,l!==null&&(i.flags|=4)}else{w=h.nodeType===9?h:h.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=kt(s)),n==="http://www.w3.org/1999/xhtml"?s==="script"?(n=w.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof l.is=="string"?n=w.createElement(s,{is:l.is}):(n=w.createElement(s),s==="select"&&(w=n,l.multiple?w.multiple=!0:l.size&&(w.size=l.size))):n=w.createElementNS(n,s),n[Ni]=i,n[Es]=l,Tp(n,i,!1,!1),i.stateNode=n;e:{switch(w=Re(s,l),s){case"dialog":Vt("cancel",n),Vt("close",n),h=l;break;case"iframe":case"object":case"embed":Vt("load",n),h=l;break;case"video":case"audio":for(h=0;h<ys.length;h++)Vt(ys[h],n);h=l;break;case"source":Vt("error",n),h=l;break;case"img":case"image":case"link":Vt("error",n),Vt("load",n),h=l;break;case"details":Vt("toggle",n),h=l;break;case"input":Je(n,l),h=te(n,l),Vt("invalid",n);break;case"option":h=l;break;case"select":n._wrapperState={wasMultiple:!!l.multiple},h=Z({},l,{value:void 0}),Vt("invalid",n);break;case"textarea":cn(n,l),h=Xt(n,l),Vt("invalid",n);break;default:h=l}ge(s,h),O=h;for(p in O)if(O.hasOwnProperty(p)){var X=O[p];p==="style"?ae(n,X):p==="dangerouslySetInnerHTML"?(X=X?X.__html:void 0,X!=null&&tn(n,X)):p==="children"?typeof X=="string"?(s!=="textarea"||X!=="")&&et(n,X):typeof X=="number"&&et(n,""+X):p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&p!=="autoFocus"&&(o.hasOwnProperty(p)?X!=null&&p==="onScroll"&&Vt("scroll",n):X!=null&&k(n,p,X,w))}switch(s){case"input":tt(n),vt(n,l,!1);break;case"textarea":tt(n),In(n);break;case"option":l.value!=null&&n.setAttribute("value",""+_e(l.value));break;case"select":n.multiple=!!l.multiple,p=l.value,p!=null?Gt(n,!!l.multiple,p,!1):l.defaultValue!=null&&Gt(n,!!l.multiple,l.defaultValue,!0);break;default:typeof h.onClick=="function"&&(n.onclick=wo)}switch(s){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}}l&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Nn(i),null;case 6:if(n&&i.stateNode!=null)bp(n,i,n.memoizedProps,l);else{if(typeof l!="string"&&i.stateNode===null)throw Error(t(166));if(s=qr(As.current),qr(Pi.current),Do(i)){if(l=i.stateNode,s=i.memoizedProps,l[Ni]=i,(p=l.nodeValue!==s)&&(n=Qn,n!==null))switch(n.tag){case 3:To(l.nodeValue,s,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&To(l.nodeValue,s,(n.mode&1)!==0)}p&&(i.flags|=4)}else l=(s.nodeType===9?s:s.ownerDocument).createTextNode(l),l[Ni]=i,i.stateNode=l}return Nn(i),null;case 13:if(Wt(Jt),l=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Kt&&Jn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Rf(),Ta(),i.flags|=98560,p=!1;else if(p=Do(i),l!==null&&l.dehydrated!==null){if(n===null){if(!p)throw Error(t(318));if(p=i.memoizedState,p=p!==null?p.dehydrated:null,!p)throw Error(t(317));p[Ni]=i}else Ta(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Nn(i),p=!1}else pi!==null&&(Tu(pi),pi=null),p=!0;if(!p)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=s,i):(l=l!==null,l!==(n!==null&&n.memoizedState!==null)&&l&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Jt.current&1)!==0?fn===0&&(fn=3):Au())),i.updateQueue!==null&&(i.flags|=4),Nn(i),null);case 4:return Ca(),fu(n,i),n===null&&xs(i.stateNode.containerInfo),Nn(i),null;case 10:return Hc(i.type._context),Nn(i),null;case 17:return zn(i.type)&&Ao(),Nn(i),null;case 19:if(Wt(Jt),p=i.memoizedState,p===null)return Nn(i),null;if(l=(i.flags&128)!==0,w=p.rendering,w===null)if(l)Ds(p,!1);else{if(fn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(w=ko(n),w!==null){for(i.flags|=128,Ds(p,!1),l=w.updateQueue,l!==null&&(i.updateQueue=l,i.flags|=4),i.subtreeFlags=0,l=s,s=i.child;s!==null;)p=s,n=l,p.flags&=14680066,w=p.alternate,w===null?(p.childLanes=0,p.lanes=n,p.child=null,p.subtreeFlags=0,p.memoizedProps=null,p.memoizedState=null,p.updateQueue=null,p.dependencies=null,p.stateNode=null):(p.childLanes=w.childLanes,p.lanes=w.lanes,p.child=w.child,p.subtreeFlags=0,p.deletions=null,p.memoizedProps=w.memoizedProps,p.memoizedState=w.memoizedState,p.updateQueue=w.updateQueue,p.type=w.type,n=w.dependencies,p.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),s=s.sibling;return zt(Jt,Jt.current&1|2),i.child}n=n.sibling}p.tail!==null&&qt()>Da&&(i.flags|=128,l=!0,Ds(p,!1),i.lanes=4194304)}else{if(!l)if(n=ko(w),n!==null){if(i.flags|=128,l=!0,s=n.updateQueue,s!==null&&(i.updateQueue=s,i.flags|=4),Ds(p,!0),p.tail===null&&p.tailMode==="hidden"&&!w.alternate&&!Kt)return Nn(i),null}else 2*qt()-p.renderingStartTime>Da&&s!==1073741824&&(i.flags|=128,l=!0,Ds(p,!1),i.lanes=4194304);p.isBackwards?(w.sibling=i.child,i.child=w):(s=p.last,s!==null?s.sibling=w:i.child=w,p.last=w)}return p.tail!==null?(i=p.tail,p.rendering=i,p.tail=i.sibling,p.renderingStartTime=qt(),i.sibling=null,s=Jt.current,zt(Jt,l?s&1|2:s&1),i):(Nn(i),null);case 22:case 23:return bu(),l=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==l&&(i.flags|=8192),l&&(i.mode&1)!==0?(jn&1073741824)!==0&&(Nn(i),i.subtreeFlags&6&&(i.flags|=8192)):Nn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function wv(n,i){switch(Uc(i),i.tag){case 1:return zn(i.type)&&Ao(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Ca(),Wt(Bn),Wt(Cn),Kc(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return qc(i),null;case 13:if(Wt(Jt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ta()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Wt(Jt),null;case 4:return Ca(),null;case 10:return Hc(i.type._context),null;case 22:case 23:return bu(),null;case 24:return null;default:return null}}var Yo=!1,Pn=!1,bv=typeof WeakSet=="function"?WeakSet:Set,Ve=null;function Na(n,i){var s=n.ref;if(s!==null)if(typeof s=="function")try{s(null)}catch(l){rn(n,i,l)}else s.current=null}function pu(n,i,s){try{s()}catch(l){rn(n,i,l)}}var Ap=!1;function Av(n,i){if(bc=fo,n=af(),_c(n)){if("selectionStart"in n)var s={start:n.selectionStart,end:n.selectionEnd};else e:{s=(s=n.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var h=l.anchorOffset,p=l.focusNode;l=l.focusOffset;try{s.nodeType,p.nodeType}catch{s=null;break e}var w=0,O=-1,X=-1,he=0,xe=0,Te=n,ye=null;t:for(;;){for(var He;Te!==s||h!==0&&Te.nodeType!==3||(O=w+h),Te!==p||l!==0&&Te.nodeType!==3||(X=w+l),Te.nodeType===3&&(w+=Te.nodeValue.length),(He=Te.firstChild)!==null;)ye=Te,Te=He;for(;;){if(Te===n)break t;if(ye===s&&++he===h&&(O=w),ye===p&&++xe===l&&(X=w),(He=Te.nextSibling)!==null)break;Te=ye,ye=Te.parentNode}Te=He}s=O===-1||X===-1?null:{start:O,end:X}}else s=null}s=s||{start:0,end:0}}else s=null;for(Ac={focusedElem:n,selectionRange:s},fo=!1,Ve=i;Ve!==null;)if(i=Ve,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Ve=n;else for(;Ve!==null;){i=Ve;try{var Ye=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Ye!==null){var Ke=Ye.memoizedProps,sn=Ye.memoizedState,se=i.stateNode,Y=se.getSnapshotBeforeUpdate(i.elementType===i.type?Ke:mi(i.type,Ke),sn);se.__reactInternalSnapshotBeforeUpdate=Y}break;case 3:var ce=i.stateNode.containerInfo;ce.nodeType===1?ce.textContent="":ce.nodeType===9&&ce.documentElement&&ce.removeChild(ce.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ae){rn(i,i.return,Ae)}if(n=i.sibling,n!==null){n.return=i.return,Ve=n;break}Ve=i.return}return Ye=Ap,Ap=!1,Ye}function Ls(n,i,s){var l=i.updateQueue;if(l=l!==null?l.lastEffect:null,l!==null){var h=l=l.next;do{if((h.tag&n)===n){var p=h.destroy;h.destroy=void 0,p!==void 0&&pu(i,s,p)}h=h.next}while(h!==l)}}function Ko(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var s=i=i.next;do{if((s.tag&n)===n){var l=s.create;s.destroy=l()}s=s.next}while(s!==i)}}function mu(n){var i=n.ref;if(i!==null){var s=n.stateNode;switch(n.tag){case 5:n=s;break;default:n=s}typeof i=="function"?i(n):i.current=n}}function Cp(n){var i=n.alternate;i!==null&&(n.alternate=null,Cp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ni],delete i[Es],delete i[Pc],delete i[cv],delete i[uv])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Rp(n){return n.tag===5||n.tag===3||n.tag===4}function Np(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Rp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function gu(n,i,s){var l=n.tag;if(l===5||l===6)n=n.stateNode,i?s.nodeType===8?s.parentNode.insertBefore(n,i):s.insertBefore(n,i):(s.nodeType===8?(i=s.parentNode,i.insertBefore(n,s)):(i=s,i.appendChild(n)),s=s._reactRootContainer,s!=null||i.onclick!==null||(i.onclick=wo));else if(l!==4&&(n=n.child,n!==null))for(gu(n,i,s),n=n.sibling;n!==null;)gu(n,i,s),n=n.sibling}function vu(n,i,s){var l=n.tag;if(l===5||l===6)n=n.stateNode,i?s.insertBefore(n,i):s.appendChild(n);else if(l!==4&&(n=n.child,n!==null))for(vu(n,i,s),n=n.sibling;n!==null;)vu(n,i,s),n=n.sibling}var Mn=null,gi=!1;function yr(n,i,s){for(s=s.child;s!==null;)Pp(n,i,s),s=s.sibling}function Pp(n,i,s){if(le&&typeof le.onCommitFiberUnmount=="function")try{le.onCommitFiberUnmount(W,s)}catch{}switch(s.tag){case 5:Pn||Na(s,i);case 6:var l=Mn,h=gi;Mn=null,yr(n,i,s),Mn=l,gi=h,Mn!==null&&(gi?(n=Mn,s=s.stateNode,n.nodeType===8?n.parentNode.removeChild(s):n.removeChild(s)):Mn.removeChild(s.stateNode));break;case 18:Mn!==null&&(gi?(n=Mn,s=s.stateNode,n.nodeType===8?Nc(n.parentNode,s):n.nodeType===1&&Nc(n,s),hs(n)):Nc(Mn,s.stateNode));break;case 4:l=Mn,h=gi,Mn=s.stateNode.containerInfo,gi=!0,yr(n,i,s),Mn=l,gi=h;break;case 0:case 11:case 14:case 15:if(!Pn&&(l=s.updateQueue,l!==null&&(l=l.lastEffect,l!==null))){h=l=l.next;do{var p=h,w=p.destroy;p=p.tag,w!==void 0&&((p&2)!==0||(p&4)!==0)&&pu(s,i,w),h=h.next}while(h!==l)}yr(n,i,s);break;case 1:if(!Pn&&(Na(s,i),l=s.stateNode,typeof l.componentWillUnmount=="function"))try{l.props=s.memoizedProps,l.state=s.memoizedState,l.componentWillUnmount()}catch(O){rn(s,i,O)}yr(n,i,s);break;case 21:yr(n,i,s);break;case 22:s.mode&1?(Pn=(l=Pn)||s.memoizedState!==null,yr(n,i,s),Pn=l):yr(n,i,s);break;default:yr(n,i,s)}}function Dp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var s=n.stateNode;s===null&&(s=n.stateNode=new bv),i.forEach(function(l){var h=Fv.bind(null,n,l);s.has(l)||(s.add(l),l.then(h,h))})}}function vi(n,i){var s=i.deletions;if(s!==null)for(var l=0;l<s.length;l++){var h=s[l];try{var p=n,w=i,O=w;e:for(;O!==null;){switch(O.tag){case 5:Mn=O.stateNode,gi=!1;break e;case 3:Mn=O.stateNode.containerInfo,gi=!0;break e;case 4:Mn=O.stateNode.containerInfo,gi=!0;break e}O=O.return}if(Mn===null)throw Error(t(160));Pp(p,w,h),Mn=null,gi=!1;var X=h.alternate;X!==null&&(X.return=null),h.return=null}catch(he){rn(h,i,he)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Lp(i,n),i=i.sibling}function Lp(n,i){var s=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(vi(i,n),Li(n),l&4){try{Ls(3,n,n.return),Ko(3,n)}catch(Ke){rn(n,n.return,Ke)}try{Ls(5,n,n.return)}catch(Ke){rn(n,n.return,Ke)}}break;case 1:vi(i,n),Li(n),l&512&&s!==null&&Na(s,s.return);break;case 5:if(vi(i,n),Li(n),l&512&&s!==null&&Na(s,s.return),n.flags&32){var h=n.stateNode;try{et(h,"")}catch(Ke){rn(n,n.return,Ke)}}if(l&4&&(h=n.stateNode,h!=null)){var p=n.memoizedProps,w=s!==null?s.memoizedProps:p,O=n.type,X=n.updateQueue;if(n.updateQueue=null,X!==null)try{O==="input"&&p.type==="radio"&&p.name!=null&&ot(h,p),Re(O,w);var he=Re(O,p);for(w=0;w<X.length;w+=2){var xe=X[w],Te=X[w+1];xe==="style"?ae(h,Te):xe==="dangerouslySetInnerHTML"?tn(h,Te):xe==="children"?et(h,Te):k(h,xe,Te,he)}switch(O){case"input":gt(h,p);break;case"textarea":q(h,p);break;case"select":var ye=h._wrapperState.wasMultiple;h._wrapperState.wasMultiple=!!p.multiple;var He=p.value;He!=null?Gt(h,!!p.multiple,He,!1):ye!==!!p.multiple&&(p.defaultValue!=null?Gt(h,!!p.multiple,p.defaultValue,!0):Gt(h,!!p.multiple,p.multiple?[]:"",!1))}h[Es]=p}catch(Ke){rn(n,n.return,Ke)}}break;case 6:if(vi(i,n),Li(n),l&4){if(n.stateNode===null)throw Error(t(162));h=n.stateNode,p=n.memoizedProps;try{h.nodeValue=p}catch(Ke){rn(n,n.return,Ke)}}break;case 3:if(vi(i,n),Li(n),l&4&&s!==null&&s.memoizedState.isDehydrated)try{hs(i.containerInfo)}catch(Ke){rn(n,n.return,Ke)}break;case 4:vi(i,n),Li(n);break;case 13:vi(i,n),Li(n),h=n.child,h.flags&8192&&(p=h.memoizedState!==null,h.stateNode.isHidden=p,!p||h.alternate!==null&&h.alternate.memoizedState!==null||(xu=qt())),l&4&&Dp(n);break;case 22:if(xe=s!==null&&s.memoizedState!==null,n.mode&1?(Pn=(he=Pn)||xe,vi(i,n),Pn=he):vi(i,n),Li(n),l&8192){if(he=n.memoizedState!==null,(n.stateNode.isHidden=he)&&!xe&&(n.mode&1)!==0)for(Ve=n,xe=n.child;xe!==null;){for(Te=Ve=xe;Ve!==null;){switch(ye=Ve,He=ye.child,ye.tag){case 0:case 11:case 14:case 15:Ls(4,ye,ye.return);break;case 1:Na(ye,ye.return);var Ye=ye.stateNode;if(typeof Ye.componentWillUnmount=="function"){l=ye,s=ye.return;try{i=l,Ye.props=i.memoizedProps,Ye.state=i.memoizedState,Ye.componentWillUnmount()}catch(Ke){rn(l,s,Ke)}}break;case 5:Na(ye,ye.return);break;case 22:if(ye.memoizedState!==null){Fp(Te);continue}}He!==null?(He.return=ye,Ve=He):Fp(Te)}xe=xe.sibling}e:for(xe=null,Te=n;;){if(Te.tag===5){if(xe===null){xe=Te;try{h=Te.stateNode,he?(p=h.style,typeof p.setProperty=="function"?p.setProperty("display","none","important"):p.display="none"):(O=Te.stateNode,X=Te.memoizedProps.style,w=X!=null&&X.hasOwnProperty("display")?X.display:null,O.style.display=b("display",w))}catch(Ke){rn(n,n.return,Ke)}}}else if(Te.tag===6){if(xe===null)try{Te.stateNode.nodeValue=he?"":Te.memoizedProps}catch(Ke){rn(n,n.return,Ke)}}else if((Te.tag!==22&&Te.tag!==23||Te.memoizedState===null||Te===n)&&Te.child!==null){Te.child.return=Te,Te=Te.child;continue}if(Te===n)break e;for(;Te.sibling===null;){if(Te.return===null||Te.return===n)break e;xe===Te&&(xe=null),Te=Te.return}xe===Te&&(xe=null),Te.sibling.return=Te.return,Te=Te.sibling}}break;case 19:vi(i,n),Li(n),l&4&&Dp(n);break;case 21:break;default:vi(i,n),Li(n)}}function Li(n){var i=n.flags;if(i&2){try{e:{for(var s=n.return;s!==null;){if(Rp(s)){var l=s;break e}s=s.return}throw Error(t(160))}switch(l.tag){case 5:var h=l.stateNode;l.flags&32&&(et(h,""),l.flags&=-33);var p=Np(n);vu(n,p,h);break;case 3:case 4:var w=l.stateNode.containerInfo,O=Np(n);gu(n,O,w);break;default:throw Error(t(161))}}catch(X){rn(n,n.return,X)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function Cv(n,i,s){Ve=n,Ip(n)}function Ip(n,i,s){for(var l=(n.mode&1)!==0;Ve!==null;){var h=Ve,p=h.child;if(h.tag===22&&l){var w=h.memoizedState!==null||Yo;if(!w){var O=h.alternate,X=O!==null&&O.memoizedState!==null||Pn;O=Yo;var he=Pn;if(Yo=w,(Pn=X)&&!he)for(Ve=h;Ve!==null;)w=Ve,X=w.child,w.tag===22&&w.memoizedState!==null?Op(h):X!==null?(X.return=w,Ve=X):Op(h);for(;p!==null;)Ve=p,Ip(p),p=p.sibling;Ve=h,Yo=O,Pn=he}Up(n)}else(h.subtreeFlags&8772)!==0&&p!==null?(p.return=h,Ve=p):Up(n)}}function Up(n){for(;Ve!==null;){var i=Ve;if((i.flags&8772)!==0){var s=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Pn||Ko(5,i);break;case 1:var l=i.stateNode;if(i.flags&4&&!Pn)if(s===null)l.componentDidMount();else{var h=i.elementType===i.type?s.memoizedProps:mi(i.type,s.memoizedProps);l.componentDidUpdate(h,s.memoizedState,l.__reactInternalSnapshotBeforeUpdate)}var p=i.updateQueue;p!==null&&Ff(i,p,l);break;case 3:var w=i.updateQueue;if(w!==null){if(s=null,i.child!==null)switch(i.child.tag){case 5:s=i.child.stateNode;break;case 1:s=i.child.stateNode}Ff(i,w,s)}break;case 5:var O=i.stateNode;if(s===null&&i.flags&4){s=O;var X=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":X.autoFocus&&s.focus();break;case"img":X.src&&(s.src=X.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var he=i.alternate;if(he!==null){var xe=he.memoizedState;if(xe!==null){var Te=xe.dehydrated;Te!==null&&hs(Te)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Pn||i.flags&512&&mu(i)}catch(ye){rn(i,i.return,ye)}}if(i===n){Ve=null;break}if(s=i.sibling,s!==null){s.return=i.return,Ve=s;break}Ve=i.return}}function Fp(n){for(;Ve!==null;){var i=Ve;if(i===n){Ve=null;break}var s=i.sibling;if(s!==null){s.return=i.return,Ve=s;break}Ve=i.return}}function Op(n){for(;Ve!==null;){var i=Ve;try{switch(i.tag){case 0:case 11:case 15:var s=i.return;try{Ko(4,i)}catch(X){rn(i,s,X)}break;case 1:var l=i.stateNode;if(typeof l.componentDidMount=="function"){var h=i.return;try{l.componentDidMount()}catch(X){rn(i,h,X)}}var p=i.return;try{mu(i)}catch(X){rn(i,p,X)}break;case 5:var w=i.return;try{mu(i)}catch(X){rn(i,w,X)}}}catch(X){rn(i,i.return,X)}if(i===n){Ve=null;break}var O=i.sibling;if(O!==null){O.return=i.return,Ve=O;break}Ve=i.return}}var Rv=Math.ceil,$o=C.ReactCurrentDispatcher,_u=C.ReactCurrentOwner,ci=C.ReactCurrentBatchConfig,Rt=0,xn=null,on=null,Tn=0,jn=0,Pa=pr(0),fn=0,Is=null,Kr=0,Zo=0,yu=0,Us=null,Gn=null,xu=0,Da=1/0,Zi=null,Qo=!1,Su=null,xr=null,Jo=!1,Sr=null,jo=0,Fs=0,Eu=null,el=-1,tl=0;function Fn(){return(Rt&6)!==0?qt():el!==-1?el:el=qt()}function Er(n){return(n.mode&1)===0?1:(Rt&2)!==0&&Tn!==0?Tn&-Tn:dv.transition!==null?(tl===0&&(tl=Ut()),tl):(n=Ze,n!==0||(n=window.event,n=n===void 0?16:kd(n.type)),n)}function _i(n,i,s,l){if(50<Fs)throw Fs=0,Eu=null,Error(t(185));nn(n,s,l),((Rt&2)===0||n!==xn)&&(n===xn&&((Rt&2)===0&&(Zo|=s),fn===4&&Mr(n,Tn)),Vn(n,l),s===1&&Rt===0&&(i.mode&1)===0&&(Da=qt()+500,Ro&&gr()))}function Vn(n,i){var s=n.callbackNode;_t(n,i);var l=pt(n,n===xn?Tn:0);if(l===0)s!==null&&ss(s),n.callbackNode=null,n.callbackPriority=0;else if(i=l&-l,n.callbackPriority!==i){if(s!=null&&ss(s),i===1)n.tag===0?hv(Bp.bind(null,n)):Tf(Bp.bind(null,n)),ov(function(){(Rt&6)===0&&gr()}),s=null;else{switch(Ci(l)){case 1:s=os;break;case 4:s=co;break;case 16:s=ha;break;case 536870912:s=A;break;default:s=ha}s=Yp(s,kp.bind(null,n))}n.callbackPriority=i,n.callbackNode=s}}function kp(n,i){if(el=-1,tl=0,(Rt&6)!==0)throw Error(t(327));var s=n.callbackNode;if(La()&&n.callbackNode!==s)return null;var l=pt(n,n===xn?Tn:0);if(l===0)return null;if((l&30)!==0||(l&n.expiredLanes)!==0||i)i=nl(n,l);else{i=l;var h=Rt;Rt|=2;var p=Hp();(xn!==n||Tn!==i)&&(Zi=null,Da=qt()+500,Zr(n,i));do try{Dv();break}catch(O){zp(n,O)}while(!0);zc(),$o.current=p,Rt=h,on!==null?i=0:(xn=null,Tn=0,i=fn)}if(i!==0){if(i===2&&(h=Yt(n),h!==0&&(l=h,i=Mu(n,h))),i===1)throw s=Is,Zr(n,0),Mr(n,l),Vn(n,qt()),s;if(i===6)Mr(n,l);else{if(h=n.current.alternate,(l&30)===0&&!Nv(h)&&(i=nl(n,l),i===2&&(p=Yt(n),p!==0&&(l=p,i=Mu(n,p))),i===1))throw s=Is,Zr(n,0),Mr(n,l),Vn(n,qt()),s;switch(n.finishedWork=h,n.finishedLanes=l,i){case 0:case 1:throw Error(t(345));case 2:Qr(n,Gn,Zi);break;case 3:if(Mr(n,l),(l&130023424)===l&&(i=xu+500-qt(),10<i)){if(pt(n,0)!==0)break;if(h=n.suspendedLanes,(h&l)!==l){Fn(),n.pingedLanes|=n.suspendedLanes&h;break}n.timeoutHandle=Rc(Qr.bind(null,n,Gn,Zi),i);break}Qr(n,Gn,Zi);break;case 4:if(Mr(n,l),(l&4194240)===l)break;for(i=n.eventTimes,h=-1;0<l;){var w=31-ee(l);p=1<<w,w=i[w],w>h&&(h=w),l&=~p}if(l=h,l=qt()-l,l=(120>l?120:480>l?480:1080>l?1080:1920>l?1920:3e3>l?3e3:4320>l?4320:1960*Rv(l/1960))-l,10<l){n.timeoutHandle=Rc(Qr.bind(null,n,Gn,Zi),l);break}Qr(n,Gn,Zi);break;case 5:Qr(n,Gn,Zi);break;default:throw Error(t(329))}}}return Vn(n,qt()),n.callbackNode===s?kp.bind(null,n):null}function Mu(n,i){var s=Us;return n.current.memoizedState.isDehydrated&&(Zr(n,i).flags|=256),n=nl(n,i),n!==2&&(i=Gn,Gn=s,i!==null&&Tu(i)),n}function Tu(n){Gn===null?Gn=n:Gn.push.apply(Gn,n)}function Nv(n){for(var i=n;;){if(i.flags&16384){var s=i.updateQueue;if(s!==null&&(s=s.stores,s!==null))for(var l=0;l<s.length;l++){var h=s[l],p=h.getSnapshot;h=h.value;try{if(!fi(p(),h))return!1}catch{return!1}}}if(s=i.child,i.subtreeFlags&16384&&s!==null)s.return=i,i=s;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Mr(n,i){for(i&=~yu,i&=~Zo,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var s=31-ee(i),l=1<<s;n[s]=-1,i&=~l}}function Bp(n){if((Rt&6)!==0)throw Error(t(327));La();var i=pt(n,0);if((i&1)===0)return Vn(n,qt()),null;var s=nl(n,i);if(n.tag!==0&&s===2){var l=Yt(n);l!==0&&(i=l,s=Mu(n,l))}if(s===1)throw s=Is,Zr(n,0),Mr(n,i),Vn(n,qt()),s;if(s===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Qr(n,Gn,Zi),Vn(n,qt()),null}function wu(n,i){var s=Rt;Rt|=1;try{return n(i)}finally{Rt=s,Rt===0&&(Da=qt()+500,Ro&&gr())}}function $r(n){Sr!==null&&Sr.tag===0&&(Rt&6)===0&&La();var i=Rt;Rt|=1;var s=ci.transition,l=Ze;try{if(ci.transition=null,Ze=1,n)return n()}finally{Ze=l,ci.transition=s,Rt=i,(Rt&6)===0&&gr()}}function bu(){jn=Pa.current,Wt(Pa)}function Zr(n,i){n.finishedWork=null,n.finishedLanes=0;var s=n.timeoutHandle;if(s!==-1&&(n.timeoutHandle=-1,sv(s)),on!==null)for(s=on.return;s!==null;){var l=s;switch(Uc(l),l.tag){case 1:l=l.type.childContextTypes,l!=null&&Ao();break;case 3:Ca(),Wt(Bn),Wt(Cn),Kc();break;case 5:qc(l);break;case 4:Ca();break;case 13:Wt(Jt);break;case 19:Wt(Jt);break;case 10:Hc(l.type._context);break;case 22:case 23:bu()}s=s.return}if(xn=n,on=n=Tr(n.current,null),Tn=jn=i,fn=0,Is=null,yu=Zo=Kr=0,Gn=Us=null,Xr!==null){for(i=0;i<Xr.length;i++)if(s=Xr[i],l=s.interleaved,l!==null){s.interleaved=null;var h=l.next,p=s.pending;if(p!==null){var w=p.next;p.next=h,l.next=w}s.pending=l}Xr=null}return n}function zp(n,i){do{var s=on;try{if(zc(),Bo.current=Vo,zo){for(var l=jt.memoizedState;l!==null;){var h=l.queue;h!==null&&(h.pending=null),l=l.next}zo=!1}if(Yr=0,yn=dn=jt=null,Cs=!1,Rs=0,_u.current=null,s===null||s.return===null){fn=1,Is=i,on=null;break}e:{var p=n,w=s.return,O=s,X=i;if(i=Tn,O.flags|=32768,X!==null&&typeof X=="object"&&typeof X.then=="function"){var he=X,xe=O,Te=xe.tag;if((xe.mode&1)===0&&(Te===0||Te===11||Te===15)){var ye=xe.alternate;ye?(xe.updateQueue=ye.updateQueue,xe.memoizedState=ye.memoizedState,xe.lanes=ye.lanes):(xe.updateQueue=null,xe.memoizedState=null)}var He=hp(w);if(He!==null){He.flags&=-257,dp(He,w,O,p,i),He.mode&1&&up(p,he,i),i=He,X=he;var Ye=i.updateQueue;if(Ye===null){var Ke=new Set;Ke.add(X),i.updateQueue=Ke}else Ye.add(X);break e}else{if((i&1)===0){up(p,he,i),Au();break e}X=Error(t(426))}}else if(Kt&&O.mode&1){var sn=hp(w);if(sn!==null){(sn.flags&65536)===0&&(sn.flags|=256),dp(sn,w,O,p,i),kc(Ra(X,O));break e}}p=X=Ra(X,O),fn!==4&&(fn=2),Us===null?Us=[p]:Us.push(p),p=w;do{switch(p.tag){case 3:p.flags|=65536,i&=-i,p.lanes|=i;var se=lp(p,X,i);Uf(p,se);break e;case 1:O=X;var Y=p.type,ce=p.stateNode;if((p.flags&128)===0&&(typeof Y.getDerivedStateFromError=="function"||ce!==null&&typeof ce.componentDidCatch=="function"&&(xr===null||!xr.has(ce)))){p.flags|=65536,i&=-i,p.lanes|=i;var Ae=cp(p,O,i);Uf(p,Ae);break e}}p=p.return}while(p!==null)}Vp(s)}catch(Qe){i=Qe,on===s&&s!==null&&(on=s=s.return);continue}break}while(!0)}function Hp(){var n=$o.current;return $o.current=Vo,n===null?Vo:n}function Au(){(fn===0||fn===3||fn===2)&&(fn=4),xn===null||(Kr&268435455)===0&&(Zo&268435455)===0||Mr(xn,Tn)}function nl(n,i){var s=Rt;Rt|=2;var l=Hp();(xn!==n||Tn!==i)&&(Zi=null,Zr(n,i));do try{Pv();break}catch(h){zp(n,h)}while(!0);if(zc(),Rt=s,$o.current=l,on!==null)throw Error(t(261));return xn=null,Tn=0,fn}function Pv(){for(;on!==null;)Gp(on)}function Dv(){for(;on!==null&&!zr();)Gp(on)}function Gp(n){var i=qp(n.alternate,n,jn);n.memoizedProps=n.pendingProps,i===null?Vp(n):on=i,_u.current=null}function Vp(n){var i=n;do{var s=i.alternate;if(n=i.return,(i.flags&32768)===0){if(s=Tv(s,i,jn),s!==null){on=s;return}}else{if(s=wv(s,i),s!==null){s.flags&=32767,on=s;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{fn=6,on=null;return}}if(i=i.sibling,i!==null){on=i;return}on=i=n}while(i!==null);fn===0&&(fn=5)}function Qr(n,i,s){var l=Ze,h=ci.transition;try{ci.transition=null,Ze=1,Lv(n,i,s,l)}finally{ci.transition=h,Ze=l}return null}function Lv(n,i,s,l){do La();while(Sr!==null);if((Rt&6)!==0)throw Error(t(327));s=n.finishedWork;var h=n.finishedLanes;if(s===null)return null;if(n.finishedWork=null,n.finishedLanes=0,s===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var p=s.lanes|s.childLanes;if(qe(n,p),n===xn&&(on=xn=null,Tn=0),(s.subtreeFlags&2064)===0&&(s.flags&2064)===0||Jo||(Jo=!0,Yp(ha,function(){return La(),null})),p=(s.flags&15990)!==0,(s.subtreeFlags&15990)!==0||p){p=ci.transition,ci.transition=null;var w=Ze;Ze=1;var O=Rt;Rt|=4,_u.current=null,Av(n,s),Lp(s,n),j0(Ac),fo=!!bc,Ac=bc=null,n.current=s,Cv(s),sc(),Rt=O,Ze=w,ci.transition=p}else n.current=s;if(Jo&&(Jo=!1,Sr=n,jo=h),p=n.pendingLanes,p===0&&(xr=null),ie(s.stateNode),Vn(n,qt()),i!==null)for(l=n.onRecoverableError,s=0;s<i.length;s++)h=i[s],l(h.value,{componentStack:h.stack,digest:h.digest});if(Qo)throw Qo=!1,n=Su,Su=null,n;return(jo&1)!==0&&n.tag!==0&&La(),p=n.pendingLanes,(p&1)!==0?n===Eu?Fs++:(Fs=0,Eu=n):Fs=0,gr(),null}function La(){if(Sr!==null){var n=Ci(jo),i=ci.transition,s=Ze;try{if(ci.transition=null,Ze=16>n?16:n,Sr===null)var l=!1;else{if(n=Sr,Sr=null,jo=0,(Rt&6)!==0)throw Error(t(331));var h=Rt;for(Rt|=4,Ve=n.current;Ve!==null;){var p=Ve,w=p.child;if((Ve.flags&16)!==0){var O=p.deletions;if(O!==null){for(var X=0;X<O.length;X++){var he=O[X];for(Ve=he;Ve!==null;){var xe=Ve;switch(xe.tag){case 0:case 11:case 15:Ls(8,xe,p)}var Te=xe.child;if(Te!==null)Te.return=xe,Ve=Te;else for(;Ve!==null;){xe=Ve;var ye=xe.sibling,He=xe.return;if(Cp(xe),xe===he){Ve=null;break}if(ye!==null){ye.return=He,Ve=ye;break}Ve=He}}}var Ye=p.alternate;if(Ye!==null){var Ke=Ye.child;if(Ke!==null){Ye.child=null;do{var sn=Ke.sibling;Ke.sibling=null,Ke=sn}while(Ke!==null)}}Ve=p}}if((p.subtreeFlags&2064)!==0&&w!==null)w.return=p,Ve=w;else e:for(;Ve!==null;){if(p=Ve,(p.flags&2048)!==0)switch(p.tag){case 0:case 11:case 15:Ls(9,p,p.return)}var se=p.sibling;if(se!==null){se.return=p.return,Ve=se;break e}Ve=p.return}}var Y=n.current;for(Ve=Y;Ve!==null;){w=Ve;var ce=w.child;if((w.subtreeFlags&2064)!==0&&ce!==null)ce.return=w,Ve=ce;else e:for(w=Y;Ve!==null;){if(O=Ve,(O.flags&2048)!==0)try{switch(O.tag){case 0:case 11:case 15:Ko(9,O)}}catch(Qe){rn(O,O.return,Qe)}if(O===w){Ve=null;break e}var Ae=O.sibling;if(Ae!==null){Ae.return=O.return,Ve=Ae;break e}Ve=O.return}}if(Rt=h,gr(),le&&typeof le.onPostCommitFiberRoot=="function")try{le.onPostCommitFiberRoot(W,n)}catch{}l=!0}return l}finally{Ze=s,ci.transition=i}}return!1}function Wp(n,i,s){i=Ra(s,i),i=lp(n,i,1),n=_r(n,i,1),i=Fn(),n!==null&&(nn(n,1,i),Vn(n,i))}function rn(n,i,s){if(n.tag===3)Wp(n,n,s);else for(;i!==null;){if(i.tag===3){Wp(i,n,s);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(xr===null||!xr.has(l))){n=Ra(s,n),n=cp(i,n,1),i=_r(i,n,1),n=Fn(),i!==null&&(nn(i,1,n),Vn(i,n));break}}i=i.return}}function Iv(n,i,s){var l=n.pingCache;l!==null&&l.delete(i),i=Fn(),n.pingedLanes|=n.suspendedLanes&s,xn===n&&(Tn&s)===s&&(fn===4||fn===3&&(Tn&130023424)===Tn&&500>qt()-xu?Zr(n,0):yu|=s),Vn(n,i)}function Xp(n,i){i===0&&((n.mode&1)===0?i=1:(i=We,We<<=1,(We&130023424)===0&&(We=4194304)));var s=Fn();n=Yi(n,i),n!==null&&(nn(n,i,s),Vn(n,s))}function Uv(n){var i=n.memoizedState,s=0;i!==null&&(s=i.retryLane),Xp(n,s)}function Fv(n,i){var s=0;switch(n.tag){case 13:var l=n.stateNode,h=n.memoizedState;h!==null&&(s=h.retryLane);break;case 19:l=n.stateNode;break;default:throw Error(t(314))}l!==null&&l.delete(i),Xp(n,s)}var qp;qp=function(n,i,s){if(n!==null)if(n.memoizedProps!==i.pendingProps||Bn.current)Hn=!0;else{if((n.lanes&s)===0&&(i.flags&128)===0)return Hn=!1,Mv(n,i,s);Hn=(n.flags&131072)!==0}else Hn=!1,Kt&&(i.flags&1048576)!==0&&wf(i,Po,i.index);switch(i.lanes=0,i.tag){case 2:var l=i.type;qo(n,i),n=i.pendingProps;var h=Sa(i,Cn.current);Aa(i,s),h=Qc(null,i,l,n,h,s);var p=Jc();return i.flags|=1,typeof h=="object"&&h!==null&&typeof h.render=="function"&&h.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,zn(l)?(p=!0,Co(i)):p=!1,i.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,Wc(i),h.updater=Wo,i.stateNode=h,h._reactInternals=i,ru(i,l,n,s),i=lu(null,i,l,!0,p,s)):(i.tag=0,Kt&&p&&Ic(i),Un(null,i,h,s),i=i.child),i;case 16:l=i.elementType;e:{switch(qo(n,i),n=i.pendingProps,h=l._init,l=h(l._payload),i.type=l,h=i.tag=kv(l),n=mi(l,n),h){case 0:i=ou(null,i,l,n,s);break e;case 1:i=_p(null,i,l,n,s);break e;case 11:i=fp(null,i,l,n,s);break e;case 14:i=pp(null,i,l,mi(l.type,n),s);break e}throw Error(t(306,l,""))}return i;case 0:return l=i.type,h=i.pendingProps,h=i.elementType===l?h:mi(l,h),ou(n,i,l,h,s);case 1:return l=i.type,h=i.pendingProps,h=i.elementType===l?h:mi(l,h),_p(n,i,l,h,s);case 3:e:{if(yp(i),n===null)throw Error(t(387));l=i.pendingProps,p=i.memoizedState,h=p.element,If(n,i),Oo(i,l,null,s);var w=i.memoizedState;if(l=w.element,p.isDehydrated)if(p={element:l,isDehydrated:!1,cache:w.cache,pendingSuspenseBoundaries:w.pendingSuspenseBoundaries,transitions:w.transitions},i.updateQueue.baseState=p,i.memoizedState=p,i.flags&256){h=Ra(Error(t(423)),i),i=xp(n,i,l,s,h);break e}else if(l!==h){h=Ra(Error(t(424)),i),i=xp(n,i,l,s,h);break e}else for(Jn=fr(i.stateNode.containerInfo.firstChild),Qn=i,Kt=!0,pi=null,s=Df(i,null,l,s),i.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling;else{if(Ta(),l===h){i=$i(n,i,s);break e}Un(n,i,l,s)}i=i.child}return i;case 5:return Of(i),n===null&&Oc(i),l=i.type,h=i.pendingProps,p=n!==null?n.memoizedProps:null,w=h.children,Cc(l,h)?w=null:p!==null&&Cc(l,p)&&(i.flags|=32),vp(n,i),Un(n,i,w,s),i.child;case 6:return n===null&&Oc(i),null;case 13:return Sp(n,i,s);case 4:return Xc(i,i.stateNode.containerInfo),l=i.pendingProps,n===null?i.child=wa(i,null,l,s):Un(n,i,l,s),i.child;case 11:return l=i.type,h=i.pendingProps,h=i.elementType===l?h:mi(l,h),fp(n,i,l,h,s);case 7:return Un(n,i,i.pendingProps,s),i.child;case 8:return Un(n,i,i.pendingProps.children,s),i.child;case 12:return Un(n,i,i.pendingProps.children,s),i.child;case 10:e:{if(l=i.type._context,h=i.pendingProps,p=i.memoizedProps,w=h.value,zt(Io,l._currentValue),l._currentValue=w,p!==null)if(fi(p.value,w)){if(p.children===h.children&&!Bn.current){i=$i(n,i,s);break e}}else for(p=i.child,p!==null&&(p.return=i);p!==null;){var O=p.dependencies;if(O!==null){w=p.child;for(var X=O.firstContext;X!==null;){if(X.context===l){if(p.tag===1){X=Ki(-1,s&-s),X.tag=2;var he=p.updateQueue;if(he!==null){he=he.shared;var xe=he.pending;xe===null?X.next=X:(X.next=xe.next,xe.next=X),he.pending=X}}p.lanes|=s,X=p.alternate,X!==null&&(X.lanes|=s),Gc(p.return,s,i),O.lanes|=s;break}X=X.next}}else if(p.tag===10)w=p.type===i.type?null:p.child;else if(p.tag===18){if(w=p.return,w===null)throw Error(t(341));w.lanes|=s,O=w.alternate,O!==null&&(O.lanes|=s),Gc(w,s,i),w=p.sibling}else w=p.child;if(w!==null)w.return=p;else for(w=p;w!==null;){if(w===i){w=null;break}if(p=w.sibling,p!==null){p.return=w.return,w=p;break}w=w.return}p=w}Un(n,i,h.children,s),i=i.child}return i;case 9:return h=i.type,l=i.pendingProps.children,Aa(i,s),h=oi(h),l=l(h),i.flags|=1,Un(n,i,l,s),i.child;case 14:return l=i.type,h=mi(l,i.pendingProps),h=mi(l.type,h),pp(n,i,l,h,s);case 15:return mp(n,i,i.type,i.pendingProps,s);case 17:return l=i.type,h=i.pendingProps,h=i.elementType===l?h:mi(l,h),qo(n,i),i.tag=1,zn(l)?(n=!0,Co(i)):n=!1,Aa(i,s),sp(i,l,h),ru(i,l,h,s),lu(null,i,l,!0,n,s);case 19:return Mp(n,i,s);case 22:return gp(n,i,s)}throw Error(t(156,i.tag))};function Yp(n,i){return as(n,i)}function Ov(n,i,s,l){this.tag=n,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ui(n,i,s,l){return new Ov(n,i,s,l)}function Cu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function kv(n){if(typeof n=="function")return Cu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===V)return 11;if(n===Q)return 14}return 2}function Tr(n,i){var s=n.alternate;return s===null?(s=ui(n.tag,i,n.key,n.mode),s.elementType=n.elementType,s.type=n.type,s.stateNode=n.stateNode,s.alternate=n,n.alternate=s):(s.pendingProps=i,s.type=n.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=n.flags&14680064,s.childLanes=n.childLanes,s.lanes=n.lanes,s.child=n.child,s.memoizedProps=n.memoizedProps,s.memoizedState=n.memoizedState,s.updateQueue=n.updateQueue,i=n.dependencies,s.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},s.sibling=n.sibling,s.index=n.index,s.ref=n.ref,s}function il(n,i,s,l,h,p){var w=2;if(l=n,typeof n=="function")Cu(n)&&(w=1);else if(typeof n=="string")w=5;else e:switch(n){case E:return Jr(s.children,h,p,i);case R:w=8,h|=8;break;case H:return n=ui(12,s,i,h|2),n.elementType=H,n.lanes=p,n;case J:return n=ui(13,s,i,h),n.elementType=J,n.lanes=p,n;case z:return n=ui(19,s,i,h),n.elementType=z,n.lanes=p,n;case $:return rl(s,h,p,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case B:w=10;break e;case F:w=9;break e;case V:w=11;break e;case Q:w=14;break e;case ue:w=16,l=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ui(w,s,i,h),i.elementType=n,i.type=l,i.lanes=p,i}function Jr(n,i,s,l){return n=ui(7,n,l,i),n.lanes=s,n}function rl(n,i,s,l){return n=ui(22,n,l,i),n.elementType=$,n.lanes=s,n.stateNode={isHidden:!1},n}function Ru(n,i,s){return n=ui(6,n,null,i),n.lanes=s,n}function Nu(n,i,s){return i=ui(4,n.children!==null?n.children:[],n.key,i),i.lanes=s,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function Bv(n,i,s,l,h){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Lt(0),this.expirationTimes=Lt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Lt(0),this.identifierPrefix=l,this.onRecoverableError=h,this.mutableSourceEagerHydrationData=null}function Pu(n,i,s,l,h,p,w,O,X){return n=new Bv(n,i,s,O,X),i===1?(i=1,p===!0&&(i|=8)):i=0,p=ui(3,null,null,i),n.current=p,p.stateNode=n,p.memoizedState={element:l,isDehydrated:s,cache:null,transitions:null,pendingSuspenseBoundaries:null},Wc(p),n}function zv(n,i,s){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:D,key:l==null?null:""+l,children:n,containerInfo:i,implementation:s}}function Kp(n){if(!n)return mr;n=n._reactInternals;e:{if(bi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(zn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var s=n.type;if(zn(s))return Ef(n,s,i)}return i}function $p(n,i,s,l,h,p,w,O,X){return n=Pu(s,l,!0,n,h,p,w,O,X),n.context=Kp(null),s=n.current,l=Fn(),h=Er(s),p=Ki(l,h),p.callback=i??null,_r(s,p,h),n.current.lanes=h,nn(n,h,l),Vn(n,l),n}function al(n,i,s,l){var h=i.current,p=Fn(),w=Er(h);return s=Kp(s),i.context===null?i.context=s:i.pendingContext=s,i=Ki(p,w),i.payload={element:n},l=l===void 0?null:l,l!==null&&(i.callback=l),n=_r(h,i,w),n!==null&&(_i(n,h,w,p),Fo(n,h,w)),w}function sl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Zp(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var s=n.retryLane;n.retryLane=s!==0&&s<i?s:i}}function Du(n,i){Zp(n,i),(n=n.alternate)&&Zp(n,i)}function Hv(){return null}var Qp=typeof reportError=="function"?reportError:function(n){console.error(n)};function Lu(n){this._internalRoot=n}ol.prototype.render=Lu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));al(n,i,null,null)},ol.prototype.unmount=Lu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;$r(function(){al(null,n,null,null)}),i[Vi]=null}};function ol(n){this._internalRoot=n}ol.prototype.unstable_scheduleHydration=function(n){if(n){var i=Ri();n={blockedOn:null,target:n,priority:i};for(var s=0;s<ur.length&&i!==0&&i<ur[s].priority;s++);ur.splice(s,0,n),s===0&&Fd(n)}};function Iu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function ll(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Jp(){}function Gv(n,i,s,l,h){if(h){if(typeof l=="function"){var p=l;l=function(){var he=sl(w);p.call(he)}}var w=$p(i,l,n,0,null,!1,!1,"",Jp);return n._reactRootContainer=w,n[Vi]=w.current,xs(n.nodeType===8?n.parentNode:n),$r(),w}for(;h=n.lastChild;)n.removeChild(h);if(typeof l=="function"){var O=l;l=function(){var he=sl(X);O.call(he)}}var X=Pu(n,0,!1,null,null,!1,!1,"",Jp);return n._reactRootContainer=X,n[Vi]=X.current,xs(n.nodeType===8?n.parentNode:n),$r(function(){al(i,X,s,l)}),X}function cl(n,i,s,l,h){var p=s._reactRootContainer;if(p){var w=p;if(typeof h=="function"){var O=h;h=function(){var X=sl(w);O.call(X)}}al(i,w,n,h)}else w=Gv(s,i,n,h,l);return sl(w)}hn=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var s=at(i.pendingLanes);s!==0&&(un(i,s|1),Vn(i,qt()),(Rt&6)===0&&(Da=qt()+500,gr()))}break;case 13:$r(function(){var l=Yi(n,1);if(l!==null){var h=Fn();_i(l,n,1,h)}}),Du(n,1)}},lr=function(n){if(n.tag===13){var i=Yi(n,134217728);if(i!==null){var s=Fn();_i(i,n,134217728,s)}Du(n,134217728)}},di=function(n){if(n.tag===13){var i=Er(n),s=Yi(n,i);if(s!==null){var l=Fn();_i(s,n,i,l)}Du(n,i)}},Ri=function(){return Ze},Tt=function(n,i){var s=Ze;try{return Ze=n,i()}finally{Ze=s}},pe=function(n,i,s){switch(i){case"input":if(gt(n,s),i=s.name,s.type==="radio"&&i!=null){for(s=n;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<s.length;i++){var l=s[i];if(l!==n&&l.form===n.form){var h=bo(l);if(!h)throw Error(t(90));Mt(l),gt(l,h)}}}break;case"textarea":q(n,s);break;case"select":i=s.value,i!=null&&Gt(n,!!s.multiple,i,!1)}},we=wu,Ne=$r;var Vv={usingClientEntryPoint:!1,Events:[Ms,ya,bo,de,Pe,wu]},Os={findFiberByHostInstance:Hr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Wv={bundleType:Os.bundleType,version:Os.version,rendererPackageName:Os.rendererPackageName,rendererConfig:Os.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=rs(n),n===null?null:n.stateNode},findFiberByHostInstance:Os.findFiberByHostInstance||Hv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ul=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ul.isDisabled&&ul.supportsFiber)try{W=ul.inject(Wv),le=ul}catch{}}return Wn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Vv,Wn.createPortal=function(n,i){var s=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Iu(i))throw Error(t(200));return zv(n,i,null,s)},Wn.createRoot=function(n,i){if(!Iu(n))throw Error(t(299));var s=!1,l="",h=Qp;return i!=null&&(i.unstable_strictMode===!0&&(s=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onRecoverableError!==void 0&&(h=i.onRecoverableError)),i=Pu(n,1,!1,null,null,s,!1,l,h),n[Vi]=i.current,xs(n.nodeType===8?n.parentNode:n),new Lu(i)},Wn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=rs(i),n=n===null?null:n.stateNode,n},Wn.flushSync=function(n){return $r(n)},Wn.hydrate=function(n,i,s){if(!ll(i))throw Error(t(200));return cl(null,n,i,!0,s)},Wn.hydrateRoot=function(n,i,s){if(!Iu(n))throw Error(t(405));var l=s!=null&&s.hydratedSources||null,h=!1,p="",w=Qp;if(s!=null&&(s.unstable_strictMode===!0&&(h=!0),s.identifierPrefix!==void 0&&(p=s.identifierPrefix),s.onRecoverableError!==void 0&&(w=s.onRecoverableError)),i=$p(i,null,n,1,s??null,h,!1,p,w),n[Vi]=i.current,xs(n),l)for(n=0;n<l.length;n++)s=l[n],h=s._getVersion,h=h(s._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[s,h]:i.mutableSourceEagerHydrationData.push(s,h);return new ol(i)},Wn.render=function(n,i,s){if(!ll(i))throw Error(t(200));return cl(null,n,i,!1,s)},Wn.unmountComponentAtNode=function(n){if(!ll(n))throw Error(t(40));return n._reactRootContainer?($r(function(){cl(null,null,n,!1,function(){n._reactRootContainer=null,n[Vi]=null})}),!0):!1},Wn.unstable_batchedUpdates=wu,Wn.unstable_renderSubtreeIntoContainer=function(n,i,s,l){if(!ll(s))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return cl(n,i,s,!1,l)},Wn.version="18.3.1-next-f1338f8080-20240426",Wn}var rm;function Qv(){if(rm)return Fu.exports;rm=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(e){console.error(e)}}return a(),Fu.exports=Zv(),Fu.exports}var am;function Jv(){if(am)return hl;am=1;var a=Qv();return hl.createRoot=a.createRoot,hl.hydrateRoot=a.hydrateRoot,hl}var jv=Jv();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e_=a=>a.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),_g=(...a)=>a.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var t_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n_=st.forwardRef(({color:a="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:c,iconNode:u,...d},g)=>st.createElement("svg",{ref:g,...t_,width:e,height:e,stroke:a,strokeWidth:r?Number(t)*24/Number(e):t,className:_g("lucide",o),...d},[...u.map(([m,_])=>st.createElement(m,_)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xt=(a,e)=>{const t=st.forwardRef(({className:r,...o},c)=>st.createElement(n_,{ref:c,iconNode:e,className:_g(`lucide-${e_(a)}`,r),...o}));return t.displayName=`${a}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i_=xt("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sm=xt("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ir=xt("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r_=xt("Bell",[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yg=xt("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dl=xt("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a_=xt("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ia=xt("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xg=xt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ir=xt("Clock3",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16.5 12",key:"1aq6pp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s_=xt("CreditCard",[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ii=xt("Dumbbell",[["path",{d:"M14.4 14.4 9.6 9.6",key:"ic80wn"}],["path",{d:"M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z",key:"nnl7wr"}],["path",{d:"m21.5 21.5-1.4-1.4",key:"1f1ice"}],["path",{d:"M3.9 3.9 2.5 2.5",key:"1evmna"}],["path",{d:"M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z",key:"yhosts"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o_=xt("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const om=xt("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lm=xt("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kl=xt("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l_=xt("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ks=xt("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c_=xt("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cm=xt("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u_=xt("Monitor",[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h_=xt("Move",[["path",{d:"M12 2v20",key:"t6zp3m"}],["path",{d:"m15 19-3 3-3-3",key:"11eu04"}],["path",{d:"m19 9 3 3-3 3",key:"1mg7y2"}],["path",{d:"M2 12h20",key:"9i4pu4"}],["path",{d:"m5 9-3 3 3 3",key:"j64kie"}],["path",{d:"m9 5 3-3 3 3",key:"l8vdw6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const um=xt("Phone",[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sg=xt("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fl=xt("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hd=xt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d_=xt("RotateCw",[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hm=xt("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f_=xt("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bu=xt("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eg=xt("Shirt",[["path",{d:"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z",key:"1wgbhj"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p_=xt("Smartphone",[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m_=xt("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yh=xt("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g_=xt("Timer",[["line",{x1:"10",x2:"14",y1:"2",y2:"2",key:"14vaq8"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11",key:"17fdiu"}],["circle",{cx:"12",cy:"14",r:"8",key:"1e1u0o"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pl=xt("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ws=xt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v_=xt("Youtube",[["path",{d:"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",key:"1q2vi4"}],["path",{d:"m10 15 5-3-5-3z",key:"1jp15x"}]]);function __(a=0){if(a<60)return`${a} phút`;const e=Math.floor(a/60),t=a%60;return t?`${e} giờ ${t} phút`:`${e} giờ`}function y_(a){return new Intl.DateTimeFormat("vi-VN",{weekday:"long",day:"numeric",month:"long"}).format(new Date(a))}function x_({saved:a,stats:e,activeSession:t,onStartWorkout:r,onCompleteWorkout:o,onCancelWorkout:c,onChooseExercises:u}){var N,k,C,U,D,E,R;const[d,g]=st.useState(Date.now()),m=e.lastSession,_=[...new Set(a.map(H=>H.group).filter(Boolean))],S=(t==null?void 0:t.exercises)||(a.length?a:(m==null?void 0:m.exercises)||[]),v=(t==null?void 0:t.groups)||(a.length?_:(m==null?void 0:m.groups)||[]),M=e.weeklyGoal,T=t?Math.max(0,Math.floor((d-t.startedAt)/1e3)):0,P=`${Math.floor(T/60)}:${String(T%60).padStart(2,"0")}`;st.useEffect(()=>{if(!t)return;g(Date.now());const H=window.setInterval(()=>g(Date.now()),1e3);return()=>window.clearInterval(H)},[t]);function x(){t?o():S.length?r(S):u()}const y=t?"Hoàn thành buổi tập":a.length?"Bắt đầu buổi tập hôm nay":(N=m==null?void 0:m.exercises)!=null&&N.length?"Tập lại buổi gần nhất":"Tạo buổi tập";return f.createElement(f.Fragment,null,f.createElement("section",{className:"dashboard-intro"},f.createElement("div",{className:"eyebrow"},f.createElement(yh,{size:14})," TỔNG QUAN HOẠT ĐỘNG"),f.createElement("h1",null,"Hôm nay tập gì, ",f.createElement("span",null,"tuần này ra sao?")),f.createElement("p",null,"Theo dõi tiến độ và tiếp tục buổi tập của bạn ngay tại đây.")),f.createElement("section",{className:`dashboard-hero ${t?"is-active":""}`},f.createElement("div",{className:"dashboard-hero-copy"},f.createElement("div",{className:"dashboard-kicker"},t?"BUỔI TẬP ĐANG DIỄN RA":"KẾ HOẠCH HÔM NAY"),f.createElement("h2",null,t?"Bạn đang làm rất tốt!":"Sẵn sàng cho buổi tập hôm nay?"),f.createElement("p",null,t?`${t.exercises.length} bài tập trong danh sách · Thời gian ${P}`:a.length?`${a.length} bài tập đang chờ bạn hoàn thành.`:(k=m==null?void 0:m.exercises)!=null&&k.length?"Bạn có thể tập lại danh sách từ buổi gần nhất.":"Chọn bài tập để tạo kế hoạch phù hợp với bạn."),f.createElement("div",{className:"dashboard-group-row"},f.createElement("span",{className:"dashboard-group-label"},"Nhóm cơ dự kiến"),v.length?v.slice(0,3).map(H=>f.createElement("span",{className:"dashboard-group-chip",key:H},H)):f.createElement("span",{className:"dashboard-no-plan"},"Chưa có kế hoạch"),v.length>3&&f.createElement("span",{className:"dashboard-group-chip"},"+",v.length-3)),f.createElement("div",{className:"dashboard-hero-actions"},f.createElement("button",{className:"dashboard-primary-button",onClick:x},t?f.createElement(xg,{size:17}):a.length?f.createElement(Sg,{size:17,fill:"currentColor"}):(C=m==null?void 0:m.exercises)!=null&&C.length?f.createElement(hd,{size:17}):f.createElement(ii,{size:17}),y,!t&&f.createElement(ir,{size:16})),t&&f.createElement("button",{className:"dashboard-cancel-button",onClick:c},"Hủy buổi tập"))),f.createElement("div",{className:"dashboard-goal-card"},f.createElement("div",{className:"dashboard-goal-icon"},f.createElement(Kl,{size:20})),f.createElement("span",null,"MỤC TIÊU TUẦN"),f.createElement("strong",null,e.sessionsThisWeek,f.createElement("small",null," / ",M," buổi")),f.createElement("div",{className:"dashboard-goal-track"},f.createElement("span",{style:{width:`${Math.min(e.sessionsThisWeek/M*100,100)}%`}})),f.createElement("small",null,e.sessionsThisWeek>=M?"Đã đạt mục tiêu tuần!":`Còn ${M-e.sessionsThisWeek} buổi để đạt mục tiêu`))),f.createElement("section",{className:"dashboard-kpis","aria-label":"Thống kê tuần này"},f.createElement("article",{className:"dashboard-kpi"},f.createElement("div",{className:"dashboard-kpi-icon"},f.createElement(ii,{size:17})),f.createElement("span",null,"BUỔI TẬP"),f.createElement("strong",null,e.sessionsThisWeek,f.createElement("small",null," / ",M)),f.createElement("p",null,"Hoàn thành tuần này")),f.createElement("article",{className:"dashboard-kpi"},f.createElement("div",{className:"dashboard-kpi-icon"},f.createElement(Ir,{size:17})),f.createElement("span",null,"THỜI GIAN TẬP"),f.createElement("strong",null,e.minutesThisWeek,f.createElement("small",null," phút")),f.createElement("p",null,"Tổng thời lượng tuần này")),f.createElement("article",{className:"dashboard-kpi"},f.createElement("div",{className:"dashboard-kpi-icon"},f.createElement(Kl,{size:17})),f.createElement("span",null,"CHUỖI DUY TRÌ"),f.createElement("strong",null,e.streak,f.createElement("small",null," ngày")),f.createElement("p",null,e.streak?"Tiếp tục giữ nhịp nhé!":"Bắt đầu chuỗi của bạn hôm nay")),f.createElement("article",{className:"dashboard-kpi dashboard-kpi-muscle"},f.createElement("div",{className:"dashboard-kpi-icon"},f.createElement(yh,{size:17})),f.createElement("span",null,"NHÓM CƠ GẦN NHẤT"),f.createElement("strong",null,((D=(U=e.lastSession)==null?void 0:U.groups)==null?void 0:D.join(" · "))||"Chưa có"),f.createElement("p",null,e.lastSession?"Từ buổi tập hoàn thành gần nhất":"Ghi nhận buổi tập đầu tiên"))),f.createElement("section",{className:"dashboard-panels"},f.createElement("article",{className:"dashboard-panel"},f.createElement("div",{className:"dashboard-panel-heading"},f.createElement("div",null,f.createElement("div",{className:"section-kicker"},"TIẾP NỐI NHANH"),f.createElement("h2",null,a.length?"Bài tập đã lưu":m?"Buổi tập mẫu gần nhất":"Bắt đầu kế hoạch của bạn")),S.length>0&&f.createElement("span",{className:"dashboard-item-count"},S.length," bài")),S.length?f.createElement(f.Fragment,null,f.createElement("div",{className:"dashboard-exercise-list"},S.slice(0,4).map((H,B)=>f.createElement("div",{className:"dashboard-exercise-row",key:`${H.name}-${B}`},f.createElement("span",{className:"dashboard-exercise-number"},String(B+1).padStart(2,"0")),f.createElement("span",{className:"dashboard-exercise-copy"},f.createElement("strong",null,H.name),f.createElement("small",null,H.group||"Bài tập")),f.createElement("span",{className:"dashboard-exercise-time"},H.time||""))),S.length>4&&f.createElement("div",{className:"dashboard-list-more"},"Còn ",S.length-4," bài trong danh sách")),f.createElement("button",{className:"dashboard-panel-action",onClick:x},t?"Hoàn thành buổi tập":a.length?"Bắt đầu danh sách này":"Tập lại buổi này",f.createElement(ir,{size:15}))):f.createElement("div",{className:"dashboard-empty"},f.createElement(ii,{size:22}),f.createElement("p",null,"Chưa có bài tập lưu hoặc buổi tập mẫu."),f.createElement("button",{className:"dashboard-panel-action",onClick:u},"Chọn bài tập đầu tiên",f.createElement(ir,{size:15})))),f.createElement("article",{className:"dashboard-panel dashboard-recent-panel"},f.createElement("div",{className:"dashboard-panel-heading"},f.createElement("div",null,f.createElement("div",{className:"section-kicker"},"HOẠT ĐỘNG GẦN ĐÂY"),f.createElement("h2",null,"Buổi tập gần nhất")),f.createElement("div",{className:"dashboard-recent-icon"},f.createElement(Ir,{size:17}))),m?f.createElement("div",{className:"dashboard-recent-details"},f.createElement("strong",null,y_(m.completedAt)),f.createElement("div",{className:"dashboard-recent-metrics"},f.createElement("span",null,f.createElement(ii,{size:14}),m.exerciseCount||((E=m.exercises)==null?void 0:E.length)||0," bài"),f.createElement("span",null,f.createElement(Ir,{size:14}),__(m.durationMinutes))),f.createElement("div",{className:"dashboard-recent-groups"},(R=m.groups)!=null&&R.length?m.groups.map(H=>f.createElement("span",{key:H},H)):f.createElement("span",null,"Chưa ghi nhận nhóm cơ"))):f.createElement("div",{className:"dashboard-empty dashboard-recent-empty"},f.createElement("p",null,"Chưa có buổi tập nào được ghi nhận."),f.createElement("small",null,"Hoàn thành một buổi tập để xem lại tiến độ tại đây.")))),f.createElement("footer",{className:"page-footer"},f.createElement("span",null,"FITBODY ",f.createElement("span",{className:"footer-separator"},"·")," Tập luyện theo cách của bạn"),f.createElement("span",null,f.createElement("span",{className:"footer-dot"})," Lưu tự động trên thiết bị")))}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const dd="187",$a={ROTATE:0,DOLLY:1,PAN:2},Ka={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},S_=0,dm=1,E_=2,zl=1,M_=2,Xs=3,sa=0,Kn=1,qn=2,Za=0,$s=1,fm=2,pm=3,mm=4,T_=5,Ya=100,w_=101,b_=102,A_=103,C_=104,R_=200,N_=201,P_=202,D_=203,Mg=204,Tg=205,L_=206,I_=207,U_=208,F_=209,O_=210,k_=211,B_=212,z_=213,H_=214,xh=0,Sh=1,Eh=2,Zs=3,Mh=4,Th=5,wh=6,bh=7,wg=0,G_=1,V_=2,ar=0,bg=1,Ag=2,Cg=3,fd=4,Rg=5,Ng=6,Pg=7,Dg=300,Ja=301,Qs=302,zu=303,Hu=304,Ah=1e3,rr=1001,Ch=1002,wn=1003,W_=1004,ml=1005,Yn=1006,Gu=1007,Dr=1008,ri=1009,Lg=1010,Ig=1011,Js=1012,pd=1013,Hi=1014,ki=1015,Gi=1016,md=1017,gd=1018,ja=1020,Ug=35902,Fg=35899,Og=1021,kg=1022,Bi=1023,Ur=1026,Lr=1027,Bg=1028,vd=1029,oa=1030,_d=1031,yd=1033,Hl=33776,Gl=33777,Vl=33778,Wl=33779,Rh=35840,Nh=35841,Ph=35842,Dh=35843,Lh=36196,Ih=37492,Uh=37496,Fh=37488,Oh=37489,$l=37490,kh=37491,Bh=37808,zh=37809,Hh=37810,Gh=37811,Vh=37812,Wh=37813,Xh=37814,qh=37815,Yh=37816,Kh=37817,$h=37818,Zh=37819,Qh=37820,Jh=37821,jh=36492,ed=36494,td=36495,nd=36283,id=36284,Zl=36285,rd=36286,X_=3200,ad=0,q_=1,Pr="",ni="srgb",Ql="srgb-linear",Jl="linear",Ft="srgb",Vu=7680,Y_=519,K_=512,$_=513,Z_=514,zg=515,Q_=516,J_=517,Hg=518,Gg=519,j_=35044,gm="300 es",Ti=2e3,js=2001;function ey(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function jl(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function ty(){const a=jl("canvas");return a.style.display="block",a}const vm={};function _m(...a){const e="THREE."+a.shift();console.log(e,...a)}function Vg(a){const e=a[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=a[1];t&&t.isStackTrace?a[0]+=" "+t.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function ht(...a){a=Vg(a);const e="THREE."+a.shift();{const t=a[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...a)}}function Dt(...a){a=Vg(a);const e="THREE."+a.shift();{const t=a[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...a)}}function Xl(...a){const e=a.join(" ");e in vm||(vm[e]=!0,ht(...a))}function ny(a,e,t){return new Promise(function(r,o){function c(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:o();break;case a.TIMEOUT_EXPIRED:setTimeout(c,t);break;default:r()}}setTimeout(c,t)})}const iy={[xh]:xh,[Eh]:wh,[Mh]:Mh,[Zs]:Th,[Sh]:Sh,[wh]:Eh,[bh]:bh,[Th]:Zs};class kr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const c=o.indexOf(t);c!==-1&&o.splice(c,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let c=0,u=o.length;c<u;c++)o[c].call(this,e);e.target=null}}}const Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ql=Math.PI/180,sd=180/Math.PI;function to(){const a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Dn[a&255]+Dn[a>>8&255]+Dn[a>>16&255]+Dn[a>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[r&255]+Dn[r>>8&255]+Dn[r>>16&255]+Dn[r>>24&255]).toLowerCase()}function St(a,e,t){return Math.max(e,Math.min(t,a))}function ry(a,e){return(a%e+e)%e}function Wu(a,e,t){return(1-t)*a+t*e}function ay(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function xd(a){switch(a.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sy(a,e){if(e.constructor===Float32Array)return a;const t=xd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(a/t,-1)}function oy(a,e){if(e.constructor===Float32Array)return a;const t=xd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(a*t)}const ly={DEG2RAD:ql},Pd=class Pd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(St(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(St(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),c=this.x-e.x,u=this.y-e.y;return this.x=c*r-u*o+e.x,this.y=c*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Pd.prototype.isVector2=!0;let lt=Pd;class Fr{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,c,u,d){let g=r[o+0],m=r[o+1],_=r[o+2],S=r[o+3],v=c[u+0],M=c[u+1],T=c[u+2],P=c[u+3];if(S!==P||g!==v||m!==M||_!==T){let x=g*v+m*M+_*T+S*P;x<0&&(v=-v,M=-M,T=-T,P=-P,x=-x);let y=1-d;if(x<.9995){const N=Math.acos(x),k=Math.sin(N);y=Math.sin(y*N)/k,d=Math.sin(d*N)/k,g=g*y+v*d,m=m*y+M*d,_=_*y+T*d,S=S*y+P*d}else{g=g*y+v*d,m=m*y+M*d,_=_*y+T*d,S=S*y+P*d;const N=1/Math.sqrt(g*g+m*m+_*_+S*S);g*=N,m*=N,_*=N,S*=N}}e[t]=g,e[t+1]=m,e[t+2]=_,e[t+3]=S}static multiplyQuaternionsFlat(e,t,r,o,c,u){const d=r[o],g=r[o+1],m=r[o+2],_=r[o+3],S=c[u],v=c[u+1],M=c[u+2],T=c[u+3];return e[t]=d*T+_*S+g*M-m*v,e[t+1]=g*T+_*v+m*S-d*M,e[t+2]=m*T+_*M+d*v-g*S,e[t+3]=_*T-d*S-g*v-m*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,c=e._z,u=e._order,d=Math.cos,g=Math.sin,m=d(r/2),_=d(o/2),S=d(c/2),v=g(r/2),M=g(o/2),T=g(c/2);switch(u){case"XYZ":this._x=v*_*S+m*M*T,this._y=m*M*S-v*_*T,this._z=m*_*T+v*M*S,this._w=m*_*S-v*M*T;break;case"YXZ":this._x=v*_*S+m*M*T,this._y=m*M*S-v*_*T,this._z=m*_*T-v*M*S,this._w=m*_*S+v*M*T;break;case"ZXY":this._x=v*_*S-m*M*T,this._y=m*M*S+v*_*T,this._z=m*_*T+v*M*S,this._w=m*_*S-v*M*T;break;case"ZYX":this._x=v*_*S-m*M*T,this._y=m*M*S+v*_*T,this._z=m*_*T-v*M*S,this._w=m*_*S+v*M*T;break;case"YZX":this._x=v*_*S+m*M*T,this._y=m*M*S+v*_*T,this._z=m*_*T-v*M*S,this._w=m*_*S-v*M*T;break;case"XZY":this._x=v*_*S-m*M*T,this._y=m*M*S-v*_*T,this._z=m*_*T+v*M*S,this._w=m*_*S+v*M*T;break;default:ht("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],c=t[8],u=t[1],d=t[5],g=t[9],m=t[2],_=t[6],S=t[10],v=r+d+S;if(v>0){const M=.5/Math.sqrt(v+1);this._w=.25/M,this._x=(_-g)*M,this._y=(c-m)*M,this._z=(u-o)*M}else if(r>d&&r>S){const M=2*Math.sqrt(1+r-d-S);this._w=(_-g)/M,this._x=.25*M,this._y=(o+u)/M,this._z=(c+m)/M}else if(d>S){const M=2*Math.sqrt(1+d-r-S);this._w=(c-m)/M,this._x=(o+u)/M,this._y=.25*M,this._z=(g+_)/M}else{const M=2*Math.sqrt(1+S-r-d);this._w=(u-o)/M,this._x=(c+m)/M,this._y=(g+_)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,c=e._z,u=e._w,d=t._x,g=t._y,m=t._z,_=t._w;return this._x=r*_+u*d+o*m-c*g,this._y=o*_+u*g+c*d-r*m,this._z=c*_+u*m+r*g-o*d,this._w=u*_-r*d-o*g-c*m,this._onChangeCallback(),this}slerp(e,t){let r=e._x,o=e._y,c=e._z,u=e._w,d=this.dot(e);d<0&&(r=-r,o=-o,c=-c,u=-u,d=-d);let g=1-t;if(d<.9995){const m=Math.acos(d),_=Math.sin(m);g=Math.sin(g*m)/_,t=Math.sin(t*m)/_,this._x=this._x*g+r*t,this._y=this._y*g+o*t,this._z=this._z*g+c*t,this._w=this._w*g+u*t,this._onChangeCallback()}else this._x=this._x*g+r*t,this._y=this._y*g+o*t,this._z=this._z*g+c*t,this._w=this._w*g+u*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),c*Math.sin(t),c*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Dd=class Dd{constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ym.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ym.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,c=e.elements;return this.x=c[0]*t+c[3]*r+c[6]*o,this.y=c[1]*t+c[4]*r+c[7]*o,this.z=c[2]*t+c[5]*r+c[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,c=e.elements,u=1/(c[3]*t+c[7]*r+c[11]*o+c[15]);return this.x=(c[0]*t+c[4]*r+c[8]*o+c[12])*u,this.y=(c[1]*t+c[5]*r+c[9]*o+c[13])*u,this.z=(c[2]*t+c[6]*r+c[10]*o+c[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,c=e.x,u=e.y,d=e.z,g=e.w,m=2*(u*o-d*r),_=2*(d*t-c*o),S=2*(c*r-u*t);return this.x=t+g*m+u*S-d*_,this.y=r+g*_+d*m-c*S,this.z=o+g*S+c*_-u*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,c=e.elements;return this.x=c[0]*t+c[4]*r+c[8]*o,this.y=c[1]*t+c[5]*r+c[9]*o,this.z=c[2]*t+c[6]*r+c[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(St(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,c=e.z,u=t.x,d=t.y,g=t.z;return this.x=o*g-c*d,this.y=c*u-r*g,this.z=r*d-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Xu.copy(this).projectOnVector(e),this.sub(Xu)}reflect(e){return this.sub(Xu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(St(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Dd.prototype.isVector3=!0;let oe=Dd;const Xu=new oe,ym=new Fr,Ld=class Ld{constructor(e,t,r,o,c,u,d,g,m){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,c,u,d,g,m)}set(e,t,r,o,c,u,d,g,m){const _=this.elements;return _[0]=e,_[1]=o,_[2]=d,_[3]=t,_[4]=c,_[5]=g,_[6]=r,_[7]=u,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,c=this.elements,u=r[0],d=r[3],g=r[6],m=r[1],_=r[4],S=r[7],v=r[2],M=r[5],T=r[8],P=o[0],x=o[3],y=o[6],N=o[1],k=o[4],C=o[7],U=o[2],D=o[5],E=o[8];return c[0]=u*P+d*N+g*U,c[3]=u*x+d*k+g*D,c[6]=u*y+d*C+g*E,c[1]=m*P+_*N+S*U,c[4]=m*x+_*k+S*D,c[7]=m*y+_*C+S*E,c[2]=v*P+M*N+T*U,c[5]=v*x+M*k+T*D,c[8]=v*y+M*C+T*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],c=e[3],u=e[4],d=e[5],g=e[6],m=e[7],_=e[8];return t*u*_-t*d*m-r*c*_+r*d*g+o*c*m-o*u*g}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],c=e[3],u=e[4],d=e[5],g=e[6],m=e[7],_=e[8],S=_*u-d*m,v=d*g-_*c,M=m*c-u*g,T=t*S+r*v+o*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const P=1/T;return e[0]=S*P,e[1]=(o*m-_*r)*P,e[2]=(d*r-o*u)*P,e[3]=v*P,e[4]=(_*t-o*g)*P,e[5]=(o*c-d*t)*P,e[6]=M*P,e[7]=(r*g-m*t)*P,e[8]=(u*t-r*c)*P,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,c,u,d){const g=Math.cos(c),m=Math.sin(c);return this.set(r*g,r*m,-r*(g*u+m*d)+u+e,-o*m,o*g,-o*(-m*u+g*d)+d+t,0,0,1),this}scale(e,t){return Xl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qu.makeScale(e,t)),this}rotate(e){return Xl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qu.makeRotation(-e)),this}translate(e,t){return Xl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ld.prototype.isMatrix3=!0;let dt=Ld;const qu=new dt,xm=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sm=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cy(){const a={enabled:!0,workingColorSpace:Ql,spaces:{},convert:function(o,c,u){return this.enabled===!1||c===u||!c||!u||(this.spaces[c].transfer===Ft&&(o.r=sr(o.r),o.g=sr(o.g),o.b=sr(o.b)),this.spaces[c].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[c].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Ft&&(o.r=Qa(o.r),o.g=Qa(o.g),o.b=Qa(o.b))),o},workingToColorSpace:function(o,c){return this.convert(o,this.workingColorSpace,c)},colorSpaceToWorking:function(o,c){return this.convert(o,c,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Pr?Jl:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,c=this.workingColorSpace){return o.fromArray(this.spaces[c].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,c,u){return o.copy(this.spaces[u].fromXYZ).multiply(this.spaces[c].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return a.define({[Ql]:{primaries:e,whitePoint:r,transfer:Jl,toXYZ:xm,fromXYZ:Sm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:e,whitePoint:r,transfer:Ft,toXYZ:xm,fromXYZ:Sm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),a}const bt=cy();function sr(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Qa(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let Ua;class uy{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Ua===void 0&&(Ua=jl("canvas")),Ua.width=e.width,Ua.height=e.height;const o=Ua.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=Ua}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=jl("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),c=o.data;for(let u=0;u<c.length;u++)c[u]=sr(c[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(sr(t[r]/255)*255):t[r]=sr(t[r]);return{data:t,width:e.width,height:e.height}}else return ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let hy=0;class Sd{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hy++}),this.uuid=to(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let c;if(Array.isArray(o)){c=[];for(let u=0,d=o.length;u<d;u++)o[u].isDataTexture?c.push(Yu(o[u].image)):c.push(Yu(o[u]))}else c=Yu(o);r.url=c}return t||(e.images[this.uuid]=r),r}}function Yu(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?uy.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(ht("Texture: Unable to serialize Texture."),{})}let dy=0;const Ku=new oe;class kn extends kr{constructor(e=kn.DEFAULT_IMAGE,t=kn.DEFAULT_MAPPING,r=rr,o=rr,c=Yn,u=Dr,d=Bi,g=ri,m=kn.DEFAULT_ANISOTROPY,_=Pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dy++}),this.uuid=to(),this.name="",this.source=new Sd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=c,this.minFilter=u,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=g,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ku).x}get height(){return this.source.getSize(Ku).y}get depth(){return this.source.getSize(Ku).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){ht(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ht(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ah:e.x=e.x-Math.floor(e.x);break;case rr:e.x=e.x<0?0:1;break;case Ch:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ah:e.y=e.y-Math.floor(e.y);break;case rr:e.y=e.y<0?0:1;break;case Ch:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=Dg;kn.DEFAULT_ANISOTROPY=1;const Id=class Id{constructor(e=0,t=0,r=0,o=1){this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,c=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*c,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*c,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*c,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,c;const g=e.elements,m=g[0],_=g[4],S=g[8],v=g[1],M=g[5],T=g[9],P=g[2],x=g[6],y=g[10];if(Math.abs(_-v)<.01&&Math.abs(S-P)<.01&&Math.abs(T-x)<.01){if(Math.abs(_+v)<.1&&Math.abs(S+P)<.1&&Math.abs(T+x)<.1&&Math.abs(m+M+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const k=(m+1)/2,C=(M+1)/2,U=(y+1)/2,D=(_+v)/4,E=(S+P)/4,R=(T+x)/4;return k>C&&k>U?k<.01?(r=0,o=.707106781,c=.707106781):(r=Math.sqrt(k),o=D/r,c=E/r):C>U?C<.01?(r=.707106781,o=0,c=.707106781):(o=Math.sqrt(C),r=D/o,c=R/o):U<.01?(r=.707106781,o=.707106781,c=0):(c=Math.sqrt(U),r=E/c,o=R/c),this.set(r,o,c,t),this}let N=Math.sqrt((x-T)*(x-T)+(S-P)*(S-P)+(v-_)*(v-_));return Math.abs(N)<.001&&(N=1),this.x=(x-T)/N,this.y=(S-P)/N,this.z=(v-_)/N,this.w=Math.acos((m+M+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(St(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Id.prototype.isVector4=!0;let en=Id;class fy extends kr{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new en(0,0,e,t),this.scissorTest=!1,this.viewport=new en(0,0,e,t),this.textures=[];const o=r.count;for(let c=0;c<o;c++)this.textures[c]=new kn({width:e,height:t,depth:r.depth}),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,c=this.textures.length;o<c;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new Sd(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zi extends fy{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class Wg extends kn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=wn,this.minFilter=wn,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class py extends kn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=wn,this.minFilter=wn,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const tc=class tc{constructor(e,t,r,o,c,u,d,g,m,_,S,v,M,T,P,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,c,u,d,g,m,_,S,v,M,T,P,x)}set(e,t,r,o,c,u,d,g,m,_,S,v,M,T,P,x){const y=this.elements;return y[0]=e,y[4]=t,y[8]=r,y[12]=o,y[1]=c,y[5]=u,y[9]=d,y[13]=g,y[2]=m,y[6]=_,y[10]=S,y[14]=v,y[3]=M,y[7]=T,y[11]=P,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tc().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,r=e.elements,o=1/Fa.setFromMatrixColumn(e,0).length(),c=1/Fa.setFromMatrixColumn(e,1).length(),u=1/Fa.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*c,t[5]=r[5]*c,t[6]=r[6]*c,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,c=e.z,u=Math.cos(r),d=Math.sin(r),g=Math.cos(o),m=Math.sin(o),_=Math.cos(c),S=Math.sin(c);if(e.order==="XYZ"){const v=u*_,M=u*S,T=d*_,P=d*S;t[0]=g*_,t[4]=-g*S,t[8]=m,t[1]=M+T*m,t[5]=v-P*m,t[9]=-d*g,t[2]=P-v*m,t[6]=T+M*m,t[10]=u*g}else if(e.order==="YXZ"){const v=g*_,M=g*S,T=m*_,P=m*S;t[0]=v+P*d,t[4]=T*d-M,t[8]=u*m,t[1]=u*S,t[5]=u*_,t[9]=-d,t[2]=M*d-T,t[6]=P+v*d,t[10]=u*g}else if(e.order==="ZXY"){const v=g*_,M=g*S,T=m*_,P=m*S;t[0]=v-P*d,t[4]=-u*S,t[8]=T+M*d,t[1]=M+T*d,t[5]=u*_,t[9]=P-v*d,t[2]=-u*m,t[6]=d,t[10]=u*g}else if(e.order==="ZYX"){const v=u*_,M=u*S,T=d*_,P=d*S;t[0]=g*_,t[4]=T*m-M,t[8]=v*m+P,t[1]=g*S,t[5]=P*m+v,t[9]=M*m-T,t[2]=-m,t[6]=d*g,t[10]=u*g}else if(e.order==="YZX"){const v=u*g,M=u*m,T=d*g,P=d*m;t[0]=g*_,t[4]=P-v*S,t[8]=T*S+M,t[1]=S,t[5]=u*_,t[9]=-d*_,t[2]=-m*_,t[6]=M*S+T,t[10]=v-P*S}else if(e.order==="XZY"){const v=u*g,M=u*m,T=d*g,P=d*m;t[0]=g*_,t[4]=-S,t[8]=m*_,t[1]=v*S+P,t[5]=u*_,t[9]=M*S-T,t[2]=T*S-M,t[6]=d*_,t[10]=P*S+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(my,e,gy)}lookAt(e,t,r){const o=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),br.crossVectors(r,ei),br.lengthSq()===0&&(Math.abs(r.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),br.crossVectors(r,ei)),br.normalize(),gl.crossVectors(ei,br),o[0]=br.x,o[4]=gl.x,o[8]=ei.x,o[1]=br.y,o[5]=gl.y,o[9]=ei.y,o[2]=br.z,o[6]=gl.z,o[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,c=this.elements,u=r[0],d=r[4],g=r[8],m=r[12],_=r[1],S=r[5],v=r[9],M=r[13],T=r[2],P=r[6],x=r[10],y=r[14],N=r[3],k=r[7],C=r[11],U=r[15],D=o[0],E=o[4],R=o[8],H=o[12],B=o[1],F=o[5],V=o[9],J=o[13],z=o[2],Q=o[6],ue=o[10],$=o[14],j=o[3],K=o[7],Z=o[11],I=o[15];return c[0]=u*D+d*B+g*z+m*j,c[4]=u*E+d*F+g*Q+m*K,c[8]=u*R+d*V+g*ue+m*Z,c[12]=u*H+d*J+g*$+m*I,c[1]=_*D+S*B+v*z+M*j,c[5]=_*E+S*F+v*Q+M*K,c[9]=_*R+S*V+v*ue+M*Z,c[13]=_*H+S*J+v*$+M*I,c[2]=T*D+P*B+x*z+y*j,c[6]=T*E+P*F+x*Q+y*K,c[10]=T*R+P*V+x*ue+y*Z,c[14]=T*H+P*J+x*$+y*I,c[3]=N*D+k*B+C*z+U*j,c[7]=N*E+k*F+C*Q+U*K,c[11]=N*R+k*V+C*ue+U*Z,c[15]=N*H+k*J+C*$+U*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],c=e[12],u=e[1],d=e[5],g=e[9],m=e[13],_=e[2],S=e[6],v=e[10],M=e[14],T=e[3],P=e[7],x=e[11],y=e[15],N=g*M-m*v,k=d*M-m*S,C=d*v-g*S,U=u*M-m*_,D=u*v-g*_,E=u*S-d*_;return t*(P*N-x*k+y*C)-r*(T*N-x*U+y*D)+o*(T*k-P*U+y*E)-c*(T*C-P*D+x*E)}determinantAffine(){const e=this.elements,t=e[0],r=e[4],o=e[8],c=e[1],u=e[5],d=e[9],g=e[2],m=e[6],_=e[10];return t*(u*_-d*m)-r*(c*_-d*g)+o*(c*m-u*g)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],c=e[3],u=e[4],d=e[5],g=e[6],m=e[7],_=e[8],S=e[9],v=e[10],M=e[11],T=e[12],P=e[13],x=e[14],y=e[15],N=t*d-r*u,k=t*g-o*u,C=t*m-c*u,U=r*g-o*d,D=r*m-c*d,E=o*m-c*g,R=_*P-S*T,H=_*x-v*T,B=_*y-M*T,F=S*x-v*P,V=S*y-M*P,J=v*y-M*x,z=N*J-k*V+C*F+U*B-D*H+E*R;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Q=1/z;return e[0]=(d*J-g*V+m*F)*Q,e[1]=(o*V-r*J-c*F)*Q,e[2]=(P*E-x*D+y*U)*Q,e[3]=(v*D-S*E-M*U)*Q,e[4]=(g*B-u*J-m*H)*Q,e[5]=(t*J-o*B+c*H)*Q,e[6]=(x*C-T*E-y*k)*Q,e[7]=(_*E-v*C+M*k)*Q,e[8]=(u*V-d*B+m*R)*Q,e[9]=(r*B-t*V-c*R)*Q,e[10]=(T*D-P*C+y*N)*Q,e[11]=(S*C-_*D-M*N)*Q,e[12]=(d*H-u*F-g*R)*Q,e[13]=(t*F-r*H+o*R)*Q,e[14]=(P*k-T*U-x*N)*Q,e[15]=(_*U-S*k+v*N)*Q,this}scale(e){const t=this.elements,r=e.x,o=e.y,c=e.z;return t[0]*=r,t[4]*=o,t[8]*=c,t[1]*=r,t[5]*=o,t[9]*=c,t[2]*=r,t[6]*=o,t[10]*=c,t[3]*=r,t[7]*=o,t[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),c=1-r,u=e.x,d=e.y,g=e.z,m=c*u,_=c*d;return this.set(m*u+r,m*d-o*g,m*g+o*d,0,m*d+o*g,_*d+r,_*g-o*u,0,m*g-o*d,_*g+o*u,c*g*g+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,c,u){return this.set(1,r,c,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,c=t._x,u=t._y,d=t._z,g=t._w,m=c+c,_=u+u,S=d+d,v=c*m,M=c*_,T=c*S,P=u*_,x=u*S,y=d*S,N=g*m,k=g*_,C=g*S,U=r.x,D=r.y,E=r.z;return o[0]=(1-(P+y))*U,o[1]=(M+C)*U,o[2]=(T-k)*U,o[3]=0,o[4]=(M-C)*D,o[5]=(1-(v+y))*D,o[6]=(x+N)*D,o[7]=0,o[8]=(T+k)*E,o[9]=(x-N)*E,o[10]=(1-(v+P))*E,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const c=this.determinantAffine();if(c===0)return r.set(1,1,1),t.identity(),this;let u=Fa.set(o[0],o[1],o[2]).length();const d=Fa.set(o[4],o[5],o[6]).length(),g=Fa.set(o[8],o[9],o[10]).length();c<0&&(u=-u),yi.copy(this);const m=1/u,_=1/d,S=1/g;return yi.elements[0]*=m,yi.elements[1]*=m,yi.elements[2]*=m,yi.elements[4]*=_,yi.elements[5]*=_,yi.elements[6]*=_,yi.elements[8]*=S,yi.elements[9]*=S,yi.elements[10]*=S,t.setFromRotationMatrix(yi),r.x=u,r.y=d,r.z=g,this}makePerspective(e,t,r,o,c,u,d=Ti,g=!1){const m=this.elements,_=2*c/(t-e),S=2*c/(r-o),v=(t+e)/(t-e),M=(r+o)/(r-o);let T,P;if(g)T=c/(u-c),P=u*c/(u-c);else if(d===Ti)T=-(u+c)/(u-c),P=-2*u*c/(u-c);else if(d===js)T=-u/(u-c),P=-u*c/(u-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=v,m[12]=0,m[1]=0,m[5]=S,m[9]=M,m[13]=0,m[2]=0,m[6]=0,m[10]=T,m[14]=P,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,t,r,o,c,u,d=Ti,g=!1){const m=this.elements,_=2/(t-e),S=2/(r-o),v=-(t+e)/(t-e),M=-(r+o)/(r-o);let T,P;if(g)T=1/(u-c),P=u/(u-c);else if(d===Ti)T=-2/(u-c),P=-(u+c)/(u-c);else if(d===js)T=-1/(u-c),P=-c/(u-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=0,m[12]=v,m[1]=0,m[5]=S,m[9]=0,m[13]=M,m[2]=0,m[6]=0,m[10]=T,m[14]=P,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}};tc.prototype.isMatrix4=!0;let $t=tc;const Fa=new oe,yi=new $t,my=new oe(0,0,0),gy=new oe(1,1,1),br=new oe,gl=new oe,ei=new oe,Em=new $t,Mm=new Fr;class Or{constructor(e=0,t=0,r=0,o=Or.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,c=o[0],u=o[4],d=o[8],g=o[1],m=o[5],_=o[9],S=o[2],v=o[6],M=o[10];switch(t){case"XYZ":this._y=Math.asin(St(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,M),this._z=Math.atan2(-u,c)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-St(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(g,m)):(this._y=Math.atan2(-S,c),this._z=0);break;case"ZXY":this._x=Math.asin(St(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-S,M),this._z=Math.atan2(-u,m)):(this._y=0,this._z=Math.atan2(g,c));break;case"ZYX":this._y=Math.asin(-St(S,-1,1)),Math.abs(S)<.9999999?(this._x=Math.atan2(v,M),this._z=Math.atan2(g,c)):(this._x=0,this._z=Math.atan2(-u,m));break;case"YZX":this._z=Math.asin(St(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-S,c)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-St(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-_,M),this._y=0);break;default:ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Em.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Em,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mm.setFromEuler(this),this.setFromQuaternion(Mm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Or.DEFAULT_ORDER="XYZ";class Ed{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let vy=0;const Tm=new oe,Oa=new Fr,Qi=new $t,vl=new oe,Bs=new oe,_y=new oe,yy=new Fr,wm=new oe(1,0,0),bm=new oe(0,1,0),Am=new oe(0,0,1),Cm={type:"added"},xy={type:"removed"},ka={type:"childadded",child:null},$u={type:"childremoved",child:null};class bn extends kr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vy++}),this.uuid=to(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bn.DEFAULT_UP.clone();const e=new oe,t=new Or,r=new Fr,o=new oe(1,1,1);function c(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(c),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new $t},normalMatrix:{value:new dt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=bn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ed,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oa.setFromAxisAngle(e,t),this.quaternion.multiply(Oa),this}rotateOnWorldAxis(e,t){return Oa.setFromAxisAngle(e,t),this.quaternion.premultiply(Oa),this}rotateX(e){return this.rotateOnAxis(wm,e)}rotateY(e){return this.rotateOnAxis(bm,e)}rotateZ(e){return this.rotateOnAxis(Am,e)}translateOnAxis(e,t){return Tm.copy(e).applyQuaternion(this.quaternion),this.position.add(Tm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wm,e)}translateY(e){return this.translateOnAxis(bm,e)}translateZ(e){return this.translateOnAxis(Am,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?vl.copy(e):vl.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Bs,vl,this.up):Qi.lookAt(vl,Bs,this.up),this.quaternion.setFromRotationMatrix(Qi),o&&(Qi.extractRotation(o.matrixWorld),Oa.setFromRotationMatrix(Qi),this.quaternion.premultiply(Oa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cm),ka.child=e,this.dispatchEvent(ka),ka.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xy),$u.child=e,this.dispatchEvent($u),$u.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cm),ka.child=e,this.dispatchEvent(ka),ka.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let c=0,u=o.length;c<u;c++)o[c].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,e,_y),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,yy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,r=e.y,o=e.z,c=this.matrix.elements;c[12]+=t-c[0]*t-c[4]*r-c[8]*o,c[13]+=r-c[1]*t-c[5]*r-c[9]*o,c[14]+=o-c[2]*t-c[6]*r-c[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){const c=this.children;for(let u=0,d=c.length;u<d;u++)c[u].updateWorldMatrix(!1,!0,r)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(d=>({...d})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function c(d,g){return d[g.uuid]===void 0&&(d[g.uuid]=g.toJSON(e)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const g=d.shapes;if(Array.isArray(g))for(let m=0,_=g.length;m<_;m++){const S=g[m];c(e.shapes,S)}else c(e.shapes,g)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let g=0,m=this.material.length;g<m;g++)d.push(c(e.materials,this.material[g]));o.material=d}else o.material=c(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const g=this.animations[d];o.animations.push(c(e.animations,g))}}if(t){const d=u(e.geometries),g=u(e.materials),m=u(e.textures),_=u(e.images),S=u(e.shapes),v=u(e.skeletons),M=u(e.animations),T=u(e.nodes);d.length>0&&(r.geometries=d),g.length>0&&(r.materials=g),m.length>0&&(r.textures=m),_.length>0&&(r.images=_),S.length>0&&(r.shapes=S),v.length>0&&(r.skeletons=v),M.length>0&&(r.animations=M),T.length>0&&(r.nodes=T)}return r.object=o,r;function u(d){const g=[];for(const m in d){const _=d[m];delete _.metadata,g.push(_)}return g}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}bn.DEFAULT_UP=new oe(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class qs extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Sy={type:"move"};class Zu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new oe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new oe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new oe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new oe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,c=null,u=null;const d=this._targetRay,g=this._grip,m=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(m&&e.hand){u=!0;for(const P of e.hand.values()){const x=t.getJointPose(P,r),y=this._getHandJoint(m,P);x!==null&&(y.matrix.fromArray(x.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=x.radius),y.visible=x!==null}const _=m.joints["index-finger-tip"],S=m.joints["thumb-tip"],v=_.position.distanceTo(S.position),M=.02,T=.005;m.inputState.pinching&&v>M+T?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&v<=M-T&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else g!==null&&e.gripSpace&&(c=t.getPose(e.gripSpace,r),c!==null&&(g.matrix.fromArray(c.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,c.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(c.linearVelocity)):g.hasLinearVelocity=!1,c.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(c.angularVelocity)):g.hasAngularVelocity=!1,g.eventsEnabled&&g.dispatchEvent({type:"gripUpdated",data:e,target:this})));d!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&c!==null&&(o=c),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(Sy)))}return d!==null&&(d.visible=o!==null),g!==null&&(g.visible=c!==null),m!==null&&(m.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new qs;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const Xg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ar={h:0,s:0,l:0},_l={h:0,s:0,l:0};function Qu(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}class At{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,o=bt.workingColorSpace){return this.r=e,this.g=t,this.b=r,bt.colorSpaceToWorking(this,o),this}setHSL(e,t,r,o=bt.workingColorSpace){if(e=ry(e,1),t=St(t,0,1),r=St(r,0,1),t===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+t):r+t-r*t,u=2*r-c;this.r=Qu(u,c,e+1/3),this.g=Qu(u,c,e),this.b=Qu(u,c,e-1/3)}return bt.colorSpaceToWorking(this,o),this}setStyle(e,t=ni){function r(c){c!==void 0&&parseFloat(c)<1&&ht("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const u=o[1],d=o[2];switch(u){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,t);if(c=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(100,parseFloat(c[1]))/100,Math.min(100,parseFloat(c[2]))/100,Math.min(100,parseFloat(c[3]))/100,t);break;case"hsl":case"hsla":if(c=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,t);break;default:ht("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=o[1],u=c.length;if(u===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(c,16),t);ht("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ni){const r=Xg[e.toLowerCase()];return r!==void 0?this.setHex(r,t):ht("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=Qa(e.r),this.g=Qa(e.g),this.b=Qa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ni){return bt.workingToColorSpace(Ln.copy(this),e),Math.round(St(Ln.r*255,0,255))*65536+Math.round(St(Ln.g*255,0,255))*256+Math.round(St(Ln.b*255,0,255))}getHexString(e=ni){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Ln.copy(this),t);const r=Ln.r,o=Ln.g,c=Ln.b,u=Math.max(r,o,c),d=Math.min(r,o,c);let g,m;const _=(d+u)/2;if(d===u)g=0,m=0;else{const S=u-d;switch(m=_<=.5?S/(u+d):S/(2-u-d),u){case r:g=(o-c)/S+(o<c?6:0);break;case o:g=(c-r)/S+2;break;case c:g=(r-o)/S+4;break}g/=6}return e.h=g,e.s=m,e.l=_,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=ni){bt.workingToColorSpace(Ln.copy(this),e);const t=Ln.r,r=Ln.g,o=Ln.b;return e!==ni?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Ar),this.setHSL(Ar.h+e,Ar.s+t,Ar.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Ar),e.getHSL(_l);const r=Wu(Ar.h,_l.h,t),o=Wu(Ar.s,_l.s,t),c=Wu(Ar.l,_l.l,t);return this.setHSL(r,o,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,c=e.elements;return this.r=c[0]*t+c[3]*r+c[6]*o,this.g=c[1]*t+c[4]*r+c[7]*o,this.b=c[2]*t+c[5]*r+c[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new At;At.NAMES=Xg;class Ey extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Or,this.environmentIntensity=1,this.environmentRotation=new Or,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const xi=new oe,Ji=new oe,Ju=new oe,ji=new oe,Ba=new oe,za=new oe,Rm=new oe,ju=new oe,eh=new oe,th=new oe,nh=new en,ih=new en,rh=new en;class Mi{constructor(e=new oe,t=new oe,r=new oe){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),xi.subVectors(e,t),o.cross(xi);const c=o.lengthSq();return c>0?o.multiplyScalar(1/Math.sqrt(c)):o.set(0,0,0)}static getBarycoord(e,t,r,o,c){xi.subVectors(o,t),Ji.subVectors(r,t),Ju.subVectors(e,t);const u=xi.dot(xi),d=xi.dot(Ji),g=xi.dot(Ju),m=Ji.dot(Ji),_=Ji.dot(Ju),S=u*m-d*d;if(S===0)return c.set(0,0,0),null;const v=1/S,M=(m*g-d*_)*v,T=(u*_-d*g)*v;return c.set(1-M-T,T,M)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,r,o,c,u,d,g){return this.getBarycoord(e,t,r,o,ji)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(c,ji.x),g.addScaledVector(u,ji.y),g.addScaledVector(d,ji.z),g)}static getInterpolatedAttribute(e,t,r,o,c,u){return nh.setScalar(0),ih.setScalar(0),rh.setScalar(0),nh.fromBufferAttribute(e,t),ih.fromBufferAttribute(e,r),rh.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(nh,c.x),u.addScaledVector(ih,c.y),u.addScaledVector(rh,c.z),u}static isFrontFacing(e,t,r,o){return xi.subVectors(r,t),Ji.subVectors(e,t),xi.cross(Ji).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),xi.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Mi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Mi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,c){return Mi.getInterpolation(e,this.a,this.b,this.c,t,r,o,c)}containsPoint(e){return Mi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Mi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,c=this.c;let u,d;Ba.subVectors(o,r),za.subVectors(c,r),ju.subVectors(e,r);const g=Ba.dot(ju),m=za.dot(ju);if(g<=0&&m<=0)return t.copy(r);eh.subVectors(e,o);const _=Ba.dot(eh),S=za.dot(eh);if(_>=0&&S<=_)return t.copy(o);const v=g*S-_*m;if(v<=0&&g>=0&&_<=0&&g-_>0)return u=g/(g-_),t.copy(r).addScaledVector(Ba,u);th.subVectors(e,c);const M=Ba.dot(th),T=za.dot(th);if(T>=0&&M<=T)return t.copy(c);const P=M*m-g*T;if(P<=0&&m>=0&&T<=0)return d=m/(m-T),t.copy(r).addScaledVector(za,d);const x=_*T-M*S;if(x<=0&&S-_>=0&&M-T>=0)return Rm.subVectors(c,o),d=(S-_)/(S-_+(M-T)),t.copy(o).addScaledVector(Rm,d);const y=1/(x+P+v);return u=P*y,d=v*y,t.copy(r).addScaledVector(Ba,u).addScaledVector(za,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class no{constructor(e=new oe(1/0,1/0,1/0),t=new oe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(t===!0&&c!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let u=0,d=c.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,Si):Si.fromBufferAttribute(c,u),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),yl.copy(r.boundingBox)),yl.applyMatrix4(e.matrixWorld),this.union(yl)}const o=e.children;for(let c=0,u=o.length;c<u;c++)this.expandByObject(o[c],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zs),xl.subVectors(this.max,zs),Ha.subVectors(e.a,zs),Ga.subVectors(e.b,zs),Va.subVectors(e.c,zs),Cr.subVectors(Ga,Ha),Rr.subVectors(Va,Ga),jr.subVectors(Ha,Va);let t=[0,-Cr.z,Cr.y,0,-Rr.z,Rr.y,0,-jr.z,jr.y,Cr.z,0,-Cr.x,Rr.z,0,-Rr.x,jr.z,0,-jr.x,-Cr.y,Cr.x,0,-Rr.y,Rr.x,0,-jr.y,jr.x,0];return!ah(t,Ha,Ga,Va,xl)||(t=[1,0,0,0,1,0,0,0,1],!ah(t,Ha,Ga,Va,xl))?!1:(Sl.crossVectors(Cr,Rr),t=[Sl.x,Sl.y,Sl.z],ah(t,Ha,Ga,Va,xl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const er=[new oe,new oe,new oe,new oe,new oe,new oe,new oe,new oe],Si=new oe,yl=new no,Ha=new oe,Ga=new oe,Va=new oe,Cr=new oe,Rr=new oe,jr=new oe,zs=new oe,xl=new oe,Sl=new oe,ea=new oe;function ah(a,e,t,r,o){for(let c=0,u=a.length-3;c<=u;c+=3){ea.fromArray(a,c);const d=o.x*Math.abs(ea.x)+o.y*Math.abs(ea.y)+o.z*Math.abs(ea.z),g=e.dot(ea),m=t.dot(ea),_=r.dot(ea);if(Math.max(-Math.max(g,m,_),Math.min(g,m,_))>d)return!1}return!0}const ln=new oe,El=new lt;let My=0;class aa extends kr{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:My++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=j_,this.updateRanges=[],this.gpuType=ki,this.version=0,this._normalizationScale=e!==void 0?xd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,c=this.itemSize;o<c;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)El.fromBufferAttribute(this,t),El.applyMatrix3(e),this.setXY(t,El.x,El.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,c){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o),c=this._normalize(c)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sy(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):oy(e,this.array)}}class qg extends aa{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class Yg extends aa{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class mn extends aa{constructor(e,t,r){super(new Float32Array(e),t,r)}}const Ty=new no,Hs=new oe,sh=new oe;class Md{constructor(e=new oe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Ty.setFromPoints(e).getCenter(r);let o=0;for(let c=0,u=e.length;c<u;c++)o=Math.max(o,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hs.subVectors(e,this.center);const t=Hs.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(Hs,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hs.copy(e.center).add(sh)),this.expandByPoint(Hs.copy(e.center).sub(sh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let wy=0;const hi=new $t,oh=new bn,Wa=new oe,ti=new no,Gs=new no,En=new oe;class wi extends kr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wy++}),this.uuid=to(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ey(e)?Yg:qg)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new dt().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,r){return hi.makeTranslation(e,t,r),this.applyMatrix4(hi),this}scale(e,t,r){return hi.makeScale(e,t,r),this.applyMatrix4(hi),this}lookAt(e){return oh.lookAt(e),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wa).negate(),this.translate(Wa.x,Wa.y,Wa.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,c=e.length;o<c;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new mn(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const c=e[o];t.setXYZ(o,c.x,c.y,c.z||0)}e.length>t.count&&ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new no);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new oe(-1/0,-1/0,-1/0),new oe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const c=t[r];ti.setFromBufferAttribute(c),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Md);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new oe,1/0);return}if(e){const r=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let c=0,u=t.length;c<u;c++){const d=t[c];Gs.setFromBufferAttribute(d),this.morphTargetsRelative?(En.addVectors(ti.min,Gs.min),ti.expandByPoint(En),En.addVectors(ti.max,Gs.max),ti.expandByPoint(En)):(ti.expandByPoint(Gs.min),ti.expandByPoint(Gs.max))}ti.getCenter(r);let o=0;for(let c=0,u=e.count;c<u;c++)En.fromBufferAttribute(e,c),o=Math.max(o,r.distanceToSquared(En));if(t)for(let c=0,u=t.length;c<u;c++){const d=t[c],g=this.morphTargetsRelative;for(let m=0,_=d.count;m<_;m++)En.fromBufferAttribute(d,m),g&&(Wa.fromBufferAttribute(e,m),En.add(Wa)),o=Math.max(o,r.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,c=t.uv;let u=this.getAttribute("tangent");(u===void 0||u.count!==r.count)&&(u=new aa(new Float32Array(4*r.count),4),this.setAttribute("tangent",u));const d=[],g=[],m=new Uint8Array(r.count);for(let H=0;H<r.count;H++)d[H]=new oe,g[H]=new oe;const _=new oe,S=new oe,v=new oe,M=new lt,T=new lt,P=new lt,x=new oe,y=new oe;function N(H,B,F){m[H]=m[B]=m[F]=1,_.fromBufferAttribute(r,H),S.fromBufferAttribute(r,B),v.fromBufferAttribute(r,F),M.fromBufferAttribute(c,H),T.fromBufferAttribute(c,B),P.fromBufferAttribute(c,F),S.sub(_),v.sub(_),T.sub(M),P.sub(M);const V=1/(T.x*P.y-P.x*T.y);isFinite(V)&&(x.copy(S).multiplyScalar(P.y).addScaledVector(v,-T.y).multiplyScalar(V),y.copy(v).multiplyScalar(T.x).addScaledVector(S,-P.x).multiplyScalar(V),d[H].add(x),d[B].add(x),d[F].add(x),g[H].add(y),g[B].add(y),g[F].add(y))}let k=this.groups;k.length===0&&(k=[{start:0,count:e.count}]);for(let H=0,B=k.length;H<B;++H){const F=k[H],V=F.start,J=F.count;for(let z=V,Q=V+J;z<Q;z+=3)N(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const C=new oe,U=new oe,D=new oe,E=new oe;function R(H){D.fromBufferAttribute(o,H),E.copy(D);const B=d[H];C.copy(B),C.sub(D.multiplyScalar(D.dot(B))).normalize(),U.crossVectors(E,B);const V=U.dot(g[H])<0?-1:1;u.setXYZW(H,C.x,C.y,C.z,V)}for(let H=0,B=r.count;H<B;++H)m[H]&&R(H);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new aa(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let v=0,M=r.count;v<M;v++)r.setXYZ(v,0,0,0);const o=new oe,c=new oe,u=new oe,d=new oe,g=new oe,m=new oe,_=new oe,S=new oe;if(e)for(let v=0,M=e.count;v<M;v+=3){const T=e.getX(v+0),P=e.getX(v+1),x=e.getX(v+2);o.fromBufferAttribute(t,T),c.fromBufferAttribute(t,P),u.fromBufferAttribute(t,x),_.subVectors(u,c),S.subVectors(o,c),_.cross(S),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,P),m.fromBufferAttribute(r,x),d.add(_),g.add(_),m.add(_),r.setXYZ(T,d.x,d.y,d.z),r.setXYZ(P,g.x,g.y,g.z),r.setXYZ(x,m.x,m.y,m.z)}else for(let v=0,M=t.count;v<M;v+=3)o.fromBufferAttribute(t,v+0),c.fromBufferAttribute(t,v+1),u.fromBufferAttribute(t,v+2),_.subVectors(u,c),S.subVectors(o,c),_.cross(S),r.setXYZ(v+0,_.x,_.y,_.z),r.setXYZ(v+1,_.x,_.y,_.z),r.setXYZ(v+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)En.fromBufferAttribute(e,t),En.normalize(),e.setXYZ(t,En.x,En.y,En.z)}toNonIndexed(){function e(d,g){const m=d.array,_=d.itemSize,S=d.normalized,v=new m.constructor(g.length*_);let M=0,T=0;for(let P=0,x=g.length;P<x;P++){d.isInterleavedBufferAttribute?M=g[P]*d.data.stride+d.offset:M=g[P]*_;for(let y=0;y<_;y++)v[T++]=m[M++]}return new aa(v,_,S)}if(this.index===null)return ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new wi,r=this.index.array,o=this.attributes;for(const d in o){const g=o[d],m=e(g,r);t.setAttribute(d,m)}const c=this.morphAttributes;for(const d in c){const g=[],m=c[d];for(let _=0,S=m.length;_<S;_++){const v=m[_],M=e(v,r);g.push(M)}t.morphAttributes[d]=g}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,g=u.length;d<g;d++){const m=u[d];t.addGroup(m.start,m.count,m.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const g=this.parameters;for(const m in g)g[m]!==void 0&&(e[m]=g[m]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const g in r){const m=r[g];e.data.attributes[g]=m.toJSON(e.data)}const o={};let c=!1;for(const g in this.morphAttributes){const m=this.morphAttributes[g],_=[];for(let S=0,v=m.length;S<v;S++){const M=m[S];_.push(M.toJSON(e.data))}_.length>0&&(o[g]=_,c=!0)}c&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const o=e.attributes;for(const m in o){const _=o[m];this.setAttribute(m,_.clone(t))}const c=e.morphAttributes;for(const m in c){const _=[],S=c[m];for(let v=0,M=S.length;v<M;v++)_.push(S[v].clone(t));this.morphAttributes[m]=_}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let m=0,_=u.length;m<_;m++){const S=u[m];this.addGroup(S.start,S.count,S.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const g=e.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const lh=new oe,by=new oe,Ay=new dt;class nr{constructor(e=new oe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=lh.subVectors(r,t).cross(by.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){const o=e.delta(lh),c=this.normal.dot(o);if(c===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/c;return r===!0&&(u<0||u>1)?null:t.copy(e.start).addScaledVector(o,u)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Ay.getNormalMatrix(e),o=this.coplanarPoint(lh).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Cy=0;class io extends kr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cy++}),this.uuid=to(),this.name="",this.type="Material",this.blending=$s,this.side=sa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mg,this.blendDst=Tg,this.blendEquation=Ya,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Y_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vu,this.stencilZFail=Vu,this.stencilZPass=Vu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){ht(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ht(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector2&&r&&r.isVector2||o&&o.isEuler&&r&&r.isEuler||o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(c=>c.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(c){const u=[];for(const d in c){const g=c[d];delete g.metadata,u.push(g)}return u}if(t){const c=o(e.textures),u=o(e.images);c.length>0&&(r.textures=c),u.length>0&&(r.images=u)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new At().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new nr().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new lt().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let c=0;c!==o;++c)r[c]=t[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const tr=new oe,ch=new oe,Ml=new oe,Tl=new oe;class Td{constructor(e=new oe,t=new oe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=tr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tr.copy(this.origin).addScaledVector(this.direction,t),tr.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){ch.copy(e).add(t).multiplyScalar(.5),Ml.copy(t).sub(e).normalize(),Tl.copy(this.origin).sub(ch);const c=e.distanceTo(t)*.5,u=-this.direction.dot(Ml),d=Tl.dot(this.direction),g=-Tl.dot(Ml),m=Tl.lengthSq(),_=Math.abs(1-u*u);let S,v,M,T;if(_>0)if(S=u*g-d,v=u*d-g,T=c*_,S>=0)if(v>=-T)if(v<=T){const P=1/_;S*=P,v*=P,M=S*(S+u*v+2*d)+v*(u*S+v+2*g)+m}else v=c,S=Math.max(0,-(u*v+d)),M=-S*S+v*(v+2*g)+m;else v=-c,S=Math.max(0,-(u*v+d)),M=-S*S+v*(v+2*g)+m;else v<=-T?(S=Math.max(0,-(-u*c+d)),v=S>0?-c:Math.min(Math.max(-c,-g),c),M=-S*S+v*(v+2*g)+m):v<=T?(S=0,v=Math.min(Math.max(-c,-g),c),M=v*(v+2*g)+m):(S=Math.max(0,-(u*c+d)),v=S>0?c:Math.min(Math.max(-c,-g),c),M=-S*S+v*(v+2*g)+m);else v=u>0?-c:c,S=Math.max(0,-(u*v+d)),M=-S*S+v*(v+2*g)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,S),o&&o.copy(ch).addScaledVector(Ml,v),M}intersectSphere(e,t){if(e.radius<0)return null;tr.subVectors(e.center,this.origin);const r=tr.dot(this.direction),o=tr.dot(tr)-r*r,c=e.radius*e.radius;if(o>c)return null;const u=Math.sqrt(c-o),d=r-u,g=r+u;return g<0?null:d<0?this.at(g,t):this.at(d,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,c,u,d,g;const m=1/this.direction.x,_=1/this.direction.y,S=1/this.direction.z,v=this.origin;return m>=0?(r=(e.min.x-v.x)*m,o=(e.max.x-v.x)*m):(r=(e.max.x-v.x)*m,o=(e.min.x-v.x)*m),_>=0?(c=(e.min.y-v.y)*_,u=(e.max.y-v.y)*_):(c=(e.max.y-v.y)*_,u=(e.min.y-v.y)*_),r>u||c>o||((c>r||isNaN(r))&&(r=c),(u<o||isNaN(o))&&(o=u),S>=0?(d=(e.min.z-v.z)*S,g=(e.max.z-v.z)*S):(d=(e.max.z-v.z)*S,g=(e.min.z-v.z)*S),r>g||d>o)||((d>r||r!==r)&&(r=d),(g<o||o!==o)&&(o=g),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,tr)!==null}intersectTriangle(e,t,r,o,c){const u=this.origin,d=this.direction,g=d.x,m=d.y,_=d.z,S=e.x-u.x,v=e.y-u.y,M=e.z-u.z,T=t.x-u.x,P=t.y-u.y,x=t.z-u.z,y=r.x-u.x,N=r.y-u.y,k=r.z-u.z,C=Math.abs(g),U=Math.abs(m),D=Math.abs(_);let E,R,H,B,F,V,J,z,Q,ue,$,j;if(C>=U&&C>=D?(H=g,V=S,Q=T,j=y,g>=0?(E=m,R=_,B=v,F=M,J=P,z=x,ue=N,$=k):(E=_,R=m,B=M,F=v,J=x,z=P,ue=k,$=N)):U>=D?(H=m,V=v,Q=P,j=N,m>=0?(E=_,R=g,B=M,F=S,J=x,z=T,ue=k,$=y):(E=g,R=_,B=S,F=M,J=T,z=x,ue=y,$=k)):(H=_,V=M,Q=x,j=k,_>=0?(E=g,R=m,B=S,F=v,J=T,z=P,ue=y,$=N):(E=m,R=g,B=v,F=S,J=P,z=T,ue=N,$=y)),H===0)return null;const K=E/H,Z=R/H,I=1/H,ne=B-K*V,Ce=F-Z*V,re=J-K*Q,ve=z-Z*Q,Se=ue-K*j,Fe=$-Z*j,_e=Se*ve-Fe*re,ze=ne*Fe-Ce*Se,Et=re*Ce-ve*ne;if(o){if(_e<0||ze<0||Et<0)return null}else if((_e<0||ze<0||Et<0)&&(_e>0||ze>0||Et>0))return null;const tt=_e+ze+Et;if(tt===0)return null;const Mt=I*(_e*V+ze*Q+Et*j);return(tt>0?Mt<0:Mt>0)?null:this.at(Mt/tt,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Kg extends io{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Or,this.combine=wg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nm=new $t,ta=new Td,wl=new Md,Pm=new oe,bl=new oe,Al=new oe,Cl=new oe,uh=new oe,Rl=new oe,Dm=new oe,Nl=new oe;class or extends bn{constructor(e=new wi,t=new Kg){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const d=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,c=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(c&&d){Rl.set(0,0,0);for(let g=0,m=c.length;g<m;g++){const _=d[g],S=c[g];_!==0&&(uh.fromBufferAttribute(S,e),u?Rl.addScaledVector(uh,_):Rl.addScaledVector(uh.sub(t),_))}t.add(Rl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.material,c=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),wl.copy(r.boundingSphere),wl.applyMatrix4(c),ta.copy(e.ray).recast(e.near),!(wl.containsPoint(ta.origin)===!1&&(ta.intersectSphere(wl,Pm)===null||ta.origin.distanceToSquared(Pm)>(e.far-e.near)**2))&&(Nm.copy(c).invert(),ta.copy(e.ray).applyMatrix4(Nm),!(r.boundingBox!==null&&ta.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,ta)))}_computeIntersections(e,t,r){let o;const c=this.geometry,u=this.material,d=c.index,g=c.attributes.position,m=c.attributes.uv,_=c.attributes.uv1,S=c.attributes.normal,v=c.groups,M=c.drawRange;if(d!==null)if(Array.isArray(u))for(let T=0,P=v.length;T<P;T++){const x=v[T],y=u[x.materialIndex],N=Math.max(x.start,M.start),k=Math.min(d.count,Math.min(x.start+x.count,M.start+M.count));for(let C=N,U=k;C<U;C+=3){const D=d.getX(C),E=d.getX(C+1),R=d.getX(C+2);o=Pl(this,y,e,r,m,_,S,D,E,R),o&&(o.faceIndex=Math.floor(C/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const T=Math.max(0,M.start),P=Math.min(d.count,M.start+M.count);for(let x=T,y=P;x<y;x+=3){const N=d.getX(x),k=d.getX(x+1),C=d.getX(x+2);o=Pl(this,u,e,r,m,_,S,N,k,C),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}else if(g!==void 0)if(Array.isArray(u))for(let T=0,P=v.length;T<P;T++){const x=v[T],y=u[x.materialIndex],N=Math.max(x.start,M.start),k=Math.min(g.count,Math.min(x.start+x.count,M.start+M.count));for(let C=N,U=k;C<U;C+=3){const D=C,E=C+1,R=C+2;o=Pl(this,y,e,r,m,_,S,D,E,R),o&&(o.faceIndex=Math.floor(C/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const T=Math.max(0,M.start),P=Math.min(g.count,M.start+M.count);for(let x=T,y=P;x<y;x+=3){const N=x,k=x+1,C=x+2;o=Pl(this,u,e,r,m,_,S,N,k,C),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}}}function Ry(a,e,t,r,o,c,u,d){let g;if(e.side===Kn?g=r.intersectTriangle(u,c,o,!0,d):g=r.intersectTriangle(o,c,u,e.side===sa,d),g===null)return null;Nl.copy(d),Nl.applyMatrix4(a.matrixWorld);const m=t.ray.origin.distanceTo(Nl);return m<t.near||m>t.far?null:{distance:m,point:Nl.clone(),object:a}}function Pl(a,e,t,r,o,c,u,d,g,m){a.getVertexPosition(d,bl),a.getVertexPosition(g,Al),a.getVertexPosition(m,Cl);const _=Ry(a,e,t,r,bl,Al,Cl,Dm);if(_){const S=new oe;Mi.getBarycoord(Dm,bl,Al,Cl,S),o&&(_.uv=Mi.getInterpolatedAttribute(o,d,g,m,S,new lt)),c&&(_.uv1=Mi.getInterpolatedAttribute(c,d,g,m,S,new lt)),u&&(_.normal=Mi.getInterpolatedAttribute(u,d,g,m,S,new oe),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const v={a:d,b:g,c:m,normal:new oe,materialIndex:0};Mi.getNormal(bl,Al,Cl,v.normal),_.face=v,_.barycoord=S}return _}class Ny extends kn{constructor(e=null,t=1,r=1,o,c,u,d,g,m=wn,_=wn,S,v){super(null,u,d,g,m,_,o,c,S,v),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const na=new Md,Py=new lt(.5,.5),Dl=new oe;class eo{constructor(e=new nr,t=new nr,r=new nr,o=new nr,c=new nr,u=new nr){this.planes=[e,t,r,o,c,u]}set(e,t,r,o,c,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(o),d[4].copy(c),d[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Ti,r=!1){const o=this.planes,c=e.elements,u=c[0],d=c[1],g=c[2],m=c[3],_=c[4],S=c[5],v=c[6],M=c[7],T=c[8],P=c[9],x=c[10],y=c[11],N=c[12],k=c[13],C=c[14],U=c[15];if(o[0].setComponents(m-u,M-_,y-T,U-N).normalize(),o[1].setComponents(m+u,M+_,y+T,U+N).normalize(),o[2].setComponents(m+d,M+S,y+P,U+k).normalize(),o[3].setComponents(m-d,M-S,y-P,U-k).normalize(),r)o[4].setComponents(g,v,x,C).normalize(),o[5].setComponents(m-g,M-v,y-x,U-C).normalize();else if(o[4].setComponents(m-g,M-v,y-x,U-C).normalize(),t===Ti)o[5].setComponents(m+g,M+v,y+x,U+C).normalize();else if(t===js)o[5].setComponents(g,v,x,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),na.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),na.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(na)}intersectsSprite(e){na.center.set(0,0,0);const t=Py.distanceTo(e.center);return na.radius=.7071067811865476+t,na.applyMatrix4(e.matrixWorld),this.intersectsSphere(na)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let c=0;c<6;c++)if(t[c].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Dl.x=o.normal.x>0?e.max.x:e.min.x,Dl.y=o.normal.y>0?e.max.y:e.min.y,Dl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Dl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Lm=new $t;class wd{constructor(){this.coordinateSystem=Ti,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,r=this._frustums;for(let o=0;o<t.length;o++){const c=t[o];Lm.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),r[o]===void 0&&(r[o]=new eo),r[o].setFromProjectionMatrix(Lm,c.coordinateSystem,c.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,r=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new eo),t[o].copy(r[o]);return this._count=e._count,this}clone(){return new wd().copy(this)}}class $g extends kn{constructor(e=[],t=Ja,r,o,c,u,d,g,m,_){super(e,t,r,o,c,u,d,g,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class es extends kn{constructor(e,t,r=Hi,o,c,u,d=wn,g=wn,m,_=Ur,S=1){if(_!==Ur&&_!==Lr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:t,depth:S};super(v,o,c,u,d,g,_,r,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Zg extends es{constructor(e,t=Hi,r=Ja,o,c,u=wn,d=wn,g,m=Ur){const _={width:e,height:e,depth:1},S=[_,_,_,_,_,_];super(e,e,t,r,o,c,u,d,g,m),this.image=S,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Qg extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ro extends wi{constructor(e=1,t=1,r=1,o=1,c=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:c,depthSegments:u};const d=this;o=Math.floor(o),c=Math.floor(c),u=Math.floor(u);const g=[],m=[],_=[],S=[];let v=0,M=0;T("z","y","x",-1,-1,r,t,e,u,c,0),T("z","y","x",1,-1,r,t,-e,u,c,1),T("x","z","y",1,1,e,r,t,o,u,2),T("x","z","y",1,-1,e,r,-t,o,u,3),T("x","y","z",1,-1,e,t,r,o,c,4),T("x","y","z",-1,-1,e,t,-r,o,c,5),this.setIndex(g),this.setAttribute("position",new mn(m,3)),this.setAttribute("normal",new mn(_,3)),this.setAttribute("uv",new mn(S,2));function T(P,x,y,N,k,C,U,D,E,R,H){const B=C/E,F=U/R,V=C/2,J=U/2,z=D/2,Q=E+1,ue=R+1;let $=0,j=0;const K=new oe;for(let Z=0;Z<ue;Z++){const I=Z*F-J;for(let ne=0;ne<Q;ne++){const Ce=ne*B-V;K[P]=Ce*N,K[x]=I*k,K[y]=z,m.push(K.x,K.y,K.z),K[P]=0,K[x]=0,K[y]=D>0?1:-1,_.push(K.x,K.y,K.z),S.push(ne/E),S.push(1-Z/R),$+=1}}for(let Z=0;Z<R;Z++)for(let I=0;I<E;I++){const ne=v+I+Q*Z,Ce=v+I+Q*(Z+1),re=v+(I+1)+Q*(Z+1),ve=v+(I+1)+Q*Z;g.push(ne,Ce,ve),g.push(Ce,re,ve),j+=6}d.addGroup(M,j,H),M+=j,v+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ro(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class bd extends wi{constructor(e=1,t=32,r=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:r,thetaLength:o},t=Math.max(3,t);const c=[],u=[],d=[],g=[],m=new oe,_=new lt;u.push(0,0,0),d.push(0,0,1),g.push(.5,.5);for(let S=0,v=3;S<=t;S++,v+=3){const M=r+S/t*o;m.x=e*Math.cos(M),m.y=e*Math.sin(M),u.push(m.x,m.y,m.z),d.push(0,0,1),_.x=(u[v]/e+1)/2,_.y=(u[v+1]/e+1)/2,g.push(_.x,_.y)}for(let S=1;S<=t;S++)c.push(S,S+1,0);this.setIndex(c),this.setAttribute("position",new mn(u,3)),this.setAttribute("normal",new mn(d,3)),this.setAttribute("uv",new mn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bd(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ad extends wi{constructor(e=1,t=1,r=1,o=32,c=1,u=!1,d=0,g=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:c,openEnded:u,thetaStart:d,thetaLength:g};const m=this;o=Math.floor(o),c=Math.floor(c);const _=[],S=[],v=[],M=[];let T=0;const P=[],x=r/2;let y=0;N(),u===!1&&(e>0&&k(!0),t>0&&k(!1)),this.setIndex(_),this.setAttribute("position",new mn(S,3)),this.setAttribute("normal",new mn(v,3)),this.setAttribute("uv",new mn(M,2));function N(){const C=new oe,U=new oe;let D=0;const E=(t-e)/r;for(let R=0;R<=c;R++){const H=[],B=R/c,F=B*(t-e)+e;for(let V=0;V<=o;V++){const J=V/o,z=J*g+d,Q=Math.sin(z),ue=Math.cos(z);U.x=F*Q,U.y=-B*r+x,U.z=F*ue,S.push(U.x,U.y,U.z),C.set(Q,E,ue).normalize(),v.push(C.x,C.y,C.z),M.push(J,1-B),H.push(T++)}P.push(H)}for(let R=0;R<o;R++)for(let H=0;H<c;H++){const B=P[H][R],F=P[H+1][R],V=P[H+1][R+1],J=P[H][R+1];(e>0||H!==0)&&(_.push(B,F,J),D+=3),(t>0||H!==c-1)&&(_.push(F,V,J),D+=3)}m.addGroup(y,D,0),y+=D}function k(C){const U=T,D=new lt,E=new oe;let R=0;const H=C===!0?e:t,B=C===!0?1:-1;for(let V=1;V<=o;V++)S.push(0,x*B,0),v.push(0,B,0),M.push(.5,.5),T++;const F=T;for(let V=0;V<=o;V++){const z=V/o*g+d,Q=Math.cos(z),ue=Math.sin(z);E.x=H*ue,E.y=x*B,E.z=H*Q,S.push(E.x,E.y,E.z),v.push(0,B,0),D.x=Q*.5+.5,D.y=ue*.5*B+.5,M.push(D.x,D.y),T++}for(let V=0;V<o;V++){const J=U+V,z=F+V;C===!0?_.push(z,z+1,J):_.push(z+1,z,J),R+=3}m.addGroup(y,R,C===!0?1:2),y+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ad(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class nc extends wi{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const c=e/2,u=t/2,d=Math.floor(r),g=Math.floor(o),m=d+1,_=g+1,S=e/d,v=t/g,M=[],T=[],P=[],x=[];for(let y=0;y<_;y++){const N=y*v-u;for(let k=0;k<m;k++){const C=k*S-c;T.push(C,-N,0),P.push(0,0,1),x.push(k/d),x.push(1-y/g)}}for(let y=0;y<g;y++)for(let N=0;N<d;N++){const k=N+m*y,C=N+m*(y+1),U=N+1+m*(y+1),D=N+1+m*y;M.push(k,C,D),M.push(C,U,D)}this.setIndex(M),this.setAttribute("position",new mn(T,3)),this.setAttribute("normal",new mn(P,3)),this.setAttribute("uv",new mn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nc(e.width,e.height,e.widthSegments,e.heightSegments)}}class Cd extends wi{constructor(e=1,t=32,r=16,o=0,c=Math.PI*2,u=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:c,thetaStart:u,thetaLength:d},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const g=Math.min(u+d,Math.PI);let m=0;const _=[],S=new oe,v=new oe,M=[],T=[],P=[],x=[];for(let y=0;y<=r;y++){const N=[],k=y/r,C=u+k*d,U=e*Math.cos(C),D=Math.sqrt(e*e-U*U);let E=0;y===0&&u===0?E=.5/t:y===r&&g===Math.PI&&(E=-.5/t);for(let R=0;R<=t;R++){const H=R/t,B=o+H*c;S.x=-D*Math.cos(B),S.y=U,S.z=D*Math.sin(B),T.push(S.x,S.y,S.z),v.copy(S).normalize(),P.push(v.x,v.y,v.z),x.push(H+E,1-k),N.push(m++)}_.push(N)}for(let y=0;y<r;y++)for(let N=0;N<t;N++){const k=_[y][N+1],C=_[y][N],U=_[y+1][N],D=_[y+1][N+1];(y!==0||u>0)&&M.push(k,C,D),(y!==r-1||g<Math.PI)&&M.push(C,U,D)}this.setIndex(M),this.setAttribute("position",new mn(T,3)),this.setAttribute("normal",new mn(P,3)),this.setAttribute("uv",new mn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cd(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function ts(a){const e={};for(const t in a){e[t]={};for(const r in a[t]){const o=a[t][r];if(Im(o))o.isRenderTargetTexture?(ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone();else if(Array.isArray(o))if(Im(o[0])){const c=[];for(let u=0,d=o.length;u<d;u++)c[u]=o[u].clone();e[t][r]=c}else e[t][r]=o.slice();else e[t][r]=o}}return e}function On(a){const e={};for(let t=0;t<a.length;t++){const r=ts(a[t]);for(const o in r)e[o]=r[o]}return e}function Im(a){return a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)}function Dy(a){const e=[];for(let t=0;t<a.length;t++)e.push(a[t].clone());return e}function Jg(a){const e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}const Ly={clone:ts,merge:On};var Iy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class la extends io{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Iy,this.fragmentShader=Uy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ts(e.uniforms),this.uniformsGroups=Dy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const r in e.uniforms){const o=e.uniforms[r];switch(this.uniforms[r]={},o.type){case"t":this.uniforms[r].value=t[o.value]||null;break;case"c":this.uniforms[r].value=new At().setHex(o.value);break;case"v2":this.uniforms[r].value=new lt().fromArray(o.value);break;case"v3":this.uniforms[r].value=new oe().fromArray(o.value);break;case"v4":this.uniforms[r].value=new en().fromArray(o.value);break;case"m3":this.uniforms[r].value=new dt().fromArray(o.value);break;case"m4":this.uniforms[r].value=new $t().fromArray(o.value);break;default:this.uniforms[r].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Fy extends la{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ii extends io{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ad,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Or,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Oy extends io{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=X_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ky extends io{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class jg extends bn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new At(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class By extends jg{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const hh=new $t,Um=new oe,Fm=new oe;class zy{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new eo,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Um.setFromMatrixPosition(e.matrixWorld),t.position.copy(Um),Fm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,o){hh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(hh,e.coordinateSystem,e.reversedDepth);const c=this._frameExtents,u=o?o.z/c.x:1,d=o?o.w/c.y:1,g=o?o.x/c.x:0,m=o?o.y/c.y:0;e.coordinateSystem===js||e.reversedDepth?t.set(.5*u,0,0,.5*u+g,0,.5*d,0,.5*d+m,0,0,1,0,0,0,0,1):t.set(.5*u,0,0,.5*u+g,0,.5*d,0,.5*d+m,0,0,.5,.5,0,0,0,1),t.multiply(hh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ll=new oe,Il=new Fr,Ui=new oe;class e0 extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ll,Il,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ll,Il,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){super.updateWorldMatrix(e,t,r),this.matrixWorld.decompose(Ll,Il,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ll,Il,Ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Nr=new oe,Om=new lt,km=new lt;class Ei extends e0{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=sd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ql*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sd*2*Math.atan(Math.tan(ql*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Nr.x,Nr.y).multiplyScalar(-e/Nr.z),Nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Nr.x,Nr.y).multiplyScalar(-e/Nr.z)}getViewSize(e,t){return this.getViewBounds(e,Om,km),t.subVectors(km,Om)}setViewOffset(e,t,r,o,c,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ql*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,c=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const g=u.fullWidth,m=u.fullHeight;c+=u.offsetX*o/g,t-=u.offsetY*r/m,o*=u.width/g,r*=u.height/m}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+o,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class t0 extends e0{constructor(e=-1,t=1,r=1,o=-1,c=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=c,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,c,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let c=r-e,u=r+e,d=o+t,g=o-t;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,u=c+m*this.view.width,d-=_*this.view.offsetY,g=d-_*this.view.height}this.projectionMatrix.makeOrthographic(c,u,d,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Hy extends zy{constructor(){super(new t0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class dh extends jg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new Hy}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Xa=-90,qa=1;class od extends bn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Ei(Xa,qa,e,t);o.layers=this.layers,this.add(o);const c=new Ei(Xa,qa,e,t);c.layers=this.layers,this.add(c);const u=new Ei(Xa,qa,e,t);u.layers=this.layers,this.add(u);const d=new Ei(Xa,qa,e,t);d.layers=this.layers,this.add(d);const g=new Ei(Xa,qa,e,t);g.layers=this.layers,this.add(g);const m=new Ei(Xa,qa,e,t);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,c,u,d,g]=t;for(const m of t)this.remove(m);if(e===Ti)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(e===js)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of t)this.add(m),m.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,u,d,g,m,_]=this.children,S=e.getRenderTarget(),v=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const P=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(r,0,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(r,1,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(r,2,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(r,3,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,g),e.setRenderTarget(r,4,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),r.texture.mipmapsAutoUpdate=P,e.setRenderTarget(r,5,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,_),e.setRenderTarget(S,v,M),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class Gy extends Ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Bm=new $t;class Vy{constructor(e,t,r=0,o=1/0){this.ray=new Td(e,t),this.near=r,this.far=o,this.camera=null,this.layers=new Ed,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Dt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bm),this}intersectObject(e,t=!0,r=[]){return ld(e,this,r,t),r.sort(zm),r}intersectObjects(e,t=!0,r=[]){for(let o=0,c=e.length;o<c;o++)ld(e[o],this,r,t);return r.sort(zm),r}}function zm(a,e){return a.distance-e.distance}function ld(a,e,t,r){let o=!0;if(a.layers.test(e.layers)&&a.raycast(e,t)===!1&&(o=!1),o===!0&&r===!0){const c=a.children;for(let u=0,d=c.length;u<d;u++)ld(c[u],e,t,!0)}}class Hm{constructor(e=1,t=0,r=0){this.radius=e,this.phi=t,this.theta=r}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=St(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(St(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Wy extends kr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Gm(a,e,t,r){const o=Xy(r);switch(t){case Og:return a*e;case Bg:return a*e/o.components*o.byteLength;case vd:return a*e/o.components*o.byteLength;case oa:return a*e*2/o.components*o.byteLength;case _d:return a*e*2/o.components*o.byteLength;case kg:return a*e*3/o.components*o.byteLength;case Bi:return a*e*4/o.components*o.byteLength;case yd:return a*e*4/o.components*o.byteLength;case Hl:case Gl:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Vl:case Wl:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Nh:case Dh:return Math.max(a,16)*Math.max(e,8)/4;case Rh:case Ph:return Math.max(a,8)*Math.max(e,8)/2;case Lh:case Ih:case Fh:case Oh:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Uh:case $l:case kh:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Bh:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case zh:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case Hh:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case Gh:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case Vh:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case Wh:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case qh:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case Yh:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case Kh:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case $h:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case Zh:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case Qh:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case Jh:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case jh:case ed:case td:return Math.ceil(a/4)*Math.ceil(e/4)*16;case nd:case id:return Math.ceil(a/4)*Math.ceil(e/4)*8;case Zl:case rd:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xy(a){switch(a){case ri:case Lg:return{byteLength:1,components:1};case Js:case Ig:case Gi:return{byteLength:2,components:1};case md:case gd:return{byteLength:2,components:4};case Hi:case pd:case ki:return{byteLength:4,components:1};case Ug:case Fg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dd}}));typeof window<"u"&&(window.__THREE__?ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dd);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function n0(){let a=null,e=!1,t=null,r=null;function o(c,u){r=a.requestAnimationFrame(o),t(c,u)}return{start:function(){e!==!0&&t!==null&&a!==null&&(r=a.requestAnimationFrame(o),e=!0)},stop:function(){a!==null&&a.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){t=c},setContext:function(c){a=c}}}function qy(a){const e=new WeakMap;function t(d,g){const m=d.array,_=d.usage,S=m.byteLength,v=a.createBuffer();a.bindBuffer(g,v),a.bufferData(g,m,_),d.onUploadCallback();let M;if(m instanceof Float32Array)M=a.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)M=a.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?M=a.HALF_FLOAT:M=a.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=a.SHORT;else if(m instanceof Uint32Array)M=a.UNSIGNED_INT;else if(m instanceof Int32Array)M=a.INT;else if(m instanceof Int8Array)M=a.BYTE;else if(m instanceof Uint8Array)M=a.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:S}}function r(d,g,m){const _=g.array,S=g.updateRanges;if(a.bindBuffer(m,d),S.length===0)a.bufferSubData(m,0,_);else{S.sort((M,T)=>M.start-T.start);let v=0;for(let M=1;M<S.length;M++){const T=S[v],P=S[M];P.start<=T.start+T.count+1?T.count=Math.max(T.count,P.start+P.count-T.start):(++v,S[v]=P)}S.length=v+1;for(let M=0,T=S.length;M<T;M++){const P=S[M];a.bufferSubData(m,P.start*_.BYTES_PER_ELEMENT,_,P.start,P.count)}g.clearUpdateRanges()}g.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const g=e.get(d);g&&(a.deleteBuffer(g.buffer),e.delete(d))}function u(d,g){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,t(d,g));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,d,g),m.version=d.version}}return{get:o,remove:c,update:u}}var Yy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ky=`#ifdef USE_ALPHAHASH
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
#endif`,$y=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jy=`#ifdef USE_AOMAP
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
#endif`,ex=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tx=`#ifdef USE_BATCHING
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
#endif`,nx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ax=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sx=`#ifdef USE_IRIDESCENCE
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
#endif`,ox=`#ifdef USE_BUMPMAP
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
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gx=`#define PI 3.141592653589793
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
} // validated`,vx=`vec3 transformedNormal = objectNormal;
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
#endif`,_x=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ex="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tx=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Rx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Px=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lx=`#ifdef USE_GRADIENTMAP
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
}`,Ix=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ox=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kx=`#ifdef USE_ENVMAP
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
#endif`,Bx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vx=`PhysicalMaterial material;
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
#endif`,Wx=`uniform sampler2D dfgLUT;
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
}`,Xx=`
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
#endif`,qx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nS=`#if defined( USE_POINTS_UV )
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
#endif`,iS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,aS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sS=`#if defined( USE_MORPHCOLORS )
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
#endif`,oS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lS=`#ifdef USE_MORPHTARGETS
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
#endif`,cS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mS=`#ifdef USE_NORMALMAP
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
#endif`,gS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_S=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,SS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ES=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,MS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,TS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,AS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,CS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,NS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,PS=`float getShadowMask() {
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
}`,DS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,LS=`#ifdef USE_SKINNING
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
#endif`,IS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,US=`#ifdef USE_SKINNING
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
#endif`,FS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,OS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,BS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zS=`#ifdef USE_TRANSMISSION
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
#endif`,HS=`#ifdef USE_TRANSMISSION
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
#endif`,GS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,YS=`uniform sampler2D t2D;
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
}`,KS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$S=`uniform float backgroundBlurriness;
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
}`,ZS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JS=`#include <common>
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
}`,jS=`#if DEPTH_PACKING == 3200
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
}`,eE=`#define DISTANCE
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
}`,tE=`#define DISTANCE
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
}`,nE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rE=`uniform float scale;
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
}`,aE=`uniform vec3 diffuse;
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
}`,sE=`#include <common>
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
}`,oE=`uniform vec3 diffuse;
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
}`,lE=`#define LAMBERT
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
}`,cE=`#define LAMBERT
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
}`,uE=`#define MATCAP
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
}`,hE=`#define MATCAP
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
}`,dE=`#define NORMAL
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
}`,fE=`#define NORMAL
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
}`,pE=`#define PHONG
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
}`,mE=`#define PHONG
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
}`,gE=`#define STANDARD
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
}`,vE=`#define STANDARD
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
}`,_E=`#define TOON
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
}`,yE=`#define TOON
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
}`,xE=`uniform float size;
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
}`,SE=`uniform vec3 diffuse;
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
}`,EE=`#include <common>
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
}`,ME=`uniform vec3 color;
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
}`,TE=`uniform float rotation;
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
}`,wE=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:Yy,alphahash_pars_fragment:Ky,alphamap_fragment:$y,alphamap_pars_fragment:Zy,alphatest_fragment:Qy,alphatest_pars_fragment:Jy,aomap_fragment:jy,aomap_pars_fragment:ex,batching_pars_vertex:tx,batching_vertex:nx,begin_vertex:ix,beginnormal_vertex:rx,bsdfs:ax,iridescence_fragment:sx,bumpmap_pars_fragment:ox,clipping_planes_fragment:lx,clipping_planes_pars_fragment:cx,clipping_planes_pars_vertex:ux,clipping_planes_vertex:hx,color_fragment:dx,color_pars_fragment:fx,color_pars_vertex:px,color_vertex:mx,common:gx,defaultnormal_vertex:vx,displacementmap_pars_vertex:_x,displacementmap_vertex:yx,emissivemap_fragment:xx,emissivemap_pars_fragment:Sx,colorspace_fragment:Ex,colorspace_pars_fragment:Mx,envmap_fragment:Tx,envmap_common_pars_fragment:wx,envmap_pars_fragment:bx,envmap_pars_vertex:Ax,envmap_physical_pars_fragment:kx,envmap_vertex:Cx,fog_vertex:Rx,fog_pars_vertex:Nx,fog_fragment:Px,fog_pars_fragment:Dx,gradientmap_pars_fragment:Lx,lightmap_pars_fragment:Ix,lights_lambert_fragment:Ux,lights_lambert_pars_fragment:Fx,lights_pars_begin:Ox,lights_toon_fragment:Bx,lights_toon_pars_fragment:zx,lights_phong_fragment:Hx,lights_phong_pars_fragment:Gx,lights_physical_fragment:Vx,lights_physical_pars_fragment:Wx,lights_fragment_begin:Xx,lights_fragment_maps:qx,lights_fragment_end:Yx,lightprobes_pars_fragment:Kx,logdepthbuf_fragment:$x,logdepthbuf_pars_fragment:Zx,logdepthbuf_pars_vertex:Qx,logdepthbuf_vertex:Jx,map_fragment:jx,map_pars_fragment:eS,map_particle_fragment:tS,map_particle_pars_fragment:nS,metalnessmap_fragment:iS,metalnessmap_pars_fragment:rS,morphinstance_vertex:aS,morphcolor_vertex:sS,morphnormal_vertex:oS,morphtarget_pars_vertex:lS,morphtarget_vertex:cS,normal_fragment_begin:uS,normal_fragment_maps:hS,normal_pars_fragment:dS,normal_pars_vertex:fS,normal_vertex:pS,normalmap_pars_fragment:mS,clearcoat_normal_fragment_begin:gS,clearcoat_normal_fragment_maps:vS,clearcoat_pars_fragment:_S,iridescence_pars_fragment:yS,opaque_fragment:xS,packing:SS,premultiplied_alpha_fragment:ES,project_vertex:MS,dithering_fragment:TS,dithering_pars_fragment:wS,roughnessmap_fragment:bS,roughnessmap_pars_fragment:AS,shadowmap_pars_fragment:CS,shadowmap_pars_vertex:RS,shadowmap_vertex:NS,shadowmask_pars_fragment:PS,skinbase_vertex:DS,skinning_pars_vertex:LS,skinning_vertex:IS,skinnormal_vertex:US,specularmap_fragment:FS,specularmap_pars_fragment:OS,tonemapping_fragment:kS,tonemapping_pars_fragment:BS,transmission_fragment:zS,transmission_pars_fragment:HS,uv_pars_fragment:GS,uv_pars_vertex:VS,uv_vertex:WS,worldpos_vertex:XS,background_vert:qS,background_frag:YS,backgroundCube_vert:KS,backgroundCube_frag:$S,cube_vert:ZS,cube_frag:QS,depth_vert:JS,depth_frag:jS,distance_vert:eE,distance_frag:tE,equirect_vert:nE,equirect_frag:iE,linedashed_vert:rE,linedashed_frag:aE,meshbasic_vert:sE,meshbasic_frag:oE,meshlambert_vert:lE,meshlambert_frag:cE,meshmatcap_vert:uE,meshmatcap_frag:hE,meshnormal_vert:dE,meshnormal_frag:fE,meshphong_vert:pE,meshphong_frag:mE,meshphysical_vert:gE,meshphysical_frag:vE,meshtoon_vert:_E,meshtoon_frag:yE,points_vert:xE,points_frag:SE,shadow_vert:EE,shadow_frag:ME,sprite_vert:TE,sprite_frag:wE},Be={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Oi={basic:{uniforms:On([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:On([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new At(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:On([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:On([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:On([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new At(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:On([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:On([Be.points,Be.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:On([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:On([Be.common,Be.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:On([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:On([Be.sprite,Be.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:On([Be.common,Be.displacementmap,{referencePosition:{value:new oe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:On([Be.lights,Be.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Oi.physical={uniforms:On([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};const Ul={r:0,b:0,g:0},bE=new $t,i0=new dt;i0.set(-1,0,0,0,1,0,0,0,1);function AE(a,e,t,r,o,c){const u=new At(0);let d=o===!0?0:1,g,m,_=null,S=0,v=null;function M(N){let k=N.isScene===!0?N.background:null;if(k&&k.isTexture){const C=N.backgroundBlurriness>0;k=e.get(k,C)}return k}function T(N){let k=!1;const C=M(N);C===null?x(u,d):C&&C.isColor&&(x(C,1),k=!0);const U=a.xr.getEnvironmentBlendMode();U==="additive"?t.buffers.color.setClear(0,0,0,1,c):U==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,c),(a.autoClear||k)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function P(N,k){const C=M(k);C&&C.isCubeTexture?(m===void 0&&(m=new or(new ro(1,1,1),new la({name:"BackgroundCubeMaterial",uniforms:ts(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(U,D,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(m)),m.material.uniforms.envMap.value=C,m.material.uniforms.backgroundBlurriness.value=k.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(bE.makeRotationFromEuler(k.backgroundRotation)).transpose(),C.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(i0),m.material.toneMapped=bt.getTransfer(C.colorSpace)!==Ft,(_!==C||S!==C.version||v!==a.toneMapping)&&(m.material.needsUpdate=!0,_=C,S=C.version,v=a.toneMapping),m.layers.enableAll(),N.unshift(m,m.geometry,m.material,0,0,null)):C&&C.isTexture&&(g===void 0&&(g=new or(new nc(2,2),new la({name:"BackgroundMaterial",uniforms:ts(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:sa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(g)),g.material.uniforms.t2D.value=C,g.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,g.material.toneMapped=bt.getTransfer(C.colorSpace)!==Ft,C.matrixAutoUpdate===!0&&C.updateMatrix(),g.material.uniforms.uvTransform.value.copy(C.matrix),(_!==C||S!==C.version||v!==a.toneMapping)&&(g.material.needsUpdate=!0,_=C,S=C.version,v=a.toneMapping),g.layers.enableAll(),N.unshift(g,g.geometry,g.material,0,0,null))}function x(N,k){N.getRGB(Ul,Jg(a)),t.buffers.color.setClear(Ul.r,Ul.g,Ul.b,k,c)}function y(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return u},setClearColor:function(N,k=1){u.set(N),d=k,x(u,d)},getClearAlpha:function(){return d},setClearAlpha:function(N){d=N,x(u,d)},render:T,addToRenderList:P,dispose:y}}function CE(a,e){const t=a.getParameter(a.MAX_VERTEX_ATTRIBS),r={},o=v(null);let c=o,u=!1;function d(F,V,J,z,Q){let ue=!1;const $=S(F,z,J,V);c!==$&&(c=$,m(c.object)),ue=M(F,z,J,Q),ue&&T(F,z,J,Q),Q!==null&&e.update(Q,a.ELEMENT_ARRAY_BUFFER),(ue||u)&&(u=!1,C(F,V,J,z),Q!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function g(){return a.createVertexArray()}function m(F){return a.bindVertexArray(F)}function _(F){return a.deleteVertexArray(F)}function S(F,V,J,z){const Q=z.wireframe===!0;let ue=r[V.id];ue===void 0&&(ue={},r[V.id]=ue);const $=F.isInstancedMesh===!0?F.id:0;let j=ue[$];j===void 0&&(j={},ue[$]=j);let K=j[J.id];K===void 0&&(K={},j[J.id]=K);let Z=K[Q];return Z===void 0&&(Z=v(g()),K[Q]=Z),Z}function v(F){const V=[],J=[],z=[];for(let Q=0;Q<t;Q++)V[Q]=0,J[Q]=0,z[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:J,attributeDivisors:z,object:F,attributes:{},index:null}}function M(F,V,J,z){const Q=c.attributes,ue=V.attributes;let $=0;const j=J.getAttributes();for(const K in j)if(j[K].location>=0){const I=Q[K];let ne=ue[K];if(ne===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(ne=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(ne=F.instanceColor)),I===void 0||I.attribute!==ne||ne&&I.data!==ne.data)return!0;$++}return c.attributesNum!==$||c.index!==z}function T(F,V,J,z){const Q={},ue=V.attributes;let $=0;const j=J.getAttributes();for(const K in j)if(j[K].location>=0){let I=ue[K];I===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(I=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(I=F.instanceColor));const ne={};ne.attribute=I,I&&I.data&&(ne.data=I.data),Q[K]=ne,$++}c.attributes=Q,c.attributesNum=$,c.index=z}function P(){const F=c.newAttributes;for(let V=0,J=F.length;V<J;V++)F[V]=0}function x(F){y(F,0)}function y(F,V){const J=c.newAttributes,z=c.enabledAttributes,Q=c.attributeDivisors;J[F]=1,z[F]===0&&(a.enableVertexAttribArray(F),z[F]=1),Q[F]!==V&&(a.vertexAttribDivisor(F,V),Q[F]=V)}function N(){const F=c.newAttributes,V=c.enabledAttributes;for(let J=0,z=V.length;J<z;J++)V[J]!==F[J]&&(a.disableVertexAttribArray(J),V[J]=0)}function k(F,V,J,z,Q,ue,$){$===!0?a.vertexAttribIPointer(F,V,J,Q,ue):a.vertexAttribPointer(F,V,J,z,Q,ue)}function C(F,V,J,z){P();const Q=z.attributes,ue=J.getAttributes(),$=V.defaultAttributeValues;for(const j in ue){const K=ue[j];if(K.location>=0){let Z=Q[j];if(Z===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(Z=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(Z=F.instanceColor)),Z!==void 0){const I=Z.normalized,ne=Z.itemSize,Ce=e.get(Z);if(Ce===void 0)continue;const re=Ce.buffer,ve=Ce.type,Se=Ce.bytesPerElement,Fe=ve===a.INT||ve===a.UNSIGNED_INT||Z.gpuType===pd;if(Z.isInterleavedBufferAttribute){const _e=Z.data,ze=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,Et=Z.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let tt=0;tt<K.locationSize;tt++)y(K.location+tt,_e.meshPerAttribute);F.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let tt=0;tt<K.locationSize;tt++)x(K.location+tt);a.bindBuffer(a.ARRAY_BUFFER,re);for(let tt=0;tt<K.locationSize;tt++)k(K.location+tt,ne/K.locationSize,ve,I,ze*Se,(Et+ne/K.locationSize*tt)*Se,Fe)}else{if(Z.isInstancedBufferAttribute){for(let _e=0;_e<K.locationSize;_e++)y(K.location+_e,Z.meshPerAttribute);F.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let _e=0;_e<K.locationSize;_e++)x(K.location+_e);a.bindBuffer(a.ARRAY_BUFFER,re);for(let _e=0;_e<K.locationSize;_e++)k(K.location+_e,ne/K.locationSize,ve,I,ne*Se,ne/K.locationSize*_e*Se,Fe)}}else if($!==void 0){const I=$[j];if(I!==void 0)switch(I.length){case 2:a.vertexAttrib2fv(K.location,I);break;case 3:a.vertexAttrib3fv(K.location,I);break;case 4:a.vertexAttrib4fv(K.location,I);break;default:a.vertexAttrib1fv(K.location,I)}}}}N()}function U(){H();for(const F in r){const V=r[F];for(const J in V){const z=V[J];for(const Q in z){const ue=z[Q];for(const $ in ue)_(ue[$].object),delete ue[$];delete z[Q]}}delete r[F]}}function D(F){if(r[F.id]===void 0)return;const V=r[F.id];for(const J in V){const z=V[J];for(const Q in z){const ue=z[Q];for(const $ in ue)_(ue[$].object),delete ue[$];delete z[Q]}}delete r[F.id]}function E(F){for(const V in r){const J=r[V];for(const z in J){const Q=J[z];if(Q[F.id]===void 0)continue;const ue=Q[F.id];for(const $ in ue)_(ue[$].object),delete ue[$];delete Q[F.id]}}}function R(F){for(const V in r){const J=r[V],z=F.isInstancedMesh===!0?F.id:0,Q=J[z];if(Q!==void 0){for(const ue in Q){const $=Q[ue];for(const j in $)_($[j].object),delete $[j];delete Q[ue]}delete J[z],Object.keys(J).length===0&&delete r[V]}}}function H(){B(),u=!0,c!==o&&(c=o,m(c.object))}function B(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:H,resetDefaultState:B,dispose:U,releaseStatesOfGeometry:D,releaseStatesOfObject:R,releaseStatesOfProgram:E,initAttributes:P,enableAttribute:x,disableUnusedAttributes:N}}function RE(a,e,t){let r;function o(g){r=g}function c(g,m){a.drawArrays(r,g,m),t.update(m,r,1)}function u(g,m,_){_!==0&&(a.drawArraysInstanced(r,g,m,_),t.update(m,r,_))}function d(g,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,g,0,m,0,_);let v=0;for(let M=0;M<_;M++)v+=m[M];t.update(v,r,1)}this.setMode=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=d}function NE(a,e,t,r){let o;function c(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");o=a.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(E){return!(E!==Bi&&r.convert(E)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(E){const R=E===Gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ri&&E!==ki&&!R&&r.convert(E)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE))}function g(E){if(E==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=t.precision!==void 0?t.precision:"highp";const _=g(m);_!==m&&(ht("WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const S=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=t.logarithmicDepthBuffer===!0&&S===!1;t.reversedDepthBuffer===!0&&S===!1&&ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&S===!0&&ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const M=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),T=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),P=a.getParameter(a.MAX_TEXTURE_SIZE),x=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),y=a.getParameter(a.MAX_VERTEX_ATTRIBS),N=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),k=a.getParameter(a.MAX_VARYING_VECTORS),C=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),U=a.getParameter(a.MAX_SAMPLES),D=a.getParameter(a.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:g,textureFormatReadable:u,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:v,reversedDepthBuffer:S,maxTextures:M,maxVertexTextures:T,maxTextureSize:P,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:N,maxVaryings:k,maxFragmentUniforms:C,maxSamples:U,samples:D}}function PE(a){const e=this;let t=null,r=0,o=!1,c=!1;const u=new nr,d=new dt,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(S,v){const M=S.length!==0||v||r!==0||o;return o=v,r=S.length,M},this.beginShadows=function(){c=!0,_(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(S,v){t=_(S,v,0)},this.setState=function(S,v,M){const T=S.clippingPlanes,P=S.clipIntersection,x=S.clipShadows,y=a.get(S);if(!o||T===null||T.length===0||c&&!x)c?_(null):m();else{const N=c?0:r,k=N*4;let C=y.clippingState||null;g.value=C,C=_(T,v,k,M);for(let U=0;U!==k;++U)C[U]=t[U];y.clippingState=C,this.numIntersection=P?this.numPlanes:0,this.numPlanes+=N}};function m(){g.value!==t&&(g.value=t,g.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function _(S,v,M,T){const P=S!==null?S.length:0;let x=null;if(P!==0){if(x=g.value,T!==!0||x===null){const y=M+P*4,N=v.matrixWorldInverse;d.getNormalMatrix(N),(x===null||x.length<y)&&(x=new Float32Array(y));for(let k=0,C=M;k!==P;++k,C+=4)u.copy(S[k]).applyMatrix4(N,d),u.normal.toArray(x,C),x[C+3]=u.constant}g.value=x,g.needsUpdate=!0}return e.numPlanes=P,e.numIntersection=0,x}}class Rd extends zi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new $g(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new ro(5,5,5),c=new la({name:"CubemapFromEquirect",uniforms:ts(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Kn,blending:Za});c.uniforms.tEquirect.value=t;const u=new or(o,c),d=t.minFilter;return t.minFilter===Dr&&(t.minFilter=Yn),new od(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,r=!0,o=!0){const c=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(c)}}const Vm=256,DE=3,LE=20,r0=256,a0=16,IE=3,UE=new oe,FE=new At;class ec{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new od(1,10,null),this._boxMesh=new or(new ro(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,r=.1,o=100,c={}){const{size:u=256,position:d=UE}=c,g=this._renderer;this._setSize(u);const m=this._allocateTarget(),_=this._getSourceTarget(!0);t>0&&(_.texture.mipmapsAutoUpdate=!1);const S=g.autoClear,v=g.autoClearColor,M=g.autoClearDepth,T=g.autoClearStencil,P=e.background;g.autoClear=!0,g.autoClearColor=!0,g.autoClearDepth=!0,g.autoClearStencil=!0,P===null&&(e.background=g.getClearColor(FE));const x=new od(r,o,_);return x.position.copy(d),x.update(g,e),g.autoClear=S,g.autoClearColor=v,g.autoClearDepth=M,g.autoClearStencil=T,e.background=P,t>0&&(_.texture.mipmapsAutoUpdate=!0,this._blur(m,t)),this._applyPMREM(m),m}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vm,ay(e))}_fromTexture(e,t){e.mapping===Ja||e.mapping===Qs?this._setSize(e.image.length===0?Vm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,t=Wm(e,!1,!1),r=Math.log2(e)-DE;for(let o=0;o<=r;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==t||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Wm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,r){const o=this._boxMesh,c=this._cubeCamera;o.material=r,c.renderTarget=e,c.activeMipmapLevel=t;const u=e.width>>t;e.viewport.set(0,0,u,u),c.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ja||e.mapping===Qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=qm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=OE(),this._integrationMaterial=kE());const t=this._cubeSize,r=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const c=this._integrationMaterial.uniforms;c.envMap.value=this._sourceTarget.texture,c.sourceLod.value=Math.log2(t/a0);for(let u=0;u<=r;u++){const d=ec.lodToRoughness(u,r);if(u>r-IE)c.roughness.value=d,this._renderCube(e,u,this._integrationMaterial);else{const g=d>0?Math.log2(t)+.5*Math.log2(6/(r0*Math.pow(d,4)))+.5:0;o.roughness.value=d,o.lodBias.value=g,this._renderCube(e,u,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=BE());const r=this._blurMaterial,o=r.uniforms,c=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=c.texture,this._renderCube(e,0,r),o.envMap.value=e.texture,this._renderCube(c,0,r)}}function Wm(a,e,t){return new Rd(a,{minFilter:Dr,generateMipmaps:e,type:Gi,colorSpace:Ql,depthBuffer:t})}function ao(a,e,t){return new la({name:a,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:Kn,blending:Za,depthTest:!1,depthWrite:!1})}function OE(){return ao("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${r0}u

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
	`)}function kE(){return ao("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:a0}},`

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
	`)}function BE(){return ao("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${LE}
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
	`)}function Xm(){return ao("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qm(){return ao("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function zE(a){let e=new WeakMap,t=new WeakMap,r=null;function o(v,M=!1){return v==null?null:M?u(v):c(v)}function c(v){if(v&&v.isTexture){const M=v.mapping;if(M===zu||M===Hu)if(e.has(v)){const T=e.get(v).texture;return d(T,v.mapping)}else{const T=v.image;if(T&&T.height>0){const P=new Rd(T.height);return P.fromEquirectangularTexture(a,v),e.set(v,P),v.addEventListener("dispose",m),d(P.texture,v.mapping)}else return null}}return v}function u(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const M=v.mapping,T=M===zu||M===Hu,P=M===Ja||M===Qs;if(T||P){let x=t.get(v);const y=x!==void 0?x.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==y)return r===null&&(r=new ec(a)),x=T?r.fromEquirectangular(v,x):r.fromCubemap(v,x),x.texture.pmremVersion=v.pmremVersion,t.set(v,x),x.texture;if(x!==void 0)return x.texture;{const N=v.image;return T&&N&&N.height>0||P&&N&&g(N)?(r===null&&(r=new ec(a)),x=T?r.fromEquirectangular(v):r.fromCubemap(v),x.texture.pmremVersion=v.pmremVersion,t.set(v,x),v.addEventListener("dispose",_),x.texture):null}}}return v}function d(v,M){return M===zu?v.mapping=Ja:M===Hu&&(v.mapping=Qs),v}function g(v){let M=0;const T=6;for(let P=0;P<T;P++)v[P]!==void 0&&M++;return M===T}function m(v){const M=v.target;M.removeEventListener("dispose",m);const T=e.get(M);T!==void 0&&(e.delete(M),T.dispose())}function _(v){const M=v.target;M.removeEventListener("dispose",_);const T=t.get(M);T!==void 0&&(t.delete(M),T.dispose())}function S(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:S}}function HE(a){const e={};function t(r){if(e[r]!==void 0)return e[r];const o=a.getExtension(r);return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&Xl("WebGLRenderer: "+r+" extension not supported."),o}}}function GE(a,e,t,r){const o={},c=new WeakMap,u=new FinalizationRegistry(T=>delete o[T]);function d(T){g(T.target)}function g(T){T.index!==null&&e.remove(T.index);for(const x in T.attributes)e.remove(T.attributes[x]);T.removeEventListener("dispose",d),delete o[T.id],u.unregister(T);const P=c.get(T);P&&(e.remove(P),c.delete(T)),r.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,t.memory.geometries--}function m(T,P){return o[P.id]!==void 0||(P.addEventListener("dispose",d),o[P.id]=new WeakRef(P),u.register(P,P.id,P),t.memory.geometries++),P}function _(T){const P=T.attributes;for(const x in P)e.update(P[x],a.ARRAY_BUFFER)}function S(T){const P=T.index,x=T.attributes.position;let y=0;if(x===void 0)return;const N=P!==null?P.array.length:x.array.length/3-1,k=x.count>=65535?Yg:qg,C=new k(Math.ceil(N/3)*6,1),U=C.array;if(P!==null){const E=P.array;y=P.version;for(let R=0,H=0;R<N;R+=3){const B=E[R+0],F=E[R+1],V=E[R+2];U[H++]=B,U[H++]=F,U[H++]=F,U[H++]=V,U[H++]=V,U[H++]=B}}else{y=x.version;for(let E=0,R=0;E<N;E+=3){const H=E+0,B=E+1,F=E+2;U[R++]=H,U[R++]=B,U[R++]=B,U[R++]=F,U[R++]=F,U[R++]=H}}C.version=y;const D=c.get(T);D&&e.remove(D),c.set(T,C)}function v(T){const P=c.get(T);if(P){const x=T.index;x!==null&&P.version<x.version&&S(T)}else S(T);return c.get(T)}function M(){for(const T in o){const P=o[T].deref();P!==void 0&&g(P)}}return{get:m,update:_,getWireframeAttribute:v,dispose:M}}function VE(a,e,t){let r;function o(S){r=S}let c,u;function d(S){c=S.type,u=S.bytesPerElement}function g(S,v){a.drawElements(r,v,c,S*u),t.update(v,r,1)}function m(S,v,M){M!==0&&(a.drawElementsInstanced(r,v,c,S*u,M),t.update(v,r,M))}function _(S,v,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,v,0,c,S,0,M);let P=0;for(let x=0;x<M;x++)P+=v[x];t.update(P,r,1)}this.setMode=o,this.setIndex=d,this.render=g,this.renderInstances=m,this.renderMultiDraw=_}function WE(a){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,u,d){switch(t.calls++,u){case a.TRIANGLES:t.triangles+=d*(c/3);break;case a.LINES:t.lines+=d*(c/2);break;case a.LINE_STRIP:t.lines+=d*(c-1);break;case a.LINE_LOOP:t.lines+=d*c;break;case a.POINTS:t.points+=d*c;break;default:Dt("WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function XE(a,e,t){const r=new WeakMap,o=new en;function c(u,d,g){const m=u.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,S=_!==void 0?_.length:0;let v=r.get(d);if(v===void 0||v.count!==S){let B=function(){R.dispose(),r.delete(d),d.removeEventListener("dispose",B)};var M=B;v!==void 0&&v.texture.dispose();const T=d.morphAttributes.position!==void 0,P=d.morphAttributes.normal!==void 0,x=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],N=d.morphAttributes.normal||[],k=d.morphAttributes.color||[];let C=0;T===!0&&(C=1),P===!0&&(C=2),x===!0&&(C=3);let U=d.attributes.position.count*C,D=1;U>e.maxTextureSize&&(D=Math.ceil(U/e.maxTextureSize),U=e.maxTextureSize);const E=new Float32Array(U*D*4*S),R=new Wg(E,U,D,S);R.type=ki,R.needsUpdate=!0;const H=C*4;for(let F=0;F<S;F++){const V=y[F],J=N[F],z=k[F],Q=U*D*4*F;for(let ue=0;ue<V.count;ue++){const $=ue*H;T===!0&&(o.fromBufferAttribute(V,ue),E[Q+$+0]=o.x,E[Q+$+1]=o.y,E[Q+$+2]=o.z,E[Q+$+3]=0),P===!0&&(o.fromBufferAttribute(J,ue),E[Q+$+4]=o.x,E[Q+$+5]=o.y,E[Q+$+6]=o.z,E[Q+$+7]=0),x===!0&&(o.fromBufferAttribute(z,ue),E[Q+$+8]=o.x,E[Q+$+9]=o.y,E[Q+$+10]=o.z,E[Q+$+11]=z.itemSize===4?o.w:1)}}v={count:S,texture:R,size:new lt(U,D)},r.set(d,v),d.addEventListener("dispose",B)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)g.getUniforms().setValue(a,"morphTexture",u.morphTexture,t);else{let T=0;for(let x=0;x<m.length;x++)T+=m[x];const P=d.morphTargetsRelative?1:1-T;g.getUniforms().setValue(a,"morphTargetBaseInfluence",P),g.getUniforms().setValue(a,"morphTargetInfluences",m)}g.getUniforms().setValue(a,"morphTargetsTexture",v.texture,t),g.getUniforms().setValue(a,"morphTargetsTextureSize",v.size)}return{update:c}}function qE(a,e,t,r,o){let c=new WeakMap;function u(m){const _=o.render.frame,S=m.geometry,v=e.get(m,S);if(c.get(v)!==_&&(e.update(v),c.set(v,_)),m.isInstancedMesh&&(m.hasEventListener("dispose",g)===!1&&m.addEventListener("dispose",g),c.get(m)!==_&&(t.update(m.instanceMatrix,a.ARRAY_BUFFER),m.instanceColor!==null&&t.update(m.instanceColor,a.ARRAY_BUFFER),c.set(m,_))),m.isSkinnedMesh){const M=m.skeleton;c.get(M)!==_&&(M.update(),c.set(M,_))}return v}function d(){c=new WeakMap}function g(m){const _=m.target;_.removeEventListener("dispose",g),r.releaseStatesOfObject(_),t.remove(_.instanceMatrix),_.instanceColor!==null&&t.remove(_.instanceColor)}return{update:u,dispose:d}}const YE={[bg]:"LINEAR_TONE_MAPPING",[Ag]:"REINHARD_TONE_MAPPING",[Cg]:"CINEON_TONE_MAPPING",[fd]:"ACES_FILMIC_TONE_MAPPING",[Ng]:"AGX_TONE_MAPPING",[Pg]:"NEUTRAL_TONE_MAPPING",[Rg]:"CUSTOM_TONE_MAPPING"};function KE(a,e,t,r,o,c){const u=new zi(e,t,{type:a,depthBuffer:o,stencilBuffer:c,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,g=null,m=null;const _=new wi;_.setAttribute("position",new mn([-1,3,0,-1,-1,0,3,-1,0],3)),_.setAttribute("uv",new mn([0,2,0,0,2,0],2));const S=new Fy({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new or(_,S),M=new t0(-1,1,1,-1,0,1);let T=null,P=null,x=!1,y,N=null,k=[],C=!1;this.setSize=function(U,D){u.setSize(U,D),d!==null&&d.setSize(U,D),g!==null&&g.setSize(U,D);for(let E=0;E<k.length;E++){const R=k[E];R.setSize&&R.setSize(U,D)}},this.setEffects=function(U){k=U,C=k.length>0&&k[0].isRenderPass===!0;const D=u.width,E=u.height;k.length>0&&d===null&&(d=new zi(D,E,{type:Gi,depthBuffer:!1,stencilBuffer:!1}),g=new zi(D,E,{type:Gi,depthBuffer:!1,stencilBuffer:!1}));const R=o===!0&&k.some(H=>H.needsDepthTexture===!0);R!==(u.depthTexture!==null)&&(R===!0&&m===null&&(m=new es(D,E),c===!0&&(m.format=Lr,m.type=ja)),u.dispose(),u.depthTexture=R?m:null,u.resolveDepthBuffer=R,u.storeMultisampledDepthBuffer=R);for(let H=0;H<k.length;H++){const B=k[H];B.setSize&&B.setSize(D,E),R&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(m)}},this.begin=function(U,D){if(x||U.toneMapping===ar&&k.length===0)return!1;if(N=D,D!==null){const E=D.width,R=D.height;(u.width!==E||u.height!==R)&&this.setSize(E,R)}return C===!1&&U.setRenderTarget(u),y=U.toneMapping,U.toneMapping=ar,!0},this.hasRenderPass=function(){return C},this.end=function(U,D){U.toneMapping=y,x=!0;let E=u,R=d;for(let H=0;H<k.length;H++){const B=k[H];B.enabled!==!1&&(B.render(U,R,E,D),B.needsSwap!==!1&&(E=R,R=R===d?g:d))}if(T!==U.outputColorSpace||P!==U.toneMapping){T=U.outputColorSpace,P=U.toneMapping,S.defines={},bt.getTransfer(T)===Ft&&(S.defines.SRGB_TRANSFER="");const H=YE[P];H&&(S.defines[H]=""),S.needsUpdate=!0}S.uniforms.tDiffuse.value=E.texture,U.setRenderTarget(N),U.render(v,M),N=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){u.dispose(),d!==null&&d.dispose(),g!==null&&g.dispose(),_.dispose(),S.dispose()}}const s0=new kn,o0=new es(1,1),l0=new Zg(1),c0=new Wg,u0=new py,h0=new $g,Ym=[],Km=[],$m=new Float32Array(16),Zm=new Float32Array(9),Qm=new Float32Array(4);function ns(a,e,t){const r=a[0];if(r<=0||r>0)return a;const o=e*t;let c=Ym[o];if(c===void 0&&(c=new Float32Array(o),Ym[o]=c),e!==0){r.toArray(c,0);for(let u=1,d=0;u!==e;++u)d+=t,a[u].toArray(c,d)}return c}function gn(a,e){if(a.length!==e.length)return!1;for(let t=0,r=a.length;t<r;t++)if(a[t]!==e[t])return!1;return!0}function vn(a,e){for(let t=0,r=e.length;t<r;t++)a[t]=e[t]}function ic(a,e){let t=Km[e];t===void 0&&(t=new Int32Array(e),Km[e]=t);for(let r=0;r!==e;++r)t[r]=a.allocateTextureUnit();return t}function $E(a,e){const t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function ZE(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;a.uniform2fv(this.addr,e),vn(t,e)}}function QE(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;a.uniform3fv(this.addr,e),vn(t,e)}}function JE(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;a.uniform4fv(this.addr,e),vn(t,e)}}function jE(a,e){const t=this.cache,r=e.elements;if(r===void 0){if(gn(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,r))return;Qm.set(r),a.uniformMatrix2fv(this.addr,!1,Qm),vn(t,r)}}function eM(a,e){const t=this.cache,r=e.elements;if(r===void 0){if(gn(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,r))return;Zm.set(r),a.uniformMatrix3fv(this.addr,!1,Zm),vn(t,r)}}function tM(a,e){const t=this.cache,r=e.elements;if(r===void 0){if(gn(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,r))return;$m.set(r),a.uniformMatrix4fv(this.addr,!1,$m),vn(t,r)}}function nM(a,e){const t=this.cache;t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function iM(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;a.uniform2iv(this.addr,e),vn(t,e)}}function rM(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;a.uniform3iv(this.addr,e),vn(t,e)}}function aM(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;a.uniform4iv(this.addr,e),vn(t,e)}}function sM(a,e){const t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function oM(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;a.uniform2uiv(this.addr,e),vn(t,e)}}function lM(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;a.uniform3uiv(this.addr,e),vn(t,e)}}function cM(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;a.uniform4uiv(this.addr,e),vn(t,e)}}function rc(a){return a.version===0&&(a.compareFunction=Gg,a.needsUpdate=!0),a}function uM(a,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(a.uniform1i(this.addr,o),r[0]=o);let c;this.type===a.SAMPLER_2D_SHADOW?c=rc(o0):c=s0,t.setTexture2D(e||c,o)}function hM(a,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(a.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||u0,o)}function dM(a,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(a.uniform1i(this.addr,o),r[0]=o);let c;this.type===a.SAMPLER_CUBE_SHADOW?c=rc(l0):c=h0,t.setTextureCube(e||c,o)}function fM(a,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(a.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||c0,o)}function pM(a){switch(a){case 5126:return $E;case 35664:return ZE;case 35665:return QE;case 35666:return JE;case 35674:return jE;case 35675:return eM;case 35676:return tM;case 5124:case 35670:return nM;case 35667:case 35671:return iM;case 35668:case 35672:return rM;case 35669:case 35673:return aM;case 5125:return sM;case 36294:return oM;case 36295:return lM;case 36296:return cM;case 35678:case 36198:case 36298:case 36306:case 35682:return uM;case 35679:case 36299:case 36307:return hM;case 35680:case 36300:case 36308:case 36293:return dM;case 36289:case 36303:case 36311:case 36292:return fM}}function mM(a,e){a.uniform1fv(this.addr,e)}function gM(a,e){const t=ns(e,this.size,2);a.uniform2fv(this.addr,t)}function vM(a,e){const t=ns(e,this.size,3);a.uniform3fv(this.addr,t)}function _M(a,e){const t=ns(e,this.size,4);a.uniform4fv(this.addr,t)}function yM(a,e){const t=ns(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function xM(a,e){const t=ns(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function SM(a,e){const t=ns(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function EM(a,e){a.uniform1iv(this.addr,e)}function MM(a,e){a.uniform2iv(this.addr,e)}function TM(a,e){a.uniform3iv(this.addr,e)}function wM(a,e){a.uniform4iv(this.addr,e)}function bM(a,e){a.uniform1uiv(this.addr,e)}function AM(a,e){a.uniform2uiv(this.addr,e)}function CM(a,e){a.uniform3uiv(this.addr,e)}function RM(a,e){a.uniform4uiv(this.addr,e)}function NM(a,e,t){const r=this.cache,o=e.length,c=ic(t,o);gn(r,c)||(a.uniform1iv(this.addr,c),vn(r,c));let u;this.type===a.SAMPLER_2D_SHADOW?u=rc(o0):u=s0;for(let d=0;d!==o;++d)t.setTexture2D(e[d]||u,c[d])}function PM(a,e,t){const r=this.cache,o=e.length,c=ic(t,o);gn(r,c)||(a.uniform1iv(this.addr,c),vn(r,c));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||u0,c[u])}function DM(a,e,t){const r=this.cache,o=e.length,c=ic(t,o);gn(r,c)||(a.uniform1iv(this.addr,c),vn(r,c));let u;this.type===a.SAMPLER_CUBE_SHADOW?u=rc(l0):u=h0;for(let d=0;d!==o;++d)t.setTextureCube(e[d]||u,c[d])}function LM(a,e,t){const r=this.cache,o=e.length,c=ic(t,o);gn(r,c)||(a.uniform1iv(this.addr,c),vn(r,c));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||c0,c[u])}function IM(a){switch(a){case 5126:return mM;case 35664:return gM;case 35665:return vM;case 35666:return _M;case 35674:return yM;case 35675:return xM;case 35676:return SM;case 5124:case 35670:return EM;case 35667:case 35671:return MM;case 35668:case 35672:return TM;case 35669:case 35673:return wM;case 5125:return bM;case 36294:return AM;case 36295:return CM;case 36296:return RM;case 35678:case 36198:case 36298:case 36306:case 35682:return NM;case 35679:case 36299:case 36307:return PM;case 35680:case 36300:case 36308:case 36293:return DM;case 36289:case 36303:case 36311:case 36292:return LM}}class UM{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=pM(t.type)}}class FM{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=IM(t.type)}}class OM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let c=0,u=o.length;c!==u;++c){const d=o[c];d.setValue(e,t[d.id],r)}}}const fh=/(\w+)(\])?(\[|\.)?/g;function Jm(a,e){a.seq.push(e),a.map[e.id]=e}function kM(a,e,t){const r=a.name,o=r.length;for(fh.lastIndex=0;;){const c=fh.exec(r),u=fh.lastIndex;let d=c[1];const g=c[2]==="]",m=c[3];if(g&&(d=d|0),m===void 0||m==="["&&u+2===o){Jm(t,m===void 0?new UM(d,a,e):new FM(d,a,e));break}else{let S=t.map[d];S===void 0&&(S=new OM(d),Jm(t,S)),t=S}}}class Yl{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){const d=e.getActiveUniform(t,u),g=e.getUniformLocation(t,d.name);kM(d,g,this)}const o=[],c=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(u):c.push(u);o.length>0&&(this.seq=o.concat(c))}setValue(e,t,r,o){const c=this.map[t];c!==void 0&&c.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let c=0,u=t.length;c!==u;++c){const d=t[c],g=r[d.id];g.needsUpdate!==!1&&d.setValue(e,g.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,c=e.length;o!==c;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function jm(a,e,t){const r=a.createShader(e);return a.shaderSource(r,t),a.compileShader(r),r}const BM=37297;let zM=0;function HM(a,e){const t=a.split(`
`),r=[],o=Math.max(e-6,0),c=Math.min(e+6,t.length);for(let u=o;u<c;u++){const d=u+1;r.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return r.join(`
`)}const eg=new dt;function GM(a){bt._getMatrix(eg,bt.workingColorSpace,a);const e=`mat3( ${eg.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(a)){case Jl:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return ht("WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function tg(a,e,t){const r=a.getShaderParameter(e,a.COMPILE_STATUS),c=(a.getShaderInfoLog(e)||"").trim();if(r&&c==="")return"";const u=/ERROR: 0:(\d+)/.exec(c);if(u){const d=parseInt(u[1]);return t.toUpperCase()+`

`+c+`

`+HM(a.getShaderSource(e),d)}else return c}function VM(a,e){const t=GM(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const WM={[bg]:"Linear",[Ag]:"Reinhard",[Cg]:"Cineon",[fd]:"ACESFilmic",[Ng]:"AgX",[Pg]:"Neutral",[Rg]:"Custom"};function XM(a,e){const t=WM[e];return t===void 0?(ht("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+a+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Fl=new oe;function qM(){bt.getLuminanceCoefficients(Fl);const a=Fl.x.toFixed(4),e=Fl.y.toFixed(4),t=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function YM(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function KM(a){const e=[];for(const t in a){const r=a[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function $M(a,e){const t={},r=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const c=a.getActiveAttrib(e,o),u=c.name;let d=1;c.type===a.FLOAT_MAT2&&(d=2),c.type===a.FLOAT_MAT3&&(d=3),c.type===a.FLOAT_MAT4&&(d=4),t[u]={type:c.type,location:a.getAttribLocation(e,u),locationSize:d}}return t}function Ys(a){return a!==""}function ng(a,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ig(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ZM=/^[ \t]*#include +<([\w\d./]+)>/gm;function cd(a){return a.replace(ZM,QM)}function QM(a,e){const t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return cd(t)}const JM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rg(a){return a.replace(JM,jM)}function jM(a,e,t,r){let o="";for(let c=parseInt(e);c<parseInt(t);c++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return o}function ag(a){let e=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const e1={[zl]:"SHADOWMAP_TYPE_PCF",[Xs]:"SHADOWMAP_TYPE_VSM"};function t1(a){return e1[a.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const n1={[Qs]:"ENVMAP_MODE_REFRACTION"};function i1(a){return a.envMap===!1?"ENVMAP_MODE_REFLECTION":n1[a.envMapMode]||"ENVMAP_MODE_REFLECTION"}const r1={[wg]:"ENVMAP_BLENDING_MULTIPLY",[G_]:"ENVMAP_BLENDING_MIX",[V_]:"ENVMAP_BLENDING_ADD"};function a1(a){return a.envMap===!1?"ENVMAP_BLENDING_NONE":r1[a.combine]||"ENVMAP_BLENDING_NONE"}function s1(a,e,t,r){const o=a.getContext(),c=t.defines;let u=t.vertexShader,d=t.fragmentShader;const g=t1(t),m=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",_=i1(t),S=a1(t),v=YM(t),M=KM(c),T=o.createProgram();let P,x,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(P=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ys).join(`
`),P.length>0&&(P+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ys).join(`
`),x.length>0&&(x+=`
`)):(P=[ag(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+_:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+g:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),x=[ag(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.envMap?"#define "+_:"",t.envMap?"#define "+S:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+g:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ar?"#define TONE_MAPPING":"",t.toneMapping!==ar?mt.tonemapping_pars_fragment:"",t.toneMapping!==ar?XM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,VM("linearToOutputTexel",t.outputColorSpace),qM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ys).join(`
`)),u=cd(u),u=ng(u,t),u=ig(u,t),d=cd(d),d=ng(d,t),d=ig(d,t),u=rg(u),d=rg(d),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,P=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+P,x=["#define varying in",t.glslVersion===gm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const N=y+P+u,k=y+x+d,C=jm(o,o.VERTEX_SHADER,N),U=jm(o,o.FRAGMENT_SHADER,k);o.attachShader(T,C),o.attachShader(T,U),t.index0AttributeName!==void 0?o.bindAttribLocation(T,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(T,0,"position"),o.linkProgram(T);function D(B){if(a.debug.checkShaderErrors){const F=o.getProgramInfoLog(T)||"",V=o.getShaderInfoLog(C)||"",J=o.getShaderInfoLog(U)||"",z=F.trim(),Q=V.trim(),ue=J.trim();let $=!0,j=!0;if(o.getProgramParameter(T,o.LINK_STATUS)===!1)if($=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(o,T,C,U);else{const K=tg(o,C,"vertex"),Z=tg(o,U,"fragment");Dt("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(T,o.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+z+`
`+K+`
`+Z)}else z!==""?ht("WebGLProgram: Program Info Log:",z):(Q===""||ue==="")&&(j=!1);j&&(B.diagnostics={runnable:$,programLog:z,vertexShader:{log:Q,prefix:P},fragmentShader:{log:ue,prefix:x}})}o.deleteShader(C),o.deleteShader(U),E=new Yl(o,T),R=$M(o,T)}let E;this.getUniforms=function(){return E===void 0&&D(this),E};let R;this.getAttributes=function(){return R===void 0&&D(this),R};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=o.getProgramParameter(T,BM)),H},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zM++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=C,this.fragmentShader=U,this}let o1=0;class l1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new c1(e),t.set(e,r)),r}}class c1{constructor(e){this.id=o1++,this.code=e,this.usedTimes=0}}function u1(a){return a===oa||a===$l||a===Zl}function h1(a,e,t,r,o,c){const u=new Ed,d=new l1,g=new Set,m=[],_=new Map,S=r.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(E){return g.add(E),E===0?"uv":`uv${E}`}function T(E,R,H,B,F,V){const J=B.fog,z=F.geometry,Q=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,ue=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,$=e.get(E.envMap||Q,ue),j=v[E.type];let K=r.precision;E.precision!==null&&(K=r.getMaxPrecision(E.precision),K!==E.precision&&ht("WebGLProgram.getParameters:",E.precision,"not supported, using",K,"instead."));const Z=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,I=Z!==void 0?Z.length:0;let ne=0;z.morphAttributes.position!==void 0&&(ne=1),z.morphAttributes.normal!==void 0&&(ne=2),z.morphAttributes.color!==void 0&&(ne=3);let Ce,re,ve,Se;if(j){const ke=Oi[j];Ce=ke.vertexShader,re=ke.fragmentShader}else{Ce=E.vertexShader,re=E.fragmentShader;const ke=d.getVertexShaderStage(E),wt=d.getFragmentShaderStage(E);d.update(E,ke,wt),ve=ke.id,Se=wt.id}const Fe=a.getRenderTarget(),_e=a.state.buffers.depth.getReversed(),ze=F.isInstancedMesh===!0,Et=F.isBatchedMesh===!0,tt=!!E.map,Mt=!!E.matcap,Ct=!!$,te=Ct&&$.isPMREMTexture===!0,Je=!!E.aoMap,ot=!!E.lightMap,gt=!!E.bumpMap&&E.wireframe===!1,vt=!!E.normalMap,Zt=!!E.displacementMap,Ht=!!E.emissiveMap,Gt=!!E.metalnessMap,Xt=!!E.roughnessMap,cn=E.anisotropy>0,q=E.clearcoat>0,In=E.diffuseRoughness>0,kt=E.dispersion>0,Ot=E.retroreflectivity>0,Ie=E.iridescence>0,tn=E.sheen>0,et=E.transmission>0,rt=cn&&!!E.anisotropyMap,L=q&&!!E.clearcoatMap,b=q&&!!E.clearcoatNormalMap,ae=q&&!!E.clearcoatRoughnessMap,Me=In&&!!E.diffuseRoughnessMap,ge=Ie&&!!E.iridescenceMap,Re=Ie&&!!E.iridescenceThicknessMap,De=tn&&!!E.sheenColorMap,fe=tn&&!!E.sheenRoughnessMap,pe=!!E.specularMap,be=!!E.specularColorMap,G=!!E.specularIntensityMap,me=et&&!!E.transmissionMap,de=et&&!!E.thicknessMap,Pe=!!E.gradientMap,we=!!E.alphaMap,Ne=E.alphaTest>0,$e=!!E.alphaHash,ft=!!E.extensions;let Ee=ar;E.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(Ee=a.toneMapping);const je=te?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,ct={shaderID:j,shaderType:E.type,shaderName:E.name,vertexShader:Ce,fragmentShader:re,defines:E.defines,customVertexShaderID:ve,customFragmentShaderID:Se,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:K,batching:Et,batchingColor:Et&&F._colorsTexture!==null,instancing:ze,instancingColor:ze&&F.instanceColor!==null,instancingMorph:ze&&F.morphTexture!==null,outputColorSpace:Fe===null?a.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:tt,matcap:Mt,envMap:Ct,envMapMode:Ct&&$.mapping,envMapPMREM:te,envMapMaxLod:te?je.length-1:null,envMapSize:te?je[0].width:null,aoMap:Je,lightMap:ot,bumpMap:gt,normalMap:vt,displacementMap:Zt,emissiveMap:Ht,normalMapObjectSpace:vt&&E.normalMapType===q_,normalMapTangentSpace:vt&&E.normalMapType===ad,packedNormalMap:vt&&E.normalMapType===ad&&u1(E.normalMap.format),metalnessMap:Gt,roughnessMap:Xt,anisotropy:cn,anisotropyMap:rt,clearcoat:q,clearcoatMap:L,clearcoatNormalMap:b,clearcoatRoughnessMap:ae,diffuseRoughness:In,diffuseRoughnessMap:Me,dispersion:kt,retroreflection:Ot,iridescence:Ie,iridescenceMap:ge,iridescenceThicknessMap:Re,sheen:tn,sheenColorMap:De,sheenRoughnessMap:fe,specularMap:pe,specularColorMap:be,specularIntensityMap:G,transmission:et,transmissionMap:me,thicknessMap:de,gradientMap:Pe,opaque:E.transparent===!1&&E.blending===$s&&E.alphaToCoverage===!1,alphaMap:we,alphaTest:Ne,alphaHash:$e,combine:E.combine,mapUv:tt&&M(E.map.channel),aoMapUv:Je&&M(E.aoMap.channel),lightMapUv:ot&&M(E.lightMap.channel),bumpMapUv:gt&&M(E.bumpMap.channel),normalMapUv:vt&&M(E.normalMap.channel),displacementMapUv:Zt&&M(E.displacementMap.channel),emissiveMapUv:Ht&&M(E.emissiveMap.channel),metalnessMapUv:Gt&&M(E.metalnessMap.channel),roughnessMapUv:Xt&&M(E.roughnessMap.channel),anisotropyMapUv:rt&&M(E.anisotropyMap.channel),clearcoatMapUv:L&&M(E.clearcoatMap.channel),clearcoatNormalMapUv:b&&M(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&M(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&M(E.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&M(E.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&M(E.iridescenceThicknessMap.channel),sheenColorMapUv:De&&M(E.sheenColorMap.channel),sheenRoughnessMapUv:fe&&M(E.sheenRoughnessMap.channel),specularMapUv:pe&&M(E.specularMap.channel),specularColorMapUv:be&&M(E.specularColorMap.channel),specularIntensityMapUv:G&&M(E.specularIntensityMap.channel),transmissionMapUv:me&&M(E.transmissionMap.channel),thicknessMapUv:de&&M(E.thicknessMap.channel),alphaMapUv:we&&M(E.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(vt||cn),vertexNormals:!!z.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!z.attributes.uv&&(tt||we),fog:!!J,useFog:E.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||z.attributes.normal===void 0&&vt===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:S,reversedDepthBuffer:_e,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:ne,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:V.filter(ke=>ke.texture!==null).length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:E.dithering,shadowMapEnabled:a.shadowMap.enabled&&H.length>0,shadowMapType:a.shadowMap.type,toneMapping:Ee,decodeVideoTexture:tt&&E.map.isVideoTexture===!0&&bt.getTransfer(E.map.colorSpace)===Ft,decodeVideoTextureEmissive:Ht&&E.emissiveMap.isVideoTexture===!0&&bt.getTransfer(E.emissiveMap.colorSpace)===Ft,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===qn,flipSided:E.side===Kn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ft&&E.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&E.extensions.multiDraw===!0||Et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ct.vertexUv1s=g.has(1),ct.vertexUv2s=g.has(2),ct.vertexUv3s=g.has(3),g.clear(),ct}function P(E){const R=[];if(E.shaderID?R.push(E.shaderID):(R.push(E.customVertexShaderID),R.push(E.customFragmentShaderID)),E.defines!==void 0)for(const H in E.defines)R.push(H),R.push(E.defines[H]);return E.isRawShaderMaterial===!1&&(x(R,E),y(R,E),R.push(a.outputColorSpace)),R.push(E.customProgramCacheKey),R.join()}function x(E,R){E.push(R.precision),E.push(R.outputColorSpace),E.push(R.envMapMode),E.push(R.envMapPMREM),E.push(R.envMapMaxLod),E.push(R.envMapSize),E.push(R.mapUv),E.push(R.alphaMapUv),E.push(R.lightMapUv),E.push(R.aoMapUv),E.push(R.bumpMapUv),E.push(R.normalMapUv),E.push(R.displacementMapUv),E.push(R.emissiveMapUv),E.push(R.metalnessMapUv),E.push(R.roughnessMapUv),E.push(R.anisotropyMapUv),E.push(R.clearcoatMapUv),E.push(R.clearcoatNormalMapUv),E.push(R.clearcoatRoughnessMapUv),E.push(R.diffuseRoughnessMapUv),E.push(R.iridescenceMapUv),E.push(R.iridescenceThicknessMapUv),E.push(R.sheenColorMapUv),E.push(R.sheenRoughnessMapUv),E.push(R.specularMapUv),E.push(R.specularColorMapUv),E.push(R.specularIntensityMapUv),E.push(R.transmissionMapUv),E.push(R.thicknessMapUv),E.push(R.combine),E.push(R.fogExp2),E.push(R.sizeAttenuation),E.push(R.morphTargetsCount),E.push(R.numSunLights),E.push(R.numDirLights),E.push(R.numPointLights),E.push(R.numSpotLights),E.push(R.numSpotLightMaps),E.push(R.numHemiLights),E.push(R.numRectAreaLights),E.push(R.numSunLightShadows),E.push(R.numDirLightShadows),E.push(R.numPointLightShadows),E.push(R.numSpotLightShadows),E.push(R.numSpotLightShadowsWithMaps),E.push(R.numLightProbes),E.push(R.numLightProbeGrids),E.push(R.shadowMapType),E.push(R.toneMapping),E.push(R.numClippingPlanes),E.push(R.numClipIntersection),E.push(R.depthPacking)}function y(E,R){u.disableAll(),R.instancing&&u.enable(0),R.instancingColor&&u.enable(1),R.instancingMorph&&u.enable(2),R.matcap&&u.enable(3),R.envMap&&u.enable(4),R.normalMapObjectSpace&&u.enable(5),R.normalMapTangentSpace&&u.enable(6),R.clearcoat&&u.enable(7),R.iridescence&&u.enable(8),R.alphaTest&&u.enable(9),R.vertexColors&&u.enable(10),R.vertexAlphas&&u.enable(11),R.vertexUv1s&&u.enable(12),R.vertexUv2s&&u.enable(13),R.vertexUv3s&&u.enable(14),R.vertexTangents&&u.enable(15),R.anisotropy&&u.enable(16),R.alphaHash&&u.enable(17),R.batching&&u.enable(18),R.dispersion&&u.enable(19),R.retroreflection&&u.enable(24),R.diffuseRoughness&&u.enable(25),R.batchingColor&&u.enable(20),R.gradientMap&&u.enable(21),R.packedNormalMap&&u.enable(22),R.vertexNormals&&u.enable(23),E.push(u.mask),u.disableAll(),R.fog&&u.enable(0),R.useFog&&u.enable(1),R.flatShading&&u.enable(2),R.logarithmicDepthBuffer&&u.enable(3),R.reversedDepthBuffer&&u.enable(4),R.skinning&&u.enable(5),R.morphTargets&&u.enable(6),R.morphNormals&&u.enable(7),R.morphColors&&u.enable(8),R.premultipliedAlpha&&u.enable(9),R.shadowMapEnabled&&u.enable(10),R.doubleSided&&u.enable(11),R.flipSided&&u.enable(12),R.useDepthPacking&&u.enable(13),R.dithering&&u.enable(14),R.transmission&&u.enable(15),R.sheen&&u.enable(16),R.opaque&&u.enable(17),R.pointsUvs&&u.enable(18),R.decodeVideoTexture&&u.enable(19),R.decodeVideoTextureEmissive&&u.enable(20),R.alphaToCoverage&&u.enable(21),R.numLightProbeGrids>0&&u.enable(22),R.hasPositionAttribute&&u.enable(23),E.push(u.mask)}function N(E){const R=v[E.type];let H;if(R){const B=Oi[R];H=Ly.clone(B.uniforms)}else H=E.uniforms;return H}function k(E,R){let H=_.get(R);return H!==void 0?++H.usedTimes:(H=new s1(a,R,E,o),m.push(H),_.set(R,H)),H}function C(E){if(--E.usedTimes===0){const R=m.indexOf(E);m[R]=m[m.length-1],m.pop(),_.delete(E.cacheKey),E.destroy()}}function U(E){d.remove(E)}function D(){d.dispose()}return{getParameters:T,getProgramCacheKey:P,getUniforms:N,acquireProgram:k,releaseProgram:C,releaseShaderCache:U,programs:m,dispose:D}}function d1(){let a=new WeakMap;function e(u){return a.has(u)}function t(u){let d=a.get(u);return d===void 0&&(d={},a.set(u,d)),d}function r(u){a.delete(u)}function o(u,d,g){a.get(u)[d]=g}function c(){a=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:c}}function f1(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.materialVariant!==e.materialVariant?a.materialVariant-e.materialVariant:a.z!==e.z?a.z-e.z:a.id-e.id}function sg(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function og(){const a=[];let e=0;const t=[],r=[],o=[];function c(){e=0,t.length=0,r.length=0,o.length=0}function u(v){let M=0;return v.isInstancedMesh&&(M+=2),v.isSkinnedMesh&&(M+=1),M}function d(v,M,T,P,x,y){let N=a[e];return N===void 0?(N={id:v.id,object:v,geometry:M,material:T,materialVariant:u(v),groupOrder:P,renderOrder:v.renderOrder,z:x,group:y},a[e]=N):(N.id=v.id,N.object=v,N.geometry=M,N.material=T,N.materialVariant=u(v),N.groupOrder=P,N.renderOrder=v.renderOrder,N.z=x,N.group=y),e++,N}function g(v,M,T,P,x,y,N){N.reversedDepth===!0&&(x=-x);const k=d(v,M,T,P,x,y);T.transmission>0?r.push(k):T.transparent===!0?o.push(k):t.push(k)}function m(v,M,T,P,x,y){const N=d(v,M,T,P,x,y);T.transmission>0?r.unshift(N):T.transparent===!0?o.unshift(N):t.unshift(N)}function _(v,M){t.length>1&&t.sort(v||f1),r.length>1&&r.sort(M||sg),o.length>1&&o.sort(M||sg)}function S(){for(let v=e,M=a.length;v<M;v++){const T=a[v];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:t,transmissive:r,transparent:o,init:c,push:g,unshift:m,finish:S,sort:_}}function p1(){let a=new WeakMap;function e(r,o){const c=a.get(r);let u;return c===void 0?(u=new og,a.set(r,[u])):o>=c.length?(u=new og,c.push(u)):u=c[o],u}function t(){a=new WeakMap}return{get:e,dispose:t}}function m1(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new oe,color:new At};break;case"SpotLight":t={position:new oe,direction:new oe,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new oe,color:new At,distance:0,decay:0};break;case"HemisphereLight":t={direction:new oe,skyColor:new At,groundColor:new At};break;case"RectAreaLight":t={color:new At,position:new oe,halfWidth:new oe,halfHeight:new oe};break}return a[e.id]=t,t}}}function g1(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=t,t}}}let v1=0;function _1(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function y1(a){const e=new m1,t=g1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new oe);const o=new oe,c=new $t,u=new $t;function d(m){let _=0,S=0,v=0;for(let V=0;V<9;V++)r.probe[V].set(0,0,0);let M=0,T=0,P=0,x=0,y=0,N=0,k=0,C=0,U=0,D=0,E=0,R=0,H=0,B=0;m.sort(_1);for(let V=0,J=m.length;V<J;V++){const z=m[V],Q=z.color,ue=z.intensity,$=z.distance;let j=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===oa?j=z.shadow.map.texture:j=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)_+=Q.r*ue,S+=Q.g*ue,v+=Q.b*ue;else if(z.isLightProbe){for(let K=0;K<9;K++)r.probe[K].addScaledVector(z.sh.coefficients[K],ue);B++}else if(z.isSunLight){const K=e.get(z);if(K.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const Z=z.shadow,I=t.get(z);I.shadowIntensity=Z.intensity,I.shadowBias=Z.bias,I.shadowNormalBias=Z.normalBias,I.shadowRadius=Z.radius,I.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),r.sunShadow[T]=I,r.sunShadowMap[T]=j;const ne=Z.getViewportCount();for(let Ce=0;Ce<ne;Ce++)r.sunShadowMatrix[P+Ce]=Z.getMatrix(Ce),r.sunShadowCascade[P+Ce]=Z._cascadeData[Ce];P+=ne,T++}r.sun[M]=K,M++}else if(z.isDirectionalLight){const K=e.get(z);if(K.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const Z=z.shadow,I=t.get(z);I.shadowIntensity=Z.intensity,I.shadowBias=Z.bias,I.shadowNormalBias=Z.normalBias,I.shadowRadius=Z.radius,I.shadowMapSize=Z.mapSize,r.directionalShadow[x]=I,r.directionalShadowMap[x]=j,r.directionalShadowMatrix[x]=z.shadow.matrix,U++}r.directional[x]=K,x++}else if(z.isSpotLight){const K=e.get(z);K.position.setFromMatrixPosition(z.matrixWorld),K.color.copy(Q).multiplyScalar(ue),K.distance=$,K.coneCos=Math.cos(z.angle),K.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),K.decay=z.decay,r.spot[N]=K;const Z=z.shadow;if(z.map&&(r.spotLightMap[R]=z.map,R++,Z.updateMatrices(z),z.castShadow&&H++),r.spotLightMatrix[N]=Z.matrix,z.castShadow){const I=t.get(z);I.shadowIntensity=Z.intensity,I.shadowBias=Z.bias,I.shadowNormalBias=Z.normalBias,I.shadowRadius=Z.radius,I.shadowMapSize=Z.mapSize,r.spotShadow[N]=I,r.spotShadowMap[N]=j,E++}N++}else if(z.isRectAreaLight){const K=e.get(z);K.color.copy(Q).multiplyScalar(ue),K.halfWidth.set(z.width*.5,0,0),K.halfHeight.set(0,z.height*.5,0),r.rectArea[k]=K,k++}else if(z.isPointLight){const K=e.get(z);if(K.color.copy(z.color).multiplyScalar(z.intensity),K.distance=z.distance,K.decay=z.decay,z.castShadow){const Z=z.shadow,I=t.get(z);I.shadowIntensity=Z.intensity,I.shadowBias=Z.bias,I.shadowNormalBias=Z.normalBias,I.shadowRadius=Z.radius,I.shadowMapSize=Z.mapSize,I.shadowCameraNear=Z.camera.near,I.shadowCameraFar=Z.camera.far,r.pointShadow[y]=I,r.pointShadowMap[y]=j,r.pointShadowMatrix[y]=z.shadow.matrix,D++}r.point[y]=K,y++}else if(z.isHemisphereLight){const K=e.get(z);K.skyColor.copy(z.color).multiplyScalar(ue),K.groundColor.copy(z.groundColor).multiplyScalar(ue),r.hemi[C]=K,C++}}k>0&&(a.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Be.LTC_FLOAT_1,r.rectAreaLTC2=Be.LTC_FLOAT_2):(r.rectAreaLTC1=Be.LTC_HALF_1,r.rectAreaLTC2=Be.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=S,r.ambient[2]=v;const F=r.hash;(F.sunLength!==M||F.directionalLength!==x||F.pointLength!==y||F.spotLength!==N||F.rectAreaLength!==k||F.hemiLength!==C||F.numSunShadows!==T||F.numDirectionalShadows!==U||F.numPointShadows!==D||F.numSpotShadows!==E||F.numSpotMaps!==R||F.numLightProbes!==B)&&(r.sun.length=M,r.directional.length=x,r.spot.length=N,r.rectArea.length=k,r.point.length=y,r.hemi.length=C,r.sunShadow.length=T,r.sunShadowMap.length=T,r.sunShadowMatrix.length=P,r.sunShadowCascade.length=P,r.directionalShadow.length=U,r.directionalShadowMap.length=U,r.directionalShadowMatrix.length=U,r.pointShadow.length=D,r.pointShadowMap.length=D,r.pointShadowMatrix.length=D,r.spotShadow.length=E,r.spotShadowMap.length=E,r.spotLightMatrix.length=E+R-H,r.spotLightMap.length=R,r.numSpotLightShadowsWithMaps=H,r.numLightProbes=B,F.sunLength=M,F.directionalLength=x,F.pointLength=y,F.spotLength=N,F.rectAreaLength=k,F.hemiLength=C,F.numSunShadows=T,F.numDirectionalShadows=U,F.numPointShadows=D,F.numSpotShadows=E,F.numSpotMaps=R,F.numLightProbes=B,r.version=v1++)}function g(m,_){let S=0,v=0,M=0,T=0,P=0,x=0;const y=_.matrixWorldInverse;for(let N=0,k=m.length;N<k;N++){const C=m[N];if(C.isSunLight){const U=r.sun[S];U.direction.setFromMatrixPosition(C.matrixWorld),U.direction.transformDirection(y),S++}else if(C.isDirectionalLight){const U=r.directional[v];U.direction.setFromMatrixPosition(C.matrixWorld),o.setFromMatrixPosition(C.target.matrixWorld),U.direction.sub(o),U.direction.transformDirection(y),v++}else if(C.isSpotLight){const U=r.spot[T];U.position.setFromMatrixPosition(C.matrixWorld),U.position.applyMatrix4(y),U.direction.setFromMatrixPosition(C.matrixWorld),o.setFromMatrixPosition(C.target.matrixWorld),U.direction.sub(o),U.direction.transformDirection(y),T++}else if(C.isRectAreaLight){const U=r.rectArea[P];U.position.setFromMatrixPosition(C.matrixWorld),U.position.applyMatrix4(y),u.identity(),c.copy(C.matrixWorld),c.premultiply(y),u.extractRotation(c),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),U.halfWidth.applyMatrix4(u),U.halfHeight.applyMatrix4(u),P++}else if(C.isPointLight){const U=r.point[M];U.position.setFromMatrixPosition(C.matrixWorld),U.position.applyMatrix4(y),M++}else if(C.isHemisphereLight){const U=r.hemi[x];U.direction.setFromMatrixPosition(C.matrixWorld),U.direction.transformDirection(y),x++}}}return{setup:d,setupView:g,state:r}}function lg(a){const e=new y1(a),t=[],r=[],o=[];function c(S){_.camera=S,t.length=0,r.length=0,o.length=0}function u(S){S.isLightProbeGrid?o.push(S):t.push(S)}function d(S){r.push(S)}function g(){e.setup(t),o.sort((S,v)=>S.priority-v.priority||S.id-v.id)}function m(S){e.setupView(t,S)}const _={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:_,setupLights:g,setupLightsView:m,pushLight:u,pushShadow:d}}function x1(a){let e=new WeakMap;function t(o,c=0){const u=e.get(o);let d;return u===void 0?(d=new lg(a),e.set(o,[d])):c>=u.length?(d=new lg(a),u.push(d)):d=u[c],d}function r(){e=new WeakMap}return{get:t,dispose:r}}const S1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E1=`uniform sampler2D shadow_pass;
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
}`,M1=[new oe(1,0,0),new oe(-1,0,0),new oe(0,1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1)],T1=[new oe(0,-1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1),new oe(0,-1,0),new oe(0,-1,0)],cg=new $t,Vs=new oe,ph=new oe;function w1(a,e,t){let r=new eo;const o=new lt,c=new lt,u=new en,d=new Oy,g=new ky,m={},_=t.maxTextureSize,S={[sa]:Kn,[Kn]:sa,[qn]:qn},v=new la({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:S1,fragmentShader:E1}),M=v.clone();M.defines.HORIZONTAL_PASS=1;const T=new wi;T.setAttribute("position",new aa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const P=new or(T,v),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zl;let y=this.type;this.render=function(D,E,R){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||D.length===0)return;this.type===M_&&(ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zl);const H=a.getRenderTarget(),B=a.getActiveCubeFace(),F=a.getActiveMipmapLevel(),V=a.state;V.setBlending(Za),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const J=y!==this.type;J&&E.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(Q=>Q.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,Q=D.length;z<Q;z++){const ue=D[z],$=ue.shadow;if($===void 0){ht("WebGLShadowMap:",ue,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;o.copy($.mapSize);const j=$.getFrameExtents();o.multiply(j),c.copy($.mapSize),(o.x>_||o.y>_)&&(o.x>_&&(c.x=Math.floor(_/j.x),o.x=c.x*j.x,$.mapSize.x=c.x),o.y>_&&(c.y=Math.floor(_/j.y),o.y=c.y*j.y,$.mapSize.y=c.y));const K=a.state.buffers.depth.getReversed();if($.camera._reversedDepth=K,$.map===null||J===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Xs){if(ue.isPointLight){ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new zi(o.x,o.y,{format:oa,type:Gi,minFilter:Yn,magFilter:Yn,generateMipmaps:!1}),$.map.texture.name=ue.name+".shadowMap",$.map.depthTexture=new es(o.x,o.y,ki),$.map.depthTexture.name=ue.name+".shadowMapDepth",$.map.depthTexture.format=Ur,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=wn,$.map.depthTexture.magFilter=wn}else ue.isPointLight?($.map=new Rd(o.x),$.map.depthTexture=new Zg(o.x,Hi)):($.map=new zi(o.x,o.y),$.map.depthTexture=new es(o.x,o.y,Hi)),$.map.depthTexture.name=ue.name+".shadowMap",$.map.depthTexture.format=Ur,this.type===zl?($.map.depthTexture.compareFunction=K?Hg:zg,$.map.depthTexture.minFilter=Yn,$.map.depthTexture.magFilter=Yn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=wn,$.map.depthTexture.magFilter=wn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==o.x||$.map.height!==o.y)&&$.map.setSize(o.x,o.y);const Z=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();ue.isPointLight!==!0&&$.updateMatrices(ue,R);const I=($.camera.layers.mask&4294967294)!==0?$.camera.layers:R.layers;for(let ne=0;ne<Z;ne++){const Ce=$.getCamera(ne);if(ue.isPointLight){const re=$.camera,ve=$.matrix,Se=ue.distance||re.far;Se!==re.far&&(re.far=Se,re.updateProjectionMatrix()),Vs.setFromMatrixPosition(ue.matrixWorld),re.position.copy(Vs),ph.copy(re.position),ph.add(M1[ne]),re.up.copy(T1[ne]),re.lookAt(ph),re.updateMatrixWorld(),ve.makeTranslation(-Vs.x,-Vs.y,-Vs.z),cg.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),$._frustum.setFromProjectionMatrix(cg,re.coordinateSystem,re.reversedDepth)}if($.map.isWebGLCubeRenderTarget)a.setRenderTarget($.map,ne),a.clear();else{ne===0&&(a.setRenderTarget($.map),a.clear());const re=$.getViewport(ne);u.set(c.x*re.x,c.y*re.y,c.x*re.z,c.y*re.w),V.viewport(u)}r=$.getFrustum(ne),C(E,R,Ce,ue,I,this.type)}$.isPointLightShadow!==!0&&this.type===Xs&&N($,R),$.needsUpdate=!1}y=this.type,x.needsUpdate=!1,a.setRenderTarget(H,B,F)};function N(D,E){const R=e.update(P);v.defines.VSM_SAMPLES!==D.blurSamples&&(v.defines.VSM_SAMPLES=D.blurSamples,M.defines.VSM_SAMPLES=D.blurSamples,v.needsUpdate=!0,M.needsUpdate=!0),D.mapPass===null?D.mapPass=new zi(o.x,o.y,{format:oa,type:Gi}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),v.uniforms.shadow_pass.value=D.map.depthTexture,v.uniforms.resolution.value.set(D.map.width,D.map.height),v.uniforms.radius.value=D.radius,a.setRenderTarget(D.mapPass),a.clear(),a.renderBufferDirect(E,null,R,v,P,null),M.uniforms.shadow_pass.value=D.mapPass.texture,M.uniforms.resolution.value.set(D.map.width,D.map.height),M.uniforms.radius.value=D.radius,a.setRenderTarget(D.map),a.clear(),a.renderBufferDirect(E,null,R,M,P,null)}function k(D,E,R,H){let B=null;const F=R.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(F!==void 0)B=F;else if(B=R.isPointLight===!0?g:d,a.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const V=B.uuid,J=E.uuid;let z=m[V];z===void 0&&(z={},m[V]=z);let Q=z[J];Q===void 0&&(Q=B.clone(),z[J]=Q,E.addEventListener("dispose",U)),B=Q}if(B.visible=E.visible,B.wireframe=E.wireframe,H===Xs?B.side=E.shadowSide!==null?E.shadowSide:E.side:B.side=E.shadowSide!==null?E.shadowSide:S[E.side],B.alphaMap=E.alphaMap,B.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,B.map=E.map,B.clipShadows=E.clipShadows,B.clippingPlanes=E.clippingPlanes,B.clipIntersection=E.clipIntersection,B.displacementMap=E.displacementMap,B.displacementScale=E.displacementScale,B.displacementBias=E.displacementBias,B.wireframeLinewidth=E.wireframeLinewidth,B.linewidth=E.linewidth,R.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const V=a.properties.get(B);V.light=R}return B}function C(D,E,R,H,B,F){if(D.visible===!1)return;if(D.layers.test(B)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&F===Xs)&&(!D.frustumCulled||D.intersectsFrustum(r))){D.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,D.matrixWorld);const z=e.update(D),Q=D.material;if(Array.isArray(Q)){const ue=z.groups;for(let $=0,j=ue.length;$<j;$++){const K=ue[$],Z=Q[K.materialIndex];if(Z&&Z.visible){const I=k(D,Z,H,F);D.onBeforeShadow(a,D,E,R,z,I,K),a.renderBufferDirect(R,null,z,I,D,K),D.onAfterShadow(a,D,E,R,z,I,K)}}}else if(Q.visible){const ue=k(D,Q,H,F);D.onBeforeShadow(a,D,E,R,z,ue,null),a.renderBufferDirect(R,null,z,ue,D,null),D.onAfterShadow(a,D,E,R,z,ue,null)}}const J=D.children;for(let z=0,Q=J.length;z<Q;z++)C(J[z],E,R,H,B,F)}function U(D){D.target.removeEventListener("dispose",U);for(const R in m){const H=m[R],B=D.target.uuid;B in H&&(H[B].dispose(),delete H[B])}}}function b1(a,e){function t(){let G=!1;const me=new en;let de=null;const Pe=new en(0,0,0,0);return{setMask:function(we){de!==we&&!G&&(a.colorMask(we,we,we,we),de=we)},setLocked:function(we){G=we},setClear:function(we,Ne,$e,ft,Ee){Ee===!0&&(we*=ft,Ne*=ft,$e*=ft),me.set(we,Ne,$e,ft),Pe.equals(me)===!1&&(a.clearColor(we,Ne,$e,ft),Pe.copy(me))},reset:function(){G=!1,de=null,Pe.set(-1,0,0,0)}}}function r(){let G=!1,me=!1,de=null,Pe=null,we=null;return{setReversed:function(Ne){if(me!==Ne){const $e=e.get("EXT_clip_control");Ne?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),me=Ne;const ft=we;we=null,this.setClear(ft)}},getReversed:function(){return me},setTest:function(Ne){Ne?_e(a.DEPTH_TEST):ze(a.DEPTH_TEST)},setMask:function(Ne){de!==Ne&&!G&&(a.depthMask(Ne),de=Ne)},setFunc:function(Ne){if(me&&(Ne=iy[Ne]),Pe!==Ne){switch(Ne){case xh:a.depthFunc(a.NEVER);break;case Sh:a.depthFunc(a.ALWAYS);break;case Eh:a.depthFunc(a.LESS);break;case Zs:a.depthFunc(a.LEQUAL);break;case Mh:a.depthFunc(a.EQUAL);break;case Th:a.depthFunc(a.GEQUAL);break;case wh:a.depthFunc(a.GREATER);break;case bh:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}Pe=Ne}},setLocked:function(Ne){G=Ne},setClear:function(Ne){we!==Ne&&(we=Ne,me&&(Ne=1-Ne),a.clearDepth(Ne))},reset:function(){G=!1,de=null,Pe=null,we=null,me=!1}}}function o(){let G=!1,me=null,de=null,Pe=null,we=null,Ne=null,$e=null,ft=null,Ee=null;return{setTest:function(je){G||(je?_e(a.STENCIL_TEST):ze(a.STENCIL_TEST))},setMask:function(je){me!==je&&!G&&(a.stencilMask(je),me=je)},setFunc:function(je,ct,ke){(de!==je||Pe!==ct||we!==ke)&&(a.stencilFunc(je,ct,ke),de=je,Pe=ct,we=ke)},setOp:function(je,ct,ke){(Ne!==je||$e!==ct||ft!==ke)&&(a.stencilOp(je,ct,ke),Ne=je,$e=ct,ft=ke)},setLocked:function(je){G=je},setClear:function(je){Ee!==je&&(a.clearStencil(je),Ee=je)},reset:function(){G=!1,me=null,de=null,Pe=null,we=null,Ne=null,$e=null,ft=null,Ee=null}}}const c=new t,u=new r,d=new o;let g={};const m=new WeakMap;let _={},S={},v={},M=new WeakMap,T=[],P=null,x=!1,y=null,N=null,k=null,C=null,U=null,D=null,E=null,R=new At(0,0,0),H=0,B=!1,F=null,V=null,J=null,z=null,Q=null;const ue=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,j=0;const K=a.getParameter(a.VERSION);K.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(K)[1]),$=j>=1):K.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),$=j>=2);let Z=null,I={};const ne=a.getParameter(a.SCISSOR_BOX),Ce=a.getParameter(a.VIEWPORT),re=new en().fromArray(ne),ve=new en().fromArray(Ce);function Se(G,me,de,Pe){const we=new Uint8Array(4),Ne=a.createTexture();a.bindTexture(G,Ne),a.texParameteri(G,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(G,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let $e=0;$e<de;$e++)G===a.TEXTURE_3D||G===a.TEXTURE_2D_ARRAY?a.texImage3D(me,0,a.RGBA,1,1,Pe,0,a.RGBA,a.UNSIGNED_BYTE,we):a.texImage2D(me+$e,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,we);return Ne}const Fe={};Fe[a.TEXTURE_2D]=Se(a.TEXTURE_2D,a.TEXTURE_2D,1),Fe[a.TEXTURE_CUBE_MAP]=Se(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[a.TEXTURE_2D_ARRAY]=Se(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),Fe[a.TEXTURE_3D]=Se(a.TEXTURE_3D,a.TEXTURE_3D,1,1),c.setClear(0,0,0,1),u.setClear(1),d.setClear(0),_e(a.DEPTH_TEST),u.setFunc(Zs),gt(!1),vt(dm),_e(a.CULL_FACE),Je(Za);function _e(G){_[G]!==!0&&(a.enable(G),_[G]=!0)}function ze(G){_[G]!==!1&&(a.disable(G),_[G]=!1)}function Et(G,me){return v[G]!==me?(a.bindFramebuffer(G,me),v[G]=me,G===a.DRAW_FRAMEBUFFER&&(v[a.FRAMEBUFFER]=me),G===a.FRAMEBUFFER&&(v[a.DRAW_FRAMEBUFFER]=me),!0):!1}function tt(G,me){let de=T,Pe=!1;if(G){de=M.get(me),de===void 0&&(de=[],M.set(me,de));const we=G.textures;if(de.length!==we.length||de[0]!==a.COLOR_ATTACHMENT0){for(let Ne=0,$e=we.length;Ne<$e;Ne++)de[Ne]=a.COLOR_ATTACHMENT0+Ne;de.length=we.length,Pe=!0}}else de[0]!==a.BACK&&(de[0]=a.BACK,Pe=!0);Pe&&a.drawBuffers(de)}function Mt(G){return P!==G?(a.useProgram(G),P=G,!0):!1}const Ct={[Ya]:a.FUNC_ADD,[w_]:a.FUNC_SUBTRACT,[b_]:a.FUNC_REVERSE_SUBTRACT};Ct[A_]=a.MIN,Ct[C_]=a.MAX;const te={[R_]:a.ZERO,[N_]:a.ONE,[P_]:a.SRC_COLOR,[Mg]:a.SRC_ALPHA,[O_]:a.SRC_ALPHA_SATURATE,[U_]:a.DST_COLOR,[L_]:a.DST_ALPHA,[D_]:a.ONE_MINUS_SRC_COLOR,[Tg]:a.ONE_MINUS_SRC_ALPHA,[F_]:a.ONE_MINUS_DST_COLOR,[I_]:a.ONE_MINUS_DST_ALPHA,[k_]:a.CONSTANT_COLOR,[B_]:a.ONE_MINUS_CONSTANT_COLOR,[z_]:a.CONSTANT_ALPHA,[H_]:a.ONE_MINUS_CONSTANT_ALPHA};function Je(G,me,de,Pe,we,Ne,$e,ft,Ee,je){if(G===Za){x===!0&&(ze(a.BLEND),x=!1);return}if(x===!1&&(_e(a.BLEND),x=!0),G!==T_){if(G!==y||je!==B){if((N!==Ya||U!==Ya)&&(a.blendEquation(a.FUNC_ADD),N=Ya,U=Ya),je)switch(G){case $s:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case fm:a.blendFunc(a.ONE,a.ONE);break;case pm:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case mm:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:Dt("WebGLState: Invalid blending: ",G);break}else switch(G){case $s:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case fm:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case pm:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mm:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",G);break}k=null,C=null,D=null,E=null,R.set(0,0,0),H=0,y=G,B=je}return}we=we||me,Ne=Ne||de,$e=$e||Pe,(me!==N||we!==U)&&(a.blendEquationSeparate(Ct[me],Ct[we]),N=me,U=we),(de!==k||Pe!==C||Ne!==D||$e!==E)&&(a.blendFuncSeparate(te[de],te[Pe],te[Ne],te[$e]),k=de,C=Pe,D=Ne,E=$e),(ft.equals(R)===!1||Ee!==H)&&(a.blendColor(ft.r,ft.g,ft.b,Ee),R.copy(ft),H=Ee),y=G,B=!1}function ot(G,me){G.side===qn?ze(a.CULL_FACE):_e(a.CULL_FACE);let de=G.side===Kn;me&&(de=!de),gt(de),G.blending===$s&&G.transparent===!1?Je(Za):Je(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),u.setFunc(G.depthFunc),u.setTest(G.depthTest),u.setMask(G.depthWrite),c.setMask(G.colorWrite);const Pe=G.stencilWrite;d.setTest(Pe),Pe&&(d.setMask(G.stencilWriteMask),d.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),d.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ht(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?_e(a.SAMPLE_ALPHA_TO_COVERAGE):ze(a.SAMPLE_ALPHA_TO_COVERAGE)}function gt(G){F!==G&&(G?a.frontFace(a.CW):a.frontFace(a.CCW),F=G)}function vt(G){G!==S_?(_e(a.CULL_FACE),G!==V&&(G===dm?a.cullFace(a.BACK):G===E_?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):ze(a.CULL_FACE),V=G}function Zt(G){G!==J&&($&&a.lineWidth(G),J=G)}function Ht(G,me,de){G?(_e(a.POLYGON_OFFSET_FILL),(z!==me||Q!==de)&&(z=me,Q=de,u.getReversed()&&(me=-me,de=-de),a.polygonOffset(me,de))):ze(a.POLYGON_OFFSET_FILL)}function Gt(G){G?_e(a.SCISSOR_TEST):ze(a.SCISSOR_TEST)}function Xt(G){G===void 0&&(G=a.TEXTURE0+ue-1),Z!==G&&(a.activeTexture(G),Z=G)}function cn(G,me,de){de===void 0&&(Z===null?de=a.TEXTURE0+ue-1:de=Z);let Pe=I[de];Pe===void 0&&(Pe={type:void 0,texture:void 0},I[de]=Pe),(Pe.type!==G||Pe.texture!==me)&&(Z!==de&&(a.activeTexture(de),Z=de),a.bindTexture(G,me||Fe[G]),Pe.type=G,Pe.texture=me)}function q(){const G=I[Z];G!==void 0&&G.type!==void 0&&(a.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function In(){try{a.compressedTexImage2D(...arguments)}catch(G){Dt("WebGLState:",G)}}function kt(){try{a.compressedTexImage3D(...arguments)}catch(G){Dt("WebGLState:",G)}}function Ot(){try{a.texSubImage2D(...arguments)}catch(G){Dt("WebGLState:",G)}}function Ie(){try{a.texSubImage3D(...arguments)}catch(G){Dt("WebGLState:",G)}}function tn(){try{a.compressedTexSubImage2D(...arguments)}catch(G){Dt("WebGLState:",G)}}function et(){try{a.compressedTexSubImage3D(...arguments)}catch(G){Dt("WebGLState:",G)}}function rt(){try{a.texStorage2D(...arguments)}catch(G){Dt("WebGLState:",G)}}function L(){try{a.texStorage3D(...arguments)}catch(G){Dt("WebGLState:",G)}}function b(){try{a.texImage2D(...arguments)}catch(G){Dt("WebGLState:",G)}}function ae(){try{a.texImage3D(...arguments)}catch(G){Dt("WebGLState:",G)}}function Me(G){return S[G]!==void 0?S[G]:a.getParameter(G)}function ge(G,me){S[G]!==me&&(a.pixelStorei(G,me),S[G]=me)}function Re(G){re.equals(G)===!1&&(a.scissor(G.x,G.y,G.z,G.w),re.copy(G))}function De(G){ve.equals(G)===!1&&(a.viewport(G.x,G.y,G.z,G.w),ve.copy(G))}function fe(G,me){let de=m.get(me);de===void 0&&(de=new WeakMap,m.set(me,de));let Pe=de.get(G);Pe===void 0&&(Pe=a.getUniformBlockIndex(me,G.name),a.uniformBlockBinding(me,Pe,Pe),de.set(G,Pe))}function pe(G,me,de){const we=m.get(me).get(G);g[we]!==de&&(a.bindBufferBase(a.UNIFORM_BUFFER,we,de),g[we]=de)}function be(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),u.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),a.pixelStorei(a.PACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.BROWSER_DEFAULT_WEBGL),a.pixelStorei(a.PACK_ROW_LENGTH,0),a.pixelStorei(a.PACK_SKIP_PIXELS,0),a.pixelStorei(a.PACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_IMAGE_HEIGHT,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_SKIP_IMAGES,0),_={},S={},Z=null,I={},v={},g={},M=new WeakMap,T=[],P=null,x=!1,y=null,N=null,k=null,C=null,U=null,D=null,E=null,R=new At(0,0,0),H=0,B=!1,F=null,V=null,J=null,z=null,Q=null,re.set(0,0,a.canvas.width,a.canvas.height),ve.set(0,0,a.canvas.width,a.canvas.height),c.reset(),u.reset(),d.reset()}return{buffers:{color:c,depth:u,stencil:d},enable:_e,disable:ze,bindFramebuffer:Et,drawBuffers:tt,useProgram:Mt,setBlending:Je,setMaterial:ot,setFlipSided:gt,setCullFace:vt,setLineWidth:Zt,setPolygonOffset:Ht,setScissorTest:Gt,activeTexture:Xt,bindTexture:cn,unbindTexture:q,compressedTexImage2D:In,compressedTexImage3D:kt,texImage2D:b,texImage3D:ae,pixelStorei:ge,getParameter:Me,updateUBOMapping:fe,uniformBlockBinding:pe,texStorage2D:rt,texStorage3D:L,texSubImage2D:Ot,texSubImage3D:Ie,compressedTexSubImage2D:tn,compressedTexSubImage3D:et,scissor:Re,viewport:De,reset:be}}function A1(a,e,t,r,o,c,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new lt,_=new WeakMap,S=new Set;let v;const M=new WeakMap,T=new Set,P=new FinalizationRegistry(L=>T.delete(L));let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(L,b){return x?new OffscreenCanvas(L,b):jl("canvas")}function N(L,b,ae){let Me=1;const ge=rt(L);if((ge.width>ae||ge.height>ae)&&(Me=ae/Math.max(ge.width,ge.height)),Me<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Re=Math.floor(Me*ge.width),De=Math.floor(Me*ge.height);v===void 0&&(v=y(Re,De));const fe=b?y(Re,De):v;return fe.width=Re,fe.height=De,fe.getContext("2d").drawImage(L,0,0,Re,De),ht("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Re+"x"+De+")."),fe}else return"data"in L&&ht("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),L;return L}function k(L){return L.generateMipmaps}function C(L){a.generateMipmap(L)}function U(L){return L.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?a.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function D(L,b,ae,Me,ge,Re=!1){if(L!==null){if(a[L]!==void 0)return a[L];ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let De;Me&&(De=e.get("EXT_texture_norm16"),De||ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=b;if(b===a.RED&&(ae===a.FLOAT&&(fe=a.R32F),ae===a.HALF_FLOAT&&(fe=a.R16F),ae===a.UNSIGNED_BYTE&&(fe=a.R8),ae===a.UNSIGNED_SHORT&&De&&(fe=De.R16_EXT),ae===a.SHORT&&De&&(fe=De.R16_SNORM_EXT)),b===a.RED_INTEGER&&(ae===a.UNSIGNED_BYTE&&(fe=a.R8UI),ae===a.UNSIGNED_SHORT&&(fe=a.R16UI),ae===a.UNSIGNED_INT&&(fe=a.R32UI),ae===a.BYTE&&(fe=a.R8I),ae===a.SHORT&&(fe=a.R16I),ae===a.INT&&(fe=a.R32I)),b===a.RG&&(ae===a.FLOAT&&(fe=a.RG32F),ae===a.HALF_FLOAT&&(fe=a.RG16F),ae===a.UNSIGNED_BYTE&&(fe=a.RG8),ae===a.UNSIGNED_SHORT&&De&&(fe=De.RG16_EXT),ae===a.SHORT&&De&&(fe=De.RG16_SNORM_EXT)),b===a.RG_INTEGER&&(ae===a.UNSIGNED_BYTE&&(fe=a.RG8UI),ae===a.UNSIGNED_SHORT&&(fe=a.RG16UI),ae===a.UNSIGNED_INT&&(fe=a.RG32UI),ae===a.BYTE&&(fe=a.RG8I),ae===a.SHORT&&(fe=a.RG16I),ae===a.INT&&(fe=a.RG32I)),b===a.RGB_INTEGER&&(ae===a.UNSIGNED_BYTE&&(fe=a.RGB8UI),ae===a.UNSIGNED_SHORT&&(fe=a.RGB16UI),ae===a.UNSIGNED_INT&&(fe=a.RGB32UI),ae===a.BYTE&&(fe=a.RGB8I),ae===a.SHORT&&(fe=a.RGB16I),ae===a.INT&&(fe=a.RGB32I)),b===a.RGBA_INTEGER&&(ae===a.UNSIGNED_BYTE&&(fe=a.RGBA8UI),ae===a.UNSIGNED_SHORT&&(fe=a.RGBA16UI),ae===a.UNSIGNED_INT&&(fe=a.RGBA32UI),ae===a.BYTE&&(fe=a.RGBA8I),ae===a.SHORT&&(fe=a.RGBA16I),ae===a.INT&&(fe=a.RGBA32I)),b===a.RGB&&(ae===a.UNSIGNED_SHORT&&De&&(fe=De.RGB16_EXT),ae===a.SHORT&&De&&(fe=De.RGB16_SNORM_EXT),ae===a.UNSIGNED_INT_5_9_9_9_REV&&(fe=a.RGB9_E5),ae===a.UNSIGNED_INT_10F_11F_11F_REV&&(fe=a.R11F_G11F_B10F)),b===a.RGBA){const pe=Re?Jl:bt.getTransfer(ge);ae===a.FLOAT&&(fe=a.RGBA32F),ae===a.HALF_FLOAT&&(fe=a.RGBA16F),ae===a.UNSIGNED_BYTE&&(fe=pe===Ft?a.SRGB8_ALPHA8:a.RGBA8),ae===a.UNSIGNED_SHORT&&De&&(fe=De.RGBA16_EXT),ae===a.SHORT&&De&&(fe=De.RGBA16_SNORM_EXT),ae===a.UNSIGNED_SHORT_4_4_4_4&&(fe=a.RGBA4),ae===a.UNSIGNED_SHORT_5_5_5_1&&(fe=a.RGB5_A1)}return(fe===a.R16F||fe===a.R32F||fe===a.RG16F||fe===a.RG32F||fe===a.RGBA16F||fe===a.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function E(L,b){let ae;return L?b===null||b===Hi||b===ja?ae=a.DEPTH24_STENCIL8:b===ki?ae=a.DEPTH32F_STENCIL8:b===Js&&(ae=a.DEPTH24_STENCIL8,ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Hi||b===ja?ae=a.DEPTH_COMPONENT24:b===ki?ae=a.DEPTH_COMPONENT32F:b===Js&&(ae=a.DEPTH_COMPONENT16),ae}function R(L,b){return k(L)===!0||L.isFramebufferTexture&&L.minFilter!==wn&&L.minFilter!==Yn?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function H(L){const b=new WeakRef(L);r.get(L).__ref=b,T.add(b),P.register(L,b,b)}function B(L){const b=r.get(L).__ref;b!==void 0&&(T.delete(b),P.unregister(b))}function F(L){J(L.target)}function V(L){z(L.target)}function J(L){L.removeEventListener("dispose",F),B(L),ue(L),L.isVideoTexture&&_.delete(L),L.isHTMLTexture&&S.delete(L)}function z(L){L.removeEventListener("dispose",V),B(L),j(L)}function Q(){for(const L of T){const b=L.deref();b!==void 0&&(b.isRenderTarget===!0?z(b):J(b))}T.clear(),S.clear()}function ue(L){const b=r.get(L);if(b.__webglInit===void 0)return;const ae=L.source,Me=M.get(ae);if(Me){const ge=Me[b.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&$(L),Object.keys(Me).length===0&&M.delete(ae)}r.remove(L)}function $(L){const b=r.get(L);a.deleteTexture(b.__webglTexture);const ae=L.source,Me=M.get(ae);delete Me[b.__cacheKey],u.memory.textures--}function j(L){const b=r.get(L);b.__depthDisposeCallback&&b.__depthDisposeCallback();const ae=L.depthTexture;if(ae&&ae.renderTarget===L&&J(ae),L.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(b.__webglFramebuffer[ge]))for(let Re=0;Re<b.__webglFramebuffer[ge].length;Re++)a.deleteFramebuffer(b.__webglFramebuffer[ge][Re]);else a.deleteFramebuffer(b.__webglFramebuffer[ge]);b.__webglDepthbuffer&&a.deleteRenderbuffer(b.__webglDepthbuffer[ge])}else{if(Array.isArray(b.__webglFramebuffer))for(let ge=0;ge<b.__webglFramebuffer.length;ge++)a.deleteFramebuffer(b.__webglFramebuffer[ge]);else a.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&a.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&a.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ge=0;ge<b.__webglColorRenderbuffer.length;ge++)b.__webglColorRenderbuffer[ge]&&a.deleteRenderbuffer(b.__webglColorRenderbuffer[ge]);b.__webglDepthRenderbuffer&&a.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const Me=L.textures;for(let ge=0,Re=Me.length;ge<Re;ge++){const De=r.get(Me[ge]);De.__webglTexture&&(a.deleteTexture(De.__webglTexture),u.memory.textures--),r.remove(Me[ge])}r.remove(L)}let K=0;function Z(){K=0}function I(){return K}function ne(L){K=L}function Ce(){const L=K;return L>=o.maxTextures&&ht("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+o.maxTextures),K+=1,L}function re(L){const b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.mipmapsAutoUpdate),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function ve(L,b){const ae=r.get(L);if(L.isVideoTexture&&tn(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&ae.__version!==L.version){const Me=L.image;if(Me===null)ht("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)ht("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(ae,L,b);return}}else L.isExternalTexture&&(ae.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(a.TEXTURE_2D,ae.__webglTexture,a.TEXTURE0+b)}function Se(L,b){const ae=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&ae.__version!==L.version){ot(ae,L,b);return}else L.isExternalTexture&&(ae.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(a.TEXTURE_2D_ARRAY,ae.__webglTexture,a.TEXTURE0+b)}function Fe(L,b){const ae=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&ae.__version!==L.version){ot(ae,L,b);return}t.bindTexture(a.TEXTURE_3D,ae.__webglTexture,a.TEXTURE0+b)}function _e(L,b){const ae=r.get(L);if(L.version>0&&ae.__version!==L.version){gt(ae,L,b);return}t.bindTexture(a.TEXTURE_CUBE_MAP,ae.__webglTexture,a.TEXTURE0+b)}const ze={[Ah]:a.REPEAT,[rr]:a.CLAMP_TO_EDGE,[Ch]:a.MIRRORED_REPEAT},Et={[wn]:a.NEAREST,[W_]:a.NEAREST_MIPMAP_NEAREST,[ml]:a.NEAREST_MIPMAP_LINEAR,[Yn]:a.LINEAR,[Gu]:a.LINEAR_MIPMAP_NEAREST,[Dr]:a.LINEAR_MIPMAP_LINEAR},tt={[K_]:a.NEVER,[Gg]:a.ALWAYS,[$_]:a.LESS,[zg]:a.LEQUAL,[Z_]:a.EQUAL,[Hg]:a.GEQUAL,[Q_]:a.GREATER,[J_]:a.NOTEQUAL};function Mt(L,b){if(b.type===ki&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Yn||b.magFilter===Gu||b.magFilter===ml||b.magFilter===Dr||b.minFilter===Yn||b.minFilter===Gu||b.minFilter===ml||b.minFilter===Dr)&&ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(L,a.TEXTURE_WRAP_S,ze[b.wrapS]),a.texParameteri(L,a.TEXTURE_WRAP_T,ze[b.wrapT]),(L===a.TEXTURE_3D||L===a.TEXTURE_2D_ARRAY)&&a.texParameteri(L,a.TEXTURE_WRAP_R,ze[b.wrapR]),a.texParameteri(L,a.TEXTURE_MAG_FILTER,Et[b.magFilter]),a.texParameteri(L,a.TEXTURE_MIN_FILTER,Et[b.minFilter]),b.compareFunction&&(a.texParameteri(L,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(L,a.TEXTURE_COMPARE_FUNC,tt[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===wn||b.minFilter!==ml&&b.minFilter!==Dr||b.type===ki&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||r.get(b).__currentAnisotropy){const ae=e.get("EXT_texture_filter_anisotropic");a.texParameterf(L,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,o.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy}}}function Ct(L,b){let ae=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",F),H(b));const Me=b.source;let ge=M.get(Me);ge===void 0&&(ge={},M.set(Me,ge));const Re=re(b);if(Re!==L.__cacheKey){ge[Re]===void 0&&(ge[Re]={texture:a.createTexture(),usedTimes:0},u.memory.textures++,ae=!0),ge[Re].usedTimes++;const De=ge[L.__cacheKey];De!==void 0&&(ge[L.__cacheKey].usedTimes--,De.usedTimes===0&&$(b)),L.__cacheKey=Re,L.__webglTexture=ge[Re].texture}return ae}function te(L,b,ae){return Math.floor(Math.floor(L/ae)/b)}function Je(L,b,ae,Me){const Re=L.updateRanges;if(Re.length===0)t.texSubImage2D(a.TEXTURE_2D,0,0,0,b.width,b.height,ae,Me,b.data);else{Re.sort((G,me)=>G.start-me.start);let De=0;for(let G=1;G<Re.length;G++){const me=Re[De],de=Re[G],Pe=me.start+me.count,we=te(de.start,b.width,4),Ne=te(me.start,b.width,4);de.start<=Pe+1&&we===Ne&&te(de.start+de.count-1,b.width,4)===we?me.count=Math.max(me.count,de.start+de.count-me.start):(++De,Re[De]=de)}Re.length=De+1;const fe=t.getParameter(a.UNPACK_ROW_LENGTH),pe=t.getParameter(a.UNPACK_SKIP_PIXELS),be=t.getParameter(a.UNPACK_SKIP_ROWS);t.pixelStorei(a.UNPACK_ROW_LENGTH,b.width);for(let G=0,me=Re.length;G<me;G++){const de=Re[G],Pe=Math.floor(de.start/4),we=Math.ceil(de.count/4),Ne=Pe%b.width,$e=Math.floor(Pe/b.width),ft=we,Ee=1;t.pixelStorei(a.UNPACK_SKIP_PIXELS,Ne),t.pixelStorei(a.UNPACK_SKIP_ROWS,$e),t.texSubImage2D(a.TEXTURE_2D,0,Ne,$e,ft,Ee,ae,Me,b.data)}L.clearUpdateRanges(),t.pixelStorei(a.UNPACK_ROW_LENGTH,fe),t.pixelStorei(a.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(a.UNPACK_SKIP_ROWS,be)}}function ot(L,b,ae){let Me=a.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Me=a.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Me=a.TEXTURE_3D);const ge=Ct(L,b),Re=b.source;t.bindTexture(Me,L.__webglTexture,a.TEXTURE0+ae);const De=r.get(Re);if(Re.version!==De.__version||ge===!0){if(t.activeTexture(a.TEXTURE0+ae),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const Ee=bt.getPrimaries(bt.workingColorSpace),je=b.colorSpace===Pr?null:bt.getPrimaries(b.colorSpace),ct=b.colorSpace===Pr||Ee===je?a.NONE:a.BROWSER_DEFAULT_WEBGL;t.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct)}t.pixelStorei(a.UNPACK_ALIGNMENT,b.unpackAlignment);let pe=N(b.image,!1,o.maxTextureSize);pe=et(b,pe);const be=c.convert(b.format,b.colorSpace),G=c.convert(b.type);let me=D(b.internalFormat,be,G,b.normalized,b.colorSpace,b.isVideoTexture);Mt(Me,b);let de;const Pe=b.mipmaps,we=b.isVideoTexture!==!0,Ne=De.__version===void 0||ge===!0,$e=Re.dataReady,ft=R(b,pe);if(b.isDepthTexture)me=E(b.format===Lr,b.type),Ne&&(we?t.texStorage2D(a.TEXTURE_2D,1,me,pe.width,pe.height):t.texImage2D(a.TEXTURE_2D,0,me,pe.width,pe.height,0,be,G,null));else if(b.isDataTexture)if(Pe.length>0){we&&Ne&&t.texStorage2D(a.TEXTURE_2D,ft,me,Pe[0].width,Pe[0].height);for(let Ee=0,je=Pe.length;Ee<je;Ee++)de=Pe[Ee],we?$e&&t.texSubImage2D(a.TEXTURE_2D,Ee,0,0,de.width,de.height,be,G,de.data):t.texImage2D(a.TEXTURE_2D,Ee,me,de.width,de.height,0,be,G,de.data);b.generateMipmaps=!1}else we?(Ne&&t.texStorage2D(a.TEXTURE_2D,ft,me,pe.width,pe.height),$e&&Je(b,pe,be,G)):t.texImage2D(a.TEXTURE_2D,0,me,pe.width,pe.height,0,be,G,pe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){we&&Ne&&t.texStorage3D(a.TEXTURE_2D_ARRAY,ft,me,Pe[0].width,Pe[0].height,pe.depth);for(let Ee=0,je=Pe.length;Ee<je;Ee++)if(de=Pe[Ee],b.format!==Bi)if(be!==null)if(we){if($e)if(b.layerUpdates.size>0){const ct=Gm(de.width,de.height,b.format,b.type);for(const ke of b.layerUpdates){const wt=de.data.subarray(ke*ct/de.data.BYTES_PER_ELEMENT,(ke+1)*ct/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,Ee,0,0,ke,de.width,de.height,1,be,wt)}}else t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,Ee,0,0,0,de.width,de.height,pe.depth,be,de.data)}else t.compressedTexImage3D(a.TEXTURE_2D_ARRAY,Ee,me,de.width,de.height,pe.depth,0,de.data,0,0);else ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?$e&&t.texSubImage3D(a.TEXTURE_2D_ARRAY,Ee,0,0,0,de.width,de.height,pe.depth,be,G,de.data):t.texImage3D(a.TEXTURE_2D_ARRAY,Ee,me,de.width,de.height,pe.depth,0,be,G,de.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{we&&Ne&&t.texStorage2D(a.TEXTURE_2D,ft,me,Pe[0].width,Pe[0].height);for(let Ee=0,je=Pe.length;Ee<je;Ee++)de=Pe[Ee],b.format!==Bi?be!==null?we?$e&&t.compressedTexSubImage2D(a.TEXTURE_2D,Ee,0,0,de.width,de.height,be,de.data):t.compressedTexImage2D(a.TEXTURE_2D,Ee,me,de.width,de.height,0,de.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?$e&&t.texSubImage2D(a.TEXTURE_2D,Ee,0,0,de.width,de.height,be,G,de.data):t.texImage2D(a.TEXTURE_2D,Ee,me,de.width,de.height,0,be,G,de.data)}else if(b.isDataArrayTexture)if(we){if(Ne&&t.texStorage3D(a.TEXTURE_2D_ARRAY,ft,me,pe.width,pe.height,pe.depth),$e)if(b.layerUpdates.size>0){const Ee=Gm(pe.width,pe.height,b.format,b.type);for(const je of b.layerUpdates){const ct=pe.data.subarray(je*Ee/pe.data.BYTES_PER_ELEMENT,(je+1)*Ee/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,je,pe.width,pe.height,1,be,G,ct)}b.clearLayerUpdates()}else t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,be,G,pe.data)}else t.texImage3D(a.TEXTURE_2D_ARRAY,0,me,pe.width,pe.height,pe.depth,0,be,G,pe.data);else if(b.isData3DTexture)we?(Ne&&t.texStorage3D(a.TEXTURE_3D,ft,me,pe.width,pe.height,pe.depth),$e&&t.texSubImage3D(a.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,be,G,pe.data)):t.texImage3D(a.TEXTURE_3D,0,me,pe.width,pe.height,pe.depth,0,be,G,pe.data);else if(b.isFramebufferTexture){if(Ne)if(we)t.texStorage2D(a.TEXTURE_2D,ft,me,pe.width,pe.height);else{let Ee=pe.width,je=pe.height;for(let ct=0;ct<ft;ct++)t.texImage2D(a.TEXTURE_2D,ct,me,Ee,je,0,be,G,null),Ee>>=1,je>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in a){const Ee=a.canvas;if(Ee.hasAttribute("layoutsubtree")||Ee.setAttribute("layoutsubtree","true"),pe.parentNode!==Ee){Ee.appendChild(pe),S.add(b),Ee.onpaint=je=>{const ct=je.changedElements;for(const ke of S)ct.includes(ke.image)&&(ke.needsUpdate=!0)},Ee.requestPaint();return}if(a.texElementImage2D.length===3)a.texElementImage2D(a.TEXTURE_2D,a.RGBA8,pe);else{const ct=a.RGBA,ke=a.RGBA,wt=a.UNSIGNED_BYTE;a.texElementImage2D(a.TEXTURE_2D,0,ct,ke,wt,pe)}a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE)}}else if(Pe.length>0){if(we&&Ne){const Ee=rt(Pe[0]);t.texStorage2D(a.TEXTURE_2D,ft,me,Ee.width,Ee.height)}for(let Ee=0,je=Pe.length;Ee<je;Ee++)de=Pe[Ee],we?$e&&t.texSubImage2D(a.TEXTURE_2D,Ee,0,0,be,G,de):t.texImage2D(a.TEXTURE_2D,Ee,me,be,G,de);b.generateMipmaps=!1}else if(we){if(Ne){const Ee=rt(pe);t.texStorage2D(a.TEXTURE_2D,ft,me,Ee.width,Ee.height)}$e&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,be,G,pe)}else t.texImage2D(a.TEXTURE_2D,0,me,be,G,pe);k(b)&&b.mipmapsAutoUpdate===!0&&C(Me),De.__version=Re.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function gt(L,b,ae){if(b.image.length!==6)return;const Me=Ct(L,b),ge=b.source;t.bindTexture(a.TEXTURE_CUBE_MAP,L.__webglTexture,a.TEXTURE0+ae);const Re=r.get(ge);if(ge.version!==Re.__version||Me===!0){t.activeTexture(a.TEXTURE0+ae);const De=bt.getPrimaries(bt.workingColorSpace),fe=b.colorSpace===Pr?null:bt.getPrimaries(b.colorSpace),pe=b.colorSpace===Pr||De===fe?a.NONE:a.BROWSER_DEFAULT_WEBGL;t.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(a.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const be=b.isCompressedTexture||b.image[0].isCompressedTexture,G=b.image[0]&&b.image[0].isDataTexture,me=[];for(let ke=0;ke<6;ke++)!be&&!G?me[ke]=N(b.image[ke],!0,o.maxCubemapSize):me[ke]=G?b.image[ke].image:b.image[ke],me[ke]=et(b,me[ke]);const de=me[0],Pe=c.convert(b.format,b.colorSpace),we=c.convert(b.type);let Ne=D(b.internalFormat,Pe,we,b.normalized,b.colorSpace);const $e=b.isVideoTexture!==!0,ft=Re.__version===void 0||Me===!0,Ee=ge.dataReady;let je=R(b,de);Mt(a.TEXTURE_CUBE_MAP,b);let ct;if(b.isDepthTexture){if(Ne=E(b.format===Lr,b.type),ft)if($e)t.texStorage2D(a.TEXTURE_CUBE_MAP,1,Ne,de.width,de.height);else for(let ke=0;ke<6;ke++)t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ne,de.width,de.height,0,Pe,we,null)}else if(be){$e&&ft&&t.texStorage2D(a.TEXTURE_CUBE_MAP,je,Ne,de.width,de.height);for(let ke=0;ke<6;ke++){ct=me[ke].mipmaps;for(let wt=0;wt<ct.length;wt++){const Qt=ct[wt];b.format!==Bi?Pe!==null?$e?Ee&&t.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt,0,0,Qt.width,Qt.height,Pe,Qt.data):t.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt,Ne,Qt.width,Qt.height,0,Qt.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?Ee&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt,0,0,Qt.width,Qt.height,Pe,we,Qt.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt,Ne,Qt.width,Qt.height,0,Pe,we,Qt.data)}}}else{if(ct=b.mipmaps,$e&&ft){ct.length>0&&je++;const ke=rt(me[0]);t.texStorage2D(a.TEXTURE_CUBE_MAP,je,Ne,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(G){$e?Ee&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,me[ke].width,me[ke].height,Pe,we,me[ke].data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ne,me[ke].width,me[ke].height,0,Pe,we,me[ke].data);for(let wt=0;wt<ct.length;wt++){const $n=ct[wt].image[ke].image;$e?Ee&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt+1,0,0,$n.width,$n.height,Pe,we,$n.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt+1,Ne,$n.width,$n.height,0,Pe,we,$n.data)}}else{$e?Ee&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,Pe,we,me[ke]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ne,Pe,we,me[ke]);for(let wt=0;wt<ct.length;wt++){const Qt=ct[wt];$e?Ee&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt+1,0,0,Pe,we,Qt.image[ke]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt+1,Ne,Pe,we,Qt.image[ke])}}}k(b)&&b.mipmapsAutoUpdate===!0&&C(a.TEXTURE_CUBE_MAP),Re.__version=ge.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function vt(L,b,ae,Me,ge,Re){const De=c.convert(ae.format,ae.colorSpace),fe=c.convert(ae.type),pe=D(ae.internalFormat,De,fe,ae.normalized,ae.colorSpace),be=r.get(b),G=r.get(ae);if(G.__renderTarget=b,!be.__hasExternalTextures){const me=Math.max(1,b.width>>Re),de=Math.max(1,b.height>>Re);ge===a.TEXTURE_3D||ge===a.TEXTURE_2D_ARRAY?t.texImage3D(ge,Re,pe,me,de,b.depth,0,De,fe,null):t.texImage2D(ge,Re,pe,me,de,0,De,fe,null)}t.bindFramebuffer(a.FRAMEBUFFER,L),Ie(b)?d.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,Me,ge,G.__webglTexture,0,Ot(b)):(ge===a.TEXTURE_2D||ge>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,Me,ge,G.__webglTexture,Re),t.bindFramebuffer(a.FRAMEBUFFER,null)}function Zt(L,b,ae){if(a.bindRenderbuffer(a.RENDERBUFFER,L),b.depthBuffer){const Me=b.depthTexture,ge=Me&&Me.isDepthTexture?Me.type:null,Re=E(b.stencilBuffer,ge),De=b.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;Ie(b)?d.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Ot(b),Re,b.width,b.height):ae?a.renderbufferStorageMultisample(a.RENDERBUFFER,Ot(b),Re,b.width,b.height):a.renderbufferStorage(a.RENDERBUFFER,Re,b.width,b.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,De,a.RENDERBUFFER,L)}else{const Me=b.textures;for(let ge=0;ge<Me.length;ge++){const Re=Me[ge],De=c.convert(Re.format,Re.colorSpace),fe=c.convert(Re.type),pe=D(Re.internalFormat,De,fe,Re.normalized,Re.colorSpace);Ie(b)?d.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Ot(b),pe,b.width,b.height):ae?a.renderbufferStorageMultisample(a.RENDERBUFFER,Ot(b),pe,b.width,b.height):a.renderbufferStorage(a.RENDERBUFFER,pe,b.width,b.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function Ht(L,b,ae){const Me=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(a.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ge=r.get(b.depthTexture);ge.__renderTarget=b;const Re=Me?b.depthTexture.image[0]:b.depthTexture.image;(!ge.__webglTexture||Re.width!==b.width||Re.height!==b.height)&&(Re.width=b.width,Re.height=b.height,b.depthTexture.needsUpdate=!0),Me?_e(b.depthTexture,0):ve(b.depthTexture,0);const De=ge.__webglTexture,fe=Ot(b),pe=Me?a.TEXTURE_CUBE_MAP_POSITIVE_X+ae:a.TEXTURE_2D,be=b.depthTexture.format===Lr?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ur)Ie(b)?d.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,be,pe,De,0,fe):a.framebufferTexture2D(a.FRAMEBUFFER,be,pe,De,0);else if(b.depthTexture.format===Lr)Ie(b)?d.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,be,pe,De,0,fe):a.framebufferTexture2D(a.FRAMEBUFFER,be,pe,De,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Gt(L){const b=r.get(L),ae=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){const Me=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Me){const ge=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Me.removeEventListener("dispose",ge)};Me.addEventListener("dispose",ge),b.__depthDisposeCallback=ge}b.__boundDepthTexture=Me}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(ae)for(let Me=0;Me<6;Me++)Ht(b.__webglFramebuffer[Me],L,Me);else L.texture.mipmaps.length>0?Ht(b.__webglFramebuffer[0],L,0):Ht(b.__webglFramebuffer,L,0);else if(ae){b.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(a.FRAMEBUFFER,b.__webglFramebuffer[Me]),b.__webglDepthbuffer[Me]===void 0)b.__webglDepthbuffer[Me]=a.createRenderbuffer(),Zt(b.__webglDepthbuffer[Me],L,!1);else{const ge=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Re=b.__webglDepthbuffer[Me];a.bindRenderbuffer(a.RENDERBUFFER,Re),a.framebufferRenderbuffer(a.FRAMEBUFFER,ge,a.RENDERBUFFER,Re)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(a.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(a.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=a.createRenderbuffer(),Zt(b.__webglDepthbuffer,L,!1);else{const ge=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Re=b.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,Re),a.framebufferRenderbuffer(a.FRAMEBUFFER,ge,a.RENDERBUFFER,Re)}t.bindFramebuffer(a.FRAMEBUFFER,null)}function Xt(L,b,ae){const Me=r.get(L);b!==void 0&&vt(Me.__webglFramebuffer,L,L.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),ae!==void 0&&Gt(L)}function cn(L){const b=L.texture,ae=r.get(L),Me=r.get(b);L.addEventListener("dispose",V),H(L);const ge=L.textures,Re=L.isWebGLCubeRenderTarget===!0,De=ge.length>1;if(De||(Me.__webglTexture===void 0&&(Me.__webglTexture=a.createTexture()),Me.__version=b.version,u.memory.textures++),Re){ae.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(b.mipmaps.length>0){ae.__webglFramebuffer[fe]=[];for(let pe=0;pe<b.mipmaps.length;pe++)ae.__webglFramebuffer[fe][pe]=a.createFramebuffer()}else ae.__webglFramebuffer[fe]=a.createFramebuffer()}else{if(b.mipmaps.length>0){ae.__webglFramebuffer=[];for(let fe=0;fe<b.mipmaps.length;fe++)ae.__webglFramebuffer[fe]=a.createFramebuffer()}else ae.__webglFramebuffer=a.createFramebuffer();if(De)for(let fe=0,pe=ge.length;fe<pe;fe++){const be=r.get(ge[fe]);be.__webglTexture===void 0&&(be.__webglTexture=a.createTexture(),u.memory.textures++)}if(L.samples>0&&Ie(L)===!1){ae.__webglMultisampledFramebuffer=a.createFramebuffer(),ae.__webglColorRenderbuffer=[],t.bindFramebuffer(a.FRAMEBUFFER,ae.__webglMultisampledFramebuffer);for(let fe=0;fe<ge.length;fe++){const pe=ge[fe];ae.__webglColorRenderbuffer[fe]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,ae.__webglColorRenderbuffer[fe]);const be=c.convert(pe.format,pe.colorSpace),G=c.convert(pe.type),me=D(pe.internalFormat,be,G,pe.normalized,pe.colorSpace,L.isXRRenderTarget===!0),de=Ot(L);a.renderbufferStorageMultisample(a.RENDERBUFFER,de,me,L.width,L.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+fe,a.RENDERBUFFER,ae.__webglColorRenderbuffer[fe])}a.bindRenderbuffer(a.RENDERBUFFER,null),L.depthBuffer&&(ae.__webglDepthRenderbuffer=a.createRenderbuffer(),Zt(ae.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(a.FRAMEBUFFER,null)}}if(Re){t.bindTexture(a.TEXTURE_CUBE_MAP,Me.__webglTexture),Mt(a.TEXTURE_CUBE_MAP,b);for(let fe=0;fe<6;fe++)if(b.mipmaps.length>0)for(let pe=0;pe<b.mipmaps.length;pe++)vt(ae.__webglFramebuffer[fe][pe],L,b,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+fe,pe);else vt(ae.__webglFramebuffer[fe],L,b,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);k(b)?C(a.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&a.texParameteri(a.TEXTURE_CUBE_MAP,a.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(De){for(let fe=0,pe=ge.length;fe<pe;fe++){const be=ge[fe],G=r.get(be);let me=a.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(me=L.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(me,G.__webglTexture),Mt(me,be),vt(ae.__webglFramebuffer,L,be,a.COLOR_ATTACHMENT0+fe,me,0),k(be)&&C(me)}t.unbindTexture()}else{let fe=a.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(fe=L.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(fe,Me.__webglTexture),Mt(fe,b),b.mipmaps.length>0)for(let pe=0;pe<b.mipmaps.length;pe++)vt(ae.__webglFramebuffer[pe],L,b,a.COLOR_ATTACHMENT0,fe,pe);else vt(ae.__webglFramebuffer,L,b,a.COLOR_ATTACHMENT0,fe,0);k(b)?C(fe):b.mipmaps.length>0&&a.texParameteri(fe,a.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Gt(L)}function q(L){const b=L.textures;for(let ae=0,Me=b.length;ae<Me;ae++){const ge=b[ae];if(k(ge)&&ge.mipmapsAutoUpdate===!0){const Re=U(L),De=r.get(ge).__webglTexture;t.bindTexture(Re,De),C(Re),t.unbindTexture()}}}const In=[];function kt(L){if(L.samples>0){if(Ie(L)===!1){const b=L.textures,ae=L.width,Me=L.height;let ge=a.COLOR_BUFFER_BIT;const Re=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,De=r.get(L),fe=b.length>1;if(fe)for(let be=0;be<b.length;be++)t.bindFramebuffer(a.FRAMEBUFFER,De.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+be,a.RENDERBUFFER,null),t.bindFramebuffer(a.FRAMEBUFFER,De.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+be,a.TEXTURE_2D,null,0);t.bindFramebuffer(a.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(a.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(a.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let be=0;be<b.length;be++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ge|=a.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ge|=a.STENCIL_BUFFER_BIT)),fe){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,De.__webglColorRenderbuffer[be]);const G=r.get(b[be]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,G,0)}a.blitFramebuffer(0,0,ae,Me,0,0,ae,Me,ge,a.NEAREST),g===!0&&(In.length=0,In.push(a.COLOR_ATTACHMENT0+be),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&In.push(Re),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,In))}if(t.bindFramebuffer(a.READ_FRAMEBUFFER,null),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),fe)for(let be=0;be<b.length;be++){t.bindFramebuffer(a.FRAMEBUFFER,De.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+be,a.RENDERBUFFER,De.__webglColorRenderbuffer[be]);const G=r.get(b[be]).__webglTexture;t.bindFramebuffer(a.FRAMEBUFFER,De.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+be,a.TEXTURE_2D,G,0)}t.bindFramebuffer(a.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&g){const b=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[b])}}}function Ot(L){return Math.min(o.maxSamples,L.samples)}function Ie(L){const b=r.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function tn(L){const b=u.render.frame;_.get(L)!==b&&(_.set(L,b),L.update())}function et(L,b){const ae=L.colorSpace,Me=L.format,ge=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||ae!==Ql&&ae!==Pr&&(bt.getTransfer(ae)===Ft?(Me!==Bi||ge!==ri)&&ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",ae)),b}function rt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(m.width=L.naturalWidth||L.width,m.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(m.width=L.displayWidth,m.height=L.displayHeight):(m.width=L.width,m.height=L.height),m}this.allocateTextureUnit=Ce,this.resetTextureUnits=Z,this.getTextureUnits=I,this.setTextureUnits=ne,this.setTexture2D=ve,this.setTexture2DArray=Se,this.setTexture3D=Fe,this.setTextureCube=_e,this.rebindTextures=Xt,this.setupRenderTarget=cn,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Ie,this.dispose=Q}function C1(a,e){function t(r,o=Pr){let c;const u=bt.getTransfer(o);if(r===ri)return a.UNSIGNED_BYTE;if(r===md)return a.UNSIGNED_SHORT_4_4_4_4;if(r===gd)return a.UNSIGNED_SHORT_5_5_5_1;if(r===Ug)return a.UNSIGNED_INT_5_9_9_9_REV;if(r===Fg)return a.UNSIGNED_INT_10F_11F_11F_REV;if(r===Lg)return a.BYTE;if(r===Ig)return a.SHORT;if(r===Js)return a.UNSIGNED_SHORT;if(r===pd)return a.INT;if(r===Hi)return a.UNSIGNED_INT;if(r===ki)return a.FLOAT;if(r===Gi)return a.HALF_FLOAT;if(r===Og)return a.ALPHA;if(r===kg)return a.RGB;if(r===Bi)return a.RGBA;if(r===Ur)return a.DEPTH_COMPONENT;if(r===Lr)return a.DEPTH_STENCIL;if(r===Bg)return a.RED;if(r===vd)return a.RED_INTEGER;if(r===oa)return a.RG;if(r===_d)return a.RG_INTEGER;if(r===yd)return a.RGBA_INTEGER;if(r===Hl||r===Gl||r===Vl||r===Wl)if(u===Ft)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===Hl)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Gl)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Vl)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Wl)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===Hl)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Gl)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Vl)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Wl)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Rh||r===Nh||r===Ph||r===Dh)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===Rh)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Nh)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ph)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Dh)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Lh||r===Ih||r===Uh||r===Fh||r===Oh||r===$l||r===kh)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===Lh||r===Ih)return u===Ft?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===Uh)return u===Ft?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(r===Fh)return c.COMPRESSED_R11_EAC;if(r===Oh)return c.COMPRESSED_SIGNED_R11_EAC;if(r===$l)return c.COMPRESSED_RG11_EAC;if(r===kh)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Bh||r===zh||r===Hh||r===Gh||r===Vh||r===Wh||r===Xh||r===qh||r===Yh||r===Kh||r===$h||r===Zh||r===Qh||r===Jh)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===Bh)return u===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===zh)return u===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Hh)return u===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Gh)return u===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Vh)return u===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Wh)return u===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Xh)return u===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===qh)return u===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Yh)return u===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Kh)return u===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===$h)return u===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Zh)return u===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Qh)return u===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Jh)return u===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===jh||r===ed||r===td)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===jh)return u===Ft?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ed)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===td)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===nd||r===id||r===Zl||r===rd)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===nd)return c.COMPRESSED_RED_RGTC1_EXT;if(r===id)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Zl)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===rd)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ja?a.UNSIGNED_INT_24_8:a[r]!==void 0?a[r]:null}return{convert:t}}const R1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N1=`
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

}`;class P1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new Qg(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new la({vertexShader:R1,fragmentShader:N1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new or(new nc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class D1 extends kr{constructor(e,t){super();const r=this;let o=null,c=1,u=null,d="local-floor",g=1,m=null,_=null,S=null,v=null,M=null,T=null;const P=typeof XRWebGLBinding<"u",x=new P1,y={},N=t.getContextAttributes();let k=null,C=null;const U=[],D=[],E=new lt;let R=null,H=null;const B=new Ei;B.viewport=new en;const F=new Ei;F.viewport=new en;const V=[B,F],J=new Gy;let z=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let ve=U[re];return ve===void 0&&(ve=new Zu,U[re]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(re){let ve=U[re];return ve===void 0&&(ve=new Zu,U[re]=ve),ve.getGripSpace()},this.getHand=function(re){let ve=U[re];return ve===void 0&&(ve=new Zu,U[re]=ve),ve.getHandSpace()};function ue(re){const ve=D.indexOf(re.inputSource);if(ve===-1)return;const Se=U[ve];Se!==void 0&&(Se.update(re.inputSource,re.frame,m||u),Se.dispatchEvent({type:re.type,data:re.inputSource}))}function $(){o.removeEventListener("select",ue),o.removeEventListener("selectstart",ue),o.removeEventListener("selectend",ue),o.removeEventListener("squeeze",ue),o.removeEventListener("squeezestart",ue),o.removeEventListener("squeezeend",ue),o.removeEventListener("end",$),o.removeEventListener("inputsourceschange",j);for(let re=0;re<U.length;re++){const ve=D[re];ve!==null&&(D[re]=null,U[re].disconnect(ve))}z=null,Q=null,x.reset();for(const re in y)delete y[re];if(e.setRenderTarget(k),M=null,v=null,S=null,o=null,C=null,Ce.stop(),r.isPresenting=!1,e.setPixelRatio(R),e.setSize(E.width,E.height,!1),H!==null){const re=H.camera;re.fov=H.fov,re.zoom=H.zoom,re.updateProjectionMatrix(),H=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){c=re,r.isPresenting===!0&&ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){d=re,r.isPresenting===!0&&ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||u},this.setReferenceSpace=function(re){m=re},this.getBaseLayer=function(){return v!==null?v:M},this.getBinding=function(){return S===null&&P&&(S=new XRWebGLBinding(o,t)),S},this.getFrame=function(){return T},this.getSession=function(){return o},this.setSession=async function(re){if(o=re,o!==null){if(k=e.getRenderTarget(),o.addEventListener("select",ue),o.addEventListener("selectstart",ue),o.addEventListener("selectend",ue),o.addEventListener("squeeze",ue),o.addEventListener("squeezestart",ue),o.addEventListener("squeezeend",ue),o.addEventListener("end",$),o.addEventListener("inputsourceschange",j),N.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(E),P&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Fe=null,_e=null;N.depth&&(_e=N.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=N.stencil?Lr:Ur,Fe=N.stencil?ja:Hi);const ze={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:c};S=this.getBinding(),v=S.createProjectionLayer(ze),o.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),C=new zi(v.textureWidth,v.textureHeight,{format:Bi,type:ri,depthTexture:new es(v.textureWidth,v.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:N.stencil,colorSpace:e.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const Se={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:c};M=new XRWebGLLayer(o,t,Se),o.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),C=new zi(M.framebufferWidth,M.framebufferHeight,{format:Bi,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(g),m=null,u=await o.requestReferenceSpace(d),Ce.setContext(o),Ce.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j(re){for(let ve=0;ve<re.removed.length;ve++){const Se=re.removed[ve],Fe=D.indexOf(Se);Fe>=0&&(D[Fe]=null,U[Fe].disconnect(Se))}for(let ve=0;ve<re.added.length;ve++){const Se=re.added[ve];let Fe=D.indexOf(Se);if(Fe===-1){for(let ze=0;ze<U.length;ze++)if(ze>=D.length){D.push(Se),Fe=ze;break}else if(D[ze]===null){D[ze]=Se,Fe=ze;break}if(Fe===-1)break}const _e=U[Fe];_e&&_e.connect(Se)}}function K(re,ve){ve===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(ve.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(o===null)return;let ve=re.near,Se=re.far;x.texture!==null&&(x.depthNear>0&&(ve=x.depthNear),x.depthFar>0&&(Se=x.depthFar)),J.near=F.near=B.near=ve,J.far=F.far=B.far=Se,(z!==J.near||Q!==J.far)&&(o.updateRenderState({depthNear:J.near,depthFar:J.far}),z=J.near,Q=J.far),J.layers.mask=re.layers.mask|6,B.layers.mask=J.layers.mask&-5,F.layers.mask=J.layers.mask&-3;const Fe=re.parent,_e=J.cameras;K(J,Fe);for(let ze=0;ze<_e.length;ze++)K(_e[ze],Fe);J.projectionMatrix.copy(B.projectionMatrix),J.projectionMatrixInverse.copy(B.projectionMatrixInverse),H===null&&re.isPerspectiveCamera&&(H={camera:re,fov:re.fov,zoom:re.zoom}),Z(re,J,Fe)};function Z(re,ve,Se){Se===null?re.matrix.copy(ve.matrixWorld):(re.matrix.copy(Se.matrixWorld),re.matrix.invert(),re.matrix.multiply(ve.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(ve.projectionMatrix),re.projectionMatrixInverse.copy(ve.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=sd*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(v===null&&M===null))return g},this.setFoveation=function(re){g=re,v!==null&&(v.fixedFoveation=re),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=re)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(J)},this.getCameraTexture=function(re){return y[re]};let I=null;function ne(re,ve){if(_=ve.getViewerPose(m||u),T=ve,_!==null){const Se=_.views;M!==null&&(e.setRenderTargetFramebuffer(C,M.framebuffer),e.setRenderTarget(C));let Fe=!1;Se.length!==J.cameras.length&&(J.cameras.length=0,Fe=!0);for(let tt=0;tt<Se.length;tt++){const Mt=Se[tt];let Ct=null;if(M!==null)Ct=M.getViewport(Mt);else{const Je=S.getViewSubImage(v,Mt);Ct=Je.viewport,tt===0&&(e.setRenderTargetTextures(C,Je.colorTexture,Je.depthStencilTexture),e.setRenderTarget(C))}let te=V[tt];te===void 0&&(te=new Ei,te.layers.enable(tt),te.viewport=new en,V[tt]=te),te.matrix.fromArray(Mt.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Mt.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),tt===0&&(J.matrix.copy(te.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),Fe===!0&&J.cameras.push(te)}const _e=o.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&P){S=r.getBinding();const tt=S.getDepthInformation(Se[0]);tt&&tt.isValid&&tt.texture&&x.init(tt,o.renderState)}if(_e&&_e.includes("camera-access")&&P){e.state.unbindTexture(),S=r.getBinding();for(let tt=0;tt<Se.length;tt++){const Mt=Se[tt].camera;if(Mt){let Ct=y[Mt];Ct||(Ct=new Qg,y[Mt]=Ct);const te=S.getCameraImage(Mt);Ct.sourceTexture=te}}}}for(let Se=0;Se<U.length;Se++){const Fe=D[Se],_e=U[Se];Fe!==null&&_e!==void 0&&_e.update(Fe,ve,m||u)}I&&I(re,ve),ve.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ve}),T=null}const Ce=new n0;Ce.setAnimationLoop(ne),this.setAnimationLoop=function(re){I=re},this.dispose=function(){}}}const L1=new $t,d0=new dt;d0.set(-1,0,0,0,1,0,0,0,1);function I1(a,e){function t(x,y){x.matrixAutoUpdate===!0&&x.updateMatrix(),y.value.copy(x.matrix)}function r(x,y){y.color.getRGB(x.fogColor.value,Jg(a)),y.isFog?(x.fogNear.value=y.near,x.fogFar.value=y.far):y.isFogExp2&&(x.fogDensity.value=y.density)}function o(x,y,N,k,C){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?c(x,y):y.isMeshLambertMaterial?(c(x,y),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(c(x,y),S(x,y)):y.isMeshPhongMaterial?(c(x,y),_(x,y),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(c(x,y),v(x,y),y.isMeshPhysicalMaterial&&M(x,y,C)):y.isMeshMatcapMaterial?(c(x,y),T(x,y)):y.isMeshDepthMaterial?c(x,y):y.isMeshDistanceMaterial?(c(x,y),P(x,y)):y.isMeshNormalMaterial?c(x,y):y.isLineBasicMaterial?(u(x,y),y.isLineDashedMaterial&&d(x,y)):y.isPointsMaterial?g(x,y,N,k):y.isSpriteMaterial?m(x,y):y.isShadowMaterial?(x.color.value.copy(y.color),x.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function c(x,y){x.opacity.value=y.opacity,y.color&&x.diffuse.value.copy(y.color),y.emissive&&x.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.bumpMap&&(x.bumpMap.value=y.bumpMap,t(y.bumpMap,x.bumpMapTransform),x.bumpScale.value=y.bumpScale,y.side===Kn&&(x.bumpScale.value*=-1)),y.normalMap&&(x.normalMap.value=y.normalMap,t(y.normalMap,x.normalMapTransform),x.normalScale.value.copy(y.normalScale),y.side===Kn&&x.normalScale.value.negate()),y.displacementMap&&(x.displacementMap.value=y.displacementMap,t(y.displacementMap,x.displacementMapTransform),x.displacementScale.value=y.displacementScale,x.displacementBias.value=y.displacementBias),y.emissiveMap&&(x.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,x.emissiveMapTransform)),y.specularMap&&(x.specularMap.value=y.specularMap,t(y.specularMap,x.specularMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest);const N=e.get(y),k=N.envMap,C=N.envMapRotation;k&&(x.envMap.value=k,x.envMapRotation.value.setFromMatrix4(L1.makeRotationFromEuler(C)).transpose(),k.isCubeTexture&&k.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(d0),x.reflectivity.value=y.reflectivity,x.ior.value=y.ior,x.refractionRatio.value=y.refractionRatio),y.lightMap&&(x.lightMap.value=y.lightMap,x.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,x.lightMapTransform)),y.aoMap&&(x.aoMap.value=y.aoMap,x.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,x.aoMapTransform))}function u(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform))}function d(x,y){x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale}function g(x,y,N,k){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.size.value=y.size*N,x.scale.value=k*.5,y.map&&(x.map.value=y.map,t(y.map,x.uvTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function m(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.rotation.value=y.rotation,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function _(x,y){x.specular.value.copy(y.specular),x.shininess.value=Math.max(y.shininess,1e-4)}function S(x,y){y.gradientMap&&(x.gradientMap.value=y.gradientMap)}function v(x,y){x.metalness.value=y.metalness,y.metalnessMap&&(x.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,x.metalnessMapTransform)),x.roughness.value=y.roughness,y.roughnessMap&&(x.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,x.roughnessMapTransform)),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)}function M(x,y,N){x.ior.value=y.ior,y.diffuseRoughness>0&&(x.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),y.sheen>0&&(x.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),x.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(x.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,x.sheenColorMapTransform)),y.sheenRoughnessMap&&(x.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,x.sheenRoughnessMapTransform))),y.clearcoat>0&&(x.clearcoat.value=y.clearcoat,x.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(x.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,x.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(x.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Kn&&x.clearcoatNormalScale.value.negate())),y.dispersion>0&&(x.dispersion.value=y.dispersion),y.retroreflectivity>0&&(x.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(x.iridescence.value=y.iridescence,x.iridescenceIOR.value=y.iridescenceIOR,x.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(x.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,x.iridescenceMapTransform)),y.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),y.transmission>0&&(x.transmission.value=y.transmission,x.transmissionSamplerMap.value=N.texture,x.transmissionSamplerSize.value.set(N.width,N.height),y.transmissionMap&&(x.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,x.transmissionMapTransform)),x.thickness.value=y.thickness,y.thicknessMap&&(x.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=y.attenuationDistance,x.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(x.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(x.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=y.specularIntensity,x.specularColor.value.copy(y.specularColor),y.specularColorMap&&(x.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,x.specularColorMapTransform)),y.specularIntensityMap&&(x.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,x.specularIntensityMapTransform))}function T(x,y){y.matcap&&(x.matcap.value=y.matcap)}function P(x,y){const N=e.get(y).light;x.referencePosition.value.setFromMatrixPosition(N.matrixWorld),x.nearDistance.value=N.shadow.camera.near,x.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function U1(a,e,t,r){let o={},c={};function u(N,k){const C=k.program;r.uniformBlockBinding(N,C,o[N.id])}function d(N,k){let C=o[N.id];C===void 0&&(T(N),C=g(N),o[N.id]=C,N.addEventListener("dispose",x));const U=k.program;r.updateUBOMapping(N,U);const D=e.render.frame;c[N.id]!==D&&(m(N),c[N.id]=D)}function g(N){const k=a.createBuffer(),C=N.__size,U=N.usage;return a.bindBuffer(a.UNIFORM_BUFFER,k),a.bufferData(a.UNIFORM_BUFFER,C,U),a.bindBuffer(a.UNIFORM_BUFFER,null),k}function m(N){const k=o[N.id],C=N.uniforms,U=N.__cache;a.bindBuffer(a.UNIFORM_BUFFER,k);for(let D=0,E=C.length;D<E;D++){const R=C[D];if(Array.isArray(R))for(let H=0,B=R.length;H<B;H++)_(R[H],D,H,U);else _(R,D,0,U)}a.bindBuffer(a.UNIFORM_BUFFER,null)}function _(N,k,C,U){if(v(N,k,C,U)===!0){const D=N.__offset,E=N.value;if(Array.isArray(E)){let R=0;for(let H=0;H<E.length;H++){const B=E[H],F=P(B,!0);S(B,N.__data,R),R+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else S(E,N.__data,0);a.bufferSubData(a.UNIFORM_BUFFER,D,N.__data)}}function S(N,k,C){typeof N=="number"||typeof N=="boolean"?k[C]=N:N.isMatrix3?(k[C]=N.elements[0],k[C+1]=N.elements[1],k[C+2]=N.elements[2],k[C+3]=0,k[C+4]=N.elements[3],k[C+5]=N.elements[4],k[C+6]=N.elements[5],k[C+7]=0,k[C+8]=N.elements[6],k[C+9]=N.elements[7],k[C+10]=N.elements[8],k[C+11]=0):ArrayBuffer.isView(N)?k.set(N.subarray(0,k.length-C),C):N.toArray(k,C)}function v(N,k,C,U){const D=N.value,E=k+"_"+C;if(Array.isArray(D)){U[E]===void 0&&(U[E]=[]);const R=U[E];let H=!1;for(let B=0;B<D.length;B++)M(D[B],R,B)===!0&&(H=!0);return H}return M(D,U,E)}function M(N,k,C){if(k[C]===void 0)return typeof N=="number"||typeof N=="boolean"?k[C]=N:ArrayBuffer.isView(N)?k[C]=N.slice():k[C]=N.clone(),!0;{const U=k[C];if(typeof N=="number"||typeof N=="boolean"){if(U!==N)return k[C]=N,!0}else{if(ArrayBuffer.isView(N))return!0;if(U.equals(N)===!1)return U.copy(N),!0}}return!1}function T(N){const k=N.uniforms;let C=0;const U=16;for(let E=0,R=k.length;E<R;E++){const H=Array.isArray(k[E])?k[E]:[k[E]];for(let B=0,F=H.length;B<F;B++){const V=H[B],J=Array.isArray(V.value)?V.value:[V.value],z=Array.isArray(k[E])||Array.isArray(V.value);let Q=C;for(let $=0,j=J.length;$<j;$++){const K=J[$],Z=P(K,z),I=C%U,ne=I%Z.boundary,Ce=I+ne;C+=ne,Ce!==0&&U-Ce<Z.storage&&(C+=U-Ce),$===0&&(Q=C),C+=Z.storage}const ue=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new ue((C-Q)/Float32Array.BYTES_PER_ELEMENT),V.__offset=Q}}const D=C%U;return D>0&&(C+=U-D),N.__size=C,N.__cache={},this}function P(N,k){const C={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(C.boundary=4,C.storage=4):N.isVector2?(C.boundary=8,C.storage=8):N.isVector3||N.isColor?(C.boundary=16,C.storage=12):N.isVector4?(C.boundary=16,C.storage=16):N.isMatrix3?(C.boundary=16,C.storage=48):N.isMatrix4?(C.boundary=16,C.storage=64):N.isTexture?ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(N)?(C.boundary=16,C.storage=N.byteLength):ht("WebGLRenderer: Unsupported uniform value type.",N),k===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function x(N){const k=N.target;k.removeEventListener("dispose",x),a.deleteBuffer(o[k.id]),delete o[k.id],delete c[k.id]}function y(){for(const N in o)a.deleteBuffer(o[N]);o={},c={}}return{bind:u,update:d,dispose:y}}const F1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Fi=null;function O1(){return Fi===null&&(Fi=new Ny(F1,16,16,oa,Gi),Fi.name="DFG_LUT",Fi.minFilter=Yn,Fi.magFilter=Yn,Fi.wrapS=rr,Fi.wrapT=rr,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}class k1{constructor(e={}){const{canvas:t=ty(),context:r=null,depth:o=!0,stencil:c=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:S=!1,reversedDepthBuffer:v=!1,outputBufferType:M=ri}=e;this.isWebGLRenderer=!0;let T;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=r.getContextAttributes().alpha}else T=u;const P=M,x=new Set([yd,_d,vd]),y=new Set([ri,Hi,Js,ja,md,gd]),N=new Uint32Array(4),k=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]};let U=null,D=null;const E=[],R=[];let H=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ar,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const B=this;let F=!1,V=null,J=null,z=null,Q=null;this._outputColorSpace=ni;let ue=0,$=0,j=null,K=-1,Z=null;const I=new en,ne=new en;let Ce=null;const re=new At(0);let ve=0,Se=t.width,Fe=t.height,_e=1,ze=null,Et=null;const tt=new en(0,0,Se,Fe),Mt=new en(0,0,Se,Fe);let Ct=!1;const te=new eo,Je=new wd;let ot=!1,gt=!1;const vt=new $t,Zt=new oe,Ht=new en,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function cn(){return j===null?_e:1}let q=r;function In(A,W){return t.getContext(A,W)}let kt,Ot,Ie,tn,et,rt,L,b,ae,Me,ge,Re,De,fe,pe,be,G,me,de,Pe,we,Ne,$e;try{const A={alpha:!0,depth:o,stencil:c,antialias:d,premultipliedAlpha:g,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:S};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${dd}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",ke,!1),q===null){const W="webgl2";if(q=In(W,A),q===null)throw In(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ft()}catch(A){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),Dt("WebGLRenderer: "+A.message),A}function ft(){kt=new HE(q),kt.init(),we=new C1(q,kt),Ot=new NE(q,kt,e,we),Ie=new b1(q,kt),Ot.reversedDepthBuffer&&v&&Ie.buffers.depth.setReversed(!0),J=q.createFramebuffer(),z=q.createFramebuffer(),Q=q.createFramebuffer(),tn=new WE(q),et=new d1,rt=new A1(q,kt,Ie,et,Ot,we,tn),L=new zE(B),b=new qy(q),Ne=new CE(q,b),ae=new GE(q,b,tn,Ne),Me=new qE(q,ae,b,Ne,tn),me=new XE(q,Ot,rt),pe=new PE(et),ge=new h1(B,L,kt,Ot,Ne,pe),Re=new I1(B,et),De=new p1,fe=new x1(kt),G=new AE(B,L,Ie,Me,T,g),be=new w1(B,Me,Ot),$e=new U1(q,tn,Ot,Ie),de=new RE(q,kt,tn),Pe=new VE(q,kt,tn),tn.programs=ge.programs,B.capabilities=Ot,B.extensions=kt,B.properties=et,B.renderLists=De,B.shadowMap=be,B.state=Ie,B.info=tn}P!==ri&&(H=new KE(P,t.width,t.height,d,o,c));const Ee=new D1(B,q);this.xr=Ee,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const A=kt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=kt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(A){A!==void 0&&(_e=A,this.setSize(Se,Fe,!1))},this.getSize=function(A){return A.set(Se,Fe)},this.setSize=function(A,W,le=!0){if(Ee.isPresenting){ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=A,Fe=W,t.width=Math.floor(A*_e),t.height=Math.floor(W*_e),le===!0&&(t.style.width=A+"px",t.style.height=W+"px"),H!==null&&H.setSize(t.width,t.height),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(Se*_e,Fe*_e).floor()},this.setDrawingBufferSize=function(A,W,le){Se=A,Fe=W,_e=le,t.width=Math.floor(A*le),t.height=Math.floor(W*le),this.setViewport(0,0,A,W)},this.setEffects=function(A){if(P===ri){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let W=0;W<A.length;W++)if(A[W].isOutputPass===!0){ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(I)},this.getViewport=function(A){return A.copy(tt)},this.setViewport=function(A,W,le,ie){A.isVector4?tt.set(A.x,A.y,A.z,A.w):tt.set(A,W,le,ie),Ie.viewport(I.copy(tt).multiplyScalar(cn()).round())},this.getScissor=function(A){return A.copy(Mt)},this.setScissor=function(A,W,le,ie){A.isVector4?Mt.set(A.x,A.y,A.z,A.w):Mt.set(A,W,le,ie),Ie.scissor(ne.copy(Mt).multiplyScalar(cn()).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(A){Ie.setScissorTest(Ct=A)},this.setOpaqueSort=function(A){ze=A},this.setTransparentSort=function(A){Et=A},this.getClearColor=function(A){return A.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,le=!0){let ie=0;if(A){let ee=!1;if(j!==null){const Ue=j.texture.format;ee=x.has(Ue)}if(ee){const Ue=j.texture.type,Ge=y.has(Ue),Le=G.getClearColor(),Oe=G.getClearAlpha(),We=Le.r,at=Le.g,pt=Le.b;Ge?(N[0]=We,N[1]=at,N[2]=pt,N[3]=Oe,q.clearBufferuiv(q.COLOR,0,N)):(k[0]=We,k[1]=at,k[2]=pt,k[3]=Oe,q.clearBufferiv(q.COLOR,0,k))}else ie|=q.COLOR_BUFFER_BIT}W&&(ie|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(ie|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&q.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),V=A},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),G.dispose(),De.dispose(),fe.dispose(),rt.dispose(),et.dispose(),L.dispose(),Me.dispose(),ae.dispose(),Ne.dispose(),$e.dispose(),ge.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",so),Ee.removeEventListener("sessionend",bi),Ai.stop()};function je(A){A.preventDefault(),_m("WebGLRenderer: Context Lost."),F=!0}function ct(){_m("WebGLRenderer: Context Restored."),F=!1;const A=tn.autoReset,W=be.enabled,le=be.autoUpdate,ie=be.needsUpdate,ee=be.type;ft(),tn.autoReset=A,be.enabled=W,be.autoUpdate=le,be.needsUpdate=ie,be.type=ee}function ke(A){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function wt(A){const W=A.target;W.removeEventListener("dispose",wt),Qt(W)}function Qt(A){$n(A),et.remove(A)}function $n(A){const W=et.get(A).programs;W!==void 0&&(W.forEach(function(le){ge.releaseProgram(le)}),A.isShaderMaterial&&ge.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,le,ie,ee,Ue){W===null&&(W=Gt);const Ge=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Le=os(A,W,le,ie,ee);Ie.setMaterial(ie,Ge);let Oe=le.index,We=1;if(ie.wireframe===!0){if(Oe=ae.getWireframeAttribute(le),Oe===void 0)return;We=2}const at=le.drawRange,pt=le.attributes.position;let Xe=at.start*We,_t=(at.start+at.count)*We;Ue!==null&&(Xe=Math.max(Xe,Ue.start*We),_t=Math.min(_t,(Ue.start+Ue.count)*We)),Oe!==null?(Xe=Math.max(Xe,0),_t=Math.min(_t,Oe.count)):pt!=null&&(Xe=Math.max(Xe,0),_t=Math.min(_t,pt.count));const Yt=_t-Xe;if(Yt<0||Yt===1/0)return;Ne.setup(ee,ie,Le,le,Oe);let Ut,Lt=de;if(Oe!==null&&(Ut=b.get(Oe),Lt=Pe,Lt.setIndex(Ut)),ee.isMesh)ie.wireframe===!0?(Ie.setLineWidth(ie.wireframeLinewidth*cn()),Lt.setMode(q.LINES)):Lt.setMode(q.TRIANGLES);else if(ee.isLine){let nn=ie.linewidth;nn===void 0&&(nn=1),Ie.setLineWidth(nn*cn()),ee.isLineSegments?Lt.setMode(q.LINES):ee.isLineLoop?Lt.setMode(q.LINE_LOOP):Lt.setMode(q.LINE_STRIP)}else ee.isPoints?Lt.setMode(q.POINTS):ee.isSprite&&Lt.setMode(q.TRIANGLES);if(ee.isBatchedMesh)if(kt.get("WEBGL_multi_draw"))Lt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const nn=ee._multiDrawStarts,qe=ee._multiDrawCounts,un=ee._multiDrawCount,Ze=Oe?b.get(Oe).bytesPerElement:1,Ci=et.get(ie).currentProgram.getUniforms();for(let hn=0;hn<un;hn++)Ci.setValue(q,"_gl_DrawID",hn),Lt.render(nn[hn]/Ze,qe[hn])}else if(ee.isInstancedMesh)Lt.renderInstances(Xe,Yt,ee.count);else if(le.isInstancedBufferGeometry){const nn=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,qe=Math.min(le.instanceCount,nn);Lt.renderInstances(Xe,Yt,qe)}else Lt.render(Xe,Yt)};function ca(A,W,le,ie){V!==null&&A.isNodeMaterial&&V.setObject(ie,A),ot===!0&&pe.setState(A,le,!1),A.transparent===!0&&A.side===qn&&A.forceSinglePass===!1?(A.side=Kn,A.needsUpdate=!0,zr(A,W,ie),A.side=sa,A.needsUpdate=!0,zr(A,W,ie),A.side=qn):zr(A,W,ie)}this.compile=function(A,W,le=null){le===null&&(le=A),V!==null&&V.renderStart(A,W,le),D=fe.get(le),D.init(W),R.push(D),le.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(D.pushLight(ee),ee.castShadow&&D.pushShadow(ee))}),A!==le&&A.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(D.pushLight(ee),ee.castShadow&&D.pushShadow(ee))}),D.setupLights(),V!==null&&V.updateLights(D.state.lightsArray),gt=this.localClippingEnabled,ot=pe.init(this.clippingPlanes,gt),ot===!0&&pe.setGlobalState(this.clippingPlanes,W),V!==null&&be.render(D.state.shadowsArray,le,W);const ie=new Set;return A.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const Ue=ee.material;if(Ue)if(Array.isArray(Ue))for(let Ge=0;Ge<Ue.length;Ge++){const Le=Ue[Ge];ca(Le,le,W,ee),ie.add(Le)}else ca(Ue,le,W,ee),ie.add(Ue)}),D=R.pop(),V!==null&&V.renderEnd(),ie},this.compileAsync=function(A,W,le=null){const ie=this.compile(A,W,le);return new Promise(ee=>{function Ue(){if(ie.forEach(function(Ge){const Oe=et.get(Ge).currentProgram;(Oe===void 0||Oe.isReady())&&ie.delete(Ge)}),ie.size===0){ee(A);return}setTimeout(Ue,10)}kt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let is=null;function ac(A){is&&is(A)}function so(){Ai.stop()}function bi(){Ai.start()}const Ai=new n0;Ai.setAnimationLoop(ac),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(A){is=A,Ee.setAnimationLoop(A),A===null?Ai.stop():Ai.start()},Ee.addEventListener("sessionstart",so),Ee.addEventListener("sessionend",bi),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;V!==null&&V.renderStart(A,W);const le=Ee.enabled===!0&&Ee.isPresenting===!0,ie=H!==null&&(j===null||le)&&H.begin(B,j);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(W),W=Ee.getCamera()),A.isScene===!0&&A.onBeforeRender(B,A,W,j),D=fe.get(A,R.length),D.init(W),D.state.textureUnits=rt.getTextureUnits(),R.push(D),vt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Je.setFromArrayCamera(W):te.setFromProjectionMatrix(vt,Ti,W.reversedDepth),gt=this.localClippingEnabled,ot=pe.init(this.clippingPlanes,gt),U=De.get(A,E.length),U.init(),E.push(U),this.info.render.frame++,Ee.enabled===!0&&Ee.isPresenting===!0){const Ge=B.xr.getDepthSensingMesh();Ge!==null&&ua(Ge,W,-1/0,B.sortObjects)}ua(A,W,0,B.sortObjects),U.finish(),V!==null&&V.updateLights(D.state.lightsArray),B.sortObjects===!0&&U.sort(ze,Et),Xt=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,Xt&&G.addToRenderList(U,A),this.info.autoReset===!0&&this.info.reset(),ot===!0&&pe.beginShadows();const ee=D.state.shadowsArray;if(be.render(ee,A,W),ot===!0&&pe.endShadows(),(ie&&H.hasRenderPass())===!1){const Ge=U.opaque,Le=U.transmissive;if(D.setupLights(),W.isArrayCamera){const Oe=W.cameras;if(Le.length>0)for(let We=0,at=Oe.length;We<at;We++){const pt=Oe[We];rs(Ge,Le,A,pt)}Xt&&G.render(A);for(let We=0,at=Oe.length;We<at;We++){const pt=Oe[We];oo(U,A,pt,pt.viewport)}}else Le.length>0&&rs(Ge,Le,A,W),Xt&&G.render(A),oo(U,A,W)}j!==null&&$===0&&(rt.updateMultisampleRenderTarget(j),rt.updateRenderTargetMipmap(j)),ie&&H.end(B),A.isScene===!0&&A.onAfterRender(B,A,W),Ne.resetDefaultState(),K=-1,Z=null,R.pop(),R.length>0?(D=R[R.length-1],rt.setTextureUnits(D.state.textureUnits),ot===!0&&pe.setGlobalState(B.clippingPlanes,D.state.camera)):D=null,E.pop(),E.length>0?U=E[E.length-1]:U=null,V!==null&&V.renderEnd()};function ua(A,W,le,ie){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)le=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)D.pushLight(A),A.castShadow&&D.pushShadow(A);else if(A.isSprite){const Ge=W.isArrayCamera?Je:te;if(!A.frustumCulled||A.intersectsFrustum(Ge)){ie&&Ht.setFromMatrixPosition(A.matrixWorld).applyMatrix4(vt);const Le=Me.update(A),Oe=A.material;Oe.visible&&U.push(A,Le,Oe,le,Ht.z,null,W)}}else if(A.isMesh||A.isLine||A.isPoints){const Ge=W.isArrayCamera?Je:te;if(!A.frustumCulled||A.intersectsFrustum(Ge)){const Le=Me.update(A),Oe=A.material;if(ie&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ht.copy(A.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Ht.copy(Le.boundingSphere.center)),Ht.applyMatrix4(A.matrixWorld).applyMatrix4(vt)),Array.isArray(Oe)){const We=Le.groups;for(let at=0,pt=We.length;at<pt;at++){const Xe=We[at],_t=Oe[Xe.materialIndex];_t&&_t.visible&&U.push(A,Le,_t,le,Ht.z,Xe,W)}}else Oe.visible&&U.push(A,Le,Oe,le,Ht.z,null,W)}}}const Ue=A.children;for(let Ge=0,Le=Ue.length;Ge<Le;Ge++)ua(Ue[Ge],W,le,ie)}function oo(A,W,le,ie){const{opaque:ee,transmissive:Ue,transparent:Ge}=A;D.setupLightsView(le),ot===!0&&pe.setGlobalState(B.clippingPlanes,le),ie&&Ie.viewport(I.copy(ie)),ee.length>0&&Br(ee,W,le),Ue.length>0&&Br(Ue,W,le),Ge.length>0&&Br(Ge,W,le),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function rs(A,W,le,ie){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[ie.id]===void 0){const Xe=kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[ie.id]=new zi(1,1,{generateMipmaps:!0,type:Xe?Gi:ri,minFilter:Dr,samples:Math.max(4,Ot.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}const Ue=D.state.transmissionRenderTarget[ie.id],Ge=ie.viewport||I;Ue.setSize(Ge.z*B.transmissionResolutionScale,Ge.w*B.transmissionResolutionScale);const Le=B.getRenderTarget(),Oe=B.getActiveCubeFace(),We=B.getActiveMipmapLevel();B.setRenderTarget(Ue),B.getClearColor(re),ve=B.getClearAlpha(),ve<1&&B.setClearColor(16777215,.5),B.clear(),Xt&&G.render(le);const at=B.toneMapping;B.toneMapping=ar;const pt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),D.setupLightsView(ie),ot===!0&&pe.setGlobalState(B.clippingPlanes,ie),Br(A,le,ie),rt.updateMultisampleRenderTarget(Ue),rt.updateRenderTargetMipmap(Ue),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let _t=0,Yt=W.length;_t<Yt;_t++){const Ut=W[_t],{object:Lt,geometry:nn,material:qe,group:un}=Ut;if(qe.side===qn&&Lt.layers.test(ie.layers)){const Ze=qe.side;qe.side=Kn,qe.needsUpdate=!0,as(Lt,le,ie,nn,qe,un),qe.side=Ze,qe.needsUpdate=!0,Xe=!0}}Xe===!0&&(rt.updateMultisampleRenderTarget(Ue),rt.updateRenderTargetMipmap(Ue))}B.setRenderTarget(Le,Oe,We),B.setClearColor(re,ve),pt!==void 0&&(ie.viewport=pt),B.toneMapping=at}function Br(A,W,le){const ie=W.isScene===!0?W.overrideMaterial:null;for(let ee=0,Ue=A.length;ee<Ue;ee++){const Ge=A[ee],{object:Le,geometry:Oe,group:We}=Ge;let at=Ge.material;at.allowOverride===!0&&ie!==null&&(at=ie),Le.layers.test(le.layers)&&as(Le,W,le,Oe,at,We)}}function as(A,W,le,ie,ee,Ue){V!==null&&ee.isNodeMaterial&&V.setObject(A,ee),A.onBeforeRender(B,W,le,ie,ee,Ue),A.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ee.onBeforeRender(B,W,le,ie,A,Ue),ee.transparent===!0&&ee.side===qn&&ee.forceSinglePass===!1?(ee.side=Kn,ee.needsUpdate=!0,B.renderBufferDirect(le,W,ie,ee,A,Ue),ee.side=sa,ee.needsUpdate=!0,B.renderBufferDirect(le,W,ie,ee,A,Ue),ee.side=qn):B.renderBufferDirect(le,W,ie,ee,A,Ue),A.onAfterRender(B,W,le,ie,ee,Ue)}function ss(A){let W=0;for(const le of A)le.texture!==null&&W++;return W}function zr(A,W,le){W.isScene!==!0&&(W=Gt);const ie=et.get(A),ee=D.state.lights,Ue=D.state.shadowsArray,Ge=ee.state.version,Le=ge.getParameters(A,ee.state,Ue,W,le,D.state.lightProbeGridArray),Oe=ge.getProgramCacheKey(Le);let We=ie.programs;ie.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?W.environment:null,ie.fog=W.fog;const at=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ie.envMap=L.get(A.envMap||ie.environment,at),ie.envMapRotation=ie.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,We===void 0&&(A.addEventListener("dispose",wt),We=new Map,ie.programs=We,ie.programVariants=new Map);let pt=We.get(Oe);if(pt!==void 0){if(ie.currentProgram===pt&&ie.lightsStateVersion===Ge)return lo(A,Le),pt}else Le.uniforms=ge.getUniforms(A),V!==null&&A.isNodeMaterial&&V.build(A,le,Le),A.onBeforeCompile(Le,B),pt=ge.acquireProgram(Le,Oe),We.set(Oe,pt),ie.uniforms=Le.uniforms;const Xe=ie.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Xe.clippingPlanes=pe.uniform),lo(A,Le),ie.needsLights=ha(A),ie.lightsStateVersion=Ge,ie.needsLights&&(Xe.ambientLightColor.value=ee.state.ambient,Xe.lightProbe.value=ee.state.probe,Xe.sunLights.value=ee.state.sun,Xe.sunLightShadows.value=ee.state.sunShadow,Xe.directionalLights.value=ee.state.directional,Xe.directionalLightShadows.value=ee.state.directionalShadow,Xe.spotLights.value=ee.state.spot,Xe.spotLightShadows.value=ee.state.spotShadow,Xe.rectAreaLights.value=ee.state.rectArea,Xe.ltc_1.value=ee.state.rectAreaLTC1,Xe.ltc_2.value=ee.state.rectAreaLTC2,Xe.pointLights.value=ee.state.point,Xe.pointLightShadows.value=ee.state.pointShadow,Xe.hemisphereLights.value=ee.state.hemi,Xe.sunShadowMatrix.value=ee.state.sunShadowMatrix,Xe.sunShadowCascade.value=ee.state.sunShadowCascade,Xe.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Xe.spotLightMatrix.value=ee.state.spotLightMatrix,Xe.spotLightMap.value=ee.state.spotLightMap,Xe.pointShadowMatrix.value=ee.state.pointShadowMatrix),ie.numLightProbeGrids=ss(D.state.lightProbeGridArray),ie.currentProgram=pt,ie.uniformsList=null,pt}function sc(A,W,le,ie,ee){const Ue=et.get(A),Ge=Ue.currentProgram.id+","+ie+","+ee;let Le=Ue.programVariants.get(Ge);return Le===void 0?(Le=zr(A,W,le),Ue.programVariants.set(Ge,Le)):(Ue.currentProgram=Le,Ue.uniformsList=null,Ue.outputColorSpace=ie,Ue.toneMapping=ee),Le}function qt(A){if(A.uniformsList===null){const W=A.currentProgram.getUniforms();A.uniformsList=Yl.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function lo(A,W){const le=et.get(A);le.outputColorSpace=W.outputColorSpace,le.batching=W.batching,le.batchingColor=W.batchingColor,le.instancing=W.instancing,le.instancingColor=W.instancingColor,le.instancingMorph=W.instancingMorph,le.skinning=W.skinning,le.morphTargets=W.morphTargets,le.morphNormals=W.morphNormals,le.morphColors=W.morphColors,le.morphTargetsCount=W.morphTargetsCount,le.numClippingPlanes=W.numClippingPlanes,le.numIntersection=W.numClipIntersection,le.vertexAlphas=W.vertexAlphas,le.vertexTangents=W.vertexTangents,le.toneMapping=W.toneMapping}function os(A,W,le,ie,ee){W.isScene!==!0&&(W=Gt),rt.resetTextureUnits();const Ue=W.fog,Ge=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?W.environment:null,Le=j===null?B.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:bt.workingColorSpace,Oe=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,We=L.get(ie.envMap||Ge,Oe),at=ie.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,pt=!!le.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Xe=!!le.morphAttributes.position,_t=!!le.morphAttributes.normal,Yt=!!le.morphAttributes.color;let Ut=ar;ie.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ut=B.toneMapping);const Lt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,nn=Lt!==void 0?Lt.length:0,qe=et.get(ie),un=D.state.lights;if(ot===!0&&(gt===!0||A!==Z)){const Nt=A===Z&&ie.id===K;pe.setState(ie,A,Nt)}let Ze=!1,Ci=!1;ie.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==un.state.version||ee.isBatchedMesh&&qe.batching===!1||!ee.isBatchedMesh&&qe.batching===!0||ee.isBatchedMesh&&qe.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&qe.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&qe.instancing===!1||!ee.isInstancedMesh&&qe.instancing===!0||ee.isSkinnedMesh&&qe.skinning===!1||!ee.isSkinnedMesh&&qe.skinning===!0||ee.isInstancedMesh&&qe.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&qe.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&qe.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&qe.instancingMorph===!1&&ee.morphTexture!==null||qe.envMap!==We||ie.fog===!0&&qe.fog!==Ue||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==pe.numPlanes||qe.numIntersection!==pe.numIntersection)||qe.vertexAlphas!==at||qe.vertexTangents!==pt||qe.morphTargets!==Xe||qe.morphNormals!==_t||qe.morphColors!==Yt||qe.morphTargetsCount!==nn||qe.numLightProbeGrids!==ss(D.state.lightProbeGridArray)?Ze=!0:(qe.outputColorSpace!==Le||qe.toneMapping!==Ut)&&(Ci=!0):(Ze=!0,qe.__version=ie.version);let hn=qe.currentProgram;(Ze===!0||Ci===!0)&&(hn=Ci===!0?sc(ie,W,ee,Le,Ut):zr(ie,W,ee),V&&ie.isNodeMaterial&&V.onUpdateProgram(ie,hn,qe));let lr=!1,di=!1,Ri=!1;const Tt=hn.getUniforms(),an=qe.uniforms;if(Ie.useProgram(hn.program)&&(lr=!0,di=!0,Ri=!0),ie.id!==K&&(K=ie.id,di=!0),lr||Z!==A){Ie.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Tt.setValue(q,"projectionMatrix",A.projectionMatrix),Tt.setValue(q,"viewMatrix",A.matrixWorldInverse);const Bt=Tt.map.cameraPosition;Bt!==void 0&&Bt.setValue(q,Zt.setFromMatrixPosition(A.matrixWorld)),Ot.logarithmicDepthBuffer&&Tt.setValue(q,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Tt.setValue(q,"isOrthographic",A.isOrthographicCamera===!0),Z!==A&&(Z=A,di=!0,Ri=!0)}if(qe.needsLights&&(un.state.sunShadowMap.length>0&&Tt.setValue(q,"sunShadowMap",un.state.sunShadowMap,rt),un.state.directionalShadowMap.length>0&&Tt.setValue(q,"directionalShadowMap",un.state.directionalShadowMap,rt),un.state.spotShadowMap.length>0&&Tt.setValue(q,"spotShadowMap",un.state.spotShadowMap,rt),un.state.pointShadowMap.length>0&&Tt.setValue(q,"pointShadowMap",un.state.pointShadowMap,rt)),ee.isSkinnedMesh){Tt.setOptional(q,ee,"bindMatrix"),Tt.setOptional(q,ee,"bindMatrixInverse");const Nt=ee.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),Tt.setValue(q,"boneTexture",Nt.boneTexture,rt))}ee.isBatchedMesh&&(Tt.setOptional(q,ee,"batchingTexture"),Tt.setValue(q,"batchingTexture",ee._matricesTexture,rt),Tt.setOptional(q,ee,"batchingIdTexture"),Tt.setValue(q,"batchingIdTexture",ee._indirectTexture,rt),Tt.setOptional(q,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Tt.setValue(q,"batchingColorTexture",ee._colorsTexture,rt));const An=le.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&me.update(ee,le,hn),(di||qe.receiveShadow!==ee.receiveShadow)&&(qe.receiveShadow=ee.receiveShadow,Tt.setValue(q,"receiveShadow",ee.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&W.environment!==null&&(an.envMapIntensity.value=W.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=O1()),di){if(Tt.setValue(q,"toneMappingExposure",B.toneMappingExposure),qe.needsLights&&co(an,Ri),Ue&&ie.fog===!0&&Re.refreshFogUniforms(an,Ue),Re.refreshMaterialUniforms(an,ie,_e,Fe,D.state.transmissionRenderTarget[A.id]),qe.needsLights&&qe.numLightProbeGrids>0){const Nt=C;let Bt=0;for(const _n of D.state.lightProbeGridArray)_n.texture!==null&&(Nt.textures[Bt]=_n.texture,Nt.min[Bt]=_n.boundingBox.min,Nt.max[Bt]=_n.boundingBox.max,Nt.resolution[Bt]=_n.resolution,Bt++);for(const _n in Nt)Nt[_n].length=Bt;an.probesSH.value=Nt.textures,an.probesMin.value=Nt.min,an.probesMax.value=Nt.max,an.probesResolution.value=Nt.resolution}Yl.upload(q,qt(qe),an,rt)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Yl.upload(q,qt(qe),an,rt),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Tt.setValue(q,"center",ee.center),Tt.setValue(q,"modelViewMatrix",ee.modelViewMatrix),Tt.setValue(q,"normalMatrix",ee.normalMatrix),Tt.setValue(q,"modelMatrix",ee.matrixWorld),ie.uniformsGroups!==void 0){const Nt=ie.uniformsGroups;for(let Bt=0,_n=Nt.length;Bt<_n;Bt++){const cr=Nt[Bt];$e.update(cr,hn),$e.bind(cr,hn)}}return hn}function co(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.sunLights.needsUpdate=W,A.sunLightShadows.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function ha(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(A,W,le){const ie=et.get(A);ie.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),et.get(A.texture).__webglTexture=W,et.get(A.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:le,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){const le=et.get(A);le.__webglFramebuffer=W,le.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,le=0){j=A,ue=W,$=le;let ie=null,ee=!1,Ue=!1;if(A){const Le=et.get(A);if(Le.__useDefaultFramebuffer!==void 0){Ie.bindFramebuffer(q.FRAMEBUFFER,Le.__webglFramebuffer),I.copy(A.viewport),ne.copy(A.scissor),Ce=A.scissorTest,Ie.viewport(I),Ie.scissor(ne),Ie.setScissorTest(Ce),K=-1;return}else if(Le.__webglFramebuffer===void 0)rt.setupRenderTarget(A);else if(Le.__hasExternalTextures)rt.rebindTextures(A,et.get(A.texture).__webglTexture,et.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const at=A.depthTexture;if(Le.__boundDepthTexture!==at){if(at!==null&&et.has(at)&&(A.width!==at.image.width||A.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(A)}}const Oe=A.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ue=!0);const We=et.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(We[W])?ie=We[W][le]:ie=We[W],ee=!0):A.samples>0&&rt.useMultisampledRTT(A)===!1?ie=et.get(A).__webglMultisampledFramebuffer:Array.isArray(We)?ie=We[le]:ie=We,I.copy(A.viewport),ne.copy(A.scissor),Ce=A.scissorTest}else I.copy(tt).multiplyScalar(_e).floor(),ne.copy(Mt).multiplyScalar(_e).floor(),Ce=Ct;if(le!==0&&(ie=J),Ie.bindFramebuffer(q.FRAMEBUFFER,ie)&&Ie.drawBuffers(A,ie),Ie.viewport(I),Ie.scissor(ne),Ie.setScissorTest(Ce),ee){const Le=et.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+W,Le.__webglTexture,le)}else if(Ue){const Le=W;for(let Oe=0;Oe<A.textures.length;Oe++){const We=et.get(A.textures[Oe]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Oe,We.__webglTexture,le,Le)}}else if(A!==null&&le!==0){const Le=et.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Le.__webglTexture,le)}K=-1};function uo(A){const W=et.get(A);return(W.__readFormat!==A.format||W.__readType!==A.type)&&(W.__readFormat=A.format,W.__readType=A.type,W.__formatReadable=Ot.textureFormatReadable(A.format),W.__typeReadable=Ot.textureTypeReadable(A.type)),W}this.readRenderTargetPixels=function(A,W,le,ie,ee,Ue,Ge,Le=0){if(!(A&&A.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=et.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ge!==void 0&&(Oe=Oe[Ge],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){Ie.bindFramebuffer(q.FRAMEBUFFER,Oe);try{const We=A.textures[Le],at=We.format,pt=We.type;A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Le);const Xe=uo(We);if(Xe.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-ie&&le>=0&&le<=A.height-ee&&q.readPixels(W,le,ie,ee,we.convert(at),we.convert(pt),Ue)}finally{const We=j!==null?et.get(j).__webglFramebuffer:null;Ie.bindFramebuffer(q.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(A,W,le,ie,ee,Ue,Ge,Le=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=et.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ge!==void 0&&(Oe=Oe[Ge],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(W>=0&&W<=A.width-ie&&le>=0&&le<=A.height-ee){Ie.bindFramebuffer(q.FRAMEBUFFER,Oe);const We=A.textures[Le],at=We.format,pt=We.type;A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Le);const Xe=uo(We);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _t=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,_t),q.bufferData(q.PIXEL_PACK_BUFFER,Ue.byteLength,q.STREAM_READ),q.readPixels(W,le,ie,ee,we.convert(at),we.convert(pt),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);const Yt=j!==null?et.get(j).__webglFramebuffer:null;Ie.bindFramebuffer(q.FRAMEBUFFER,Yt);const Ut=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await ny(q,Ut,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,_t),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ue),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(_t),q.deleteSync(Ut),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,le=0){const ie=Math.pow(2,-le),ee=Math.floor(A.image.width*ie),Ue=Math.floor(A.image.height*ie),Ge=W!==null?W.x:0,Le=W!==null?W.y:0;rt.setTexture2D(A,0),q.copyTexSubImage2D(q.TEXTURE_2D,le,0,0,Ge,Le,ee,Ue),Ie.unbindTexture()},this.copyTextureToTexture=function(A,W,le=null,ie=null,ee=0,Ue=0){let Ge,Le,Oe,We,at,pt,Xe,_t,Yt;const Ut=A.isCompressedTexture?A.mipmaps[Ue]:A.image;if(le!==null)Ge=le.max.x-le.min.x,Le=le.max.y-le.min.y,Oe=le.isBox3?le.max.z-le.min.z:1,We=le.min.x,at=le.min.y,pt=le.isBox3?le.min.z:0;else{const Tt=Math.pow(2,-ee);Ge=Math.floor(Ut.width*Tt),Le=Math.floor(Ut.height*Tt),A.isDataArrayTexture?Oe=Ut.depth:A.isData3DTexture?Oe=Math.floor(Ut.depth*Tt):Oe=1,We=0,at=0,pt=0}ie!==null?(Xe=ie.x,_t=ie.y,Yt=ie.z):(Xe=0,_t=0,Yt=0);const Lt=we.convert(W.format),nn=we.convert(W.type);let qe;W.isData3DTexture?(rt.setTexture3D(W,0),qe=q.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(rt.setTexture2DArray(W,0),qe=q.TEXTURE_2D_ARRAY):(rt.setTexture2D(W,0),qe=q.TEXTURE_2D),Ie.activeTexture(q.TEXTURE0),Ie.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,W.flipY),Ie.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Ie.pixelStorei(q.UNPACK_ALIGNMENT,W.unpackAlignment);const un=Ie.getParameter(q.UNPACK_ROW_LENGTH),Ze=Ie.getParameter(q.UNPACK_IMAGE_HEIGHT),Ci=Ie.getParameter(q.UNPACK_SKIP_PIXELS),hn=Ie.getParameter(q.UNPACK_SKIP_ROWS),lr=Ie.getParameter(q.UNPACK_SKIP_IMAGES);Ie.pixelStorei(q.UNPACK_ROW_LENGTH,Ut.width),Ie.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ut.height),Ie.pixelStorei(q.UNPACK_SKIP_PIXELS,We),Ie.pixelStorei(q.UNPACK_SKIP_ROWS,at),Ie.pixelStorei(q.UNPACK_SKIP_IMAGES,pt);const di=A.isDataArrayTexture||A.isData3DTexture,Ri=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){const Tt=et.get(A),an=et.get(W),An=et.get(Tt.__renderTarget),Nt=et.get(an.__renderTarget);Ie.bindFramebuffer(q.READ_FRAMEBUFFER,An.__webglFramebuffer),Ie.bindFramebuffer(q.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Bt=0;Bt<Oe;Bt++)di&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,et.get(A).__webglTexture,ee,pt+Bt),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,et.get(W).__webglTexture,Ue,Yt+Bt)),q.blitFramebuffer(We,at,We+Ge,at+Le,Xe,_t,Xe+Ge,_t+Le,q.DEPTH_BUFFER_BIT,q.NEAREST);Ie.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(ee!==0||A.isRenderTargetTexture||et.has(A)){const Tt=et.get(A),an=et.get(W);Ie.bindFramebuffer(q.READ_FRAMEBUFFER,z),Ie.bindFramebuffer(q.DRAW_FRAMEBUFFER,Q);for(let An=0;An<Oe;An++)di?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Tt.__webglTexture,ee,pt+An):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Tt.__webglTexture,ee),Ri?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,an.__webglTexture,Ue,Yt+An):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,an.__webglTexture,Ue),ee!==0?q.blitFramebuffer(We,at,We+Ge,at+Le,Xe,_t,Xe+Ge,_t+Le,q.COLOR_BUFFER_BIT,q.NEAREST):Ri?q.copyTexSubImage3D(qe,Ue,Xe,_t,Yt+An,We,at,Ge,Le):q.copyTexSubImage2D(qe,Ue,Xe,_t,We,at,Ge,Le);Ie.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Ri?A.isDataTexture||A.isData3DTexture?q.texSubImage3D(qe,Ue,Xe,_t,Yt,Ge,Le,Oe,Lt,nn,Ut.data):W.isCompressedArrayTexture?q.compressedTexSubImage3D(qe,Ue,Xe,_t,Yt,Ge,Le,Oe,Lt,Ut.data):q.texSubImage3D(qe,Ue,Xe,_t,Yt,Ge,Le,Oe,Lt,nn,Ut):A.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Ue,Xe,_t,Ge,Le,Lt,nn,Ut.data):A.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Ue,Xe,_t,Ut.width,Ut.height,Lt,Ut.data):q.texSubImage2D(q.TEXTURE_2D,Ue,Xe,_t,Ge,Le,Lt,nn,Ut);Ie.pixelStorei(q.UNPACK_ROW_LENGTH,un),Ie.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ze),Ie.pixelStorei(q.UNPACK_SKIP_PIXELS,Ci),Ie.pixelStorei(q.UNPACK_SKIP_ROWS,hn),Ie.pixelStorei(q.UNPACK_SKIP_IMAGES,lr),Ue===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&q.generateMipmap(qe),Ie.unbindTexture()},this.initRenderTarget=function(A){et.get(A).__webglFramebuffer===void 0&&rt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?rt.setTextureCube(A,0):A.isData3DTexture?rt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?rt.setTexture2DArray(A,0):rt.setTexture2D(A,0),Ie.unbindTexture()},this.resetState=function(){ue=0,$=0,j=null,Ie.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}}const ug={type:"change"},Nd={type:"start"},f0={type:"end"},Ol=new Td,hg=new nr,B1=Math.cos(70*ly.DEG2RAD),pn=new oe,Xn=2*Math.PI,It={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},mh=1e-6;class z1 extends Wy{constructor(e,t=null){super(e,t),this.state=It.NONE,this.target=new oe,this.cursor=new oe,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$a.ROTATE,MIDDLE:$a.DOLLY,RIGHT:$a.PAN},this.touches={ONE:Ka.ROTATE,TWO:Ka.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new oe,this._lastQuaternion=new Fr,this._lastTargetPosition=new oe,this._quat=new Fr().setFromUnitVectors(e.up,new oe(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Hm,this._sphericalDelta=new Hm,this._scale=1,this._panOffset=new oe,this._rotateStart=new lt,this._rotateEnd=new lt,this._rotateDelta=new lt,this._panStart=new lt,this._panEnd=new lt,this._panDelta=new lt,this._dollyStart=new lt,this._dollyEnd=new lt,this._dollyDelta=new lt,this._dollyDirection=new oe,this._mouse=new lt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=G1.bind(this),this._onPointerDown=H1.bind(this),this._onPointerUp=V1.bind(this),this._onContextMenu=Z1.bind(this),this._onMouseWheel=q1.bind(this),this._onKeyDown=Y1.bind(this),this._onTouchStart=K1.bind(this),this._onTouchMove=$1.bind(this),this._onMouseDown=W1.bind(this),this._onMouseMove=X1.bind(this),this._interceptControlDown=Q1.bind(this),this._interceptControlUp=J1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=It.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ug),this.update(),this.state=It.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;pn.copy(t).sub(this.target),pn.applyQuaternion(this._quat),this._spherical.setFromVector3(pn),this.autoRotate&&this.state===It.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(r)&&isFinite(o)&&(r<-Math.PI?r+=Xn:r>Math.PI&&(r-=Xn),o<-Math.PI?o+=Xn:o>Math.PI&&(o-=Xn),r<=o?this._spherical.theta=Math.max(r,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+o)/2?Math.max(r,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let c=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),c=u!=this._spherical.radius}if(pn.setFromSpherical(this._spherical),pn.applyQuaternion(this._quatInverse),t.copy(this.target).add(pn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const d=pn.length();u=this._clampDistance(d*this._scale);const g=d-u;this.object.position.addScaledVector(this._dollyDirection,g),this.object.updateMatrixWorld(),c=!!g}else if(this.object.isOrthographicCamera){const d=new oe(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const g=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),c=g!==this.object.zoom;const m=new oe(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(d),this.object.updateMatrixWorld(),u=pn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(Ol.origin.copy(this.object.position),Ol.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ol.direction))<B1?this.object.lookAt(this.target):(hg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ol.intersectPlane(hg,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),c=!0)}return this._scale=1,this._performCursorZoom=!1,c||this._lastPosition.distanceToSquared(this.object.position)>mh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>mh||this._lastTargetPosition.distanceToSquared(this.target)>mh?(this.dispatchEvent(ug),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Xn/60*this.autoRotateSpeed*e:Xn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){pn.setFromMatrixColumn(t,0),pn.multiplyScalar(-e),this._panOffset.add(pn)}_panUp(e,t){this.screenSpacePanning===!0?pn.setFromMatrixColumn(t,1):(pn.setFromMatrixColumn(t,0),pn.crossVectors(this.object.up,pn)),pn.multiplyScalar(e),this._panOffset.add(pn)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;pn.copy(o).sub(this.target);let c=pn.length();c*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*c/r.clientHeight,this.object.matrix),this._panUp(2*t*c/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),o=e-r.left,c=t-r.top,u=r.width,d=r.height;this._mouse.x=o/u*2-1,this._mouse.y=-(c/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Xn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Xn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(r,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(r,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,c=Math.sqrt(r*r+o*o);this._dollyStart.set(0,c)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),o=.5*(e.pageX+r.x),c=.5*(e.pageY+r.y);this._rotateEnd.set(o,c)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Xn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Xn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(r,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,c=Math.sqrt(r*r+o*o);this._dollyEnd.set(0,c),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(e.pageX+t.x)*.5,d=(e.pageY+t.y)*.5;this._updateZoomParameters(u,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new lt,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function H1(a){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(a.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(a)&&(this._addPointer(a),a.pointerType==="touch"?this._onTouchStart(a):this._onMouseDown(a),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function G1(a){this.enabled!==!1&&(a.pointerType==="touch"?this._onTouchMove(a):this._onMouseMove(a))}function V1(a){switch(this._removePointer(a),this._pointers.length){case 0:this.domElement.releasePointerCapture(a.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(f0),this.state=It.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function W1(a){let e;switch(a.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case $a.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(a),this.state=It.DOLLY;break;case $a.ROTATE:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=It.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=It.ROTATE}break;case $a.PAN:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=It.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=It.PAN}break;default:this.state=It.NONE}this.state!==It.NONE&&this.dispatchEvent(Nd)}function X1(a){switch(this.state){case It.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(a);break;case It.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(a);break;case It.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(a);break}}function q1(a){this.enabled===!1||this.enableZoom===!1||this.state!==It.NONE||(a.preventDefault(),this.dispatchEvent(Nd),this._handleMouseWheel(this._customWheelEvent(a)),this.dispatchEvent(f0))}function Y1(a){this.enabled!==!1&&this._handleKeyDown(a)}function K1(a){switch(this._trackPointer(a),this._pointers.length){case 1:switch(this.touches.ONE){case Ka.ROTATE:if(this.enableRotate===!1){this.state=It.NONE;break}this._handleTouchStartRotate(a),this.state=It.TOUCH_ROTATE;break;case Ka.PAN:if(this.enablePan===!1){this.state=It.NONE;break}this._handleTouchStartPan(a),this.state=It.TOUCH_PAN;break;default:this.state=It.NONE}break;case 2:switch(this.touches.TWO){case Ka.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(a),this.state=It.TOUCH_DOLLY_PAN;break;case Ka.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(a),this.state=It.TOUCH_DOLLY_ROTATE;break;default:this.state=It.NONE}break;default:this.state=It.NONE}this.state!==It.NONE&&this.dispatchEvent(Nd)}function $1(a){switch(this._trackPointer(a),this.state){case It.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(a),this.update();break;case It.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(a),this.update();break;case It.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(a),this.update();break;case It.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(a),this.update();break;default:this.state=It.NONE}}function Z1(a){this.enabled!==!1&&a.preventDefault()}function Q1(a){a.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function J1(a){a.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function kl(a,e=32){const t=[],r=[];a.forEach(({y:c,width:u,depth:d},g)=>{for(let m=0;m<e;m+=1){const _=m/e*Math.PI*2;if(t.push(Math.cos(_)*u,c,Math.sin(_)*d),g<a.length-1){const S=g*e+m,v=g*e+(m+1)%e,M=S+e,T=v+e;r.push(S,M,v,v,M,T)}}});const o=new wi;return o.setAttribute("position",new mn(t,3)),o.setIndex(r),o.computeVertexNormals(),o}function j1(a){const e=new qs,t=new Ii({color:"#c98c67",roughness:.62,metalness:0}),r=new Ii({color:"#d99d76",roughness:.58}),o=new Ii({color:"#2d211b",roughness:.8}),c=new Ii({color:"#f5f6f7",roughness:.78}),u=a==="tank-shorts"?new Ii({color:"#283747",roughness:.82}):a==="sport-joggers"?new Ii({color:"#4d806a",roughness:.8}):c,d=a==="sport-joggers"?new Ii({color:"#33443d",roughness:.82}):c,g=new Ii({color:"#f5eee4",roughness:.4}),m=new Ii({color:"#30231d",roughness:.35}),_=new Ii({color:"#343a40",roughness:.8});function S(C,U,D,E){const R=U.clone(),H=new or(C,R);return H.position.set(...D),H.castShadow=!0,H.receiveShadow=!0,E&&(H.userData.muscleGroup=E,H.userData.baseColor=R.color.clone(),H.userData.baseEmissive=R.emissive.clone()),e.add(H),H}function v(C,U,D,E){const R=S(new Cd(1,28,20),C,U,E);return R.scale.set(...D),R}function M(C,U,D,E,R,H){const B=new oe(...U),F=new oe(...D),V=new oe().subVectors(F,B),J=new Ad(R,E,V.length(),20,1),z=S(J,C,B.clone().add(F).multiplyScalar(.5).toArray(),H);return z.quaternion.setFromUnitVectors(new oe(0,1,0),V.normalize()),z}const T=S(kl([{y:3.42,width:.48,depth:.31},{y:3.78,width:.54,depth:.34},{y:4.12,width:.61,depth:.36},{y:4.46,width:.73,depth:.37},{y:4.82,width:.82,depth:.37},{y:5.12,width:.86,depth:.34},{y:5.32,width:.68,depth:.29}]),t,[0,0,0]);T.userData.muscleGroup="chest",T.userData.baseColor=T.material.color.clone(),T.userData.baseEmissive=T.material.emissive.clone(),M(r,[0,5.28,0],[0,5.82,0],.24,.2),v(r,[0,6.28,0],[.39,.5,.34]),v(t,[0,6.07,.045],[.33,.3,.32]),v(o,[0,6.61,-.015],[.41,.23,.35]),v(o,[-.31,6.43,-.01],[.1,.23,.32]),v(o,[.31,6.43,-.01],[.1,.23,.32]);for(const C of[-1,1])v(t,[C*.39,6.29,0],[.09,.15,.1]),v(g,[C*.145,6.34,.306],[.073,.044,.028]),v(m,[C*.145,6.34,.333],[.025,.034,.015]),v(r,[C*.79,5.08,0],[.38,.37,.35],"shoulders"),v(r,[C*1.02,4.58,.015],[.28,.46,.29],"arms"),M(t,[C*.84,5.08,0],[C*1.06,4.43,0],.3,.23,"arms"),v(t,[C*1.06,4.4,0],[.24,.24,.24],"arms"),M(t,[C*1.06,4.38,0],[C*1.02,3.48,.04],.22,.14,"arms"),v(r,[C*1.02,3.42,.05],[.15,.2,.14],"arms"),v(t,[C*1.01,3.18,.06],[.16,.23,.12],"arms"),v(r,[C*.29,2.45,0],[.34,.88,.32],"legs"),v(t,[C*.29,1.62,.015],[.23,.26,.24],"legs"),M(t,[C*.29,1.57,0],[C*.32,.42,.01],.21,.13,"legs"),v(r,[C*.32,.9,0],[.2,.47,.23],"legs"),v(_,[C*.32,.2,.14],[.2,.13,.38],"legs"),v(c,[C*.32,.1,.16],[.205,.055,.38],"legs");const P=u,x=S(kl([{y:4.22,width:.64,depth:.375},{y:4.48,width:.75,depth:.39},{y:4.84,width:.84,depth:.39},{y:5.12,width:.88,depth:.36},{y:5.33,width:.69,depth:.31}]),P,[0,0,0],"chest");x.material.side=qn;const y=S(kl([{y:3.76,width:.54,depth:.35},{y:4.02,width:.58,depth:.36},{y:4.24,width:.64,depth:.375}]),u,[0,0,0],"core");if(y.material.side=qn,a!=="tank-shorts")for(const C of[-1,1]){const U=M(u,[C*.8,5.02,0],[C*.94,4.68,0],.34,.29,"shoulders");U.material.side=qn}else for(const C of[-1,1])M(u,[C*.28,5.35,0],[C*.38,4.98,.02],.12,.12,"chest");const N=S(kl([{y:2.55,width:.55,depth:.34},{y:2.84,width:.57,depth:.36},{y:3.15,width:.56,depth:.36},{y:3.43,width:.51,depth:.32}]),d,[0,0,0],"legs");N.material.side=qn;for(const C of[-1,1]){const U=M(d,[C*.29,3.1,0],[C*.3,2.57,0],.33,.3,"legs");U.material.side=qn}v(r,[0,6.22,.325],[.06,.1,.075]);const k=new or(new bd(1.05,48),new Kg({color:"#101112",transparent:!0,opacity:.42}));return k.rotation.x=-Math.PI/2,k.position.set(0,.035,0),e.add(k),e}function dg({selected:a,onSelect:e,outfit:t,selectable:r=!0}){const o=st.useRef(null),c=st.useRef(null),u=st.useRef(null),d=st.useRef(e),[g,m]=st.useState("");d.current=e,st.useEffect(()=>{const S=o.current;if(!S)return;let v;try{v=new k1({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch(J){console.error("Unable to initialize the 3D workout model.",J),m("Mô hình 3D không thể khởi tạo trên trình duyệt này.");return}m(""),v.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),v.setClearColor(0,0),v.outputColorSpace=ni,v.toneMapping=fd,v.toneMappingExposure=1.18,v.domElement.className="human-3d-canvas",v.domElement.setAttribute("aria-label","Mô hình 3D chàng trai tập luyện. Kéo để xoay."),S.appendChild(v.domElement);const M=new Ey,T=new Ei(32,1,.1,50);T.position.set(4.5,4.5,10.5);const P=new By(16771797,3682618,2.1);M.add(P);const x=new dh(16770762,3.4);x.position.set(-4,8,7),M.add(x);const y=new dh(13163775,1.4);y.position.set(5,4,4),M.add(y);const N=new dh(16761975,2.2);N.position.set(1,6,-5),M.add(N);const k=j1(t);M.add(k),c.current=k;const C=new z1(T,v.domElement);C.target.set(0,3.35,0),C.enableDamping=!0,C.dampingFactor=.075,C.enablePan=!1,C.minDistance=7.5,C.maxDistance=15,C.minPolarAngle=.55,C.maxPolarAngle=Math.PI-.55,C.rotateSpeed=.72,u.current=C;const U=new ResizeObserver(()=>{const J=Math.max(S.clientWidth,1),z=Math.max(S.clientHeight,1);T.aspect=J/z,T.updateProjectionMatrix(),v.setSize(J,z,!1)});U.observe(S);let D=0;const E=()=>{C.update(),v.render(M,T),D=window.requestAnimationFrame(E)};E();const R=new Vy,H=new lt;let B=null;function F(J){B={x:J.clientX,y:J.clientY}}function V(J){if(!r||!B)return;const z=Math.hypot(J.clientX-B.x,J.clientY-B.y);if(B=null,z>6)return;const Q=v.domElement.getBoundingClientRect();H.set((J.clientX-Q.left)/Q.width*2-1,-((J.clientY-Q.top)/Q.height)*2+1),R.setFromCamera(H,T);const ue=R.intersectObjects(k.children,!1).find(K=>K.object.userData.muscleGroup);if(!ue)return;let $=ue.object.userData.muscleGroup;const j=k.worldToLocal(ue.point.clone());$==="chest"&&j.z<-.02&&($="back"),d.current($)}return v.domElement.addEventListener("pointerdown",F),v.domElement.addEventListener("pointerup",V),()=>{window.cancelAnimationFrame(D),U.disconnect(),v.domElement.removeEventListener("pointerdown",F),v.domElement.removeEventListener("pointerup",V),C.dispose(),u.current=null,c.current=null,k.traverse(J=>{J.isMesh&&(J.geometry.dispose(),Array.isArray(J.material)?J.material.forEach(z=>z.dispose()):J.material.dispose())}),v.dispose(),v.domElement.remove()}},[t,r]),st.useEffect(()=>{const S=c.current;if(!S)return;const v=new At("#ff1616");S.traverse(M=>{if(!M.isMesh||!M.userData.muscleGroup||!M.material.emissive)return;M.material.color.copy(M.userData.baseColor),M.material.emissive.copy(M.userData.baseEmissive),M.material.emissiveIntensity=0,(a==="back"&&M.userData.muscleGroup==="chest"?"back":M.userData.muscleGroup)===a&&(M.material.color.lerp(v,.72),M.material.emissive.set("#ff1616"),M.material.emissiveIntensity=.9)})},[a,t]);function _(S){u.current&&(u.current.rotateLeft(S*Math.PI/5),u.current.update())}return f.createElement("div",{className:`human-3d-view ${r?"":"preview"}`},f.createElement("div",{className:"human-3d-stage",ref:o},g&&f.createElement("div",{className:"human-3d-error",role:"status"},g)),r&&f.createElement("div",{className:"human-3d-controls"},f.createElement("button",{type:"button",onClick:()=>_(1),"aria-label":"Xoay mô hình sang trái",title:"Xoay sang trái"},f.createElement(hd,{size:14})),f.createElement("button",{type:"button",onClick:()=>_(-1),"aria-label":"Xoay mô hình sang phải",title:"Xoay sang phải"},f.createElement(d_,{size:14}))))}const fg=["T2","T3","T4","T5","T6","T7","CN"];function ud(a){return new Date(a.getFullYear(),a.getMonth(),a.getDate()-(a.getDay()+6)%7)}function ia(a){return new Date(a.completedAt||a.endedAt||a.startedAt)}function ra(a){return a.status||"completed"}function pg(a=0){if(a<60)return`${a} phút`;const e=Math.floor(a/60),t=a%60;return t?`${e} giờ ${t} phút`:`${e} giờ`}function mg(a){return new Intl.DateTimeFormat("vi-VN",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(a)}function eT(a,e){const t=ud(e),r=Array(7).fill(0);return a.forEach(o=>{if(ra(o)!=="completed")return;const c=ia(o);if(Number.isNaN(c.getTime())||c<t||c>e)return;const u=(c.getDay()+6)%7;r[u]+=Number(o.durationMinutes)||0}),r}function tT({history:a,activeSession:e,groups:t,onReplay:r,onContinue:o,onChooseExercises:c}){var E,R,H,B;const[u,d]=st.useState("all"),[g,m]=st.useState("Tất cả nhóm cơ"),[_,S]=st.useState(null),[v,M]=st.useState(Date.now()),T=st.useMemo(()=>[...a].sort((F,V)=>ia(V)-ia(F)),[a]),P=eT(T,new Date(v)),x=Math.max(...P,1),y=T.filter(F=>{const V=ia(F);return ra(F)==="completed"&&!Number.isNaN(V.getTime())&&V>=ud(new Date(v))&&V<=v}),N=T.filter(F=>{var Q;const V=ia(F);if(Number.isNaN(V.getTime()))return!1;const J=u==="week"?V>=ud(new Date(v))&&V<=v:u==="month"?V.getFullYear()===new Date(v).getFullYear()&&V.getMonth()===new Date(v).getMonth()&&V<=v:!0,z=g==="Tất cả nhóm cơ"||((Q=F.groups)==null?void 0:Q.includes(g));return J&&z});st.useEffect(()=>{if(!T.some(V=>ra(V)==="in-progress"))return;const F=window.setInterval(()=>M(Date.now()),1e3);return()=>window.clearInterval(F)},[T]);function k(F){if(ra(F)!=="in-progress")return pg(Number(F.durationMinutes)||0);const V=new Date(F.startedAt).getTime();return pg(Math.max(0,Math.floor((v-V)/6e4)))}function C(F){var V;if(S(null),ra(F)==="in-progress"&&(e==null?void 0:e.id)===F.id){o();return}(V=F.exercises)!=null&&V.length?r(F.exercises):c()}const U=_?ra(_):"",D=U==="in-progress"&&(e==null?void 0:e.id)===(_==null?void 0:_.id);return f.createElement(f.Fragment,null,f.createElement("section",{className:"history-intro"},f.createElement("div",{className:"eyebrow"},f.createElement(yg,{size:14})," NHẬT KÝ LUYỆN TẬP"),f.createElement("h1",null,"Lịch sử ",f.createElement("span",null,"tập luyện")),f.createElement("p",null,"Xem lại tiến trình, lọc buổi tập và bắt đầu lại chỉ với một chạm.")),f.createElement("section",{className:"history-chart-panel"},f.createElement("div",{className:"history-panel-heading"},f.createElement("div",null,f.createElement("div",{className:"section-kicker"},"TIẾN ĐỘ TUẦN NÀY"),f.createElement("h2",null,"Thời gian tập mỗi ngày")),f.createElement("div",{className:"history-chart-summary"},f.createElement("strong",null,P.reduce((F,V)=>F+V,0)),f.createElement("span",null,"phút"))),f.createElement("div",{className:"history-chart",role:"img","aria-label":"Biểu đồ số phút tập mỗi ngày trong tuần này"},P.map((F,V)=>f.createElement("div",{className:"history-chart-day",key:fg[V]},f.createElement("span",{className:"history-chart-value"},F||""),f.createElement("div",{className:"history-chart-track"},f.createElement("span",{style:{height:`${F?Math.max(F/x*100,8):3}%`}})),f.createElement("span",{className:"history-chart-label"},fg[V])))),f.createElement("p",{className:"history-chart-caption"},y.length," buổi hoàn thành trong tuần này")),f.createElement("section",{className:"history-list-panel"},f.createElement("div",{className:"history-panel-heading"},f.createElement("div",null,f.createElement("div",{className:"section-kicker"},"CÁC BUỔI ĐÃ GHI NHẬN"),f.createElement("h2",null,"Buổi tập của bạn")),f.createElement("span",{className:"history-count"},N.length," buổi")),f.createElement("div",{className:"history-filters"},f.createElement("div",{className:"history-period-filters","aria-label":"Lọc theo thời gian"},[{id:"all",label:"Tất cả"},{id:"week",label:"Tuần này"},{id:"month",label:"Tháng này"}].map(F=>f.createElement("button",{key:F.id,className:u===F.id?"active":"",onClick:()=>d(F.id)},F.label))),f.createElement("label",{className:"history-muscle-filter"},f.createElement("span",null,"Nhóm cơ"),f.createElement("select",{value:g,onChange:F=>m(F.target.value),"aria-label":"Lọc theo nhóm cơ"},f.createElement("option",null,"Tất cả nhóm cơ"),t.map(F=>f.createElement("option",{key:F},F))))),N.length?f.createElement("div",{className:"history-session-list"},N.map(F=>{var Q,ue,$;const V=ra(F),J=V==="in-progress"?"Đang tập":V==="incomplete"?"Làm dở":"Hoàn thành",z=F.exerciseCount||((Q=F.exercises)==null?void 0:Q.length)||0;return f.createElement("button",{className:"history-session-row",key:F.id||`${F.startedAt}-${F.exerciseCount}`,onClick:()=>S(F)},f.createElement("span",{className:`history-status-icon ${V}`},f.createElement(ii,{size:17})),f.createElement("span",{className:"history-session-main"},f.createElement("span",{className:"history-session-title"},F.name||`${((ue=F.groups)==null?void 0:ue[0])||"Buổi tập"} · ${z} bài`),f.createElement("span",{className:"history-session-meta"},mg(ia(F))," · ",(($=F.groups)==null?void 0:$.join(" · "))||"Chưa ghi nhóm cơ")),f.createElement("span",{className:"history-session-stats"},f.createElement("strong",null,k(F)),f.createElement("small",null,z," bài tập")),f.createElement("span",{className:`history-status-badge ${V}`},V==="completed"&&f.createElement(xg,{size:12}),J),f.createElement(ir,{className:"history-session-arrow",size:16}))})):f.createElement("div",{className:"history-empty"},f.createElement(Ir,{size:25}),f.createElement("strong",null,a.length?"Không có buổi tập phù hợp":"Chưa có lịch sử tập"),f.createElement("span",null,a.length?"Thử thay đổi bộ lọc thời gian hoặc nhóm cơ.":"Hoàn thành buổi tập đầu tiên để bắt đầu theo dõi tiến trình."),!a.length&&f.createElement("button",{className:"history-start-button",onClick:c},"Chọn bài tập",f.createElement(ir,{size:15})))),_&&f.createElement("div",{className:"exercise-modal-backdrop",onMouseDown:F=>{F.target===F.currentTarget&&S(null)}},f.createElement("section",{className:"exercise-modal history-detail-modal",role:"dialog","aria-modal":"true","aria-labelledby":"history-detail-title"},f.createElement("button",{className:"exercise-modal-close",onClick:()=>S(null),"aria-label":"Đóng chi tiết buổi tập"},f.createElement(Ws,{size:19})),f.createElement("div",{className:"section-kicker"},"CHI TIẾT BUỔI TẬP"),f.createElement("h2",{id:"history-detail-title"},_.name||((E=_.groups)==null?void 0:E.join(" · "))||"Buổi tập"),f.createElement("div",{className:"history-detail-summary"},f.createElement("span",null,mg(ia(_))),f.createElement("span",null,f.createElement(Ir,{size:14}),k(_)),f.createElement("span",null,f.createElement(ii,{size:14}),_.exerciseCount||((R=_.exercises)==null?void 0:R.length)||0," bài"),f.createElement("span",{className:`history-status-badge ${U}`},U==="in-progress"?"Đang tập":U==="incomplete"?"Làm dở":"Hoàn thành")),f.createElement("div",{className:"history-detail-groups"},(H=_.groups)==null?void 0:H.map(F=>f.createElement("span",{key:F},F))),f.createElement("div",{className:"history-detail-exercises"},(B=_.exercises)!=null&&B.length?_.exercises.map((F,V)=>{var J;return f.createElement("div",{className:"history-detail-exercise",key:`${F.name}-${V}`},f.createElement("span",{className:"dashboard-exercise-number"},String(V+1).padStart(2,"0")),f.createElement("span",null,f.createElement("strong",null,F.name),f.createElement("small",null,F.group||((J=_.groups)==null?void 0:J[0])||"")),f.createElement("span",{className:"history-detail-exercise-meta"},F.sets||"",F.time?` · ${F.time}`:""))}):f.createElement("div",{className:"history-empty-note"},"Buổi tập này không có danh sách bài tập chi tiết.")),f.createElement("button",{className:"modal-save-button",onClick:()=>C(_)},D?f.createElement(Sg,{size:16,fill:"currentColor"}):f.createElement(hd,{size:16}),D?"Tiếp tục buổi tập":"Tập lại buổi này"))))}const Bl=[{id:"chest",label:"Ngực",en:"CHEST",x:50,y:28,side:"front",icon:"◉",exercises:[{name:"Chống đẩy cơ bản",detail:"Ngực · Vai · Tay sau",level:"Cơ bản",sets:"3 hiệp × 10–15 lần",equipment:"Không cần dụng cụ",time:"8 phút"},{name:"Chống đẩy rộng tay",detail:"Ngực ngoài · Vai",level:"Cơ bản",sets:"3 hiệp × 8–12 lần",equipment:"Không cần dụng cụ",time:"7 phút"},{name:"Chống đẩy dốc lên",detail:"Ngực dưới · Tay sau",level:"Dễ",sets:"3 hiệp × 12 lần",equipment:"Ghế hoặc bục thấp",time:"6 phút"},{name:"Chống đẩy gối",detail:"Ngực · Vai · Tay sau",level:"Dễ",sets:"3 hiệp × 8–12 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút"},{name:"Ép ngực nằm với chai nước",detail:"Ngực · Tay sau",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Hai chai nước",time:"7 phút"},{name:"Chống đẩy dốc xuống",detail:"Ngực trên · Vai · Tay sau",level:"Trung bình",sets:"3 hiệp × 6–10 lần",equipment:"Ghế chắc chắn",time:"8 phút",description:"Đặt bàn chân lên bục thấp, hai tay dưới vai. Hạ ngực có kiểm soát rồi đẩy lên, giữ thân người thẳng."},{name:"Chống đẩy nhịp chậm",detail:"Ngực · Vai · Tay sau",level:"Trung bình",sets:"3 hiệp × 6–10 lần",equipment:"Không cần dụng cụ",time:"8 phút",description:"Hạ người trong khoảng ba giây, dừng ngắn rồi đẩy lên bình thường. Giữ bụng siết và lưng thẳng."},{name:"Chống đẩy giữ đáy",detail:"Ngực · Vai · Tay sau",level:"Trung bình",sets:"3 hiệp × 6–8 lần",equipment:"Không cần dụng cụ",time:"8 phút",description:"Hạ người đến vị trí thoải mái, giữ một đến hai giây rồi đẩy lên. Không để hông chùng xuống."},{name:"Chống đẩy tay so le",detail:"Ngực · Tay sau · Core",level:"Trung bình",sets:"3 hiệp × 8 lần mỗi bên",equipment:"Không cần dụng cụ",time:"8 phút",description:"Đặt một tay cao hơn tay kia một chút, thực hiện một lần chống đẩy rồi đổi vị trí tay. Giữ thân người ổn định."},{name:"Chống đẩy tì tường",detail:"Ngực · Vai · Tay sau",level:"Dễ",sets:"3 hiệp × 12–15 lần",equipment:"Bức tường trống",time:"5 phút",description:"Đặt hai tay lên tường ngang ngực, bước chân lùi ra sau. Gập khuỷu tay đưa ngực gần tường rồi đẩy về."},{name:"Chống đẩy tường rộng tay",detail:"Ngực ngoài · Vai",level:"Dễ",sets:"3 hiệp × 12 lần",equipment:"Bức tường trống",time:"5 phút",description:"Đặt tay rộng hơn vai trên tường, gập khuỷu tay để đưa ngực về phía tường rồi đẩy ra. Giữ thân người thẳng."},{name:"Ép ngực đẳng trường",detail:"Ngực · Vai trước",level:"Dễ",sets:"3 hiệp × 20–30 giây",equipment:"Không cần dụng cụ",time:"4 phút",description:"Ép hai lòng bàn tay vào nhau trước ngực, giữ lực đều và thở bình thường trong suốt thời gian giữ."},{name:"Fly ngực nằm với chai nước",detail:"Ngực · Vai trước",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Hai chai nước",time:"7 phút",description:"Nằm ngửa, đưa hai tay lên trên ngực với khuỷu hơi cong. Mở tay sang hai bên trong tầm thoải mái rồi khép lại."},{name:"Ép ngực đứng với khăn",detail:"Ngực · Vai",level:"Dễ",sets:"3 hiệp × 20 giây",equipment:"Khăn tập",time:"4 phút",description:"Giữ khăn trước ngực, kéo hai đầu khăn sang hai bên đồng thời siết ngực. Giữ vai thư giãn và thở đều."},{name:"Chống đẩy một tay tì tường",detail:"Ngực · Vai · Core",level:"Trung bình",sets:"3 hiệp × 6–8 lần mỗi bên",equipment:"Bức tường trống",time:"6 phút",description:"Đứng gần tường, đặt một tay lên tường và tay còn lại sau lưng. Gập rồi duỗi khuỷu tay có kiểm soát, đổi bên."},{name:"Chống đẩy tay hẹp",detail:"Ngực trong · Tay sau",level:"Trung bình",sets:"3 hiệp × 6–10 lần",equipment:"Không cần dụng cụ",time:"8 phút",description:"Đặt hai tay gần nhau dưới ngực nhưng không cần chụm thành hình kim cương. Hạ thân người rồi đẩy lên."},{name:"Chống đẩy gối rộng tay",detail:"Ngực ngoài · Vai",level:"Dễ",sets:"3 hiệp × 10–12 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Chống tay rộng hơn vai và đặt đầu gối trên sàn. Hạ ngực có kiểm soát, giữ lưng thẳng rồi đẩy lên."},{name:"Pullover nằm với chai nước",detail:"Ngực · Lưng trên",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Một chai nước nhẹ",time:"6 phút",description:"Nằm ngửa, giữ chai nước bằng hai tay phía trên ngực. Đưa tay ra sau đầu trong tầm thoải mái rồi kéo về."},{name:"Chống đẩy người nhện",detail:"Ngực · Vai · Core",level:"Trung bình",sets:"3 hiệp × 6–8 lần mỗi bên",equipment:"Không cần dụng cụ",time:"8 phút",description:"Khi hạ người trong tư thế chống đẩy, đưa một gối về phía khuỷu tay cùng bên. Đẩy lên, đưa chân về và đổi bên."},{name:"Chống đẩy dốc lên rộng tay",detail:"Ngực · Vai",level:"Dễ",sets:"3 hiệp × 10–12 lần",equipment:"Bàn hoặc bục chắc chắn",time:"6 phút",description:"Đặt tay rộng hơn vai trên mặt bục chắc chắn, lùi chân để thân người thẳng. Hạ ngực về bục rồi đẩy lên."}]},{id:"shoulders",label:"Vai",en:"SHOULDERS",x:38,y:18,side:"front",icon:"✳",exercises:[{name:"Pike push-up",detail:"Vai · Tay sau",level:"Trung bình",sets:"3 hiệp × 6–10 lần",equipment:"Không cần dụng cụ",time:"8 phút"},{name:"Nâng tay ngang",detail:"Vai giữa",level:"Cơ bản",sets:"3 hiệp × 12–15 lần",equipment:"Chai nước (tùy chọn)",time:"6 phút"},{name:"Chạm vai plank",detail:"Vai · Core",level:"Cơ bản",sets:"3 hiệp × 20 lần",equipment:"Không cần dụng cụ",time:"5 phút"},{name:"Nâng tay trước",detail:"Vai trước",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Chai nước (tùy chọn)",time:"6 phút"},{name:"Xoay ngoài vai nằm nghiêng",detail:"Vai sau · Cơ xoay vai",level:"Dễ",sets:"3 hiệp × 10–12 lần mỗi bên",equipment:"Chai nước nhẹ (tùy chọn)",time:"6 phút"},{name:"Xoay vòng vai nhỏ",detail:"Vai · Cơ quanh khớp vai",level:"Dễ",sets:"3 hiệp × 20 giây mỗi chiều",equipment:"Không cần dụng cụ",time:"4 phút",description:"Dang tay sang hai bên ở tầm thấp và vẽ vòng tròn nhỏ, chậm. Đổi chiều, dừng nếu thấy đau hoặc khó chịu."},{name:"Trượt tay trên tường",detail:"Vai · Lưng trên",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Bức tường trống",time:"5 phút",description:"Tựa lưng vào tường, đặt cẳng tay lên tường rồi trượt tay lên cao trong tầm thoải mái và hạ xuống."},{name:"Wall angel",detail:"Vai sau · Lưng trên",level:"Cơ bản",sets:"3 hiệp × 8–10 lần",equipment:"Bức tường trống",time:"5 phút",description:"Tựa lưng vào tường, đặt tay tạo hình chữ W. Trượt tay lên thành chữ Y rồi trở lại, không cố ép nếu vai căng."},{name:"Nâng tay chữ Y đứng",detail:"Vai · Lưng trên",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Không cần dụng cụ",time:"5 phút",description:"Đứng thẳng, nâng hai tay chếch lên tạo hình chữ Y, ngón cái hướng lên. Hạ tay chậm và tránh nhún vai."},{name:"Nâng tay chữ T nằm sấp",detail:"Vai sau · Lưng trên",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm sấp, dang hai tay sang ngang thành chữ T và nâng nhẹ khỏi sàn. Siết nhẹ bả vai rồi hạ xuống."},{name:"Nâng tay chữ W nằm sấp",detail:"Vai sau · Lưng trên",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm sấp, gập khuỷu tay tạo hình chữ W. Nâng nhẹ khuỷu tay và bàn tay, siết bả vai rồi hạ xuống."},{name:"Dang tay sau với chai nước",detail:"Vai sau · Lưng trên",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Hai chai nước nhẹ",time:"6 phút",description:"Gập hông nhẹ, giữ lưng trung lập và cầm chai nước. Dang tay sang hai bên rồi hạ xuống chậm."},{name:"Nâng tay chéo chữ X",detail:"Vai · Lưng trên",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Không cần dụng cụ",time:"5 phút",description:"Đứng thẳng, lần lượt nâng một tay chếch lên trên và tay kia chếch xuống dưới thành hình chữ X, rồi đổi bên."},{name:"Đẩy vai với chai nước",detail:"Vai trước · Vai giữa · Tay sau",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Hai chai nước nhẹ",time:"7 phút",description:"Đưa chai nước lên ngang vai, lòng bàn tay hướng về trước. Đẩy lên cao trong tầm thoải mái rồi hạ về."},{name:"Đẩy vai luân phiên",detail:"Vai · Core",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Hai chai nước nhẹ",time:"7 phút",description:"Giữ chai nước ngang vai, lần lượt đẩy từng tay lên cao. Siết bụng để hạn chế nghiêng người."},{name:"Giữ tư thế Pike",detail:"Vai · Tay sau · Core",level:"Trung bình",sets:"3 hiệp × 20–30 giây",equipment:"Không cần dụng cụ",time:"5 phút",description:"Chống tay và chân xuống sàn, nâng hông thành chữ V ngược. Giữ vai hoạt động và phân bố lực đều hai tay."},{name:"Plank lên xuống",detail:"Vai · Tay sau · Core",level:"Trung bình",sets:"3 hiệp × 8 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"7 phút",description:"Từ plank cẳng tay, lần lượt chống từng tay lên thành plank cao rồi hạ xuống. Giữ hông ít xoay nhất có thể."},{name:"Chống đẩy bả vai",detail:"Vai · Lưng trên · Core",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Không cần dụng cụ",time:"6 phút",description:"Vào tư thế plank cao, giữ khuỷu tay thẳng. Hạ ngực nhẹ giữa hai vai rồi đẩy bả vai ra xa nhau."},{name:"Kéo khăn qua đầu",detail:"Vai · Lưng trên",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Khăn tập",time:"5 phút",description:"Giữ khăn với hai tay rộng, nâng qua đầu rồi đưa ra sau trong tầm vai thoải mái. Giữ khuỷu tay mềm và không ép quá mức."},{name:"Giữ tay chữ T",detail:"Vai giữa · Vai sau",level:"Dễ",sets:"3 hiệp × 15–20 giây",equipment:"Không cần dụng cụ",time:"4 phút",description:"Dang tay ngang vai, lòng bàn tay hướng xuống và giữ tư thế. Thả lỏng cổ, thở đều, hạ tay nếu mỏi."}]},{id:"arms",label:"Tay",en:"ARMS",x:31,y:29,side:"front",icon:"↗",exercises:[{name:"Dip với ghế",detail:"Tay sau · Vai",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Ghế chắc chắn",time:"7 phút"},{name:"Curl tay với chai nước",detail:"Tay trước",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Chai nước",time:"6 phút"},{name:"Chống đẩy kim cương",detail:"Tay sau · Ngực",level:"Trung bình",sets:"3 hiệp × 6–10 lần",equipment:"Không cần dụng cụ",time:"8 phút"},{name:"Duỗi tay sau qua đầu",detail:"Tay sau",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Một chai nước",time:"6 phút"},{name:"Cuốn búa với chai nước",detail:"Tay trước · Cẳng tay",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Hai chai nước",time:"6 phút"},{name:"Đá tay sau với chai nước",detail:"Tay sau",level:"Cơ bản",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Một chai nước nhẹ",time:"6 phút",description:"Gập người nhẹ, giữ khuỷu tay sát thân. Duỗi cẳng tay ra sau rồi gập lại chậm, không vung vai."},{name:"Curl tay tập trung",detail:"Tay trước",level:"Cơ bản",sets:"3 hiệp × 10–12 lần mỗi bên",equipment:"Chai nước",time:"6 phút",description:"Ngồi vững, tựa khuỷu tay vào mặt trong đùi. Cuốn chai nước lên gần vai rồi hạ xuống có kiểm soát."},{name:"Curl tay ngược",detail:"Cẳng tay · Tay trước",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Hai chai nước nhẹ",time:"6 phút",description:"Cầm chai nước với lòng bàn tay hướng xuống. Gập khuỷu tay đưa chai lên rồi hạ chậm, giữ cổ tay thẳng."},{name:"Cuốn cổ tay",detail:"Cẳng tay",level:"Dễ",sets:"3 hiệp × 15 lần",equipment:"Chai nước nhẹ",time:"5 phút",description:"Ngồi, đặt cẳng tay lên đùi và để cổ tay vượt mép gối. Cuốn cổ tay lên rồi hạ xuống nhẹ nhàng."},{name:"Duỗi cổ tay ngược",detail:"Cẳng tay · Cổ tay",level:"Dễ",sets:"3 hiệp × 12 lần",equipment:"Chai nước nhẹ",time:"5 phút",description:"Đặt cẳng tay lên đùi, lòng bàn tay úp. Nâng mu bàn tay lên trong tầm thoải mái rồi hạ từ từ."},{name:"Giữ cuốn tay đẳng trường",detail:"Tay trước · Cẳng tay",level:"Dễ",sets:"3 hiệp × 20 giây mỗi bên",equipment:"Chai nước nhẹ",time:"5 phút",description:"Giữ chai nước khi khuỷu tay gập khoảng 90 độ. Giữ thân người yên và đổi tay sau mỗi lượt."},{name:"Duỗi tay sau nằm với chai nước",detail:"Tay sau",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Hai chai nước nhẹ",time:"6 phút",description:"Nằm ngửa, giữ chai nước phía trên vai. Gập khuỷu để hạ chai cạnh đầu rồi duỗi tay trở lại."},{name:"Cuốn tay kháng lực bằng khăn",detail:"Tay trước · Cẳng tay",level:"Dễ",sets:"3 hiệp × 15–20 giây",equipment:"Khăn tập",time:"5 phút",description:"Đứng lên giữa khăn và giữ hai đầu khăn. Kéo tay lên trong khi chân tạo lực cản nhẹ, giữ khuỷu sát thân."},{name:"Duỗi tay sau tì tường",detail:"Tay sau · Vai",level:"Dễ",sets:"3 hiệp × 10–12 lần",equipment:"Bức tường trống",time:"5 phút",description:"Đứng cách tường một bước, đặt hai tay lên tường ngang trán. Gập khuỷu đưa người về trước rồi đẩy ra."},{name:"Curl tay chéo thân",detail:"Tay trước · Cẳng tay",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Hai chai nước nhẹ",time:"6 phút",description:"Cầm chai nước, lòng bàn tay hướng vào trong. Cuốn tay chéo về phía vai đối diện rồi hạ chậm."},{name:"Curl Zottman với chai nước",detail:"Tay trước · Cẳng tay",level:"Trung bình",sets:"3 hiệp × 8–10 lần",equipment:"Hai chai nước nhẹ",time:"7 phút",description:"Cuốn chai lên với lòng bàn tay hướng lên, xoay cổ tay hướng xuống ở đỉnh rồi hạ chậm. Dùng tải nhẹ."},{name:"Duỗi một tay sau qua đầu",detail:"Tay sau",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Một chai nước nhẹ",time:"6 phút",description:"Cầm một chai nước trên đầu bằng một tay, gập khuỷu hạ chai sau đầu rồi duỗi tay lên. Giữ khuỷu ổn định."},{name:"Kẹp khăn trước ngực",detail:"Tay trước · Ngực",level:"Dễ",sets:"3 hiệp × 20 giây",equipment:"Khăn tập",time:"4 phút",description:"Giữ khăn trước ngực, kéo hai đầu khăn ra ngoài trong khi vẫn giữ khuỷu gập. Duy trì lực vừa phải và thở đều."},{name:"Chống đẩy tay hẹp vào tường",detail:"Tay sau · Ngực",level:"Dễ",sets:"3 hiệp × 12 lần",equipment:"Bức tường trống",time:"5 phút",description:"Đặt hai tay gần nhau trên tường ngang ngực. Gập khuỷu tay sát thân để đưa người về phía tường rồi đẩy ra."},{name:"Gập cổ tay với khăn",detail:"Cẳng tay · Cổ tay",level:"Dễ",sets:"3 hiệp × 12 lần",equipment:"Khăn tập",time:"5 phút",description:"Nắm khăn bằng hai tay và kéo nhẹ hai đầu ngược chiều nhau. Gập rồi duỗi cổ tay có kiểm soát, không giật mạnh."}]},{id:"core",label:"Bụng & Core",en:"CORE",x:50,y:35,side:"front",icon:"▦",exercises:[{name:"Plank cơ bản",detail:"Bụng · Core toàn thân",level:"Cơ bản",sets:"3 hiệp × 30–45 giây",equipment:"Không cần dụng cụ",time:"5 phút"},{name:"Gập bụng",detail:"Cơ bụng trên",level:"Cơ bản",sets:"3 hiệp × 15 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút"},{name:"Dead bug",detail:"Core sâu · Lưng dưới",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút"},{name:"Plank nghiêng",detail:"Cơ liên sườn · Core",level:"Trung bình",sets:"3 hiệp × 20–30 giây mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"6 phút"},{name:"Nâng gối co bụng",detail:"Bụng dưới · Core",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút"},{name:"Gập bụng đạp xe",detail:"Bụng · Cơ liên sườn",level:"Cơ bản",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"7 phút",description:"Nằm ngửa, đưa khuỷu tay về phía gối đối diện trong khi duỗi chân còn lại. Xoay từ thân người, không kéo cổ."},{name:"Gập bụng ngược",detail:"Bụng dưới · Core",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm ngửa, co gối và kéo gối về phía ngực bằng cơ bụng. Hạ chân chậm, tránh đung đưa."},{name:"Chạm mũi chân",detail:"Bụng trên · Core",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm ngửa, nâng chân hướng lên trên. Nâng vai và đưa tay về phía mũi chân, sau đó hạ vai từ từ."},{name:"Chạm gót nằm ngửa",detail:"Cơ liên sườn · Bụng",level:"Dễ",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm ngửa co gối, nâng nhẹ vai khỏi sàn. Nghiêng người lần lượt chạm tay vào gót chân hai bên."},{name:"Đá chân nhỏ",detail:"Bụng dưới · Core",level:"Cơ bản",sets:"3 hiệp × 20 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm ngửa, siết bụng và luân phiên nâng hạ hai chân trong tầm kiểm soát. Giữ lưng dưới áp nhẹ xuống sàn."},{name:"Đá chân cắt kéo",detail:"Bụng dưới · Đùi trước",level:"Cơ bản",sets:"3 hiệp × 20 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm ngửa, nâng chân khỏi sàn và luân phiên bắt chéo chân. Giữ chuyển động nhỏ, dừng nếu lưng dưới khó chịu."},{name:"Xoay thân ngồi",detail:"Cơ liên sườn · Core",level:"Cơ bản",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Không cần dụng cụ",time:"6 phút",description:"Ngồi co gối, ngả nhẹ thân người với lưng thẳng. Xoay vai sang hai bên có kiểm soát, không vặn mạnh vùng lưng."},{name:"Mountain climber",detail:"Core · Vai · Tim mạch",level:"Trung bình",sets:"3 hiệp × 20 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút",description:"Vào tư thế plank cao, lần lượt kéo gối về phía ngực. Giữ vai trên cổ tay và điều chỉnh tốc độ phù hợp."},{name:"Mountain climber chéo",detail:"Cơ liên sườn · Core · Vai",level:"Trung bình",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút",description:"Từ plank cao, đưa gối chéo về phía khuỷu tay đối diện rồi đổi bên. Giữ thân người ổn định."},{name:"Hollow hold",detail:"Bụng · Core sâu",level:"Trung bình",sets:"3 hiệp × 15–25 giây",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm ngửa, siết bụng và nâng nhẹ vai cùng chân khỏi sàn. Co gối để giảm độ khó, giữ lưng dưới áp sàn."},{name:"Co gối ngồi",detail:"Bụng dưới · Core",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Ngồi hơi ngả người, chống tay nhẹ phía sau. Co hai gối về ngực rồi duỗi ra mà không để chân chạm sàn."},{name:"Gập bụng nghiêng đứng",detail:"Cơ liên sườn · Core",level:"Dễ",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Không cần dụng cụ",time:"5 phút",description:"Đứng thẳng, đặt tay sau đầu. Nâng gối sang bên và hạ khuỷu tay cùng phía về gần nhau, rồi đổi bên."},{name:"Bear plank giữ tĩnh",detail:"Core · Vai · Đùi",level:"Cơ bản",sets:"3 hiệp × 20–30 giây",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Ở tư thế bốn điểm, nâng đầu gối khỏi sàn vài centimet. Giữ lưng phẳng, bụng siết và thở đều."},{name:"Plank kéo gối về khuỷu",detail:"Bụng · Cơ liên sườn · Vai",level:"Trung bình",sets:"3 hiệp × 8 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút",description:"Từ plank cao, đưa một gối về phía khuỷu cùng bên rồi trở lại. Giữ hông ổn định và đổi bên."},{name:"Plank chạm đầu gối",detail:"Core · Vai",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Giữ tư thế plank cao, lần lượt hạ một gối chạm nhẹ sàn rồi nâng lên. Siết bụng để giữ lưng trung lập."},{name:"Gập bụng chữ V co gối",detail:"Bụng · Core",level:"Trung bình",sets:"3 hiệp × 8–10 lần",equipment:"Thảm tập (tùy chọn)",time:"7 phút",description:"Ngồi ngả nhẹ, đồng thời nâng thân và kéo gối về phía ngực. Co gối để kiểm soát động tác và giữ thăng bằng."}]},{id:"legs",label:"Chân",en:"LEGS",x:43,y:61,side:"front",icon:"⌁",exercises:[{name:"Squat cơ bản",detail:"Đùi trước · Mông",level:"Cơ bản",sets:"3 hiệp × 12–15 lần",equipment:"Không cần dụng cụ",time:"8 phút"},{name:"Lunge tại chỗ",detail:"Đùi · Mông · Thăng bằng",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Không cần dụng cụ",time:"8 phút"},{name:"Glute bridge",detail:"Mông · Đùi sau",level:"Cơ bản",sets:"3 hiệp × 15 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút"},{name:"Ngồi dựa tường",detail:"Đùi trước · Mông",level:"Cơ bản",sets:"3 hiệp × 30–45 giây",equipment:"Bức tường trống",time:"6 phút"},{name:"Nhón gót đứng",detail:"Bắp chân",level:"Cơ bản",sets:"3 hiệp × 15 lần",equipment:"Không cần dụng cụ",time:"5 phút"},{name:"Sumo squat",detail:"Đùi trong · Mông",level:"Cơ bản",sets:"3 hiệp × 12–15 lần",equipment:"Không cần dụng cụ",time:"7 phút",description:"Đứng rộng hơn vai, mũi chân hướng chéo ra ngoài. Hạ hông giữa hai chân rồi đứng lên, giữ gối cùng hướng mũi chân."},{name:"Squat nhún ngắn",detail:"Đùi trước · Mông",level:"Trung bình",sets:"3 hiệp × 12 lần",equipment:"Không cần dụng cụ",time:"7 phút",description:"Hạ xuống tư thế squat vừa phải rồi nhún lên xuống trong biên độ nhỏ. Giữ gót chân trên sàn và lưng trung lập."},{name:"Lunge lùi",detail:"Đùi · Mông · Thăng bằng",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút",description:"Bước một chân ra sau, hạ người trong tầm thoải mái rồi đẩy chân trước để đứng lên. Đổi bên và giữ thân người thẳng."},{name:"Lunge ngang",detail:"Đùi trong · Mông",level:"Cơ bản",sets:"3 hiệp × 8–10 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút",description:"Bước rộng sang một bên, đẩy hông ra sau và gập gối chân bước. Chân còn lại duỗi thoải mái, rồi đẩy về giữa."},{name:"Split squat tại chỗ",detail:"Đùi trước · Mông",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút",description:"Đứng hai chân trước sau, hạ hông thẳng xuống trong tầm kiểm soát rồi đứng lên. Giữ bàn chân trước ổn định."},{name:"Bước lên bục thấp",detail:"Đùi · Mông · Bắp chân",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Bục thấp chắc chắn",time:"7 phút",description:"Bước một chân lên bục thấp chắc chắn, đẩy người đứng lên rồi bước xuống chậm. Đổi chân dẫn và giữ bục không trượt."},{name:"Glute bridge một chân",detail:"Mông · Đùi sau · Core",level:"Trung bình",sets:"3 hiệp × 8–10 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"7 phút",description:"Nằm ngửa co một gối, chân kia nâng nhẹ. Siết mông nâng hông, giữ hông cân bằng rồi hạ xuống."},{name:"Đá chân sau",detail:"Mông · Đùi sau",level:"Dễ",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Ở tư thế bốn điểm, siết mông đưa một chân ra sau và lên nhẹ, giữ gối cong. Hạ xuống có kiểm soát rồi đổi bên."},{name:"Mở gối ngang",detail:"Mông bên · Hông",level:"Dễ",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Ở tư thế bốn điểm, giữ gối gập và mở một chân sang bên trong tầm thoải mái. Giữ hông ổn định rồi đổi bên."},{name:"Nâng chân nằm nghiêng",detail:"Mông bên · Đùi ngoài",level:"Dễ",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm nghiêng, duỗi chân trên và nâng lên vừa phải rồi hạ chậm. Giữ mũi chân hướng về trước, đổi bên."},{name:"Nhón gót một chân",detail:"Bắp chân · Cổ chân",level:"Cơ bản",sets:"3 hiệp × 10–12 lần mỗi bên",equipment:"Ghế hoặc tường để vịn",time:"5 phút",description:"Đứng một chân, vịn nhẹ để giữ thăng bằng. Nâng gót lên rồi hạ xuống chậm, đổi chân sau mỗi hiệp."},{name:"Đi bộ gót chân nâng",detail:"Bắp chân · Cổ chân",level:"Dễ",sets:"3 hiệp × 20 bước",equipment:"Không cần dụng cụ",time:"5 phút",description:"Đi những bước ngắn với gót chân nâng khỏi sàn, giữ người thẳng và bước trong không gian an toàn."},{name:"Cuộn gân kheo bằng bước chân",detail:"Đùi sau · Mông",level:"Trung bình",sets:"3 hiệp × 6–8 lần",equipment:"Thảm tập (tùy chọn)",time:"7 phút",description:"Nằm ngửa co gối, nâng hông nhẹ. Từ từ bước từng gót chân ra xa rồi bước về, dừng nếu mất kiểm soát."},{name:"Hip hinge một chân",detail:"Đùi sau · Mông · Thăng bằng",level:"Trung bình",sets:"3 hiệp × 8 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút",description:"Đứng một chân, hơi gập gối và đẩy hông ra sau khi thân nghiêng về trước. Trở lại bằng cách siết mông, đổi bên."},{name:"Clamshell mở gối",detail:"Mông bên · Hông",level:"Dễ",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm nghiêng, co gối và giữ hai bàn chân chạm nhau. Mở gối trên lên rồi hạ chậm, không xoay hông ra sau."},{name:"Squat giữ tĩnh",detail:"Đùi trước · Mông · Core",level:"Cơ bản",sets:"3 hiệp × 20–30 giây",equipment:"Không cần dụng cụ",time:"5 phút",description:"Hạ vào tư thế squat thoải mái và giữ, đầu gối hướng cùng mũi chân. Đứng lên nếu tư thế gây đau hoặc mất ổn định."}]},{id:"back",label:"Lưng",en:"BACK",x:50,y:34,side:"back",icon:"↔",exercises:[{name:"Superman hold",detail:"Lưng dưới · Mông",level:"Cơ bản",sets:"3 hiệp × 20–30 giây",equipment:"Thảm tập (tùy chọn)",time:"6 phút"},{name:"Bird dog",detail:"Lưng · Core · Thăng bằng",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút"},{name:"Reverse snow angel",detail:"Lưng trên · Vai sau",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Không cần dụng cụ",time:"6 phút"},{name:"Gập hông không tạ",detail:"Lưng dưới · Đùi sau · Mông",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Không cần dụng cụ",time:"6 phút"},{name:"Nâng tay chữ Y-T-W",detail:"Lưng trên · Vai sau",level:"Cơ bản",sets:"3 hiệp × 8 vòng",equipment:"Thảm tập (tùy chọn)",time:"7 phút"},{name:"Prone cobra",detail:"Lưng trên · Vai sau",level:"Dễ",sets:"3 hiệp × 15–20 giây",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm sấp, tay dọc thân và lòng bàn tay hướng xuống. Nâng nhẹ ngực, xoay vai mở ra và siết bả vai."},{name:"Bơi trên sàn",detail:"Lưng trên · Lưng dưới",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm sấp, nâng nhẹ tay và chân đối diện rồi đổi bên như động tác bơi. Giữ cổ trung lập và chuyển động nhỏ."},{name:"Nâng tay chữ W",detail:"Lưng trên · Vai sau",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm sấp, gập khuỷu tạo chữ W và nâng nhẹ tay khỏi sàn. Siết bả vai rồi hạ xuống chậm."},{name:"Nâng tay chữ Y",detail:"Lưng trên · Vai sau",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm sấp với tay chếch qua đầu tạo chữ Y. Nâng tay nhẹ khỏi sàn, giữ cổ thư giãn rồi hạ xuống."},{name:"Nâng tay chữ T",detail:"Lưng trên · Vai sau",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm sấp, dang tay sang ngang thành chữ T. Nâng nhẹ tay và siết bả vai, tránh nhún vai về phía tai."},{name:"Superman kéo khuỷu",detail:"Lưng trên · Lưng dưới",level:"Cơ bản",sets:"3 hiệp × 10 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm sấp, nâng nhẹ ngực và tay. Kéo khuỷu về phía hông như động tác chèo rồi duỗi tay ra trước."},{name:"Kéo khăn ngồi",detail:"Lưng giữa · Tay trước",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Khăn tập",time:"6 phút",description:"Ngồi duỗi chân, vòng khăn quanh bàn chân và giữ hai đầu. Kéo khuỷu về sau trong khi khăn tạo lực cản nhẹ."},{name:"Kéo ba lô cúi người",detail:"Lưng giữa · Tay trước",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Ba lô nhẹ",time:"7 phút",description:"Gập hông với lưng trung lập, cầm ba lô nhẹ và kéo về phía bụng. Hạ xuống chậm, không giật người."},{name:"Kéo ba lô một tay",detail:"Lưng giữa · Tay trước",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Ba lô nhẹ · Ghế chắc chắn",time:"7 phút",description:"Một tay chống lên ghế chắc chắn, tay kia kéo ba lô nhẹ về phía hông. Giữ lưng ổn định rồi đổi bên."},{name:"Kéo khăn đẳng trường",detail:"Lưng giữa · Vai sau",level:"Dễ",sets:"3 hiệp × 20 giây",equipment:"Khăn tập",time:"5 phút",description:"Giữ khăn trước ngực, kéo hai đầu ra ngoài và đồng thời đưa khuỷu tay ra sau. Siết bả vai, giữ nhịp thở đều."},{name:"Kéo khuỷu nằm sấp",detail:"Lưng trên · Vai sau",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm sấp, đặt tay cạnh đầu. Kéo khuỷu về phía hông và siết bả vai, sau đó duỗi tay về trước."},{name:"Mèo-bò",detail:"Lưng · Core · Độ linh hoạt",level:"Dễ",sets:"3 hiệp × 8–10 lần",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Ở tư thế bốn điểm, luân phiên cong lưng lên và hạ bụng nhẹ xuống. Di chuyển chậm theo nhịp thở, không ép biên độ."},{name:"Ép bả vai đứng",detail:"Lưng giữa · Vai sau",level:"Dễ",sets:"3 hiệp × 12 lần",equipment:"Không cần dụng cụ",time:"5 phút",description:"Đứng thẳng, kéo hai bả vai nhẹ về phía nhau và giữ thoáng chốc rồi thả lỏng. Không ưỡn lưng quá mức."},{name:"Trượt tường cho lưng trên",detail:"Lưng trên · Vai",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Bức tường trống",time:"5 phút",description:"Tựa lưng vào tường, giữ tay áp tường trong khả năng. Trượt tay lên xuống chậm, không cố nếu vai bị đau."},{name:"Kéo chai nước cúi người",detail:"Lưng giữa · Tay trước",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Hai chai nước",time:"6 phút",description:"Gập hông nhẹ, giữ lưng thẳng và cầm chai nước. Kéo khuỷu tay về phía sau rồi hạ chai xuống có kiểm soát."},{name:"Tư thế em bé thư giãn lưng",detail:"Lưng · Hông · Độ linh hoạt",level:"Dễ",sets:"3 hiệp × 20–30 giây",equipment:"Thảm tập (tùy chọn)",time:"4 phút",description:"Quỳ gối, từ từ đưa hông về gót chân và vươn tay về trước trong tầm thoải mái. Thở chậm, không ép nếu đau gối."}]}],nT=[{label:"Tổng quan",icon:l_},{label:"Chọn bài tập",icon:ii},{label:"Lịch sử tập",icon:yg},{label:"Trang phục",icon:Eg}],iT={"Chống đẩy cơ bản":"Hạ thân người bằng cách gập khuỷu tay, sau đó đẩy lên trở lại. Giữ cơ thể thành một đường thẳng và siết bụng trong suốt động tác.","Chống đẩy rộng tay":"Thực hiện chống đẩy với hai tay đặt rộng hơn vai. Hạ ngực có kiểm soát và tránh để khuỷu tay mở quá rộng.","Chống đẩy dốc lên":"Đặt hai tay lên ghế hoặc bục chắc chắn, giữ thân người thẳng rồi hạ ngực về phía điểm tựa trước khi đẩy lên.","Chống đẩy gối":"Chống hai tay và đầu gối xuống sàn, giữ lưng thẳng rồi hạ ngực về phía sàn và đẩy người lên. Siết bụng để tránh võng lưng.","Ép ngực nằm với chai nước":"Nằm ngửa, giữ chai nước trên ngực với khuỷu tay gập nhẹ. Đẩy hai tay lên rồi hạ chậm về hai bên ngực.","Pike push-up":"Bắt đầu ở tư thế chữ V ngược, gập khuỷu tay để đưa đầu về gần sàn rồi đẩy người trở lại. Giữ hông cao và chuyển động có kiểm soát.","Nâng tay ngang":"Đứng thẳng, nâng hai tay sang ngang đến ngang vai rồi từ từ hạ xuống. Có thể dùng chai nước nhẹ và tránh nhún vai.","Chạm vai plank":"Ở tư thế plank cao, lần lượt chạm tay vào vai đối diện. Siết bụng và hạn chế xoay hông khi đổi bên.","Nâng tay trước":"Đứng thẳng, nâng hai tay ra trước đến ngang vai rồi hạ xuống chậm. Dùng chai nước nhẹ nếu phù hợp và không ngả người.","Xoay ngoài vai nằm nghiêng":"Nằm nghiêng, giữ khuỷu tay sát thân và gập 90 độ. Xoay cẳng tay lên nhẹ nhàng rồi hạ xuống, dùng tải rất nhẹ hoặc không tải.","Dip với ghế":"Chống tay lên ghế chắc chắn phía sau, gập khuỷu tay để hạ người rồi đẩy lên. Giữ vai ổn định và không hạ quá sâu.","Curl tay với chai nước":"Giữ khuỷu tay sát thân, cuốn chai nước về phía vai rồi hạ xuống chậm rãi mà không đung đưa người.","Chống đẩy kim cương":"Đặt hai tay gần nhau dưới ngực, tạo hình kim cương bằng ngón cái và ngón trỏ. Hạ người có kiểm soát rồi đẩy lên.","Duỗi tay sau qua đầu":"Cầm một chai nước bằng hai tay phía trên đầu, gập khuỷu tay để hạ chai ra sau rồi duỗi tay trở lại. Giữ khuỷu tay hướng về trước.","Cuốn búa với chai nước":"Đứng thẳng, giữ chai nước với lòng bàn tay hướng vào nhau. Gập khuỷu tay đưa chai lên rồi hạ xuống từ từ.","Plank cơ bản":"Chống cẳng tay và mũi chân, giữ thân người thẳng, siết bụng và mông. Dừng lại nếu lưng dưới bị võng hoặc đau.","Gập bụng":"Nằm ngửa, gập gối và nâng nhẹ vai khỏi sàn bằng cơ bụng. Không kéo cổ và hạ người xuống từ từ.","Dead bug":"Nằm ngửa, giữ lưng dưới áp nhẹ xuống sàn rồi duỗi tay và chân đối diện. Trở về tư thế ban đầu và đổi bên.","Plank nghiêng":"Chống một cẳng tay, xếp chân và nâng hông để thân người tạo thành đường thẳng. Giữ vai ổn định, sau đó đổi bên.","Nâng gối co bụng":"Nằm ngửa, gập gối và nâng chân về phía thân người bằng cách siết bụng. Hạ chân chậm, giữ lưng dưới áp nhẹ xuống sàn.","Squat cơ bản":"Đứng rộng bằng vai, đẩy hông ra sau và gập gối để hạ người. Giữ ngực mở, đầu gối hướng cùng chiều mũi chân rồi đứng lên.","Lunge tại chỗ":"Bước một chân lên trước, hạ hông đến khi hai gối gập thoải mái rồi đẩy về vị trí ban đầu. Giữ thân người vững và đổi bên.","Glute bridge":"Nằm ngửa co gối, siết mông để nâng hông đến khi thân người thẳng từ vai đến gối, sau đó hạ xuống có kiểm soát.","Ngồi dựa tường":"Tựa lưng vào tường, bước chân ra trước rồi trượt xuống đến tư thế ngồi thoải mái. Giữ đầu gối trên cổ chân và lưng áp tường.","Nhón gót đứng":"Đứng thẳng, bám nhẹ vào điểm tựa nếu cần. Nâng gót lên cao, giữ thoáng chốc rồi hạ xuống có kiểm soát.","Superman hold":"Nằm sấp, siết cơ lưng và mông để nâng nhẹ tay cùng chân khỏi sàn. Giữ cổ trung lập, không cố ưỡn quá mức.","Bird dog":"Ở tư thế bốn điểm, duỗi tay và chân đối diện trong khi giữ lưng và hông ổn định. Trở về chậm rồi đổi bên.","Reverse snow angel":"Nằm sấp, nâng nhẹ tay khỏi sàn và quét tay từ cạnh hông lên qua đầu rồi trở lại. Giữ vai thư giãn và chuyển động chậm.","Gập hông không tạ":"Đứng chân rộng bằng hông, đẩy hông ra sau và hơi gập gối trong khi giữ lưng trung lập. Siết mông để đứng thẳng trở lại.","Nâng tay chữ Y-T-W":"Nằm sấp, lần lượt đưa tay thành hình chữ Y, T và W, nâng nhẹ khỏi sàn. Giữ cổ thư giãn và siết nhẹ vùng lưng trên."},gh=[{id:"tee-shorts",label:"Áo thun trắng · Quần đùi trắng"},{id:"tank-shorts",label:"Áo ba lỗ · Quần đùi"},{id:"sport-joggers",label:"Áo thể thao · Quần dài"}],gg="fitbody-workout-history",vh="fitbody-active-session",Ks=4;function _h(a){return`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,"0")}-${String(a.getDate()).padStart(2,"0")}`}function rT(a){const e=new Date,t=a.filter(g=>(g.status||"completed")==="completed"&&g.completedAt&&!Number.isNaN(new Date(g.completedAt).getTime())).sort((g,m)=>new Date(m.completedAt)-new Date(g.completedAt)),r=new Date(e.getFullYear(),e.getMonth(),e.getDate()-(e.getDay()+6)%7),o=t.filter(g=>{const m=new Date(g.completedAt);return m>=r&&m<=e}),c=new Set(t.map(g=>_h(new Date(g.completedAt)))),u=new Date(e.getFullYear(),e.getMonth(),e.getDate());c.has(_h(u))||u.setDate(u.getDate()-1);let d=0;for(;c.has(_h(u));)d+=1,u.setDate(u.getDate()-1);return{weeklyGoal:Ks,sessionsThisWeek:o.length,minutesThisWeek:o.reduce((g,m)=>g+(Number(m.durationMinutes)||0),0),streak:d,lastSession:t[0]||null}}function aT(){const[a,e]=st.useState("chest"),[t,r]=st.useState(()=>JSON.parse(localStorage.getItem("fitbody-user")||"null")),[o,c]=st.useState(!1),[u,d]=st.useState("login"),[g,m]=st.useState(!1),[_,S]=st.useState(()=>localStorage.getItem("fitbody-2fa")==="true"),[v,M]=st.useState(()=>JSON.parse(localStorage.getItem("fitbody-linked-accounts")||'["Google"]')),[T,P]=st.useState(()=>{const te=localStorage.getItem("fitbody-outfit-style-v2");return gh.some(Je=>Je.id===te)?te:gh[0].id}),[x,y]=st.useState(""),[N,k]=st.useState(()=>JSON.parse(localStorage.getItem("fitbody-workout")||"[]")),[C,U]=st.useState(()=>JSON.parse(localStorage.getItem(gg)||"[]")),[D,E]=st.useState(()=>JSON.parse(localStorage.getItem(vh)||"null")),[R,H]=st.useState(""),[B,F]=st.useState(null),[V,J]=st.useState(!1),[z,Q]=st.useState("Tổng quan"),[ue,$]=st.useState("Tổng quan"),[j,K]=st.useState("Tất cả"),Z=Bl.find(te=>te.id===a)||Bl[0],I=st.useMemo(()=>rT(C),[C]),ne=st.useMemo(()=>Z.exercises.filter(te=>{const Je=`${te.name} ${te.detail} ${te.equipment}`.toLowerCase().includes(x.toLowerCase()),ot=j==="Tất cả"||te.level===j;return Je&&ot}),[Z,x,j]);st.useEffect(()=>{localStorage.setItem("fitbody-workout",JSON.stringify(N))},[N]),st.useEffect(()=>{localStorage.setItem(gg,JSON.stringify(C))},[C]),st.useEffect(()=>{D?localStorage.setItem(vh,JSON.stringify(D)):localStorage.removeItem(vh)},[D]),st.useEffect(()=>{localStorage.setItem("fitbody-outfit-style-v2",T)},[T]),st.useEffect(()=>{if(!R)return;const te=setTimeout(()=>H(""),2400);return()=>clearTimeout(te)},[R]),st.useEffect(()=>{t?localStorage.setItem("fitbody-user",JSON.stringify(t)):localStorage.removeItem("fitbody-user")},[t]),st.useEffect(()=>{localStorage.setItem("fitbody-2fa",String(_))},[_]),st.useEffect(()=>{localStorage.setItem("fitbody-linked-accounts",JSON.stringify(v))},[v]),st.useEffect(()=>{if(!B&&!V&&!o)return;function te(Je){Je.key==="Escape"&&(F(null),c(!1),V&&(J(!1),Q(ue)))}return document.addEventListener("keydown",te),()=>document.removeEventListener("keydown",te)},[B,V,ue,o]);function Ce(){J(!1),Q(ue)}function re(te){const Je=N.some(ot=>ot.name===te.name);k(Je?N.filter(ot=>ot.name!==te.name):[...N,{...te,group:Z.label}]),H(Je?"Đã xóa khỏi danh sách tập":"Đã thêm vào danh sách tập")}function ve(te=N){if(D){Q("Tổng quan"),H("Bạn đang có một buổi tập dở. Hãy hoàn thành hoặc hủy buổi đó trước nhé.");return}if(!te.length){Q("Chọn bài tập");return}const Je=Date.now(),ot=`${Je}`,gt=te.map(Zt=>({...Zt})),vt=[...new Set(gt.map(Zt=>Zt.group).filter(Boolean))];E({id:ot,startedAt:Je,exercises:gt,groups:vt}),U(Zt=>[{id:ot,name:vt[0]?`Buổi tập ${vt.join(" · ")}`:"Buổi tập cá nhân",status:"in-progress",startedAt:new Date(Je).toISOString(),durationMinutes:0,exerciseCount:gt.length,exercises:gt,groups:vt},...Zt]),Q("Tổng quan")}function Se(){if(!D)return;const te=new Date().toISOString(),Je=Math.max(1,Math.round((Date.now()-D.startedAt)/6e4));U(ot=>ot.map(gt=>gt.id===D.id?{...gt,status:"completed",completedAt:te,durationMinutes:Je}:gt)),E(null)}function Fe(){if(!D)return;const te=new Date().toISOString(),Je=Math.max(0,Math.round((Date.now()-D.startedAt)/6e4));U(ot=>ot.map(gt=>gt.id===D.id?{...gt,status:"incomplete",endedAt:te,durationMinutes:Je}:gt)),E(null)}function _e(te="login"){d(te),c(!0)}function ze(te){te.preventDefault();const Je=new FormData(te.currentTarget),ot=String(Je.get("name")||"").trim(),gt=String(Je.get("email")||"").trim().toLowerCase(),vt=String(Je.get("password")||""),Zt=String(Je.get("phone")||"").trim();if(u==="change-password"){const Xt=String(Je.get("confirmPassword")||"");if(vt.length<6||vt!==Xt){H(vt.length<6?"Mật khẩu mới cần ít nhất 6 ký tự":"Mật khẩu xác nhận không khớp");return}if((t==null?void 0:t.provider)==="Email"){const cn=JSON.parse(localStorage.getItem("fitbody-accounts")||"[]");localStorage.setItem("fitbody-accounts",JSON.stringify(cn.map(q=>q.email===t.email?{...q,password:vt}:q)))}c(!1),H("Đã đổi mật khẩu");return}if(u==="register"){if(!ot||!gt||!vt){H("Vui lòng nhập đầy đủ họ tên, email và mật khẩu");return}const Xt=JSON.parse(localStorage.getItem("fitbody-accounts")||"[]");if(Xt.some(q=>q.email===gt)){H("Email này đã được đăng ký");return}const cn={name:ot,email:gt,phone:Zt,password:vt};localStorage.setItem("fitbody-accounts",JSON.stringify([...Xt,cn])),r({name:ot,email:gt,phone:Zt,avatar:ot.charAt(0).toUpperCase(),provider:"Email"}),c(!1),H("Tạo tài khoản thành công");return}const Gt=JSON.parse(localStorage.getItem("fitbody-accounts")||"[]").find(Xt=>Xt.email===gt&&Xt.password===vt);if(!Gt){H("Email hoặc mật khẩu không đúng");return}r({name:Gt.name,email:Gt.email,phone:Gt.phone||"",avatar:Gt.name.charAt(0).toUpperCase(),provider:"Email"}),c(!1),H("Đăng nhập thành công")}function Et(){r({name:"Người dùng Google",email:"google.user@gmail.com",phone:"",avatar:"G",provider:"Google"}),v.includes("Google")||M(Je=>[...Je,"Google"]),c(!1),H("Đã đăng nhập bằng Google")}function tt(){r(null),Q("Tổng quan"),H("Đã đăng xuất")}function Mt(te,Je){r(ot=>({...ot,[te]:Je,avatar:te==="name"?Je.trim().charAt(0).toUpperCase()||"U":ot.avatar}))}function Ct(te){M(Je=>Je.includes(te)?Je.filter(ot=>ot!==te):[...Je,te])}return f.createElement("div",{className:"app-shell"},f.createElement("aside",{className:"sidebar"},f.createElement("div",{className:"brand"},f.createElement("div",{className:"brand-mark"},f.createElement(ii,{size:21,strokeWidth:2.8})),f.createElement("span",null,"FITBODY"),f.createElement("button",{className:"collapse-btn","aria-label":"Thu gọn menu"},f.createElement(sm,{size:16}))),f.createElement("div",{className:"side-caption"},"KHÔNG GIAN TẬP LUYỆN"),f.createElement("nav",{className:"main-nav"},nT.map(({label:te,icon:Je})=>f.createElement("button",{key:te,onClick:()=>{te==="Trang phục"?($(z),Q(te),J(!0)):Q(te)},className:`nav-item ${z===te?"selected":""}`},f.createElement(Je,{size:18}),f.createElement("span",null,te),te==="Chọn bài tập"&&f.createElement(Ia,{className:"nav-arrow",size:17})))),f.createElement("div",{className:"sidebar-spacer"}),f.createElement("div",{className:"weekly-card"},f.createElement("div",{className:"weekly-top"},f.createElement("span",null,"Tuần này"),f.createElement("span",{className:"week-dots"},f.createElement("i",null),f.createElement("i",null),f.createElement("i",null),f.createElement("i",null),f.createElement("i",null),f.createElement("i",null),f.createElement("i",null))),f.createElement("div",{className:"weekly-number"},I.sessionsThisWeek,f.createElement("span",null," / ",Ks," buổi tập")),f.createElement("div",{className:"weekly-track"},f.createElement("span",{style:{width:`${Math.min(I.sessionsThisWeek/Ks*100,100)}%`}})),f.createElement("div",{className:"weekly-note"},f.createElement(Kl,{size:13})," ",I.sessionsThisWeek>=Ks?"Đã đạt mục tiêu tuần!":`Còn ${Ks-I.sessionsThisWeek} buổi để đạt mục tiêu`)),f.createElement("button",{className:"profile",onClick:()=>t?Q("Cài đặt"):_e()},f.createElement("div",{className:"avatar"},t?t.avatar:"B"),f.createElement("div",null,f.createElement("strong",null,t?t.name:"Buổi tập của bạn"),f.createElement("small",null,t?t.email:"Chế độ cá nhân")),f.createElement(a_,{size:16})),f.createElement("button",{className:"settings-link",onClick:()=>t?Q("Cài đặt"):_e()},f.createElement(f_,{size:16})," Cài đặt")),f.createElement("main",{className:"main-area"},f.createElement("header",{className:"topbar"},f.createElement("div",{className:"breadcrumbs"},"Tập luyện ",f.createElement(Ia,{size:14})," ",f.createElement("span",null,z)),f.createElement("div",{className:"top-actions"},f.createElement("div",{className:"today-pill"},f.createElement("span",{className:"live-dot"})," HÔM NAY ",f.createElement("strong",null,new Intl.DateTimeFormat("vi-VN",{day:"2-digit",month:"2-digit"}).format(new Date))),f.createElement("button",{className:"icon-button","aria-label":"Thông báo"},f.createElement(r_,{size:18}),f.createElement("i",null)),f.createElement("button",{className:"top-avatar",onClick:()=>t?Q("Cài đặt"):_e(),"aria-label":t?"Mở cài đặt tài khoản":"Đăng nhập"},t?t.avatar:"B"))),f.createElement("div",{className:"page-content"},z==="Tổng quan"?f.createElement(x_,{saved:N,stats:I,activeSession:D,onStartWorkout:ve,onCompleteWorkout:Se,onCancelWorkout:Fe,onChooseExercises:()=>Q("Chọn bài tập")}):z==="Lịch sử tập"?f.createElement(tT,{history:C,activeSession:D,groups:Bl.map(te=>te.label),onReplay:ve,onContinue:()=>Q("Tổng quan"),onChooseExercises:()=>Q("Chọn bài tập")}):z==="Cài đặt"&&t?f.createElement("section",{className:"settings-page"},f.createElement("div",{className:"settings-heading"},f.createElement("div",null,f.createElement("div",{className:"section-kicker"},"CÀI ĐẶT"),f.createElement("h1",null,"Tài khoản & Bảo mật"),f.createElement("p",null,"Quản lý thông tin cá nhân, quyền truy cập và gói dịch vụ.")),f.createElement("button",{className:"settings-back",onClick:()=>Q("Tổng quan")},f.createElement(sm,{size:15})," Quay lại")),f.createElement("div",{className:"settings-layout"},f.createElement("aside",{className:"settings-nav"},f.createElement("button",{className:"active"},f.createElement(pl,{size:16})," Thông tin cá nhân"),f.createElement("button",null,f.createElement(Bu,{size:16})," Bảo mật đăng nhập"),f.createElement("button",null,f.createElement(ii,{size:16})," Gói dịch vụ")),f.createElement("div",{className:"settings-content"},f.createElement("section",{className:"settings-card"},f.createElement("div",{className:"settings-card-heading"},f.createElement("div",null,f.createElement("span",{className:"settings-card-icon"},f.createElement(pl,{size:18})),f.createElement("div",null,f.createElement("h2",null,"Thông tin cá nhân"),f.createElement("p",null,"Cập nhật hồ sơ hiển thị của bạn")))),f.createElement("div",{className:"profile-editor"},f.createElement("div",{className:"profile-photo"},f.createElement("div",{className:"profile-photo-avatar"},t.avatar),f.createElement("button",{onClick:()=>H("Tính năng tải ảnh sẽ được bổ sung")},f.createElement(fl,{size:14})," Đổi ảnh")),f.createElement("div",{className:"profile-fields"},f.createElement("label",null,f.createElement("span",null,"Tên hiển thị"),f.createElement("div",{className:"settings-input"},f.createElement(pl,{size:15}),f.createElement("input",{value:t.name||"",onChange:te=>Mt("name",te.target.value)}))),f.createElement("label",null,f.createElement("span",null,"Email"),f.createElement("div",{className:"settings-input"},f.createElement(cm,{size:15}),f.createElement("input",{value:t.email||"",onChange:te=>Mt("email",te.target.value)}))),f.createElement("label",null,f.createElement("span",null,"Số điện thoại"),f.createElement("div",{className:"settings-input"},f.createElement(um,{size:15}),f.createElement("input",{value:t.phone||"",onChange:te=>Mt("phone",te.target.value),placeholder:"Chưa cập nhật"}))))),f.createElement("div",{className:"settings-card-actions"},f.createElement("button",{className:"primary-settings-button",onClick:()=>H("Đã lưu thông tin cá nhân")},"Lưu thay đổi"))),f.createElement("section",{className:"settings-card"},f.createElement("div",{className:"settings-card-heading"},f.createElement("div",null,f.createElement("span",{className:"settings-card-icon"},f.createElement(Bu,{size:18})),f.createElement("div",null,f.createElement("h2",null,"Bảo mật đăng nhập"),f.createElement("p",null,"Mật khẩu, xác thực và thiết bị truy cập")))),f.createElement("div",{className:"security-list"},f.createElement("button",{className:"security-row",onClick:()=>_e("change-password")},f.createElement("span",{className:"security-row-icon"},f.createElement(ks,{size:17})),f.createElement("span",null,f.createElement("strong",null,"Đổi mật khẩu"),f.createElement("small",null,"Cập nhật mật khẩu đăng nhập")),f.createElement(Ia,{size:16})),f.createElement("button",{className:"security-row",onClick:()=>{S(te=>!te),H(_?"Đã tắt xác thực 2 yếu tố":"Đã bật xác thực 2 yếu tố")}},f.createElement("span",{className:"security-row-icon"},f.createElement(Bu,{size:17})),f.createElement("span",null,f.createElement("strong",null,"Xác thực 2 yếu tố (2FA)"),f.createElement("small",null,_?"Đang bật bảo vệ hai lớp":"Chưa bật bảo vệ hai lớp")),f.createElement("span",{className:`toggle ${_?"on":""}`},f.createElement("i",null))),f.createElement("button",{className:"security-row",onClick:()=>H("Thiết bị này đang đăng nhập hiện tại")},f.createElement("span",{className:"security-row-icon"},f.createElement(u_,{size:17})),f.createElement("span",null,f.createElement("strong",null,"Thiết bị đang đăng nhập"),f.createElement("small",null,"Windows · Chrome · Phiên hiện tại")),f.createElement("span",{className:"device-status"},"Đang hoạt động"))),f.createElement("div",{className:"linked-section"},f.createElement("h3",null,"Tài khoản mạng xã hội"),f.createElement("div",{className:"linked-grid"},["Google","Apple","Facebook"].map(te=>f.createElement("button",{key:te,className:"linked-account",onClick:()=>Ct(te)},f.createElement("span",{className:`social-mark ${te.toLowerCase()}`},te==="Google"?"G":te==="Apple"?"●":"f"),f.createElement("span",null,f.createElement("strong",null,te),f.createElement("small",null,v.includes(te)?"Đã liên kết":"Chưa liên kết")),f.createElement("span",{className:v.includes(te)?"linked-remove":"linked-add"},v.includes(te)?"Hủy liên kết":"Liên kết")))))),f.createElement("section",{className:"settings-card"},f.createElement("div",{className:"settings-card-heading"},f.createElement("div",null,f.createElement("span",{className:"settings-card-icon subscription-icon"},f.createElement(p_,{size:18})),f.createElement("div",null,f.createElement("h2",null,"Gói dịch vụ & Thanh toán"),f.createElement("p",null,"Quản lý đăng ký và giao dịch"))),f.createElement("span",{className:"plan-badge"},"Miễn phí")),f.createElement("div",{className:"subscription-row"},f.createElement("div",null,f.createElement("strong",null,"FITBODY Basic"),f.createElement("p",null,"Truy cập đầy đủ bài tập và theo dõi tiến độ")),f.createElement("button",{className:"upgrade-button",onClick:()=>H("Tính năng nâng cấp gói đang được chuẩn bị")},"Nâng cấp gói")),f.createElement("div",{className:"payment-grid"},f.createElement("button",{onClick:()=>H("Chưa có phương thức thanh toán")},f.createElement(s_,{size:17}),f.createElement("span",null,f.createElement("strong",null,"Phương thức thanh toán"),f.createElement("small",null,"Chưa thêm thẻ")),f.createElement(Ia,{size:15})),f.createElement("button",{onClick:()=>H("Chưa có giao dịch")},f.createElement(Ir,{size:17}),f.createElement("span",null,f.createElement("strong",null,"Lịch sử giao dịch"),f.createElement("small",null,"0 giao dịch")),f.createElement(Ia,{size:15})))),f.createElement("button",{className:"logout-button",onClick:tt},f.createElement(c_,{size:16})," Đăng xuất khỏi tài khoản")))):f.createElement(f.Fragment,null,f.createElement("section",{className:"welcome-row"},f.createElement("div",null,f.createElement("div",{className:"eyebrow"},f.createElement(m_,{size:14})," KHỞI ĐẦU BUỔI TẬP"),f.createElement("h1",null,"Chọn nhóm cơ ",f.createElement("span",null,"hôm nay")),f.createElement("p",null,"Chạm vào vùng cơ thể để khám phá các bài tập phù hợp với bạn.")),f.createElement("div",{className:"streak-badge"},f.createElement("div",{className:"streak-icon"},f.createElement(Kl,{size:20,fill:"currentColor"})),f.createElement("div",null,f.createElement("strong",null,"Ngày mới, năng lượng mới"),f.createElement("small",null,"Mỗi lần tập là một bước tiến.")))),f.createElement("section",{className:"workout-layout"},f.createElement("div",{className:"anatomy-panel panel"},f.createElement("div",{className:"panel-heading"},f.createElement("div",null,f.createElement("div",{className:"section-kicker"},"BẢN ĐỒ CƠ THỂ 3D"),f.createElement("h2",null,"Chọn vùng muốn tập")),f.createElement("div",{className:"model-drag-hint"},f.createElement(h_,{size:14})," Kéo để xoay")),f.createElement("div",{className:"anatomy-content"},f.createElement("div",{className:"figure-wrap"},f.createElement(dg,{selected:a,onSelect:e,outfit:T}),f.createElement("div",{className:"figure-hint"},f.createElement("span",{className:"hint-dot"})," Kéo mô hình để xem mọi góc")),f.createElement("div",{className:"muscle-list"},Bl.map(te=>f.createElement("button",{key:te.id,className:`muscle-item ${a===te.id?"active":""}`,onClick:()=>e(te.id)},f.createElement("span",{className:"muscle-icon"},te.icon),f.createElement("span",{className:"muscle-copy"},f.createElement("strong",null,te.label),f.createElement("small",null,te.en)),f.createElement(Ia,{size:16}))))),f.createElement("div",{className:"anatomy-footer"},f.createElement("div",{className:"info-icon"},f.createElement(i_,{size:17})),f.createElement("span",null,"Chọn một nhóm cơ để xem bài tập gợi ý dành cho bạn."))),f.createElement("section",{className:"suggestions-panel panel"},f.createElement("div",{className:"suggestion-head"},f.createElement("div",null,f.createElement("div",{className:"section-kicker"},"GỢI Ý CHO BẠN"),f.createElement("h2",null,Z.label,f.createElement("span",{className:"exercise-count"},ne.length," bài"))),f.createElement("div",{className:"target-icon"},f.createElement(yh,{size:19}))),f.createElement("p",{className:"suggestion-subtitle"},"Bài tập tại nhà · Không cần phòng gym"),f.createElement("div",{className:"suggestion-controls"},f.createElement("label",{className:"search-box"},f.createElement(hm,{size:16}),f.createElement("input",{value:x,onChange:te=>y(te.target.value),placeholder:"Tìm bài tập..."}),f.createElement("kbd",null,"⌘ K")),f.createElement("select",{value:j,onChange:te=>K(te.target.value),"aria-label":"Lọc theo độ khó"},f.createElement("option",null,"Tất cả"),f.createElement("option",null,"Cơ bản"),f.createElement("option",null,"Dễ"),f.createElement("option",null,"Trung bình"))),f.createElement("div",{className:"exercise-list"},ne.length?ne.map((te,Je)=>{const ot=N.some(gt=>gt.name===te.name);return f.createElement("article",{className:"exercise-card",key:te.name},f.createElement("div",{className:"exercise-index"},"0",Je+1),f.createElement("button",{className:"exercise-details-button",onClick:()=>F({...te,group:Z.label}),"aria-label":`Xem chi tiết bài ${te.name}`},f.createElement("div",{className:"exercise-body"},f.createElement("div",{className:"exercise-title-row"},f.createElement("h3",null,te.name),f.createElement("span",{className:`level level-${te.level==="Trung bình"?"mid":"easy"}`},te.level)),f.createElement("p",null,te.detail),f.createElement("div",{className:"exercise-meta"},f.createElement("span",null,f.createElement(ii,{size:13}),te.sets),f.createElement("span",null,f.createElement(Ir,{size:13}),te.time)),f.createElement("div",{className:"equipment-label"},te.equipment))),f.createElement("button",{className:`add-exercise ${ot?"added":""}`,onClick:()=>re(te),"aria-label":ot?"Xóa khỏi danh sách tập":"Thêm vào danh sách tập"},ot?f.createElement(dl,{size:17}):f.createElement(fl,{size:18})))}):f.createElement("div",{className:"empty-state"},f.createElement(hm,{size:23}),f.createElement("strong",null,"Chưa tìm thấy bài tập"),f.createElement("span",null,"Thử từ khóa khác hoặc đổi bộ lọc nhé."))),f.createElement("button",{className:"see-all",onClick:()=>H(`Đang hiển thị gợi ý cho nhóm cơ ${Z.label}`)},"Khám phá nhóm cơ ",Z.label,f.createElement(ir,{size:16})))),f.createElement("section",{className:"bottom-row"},f.createElement("div",{className:"saved-panel panel"},f.createElement("div",{className:"saved-title"},f.createElement("div",{className:"saved-icon"},f.createElement(ii,{size:16})),f.createElement("div",null,f.createElement("h3",null,"Danh sách tập của bạn"),f.createElement("p",null,"Các bài tập bạn đã chọn cho buổi tập")),f.createElement("span",{className:"saved-count"},N.length)),N.length?f.createElement("div",{className:"saved-chips"},N.slice(0,4).map(te=>f.createElement("span",{key:te.name},te.name,f.createElement("button",{onClick:()=>re(te),"aria-label":`Xóa ${te.name}`},f.createElement(Ws,{size:12})))),N.length>4&&f.createElement("span",{className:"more-chip"},"+",N.length-4," bài khác")):f.createElement("div",{className:"saved-empty"},"Nhấn ",f.createElement("span",{className:"plus-inline"},f.createElement(fl,{size:12}))," ở bài tập gợi ý để thêm vào danh sách.")),f.createElement("div",{className:"session-card"},f.createElement("div",{className:"session-symbol"},f.createElement(g_,{size:19})),f.createElement("div",{className:"session-copy"},f.createElement("strong",null,D?"Buổi tập đang diễn ra":"Sẵn sàng bắt đầu?"),f.createElement("span",null,D?`${D.exercises.length} bài tập đang thực hiện`:N.length?`${N.length} bài tập đã được chọn`:"Chọn bài tập để lên kế hoạch buổi tập")),f.createElement("button",{onClick:()=>D?Q("Tổng quan"):N.length?ve(N):H("Hãy thêm ít nhất một bài tập trước nhé")},D?"Tiếp tục":N.length?"Bắt đầu tập":"Tạo buổi tập"," ",f.createElement(ir,{size:15})))),f.createElement("footer",{className:"page-footer"},f.createElement("span",null,"FITBODY ",f.createElement("span",{className:"footer-separator"},"·")," Tập luyện theo cách của bạn"),f.createElement("span",null,f.createElement("span",{className:"footer-dot"})," Lưu tự động trên thiết bị"))))),o&&f.createElement("div",{className:"exercise-modal-backdrop",onMouseDown:te=>{te.target===te.currentTarget&&c(!1)}},f.createElement("section",{className:"auth-modal",role:"dialog","aria-modal":"true","aria-labelledby":"auth-modal-title"},f.createElement("button",{className:"exercise-modal-close",onClick:()=>c(!1),"aria-label":"Đóng cửa sổ"},f.createElement(Ws,{size:19})),u==="change-password"?f.createElement(f.Fragment,null,f.createElement("div",{className:"auth-brand"},f.createElement("div",{className:"brand-mark"},f.createElement(ks,{size:19})),f.createElement("span",null,"FITBODY")),f.createElement("div",{className:"auth-heading"},f.createElement("div",{className:"section-kicker"},"BẢO MẬT TÀI KHOẢN"),f.createElement("h2",{id:"auth-modal-title"},"Đổi mật khẩu"),f.createElement("p",null,"Tạo mật khẩu mới dài ít nhất 6 ký tự.")),f.createElement("form",{className:"auth-form",onSubmit:ze},f.createElement("label",null,f.createElement("span",null,"Mật khẩu mới"),f.createElement("div",{className:"auth-input"},f.createElement(ks,{size:16}),f.createElement("input",{name:"password",type:g?"text":"password",placeholder:"Nhập mật khẩu mới"}),f.createElement("button",{type:"button",onClick:()=>m(te=>!te),"aria-label":g?"Ẩn mật khẩu":"Hiện mật khẩu"},g?f.createElement(om,{size:16}):f.createElement(lm,{size:16})))),f.createElement("label",null,f.createElement("span",null,"Xác nhận mật khẩu mới"),f.createElement("div",{className:"auth-input"},f.createElement(ks,{size:16}),f.createElement("input",{name:"confirmPassword",type:g?"text":"password",placeholder:"Nhập lại mật khẩu mới"}))),f.createElement("button",{className:"auth-submit",type:"submit"},"Cập nhật mật khẩu ",f.createElement(ir,{size:16})))):f.createElement(f.Fragment,null,f.createElement("div",{className:"auth-brand"},f.createElement("div",{className:"brand-mark"},f.createElement(ii,{size:19,strokeWidth:2.8})),f.createElement("span",null,"FITBODY")),f.createElement("div",{className:"auth-heading"},f.createElement("div",{className:"section-kicker"},u==="login"?"CHÀO MỪNG TRỞ LẠI":"BẮT ĐẦU CÙNG FITBODY"),f.createElement("h2",{id:"auth-modal-title"},u==="login"?"Đăng nhập tài khoản":"Tạo tài khoản mới"),f.createElement("p",null,u==="login"?"Tiếp tục hành trình rèn luyện của bạn.":"Lưu tiến độ tập luyện và đồng bộ trải nghiệm của bạn.")),u==="login"&&f.createElement("button",{className:"google-button",type:"button",onClick:Et},f.createElement("span",{className:"google-g"},"G")," Tiếp tục với Google"),u==="login"&&f.createElement("div",{className:"auth-divider"},f.createElement("span",null),"HOẶC",f.createElement("span",null)),f.createElement("form",{className:"auth-form",onSubmit:ze},u==="register"&&f.createElement("label",null,f.createElement("span",null,"Họ và tên"),f.createElement("div",{className:"auth-input"},f.createElement(pl,{size:16}),f.createElement("input",{name:"name",type:"text",placeholder:"Nguyễn Văn A"}))),f.createElement("label",null,f.createElement("span",null,"Email"),f.createElement("div",{className:"auth-input"},f.createElement(cm,{size:16}),f.createElement("input",{name:"email",type:"email",placeholder:"ban@example.com"}))),u==="register"&&f.createElement("label",null,f.createElement("span",null,"Số điện thoại ",f.createElement("small",null,"(không bắt buộc)")),f.createElement("div",{className:"auth-input"},f.createElement(um,{size:16}),f.createElement("input",{name:"phone",type:"tel",placeholder:"0901 234 567"}))),f.createElement("label",null,f.createElement("span",null,"Mật khẩu"),f.createElement("div",{className:"auth-input"},f.createElement(ks,{size:16}),f.createElement("input",{name:"password",type:g?"text":"password",placeholder:u==="login"?"Nhập mật khẩu":"Tối thiểu 6 ký tự"}),f.createElement("button",{type:"button",onClick:()=>m(te=>!te),"aria-label":g?"Ẩn mật khẩu":"Hiện mật khẩu"},g?f.createElement(om,{size:16}):f.createElement(lm,{size:16})))),u==="login"&&f.createElement("div",{className:"auth-options"},f.createElement("label",null,f.createElement("input",{type:"checkbox"})," Ghi nhớ đăng nhập"),f.createElement("button",{type:"button",onClick:()=>H("Liên hệ hỗ trợ để đặt lại mật khẩu")},"Quên mật khẩu?")),f.createElement("button",{className:"auth-submit",type:"submit"},u==="login"?"Đăng nhập":"Tạo tài khoản"," ",f.createElement(ir,{size:16}))),f.createElement("div",{className:"auth-switch"},u==="login"?"Chưa có tài khoản?":"Đã có tài khoản?"," ",f.createElement("button",{type:"button",onClick:()=>d(u==="login"?"register":"login")},u==="login"?"Đăng ký ngay":"Đăng nhập"))))),V&&f.createElement("div",{className:"exercise-modal-backdrop",onMouseDown:te=>{te.target===te.currentTarget&&Ce()}},f.createElement("section",{className:"exercise-modal outfit-modal",role:"dialog","aria-modal":"true","aria-labelledby":"outfit-modal-title"},f.createElement("button",{className:"exercise-modal-close",onClick:Ce,"aria-label":"Đóng tủ trang phục"},f.createElement(Ws,{size:19})),f.createElement("div",{className:"section-kicker"},"TÙY CHỈNH NHÂN VẬT"),f.createElement("h2",{id:"outfit-modal-title"},"Tủ trang phục"),f.createElement("p",{className:"outfit-modal-description"},"Chọn trang phục cho chàng trai FITBODY. Bộ đồ của bạn sẽ được lưu tự động."),f.createElement("div",{className:"wardrobe-layout"},f.createElement("div",{className:"wardrobe-preview"},f.createElement("div",{className:"figure-label"},"XEM TRƯỚC"),f.createElement(dg,{selected:a,onSelect:e,outfit:T,selectable:!1})),f.createElement("div",{className:"wardrobe-options"},gh.map(te=>f.createElement("button",{key:te.id,className:`outfit-option ${T===te.id?"active":""}`,onClick:()=>P(te.id),"aria-pressed":T===te.id},f.createElement("span",{className:"outfit-option-icon"},f.createElement(Eg,{size:17})),f.createElement("span",{className:"outfit-option-copy"},f.createElement("strong",null,te.label),f.createElement("small",null,T===te.id?"Đang mặc":"Chọn trang phục")),T===te.id&&f.createElement(dl,{size:16}))))),f.createElement("button",{className:"modal-save-button",onClick:Ce},"Hoàn tất"))),B&&f.createElement("div",{className:"exercise-modal-backdrop",onMouseDown:te=>{te.target===te.currentTarget&&F(null)}},f.createElement("section",{className:"exercise-modal",role:"dialog","aria-modal":"true","aria-labelledby":"exercise-modal-title"},f.createElement("button",{className:"exercise-modal-close",onClick:()=>F(null),"aria-label":"Đóng chi tiết bài tập"},f.createElement(Ws,{size:19})),f.createElement("div",{className:"section-kicker"},"CHI TIẾT BÀI TẬP · ",B.group.toUpperCase()),f.createElement("h2",{id:"exercise-modal-title"},B.name),f.createElement("div",{className:"exercise-modal-meta"},f.createElement("span",null,f.createElement(ii,{size:14}),B.sets),f.createElement("span",null,f.createElement(Ir,{size:14}),B.time),f.createElement("span",null,B.level)),f.createElement("div",{className:"exercise-modal-section"},f.createElement("h3",null,"Mô tả bài tập"),f.createElement("p",null,B.description||iT[B.name])),f.createElement("div",{className:"exercise-modal-section"},f.createElement("h3",null,"Nhóm cơ tác động"),f.createElement("div",{className:"muscle-tags"},B.detail.split(" · ").map(te=>f.createElement("span",{key:te},te)))),f.createElement("div",{className:"exercise-modal-section"},f.createElement("h3",null,"Dụng cụ"),f.createElement("p",null,B.equipment)),f.createElement("div",{className:"exercise-modal-section video-guides"},f.createElement("h3",null,f.createElement(v_,{size:17})," Video hướng dẫn trên YouTube"),f.createElement("div",{className:"video-guide-links"},[{label:"Hướng dẫn tiếng Việt",query:`${B.name} hướng dẫn tập đúng kỹ thuật`},{label:"Video hướng dẫn kỹ thuật",query:`${B.name} exercise tutorial proper form`}].map(({label:te,query:Je})=>f.createElement("a",{key:te,href:`https://www.youtube.com/results?search_query=${encodeURIComponent(Je)}`,target:"_blank",rel:"noreferrer"},f.createElement("span",{className:"video-play"},"▶"),f.createElement("span",null,te,f.createElement("small",null,"Mở kết quả video trên YouTube")),f.createElement(o_,{size:15}))))),f.createElement("button",{className:"modal-save-button",onClick:()=>re(B)},N.some(te=>te.name===B.name)?f.createElement(dl,{size:16}):f.createElement(fl,{size:16}),N.some(te=>te.name===B.name)?"Đã thêm vào danh sách tập":"Thêm vào danh sách tập"))),R&&f.createElement("div",{className:"toast"},f.createElement(dl,{size:16}),R))}jv.createRoot(document.getElementById("root")).render(f.createElement(f.StrictMode,null,f.createElement(aT,null)));
