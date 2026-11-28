(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const u of c.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(o){if(o.ep)return;o.ep=!0;const c=t(o);fetch(o.href,c)}})();function k_(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Nu={exports:{}},mt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zp;function B_(){if(Zp)return mt;Zp=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),c=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),y=Symbol.iterator;function g(I){return I===null||typeof I!="object"?null:(I=y&&I[y]||I["@@iterator"],typeof I=="function"?I:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,N={};function x(I,se,Ne){this.props=I,this.context=se,this.refs=N,this.updater=Ne||S}x.prototype.isReactComponent={},x.prototype.setState=function(I,se){if(typeof I!="object"&&typeof I!="function"&&I!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,I,se,"setState")},x.prototype.forceUpdate=function(I){this.updater.enqueueForceUpdate(this,I,"forceUpdate")};function v(){}v.prototype=x.prototype;function P(I,se,Ne){this.props=I,this.context=se,this.refs=N,this.updater=Ne||S}var O=P.prototype=new v;O.constructor=P,T(O,x.prototype),O.isPureReactComponent=!0;var C=Array.isArray,U=Object.prototype.hasOwnProperty,L={current:null},E={key:!0,ref:!0,__self:!0,__source:!0};function R(I,se,Ne){var oe,ge={},Ee=null,Ue=null;if(se!=null)for(oe in se.ref!==void 0&&(Ue=se.ref),se.key!==void 0&&(Ee=""+se.key),se)U.call(se,oe)&&!E.hasOwnProperty(oe)&&(ge[oe]=se[oe]);var _e=arguments.length-2;if(_e===1)ge.children=Ne;else if(1<_e){for(var ze=Array(_e),St=0;St<_e;St++)ze[St]=arguments[St+2];ge.children=ze}if(I&&I.defaultProps)for(oe in _e=I.defaultProps,_e)ge[oe]===void 0&&(ge[oe]=_e[oe]);return{$$typeof:s,type:I,key:Ee,ref:Ue,props:ge,_owner:L.current}}function V(I,se){return{$$typeof:s,type:I.type,key:se,ref:I.ref,props:I.props,_owner:I._owner}}function G(I){return typeof I=="object"&&I!==null&&I.$$typeof===s}function F(I){var se={"=":"=0",":":"=2"};return"$"+I.replace(/[=:]/g,function(Ne){return se[Ne]})}var W=/\/+/g;function j(I,se){return typeof I=="object"&&I!==null&&I.key!=null?F(""+I.key):se.toString(36)}function H(I,se,Ne,oe,ge){var Ee=typeof I;(Ee==="undefined"||Ee==="boolean")&&(I=null);var Ue=!1;if(I===null)Ue=!0;else switch(Ee){case"string":case"number":Ue=!0;break;case"object":switch(I.$$typeof){case s:case e:Ue=!0}}if(Ue)return Ue=I,ge=ge(Ue),I=oe===""?"."+j(Ue,0):oe,C(ge)?(Ne="",I!=null&&(Ne=I.replace(W,"$&/")+"/"),H(ge,se,Ne,"",function(St){return St})):ge!=null&&(G(ge)&&(ge=V(ge,Ne+(!ge.key||Ue&&Ue.key===ge.key?"":(""+ge.key).replace(W,"$&/")+"/")+I)),se.push(ge)),1;if(Ue=0,oe=oe===""?".":oe+":",C(I))for(var _e=0;_e<I.length;_e++){Ee=I[_e];var ze=oe+j(Ee,_e);Ue+=H(Ee,se,Ne,ze,ge)}else if(ze=g(I),typeof ze=="function")for(I=ze.call(I),_e=0;!(Ee=I.next()).done;)Ee=Ee.value,ze=oe+j(Ee,_e++),Ue+=H(Ee,se,Ne,ze,ge);else if(Ee==="object")throw se=String(I),Error("Objects are not valid as a React child (found: "+(se==="[object Object]"?"object with keys {"+Object.keys(I).join(", ")+"}":se)+"). If you meant to render a collection of children, use an array instead.");return Ue}function te(I,se,Ne){if(I==null)return I;var oe=[],ge=0;return H(I,oe,"","",function(Ee){return se.call(Ne,Ee,ge++)}),oe}function z(I){if(I._status===-1){var se=I._result;se=se(),se.then(function(Ne){(I._status===0||I._status===-1)&&(I._status=1,I._result=Ne)},function(Ne){(I._status===0||I._status===-1)&&(I._status=2,I._result=Ne)}),I._status===-1&&(I._status=0,I._result=se)}if(I._status===1)return I._result.default;throw I._result}var Y={current:null},Q={transition:null},K={ReactCurrentDispatcher:Y,ReactCurrentBatchConfig:Q,ReactCurrentOwner:L};function J(){throw Error("act(...) is not supported in production builds of React.")}return mt.Children={map:te,forEach:function(I,se,Ne){te(I,function(){se.apply(this,arguments)},Ne)},count:function(I){var se=0;return te(I,function(){se++}),se},toArray:function(I){return te(I,function(se){return se})||[]},only:function(I){if(!G(I))throw Error("React.Children.only expected to receive a single React element child.");return I}},mt.Component=x,mt.Fragment=t,mt.Profiler=o,mt.PureComponent=P,mt.StrictMode=r,mt.Suspense=m,mt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=K,mt.act=J,mt.cloneElement=function(I,se,Ne){if(I==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+I+".");var oe=T({},I.props),ge=I.key,Ee=I.ref,Ue=I._owner;if(se!=null){if(se.ref!==void 0&&(Ee=se.ref,Ue=L.current),se.key!==void 0&&(ge=""+se.key),I.type&&I.type.defaultProps)var _e=I.type.defaultProps;for(ze in se)U.call(se,ze)&&!E.hasOwnProperty(ze)&&(oe[ze]=se[ze]===void 0&&_e!==void 0?_e[ze]:se[ze])}var ze=arguments.length-2;if(ze===1)oe.children=Ne;else if(1<ze){_e=Array(ze);for(var St=0;St<ze;St++)_e[St]=arguments[St+2];oe.children=_e}return{$$typeof:s,type:I.type,key:ge,ref:Ee,props:oe,_owner:Ue}},mt.createContext=function(I){return I={$$typeof:u,_currentValue:I,_currentValue2:I,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},I.Provider={$$typeof:c,_context:I},I.Consumer=I},mt.createElement=R,mt.createFactory=function(I){var se=R.bind(null,I);return se.type=I,se},mt.createRef=function(){return{current:null}},mt.forwardRef=function(I){return{$$typeof:d,render:I}},mt.isValidElement=G,mt.lazy=function(I){return{$$typeof:_,_payload:{_status:-1,_result:I},_init:z}},mt.memo=function(I,se){return{$$typeof:p,type:I,compare:se===void 0?null:se}},mt.startTransition=function(I){var se=Q.transition;Q.transition={};try{I()}finally{Q.transition=se}},mt.unstable_act=J,mt.useCallback=function(I,se){return Y.current.useCallback(I,se)},mt.useContext=function(I){return Y.current.useContext(I)},mt.useDebugValue=function(){},mt.useDeferredValue=function(I){return Y.current.useDeferredValue(I)},mt.useEffect=function(I,se){return Y.current.useEffect(I,se)},mt.useId=function(){return Y.current.useId()},mt.useImperativeHandle=function(I,se,Ne){return Y.current.useImperativeHandle(I,se,Ne)},mt.useInsertionEffect=function(I,se){return Y.current.useInsertionEffect(I,se)},mt.useLayoutEffect=function(I,se){return Y.current.useLayoutEffect(I,se)},mt.useMemo=function(I,se){return Y.current.useMemo(I,se)},mt.useReducer=function(I,se,Ne){return Y.current.useReducer(I,se,Ne)},mt.useRef=function(I){return Y.current.useRef(I)},mt.useState=function(I){return Y.current.useState(I)},mt.useSyncExternalStore=function(I,se,Ne){return Y.current.useSyncExternalStore(I,se,Ne)},mt.useTransition=function(){return Y.current.useTransition()},mt.version="18.3.1",mt}var Qp;function cg(){return Qp||(Qp=1,Nu.exports=B_()),Nu.exports}var ht=cg();const M=k_(ht);var ll={},Du={exports:{}},Wn={},Lu={exports:{}},Iu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jp;function z_(){return Jp||(Jp=1,(function(s){function e(Q,K){var J=Q.length;Q.push(K);e:for(;0<J;){var I=J-1>>>1,se=Q[I];if(0<o(se,K))Q[I]=K,Q[J]=se,J=I;else break e}}function t(Q){return Q.length===0?null:Q[0]}function r(Q){if(Q.length===0)return null;var K=Q[0],J=Q.pop();if(J!==K){Q[0]=J;e:for(var I=0,se=Q.length,Ne=se>>>1;I<Ne;){var oe=2*(I+1)-1,ge=Q[oe],Ee=oe+1,Ue=Q[Ee];if(0>o(ge,J))Ee<se&&0>o(Ue,ge)?(Q[I]=Ue,Q[Ee]=J,I=Ee):(Q[I]=ge,Q[oe]=J,I=oe);else if(Ee<se&&0>o(Ue,J))Q[I]=Ue,Q[Ee]=J,I=Ee;else break e}}return K}function o(Q,K){var J=Q.sortIndex-K.sortIndex;return J!==0?J:Q.id-K.id}if(typeof performance=="object"&&typeof performance.now=="function"){var c=performance;s.unstable_now=function(){return c.now()}}else{var u=Date,d=u.now();s.unstable_now=function(){return u.now()-d}}var m=[],p=[],_=1,y=null,g=3,S=!1,T=!1,N=!1,x=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function O(Q){for(var K=t(p);K!==null;){if(K.callback===null)r(p);else if(K.startTime<=Q)r(p),K.sortIndex=K.expirationTime,e(m,K);else break;K=t(p)}}function C(Q){if(N=!1,O(Q),!T)if(t(m)!==null)T=!0,z(U);else{var K=t(p);K!==null&&Y(C,K.startTime-Q)}}function U(Q,K){T=!1,N&&(N=!1,v(R),R=-1),S=!0;var J=g;try{for(O(K),y=t(m);y!==null&&(!(y.expirationTime>K)||Q&&!F());){var I=y.callback;if(typeof I=="function"){y.callback=null,g=y.priorityLevel;var se=I(y.expirationTime<=K);K=s.unstable_now(),typeof se=="function"?y.callback=se:y===t(m)&&r(m),O(K)}else r(m);y=t(m)}if(y!==null)var Ne=!0;else{var oe=t(p);oe!==null&&Y(C,oe.startTime-K),Ne=!1}return Ne}finally{y=null,g=J,S=!1}}var L=!1,E=null,R=-1,V=5,G=-1;function F(){return!(s.unstable_now()-G<V)}function W(){if(E!==null){var Q=s.unstable_now();G=Q;var K=!0;try{K=E(!0,Q)}finally{K?j():(L=!1,E=null)}}else L=!1}var j;if(typeof P=="function")j=function(){P(W)};else if(typeof MessageChannel<"u"){var H=new MessageChannel,te=H.port2;H.port1.onmessage=W,j=function(){te.postMessage(null)}}else j=function(){x(W,0)};function z(Q){E=Q,L||(L=!0,j())}function Y(Q,K){R=x(function(){Q(s.unstable_now())},K)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(Q){Q.callback=null},s.unstable_continueExecution=function(){T||S||(T=!0,z(U))},s.unstable_forceFrameRate=function(Q){0>Q||125<Q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<Q?Math.floor(1e3/Q):5},s.unstable_getCurrentPriorityLevel=function(){return g},s.unstable_getFirstCallbackNode=function(){return t(m)},s.unstable_next=function(Q){switch(g){case 1:case 2:case 3:var K=3;break;default:K=g}var J=g;g=K;try{return Q()}finally{g=J}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(Q,K){switch(Q){case 1:case 2:case 3:case 4:case 5:break;default:Q=3}var J=g;g=Q;try{return K()}finally{g=J}},s.unstable_scheduleCallback=function(Q,K,J){var I=s.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?I+J:I):J=I,Q){case 1:var se=-1;break;case 2:se=250;break;case 5:se=1073741823;break;case 4:se=1e4;break;default:se=5e3}return se=J+se,Q={id:_++,callback:K,priorityLevel:Q,startTime:J,expirationTime:se,sortIndex:-1},J>I?(Q.sortIndex=J,e(p,Q),t(m)===null&&Q===t(p)&&(N?(v(R),R=-1):N=!0,Y(C,J-I))):(Q.sortIndex=se,e(m,Q),T||S||(T=!0,z(U))),Q},s.unstable_shouldYield=F,s.unstable_wrapCallback=function(Q){var K=g;return function(){var J=g;g=K;try{return Q.apply(this,arguments)}finally{g=J}}}})(Iu)),Iu}var jp;function H_(){return jp||(jp=1,Lu.exports=z_()),Lu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var em;function G_(){if(em)return Wn;em=1;var s=cg(),e=H_();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function c(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),m=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,_={},y={};function g(n){return m.call(y,n)?!0:m.call(_,n)?!1:p.test(n)?y[n]=!0:(_[n]=!0,!1)}function S(n,i,a,l){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return l?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function T(n,i,a,l){if(i===null||typeof i>"u"||S(n,i,a,l))return!0;if(l)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function N(n,i,a,l,h,f,w){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=l,this.attributeNamespace=h,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=f,this.removeEmptyString=w}var x={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){x[n]=new N(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];x[i]=new N(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){x[n]=new N(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){x[n]=new N(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){x[n]=new N(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){x[n]=new N(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){x[n]=new N(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){x[n]=new N(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){x[n]=new N(n,5,!1,n.toLowerCase(),null,!1,!1)});var v=/[\-:]([a-z])/g;function P(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(v,P);x[i]=new N(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(v,P);x[i]=new N(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(v,P);x[i]=new N(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){x[n]=new N(n,1,!1,n.toLowerCase(),null,!1,!1)}),x.xlinkHref=new N("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){x[n]=new N(n,1,!1,n.toLowerCase(),null,!0,!0)});function O(n,i,a,l){var h=x.hasOwnProperty(i)?x[i]:null;(h!==null?h.type!==0:l||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(T(i,a,h,l)&&(a=null),l||h===null?g(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):h.mustUseProperty?n[h.propertyName]=a===null?h.type===3?!1:"":a:(i=h.attributeName,l=h.attributeNamespace,a===null?n.removeAttribute(i):(h=h.type,a=h===3||h===4&&a===!0?"":""+a,l?n.setAttributeNS(l,i,a):n.setAttribute(i,a))))}var C=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,U=Symbol.for("react.element"),L=Symbol.for("react.portal"),E=Symbol.for("react.fragment"),R=Symbol.for("react.strict_mode"),V=Symbol.for("react.profiler"),G=Symbol.for("react.provider"),F=Symbol.for("react.context"),W=Symbol.for("react.forward_ref"),j=Symbol.for("react.suspense"),H=Symbol.for("react.suspense_list"),te=Symbol.for("react.memo"),z=Symbol.for("react.lazy"),Y=Symbol.for("react.offscreen"),Q=Symbol.iterator;function K(n){return n===null||typeof n!="object"?null:(n=Q&&n[Q]||n["@@iterator"],typeof n=="function"?n:null)}var J=Object.assign,I;function se(n){if(I===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);I=i&&i[1]||""}return`
`+I+n}var Ne=!1;function oe(n,i){if(!n||Ne)return"";Ne=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ue){var l=ue}Reflect.construct(n,[],i)}else{try{i.call()}catch(ue){l=ue}n.call(i.prototype)}else{try{throw Error()}catch(ue){l=ue}n()}}catch(ue){if(ue&&l&&typeof ue.stack=="string"){for(var h=ue.stack.split(`
`),f=l.stack.split(`
`),w=h.length-1,k=f.length-1;1<=w&&0<=k&&h[w]!==f[k];)k--;for(;1<=w&&0<=k;w--,k--)if(h[w]!==f[k]){if(w!==1||k!==1)do if(w--,k--,0>k||h[w]!==f[k]){var q=`
`+h[w].replace(" at new "," at ");return n.displayName&&q.includes("<anonymous>")&&(q=q.replace("<anonymous>",n.displayName)),q}while(1<=w&&0<=k);break}}}finally{Ne=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?se(n):""}function ge(n){switch(n.tag){case 5:return se(n.type);case 16:return se("Lazy");case 13:return se("Suspense");case 19:return se("SuspenseList");case 0:case 2:case 15:return n=oe(n.type,!1),n;case 11:return n=oe(n.type.render,!1),n;case 1:return n=oe(n.type,!0),n;default:return""}}function Ee(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case E:return"Fragment";case L:return"Portal";case V:return"Profiler";case R:return"StrictMode";case j:return"Suspense";case H:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case F:return(n.displayName||"Context")+".Consumer";case G:return(n._context.displayName||"Context")+".Provider";case W:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case te:return i=n.displayName||null,i!==null?i:Ee(n.type)||"Memo";case z:i=n._payload,n=n._init;try{return Ee(n(i))}catch{}}return null}function Ue(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ee(i);case 8:return i===R?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function _e(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function ze(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function St(n){var i=ze(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),l=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var h=a.get,f=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return h.call(this)},set:function(w){l=""+w,f.call(this,w)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return l},setValue:function(w){l=""+w},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function je(n){n._valueTracker||(n._valueTracker=St(n))}function Mt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),l="";return n&&(l=ze(n)?n.checked?"true":"false":n.value),n=l,n!==a?(i.setValue(n),!0):!1}function Tt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function dt(n,i){var a=i.checked;return J({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function tn(n,i){var a=i.defaultValue==null?"":i.defaultValue,l=i.checked!=null?i.checked:i.defaultChecked;a=_e(i.value!=null?i.value:a),n._wrapperState={initialChecked:l,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function $t(n,i){i=i.checked,i!=null&&O(n,"checked",i,!1)}function pn(n,i){$t(n,i);var a=_e(i.value),l=i.type;if(a!=null)l==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(l==="submit"||l==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?kn(n,i.type,a):i.hasOwnProperty("defaultValue")&&kn(n,i.type,_e(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Ft(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var l=i.type;if(!(l!=="submit"&&l!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function kn(n,i,a){(i!=="number"||Tt(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var zt=Array.isArray;function sn(n,i,a,l){if(n=n.options,i){i={};for(var h=0;h<a.length;h++)i["$"+a[h]]=!0;for(a=0;a<n.length;a++)h=i.hasOwnProperty("$"+n[a].value),n[a].selected!==h&&(n[a].selected=h),h&&l&&(n[a].defaultSelected=!0)}else{for(a=""+_e(a),i=null,h=0;h<n.length;h++){if(n[h].value===a){n[h].selected=!0,l&&(n[h].defaultSelected=!0);return}i!==null||n[h].disabled||(i=n[h])}i!==null&&(i.selected=!0)}}function Tn(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return J({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Dn(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(zt(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:_e(a)}}function Z(n,i){var a=_e(i.value),l=_e(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),l!=null&&(n.defaultValue=""+l)}function Ln(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function Lt(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Dt(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?Lt(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Le,Zt=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,l,h){MSApp.execUnsafeLocalFunction(function(){return n(i,a,l,h)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Le=Le||document.createElement("div"),Le.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Le.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function Je(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var nt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},D=["Webkit","ms","Moz","O"];Object.keys(nt).forEach(function(n){D.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),nt[i]=nt[n]})});function A(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||nt.hasOwnProperty(n)&&nt[n]?(""+i).trim():i+"px"}function ie(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var l=a.indexOf("--")===0,h=A(a,i[a],l);a==="float"&&(a="cssFloat"),l?n.setProperty(a,h):n[a]=h}}var Se=J({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function me(n,i){if(i){if(Se[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function be(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pe=null;function de(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var fe=null,we=null,B=null;function pe(n){if(n=Ea(n)){if(typeof fe!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Mo(i),fe(n.stateNode,n.type,i))}}function he(n){we?B?B.push(n):B=[n]:we=n}function Re(){if(we){var n=we,i=B;if(B=we=null,pe(n),i)for(n=0;n<i.length;n++)pe(i[n])}}function Te(n,i){return n(i)}function Ce(){}var Ke=!1;function ct(n,i,a){if(Ke)return n(i,a);Ke=!0;try{return Te(n,i,a)}finally{Ke=!1,(we!==null||B!==null)&&(Ce(),Re())}}function ye(n,i){var a=n.stateNode;if(a===null)return null;var l=Mo(a);if(l===null)return null;a=l[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(n=n.type,l=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!l;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var Qe=!1;if(d)try{var st={};Object.defineProperty(st,"passive",{get:function(){Qe=!0}}),window.addEventListener("test",st,st),window.removeEventListener("test",st,st)}catch{Qe=!1}function Oe(n,i,a,l,h,f,w,k,q){var ue=Array.prototype.slice.call(arguments,3);try{i.apply(a,ue)}catch(xe){this.onError(xe)}}var vt=!1,Xt=null,$n=!1,cs=null,na={onError:function(n){vt=!0,Xt=n}};function tc(n,i,a,l,h,f,w,k,q){vt=!1,Xt=null,Oe.apply(na,arguments)}function io(n,i,a,l,h,f,w,k,q){if(tc.apply(this,arguments),vt){if(vt){var ue=Xt;vt=!1,Xt=null}else throw Error(t(198));$n||($n=!0,cs=ue)}}function Ai(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function bi(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function us(n){if(Ai(n)!==n)throw Error(t(188))}function ro(n){var i=n.alternate;if(!i){if(i=Ai(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,l=i;;){var h=a.return;if(h===null)break;var f=h.alternate;if(f===null){if(l=h.return,l!==null){a=l;continue}break}if(h.child===f.child){for(f=h.child;f;){if(f===a)return us(h),n;if(f===l)return us(h),i;f=f.sibling}throw Error(t(188))}if(a.return!==l.return)a=h,l=f;else{for(var w=!1,k=h.child;k;){if(k===a){w=!0,a=h,l=f;break}if(k===l){w=!0,l=h,a=f;break}k=k.sibling}if(!w){for(k=f.child;k;){if(k===a){w=!0,a=f,l=h;break}if(k===l){w=!0,l=f,a=h;break}k=k.sibling}if(!w)throw Error(t(189))}}if(a.alternate!==l)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function ia(n){return n=ro(n),n!==null?Or(n):null}function Or(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Or(n);if(i!==null)return i;n=n.sibling}return null}var ra=e.unstable_scheduleCallback,sa=e.unstable_cancelCallback,kr=e.unstable_shouldYield,nc=e.unstable_requestPaint,Ht=e.unstable_now,so=e.unstable_getCurrentPriorityLevel,aa=e.unstable_ImmediatePriority,ao=e.unstable_UserBlockingPriority,hs=e.unstable_NormalPriority,oo=e.unstable_LowPriority,b=e.unstable_IdlePriority,X=null,le=null;function ne(n){if(le&&typeof le.onCommitFiberRoot=="function")try{le.onCommitFiberRoot(X,n,void 0,(n.current.flags&128)===128)}catch{}}var ee=Math.clz32?Math.clz32:De,Ie=Math.log,He=Math.LN2;function De(n){return n>>>=0,n===0?32:31-(Ie(n)/He|0)|0}var Fe=64,Ve=4194304;function it(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function ut(n,i){var a=n.pendingLanes;if(a===0)return 0;var l=0,h=n.suspendedLanes,f=n.pingedLanes,w=a&268435455;if(w!==0){var k=w&~h;k!==0?l=it(k):(f&=w,f!==0&&(l=it(f)))}else w=a&~h,w!==0?l=it(w):f!==0&&(l=it(f));if(l===0)return 0;if(i!==0&&i!==l&&(i&h)===0&&(h=l&-l,f=i&-i,h>=f||h===16&&(f&4194240)!==0))return i;if((l&4)!==0&&(l|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=l;0<i;)a=31-ee(i),h=1<<a,l|=n[a],i&=~h;return l}function We(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function pt(n,i){for(var a=n.suspendedLanes,l=n.pingedLanes,h=n.expirationTimes,f=n.pendingLanes;0<f;){var w=31-ee(f),k=1<<w,q=h[w];q===-1?((k&a)===0||(k&l)!==0)&&(h[w]=We(k,i)):q<=i&&(n.expiredLanes|=k),f&=~k}}function Gt(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Pt(){var n=Fe;return Fe<<=1,(Fe&4194240)===0&&(Fe=64),n}function Ct(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function Qt(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-ee(i),n[i]=a}function Xe(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var l=n.eventTimes;for(n=n.expirationTimes;0<a;){var h=31-ee(a),f=1<<h;i[h]=0,l[h]=-1,n[h]=-1,a&=~f}}function an(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var l=31-ee(a),h=1<<l;h&i|n[l]&i&&(n[l]|=i),a&=~h}}var $e=0;function Ci(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var on,or,hi,Ri,_t,jt=!1,wn=[],wt=null,It=null,mn=null,lr=new Map,oa=new Map,cr=[],a0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Dd(n,i){switch(n){case"focusin":case"focusout":wt=null;break;case"dragenter":case"dragleave":It=null;break;case"mouseover":case"mouseout":mn=null;break;case"pointerover":case"pointerout":lr.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":oa.delete(i.pointerId)}}function la(n,i,a,l,h,f){return n===null||n.nativeEvent!==f?(n={blockedOn:i,domEventName:a,eventSystemFlags:l,nativeEvent:f,targetContainers:[h]},i!==null&&(i=Ea(i),i!==null&&or(i)),n):(n.eventSystemFlags|=l,i=n.targetContainers,h!==null&&i.indexOf(h)===-1&&i.push(h),n)}function o0(n,i,a,l,h){switch(i){case"focusin":return wt=la(wt,n,i,a,l,h),!0;case"dragenter":return It=la(It,n,i,a,l,h),!0;case"mouseover":return mn=la(mn,n,i,a,l,h),!0;case"pointerover":var f=h.pointerId;return lr.set(f,la(lr.get(f)||null,n,i,a,l,h)),!0;case"gotpointercapture":return f=h.pointerId,oa.set(f,la(oa.get(f)||null,n,i,a,l,h)),!0}return!1}function Ld(n){var i=Br(n.target);if(i!==null){var a=Ai(i);if(a!==null){if(i=a.tag,i===13){if(i=bi(a),i!==null){n.blockedOn=i,_t(n.priority,function(){hi(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function lo(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=rc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var l=new a.constructor(a.type,a);Pe=l,a.target.dispatchEvent(l),Pe=null}else return i=Ea(a),i!==null&&or(i),n.blockedOn=a,!1;i.shift()}return!0}function Id(n,i,a){lo(n)&&a.delete(i)}function l0(){jt=!1,wt!==null&&lo(wt)&&(wt=null),It!==null&&lo(It)&&(It=null),mn!==null&&lo(mn)&&(mn=null),lr.forEach(Id),oa.forEach(Id)}function ca(n,i){n.blockedOn===i&&(n.blockedOn=null,jt||(jt=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,l0)))}function ua(n){function i(h){return ca(h,n)}if(0<wn.length){ca(wn[0],n);for(var a=1;a<wn.length;a++){var l=wn[a];l.blockedOn===n&&(l.blockedOn=null)}}for(wt!==null&&ca(wt,n),It!==null&&ca(It,n),mn!==null&&ca(mn,n),lr.forEach(i),oa.forEach(i),a=0;a<cr.length;a++)l=cr[a],l.blockedOn===n&&(l.blockedOn=null);for(;0<cr.length&&(a=cr[0],a.blockedOn===null);)Ld(a),a.blockedOn===null&&cr.shift()}var ds=C.ReactCurrentBatchConfig,co=!0;function c0(n,i,a,l){var h=$e,f=ds.transition;ds.transition=null;try{$e=1,ic(n,i,a,l)}finally{$e=h,ds.transition=f}}function u0(n,i,a,l){var h=$e,f=ds.transition;ds.transition=null;try{$e=4,ic(n,i,a,l)}finally{$e=h,ds.transition=f}}function ic(n,i,a,l){if(co){var h=rc(n,i,a,l);if(h===null)Sc(n,i,l,uo,a),Dd(n,l);else if(o0(h,n,i,a,l))l.stopPropagation();else if(Dd(n,l),i&4&&-1<a0.indexOf(n)){for(;h!==null;){var f=Ea(h);if(f!==null&&on(f),f=rc(n,i,a,l),f===null&&Sc(n,i,l,uo,a),f===h)break;h=f}h!==null&&l.stopPropagation()}else Sc(n,i,l,null,a)}}var uo=null;function rc(n,i,a,l){if(uo=null,n=de(l),n=Br(n),n!==null)if(i=Ai(n),i===null)n=null;else if(a=i.tag,a===13){if(n=bi(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return uo=n,null}function Ud(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(so()){case aa:return 1;case ao:return 4;case hs:case oo:return 16;case b:return 536870912;default:return 16}default:return 16}}var ur=null,sc=null,ho=null;function Fd(){if(ho)return ho;var n,i=sc,a=i.length,l,h="value"in ur?ur.value:ur.textContent,f=h.length;for(n=0;n<a&&i[n]===h[n];n++);var w=a-n;for(l=1;l<=w&&i[a-l]===h[f-l];l++);return ho=h.slice(n,1<l?1-l:void 0)}function fo(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function po(){return!0}function Od(){return!1}function Zn(n){function i(a,l,h,f,w){this._reactName=a,this._targetInst=h,this.type=l,this.nativeEvent=f,this.target=w,this.currentTarget=null;for(var k in n)n.hasOwnProperty(k)&&(a=n[k],this[k]=a?a(f):f[k]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?po:Od,this.isPropagationStopped=Od,this}return J(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=po)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=po)},persist:function(){},isPersistent:po}),i}var fs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ac=Zn(fs),ha=J({},fs,{view:0,detail:0}),h0=Zn(ha),oc,lc,da,mo=J({},ha,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:uc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==da&&(da&&n.type==="mousemove"?(oc=n.screenX-da.screenX,lc=n.screenY-da.screenY):lc=oc=0,da=n),oc)},movementY:function(n){return"movementY"in n?n.movementY:lc}}),kd=Zn(mo),d0=J({},mo,{dataTransfer:0}),f0=Zn(d0),p0=J({},ha,{relatedTarget:0}),cc=Zn(p0),m0=J({},fs,{animationName:0,elapsedTime:0,pseudoElement:0}),g0=Zn(m0),_0=J({},fs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),v0=Zn(_0),x0=J({},fs,{data:0}),Bd=Zn(x0),y0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},S0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},E0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function M0(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=E0[n])?!!i[n]:!1}function uc(){return M0}var T0=J({},ha,{key:function(n){if(n.key){var i=y0[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=fo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?S0[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:uc,charCode:function(n){return n.type==="keypress"?fo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?fo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),w0=Zn(T0),A0=J({},mo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),zd=Zn(A0),b0=J({},ha,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:uc}),C0=Zn(b0),R0=J({},fs,{propertyName:0,elapsedTime:0,pseudoElement:0}),P0=Zn(R0),N0=J({},mo,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),D0=Zn(N0),L0=[9,13,27,32],hc=d&&"CompositionEvent"in window,fa=null;d&&"documentMode"in document&&(fa=document.documentMode);var I0=d&&"TextEvent"in window&&!fa,Hd=d&&(!hc||fa&&8<fa&&11>=fa),Gd=" ",Vd=!1;function Wd(n,i){switch(n){case"keyup":return L0.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Xd(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ps=!1;function U0(n,i){switch(n){case"compositionend":return Xd(i);case"keypress":return i.which!==32?null:(Vd=!0,Gd);case"textInput":return n=i.data,n===Gd&&Vd?null:n;default:return null}}function F0(n,i){if(ps)return n==="compositionend"||!hc&&Wd(n,i)?(n=Fd(),ho=sc=ur=null,ps=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Hd&&i.locale!=="ko"?null:i.data;default:return null}}var O0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function qd(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!O0[n.type]:i==="textarea"}function Yd(n,i,a,l){he(l),i=yo(i,"onChange"),0<i.length&&(a=new ac("onChange","change",null,a,l),n.push({event:a,listeners:i}))}var pa=null,ma=null;function k0(n){df(n,0)}function go(n){var i=xs(n);if(Mt(i))return n}function B0(n,i){if(n==="change")return i}var Kd=!1;if(d){var dc;if(d){var fc="oninput"in document;if(!fc){var $d=document.createElement("div");$d.setAttribute("oninput","return;"),fc=typeof $d.oninput=="function"}dc=fc}else dc=!1;Kd=dc&&(!document.documentMode||9<document.documentMode)}function Zd(){pa&&(pa.detachEvent("onpropertychange",Qd),ma=pa=null)}function Qd(n){if(n.propertyName==="value"&&go(ma)){var i=[];Yd(i,ma,n,de(n)),ct(k0,i)}}function z0(n,i,a){n==="focusin"?(Zd(),pa=i,ma=a,pa.attachEvent("onpropertychange",Qd)):n==="focusout"&&Zd()}function H0(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return go(ma)}function G0(n,i){if(n==="click")return go(i)}function V0(n,i){if(n==="input"||n==="change")return go(i)}function W0(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var di=typeof Object.is=="function"?Object.is:W0;function ga(n,i){if(di(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),l=Object.keys(i);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var h=a[l];if(!m.call(i,h)||!di(n[h],i[h]))return!1}return!0}function Jd(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function jd(n,i){var a=Jd(n);n=0;for(var l;a;){if(a.nodeType===3){if(l=n+a.textContent.length,n<=i&&l>=i)return{node:a,offset:i-n};n=l}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Jd(a)}}function ef(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?ef(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function tf(){for(var n=window,i=Tt();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Tt(n.document)}return i}function pc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function X0(n){var i=tf(),a=n.focusedElem,l=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&ef(a.ownerDocument.documentElement,a)){if(l!==null&&pc(a)){if(i=l.start,n=l.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var h=a.textContent.length,f=Math.min(l.start,h);l=l.end===void 0?f:Math.min(l.end,h),!n.extend&&f>l&&(h=l,l=f,f=h),h=jd(a,f);var w=jd(a,l);h&&w&&(n.rangeCount!==1||n.anchorNode!==h.node||n.anchorOffset!==h.offset||n.focusNode!==w.node||n.focusOffset!==w.offset)&&(i=i.createRange(),i.setStart(h.node,h.offset),n.removeAllRanges(),f>l?(n.addRange(i),n.extend(w.node,w.offset)):(i.setEnd(w.node,w.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var q0=d&&"documentMode"in document&&11>=document.documentMode,ms=null,mc=null,_a=null,gc=!1;function nf(n,i,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;gc||ms==null||ms!==Tt(l)||(l=ms,"selectionStart"in l&&pc(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),_a&&ga(_a,l)||(_a=l,l=yo(mc,"onSelect"),0<l.length&&(i=new ac("onSelect","select",null,i,a),n.push({event:i,listeners:l}),i.target=ms)))}function _o(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var gs={animationend:_o("Animation","AnimationEnd"),animationiteration:_o("Animation","AnimationIteration"),animationstart:_o("Animation","AnimationStart"),transitionend:_o("Transition","TransitionEnd")},_c={},rf={};d&&(rf=document.createElement("div").style,"AnimationEvent"in window||(delete gs.animationend.animation,delete gs.animationiteration.animation,delete gs.animationstart.animation),"TransitionEvent"in window||delete gs.transitionend.transition);function vo(n){if(_c[n])return _c[n];if(!gs[n])return n;var i=gs[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in rf)return _c[n]=i[a];return n}var sf=vo("animationend"),af=vo("animationiteration"),of=vo("animationstart"),lf=vo("transitionend"),cf=new Map,uf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function hr(n,i){cf.set(n,i),c(i,[n])}for(var vc=0;vc<uf.length;vc++){var xc=uf[vc],Y0=xc.toLowerCase(),K0=xc[0].toUpperCase()+xc.slice(1);hr(Y0,"on"+K0)}hr(sf,"onAnimationEnd"),hr(af,"onAnimationIteration"),hr(of,"onAnimationStart"),hr("dblclick","onDoubleClick"),hr("focusin","onFocus"),hr("focusout","onBlur"),hr(lf,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),c("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),c("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),c("onBeforeInput",["compositionend","keypress","textInput","paste"]),c("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var va="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),$0=new Set("cancel close invalid load scroll toggle".split(" ").concat(va));function hf(n,i,a){var l=n.type||"unknown-event";n.currentTarget=a,io(l,i,void 0,n),n.currentTarget=null}function df(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var l=n[a],h=l.event;l=l.listeners;e:{var f=void 0;if(i)for(var w=l.length-1;0<=w;w--){var k=l[w],q=k.instance,ue=k.currentTarget;if(k=k.listener,q!==f&&h.isPropagationStopped())break e;hf(h,k,ue),f=q}else for(w=0;w<l.length;w++){if(k=l[w],q=k.instance,ue=k.currentTarget,k=k.listener,q!==f&&h.isPropagationStopped())break e;hf(h,k,ue),f=q}}}if($n)throw n=cs,$n=!1,cs=null,n}function kt(n,i){var a=i[bc];a===void 0&&(a=i[bc]=new Set);var l=n+"__bubble";a.has(l)||(ff(i,n,2,!1),a.add(l))}function yc(n,i,a){var l=0;i&&(l|=4),ff(a,n,l,i)}var xo="_reactListening"+Math.random().toString(36).slice(2);function xa(n){if(!n[xo]){n[xo]=!0,r.forEach(function(a){a!=="selectionchange"&&($0.has(a)||yc(a,!1,n),yc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[xo]||(i[xo]=!0,yc("selectionchange",!1,i))}}function ff(n,i,a,l){switch(Ud(i)){case 1:var h=c0;break;case 4:h=u0;break;default:h=ic}a=h.bind(null,i,a,n),h=void 0,!Qe||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(h=!0),l?h!==void 0?n.addEventListener(i,a,{capture:!0,passive:h}):n.addEventListener(i,a,!0):h!==void 0?n.addEventListener(i,a,{passive:h}):n.addEventListener(i,a,!1)}function Sc(n,i,a,l,h){var f=l;if((i&1)===0&&(i&2)===0&&l!==null)e:for(;;){if(l===null)return;var w=l.tag;if(w===3||w===4){var k=l.stateNode.containerInfo;if(k===h||k.nodeType===8&&k.parentNode===h)break;if(w===4)for(w=l.return;w!==null;){var q=w.tag;if((q===3||q===4)&&(q=w.stateNode.containerInfo,q===h||q.nodeType===8&&q.parentNode===h))return;w=w.return}for(;k!==null;){if(w=Br(k),w===null)return;if(q=w.tag,q===5||q===6){l=f=w;continue e}k=k.parentNode}}l=l.return}ct(function(){var ue=f,xe=de(a),Me=[];e:{var ve=cf.get(n);if(ve!==void 0){var Be=ac,qe=n;switch(n){case"keypress":if(fo(a)===0)break e;case"keydown":case"keyup":Be=w0;break;case"focusin":qe="focus",Be=cc;break;case"focusout":qe="blur",Be=cc;break;case"beforeblur":case"afterblur":Be=cc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Be=kd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Be=f0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Be=C0;break;case sf:case af:case of:Be=g0;break;case lf:Be=P0;break;case"scroll":Be=h0;break;case"wheel":Be=D0;break;case"copy":case"cut":case"paste":Be=v0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Be=zd}var Ye=(i&4)!==0,en=!Ye&&n==="scroll",re=Ye?ve!==null?ve+"Capture":null:ve;Ye=[];for(var $=ue,ce;$!==null;){ce=$;var Ae=ce.stateNode;if(ce.tag===5&&Ae!==null&&(ce=Ae,re!==null&&(Ae=ye($,re),Ae!=null&&Ye.push(ya($,Ae,ce)))),en)break;$=$.return}0<Ye.length&&(ve=new Be(ve,qe,null,a,xe),Me.push({event:ve,listeners:Ye}))}}if((i&7)===0){e:{if(ve=n==="mouseover"||n==="pointerover",Be=n==="mouseout"||n==="pointerout",ve&&a!==Pe&&(qe=a.relatedTarget||a.fromElement)&&(Br(qe)||qe[Vi]))break e;if((Be||ve)&&(ve=xe.window===xe?xe:(ve=xe.ownerDocument)?ve.defaultView||ve.parentWindow:window,Be?(qe=a.relatedTarget||a.toElement,Be=ue,qe=qe?Br(qe):null,qe!==null&&(en=Ai(qe),qe!==en||qe.tag!==5&&qe.tag!==6)&&(qe=null)):(Be=null,qe=ue),Be!==qe)){if(Ye=kd,Ae="onMouseLeave",re="onMouseEnter",$="mouse",(n==="pointerout"||n==="pointerover")&&(Ye=zd,Ae="onPointerLeave",re="onPointerEnter",$="pointer"),en=Be==null?ve:xs(Be),ce=qe==null?ve:xs(qe),ve=new Ye(Ae,$+"leave",Be,a,xe),ve.target=en,ve.relatedTarget=ce,Ae=null,Br(xe)===ue&&(Ye=new Ye(re,$+"enter",qe,a,xe),Ye.target=ce,Ye.relatedTarget=en,Ae=Ye),en=Ae,Be&&qe)t:{for(Ye=Be,re=qe,$=0,ce=Ye;ce;ce=_s(ce))$++;for(ce=0,Ae=re;Ae;Ae=_s(Ae))ce++;for(;0<$-ce;)Ye=_s(Ye),$--;for(;0<ce-$;)re=_s(re),ce--;for(;$--;){if(Ye===re||re!==null&&Ye===re.alternate)break t;Ye=_s(Ye),re=_s(re)}Ye=null}else Ye=null;Be!==null&&pf(Me,ve,Be,Ye,!1),qe!==null&&en!==null&&pf(Me,en,qe,Ye,!0)}}e:{if(ve=ue?xs(ue):window,Be=ve.nodeName&&ve.nodeName.toLowerCase(),Be==="select"||Be==="input"&&ve.type==="file")var Ze=B0;else if(qd(ve))if(Kd)Ze=V0;else{Ze=H0;var et=z0}else(Be=ve.nodeName)&&Be.toLowerCase()==="input"&&(ve.type==="checkbox"||ve.type==="radio")&&(Ze=G0);if(Ze&&(Ze=Ze(n,ue))){Yd(Me,Ze,a,xe);break e}et&&et(n,ve,ue),n==="focusout"&&(et=ve._wrapperState)&&et.controlled&&ve.type==="number"&&kn(ve,"number",ve.value)}switch(et=ue?xs(ue):window,n){case"focusin":(qd(et)||et.contentEditable==="true")&&(ms=et,mc=ue,_a=null);break;case"focusout":_a=mc=ms=null;break;case"mousedown":gc=!0;break;case"contextmenu":case"mouseup":case"dragend":gc=!1,nf(Me,a,xe);break;case"selectionchange":if(q0)break;case"keydown":case"keyup":nf(Me,a,xe)}var tt;if(hc)e:{switch(n){case"compositionstart":var at="onCompositionStart";break e;case"compositionend":at="onCompositionEnd";break e;case"compositionupdate":at="onCompositionUpdate";break e}at=void 0}else ps?Wd(n,a)&&(at="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(at="onCompositionStart");at&&(Hd&&a.locale!=="ko"&&(ps||at!=="onCompositionStart"?at==="onCompositionEnd"&&ps&&(tt=Fd()):(ur=xe,sc="value"in ur?ur.value:ur.textContent,ps=!0)),et=yo(ue,at),0<et.length&&(at=new Bd(at,n,null,a,xe),Me.push({event:at,listeners:et}),tt?at.data=tt:(tt=Xd(a),tt!==null&&(at.data=tt)))),(tt=I0?U0(n,a):F0(n,a))&&(ue=yo(ue,"onBeforeInput"),0<ue.length&&(xe=new Bd("onBeforeInput","beforeinput",null,a,xe),Me.push({event:xe,listeners:ue}),xe.data=tt))}df(Me,i)})}function ya(n,i,a){return{instance:n,listener:i,currentTarget:a}}function yo(n,i){for(var a=i+"Capture",l=[];n!==null;){var h=n,f=h.stateNode;h.tag===5&&f!==null&&(h=f,f=ye(n,a),f!=null&&l.unshift(ya(n,f,h)),f=ye(n,i),f!=null&&l.push(ya(n,f,h))),n=n.return}return l}function _s(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function pf(n,i,a,l,h){for(var f=i._reactName,w=[];a!==null&&a!==l;){var k=a,q=k.alternate,ue=k.stateNode;if(q!==null&&q===l)break;k.tag===5&&ue!==null&&(k=ue,h?(q=ye(a,f),q!=null&&w.unshift(ya(a,q,k))):h||(q=ye(a,f),q!=null&&w.push(ya(a,q,k)))),a=a.return}w.length!==0&&n.push({event:i,listeners:w})}var Z0=/\r\n?/g,Q0=/\u0000|\uFFFD/g;function mf(n){return(typeof n=="string"?n:""+n).replace(Z0,`
`).replace(Q0,"")}function So(n,i,a){if(i=mf(i),mf(n)!==i&&a)throw Error(t(425))}function Eo(){}var Ec=null,Mc=null;function Tc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var wc=typeof setTimeout=="function"?setTimeout:void 0,J0=typeof clearTimeout=="function"?clearTimeout:void 0,gf=typeof Promise=="function"?Promise:void 0,j0=typeof queueMicrotask=="function"?queueMicrotask:typeof gf<"u"?function(n){return gf.resolve(null).then(n).catch(e_)}:wc;function e_(n){setTimeout(function(){throw n})}function Ac(n,i){var a=i,l=0;do{var h=a.nextSibling;if(n.removeChild(a),h&&h.nodeType===8)if(a=h.data,a==="/$"){if(l===0){n.removeChild(h),ua(i);return}l--}else a!=="$"&&a!=="$?"&&a!=="$!"||l++;a=h}while(a);ua(i)}function dr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function _f(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var vs=Math.random().toString(36).slice(2),Pi="__reactFiber$"+vs,Sa="__reactProps$"+vs,Vi="__reactContainer$"+vs,bc="__reactEvents$"+vs,t_="__reactListeners$"+vs,n_="__reactHandles$"+vs;function Br(n){var i=n[Pi];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Vi]||a[Pi]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=_f(n);n!==null;){if(a=n[Pi])return a;n=_f(n)}return i}n=a,a=n.parentNode}return null}function Ea(n){return n=n[Pi]||n[Vi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function xs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Mo(n){return n[Sa]||null}var Cc=[],ys=-1;function fr(n){return{current:n}}function Bt(n){0>ys||(n.current=Cc[ys],Cc[ys]=null,ys--)}function Ot(n,i){ys++,Cc[ys]=n.current,n.current=i}var pr={},An=fr(pr),Bn=fr(!1),zr=pr;function Ss(n,i){var a=n.type.contextTypes;if(!a)return pr;var l=n.stateNode;if(l&&l.__reactInternalMemoizedUnmaskedChildContext===i)return l.__reactInternalMemoizedMaskedChildContext;var h={},f;for(f in a)h[f]=i[f];return l&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=h),h}function zn(n){return n=n.childContextTypes,n!=null}function To(){Bt(Bn),Bt(An)}function vf(n,i,a){if(An.current!==pr)throw Error(t(168));Ot(An,i),Ot(Bn,a)}function xf(n,i,a){var l=n.stateNode;if(i=i.childContextTypes,typeof l.getChildContext!="function")return a;l=l.getChildContext();for(var h in l)if(!(h in i))throw Error(t(108,Ue(n)||"Unknown",h));return J({},a,l)}function wo(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||pr,zr=An.current,Ot(An,n),Ot(Bn,Bn.current),!0}function yf(n,i,a){var l=n.stateNode;if(!l)throw Error(t(169));a?(n=xf(n,i,zr),l.__reactInternalMemoizedMergedChildContext=n,Bt(Bn),Bt(An),Ot(An,n)):Bt(Bn),Ot(Bn,a)}var Wi=null,Ao=!1,Rc=!1;function Sf(n){Wi===null?Wi=[n]:Wi.push(n)}function i_(n){Ao=!0,Sf(n)}function mr(){if(!Rc&&Wi!==null){Rc=!0;var n=0,i=$e;try{var a=Wi;for($e=1;n<a.length;n++){var l=a[n];do l=l(!0);while(l!==null)}Wi=null,Ao=!1}catch(h){throw Wi!==null&&(Wi=Wi.slice(n+1)),ra(aa,mr),h}finally{$e=i,Rc=!1}}return null}var Es=[],Ms=0,bo=null,Co=0,ri=[],si=0,Hr=null,Xi=1,qi="";function Gr(n,i){Es[Ms++]=Co,Es[Ms++]=bo,bo=n,Co=i}function Ef(n,i,a){ri[si++]=Xi,ri[si++]=qi,ri[si++]=Hr,Hr=n;var l=Xi;n=qi;var h=32-ee(l)-1;l&=~(1<<h),a+=1;var f=32-ee(i)+h;if(30<f){var w=h-h%5;f=(l&(1<<w)-1).toString(32),l>>=w,h-=w,Xi=1<<32-ee(i)+h|a<<h|l,qi=f+n}else Xi=1<<f|a<<h|l,qi=n}function Pc(n){n.return!==null&&(Gr(n,1),Ef(n,1,0))}function Nc(n){for(;n===bo;)bo=Es[--Ms],Es[Ms]=null,Co=Es[--Ms],Es[Ms]=null;for(;n===Hr;)Hr=ri[--si],ri[si]=null,qi=ri[--si],ri[si]=null,Xi=ri[--si],ri[si]=null}var Qn=null,Jn=null,Vt=!1,fi=null;function Mf(n,i){var a=ci(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function Tf(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Qn=n,Jn=dr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Qn=n,Jn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Hr!==null?{id:Xi,overflow:qi}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=ci(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Qn=n,Jn=null,!0):!1;default:return!1}}function Dc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Lc(n){if(Vt){var i=Jn;if(i){var a=i;if(!Tf(n,i)){if(Dc(n))throw Error(t(418));i=dr(a.nextSibling);var l=Qn;i&&Tf(n,i)?Mf(l,a):(n.flags=n.flags&-4097|2,Vt=!1,Qn=n)}}else{if(Dc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Vt=!1,Qn=n}}}function wf(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Qn=n}function Ro(n){if(n!==Qn)return!1;if(!Vt)return wf(n),Vt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Tc(n.type,n.memoizedProps)),i&&(i=Jn)){if(Dc(n))throw Af(),Error(t(418));for(;i;)Mf(n,i),i=dr(i.nextSibling)}if(wf(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){Jn=dr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}Jn=null}}else Jn=Qn?dr(n.stateNode.nextSibling):null;return!0}function Af(){for(var n=Jn;n;)n=dr(n.nextSibling)}function Ts(){Jn=Qn=null,Vt=!1}function Ic(n){fi===null?fi=[n]:fi.push(n)}var r_=C.ReactCurrentBatchConfig;function Ma(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var l=a.stateNode}if(!l)throw Error(t(147,n));var h=l,f=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===f?i.ref:(i=function(w){var k=h.refs;w===null?delete k[f]:k[f]=w},i._stringRef=f,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Po(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function bf(n){var i=n._init;return i(n._payload)}function Cf(n){function i(re,$){if(n){var ce=re.deletions;ce===null?(re.deletions=[$],re.flags|=16):ce.push($)}}function a(re,$){if(!n)return null;for(;$!==null;)i(re,$),$=$.sibling;return null}function l(re,$){for(re=new Map;$!==null;)$.key!==null?re.set($.key,$):re.set($.index,$),$=$.sibling;return re}function h(re,$){return re=Mr(re,$),re.index=0,re.sibling=null,re}function f(re,$,ce){return re.index=ce,n?(ce=re.alternate,ce!==null?(ce=ce.index,ce<$?(re.flags|=2,$):ce):(re.flags|=2,$)):(re.flags|=1048576,$)}function w(re){return n&&re.alternate===null&&(re.flags|=2),re}function k(re,$,ce,Ae){return $===null||$.tag!==6?($=wu(ce,re.mode,Ae),$.return=re,$):($=h($,ce),$.return=re,$)}function q(re,$,ce,Ae){var Ze=ce.type;return Ze===E?xe(re,$,ce.props.children,Ae,ce.key):$!==null&&($.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===z&&bf(Ze)===$.type)?(Ae=h($,ce.props),Ae.ref=Ma(re,$,ce),Ae.return=re,Ae):(Ae=el(ce.type,ce.key,ce.props,null,re.mode,Ae),Ae.ref=Ma(re,$,ce),Ae.return=re,Ae)}function ue(re,$,ce,Ae){return $===null||$.tag!==4||$.stateNode.containerInfo!==ce.containerInfo||$.stateNode.implementation!==ce.implementation?($=Au(ce,re.mode,Ae),$.return=re,$):($=h($,ce.children||[]),$.return=re,$)}function xe(re,$,ce,Ae,Ze){return $===null||$.tag!==7?($=Zr(ce,re.mode,Ae,Ze),$.return=re,$):($=h($,ce),$.return=re,$)}function Me(re,$,ce){if(typeof $=="string"&&$!==""||typeof $=="number")return $=wu(""+$,re.mode,ce),$.return=re,$;if(typeof $=="object"&&$!==null){switch($.$$typeof){case U:return ce=el($.type,$.key,$.props,null,re.mode,ce),ce.ref=Ma(re,null,$),ce.return=re,ce;case L:return $=Au($,re.mode,ce),$.return=re,$;case z:var Ae=$._init;return Me(re,Ae($._payload),ce)}if(zt($)||K($))return $=Zr($,re.mode,ce,null),$.return=re,$;Po(re,$)}return null}function ve(re,$,ce,Ae){var Ze=$!==null?$.key:null;if(typeof ce=="string"&&ce!==""||typeof ce=="number")return Ze!==null?null:k(re,$,""+ce,Ae);if(typeof ce=="object"&&ce!==null){switch(ce.$$typeof){case U:return ce.key===Ze?q(re,$,ce,Ae):null;case L:return ce.key===Ze?ue(re,$,ce,Ae):null;case z:return Ze=ce._init,ve(re,$,Ze(ce._payload),Ae)}if(zt(ce)||K(ce))return Ze!==null?null:xe(re,$,ce,Ae,null);Po(re,ce)}return null}function Be(re,$,ce,Ae,Ze){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return re=re.get(ce)||null,k($,re,""+Ae,Ze);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case U:return re=re.get(Ae.key===null?ce:Ae.key)||null,q($,re,Ae,Ze);case L:return re=re.get(Ae.key===null?ce:Ae.key)||null,ue($,re,Ae,Ze);case z:var et=Ae._init;return Be(re,$,ce,et(Ae._payload),Ze)}if(zt(Ae)||K(Ae))return re=re.get(ce)||null,xe($,re,Ae,Ze,null);Po($,Ae)}return null}function qe(re,$,ce,Ae){for(var Ze=null,et=null,tt=$,at=$=0,vn=null;tt!==null&&at<ce.length;at++){tt.index>at?(vn=tt,tt=null):vn=tt.sibling;var At=ve(re,tt,ce[at],Ae);if(At===null){tt===null&&(tt=vn);break}n&&tt&&At.alternate===null&&i(re,tt),$=f(At,$,at),et===null?Ze=At:et.sibling=At,et=At,tt=vn}if(at===ce.length)return a(re,tt),Vt&&Gr(re,at),Ze;if(tt===null){for(;at<ce.length;at++)tt=Me(re,ce[at],Ae),tt!==null&&($=f(tt,$,at),et===null?Ze=tt:et.sibling=tt,et=tt);return Vt&&Gr(re,at),Ze}for(tt=l(re,tt);at<ce.length;at++)vn=Be(tt,re,at,ce[at],Ae),vn!==null&&(n&&vn.alternate!==null&&tt.delete(vn.key===null?at:vn.key),$=f(vn,$,at),et===null?Ze=vn:et.sibling=vn,et=vn);return n&&tt.forEach(function(Tr){return i(re,Tr)}),Vt&&Gr(re,at),Ze}function Ye(re,$,ce,Ae){var Ze=K(ce);if(typeof Ze!="function")throw Error(t(150));if(ce=Ze.call(ce),ce==null)throw Error(t(151));for(var et=Ze=null,tt=$,at=$=0,vn=null,At=ce.next();tt!==null&&!At.done;at++,At=ce.next()){tt.index>at?(vn=tt,tt=null):vn=tt.sibling;var Tr=ve(re,tt,At.value,Ae);if(Tr===null){tt===null&&(tt=vn);break}n&&tt&&Tr.alternate===null&&i(re,tt),$=f(Tr,$,at),et===null?Ze=Tr:et.sibling=Tr,et=Tr,tt=vn}if(At.done)return a(re,tt),Vt&&Gr(re,at),Ze;if(tt===null){for(;!At.done;at++,At=ce.next())At=Me(re,At.value,Ae),At!==null&&($=f(At,$,at),et===null?Ze=At:et.sibling=At,et=At);return Vt&&Gr(re,at),Ze}for(tt=l(re,tt);!At.done;at++,At=ce.next())At=Be(tt,re,at,At.value,Ae),At!==null&&(n&&At.alternate!==null&&tt.delete(At.key===null?at:At.key),$=f(At,$,at),et===null?Ze=At:et.sibling=At,et=At);return n&&tt.forEach(function(O_){return i(re,O_)}),Vt&&Gr(re,at),Ze}function en(re,$,ce,Ae){if(typeof ce=="object"&&ce!==null&&ce.type===E&&ce.key===null&&(ce=ce.props.children),typeof ce=="object"&&ce!==null){switch(ce.$$typeof){case U:e:{for(var Ze=ce.key,et=$;et!==null;){if(et.key===Ze){if(Ze=ce.type,Ze===E){if(et.tag===7){a(re,et.sibling),$=h(et,ce.props.children),$.return=re,re=$;break e}}else if(et.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===z&&bf(Ze)===et.type){a(re,et.sibling),$=h(et,ce.props),$.ref=Ma(re,et,ce),$.return=re,re=$;break e}a(re,et);break}else i(re,et);et=et.sibling}ce.type===E?($=Zr(ce.props.children,re.mode,Ae,ce.key),$.return=re,re=$):(Ae=el(ce.type,ce.key,ce.props,null,re.mode,Ae),Ae.ref=Ma(re,$,ce),Ae.return=re,re=Ae)}return w(re);case L:e:{for(et=ce.key;$!==null;){if($.key===et)if($.tag===4&&$.stateNode.containerInfo===ce.containerInfo&&$.stateNode.implementation===ce.implementation){a(re,$.sibling),$=h($,ce.children||[]),$.return=re,re=$;break e}else{a(re,$);break}else i(re,$);$=$.sibling}$=Au(ce,re.mode,Ae),$.return=re,re=$}return w(re);case z:return et=ce._init,en(re,$,et(ce._payload),Ae)}if(zt(ce))return qe(re,$,ce,Ae);if(K(ce))return Ye(re,$,ce,Ae);Po(re,ce)}return typeof ce=="string"&&ce!==""||typeof ce=="number"?(ce=""+ce,$!==null&&$.tag===6?(a(re,$.sibling),$=h($,ce),$.return=re,re=$):(a(re,$),$=wu(ce,re.mode,Ae),$.return=re,re=$),w(re)):a(re,$)}return en}var ws=Cf(!0),Rf=Cf(!1),No=fr(null),Do=null,As=null,Uc=null;function Fc(){Uc=As=Do=null}function Oc(n){var i=No.current;Bt(No),n._currentValue=i}function kc(n,i,a){for(;n!==null;){var l=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),n===a)break;n=n.return}}function bs(n,i){Do=n,Uc=As=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Hn=!0),n.firstContext=null)}function ai(n){var i=n._currentValue;if(Uc!==n)if(n={context:n,memoizedValue:i,next:null},As===null){if(Do===null)throw Error(t(308));As=n,Do.dependencies={lanes:0,firstContext:n}}else As=As.next=n;return i}var Vr=null;function Bc(n){Vr===null?Vr=[n]:Vr.push(n)}function Pf(n,i,a,l){var h=i.interleaved;return h===null?(a.next=a,Bc(i)):(a.next=h.next,h.next=a),i.interleaved=a,Yi(n,l)}function Yi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var gr=!1;function zc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Nf(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Ki(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function _r(n,i,a){var l=n.updateQueue;if(l===null)return null;if(l=l.shared,(Et&2)!==0){var h=l.pending;return h===null?i.next=i:(i.next=h.next,h.next=i),l.pending=i,Yi(n,a)}return h=l.interleaved,h===null?(i.next=i,Bc(l)):(i.next=h.next,h.next=i),l.interleaved=i,Yi(n,a)}function Lo(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var l=i.lanes;l&=n.pendingLanes,a|=l,i.lanes=a,an(n,a)}}function Df(n,i){var a=n.updateQueue,l=n.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var h=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var w={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};f===null?h=f=w:f=f.next=w,a=a.next}while(a!==null);f===null?h=f=i:f=f.next=i}else h=f=i;a={baseState:l.baseState,firstBaseUpdate:h,lastBaseUpdate:f,shared:l.shared,effects:l.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function Io(n,i,a,l){var h=n.updateQueue;gr=!1;var f=h.firstBaseUpdate,w=h.lastBaseUpdate,k=h.shared.pending;if(k!==null){h.shared.pending=null;var q=k,ue=q.next;q.next=null,w===null?f=ue:w.next=ue,w=q;var xe=n.alternate;xe!==null&&(xe=xe.updateQueue,k=xe.lastBaseUpdate,k!==w&&(k===null?xe.firstBaseUpdate=ue:k.next=ue,xe.lastBaseUpdate=q))}if(f!==null){var Me=h.baseState;w=0,xe=ue=q=null,k=f;do{var ve=k.lane,Be=k.eventTime;if((l&ve)===ve){xe!==null&&(xe=xe.next={eventTime:Be,lane:0,tag:k.tag,payload:k.payload,callback:k.callback,next:null});e:{var qe=n,Ye=k;switch(ve=i,Be=a,Ye.tag){case 1:if(qe=Ye.payload,typeof qe=="function"){Me=qe.call(Be,Me,ve);break e}Me=qe;break e;case 3:qe.flags=qe.flags&-65537|128;case 0:if(qe=Ye.payload,ve=typeof qe=="function"?qe.call(Be,Me,ve):qe,ve==null)break e;Me=J({},Me,ve);break e;case 2:gr=!0}}k.callback!==null&&k.lane!==0&&(n.flags|=64,ve=h.effects,ve===null?h.effects=[k]:ve.push(k))}else Be={eventTime:Be,lane:ve,tag:k.tag,payload:k.payload,callback:k.callback,next:null},xe===null?(ue=xe=Be,q=Me):xe=xe.next=Be,w|=ve;if(k=k.next,k===null){if(k=h.shared.pending,k===null)break;ve=k,k=ve.next,ve.next=null,h.lastBaseUpdate=ve,h.shared.pending=null}}while(!0);if(xe===null&&(q=Me),h.baseState=q,h.firstBaseUpdate=ue,h.lastBaseUpdate=xe,i=h.shared.interleaved,i!==null){h=i;do w|=h.lane,h=h.next;while(h!==i)}else f===null&&(h.shared.lanes=0);qr|=w,n.lanes=w,n.memoizedState=Me}}function Lf(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var l=n[i],h=l.callback;if(h!==null){if(l.callback=null,l=a,typeof h!="function")throw Error(t(191,h));h.call(l)}}}var Ta={},Ni=fr(Ta),wa=fr(Ta),Aa=fr(Ta);function Wr(n){if(n===Ta)throw Error(t(174));return n}function Hc(n,i){switch(Ot(Aa,i),Ot(wa,n),Ot(Ni,Ta),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Dt(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Dt(i,n)}Bt(Ni),Ot(Ni,i)}function Cs(){Bt(Ni),Bt(wa),Bt(Aa)}function If(n){Wr(Aa.current);var i=Wr(Ni.current),a=Dt(i,n.type);i!==a&&(Ot(wa,n),Ot(Ni,a))}function Gc(n){wa.current===n&&(Bt(Ni),Bt(wa))}var qt=fr(0);function Uo(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Vc=[];function Wc(){for(var n=0;n<Vc.length;n++)Vc[n]._workInProgressVersionPrimary=null;Vc.length=0}var Fo=C.ReactCurrentDispatcher,Xc=C.ReactCurrentBatchConfig,Xr=0,Yt=null,ln=null,gn=null,Oo=!1,ba=!1,Ca=0,s_=0;function bn(){throw Error(t(321))}function qc(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!di(n[a],i[a]))return!1;return!0}function Yc(n,i,a,l,h,f){if(Xr=f,Yt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Fo.current=n===null||n.memoizedState===null?c_:u_,n=a(l,h),ba){f=0;do{if(ba=!1,Ca=0,25<=f)throw Error(t(301));f+=1,gn=ln=null,i.updateQueue=null,Fo.current=h_,n=a(l,h)}while(ba)}if(Fo.current=zo,i=ln!==null&&ln.next!==null,Xr=0,gn=ln=Yt=null,Oo=!1,i)throw Error(t(300));return n}function Kc(){var n=Ca!==0;return Ca=0,n}function Di(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?Yt.memoizedState=gn=n:gn=gn.next=n,gn}function oi(){if(ln===null){var n=Yt.alternate;n=n!==null?n.memoizedState:null}else n=ln.next;var i=gn===null?Yt.memoizedState:gn.next;if(i!==null)gn=i,ln=n;else{if(n===null)throw Error(t(310));ln=n,n={memoizedState:ln.memoizedState,baseState:ln.baseState,baseQueue:ln.baseQueue,queue:ln.queue,next:null},gn===null?Yt.memoizedState=gn=n:gn=gn.next=n}return gn}function Ra(n,i){return typeof i=="function"?i(n):i}function $c(n){var i=oi(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var l=ln,h=l.baseQueue,f=a.pending;if(f!==null){if(h!==null){var w=h.next;h.next=f.next,f.next=w}l.baseQueue=h=f,a.pending=null}if(h!==null){f=h.next,l=l.baseState;var k=w=null,q=null,ue=f;do{var xe=ue.lane;if((Xr&xe)===xe)q!==null&&(q=q.next={lane:0,action:ue.action,hasEagerState:ue.hasEagerState,eagerState:ue.eagerState,next:null}),l=ue.hasEagerState?ue.eagerState:n(l,ue.action);else{var Me={lane:xe,action:ue.action,hasEagerState:ue.hasEagerState,eagerState:ue.eagerState,next:null};q===null?(k=q=Me,w=l):q=q.next=Me,Yt.lanes|=xe,qr|=xe}ue=ue.next}while(ue!==null&&ue!==f);q===null?w=l:q.next=k,di(l,i.memoizedState)||(Hn=!0),i.memoizedState=l,i.baseState=w,i.baseQueue=q,a.lastRenderedState=l}if(n=a.interleaved,n!==null){h=n;do f=h.lane,Yt.lanes|=f,qr|=f,h=h.next;while(h!==n)}else h===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function Zc(n){var i=oi(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var l=a.dispatch,h=a.pending,f=i.memoizedState;if(h!==null){a.pending=null;var w=h=h.next;do f=n(f,w.action),w=w.next;while(w!==h);di(f,i.memoizedState)||(Hn=!0),i.memoizedState=f,i.baseQueue===null&&(i.baseState=f),a.lastRenderedState=f}return[f,l]}function Uf(){}function Ff(n,i){var a=Yt,l=oi(),h=i(),f=!di(l.memoizedState,h);if(f&&(l.memoizedState=h,Hn=!0),l=l.queue,Qc(Bf.bind(null,a,l,n),[n]),l.getSnapshot!==i||f||gn!==null&&gn.memoizedState.tag&1){if(a.flags|=2048,Pa(9,kf.bind(null,a,l,h,i),void 0,null),_n===null)throw Error(t(349));(Xr&30)!==0||Of(a,i,h)}return h}function Of(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Yt.updateQueue,i===null?(i={lastEffect:null,stores:null},Yt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function kf(n,i,a,l){i.value=a,i.getSnapshot=l,zf(i)&&Hf(n)}function Bf(n,i,a){return a(function(){zf(i)&&Hf(n)})}function zf(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!di(n,a)}catch{return!0}}function Hf(n){var i=Yi(n,1);i!==null&&_i(i,n,1,-1)}function Gf(n){var i=Di();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ra,lastRenderedState:n},i.queue=n,n=n.dispatch=l_.bind(null,Yt,n),[i.memoizedState,n]}function Pa(n,i,a,l){return n={tag:n,create:i,destroy:a,deps:l,next:null},i=Yt.updateQueue,i===null?(i={lastEffect:null,stores:null},Yt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(l=a.next,a.next=n,n.next=l,i.lastEffect=n)),n}function Vf(){return oi().memoizedState}function ko(n,i,a,l){var h=Di();Yt.flags|=n,h.memoizedState=Pa(1|i,a,void 0,l===void 0?null:l)}function Bo(n,i,a,l){var h=oi();l=l===void 0?null:l;var f=void 0;if(ln!==null){var w=ln.memoizedState;if(f=w.destroy,l!==null&&qc(l,w.deps)){h.memoizedState=Pa(i,a,f,l);return}}Yt.flags|=n,h.memoizedState=Pa(1|i,a,f,l)}function Wf(n,i){return ko(8390656,8,n,i)}function Qc(n,i){return Bo(2048,8,n,i)}function Xf(n,i){return Bo(4,2,n,i)}function qf(n,i){return Bo(4,4,n,i)}function Yf(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Kf(n,i,a){return a=a!=null?a.concat([n]):null,Bo(4,4,Yf.bind(null,i,n),a)}function Jc(){}function $f(n,i){var a=oi();i=i===void 0?null:i;var l=a.memoizedState;return l!==null&&i!==null&&qc(i,l[1])?l[0]:(a.memoizedState=[n,i],n)}function Zf(n,i){var a=oi();i=i===void 0?null:i;var l=a.memoizedState;return l!==null&&i!==null&&qc(i,l[1])?l[0]:(n=n(),a.memoizedState=[n,i],n)}function Qf(n,i,a){return(Xr&21)===0?(n.baseState&&(n.baseState=!1,Hn=!0),n.memoizedState=a):(di(a,i)||(a=Pt(),Yt.lanes|=a,qr|=a,n.baseState=!0),i)}function a_(n,i){var a=$e;$e=a!==0&&4>a?a:4,n(!0);var l=Xc.transition;Xc.transition={};try{n(!1),i()}finally{$e=a,Xc.transition=l}}function Jf(){return oi().memoizedState}function o_(n,i,a){var l=Sr(n);if(a={lane:l,action:a,hasEagerState:!1,eagerState:null,next:null},jf(n))ep(i,a);else if(a=Pf(n,i,a,l),a!==null){var h=Un();_i(a,n,l,h),tp(a,i,l)}}function l_(n,i,a){var l=Sr(n),h={lane:l,action:a,hasEagerState:!1,eagerState:null,next:null};if(jf(n))ep(i,h);else{var f=n.alternate;if(n.lanes===0&&(f===null||f.lanes===0)&&(f=i.lastRenderedReducer,f!==null))try{var w=i.lastRenderedState,k=f(w,a);if(h.hasEagerState=!0,h.eagerState=k,di(k,w)){var q=i.interleaved;q===null?(h.next=h,Bc(i)):(h.next=q.next,q.next=h),i.interleaved=h;return}}catch{}finally{}a=Pf(n,i,h,l),a!==null&&(h=Un(),_i(a,n,l,h),tp(a,i,l))}}function jf(n){var i=n.alternate;return n===Yt||i!==null&&i===Yt}function ep(n,i){ba=Oo=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function tp(n,i,a){if((a&4194240)!==0){var l=i.lanes;l&=n.pendingLanes,a|=l,i.lanes=a,an(n,a)}}var zo={readContext:ai,useCallback:bn,useContext:bn,useEffect:bn,useImperativeHandle:bn,useInsertionEffect:bn,useLayoutEffect:bn,useMemo:bn,useReducer:bn,useRef:bn,useState:bn,useDebugValue:bn,useDeferredValue:bn,useTransition:bn,useMutableSource:bn,useSyncExternalStore:bn,useId:bn,unstable_isNewReconciler:!1},c_={readContext:ai,useCallback:function(n,i){return Di().memoizedState=[n,i===void 0?null:i],n},useContext:ai,useEffect:Wf,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,ko(4194308,4,Yf.bind(null,i,n),a)},useLayoutEffect:function(n,i){return ko(4194308,4,n,i)},useInsertionEffect:function(n,i){return ko(4,2,n,i)},useMemo:function(n,i){var a=Di();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var l=Di();return i=a!==void 0?a(i):i,l.memoizedState=l.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},l.queue=n,n=n.dispatch=o_.bind(null,Yt,n),[l.memoizedState,n]},useRef:function(n){var i=Di();return n={current:n},i.memoizedState=n},useState:Gf,useDebugValue:Jc,useDeferredValue:function(n){return Di().memoizedState=n},useTransition:function(){var n=Gf(!1),i=n[0];return n=a_.bind(null,n[1]),Di().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var l=Yt,h=Di();if(Vt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),_n===null)throw Error(t(349));(Xr&30)!==0||Of(l,i,a)}h.memoizedState=a;var f={value:a,getSnapshot:i};return h.queue=f,Wf(Bf.bind(null,l,f,n),[n]),l.flags|=2048,Pa(9,kf.bind(null,l,f,a,i),void 0,null),a},useId:function(){var n=Di(),i=_n.identifierPrefix;if(Vt){var a=qi,l=Xi;a=(l&~(1<<32-ee(l)-1)).toString(32)+a,i=":"+i+"R"+a,a=Ca++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=s_++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},u_={readContext:ai,useCallback:$f,useContext:ai,useEffect:Qc,useImperativeHandle:Kf,useInsertionEffect:Xf,useLayoutEffect:qf,useMemo:Zf,useReducer:$c,useRef:Vf,useState:function(){return $c(Ra)},useDebugValue:Jc,useDeferredValue:function(n){var i=oi();return Qf(i,ln.memoizedState,n)},useTransition:function(){var n=$c(Ra)[0],i=oi().memoizedState;return[n,i]},useMutableSource:Uf,useSyncExternalStore:Ff,useId:Jf,unstable_isNewReconciler:!1},h_={readContext:ai,useCallback:$f,useContext:ai,useEffect:Qc,useImperativeHandle:Kf,useInsertionEffect:Xf,useLayoutEffect:qf,useMemo:Zf,useReducer:Zc,useRef:Vf,useState:function(){return Zc(Ra)},useDebugValue:Jc,useDeferredValue:function(n){var i=oi();return ln===null?i.memoizedState=n:Qf(i,ln.memoizedState,n)},useTransition:function(){var n=Zc(Ra)[0],i=oi().memoizedState;return[n,i]},useMutableSource:Uf,useSyncExternalStore:Ff,useId:Jf,unstable_isNewReconciler:!1};function pi(n,i){if(n&&n.defaultProps){i=J({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function jc(n,i,a,l){i=n.memoizedState,a=a(l,i),a=a==null?i:J({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var Ho={isMounted:function(n){return(n=n._reactInternals)?Ai(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var l=Un(),h=Sr(n),f=Ki(l,h);f.payload=i,a!=null&&(f.callback=a),i=_r(n,f,h),i!==null&&(_i(i,n,h,l),Lo(i,n,h))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var l=Un(),h=Sr(n),f=Ki(l,h);f.tag=1,f.payload=i,a!=null&&(f.callback=a),i=_r(n,f,h),i!==null&&(_i(i,n,h,l),Lo(i,n,h))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Un(),l=Sr(n),h=Ki(a,l);h.tag=2,i!=null&&(h.callback=i),i=_r(n,h,l),i!==null&&(_i(i,n,l,a),Lo(i,n,l))}};function np(n,i,a,l,h,f,w){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(l,f,w):i.prototype&&i.prototype.isPureReactComponent?!ga(a,l)||!ga(h,f):!0}function ip(n,i,a){var l=!1,h=pr,f=i.contextType;return typeof f=="object"&&f!==null?f=ai(f):(h=zn(i)?zr:An.current,l=i.contextTypes,f=(l=l!=null)?Ss(n,h):pr),i=new i(a,f),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Ho,n.stateNode=i,i._reactInternals=n,l&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=h,n.__reactInternalMemoizedMaskedChildContext=f),i}function rp(n,i,a,l){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,l),i.state!==n&&Ho.enqueueReplaceState(i,i.state,null)}function eu(n,i,a,l){var h=n.stateNode;h.props=a,h.state=n.memoizedState,h.refs={},zc(n);var f=i.contextType;typeof f=="object"&&f!==null?h.context=ai(f):(f=zn(i)?zr:An.current,h.context=Ss(n,f)),h.state=n.memoizedState,f=i.getDerivedStateFromProps,typeof f=="function"&&(jc(n,i,f,a),h.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(i=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),i!==h.state&&Ho.enqueueReplaceState(h,h.state,null),Io(n,a,h,l),h.state=n.memoizedState),typeof h.componentDidMount=="function"&&(n.flags|=4194308)}function Rs(n,i){try{var a="",l=i;do a+=ge(l),l=l.return;while(l);var h=a}catch(f){h=`
Error generating stack: `+f.message+`
`+f.stack}return{value:n,source:i,stack:h,digest:null}}function tu(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function nu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var d_=typeof WeakMap=="function"?WeakMap:Map;function sp(n,i,a){a=Ki(-1,a),a.tag=3,a.payload={element:null};var l=i.value;return a.callback=function(){Ko||(Ko=!0,_u=l),nu(n,i)},a}function ap(n,i,a){a=Ki(-1,a),a.tag=3;var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var h=i.value;a.payload=function(){return l(h)},a.callback=function(){nu(n,i)}}var f=n.stateNode;return f!==null&&typeof f.componentDidCatch=="function"&&(a.callback=function(){nu(n,i),typeof l!="function"&&(xr===null?xr=new Set([this]):xr.add(this));var w=i.stack;this.componentDidCatch(i.value,{componentStack:w!==null?w:""})}),a}function op(n,i,a){var l=n.pingCache;if(l===null){l=n.pingCache=new d_;var h=new Set;l.set(i,h)}else h=l.get(i),h===void 0&&(h=new Set,l.set(i,h));h.has(a)||(h.add(a),n=A_.bind(null,n,i,a),i.then(n,n))}function lp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function cp(n,i,a,l,h){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Ki(-1,1),i.tag=2,_r(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=h,n)}var f_=C.ReactCurrentOwner,Hn=!1;function In(n,i,a,l){i.child=n===null?Rf(i,null,a,l):ws(i,n.child,a,l)}function up(n,i,a,l,h){a=a.render;var f=i.ref;return bs(i,h),l=Yc(n,i,a,l,f,h),a=Kc(),n!==null&&!Hn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~h,$i(n,i,h)):(Vt&&a&&Pc(i),i.flags|=1,In(n,i,l,h),i.child)}function hp(n,i,a,l,h){if(n===null){var f=a.type;return typeof f=="function"&&!Tu(f)&&f.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=f,dp(n,i,f,l,h)):(n=el(a.type,null,l,i,i.mode,h),n.ref=i.ref,n.return=i,i.child=n)}if(f=n.child,(n.lanes&h)===0){var w=f.memoizedProps;if(a=a.compare,a=a!==null?a:ga,a(w,l)&&n.ref===i.ref)return $i(n,i,h)}return i.flags|=1,n=Mr(f,l),n.ref=i.ref,n.return=i,i.child=n}function dp(n,i,a,l,h){if(n!==null){var f=n.memoizedProps;if(ga(f,l)&&n.ref===i.ref)if(Hn=!1,i.pendingProps=l=f,(n.lanes&h)!==0)(n.flags&131072)!==0&&(Hn=!0);else return i.lanes=n.lanes,$i(n,i,h)}return iu(n,i,a,l,h)}function fp(n,i,a){var l=i.pendingProps,h=l.children,f=n!==null?n.memoizedState:null;if(l.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ot(Ns,jn),jn|=a;else{if((a&1073741824)===0)return n=f!==null?f.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Ot(Ns,jn),jn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},l=f!==null?f.baseLanes:a,Ot(Ns,jn),jn|=l}else f!==null?(l=f.baseLanes|a,i.memoizedState=null):l=a,Ot(Ns,jn),jn|=l;return In(n,i,h,a),i.child}function pp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function iu(n,i,a,l,h){var f=zn(a)?zr:An.current;return f=Ss(i,f),bs(i,h),a=Yc(n,i,a,l,f,h),l=Kc(),n!==null&&!Hn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~h,$i(n,i,h)):(Vt&&l&&Pc(i),i.flags|=1,In(n,i,a,h),i.child)}function mp(n,i,a,l,h){if(zn(a)){var f=!0;wo(i)}else f=!1;if(bs(i,h),i.stateNode===null)Vo(n,i),ip(i,a,l),eu(i,a,l,h),l=!0;else if(n===null){var w=i.stateNode,k=i.memoizedProps;w.props=k;var q=w.context,ue=a.contextType;typeof ue=="object"&&ue!==null?ue=ai(ue):(ue=zn(a)?zr:An.current,ue=Ss(i,ue));var xe=a.getDerivedStateFromProps,Me=typeof xe=="function"||typeof w.getSnapshotBeforeUpdate=="function";Me||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(k!==l||q!==ue)&&rp(i,w,l,ue),gr=!1;var ve=i.memoizedState;w.state=ve,Io(i,l,w,h),q=i.memoizedState,k!==l||ve!==q||Bn.current||gr?(typeof xe=="function"&&(jc(i,a,xe,l),q=i.memoizedState),(k=gr||np(i,a,k,l,ve,q,ue))?(Me||typeof w.UNSAFE_componentWillMount!="function"&&typeof w.componentWillMount!="function"||(typeof w.componentWillMount=="function"&&w.componentWillMount(),typeof w.UNSAFE_componentWillMount=="function"&&w.UNSAFE_componentWillMount()),typeof w.componentDidMount=="function"&&(i.flags|=4194308)):(typeof w.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=q),w.props=l,w.state=q,w.context=ue,l=k):(typeof w.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{w=i.stateNode,Nf(n,i),k=i.memoizedProps,ue=i.type===i.elementType?k:pi(i.type,k),w.props=ue,Me=i.pendingProps,ve=w.context,q=a.contextType,typeof q=="object"&&q!==null?q=ai(q):(q=zn(a)?zr:An.current,q=Ss(i,q));var Be=a.getDerivedStateFromProps;(xe=typeof Be=="function"||typeof w.getSnapshotBeforeUpdate=="function")||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(k!==Me||ve!==q)&&rp(i,w,l,q),gr=!1,ve=i.memoizedState,w.state=ve,Io(i,l,w,h);var qe=i.memoizedState;k!==Me||ve!==qe||Bn.current||gr?(typeof Be=="function"&&(jc(i,a,Be,l),qe=i.memoizedState),(ue=gr||np(i,a,ue,l,ve,qe,q)||!1)?(xe||typeof w.UNSAFE_componentWillUpdate!="function"&&typeof w.componentWillUpdate!="function"||(typeof w.componentWillUpdate=="function"&&w.componentWillUpdate(l,qe,q),typeof w.UNSAFE_componentWillUpdate=="function"&&w.UNSAFE_componentWillUpdate(l,qe,q)),typeof w.componentDidUpdate=="function"&&(i.flags|=4),typeof w.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof w.componentDidUpdate!="function"||k===n.memoizedProps&&ve===n.memoizedState||(i.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&ve===n.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=qe),w.props=l,w.state=qe,w.context=q,l=ue):(typeof w.componentDidUpdate!="function"||k===n.memoizedProps&&ve===n.memoizedState||(i.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&ve===n.memoizedState||(i.flags|=1024),l=!1)}return ru(n,i,a,l,f,h)}function ru(n,i,a,l,h,f){pp(n,i);var w=(i.flags&128)!==0;if(!l&&!w)return h&&yf(i,a,!1),$i(n,i,f);l=i.stateNode,f_.current=i;var k=w&&typeof a.getDerivedStateFromError!="function"?null:l.render();return i.flags|=1,n!==null&&w?(i.child=ws(i,n.child,null,f),i.child=ws(i,null,k,f)):In(n,i,k,f),i.memoizedState=l.state,h&&yf(i,a,!0),i.child}function gp(n){var i=n.stateNode;i.pendingContext?vf(n,i.pendingContext,i.pendingContext!==i.context):i.context&&vf(n,i.context,!1),Hc(n,i.containerInfo)}function _p(n,i,a,l,h){return Ts(),Ic(h),i.flags|=256,In(n,i,a,l),i.child}var su={dehydrated:null,treeContext:null,retryLane:0};function au(n){return{baseLanes:n,cachePool:null,transitions:null}}function vp(n,i,a){var l=i.pendingProps,h=qt.current,f=!1,w=(i.flags&128)!==0,k;if((k=w)||(k=n!==null&&n.memoizedState===null?!1:(h&2)!==0),k?(f=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(h|=1),Ot(qt,h&1),n===null)return Lc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(w=l.children,n=l.fallback,f?(l=i.mode,f=i.child,w={mode:"hidden",children:w},(l&1)===0&&f!==null?(f.childLanes=0,f.pendingProps=w):f=tl(w,l,0,null),n=Zr(n,l,a,null),f.return=i,n.return=i,f.sibling=n,i.child=f,i.child.memoizedState=au(a),i.memoizedState=su,n):ou(i,w));if(h=n.memoizedState,h!==null&&(k=h.dehydrated,k!==null))return p_(n,i,w,l,k,h,a);if(f){f=l.fallback,w=i.mode,h=n.child,k=h.sibling;var q={mode:"hidden",children:l.children};return(w&1)===0&&i.child!==h?(l=i.child,l.childLanes=0,l.pendingProps=q,i.deletions=null):(l=Mr(h,q),l.subtreeFlags=h.subtreeFlags&14680064),k!==null?f=Mr(k,f):(f=Zr(f,w,a,null),f.flags|=2),f.return=i,l.return=i,l.sibling=f,i.child=l,l=f,f=i.child,w=n.child.memoizedState,w=w===null?au(a):{baseLanes:w.baseLanes|a,cachePool:null,transitions:w.transitions},f.memoizedState=w,f.childLanes=n.childLanes&~a,i.memoizedState=su,l}return f=n.child,n=f.sibling,l=Mr(f,{mode:"visible",children:l.children}),(i.mode&1)===0&&(l.lanes=a),l.return=i,l.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=l,i.memoizedState=null,l}function ou(n,i){return i=tl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Go(n,i,a,l){return l!==null&&Ic(l),ws(i,n.child,null,a),n=ou(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function p_(n,i,a,l,h,f,w){if(a)return i.flags&256?(i.flags&=-257,l=tu(Error(t(422))),Go(n,i,w,l)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(f=l.fallback,h=i.mode,l=tl({mode:"visible",children:l.children},h,0,null),f=Zr(f,h,w,null),f.flags|=2,l.return=i,f.return=i,l.sibling=f,i.child=l,(i.mode&1)!==0&&ws(i,n.child,null,w),i.child.memoizedState=au(w),i.memoizedState=su,f);if((i.mode&1)===0)return Go(n,i,w,null);if(h.data==="$!"){if(l=h.nextSibling&&h.nextSibling.dataset,l)var k=l.dgst;return l=k,f=Error(t(419)),l=tu(f,l,void 0),Go(n,i,w,l)}if(k=(w&n.childLanes)!==0,Hn||k){if(l=_n,l!==null){switch(w&-w){case 4:h=2;break;case 16:h=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:h=32;break;case 536870912:h=268435456;break;default:h=0}h=(h&(l.suspendedLanes|w))!==0?0:h,h!==0&&h!==f.retryLane&&(f.retryLane=h,Yi(n,h),_i(l,n,h,-1))}return Mu(),l=tu(Error(t(421))),Go(n,i,w,l)}return h.data==="$?"?(i.flags|=128,i.child=n.child,i=b_.bind(null,n),h._reactRetry=i,null):(n=f.treeContext,Jn=dr(h.nextSibling),Qn=i,Vt=!0,fi=null,n!==null&&(ri[si++]=Xi,ri[si++]=qi,ri[si++]=Hr,Xi=n.id,qi=n.overflow,Hr=i),i=ou(i,l.children),i.flags|=4096,i)}function xp(n,i,a){n.lanes|=i;var l=n.alternate;l!==null&&(l.lanes|=i),kc(n.return,i,a)}function lu(n,i,a,l,h){var f=n.memoizedState;f===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:h}:(f.isBackwards=i,f.rendering=null,f.renderingStartTime=0,f.last=l,f.tail=a,f.tailMode=h)}function yp(n,i,a){var l=i.pendingProps,h=l.revealOrder,f=l.tail;if(In(n,i,l.children,a),l=qt.current,(l&2)!==0)l=l&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&xp(n,a,i);else if(n.tag===19)xp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}l&=1}if(Ot(qt,l),(i.mode&1)===0)i.memoizedState=null;else switch(h){case"forwards":for(a=i.child,h=null;a!==null;)n=a.alternate,n!==null&&Uo(n)===null&&(h=a),a=a.sibling;a=h,a===null?(h=i.child,i.child=null):(h=a.sibling,a.sibling=null),lu(i,!1,h,a,f);break;case"backwards":for(a=null,h=i.child,i.child=null;h!==null;){if(n=h.alternate,n!==null&&Uo(n)===null){i.child=h;break}n=h.sibling,h.sibling=a,a=h,h=n}lu(i,!0,a,null,f);break;case"together":lu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Vo(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function $i(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),qr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Mr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Mr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function m_(n,i,a){switch(i.tag){case 3:gp(i),Ts();break;case 5:If(i);break;case 1:zn(i.type)&&wo(i);break;case 4:Hc(i,i.stateNode.containerInfo);break;case 10:var l=i.type._context,h=i.memoizedProps.value;Ot(No,l._currentValue),l._currentValue=h;break;case 13:if(l=i.memoizedState,l!==null)return l.dehydrated!==null?(Ot(qt,qt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?vp(n,i,a):(Ot(qt,qt.current&1),n=$i(n,i,a),n!==null?n.sibling:null);Ot(qt,qt.current&1);break;case 19:if(l=(a&i.childLanes)!==0,(n.flags&128)!==0){if(l)return yp(n,i,a);i.flags|=128}if(h=i.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),Ot(qt,qt.current),l)break;return null;case 22:case 23:return i.lanes=0,fp(n,i,a)}return $i(n,i,a)}var Sp,cu,Ep,Mp;Sp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},cu=function(){},Ep=function(n,i,a,l){var h=n.memoizedProps;if(h!==l){n=i.stateNode,Wr(Ni.current);var f=null;switch(a){case"input":h=dt(n,h),l=dt(n,l),f=[];break;case"select":h=J({},h,{value:void 0}),l=J({},l,{value:void 0}),f=[];break;case"textarea":h=Tn(n,h),l=Tn(n,l),f=[];break;default:typeof h.onClick!="function"&&typeof l.onClick=="function"&&(n.onclick=Eo)}me(a,l);var w;a=null;for(ue in h)if(!l.hasOwnProperty(ue)&&h.hasOwnProperty(ue)&&h[ue]!=null)if(ue==="style"){var k=h[ue];for(w in k)k.hasOwnProperty(w)&&(a||(a={}),a[w]="")}else ue!=="dangerouslySetInnerHTML"&&ue!=="children"&&ue!=="suppressContentEditableWarning"&&ue!=="suppressHydrationWarning"&&ue!=="autoFocus"&&(o.hasOwnProperty(ue)?f||(f=[]):(f=f||[]).push(ue,null));for(ue in l){var q=l[ue];if(k=h!=null?h[ue]:void 0,l.hasOwnProperty(ue)&&q!==k&&(q!=null||k!=null))if(ue==="style")if(k){for(w in k)!k.hasOwnProperty(w)||q&&q.hasOwnProperty(w)||(a||(a={}),a[w]="");for(w in q)q.hasOwnProperty(w)&&k[w]!==q[w]&&(a||(a={}),a[w]=q[w])}else a||(f||(f=[]),f.push(ue,a)),a=q;else ue==="dangerouslySetInnerHTML"?(q=q?q.__html:void 0,k=k?k.__html:void 0,q!=null&&k!==q&&(f=f||[]).push(ue,q)):ue==="children"?typeof q!="string"&&typeof q!="number"||(f=f||[]).push(ue,""+q):ue!=="suppressContentEditableWarning"&&ue!=="suppressHydrationWarning"&&(o.hasOwnProperty(ue)?(q!=null&&ue==="onScroll"&&kt("scroll",n),f||k===q||(f=[])):(f=f||[]).push(ue,q))}a&&(f=f||[]).push("style",a);var ue=f;(i.updateQueue=ue)&&(i.flags|=4)}},Mp=function(n,i,a,l){a!==l&&(i.flags|=4)};function Na(n,i){if(!Vt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:l.sibling=null}}function Cn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,l=0;if(i)for(var h=n.child;h!==null;)a|=h.lanes|h.childLanes,l|=h.subtreeFlags&14680064,l|=h.flags&14680064,h.return=n,h=h.sibling;else for(h=n.child;h!==null;)a|=h.lanes|h.childLanes,l|=h.subtreeFlags,l|=h.flags,h.return=n,h=h.sibling;return n.subtreeFlags|=l,n.childLanes=a,i}function g_(n,i,a){var l=i.pendingProps;switch(Nc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Cn(i),null;case 1:return zn(i.type)&&To(),Cn(i),null;case 3:return l=i.stateNode,Cs(),Bt(Bn),Bt(An),Wc(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(n===null||n.child===null)&&(Ro(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,fi!==null&&(yu(fi),fi=null))),cu(n,i),Cn(i),null;case 5:Gc(i);var h=Wr(Aa.current);if(a=i.type,n!==null&&i.stateNode!=null)Ep(n,i,a,l,h),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!l){if(i.stateNode===null)throw Error(t(166));return Cn(i),null}if(n=Wr(Ni.current),Ro(i)){l=i.stateNode,a=i.type;var f=i.memoizedProps;switch(l[Pi]=i,l[Sa]=f,n=(i.mode&1)!==0,a){case"dialog":kt("cancel",l),kt("close",l);break;case"iframe":case"object":case"embed":kt("load",l);break;case"video":case"audio":for(h=0;h<va.length;h++)kt(va[h],l);break;case"source":kt("error",l);break;case"img":case"image":case"link":kt("error",l),kt("load",l);break;case"details":kt("toggle",l);break;case"input":tn(l,f),kt("invalid",l);break;case"select":l._wrapperState={wasMultiple:!!f.multiple},kt("invalid",l);break;case"textarea":Dn(l,f),kt("invalid",l)}me(a,f),h=null;for(var w in f)if(f.hasOwnProperty(w)){var k=f[w];w==="children"?typeof k=="string"?l.textContent!==k&&(f.suppressHydrationWarning!==!0&&So(l.textContent,k,n),h=["children",k]):typeof k=="number"&&l.textContent!==""+k&&(f.suppressHydrationWarning!==!0&&So(l.textContent,k,n),h=["children",""+k]):o.hasOwnProperty(w)&&k!=null&&w==="onScroll"&&kt("scroll",l)}switch(a){case"input":je(l),Ft(l,f,!0);break;case"textarea":je(l),Ln(l);break;case"select":case"option":break;default:typeof f.onClick=="function"&&(l.onclick=Eo)}l=h,i.updateQueue=l,l!==null&&(i.flags|=4)}else{w=h.nodeType===9?h:h.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Lt(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=w.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof l.is=="string"?n=w.createElement(a,{is:l.is}):(n=w.createElement(a),a==="select"&&(w=n,l.multiple?w.multiple=!0:l.size&&(w.size=l.size))):n=w.createElementNS(n,a),n[Pi]=i,n[Sa]=l,Sp(n,i,!1,!1),i.stateNode=n;e:{switch(w=be(a,l),a){case"dialog":kt("cancel",n),kt("close",n),h=l;break;case"iframe":case"object":case"embed":kt("load",n),h=l;break;case"video":case"audio":for(h=0;h<va.length;h++)kt(va[h],n);h=l;break;case"source":kt("error",n),h=l;break;case"img":case"image":case"link":kt("error",n),kt("load",n),h=l;break;case"details":kt("toggle",n),h=l;break;case"input":tn(n,l),h=dt(n,l),kt("invalid",n);break;case"option":h=l;break;case"select":n._wrapperState={wasMultiple:!!l.multiple},h=J({},l,{value:void 0}),kt("invalid",n);break;case"textarea":Dn(n,l),h=Tn(n,l),kt("invalid",n);break;default:h=l}me(a,h),k=h;for(f in k)if(k.hasOwnProperty(f)){var q=k[f];f==="style"?ie(n,q):f==="dangerouslySetInnerHTML"?(q=q?q.__html:void 0,q!=null&&Zt(n,q)):f==="children"?typeof q=="string"?(a!=="textarea"||q!=="")&&Je(n,q):typeof q=="number"&&Je(n,""+q):f!=="suppressContentEditableWarning"&&f!=="suppressHydrationWarning"&&f!=="autoFocus"&&(o.hasOwnProperty(f)?q!=null&&f==="onScroll"&&kt("scroll",n):q!=null&&O(n,f,q,w))}switch(a){case"input":je(n),Ft(n,l,!1);break;case"textarea":je(n),Ln(n);break;case"option":l.value!=null&&n.setAttribute("value",""+_e(l.value));break;case"select":n.multiple=!!l.multiple,f=l.value,f!=null?sn(n,!!l.multiple,f,!1):l.defaultValue!=null&&sn(n,!!l.multiple,l.defaultValue,!0);break;default:typeof h.onClick=="function"&&(n.onclick=Eo)}switch(a){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}}l&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Cn(i),null;case 6:if(n&&i.stateNode!=null)Mp(n,i,n.memoizedProps,l);else{if(typeof l!="string"&&i.stateNode===null)throw Error(t(166));if(a=Wr(Aa.current),Wr(Ni.current),Ro(i)){if(l=i.stateNode,a=i.memoizedProps,l[Pi]=i,(f=l.nodeValue!==a)&&(n=Qn,n!==null))switch(n.tag){case 3:So(l.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&So(l.nodeValue,a,(n.mode&1)!==0)}f&&(i.flags|=4)}else l=(a.nodeType===9?a:a.ownerDocument).createTextNode(l),l[Pi]=i,i.stateNode=l}return Cn(i),null;case 13:if(Bt(qt),l=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Vt&&Jn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Af(),Ts(),i.flags|=98560,f=!1;else if(f=Ro(i),l!==null&&l.dehydrated!==null){if(n===null){if(!f)throw Error(t(318));if(f=i.memoizedState,f=f!==null?f.dehydrated:null,!f)throw Error(t(317));f[Pi]=i}else Ts(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Cn(i),f=!1}else fi!==null&&(yu(fi),fi=null),f=!0;if(!f)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(l=l!==null,l!==(n!==null&&n.memoizedState!==null)&&l&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(qt.current&1)!==0?cn===0&&(cn=3):Mu())),i.updateQueue!==null&&(i.flags|=4),Cn(i),null);case 4:return Cs(),cu(n,i),n===null&&xa(i.stateNode.containerInfo),Cn(i),null;case 10:return Oc(i.type._context),Cn(i),null;case 17:return zn(i.type)&&To(),Cn(i),null;case 19:if(Bt(qt),f=i.memoizedState,f===null)return Cn(i),null;if(l=(i.flags&128)!==0,w=f.rendering,w===null)if(l)Na(f,!1);else{if(cn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(w=Uo(n),w!==null){for(i.flags|=128,Na(f,!1),l=w.updateQueue,l!==null&&(i.updateQueue=l,i.flags|=4),i.subtreeFlags=0,l=a,a=i.child;a!==null;)f=a,n=l,f.flags&=14680066,w=f.alternate,w===null?(f.childLanes=0,f.lanes=n,f.child=null,f.subtreeFlags=0,f.memoizedProps=null,f.memoizedState=null,f.updateQueue=null,f.dependencies=null,f.stateNode=null):(f.childLanes=w.childLanes,f.lanes=w.lanes,f.child=w.child,f.subtreeFlags=0,f.deletions=null,f.memoizedProps=w.memoizedProps,f.memoizedState=w.memoizedState,f.updateQueue=w.updateQueue,f.type=w.type,n=w.dependencies,f.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Ot(qt,qt.current&1|2),i.child}n=n.sibling}f.tail!==null&&Ht()>Ds&&(i.flags|=128,l=!0,Na(f,!1),i.lanes=4194304)}else{if(!l)if(n=Uo(w),n!==null){if(i.flags|=128,l=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Na(f,!0),f.tail===null&&f.tailMode==="hidden"&&!w.alternate&&!Vt)return Cn(i),null}else 2*Ht()-f.renderingStartTime>Ds&&a!==1073741824&&(i.flags|=128,l=!0,Na(f,!1),i.lanes=4194304);f.isBackwards?(w.sibling=i.child,i.child=w):(a=f.last,a!==null?a.sibling=w:i.child=w,f.last=w)}return f.tail!==null?(i=f.tail,f.rendering=i,f.tail=i.sibling,f.renderingStartTime=Ht(),i.sibling=null,a=qt.current,Ot(qt,l?a&1|2:a&1),i):(Cn(i),null);case 22:case 23:return Eu(),l=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==l&&(i.flags|=8192),l&&(i.mode&1)!==0?(jn&1073741824)!==0&&(Cn(i),i.subtreeFlags&6&&(i.flags|=8192)):Cn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function __(n,i){switch(Nc(i),i.tag){case 1:return zn(i.type)&&To(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Cs(),Bt(Bn),Bt(An),Wc(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return Gc(i),null;case 13:if(Bt(qt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ts()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Bt(qt),null;case 4:return Cs(),null;case 10:return Oc(i.type._context),null;case 22:case 23:return Eu(),null;case 24:return null;default:return null}}var Wo=!1,Rn=!1,v_=typeof WeakSet=="function"?WeakSet:Set,Ge=null;function Ps(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(l){Jt(n,i,l)}else a.current=null}function uu(n,i,a){try{a()}catch(l){Jt(n,i,l)}}var Tp=!1;function x_(n,i){if(Ec=co,n=tf(),pc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var h=l.anchorOffset,f=l.focusNode;l=l.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break e}var w=0,k=-1,q=-1,ue=0,xe=0,Me=n,ve=null;t:for(;;){for(var Be;Me!==a||h!==0&&Me.nodeType!==3||(k=w+h),Me!==f||l!==0&&Me.nodeType!==3||(q=w+l),Me.nodeType===3&&(w+=Me.nodeValue.length),(Be=Me.firstChild)!==null;)ve=Me,Me=Be;for(;;){if(Me===n)break t;if(ve===a&&++ue===h&&(k=w),ve===f&&++xe===l&&(q=w),(Be=Me.nextSibling)!==null)break;Me=ve,ve=Me.parentNode}Me=Be}a=k===-1||q===-1?null:{start:k,end:q}}else a=null}a=a||{start:0,end:0}}else a=null;for(Mc={focusedElem:n,selectionRange:a},co=!1,Ge=i;Ge!==null;)if(i=Ge,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Ge=n;else for(;Ge!==null;){i=Ge;try{var qe=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(qe!==null){var Ye=qe.memoizedProps,en=qe.memoizedState,re=i.stateNode,$=re.getSnapshotBeforeUpdate(i.elementType===i.type?Ye:pi(i.type,Ye),en);re.__reactInternalSnapshotBeforeUpdate=$}break;case 3:var ce=i.stateNode.containerInfo;ce.nodeType===1?ce.textContent="":ce.nodeType===9&&ce.documentElement&&ce.removeChild(ce.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ae){Jt(i,i.return,Ae)}if(n=i.sibling,n!==null){n.return=i.return,Ge=n;break}Ge=i.return}return qe=Tp,Tp=!1,qe}function Da(n,i,a){var l=i.updateQueue;if(l=l!==null?l.lastEffect:null,l!==null){var h=l=l.next;do{if((h.tag&n)===n){var f=h.destroy;h.destroy=void 0,f!==void 0&&uu(i,a,f)}h=h.next}while(h!==l)}}function Xo(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var l=a.create;a.destroy=l()}a=a.next}while(a!==i)}}function hu(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function wp(n){var i=n.alternate;i!==null&&(n.alternate=null,wp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Pi],delete i[Sa],delete i[bc],delete i[t_],delete i[n_])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Ap(n){return n.tag===5||n.tag===3||n.tag===4}function bp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Ap(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function du(n,i,a){var l=n.tag;if(l===5||l===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=Eo));else if(l!==4&&(n=n.child,n!==null))for(du(n,i,a),n=n.sibling;n!==null;)du(n,i,a),n=n.sibling}function fu(n,i,a){var l=n.tag;if(l===5||l===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(l!==4&&(n=n.child,n!==null))for(fu(n,i,a),n=n.sibling;n!==null;)fu(n,i,a),n=n.sibling}var yn=null,mi=!1;function vr(n,i,a){for(a=a.child;a!==null;)Cp(n,i,a),a=a.sibling}function Cp(n,i,a){if(le&&typeof le.onCommitFiberUnmount=="function")try{le.onCommitFiberUnmount(X,a)}catch{}switch(a.tag){case 5:Rn||Ps(a,i);case 6:var l=yn,h=mi;yn=null,vr(n,i,a),yn=l,mi=h,yn!==null&&(mi?(n=yn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):yn.removeChild(a.stateNode));break;case 18:yn!==null&&(mi?(n=yn,a=a.stateNode,n.nodeType===8?Ac(n.parentNode,a):n.nodeType===1&&Ac(n,a),ua(n)):Ac(yn,a.stateNode));break;case 4:l=yn,h=mi,yn=a.stateNode.containerInfo,mi=!0,vr(n,i,a),yn=l,mi=h;break;case 0:case 11:case 14:case 15:if(!Rn&&(l=a.updateQueue,l!==null&&(l=l.lastEffect,l!==null))){h=l=l.next;do{var f=h,w=f.destroy;f=f.tag,w!==void 0&&((f&2)!==0||(f&4)!==0)&&uu(a,i,w),h=h.next}while(h!==l)}vr(n,i,a);break;case 1:if(!Rn&&(Ps(a,i),l=a.stateNode,typeof l.componentWillUnmount=="function"))try{l.props=a.memoizedProps,l.state=a.memoizedState,l.componentWillUnmount()}catch(k){Jt(a,i,k)}vr(n,i,a);break;case 21:vr(n,i,a);break;case 22:a.mode&1?(Rn=(l=Rn)||a.memoizedState!==null,vr(n,i,a),Rn=l):vr(n,i,a);break;default:vr(n,i,a)}}function Rp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new v_),i.forEach(function(l){var h=C_.bind(null,n,l);a.has(l)||(a.add(l),l.then(h,h))})}}function gi(n,i){var a=i.deletions;if(a!==null)for(var l=0;l<a.length;l++){var h=a[l];try{var f=n,w=i,k=w;e:for(;k!==null;){switch(k.tag){case 5:yn=k.stateNode,mi=!1;break e;case 3:yn=k.stateNode.containerInfo,mi=!0;break e;case 4:yn=k.stateNode.containerInfo,mi=!0;break e}k=k.return}if(yn===null)throw Error(t(160));Cp(f,w,h),yn=null,mi=!1;var q=h.alternate;q!==null&&(q.return=null),h.return=null}catch(ue){Jt(h,i,ue)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Pp(i,n),i=i.sibling}function Pp(n,i){var a=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(gi(i,n),Li(n),l&4){try{Da(3,n,n.return),Xo(3,n)}catch(Ye){Jt(n,n.return,Ye)}try{Da(5,n,n.return)}catch(Ye){Jt(n,n.return,Ye)}}break;case 1:gi(i,n),Li(n),l&512&&a!==null&&Ps(a,a.return);break;case 5:if(gi(i,n),Li(n),l&512&&a!==null&&Ps(a,a.return),n.flags&32){var h=n.stateNode;try{Je(h,"")}catch(Ye){Jt(n,n.return,Ye)}}if(l&4&&(h=n.stateNode,h!=null)){var f=n.memoizedProps,w=a!==null?a.memoizedProps:f,k=n.type,q=n.updateQueue;if(n.updateQueue=null,q!==null)try{k==="input"&&f.type==="radio"&&f.name!=null&&$t(h,f),be(k,w);var ue=be(k,f);for(w=0;w<q.length;w+=2){var xe=q[w],Me=q[w+1];xe==="style"?ie(h,Me):xe==="dangerouslySetInnerHTML"?Zt(h,Me):xe==="children"?Je(h,Me):O(h,xe,Me,ue)}switch(k){case"input":pn(h,f);break;case"textarea":Z(h,f);break;case"select":var ve=h._wrapperState.wasMultiple;h._wrapperState.wasMultiple=!!f.multiple;var Be=f.value;Be!=null?sn(h,!!f.multiple,Be,!1):ve!==!!f.multiple&&(f.defaultValue!=null?sn(h,!!f.multiple,f.defaultValue,!0):sn(h,!!f.multiple,f.multiple?[]:"",!1))}h[Sa]=f}catch(Ye){Jt(n,n.return,Ye)}}break;case 6:if(gi(i,n),Li(n),l&4){if(n.stateNode===null)throw Error(t(162));h=n.stateNode,f=n.memoizedProps;try{h.nodeValue=f}catch(Ye){Jt(n,n.return,Ye)}}break;case 3:if(gi(i,n),Li(n),l&4&&a!==null&&a.memoizedState.isDehydrated)try{ua(i.containerInfo)}catch(Ye){Jt(n,n.return,Ye)}break;case 4:gi(i,n),Li(n);break;case 13:gi(i,n),Li(n),h=n.child,h.flags&8192&&(f=h.memoizedState!==null,h.stateNode.isHidden=f,!f||h.alternate!==null&&h.alternate.memoizedState!==null||(gu=Ht())),l&4&&Rp(n);break;case 22:if(xe=a!==null&&a.memoizedState!==null,n.mode&1?(Rn=(ue=Rn)||xe,gi(i,n),Rn=ue):gi(i,n),Li(n),l&8192){if(ue=n.memoizedState!==null,(n.stateNode.isHidden=ue)&&!xe&&(n.mode&1)!==0)for(Ge=n,xe=n.child;xe!==null;){for(Me=Ge=xe;Ge!==null;){switch(ve=Ge,Be=ve.child,ve.tag){case 0:case 11:case 14:case 15:Da(4,ve,ve.return);break;case 1:Ps(ve,ve.return);var qe=ve.stateNode;if(typeof qe.componentWillUnmount=="function"){l=ve,a=ve.return;try{i=l,qe.props=i.memoizedProps,qe.state=i.memoizedState,qe.componentWillUnmount()}catch(Ye){Jt(l,a,Ye)}}break;case 5:Ps(ve,ve.return);break;case 22:if(ve.memoizedState!==null){Lp(Me);continue}}Be!==null?(Be.return=ve,Ge=Be):Lp(Me)}xe=xe.sibling}e:for(xe=null,Me=n;;){if(Me.tag===5){if(xe===null){xe=Me;try{h=Me.stateNode,ue?(f=h.style,typeof f.setProperty=="function"?f.setProperty("display","none","important"):f.display="none"):(k=Me.stateNode,q=Me.memoizedProps.style,w=q!=null&&q.hasOwnProperty("display")?q.display:null,k.style.display=A("display",w))}catch(Ye){Jt(n,n.return,Ye)}}}else if(Me.tag===6){if(xe===null)try{Me.stateNode.nodeValue=ue?"":Me.memoizedProps}catch(Ye){Jt(n,n.return,Ye)}}else if((Me.tag!==22&&Me.tag!==23||Me.memoizedState===null||Me===n)&&Me.child!==null){Me.child.return=Me,Me=Me.child;continue}if(Me===n)break e;for(;Me.sibling===null;){if(Me.return===null||Me.return===n)break e;xe===Me&&(xe=null),Me=Me.return}xe===Me&&(xe=null),Me.sibling.return=Me.return,Me=Me.sibling}}break;case 19:gi(i,n),Li(n),l&4&&Rp(n);break;case 21:break;default:gi(i,n),Li(n)}}function Li(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Ap(a)){var l=a;break e}a=a.return}throw Error(t(160))}switch(l.tag){case 5:var h=l.stateNode;l.flags&32&&(Je(h,""),l.flags&=-33);var f=bp(n);fu(n,f,h);break;case 3:case 4:var w=l.stateNode.containerInfo,k=bp(n);du(n,k,w);break;default:throw Error(t(161))}}catch(q){Jt(n,n.return,q)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function y_(n,i,a){Ge=n,Np(n)}function Np(n,i,a){for(var l=(n.mode&1)!==0;Ge!==null;){var h=Ge,f=h.child;if(h.tag===22&&l){var w=h.memoizedState!==null||Wo;if(!w){var k=h.alternate,q=k!==null&&k.memoizedState!==null||Rn;k=Wo;var ue=Rn;if(Wo=w,(Rn=q)&&!ue)for(Ge=h;Ge!==null;)w=Ge,q=w.child,w.tag===22&&w.memoizedState!==null?Ip(h):q!==null?(q.return=w,Ge=q):Ip(h);for(;f!==null;)Ge=f,Np(f),f=f.sibling;Ge=h,Wo=k,Rn=ue}Dp(n)}else(h.subtreeFlags&8772)!==0&&f!==null?(f.return=h,Ge=f):Dp(n)}}function Dp(n){for(;Ge!==null;){var i=Ge;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Rn||Xo(5,i);break;case 1:var l=i.stateNode;if(i.flags&4&&!Rn)if(a===null)l.componentDidMount();else{var h=i.elementType===i.type?a.memoizedProps:pi(i.type,a.memoizedProps);l.componentDidUpdate(h,a.memoizedState,l.__reactInternalSnapshotBeforeUpdate)}var f=i.updateQueue;f!==null&&Lf(i,f,l);break;case 3:var w=i.updateQueue;if(w!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}Lf(i,w,a)}break;case 5:var k=i.stateNode;if(a===null&&i.flags&4){a=k;var q=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":q.autoFocus&&a.focus();break;case"img":q.src&&(a.src=q.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ue=i.alternate;if(ue!==null){var xe=ue.memoizedState;if(xe!==null){var Me=xe.dehydrated;Me!==null&&ua(Me)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Rn||i.flags&512&&hu(i)}catch(ve){Jt(i,i.return,ve)}}if(i===n){Ge=null;break}if(a=i.sibling,a!==null){a.return=i.return,Ge=a;break}Ge=i.return}}function Lp(n){for(;Ge!==null;){var i=Ge;if(i===n){Ge=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Ge=a;break}Ge=i.return}}function Ip(n){for(;Ge!==null;){var i=Ge;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{Xo(4,i)}catch(q){Jt(i,a,q)}break;case 1:var l=i.stateNode;if(typeof l.componentDidMount=="function"){var h=i.return;try{l.componentDidMount()}catch(q){Jt(i,h,q)}}var f=i.return;try{hu(i)}catch(q){Jt(i,f,q)}break;case 5:var w=i.return;try{hu(i)}catch(q){Jt(i,w,q)}}}catch(q){Jt(i,i.return,q)}if(i===n){Ge=null;break}var k=i.sibling;if(k!==null){k.return=i.return,Ge=k;break}Ge=i.return}}var S_=Math.ceil,qo=C.ReactCurrentDispatcher,pu=C.ReactCurrentOwner,li=C.ReactCurrentBatchConfig,Et=0,_n=null,nn=null,Sn=0,jn=0,Ns=fr(0),cn=0,La=null,qr=0,Yo=0,mu=0,Ia=null,Gn=null,gu=0,Ds=1/0,Zi=null,Ko=!1,_u=null,xr=null,$o=!1,yr=null,Zo=0,Ua=0,vu=null,Qo=-1,Jo=0;function Un(){return(Et&6)!==0?Ht():Qo!==-1?Qo:Qo=Ht()}function Sr(n){return(n.mode&1)===0?1:(Et&2)!==0&&Sn!==0?Sn&-Sn:r_.transition!==null?(Jo===0&&(Jo=Pt()),Jo):(n=$e,n!==0||(n=window.event,n=n===void 0?16:Ud(n.type)),n)}function _i(n,i,a,l){if(50<Ua)throw Ua=0,vu=null,Error(t(185));Qt(n,a,l),((Et&2)===0||n!==_n)&&(n===_n&&((Et&2)===0&&(Yo|=a),cn===4&&Er(n,Sn)),Vn(n,l),a===1&&Et===0&&(i.mode&1)===0&&(Ds=Ht()+500,Ao&&mr()))}function Vn(n,i){var a=n.callbackNode;pt(n,i);var l=ut(n,n===_n?Sn:0);if(l===0)a!==null&&sa(a),n.callbackNode=null,n.callbackPriority=0;else if(i=l&-l,n.callbackPriority!==i){if(a!=null&&sa(a),i===1)n.tag===0?i_(Fp.bind(null,n)):Sf(Fp.bind(null,n)),j0(function(){(Et&6)===0&&mr()}),a=null;else{switch(Ci(l)){case 1:a=aa;break;case 4:a=ao;break;case 16:a=hs;break;case 536870912:a=b;break;default:a=hs}a=Wp(a,Up.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function Up(n,i){if(Qo=-1,Jo=0,(Et&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Ls()&&n.callbackNode!==a)return null;var l=ut(n,n===_n?Sn:0);if(l===0)return null;if((l&30)!==0||(l&n.expiredLanes)!==0||i)i=jo(n,l);else{i=l;var h=Et;Et|=2;var f=kp();(_n!==n||Sn!==i)&&(Zi=null,Ds=Ht()+500,Kr(n,i));do try{T_();break}catch(k){Op(n,k)}while(!0);Fc(),qo.current=f,Et=h,nn!==null?i=0:(_n=null,Sn=0,i=cn)}if(i!==0){if(i===2&&(h=Gt(n),h!==0&&(l=h,i=xu(n,h))),i===1)throw a=La,Kr(n,0),Er(n,l),Vn(n,Ht()),a;if(i===6)Er(n,l);else{if(h=n.current.alternate,(l&30)===0&&!E_(h)&&(i=jo(n,l),i===2&&(f=Gt(n),f!==0&&(l=f,i=xu(n,f))),i===1))throw a=La,Kr(n,0),Er(n,l),Vn(n,Ht()),a;switch(n.finishedWork=h,n.finishedLanes=l,i){case 0:case 1:throw Error(t(345));case 2:$r(n,Gn,Zi);break;case 3:if(Er(n,l),(l&130023424)===l&&(i=gu+500-Ht(),10<i)){if(ut(n,0)!==0)break;if(h=n.suspendedLanes,(h&l)!==l){Un(),n.pingedLanes|=n.suspendedLanes&h;break}n.timeoutHandle=wc($r.bind(null,n,Gn,Zi),i);break}$r(n,Gn,Zi);break;case 4:if(Er(n,l),(l&4194240)===l)break;for(i=n.eventTimes,h=-1;0<l;){var w=31-ee(l);f=1<<w,w=i[w],w>h&&(h=w),l&=~f}if(l=h,l=Ht()-l,l=(120>l?120:480>l?480:1080>l?1080:1920>l?1920:3e3>l?3e3:4320>l?4320:1960*S_(l/1960))-l,10<l){n.timeoutHandle=wc($r.bind(null,n,Gn,Zi),l);break}$r(n,Gn,Zi);break;case 5:$r(n,Gn,Zi);break;default:throw Error(t(329))}}}return Vn(n,Ht()),n.callbackNode===a?Up.bind(null,n):null}function xu(n,i){var a=Ia;return n.current.memoizedState.isDehydrated&&(Kr(n,i).flags|=256),n=jo(n,i),n!==2&&(i=Gn,Gn=a,i!==null&&yu(i)),n}function yu(n){Gn===null?Gn=n:Gn.push.apply(Gn,n)}function E_(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var l=0;l<a.length;l++){var h=a[l],f=h.getSnapshot;h=h.value;try{if(!di(f(),h))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Er(n,i){for(i&=~mu,i&=~Yo,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-ee(i),l=1<<a;n[a]=-1,i&=~l}}function Fp(n){if((Et&6)!==0)throw Error(t(327));Ls();var i=ut(n,0);if((i&1)===0)return Vn(n,Ht()),null;var a=jo(n,i);if(n.tag!==0&&a===2){var l=Gt(n);l!==0&&(i=l,a=xu(n,l))}if(a===1)throw a=La,Kr(n,0),Er(n,i),Vn(n,Ht()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,$r(n,Gn,Zi),Vn(n,Ht()),null}function Su(n,i){var a=Et;Et|=1;try{return n(i)}finally{Et=a,Et===0&&(Ds=Ht()+500,Ao&&mr())}}function Yr(n){yr!==null&&yr.tag===0&&(Et&6)===0&&Ls();var i=Et;Et|=1;var a=li.transition,l=$e;try{if(li.transition=null,$e=1,n)return n()}finally{$e=l,li.transition=a,Et=i,(Et&6)===0&&mr()}}function Eu(){jn=Ns.current,Bt(Ns)}function Kr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,J0(a)),nn!==null)for(a=nn.return;a!==null;){var l=a;switch(Nc(l),l.tag){case 1:l=l.type.childContextTypes,l!=null&&To();break;case 3:Cs(),Bt(Bn),Bt(An),Wc();break;case 5:Gc(l);break;case 4:Cs();break;case 13:Bt(qt);break;case 19:Bt(qt);break;case 10:Oc(l.type._context);break;case 22:case 23:Eu()}a=a.return}if(_n=n,nn=n=Mr(n.current,null),Sn=jn=i,cn=0,La=null,mu=Yo=qr=0,Gn=Ia=null,Vr!==null){for(i=0;i<Vr.length;i++)if(a=Vr[i],l=a.interleaved,l!==null){a.interleaved=null;var h=l.next,f=a.pending;if(f!==null){var w=f.next;f.next=h,l.next=w}a.pending=l}Vr=null}return n}function Op(n,i){do{var a=nn;try{if(Fc(),Fo.current=zo,Oo){for(var l=Yt.memoizedState;l!==null;){var h=l.queue;h!==null&&(h.pending=null),l=l.next}Oo=!1}if(Xr=0,gn=ln=Yt=null,ba=!1,Ca=0,pu.current=null,a===null||a.return===null){cn=1,La=i,nn=null;break}e:{var f=n,w=a.return,k=a,q=i;if(i=Sn,k.flags|=32768,q!==null&&typeof q=="object"&&typeof q.then=="function"){var ue=q,xe=k,Me=xe.tag;if((xe.mode&1)===0&&(Me===0||Me===11||Me===15)){var ve=xe.alternate;ve?(xe.updateQueue=ve.updateQueue,xe.memoizedState=ve.memoizedState,xe.lanes=ve.lanes):(xe.updateQueue=null,xe.memoizedState=null)}var Be=lp(w);if(Be!==null){Be.flags&=-257,cp(Be,w,k,f,i),Be.mode&1&&op(f,ue,i),i=Be,q=ue;var qe=i.updateQueue;if(qe===null){var Ye=new Set;Ye.add(q),i.updateQueue=Ye}else qe.add(q);break e}else{if((i&1)===0){op(f,ue,i),Mu();break e}q=Error(t(426))}}else if(Vt&&k.mode&1){var en=lp(w);if(en!==null){(en.flags&65536)===0&&(en.flags|=256),cp(en,w,k,f,i),Ic(Rs(q,k));break e}}f=q=Rs(q,k),cn!==4&&(cn=2),Ia===null?Ia=[f]:Ia.push(f),f=w;do{switch(f.tag){case 3:f.flags|=65536,i&=-i,f.lanes|=i;var re=sp(f,q,i);Df(f,re);break e;case 1:k=q;var $=f.type,ce=f.stateNode;if((f.flags&128)===0&&(typeof $.getDerivedStateFromError=="function"||ce!==null&&typeof ce.componentDidCatch=="function"&&(xr===null||!xr.has(ce)))){f.flags|=65536,i&=-i,f.lanes|=i;var Ae=ap(f,k,i);Df(f,Ae);break e}}f=f.return}while(f!==null)}zp(a)}catch(Ze){i=Ze,nn===a&&a!==null&&(nn=a=a.return);continue}break}while(!0)}function kp(){var n=qo.current;return qo.current=zo,n===null?zo:n}function Mu(){(cn===0||cn===3||cn===2)&&(cn=4),_n===null||(qr&268435455)===0&&(Yo&268435455)===0||Er(_n,Sn)}function jo(n,i){var a=Et;Et|=2;var l=kp();(_n!==n||Sn!==i)&&(Zi=null,Kr(n,i));do try{M_();break}catch(h){Op(n,h)}while(!0);if(Fc(),Et=a,qo.current=l,nn!==null)throw Error(t(261));return _n=null,Sn=0,cn}function M_(){for(;nn!==null;)Bp(nn)}function T_(){for(;nn!==null&&!kr();)Bp(nn)}function Bp(n){var i=Vp(n.alternate,n,jn);n.memoizedProps=n.pendingProps,i===null?zp(n):nn=i,pu.current=null}function zp(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=g_(a,i,jn),a!==null){nn=a;return}}else{if(a=__(a,i),a!==null){a.flags&=32767,nn=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{cn=6,nn=null;return}}if(i=i.sibling,i!==null){nn=i;return}nn=i=n}while(i!==null);cn===0&&(cn=5)}function $r(n,i,a){var l=$e,h=li.transition;try{li.transition=null,$e=1,w_(n,i,a,l)}finally{li.transition=h,$e=l}return null}function w_(n,i,a,l){do Ls();while(yr!==null);if((Et&6)!==0)throw Error(t(327));a=n.finishedWork;var h=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var f=a.lanes|a.childLanes;if(Xe(n,f),n===_n&&(nn=_n=null,Sn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||$o||($o=!0,Wp(hs,function(){return Ls(),null})),f=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||f){f=li.transition,li.transition=null;var w=$e;$e=1;var k=Et;Et|=4,pu.current=null,x_(n,a),Pp(a,n),X0(Mc),co=!!Ec,Mc=Ec=null,n.current=a,y_(a),nc(),Et=k,$e=w,li.transition=f}else n.current=a;if($o&&($o=!1,yr=n,Zo=h),f=n.pendingLanes,f===0&&(xr=null),ne(a.stateNode),Vn(n,Ht()),i!==null)for(l=n.onRecoverableError,a=0;a<i.length;a++)h=i[a],l(h.value,{componentStack:h.stack,digest:h.digest});if(Ko)throw Ko=!1,n=_u,_u=null,n;return(Zo&1)!==0&&n.tag!==0&&Ls(),f=n.pendingLanes,(f&1)!==0?n===vu?Ua++:(Ua=0,vu=n):Ua=0,mr(),null}function Ls(){if(yr!==null){var n=Ci(Zo),i=li.transition,a=$e;try{if(li.transition=null,$e=16>n?16:n,yr===null)var l=!1;else{if(n=yr,yr=null,Zo=0,(Et&6)!==0)throw Error(t(331));var h=Et;for(Et|=4,Ge=n.current;Ge!==null;){var f=Ge,w=f.child;if((Ge.flags&16)!==0){var k=f.deletions;if(k!==null){for(var q=0;q<k.length;q++){var ue=k[q];for(Ge=ue;Ge!==null;){var xe=Ge;switch(xe.tag){case 0:case 11:case 15:Da(8,xe,f)}var Me=xe.child;if(Me!==null)Me.return=xe,Ge=Me;else for(;Ge!==null;){xe=Ge;var ve=xe.sibling,Be=xe.return;if(wp(xe),xe===ue){Ge=null;break}if(ve!==null){ve.return=Be,Ge=ve;break}Ge=Be}}}var qe=f.alternate;if(qe!==null){var Ye=qe.child;if(Ye!==null){qe.child=null;do{var en=Ye.sibling;Ye.sibling=null,Ye=en}while(Ye!==null)}}Ge=f}}if((f.subtreeFlags&2064)!==0&&w!==null)w.return=f,Ge=w;else e:for(;Ge!==null;){if(f=Ge,(f.flags&2048)!==0)switch(f.tag){case 0:case 11:case 15:Da(9,f,f.return)}var re=f.sibling;if(re!==null){re.return=f.return,Ge=re;break e}Ge=f.return}}var $=n.current;for(Ge=$;Ge!==null;){w=Ge;var ce=w.child;if((w.subtreeFlags&2064)!==0&&ce!==null)ce.return=w,Ge=ce;else e:for(w=$;Ge!==null;){if(k=Ge,(k.flags&2048)!==0)try{switch(k.tag){case 0:case 11:case 15:Xo(9,k)}}catch(Ze){Jt(k,k.return,Ze)}if(k===w){Ge=null;break e}var Ae=k.sibling;if(Ae!==null){Ae.return=k.return,Ge=Ae;break e}Ge=k.return}}if(Et=h,mr(),le&&typeof le.onPostCommitFiberRoot=="function")try{le.onPostCommitFiberRoot(X,n)}catch{}l=!0}return l}finally{$e=a,li.transition=i}}return!1}function Hp(n,i,a){i=Rs(a,i),i=sp(n,i,1),n=_r(n,i,1),i=Un(),n!==null&&(Qt(n,1,i),Vn(n,i))}function Jt(n,i,a){if(n.tag===3)Hp(n,n,a);else for(;i!==null;){if(i.tag===3){Hp(i,n,a);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(xr===null||!xr.has(l))){n=Rs(a,n),n=ap(i,n,1),i=_r(i,n,1),n=Un(),i!==null&&(Qt(i,1,n),Vn(i,n));break}}i=i.return}}function A_(n,i,a){var l=n.pingCache;l!==null&&l.delete(i),i=Un(),n.pingedLanes|=n.suspendedLanes&a,_n===n&&(Sn&a)===a&&(cn===4||cn===3&&(Sn&130023424)===Sn&&500>Ht()-gu?Kr(n,0):mu|=a),Vn(n,i)}function Gp(n,i){i===0&&((n.mode&1)===0?i=1:(i=Ve,Ve<<=1,(Ve&130023424)===0&&(Ve=4194304)));var a=Un();n=Yi(n,i),n!==null&&(Qt(n,i,a),Vn(n,a))}function b_(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),Gp(n,a)}function C_(n,i){var a=0;switch(n.tag){case 13:var l=n.stateNode,h=n.memoizedState;h!==null&&(a=h.retryLane);break;case 19:l=n.stateNode;break;default:throw Error(t(314))}l!==null&&l.delete(i),Gp(n,a)}var Vp;Vp=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Bn.current)Hn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return Hn=!1,m_(n,i,a);Hn=(n.flags&131072)!==0}else Hn=!1,Vt&&(i.flags&1048576)!==0&&Ef(i,Co,i.index);switch(i.lanes=0,i.tag){case 2:var l=i.type;Vo(n,i),n=i.pendingProps;var h=Ss(i,An.current);bs(i,a),h=Yc(null,i,l,n,h,a);var f=Kc();return i.flags|=1,typeof h=="object"&&h!==null&&typeof h.render=="function"&&h.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,zn(l)?(f=!0,wo(i)):f=!1,i.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,zc(i),h.updater=Ho,i.stateNode=h,h._reactInternals=i,eu(i,l,n,a),i=ru(null,i,l,!0,f,a)):(i.tag=0,Vt&&f&&Pc(i),In(null,i,h,a),i=i.child),i;case 16:l=i.elementType;e:{switch(Vo(n,i),n=i.pendingProps,h=l._init,l=h(l._payload),i.type=l,h=i.tag=P_(l),n=pi(l,n),h){case 0:i=iu(null,i,l,n,a);break e;case 1:i=mp(null,i,l,n,a);break e;case 11:i=up(null,i,l,n,a);break e;case 14:i=hp(null,i,l,pi(l.type,n),a);break e}throw Error(t(306,l,""))}return i;case 0:return l=i.type,h=i.pendingProps,h=i.elementType===l?h:pi(l,h),iu(n,i,l,h,a);case 1:return l=i.type,h=i.pendingProps,h=i.elementType===l?h:pi(l,h),mp(n,i,l,h,a);case 3:e:{if(gp(i),n===null)throw Error(t(387));l=i.pendingProps,f=i.memoizedState,h=f.element,Nf(n,i),Io(i,l,null,a);var w=i.memoizedState;if(l=w.element,f.isDehydrated)if(f={element:l,isDehydrated:!1,cache:w.cache,pendingSuspenseBoundaries:w.pendingSuspenseBoundaries,transitions:w.transitions},i.updateQueue.baseState=f,i.memoizedState=f,i.flags&256){h=Rs(Error(t(423)),i),i=_p(n,i,l,a,h);break e}else if(l!==h){h=Rs(Error(t(424)),i),i=_p(n,i,l,a,h);break e}else for(Jn=dr(i.stateNode.containerInfo.firstChild),Qn=i,Vt=!0,fi=null,a=Rf(i,null,l,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Ts(),l===h){i=$i(n,i,a);break e}In(n,i,l,a)}i=i.child}return i;case 5:return If(i),n===null&&Lc(i),l=i.type,h=i.pendingProps,f=n!==null?n.memoizedProps:null,w=h.children,Tc(l,h)?w=null:f!==null&&Tc(l,f)&&(i.flags|=32),pp(n,i),In(n,i,w,a),i.child;case 6:return n===null&&Lc(i),null;case 13:return vp(n,i,a);case 4:return Hc(i,i.stateNode.containerInfo),l=i.pendingProps,n===null?i.child=ws(i,null,l,a):In(n,i,l,a),i.child;case 11:return l=i.type,h=i.pendingProps,h=i.elementType===l?h:pi(l,h),up(n,i,l,h,a);case 7:return In(n,i,i.pendingProps,a),i.child;case 8:return In(n,i,i.pendingProps.children,a),i.child;case 12:return In(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(l=i.type._context,h=i.pendingProps,f=i.memoizedProps,w=h.value,Ot(No,l._currentValue),l._currentValue=w,f!==null)if(di(f.value,w)){if(f.children===h.children&&!Bn.current){i=$i(n,i,a);break e}}else for(f=i.child,f!==null&&(f.return=i);f!==null;){var k=f.dependencies;if(k!==null){w=f.child;for(var q=k.firstContext;q!==null;){if(q.context===l){if(f.tag===1){q=Ki(-1,a&-a),q.tag=2;var ue=f.updateQueue;if(ue!==null){ue=ue.shared;var xe=ue.pending;xe===null?q.next=q:(q.next=xe.next,xe.next=q),ue.pending=q}}f.lanes|=a,q=f.alternate,q!==null&&(q.lanes|=a),kc(f.return,a,i),k.lanes|=a;break}q=q.next}}else if(f.tag===10)w=f.type===i.type?null:f.child;else if(f.tag===18){if(w=f.return,w===null)throw Error(t(341));w.lanes|=a,k=w.alternate,k!==null&&(k.lanes|=a),kc(w,a,i),w=f.sibling}else w=f.child;if(w!==null)w.return=f;else for(w=f;w!==null;){if(w===i){w=null;break}if(f=w.sibling,f!==null){f.return=w.return,w=f;break}w=w.return}f=w}In(n,i,h.children,a),i=i.child}return i;case 9:return h=i.type,l=i.pendingProps.children,bs(i,a),h=ai(h),l=l(h),i.flags|=1,In(n,i,l,a),i.child;case 14:return l=i.type,h=pi(l,i.pendingProps),h=pi(l.type,h),hp(n,i,l,h,a);case 15:return dp(n,i,i.type,i.pendingProps,a);case 17:return l=i.type,h=i.pendingProps,h=i.elementType===l?h:pi(l,h),Vo(n,i),i.tag=1,zn(l)?(n=!0,wo(i)):n=!1,bs(i,a),ip(i,l,h),eu(i,l,h,a),ru(null,i,l,!0,n,a);case 19:return yp(n,i,a);case 22:return fp(n,i,a)}throw Error(t(156,i.tag))};function Wp(n,i){return ra(n,i)}function R_(n,i,a,l){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ci(n,i,a,l){return new R_(n,i,a,l)}function Tu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function P_(n){if(typeof n=="function")return Tu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===W)return 11;if(n===te)return 14}return 2}function Mr(n,i){var a=n.alternate;return a===null?(a=ci(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function el(n,i,a,l,h,f){var w=2;if(l=n,typeof n=="function")Tu(n)&&(w=1);else if(typeof n=="string")w=5;else e:switch(n){case E:return Zr(a.children,h,f,i);case R:w=8,h|=8;break;case V:return n=ci(12,a,i,h|2),n.elementType=V,n.lanes=f,n;case j:return n=ci(13,a,i,h),n.elementType=j,n.lanes=f,n;case H:return n=ci(19,a,i,h),n.elementType=H,n.lanes=f,n;case Y:return tl(a,h,f,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case G:w=10;break e;case F:w=9;break e;case W:w=11;break e;case te:w=14;break e;case z:w=16,l=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ci(w,a,i,h),i.elementType=n,i.type=l,i.lanes=f,i}function Zr(n,i,a,l){return n=ci(7,n,l,i),n.lanes=a,n}function tl(n,i,a,l){return n=ci(22,n,l,i),n.elementType=Y,n.lanes=a,n.stateNode={isHidden:!1},n}function wu(n,i,a){return n=ci(6,n,null,i),n.lanes=a,n}function Au(n,i,a){return i=ci(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function N_(n,i,a,l,h){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ct(0),this.expirationTimes=Ct(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ct(0),this.identifierPrefix=l,this.onRecoverableError=h,this.mutableSourceEagerHydrationData=null}function bu(n,i,a,l,h,f,w,k,q){return n=new N_(n,i,a,k,q),i===1?(i=1,f===!0&&(i|=8)):i=0,f=ci(3,null,null,i),n.current=f,f.stateNode=n,f.memoizedState={element:l,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},zc(f),n}function D_(n,i,a){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:L,key:l==null?null:""+l,children:n,containerInfo:i,implementation:a}}function Xp(n){if(!n)return pr;n=n._reactInternals;e:{if(Ai(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(zn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(zn(a))return xf(n,a,i)}return i}function qp(n,i,a,l,h,f,w,k,q){return n=bu(a,l,!0,n,h,f,w,k,q),n.context=Xp(null),a=n.current,l=Un(),h=Sr(a),f=Ki(l,h),f.callback=i??null,_r(a,f,h),n.current.lanes=h,Qt(n,h,l),Vn(n,l),n}function nl(n,i,a,l){var h=i.current,f=Un(),w=Sr(h);return a=Xp(a),i.context===null?i.context=a:i.pendingContext=a,i=Ki(f,w),i.payload={element:n},l=l===void 0?null:l,l!==null&&(i.callback=l),n=_r(h,i,w),n!==null&&(_i(n,h,w,f),Lo(n,h,w)),w}function il(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Yp(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Cu(n,i){Yp(n,i),(n=n.alternate)&&Yp(n,i)}function L_(){return null}var Kp=typeof reportError=="function"?reportError:function(n){console.error(n)};function Ru(n){this._internalRoot=n}rl.prototype.render=Ru.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));nl(n,i,null,null)},rl.prototype.unmount=Ru.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Yr(function(){nl(null,n,null,null)}),i[Vi]=null}};function rl(n){this._internalRoot=n}rl.prototype.unstable_scheduleHydration=function(n){if(n){var i=Ri();n={blockedOn:null,target:n,priority:i};for(var a=0;a<cr.length&&i!==0&&i<cr[a].priority;a++);cr.splice(a,0,n),a===0&&Ld(n)}};function Pu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function sl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function $p(){}function I_(n,i,a,l,h){if(h){if(typeof l=="function"){var f=l;l=function(){var ue=il(w);f.call(ue)}}var w=qp(i,l,n,0,null,!1,!1,"",$p);return n._reactRootContainer=w,n[Vi]=w.current,xa(n.nodeType===8?n.parentNode:n),Yr(),w}for(;h=n.lastChild;)n.removeChild(h);if(typeof l=="function"){var k=l;l=function(){var ue=il(q);k.call(ue)}}var q=bu(n,0,!1,null,null,!1,!1,"",$p);return n._reactRootContainer=q,n[Vi]=q.current,xa(n.nodeType===8?n.parentNode:n),Yr(function(){nl(i,q,a,l)}),q}function al(n,i,a,l,h){var f=a._reactRootContainer;if(f){var w=f;if(typeof h=="function"){var k=h;h=function(){var q=il(w);k.call(q)}}nl(i,w,n,h)}else w=I_(a,i,n,h,l);return il(w)}on=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=it(i.pendingLanes);a!==0&&(an(i,a|1),Vn(i,Ht()),(Et&6)===0&&(Ds=Ht()+500,mr()))}break;case 13:Yr(function(){var l=Yi(n,1);if(l!==null){var h=Un();_i(l,n,1,h)}}),Cu(n,1)}},or=function(n){if(n.tag===13){var i=Yi(n,134217728);if(i!==null){var a=Un();_i(i,n,134217728,a)}Cu(n,134217728)}},hi=function(n){if(n.tag===13){var i=Sr(n),a=Yi(n,i);if(a!==null){var l=Un();_i(a,n,i,l)}Cu(n,i)}},Ri=function(){return $e},_t=function(n,i){var a=$e;try{return $e=n,i()}finally{$e=a}},fe=function(n,i,a){switch(i){case"input":if(pn(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var l=a[i];if(l!==n&&l.form===n.form){var h=Mo(l);if(!h)throw Error(t(90));Mt(l),pn(l,h)}}}break;case"textarea":Z(n,a);break;case"select":i=a.value,i!=null&&sn(n,!!a.multiple,i,!1)}},Te=Su,Ce=Yr;var U_={usingClientEntryPoint:!1,Events:[Ea,xs,Mo,he,Re,Su]},Fa={findFiberByHostInstance:Br,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},F_={bundleType:Fa.bundleType,version:Fa.version,rendererPackageName:Fa.rendererPackageName,rendererConfig:Fa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=ia(n),n===null?null:n.stateNode},findFiberByHostInstance:Fa.findFiberByHostInstance||L_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ol=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ol.isDisabled&&ol.supportsFiber)try{X=ol.inject(F_),le=ol}catch{}}return Wn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=U_,Wn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Pu(i))throw Error(t(200));return D_(n,i,null,a)},Wn.createRoot=function(n,i){if(!Pu(n))throw Error(t(299));var a=!1,l="",h=Kp;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onRecoverableError!==void 0&&(h=i.onRecoverableError)),i=bu(n,1,!1,null,null,a,!1,l,h),n[Vi]=i.current,xa(n.nodeType===8?n.parentNode:n),new Ru(i)},Wn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=ia(i),n=n===null?null:n.stateNode,n},Wn.flushSync=function(n){return Yr(n)},Wn.hydrate=function(n,i,a){if(!sl(i))throw Error(t(200));return al(null,n,i,!0,a)},Wn.hydrateRoot=function(n,i,a){if(!Pu(n))throw Error(t(405));var l=a!=null&&a.hydratedSources||null,h=!1,f="",w=Kp;if(a!=null&&(a.unstable_strictMode===!0&&(h=!0),a.identifierPrefix!==void 0&&(f=a.identifierPrefix),a.onRecoverableError!==void 0&&(w=a.onRecoverableError)),i=qp(i,null,n,1,a??null,h,!1,f,w),n[Vi]=i.current,xa(n),l)for(n=0;n<l.length;n++)a=l[n],h=a._getVersion,h=h(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,h]:i.mutableSourceEagerHydrationData.push(a,h);return new rl(i)},Wn.render=function(n,i,a){if(!sl(i))throw Error(t(200));return al(null,n,i,!1,a)},Wn.unmountComponentAtNode=function(n){if(!sl(n))throw Error(t(40));return n._reactRootContainer?(Yr(function(){al(null,null,n,!1,function(){n._reactRootContainer=null,n[Vi]=null})}),!0):!1},Wn.unstable_batchedUpdates=Su,Wn.unstable_renderSubtreeIntoContainer=function(n,i,a,l){if(!sl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return al(n,i,a,!1,l)},Wn.version="18.3.1-next-f1338f8080-20240426",Wn}var tm;function V_(){if(tm)return Du.exports;tm=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Du.exports=G_(),Du.exports}var nm;function W_(){if(nm)return ll;nm=1;var s=V_();return ll.createRoot=s.createRoot,ll.hydrateRoot=s.hydrateRoot,ll}var X_=W_();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q_=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),ug=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Y_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K_=ht.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:c,iconNode:u,...d},m)=>ht.createElement("svg",{ref:m,...Y_,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:ug("lucide",o),...d},[...u.map(([p,_])=>ht.createElement(p,_)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ut=(s,e)=>{const t=ht.forwardRef(({className:r,...o},c)=>ht.createElement(K_,{ref:c,iconNode:e,className:ug(`lucide-${q_(s)}`,r),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $_=Ut("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z_=Ut("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const is=Ut("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q_=Ut("Bell",[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hg=Ut("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cl=Ut("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J_=Ut("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uu=Ut("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dg=Ut("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rs=Ut("Clock3",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16.5 12",key:"1aq6pp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mi=Ut("Dumbbell",[["path",{d:"M14.4 14.4 9.6 9.6",key:"ic80wn"}],["path",{d:"M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z",key:"nnl7wr"}],["path",{d:"m21.5 21.5-1.4-1.4",key:"1f1ice"}],["path",{d:"M3.9 3.9 2.5 2.5",key:"1evmna"}],["path",{d:"M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z",key:"yhosts"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j_=Ut("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wl=Ut("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ev=Ut("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tv=Ut("Move",[["path",{d:"M12 2v20",key:"t6zp3m"}],["path",{d:"m15 19-3 3-3-3",key:"11eu04"}],["path",{d:"m19 9 3 3-3 3",key:"1mg7y2"}],["path",{d:"M2 12h20",key:"9i4pu4"}],["path",{d:"m5 9-3 3 3 3",key:"j64kie"}],["path",{d:"m9 5 3-3 3 3",key:"l8vdw6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fg=Ut("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fu=Ut("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ld=Ut("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nv=Ut("RotateCw",[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const im=Ut("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iv=Ut("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pg=Ut("Shirt",[["path",{d:"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z",key:"1wgbhj"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rv=Ut("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gh=Ut("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sv=Ut("Timer",[["line",{x1:"10",x2:"14",y1:"2",y2:"2",key:"14vaq8"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11",key:"17fdiu"}],["circle",{cx:"12",cy:"14",r:"8",key:"1e1u0o"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ul=Ut("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const av=Ut("Youtube",[["path",{d:"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",key:"1q2vi4"}],["path",{d:"m10 15 5-3-5-3z",key:"1jp15x"}]]);function ov(s=0){if(s<60)return`${s} phút`;const e=Math.floor(s/60),t=s%60;return t?`${e} giờ ${t} phút`:`${e} giờ`}function lv(s){return new Intl.DateTimeFormat("vi-VN",{weekday:"long",day:"numeric",month:"long"}).format(new Date(s))}function cv({saved:s,stats:e,activeSession:t,onStartWorkout:r,onCompleteWorkout:o,onCancelWorkout:c,onChooseExercises:u}){var P,O,C,U,L,E,R;const[d,m]=ht.useState(Date.now()),p=e.lastSession,_=[...new Set(s.map(V=>V.group).filter(Boolean))],y=(t==null?void 0:t.exercises)||(s.length?s:(p==null?void 0:p.exercises)||[]),g=(t==null?void 0:t.groups)||(s.length?_:(p==null?void 0:p.groups)||[]),S=e.weeklyGoal,T=t?Math.max(0,Math.floor((d-t.startedAt)/1e3)):0,N=`${Math.floor(T/60)}:${String(T%60).padStart(2,"0")}`;ht.useEffect(()=>{if(!t)return;m(Date.now());const V=window.setInterval(()=>m(Date.now()),1e3);return()=>window.clearInterval(V)},[t]);function x(){t?o():y.length?r(y):u()}const v=t?"Hoàn thành buổi tập":s.length?"Bắt đầu buổi tập hôm nay":(P=p==null?void 0:p.exercises)!=null&&P.length?"Tập lại buổi gần nhất":"Tạo buổi tập";return M.createElement(M.Fragment,null,M.createElement("section",{className:"dashboard-intro"},M.createElement("div",{className:"eyebrow"},M.createElement(gh,{size:14})," TỔNG QUAN HOẠT ĐỘNG"),M.createElement("h1",null,"Hôm nay tập gì, ",M.createElement("span",null,"tuần này ra sao?")),M.createElement("p",null,"Theo dõi tiến độ và tiếp tục buổi tập của bạn ngay tại đây.")),M.createElement("section",{className:`dashboard-hero ${t?"is-active":""}`},M.createElement("div",{className:"dashboard-hero-copy"},M.createElement("div",{className:"dashboard-kicker"},t?"BUỔI TẬP ĐANG DIỄN RA":"KẾ HOẠCH HÔM NAY"),M.createElement("h2",null,t?"Bạn đang làm rất tốt!":"Sẵn sàng cho buổi tập hôm nay?"),M.createElement("p",null,t?`${t.exercises.length} bài tập trong danh sách · Thời gian ${N}`:s.length?`${s.length} bài tập đang chờ bạn hoàn thành.`:(O=p==null?void 0:p.exercises)!=null&&O.length?"Bạn có thể tập lại danh sách từ buổi gần nhất.":"Chọn bài tập để tạo kế hoạch phù hợp với bạn."),M.createElement("div",{className:"dashboard-group-row"},M.createElement("span",{className:"dashboard-group-label"},"Nhóm cơ dự kiến"),g.length?g.slice(0,3).map(V=>M.createElement("span",{className:"dashboard-group-chip",key:V},V)):M.createElement("span",{className:"dashboard-no-plan"},"Chưa có kế hoạch"),g.length>3&&M.createElement("span",{className:"dashboard-group-chip"},"+",g.length-3)),M.createElement("div",{className:"dashboard-hero-actions"},M.createElement("button",{className:"dashboard-primary-button",onClick:x},t?M.createElement(dg,{size:17}):s.length?M.createElement(fg,{size:17,fill:"currentColor"}):(C=p==null?void 0:p.exercises)!=null&&C.length?M.createElement(ld,{size:17}):M.createElement(Mi,{size:17}),v,!t&&M.createElement(is,{size:16})),t&&M.createElement("button",{className:"dashboard-cancel-button",onClick:c},"Hủy buổi tập"))),M.createElement("div",{className:"dashboard-goal-card"},M.createElement("div",{className:"dashboard-goal-icon"},M.createElement(Wl,{size:20})),M.createElement("span",null,"MỤC TIÊU TUẦN"),M.createElement("strong",null,e.sessionsThisWeek,M.createElement("small",null," / ",S," buổi")),M.createElement("div",{className:"dashboard-goal-track"},M.createElement("span",{style:{width:`${Math.min(e.sessionsThisWeek/S*100,100)}%`}})),M.createElement("small",null,e.sessionsThisWeek>=S?"Đã đạt mục tiêu tuần!":`Còn ${S-e.sessionsThisWeek} buổi để đạt mục tiêu`))),M.createElement("section",{className:"dashboard-kpis","aria-label":"Thống kê tuần này"},M.createElement("article",{className:"dashboard-kpi"},M.createElement("div",{className:"dashboard-kpi-icon"},M.createElement(Mi,{size:17})),M.createElement("span",null,"BUỔI TẬP"),M.createElement("strong",null,e.sessionsThisWeek,M.createElement("small",null," / ",S)),M.createElement("p",null,"Hoàn thành tuần này")),M.createElement("article",{className:"dashboard-kpi"},M.createElement("div",{className:"dashboard-kpi-icon"},M.createElement(rs,{size:17})),M.createElement("span",null,"THỜI GIAN TẬP"),M.createElement("strong",null,e.minutesThisWeek,M.createElement("small",null," phút")),M.createElement("p",null,"Tổng thời lượng tuần này")),M.createElement("article",{className:"dashboard-kpi"},M.createElement("div",{className:"dashboard-kpi-icon"},M.createElement(Wl,{size:17})),M.createElement("span",null,"CHUỖI DUY TRÌ"),M.createElement("strong",null,e.streak,M.createElement("small",null," ngày")),M.createElement("p",null,e.streak?"Tiếp tục giữ nhịp nhé!":"Bắt đầu chuỗi của bạn hôm nay")),M.createElement("article",{className:"dashboard-kpi dashboard-kpi-muscle"},M.createElement("div",{className:"dashboard-kpi-icon"},M.createElement(gh,{size:17})),M.createElement("span",null,"NHÓM CƠ GẦN NHẤT"),M.createElement("strong",null,((L=(U=e.lastSession)==null?void 0:U.groups)==null?void 0:L.join(" · "))||"Chưa có"),M.createElement("p",null,e.lastSession?"Từ buổi tập hoàn thành gần nhất":"Ghi nhận buổi tập đầu tiên"))),M.createElement("section",{className:"dashboard-panels"},M.createElement("article",{className:"dashboard-panel"},M.createElement("div",{className:"dashboard-panel-heading"},M.createElement("div",null,M.createElement("div",{className:"section-kicker"},"TIẾP NỐI NHANH"),M.createElement("h2",null,s.length?"Bài tập đã lưu":p?"Buổi tập mẫu gần nhất":"Bắt đầu kế hoạch của bạn")),y.length>0&&M.createElement("span",{className:"dashboard-item-count"},y.length," bài")),y.length?M.createElement(M.Fragment,null,M.createElement("div",{className:"dashboard-exercise-list"},y.slice(0,4).map((V,G)=>M.createElement("div",{className:"dashboard-exercise-row",key:`${V.name}-${G}`},M.createElement("span",{className:"dashboard-exercise-number"},String(G+1).padStart(2,"0")),M.createElement("span",{className:"dashboard-exercise-copy"},M.createElement("strong",null,V.name),M.createElement("small",null,V.group||"Bài tập")),M.createElement("span",{className:"dashboard-exercise-time"},V.time||""))),y.length>4&&M.createElement("div",{className:"dashboard-list-more"},"Còn ",y.length-4," bài trong danh sách")),M.createElement("button",{className:"dashboard-panel-action",onClick:x},t?"Hoàn thành buổi tập":s.length?"Bắt đầu danh sách này":"Tập lại buổi này",M.createElement(is,{size:15}))):M.createElement("div",{className:"dashboard-empty"},M.createElement(Mi,{size:22}),M.createElement("p",null,"Chưa có bài tập lưu hoặc buổi tập mẫu."),M.createElement("button",{className:"dashboard-panel-action",onClick:u},"Chọn bài tập đầu tiên",M.createElement(is,{size:15})))),M.createElement("article",{className:"dashboard-panel dashboard-recent-panel"},M.createElement("div",{className:"dashboard-panel-heading"},M.createElement("div",null,M.createElement("div",{className:"section-kicker"},"HOẠT ĐỘNG GẦN ĐÂY"),M.createElement("h2",null,"Buổi tập gần nhất")),M.createElement("div",{className:"dashboard-recent-icon"},M.createElement(rs,{size:17}))),p?M.createElement("div",{className:"dashboard-recent-details"},M.createElement("strong",null,lv(p.completedAt)),M.createElement("div",{className:"dashboard-recent-metrics"},M.createElement("span",null,M.createElement(Mi,{size:14}),p.exerciseCount||((E=p.exercises)==null?void 0:E.length)||0," bài"),M.createElement("span",null,M.createElement(rs,{size:14}),ov(p.durationMinutes))),M.createElement("div",{className:"dashboard-recent-groups"},(R=p.groups)!=null&&R.length?p.groups.map(V=>M.createElement("span",{key:V},V)):M.createElement("span",null,"Chưa ghi nhận nhóm cơ"))):M.createElement("div",{className:"dashboard-empty dashboard-recent-empty"},M.createElement("p",null,"Chưa có buổi tập nào được ghi nhận."),M.createElement("small",null,"Hoàn thành một buổi tập để xem lại tiến độ tại đây.")))),M.createElement("footer",{className:"page-footer"},M.createElement("span",null,"FITBODY ",M.createElement("span",{className:"footer-separator"},"·")," Tập luyện theo cách của bạn"),M.createElement("span",null,M.createElement("span",{className:"footer-dot"})," Lưu tự động trên thiết bị")))}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const cd="187",Ks={ROTATE:0,DOLLY:1,PAN:2},Ys={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},uv=0,rm=1,hv=2,Fl=1,dv=2,Ga=3,as=0,Kn=1,qn=2,$s=0,qa=1,sm=2,am=3,om=4,fv=5,qs=100,pv=101,mv=102,gv=103,_v=104,vv=200,xv=201,yv=202,Sv=203,mg=204,gg=205,Ev=206,Mv=207,Tv=208,wv=209,Av=210,bv=211,Cv=212,Rv=213,Pv=214,_h=0,vh=1,xh=2,Ya=3,yh=4,Sh=5,Eh=6,Mh=7,_g=0,Nv=1,Dv=2,rr=0,vg=1,xg=2,yg=3,ud=4,Sg=5,Eg=6,Mg=7,Tg=300,Qs=301,Ka=302,Ou=303,ku=304,Th=1e3,ir=1001,wh=1002,En=1003,Lv=1004,ul=1005,Yn=1006,Bu=1007,Nr=1008,ii=1009,wg=1010,Ag=1011,$a=1012,hd=1013,Hi=1014,ki=1015,Gi=1016,dd=1017,fd=1018,Js=1020,bg=35902,Cg=35899,Rg=1021,Pg=1022,Bi=1023,Lr=1026,Dr=1027,Ng=1028,pd=1029,os=1030,md=1031,gd=1033,Ol=33776,kl=33777,Bl=33778,zl=33779,Ah=35840,bh=35841,Ch=35842,Rh=35843,Ph=36196,Nh=37492,Dh=37496,Lh=37488,Ih=37489,Xl=37490,Uh=37491,Fh=37808,Oh=37809,kh=37810,Bh=37811,zh=37812,Hh=37813,Gh=37814,Vh=37815,Wh=37816,Xh=37817,qh=37818,Yh=37819,Kh=37820,$h=37821,Zh=36492,Qh=36494,Jh=36495,jh=36283,ed=36284,ql=36285,td=36286,Iv=3200,nd=0,Uv=1,Pr="",ni="srgb",Yl="srgb-linear",Kl="linear",Nt="srgb",zu=7680,Fv=519,Ov=512,kv=513,Bv=514,Dg=515,zv=516,Hv=517,Lg=518,Ig=519,Gv=35044,lm="300 es",Ti=2e3,Za=2001;function Vv(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function $l(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Wv(){const s=$l("canvas");return s.style.display="block",s}const cm={};function um(...s){const e="THREE."+s.shift();console.log(e,...s)}function Ug(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ot(...s){s=Ug(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function bt(...s){s=Ug(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Hl(...s){const e=s.join(" ");e in cm||(cm[e]=!0,ot(...s))}function Xv(s,e,t){return new Promise(function(r,o){function c(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(c,t);break;default:r()}}setTimeout(c,t)})}const qv={[_h]:_h,[xh]:Eh,[yh]:yh,[Ya]:Sh,[vh]:vh,[Eh]:xh,[Mh]:Mh,[Sh]:Ya};class Fr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const c=o.indexOf(t);c!==-1&&o.splice(c,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let c=0,u=o.length;c<u;c++)o[c].call(this,e);e.target=null}}}const Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gl=Math.PI/180,id=180/Math.PI;function Ja(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Pn[s&255]+Pn[s>>8&255]+Pn[s>>16&255]+Pn[s>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[r&255]+Pn[r>>8&255]+Pn[r>>16&255]+Pn[r>>24&255]).toLowerCase()}function gt(s,e,t){return Math.max(e,Math.min(t,s))}function Yv(s,e){return(s%e+e)%e}function Hu(s,e,t){return(1-t)*s+t*e}function Kv(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function _d(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $v(s,e){if(e.constructor===Float32Array)return s;const t=_d(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Zv(s,e){if(e.constructor===Float32Array)return s;const t=_d(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const Qv={DEG2RAD:Gl},Cd=class Cd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(gt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(gt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),c=this.x-e.x,u=this.y-e.y;return this.x=c*r-u*o+e.x,this.y=c*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cd.prototype.isVector2=!0;let rt=Cd;class Ir{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,c,u,d){let m=r[o+0],p=r[o+1],_=r[o+2],y=r[o+3],g=c[u+0],S=c[u+1],T=c[u+2],N=c[u+3];if(y!==N||m!==g||p!==S||_!==T){let x=m*g+p*S+_*T+y*N;x<0&&(g=-g,S=-S,T=-T,N=-N,x=-x);let v=1-d;if(x<.9995){const P=Math.acos(x),O=Math.sin(P);v=Math.sin(v*P)/O,d=Math.sin(d*P)/O,m=m*v+g*d,p=p*v+S*d,_=_*v+T*d,y=y*v+N*d}else{m=m*v+g*d,p=p*v+S*d,_=_*v+T*d,y=y*v+N*d;const P=1/Math.sqrt(m*m+p*p+_*_+y*y);m*=P,p*=P,_*=P,y*=P}}e[t]=m,e[t+1]=p,e[t+2]=_,e[t+3]=y}static multiplyQuaternionsFlat(e,t,r,o,c,u){const d=r[o],m=r[o+1],p=r[o+2],_=r[o+3],y=c[u],g=c[u+1],S=c[u+2],T=c[u+3];return e[t]=d*T+_*y+m*S-p*g,e[t+1]=m*T+_*g+p*y-d*S,e[t+2]=p*T+_*S+d*g-m*y,e[t+3]=_*T-d*y-m*g-p*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,c=e._z,u=e._order,d=Math.cos,m=Math.sin,p=d(r/2),_=d(o/2),y=d(c/2),g=m(r/2),S=m(o/2),T=m(c/2);switch(u){case"XYZ":this._x=g*_*y+p*S*T,this._y=p*S*y-g*_*T,this._z=p*_*T+g*S*y,this._w=p*_*y-g*S*T;break;case"YXZ":this._x=g*_*y+p*S*T,this._y=p*S*y-g*_*T,this._z=p*_*T-g*S*y,this._w=p*_*y+g*S*T;break;case"ZXY":this._x=g*_*y-p*S*T,this._y=p*S*y+g*_*T,this._z=p*_*T+g*S*y,this._w=p*_*y-g*S*T;break;case"ZYX":this._x=g*_*y-p*S*T,this._y=p*S*y+g*_*T,this._z=p*_*T-g*S*y,this._w=p*_*y+g*S*T;break;case"YZX":this._x=g*_*y+p*S*T,this._y=p*S*y+g*_*T,this._z=p*_*T-g*S*y,this._w=p*_*y-g*S*T;break;case"XZY":this._x=g*_*y-p*S*T,this._y=p*S*y-g*_*T,this._z=p*_*T+g*S*y,this._w=p*_*y+g*S*T;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],c=t[8],u=t[1],d=t[5],m=t[9],p=t[2],_=t[6],y=t[10],g=r+d+y;if(g>0){const S=.5/Math.sqrt(g+1);this._w=.25/S,this._x=(_-m)*S,this._y=(c-p)*S,this._z=(u-o)*S}else if(r>d&&r>y){const S=2*Math.sqrt(1+r-d-y);this._w=(_-m)/S,this._x=.25*S,this._y=(o+u)/S,this._z=(c+p)/S}else if(d>y){const S=2*Math.sqrt(1+d-r-y);this._w=(c-p)/S,this._x=(o+u)/S,this._y=.25*S,this._z=(m+_)/S}else{const S=2*Math.sqrt(1+y-r-d);this._w=(u-o)/S,this._x=(c+p)/S,this._y=(m+_)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,c=e._z,u=e._w,d=t._x,m=t._y,p=t._z,_=t._w;return this._x=r*_+u*d+o*p-c*m,this._y=o*_+u*m+c*d-r*p,this._z=c*_+u*p+r*m-o*d,this._w=u*_-r*d-o*m-c*p,this._onChangeCallback(),this}slerp(e,t){let r=e._x,o=e._y,c=e._z,u=e._w,d=this.dot(e);d<0&&(r=-r,o=-o,c=-c,u=-u,d=-d);let m=1-t;if(d<.9995){const p=Math.acos(d),_=Math.sin(p);m=Math.sin(m*p)/_,t=Math.sin(t*p)/_,this._x=this._x*m+r*t,this._y=this._y*m+o*t,this._z=this._z*m+c*t,this._w=this._w*m+u*t,this._onChangeCallback()}else this._x=this._x*m+r*t,this._y=this._y*m+o*t,this._z=this._z*m+c*t,this._w=this._w*m+u*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),c*Math.sin(t),c*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Rd=class Rd{constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,c=e.elements;return this.x=c[0]*t+c[3]*r+c[6]*o,this.y=c[1]*t+c[4]*r+c[7]*o,this.z=c[2]*t+c[5]*r+c[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,c=e.elements,u=1/(c[3]*t+c[7]*r+c[11]*o+c[15]);return this.x=(c[0]*t+c[4]*r+c[8]*o+c[12])*u,this.y=(c[1]*t+c[5]*r+c[9]*o+c[13])*u,this.z=(c[2]*t+c[6]*r+c[10]*o+c[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,c=e.x,u=e.y,d=e.z,m=e.w,p=2*(u*o-d*r),_=2*(d*t-c*o),y=2*(c*r-u*t);return this.x=t+m*p+u*y-d*_,this.y=r+m*_+d*p-c*y,this.z=o+m*y+c*_-u*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,c=e.elements;return this.x=c[0]*t+c[4]*r+c[8]*o,this.y=c[1]*t+c[5]*r+c[9]*o,this.z=c[2]*t+c[6]*r+c[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(gt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,c=e.z,u=t.x,d=t.y,m=t.z;return this.x=o*m-c*d,this.y=c*u-r*m,this.z=r*d-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Gu.copy(this).projectOnVector(e),this.sub(Gu)}reflect(e){return this.sub(Gu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(gt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Rd.prototype.isVector3=!0;let ae=Rd;const Gu=new ae,hm=new Ir,Pd=class Pd{constructor(e,t,r,o,c,u,d,m,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,c,u,d,m,p)}set(e,t,r,o,c,u,d,m,p){const _=this.elements;return _[0]=e,_[1]=o,_[2]=d,_[3]=t,_[4]=c,_[5]=m,_[6]=r,_[7]=u,_[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,c=this.elements,u=r[0],d=r[3],m=r[6],p=r[1],_=r[4],y=r[7],g=r[2],S=r[5],T=r[8],N=o[0],x=o[3],v=o[6],P=o[1],O=o[4],C=o[7],U=o[2],L=o[5],E=o[8];return c[0]=u*N+d*P+m*U,c[3]=u*x+d*O+m*L,c[6]=u*v+d*C+m*E,c[1]=p*N+_*P+y*U,c[4]=p*x+_*O+y*L,c[7]=p*v+_*C+y*E,c[2]=g*N+S*P+T*U,c[5]=g*x+S*O+T*L,c[8]=g*v+S*C+T*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],c=e[3],u=e[4],d=e[5],m=e[6],p=e[7],_=e[8];return t*u*_-t*d*p-r*c*_+r*d*m+o*c*p-o*u*m}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],c=e[3],u=e[4],d=e[5],m=e[6],p=e[7],_=e[8],y=_*u-d*p,g=d*m-_*c,S=p*c-u*m,T=t*y+r*g+o*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const N=1/T;return e[0]=y*N,e[1]=(o*p-_*r)*N,e[2]=(d*r-o*u)*N,e[3]=g*N,e[4]=(_*t-o*m)*N,e[5]=(o*c-d*t)*N,e[6]=S*N,e[7]=(r*m-p*t)*N,e[8]=(u*t-r*c)*N,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,c,u,d){const m=Math.cos(c),p=Math.sin(c);return this.set(r*m,r*p,-r*(m*u+p*d)+u+e,-o*p,o*m,-o*(-p*u+m*d)+d+t,0,0,1),this}scale(e,t){return Hl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vu.makeScale(e,t)),this}rotate(e){return Hl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vu.makeRotation(-e)),this}translate(e,t){return Hl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Pd.prototype.isMatrix3=!0;let lt=Pd;const Vu=new lt,dm=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fm=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jv(){const s={enabled:!0,workingColorSpace:Yl,spaces:{},convert:function(o,c,u){return this.enabled===!1||c===u||!c||!u||(this.spaces[c].transfer===Nt&&(o.r=sr(o.r),o.g=sr(o.g),o.b=sr(o.b)),this.spaces[c].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[c].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Nt&&(o.r=Zs(o.r),o.g=Zs(o.g),o.b=Zs(o.b))),o},workingToColorSpace:function(o,c){return this.convert(o,this.workingColorSpace,c)},colorSpaceToWorking:function(o,c){return this.convert(o,c,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Pr?Kl:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,c=this.workingColorSpace){return o.fromArray(this.spaces[c].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,c,u){return o.copy(this.spaces[u].fromXYZ).multiply(this.spaces[c].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[Yl]:{primaries:e,whitePoint:r,transfer:Kl,toXYZ:dm,fromXYZ:fm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:e,whitePoint:r,transfer:Nt,toXYZ:dm,fromXYZ:fm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),s}const xt=Jv();function sr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Zs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Is;class jv{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Is===void 0&&(Is=$l("canvas")),Is.width=e.width,Is.height=e.height;const o=Is.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=Is}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=$l("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),c=o.data;for(let u=0;u<c.length;u++)c[u]=sr(c[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(sr(t[r]/255)*255):t[r]=sr(t[r]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ex=0;class vd{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=Ja(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let c;if(Array.isArray(o)){c=[];for(let u=0,d=o.length;u<d;u++)o[u].isDataTexture?c.push(Wu(o[u].image)):c.push(Wu(o[u]))}else c=Wu(o);r.url=c}return t||(e.images[this.uuid]=r),r}}function Wu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?jv.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}let tx=0;const Xu=new ae;class On extends Fr{constructor(e=On.DEFAULT_IMAGE,t=On.DEFAULT_MAPPING,r=ir,o=ir,c=Yn,u=Nr,d=Bi,m=ii,p=On.DEFAULT_ANISOTROPY,_=Pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=Ja(),this.name="",this.source=new vd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=c,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=m,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xu).x}get height(){return this.source.getSize(Xu).y}get depth(){return this.source.getSize(Xu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Th:e.x=e.x-Math.floor(e.x);break;case ir:e.x=e.x<0?0:1;break;case wh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Th:e.y=e.y-Math.floor(e.y);break;case ir:e.y=e.y<0?0:1;break;case wh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Tg;On.DEFAULT_ANISOTROPY=1;const Nd=class Nd{constructor(e=0,t=0,r=0,o=1){this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,c=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*c,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*c,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*c,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,c;const m=e.elements,p=m[0],_=m[4],y=m[8],g=m[1],S=m[5],T=m[9],N=m[2],x=m[6],v=m[10];if(Math.abs(_-g)<.01&&Math.abs(y-N)<.01&&Math.abs(T-x)<.01){if(Math.abs(_+g)<.1&&Math.abs(y+N)<.1&&Math.abs(T+x)<.1&&Math.abs(p+S+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const O=(p+1)/2,C=(S+1)/2,U=(v+1)/2,L=(_+g)/4,E=(y+N)/4,R=(T+x)/4;return O>C&&O>U?O<.01?(r=0,o=.707106781,c=.707106781):(r=Math.sqrt(O),o=L/r,c=E/r):C>U?C<.01?(r=.707106781,o=0,c=.707106781):(o=Math.sqrt(C),r=L/o,c=R/o):U<.01?(r=.707106781,o=.707106781,c=0):(c=Math.sqrt(U),r=E/c,o=R/c),this.set(r,o,c,t),this}let P=Math.sqrt((x-T)*(x-T)+(y-N)*(y-N)+(g-_)*(g-_));return Math.abs(P)<.001&&(P=1),this.x=(x-T)/P,this.y=(y-N)/P,this.z=(g-_)/P,this.w=Math.acos((p+S+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(gt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nd.prototype.isVector4=!0;let Kt=Nd;class nx extends Fr{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];const o=r.count;for(let c=0;c<o;c++)this.textures[c]=new On({width:e,height:t,depth:r.depth}),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,c=this.textures.length;o<c;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new vd(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zi extends nx{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class Fg extends On{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=En,this.minFilter=En,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ix extends On{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=En,this.minFilter=En,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ql=class Ql{constructor(e,t,r,o,c,u,d,m,p,_,y,g,S,T,N,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,c,u,d,m,p,_,y,g,S,T,N,x)}set(e,t,r,o,c,u,d,m,p,_,y,g,S,T,N,x){const v=this.elements;return v[0]=e,v[4]=t,v[8]=r,v[12]=o,v[1]=c,v[5]=u,v[9]=d,v[13]=m,v[2]=p,v[6]=_,v[10]=y,v[14]=g,v[3]=S,v[7]=T,v[11]=N,v[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ql().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,r=e.elements,o=1/Us.setFromMatrixColumn(e,0).length(),c=1/Us.setFromMatrixColumn(e,1).length(),u=1/Us.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*c,t[5]=r[5]*c,t[6]=r[6]*c,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,c=e.z,u=Math.cos(r),d=Math.sin(r),m=Math.cos(o),p=Math.sin(o),_=Math.cos(c),y=Math.sin(c);if(e.order==="XYZ"){const g=u*_,S=u*y,T=d*_,N=d*y;t[0]=m*_,t[4]=-m*y,t[8]=p,t[1]=S+T*p,t[5]=g-N*p,t[9]=-d*m,t[2]=N-g*p,t[6]=T+S*p,t[10]=u*m}else if(e.order==="YXZ"){const g=m*_,S=m*y,T=p*_,N=p*y;t[0]=g+N*d,t[4]=T*d-S,t[8]=u*p,t[1]=u*y,t[5]=u*_,t[9]=-d,t[2]=S*d-T,t[6]=N+g*d,t[10]=u*m}else if(e.order==="ZXY"){const g=m*_,S=m*y,T=p*_,N=p*y;t[0]=g-N*d,t[4]=-u*y,t[8]=T+S*d,t[1]=S+T*d,t[5]=u*_,t[9]=N-g*d,t[2]=-u*p,t[6]=d,t[10]=u*m}else if(e.order==="ZYX"){const g=u*_,S=u*y,T=d*_,N=d*y;t[0]=m*_,t[4]=T*p-S,t[8]=g*p+N,t[1]=m*y,t[5]=N*p+g,t[9]=S*p-T,t[2]=-p,t[6]=d*m,t[10]=u*m}else if(e.order==="YZX"){const g=u*m,S=u*p,T=d*m,N=d*p;t[0]=m*_,t[4]=N-g*y,t[8]=T*y+S,t[1]=y,t[5]=u*_,t[9]=-d*_,t[2]=-p*_,t[6]=S*y+T,t[10]=g-N*y}else if(e.order==="XZY"){const g=u*m,S=u*p,T=d*m,N=d*p;t[0]=m*_,t[4]=-y,t[8]=p*_,t[1]=g*y+N,t[5]=u*_,t[9]=S*y-T,t[2]=T*y-S,t[6]=d*_,t[10]=N*y+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rx,e,sx)}lookAt(e,t,r){const o=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),wr.crossVectors(r,ei),wr.lengthSq()===0&&(Math.abs(r.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),wr.crossVectors(r,ei)),wr.normalize(),hl.crossVectors(ei,wr),o[0]=wr.x,o[4]=hl.x,o[8]=ei.x,o[1]=wr.y,o[5]=hl.y,o[9]=ei.y,o[2]=wr.z,o[6]=hl.z,o[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,c=this.elements,u=r[0],d=r[4],m=r[8],p=r[12],_=r[1],y=r[5],g=r[9],S=r[13],T=r[2],N=r[6],x=r[10],v=r[14],P=r[3],O=r[7],C=r[11],U=r[15],L=o[0],E=o[4],R=o[8],V=o[12],G=o[1],F=o[5],W=o[9],j=o[13],H=o[2],te=o[6],z=o[10],Y=o[14],Q=o[3],K=o[7],J=o[11],I=o[15];return c[0]=u*L+d*G+m*H+p*Q,c[4]=u*E+d*F+m*te+p*K,c[8]=u*R+d*W+m*z+p*J,c[12]=u*V+d*j+m*Y+p*I,c[1]=_*L+y*G+g*H+S*Q,c[5]=_*E+y*F+g*te+S*K,c[9]=_*R+y*W+g*z+S*J,c[13]=_*V+y*j+g*Y+S*I,c[2]=T*L+N*G+x*H+v*Q,c[6]=T*E+N*F+x*te+v*K,c[10]=T*R+N*W+x*z+v*J,c[14]=T*V+N*j+x*Y+v*I,c[3]=P*L+O*G+C*H+U*Q,c[7]=P*E+O*F+C*te+U*K,c[11]=P*R+O*W+C*z+U*J,c[15]=P*V+O*j+C*Y+U*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],c=e[12],u=e[1],d=e[5],m=e[9],p=e[13],_=e[2],y=e[6],g=e[10],S=e[14],T=e[3],N=e[7],x=e[11],v=e[15],P=m*S-p*g,O=d*S-p*y,C=d*g-m*y,U=u*S-p*_,L=u*g-m*_,E=u*y-d*_;return t*(N*P-x*O+v*C)-r*(T*P-x*U+v*L)+o*(T*O-N*U+v*E)-c*(T*C-N*L+x*E)}determinantAffine(){const e=this.elements,t=e[0],r=e[4],o=e[8],c=e[1],u=e[5],d=e[9],m=e[2],p=e[6],_=e[10];return t*(u*_-d*p)-r*(c*_-d*m)+o*(c*p-u*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],c=e[3],u=e[4],d=e[5],m=e[6],p=e[7],_=e[8],y=e[9],g=e[10],S=e[11],T=e[12],N=e[13],x=e[14],v=e[15],P=t*d-r*u,O=t*m-o*u,C=t*p-c*u,U=r*m-o*d,L=r*p-c*d,E=o*p-c*m,R=_*N-y*T,V=_*x-g*T,G=_*v-S*T,F=y*x-g*N,W=y*v-S*N,j=g*v-S*x,H=P*j-O*W+C*F+U*G-L*V+E*R;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const te=1/H;return e[0]=(d*j-m*W+p*F)*te,e[1]=(o*W-r*j-c*F)*te,e[2]=(N*E-x*L+v*U)*te,e[3]=(g*L-y*E-S*U)*te,e[4]=(m*G-u*j-p*V)*te,e[5]=(t*j-o*G+c*V)*te,e[6]=(x*C-T*E-v*O)*te,e[7]=(_*E-g*C+S*O)*te,e[8]=(u*W-d*G+p*R)*te,e[9]=(r*G-t*W-c*R)*te,e[10]=(T*L-N*C+v*P)*te,e[11]=(y*C-_*L-S*P)*te,e[12]=(d*V-u*F-m*R)*te,e[13]=(t*F-r*V+o*R)*te,e[14]=(N*O-T*U-x*P)*te,e[15]=(_*U-y*O+g*P)*te,this}scale(e){const t=this.elements,r=e.x,o=e.y,c=e.z;return t[0]*=r,t[4]*=o,t[8]*=c,t[1]*=r,t[5]*=o,t[9]*=c,t[2]*=r,t[6]*=o,t[10]*=c,t[3]*=r,t[7]*=o,t[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),c=1-r,u=e.x,d=e.y,m=e.z,p=c*u,_=c*d;return this.set(p*u+r,p*d-o*m,p*m+o*d,0,p*d+o*m,_*d+r,_*m-o*u,0,p*m-o*d,_*m+o*u,c*m*m+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,c,u){return this.set(1,r,c,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,c=t._x,u=t._y,d=t._z,m=t._w,p=c+c,_=u+u,y=d+d,g=c*p,S=c*_,T=c*y,N=u*_,x=u*y,v=d*y,P=m*p,O=m*_,C=m*y,U=r.x,L=r.y,E=r.z;return o[0]=(1-(N+v))*U,o[1]=(S+C)*U,o[2]=(T-O)*U,o[3]=0,o[4]=(S-C)*L,o[5]=(1-(g+v))*L,o[6]=(x+P)*L,o[7]=0,o[8]=(T+O)*E,o[9]=(x-P)*E,o[10]=(1-(g+N))*E,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const c=this.determinantAffine();if(c===0)return r.set(1,1,1),t.identity(),this;let u=Us.set(o[0],o[1],o[2]).length();const d=Us.set(o[4],o[5],o[6]).length(),m=Us.set(o[8],o[9],o[10]).length();c<0&&(u=-u),vi.copy(this);const p=1/u,_=1/d,y=1/m;return vi.elements[0]*=p,vi.elements[1]*=p,vi.elements[2]*=p,vi.elements[4]*=_,vi.elements[5]*=_,vi.elements[6]*=_,vi.elements[8]*=y,vi.elements[9]*=y,vi.elements[10]*=y,t.setFromRotationMatrix(vi),r.x=u,r.y=d,r.z=m,this}makePerspective(e,t,r,o,c,u,d=Ti,m=!1){const p=this.elements,_=2*c/(t-e),y=2*c/(r-o),g=(t+e)/(t-e),S=(r+o)/(r-o);let T,N;if(m)T=c/(u-c),N=u*c/(u-c);else if(d===Ti)T=-(u+c)/(u-c),N=-2*u*c/(u-c);else if(d===Za)T=-u/(u-c),N=-u*c/(u-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=y,p[9]=S,p[13]=0,p[2]=0,p[6]=0,p[10]=T,p[14]=N,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,t,r,o,c,u,d=Ti,m=!1){const p=this.elements,_=2/(t-e),y=2/(r-o),g=-(t+e)/(t-e),S=-(r+o)/(r-o);let T,N;if(m)T=1/(u-c),N=u/(u-c);else if(d===Ti)T=-2/(u-c),N=-(u+c)/(u-c);else if(d===Za)T=-1/(u-c),N=-c/(u-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=0,p[12]=g,p[1]=0,p[5]=y,p[9]=0,p[13]=S,p[2]=0,p[6]=0,p[10]=T,p[14]=N,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}};Ql.prototype.isMatrix4=!0;let Wt=Ql;const Us=new ae,vi=new Wt,rx=new ae(0,0,0),sx=new ae(1,1,1),wr=new ae,hl=new ae,ei=new ae,pm=new Wt,mm=new Ir;class Ur{constructor(e=0,t=0,r=0,o=Ur.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,c=o[0],u=o[4],d=o[8],m=o[1],p=o[5],_=o[9],y=o[2],g=o[6],S=o[10];switch(t){case"XYZ":this._y=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,S),this._z=Math.atan2(-u,c)):(this._x=Math.atan2(g,p),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-y,c),this._z=0);break;case"ZXY":this._x=Math.asin(gt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-y,S),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-gt(y,-1,1)),Math.abs(y)<.9999999?(this._x=Math.atan2(g,S),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(gt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-_,p),this._y=Math.atan2(-y,c)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(g,p),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-_,S),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return pm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mm.setFromEuler(this),this.setFromQuaternion(mm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ur.DEFAULT_ORDER="XYZ";class xd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ax=0;const gm=new ae,Fs=new Ir,Qi=new Wt,dl=new ae,Oa=new ae,ox=new ae,lx=new Ir,_m=new ae(1,0,0),vm=new ae(0,1,0),xm=new ae(0,0,1),ym={type:"added"},cx={type:"removed"},Os={type:"childadded",child:null},qu={type:"childremoved",child:null};class Mn extends Fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=Ja(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mn.DEFAULT_UP.clone();const e=new ae,t=new Ur,r=new Ir,o=new ae(1,1,1);function c(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(c),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Wt},normalMatrix:{value:new lt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=Mn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(_m,e)}rotateY(e){return this.rotateOnAxis(vm,e)}rotateZ(e){return this.rotateOnAxis(xm,e)}translateOnAxis(e,t){return gm.copy(e).applyQuaternion(this.quaternion),this.position.add(gm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_m,e)}translateY(e){return this.translateOnAxis(vm,e)}translateZ(e){return this.translateOnAxis(xm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?dl.copy(e):dl.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),Oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Oa,dl,this.up):Qi.lookAt(dl,Oa,this.up),this.quaternion.setFromRotationMatrix(Qi),o&&(Qi.extractRotation(o.matrixWorld),Fs.setFromRotationMatrix(Qi),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(bt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ym),Os.child=e,this.dispatchEvent(Os),Os.child=null):bt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cx),qu.child=e,this.dispatchEvent(qu),qu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ym),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let c=0,u=o.length;c<u;c++)o[c].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,e,ox),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,lx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,r=e.y,o=e.z,c=this.matrix.elements;c[12]+=t-c[0]*t-c[4]*r-c[8]*o,c[13]+=r-c[1]*t-c[5]*r-c[9]*o,c[14]+=o-c[2]*t-c[6]*r-c[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){const c=this.children;for(let u=0,d=c.length;u<d;u++)c[u].updateWorldMatrix(!1,!0,r)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(d=>({...d})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function c(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let p=0,_=m.length;p<_;p++){const y=m[p];c(e.shapes,y)}else c(e.shapes,m)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,p=this.material.length;m<p;m++)d.push(c(e.materials,this.material[m]));o.material=d}else o.material=c(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];o.animations.push(c(e.animations,m))}}if(t){const d=u(e.geometries),m=u(e.materials),p=u(e.textures),_=u(e.images),y=u(e.shapes),g=u(e.skeletons),S=u(e.animations),T=u(e.nodes);d.length>0&&(r.geometries=d),m.length>0&&(r.materials=m),p.length>0&&(r.textures=p),_.length>0&&(r.images=_),y.length>0&&(r.shapes=y),g.length>0&&(r.skeletons=g),S.length>0&&(r.animations=S),T.length>0&&(r.nodes=T)}return r.object=o,r;function u(d){const m=[];for(const p in d){const _=d[p];delete _.metadata,m.push(_)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Mn.DEFAULT_UP=new ae(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Va extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ux={type:"move"};class Yu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Va,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Va,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ae,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ae),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Va,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ae,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ae,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,c=null,u=null;const d=this._targetRay,m=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){u=!0;for(const N of e.hand.values()){const x=t.getJointPose(N,r),v=this._getHandJoint(p,N);x!==null&&(v.matrix.fromArray(x.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=x.radius),v.visible=x!==null}const _=p.joints["index-finger-tip"],y=p.joints["thumb-tip"],g=_.position.distanceTo(y.position),S=.02,T=.005;p.inputState.pinching&&g>S+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&g<=S-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(c=t.getPose(e.gripSpace,r),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:e,target:this})));d!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&c!==null&&(o=c),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(ux)))}return d!==null&&(d.visible=o!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Va;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const Og={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ar={h:0,s:0,l:0},fl={h:0,s:0,l:0};function Ku(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class yt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,o=xt.workingColorSpace){return this.r=e,this.g=t,this.b=r,xt.colorSpaceToWorking(this,o),this}setHSL(e,t,r,o=xt.workingColorSpace){if(e=Yv(e,1),t=gt(t,0,1),r=gt(r,0,1),t===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+t):r+t-r*t,u=2*r-c;this.r=Ku(u,c,e+1/3),this.g=Ku(u,c,e),this.b=Ku(u,c,e-1/3)}return xt.colorSpaceToWorking(this,o),this}setStyle(e,t=ni){function r(c){c!==void 0&&parseFloat(c)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const u=o[1],d=o[2];switch(u){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,t);if(c=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(100,parseFloat(c[1]))/100,Math.min(100,parseFloat(c[2]))/100,Math.min(100,parseFloat(c[3]))/100,t);break;case"hsl":case"hsla":if(c=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=o[1],u=c.length;if(u===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(c,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ni){const r=Og[e.toLowerCase()];return r!==void 0?this.setHex(r,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=Zs(e.r),this.g=Zs(e.g),this.b=Zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ni){return xt.workingToColorSpace(Nn.copy(this),e),Math.round(gt(Nn.r*255,0,255))*65536+Math.round(gt(Nn.g*255,0,255))*256+Math.round(gt(Nn.b*255,0,255))}getHexString(e=ni){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(Nn.copy(this),t);const r=Nn.r,o=Nn.g,c=Nn.b,u=Math.max(r,o,c),d=Math.min(r,o,c);let m,p;const _=(d+u)/2;if(d===u)m=0,p=0;else{const y=u-d;switch(p=_<=.5?y/(u+d):y/(2-u-d),u){case r:m=(o-c)/y+(o<c?6:0);break;case o:m=(c-r)/y+2;break;case c:m=(r-o)/y+4;break}m/=6}return e.h=m,e.s=p,e.l=_,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=ni){xt.workingToColorSpace(Nn.copy(this),e);const t=Nn.r,r=Nn.g,o=Nn.b;return e!==ni?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Ar),this.setHSL(Ar.h+e,Ar.s+t,Ar.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Ar),e.getHSL(fl);const r=Hu(Ar.h,fl.h,t),o=Hu(Ar.s,fl.s,t),c=Hu(Ar.l,fl.l,t);return this.setHSL(r,o,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,c=e.elements;return this.r=c[0]*t+c[3]*r+c[6]*o,this.g=c[1]*t+c[4]*r+c[7]*o,this.b=c[2]*t+c[5]*r+c[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nn=new yt;yt.NAMES=Og;class hx extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ur,this.environmentIntensity=1,this.environmentRotation=new Ur,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const xi=new ae,Ji=new ae,$u=new ae,ji=new ae,ks=new ae,Bs=new ae,Sm=new ae,Zu=new ae,Qu=new ae,Ju=new ae,ju=new Kt,eh=new Kt,th=new Kt;class Ei{constructor(e=new ae,t=new ae,r=new ae){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),xi.subVectors(e,t),o.cross(xi);const c=o.lengthSq();return c>0?o.multiplyScalar(1/Math.sqrt(c)):o.set(0,0,0)}static getBarycoord(e,t,r,o,c){xi.subVectors(o,t),Ji.subVectors(r,t),$u.subVectors(e,t);const u=xi.dot(xi),d=xi.dot(Ji),m=xi.dot($u),p=Ji.dot(Ji),_=Ji.dot($u),y=u*p-d*d;if(y===0)return c.set(0,0,0),null;const g=1/y,S=(p*m-d*_)*g,T=(u*_-d*m)*g;return c.set(1-S-T,T,S)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,r,o,c,u,d,m){return this.getBarycoord(e,t,r,o,ji)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,ji.x),m.addScaledVector(u,ji.y),m.addScaledVector(d,ji.z),m)}static getInterpolatedAttribute(e,t,r,o,c,u){return ju.setScalar(0),eh.setScalar(0),th.setScalar(0),ju.fromBufferAttribute(e,t),eh.fromBufferAttribute(e,r),th.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(ju,c.x),u.addScaledVector(eh,c.y),u.addScaledVector(th,c.z),u}static isFrontFacing(e,t,r,o){return xi.subVectors(r,t),Ji.subVectors(e,t),xi.cross(Ji).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),xi.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ei.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ei.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,c){return Ei.getInterpolation(e,this.a,this.b,this.c,t,r,o,c)}containsPoint(e){return Ei.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ei.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,c=this.c;let u,d;ks.subVectors(o,r),Bs.subVectors(c,r),Zu.subVectors(e,r);const m=ks.dot(Zu),p=Bs.dot(Zu);if(m<=0&&p<=0)return t.copy(r);Qu.subVectors(e,o);const _=ks.dot(Qu),y=Bs.dot(Qu);if(_>=0&&y<=_)return t.copy(o);const g=m*y-_*p;if(g<=0&&m>=0&&_<=0&&m-_>0)return u=m/(m-_),t.copy(r).addScaledVector(ks,u);Ju.subVectors(e,c);const S=ks.dot(Ju),T=Bs.dot(Ju);if(T>=0&&S<=T)return t.copy(c);const N=S*p-m*T;if(N<=0&&p>=0&&T<=0)return d=p/(p-T),t.copy(r).addScaledVector(Bs,d);const x=_*T-S*y;if(x<=0&&y-_>=0&&S-T>=0)return Sm.subVectors(c,o),d=(y-_)/(y-_+(S-T)),t.copy(o).addScaledVector(Sm,d);const v=1/(x+N+g);return u=N*v,d=g*v,t.copy(r).addScaledVector(ks,u).addScaledVector(Bs,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ja{constructor(e=new ae(1/0,1/0,1/0),t=new ae(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(t===!0&&c!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let u=0,d=c.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,yi):yi.fromBufferAttribute(c,u),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),pl.copy(r.boundingBox)),pl.applyMatrix4(e.matrixWorld),this.union(pl)}const o=e.children;for(let c=0,u=o.length;c<u;c++)this.expandByObject(o[c],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ka),ml.subVectors(this.max,ka),zs.subVectors(e.a,ka),Hs.subVectors(e.b,ka),Gs.subVectors(e.c,ka),br.subVectors(Hs,zs),Cr.subVectors(Gs,Hs),Qr.subVectors(zs,Gs);let t=[0,-br.z,br.y,0,-Cr.z,Cr.y,0,-Qr.z,Qr.y,br.z,0,-br.x,Cr.z,0,-Cr.x,Qr.z,0,-Qr.x,-br.y,br.x,0,-Cr.y,Cr.x,0,-Qr.y,Qr.x,0];return!nh(t,zs,Hs,Gs,ml)||(t=[1,0,0,0,1,0,0,0,1],!nh(t,zs,Hs,Gs,ml))?!1:(gl.crossVectors(br,Cr),t=[gl.x,gl.y,gl.z],nh(t,zs,Hs,Gs,ml))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const er=[new ae,new ae,new ae,new ae,new ae,new ae,new ae,new ae],yi=new ae,pl=new ja,zs=new ae,Hs=new ae,Gs=new ae,br=new ae,Cr=new ae,Qr=new ae,ka=new ae,ml=new ae,gl=new ae,Jr=new ae;function nh(s,e,t,r,o){for(let c=0,u=s.length-3;c<=u;c+=3){Jr.fromArray(s,c);const d=o.x*Math.abs(Jr.x)+o.y*Math.abs(Jr.y)+o.z*Math.abs(Jr.z),m=e.dot(Jr),p=t.dot(Jr),_=r.dot(Jr);if(Math.max(-Math.max(m,p,_),Math.min(m,p,_))>d)return!1}return!0}const rn=new ae,_l=new rt;let dx=0;class ss extends Fr{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Gv,this.updateRanges=[],this.gpuType=ki,this.version=0,this._normalizationScale=e!==void 0?_d(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,c=this.itemSize;o<c;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)_l.fromBufferAttribute(this,t),_l.applyMatrix3(e),this.setXY(t,_l.x,_l.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,c){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o),c=this._normalize(c)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$v(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zv(e,this.array)}}class kg extends ss{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class Bg extends ss{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class hn extends ss{constructor(e,t,r){super(new Float32Array(e),t,r)}}const fx=new ja,Ba=new ae,ih=new ae;class yd{constructor(e=new ae,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):fx.setFromPoints(e).getCenter(r);let o=0;for(let c=0,u=e.length;c<u;c++)o=Math.max(o,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ba.subVectors(e,this.center);const t=Ba.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(Ba,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ih.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ba.copy(e.center).add(ih)),this.expandByPoint(Ba.copy(e.center).sub(ih))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let px=0;const ui=new Wt,rh=new Mn,Vs=new ae,ti=new ja,za=new ja,xn=new ae;class wi extends Fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=Ja(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vv(e)?Bg:kg)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new lt().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,r){return ui.makeTranslation(e,t,r),this.applyMatrix4(ui),this}scale(e,t,r){return ui.makeScale(e,t,r),this.applyMatrix4(ui),this}lookAt(e){return rh.lookAt(e),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,c=e.length;o<c;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new hn(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const c=e[o];t.setXYZ(o,c.x,c.y,c.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ja);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ae(-1/0,-1/0,-1/0),new ae(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const c=t[r];ti.setFromBufferAttribute(c),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yd);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ae,1/0);return}if(e){const r=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let c=0,u=t.length;c<u;c++){const d=t[c];za.setFromBufferAttribute(d),this.morphTargetsRelative?(xn.addVectors(ti.min,za.min),ti.expandByPoint(xn),xn.addVectors(ti.max,za.max),ti.expandByPoint(xn)):(ti.expandByPoint(za.min),ti.expandByPoint(za.max))}ti.getCenter(r);let o=0;for(let c=0,u=e.count;c<u;c++)xn.fromBufferAttribute(e,c),o=Math.max(o,r.distanceToSquared(xn));if(t)for(let c=0,u=t.length;c<u;c++){const d=t[c],m=this.morphTargetsRelative;for(let p=0,_=d.count;p<_;p++)xn.fromBufferAttribute(d,p),m&&(Vs.fromBufferAttribute(e,p),xn.add(Vs)),o=Math.max(o,r.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,c=t.uv;let u=this.getAttribute("tangent");(u===void 0||u.count!==r.count)&&(u=new ss(new Float32Array(4*r.count),4),this.setAttribute("tangent",u));const d=[],m=[],p=new Uint8Array(r.count);for(let V=0;V<r.count;V++)d[V]=new ae,m[V]=new ae;const _=new ae,y=new ae,g=new ae,S=new rt,T=new rt,N=new rt,x=new ae,v=new ae;function P(V,G,F){p[V]=p[G]=p[F]=1,_.fromBufferAttribute(r,V),y.fromBufferAttribute(r,G),g.fromBufferAttribute(r,F),S.fromBufferAttribute(c,V),T.fromBufferAttribute(c,G),N.fromBufferAttribute(c,F),y.sub(_),g.sub(_),T.sub(S),N.sub(S);const W=1/(T.x*N.y-N.x*T.y);isFinite(W)&&(x.copy(y).multiplyScalar(N.y).addScaledVector(g,-T.y).multiplyScalar(W),v.copy(g).multiplyScalar(T.x).addScaledVector(y,-N.x).multiplyScalar(W),d[V].add(x),d[G].add(x),d[F].add(x),m[V].add(v),m[G].add(v),m[F].add(v))}let O=this.groups;O.length===0&&(O=[{start:0,count:e.count}]);for(let V=0,G=O.length;V<G;++V){const F=O[V],W=F.start,j=F.count;for(let H=W,te=W+j;H<te;H+=3)P(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const C=new ae,U=new ae,L=new ae,E=new ae;function R(V){L.fromBufferAttribute(o,V),E.copy(L);const G=d[V];C.copy(G),C.sub(L.multiplyScalar(L.dot(G))).normalize(),U.crossVectors(E,G);const W=U.dot(m[V])<0?-1:1;u.setXYZW(V,C.x,C.y,C.z,W)}for(let V=0,G=r.count;V<G;++V)p[V]&&R(V);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new ss(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let g=0,S=r.count;g<S;g++)r.setXYZ(g,0,0,0);const o=new ae,c=new ae,u=new ae,d=new ae,m=new ae,p=new ae,_=new ae,y=new ae;if(e)for(let g=0,S=e.count;g<S;g+=3){const T=e.getX(g+0),N=e.getX(g+1),x=e.getX(g+2);o.fromBufferAttribute(t,T),c.fromBufferAttribute(t,N),u.fromBufferAttribute(t,x),_.subVectors(u,c),y.subVectors(o,c),_.cross(y),d.fromBufferAttribute(r,T),m.fromBufferAttribute(r,N),p.fromBufferAttribute(r,x),d.add(_),m.add(_),p.add(_),r.setXYZ(T,d.x,d.y,d.z),r.setXYZ(N,m.x,m.y,m.z),r.setXYZ(x,p.x,p.y,p.z)}else for(let g=0,S=t.count;g<S;g+=3)o.fromBufferAttribute(t,g+0),c.fromBufferAttribute(t,g+1),u.fromBufferAttribute(t,g+2),_.subVectors(u,c),y.subVectors(o,c),_.cross(y),r.setXYZ(g+0,_.x,_.y,_.z),r.setXYZ(g+1,_.x,_.y,_.z),r.setXYZ(g+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(d,m){const p=d.array,_=d.itemSize,y=d.normalized,g=new p.constructor(m.length*_);let S=0,T=0;for(let N=0,x=m.length;N<x;N++){d.isInterleavedBufferAttribute?S=m[N]*d.data.stride+d.offset:S=m[N]*_;for(let v=0;v<_;v++)g[T++]=p[S++]}return new ss(g,_,y)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new wi,r=this.index.array,o=this.attributes;for(const d in o){const m=o[d],p=e(m,r);t.setAttribute(d,p)}const c=this.morphAttributes;for(const d in c){const m=[],p=c[d];for(let _=0,y=p.length;_<y;_++){const g=p[_],S=e(g,r);m.push(S)}t.morphAttributes[d]=m}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,m=u.length;d<m;d++){const p=u[d];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const m in r){const p=r[m];e.data.attributes[m]=p.toJSON(e.data)}const o={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],_=[];for(let y=0,g=p.length;y<g;y++){const S=p[y];_.push(S.toJSON(e.data))}_.length>0&&(o[m]=_,c=!0)}c&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const o=e.attributes;for(const p in o){const _=o[p];this.setAttribute(p,_.clone(t))}const c=e.morphAttributes;for(const p in c){const _=[],y=c[p];for(let g=0,S=y.length;g<S;g++)_.push(y[g].clone(t));this.morphAttributes[p]=_}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let p=0,_=u.length;p<_;p++){const y=u[p];this.addGroup(y.start,y.count,y.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sh=new ae,mx=new ae,gx=new lt;class nr{constructor(e=new ae(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=sh.subVectors(r,t).cross(mx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){const o=e.delta(sh),c=this.normal.dot(o);if(c===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/c;return r===!0&&(u<0||u>1)?null:t.copy(e.start).addScaledVector(o,u)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||gx.getNormalMatrix(e),o=this.coplanarPoint(sh).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let _x=0;class eo extends Fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=Ja(),this.name="",this.type="Material",this.blending=qa,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mg,this.blendDst=gg,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=Ya,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zu,this.stencilZFail=zu,this.stencilZPass=zu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector2&&r&&r.isVector2||o&&o.isEuler&&r&&r.isEuler||o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(c=>c.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(c){const u=[];for(const d in c){const m=c[d];delete m.metadata,u.push(m)}return u}if(t){const c=o(e.textures),u=o(e.images);c.length>0&&(r.textures=c),u.length>0&&(r.images=u)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new yt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new nr().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new rt().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let c=0;c!==o;++c)r[c]=t[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const tr=new ae,ah=new ae,vl=new ae,xl=new ae;class Sd{constructor(e=new ae,t=new ae(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=tr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tr.copy(this.origin).addScaledVector(this.direction,t),tr.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){ah.copy(e).add(t).multiplyScalar(.5),vl.copy(t).sub(e).normalize(),xl.copy(this.origin).sub(ah);const c=e.distanceTo(t)*.5,u=-this.direction.dot(vl),d=xl.dot(this.direction),m=-xl.dot(vl),p=xl.lengthSq(),_=Math.abs(1-u*u);let y,g,S,T;if(_>0)if(y=u*m-d,g=u*d-m,T=c*_,y>=0)if(g>=-T)if(g<=T){const N=1/_;y*=N,g*=N,S=y*(y+u*g+2*d)+g*(u*y+g+2*m)+p}else g=c,y=Math.max(0,-(u*g+d)),S=-y*y+g*(g+2*m)+p;else g=-c,y=Math.max(0,-(u*g+d)),S=-y*y+g*(g+2*m)+p;else g<=-T?(y=Math.max(0,-(-u*c+d)),g=y>0?-c:Math.min(Math.max(-c,-m),c),S=-y*y+g*(g+2*m)+p):g<=T?(y=0,g=Math.min(Math.max(-c,-m),c),S=g*(g+2*m)+p):(y=Math.max(0,-(u*c+d)),g=y>0?c:Math.min(Math.max(-c,-m),c),S=-y*y+g*(g+2*m)+p);else g=u>0?-c:c,y=Math.max(0,-(u*g+d)),S=-y*y+g*(g+2*m)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,y),o&&o.copy(ah).addScaledVector(vl,g),S}intersectSphere(e,t){if(e.radius<0)return null;tr.subVectors(e.center,this.origin);const r=tr.dot(this.direction),o=tr.dot(tr)-r*r,c=e.radius*e.radius;if(o>c)return null;const u=Math.sqrt(c-o),d=r-u,m=r+u;return m<0?null:d<0?this.at(m,t):this.at(d,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,c,u,d,m;const p=1/this.direction.x,_=1/this.direction.y,y=1/this.direction.z,g=this.origin;return p>=0?(r=(e.min.x-g.x)*p,o=(e.max.x-g.x)*p):(r=(e.max.x-g.x)*p,o=(e.min.x-g.x)*p),_>=0?(c=(e.min.y-g.y)*_,u=(e.max.y-g.y)*_):(c=(e.max.y-g.y)*_,u=(e.min.y-g.y)*_),r>u||c>o||((c>r||isNaN(r))&&(r=c),(u<o||isNaN(o))&&(o=u),y>=0?(d=(e.min.z-g.z)*y,m=(e.max.z-g.z)*y):(d=(e.max.z-g.z)*y,m=(e.min.z-g.z)*y),r>m||d>o)||((d>r||r!==r)&&(r=d),(m<o||o!==o)&&(o=m),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,tr)!==null}intersectTriangle(e,t,r,o,c){const u=this.origin,d=this.direction,m=d.x,p=d.y,_=d.z,y=e.x-u.x,g=e.y-u.y,S=e.z-u.z,T=t.x-u.x,N=t.y-u.y,x=t.z-u.z,v=r.x-u.x,P=r.y-u.y,O=r.z-u.z,C=Math.abs(m),U=Math.abs(p),L=Math.abs(_);let E,R,V,G,F,W,j,H,te,z,Y,Q;if(C>=U&&C>=L?(V=m,W=y,te=T,Q=v,m>=0?(E=p,R=_,G=g,F=S,j=N,H=x,z=P,Y=O):(E=_,R=p,G=S,F=g,j=x,H=N,z=O,Y=P)):U>=L?(V=p,W=g,te=N,Q=P,p>=0?(E=_,R=m,G=S,F=y,j=x,H=T,z=O,Y=v):(E=m,R=_,G=y,F=S,j=T,H=x,z=v,Y=O)):(V=_,W=S,te=x,Q=O,_>=0?(E=m,R=p,G=y,F=g,j=T,H=N,z=v,Y=P):(E=p,R=m,G=g,F=y,j=N,H=T,z=P,Y=v)),V===0)return null;const K=E/V,J=R/V,I=1/V,se=G-K*W,Ne=F-J*W,oe=j-K*te,ge=H-J*te,Ee=z-K*Q,Ue=Y-J*Q,_e=Ee*ge-Ue*oe,ze=se*Ue-Ne*Ee,St=oe*Ne-ge*se;if(o){if(_e<0||ze<0||St<0)return null}else if((_e<0||ze<0||St<0)&&(_e>0||ze>0||St>0))return null;const je=_e+ze+St;if(je===0)return null;const Mt=I*(_e*W+ze*te+St*Q);return(je>0?Mt<0:Mt>0)?null:this.at(Mt/je,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class zg extends eo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ur,this.combine=_g,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Em=new Wt,jr=new Sd,yl=new yd,Mm=new ae,Sl=new ae,El=new ae,Ml=new ae,oh=new ae,Tl=new ae,Tm=new ae,wl=new ae;class ar extends Mn{constructor(e=new wi,t=new zg){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const d=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,c=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(c&&d){Tl.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const _=d[m],y=c[m];_!==0&&(oh.fromBufferAttribute(y,e),u?Tl.addScaledVector(oh,_):Tl.addScaledVector(oh.sub(t),_))}t.add(Tl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.material,c=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),yl.copy(r.boundingSphere),yl.applyMatrix4(c),jr.copy(e.ray).recast(e.near),!(yl.containsPoint(jr.origin)===!1&&(jr.intersectSphere(yl,Mm)===null||jr.origin.distanceToSquared(Mm)>(e.far-e.near)**2))&&(Em.copy(c).invert(),jr.copy(e.ray).applyMatrix4(Em),!(r.boundingBox!==null&&jr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,jr)))}_computeIntersections(e,t,r){let o;const c=this.geometry,u=this.material,d=c.index,m=c.attributes.position,p=c.attributes.uv,_=c.attributes.uv1,y=c.attributes.normal,g=c.groups,S=c.drawRange;if(d!==null)if(Array.isArray(u))for(let T=0,N=g.length;T<N;T++){const x=g[T],v=u[x.materialIndex],P=Math.max(x.start,S.start),O=Math.min(d.count,Math.min(x.start+x.count,S.start+S.count));for(let C=P,U=O;C<U;C+=3){const L=d.getX(C),E=d.getX(C+1),R=d.getX(C+2);o=Al(this,v,e,r,p,_,y,L,E,R),o&&(o.faceIndex=Math.floor(C/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const T=Math.max(0,S.start),N=Math.min(d.count,S.start+S.count);for(let x=T,v=N;x<v;x+=3){const P=d.getX(x),O=d.getX(x+1),C=d.getX(x+2);o=Al(this,u,e,r,p,_,y,P,O,C),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}else if(m!==void 0)if(Array.isArray(u))for(let T=0,N=g.length;T<N;T++){const x=g[T],v=u[x.materialIndex],P=Math.max(x.start,S.start),O=Math.min(m.count,Math.min(x.start+x.count,S.start+S.count));for(let C=P,U=O;C<U;C+=3){const L=C,E=C+1,R=C+2;o=Al(this,v,e,r,p,_,y,L,E,R),o&&(o.faceIndex=Math.floor(C/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const T=Math.max(0,S.start),N=Math.min(m.count,S.start+S.count);for(let x=T,v=N;x<v;x+=3){const P=x,O=x+1,C=x+2;o=Al(this,u,e,r,p,_,y,P,O,C),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}}}function vx(s,e,t,r,o,c,u,d){let m;if(e.side===Kn?m=r.intersectTriangle(u,c,o,!0,d):m=r.intersectTriangle(o,c,u,e.side===as,d),m===null)return null;wl.copy(d),wl.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(wl);return p<t.near||p>t.far?null:{distance:p,point:wl.clone(),object:s}}function Al(s,e,t,r,o,c,u,d,m,p){s.getVertexPosition(d,Sl),s.getVertexPosition(m,El),s.getVertexPosition(p,Ml);const _=vx(s,e,t,r,Sl,El,Ml,Tm);if(_){const y=new ae;Ei.getBarycoord(Tm,Sl,El,Ml,y),o&&(_.uv=Ei.getInterpolatedAttribute(o,d,m,p,y,new rt)),c&&(_.uv1=Ei.getInterpolatedAttribute(c,d,m,p,y,new rt)),u&&(_.normal=Ei.getInterpolatedAttribute(u,d,m,p,y,new ae),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const g={a:d,b:m,c:p,normal:new ae,materialIndex:0};Ei.getNormal(Sl,El,Ml,g.normal),_.face=g,_.barycoord=y}return _}class xx extends On{constructor(e=null,t=1,r=1,o,c,u,d,m,p=En,_=En,y,g){super(null,u,d,m,p,_,o,c,y,g),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const es=new yd,yx=new rt(.5,.5),bl=new ae;class Qa{constructor(e=new nr,t=new nr,r=new nr,o=new nr,c=new nr,u=new nr){this.planes=[e,t,r,o,c,u]}set(e,t,r,o,c,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(o),d[4].copy(c),d[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Ti,r=!1){const o=this.planes,c=e.elements,u=c[0],d=c[1],m=c[2],p=c[3],_=c[4],y=c[5],g=c[6],S=c[7],T=c[8],N=c[9],x=c[10],v=c[11],P=c[12],O=c[13],C=c[14],U=c[15];if(o[0].setComponents(p-u,S-_,v-T,U-P).normalize(),o[1].setComponents(p+u,S+_,v+T,U+P).normalize(),o[2].setComponents(p+d,S+y,v+N,U+O).normalize(),o[3].setComponents(p-d,S-y,v-N,U-O).normalize(),r)o[4].setComponents(m,g,x,C).normalize(),o[5].setComponents(p-m,S-g,v-x,U-C).normalize();else if(o[4].setComponents(p-m,S-g,v-x,U-C).normalize(),t===Ti)o[5].setComponents(p+m,S+g,v+x,U+C).normalize();else if(t===Za)o[5].setComponents(m,g,x,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);const t=yx.distanceTo(e.center);return es.radius=.7071067811865476+t,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let c=0;c<6;c++)if(t[c].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(bl.x=o.normal.x>0?e.max.x:e.min.x,bl.y=o.normal.y>0?e.max.y:e.min.y,bl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(bl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const wm=new Wt;class Ed{constructor(){this.coordinateSystem=Ti,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,r=this._frustums;for(let o=0;o<t.length;o++){const c=t[o];wm.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),r[o]===void 0&&(r[o]=new Qa),r[o].setFromProjectionMatrix(wm,c.coordinateSystem,c.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,r=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new Qa),t[o].copy(r[o]);return this._count=e._count,this}clone(){return new Ed().copy(this)}}class Hg extends On{constructor(e=[],t=Qs,r,o,c,u,d,m,p,_){super(e,t,r,o,c,u,d,m,p,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class js extends On{constructor(e,t,r=Hi,o,c,u,d=En,m=En,p,_=Lr,y=1){if(_!==Lr&&_!==Dr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:e,height:t,depth:y};super(g,o,c,u,d,m,_,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Gg extends js{constructor(e,t=Hi,r=Qs,o,c,u=En,d=En,m,p=Lr){const _={width:e,height:e,depth:1},y=[_,_,_,_,_,_];super(e,e,t,r,o,c,u,d,m,p),this.image=y,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Vg extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class to extends wi{constructor(e=1,t=1,r=1,o=1,c=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:c,depthSegments:u};const d=this;o=Math.floor(o),c=Math.floor(c),u=Math.floor(u);const m=[],p=[],_=[],y=[];let g=0,S=0;T("z","y","x",-1,-1,r,t,e,u,c,0),T("z","y","x",1,-1,r,t,-e,u,c,1),T("x","z","y",1,1,e,r,t,o,u,2),T("x","z","y",1,-1,e,r,-t,o,u,3),T("x","y","z",1,-1,e,t,r,o,c,4),T("x","y","z",-1,-1,e,t,-r,o,c,5),this.setIndex(m),this.setAttribute("position",new hn(p,3)),this.setAttribute("normal",new hn(_,3)),this.setAttribute("uv",new hn(y,2));function T(N,x,v,P,O,C,U,L,E,R,V){const G=C/E,F=U/R,W=C/2,j=U/2,H=L/2,te=E+1,z=R+1;let Y=0,Q=0;const K=new ae;for(let J=0;J<z;J++){const I=J*F-j;for(let se=0;se<te;se++){const Ne=se*G-W;K[N]=Ne*P,K[x]=I*O,K[v]=H,p.push(K.x,K.y,K.z),K[N]=0,K[x]=0,K[v]=L>0?1:-1,_.push(K.x,K.y,K.z),y.push(se/E),y.push(1-J/R),Y+=1}}for(let J=0;J<R;J++)for(let I=0;I<E;I++){const se=g+I+te*J,Ne=g+I+te*(J+1),oe=g+(I+1)+te*(J+1),ge=g+(I+1)+te*J;m.push(se,Ne,ge),m.push(Ne,oe,ge),Q+=6}d.addGroup(S,Q,V),S+=Q,g+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new to(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Md extends wi{constructor(e=1,t=32,r=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:r,thetaLength:o},t=Math.max(3,t);const c=[],u=[],d=[],m=[],p=new ae,_=new rt;u.push(0,0,0),d.push(0,0,1),m.push(.5,.5);for(let y=0,g=3;y<=t;y++,g+=3){const S=r+y/t*o;p.x=e*Math.cos(S),p.y=e*Math.sin(S),u.push(p.x,p.y,p.z),d.push(0,0,1),_.x=(u[g]/e+1)/2,_.y=(u[g+1]/e+1)/2,m.push(_.x,_.y)}for(let y=1;y<=t;y++)c.push(y,y+1,0);this.setIndex(c),this.setAttribute("position",new hn(u,3)),this.setAttribute("normal",new hn(d,3)),this.setAttribute("uv",new hn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Md(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Td extends wi{constructor(e=1,t=1,r=1,o=32,c=1,u=!1,d=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:c,openEnded:u,thetaStart:d,thetaLength:m};const p=this;o=Math.floor(o),c=Math.floor(c);const _=[],y=[],g=[],S=[];let T=0;const N=[],x=r/2;let v=0;P(),u===!1&&(e>0&&O(!0),t>0&&O(!1)),this.setIndex(_),this.setAttribute("position",new hn(y,3)),this.setAttribute("normal",new hn(g,3)),this.setAttribute("uv",new hn(S,2));function P(){const C=new ae,U=new ae;let L=0;const E=(t-e)/r;for(let R=0;R<=c;R++){const V=[],G=R/c,F=G*(t-e)+e;for(let W=0;W<=o;W++){const j=W/o,H=j*m+d,te=Math.sin(H),z=Math.cos(H);U.x=F*te,U.y=-G*r+x,U.z=F*z,y.push(U.x,U.y,U.z),C.set(te,E,z).normalize(),g.push(C.x,C.y,C.z),S.push(j,1-G),V.push(T++)}N.push(V)}for(let R=0;R<o;R++)for(let V=0;V<c;V++){const G=N[V][R],F=N[V+1][R],W=N[V+1][R+1],j=N[V][R+1];(e>0||V!==0)&&(_.push(G,F,j),L+=3),(t>0||V!==c-1)&&(_.push(F,W,j),L+=3)}p.addGroup(v,L,0),v+=L}function O(C){const U=T,L=new rt,E=new ae;let R=0;const V=C===!0?e:t,G=C===!0?1:-1;for(let W=1;W<=o;W++)y.push(0,x*G,0),g.push(0,G,0),S.push(.5,.5),T++;const F=T;for(let W=0;W<=o;W++){const H=W/o*m+d,te=Math.cos(H),z=Math.sin(H);E.x=V*z,E.y=x*G,E.z=V*te,y.push(E.x,E.y,E.z),g.push(0,G,0),L.x=te*.5+.5,L.y=z*.5*G+.5,S.push(L.x,L.y),T++}for(let W=0;W<o;W++){const j=U+W,H=F+W;C===!0?_.push(H,H+1,j):_.push(H+1,H,j),R+=3}p.addGroup(v,R,C===!0?1:2),v+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Td(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Jl extends wi{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const c=e/2,u=t/2,d=Math.floor(r),m=Math.floor(o),p=d+1,_=m+1,y=e/d,g=t/m,S=[],T=[],N=[],x=[];for(let v=0;v<_;v++){const P=v*g-u;for(let O=0;O<p;O++){const C=O*y-c;T.push(C,-P,0),N.push(0,0,1),x.push(O/d),x.push(1-v/m)}}for(let v=0;v<m;v++)for(let P=0;P<d;P++){const O=P+p*v,C=P+p*(v+1),U=P+1+p*(v+1),L=P+1+p*v;S.push(O,C,L),S.push(C,U,L)}this.setIndex(S),this.setAttribute("position",new hn(T,3)),this.setAttribute("normal",new hn(N,3)),this.setAttribute("uv",new hn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jl(e.width,e.height,e.widthSegments,e.heightSegments)}}class wd extends wi{constructor(e=1,t=32,r=16,o=0,c=Math.PI*2,u=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:c,thetaStart:u,thetaLength:d},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const m=Math.min(u+d,Math.PI);let p=0;const _=[],y=new ae,g=new ae,S=[],T=[],N=[],x=[];for(let v=0;v<=r;v++){const P=[],O=v/r,C=u+O*d,U=e*Math.cos(C),L=Math.sqrt(e*e-U*U);let E=0;v===0&&u===0?E=.5/t:v===r&&m===Math.PI&&(E=-.5/t);for(let R=0;R<=t;R++){const V=R/t,G=o+V*c;y.x=-L*Math.cos(G),y.y=U,y.z=L*Math.sin(G),T.push(y.x,y.y,y.z),g.copy(y).normalize(),N.push(g.x,g.y,g.z),x.push(V+E,1-O),P.push(p++)}_.push(P)}for(let v=0;v<r;v++)for(let P=0;P<t;P++){const O=_[v][P+1],C=_[v][P],U=_[v+1][P],L=_[v+1][P+1];(v!==0||u>0)&&S.push(O,C,L),(v!==r-1||m<Math.PI)&&S.push(C,U,L)}this.setIndex(S),this.setAttribute("position",new hn(T,3)),this.setAttribute("normal",new hn(N,3)),this.setAttribute("uv",new hn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wd(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function ea(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];if(Am(o))o.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone();else if(Array.isArray(o))if(Am(o[0])){const c=[];for(let u=0,d=o.length;u<d;u++)c[u]=o[u].clone();e[t][r]=c}else e[t][r]=o.slice();else e[t][r]=o}}return e}function Fn(s){const e={};for(let t=0;t<s.length;t++){const r=ea(s[t]);for(const o in r)e[o]=r[o]}return e}function Am(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Sx(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Wg(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}const Ex={clone:ea,merge:Fn};var Mx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ls extends eo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mx,this.fragmentShader=Tx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ea(e.uniforms),this.uniformsGroups=Sx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const r in e.uniforms){const o=e.uniforms[r];switch(this.uniforms[r]={},o.type){case"t":this.uniforms[r].value=t[o.value]||null;break;case"c":this.uniforms[r].value=new yt().setHex(o.value);break;case"v2":this.uniforms[r].value=new rt().fromArray(o.value);break;case"v3":this.uniforms[r].value=new ae().fromArray(o.value);break;case"v4":this.uniforms[r].value=new Kt().fromArray(o.value);break;case"m3":this.uniforms[r].value=new lt().fromArray(o.value);break;case"m4":this.uniforms[r].value=new Wt().fromArray(o.value);break;default:this.uniforms[r].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class wx extends ls{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ii extends eo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nd,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ur,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ax extends eo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Iv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bx extends eo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Xg extends Mn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Cx extends Xg{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const lh=new Wt,bm=new ae,Cm=new ae;class Rx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qa,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;bm.setFromMatrixPosition(e.matrixWorld),t.position.copy(bm),Cm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,o){lh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(lh,e.coordinateSystem,e.reversedDepth);const c=this._frameExtents,u=o?o.z/c.x:1,d=o?o.w/c.y:1,m=o?o.x/c.x:0,p=o?o.y/c.y:0;e.coordinateSystem===Za||e.reversedDepth?t.set(.5*u,0,0,.5*u+m,0,.5*d,0,.5*d+p,0,0,1,0,0,0,0,1):t.set(.5*u,0,0,.5*u+m,0,.5*d,0,.5*d+p,0,0,.5,.5,0,0,0,1),t.multiply(lh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Cl=new ae,Rl=new Ir,Ui=new ae;class qg extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cl,Rl,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Rl,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){super.updateWorldMatrix(e,t,r),this.matrixWorld.decompose(Cl,Rl,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Rl,Ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Rr=new ae,Rm=new rt,Pm=new rt;class Si extends qg{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=id*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Gl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return id*2*Math.atan(Math.tan(Gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z),Rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z)}getViewSize(e,t){return this.getViewBounds(e,Rm,Pm),t.subVectors(Pm,Rm)}setViewOffset(e,t,r,o,c,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Gl*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,c=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const m=u.fullWidth,p=u.fullHeight;c+=u.offsetX*o/m,t-=u.offsetY*r/p,o*=u.width/m,r*=u.height/p}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+o,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Yg extends qg{constructor(e=-1,t=1,r=1,o=-1,c=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=c,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,c,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let c=r-e,u=r+e,d=o+t,m=o-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,u=c+p*this.view.width,d-=_*this.view.offsetY,m=d-_*this.view.height}this.projectionMatrix.makeOrthographic(c,u,d,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Px extends Rx{constructor(){super(new Yg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ch extends Xg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new Px}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ws=-90,Xs=1;class rd extends Mn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Si(Ws,Xs,e,t);o.layers=this.layers,this.add(o);const c=new Si(Ws,Xs,e,t);c.layers=this.layers,this.add(c);const u=new Si(Ws,Xs,e,t);u.layers=this.layers,this.add(u);const d=new Si(Ws,Xs,e,t);d.layers=this.layers,this.add(d);const m=new Si(Ws,Xs,e,t);m.layers=this.layers,this.add(m);const p=new Si(Ws,Xs,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,c,u,d,m]=t;for(const p of t)this.remove(p);if(e===Ti)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Za)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,u,d,m,p,_]=this.children,y=e.getRenderTarget(),g=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const N=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(r,0,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(r,1,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(r,2,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(r,3,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),e.setRenderTarget(r,4,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),r.texture.mipmapsAutoUpdate=N,e.setRenderTarget(r,5,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,_),e.setRenderTarget(y,g,S),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class Nx extends Si{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Nm=new Wt;class Dx{constructor(e,t,r=0,o=1/0){this.ray=new Sd(e,t),this.near=r,this.far=o,this.camera=null,this.layers=new xd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):bt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Nm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nm),this}intersectObject(e,t=!0,r=[]){return sd(e,this,r,t),r.sort(Dm),r}intersectObjects(e,t=!0,r=[]){for(let o=0,c=e.length;o<c;o++)sd(e[o],this,r,t);return r.sort(Dm),r}}function Dm(s,e){return s.distance-e.distance}function sd(s,e,t,r){let o=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(o=!1),o===!0&&r===!0){const c=s.children;for(let u=0,d=c.length;u<d;u++)sd(c[u],e,t,!0)}}class Lm{constructor(e=1,t=0,r=0){this.radius=e,this.phi=t,this.theta=r}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=gt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(gt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Lx extends Fr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Im(s,e,t,r){const o=Ix(r);switch(t){case Rg:return s*e;case Ng:return s*e/o.components*o.byteLength;case pd:return s*e/o.components*o.byteLength;case os:return s*e*2/o.components*o.byteLength;case md:return s*e*2/o.components*o.byteLength;case Pg:return s*e*3/o.components*o.byteLength;case Bi:return s*e*4/o.components*o.byteLength;case gd:return s*e*4/o.components*o.byteLength;case Ol:case kl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Bl:case zl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case bh:case Rh:return Math.max(s,16)*Math.max(e,8)/4;case Ah:case Ch:return Math.max(s,8)*Math.max(e,8)/2;case Ph:case Nh:case Lh:case Ih:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Dh:case Xl:case Uh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Oh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case kh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Bh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case zh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Hh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Gh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Vh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Wh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case qh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Yh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Kh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case $h:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Zh:case Qh:case Jh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case jh:case ed:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ql:case td:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ix(s){switch(s){case ii:case wg:return{byteLength:1,components:1};case $a:case Ag:case Gi:return{byteLength:2,components:1};case dd:case fd:return{byteLength:2,components:4};case Hi:case hd:case ki:return{byteLength:4,components:1};case bg:case Cg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cd}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cd);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Kg(){let s=null,e=!1,t=null,r=null;function o(c,u){r=s.requestAnimationFrame(o),t(c,u)}return{start:function(){e!==!0&&t!==null&&s!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){t=c},setContext:function(c){s=c}}}function Ux(s){const e=new WeakMap;function t(d,m){const p=d.array,_=d.usage,y=p.byteLength,g=s.createBuffer();s.bindBuffer(m,g),s.bufferData(m,p,_),d.onUploadCallback();let S;if(p instanceof Float32Array)S=s.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)S=s.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?S=s.HALF_FLOAT:S=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)S=s.SHORT;else if(p instanceof Uint32Array)S=s.UNSIGNED_INT;else if(p instanceof Int32Array)S=s.INT;else if(p instanceof Int8Array)S=s.BYTE;else if(p instanceof Uint8Array)S=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)S=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:g,type:S,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:y}}function r(d,m,p){const _=m.array,y=m.updateRanges;if(s.bindBuffer(p,d),y.length===0)s.bufferSubData(p,0,_);else{y.sort((S,T)=>S.start-T.start);let g=0;for(let S=1;S<y.length;S++){const T=y[g],N=y[S];N.start<=T.start+T.count+1?T.count=Math.max(T.count,N.start+N.count-T.start):(++g,y[g]=N)}y.length=g+1;for(let S=0,T=y.length;S<T;S++){const N=y[S];s.bufferSubData(p,N.start*_.BYTES_PER_ELEMENT,_,N.start,N.count)}m.clearUpdateRanges()}m.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=e.get(d);m&&(s.deleteBuffer(m.buffer),e.delete(d))}function u(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,t(d,m));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,d,m),p.version=d.version}}return{get:o,remove:c,update:u}}var Fx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ox=`#ifdef USE_ALPHAHASH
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
#endif`,kx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gx=`#ifdef USE_AOMAP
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
#endif`,Vx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wx=`#ifdef USE_BATCHING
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
#endif`,Xx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$x=`#ifdef USE_IRIDESCENCE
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
#endif`,Zx=`#ifdef USE_BUMPMAP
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
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ey=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ty=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ny=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,iy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ry=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sy=`#define PI 3.141592653589793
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
} // validated`,ay=`vec3 transformedNormal = objectNormal;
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
#endif`,oy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ly=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hy="gl_FragColor = linearToOutputTexel( gl_FragColor );",dy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fy=`#ifdef USE_ENVMAP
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
#endif`,py=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,my=`#ifdef USE_ENVMAP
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
#endif`,gy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_y=`#ifdef USE_ENVMAP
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
#endif`,vy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ey=`#ifdef USE_GRADIENTMAP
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
}`,My=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ty=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ay=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,by=`#ifdef USE_ENVMAP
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
#endif`,Cy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Py=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dy=`PhysicalMaterial material;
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
#endif`,Ly=`uniform sampler2D dfgLUT;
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
}`,Iy=`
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
#endif`,Uy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Oy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ky=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,By=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xy=`#if defined( USE_POINTS_UV )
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
#endif`,qy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ky=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$y=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qy=`#ifdef USE_MORPHTARGETS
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
#endif`,Jy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,eS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rS=`#ifdef USE_NORMALMAP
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
#endif`,sS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,aS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_S=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yS=`float getShadowMask() {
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
}`,SS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ES=`#ifdef USE_SKINNING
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
#endif`,MS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,TS=`#ifdef USE_SKINNING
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
#endif`,wS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,AS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,CS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,RS=`#ifdef USE_TRANSMISSION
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
#endif`,PS=`#ifdef USE_TRANSMISSION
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
#endif`,NS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const US=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,FS=`uniform sampler2D t2D;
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
}`,OS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kS=`uniform float backgroundBlurriness;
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
}`,BS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HS=`#include <common>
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
}`,GS=`#if DEPTH_PACKING == 3200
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
}`,VS=`#define DISTANCE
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
}`,WS=`#define DISTANCE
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
}`,XS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YS=`uniform float scale;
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
}`,KS=`uniform vec3 diffuse;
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
}`,$S=`#include <common>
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
}`,ZS=`uniform vec3 diffuse;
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
}`,QS=`#define LAMBERT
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
}`,JS=`#define LAMBERT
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
}`,jS=`#define MATCAP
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
}`,eE=`#define MATCAP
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
}`,tE=`#define NORMAL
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
}`,nE=`#define NORMAL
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
}`,iE=`#define PHONG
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
}`,rE=`#define PHONG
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
}`,sE=`#define STANDARD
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
}`,aE=`#define STANDARD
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
}`,oE=`#define TOON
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
}`,lE=`#define TOON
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
}`,cE=`uniform float size;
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
}`,uE=`uniform vec3 diffuse;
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
}`,dE=`uniform vec3 color;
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
}`,fE=`uniform float rotation;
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
}`,pE=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:Fx,alphahash_pars_fragment:Ox,alphamap_fragment:kx,alphamap_pars_fragment:Bx,alphatest_fragment:zx,alphatest_pars_fragment:Hx,aomap_fragment:Gx,aomap_pars_fragment:Vx,batching_pars_vertex:Wx,batching_vertex:Xx,begin_vertex:qx,beginnormal_vertex:Yx,bsdfs:Kx,iridescence_fragment:$x,bumpmap_pars_fragment:Zx,clipping_planes_fragment:Qx,clipping_planes_pars_fragment:Jx,clipping_planes_pars_vertex:jx,clipping_planes_vertex:ey,color_fragment:ty,color_pars_fragment:ny,color_pars_vertex:iy,color_vertex:ry,common:sy,defaultnormal_vertex:ay,displacementmap_pars_vertex:oy,displacementmap_vertex:ly,emissivemap_fragment:cy,emissivemap_pars_fragment:uy,colorspace_fragment:hy,colorspace_pars_fragment:dy,envmap_fragment:fy,envmap_common_pars_fragment:py,envmap_pars_fragment:my,envmap_pars_vertex:gy,envmap_physical_pars_fragment:by,envmap_vertex:_y,fog_vertex:vy,fog_pars_vertex:xy,fog_fragment:yy,fog_pars_fragment:Sy,gradientmap_pars_fragment:Ey,lightmap_pars_fragment:My,lights_lambert_fragment:Ty,lights_lambert_pars_fragment:wy,lights_pars_begin:Ay,lights_toon_fragment:Cy,lights_toon_pars_fragment:Ry,lights_phong_fragment:Py,lights_phong_pars_fragment:Ny,lights_physical_fragment:Dy,lights_physical_pars_fragment:Ly,lights_fragment_begin:Iy,lights_fragment_maps:Uy,lights_fragment_end:Fy,lightprobes_pars_fragment:Oy,logdepthbuf_fragment:ky,logdepthbuf_pars_fragment:By,logdepthbuf_pars_vertex:zy,logdepthbuf_vertex:Hy,map_fragment:Gy,map_pars_fragment:Vy,map_particle_fragment:Wy,map_particle_pars_fragment:Xy,metalnessmap_fragment:qy,metalnessmap_pars_fragment:Yy,morphinstance_vertex:Ky,morphcolor_vertex:$y,morphnormal_vertex:Zy,morphtarget_pars_vertex:Qy,morphtarget_vertex:Jy,normal_fragment_begin:jy,normal_fragment_maps:eS,normal_pars_fragment:tS,normal_pars_vertex:nS,normal_vertex:iS,normalmap_pars_fragment:rS,clearcoat_normal_fragment_begin:sS,clearcoat_normal_fragment_maps:aS,clearcoat_pars_fragment:oS,iridescence_pars_fragment:lS,opaque_fragment:cS,packing:uS,premultiplied_alpha_fragment:hS,project_vertex:dS,dithering_fragment:fS,dithering_pars_fragment:pS,roughnessmap_fragment:mS,roughnessmap_pars_fragment:gS,shadowmap_pars_fragment:_S,shadowmap_pars_vertex:vS,shadowmap_vertex:xS,shadowmask_pars_fragment:yS,skinbase_vertex:SS,skinning_pars_vertex:ES,skinning_vertex:MS,skinnormal_vertex:TS,specularmap_fragment:wS,specularmap_pars_fragment:AS,tonemapping_fragment:bS,tonemapping_pars_fragment:CS,transmission_fragment:RS,transmission_pars_fragment:PS,uv_pars_fragment:NS,uv_pars_vertex:DS,uv_vertex:LS,worldpos_vertex:IS,background_vert:US,background_frag:FS,backgroundCube_vert:OS,backgroundCube_frag:kS,cube_vert:BS,cube_frag:zS,depth_vert:HS,depth_frag:GS,distance_vert:VS,distance_frag:WS,equirect_vert:XS,equirect_frag:qS,linedashed_vert:YS,linedashed_frag:KS,meshbasic_vert:$S,meshbasic_frag:ZS,meshlambert_vert:QS,meshlambert_frag:JS,meshmatcap_vert:jS,meshmatcap_frag:eE,meshnormal_vert:tE,meshnormal_frag:nE,meshphong_vert:iE,meshphong_frag:rE,meshphysical_vert:sE,meshphysical_frag:aE,meshtoon_vert:oE,meshtoon_frag:lE,points_vert:cE,points_frag:uE,shadow_vert:hE,shadow_frag:dE,sprite_vert:fE,sprite_frag:pE},ke={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Oi={basic:{uniforms:Fn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Fn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new yt(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Fn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Fn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Fn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new yt(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Fn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Fn([ke.points,ke.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Fn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Fn([ke.common,ke.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Fn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Fn([ke.sprite,ke.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:Fn([ke.common,ke.displacementmap,{referencePosition:{value:new ae},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:Fn([ke.lights,ke.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Oi.physical={uniforms:Fn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};const Pl={r:0,b:0,g:0},mE=new Wt,$g=new lt;$g.set(-1,0,0,0,1,0,0,0,1);function gE(s,e,t,r,o,c){const u=new yt(0);let d=o===!0?0:1,m,p,_=null,y=0,g=null;function S(P){let O=P.isScene===!0?P.background:null;if(O&&O.isTexture){const C=P.backgroundBlurriness>0;O=e.get(O,C)}return O}function T(P){let O=!1;const C=S(P);C===null?x(u,d):C&&C.isColor&&(x(C,1),O=!0);const U=s.xr.getEnvironmentBlendMode();U==="additive"?t.buffers.color.setClear(0,0,0,1,c):U==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,c),(s.autoClear||O)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function N(P,O){const C=S(O);C&&C.isCubeTexture?(p===void 0&&(p=new ar(new to(1,1,1),new ls({name:"BackgroundCubeMaterial",uniforms:ea(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(U,L,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),p.material.uniforms.envMap.value=C,p.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(mE.makeRotationFromEuler(O.backgroundRotation)).transpose(),C.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply($g),p.material.toneMapped=xt.getTransfer(C.colorSpace)!==Nt,(_!==C||y!==C.version||g!==s.toneMapping)&&(p.material.needsUpdate=!0,_=C,y=C.version,g=s.toneMapping),p.layers.enableAll(),P.unshift(p,p.geometry,p.material,0,0,null)):C&&C.isTexture&&(m===void 0&&(m=new ar(new Jl(2,2),new ls({name:"BackgroundMaterial",uniforms:ea(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(m)),m.material.uniforms.t2D.value=C,m.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,m.material.toneMapped=xt.getTransfer(C.colorSpace)!==Nt,C.matrixAutoUpdate===!0&&C.updateMatrix(),m.material.uniforms.uvTransform.value.copy(C.matrix),(_!==C||y!==C.version||g!==s.toneMapping)&&(m.material.needsUpdate=!0,_=C,y=C.version,g=s.toneMapping),m.layers.enableAll(),P.unshift(m,m.geometry,m.material,0,0,null))}function x(P,O){P.getRGB(Pl,Wg(s)),t.buffers.color.setClear(Pl.r,Pl.g,Pl.b,O,c)}function v(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return u},setClearColor:function(P,O=1){u.set(P),d=O,x(u,d)},getClearAlpha:function(){return d},setClearAlpha:function(P){d=P,x(u,d)},render:T,addToRenderList:N,dispose:v}}function _E(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=g(null);let c=o,u=!1;function d(F,W,j,H,te){let z=!1;const Y=y(F,H,j,W);c!==Y&&(c=Y,p(c.object)),z=S(F,H,j,te),z&&T(F,H,j,te),te!==null&&e.update(te,s.ELEMENT_ARRAY_BUFFER),(z||u)&&(u=!1,C(F,W,j,H),te!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(te).buffer))}function m(){return s.createVertexArray()}function p(F){return s.bindVertexArray(F)}function _(F){return s.deleteVertexArray(F)}function y(F,W,j,H){const te=H.wireframe===!0;let z=r[W.id];z===void 0&&(z={},r[W.id]=z);const Y=F.isInstancedMesh===!0?F.id:0;let Q=z[Y];Q===void 0&&(Q={},z[Y]=Q);let K=Q[j.id];K===void 0&&(K={},Q[j.id]=K);let J=K[te];return J===void 0&&(J=g(m()),K[te]=J),J}function g(F){const W=[],j=[],H=[];for(let te=0;te<t;te++)W[te]=0,j[te]=0,H[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:j,attributeDivisors:H,object:F,attributes:{},index:null}}function S(F,W,j,H){const te=c.attributes,z=W.attributes;let Y=0;const Q=j.getAttributes();for(const K in Q)if(Q[K].location>=0){const I=te[K];let se=z[K];if(se===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(se=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(se=F.instanceColor)),I===void 0||I.attribute!==se||se&&I.data!==se.data)return!0;Y++}return c.attributesNum!==Y||c.index!==H}function T(F,W,j,H){const te={},z=W.attributes;let Y=0;const Q=j.getAttributes();for(const K in Q)if(Q[K].location>=0){let I=z[K];I===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(I=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(I=F.instanceColor));const se={};se.attribute=I,I&&I.data&&(se.data=I.data),te[K]=se,Y++}c.attributes=te,c.attributesNum=Y,c.index=H}function N(){const F=c.newAttributes;for(let W=0,j=F.length;W<j;W++)F[W]=0}function x(F){v(F,0)}function v(F,W){const j=c.newAttributes,H=c.enabledAttributes,te=c.attributeDivisors;j[F]=1,H[F]===0&&(s.enableVertexAttribArray(F),H[F]=1),te[F]!==W&&(s.vertexAttribDivisor(F,W),te[F]=W)}function P(){const F=c.newAttributes,W=c.enabledAttributes;for(let j=0,H=W.length;j<H;j++)W[j]!==F[j]&&(s.disableVertexAttribArray(j),W[j]=0)}function O(F,W,j,H,te,z,Y){Y===!0?s.vertexAttribIPointer(F,W,j,te,z):s.vertexAttribPointer(F,W,j,H,te,z)}function C(F,W,j,H){N();const te=H.attributes,z=j.getAttributes(),Y=W.defaultAttributeValues;for(const Q in z){const K=z[Q];if(K.location>=0){let J=te[Q];if(J===void 0&&(Q==="instanceMatrix"&&F.instanceMatrix&&(J=F.instanceMatrix),Q==="instanceColor"&&F.instanceColor&&(J=F.instanceColor)),J!==void 0){const I=J.normalized,se=J.itemSize,Ne=e.get(J);if(Ne===void 0)continue;const oe=Ne.buffer,ge=Ne.type,Ee=Ne.bytesPerElement,Ue=ge===s.INT||ge===s.UNSIGNED_INT||J.gpuType===hd;if(J.isInterleavedBufferAttribute){const _e=J.data,ze=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,St=J.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let je=0;je<K.locationSize;je++)v(K.location+je,_e.meshPerAttribute);F.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let je=0;je<K.locationSize;je++)x(K.location+je);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let je=0;je<K.locationSize;je++)O(K.location+je,se/K.locationSize,ge,I,ze*Ee,(St+se/K.locationSize*je)*Ee,Ue)}else{if(J.isInstancedBufferAttribute){for(let _e=0;_e<K.locationSize;_e++)v(K.location+_e,J.meshPerAttribute);F.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let _e=0;_e<K.locationSize;_e++)x(K.location+_e);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let _e=0;_e<K.locationSize;_e++)O(K.location+_e,se/K.locationSize,ge,I,se*Ee,se/K.locationSize*_e*Ee,Ue)}}else if(Y!==void 0){const I=Y[Q];if(I!==void 0)switch(I.length){case 2:s.vertexAttrib2fv(K.location,I);break;case 3:s.vertexAttrib3fv(K.location,I);break;case 4:s.vertexAttrib4fv(K.location,I);break;default:s.vertexAttrib1fv(K.location,I)}}}}P()}function U(){V();for(const F in r){const W=r[F];for(const j in W){const H=W[j];for(const te in H){const z=H[te];for(const Y in z)_(z[Y].object),delete z[Y];delete H[te]}}delete r[F]}}function L(F){if(r[F.id]===void 0)return;const W=r[F.id];for(const j in W){const H=W[j];for(const te in H){const z=H[te];for(const Y in z)_(z[Y].object),delete z[Y];delete H[te]}}delete r[F.id]}function E(F){for(const W in r){const j=r[W];for(const H in j){const te=j[H];if(te[F.id]===void 0)continue;const z=te[F.id];for(const Y in z)_(z[Y].object),delete z[Y];delete te[F.id]}}}function R(F){for(const W in r){const j=r[W],H=F.isInstancedMesh===!0?F.id:0,te=j[H];if(te!==void 0){for(const z in te){const Y=te[z];for(const Q in Y)_(Y[Q].object),delete Y[Q];delete te[z]}delete j[H],Object.keys(j).length===0&&delete r[W]}}}function V(){G(),u=!0,c!==o&&(c=o,p(c.object))}function G(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:V,resetDefaultState:G,dispose:U,releaseStatesOfGeometry:L,releaseStatesOfObject:R,releaseStatesOfProgram:E,initAttributes:N,enableAttribute:x,disableUnusedAttributes:P}}function vE(s,e,t){let r;function o(m){r=m}function c(m,p){s.drawArrays(r,m,p),t.update(p,r,1)}function u(m,p,_){_!==0&&(s.drawArraysInstanced(r,m,p,_),t.update(p,r,_))}function d(m,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,p,0,_);let g=0;for(let S=0;S<_;S++)g+=p[S];t.update(g,r,1)}this.setMode=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=d}function xE(s,e,t,r){let o;function c(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(E){return!(E!==Bi&&r.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(E){const R=E===Gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ii&&E!==ki&&!R&&r.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function m(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const _=m(p);_!==p&&(ot("WebGLRenderer:",p,"not supported, using",_,"instead."),p=_);const y=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&y===!1;t.reversedDepthBuffer===!0&&y===!1&&ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&y===!0&&ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const S=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),T=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),N=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),P=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),O=s.getParameter(s.MAX_VARYING_VECTORS),C=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),U=s.getParameter(s.MAX_SAMPLES),L=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:u,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:g,reversedDepthBuffer:y,maxTextures:S,maxVertexTextures:T,maxTextureSize:N,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:P,maxVaryings:O,maxFragmentUniforms:C,maxSamples:U,samples:L}}function yE(s){const e=this;let t=null,r=0,o=!1,c=!1;const u=new nr,d=new lt,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(y,g){const S=y.length!==0||g||r!==0||o;return o=g,r=y.length,S},this.beginShadows=function(){c=!0,_(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(y,g){t=_(y,g,0)},this.setState=function(y,g,S){const T=y.clippingPlanes,N=y.clipIntersection,x=y.clipShadows,v=s.get(y);if(!o||T===null||T.length===0||c&&!x)c?_(null):p();else{const P=c?0:r,O=P*4;let C=v.clippingState||null;m.value=C,C=_(T,g,O,S);for(let U=0;U!==O;++U)C[U]=t[U];v.clippingState=C,this.numIntersection=N?this.numPlanes:0,this.numPlanes+=P}};function p(){m.value!==t&&(m.value=t,m.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function _(y,g,S,T){const N=y!==null?y.length:0;let x=null;if(N!==0){if(x=m.value,T!==!0||x===null){const v=S+N*4,P=g.matrixWorldInverse;d.getNormalMatrix(P),(x===null||x.length<v)&&(x=new Float32Array(v));for(let O=0,C=S;O!==N;++O,C+=4)u.copy(y[O]).applyMatrix4(P,d),u.normal.toArray(x,C),x[C+3]=u.constant}m.value=x,m.needsUpdate=!0}return e.numPlanes=N,e.numIntersection=0,x}}class Ad extends zi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new Hg(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new to(5,5,5),c=new ls({name:"CubemapFromEquirect",uniforms:ea(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Kn,blending:$s});c.uniforms.tEquirect.value=t;const u=new ar(o,c),d=t.minFilter;return t.minFilter===Nr&&(t.minFilter=Yn),new rd(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,r=!0,o=!0){const c=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(c)}}const Um=256,SE=3,EE=20,Zg=256,Qg=16,ME=3,TE=new ae,wE=new yt;class Zl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new rd(1,10,null),this._boxMesh=new ar(new to(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,r=.1,o=100,c={}){const{size:u=256,position:d=TE}=c,m=this._renderer;this._setSize(u);const p=this._allocateTarget(),_=this._getSourceTarget(!0);t>0&&(_.texture.mipmapsAutoUpdate=!1);const y=m.autoClear,g=m.autoClearColor,S=m.autoClearDepth,T=m.autoClearStencil,N=e.background;m.autoClear=!0,m.autoClearColor=!0,m.autoClearDepth=!0,m.autoClearStencil=!0,N===null&&(e.background=m.getClearColor(wE));const x=new rd(r,o,_);return x.position.copy(d),x.update(m,e),m.autoClear=y,m.autoClearColor=g,m.autoClearDepth=S,m.autoClearStencil=T,e.background=N,t>0&&(_.texture.mipmapsAutoUpdate=!0,this._blur(p,t)),this._applyPMREM(p),p}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=km(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Om(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Um,Kv(e))}_fromTexture(e,t){e.mapping===Qs||e.mapping===Ka?this._setSize(e.image.length===0?Um:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,t=Fm(e,!1,!1),r=Math.log2(e)-SE;for(let o=0;o<=r;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==t||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Fm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,r){const o=this._boxMesh,c=this._cubeCamera;o.material=r,c.renderTarget=e,c.activeMipmapLevel=t;const u=e.width>>t;e.viewport.set(0,0,u,u),c.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Qs||e.mapping===Ka?(this._cubemapMaterial===null&&(this._cubemapMaterial=km()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Om()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=AE(),this._integrationMaterial=bE());const t=this._cubeSize,r=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const c=this._integrationMaterial.uniforms;c.envMap.value=this._sourceTarget.texture,c.sourceLod.value=Math.log2(t/Qg);for(let u=0;u<=r;u++){const d=Zl.lodToRoughness(u,r);if(u>r-ME)c.roughness.value=d,this._renderCube(e,u,this._integrationMaterial);else{const m=d>0?Math.log2(t)+.5*Math.log2(6/(Zg*Math.pow(d,4)))+.5:0;o.roughness.value=d,o.lodBias.value=m,this._renderCube(e,u,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=CE());const r=this._blurMaterial,o=r.uniforms,c=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=c.texture,this._renderCube(e,0,r),o.envMap.value=e.texture,this._renderCube(c,0,r)}}function Fm(s,e,t){return new Ad(s,{minFilter:Nr,generateMipmaps:e,type:Gi,colorSpace:Yl,depthBuffer:t})}function no(s,e,t){return new ls({name:s,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:Kn,blending:$s,depthTest:!1,depthWrite:!1})}function AE(){return no("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zg}u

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
	`)}function bE(){return no("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qg}},`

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
	`)}function CE(){return no("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${EE}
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
	`)}function Om(){return no("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function km(){return no("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function RE(s){let e=new WeakMap,t=new WeakMap,r=null;function o(g,S=!1){return g==null?null:S?u(g):c(g)}function c(g){if(g&&g.isTexture){const S=g.mapping;if(S===Ou||S===ku)if(e.has(g)){const T=e.get(g).texture;return d(T,g.mapping)}else{const T=g.image;if(T&&T.height>0){const N=new Ad(T.height);return N.fromEquirectangularTexture(s,g),e.set(g,N),g.addEventListener("dispose",p),d(N.texture,g.mapping)}else return null}}return g}function u(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){const S=g.mapping,T=S===Ou||S===ku,N=S===Qs||S===Ka;if(T||N){let x=t.get(g);const v=x!==void 0?x.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==v)return r===null&&(r=new Zl(s)),x=T?r.fromEquirectangular(g,x):r.fromCubemap(g,x),x.texture.pmremVersion=g.pmremVersion,t.set(g,x),x.texture;if(x!==void 0)return x.texture;{const P=g.image;return T&&P&&P.height>0||N&&P&&m(P)?(r===null&&(r=new Zl(s)),x=T?r.fromEquirectangular(g):r.fromCubemap(g),x.texture.pmremVersion=g.pmremVersion,t.set(g,x),g.addEventListener("dispose",_),x.texture):null}}}return g}function d(g,S){return S===Ou?g.mapping=Qs:S===ku&&(g.mapping=Ka),g}function m(g){let S=0;const T=6;for(let N=0;N<T;N++)g[N]!==void 0&&S++;return S===T}function p(g){const S=g.target;S.removeEventListener("dispose",p);const T=e.get(S);T!==void 0&&(e.delete(S),T.dispose())}function _(g){const S=g.target;S.removeEventListener("dispose",_);const T=t.get(S);T!==void 0&&(t.delete(S),T.dispose())}function y(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:y}}function PE(s){const e={};function t(r){if(e[r]!==void 0)return e[r];const o=s.getExtension(r);return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&Hl("WebGLRenderer: "+r+" extension not supported."),o}}}function NE(s,e,t,r){const o={},c=new WeakMap,u=new FinalizationRegistry(T=>delete o[T]);function d(T){m(T.target)}function m(T){T.index!==null&&e.remove(T.index);for(const x in T.attributes)e.remove(T.attributes[x]);T.removeEventListener("dispose",d),delete o[T.id],u.unregister(T);const N=c.get(T);N&&(e.remove(N),c.delete(T)),r.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,t.memory.geometries--}function p(T,N){return o[N.id]!==void 0||(N.addEventListener("dispose",d),o[N.id]=new WeakRef(N),u.register(N,N.id,N),t.memory.geometries++),N}function _(T){const N=T.attributes;for(const x in N)e.update(N[x],s.ARRAY_BUFFER)}function y(T){const N=T.index,x=T.attributes.position;let v=0;if(x===void 0)return;const P=N!==null?N.array.length:x.array.length/3-1,O=x.count>=65535?Bg:kg,C=new O(Math.ceil(P/3)*6,1),U=C.array;if(N!==null){const E=N.array;v=N.version;for(let R=0,V=0;R<P;R+=3){const G=E[R+0],F=E[R+1],W=E[R+2];U[V++]=G,U[V++]=F,U[V++]=F,U[V++]=W,U[V++]=W,U[V++]=G}}else{v=x.version;for(let E=0,R=0;E<P;E+=3){const V=E+0,G=E+1,F=E+2;U[R++]=V,U[R++]=G,U[R++]=G,U[R++]=F,U[R++]=F,U[R++]=V}}C.version=v;const L=c.get(T);L&&e.remove(L),c.set(T,C)}function g(T){const N=c.get(T);if(N){const x=T.index;x!==null&&N.version<x.version&&y(T)}else y(T);return c.get(T)}function S(){for(const T in o){const N=o[T].deref();N!==void 0&&m(N)}}return{get:p,update:_,getWireframeAttribute:g,dispose:S}}function DE(s,e,t){let r;function o(y){r=y}let c,u;function d(y){c=y.type,u=y.bytesPerElement}function m(y,g){s.drawElements(r,g,c,y*u),t.update(g,r,1)}function p(y,g,S){S!==0&&(s.drawElementsInstanced(r,g,c,y*u,S),t.update(g,r,S))}function _(y,g,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,g,0,c,y,0,S);let N=0;for(let x=0;x<S;x++)N+=g[x];t.update(N,r,1)}this.setMode=o,this.setIndex=d,this.render=m,this.renderInstances=p,this.renderMultiDraw=_}function LE(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,u,d){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=d*(c/3);break;case s.LINES:t.lines+=d*(c/2);break;case s.LINE_STRIP:t.lines+=d*(c-1);break;case s.LINE_LOOP:t.lines+=d*c;break;case s.POINTS:t.points+=d*c;break;default:bt("WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function IE(s,e,t){const r=new WeakMap,o=new Kt;function c(u,d,m){const p=u.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,y=_!==void 0?_.length:0;let g=r.get(d);if(g===void 0||g.count!==y){let G=function(){R.dispose(),r.delete(d),d.removeEventListener("dispose",G)};var S=G;g!==void 0&&g.texture.dispose();const T=d.morphAttributes.position!==void 0,N=d.morphAttributes.normal!==void 0,x=d.morphAttributes.color!==void 0,v=d.morphAttributes.position||[],P=d.morphAttributes.normal||[],O=d.morphAttributes.color||[];let C=0;T===!0&&(C=1),N===!0&&(C=2),x===!0&&(C=3);let U=d.attributes.position.count*C,L=1;U>e.maxTextureSize&&(L=Math.ceil(U/e.maxTextureSize),U=e.maxTextureSize);const E=new Float32Array(U*L*4*y),R=new Fg(E,U,L,y);R.type=ki,R.needsUpdate=!0;const V=C*4;for(let F=0;F<y;F++){const W=v[F],j=P[F],H=O[F],te=U*L*4*F;for(let z=0;z<W.count;z++){const Y=z*V;T===!0&&(o.fromBufferAttribute(W,z),E[te+Y+0]=o.x,E[te+Y+1]=o.y,E[te+Y+2]=o.z,E[te+Y+3]=0),N===!0&&(o.fromBufferAttribute(j,z),E[te+Y+4]=o.x,E[te+Y+5]=o.y,E[te+Y+6]=o.z,E[te+Y+7]=0),x===!0&&(o.fromBufferAttribute(H,z),E[te+Y+8]=o.x,E[te+Y+9]=o.y,E[te+Y+10]=o.z,E[te+Y+11]=H.itemSize===4?o.w:1)}}g={count:y,texture:R,size:new rt(U,L)},r.set(d,g),d.addEventListener("dispose",G)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)m.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let T=0;for(let x=0;x<p.length;x++)T+=p[x];const N=d.morphTargetsRelative?1:1-T;m.getUniforms().setValue(s,"morphTargetBaseInfluence",N),m.getUniforms().setValue(s,"morphTargetInfluences",p)}m.getUniforms().setValue(s,"morphTargetsTexture",g.texture,t),m.getUniforms().setValue(s,"morphTargetsTextureSize",g.size)}return{update:c}}function UE(s,e,t,r,o){let c=new WeakMap;function u(p){const _=o.render.frame,y=p.geometry,g=e.get(p,y);if(c.get(g)!==_&&(e.update(g),c.set(g,_)),p.isInstancedMesh&&(p.hasEventListener("dispose",m)===!1&&p.addEventListener("dispose",m),c.get(p)!==_&&(t.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,s.ARRAY_BUFFER),c.set(p,_))),p.isSkinnedMesh){const S=p.skeleton;c.get(S)!==_&&(S.update(),c.set(S,_))}return g}function d(){c=new WeakMap}function m(p){const _=p.target;_.removeEventListener("dispose",m),r.releaseStatesOfObject(_),t.remove(_.instanceMatrix),_.instanceColor!==null&&t.remove(_.instanceColor)}return{update:u,dispose:d}}const FE={[vg]:"LINEAR_TONE_MAPPING",[xg]:"REINHARD_TONE_MAPPING",[yg]:"CINEON_TONE_MAPPING",[ud]:"ACES_FILMIC_TONE_MAPPING",[Eg]:"AGX_TONE_MAPPING",[Mg]:"NEUTRAL_TONE_MAPPING",[Sg]:"CUSTOM_TONE_MAPPING"};function OE(s,e,t,r,o,c){const u=new zi(e,t,{type:s,depthBuffer:o,stencilBuffer:c,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,m=null,p=null;const _=new wi;_.setAttribute("position",new hn([-1,3,0,-1,-1,0,3,-1,0],3)),_.setAttribute("uv",new hn([0,2,0,0,2,0],2));const y=new wx({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new ar(_,y),S=new Yg(-1,1,1,-1,0,1);let T=null,N=null,x=!1,v,P=null,O=[],C=!1;this.setSize=function(U,L){u.setSize(U,L),d!==null&&d.setSize(U,L),m!==null&&m.setSize(U,L);for(let E=0;E<O.length;E++){const R=O[E];R.setSize&&R.setSize(U,L)}},this.setEffects=function(U){O=U,C=O.length>0&&O[0].isRenderPass===!0;const L=u.width,E=u.height;O.length>0&&d===null&&(d=new zi(L,E,{type:Gi,depthBuffer:!1,stencilBuffer:!1}),m=new zi(L,E,{type:Gi,depthBuffer:!1,stencilBuffer:!1}));const R=o===!0&&O.some(V=>V.needsDepthTexture===!0);R!==(u.depthTexture!==null)&&(R===!0&&p===null&&(p=new js(L,E),c===!0&&(p.format=Dr,p.type=Js)),u.dispose(),u.depthTexture=R?p:null,u.resolveDepthBuffer=R,u.storeMultisampledDepthBuffer=R);for(let V=0;V<O.length;V++){const G=O[V];G.setSize&&G.setSize(L,E),R&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(p)}},this.begin=function(U,L){if(x||U.toneMapping===rr&&O.length===0)return!1;if(P=L,L!==null){const E=L.width,R=L.height;(u.width!==E||u.height!==R)&&this.setSize(E,R)}return C===!1&&U.setRenderTarget(u),v=U.toneMapping,U.toneMapping=rr,!0},this.hasRenderPass=function(){return C},this.end=function(U,L){U.toneMapping=v,x=!0;let E=u,R=d;for(let V=0;V<O.length;V++){const G=O[V];G.enabled!==!1&&(G.render(U,R,E,L),G.needsSwap!==!1&&(E=R,R=R===d?m:d))}if(T!==U.outputColorSpace||N!==U.toneMapping){T=U.outputColorSpace,N=U.toneMapping,y.defines={},xt.getTransfer(T)===Nt&&(y.defines.SRGB_TRANSFER="");const V=FE[N];V&&(y.defines[V]=""),y.needsUpdate=!0}y.uniforms.tDiffuse.value=E.texture,U.setRenderTarget(P),U.render(g,S),P=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){u.dispose(),d!==null&&d.dispose(),m!==null&&m.dispose(),_.dispose(),y.dispose()}}const Jg=new On,jg=new js(1,1),e0=new Gg(1),t0=new Fg,n0=new ix,i0=new Hg,Bm=[],zm=[],Hm=new Float32Array(16),Gm=new Float32Array(9),Vm=new Float32Array(4);function ta(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let c=Bm[o];if(c===void 0&&(c=new Float32Array(o),Bm[o]=c),e!==0){r.toArray(c,0);for(let u=1,d=0;u!==e;++u)d+=t,s[u].toArray(c,d)}return c}function dn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function fn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function jl(s,e){let t=zm[e];t===void 0&&(t=new Int32Array(e),zm[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function kE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function BE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;s.uniform2fv(this.addr,e),fn(t,e)}}function zE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;s.uniform3fv(this.addr,e),fn(t,e)}}function HE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;s.uniform4fv(this.addr,e),fn(t,e)}}function GE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(dn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,r))return;Vm.set(r),s.uniformMatrix2fv(this.addr,!1,Vm),fn(t,r)}}function VE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(dn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,r))return;Gm.set(r),s.uniformMatrix3fv(this.addr,!1,Gm),fn(t,r)}}function WE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(dn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,r))return;Hm.set(r),s.uniformMatrix4fv(this.addr,!1,Hm),fn(t,r)}}function XE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function qE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;s.uniform2iv(this.addr,e),fn(t,e)}}function YE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;s.uniform3iv(this.addr,e),fn(t,e)}}function KE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;s.uniform4iv(this.addr,e),fn(t,e)}}function $E(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function ZE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;s.uniform2uiv(this.addr,e),fn(t,e)}}function QE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;s.uniform3uiv(this.addr,e),fn(t,e)}}function JE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;s.uniform4uiv(this.addr,e),fn(t,e)}}function ec(s){return s.version===0&&(s.compareFunction=Ig,s.needsUpdate=!0),s}function jE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let c;this.type===s.SAMPLER_2D_SHADOW?c=ec(jg):c=Jg,t.setTexture2D(e||c,o)}function eM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||n0,o)}function tM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let c;this.type===s.SAMPLER_CUBE_SHADOW?c=ec(e0):c=i0,t.setTextureCube(e||c,o)}function nM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||t0,o)}function iM(s){switch(s){case 5126:return kE;case 35664:return BE;case 35665:return zE;case 35666:return HE;case 35674:return GE;case 35675:return VE;case 35676:return WE;case 5124:case 35670:return XE;case 35667:case 35671:return qE;case 35668:case 35672:return YE;case 35669:case 35673:return KE;case 5125:return $E;case 36294:return ZE;case 36295:return QE;case 36296:return JE;case 35678:case 36198:case 36298:case 36306:case 35682:return jE;case 35679:case 36299:case 36307:return eM;case 35680:case 36300:case 36308:case 36293:return tM;case 36289:case 36303:case 36311:case 36292:return nM}}function rM(s,e){s.uniform1fv(this.addr,e)}function sM(s,e){const t=ta(e,this.size,2);s.uniform2fv(this.addr,t)}function aM(s,e){const t=ta(e,this.size,3);s.uniform3fv(this.addr,t)}function oM(s,e){const t=ta(e,this.size,4);s.uniform4fv(this.addr,t)}function lM(s,e){const t=ta(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function cM(s,e){const t=ta(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function uM(s,e){const t=ta(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function hM(s,e){s.uniform1iv(this.addr,e)}function dM(s,e){s.uniform2iv(this.addr,e)}function fM(s,e){s.uniform3iv(this.addr,e)}function pM(s,e){s.uniform4iv(this.addr,e)}function mM(s,e){s.uniform1uiv(this.addr,e)}function gM(s,e){s.uniform2uiv(this.addr,e)}function _M(s,e){s.uniform3uiv(this.addr,e)}function vM(s,e){s.uniform4uiv(this.addr,e)}function xM(s,e,t){const r=this.cache,o=e.length,c=jl(t,o);dn(r,c)||(s.uniform1iv(this.addr,c),fn(r,c));let u;this.type===s.SAMPLER_2D_SHADOW?u=ec(jg):u=Jg;for(let d=0;d!==o;++d)t.setTexture2D(e[d]||u,c[d])}function yM(s,e,t){const r=this.cache,o=e.length,c=jl(t,o);dn(r,c)||(s.uniform1iv(this.addr,c),fn(r,c));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||n0,c[u])}function SM(s,e,t){const r=this.cache,o=e.length,c=jl(t,o);dn(r,c)||(s.uniform1iv(this.addr,c),fn(r,c));let u;this.type===s.SAMPLER_CUBE_SHADOW?u=ec(e0):u=i0;for(let d=0;d!==o;++d)t.setTextureCube(e[d]||u,c[d])}function EM(s,e,t){const r=this.cache,o=e.length,c=jl(t,o);dn(r,c)||(s.uniform1iv(this.addr,c),fn(r,c));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||t0,c[u])}function MM(s){switch(s){case 5126:return rM;case 35664:return sM;case 35665:return aM;case 35666:return oM;case 35674:return lM;case 35675:return cM;case 35676:return uM;case 5124:case 35670:return hM;case 35667:case 35671:return dM;case 35668:case 35672:return fM;case 35669:case 35673:return pM;case 5125:return mM;case 36294:return gM;case 36295:return _M;case 36296:return vM;case 35678:case 36198:case 36298:case 36306:case 35682:return xM;case 35679:case 36299:case 36307:return yM;case 35680:case 36300:case 36308:case 36293:return SM;case 36289:case 36303:case 36311:case 36292:return EM}}class TM{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=iM(t.type)}}class wM{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=MM(t.type)}}class AM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let c=0,u=o.length;c!==u;++c){const d=o[c];d.setValue(e,t[d.id],r)}}}const uh=/(\w+)(\])?(\[|\.)?/g;function Wm(s,e){s.seq.push(e),s.map[e.id]=e}function bM(s,e,t){const r=s.name,o=r.length;for(uh.lastIndex=0;;){const c=uh.exec(r),u=uh.lastIndex;let d=c[1];const m=c[2]==="]",p=c[3];if(m&&(d=d|0),p===void 0||p==="["&&u+2===o){Wm(t,p===void 0?new TM(d,s,e):new wM(d,s,e));break}else{let y=t.map[d];y===void 0&&(y=new AM(d),Wm(t,y)),t=y}}}class Vl{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){const d=e.getActiveUniform(t,u),m=e.getUniformLocation(t,d.name);bM(d,m,this)}const o=[],c=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(u):c.push(u);o.length>0&&(this.seq=o.concat(c))}setValue(e,t,r,o){const c=this.map[t];c!==void 0&&c.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let c=0,u=t.length;c!==u;++c){const d=t[c],m=r[d.id];m.needsUpdate!==!1&&d.setValue(e,m.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,c=e.length;o!==c;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function Xm(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const CM=37297;let RM=0;function PM(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),c=Math.min(e+6,t.length);for(let u=o;u<c;u++){const d=u+1;r.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return r.join(`
`)}const qm=new lt;function NM(s){xt._getMatrix(qm,xt.workingColorSpace,s);const e=`mat3( ${qm.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(s)){case Kl:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Ym(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),c=(s.getShaderInfoLog(e)||"").trim();if(r&&c==="")return"";const u=/ERROR: 0:(\d+)/.exec(c);if(u){const d=parseInt(u[1]);return t.toUpperCase()+`

`+c+`

`+PM(s.getShaderSource(e),d)}else return c}function DM(s,e){const t=NM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const LM={[vg]:"Linear",[xg]:"Reinhard",[yg]:"Cineon",[ud]:"ACESFilmic",[Eg]:"AgX",[Mg]:"Neutral",[Sg]:"Custom"};function IM(s,e){const t=LM[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Nl=new ae;function UM(){xt.getLuminanceCoefficients(Nl);const s=Nl.x.toFixed(4),e=Nl.y.toFixed(4),t=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function FM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function OM(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function kM(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const c=s.getActiveAttrib(e,o),u=c.name;let d=1;c.type===s.FLOAT_MAT2&&(d=2),c.type===s.FLOAT_MAT3&&(d=3),c.type===s.FLOAT_MAT4&&(d=4),t[u]={type:c.type,location:s.getAttribLocation(e,u),locationSize:d}}return t}function Wa(s){return s!==""}function Km(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $m(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const BM=/^[ \t]*#include +<([\w\d./]+)>/gm;function ad(s){return s.replace(BM,zM)}function zM(s,e){const t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ad(t)}const HM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zm(s){return s.replace(HM,GM)}function GM(s,e,t,r){let o="";for(let c=parseInt(e);c<parseInt(t);c++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return o}function Qm(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}const VM={[Fl]:"SHADOWMAP_TYPE_PCF",[Ga]:"SHADOWMAP_TYPE_VSM"};function WM(s){return VM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const XM={[Ka]:"ENVMAP_MODE_REFRACTION"};function qM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":XM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const YM={[_g]:"ENVMAP_BLENDING_MULTIPLY",[Nv]:"ENVMAP_BLENDING_MIX",[Dv]:"ENVMAP_BLENDING_ADD"};function KM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":YM[s.combine]||"ENVMAP_BLENDING_NONE"}function $M(s,e,t,r){const o=s.getContext(),c=t.defines;let u=t.vertexShader,d=t.fragmentShader;const m=WM(t),p=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",_=qM(t),y=KM(t),g=FM(t),S=OM(c),T=o.createProgram();let N,x,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(N=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(Wa).join(`
`),N.length>0&&(N+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(Wa).join(`
`),x.length>0&&(x+=`
`)):(N=[Qm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+_:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+m:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),x=[Qm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+_:"",t.envMap?"#define "+y:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+m:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rr?"#define TONE_MAPPING":"",t.toneMapping!==rr?ft.tonemapping_pars_fragment:"",t.toneMapping!==rr?IM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,DM("linearToOutputTexel",t.outputColorSpace),UM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wa).join(`
`)),u=ad(u),u=Km(u,t),u=$m(u,t),d=ad(d),d=Km(d,t),d=$m(d,t),u=Zm(u),d=Zm(d),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,N=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+N,x=["#define varying in",t.glslVersion===lm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const P=v+N+u,O=v+x+d,C=Xm(o,o.VERTEX_SHADER,P),U=Xm(o,o.FRAGMENT_SHADER,O);o.attachShader(T,C),o.attachShader(T,U),t.index0AttributeName!==void 0?o.bindAttribLocation(T,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(T,0,"position"),o.linkProgram(T);function L(G){if(s.debug.checkShaderErrors){const F=o.getProgramInfoLog(T)||"",W=o.getShaderInfoLog(C)||"",j=o.getShaderInfoLog(U)||"",H=F.trim(),te=W.trim(),z=j.trim();let Y=!0,Q=!0;if(o.getProgramParameter(T,o.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,T,C,U);else{const K=Ym(o,C,"vertex"),J=Ym(o,U,"fragment");bt("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(T,o.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+H+`
`+K+`
`+J)}else H!==""?ot("WebGLProgram: Program Info Log:",H):(te===""||z==="")&&(Q=!1);Q&&(G.diagnostics={runnable:Y,programLog:H,vertexShader:{log:te,prefix:N},fragmentShader:{log:z,prefix:x}})}o.deleteShader(C),o.deleteShader(U),E=new Vl(o,T),R=kM(o,T)}let E;this.getUniforms=function(){return E===void 0&&L(this),E};let R;this.getAttributes=function(){return R===void 0&&L(this),R};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=o.getProgramParameter(T,CM)),V},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=RM++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=C,this.fragmentShader=U,this}let ZM=0;class QM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new JM(e),t.set(e,r)),r}}class JM{constructor(e){this.id=ZM++,this.code=e,this.usedTimes=0}}function jM(s){return s===os||s===Xl||s===ql}function e1(s,e,t,r,o,c){const u=new xd,d=new QM,m=new Set,p=[],_=new Map,y=r.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(E){return m.add(E),E===0?"uv":`uv${E}`}function T(E,R,V,G,F,W){const j=G.fog,H=F.geometry,te=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,z=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,Y=e.get(E.envMap||te,z),Q=g[E.type];let K=r.precision;E.precision!==null&&(K=r.getMaxPrecision(E.precision),K!==E.precision&&ot("WebGLProgram.getParameters:",E.precision,"not supported, using",K,"instead."));const J=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,I=J!==void 0?J.length:0;let se=0;H.morphAttributes.position!==void 0&&(se=1),H.morphAttributes.normal!==void 0&&(se=2),H.morphAttributes.color!==void 0&&(se=3);let Ne,oe,ge,Ee;if(Q){const Oe=Oi[Q];Ne=Oe.vertexShader,oe=Oe.fragmentShader}else{Ne=E.vertexShader,oe=E.fragmentShader;const Oe=d.getVertexShaderStage(E),vt=d.getFragmentShaderStage(E);d.update(E,Oe,vt),ge=Oe.id,Ee=vt.id}const Ue=s.getRenderTarget(),_e=s.state.buffers.depth.getReversed(),ze=F.isInstancedMesh===!0,St=F.isBatchedMesh===!0,je=!!E.map,Mt=!!E.matcap,Tt=!!Y,dt=Tt&&Y.isPMREMTexture===!0,tn=!!E.aoMap,$t=!!E.lightMap,pn=!!E.bumpMap&&E.wireframe===!1,Ft=!!E.normalMap,kn=!!E.displacementMap,zt=!!E.emissiveMap,sn=!!E.metalnessMap,Tn=!!E.roughnessMap,Dn=E.anisotropy>0,Z=E.clearcoat>0,Ln=E.diffuseRoughness>0,Lt=E.dispersion>0,Dt=E.retroreflectivity>0,Le=E.iridescence>0,Zt=E.sheen>0,Je=E.transmission>0,nt=Dn&&!!E.anisotropyMap,D=Z&&!!E.clearcoatMap,A=Z&&!!E.clearcoatNormalMap,ie=Z&&!!E.clearcoatRoughnessMap,Se=Ln&&!!E.diffuseRoughnessMap,me=Le&&!!E.iridescenceMap,be=Le&&!!E.iridescenceThicknessMap,Pe=Zt&&!!E.sheenColorMap,de=Zt&&!!E.sheenRoughnessMap,fe=!!E.specularMap,we=!!E.specularColorMap,B=!!E.specularIntensityMap,pe=Je&&!!E.transmissionMap,he=Je&&!!E.thicknessMap,Re=!!E.gradientMap,Te=!!E.alphaMap,Ce=E.alphaTest>0,Ke=!!E.alphaHash,ct=!!E.extensions;let ye=rr;E.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(ye=s.toneMapping);const Qe=dt?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,st={shaderID:Q,shaderType:E.type,shaderName:E.name,vertexShader:Ne,fragmentShader:oe,defines:E.defines,customVertexShaderID:ge,customFragmentShaderID:Ee,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:K,batching:St,batchingColor:St&&F._colorsTexture!==null,instancing:ze,instancingColor:ze&&F.instanceColor!==null,instancingMorph:ze&&F.morphTexture!==null,outputColorSpace:Ue===null?s.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:je,matcap:Mt,envMap:Tt,envMapMode:Tt&&Y.mapping,envMapPMREM:dt,envMapMaxLod:dt?Qe.length-1:null,envMapSize:dt?Qe[0].width:null,aoMap:tn,lightMap:$t,bumpMap:pn,normalMap:Ft,displacementMap:kn,emissiveMap:zt,normalMapObjectSpace:Ft&&E.normalMapType===Uv,normalMapTangentSpace:Ft&&E.normalMapType===nd,packedNormalMap:Ft&&E.normalMapType===nd&&jM(E.normalMap.format),metalnessMap:sn,roughnessMap:Tn,anisotropy:Dn,anisotropyMap:nt,clearcoat:Z,clearcoatMap:D,clearcoatNormalMap:A,clearcoatRoughnessMap:ie,diffuseRoughness:Ln,diffuseRoughnessMap:Se,dispersion:Lt,retroreflection:Dt,iridescence:Le,iridescenceMap:me,iridescenceThicknessMap:be,sheen:Zt,sheenColorMap:Pe,sheenRoughnessMap:de,specularMap:fe,specularColorMap:we,specularIntensityMap:B,transmission:Je,transmissionMap:pe,thicknessMap:he,gradientMap:Re,opaque:E.transparent===!1&&E.blending===qa&&E.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ce,alphaHash:Ke,combine:E.combine,mapUv:je&&S(E.map.channel),aoMapUv:tn&&S(E.aoMap.channel),lightMapUv:$t&&S(E.lightMap.channel),bumpMapUv:pn&&S(E.bumpMap.channel),normalMapUv:Ft&&S(E.normalMap.channel),displacementMapUv:kn&&S(E.displacementMap.channel),emissiveMapUv:zt&&S(E.emissiveMap.channel),metalnessMapUv:sn&&S(E.metalnessMap.channel),roughnessMapUv:Tn&&S(E.roughnessMap.channel),anisotropyMapUv:nt&&S(E.anisotropyMap.channel),clearcoatMapUv:D&&S(E.clearcoatMap.channel),clearcoatNormalMapUv:A&&S(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&S(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&S(E.diffuseRoughnessMap.channel),iridescenceMapUv:me&&S(E.iridescenceMap.channel),iridescenceThicknessMapUv:be&&S(E.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&S(E.sheenColorMap.channel),sheenRoughnessMapUv:de&&S(E.sheenRoughnessMap.channel),specularMapUv:fe&&S(E.specularMap.channel),specularColorMapUv:we&&S(E.specularColorMap.channel),specularIntensityMapUv:B&&S(E.specularIntensityMap.channel),transmissionMapUv:pe&&S(E.transmissionMap.channel),thicknessMapUv:he&&S(E.thicknessMap.channel),alphaMapUv:Te&&S(E.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ft||Dn),vertexNormals:!!H.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!H.attributes.uv&&(je||Te),fog:!!j,useFog:E.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||H.attributes.normal===void 0&&Ft===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:y,reversedDepthBuffer:_e,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:se,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:W.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&V.length>0,shadowMapType:s.shadowMap.type,toneMapping:ye,decodeVideoTexture:je&&E.map.isVideoTexture===!0&&xt.getTransfer(E.map.colorSpace)===Nt,decodeVideoTextureEmissive:zt&&E.emissiveMap.isVideoTexture===!0&&xt.getTransfer(E.emissiveMap.colorSpace)===Nt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===qn,flipSided:E.side===Kn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ct&&E.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&E.extensions.multiDraw===!0||St)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return st.vertexUv1s=m.has(1),st.vertexUv2s=m.has(2),st.vertexUv3s=m.has(3),m.clear(),st}function N(E){const R=[];if(E.shaderID?R.push(E.shaderID):(R.push(E.customVertexShaderID),R.push(E.customFragmentShaderID)),E.defines!==void 0)for(const V in E.defines)R.push(V),R.push(E.defines[V]);return E.isRawShaderMaterial===!1&&(x(R,E),v(R,E),R.push(s.outputColorSpace)),R.push(E.customProgramCacheKey),R.join()}function x(E,R){E.push(R.precision),E.push(R.outputColorSpace),E.push(R.envMapMode),E.push(R.envMapPMREM),E.push(R.envMapMaxLod),E.push(R.envMapSize),E.push(R.mapUv),E.push(R.alphaMapUv),E.push(R.lightMapUv),E.push(R.aoMapUv),E.push(R.bumpMapUv),E.push(R.normalMapUv),E.push(R.displacementMapUv),E.push(R.emissiveMapUv),E.push(R.metalnessMapUv),E.push(R.roughnessMapUv),E.push(R.anisotropyMapUv),E.push(R.clearcoatMapUv),E.push(R.clearcoatNormalMapUv),E.push(R.clearcoatRoughnessMapUv),E.push(R.diffuseRoughnessMapUv),E.push(R.iridescenceMapUv),E.push(R.iridescenceThicknessMapUv),E.push(R.sheenColorMapUv),E.push(R.sheenRoughnessMapUv),E.push(R.specularMapUv),E.push(R.specularColorMapUv),E.push(R.specularIntensityMapUv),E.push(R.transmissionMapUv),E.push(R.thicknessMapUv),E.push(R.combine),E.push(R.fogExp2),E.push(R.sizeAttenuation),E.push(R.morphTargetsCount),E.push(R.numSunLights),E.push(R.numDirLights),E.push(R.numPointLights),E.push(R.numSpotLights),E.push(R.numSpotLightMaps),E.push(R.numHemiLights),E.push(R.numRectAreaLights),E.push(R.numSunLightShadows),E.push(R.numDirLightShadows),E.push(R.numPointLightShadows),E.push(R.numSpotLightShadows),E.push(R.numSpotLightShadowsWithMaps),E.push(R.numLightProbes),E.push(R.numLightProbeGrids),E.push(R.shadowMapType),E.push(R.toneMapping),E.push(R.numClippingPlanes),E.push(R.numClipIntersection),E.push(R.depthPacking)}function v(E,R){u.disableAll(),R.instancing&&u.enable(0),R.instancingColor&&u.enable(1),R.instancingMorph&&u.enable(2),R.matcap&&u.enable(3),R.envMap&&u.enable(4),R.normalMapObjectSpace&&u.enable(5),R.normalMapTangentSpace&&u.enable(6),R.clearcoat&&u.enable(7),R.iridescence&&u.enable(8),R.alphaTest&&u.enable(9),R.vertexColors&&u.enable(10),R.vertexAlphas&&u.enable(11),R.vertexUv1s&&u.enable(12),R.vertexUv2s&&u.enable(13),R.vertexUv3s&&u.enable(14),R.vertexTangents&&u.enable(15),R.anisotropy&&u.enable(16),R.alphaHash&&u.enable(17),R.batching&&u.enable(18),R.dispersion&&u.enable(19),R.retroreflection&&u.enable(24),R.diffuseRoughness&&u.enable(25),R.batchingColor&&u.enable(20),R.gradientMap&&u.enable(21),R.packedNormalMap&&u.enable(22),R.vertexNormals&&u.enable(23),E.push(u.mask),u.disableAll(),R.fog&&u.enable(0),R.useFog&&u.enable(1),R.flatShading&&u.enable(2),R.logarithmicDepthBuffer&&u.enable(3),R.reversedDepthBuffer&&u.enable(4),R.skinning&&u.enable(5),R.morphTargets&&u.enable(6),R.morphNormals&&u.enable(7),R.morphColors&&u.enable(8),R.premultipliedAlpha&&u.enable(9),R.shadowMapEnabled&&u.enable(10),R.doubleSided&&u.enable(11),R.flipSided&&u.enable(12),R.useDepthPacking&&u.enable(13),R.dithering&&u.enable(14),R.transmission&&u.enable(15),R.sheen&&u.enable(16),R.opaque&&u.enable(17),R.pointsUvs&&u.enable(18),R.decodeVideoTexture&&u.enable(19),R.decodeVideoTextureEmissive&&u.enable(20),R.alphaToCoverage&&u.enable(21),R.numLightProbeGrids>0&&u.enable(22),R.hasPositionAttribute&&u.enable(23),E.push(u.mask)}function P(E){const R=g[E.type];let V;if(R){const G=Oi[R];V=Ex.clone(G.uniforms)}else V=E.uniforms;return V}function O(E,R){let V=_.get(R);return V!==void 0?++V.usedTimes:(V=new $M(s,R,E,o),p.push(V),_.set(R,V)),V}function C(E){if(--E.usedTimes===0){const R=p.indexOf(E);p[R]=p[p.length-1],p.pop(),_.delete(E.cacheKey),E.destroy()}}function U(E){d.remove(E)}function L(){d.dispose()}return{getParameters:T,getProgramCacheKey:N,getUniforms:P,acquireProgram:O,releaseProgram:C,releaseShaderCache:U,programs:p,dispose:L}}function t1(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let d=s.get(u);return d===void 0&&(d={},s.set(u,d)),d}function r(u){s.delete(u)}function o(u,d,m){s.get(u)[d]=m}function c(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:c}}function n1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Jm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function jm(){const s=[];let e=0;const t=[],r=[],o=[];function c(){e=0,t.length=0,r.length=0,o.length=0}function u(g){let S=0;return g.isInstancedMesh&&(S+=2),g.isSkinnedMesh&&(S+=1),S}function d(g,S,T,N,x,v){let P=s[e];return P===void 0?(P={id:g.id,object:g,geometry:S,material:T,materialVariant:u(g),groupOrder:N,renderOrder:g.renderOrder,z:x,group:v},s[e]=P):(P.id=g.id,P.object=g,P.geometry=S,P.material=T,P.materialVariant=u(g),P.groupOrder=N,P.renderOrder=g.renderOrder,P.z=x,P.group=v),e++,P}function m(g,S,T,N,x,v,P){P.reversedDepth===!0&&(x=-x);const O=d(g,S,T,N,x,v);T.transmission>0?r.push(O):T.transparent===!0?o.push(O):t.push(O)}function p(g,S,T,N,x,v){const P=d(g,S,T,N,x,v);T.transmission>0?r.unshift(P):T.transparent===!0?o.unshift(P):t.unshift(P)}function _(g,S){t.length>1&&t.sort(g||n1),r.length>1&&r.sort(S||Jm),o.length>1&&o.sort(S||Jm)}function y(){for(let g=e,S=s.length;g<S;g++){const T=s[g];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:t,transmissive:r,transparent:o,init:c,push:m,unshift:p,finish:y,sort:_}}function i1(){let s=new WeakMap;function e(r,o){const c=s.get(r);let u;return c===void 0?(u=new jm,s.set(r,[u])):o>=c.length?(u=new jm,c.push(u)):u=c[o],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function r1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ae,color:new yt};break;case"SpotLight":t={position:new ae,direction:new ae,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ae,color:new yt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ae,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":t={color:new yt,position:new ae,halfWidth:new ae,halfHeight:new ae};break}return s[e.id]=t,t}}}function s1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let a1=0;function o1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function l1(s){const e=new r1,t=s1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new ae);const o=new ae,c=new Wt,u=new Wt;function d(p){let _=0,y=0,g=0;for(let W=0;W<9;W++)r.probe[W].set(0,0,0);let S=0,T=0,N=0,x=0,v=0,P=0,O=0,C=0,U=0,L=0,E=0,R=0,V=0,G=0;p.sort(o1);for(let W=0,j=p.length;W<j;W++){const H=p[W],te=H.color,z=H.intensity,Y=H.distance;let Q=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===os?Q=H.shadow.map.texture:Q=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)_+=te.r*z,y+=te.g*z,g+=te.b*z;else if(H.isLightProbe){for(let K=0;K<9;K++)r.probe[K].addScaledVector(H.sh.coefficients[K],z);G++}else if(H.isSunLight){const K=e.get(H);if(K.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const J=H.shadow,I=t.get(H);I.shadowIntensity=J.intensity,I.shadowBias=J.bias,I.shadowNormalBias=J.normalBias,I.shadowRadius=J.radius,I.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),r.sunShadow[T]=I,r.sunShadowMap[T]=Q;const se=J.getViewportCount();for(let Ne=0;Ne<se;Ne++)r.sunShadowMatrix[N+Ne]=J.getMatrix(Ne),r.sunShadowCascade[N+Ne]=J._cascadeData[Ne];N+=se,T++}r.sun[S]=K,S++}else if(H.isDirectionalLight){const K=e.get(H);if(K.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const J=H.shadow,I=t.get(H);I.shadowIntensity=J.intensity,I.shadowBias=J.bias,I.shadowNormalBias=J.normalBias,I.shadowRadius=J.radius,I.shadowMapSize=J.mapSize,r.directionalShadow[x]=I,r.directionalShadowMap[x]=Q,r.directionalShadowMatrix[x]=H.shadow.matrix,U++}r.directional[x]=K,x++}else if(H.isSpotLight){const K=e.get(H);K.position.setFromMatrixPosition(H.matrixWorld),K.color.copy(te).multiplyScalar(z),K.distance=Y,K.coneCos=Math.cos(H.angle),K.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),K.decay=H.decay,r.spot[P]=K;const J=H.shadow;if(H.map&&(r.spotLightMap[R]=H.map,R++,J.updateMatrices(H),H.castShadow&&V++),r.spotLightMatrix[P]=J.matrix,H.castShadow){const I=t.get(H);I.shadowIntensity=J.intensity,I.shadowBias=J.bias,I.shadowNormalBias=J.normalBias,I.shadowRadius=J.radius,I.shadowMapSize=J.mapSize,r.spotShadow[P]=I,r.spotShadowMap[P]=Q,E++}P++}else if(H.isRectAreaLight){const K=e.get(H);K.color.copy(te).multiplyScalar(z),K.halfWidth.set(H.width*.5,0,0),K.halfHeight.set(0,H.height*.5,0),r.rectArea[O]=K,O++}else if(H.isPointLight){const K=e.get(H);if(K.color.copy(H.color).multiplyScalar(H.intensity),K.distance=H.distance,K.decay=H.decay,H.castShadow){const J=H.shadow,I=t.get(H);I.shadowIntensity=J.intensity,I.shadowBias=J.bias,I.shadowNormalBias=J.normalBias,I.shadowRadius=J.radius,I.shadowMapSize=J.mapSize,I.shadowCameraNear=J.camera.near,I.shadowCameraFar=J.camera.far,r.pointShadow[v]=I,r.pointShadowMap[v]=Q,r.pointShadowMatrix[v]=H.shadow.matrix,L++}r.point[v]=K,v++}else if(H.isHemisphereLight){const K=e.get(H);K.skyColor.copy(H.color).multiplyScalar(z),K.groundColor.copy(H.groundColor).multiplyScalar(z),r.hemi[C]=K,C++}}O>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ke.LTC_FLOAT_1,r.rectAreaLTC2=ke.LTC_FLOAT_2):(r.rectAreaLTC1=ke.LTC_HALF_1,r.rectAreaLTC2=ke.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=y,r.ambient[2]=g;const F=r.hash;(F.sunLength!==S||F.directionalLength!==x||F.pointLength!==v||F.spotLength!==P||F.rectAreaLength!==O||F.hemiLength!==C||F.numSunShadows!==T||F.numDirectionalShadows!==U||F.numPointShadows!==L||F.numSpotShadows!==E||F.numSpotMaps!==R||F.numLightProbes!==G)&&(r.sun.length=S,r.directional.length=x,r.spot.length=P,r.rectArea.length=O,r.point.length=v,r.hemi.length=C,r.sunShadow.length=T,r.sunShadowMap.length=T,r.sunShadowMatrix.length=N,r.sunShadowCascade.length=N,r.directionalShadow.length=U,r.directionalShadowMap.length=U,r.directionalShadowMatrix.length=U,r.pointShadow.length=L,r.pointShadowMap.length=L,r.pointShadowMatrix.length=L,r.spotShadow.length=E,r.spotShadowMap.length=E,r.spotLightMatrix.length=E+R-V,r.spotLightMap.length=R,r.numSpotLightShadowsWithMaps=V,r.numLightProbes=G,F.sunLength=S,F.directionalLength=x,F.pointLength=v,F.spotLength=P,F.rectAreaLength=O,F.hemiLength=C,F.numSunShadows=T,F.numDirectionalShadows=U,F.numPointShadows=L,F.numSpotShadows=E,F.numSpotMaps=R,F.numLightProbes=G,r.version=a1++)}function m(p,_){let y=0,g=0,S=0,T=0,N=0,x=0;const v=_.matrixWorldInverse;for(let P=0,O=p.length;P<O;P++){const C=p[P];if(C.isSunLight){const U=r.sun[y];U.direction.setFromMatrixPosition(C.matrixWorld),U.direction.transformDirection(v),y++}else if(C.isDirectionalLight){const U=r.directional[g];U.direction.setFromMatrixPosition(C.matrixWorld),o.setFromMatrixPosition(C.target.matrixWorld),U.direction.sub(o),U.direction.transformDirection(v),g++}else if(C.isSpotLight){const U=r.spot[T];U.position.setFromMatrixPosition(C.matrixWorld),U.position.applyMatrix4(v),U.direction.setFromMatrixPosition(C.matrixWorld),o.setFromMatrixPosition(C.target.matrixWorld),U.direction.sub(o),U.direction.transformDirection(v),T++}else if(C.isRectAreaLight){const U=r.rectArea[N];U.position.setFromMatrixPosition(C.matrixWorld),U.position.applyMatrix4(v),u.identity(),c.copy(C.matrixWorld),c.premultiply(v),u.extractRotation(c),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),U.halfWidth.applyMatrix4(u),U.halfHeight.applyMatrix4(u),N++}else if(C.isPointLight){const U=r.point[S];U.position.setFromMatrixPosition(C.matrixWorld),U.position.applyMatrix4(v),S++}else if(C.isHemisphereLight){const U=r.hemi[x];U.direction.setFromMatrixPosition(C.matrixWorld),U.direction.transformDirection(v),x++}}}return{setup:d,setupView:m,state:r}}function eg(s){const e=new l1(s),t=[],r=[],o=[];function c(y){_.camera=y,t.length=0,r.length=0,o.length=0}function u(y){y.isLightProbeGrid?o.push(y):t.push(y)}function d(y){r.push(y)}function m(){e.setup(t),o.sort((y,g)=>y.priority-g.priority||y.id-g.id)}function p(y){e.setupView(t,y)}const _={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:_,setupLights:m,setupLightsView:p,pushLight:u,pushShadow:d}}function c1(s){let e=new WeakMap;function t(o,c=0){const u=e.get(o);let d;return u===void 0?(d=new eg(s),e.set(o,[d])):c>=u.length?(d=new eg(s),u.push(d)):d=u[c],d}function r(){e=new WeakMap}return{get:t,dispose:r}}const u1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h1=`uniform sampler2D shadow_pass;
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
}`,d1=[new ae(1,0,0),new ae(-1,0,0),new ae(0,1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1)],f1=[new ae(0,-1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1),new ae(0,-1,0),new ae(0,-1,0)],tg=new Wt,Ha=new ae,hh=new ae;function p1(s,e,t){let r=new Qa;const o=new rt,c=new rt,u=new Kt,d=new Ax,m=new bx,p={},_=t.maxTextureSize,y={[as]:Kn,[Kn]:as,[qn]:qn},g=new ls({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:u1,fragmentShader:h1}),S=g.clone();S.defines.HORIZONTAL_PASS=1;const T=new wi;T.setAttribute("position",new ss(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const N=new ar(T,g),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fl;let v=this.type;this.render=function(L,E,R){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||L.length===0)return;this.type===dv&&(ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fl);const V=s.getRenderTarget(),G=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),W=s.state;W.setBlending($s),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const j=v!==this.type;j&&E.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(te=>te.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,te=L.length;H<te;H++){const z=L[H],Y=z.shadow;if(Y===void 0){ot("WebGLShadowMap:",z,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;o.copy(Y.mapSize);const Q=Y.getFrameExtents();o.multiply(Q),c.copy(Y.mapSize),(o.x>_||o.y>_)&&(o.x>_&&(c.x=Math.floor(_/Q.x),o.x=c.x*Q.x,Y.mapSize.x=c.x),o.y>_&&(c.y=Math.floor(_/Q.y),o.y=c.y*Q.y,Y.mapSize.y=c.y));const K=s.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=K,Y.map===null||j===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Ga){if(z.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new zi(o.x,o.y,{format:os,type:Gi,minFilter:Yn,magFilter:Yn,generateMipmaps:!1}),Y.map.texture.name=z.name+".shadowMap",Y.map.depthTexture=new js(o.x,o.y,ki),Y.map.depthTexture.name=z.name+".shadowMapDepth",Y.map.depthTexture.format=Lr,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=En,Y.map.depthTexture.magFilter=En}else z.isPointLight?(Y.map=new Ad(o.x),Y.map.depthTexture=new Gg(o.x,Hi)):(Y.map=new zi(o.x,o.y),Y.map.depthTexture=new js(o.x,o.y,Hi)),Y.map.depthTexture.name=z.name+".shadowMap",Y.map.depthTexture.format=Lr,this.type===Fl?(Y.map.depthTexture.compareFunction=K?Lg:Dg,Y.map.depthTexture.minFilter=Yn,Y.map.depthTexture.magFilter=Yn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=En,Y.map.depthTexture.magFilter=En);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==o.x||Y.map.height!==o.y)&&Y.map.setSize(o.x,o.y);const J=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();z.isPointLight!==!0&&Y.updateMatrices(z,R);const I=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:R.layers;for(let se=0;se<J;se++){const Ne=Y.getCamera(se);if(z.isPointLight){const oe=Y.camera,ge=Y.matrix,Ee=z.distance||oe.far;Ee!==oe.far&&(oe.far=Ee,oe.updateProjectionMatrix()),Ha.setFromMatrixPosition(z.matrixWorld),oe.position.copy(Ha),hh.copy(oe.position),hh.add(d1[se]),oe.up.copy(f1[se]),oe.lookAt(hh),oe.updateMatrixWorld(),ge.makeTranslation(-Ha.x,-Ha.y,-Ha.z),tg.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(tg,oe.coordinateSystem,oe.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)s.setRenderTarget(Y.map,se),s.clear();else{se===0&&(s.setRenderTarget(Y.map),s.clear());const oe=Y.getViewport(se);u.set(c.x*oe.x,c.y*oe.y,c.x*oe.z,c.y*oe.w),W.viewport(u)}r=Y.getFrustum(se),C(E,R,Ne,z,I,this.type)}Y.isPointLightShadow!==!0&&this.type===Ga&&P(Y,R),Y.needsUpdate=!1}v=this.type,x.needsUpdate=!1,s.setRenderTarget(V,G,F)};function P(L,E){const R=e.update(N);g.defines.VSM_SAMPLES!==L.blurSamples&&(g.defines.VSM_SAMPLES=L.blurSamples,S.defines.VSM_SAMPLES=L.blurSamples,g.needsUpdate=!0,S.needsUpdate=!0),L.mapPass===null?L.mapPass=new zi(o.x,o.y,{format:os,type:Gi}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),g.uniforms.shadow_pass.value=L.map.depthTexture,g.uniforms.resolution.value.set(L.map.width,L.map.height),g.uniforms.radius.value=L.radius,s.setRenderTarget(L.mapPass),s.clear(),s.renderBufferDirect(E,null,R,g,N,null),S.uniforms.shadow_pass.value=L.mapPass.texture,S.uniforms.resolution.value.set(L.map.width,L.map.height),S.uniforms.radius.value=L.radius,s.setRenderTarget(L.map),s.clear(),s.renderBufferDirect(E,null,R,S,N,null)}function O(L,E,R,V){let G=null;const F=R.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(F!==void 0)G=F;else if(G=R.isPointLight===!0?m:d,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const W=G.uuid,j=E.uuid;let H=p[W];H===void 0&&(H={},p[W]=H);let te=H[j];te===void 0&&(te=G.clone(),H[j]=te,E.addEventListener("dispose",U)),G=te}if(G.visible=E.visible,G.wireframe=E.wireframe,V===Ga?G.side=E.shadowSide!==null?E.shadowSide:E.side:G.side=E.shadowSide!==null?E.shadowSide:y[E.side],G.alphaMap=E.alphaMap,G.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,G.map=E.map,G.clipShadows=E.clipShadows,G.clippingPlanes=E.clippingPlanes,G.clipIntersection=E.clipIntersection,G.displacementMap=E.displacementMap,G.displacementScale=E.displacementScale,G.displacementBias=E.displacementBias,G.wireframeLinewidth=E.wireframeLinewidth,G.linewidth=E.linewidth,R.isPointLight===!0&&G.isMeshDistanceMaterial===!0){const W=s.properties.get(G);W.light=R}return G}function C(L,E,R,V,G,F){if(L.visible===!1)return;if(L.layers.test(G)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&F===Ga)&&(!L.frustumCulled||L.intersectsFrustum(r))){L.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,L.matrixWorld);const H=e.update(L),te=L.material;if(Array.isArray(te)){const z=H.groups;for(let Y=0,Q=z.length;Y<Q;Y++){const K=z[Y],J=te[K.materialIndex];if(J&&J.visible){const I=O(L,J,V,F);L.onBeforeShadow(s,L,E,R,H,I,K),s.renderBufferDirect(R,null,H,I,L,K),L.onAfterShadow(s,L,E,R,H,I,K)}}}else if(te.visible){const z=O(L,te,V,F);L.onBeforeShadow(s,L,E,R,H,z,null),s.renderBufferDirect(R,null,H,z,L,null),L.onAfterShadow(s,L,E,R,H,z,null)}}const j=L.children;for(let H=0,te=j.length;H<te;H++)C(j[H],E,R,V,G,F)}function U(L){L.target.removeEventListener("dispose",U);for(const R in p){const V=p[R],G=L.target.uuid;G in V&&(V[G].dispose(),delete V[G])}}}function m1(s,e){function t(){let B=!1;const pe=new Kt;let he=null;const Re=new Kt(0,0,0,0);return{setMask:function(Te){he!==Te&&!B&&(s.colorMask(Te,Te,Te,Te),he=Te)},setLocked:function(Te){B=Te},setClear:function(Te,Ce,Ke,ct,ye){ye===!0&&(Te*=ct,Ce*=ct,Ke*=ct),pe.set(Te,Ce,Ke,ct),Re.equals(pe)===!1&&(s.clearColor(Te,Ce,Ke,ct),Re.copy(pe))},reset:function(){B=!1,he=null,Re.set(-1,0,0,0)}}}function r(){let B=!1,pe=!1,he=null,Re=null,Te=null;return{setReversed:function(Ce){if(pe!==Ce){const Ke=e.get("EXT_clip_control");Ce?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),pe=Ce;const ct=Te;Te=null,this.setClear(ct)}},getReversed:function(){return pe},setTest:function(Ce){Ce?_e(s.DEPTH_TEST):ze(s.DEPTH_TEST)},setMask:function(Ce){he!==Ce&&!B&&(s.depthMask(Ce),he=Ce)},setFunc:function(Ce){if(pe&&(Ce=qv[Ce]),Re!==Ce){switch(Ce){case _h:s.depthFunc(s.NEVER);break;case vh:s.depthFunc(s.ALWAYS);break;case xh:s.depthFunc(s.LESS);break;case Ya:s.depthFunc(s.LEQUAL);break;case yh:s.depthFunc(s.EQUAL);break;case Sh:s.depthFunc(s.GEQUAL);break;case Eh:s.depthFunc(s.GREATER);break;case Mh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Re=Ce}},setLocked:function(Ce){B=Ce},setClear:function(Ce){Te!==Ce&&(Te=Ce,pe&&(Ce=1-Ce),s.clearDepth(Ce))},reset:function(){B=!1,he=null,Re=null,Te=null,pe=!1}}}function o(){let B=!1,pe=null,he=null,Re=null,Te=null,Ce=null,Ke=null,ct=null,ye=null;return{setTest:function(Qe){B||(Qe?_e(s.STENCIL_TEST):ze(s.STENCIL_TEST))},setMask:function(Qe){pe!==Qe&&!B&&(s.stencilMask(Qe),pe=Qe)},setFunc:function(Qe,st,Oe){(he!==Qe||Re!==st||Te!==Oe)&&(s.stencilFunc(Qe,st,Oe),he=Qe,Re=st,Te=Oe)},setOp:function(Qe,st,Oe){(Ce!==Qe||Ke!==st||ct!==Oe)&&(s.stencilOp(Qe,st,Oe),Ce=Qe,Ke=st,ct=Oe)},setLocked:function(Qe){B=Qe},setClear:function(Qe){ye!==Qe&&(s.clearStencil(Qe),ye=Qe)},reset:function(){B=!1,pe=null,he=null,Re=null,Te=null,Ce=null,Ke=null,ct=null,ye=null}}}const c=new t,u=new r,d=new o;let m={};const p=new WeakMap;let _={},y={},g={},S=new WeakMap,T=[],N=null,x=!1,v=null,P=null,O=null,C=null,U=null,L=null,E=null,R=new yt(0,0,0),V=0,G=!1,F=null,W=null,j=null,H=null,te=null;const z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,Q=0;const K=s.getParameter(s.VERSION);K.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(K)[1]),Y=Q>=1):K.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),Y=Q>=2);let J=null,I={};const se=s.getParameter(s.SCISSOR_BOX),Ne=s.getParameter(s.VIEWPORT),oe=new Kt().fromArray(se),ge=new Kt().fromArray(Ne);function Ee(B,pe,he,Re){const Te=new Uint8Array(4),Ce=s.createTexture();s.bindTexture(B,Ce),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ke=0;Ke<he;Ke++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(pe,0,s.RGBA,1,1,Re,0,s.RGBA,s.UNSIGNED_BYTE,Te):s.texImage2D(pe+Ke,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Te);return Ce}const Ue={};Ue[s.TEXTURE_2D]=Ee(s.TEXTURE_2D,s.TEXTURE_2D,1),Ue[s.TEXTURE_CUBE_MAP]=Ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[s.TEXTURE_2D_ARRAY]=Ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ue[s.TEXTURE_3D]=Ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),c.setClear(0,0,0,1),u.setClear(1),d.setClear(0),_e(s.DEPTH_TEST),u.setFunc(Ya),pn(!1),Ft(rm),_e(s.CULL_FACE),tn($s);function _e(B){_[B]!==!0&&(s.enable(B),_[B]=!0)}function ze(B){_[B]!==!1&&(s.disable(B),_[B]=!1)}function St(B,pe){return g[B]!==pe?(s.bindFramebuffer(B,pe),g[B]=pe,B===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=pe),B===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=pe),!0):!1}function je(B,pe){let he=T,Re=!1;if(B){he=S.get(pe),he===void 0&&(he=[],S.set(pe,he));const Te=B.textures;if(he.length!==Te.length||he[0]!==s.COLOR_ATTACHMENT0){for(let Ce=0,Ke=Te.length;Ce<Ke;Ce++)he[Ce]=s.COLOR_ATTACHMENT0+Ce;he.length=Te.length,Re=!0}}else he[0]!==s.BACK&&(he[0]=s.BACK,Re=!0);Re&&s.drawBuffers(he)}function Mt(B){return N!==B?(s.useProgram(B),N=B,!0):!1}const Tt={[qs]:s.FUNC_ADD,[pv]:s.FUNC_SUBTRACT,[mv]:s.FUNC_REVERSE_SUBTRACT};Tt[gv]=s.MIN,Tt[_v]=s.MAX;const dt={[vv]:s.ZERO,[xv]:s.ONE,[yv]:s.SRC_COLOR,[mg]:s.SRC_ALPHA,[Av]:s.SRC_ALPHA_SATURATE,[Tv]:s.DST_COLOR,[Ev]:s.DST_ALPHA,[Sv]:s.ONE_MINUS_SRC_COLOR,[gg]:s.ONE_MINUS_SRC_ALPHA,[wv]:s.ONE_MINUS_DST_COLOR,[Mv]:s.ONE_MINUS_DST_ALPHA,[bv]:s.CONSTANT_COLOR,[Cv]:s.ONE_MINUS_CONSTANT_COLOR,[Rv]:s.CONSTANT_ALPHA,[Pv]:s.ONE_MINUS_CONSTANT_ALPHA};function tn(B,pe,he,Re,Te,Ce,Ke,ct,ye,Qe){if(B===$s){x===!0&&(ze(s.BLEND),x=!1);return}if(x===!1&&(_e(s.BLEND),x=!0),B!==fv){if(B!==v||Qe!==G){if((P!==qs||U!==qs)&&(s.blendEquation(s.FUNC_ADD),P=qs,U=qs),Qe)switch(B){case qa:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case sm:s.blendFunc(s.ONE,s.ONE);break;case am:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case om:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:bt("WebGLState: Invalid blending: ",B);break}else switch(B){case qa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case sm:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case am:bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case om:bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:bt("WebGLState: Invalid blending: ",B);break}O=null,C=null,L=null,E=null,R.set(0,0,0),V=0,v=B,G=Qe}return}Te=Te||pe,Ce=Ce||he,Ke=Ke||Re,(pe!==P||Te!==U)&&(s.blendEquationSeparate(Tt[pe],Tt[Te]),P=pe,U=Te),(he!==O||Re!==C||Ce!==L||Ke!==E)&&(s.blendFuncSeparate(dt[he],dt[Re],dt[Ce],dt[Ke]),O=he,C=Re,L=Ce,E=Ke),(ct.equals(R)===!1||ye!==V)&&(s.blendColor(ct.r,ct.g,ct.b,ye),R.copy(ct),V=ye),v=B,G=!1}function $t(B,pe){B.side===qn?ze(s.CULL_FACE):_e(s.CULL_FACE);let he=B.side===Kn;pe&&(he=!he),pn(he),B.blending===qa&&B.transparent===!1?tn($s):tn(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),u.setFunc(B.depthFunc),u.setTest(B.depthTest),u.setMask(B.depthWrite),c.setMask(B.colorWrite);const Re=B.stencilWrite;d.setTest(Re),Re&&(d.setMask(B.stencilWriteMask),d.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),d.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),zt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):ze(s.SAMPLE_ALPHA_TO_COVERAGE)}function pn(B){F!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),F=B)}function Ft(B){B!==uv?(_e(s.CULL_FACE),B!==W&&(B===rm?s.cullFace(s.BACK):B===hv?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ze(s.CULL_FACE),W=B}function kn(B){B!==j&&(Y&&s.lineWidth(B),j=B)}function zt(B,pe,he){B?(_e(s.POLYGON_OFFSET_FILL),(H!==pe||te!==he)&&(H=pe,te=he,u.getReversed()&&(pe=-pe,he=-he),s.polygonOffset(pe,he))):ze(s.POLYGON_OFFSET_FILL)}function sn(B){B?_e(s.SCISSOR_TEST):ze(s.SCISSOR_TEST)}function Tn(B){B===void 0&&(B=s.TEXTURE0+z-1),J!==B&&(s.activeTexture(B),J=B)}function Dn(B,pe,he){he===void 0&&(J===null?he=s.TEXTURE0+z-1:he=J);let Re=I[he];Re===void 0&&(Re={type:void 0,texture:void 0},I[he]=Re),(Re.type!==B||Re.texture!==pe)&&(J!==he&&(s.activeTexture(he),J=he),s.bindTexture(B,pe||Ue[B]),Re.type=B,Re.texture=pe)}function Z(){const B=I[J];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Ln(){try{s.compressedTexImage2D(...arguments)}catch(B){bt("WebGLState:",B)}}function Lt(){try{s.compressedTexImage3D(...arguments)}catch(B){bt("WebGLState:",B)}}function Dt(){try{s.texSubImage2D(...arguments)}catch(B){bt("WebGLState:",B)}}function Le(){try{s.texSubImage3D(...arguments)}catch(B){bt("WebGLState:",B)}}function Zt(){try{s.compressedTexSubImage2D(...arguments)}catch(B){bt("WebGLState:",B)}}function Je(){try{s.compressedTexSubImage3D(...arguments)}catch(B){bt("WebGLState:",B)}}function nt(){try{s.texStorage2D(...arguments)}catch(B){bt("WebGLState:",B)}}function D(){try{s.texStorage3D(...arguments)}catch(B){bt("WebGLState:",B)}}function A(){try{s.texImage2D(...arguments)}catch(B){bt("WebGLState:",B)}}function ie(){try{s.texImage3D(...arguments)}catch(B){bt("WebGLState:",B)}}function Se(B){return y[B]!==void 0?y[B]:s.getParameter(B)}function me(B,pe){y[B]!==pe&&(s.pixelStorei(B,pe),y[B]=pe)}function be(B){oe.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),oe.copy(B))}function Pe(B){ge.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),ge.copy(B))}function de(B,pe){let he=p.get(pe);he===void 0&&(he=new WeakMap,p.set(pe,he));let Re=he.get(B);Re===void 0&&(Re=s.getUniformBlockIndex(pe,B.name),s.uniformBlockBinding(pe,Re,Re),he.set(B,Re))}function fe(B,pe,he){const Te=p.get(pe).get(B);m[Te]!==he&&(s.bindBufferBase(s.UNIFORM_BUFFER,Te,he),m[Te]=he)}function we(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),_={},y={},J=null,I={},g={},m={},S=new WeakMap,T=[],N=null,x=!1,v=null,P=null,O=null,C=null,U=null,L=null,E=null,R=new yt(0,0,0),V=0,G=!1,F=null,W=null,j=null,H=null,te=null,oe.set(0,0,s.canvas.width,s.canvas.height),ge.set(0,0,s.canvas.width,s.canvas.height),c.reset(),u.reset(),d.reset()}return{buffers:{color:c,depth:u,stencil:d},enable:_e,disable:ze,bindFramebuffer:St,drawBuffers:je,useProgram:Mt,setBlending:tn,setMaterial:$t,setFlipSided:pn,setCullFace:Ft,setLineWidth:kn,setPolygonOffset:zt,setScissorTest:sn,activeTexture:Tn,bindTexture:Dn,unbindTexture:Z,compressedTexImage2D:Ln,compressedTexImage3D:Lt,texImage2D:A,texImage3D:ie,pixelStorei:me,getParameter:Se,updateUBOMapping:de,uniformBlockBinding:fe,texStorage2D:nt,texStorage3D:D,texSubImage2D:Dt,texSubImage3D:Le,compressedTexSubImage2D:Zt,compressedTexSubImage3D:Je,scissor:be,viewport:Pe,reset:we}}function g1(s,e,t,r,o,c,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new rt,_=new WeakMap,y=new Set;let g;const S=new WeakMap,T=new Set,N=new FinalizationRegistry(D=>T.delete(D));let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,A){return x?new OffscreenCanvas(D,A):$l("canvas")}function P(D,A,ie){let Se=1;const me=nt(D);if((me.width>ie||me.height>ie)&&(Se=ie/Math.max(me.width,me.height)),Se<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const be=Math.floor(Se*me.width),Pe=Math.floor(Se*me.height);g===void 0&&(g=v(be,Pe));const de=A?v(be,Pe):g;return de.width=be,de.height=Pe,de.getContext("2d").drawImage(D,0,0,be,Pe),ot("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+be+"x"+Pe+")."),de}else return"data"in D&&ot("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),D;return D}function O(D){return D.generateMipmaps}function C(D){s.generateMipmap(D)}function U(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function L(D,A,ie,Se,me,be=!1){if(D!==null){if(s[D]!==void 0)return s[D];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Pe;Se&&(Pe=e.get("EXT_texture_norm16"),Pe||ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=A;if(A===s.RED&&(ie===s.FLOAT&&(de=s.R32F),ie===s.HALF_FLOAT&&(de=s.R16F),ie===s.UNSIGNED_BYTE&&(de=s.R8),ie===s.UNSIGNED_SHORT&&Pe&&(de=Pe.R16_EXT),ie===s.SHORT&&Pe&&(de=Pe.R16_SNORM_EXT)),A===s.RED_INTEGER&&(ie===s.UNSIGNED_BYTE&&(de=s.R8UI),ie===s.UNSIGNED_SHORT&&(de=s.R16UI),ie===s.UNSIGNED_INT&&(de=s.R32UI),ie===s.BYTE&&(de=s.R8I),ie===s.SHORT&&(de=s.R16I),ie===s.INT&&(de=s.R32I)),A===s.RG&&(ie===s.FLOAT&&(de=s.RG32F),ie===s.HALF_FLOAT&&(de=s.RG16F),ie===s.UNSIGNED_BYTE&&(de=s.RG8),ie===s.UNSIGNED_SHORT&&Pe&&(de=Pe.RG16_EXT),ie===s.SHORT&&Pe&&(de=Pe.RG16_SNORM_EXT)),A===s.RG_INTEGER&&(ie===s.UNSIGNED_BYTE&&(de=s.RG8UI),ie===s.UNSIGNED_SHORT&&(de=s.RG16UI),ie===s.UNSIGNED_INT&&(de=s.RG32UI),ie===s.BYTE&&(de=s.RG8I),ie===s.SHORT&&(de=s.RG16I),ie===s.INT&&(de=s.RG32I)),A===s.RGB_INTEGER&&(ie===s.UNSIGNED_BYTE&&(de=s.RGB8UI),ie===s.UNSIGNED_SHORT&&(de=s.RGB16UI),ie===s.UNSIGNED_INT&&(de=s.RGB32UI),ie===s.BYTE&&(de=s.RGB8I),ie===s.SHORT&&(de=s.RGB16I),ie===s.INT&&(de=s.RGB32I)),A===s.RGBA_INTEGER&&(ie===s.UNSIGNED_BYTE&&(de=s.RGBA8UI),ie===s.UNSIGNED_SHORT&&(de=s.RGBA16UI),ie===s.UNSIGNED_INT&&(de=s.RGBA32UI),ie===s.BYTE&&(de=s.RGBA8I),ie===s.SHORT&&(de=s.RGBA16I),ie===s.INT&&(de=s.RGBA32I)),A===s.RGB&&(ie===s.UNSIGNED_SHORT&&Pe&&(de=Pe.RGB16_EXT),ie===s.SHORT&&Pe&&(de=Pe.RGB16_SNORM_EXT),ie===s.UNSIGNED_INT_5_9_9_9_REV&&(de=s.RGB9_E5),ie===s.UNSIGNED_INT_10F_11F_11F_REV&&(de=s.R11F_G11F_B10F)),A===s.RGBA){const fe=be?Kl:xt.getTransfer(me);ie===s.FLOAT&&(de=s.RGBA32F),ie===s.HALF_FLOAT&&(de=s.RGBA16F),ie===s.UNSIGNED_BYTE&&(de=fe===Nt?s.SRGB8_ALPHA8:s.RGBA8),ie===s.UNSIGNED_SHORT&&Pe&&(de=Pe.RGBA16_EXT),ie===s.SHORT&&Pe&&(de=Pe.RGBA16_SNORM_EXT),ie===s.UNSIGNED_SHORT_4_4_4_4&&(de=s.RGBA4),ie===s.UNSIGNED_SHORT_5_5_5_1&&(de=s.RGB5_A1)}return(de===s.R16F||de===s.R32F||de===s.RG16F||de===s.RG32F||de===s.RGBA16F||de===s.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function E(D,A){let ie;return D?A===null||A===Hi||A===Js?ie=s.DEPTH24_STENCIL8:A===ki?ie=s.DEPTH32F_STENCIL8:A===$a&&(ie=s.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Hi||A===Js?ie=s.DEPTH_COMPONENT24:A===ki?ie=s.DEPTH_COMPONENT32F:A===$a&&(ie=s.DEPTH_COMPONENT16),ie}function R(D,A){return O(D)===!0||D.isFramebufferTexture&&D.minFilter!==En&&D.minFilter!==Yn?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function V(D){const A=new WeakRef(D);r.get(D).__ref=A,T.add(A),N.register(D,A,A)}function G(D){const A=r.get(D).__ref;A!==void 0&&(T.delete(A),N.unregister(A))}function F(D){j(D.target)}function W(D){H(D.target)}function j(D){D.removeEventListener("dispose",F),G(D),z(D),D.isVideoTexture&&_.delete(D),D.isHTMLTexture&&y.delete(D)}function H(D){D.removeEventListener("dispose",W),G(D),Q(D)}function te(){for(const D of T){const A=D.deref();A!==void 0&&(A.isRenderTarget===!0?H(A):j(A))}T.clear(),y.clear()}function z(D){const A=r.get(D);if(A.__webglInit===void 0)return;const ie=D.source,Se=S.get(ie);if(Se){const me=Se[A.__cacheKey];me.usedTimes--,me.usedTimes===0&&Y(D),Object.keys(Se).length===0&&S.delete(ie)}r.remove(D)}function Y(D){const A=r.get(D);s.deleteTexture(A.__webglTexture);const ie=D.source,Se=S.get(ie);delete Se[A.__cacheKey],u.memory.textures--}function Q(D){const A=r.get(D);A.__depthDisposeCallback&&A.__depthDisposeCallback();const ie=D.depthTexture;if(ie&&ie.renderTarget===D&&j(ie),D.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(A.__webglFramebuffer[me]))for(let be=0;be<A.__webglFramebuffer[me].length;be++)s.deleteFramebuffer(A.__webglFramebuffer[me][be]);else s.deleteFramebuffer(A.__webglFramebuffer[me]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[me])}else{if(Array.isArray(A.__webglFramebuffer))for(let me=0;me<A.__webglFramebuffer.length;me++)s.deleteFramebuffer(A.__webglFramebuffer[me]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let me=0;me<A.__webglColorRenderbuffer.length;me++)A.__webglColorRenderbuffer[me]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[me]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Se=D.textures;for(let me=0,be=Se.length;me<be;me++){const Pe=r.get(Se[me]);Pe.__webglTexture&&(s.deleteTexture(Pe.__webglTexture),u.memory.textures--),r.remove(Se[me])}r.remove(D)}let K=0;function J(){K=0}function I(){return K}function se(D){K=D}function Ne(){const D=K;return D>=o.maxTextures&&ot("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+o.maxTextures),K+=1,D}function oe(D){const A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.mipmapsAutoUpdate),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function ge(D,A){const ie=r.get(D);if(D.isVideoTexture&&Zt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&ie.__version!==D.version){const Se=D.image;if(Se===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{$t(ie,D,A);return}}else D.isExternalTexture&&(ie.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,ie.__webglTexture,s.TEXTURE0+A)}function Ee(D,A){const ie=r.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ie.__version!==D.version){$t(ie,D,A);return}else D.isExternalTexture&&(ie.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,ie.__webglTexture,s.TEXTURE0+A)}function Ue(D,A){const ie=r.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ie.__version!==D.version){$t(ie,D,A);return}t.bindTexture(s.TEXTURE_3D,ie.__webglTexture,s.TEXTURE0+A)}function _e(D,A){const ie=r.get(D);if(D.version>0&&ie.__version!==D.version){pn(ie,D,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ie.__webglTexture,s.TEXTURE0+A)}const ze={[Th]:s.REPEAT,[ir]:s.CLAMP_TO_EDGE,[wh]:s.MIRRORED_REPEAT},St={[En]:s.NEAREST,[Lv]:s.NEAREST_MIPMAP_NEAREST,[ul]:s.NEAREST_MIPMAP_LINEAR,[Yn]:s.LINEAR,[Bu]:s.LINEAR_MIPMAP_NEAREST,[Nr]:s.LINEAR_MIPMAP_LINEAR},je={[Ov]:s.NEVER,[Ig]:s.ALWAYS,[kv]:s.LESS,[Dg]:s.LEQUAL,[Bv]:s.EQUAL,[Lg]:s.GEQUAL,[zv]:s.GREATER,[Hv]:s.NOTEQUAL};function Mt(D,A){if(A.type===ki&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Yn||A.magFilter===Bu||A.magFilter===ul||A.magFilter===Nr||A.minFilter===Yn||A.minFilter===Bu||A.minFilter===ul||A.minFilter===Nr)&&ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,ze[A.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,ze[A.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,ze[A.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,St[A.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,St[A.minFilter]),A.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,je[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===En||A.minFilter!==ul&&A.minFilter!==Nr||A.type===ki&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const ie=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,o.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function Tt(D,A){let ie=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",F),V(A));const Se=A.source;let me=S.get(Se);me===void 0&&(me={},S.set(Se,me));const be=oe(A);if(be!==D.__cacheKey){me[be]===void 0&&(me[be]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,ie=!0),me[be].usedTimes++;const Pe=me[D.__cacheKey];Pe!==void 0&&(me[D.__cacheKey].usedTimes--,Pe.usedTimes===0&&Y(A)),D.__cacheKey=be,D.__webglTexture=me[be].texture}return ie}function dt(D,A,ie){return Math.floor(Math.floor(D/ie)/A)}function tn(D,A,ie,Se){const be=D.updateRanges;if(be.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,ie,Se,A.data);else{be.sort((B,pe)=>B.start-pe.start);let Pe=0;for(let B=1;B<be.length;B++){const pe=be[Pe],he=be[B],Re=pe.start+pe.count,Te=dt(he.start,A.width,4),Ce=dt(pe.start,A.width,4);he.start<=Re+1&&Te===Ce&&dt(he.start+he.count-1,A.width,4)===Te?pe.count=Math.max(pe.count,he.start+he.count-pe.start):(++Pe,be[Pe]=he)}be.length=Pe+1;const de=t.getParameter(s.UNPACK_ROW_LENGTH),fe=t.getParameter(s.UNPACK_SKIP_PIXELS),we=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let B=0,pe=be.length;B<pe;B++){const he=be[B],Re=Math.floor(he.start/4),Te=Math.ceil(he.count/4),Ce=Re%A.width,Ke=Math.floor(Re/A.width),ct=Te,ye=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ke),t.texSubImage2D(s.TEXTURE_2D,0,Ce,Ke,ct,ye,ie,Se,A.data)}D.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,de),t.pixelStorei(s.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(s.UNPACK_SKIP_ROWS,we)}}function $t(D,A,ie){let Se=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Se=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Se=s.TEXTURE_3D);const me=Tt(D,A),be=A.source;t.bindTexture(Se,D.__webglTexture,s.TEXTURE0+ie);const Pe=r.get(be);if(be.version!==Pe.__version||me===!0){if(t.activeTexture(s.TEXTURE0+ie),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const ye=xt.getPrimaries(xt.workingColorSpace),Qe=A.colorSpace===Pr?null:xt.getPrimaries(A.colorSpace),st=A.colorSpace===Pr||ye===Qe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let fe=P(A.image,!1,o.maxTextureSize);fe=Je(A,fe);const we=c.convert(A.format,A.colorSpace),B=c.convert(A.type);let pe=L(A.internalFormat,we,B,A.normalized,A.colorSpace,A.isVideoTexture);Mt(Se,A);let he;const Re=A.mipmaps,Te=A.isVideoTexture!==!0,Ce=Pe.__version===void 0||me===!0,Ke=be.dataReady,ct=R(A,fe);if(A.isDepthTexture)pe=E(A.format===Dr,A.type),Ce&&(Te?t.texStorage2D(s.TEXTURE_2D,1,pe,fe.width,fe.height):t.texImage2D(s.TEXTURE_2D,0,pe,fe.width,fe.height,0,we,B,null));else if(A.isDataTexture)if(Re.length>0){Te&&Ce&&t.texStorage2D(s.TEXTURE_2D,ct,pe,Re[0].width,Re[0].height);for(let ye=0,Qe=Re.length;ye<Qe;ye++)he=Re[ye],Te?Ke&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,he.width,he.height,we,B,he.data):t.texImage2D(s.TEXTURE_2D,ye,pe,he.width,he.height,0,we,B,he.data);A.generateMipmaps=!1}else Te?(Ce&&t.texStorage2D(s.TEXTURE_2D,ct,pe,fe.width,fe.height),Ke&&tn(A,fe,we,B)):t.texImage2D(s.TEXTURE_2D,0,pe,fe.width,fe.height,0,we,B,fe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Te&&Ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ct,pe,Re[0].width,Re[0].height,fe.depth);for(let ye=0,Qe=Re.length;ye<Qe;ye++)if(he=Re[ye],A.format!==Bi)if(we!==null)if(Te){if(Ke)if(A.layerUpdates.size>0){const st=Im(he.width,he.height,A.format,A.type);for(const Oe of A.layerUpdates){const vt=he.data.subarray(Oe*st/he.data.BYTES_PER_ELEMENT,(Oe+1)*st/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,Oe,he.width,he.height,1,we,vt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,0,he.width,he.height,fe.depth,we,he.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ye,pe,he.width,he.height,fe.depth,0,he.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Ke&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,0,he.width,he.height,fe.depth,we,B,he.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ye,pe,he.width,he.height,fe.depth,0,we,B,he.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Te&&Ce&&t.texStorage2D(s.TEXTURE_2D,ct,pe,Re[0].width,Re[0].height);for(let ye=0,Qe=Re.length;ye<Qe;ye++)he=Re[ye],A.format!==Bi?we!==null?Te?Ke&&t.compressedTexSubImage2D(s.TEXTURE_2D,ye,0,0,he.width,he.height,we,he.data):t.compressedTexImage2D(s.TEXTURE_2D,ye,pe,he.width,he.height,0,he.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Ke&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,he.width,he.height,we,B,he.data):t.texImage2D(s.TEXTURE_2D,ye,pe,he.width,he.height,0,we,B,he.data)}else if(A.isDataArrayTexture)if(Te){if(Ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ct,pe,fe.width,fe.height,fe.depth),Ke)if(A.layerUpdates.size>0){const ye=Im(fe.width,fe.height,A.format,A.type);for(const Qe of A.layerUpdates){const st=fe.data.subarray(Qe*ye/fe.data.BYTES_PER_ELEMENT,(Qe+1)*ye/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Qe,fe.width,fe.height,1,we,B,st)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,we,B,fe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,pe,fe.width,fe.height,fe.depth,0,we,B,fe.data);else if(A.isData3DTexture)Te?(Ce&&t.texStorage3D(s.TEXTURE_3D,ct,pe,fe.width,fe.height,fe.depth),Ke&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,we,B,fe.data)):t.texImage3D(s.TEXTURE_3D,0,pe,fe.width,fe.height,fe.depth,0,we,B,fe.data);else if(A.isFramebufferTexture){if(Ce)if(Te)t.texStorage2D(s.TEXTURE_2D,ct,pe,fe.width,fe.height);else{let ye=fe.width,Qe=fe.height;for(let st=0;st<ct;st++)t.texImage2D(s.TEXTURE_2D,st,pe,ye,Qe,0,we,B,null),ye>>=1,Qe>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in s){const ye=s.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),fe.parentNode!==ye){ye.appendChild(fe),y.add(A),ye.onpaint=Qe=>{const st=Qe.changedElements;for(const Oe of y)st.includes(Oe.image)&&(Oe.needsUpdate=!0)},ye.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,fe);else{const st=s.RGBA,Oe=s.RGBA,vt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,st,Oe,vt,fe)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Re.length>0){if(Te&&Ce){const ye=nt(Re[0]);t.texStorage2D(s.TEXTURE_2D,ct,pe,ye.width,ye.height)}for(let ye=0,Qe=Re.length;ye<Qe;ye++)he=Re[ye],Te?Ke&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,we,B,he):t.texImage2D(s.TEXTURE_2D,ye,pe,we,B,he);A.generateMipmaps=!1}else if(Te){if(Ce){const ye=nt(fe);t.texStorage2D(s.TEXTURE_2D,ct,pe,ye.width,ye.height)}Ke&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,we,B,fe)}else t.texImage2D(s.TEXTURE_2D,0,pe,we,B,fe);O(A)&&A.mipmapsAutoUpdate===!0&&C(Se),Pe.__version=be.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function pn(D,A,ie){if(A.image.length!==6)return;const Se=Tt(D,A),me=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+ie);const be=r.get(me);if(me.version!==be.__version||Se===!0){t.activeTexture(s.TEXTURE0+ie);const Pe=xt.getPrimaries(xt.workingColorSpace),de=A.colorSpace===Pr?null:xt.getPrimaries(A.colorSpace),fe=A.colorSpace===Pr||Pe===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const we=A.isCompressedTexture||A.image[0].isCompressedTexture,B=A.image[0]&&A.image[0].isDataTexture,pe=[];for(let Oe=0;Oe<6;Oe++)!we&&!B?pe[Oe]=P(A.image[Oe],!0,o.maxCubemapSize):pe[Oe]=B?A.image[Oe].image:A.image[Oe],pe[Oe]=Je(A,pe[Oe]);const he=pe[0],Re=c.convert(A.format,A.colorSpace),Te=c.convert(A.type);let Ce=L(A.internalFormat,Re,Te,A.normalized,A.colorSpace);const Ke=A.isVideoTexture!==!0,ct=be.__version===void 0||Se===!0,ye=me.dataReady;let Qe=R(A,he);Mt(s.TEXTURE_CUBE_MAP,A);let st;if(A.isDepthTexture){if(Ce=E(A.format===Dr,A.type),ct)if(Ke)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ce,he.width,he.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Ce,he.width,he.height,0,Re,Te,null)}else if(we){Ke&&ct&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Qe,Ce,he.width,he.height);for(let Oe=0;Oe<6;Oe++){st=pe[Oe].mipmaps;for(let vt=0;vt<st.length;vt++){const Xt=st[vt];A.format!==Bi?Re!==null?Ke?ye&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,vt,0,0,Xt.width,Xt.height,Re,Xt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,vt,Ce,Xt.width,Xt.height,0,Xt.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,vt,0,0,Xt.width,Xt.height,Re,Te,Xt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,vt,Ce,Xt.width,Xt.height,0,Re,Te,Xt.data)}}}else{if(st=A.mipmaps,Ke&&ct){st.length>0&&Qe++;const Oe=nt(pe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Qe,Ce,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(B){Ke?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,pe[Oe].width,pe[Oe].height,Re,Te,pe[Oe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Ce,pe[Oe].width,pe[Oe].height,0,Re,Te,pe[Oe].data);for(let vt=0;vt<st.length;vt++){const $n=st[vt].image[Oe].image;Ke?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,vt+1,0,0,$n.width,$n.height,Re,Te,$n.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,vt+1,Ce,$n.width,$n.height,0,Re,Te,$n.data)}}else{Ke?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,Re,Te,pe[Oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Ce,Re,Te,pe[Oe]);for(let vt=0;vt<st.length;vt++){const Xt=st[vt];Ke?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,vt+1,0,0,Re,Te,Xt.image[Oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,vt+1,Ce,Re,Te,Xt.image[Oe])}}}O(A)&&A.mipmapsAutoUpdate===!0&&C(s.TEXTURE_CUBE_MAP),be.__version=me.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Ft(D,A,ie,Se,me,be){const Pe=c.convert(ie.format,ie.colorSpace),de=c.convert(ie.type),fe=L(ie.internalFormat,Pe,de,ie.normalized,ie.colorSpace),we=r.get(A),B=r.get(ie);if(B.__renderTarget=A,!we.__hasExternalTextures){const pe=Math.max(1,A.width>>be),he=Math.max(1,A.height>>be);me===s.TEXTURE_3D||me===s.TEXTURE_2D_ARRAY?t.texImage3D(me,be,fe,pe,he,A.depth,0,Pe,de,null):t.texImage2D(me,be,fe,pe,he,0,Pe,de,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),Le(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Se,me,B.__webglTexture,0,Dt(A)):(me===s.TEXTURE_2D||me>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Se,me,B.__webglTexture,be),t.bindFramebuffer(s.FRAMEBUFFER,null)}function kn(D,A,ie){if(s.bindRenderbuffer(s.RENDERBUFFER,D),A.depthBuffer){const Se=A.depthTexture,me=Se&&Se.isDepthTexture?Se.type:null,be=E(A.stencilBuffer,me),Pe=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Le(A)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Dt(A),be,A.width,A.height):ie?s.renderbufferStorageMultisample(s.RENDERBUFFER,Dt(A),be,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,be,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Pe,s.RENDERBUFFER,D)}else{const Se=A.textures;for(let me=0;me<Se.length;me++){const be=Se[me],Pe=c.convert(be.format,be.colorSpace),de=c.convert(be.type),fe=L(be.internalFormat,Pe,de,be.normalized,be.colorSpace);Le(A)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Dt(A),fe,A.width,A.height):ie?s.renderbufferStorageMultisample(s.RENDERBUFFER,Dt(A),fe,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,fe,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function zt(D,A,ie){const Se=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const me=r.get(A.depthTexture);me.__renderTarget=A;const be=Se?A.depthTexture.image[0]:A.depthTexture.image;(!me.__webglTexture||be.width!==A.width||be.height!==A.height)&&(be.width=A.width,be.height=A.height,A.depthTexture.needsUpdate=!0),Se?_e(A.depthTexture,0):ge(A.depthTexture,0);const Pe=me.__webglTexture,de=Dt(A),fe=Se?s.TEXTURE_CUBE_MAP_POSITIVE_X+ie:s.TEXTURE_2D,we=A.depthTexture.format===Dr?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===Lr)Le(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,we,fe,Pe,0,de):s.framebufferTexture2D(s.FRAMEBUFFER,we,fe,Pe,0);else if(A.depthTexture.format===Dr)Le(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,we,fe,Pe,0,de):s.framebufferTexture2D(s.FRAMEBUFFER,we,fe,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function sn(D){const A=r.get(D),ie=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){const Se=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Se){const me=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Se.removeEventListener("dispose",me)};Se.addEventListener("dispose",me),A.__depthDisposeCallback=me}A.__boundDepthTexture=Se}if(D.depthTexture&&!A.__autoAllocateDepthBuffer)if(ie)for(let Se=0;Se<6;Se++)zt(A.__webglFramebuffer[Se],D,Se);else D.texture.mipmaps.length>0?zt(A.__webglFramebuffer[0],D,0):zt(A.__webglFramebuffer,D,0);else if(ie){A.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[Se]),A.__webglDepthbuffer[Se]===void 0)A.__webglDepthbuffer[Se]=s.createRenderbuffer(),kn(A.__webglDepthbuffer[Se],D,!1);else{const me=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=A.__webglDepthbuffer[Se];s.bindRenderbuffer(s.RENDERBUFFER,be),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,be)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),kn(A.__webglDepthbuffer,D,!1);else{const me=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,be),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,be)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Tn(D,A,ie){const Se=r.get(D);A!==void 0&&Ft(Se.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ie!==void 0&&sn(D)}function Dn(D){const A=D.texture,ie=r.get(D),Se=r.get(A);D.addEventListener("dispose",W),V(D);const me=D.textures,be=D.isWebGLCubeRenderTarget===!0,Pe=me.length>1;if(Pe||(Se.__webglTexture===void 0&&(Se.__webglTexture=s.createTexture()),Se.__version=A.version,u.memory.textures++),be){ie.__webglFramebuffer=[];for(let de=0;de<6;de++)if(A.mipmaps.length>0){ie.__webglFramebuffer[de]=[];for(let fe=0;fe<A.mipmaps.length;fe++)ie.__webglFramebuffer[de][fe]=s.createFramebuffer()}else ie.__webglFramebuffer[de]=s.createFramebuffer()}else{if(A.mipmaps.length>0){ie.__webglFramebuffer=[];for(let de=0;de<A.mipmaps.length;de++)ie.__webglFramebuffer[de]=s.createFramebuffer()}else ie.__webglFramebuffer=s.createFramebuffer();if(Pe)for(let de=0,fe=me.length;de<fe;de++){const we=r.get(me[de]);we.__webglTexture===void 0&&(we.__webglTexture=s.createTexture(),u.memory.textures++)}if(D.samples>0&&Le(D)===!1){ie.__webglMultisampledFramebuffer=s.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let de=0;de<me.length;de++){const fe=me[de];ie.__webglColorRenderbuffer[de]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ie.__webglColorRenderbuffer[de]);const we=c.convert(fe.format,fe.colorSpace),B=c.convert(fe.type),pe=L(fe.internalFormat,we,B,fe.normalized,fe.colorSpace,D.isXRRenderTarget===!0),he=Dt(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,he,pe,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,ie.__webglColorRenderbuffer[de])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(ie.__webglDepthRenderbuffer=s.createRenderbuffer(),kn(ie.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(be){t.bindTexture(s.TEXTURE_CUBE_MAP,Se.__webglTexture),Mt(s.TEXTURE_CUBE_MAP,A);for(let de=0;de<6;de++)if(A.mipmaps.length>0)for(let fe=0;fe<A.mipmaps.length;fe++)Ft(ie.__webglFramebuffer[de][fe],D,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,fe);else Ft(ie.__webglFramebuffer[de],D,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);O(A)?C(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let de=0,fe=me.length;de<fe;de++){const we=me[de],B=r.get(we);let pe=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(pe=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(pe,B.__webglTexture),Mt(pe,we),Ft(ie.__webglFramebuffer,D,we,s.COLOR_ATTACHMENT0+de,pe,0),O(we)&&C(pe)}t.unbindTexture()}else{let de=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(de=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(de,Se.__webglTexture),Mt(de,A),A.mipmaps.length>0)for(let fe=0;fe<A.mipmaps.length;fe++)Ft(ie.__webglFramebuffer[fe],D,A,s.COLOR_ATTACHMENT0,de,fe);else Ft(ie.__webglFramebuffer,D,A,s.COLOR_ATTACHMENT0,de,0);O(A)?C(de):A.mipmaps.length>0&&s.texParameteri(de,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&sn(D)}function Z(D){const A=D.textures;for(let ie=0,Se=A.length;ie<Se;ie++){const me=A[ie];if(O(me)&&me.mipmapsAutoUpdate===!0){const be=U(D),Pe=r.get(me).__webglTexture;t.bindTexture(be,Pe),C(be),t.unbindTexture()}}}const Ln=[];function Lt(D){if(D.samples>0){if(Le(D)===!1){const A=D.textures,ie=D.width,Se=D.height;let me=s.COLOR_BUFFER_BIT;const be=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=r.get(D),de=A.length>1;if(de)for(let we=0;we<A.length;we++)t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let we=0;we<A.length;we++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(me|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(me|=s.STENCIL_BUFFER_BIT)),de){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[we]);const B=r.get(A[we]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,B,0)}s.blitFramebuffer(0,0,ie,Se,0,0,ie,Se,me,s.NEAREST),m===!0&&(Ln.length=0,Ln.push(s.COLOR_ATTACHMENT0+we),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ln.push(be),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ln))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),de)for(let we=0;we<A.length;we++){t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[we]);const B=r.get(A[we]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,B,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&m){const A=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Dt(D){return Math.min(o.maxSamples,D.samples)}function Le(D){const A=r.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Zt(D){const A=u.render.frame;_.get(D)!==A&&(_.set(D,A),D.update())}function Je(D,A){const ie=D.colorSpace,Se=D.format,me=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ie!==Yl&&ie!==Pr&&(xt.getTransfer(ie)===Nt?(Se!==Bi||me!==ii)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):bt("WebGLTextures: Unsupported texture color space:",ie)),A}function nt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(p.width=D.naturalWidth||D.width,p.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(p.width=D.displayWidth,p.height=D.displayHeight):(p.width=D.width,p.height=D.height),p}this.allocateTextureUnit=Ne,this.resetTextureUnits=J,this.getTextureUnits=I,this.setTextureUnits=se,this.setTexture2D=ge,this.setTexture2DArray=Ee,this.setTexture3D=Ue,this.setTextureCube=_e,this.rebindTextures=Tn,this.setupRenderTarget=Dn,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=sn,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=Le,this.dispose=te}function _1(s,e){function t(r,o=Pr){let c;const u=xt.getTransfer(o);if(r===ii)return s.UNSIGNED_BYTE;if(r===dd)return s.UNSIGNED_SHORT_4_4_4_4;if(r===fd)return s.UNSIGNED_SHORT_5_5_5_1;if(r===bg)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===Cg)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===wg)return s.BYTE;if(r===Ag)return s.SHORT;if(r===$a)return s.UNSIGNED_SHORT;if(r===hd)return s.INT;if(r===Hi)return s.UNSIGNED_INT;if(r===ki)return s.FLOAT;if(r===Gi)return s.HALF_FLOAT;if(r===Rg)return s.ALPHA;if(r===Pg)return s.RGB;if(r===Bi)return s.RGBA;if(r===Lr)return s.DEPTH_COMPONENT;if(r===Dr)return s.DEPTH_STENCIL;if(r===Ng)return s.RED;if(r===pd)return s.RED_INTEGER;if(r===os)return s.RG;if(r===md)return s.RG_INTEGER;if(r===gd)return s.RGBA_INTEGER;if(r===Ol||r===kl||r===Bl||r===zl)if(u===Nt)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===Ol)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===kl)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Bl)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===zl)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===Ol)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===kl)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Bl)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===zl)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ah||r===bh||r===Ch||r===Rh)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===Ah)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===bh)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ch)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Rh)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ph||r===Nh||r===Dh||r===Lh||r===Ih||r===Xl||r===Uh)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===Ph||r===Nh)return u===Nt?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===Dh)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(r===Lh)return c.COMPRESSED_R11_EAC;if(r===Ih)return c.COMPRESSED_SIGNED_R11_EAC;if(r===Xl)return c.COMPRESSED_RG11_EAC;if(r===Uh)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Fh||r===Oh||r===kh||r===Bh||r===zh||r===Hh||r===Gh||r===Vh||r===Wh||r===Xh||r===qh||r===Yh||r===Kh||r===$h)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===Fh)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Oh)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===kh)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Bh)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===zh)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Hh)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Gh)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Vh)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Wh)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Xh)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===qh)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Yh)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Kh)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===$h)return u===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Zh||r===Qh||r===Jh)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===Zh)return u===Nt?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Qh)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Jh)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===jh||r===ed||r===ql||r===td)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===jh)return c.COMPRESSED_RED_RGTC1_EXT;if(r===ed)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ql)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===td)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Js?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const v1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x1=`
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

}`;class y1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new Vg(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new ls({vertexShader:v1,fragmentShader:x1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ar(new Jl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class S1 extends Fr{constructor(e,t){super();const r=this;let o=null,c=1,u=null,d="local-floor",m=1,p=null,_=null,y=null,g=null,S=null,T=null;const N=typeof XRWebGLBinding<"u",x=new y1,v={},P=t.getContextAttributes();let O=null,C=null;const U=[],L=[],E=new rt;let R=null,V=null;const G=new Si;G.viewport=new Kt;const F=new Si;F.viewport=new Kt;const W=[G,F],j=new Nx;let H=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let ge=U[oe];return ge===void 0&&(ge=new Yu,U[oe]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(oe){let ge=U[oe];return ge===void 0&&(ge=new Yu,U[oe]=ge),ge.getGripSpace()},this.getHand=function(oe){let ge=U[oe];return ge===void 0&&(ge=new Yu,U[oe]=ge),ge.getHandSpace()};function z(oe){const ge=L.indexOf(oe.inputSource);if(ge===-1)return;const Ee=U[ge];Ee!==void 0&&(Ee.update(oe.inputSource,oe.frame,p||u),Ee.dispatchEvent({type:oe.type,data:oe.inputSource}))}function Y(){o.removeEventListener("select",z),o.removeEventListener("selectstart",z),o.removeEventListener("selectend",z),o.removeEventListener("squeeze",z),o.removeEventListener("squeezestart",z),o.removeEventListener("squeezeend",z),o.removeEventListener("end",Y),o.removeEventListener("inputsourceschange",Q);for(let oe=0;oe<U.length;oe++){const ge=L[oe];ge!==null&&(L[oe]=null,U[oe].disconnect(ge))}H=null,te=null,x.reset();for(const oe in v)delete v[oe];if(e.setRenderTarget(O),S=null,g=null,y=null,o=null,C=null,Ne.stop(),r.isPresenting=!1,e.setPixelRatio(R),e.setSize(E.width,E.height,!1),V!==null){const oe=V.camera;oe.fov=V.fov,oe.zoom=V.zoom,oe.updateProjectionMatrix(),V=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){c=oe,r.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){d=oe,r.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(oe){p=oe},this.getBaseLayer=function(){return g!==null?g:S},this.getBinding=function(){return y===null&&N&&(y=new XRWebGLBinding(o,t)),y},this.getFrame=function(){return T},this.getSession=function(){return o},this.setSession=async function(oe){if(o=oe,o!==null){if(O=e.getRenderTarget(),o.addEventListener("select",z),o.addEventListener("selectstart",z),o.addEventListener("selectend",z),o.addEventListener("squeeze",z),o.addEventListener("squeezestart",z),o.addEventListener("squeezeend",z),o.addEventListener("end",Y),o.addEventListener("inputsourceschange",Q),P.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(E),N&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Ue=null,_e=null;P.depth&&(_e=P.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=P.stencil?Dr:Lr,Ue=P.stencil?Js:Hi);const ze={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:c};y=this.getBinding(),g=y.createProjectionLayer(ze),o.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),C=new zi(g.textureWidth,g.textureHeight,{format:Bi,type:ii,depthTexture:new js(g.textureWidth,g.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:P.stencil,colorSpace:e.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{const Ee={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:c};S=new XRWebGLLayer(o,t,Ee),o.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),C=new zi(S.framebufferWidth,S.framebufferHeight,{format:Bi,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1,storeMultisampledDepthBuffer:S.ignoreDepthValues===!1,storeMultisampledStencilBuffer:S.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(m),p=null,u=await o.requestReferenceSpace(d),Ne.setContext(o),Ne.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Q(oe){for(let ge=0;ge<oe.removed.length;ge++){const Ee=oe.removed[ge],Ue=L.indexOf(Ee);Ue>=0&&(L[Ue]=null,U[Ue].disconnect(Ee))}for(let ge=0;ge<oe.added.length;ge++){const Ee=oe.added[ge];let Ue=L.indexOf(Ee);if(Ue===-1){for(let ze=0;ze<U.length;ze++)if(ze>=L.length){L.push(Ee),Ue=ze;break}else if(L[ze]===null){L[ze]=Ee,Ue=ze;break}if(Ue===-1)break}const _e=U[Ue];_e&&_e.connect(Ee)}}function K(oe,ge){ge===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(ge.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(o===null)return;let ge=oe.near,Ee=oe.far;x.texture!==null&&(x.depthNear>0&&(ge=x.depthNear),x.depthFar>0&&(Ee=x.depthFar)),j.near=F.near=G.near=ge,j.far=F.far=G.far=Ee,(H!==j.near||te!==j.far)&&(o.updateRenderState({depthNear:j.near,depthFar:j.far}),H=j.near,te=j.far),j.layers.mask=oe.layers.mask|6,G.layers.mask=j.layers.mask&-5,F.layers.mask=j.layers.mask&-3;const Ue=oe.parent,_e=j.cameras;K(j,Ue);for(let ze=0;ze<_e.length;ze++)K(_e[ze],Ue);j.projectionMatrix.copy(G.projectionMatrix),j.projectionMatrixInverse.copy(G.projectionMatrixInverse),V===null&&oe.isPerspectiveCamera&&(V={camera:oe,fov:oe.fov,zoom:oe.zoom}),J(oe,j,Ue)};function J(oe,ge,Ee){Ee===null?oe.matrix.copy(ge.matrixWorld):(oe.matrix.copy(Ee.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(ge.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(ge.projectionMatrix),oe.projectionMatrixInverse.copy(ge.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=id*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(g===null&&S===null))return m},this.setFoveation=function(oe){m=oe,g!==null&&(g.fixedFoveation=oe),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=oe)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(j)},this.getCameraTexture=function(oe){return v[oe]};let I=null;function se(oe,ge){if(_=ge.getViewerPose(p||u),T=ge,_!==null){const Ee=_.views;S!==null&&(e.setRenderTargetFramebuffer(C,S.framebuffer),e.setRenderTarget(C));let Ue=!1;Ee.length!==j.cameras.length&&(j.cameras.length=0,Ue=!0);for(let je=0;je<Ee.length;je++){const Mt=Ee[je];let Tt=null;if(S!==null)Tt=S.getViewport(Mt);else{const tn=y.getViewSubImage(g,Mt);Tt=tn.viewport,je===0&&(e.setRenderTargetTextures(C,tn.colorTexture,tn.depthStencilTexture),e.setRenderTarget(C))}let dt=W[je];dt===void 0&&(dt=new Si,dt.layers.enable(je),dt.viewport=new Kt,W[je]=dt),dt.matrix.fromArray(Mt.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(Mt.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),je===0&&(j.matrix.copy(dt.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),Ue===!0&&j.cameras.push(dt)}const _e=o.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&N){y=r.getBinding();const je=y.getDepthInformation(Ee[0]);je&&je.isValid&&je.texture&&x.init(je,o.renderState)}if(_e&&_e.includes("camera-access")&&N){e.state.unbindTexture(),y=r.getBinding();for(let je=0;je<Ee.length;je++){const Mt=Ee[je].camera;if(Mt){let Tt=v[Mt];Tt||(Tt=new Vg,v[Mt]=Tt);const dt=y.getCameraImage(Mt);Tt.sourceTexture=dt}}}}for(let Ee=0;Ee<U.length;Ee++){const Ue=L[Ee],_e=U[Ee];Ue!==null&&_e!==void 0&&_e.update(Ue,ge,p||u)}I&&I(oe,ge),ge.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ge}),T=null}const Ne=new Kg;Ne.setAnimationLoop(se),this.setAnimationLoop=function(oe){I=oe},this.dispose=function(){}}}const E1=new Wt,r0=new lt;r0.set(-1,0,0,0,1,0,0,0,1);function M1(s,e){function t(x,v){x.matrixAutoUpdate===!0&&x.updateMatrix(),v.value.copy(x.matrix)}function r(x,v){v.color.getRGB(x.fogColor.value,Wg(s)),v.isFog?(x.fogNear.value=v.near,x.fogFar.value=v.far):v.isFogExp2&&(x.fogDensity.value=v.density)}function o(x,v,P,O,C){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?c(x,v):v.isMeshLambertMaterial?(c(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(c(x,v),y(x,v)):v.isMeshPhongMaterial?(c(x,v),_(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(c(x,v),g(x,v),v.isMeshPhysicalMaterial&&S(x,v,C)):v.isMeshMatcapMaterial?(c(x,v),T(x,v)):v.isMeshDepthMaterial?c(x,v):v.isMeshDistanceMaterial?(c(x,v),N(x,v)):v.isMeshNormalMaterial?c(x,v):v.isLineBasicMaterial?(u(x,v),v.isLineDashedMaterial&&d(x,v)):v.isPointsMaterial?m(x,v,P,O):v.isSpriteMaterial?p(x,v):v.isShadowMaterial?(x.color.value.copy(v.color),x.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function c(x,v){x.opacity.value=v.opacity,v.color&&x.diffuse.value.copy(v.color),v.emissive&&x.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(x.map.value=v.map,t(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.bumpMap&&(x.bumpMap.value=v.bumpMap,t(v.bumpMap,x.bumpMapTransform),x.bumpScale.value=v.bumpScale,v.side===Kn&&(x.bumpScale.value*=-1)),v.normalMap&&(x.normalMap.value=v.normalMap,t(v.normalMap,x.normalMapTransform),x.normalScale.value.copy(v.normalScale),v.side===Kn&&x.normalScale.value.negate()),v.displacementMap&&(x.displacementMap.value=v.displacementMap,t(v.displacementMap,x.displacementMapTransform),x.displacementScale.value=v.displacementScale,x.displacementBias.value=v.displacementBias),v.emissiveMap&&(x.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,x.emissiveMapTransform)),v.specularMap&&(x.specularMap.value=v.specularMap,t(v.specularMap,x.specularMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest);const P=e.get(v),O=P.envMap,C=P.envMapRotation;O&&(x.envMap.value=O,x.envMapRotation.value.setFromMatrix4(E1.makeRotationFromEuler(C)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(r0),x.reflectivity.value=v.reflectivity,x.ior.value=v.ior,x.refractionRatio.value=v.refractionRatio),v.lightMap&&(x.lightMap.value=v.lightMap,x.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,x.lightMapTransform)),v.aoMap&&(x.aoMap.value=v.aoMap,x.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,x.aoMapTransform))}function u(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,v.map&&(x.map.value=v.map,t(v.map,x.mapTransform))}function d(x,v){x.dashSize.value=v.dashSize,x.totalSize.value=v.dashSize+v.gapSize,x.scale.value=v.scale}function m(x,v,P,O){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.size.value=v.size*P,x.scale.value=O*.5,v.map&&(x.map.value=v.map,t(v.map,x.uvTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function p(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.rotation.value=v.rotation,v.map&&(x.map.value=v.map,t(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function _(x,v){x.specular.value.copy(v.specular),x.shininess.value=Math.max(v.shininess,1e-4)}function y(x,v){v.gradientMap&&(x.gradientMap.value=v.gradientMap)}function g(x,v){x.metalness.value=v.metalness,v.metalnessMap&&(x.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,x.metalnessMapTransform)),x.roughness.value=v.roughness,v.roughnessMap&&(x.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,x.roughnessMapTransform)),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)}function S(x,v,P){x.ior.value=v.ior,v.diffuseRoughness>0&&(x.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),v.sheen>0&&(x.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),x.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(x.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,x.sheenColorMapTransform)),v.sheenRoughnessMap&&(x.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,x.sheenRoughnessMapTransform))),v.clearcoat>0&&(x.clearcoat.value=v.clearcoat,x.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(x.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,x.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(x.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Kn&&x.clearcoatNormalScale.value.negate())),v.dispersion>0&&(x.dispersion.value=v.dispersion),v.retroreflectivity>0&&(x.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(x.iridescence.value=v.iridescence,x.iridescenceIOR.value=v.iridescenceIOR,x.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(x.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,x.iridescenceMapTransform)),v.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),v.transmission>0&&(x.transmission.value=v.transmission,x.transmissionSamplerMap.value=P.texture,x.transmissionSamplerSize.value.set(P.width,P.height),v.transmissionMap&&(x.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,x.transmissionMapTransform)),x.thickness.value=v.thickness,v.thicknessMap&&(x.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=v.attenuationDistance,x.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(x.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(x.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=v.specularIntensity,x.specularColor.value.copy(v.specularColor),v.specularColorMap&&(x.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,x.specularColorMapTransform)),v.specularIntensityMap&&(x.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,x.specularIntensityMapTransform))}function T(x,v){v.matcap&&(x.matcap.value=v.matcap)}function N(x,v){const P=e.get(v).light;x.referencePosition.value.setFromMatrixPosition(P.matrixWorld),x.nearDistance.value=P.shadow.camera.near,x.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function T1(s,e,t,r){let o={},c={};function u(P,O){const C=O.program;r.uniformBlockBinding(P,C,o[P.id])}function d(P,O){let C=o[P.id];C===void 0&&(T(P),C=m(P),o[P.id]=C,P.addEventListener("dispose",x));const U=O.program;r.updateUBOMapping(P,U);const L=e.render.frame;c[P.id]!==L&&(p(P),c[P.id]=L)}function m(P){const O=s.createBuffer(),C=P.__size,U=P.usage;return s.bindBuffer(s.UNIFORM_BUFFER,O),s.bufferData(s.UNIFORM_BUFFER,C,U),s.bindBuffer(s.UNIFORM_BUFFER,null),O}function p(P){const O=o[P.id],C=P.uniforms,U=P.__cache;s.bindBuffer(s.UNIFORM_BUFFER,O);for(let L=0,E=C.length;L<E;L++){const R=C[L];if(Array.isArray(R))for(let V=0,G=R.length;V<G;V++)_(R[V],L,V,U);else _(R,L,0,U)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function _(P,O,C,U){if(g(P,O,C,U)===!0){const L=P.__offset,E=P.value;if(Array.isArray(E)){let R=0;for(let V=0;V<E.length;V++){const G=E[V],F=N(G,!0);y(G,P.__data,R),R+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else y(E,P.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,L,P.__data)}}function y(P,O,C){typeof P=="number"||typeof P=="boolean"?O[C]=P:P.isMatrix3?(O[C]=P.elements[0],O[C+1]=P.elements[1],O[C+2]=P.elements[2],O[C+3]=0,O[C+4]=P.elements[3],O[C+5]=P.elements[4],O[C+6]=P.elements[5],O[C+7]=0,O[C+8]=P.elements[6],O[C+9]=P.elements[7],O[C+10]=P.elements[8],O[C+11]=0):ArrayBuffer.isView(P)?O.set(P.subarray(0,O.length-C),C):P.toArray(O,C)}function g(P,O,C,U){const L=P.value,E=O+"_"+C;if(Array.isArray(L)){U[E]===void 0&&(U[E]=[]);const R=U[E];let V=!1;for(let G=0;G<L.length;G++)S(L[G],R,G)===!0&&(V=!0);return V}return S(L,U,E)}function S(P,O,C){if(O[C]===void 0)return typeof P=="number"||typeof P=="boolean"?O[C]=P:ArrayBuffer.isView(P)?O[C]=P.slice():O[C]=P.clone(),!0;{const U=O[C];if(typeof P=="number"||typeof P=="boolean"){if(U!==P)return O[C]=P,!0}else{if(ArrayBuffer.isView(P))return!0;if(U.equals(P)===!1)return U.copy(P),!0}}return!1}function T(P){const O=P.uniforms;let C=0;const U=16;for(let E=0,R=O.length;E<R;E++){const V=Array.isArray(O[E])?O[E]:[O[E]];for(let G=0,F=V.length;G<F;G++){const W=V[G],j=Array.isArray(W.value)?W.value:[W.value],H=Array.isArray(O[E])||Array.isArray(W.value);let te=C;for(let Y=0,Q=j.length;Y<Q;Y++){const K=j[Y],J=N(K,H),I=C%U,se=I%J.boundary,Ne=I+se;C+=se,Ne!==0&&U-Ne<J.storage&&(C+=U-Ne),Y===0&&(te=C),C+=J.storage}const z=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new z((C-te)/Float32Array.BYTES_PER_ELEMENT),W.__offset=te}}const L=C%U;return L>0&&(C+=U-L),P.__size=C,P.__cache={},this}function N(P,O){const C={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(C.boundary=4,C.storage=4):P.isVector2?(C.boundary=8,C.storage=8):P.isVector3||P.isColor?(C.boundary=16,C.storage=12):P.isVector4?(C.boundary=16,C.storage=16):P.isMatrix3?(C.boundary=16,C.storage=48):P.isMatrix4?(C.boundary=16,C.storage=64):P.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(P)?(C.boundary=16,C.storage=P.byteLength):ot("WebGLRenderer: Unsupported uniform value type.",P),O===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function x(P){const O=P.target;O.removeEventListener("dispose",x),s.deleteBuffer(o[O.id]),delete o[O.id],delete c[O.id]}function v(){for(const P in o)s.deleteBuffer(o[P]);o={},c={}}return{bind:u,update:d,dispose:v}}const w1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Fi=null;function A1(){return Fi===null&&(Fi=new xx(w1,16,16,os,Gi),Fi.name="DFG_LUT",Fi.minFilter=Yn,Fi.magFilter=Yn,Fi.wrapS=ir,Fi.wrapT=ir,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}class b1{constructor(e={}){const{canvas:t=Wv(),context:r=null,depth:o=!0,stencil:c=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:y=!1,reversedDepthBuffer:g=!1,outputBufferType:S=ii}=e;this.isWebGLRenderer=!0;let T;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=r.getContextAttributes().alpha}else T=u;const N=S,x=new Set([gd,md,pd]),v=new Set([ii,Hi,$a,Js,dd,fd]),P=new Uint32Array(4),O=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]};let U=null,L=null;const E=[],R=[];let V=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const G=this;let F=!1,W=null,j=null,H=null,te=null;this._outputColorSpace=ni;let z=0,Y=0,Q=null,K=-1,J=null;const I=new Kt,se=new Kt;let Ne=null;const oe=new yt(0);let ge=0,Ee=t.width,Ue=t.height,_e=1,ze=null,St=null;const je=new Kt(0,0,Ee,Ue),Mt=new Kt(0,0,Ee,Ue);let Tt=!1;const dt=new Qa,tn=new Ed;let $t=!1,pn=!1;const Ft=new Wt,kn=new ae,zt=new Kt,sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Tn=!1;function Dn(){return Q===null?_e:1}let Z=r;function Ln(b,X){return t.getContext(b,X)}let Lt,Dt,Le,Zt,Je,nt,D,A,ie,Se,me,be,Pe,de,fe,we,B,pe,he,Re,Te,Ce,Ke;try{const b={alpha:!0,depth:o,stencil:c,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:_,failIfMajorPerformanceCaveat:y};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${cd}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),Z===null){const X="webgl2";if(Z=Ln(X,b),Z===null)throw Ln(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ct()}catch(b){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),bt("WebGLRenderer: "+b.message),b}function ct(){Lt=new PE(Z),Lt.init(),Te=new _1(Z,Lt),Dt=new xE(Z,Lt,e,Te),Le=new m1(Z,Lt),Dt.reversedDepthBuffer&&g&&Le.buffers.depth.setReversed(!0),j=Z.createFramebuffer(),H=Z.createFramebuffer(),te=Z.createFramebuffer(),Zt=new LE(Z),Je=new t1,nt=new g1(Z,Lt,Le,Je,Dt,Te,Zt),D=new RE(G),A=new Ux(Z),Ce=new _E(Z,A),ie=new NE(Z,A,Zt,Ce),Se=new UE(Z,ie,A,Ce,Zt),pe=new IE(Z,Dt,nt),fe=new yE(Je),me=new e1(G,D,Lt,Dt,Ce,fe),be=new M1(G,Je),Pe=new i1,de=new c1(Lt),B=new gE(G,D,Le,Se,T,m),we=new p1(G,Se,Dt),Ke=new T1(Z,Zt,Dt,Le),he=new vE(Z,Lt,Zt),Re=new DE(Z,Lt,Zt),Zt.programs=me.programs,G.capabilities=Dt,G.extensions=Lt,G.properties=Je,G.renderLists=Pe,G.shadowMap=we,G.state=Le,G.info=Zt}N!==ii&&(V=new OE(N,t.width,t.height,d,o,c));const ye=new S1(G,Z);this.xr=ye,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const b=Lt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Lt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(b){b!==void 0&&(_e=b,this.setSize(Ee,Ue,!1))},this.getSize=function(b){return b.set(Ee,Ue)},this.setSize=function(b,X,le=!0){if(ye.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=b,Ue=X,t.width=Math.floor(b*_e),t.height=Math.floor(X*_e),le===!0&&(t.style.width=b+"px",t.style.height=X+"px"),V!==null&&V.setSize(t.width,t.height),this.setViewport(0,0,b,X)},this.getDrawingBufferSize=function(b){return b.set(Ee*_e,Ue*_e).floor()},this.setDrawingBufferSize=function(b,X,le){Ee=b,Ue=X,_e=le,t.width=Math.floor(b*le),t.height=Math.floor(X*le),this.setViewport(0,0,b,X)},this.setEffects=function(b){if(N===ii){bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let X=0;X<b.length;X++)if(b[X].isOutputPass===!0){ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(je)},this.setViewport=function(b,X,le,ne){b.isVector4?je.set(b.x,b.y,b.z,b.w):je.set(b,X,le,ne),Le.viewport(I.copy(je).multiplyScalar(Dn()).round())},this.getScissor=function(b){return b.copy(Mt)},this.setScissor=function(b,X,le,ne){b.isVector4?Mt.set(b.x,b.y,b.z,b.w):Mt.set(b,X,le,ne),Le.scissor(se.copy(Mt).multiplyScalar(Dn()).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(b){Le.setScissorTest(Tt=b)},this.setOpaqueSort=function(b){ze=b},this.setTransparentSort=function(b){St=b},this.getClearColor=function(b){return b.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(b=!0,X=!0,le=!0){let ne=0;if(b){let ee=!1;if(Q!==null){const Ie=Q.texture.format;ee=x.has(Ie)}if(ee){const Ie=Q.texture.type,He=v.has(Ie),De=B.getClearColor(),Fe=B.getClearAlpha(),Ve=De.r,it=De.g,ut=De.b;He?(P[0]=Ve,P[1]=it,P[2]=ut,P[3]=Fe,Z.clearBufferuiv(Z.COLOR,0,P)):(O[0]=Ve,O[1]=it,O[2]=ut,O[3]=Fe,Z.clearBufferiv(Z.COLOR,0,O))}else ne|=Z.COLOR_BUFFER_BIT}X&&(ne|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(ne|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&Z.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),W=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),B.dispose(),Pe.dispose(),de.dispose(),nt.dispose(),Je.dispose(),D.dispose(),Se.dispose(),ie.dispose(),Ce.dispose(),Ke.dispose(),me.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",io),ye.removeEventListener("sessionend",Ai),bi.stop()};function Qe(b){b.preventDefault(),um("WebGLRenderer: Context Lost."),F=!0}function st(){um("WebGLRenderer: Context Restored."),F=!1;const b=Zt.autoReset,X=we.enabled,le=we.autoUpdate,ne=we.needsUpdate,ee=we.type;ct(),Zt.autoReset=b,we.enabled=X,we.autoUpdate=le,we.needsUpdate=ne,we.type=ee}function Oe(b){bt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function vt(b){const X=b.target;X.removeEventListener("dispose",vt),Xt(X)}function Xt(b){$n(b),Je.remove(b)}function $n(b){const X=Je.get(b).programs;X!==void 0&&(X.forEach(function(le){me.releaseProgram(le)}),b.isShaderMaterial&&me.releaseShaderCache(b))}this.renderBufferDirect=function(b,X,le,ne,ee,Ie){X===null&&(X=sn);const He=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,De=aa(b,X,le,ne,ee);Le.setMaterial(ne,He);let Fe=le.index,Ve=1;if(ne.wireframe===!0){if(Fe=ie.getWireframeAttribute(le),Fe===void 0)return;Ve=2}const it=le.drawRange,ut=le.attributes.position;let We=it.start*Ve,pt=(it.start+it.count)*Ve;Ie!==null&&(We=Math.max(We,Ie.start*Ve),pt=Math.min(pt,(Ie.start+Ie.count)*Ve)),Fe!==null?(We=Math.max(We,0),pt=Math.min(pt,Fe.count)):ut!=null&&(We=Math.max(We,0),pt=Math.min(pt,ut.count));const Gt=pt-We;if(Gt<0||Gt===1/0)return;Ce.setup(ee,ne,De,le,Fe);let Pt,Ct=he;if(Fe!==null&&(Pt=A.get(Fe),Ct=Re,Ct.setIndex(Pt)),ee.isMesh)ne.wireframe===!0?(Le.setLineWidth(ne.wireframeLinewidth*Dn()),Ct.setMode(Z.LINES)):Ct.setMode(Z.TRIANGLES);else if(ee.isLine){let Qt=ne.linewidth;Qt===void 0&&(Qt=1),Le.setLineWidth(Qt*Dn()),ee.isLineSegments?Ct.setMode(Z.LINES):ee.isLineLoop?Ct.setMode(Z.LINE_LOOP):Ct.setMode(Z.LINE_STRIP)}else ee.isPoints?Ct.setMode(Z.POINTS):ee.isSprite&&Ct.setMode(Z.TRIANGLES);if(ee.isBatchedMesh)if(Lt.get("WEBGL_multi_draw"))Ct.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const Qt=ee._multiDrawStarts,Xe=ee._multiDrawCounts,an=ee._multiDrawCount,$e=Fe?A.get(Fe).bytesPerElement:1,Ci=Je.get(ne).currentProgram.getUniforms();for(let on=0;on<an;on++)Ci.setValue(Z,"_gl_DrawID",on),Ct.render(Qt[on]/$e,Xe[on])}else if(ee.isInstancedMesh)Ct.renderInstances(We,Gt,ee.count);else if(le.isInstancedBufferGeometry){const Qt=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Xe=Math.min(le.instanceCount,Qt);Ct.renderInstances(We,Gt,Xe)}else Ct.render(We,Gt)};function cs(b,X,le,ne){W!==null&&b.isNodeMaterial&&W.setObject(ne,b),$t===!0&&fe.setState(b,le,!1),b.transparent===!0&&b.side===qn&&b.forceSinglePass===!1?(b.side=Kn,b.needsUpdate=!0,kr(b,X,ne),b.side=as,b.needsUpdate=!0,kr(b,X,ne),b.side=qn):kr(b,X,ne)}this.compile=function(b,X,le=null){le===null&&(le=b),W!==null&&W.renderStart(b,X,le),L=de.get(le),L.init(X),R.push(L),le.traverseVisible(function(ee){ee.isLight&&ee.layers.test(X.layers)&&(L.pushLight(ee),ee.castShadow&&L.pushShadow(ee))}),b!==le&&b.traverseVisible(function(ee){ee.isLight&&ee.layers.test(X.layers)&&(L.pushLight(ee),ee.castShadow&&L.pushShadow(ee))}),L.setupLights(),W!==null&&W.updateLights(L.state.lightsArray),pn=this.localClippingEnabled,$t=fe.init(this.clippingPlanes,pn),$t===!0&&fe.setGlobalState(this.clippingPlanes,X),W!==null&&we.render(L.state.shadowsArray,le,X);const ne=new Set;return b.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const Ie=ee.material;if(Ie)if(Array.isArray(Ie))for(let He=0;He<Ie.length;He++){const De=Ie[He];cs(De,le,X,ee),ne.add(De)}else cs(Ie,le,X,ee),ne.add(Ie)}),L=R.pop(),W!==null&&W.renderEnd(),ne},this.compileAsync=function(b,X,le=null){const ne=this.compile(b,X,le);return new Promise(ee=>{function Ie(){if(ne.forEach(function(He){const Fe=Je.get(He).currentProgram;(Fe===void 0||Fe.isReady())&&ne.delete(He)}),ne.size===0){ee(b);return}setTimeout(Ie,10)}Lt.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let na=null;function tc(b){na&&na(b)}function io(){bi.stop()}function Ai(){bi.start()}const bi=new Kg;bi.setAnimationLoop(tc),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(b){na=b,ye.setAnimationLoop(b),b===null?bi.stop():bi.start()},ye.addEventListener("sessionstart",io),ye.addEventListener("sessionend",Ai),this.render=function(b,X){if(X!==void 0&&X.isCamera!==!0){bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;W!==null&&W.renderStart(b,X);const le=ye.enabled===!0&&ye.isPresenting===!0,ne=V!==null&&(Q===null||le)&&V.begin(G,Q);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(V===null||V.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(X),X=ye.getCamera()),b.isScene===!0&&b.onBeforeRender(G,b,X,Q),L=de.get(b,R.length),L.init(X),L.state.textureUnits=nt.getTextureUnits(),R.push(L),Ft.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?tn.setFromArrayCamera(X):dt.setFromProjectionMatrix(Ft,Ti,X.reversedDepth),pn=this.localClippingEnabled,$t=fe.init(this.clippingPlanes,pn),U=Pe.get(b,E.length),U.init(),E.push(U),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){const He=G.xr.getDepthSensingMesh();He!==null&&us(He,X,-1/0,G.sortObjects)}us(b,X,0,G.sortObjects),U.finish(),W!==null&&W.updateLights(L.state.lightsArray),G.sortObjects===!0&&U.sort(ze,St),Tn=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Tn&&B.addToRenderList(U,b),this.info.autoReset===!0&&this.info.reset(),$t===!0&&fe.beginShadows();const ee=L.state.shadowsArray;if(we.render(ee,b,X),$t===!0&&fe.endShadows(),(ne&&V.hasRenderPass())===!1){const He=U.opaque,De=U.transmissive;if(L.setupLights(),X.isArrayCamera){const Fe=X.cameras;if(De.length>0)for(let Ve=0,it=Fe.length;Ve<it;Ve++){const ut=Fe[Ve];ia(He,De,b,ut)}Tn&&B.render(b);for(let Ve=0,it=Fe.length;Ve<it;Ve++){const ut=Fe[Ve];ro(U,b,ut,ut.viewport)}}else De.length>0&&ia(He,De,b,X),Tn&&B.render(b),ro(U,b,X)}Q!==null&&Y===0&&(nt.updateMultisampleRenderTarget(Q),nt.updateRenderTargetMipmap(Q)),ne&&V.end(G),b.isScene===!0&&b.onAfterRender(G,b,X),Ce.resetDefaultState(),K=-1,J=null,R.pop(),R.length>0?(L=R[R.length-1],nt.setTextureUnits(L.state.textureUnits),$t===!0&&fe.setGlobalState(G.clippingPlanes,L.state.camera)):L=null,E.pop(),E.length>0?U=E[E.length-1]:U=null,W!==null&&W.renderEnd()};function us(b,X,le,ne){if(b.visible===!1)return;if(b.layers.test(X.layers)){if(b.isGroup)le=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(X);else if(b.isLight)L.pushLight(b),b.castShadow&&L.pushShadow(b);else if(b.isSprite){const He=X.isArrayCamera?tn:dt;if(!b.frustumCulled||b.intersectsFrustum(He)){ne&&zt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ft);const De=Se.update(b),Fe=b.material;Fe.visible&&U.push(b,De,Fe,le,zt.z,null,X)}}else if(b.isMesh||b.isLine||b.isPoints){const He=X.isArrayCamera?tn:dt;if(!b.frustumCulled||b.intersectsFrustum(He)){const De=Se.update(b),Fe=b.material;if(ne&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),zt.copy(b.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),zt.copy(De.boundingSphere.center)),zt.applyMatrix4(b.matrixWorld).applyMatrix4(Ft)),Array.isArray(Fe)){const Ve=De.groups;for(let it=0,ut=Ve.length;it<ut;it++){const We=Ve[it],pt=Fe[We.materialIndex];pt&&pt.visible&&U.push(b,De,pt,le,zt.z,We,X)}}else Fe.visible&&U.push(b,De,Fe,le,zt.z,null,X)}}}const Ie=b.children;for(let He=0,De=Ie.length;He<De;He++)us(Ie[He],X,le,ne)}function ro(b,X,le,ne){const{opaque:ee,transmissive:Ie,transparent:He}=b;L.setupLightsView(le),$t===!0&&fe.setGlobalState(G.clippingPlanes,le),ne&&Le.viewport(I.copy(ne)),ee.length>0&&Or(ee,X,le),Ie.length>0&&Or(Ie,X,le),He.length>0&&Or(He,X,le),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function ia(b,X,le,ne){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[ne.id]===void 0){const We=Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[ne.id]=new zi(1,1,{generateMipmaps:!0,type:We?Gi:ii,minFilter:Nr,samples:Math.max(4,Dt.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}const Ie=L.state.transmissionRenderTarget[ne.id],He=ne.viewport||I;Ie.setSize(He.z*G.transmissionResolutionScale,He.w*G.transmissionResolutionScale);const De=G.getRenderTarget(),Fe=G.getActiveCubeFace(),Ve=G.getActiveMipmapLevel();G.setRenderTarget(Ie),G.getClearColor(oe),ge=G.getClearAlpha(),ge<1&&G.setClearColor(16777215,.5),G.clear(),Tn&&B.render(le);const it=G.toneMapping;G.toneMapping=rr;const ut=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),L.setupLightsView(ne),$t===!0&&fe.setGlobalState(G.clippingPlanes,ne),Or(b,le,ne),nt.updateMultisampleRenderTarget(Ie),nt.updateRenderTargetMipmap(Ie),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let pt=0,Gt=X.length;pt<Gt;pt++){const Pt=X[pt],{object:Ct,geometry:Qt,material:Xe,group:an}=Pt;if(Xe.side===qn&&Ct.layers.test(ne.layers)){const $e=Xe.side;Xe.side=Kn,Xe.needsUpdate=!0,ra(Ct,le,ne,Qt,Xe,an),Xe.side=$e,Xe.needsUpdate=!0,We=!0}}We===!0&&(nt.updateMultisampleRenderTarget(Ie),nt.updateRenderTargetMipmap(Ie))}G.setRenderTarget(De,Fe,Ve),G.setClearColor(oe,ge),ut!==void 0&&(ne.viewport=ut),G.toneMapping=it}function Or(b,X,le){const ne=X.isScene===!0?X.overrideMaterial:null;for(let ee=0,Ie=b.length;ee<Ie;ee++){const He=b[ee],{object:De,geometry:Fe,group:Ve}=He;let it=He.material;it.allowOverride===!0&&ne!==null&&(it=ne),De.layers.test(le.layers)&&ra(De,X,le,Fe,it,Ve)}}function ra(b,X,le,ne,ee,Ie){W!==null&&ee.isNodeMaterial&&W.setObject(b,ee),b.onBeforeRender(G,X,le,ne,ee,Ie),b.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),ee.onBeforeRender(G,X,le,ne,b,Ie),ee.transparent===!0&&ee.side===qn&&ee.forceSinglePass===!1?(ee.side=Kn,ee.needsUpdate=!0,G.renderBufferDirect(le,X,ne,ee,b,Ie),ee.side=as,ee.needsUpdate=!0,G.renderBufferDirect(le,X,ne,ee,b,Ie),ee.side=qn):G.renderBufferDirect(le,X,ne,ee,b,Ie),b.onAfterRender(G,X,le,ne,ee,Ie)}function sa(b){let X=0;for(const le of b)le.texture!==null&&X++;return X}function kr(b,X,le){X.isScene!==!0&&(X=sn);const ne=Je.get(b),ee=L.state.lights,Ie=L.state.shadowsArray,He=ee.state.version,De=me.getParameters(b,ee.state,Ie,X,le,L.state.lightProbeGridArray),Fe=me.getProgramCacheKey(De);let Ve=ne.programs;ne.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?X.environment:null,ne.fog=X.fog;const it=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;ne.envMap=D.get(b.envMap||ne.environment,it),ne.envMapRotation=ne.environment!==null&&b.envMap===null?X.environmentRotation:b.envMapRotation,Ve===void 0&&(b.addEventListener("dispose",vt),Ve=new Map,ne.programs=Ve,ne.programVariants=new Map);let ut=Ve.get(Fe);if(ut!==void 0){if(ne.currentProgram===ut&&ne.lightsStateVersion===He)return so(b,De),ut}else De.uniforms=me.getUniforms(b),W!==null&&b.isNodeMaterial&&W.build(b,le,De),b.onBeforeCompile(De,G),ut=me.acquireProgram(De,Fe),Ve.set(Fe,ut),ne.uniforms=De.uniforms;const We=ne.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(We.clippingPlanes=fe.uniform),so(b,De),ne.needsLights=hs(b),ne.lightsStateVersion=He,ne.needsLights&&(We.ambientLightColor.value=ee.state.ambient,We.lightProbe.value=ee.state.probe,We.sunLights.value=ee.state.sun,We.sunLightShadows.value=ee.state.sunShadow,We.directionalLights.value=ee.state.directional,We.directionalLightShadows.value=ee.state.directionalShadow,We.spotLights.value=ee.state.spot,We.spotLightShadows.value=ee.state.spotShadow,We.rectAreaLights.value=ee.state.rectArea,We.ltc_1.value=ee.state.rectAreaLTC1,We.ltc_2.value=ee.state.rectAreaLTC2,We.pointLights.value=ee.state.point,We.pointLightShadows.value=ee.state.pointShadow,We.hemisphereLights.value=ee.state.hemi,We.sunShadowMatrix.value=ee.state.sunShadowMatrix,We.sunShadowCascade.value=ee.state.sunShadowCascade,We.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,We.spotLightMatrix.value=ee.state.spotLightMatrix,We.spotLightMap.value=ee.state.spotLightMap,We.pointShadowMatrix.value=ee.state.pointShadowMatrix),ne.numLightProbeGrids=sa(L.state.lightProbeGridArray),ne.currentProgram=ut,ne.uniformsList=null,ut}function nc(b,X,le,ne,ee){const Ie=Je.get(b),He=Ie.currentProgram.id+","+ne+","+ee;let De=Ie.programVariants.get(He);return De===void 0?(De=kr(b,X,le),Ie.programVariants.set(He,De)):(Ie.currentProgram=De,Ie.uniformsList=null,Ie.outputColorSpace=ne,Ie.toneMapping=ee),De}function Ht(b){if(b.uniformsList===null){const X=b.currentProgram.getUniforms();b.uniformsList=Vl.seqWithValue(X.seq,b.uniforms)}return b.uniformsList}function so(b,X){const le=Je.get(b);le.outputColorSpace=X.outputColorSpace,le.batching=X.batching,le.batchingColor=X.batchingColor,le.instancing=X.instancing,le.instancingColor=X.instancingColor,le.instancingMorph=X.instancingMorph,le.skinning=X.skinning,le.morphTargets=X.morphTargets,le.morphNormals=X.morphNormals,le.morphColors=X.morphColors,le.morphTargetsCount=X.morphTargetsCount,le.numClippingPlanes=X.numClippingPlanes,le.numIntersection=X.numClipIntersection,le.vertexAlphas=X.vertexAlphas,le.vertexTangents=X.vertexTangents,le.toneMapping=X.toneMapping}function aa(b,X,le,ne,ee){X.isScene!==!0&&(X=sn),nt.resetTextureUnits();const Ie=X.fog,He=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?X.environment:null,De=Q===null?G.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:xt.workingColorSpace,Fe=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,Ve=D.get(ne.envMap||He,Fe),it=ne.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,ut=!!le.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),We=!!le.morphAttributes.position,pt=!!le.morphAttributes.normal,Gt=!!le.morphAttributes.color;let Pt=rr;ne.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Pt=G.toneMapping);const Ct=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Qt=Ct!==void 0?Ct.length:0,Xe=Je.get(ne),an=L.state.lights;if($t===!0&&(pn===!0||b!==J)){const wt=b===J&&ne.id===K;fe.setState(ne,b,wt)}let $e=!1,Ci=!1;ne.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==an.state.version||ee.isBatchedMesh&&Xe.batching===!1||!ee.isBatchedMesh&&Xe.batching===!0||ee.isBatchedMesh&&Xe.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Xe.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Xe.instancing===!1||!ee.isInstancedMesh&&Xe.instancing===!0||ee.isSkinnedMesh&&Xe.skinning===!1||!ee.isSkinnedMesh&&Xe.skinning===!0||ee.isInstancedMesh&&Xe.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Xe.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Xe.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Xe.instancingMorph===!1&&ee.morphTexture!==null||Xe.envMap!==Ve||ne.fog===!0&&Xe.fog!==Ie||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==fe.numPlanes||Xe.numIntersection!==fe.numIntersection)||Xe.vertexAlphas!==it||Xe.vertexTangents!==ut||Xe.morphTargets!==We||Xe.morphNormals!==pt||Xe.morphColors!==Gt||Xe.morphTargetsCount!==Qt||Xe.numLightProbeGrids!==sa(L.state.lightProbeGridArray)?$e=!0:(Xe.outputColorSpace!==De||Xe.toneMapping!==Pt)&&(Ci=!0):($e=!0,Xe.__version=ne.version);let on=Xe.currentProgram;($e===!0||Ci===!0)&&(on=Ci===!0?nc(ne,X,ee,De,Pt):kr(ne,X,ee),W&&ne.isNodeMaterial&&W.onUpdateProgram(ne,on,Xe));let or=!1,hi=!1,Ri=!1;const _t=on.getUniforms(),jt=Xe.uniforms;if(Le.useProgram(on.program)&&(or=!0,hi=!0,Ri=!0),ne.id!==K&&(K=ne.id,hi=!0),or||J!==b){Le.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),_t.setValue(Z,"projectionMatrix",b.projectionMatrix),_t.setValue(Z,"viewMatrix",b.matrixWorldInverse);const It=_t.map.cameraPosition;It!==void 0&&It.setValue(Z,kn.setFromMatrixPosition(b.matrixWorld)),Dt.logarithmicDepthBuffer&&_t.setValue(Z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&_t.setValue(Z,"isOrthographic",b.isOrthographicCamera===!0),J!==b&&(J=b,hi=!0,Ri=!0)}if(Xe.needsLights&&(an.state.sunShadowMap.length>0&&_t.setValue(Z,"sunShadowMap",an.state.sunShadowMap,nt),an.state.directionalShadowMap.length>0&&_t.setValue(Z,"directionalShadowMap",an.state.directionalShadowMap,nt),an.state.spotShadowMap.length>0&&_t.setValue(Z,"spotShadowMap",an.state.spotShadowMap,nt),an.state.pointShadowMap.length>0&&_t.setValue(Z,"pointShadowMap",an.state.pointShadowMap,nt)),ee.isSkinnedMesh){_t.setOptional(Z,ee,"bindMatrix"),_t.setOptional(Z,ee,"bindMatrixInverse");const wt=ee.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),_t.setValue(Z,"boneTexture",wt.boneTexture,nt))}ee.isBatchedMesh&&(_t.setOptional(Z,ee,"batchingTexture"),_t.setValue(Z,"batchingTexture",ee._matricesTexture,nt),_t.setOptional(Z,ee,"batchingIdTexture"),_t.setValue(Z,"batchingIdTexture",ee._indirectTexture,nt),_t.setOptional(Z,ee,"batchingColorTexture"),ee._colorsTexture!==null&&_t.setValue(Z,"batchingColorTexture",ee._colorsTexture,nt));const wn=le.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&pe.update(ee,le,on),(hi||Xe.receiveShadow!==ee.receiveShadow)&&(Xe.receiveShadow=ee.receiveShadow,_t.setValue(Z,"receiveShadow",ee.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&X.environment!==null&&(jt.envMapIntensity.value=X.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=A1()),hi){if(_t.setValue(Z,"toneMappingExposure",G.toneMappingExposure),Xe.needsLights&&ao(jt,Ri),Ie&&ne.fog===!0&&be.refreshFogUniforms(jt,Ie),be.refreshMaterialUniforms(jt,ne,_e,Ue,L.state.transmissionRenderTarget[b.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){const wt=C;let It=0;for(const mn of L.state.lightProbeGridArray)mn.texture!==null&&(wt.textures[It]=mn.texture,wt.min[It]=mn.boundingBox.min,wt.max[It]=mn.boundingBox.max,wt.resolution[It]=mn.resolution,It++);for(const mn in wt)wt[mn].length=It;jt.probesSH.value=wt.textures,jt.probesMin.value=wt.min,jt.probesMax.value=wt.max,jt.probesResolution.value=wt.resolution}Vl.upload(Z,Ht(Xe),jt,nt)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Vl.upload(Z,Ht(Xe),jt,nt),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&_t.setValue(Z,"center",ee.center),_t.setValue(Z,"modelViewMatrix",ee.modelViewMatrix),_t.setValue(Z,"normalMatrix",ee.normalMatrix),_t.setValue(Z,"modelMatrix",ee.matrixWorld),ne.uniformsGroups!==void 0){const wt=ne.uniformsGroups;for(let It=0,mn=wt.length;It<mn;It++){const lr=wt[It];Ke.update(lr,on),Ke.bind(lr,on)}}return on}function ao(b,X){b.ambientLightColor.needsUpdate=X,b.lightProbe.needsUpdate=X,b.sunLights.needsUpdate=X,b.sunLightShadows.needsUpdate=X,b.directionalLights.needsUpdate=X,b.directionalLightShadows.needsUpdate=X,b.pointLights.needsUpdate=X,b.pointLightShadows.needsUpdate=X,b.spotLights.needsUpdate=X,b.spotLightShadows.needsUpdate=X,b.rectAreaLights.needsUpdate=X,b.hemisphereLights.needsUpdate=X}function hs(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(b,X,le){const ne=Je.get(b);ne.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),Je.get(b.texture).__webglTexture=X,Je.get(b.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:le,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,X){const le=Je.get(b);le.__webglFramebuffer=X,le.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(b,X=0,le=0){Q=b,z=X,Y=le;let ne=null,ee=!1,Ie=!1;if(b){const De=Je.get(b);if(De.__useDefaultFramebuffer!==void 0){Le.bindFramebuffer(Z.FRAMEBUFFER,De.__webglFramebuffer),I.copy(b.viewport),se.copy(b.scissor),Ne=b.scissorTest,Le.viewport(I),Le.scissor(se),Le.setScissorTest(Ne),K=-1;return}else if(De.__webglFramebuffer===void 0)nt.setupRenderTarget(b);else if(De.__hasExternalTextures)nt.rebindTextures(b,Je.get(b.texture).__webglTexture,Je.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const it=b.depthTexture;if(De.__boundDepthTexture!==it){if(it!==null&&Je.has(it)&&(b.width!==it.image.width||b.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(b)}}const Fe=b.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ie=!0);const Ve=Je.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ve[X])?ne=Ve[X][le]:ne=Ve[X],ee=!0):b.samples>0&&nt.useMultisampledRTT(b)===!1?ne=Je.get(b).__webglMultisampledFramebuffer:Array.isArray(Ve)?ne=Ve[le]:ne=Ve,I.copy(b.viewport),se.copy(b.scissor),Ne=b.scissorTest}else I.copy(je).multiplyScalar(_e).floor(),se.copy(Mt).multiplyScalar(_e).floor(),Ne=Tt;if(le!==0&&(ne=j),Le.bindFramebuffer(Z.FRAMEBUFFER,ne)&&Le.drawBuffers(b,ne),Le.viewport(I),Le.scissor(se),Le.setScissorTest(Ne),ee){const De=Je.get(b.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+X,De.__webglTexture,le)}else if(Ie){const De=X;for(let Fe=0;Fe<b.textures.length;Fe++){const Ve=Je.get(b.textures[Fe]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Fe,Ve.__webglTexture,le,De)}}else if(b!==null&&le!==0){const De=Je.get(b.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,De.__webglTexture,le)}K=-1};function oo(b){const X=Je.get(b);return(X.__readFormat!==b.format||X.__readType!==b.type)&&(X.__readFormat=b.format,X.__readType=b.type,X.__formatReadable=Dt.textureFormatReadable(b.format),X.__typeReadable=Dt.textureTypeReadable(b.type)),X}this.readRenderTargetPixels=function(b,X,le,ne,ee,Ie,He,De=0){if(!(b&&b.isWebGLRenderTarget)){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Je.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&He!==void 0&&(Fe=Fe[He],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){Le.bindFramebuffer(Z.FRAMEBUFFER,Fe);try{const Ve=b.textures[De],it=Ve.format,ut=Ve.type;b.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+De);const We=oo(Ve);if(We.__formatReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=b.width-ne&&le>=0&&le<=b.height-ee&&Z.readPixels(X,le,ne,ee,Te.convert(it),Te.convert(ut),Ie)}finally{const Ve=Q!==null?Je.get(Q).__webglFramebuffer:null;Le.bindFramebuffer(Z.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(b,X,le,ne,ee,Ie,He,De=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Je.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&He!==void 0&&(Fe=Fe[He],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(X>=0&&X<=b.width-ne&&le>=0&&le<=b.height-ee){Le.bindFramebuffer(Z.FRAMEBUFFER,Fe);const Ve=b.textures[De],it=Ve.format,ut=Ve.type;b.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+De);const We=oo(Ve);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pt=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,pt),Z.bufferData(Z.PIXEL_PACK_BUFFER,Ie.byteLength,Z.STREAM_READ),Z.readPixels(X,le,ne,ee,Te.convert(it),Te.convert(ut),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);const Gt=Q!==null?Je.get(Q).__webglFramebuffer:null;Le.bindFramebuffer(Z.FRAMEBUFFER,Gt);const Pt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Xv(Z,Pt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,pt),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Ie),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(pt),Z.deleteSync(Pt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,X=null,le=0){const ne=Math.pow(2,-le),ee=Math.floor(b.image.width*ne),Ie=Math.floor(b.image.height*ne),He=X!==null?X.x:0,De=X!==null?X.y:0;nt.setTexture2D(b,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,le,0,0,He,De,ee,Ie),Le.unbindTexture()},this.copyTextureToTexture=function(b,X,le=null,ne=null,ee=0,Ie=0){let He,De,Fe,Ve,it,ut,We,pt,Gt;const Pt=b.isCompressedTexture?b.mipmaps[Ie]:b.image;if(le!==null)He=le.max.x-le.min.x,De=le.max.y-le.min.y,Fe=le.isBox3?le.max.z-le.min.z:1,Ve=le.min.x,it=le.min.y,ut=le.isBox3?le.min.z:0;else{const _t=Math.pow(2,-ee);He=Math.floor(Pt.width*_t),De=Math.floor(Pt.height*_t),b.isDataArrayTexture?Fe=Pt.depth:b.isData3DTexture?Fe=Math.floor(Pt.depth*_t):Fe=1,Ve=0,it=0,ut=0}ne!==null?(We=ne.x,pt=ne.y,Gt=ne.z):(We=0,pt=0,Gt=0);const Ct=Te.convert(X.format),Qt=Te.convert(X.type);let Xe;X.isData3DTexture?(nt.setTexture3D(X,0),Xe=Z.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(nt.setTexture2DArray(X,0),Xe=Z.TEXTURE_2D_ARRAY):(nt.setTexture2D(X,0),Xe=Z.TEXTURE_2D),Le.activeTexture(Z.TEXTURE0),Le.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,X.flipY),Le.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Le.pixelStorei(Z.UNPACK_ALIGNMENT,X.unpackAlignment);const an=Le.getParameter(Z.UNPACK_ROW_LENGTH),$e=Le.getParameter(Z.UNPACK_IMAGE_HEIGHT),Ci=Le.getParameter(Z.UNPACK_SKIP_PIXELS),on=Le.getParameter(Z.UNPACK_SKIP_ROWS),or=Le.getParameter(Z.UNPACK_SKIP_IMAGES);Le.pixelStorei(Z.UNPACK_ROW_LENGTH,Pt.width),Le.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Pt.height),Le.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ve),Le.pixelStorei(Z.UNPACK_SKIP_ROWS,it),Le.pixelStorei(Z.UNPACK_SKIP_IMAGES,ut);const hi=b.isDataArrayTexture||b.isData3DTexture,Ri=X.isDataArrayTexture||X.isData3DTexture;if(b.isDepthTexture){const _t=Je.get(b),jt=Je.get(X),wn=Je.get(_t.__renderTarget),wt=Je.get(jt.__renderTarget);Le.bindFramebuffer(Z.READ_FRAMEBUFFER,wn.__webglFramebuffer),Le.bindFramebuffer(Z.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let It=0;It<Fe;It++)hi&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Je.get(b).__webglTexture,ee,ut+It),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Je.get(X).__webglTexture,Ie,Gt+It)),Z.blitFramebuffer(Ve,it,Ve+He,it+De,We,pt,We+He,pt+De,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Le.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Le.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(ee!==0||b.isRenderTargetTexture||Je.has(b)){const _t=Je.get(b),jt=Je.get(X);Le.bindFramebuffer(Z.READ_FRAMEBUFFER,H),Le.bindFramebuffer(Z.DRAW_FRAMEBUFFER,te);for(let wn=0;wn<Fe;wn++)hi?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,_t.__webglTexture,ee,ut+wn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,_t.__webglTexture,ee),Ri?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,jt.__webglTexture,Ie,Gt+wn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,jt.__webglTexture,Ie),ee!==0?Z.blitFramebuffer(Ve,it,Ve+He,it+De,We,pt,We+He,pt+De,Z.COLOR_BUFFER_BIT,Z.NEAREST):Ri?Z.copyTexSubImage3D(Xe,Ie,We,pt,Gt+wn,Ve,it,He,De):Z.copyTexSubImage2D(Xe,Ie,We,pt,Ve,it,He,De);Le.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Le.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Ri?b.isDataTexture||b.isData3DTexture?Z.texSubImage3D(Xe,Ie,We,pt,Gt,He,De,Fe,Ct,Qt,Pt.data):X.isCompressedArrayTexture?Z.compressedTexSubImage3D(Xe,Ie,We,pt,Gt,He,De,Fe,Ct,Pt.data):Z.texSubImage3D(Xe,Ie,We,pt,Gt,He,De,Fe,Ct,Qt,Pt):b.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Ie,We,pt,He,De,Ct,Qt,Pt.data):b.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Ie,We,pt,Pt.width,Pt.height,Ct,Pt.data):Z.texSubImage2D(Z.TEXTURE_2D,Ie,We,pt,He,De,Ct,Qt,Pt);Le.pixelStorei(Z.UNPACK_ROW_LENGTH,an),Le.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,$e),Le.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ci),Le.pixelStorei(Z.UNPACK_SKIP_ROWS,on),Le.pixelStorei(Z.UNPACK_SKIP_IMAGES,or),Ie===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&Z.generateMipmap(Xe),Le.unbindTexture()},this.initRenderTarget=function(b){Je.get(b).__webglFramebuffer===void 0&&nt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?nt.setTextureCube(b,0):b.isData3DTexture?nt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?nt.setTexture2DArray(b,0):nt.setTexture2D(b,0),Le.unbindTexture()},this.resetState=function(){z=0,Y=0,Q=null,Le.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}}const ng={type:"change"},bd={type:"start"},s0={type:"end"},Dl=new Sd,ig=new nr,C1=Math.cos(70*Qv.DEG2RAD),un=new ae,Xn=2*Math.PI,Rt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},dh=1e-6;class R1 extends Lx{constructor(e,t=null){super(e,t),this.state=Rt.NONE,this.target=new ae,this.cursor=new ae,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ks.ROTATE,MIDDLE:Ks.DOLLY,RIGHT:Ks.PAN},this.touches={ONE:Ys.ROTATE,TWO:Ys.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new ae,this._lastQuaternion=new Ir,this._lastTargetPosition=new ae,this._quat=new Ir().setFromUnitVectors(e.up,new ae(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Lm,this._sphericalDelta=new Lm,this._scale=1,this._panOffset=new ae,this._rotateStart=new rt,this._rotateEnd=new rt,this._rotateDelta=new rt,this._panStart=new rt,this._panEnd=new rt,this._panDelta=new rt,this._dollyStart=new rt,this._dollyEnd=new rt,this._dollyDelta=new rt,this._dollyDirection=new ae,this._mouse=new rt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=N1.bind(this),this._onPointerDown=P1.bind(this),this._onPointerUp=D1.bind(this),this._onContextMenu=B1.bind(this),this._onMouseWheel=U1.bind(this),this._onKeyDown=F1.bind(this),this._onTouchStart=O1.bind(this),this._onTouchMove=k1.bind(this),this._onMouseDown=L1.bind(this),this._onMouseMove=I1.bind(this),this._interceptControlDown=z1.bind(this),this._interceptControlUp=H1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Rt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ng),this.update(),this.state=Rt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;un.copy(t).sub(this.target),un.applyQuaternion(this._quat),this._spherical.setFromVector3(un),this.autoRotate&&this.state===Rt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(r)&&isFinite(o)&&(r<-Math.PI?r+=Xn:r>Math.PI&&(r-=Xn),o<-Math.PI?o+=Xn:o>Math.PI&&(o-=Xn),r<=o?this._spherical.theta=Math.max(r,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+o)/2?Math.max(r,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let c=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),c=u!=this._spherical.radius}if(un.setFromSpherical(this._spherical),un.applyQuaternion(this._quatInverse),t.copy(this.target).add(un),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const d=un.length();u=this._clampDistance(d*this._scale);const m=d-u;this.object.position.addScaledVector(this._dollyDirection,m),this.object.updateMatrixWorld(),c=!!m}else if(this.object.isOrthographicCamera){const d=new ae(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const m=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),c=m!==this.object.zoom;const p=new ae(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),u=un.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(Dl.origin.copy(this.object.position),Dl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Dl.direction))<C1?this.object.lookAt(this.target):(ig.setFromNormalAndCoplanarPoint(this.object.up,this.target),Dl.intersectPlane(ig,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),c=!0)}return this._scale=1,this._performCursorZoom=!1,c||this._lastPosition.distanceToSquared(this.object.position)>dh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>dh||this._lastTargetPosition.distanceToSquared(this.target)>dh?(this.dispatchEvent(ng),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Xn/60*this.autoRotateSpeed*e:Xn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){un.setFromMatrixColumn(t,0),un.multiplyScalar(-e),this._panOffset.add(un)}_panUp(e,t){this.screenSpacePanning===!0?un.setFromMatrixColumn(t,1):(un.setFromMatrixColumn(t,0),un.crossVectors(this.object.up,un)),un.multiplyScalar(e),this._panOffset.add(un)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;un.copy(o).sub(this.target);let c=un.length();c*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*c/r.clientHeight,this.object.matrix),this._panUp(2*t*c/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),o=e-r.left,c=t-r.top,u=r.width,d=r.height;this._mouse.x=o/u*2-1,this._mouse.y=-(c/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Xn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Xn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(r,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(r,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,c=Math.sqrt(r*r+o*o);this._dollyStart.set(0,c)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),o=.5*(e.pageX+r.x),c=.5*(e.pageY+r.y);this._rotateEnd.set(o,c)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Xn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Xn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(r,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,c=Math.sqrt(r*r+o*o);this._dollyEnd.set(0,c),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(e.pageX+t.x)*.5,d=(e.pageY+t.y)*.5;this._updateZoomParameters(u,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new rt,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function P1(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function N1(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function D1(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(s0),this.state=Rt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function L1(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ks.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Rt.DOLLY;break;case Ks.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Rt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Rt.ROTATE}break;case Ks.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Rt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Rt.PAN}break;default:this.state=Rt.NONE}this.state!==Rt.NONE&&this.dispatchEvent(bd)}function I1(s){switch(this.state){case Rt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Rt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Rt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function U1(s){this.enabled===!1||this.enableZoom===!1||this.state!==Rt.NONE||(s.preventDefault(),this.dispatchEvent(bd),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(s0))}function F1(s){this.enabled!==!1&&this._handleKeyDown(s)}function O1(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Ys.ROTATE:if(this.enableRotate===!1){this.state=Rt.NONE;break}this._handleTouchStartRotate(s),this.state=Rt.TOUCH_ROTATE;break;case Ys.PAN:if(this.enablePan===!1){this.state=Rt.NONE;break}this._handleTouchStartPan(s),this.state=Rt.TOUCH_PAN;break;default:this.state=Rt.NONE}break;case 2:switch(this.touches.TWO){case Ys.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Rt.TOUCH_DOLLY_PAN;break;case Ys.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Rt.TOUCH_DOLLY_ROTATE;break;default:this.state=Rt.NONE}break;default:this.state=Rt.NONE}this.state!==Rt.NONE&&this.dispatchEvent(bd)}function k1(s){switch(this._trackPointer(s),this.state){case Rt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Rt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Rt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Rt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Rt.NONE}}function B1(s){this.enabled!==!1&&s.preventDefault()}function z1(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function H1(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ll(s,e=32){const t=[],r=[];s.forEach(({y:c,width:u,depth:d},m)=>{for(let p=0;p<e;p+=1){const _=p/e*Math.PI*2;if(t.push(Math.cos(_)*u,c,Math.sin(_)*d),m<s.length-1){const y=m*e+p,g=m*e+(p+1)%e,S=y+e,T=g+e;r.push(y,S,g,g,S,T)}}});const o=new wi;return o.setAttribute("position",new hn(t,3)),o.setIndex(r),o.computeVertexNormals(),o}function G1(s){const e=new Va,t=new Ii({color:"#c98c67",roughness:.62,metalness:0}),r=new Ii({color:"#d99d76",roughness:.58}),o=new Ii({color:"#2d211b",roughness:.8}),c=new Ii({color:"#f5f6f7",roughness:.78}),u=s==="tank-shorts"?new Ii({color:"#283747",roughness:.82}):s==="sport-joggers"?new Ii({color:"#4d806a",roughness:.8}):c,d=s==="sport-joggers"?new Ii({color:"#33443d",roughness:.82}):c,m=new Ii({color:"#f5eee4",roughness:.4}),p=new Ii({color:"#30231d",roughness:.35}),_=new Ii({color:"#343a40",roughness:.8});function y(C,U,L,E){const R=U.clone(),V=new ar(C,R);return V.position.set(...L),V.castShadow=!0,V.receiveShadow=!0,E&&(V.userData.muscleGroup=E,V.userData.baseColor=R.color.clone(),V.userData.baseEmissive=R.emissive.clone()),e.add(V),V}function g(C,U,L,E){const R=y(new wd(1,28,20),C,U,E);return R.scale.set(...L),R}function S(C,U,L,E,R,V){const G=new ae(...U),F=new ae(...L),W=new ae().subVectors(F,G),j=new Td(R,E,W.length(),20,1),H=y(j,C,G.clone().add(F).multiplyScalar(.5).toArray(),V);return H.quaternion.setFromUnitVectors(new ae(0,1,0),W.normalize()),H}const T=y(Ll([{y:3.42,width:.48,depth:.31},{y:3.78,width:.54,depth:.34},{y:4.12,width:.61,depth:.36},{y:4.46,width:.73,depth:.37},{y:4.82,width:.82,depth:.37},{y:5.12,width:.86,depth:.34},{y:5.32,width:.68,depth:.29}]),t,[0,0,0]);T.userData.muscleGroup="chest",T.userData.baseColor=T.material.color.clone(),T.userData.baseEmissive=T.material.emissive.clone(),S(r,[0,5.28,0],[0,5.82,0],.24,.2),g(r,[0,6.28,0],[.39,.5,.34]),g(t,[0,6.07,.045],[.33,.3,.32]),g(o,[0,6.61,-.015],[.41,.23,.35]),g(o,[-.31,6.43,-.01],[.1,.23,.32]),g(o,[.31,6.43,-.01],[.1,.23,.32]);for(const C of[-1,1])g(t,[C*.39,6.29,0],[.09,.15,.1]),g(m,[C*.145,6.34,.306],[.073,.044,.028]),g(p,[C*.145,6.34,.333],[.025,.034,.015]),g(r,[C*.79,5.08,0],[.38,.37,.35],"shoulders"),g(r,[C*1.02,4.58,.015],[.28,.46,.29],"arms"),S(t,[C*.84,5.08,0],[C*1.06,4.43,0],.3,.23,"arms"),g(t,[C*1.06,4.4,0],[.24,.24,.24],"arms"),S(t,[C*1.06,4.38,0],[C*1.02,3.48,.04],.22,.14,"arms"),g(r,[C*1.02,3.42,.05],[.15,.2,.14],"arms"),g(t,[C*1.01,3.18,.06],[.16,.23,.12],"arms"),g(r,[C*.29,2.45,0],[.34,.88,.32],"legs"),g(t,[C*.29,1.62,.015],[.23,.26,.24],"legs"),S(t,[C*.29,1.57,0],[C*.32,.42,.01],.21,.13,"legs"),g(r,[C*.32,.9,0],[.2,.47,.23],"legs"),g(_,[C*.32,.2,.14],[.2,.13,.38],"legs"),g(c,[C*.32,.1,.16],[.205,.055,.38],"legs");const N=u,x=y(Ll([{y:4.22,width:.64,depth:.375},{y:4.48,width:.75,depth:.39},{y:4.84,width:.84,depth:.39},{y:5.12,width:.88,depth:.36},{y:5.33,width:.69,depth:.31}]),N,[0,0,0],"chest");x.material.side=qn;const v=y(Ll([{y:3.76,width:.54,depth:.35},{y:4.02,width:.58,depth:.36},{y:4.24,width:.64,depth:.375}]),u,[0,0,0],"core");if(v.material.side=qn,s!=="tank-shorts")for(const C of[-1,1]){const U=S(u,[C*.8,5.02,0],[C*.94,4.68,0],.34,.29,"shoulders");U.material.side=qn}else for(const C of[-1,1])S(u,[C*.28,5.35,0],[C*.38,4.98,.02],.12,.12,"chest");const P=y(Ll([{y:2.55,width:.55,depth:.34},{y:2.84,width:.57,depth:.36},{y:3.15,width:.56,depth:.36},{y:3.43,width:.51,depth:.32}]),d,[0,0,0],"legs");P.material.side=qn;for(const C of[-1,1]){const U=S(d,[C*.29,3.1,0],[C*.3,2.57,0],.33,.3,"legs");U.material.side=qn}g(r,[0,6.22,.325],[.06,.1,.075]);const O=new ar(new Md(1.05,48),new zg({color:"#101112",transparent:!0,opacity:.42}));return O.rotation.x=-Math.PI/2,O.position.set(0,.035,0),e.add(O),e}function rg({selected:s,onSelect:e,outfit:t,selectable:r=!0}){const o=ht.useRef(null),c=ht.useRef(null),u=ht.useRef(null),d=ht.useRef(e),[m,p]=ht.useState("");d.current=e,ht.useEffect(()=>{const y=o.current;if(!y)return;let g;try{g=new b1({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch(j){console.error("Unable to initialize the 3D workout model.",j),p("Mô hình 3D không thể khởi tạo trên trình duyệt này.");return}p(""),g.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),g.setClearColor(0,0),g.outputColorSpace=ni,g.toneMapping=ud,g.toneMappingExposure=1.18,g.domElement.className="human-3d-canvas",g.domElement.setAttribute("aria-label","Mô hình 3D chàng trai tập luyện. Kéo để xoay."),y.appendChild(g.domElement);const S=new hx,T=new Si(32,1,.1,50);T.position.set(4.5,4.5,10.5);const N=new Cx(16771797,3682618,2.1);S.add(N);const x=new ch(16770762,3.4);x.position.set(-4,8,7),S.add(x);const v=new ch(13163775,1.4);v.position.set(5,4,4),S.add(v);const P=new ch(16761975,2.2);P.position.set(1,6,-5),S.add(P);const O=G1(t);S.add(O),c.current=O;const C=new R1(T,g.domElement);C.target.set(0,3.35,0),C.enableDamping=!0,C.dampingFactor=.075,C.enablePan=!1,C.minDistance=7.5,C.maxDistance=15,C.minPolarAngle=.55,C.maxPolarAngle=Math.PI-.55,C.rotateSpeed=.72,u.current=C;const U=new ResizeObserver(()=>{const j=Math.max(y.clientWidth,1),H=Math.max(y.clientHeight,1);T.aspect=j/H,T.updateProjectionMatrix(),g.setSize(j,H,!1)});U.observe(y);let L=0;const E=()=>{C.update(),g.render(S,T),L=window.requestAnimationFrame(E)};E();const R=new Dx,V=new rt;let G=null;function F(j){G={x:j.clientX,y:j.clientY}}function W(j){if(!r||!G)return;const H=Math.hypot(j.clientX-G.x,j.clientY-G.y);if(G=null,H>6)return;const te=g.domElement.getBoundingClientRect();V.set((j.clientX-te.left)/te.width*2-1,-((j.clientY-te.top)/te.height)*2+1),R.setFromCamera(V,T);const z=R.intersectObjects(O.children,!1).find(K=>K.object.userData.muscleGroup);if(!z)return;let Y=z.object.userData.muscleGroup;const Q=O.worldToLocal(z.point.clone());Y==="chest"&&Q.z<-.02&&(Y="back"),d.current(Y)}return g.domElement.addEventListener("pointerdown",F),g.domElement.addEventListener("pointerup",W),()=>{window.cancelAnimationFrame(L),U.disconnect(),g.domElement.removeEventListener("pointerdown",F),g.domElement.removeEventListener("pointerup",W),C.dispose(),u.current=null,c.current=null,O.traverse(j=>{j.isMesh&&(j.geometry.dispose(),Array.isArray(j.material)?j.material.forEach(H=>H.dispose()):j.material.dispose())}),g.dispose(),g.domElement.remove()}},[t,r]),ht.useEffect(()=>{const y=c.current;if(!y)return;const g=new yt("#ff1616");y.traverse(S=>{if(!S.isMesh||!S.userData.muscleGroup||!S.material.emissive)return;S.material.color.copy(S.userData.baseColor),S.material.emissive.copy(S.userData.baseEmissive),S.material.emissiveIntensity=0,(s==="back"&&S.userData.muscleGroup==="chest"?"back":S.userData.muscleGroup)===s&&(S.material.color.lerp(g,.72),S.material.emissive.set("#ff1616"),S.material.emissiveIntensity=.9)})},[s,t]);function _(y){u.current&&(u.current.rotateLeft(y*Math.PI/5),u.current.update())}return M.createElement("div",{className:`human-3d-view ${r?"":"preview"}`},M.createElement("div",{className:"human-3d-stage",ref:o},m&&M.createElement("div",{className:"human-3d-error",role:"status"},m)),r&&M.createElement("div",{className:"human-3d-controls"},M.createElement("button",{type:"button",onClick:()=>_(1),"aria-label":"Xoay mô hình sang trái",title:"Xoay sang trái"},M.createElement(ld,{size:14})),M.createElement("button",{type:"button",onClick:()=>_(-1),"aria-label":"Xoay mô hình sang phải",title:"Xoay sang phải"},M.createElement(nv,{size:14}))))}const sg=["T2","T3","T4","T5","T6","T7","CN"];function od(s){return new Date(s.getFullYear(),s.getMonth(),s.getDate()-(s.getDay()+6)%7)}function ts(s){return new Date(s.completedAt||s.endedAt||s.startedAt)}function ns(s){return s.status||"completed"}function ag(s=0){if(s<60)return`${s} phút`;const e=Math.floor(s/60),t=s%60;return t?`${e} giờ ${t} phút`:`${e} giờ`}function og(s){return new Intl.DateTimeFormat("vi-VN",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(s)}function V1(s,e){const t=od(e),r=Array(7).fill(0);return s.forEach(o=>{if(ns(o)!=="completed")return;const c=ts(o);if(Number.isNaN(c.getTime())||c<t||c>e)return;const u=(c.getDay()+6)%7;r[u]+=Number(o.durationMinutes)||0}),r}function W1({history:s,activeSession:e,groups:t,onReplay:r,onContinue:o,onChooseExercises:c}){var E,R,V,G;const[u,d]=ht.useState("all"),[m,p]=ht.useState("Tất cả nhóm cơ"),[_,y]=ht.useState(null),[g,S]=ht.useState(Date.now()),T=ht.useMemo(()=>[...s].sort((F,W)=>ts(W)-ts(F)),[s]),N=V1(T,new Date(g)),x=Math.max(...N,1),v=T.filter(F=>{const W=ts(F);return ns(F)==="completed"&&!Number.isNaN(W.getTime())&&W>=od(new Date(g))&&W<=g}),P=T.filter(F=>{var te;const W=ts(F);if(Number.isNaN(W.getTime()))return!1;const j=u==="week"?W>=od(new Date(g))&&W<=g:u==="month"?W.getFullYear()===new Date(g).getFullYear()&&W.getMonth()===new Date(g).getMonth()&&W<=g:!0,H=m==="Tất cả nhóm cơ"||((te=F.groups)==null?void 0:te.includes(m));return j&&H});ht.useEffect(()=>{if(!T.some(W=>ns(W)==="in-progress"))return;const F=window.setInterval(()=>S(Date.now()),1e3);return()=>window.clearInterval(F)},[T]);function O(F){if(ns(F)!=="in-progress")return ag(Number(F.durationMinutes)||0);const W=new Date(F.startedAt).getTime();return ag(Math.max(0,Math.floor((g-W)/6e4)))}function C(F){var W;if(y(null),ns(F)==="in-progress"&&(e==null?void 0:e.id)===F.id){o();return}(W=F.exercises)!=null&&W.length?r(F.exercises):c()}const U=_?ns(_):"",L=U==="in-progress"&&(e==null?void 0:e.id)===(_==null?void 0:_.id);return M.createElement(M.Fragment,null,M.createElement("section",{className:"history-intro"},M.createElement("div",{className:"eyebrow"},M.createElement(hg,{size:14})," NHẬT KÝ LUYỆN TẬP"),M.createElement("h1",null,"Lịch sử ",M.createElement("span",null,"tập luyện")),M.createElement("p",null,"Xem lại tiến trình, lọc buổi tập và bắt đầu lại chỉ với một chạm.")),M.createElement("section",{className:"history-chart-panel"},M.createElement("div",{className:"history-panel-heading"},M.createElement("div",null,M.createElement("div",{className:"section-kicker"},"TIẾN ĐỘ TUẦN NÀY"),M.createElement("h2",null,"Thời gian tập mỗi ngày")),M.createElement("div",{className:"history-chart-summary"},M.createElement("strong",null,N.reduce((F,W)=>F+W,0)),M.createElement("span",null,"phút"))),M.createElement("div",{className:"history-chart",role:"img","aria-label":"Biểu đồ số phút tập mỗi ngày trong tuần này"},N.map((F,W)=>M.createElement("div",{className:"history-chart-day",key:sg[W]},M.createElement("span",{className:"history-chart-value"},F||""),M.createElement("div",{className:"history-chart-track"},M.createElement("span",{style:{height:`${F?Math.max(F/x*100,8):3}%`}})),M.createElement("span",{className:"history-chart-label"},sg[W])))),M.createElement("p",{className:"history-chart-caption"},v.length," buổi hoàn thành trong tuần này")),M.createElement("section",{className:"history-list-panel"},M.createElement("div",{className:"history-panel-heading"},M.createElement("div",null,M.createElement("div",{className:"section-kicker"},"CÁC BUỔI ĐÃ GHI NHẬN"),M.createElement("h2",null,"Buổi tập của bạn")),M.createElement("span",{className:"history-count"},P.length," buổi")),M.createElement("div",{className:"history-filters"},M.createElement("div",{className:"history-period-filters","aria-label":"Lọc theo thời gian"},[{id:"all",label:"Tất cả"},{id:"week",label:"Tuần này"},{id:"month",label:"Tháng này"}].map(F=>M.createElement("button",{key:F.id,className:u===F.id?"active":"",onClick:()=>d(F.id)},F.label))),M.createElement("label",{className:"history-muscle-filter"},M.createElement("span",null,"Nhóm cơ"),M.createElement("select",{value:m,onChange:F=>p(F.target.value),"aria-label":"Lọc theo nhóm cơ"},M.createElement("option",null,"Tất cả nhóm cơ"),t.map(F=>M.createElement("option",{key:F},F))))),P.length?M.createElement("div",{className:"history-session-list"},P.map(F=>{var te,z,Y;const W=ns(F),j=W==="in-progress"?"Đang tập":W==="incomplete"?"Làm dở":"Hoàn thành",H=F.exerciseCount||((te=F.exercises)==null?void 0:te.length)||0;return M.createElement("button",{className:"history-session-row",key:F.id||`${F.startedAt}-${F.exerciseCount}`,onClick:()=>y(F)},M.createElement("span",{className:`history-status-icon ${W}`},M.createElement(Mi,{size:17})),M.createElement("span",{className:"history-session-main"},M.createElement("span",{className:"history-session-title"},F.name||`${((z=F.groups)==null?void 0:z[0])||"Buổi tập"} · ${H} bài`),M.createElement("span",{className:"history-session-meta"},og(ts(F))," · ",((Y=F.groups)==null?void 0:Y.join(" · "))||"Chưa ghi nhóm cơ")),M.createElement("span",{className:"history-session-stats"},M.createElement("strong",null,O(F)),M.createElement("small",null,H," bài tập")),M.createElement("span",{className:`history-status-badge ${W}`},W==="completed"&&M.createElement(dg,{size:12}),j),M.createElement(is,{className:"history-session-arrow",size:16}))})):M.createElement("div",{className:"history-empty"},M.createElement(rs,{size:25}),M.createElement("strong",null,s.length?"Không có buổi tập phù hợp":"Chưa có lịch sử tập"),M.createElement("span",null,s.length?"Thử thay đổi bộ lọc thời gian hoặc nhóm cơ.":"Hoàn thành buổi tập đầu tiên để bắt đầu theo dõi tiến trình."),!s.length&&M.createElement("button",{className:"history-start-button",onClick:c},"Chọn bài tập",M.createElement(is,{size:15})))),_&&M.createElement("div",{className:"exercise-modal-backdrop",onMouseDown:F=>{F.target===F.currentTarget&&y(null)}},M.createElement("section",{className:"exercise-modal history-detail-modal",role:"dialog","aria-modal":"true","aria-labelledby":"history-detail-title"},M.createElement("button",{className:"exercise-modal-close",onClick:()=>y(null),"aria-label":"Đóng chi tiết buổi tập"},M.createElement(Ul,{size:19})),M.createElement("div",{className:"section-kicker"},"CHI TIẾT BUỔI TẬP"),M.createElement("h2",{id:"history-detail-title"},_.name||((E=_.groups)==null?void 0:E.join(" · "))||"Buổi tập"),M.createElement("div",{className:"history-detail-summary"},M.createElement("span",null,og(ts(_))),M.createElement("span",null,M.createElement(rs,{size:14}),O(_)),M.createElement("span",null,M.createElement(Mi,{size:14}),_.exerciseCount||((R=_.exercises)==null?void 0:R.length)||0," bài"),M.createElement("span",{className:`history-status-badge ${U}`},U==="in-progress"?"Đang tập":U==="incomplete"?"Làm dở":"Hoàn thành")),M.createElement("div",{className:"history-detail-groups"},(V=_.groups)==null?void 0:V.map(F=>M.createElement("span",{key:F},F))),M.createElement("div",{className:"history-detail-exercises"},(G=_.exercises)!=null&&G.length?_.exercises.map((F,W)=>{var j;return M.createElement("div",{className:"history-detail-exercise",key:`${F.name}-${W}`},M.createElement("span",{className:"dashboard-exercise-number"},String(W+1).padStart(2,"0")),M.createElement("span",null,M.createElement("strong",null,F.name),M.createElement("small",null,F.group||((j=_.groups)==null?void 0:j[0])||"")),M.createElement("span",{className:"history-detail-exercise-meta"},F.sets||"",F.time?` · ${F.time}`:""))}):M.createElement("div",{className:"history-empty-note"},"Buổi tập này không có danh sách bài tập chi tiết.")),M.createElement("button",{className:"modal-save-button",onClick:()=>C(_)},L?M.createElement(fg,{size:16,fill:"currentColor"}):M.createElement(ld,{size:16}),L?"Tiếp tục buổi tập":"Tập lại buổi này"))))}const Il=[{id:"chest",label:"Ngực",en:"CHEST",x:50,y:28,side:"front",icon:"◉",exercises:[{name:"Chống đẩy cơ bản",detail:"Ngực · Vai · Tay sau",level:"Cơ bản",sets:"3 hiệp × 10–15 lần",equipment:"Không cần dụng cụ",time:"8 phút"},{name:"Chống đẩy rộng tay",detail:"Ngực ngoài · Vai",level:"Cơ bản",sets:"3 hiệp × 8–12 lần",equipment:"Không cần dụng cụ",time:"7 phút"},{name:"Chống đẩy dốc lên",detail:"Ngực dưới · Tay sau",level:"Dễ",sets:"3 hiệp × 12 lần",equipment:"Ghế hoặc bục thấp",time:"6 phút"},{name:"Chống đẩy gối",detail:"Ngực · Vai · Tay sau",level:"Dễ",sets:"3 hiệp × 8–12 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút"},{name:"Ép ngực nằm với chai nước",detail:"Ngực · Tay sau",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Hai chai nước",time:"7 phút"},{name:"Chống đẩy dốc xuống",detail:"Ngực trên · Vai · Tay sau",level:"Trung bình",sets:"3 hiệp × 6–10 lần",equipment:"Ghế chắc chắn",time:"8 phút",description:"Đặt bàn chân lên bục thấp, hai tay dưới vai. Hạ ngực có kiểm soát rồi đẩy lên, giữ thân người thẳng."},{name:"Chống đẩy nhịp chậm",detail:"Ngực · Vai · Tay sau",level:"Trung bình",sets:"3 hiệp × 6–10 lần",equipment:"Không cần dụng cụ",time:"8 phút",description:"Hạ người trong khoảng ba giây, dừng ngắn rồi đẩy lên bình thường. Giữ bụng siết và lưng thẳng."},{name:"Chống đẩy giữ đáy",detail:"Ngực · Vai · Tay sau",level:"Trung bình",sets:"3 hiệp × 6–8 lần",equipment:"Không cần dụng cụ",time:"8 phút",description:"Hạ người đến vị trí thoải mái, giữ một đến hai giây rồi đẩy lên. Không để hông chùng xuống."},{name:"Chống đẩy tay so le",detail:"Ngực · Tay sau · Core",level:"Trung bình",sets:"3 hiệp × 8 lần mỗi bên",equipment:"Không cần dụng cụ",time:"8 phút",description:"Đặt một tay cao hơn tay kia một chút, thực hiện một lần chống đẩy rồi đổi vị trí tay. Giữ thân người ổn định."},{name:"Chống đẩy tì tường",detail:"Ngực · Vai · Tay sau",level:"Dễ",sets:"3 hiệp × 12–15 lần",equipment:"Bức tường trống",time:"5 phút",description:"Đặt hai tay lên tường ngang ngực, bước chân lùi ra sau. Gập khuỷu tay đưa ngực gần tường rồi đẩy về."},{name:"Chống đẩy tường rộng tay",detail:"Ngực ngoài · Vai",level:"Dễ",sets:"3 hiệp × 12 lần",equipment:"Bức tường trống",time:"5 phút",description:"Đặt tay rộng hơn vai trên tường, gập khuỷu tay để đưa ngực về phía tường rồi đẩy ra. Giữ thân người thẳng."},{name:"Ép ngực đẳng trường",detail:"Ngực · Vai trước",level:"Dễ",sets:"3 hiệp × 20–30 giây",equipment:"Không cần dụng cụ",time:"4 phút",description:"Ép hai lòng bàn tay vào nhau trước ngực, giữ lực đều và thở bình thường trong suốt thời gian giữ."},{name:"Fly ngực nằm với chai nước",detail:"Ngực · Vai trước",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Hai chai nước",time:"7 phút",description:"Nằm ngửa, đưa hai tay lên trên ngực với khuỷu hơi cong. Mở tay sang hai bên trong tầm thoải mái rồi khép lại."},{name:"Ép ngực đứng với khăn",detail:"Ngực · Vai",level:"Dễ",sets:"3 hiệp × 20 giây",equipment:"Khăn tập",time:"4 phút",description:"Giữ khăn trước ngực, kéo hai đầu khăn sang hai bên đồng thời siết ngực. Giữ vai thư giãn và thở đều."},{name:"Chống đẩy một tay tì tường",detail:"Ngực · Vai · Core",level:"Trung bình",sets:"3 hiệp × 6–8 lần mỗi bên",equipment:"Bức tường trống",time:"6 phút",description:"Đứng gần tường, đặt một tay lên tường và tay còn lại sau lưng. Gập rồi duỗi khuỷu tay có kiểm soát, đổi bên."},{name:"Chống đẩy tay hẹp",detail:"Ngực trong · Tay sau",level:"Trung bình",sets:"3 hiệp × 6–10 lần",equipment:"Không cần dụng cụ",time:"8 phút",description:"Đặt hai tay gần nhau dưới ngực nhưng không cần chụm thành hình kim cương. Hạ thân người rồi đẩy lên."},{name:"Chống đẩy gối rộng tay",detail:"Ngực ngoài · Vai",level:"Dễ",sets:"3 hiệp × 10–12 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Chống tay rộng hơn vai và đặt đầu gối trên sàn. Hạ ngực có kiểm soát, giữ lưng thẳng rồi đẩy lên."},{name:"Pullover nằm với chai nước",detail:"Ngực · Lưng trên",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Một chai nước nhẹ",time:"6 phút",description:"Nằm ngửa, giữ chai nước bằng hai tay phía trên ngực. Đưa tay ra sau đầu trong tầm thoải mái rồi kéo về."},{name:"Chống đẩy người nhện",detail:"Ngực · Vai · Core",level:"Trung bình",sets:"3 hiệp × 6–8 lần mỗi bên",equipment:"Không cần dụng cụ",time:"8 phút",description:"Khi hạ người trong tư thế chống đẩy, đưa một gối về phía khuỷu tay cùng bên. Đẩy lên, đưa chân về và đổi bên."},{name:"Chống đẩy dốc lên rộng tay",detail:"Ngực · Vai",level:"Dễ",sets:"3 hiệp × 10–12 lần",equipment:"Bàn hoặc bục chắc chắn",time:"6 phút",description:"Đặt tay rộng hơn vai trên mặt bục chắc chắn, lùi chân để thân người thẳng. Hạ ngực về bục rồi đẩy lên."}]},{id:"shoulders",label:"Vai",en:"SHOULDERS",x:38,y:18,side:"front",icon:"✳",exercises:[{name:"Pike push-up",detail:"Vai · Tay sau",level:"Trung bình",sets:"3 hiệp × 6–10 lần",equipment:"Không cần dụng cụ",time:"8 phút"},{name:"Nâng tay ngang",detail:"Vai giữa",level:"Cơ bản",sets:"3 hiệp × 12–15 lần",equipment:"Chai nước (tùy chọn)",time:"6 phút"},{name:"Chạm vai plank",detail:"Vai · Core",level:"Cơ bản",sets:"3 hiệp × 20 lần",equipment:"Không cần dụng cụ",time:"5 phút"},{name:"Nâng tay trước",detail:"Vai trước",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Chai nước (tùy chọn)",time:"6 phút"},{name:"Xoay ngoài vai nằm nghiêng",detail:"Vai sau · Cơ xoay vai",level:"Dễ",sets:"3 hiệp × 10–12 lần mỗi bên",equipment:"Chai nước nhẹ (tùy chọn)",time:"6 phút"},{name:"Xoay vòng vai nhỏ",detail:"Vai · Cơ quanh khớp vai",level:"Dễ",sets:"3 hiệp × 20 giây mỗi chiều",equipment:"Không cần dụng cụ",time:"4 phút",description:"Dang tay sang hai bên ở tầm thấp và vẽ vòng tròn nhỏ, chậm. Đổi chiều, dừng nếu thấy đau hoặc khó chịu."},{name:"Trượt tay trên tường",detail:"Vai · Lưng trên",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Bức tường trống",time:"5 phút",description:"Tựa lưng vào tường, đặt cẳng tay lên tường rồi trượt tay lên cao trong tầm thoải mái và hạ xuống."},{name:"Wall angel",detail:"Vai sau · Lưng trên",level:"Cơ bản",sets:"3 hiệp × 8–10 lần",equipment:"Bức tường trống",time:"5 phút",description:"Tựa lưng vào tường, đặt tay tạo hình chữ W. Trượt tay lên thành chữ Y rồi trở lại, không cố ép nếu vai căng."},{name:"Nâng tay chữ Y đứng",detail:"Vai · Lưng trên",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Không cần dụng cụ",time:"5 phút",description:"Đứng thẳng, nâng hai tay chếch lên tạo hình chữ Y, ngón cái hướng lên. Hạ tay chậm và tránh nhún vai."},{name:"Nâng tay chữ T nằm sấp",detail:"Vai sau · Lưng trên",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm sấp, dang hai tay sang ngang thành chữ T và nâng nhẹ khỏi sàn. Siết nhẹ bả vai rồi hạ xuống."},{name:"Nâng tay chữ W nằm sấp",detail:"Vai sau · Lưng trên",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm sấp, gập khuỷu tay tạo hình chữ W. Nâng nhẹ khuỷu tay và bàn tay, siết bả vai rồi hạ xuống."},{name:"Dang tay sau với chai nước",detail:"Vai sau · Lưng trên",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Hai chai nước nhẹ",time:"6 phút",description:"Gập hông nhẹ, giữ lưng trung lập và cầm chai nước. Dang tay sang hai bên rồi hạ xuống chậm."},{name:"Nâng tay chéo chữ X",detail:"Vai · Lưng trên",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Không cần dụng cụ",time:"5 phút",description:"Đứng thẳng, lần lượt nâng một tay chếch lên trên và tay kia chếch xuống dưới thành hình chữ X, rồi đổi bên."},{name:"Đẩy vai với chai nước",detail:"Vai trước · Vai giữa · Tay sau",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Hai chai nước nhẹ",time:"7 phút",description:"Đưa chai nước lên ngang vai, lòng bàn tay hướng về trước. Đẩy lên cao trong tầm thoải mái rồi hạ về."},{name:"Đẩy vai luân phiên",detail:"Vai · Core",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Hai chai nước nhẹ",time:"7 phút",description:"Giữ chai nước ngang vai, lần lượt đẩy từng tay lên cao. Siết bụng để hạn chế nghiêng người."},{name:"Giữ tư thế Pike",detail:"Vai · Tay sau · Core",level:"Trung bình",sets:"3 hiệp × 20–30 giây",equipment:"Không cần dụng cụ",time:"5 phút",description:"Chống tay và chân xuống sàn, nâng hông thành chữ V ngược. Giữ vai hoạt động và phân bố lực đều hai tay."},{name:"Plank lên xuống",detail:"Vai · Tay sau · Core",level:"Trung bình",sets:"3 hiệp × 8 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"7 phút",description:"Từ plank cẳng tay, lần lượt chống từng tay lên thành plank cao rồi hạ xuống. Giữ hông ít xoay nhất có thể."},{name:"Chống đẩy bả vai",detail:"Vai · Lưng trên · Core",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Không cần dụng cụ",time:"6 phút",description:"Vào tư thế plank cao, giữ khuỷu tay thẳng. Hạ ngực nhẹ giữa hai vai rồi đẩy bả vai ra xa nhau."},{name:"Kéo khăn qua đầu",detail:"Vai · Lưng trên",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Khăn tập",time:"5 phút",description:"Giữ khăn với hai tay rộng, nâng qua đầu rồi đưa ra sau trong tầm vai thoải mái. Giữ khuỷu tay mềm và không ép quá mức."},{name:"Giữ tay chữ T",detail:"Vai giữa · Vai sau",level:"Dễ",sets:"3 hiệp × 15–20 giây",equipment:"Không cần dụng cụ",time:"4 phút",description:"Dang tay ngang vai, lòng bàn tay hướng xuống và giữ tư thế. Thả lỏng cổ, thở đều, hạ tay nếu mỏi."}]},{id:"arms",label:"Tay",en:"ARMS",x:31,y:29,side:"front",icon:"↗",exercises:[{name:"Dip với ghế",detail:"Tay sau · Vai",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Ghế chắc chắn",time:"7 phút"},{name:"Curl tay với chai nước",detail:"Tay trước",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Chai nước",time:"6 phút"},{name:"Chống đẩy kim cương",detail:"Tay sau · Ngực",level:"Trung bình",sets:"3 hiệp × 6–10 lần",equipment:"Không cần dụng cụ",time:"8 phút"},{name:"Duỗi tay sau qua đầu",detail:"Tay sau",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Một chai nước",time:"6 phút"},{name:"Cuốn búa với chai nước",detail:"Tay trước · Cẳng tay",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Hai chai nước",time:"6 phút"},{name:"Đá tay sau với chai nước",detail:"Tay sau",level:"Cơ bản",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Một chai nước nhẹ",time:"6 phút",description:"Gập người nhẹ, giữ khuỷu tay sát thân. Duỗi cẳng tay ra sau rồi gập lại chậm, không vung vai."},{name:"Curl tay tập trung",detail:"Tay trước",level:"Cơ bản",sets:"3 hiệp × 10–12 lần mỗi bên",equipment:"Chai nước",time:"6 phút",description:"Ngồi vững, tựa khuỷu tay vào mặt trong đùi. Cuốn chai nước lên gần vai rồi hạ xuống có kiểm soát."},{name:"Curl tay ngược",detail:"Cẳng tay · Tay trước",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Hai chai nước nhẹ",time:"6 phút",description:"Cầm chai nước với lòng bàn tay hướng xuống. Gập khuỷu tay đưa chai lên rồi hạ chậm, giữ cổ tay thẳng."},{name:"Cuốn cổ tay",detail:"Cẳng tay",level:"Dễ",sets:"3 hiệp × 15 lần",equipment:"Chai nước nhẹ",time:"5 phút",description:"Ngồi, đặt cẳng tay lên đùi và để cổ tay vượt mép gối. Cuốn cổ tay lên rồi hạ xuống nhẹ nhàng."},{name:"Duỗi cổ tay ngược",detail:"Cẳng tay · Cổ tay",level:"Dễ",sets:"3 hiệp × 12 lần",equipment:"Chai nước nhẹ",time:"5 phút",description:"Đặt cẳng tay lên đùi, lòng bàn tay úp. Nâng mu bàn tay lên trong tầm thoải mái rồi hạ từ từ."},{name:"Giữ cuốn tay đẳng trường",detail:"Tay trước · Cẳng tay",level:"Dễ",sets:"3 hiệp × 20 giây mỗi bên",equipment:"Chai nước nhẹ",time:"5 phút",description:"Giữ chai nước khi khuỷu tay gập khoảng 90 độ. Giữ thân người yên và đổi tay sau mỗi lượt."},{name:"Duỗi tay sau nằm với chai nước",detail:"Tay sau",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Hai chai nước nhẹ",time:"6 phút",description:"Nằm ngửa, giữ chai nước phía trên vai. Gập khuỷu để hạ chai cạnh đầu rồi duỗi tay trở lại."},{name:"Cuốn tay kháng lực bằng khăn",detail:"Tay trước · Cẳng tay",level:"Dễ",sets:"3 hiệp × 15–20 giây",equipment:"Khăn tập",time:"5 phút",description:"Đứng lên giữa khăn và giữ hai đầu khăn. Kéo tay lên trong khi chân tạo lực cản nhẹ, giữ khuỷu sát thân."},{name:"Duỗi tay sau tì tường",detail:"Tay sau · Vai",level:"Dễ",sets:"3 hiệp × 10–12 lần",equipment:"Bức tường trống",time:"5 phút",description:"Đứng cách tường một bước, đặt hai tay lên tường ngang trán. Gập khuỷu đưa người về trước rồi đẩy ra."},{name:"Curl tay chéo thân",detail:"Tay trước · Cẳng tay",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Hai chai nước nhẹ",time:"6 phút",description:"Cầm chai nước, lòng bàn tay hướng vào trong. Cuốn tay chéo về phía vai đối diện rồi hạ chậm."},{name:"Curl Zottman với chai nước",detail:"Tay trước · Cẳng tay",level:"Trung bình",sets:"3 hiệp × 8–10 lần",equipment:"Hai chai nước nhẹ",time:"7 phút",description:"Cuốn chai lên với lòng bàn tay hướng lên, xoay cổ tay hướng xuống ở đỉnh rồi hạ chậm. Dùng tải nhẹ."},{name:"Duỗi một tay sau qua đầu",detail:"Tay sau",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Một chai nước nhẹ",time:"6 phút",description:"Cầm một chai nước trên đầu bằng một tay, gập khuỷu hạ chai sau đầu rồi duỗi tay lên. Giữ khuỷu ổn định."},{name:"Kẹp khăn trước ngực",detail:"Tay trước · Ngực",level:"Dễ",sets:"3 hiệp × 20 giây",equipment:"Khăn tập",time:"4 phút",description:"Giữ khăn trước ngực, kéo hai đầu khăn ra ngoài trong khi vẫn giữ khuỷu gập. Duy trì lực vừa phải và thở đều."},{name:"Chống đẩy tay hẹp vào tường",detail:"Tay sau · Ngực",level:"Dễ",sets:"3 hiệp × 12 lần",equipment:"Bức tường trống",time:"5 phút",description:"Đặt hai tay gần nhau trên tường ngang ngực. Gập khuỷu tay sát thân để đưa người về phía tường rồi đẩy ra."},{name:"Gập cổ tay với khăn",detail:"Cẳng tay · Cổ tay",level:"Dễ",sets:"3 hiệp × 12 lần",equipment:"Khăn tập",time:"5 phút",description:"Nắm khăn bằng hai tay và kéo nhẹ hai đầu ngược chiều nhau. Gập rồi duỗi cổ tay có kiểm soát, không giật mạnh."}]},{id:"core",label:"Bụng & Core",en:"CORE",x:50,y:35,side:"front",icon:"▦",exercises:[{name:"Plank cơ bản",detail:"Bụng · Core toàn thân",level:"Cơ bản",sets:"3 hiệp × 30–45 giây",equipment:"Không cần dụng cụ",time:"5 phút"},{name:"Gập bụng",detail:"Cơ bụng trên",level:"Cơ bản",sets:"3 hiệp × 15 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút"},{name:"Dead bug",detail:"Core sâu · Lưng dưới",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút"},{name:"Plank nghiêng",detail:"Cơ liên sườn · Core",level:"Trung bình",sets:"3 hiệp × 20–30 giây mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"6 phút"},{name:"Nâng gối co bụng",detail:"Bụng dưới · Core",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút"},{name:"Gập bụng đạp xe",detail:"Bụng · Cơ liên sườn",level:"Cơ bản",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"7 phút",description:"Nằm ngửa, đưa khuỷu tay về phía gối đối diện trong khi duỗi chân còn lại. Xoay từ thân người, không kéo cổ."},{name:"Gập bụng ngược",detail:"Bụng dưới · Core",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm ngửa, co gối và kéo gối về phía ngực bằng cơ bụng. Hạ chân chậm, tránh đung đưa."},{name:"Chạm mũi chân",detail:"Bụng trên · Core",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm ngửa, nâng chân hướng lên trên. Nâng vai và đưa tay về phía mũi chân, sau đó hạ vai từ từ."},{name:"Chạm gót nằm ngửa",detail:"Cơ liên sườn · Bụng",level:"Dễ",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm ngửa co gối, nâng nhẹ vai khỏi sàn. Nghiêng người lần lượt chạm tay vào gót chân hai bên."},{name:"Đá chân nhỏ",detail:"Bụng dưới · Core",level:"Cơ bản",sets:"3 hiệp × 20 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm ngửa, siết bụng và luân phiên nâng hạ hai chân trong tầm kiểm soát. Giữ lưng dưới áp nhẹ xuống sàn."},{name:"Đá chân cắt kéo",detail:"Bụng dưới · Đùi trước",level:"Cơ bản",sets:"3 hiệp × 20 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm ngửa, nâng chân khỏi sàn và luân phiên bắt chéo chân. Giữ chuyển động nhỏ, dừng nếu lưng dưới khó chịu."},{name:"Xoay thân ngồi",detail:"Cơ liên sườn · Core",level:"Cơ bản",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Không cần dụng cụ",time:"6 phút",description:"Ngồi co gối, ngả nhẹ thân người với lưng thẳng. Xoay vai sang hai bên có kiểm soát, không vặn mạnh vùng lưng."},{name:"Mountain climber",detail:"Core · Vai · Tim mạch",level:"Trung bình",sets:"3 hiệp × 20 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút",description:"Vào tư thế plank cao, lần lượt kéo gối về phía ngực. Giữ vai trên cổ tay và điều chỉnh tốc độ phù hợp."},{name:"Mountain climber chéo",detail:"Cơ liên sườn · Core · Vai",level:"Trung bình",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút",description:"Từ plank cao, đưa gối chéo về phía khuỷu tay đối diện rồi đổi bên. Giữ thân người ổn định."},{name:"Hollow hold",detail:"Bụng · Core sâu",level:"Trung bình",sets:"3 hiệp × 15–25 giây",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm ngửa, siết bụng và nâng nhẹ vai cùng chân khỏi sàn. Co gối để giảm độ khó, giữ lưng dưới áp sàn."},{name:"Co gối ngồi",detail:"Bụng dưới · Core",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Ngồi hơi ngả người, chống tay nhẹ phía sau. Co hai gối về ngực rồi duỗi ra mà không để chân chạm sàn."},{name:"Gập bụng nghiêng đứng",detail:"Cơ liên sườn · Core",level:"Dễ",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Không cần dụng cụ",time:"5 phút",description:"Đứng thẳng, đặt tay sau đầu. Nâng gối sang bên và hạ khuỷu tay cùng phía về gần nhau, rồi đổi bên."},{name:"Bear plank giữ tĩnh",detail:"Core · Vai · Đùi",level:"Cơ bản",sets:"3 hiệp × 20–30 giây",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Ở tư thế bốn điểm, nâng đầu gối khỏi sàn vài centimet. Giữ lưng phẳng, bụng siết và thở đều."},{name:"Plank kéo gối về khuỷu",detail:"Bụng · Cơ liên sườn · Vai",level:"Trung bình",sets:"3 hiệp × 8 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút",description:"Từ plank cao, đưa một gối về phía khuỷu cùng bên rồi trở lại. Giữ hông ổn định và đổi bên."},{name:"Plank chạm đầu gối",detail:"Core · Vai",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Giữ tư thế plank cao, lần lượt hạ một gối chạm nhẹ sàn rồi nâng lên. Siết bụng để giữ lưng trung lập."},{name:"Gập bụng chữ V co gối",detail:"Bụng · Core",level:"Trung bình",sets:"3 hiệp × 8–10 lần",equipment:"Thảm tập (tùy chọn)",time:"7 phút",description:"Ngồi ngả nhẹ, đồng thời nâng thân và kéo gối về phía ngực. Co gối để kiểm soát động tác và giữ thăng bằng."}]},{id:"legs",label:"Chân",en:"LEGS",x:43,y:61,side:"front",icon:"⌁",exercises:[{name:"Squat cơ bản",detail:"Đùi trước · Mông",level:"Cơ bản",sets:"3 hiệp × 12–15 lần",equipment:"Không cần dụng cụ",time:"8 phút"},{name:"Lunge tại chỗ",detail:"Đùi · Mông · Thăng bằng",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Không cần dụng cụ",time:"8 phút"},{name:"Glute bridge",detail:"Mông · Đùi sau",level:"Cơ bản",sets:"3 hiệp × 15 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút"},{name:"Ngồi dựa tường",detail:"Đùi trước · Mông",level:"Cơ bản",sets:"3 hiệp × 30–45 giây",equipment:"Bức tường trống",time:"6 phút"},{name:"Nhón gót đứng",detail:"Bắp chân",level:"Cơ bản",sets:"3 hiệp × 15 lần",equipment:"Không cần dụng cụ",time:"5 phút"},{name:"Sumo squat",detail:"Đùi trong · Mông",level:"Cơ bản",sets:"3 hiệp × 12–15 lần",equipment:"Không cần dụng cụ",time:"7 phút",description:"Đứng rộng hơn vai, mũi chân hướng chéo ra ngoài. Hạ hông giữa hai chân rồi đứng lên, giữ gối cùng hướng mũi chân."},{name:"Squat nhún ngắn",detail:"Đùi trước · Mông",level:"Trung bình",sets:"3 hiệp × 12 lần",equipment:"Không cần dụng cụ",time:"7 phút",description:"Hạ xuống tư thế squat vừa phải rồi nhún lên xuống trong biên độ nhỏ. Giữ gót chân trên sàn và lưng trung lập."},{name:"Lunge lùi",detail:"Đùi · Mông · Thăng bằng",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút",description:"Bước một chân ra sau, hạ người trong tầm thoải mái rồi đẩy chân trước để đứng lên. Đổi bên và giữ thân người thẳng."},{name:"Lunge ngang",detail:"Đùi trong · Mông",level:"Cơ bản",sets:"3 hiệp × 8–10 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút",description:"Bước rộng sang một bên, đẩy hông ra sau và gập gối chân bước. Chân còn lại duỗi thoải mái, rồi đẩy về giữa."},{name:"Split squat tại chỗ",detail:"Đùi trước · Mông",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút",description:"Đứng hai chân trước sau, hạ hông thẳng xuống trong tầm kiểm soát rồi đứng lên. Giữ bàn chân trước ổn định."},{name:"Bước lên bục thấp",detail:"Đùi · Mông · Bắp chân",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Bục thấp chắc chắn",time:"7 phút",description:"Bước một chân lên bục thấp chắc chắn, đẩy người đứng lên rồi bước xuống chậm. Đổi chân dẫn và giữ bục không trượt."},{name:"Glute bridge một chân",detail:"Mông · Đùi sau · Core",level:"Trung bình",sets:"3 hiệp × 8–10 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"7 phút",description:"Nằm ngửa co một gối, chân kia nâng nhẹ. Siết mông nâng hông, giữ hông cân bằng rồi hạ xuống."},{name:"Đá chân sau",detail:"Mông · Đùi sau",level:"Dễ",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Ở tư thế bốn điểm, siết mông đưa một chân ra sau và lên nhẹ, giữ gối cong. Hạ xuống có kiểm soát rồi đổi bên."},{name:"Mở gối ngang",detail:"Mông bên · Hông",level:"Dễ",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Ở tư thế bốn điểm, giữ gối gập và mở một chân sang bên trong tầm thoải mái. Giữ hông ổn định rồi đổi bên."},{name:"Nâng chân nằm nghiêng",detail:"Mông bên · Đùi ngoài",level:"Dễ",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm nghiêng, duỗi chân trên và nâng lên vừa phải rồi hạ chậm. Giữ mũi chân hướng về trước, đổi bên."},{name:"Nhón gót một chân",detail:"Bắp chân · Cổ chân",level:"Cơ bản",sets:"3 hiệp × 10–12 lần mỗi bên",equipment:"Ghế hoặc tường để vịn",time:"5 phút",description:"Đứng một chân, vịn nhẹ để giữ thăng bằng. Nâng gót lên rồi hạ xuống chậm, đổi chân sau mỗi hiệp."},{name:"Đi bộ gót chân nâng",detail:"Bắp chân · Cổ chân",level:"Dễ",sets:"3 hiệp × 20 bước",equipment:"Không cần dụng cụ",time:"5 phút",description:"Đi những bước ngắn với gót chân nâng khỏi sàn, giữ người thẳng và bước trong không gian an toàn."},{name:"Cuộn gân kheo bằng bước chân",detail:"Đùi sau · Mông",level:"Trung bình",sets:"3 hiệp × 6–8 lần",equipment:"Thảm tập (tùy chọn)",time:"7 phút",description:"Nằm ngửa co gối, nâng hông nhẹ. Từ từ bước từng gót chân ra xa rồi bước về, dừng nếu mất kiểm soát."},{name:"Hip hinge một chân",detail:"Đùi sau · Mông · Thăng bằng",level:"Trung bình",sets:"3 hiệp × 8 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút",description:"Đứng một chân, hơi gập gối và đẩy hông ra sau khi thân nghiêng về trước. Trở lại bằng cách siết mông, đổi bên."},{name:"Clamshell mở gối",detail:"Mông bên · Hông",level:"Dễ",sets:"3 hiệp × 12 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm nghiêng, co gối và giữ hai bàn chân chạm nhau. Mở gối trên lên rồi hạ chậm, không xoay hông ra sau."},{name:"Squat giữ tĩnh",detail:"Đùi trước · Mông · Core",level:"Cơ bản",sets:"3 hiệp × 20–30 giây",equipment:"Không cần dụng cụ",time:"5 phút",description:"Hạ vào tư thế squat thoải mái và giữ, đầu gối hướng cùng mũi chân. Đứng lên nếu tư thế gây đau hoặc mất ổn định."}]},{id:"back",label:"Lưng",en:"BACK",x:50,y:34,side:"back",icon:"↔",exercises:[{name:"Superman hold",detail:"Lưng dưới · Mông",level:"Cơ bản",sets:"3 hiệp × 20–30 giây",equipment:"Thảm tập (tùy chọn)",time:"6 phút"},{name:"Bird dog",detail:"Lưng · Core · Thăng bằng",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Không cần dụng cụ",time:"7 phút"},{name:"Reverse snow angel",detail:"Lưng trên · Vai sau",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Không cần dụng cụ",time:"6 phút"},{name:"Gập hông không tạ",detail:"Lưng dưới · Đùi sau · Mông",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Không cần dụng cụ",time:"6 phút"},{name:"Nâng tay chữ Y-T-W",detail:"Lưng trên · Vai sau",level:"Cơ bản",sets:"3 hiệp × 8 vòng",equipment:"Thảm tập (tùy chọn)",time:"7 phút"},{name:"Prone cobra",detail:"Lưng trên · Vai sau",level:"Dễ",sets:"3 hiệp × 15–20 giây",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm sấp, tay dọc thân và lòng bàn tay hướng xuống. Nâng nhẹ ngực, xoay vai mở ra và siết bả vai."},{name:"Bơi trên sàn",detail:"Lưng trên · Lưng dưới",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm sấp, nâng nhẹ tay và chân đối diện rồi đổi bên như động tác bơi. Giữ cổ trung lập và chuyển động nhỏ."},{name:"Nâng tay chữ W",detail:"Lưng trên · Vai sau",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm sấp, gập khuỷu tạo chữ W và nâng nhẹ tay khỏi sàn. Siết bả vai rồi hạ xuống chậm."},{name:"Nâng tay chữ Y",detail:"Lưng trên · Vai sau",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm sấp với tay chếch qua đầu tạo chữ Y. Nâng tay nhẹ khỏi sàn, giữ cổ thư giãn rồi hạ xuống."},{name:"Nâng tay chữ T",detail:"Lưng trên · Vai sau",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm sấp, dang tay sang ngang thành chữ T. Nâng nhẹ tay và siết bả vai, tránh nhún vai về phía tai."},{name:"Superman kéo khuỷu",detail:"Lưng trên · Lưng dưới",level:"Cơ bản",sets:"3 hiệp × 10 lần",equipment:"Thảm tập (tùy chọn)",time:"6 phút",description:"Nằm sấp, nâng nhẹ ngực và tay. Kéo khuỷu về phía hông như động tác chèo rồi duỗi tay ra trước."},{name:"Kéo khăn ngồi",detail:"Lưng giữa · Tay trước",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Khăn tập",time:"6 phút",description:"Ngồi duỗi chân, vòng khăn quanh bàn chân và giữ hai đầu. Kéo khuỷu về sau trong khi khăn tạo lực cản nhẹ."},{name:"Kéo ba lô cúi người",detail:"Lưng giữa · Tay trước",level:"Cơ bản",sets:"3 hiệp × 10–12 lần",equipment:"Ba lô nhẹ",time:"7 phút",description:"Gập hông với lưng trung lập, cầm ba lô nhẹ và kéo về phía bụng. Hạ xuống chậm, không giật người."},{name:"Kéo ba lô một tay",detail:"Lưng giữa · Tay trước",level:"Cơ bản",sets:"3 hiệp × 10 lần mỗi bên",equipment:"Ba lô nhẹ · Ghế chắc chắn",time:"7 phút",description:"Một tay chống lên ghế chắc chắn, tay kia kéo ba lô nhẹ về phía hông. Giữ lưng ổn định rồi đổi bên."},{name:"Kéo khăn đẳng trường",detail:"Lưng giữa · Vai sau",level:"Dễ",sets:"3 hiệp × 20 giây",equipment:"Khăn tập",time:"5 phút",description:"Giữ khăn trước ngực, kéo hai đầu ra ngoài và đồng thời đưa khuỷu tay ra sau. Siết bả vai, giữ nhịp thở đều."},{name:"Kéo khuỷu nằm sấp",detail:"Lưng trên · Vai sau",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Nằm sấp, đặt tay cạnh đầu. Kéo khuỷu về phía hông và siết bả vai, sau đó duỗi tay về trước."},{name:"Mèo-bò",detail:"Lưng · Core · Độ linh hoạt",level:"Dễ",sets:"3 hiệp × 8–10 lần",equipment:"Thảm tập (tùy chọn)",time:"5 phút",description:"Ở tư thế bốn điểm, luân phiên cong lưng lên và hạ bụng nhẹ xuống. Di chuyển chậm theo nhịp thở, không ép biên độ."},{name:"Ép bả vai đứng",detail:"Lưng giữa · Vai sau",level:"Dễ",sets:"3 hiệp × 12 lần",equipment:"Không cần dụng cụ",time:"5 phút",description:"Đứng thẳng, kéo hai bả vai nhẹ về phía nhau và giữ thoáng chốc rồi thả lỏng. Không ưỡn lưng quá mức."},{name:"Trượt tường cho lưng trên",detail:"Lưng trên · Vai",level:"Dễ",sets:"3 hiệp × 10 lần",equipment:"Bức tường trống",time:"5 phút",description:"Tựa lưng vào tường, giữ tay áp tường trong khả năng. Trượt tay lên xuống chậm, không cố nếu vai bị đau."},{name:"Kéo chai nước cúi người",detail:"Lưng giữa · Tay trước",level:"Cơ bản",sets:"3 hiệp × 12 lần",equipment:"Hai chai nước",time:"6 phút",description:"Gập hông nhẹ, giữ lưng thẳng và cầm chai nước. Kéo khuỷu tay về phía sau rồi hạ chai xuống có kiểm soát."},{name:"Tư thế em bé thư giãn lưng",detail:"Lưng · Hông · Độ linh hoạt",level:"Dễ",sets:"3 hiệp × 20–30 giây",equipment:"Thảm tập (tùy chọn)",time:"4 phút",description:"Quỳ gối, từ từ đưa hông về gót chân và vươn tay về trước trong tầm thoải mái. Thở chậm, không ép nếu đau gối."}]}],X1=[{label:"Tổng quan",icon:ev},{label:"Chọn bài tập",icon:Mi},{label:"Lịch sử tập",icon:hg},{label:"Trang phục",icon:pg}],q1={"Chống đẩy cơ bản":"Hạ thân người bằng cách gập khuỷu tay, sau đó đẩy lên trở lại. Giữ cơ thể thành một đường thẳng và siết bụng trong suốt động tác.","Chống đẩy rộng tay":"Thực hiện chống đẩy với hai tay đặt rộng hơn vai. Hạ ngực có kiểm soát và tránh để khuỷu tay mở quá rộng.","Chống đẩy dốc lên":"Đặt hai tay lên ghế hoặc bục chắc chắn, giữ thân người thẳng rồi hạ ngực về phía điểm tựa trước khi đẩy lên.","Chống đẩy gối":"Chống hai tay và đầu gối xuống sàn, giữ lưng thẳng rồi hạ ngực về phía sàn và đẩy người lên. Siết bụng để tránh võng lưng.","Ép ngực nằm với chai nước":"Nằm ngửa, giữ chai nước trên ngực với khuỷu tay gập nhẹ. Đẩy hai tay lên rồi hạ chậm về hai bên ngực.","Pike push-up":"Bắt đầu ở tư thế chữ V ngược, gập khuỷu tay để đưa đầu về gần sàn rồi đẩy người trở lại. Giữ hông cao và chuyển động có kiểm soát.","Nâng tay ngang":"Đứng thẳng, nâng hai tay sang ngang đến ngang vai rồi từ từ hạ xuống. Có thể dùng chai nước nhẹ và tránh nhún vai.","Chạm vai plank":"Ở tư thế plank cao, lần lượt chạm tay vào vai đối diện. Siết bụng và hạn chế xoay hông khi đổi bên.","Nâng tay trước":"Đứng thẳng, nâng hai tay ra trước đến ngang vai rồi hạ xuống chậm. Dùng chai nước nhẹ nếu phù hợp và không ngả người.","Xoay ngoài vai nằm nghiêng":"Nằm nghiêng, giữ khuỷu tay sát thân và gập 90 độ. Xoay cẳng tay lên nhẹ nhàng rồi hạ xuống, dùng tải rất nhẹ hoặc không tải.","Dip với ghế":"Chống tay lên ghế chắc chắn phía sau, gập khuỷu tay để hạ người rồi đẩy lên. Giữ vai ổn định và không hạ quá sâu.","Curl tay với chai nước":"Giữ khuỷu tay sát thân, cuốn chai nước về phía vai rồi hạ xuống chậm rãi mà không đung đưa người.","Chống đẩy kim cương":"Đặt hai tay gần nhau dưới ngực, tạo hình kim cương bằng ngón cái và ngón trỏ. Hạ người có kiểm soát rồi đẩy lên.","Duỗi tay sau qua đầu":"Cầm một chai nước bằng hai tay phía trên đầu, gập khuỷu tay để hạ chai ra sau rồi duỗi tay trở lại. Giữ khuỷu tay hướng về trước.","Cuốn búa với chai nước":"Đứng thẳng, giữ chai nước với lòng bàn tay hướng vào nhau. Gập khuỷu tay đưa chai lên rồi hạ xuống từ từ.","Plank cơ bản":"Chống cẳng tay và mũi chân, giữ thân người thẳng, siết bụng và mông. Dừng lại nếu lưng dưới bị võng hoặc đau.","Gập bụng":"Nằm ngửa, gập gối và nâng nhẹ vai khỏi sàn bằng cơ bụng. Không kéo cổ và hạ người xuống từ từ.","Dead bug":"Nằm ngửa, giữ lưng dưới áp nhẹ xuống sàn rồi duỗi tay và chân đối diện. Trở về tư thế ban đầu và đổi bên.","Plank nghiêng":"Chống một cẳng tay, xếp chân và nâng hông để thân người tạo thành đường thẳng. Giữ vai ổn định, sau đó đổi bên.","Nâng gối co bụng":"Nằm ngửa, gập gối và nâng chân về phía thân người bằng cách siết bụng. Hạ chân chậm, giữ lưng dưới áp nhẹ xuống sàn.","Squat cơ bản":"Đứng rộng bằng vai, đẩy hông ra sau và gập gối để hạ người. Giữ ngực mở, đầu gối hướng cùng chiều mũi chân rồi đứng lên.","Lunge tại chỗ":"Bước một chân lên trước, hạ hông đến khi hai gối gập thoải mái rồi đẩy về vị trí ban đầu. Giữ thân người vững và đổi bên.","Glute bridge":"Nằm ngửa co gối, siết mông để nâng hông đến khi thân người thẳng từ vai đến gối, sau đó hạ xuống có kiểm soát.","Ngồi dựa tường":"Tựa lưng vào tường, bước chân ra trước rồi trượt xuống đến tư thế ngồi thoải mái. Giữ đầu gối trên cổ chân và lưng áp tường.","Nhón gót đứng":"Đứng thẳng, bám nhẹ vào điểm tựa nếu cần. Nâng gót lên cao, giữ thoáng chốc rồi hạ xuống có kiểm soát.","Superman hold":"Nằm sấp, siết cơ lưng và mông để nâng nhẹ tay cùng chân khỏi sàn. Giữ cổ trung lập, không cố ưỡn quá mức.","Bird dog":"Ở tư thế bốn điểm, duỗi tay và chân đối diện trong khi giữ lưng và hông ổn định. Trở về chậm rồi đổi bên.","Reverse snow angel":"Nằm sấp, nâng nhẹ tay khỏi sàn và quét tay từ cạnh hông lên qua đầu rồi trở lại. Giữ vai thư giãn và chuyển động chậm.","Gập hông không tạ":"Đứng chân rộng bằng hông, đẩy hông ra sau và hơi gập gối trong khi giữ lưng trung lập. Siết mông để đứng thẳng trở lại.","Nâng tay chữ Y-T-W":"Nằm sấp, lần lượt đưa tay thành hình chữ Y, T và W, nâng nhẹ khỏi sàn. Giữ cổ thư giãn và siết nhẹ vùng lưng trên."},fh=[{id:"tee-shorts",label:"Áo thun trắng · Quần đùi trắng"},{id:"tank-shorts",label:"Áo ba lỗ · Quần đùi"},{id:"sport-joggers",label:"Áo thể thao · Quần dài"}],lg="fitbody-workout-history",ph="fitbody-active-session",Xa=4;function mh(s){return`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`}function Y1(s){const e=new Date,t=s.filter(m=>(m.status||"completed")==="completed"&&m.completedAt&&!Number.isNaN(new Date(m.completedAt).getTime())).sort((m,p)=>new Date(p.completedAt)-new Date(m.completedAt)),r=new Date(e.getFullYear(),e.getMonth(),e.getDate()-(e.getDay()+6)%7),o=t.filter(m=>{const p=new Date(m.completedAt);return p>=r&&p<=e}),c=new Set(t.map(m=>mh(new Date(m.completedAt)))),u=new Date(e.getFullYear(),e.getMonth(),e.getDate());c.has(mh(u))||u.setDate(u.getDate()-1);let d=0;for(;c.has(mh(u));)d+=1,u.setDate(u.getDate()-1);return{weeklyGoal:Xa,sessionsThisWeek:o.length,minutesThisWeek:o.reduce((m,p)=>m+(Number(p.durationMinutes)||0),0),streak:d,lastSession:t[0]||null}}function K1(){const[s,e]=ht.useState("chest"),[t,r]=ht.useState(()=>{const z=localStorage.getItem("fitbody-outfit-style-v2");return fh.some(Y=>Y.id===z)?z:fh[0].id}),[o,c]=ht.useState(""),[u,d]=ht.useState(()=>JSON.parse(localStorage.getItem("fitbody-workout")||"[]")),[m,p]=ht.useState(()=>JSON.parse(localStorage.getItem(lg)||"[]")),[_,y]=ht.useState(()=>JSON.parse(localStorage.getItem(ph)||"null")),[g,S]=ht.useState(""),[T,N]=ht.useState(null),[x,v]=ht.useState(!1),[P,O]=ht.useState("Tổng quan"),[C,U]=ht.useState("Tổng quan"),[L,E]=ht.useState("Tất cả"),R=Il.find(z=>z.id===s)||Il[0],V=ht.useMemo(()=>Y1(m),[m]),G=ht.useMemo(()=>R.exercises.filter(z=>{const Y=`${z.name} ${z.detail} ${z.equipment}`.toLowerCase().includes(o.toLowerCase()),Q=L==="Tất cả"||z.level===L;return Y&&Q}),[R,o,L]);ht.useEffect(()=>{localStorage.setItem("fitbody-workout",JSON.stringify(u))},[u]),ht.useEffect(()=>{localStorage.setItem(lg,JSON.stringify(m))},[m]),ht.useEffect(()=>{_?localStorage.setItem(ph,JSON.stringify(_)):localStorage.removeItem(ph)},[_]),ht.useEffect(()=>{localStorage.setItem("fitbody-outfit-style-v2",t)},[t]),ht.useEffect(()=>{if(!g)return;const z=setTimeout(()=>S(""),2400);return()=>clearTimeout(z)},[g]),ht.useEffect(()=>{if(!T&&!x)return;function z(Y){Y.key==="Escape"&&(N(null),x&&(v(!1),O(C)))}return document.addEventListener("keydown",z),()=>document.removeEventListener("keydown",z)},[T,x,C]);function F(){v(!1),O(C)}function W(z){const Y=u.some(Q=>Q.name===z.name);d(Y?u.filter(Q=>Q.name!==z.name):[...u,{...z,group:R.label}]),S(Y?"Đã xóa khỏi danh sách tập":"Đã thêm vào danh sách tập")}function j(z=u){if(_){O("Tổng quan"),S("Bạn đang có một buổi tập dở. Hãy hoàn thành hoặc hủy buổi đó trước nhé.");return}if(!z.length){O("Chọn bài tập");return}const Y=Date.now(),Q=`${Y}`,K=z.map(I=>({...I})),J=[...new Set(K.map(I=>I.group).filter(Boolean))];y({id:Q,startedAt:Y,exercises:K,groups:J}),p(I=>[{id:Q,name:J[0]?`Buổi tập ${J.join(" · ")}`:"Buổi tập cá nhân",status:"in-progress",startedAt:new Date(Y).toISOString(),durationMinutes:0,exerciseCount:K.length,exercises:K,groups:J},...I]),O("Tổng quan")}function H(){if(!_)return;const z=new Date().toISOString(),Y=Math.max(1,Math.round((Date.now()-_.startedAt)/6e4));p(Q=>Q.map(K=>K.id===_.id?{...K,status:"completed",completedAt:z,durationMinutes:Y}:K)),y(null)}function te(){if(!_)return;const z=new Date().toISOString(),Y=Math.max(0,Math.round((Date.now()-_.startedAt)/6e4));p(Q=>Q.map(K=>K.id===_.id?{...K,status:"incomplete",endedAt:z,durationMinutes:Y}:K)),y(null)}return M.createElement("div",{className:"app-shell"},M.createElement("aside",{className:"sidebar"},M.createElement("div",{className:"brand"},M.createElement("div",{className:"brand-mark"},M.createElement(Mi,{size:21,strokeWidth:2.8})),M.createElement("span",null,"FITBODY"),M.createElement("button",{className:"collapse-btn","aria-label":"Thu gọn menu"},M.createElement(Z_,{size:16}))),M.createElement("div",{className:"side-caption"},"KHÔNG GIAN TẬP LUYỆN"),M.createElement("nav",{className:"main-nav"},X1.map(({label:z,icon:Y})=>M.createElement("button",{key:z,onClick:()=>{z==="Trang phục"?(U(P),O(z),v(!0)):O(z)},className:`nav-item ${P===z?"selected":""}`},M.createElement(Y,{size:18}),M.createElement("span",null,z),z==="Chọn bài tập"&&M.createElement(Uu,{className:"nav-arrow",size:17})))),M.createElement("div",{className:"sidebar-spacer"}),M.createElement("div",{className:"weekly-card"},M.createElement("div",{className:"weekly-top"},M.createElement("span",null,"Tuần này"),M.createElement("span",{className:"week-dots"},M.createElement("i",null),M.createElement("i",null),M.createElement("i",null),M.createElement("i",null),M.createElement("i",null),M.createElement("i",null),M.createElement("i",null))),M.createElement("div",{className:"weekly-number"},V.sessionsThisWeek,M.createElement("span",null," / ",Xa," buổi tập")),M.createElement("div",{className:"weekly-track"},M.createElement("span",{style:{width:`${Math.min(V.sessionsThisWeek/Xa*100,100)}%`}})),M.createElement("div",{className:"weekly-note"},M.createElement(Wl,{size:13})," ",V.sessionsThisWeek>=Xa?"Đã đạt mục tiêu tuần!":`Còn ${Xa-V.sessionsThisWeek} buổi để đạt mục tiêu`)),M.createElement("button",{className:"profile"},M.createElement("div",{className:"avatar"},"B"),M.createElement("div",null,M.createElement("strong",null,"Buổi tập của bạn"),M.createElement("small",null,"Chế độ cá nhân")),M.createElement(J_,{size:16})),M.createElement("button",{className:"settings-link"},M.createElement(iv,{size:16})," Cài đặt")),M.createElement("main",{className:"main-area"},M.createElement("header",{className:"topbar"},M.createElement("div",{className:"breadcrumbs"},"Tập luyện ",M.createElement(Uu,{size:14})," ",M.createElement("span",null,P)),M.createElement("div",{className:"top-actions"},M.createElement("div",{className:"today-pill"},M.createElement("span",{className:"live-dot"})," HÔM NAY ",M.createElement("strong",null,new Intl.DateTimeFormat("vi-VN",{day:"2-digit",month:"2-digit"}).format(new Date))),M.createElement("button",{className:"icon-button","aria-label":"Thông báo"},M.createElement(Q_,{size:18}),M.createElement("i",null)),M.createElement("div",{className:"top-avatar"},"B"))),M.createElement("div",{className:"page-content"},P==="Tổng quan"?M.createElement(cv,{saved:u,stats:V,activeSession:_,onStartWorkout:j,onCompleteWorkout:H,onCancelWorkout:te,onChooseExercises:()=>O("Chọn bài tập")}):P==="Lịch sử tập"?M.createElement(W1,{history:m,activeSession:_,groups:Il.map(z=>z.label),onReplay:j,onContinue:()=>O("Tổng quan"),onChooseExercises:()=>O("Chọn bài tập")}):M.createElement(M.Fragment,null,M.createElement("section",{className:"welcome-row"},M.createElement("div",null,M.createElement("div",{className:"eyebrow"},M.createElement(rv,{size:14})," KHỞI ĐẦU BUỔI TẬP"),M.createElement("h1",null,"Chọn nhóm cơ ",M.createElement("span",null,"hôm nay")),M.createElement("p",null,"Chạm vào vùng cơ thể để khám phá các bài tập phù hợp với bạn.")),M.createElement("div",{className:"streak-badge"},M.createElement("div",{className:"streak-icon"},M.createElement(Wl,{size:20,fill:"currentColor"})),M.createElement("div",null,M.createElement("strong",null,"Ngày mới, năng lượng mới"),M.createElement("small",null,"Mỗi lần tập là một bước tiến.")))),M.createElement("section",{className:"workout-layout"},M.createElement("div",{className:"anatomy-panel panel"},M.createElement("div",{className:"panel-heading"},M.createElement("div",null,M.createElement("div",{className:"section-kicker"},"BẢN ĐỒ CƠ THỂ 3D"),M.createElement("h2",null,"Chọn vùng muốn tập")),M.createElement("div",{className:"model-drag-hint"},M.createElement(tv,{size:14})," Kéo để xoay")),M.createElement("div",{className:"anatomy-content"},M.createElement("div",{className:"figure-wrap"},M.createElement(rg,{selected:s,onSelect:e,outfit:t}),M.createElement("div",{className:"figure-hint"},M.createElement("span",{className:"hint-dot"})," Kéo mô hình để xem mọi góc")),M.createElement("div",{className:"muscle-list"},Il.map(z=>M.createElement("button",{key:z.id,className:`muscle-item ${s===z.id?"active":""}`,onClick:()=>e(z.id)},M.createElement("span",{className:"muscle-icon"},z.icon),M.createElement("span",{className:"muscle-copy"},M.createElement("strong",null,z.label),M.createElement("small",null,z.en)),M.createElement(Uu,{size:16}))))),M.createElement("div",{className:"anatomy-footer"},M.createElement("div",{className:"info-icon"},M.createElement($_,{size:17})),M.createElement("span",null,"Chọn một nhóm cơ để xem bài tập gợi ý dành cho bạn."))),M.createElement("section",{className:"suggestions-panel panel"},M.createElement("div",{className:"suggestion-head"},M.createElement("div",null,M.createElement("div",{className:"section-kicker"},"GỢI Ý CHO BẠN"),M.createElement("h2",null,R.label,M.createElement("span",{className:"exercise-count"},G.length," bài"))),M.createElement("div",{className:"target-icon"},M.createElement(gh,{size:19}))),M.createElement("p",{className:"suggestion-subtitle"},"Bài tập tại nhà · Không cần phòng gym"),M.createElement("div",{className:"suggestion-controls"},M.createElement("label",{className:"search-box"},M.createElement(im,{size:16}),M.createElement("input",{value:o,onChange:z=>c(z.target.value),placeholder:"Tìm bài tập..."}),M.createElement("kbd",null,"⌘ K")),M.createElement("select",{value:L,onChange:z=>E(z.target.value),"aria-label":"Lọc theo độ khó"},M.createElement("option",null,"Tất cả"),M.createElement("option",null,"Cơ bản"),M.createElement("option",null,"Dễ"),M.createElement("option",null,"Trung bình"))),M.createElement("div",{className:"exercise-list"},G.length?G.map((z,Y)=>{const Q=u.some(K=>K.name===z.name);return M.createElement("article",{className:"exercise-card",key:z.name},M.createElement("div",{className:"exercise-index"},"0",Y+1),M.createElement("button",{className:"exercise-details-button",onClick:()=>N({...z,group:R.label}),"aria-label":`Xem chi tiết bài ${z.name}`},M.createElement("div",{className:"exercise-body"},M.createElement("div",{className:"exercise-title-row"},M.createElement("h3",null,z.name),M.createElement("span",{className:`level level-${z.level==="Trung bình"?"mid":"easy"}`},z.level)),M.createElement("p",null,z.detail),M.createElement("div",{className:"exercise-meta"},M.createElement("span",null,M.createElement(Mi,{size:13}),z.sets),M.createElement("span",null,M.createElement(rs,{size:13}),z.time)),M.createElement("div",{className:"equipment-label"},z.equipment))),M.createElement("button",{className:`add-exercise ${Q?"added":""}`,onClick:()=>W(z),"aria-label":Q?"Xóa khỏi danh sách tập":"Thêm vào danh sách tập"},Q?M.createElement(cl,{size:17}):M.createElement(Fu,{size:18})))}):M.createElement("div",{className:"empty-state"},M.createElement(im,{size:23}),M.createElement("strong",null,"Chưa tìm thấy bài tập"),M.createElement("span",null,"Thử từ khóa khác hoặc đổi bộ lọc nhé."))),M.createElement("button",{className:"see-all",onClick:()=>S(`Đang hiển thị gợi ý cho nhóm cơ ${R.label}`)},"Khám phá nhóm cơ ",R.label,M.createElement(is,{size:16})))),M.createElement("section",{className:"bottom-row"},M.createElement("div",{className:"saved-panel panel"},M.createElement("div",{className:"saved-title"},M.createElement("div",{className:"saved-icon"},M.createElement(Mi,{size:16})),M.createElement("div",null,M.createElement("h3",null,"Danh sách tập của bạn"),M.createElement("p",null,"Các bài tập bạn đã chọn cho buổi tập")),M.createElement("span",{className:"saved-count"},u.length)),u.length?M.createElement("div",{className:"saved-chips"},u.slice(0,4).map(z=>M.createElement("span",{key:z.name},z.name,M.createElement("button",{onClick:()=>W(z),"aria-label":`Xóa ${z.name}`},M.createElement(Ul,{size:12})))),u.length>4&&M.createElement("span",{className:"more-chip"},"+",u.length-4," bài khác")):M.createElement("div",{className:"saved-empty"},"Nhấn ",M.createElement("span",{className:"plus-inline"},M.createElement(Fu,{size:12}))," ở bài tập gợi ý để thêm vào danh sách.")),M.createElement("div",{className:"session-card"},M.createElement("div",{className:"session-symbol"},M.createElement(sv,{size:19})),M.createElement("div",{className:"session-copy"},M.createElement("strong",null,_?"Buổi tập đang diễn ra":"Sẵn sàng bắt đầu?"),M.createElement("span",null,_?`${_.exercises.length} bài tập đang thực hiện`:u.length?`${u.length} bài tập đã được chọn`:"Chọn bài tập để lên kế hoạch buổi tập")),M.createElement("button",{onClick:()=>_?O("Tổng quan"):u.length?j(u):S("Hãy thêm ít nhất một bài tập trước nhé")},_?"Tiếp tục":u.length?"Bắt đầu tập":"Tạo buổi tập"," ",M.createElement(is,{size:15})))),M.createElement("footer",{className:"page-footer"},M.createElement("span",null,"FITBODY ",M.createElement("span",{className:"footer-separator"},"·")," Tập luyện theo cách của bạn"),M.createElement("span",null,M.createElement("span",{className:"footer-dot"})," Lưu tự động trên thiết bị"))))),x&&M.createElement("div",{className:"exercise-modal-backdrop",onMouseDown:z=>{z.target===z.currentTarget&&F()}},M.createElement("section",{className:"exercise-modal outfit-modal",role:"dialog","aria-modal":"true","aria-labelledby":"outfit-modal-title"},M.createElement("button",{className:"exercise-modal-close",onClick:F,"aria-label":"Đóng tủ trang phục"},M.createElement(Ul,{size:19})),M.createElement("div",{className:"section-kicker"},"TÙY CHỈNH NHÂN VẬT"),M.createElement("h2",{id:"outfit-modal-title"},"Tủ trang phục"),M.createElement("p",{className:"outfit-modal-description"},"Chọn trang phục cho chàng trai FITBODY. Bộ đồ của bạn sẽ được lưu tự động."),M.createElement("div",{className:"wardrobe-layout"},M.createElement("div",{className:"wardrobe-preview"},M.createElement("div",{className:"figure-label"},"XEM TRƯỚC"),M.createElement(rg,{selected:s,onSelect:e,outfit:t,selectable:!1})),M.createElement("div",{className:"wardrobe-options"},fh.map(z=>M.createElement("button",{key:z.id,className:`outfit-option ${t===z.id?"active":""}`,onClick:()=>r(z.id),"aria-pressed":t===z.id},M.createElement("span",{className:"outfit-option-icon"},M.createElement(pg,{size:17})),M.createElement("span",{className:"outfit-option-copy"},M.createElement("strong",null,z.label),M.createElement("small",null,t===z.id?"Đang mặc":"Chọn trang phục")),t===z.id&&M.createElement(cl,{size:16}))))),M.createElement("button",{className:"modal-save-button",onClick:F},"Hoàn tất"))),T&&M.createElement("div",{className:"exercise-modal-backdrop",onMouseDown:z=>{z.target===z.currentTarget&&N(null)}},M.createElement("section",{className:"exercise-modal",role:"dialog","aria-modal":"true","aria-labelledby":"exercise-modal-title"},M.createElement("button",{className:"exercise-modal-close",onClick:()=>N(null),"aria-label":"Đóng chi tiết bài tập"},M.createElement(Ul,{size:19})),M.createElement("div",{className:"section-kicker"},"CHI TIẾT BÀI TẬP · ",T.group.toUpperCase()),M.createElement("h2",{id:"exercise-modal-title"},T.name),M.createElement("div",{className:"exercise-modal-meta"},M.createElement("span",null,M.createElement(Mi,{size:14}),T.sets),M.createElement("span",null,M.createElement(rs,{size:14}),T.time),M.createElement("span",null,T.level)),M.createElement("div",{className:"exercise-modal-section"},M.createElement("h3",null,"Mô tả bài tập"),M.createElement("p",null,T.description||q1[T.name])),M.createElement("div",{className:"exercise-modal-section"},M.createElement("h3",null,"Nhóm cơ tác động"),M.createElement("div",{className:"muscle-tags"},T.detail.split(" · ").map(z=>M.createElement("span",{key:z},z)))),M.createElement("div",{className:"exercise-modal-section"},M.createElement("h3",null,"Dụng cụ"),M.createElement("p",null,T.equipment)),M.createElement("div",{className:"exercise-modal-section video-guides"},M.createElement("h3",null,M.createElement(av,{size:17})," Video hướng dẫn trên YouTube"),M.createElement("div",{className:"video-guide-links"},[{label:"Hướng dẫn tiếng Việt",query:`${T.name} hướng dẫn tập đúng kỹ thuật`},{label:"Video hướng dẫn kỹ thuật",query:`${T.name} exercise tutorial proper form`}].map(({label:z,query:Y})=>M.createElement("a",{key:z,href:`https://www.youtube.com/results?search_query=${encodeURIComponent(Y)}`,target:"_blank",rel:"noreferrer"},M.createElement("span",{className:"video-play"},"▶"),M.createElement("span",null,z,M.createElement("small",null,"Mở kết quả video trên YouTube")),M.createElement(j_,{size:15}))))),M.createElement("button",{className:"modal-save-button",onClick:()=>W(T)},u.some(z=>z.name===T.name)?M.createElement(cl,{size:16}):M.createElement(Fu,{size:16}),u.some(z=>z.name===T.name)?"Đã thêm vào danh sách tập":"Thêm vào danh sách tập"))),g&&M.createElement("div",{className:"toast"},M.createElement(cl,{size:16}),g))}X_.createRoot(document.getElementById("root")).render(M.createElement(M.StrictMode,null,M.createElement(K1,null)));
