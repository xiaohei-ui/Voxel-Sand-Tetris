(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();function rc(t){const e=Object.create(null);for(const n of t.split(","))e[n]=1;return n=>n in e}const pt={},Sr=[],Fn=()=>{},rh=()=>!1,Vo=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&(t.charCodeAt(2)>122||t.charCodeAt(2)<97),sc=t=>t.startsWith("onUpdate:"),Ut=Object.assign,oc=(t,e)=>{const n=t.indexOf(e);n>-1&&t.splice(n,1)},_p=Object.prototype.hasOwnProperty,st=(t,e)=>_p.call(t,e),Ge=Array.isArray,Mr=t=>ys(t)==="[object Map]",sh=t=>ys(t)==="[object Set]",eu=t=>ys(t)==="[object Date]",qe=t=>typeof t=="function",Et=t=>typeof t=="string",Vn=t=>typeof t=="symbol",lt=t=>t!==null&&typeof t=="object",oh=t=>(lt(t)||qe(t))&&qe(t.then)&&qe(t.catch),ah=Object.prototype.toString,ys=t=>ah.call(t),xp=t=>ys(t).slice(8,-1),lh=t=>ys(t)==="[object Object]",ac=t=>Et(t)&&t!=="NaN"&&t[0]!=="-"&&""+parseInt(t,10)===t,is=rc(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),zo=t=>{const e=Object.create(null);return(n=>e[n]||(e[n]=t(n)))},vp=/-\w/g,Pi=zo(t=>t.replace(vp,e=>e.slice(1).toUpperCase())),Sp=/\B([A-Z])/g,Ji=zo(t=>t.replace(Sp,"-$1").toLowerCase()),ch=zo(t=>t.charAt(0).toUpperCase()+t.slice(1)),ea=zo(t=>t?`on${ch(t)}`:""),Ci=(t,e)=>!Object.is(t,e),ta=(t,...e)=>{for(let n=0;n<t.length;n++)t[n](...e)},uh=(t,e,n,i=!1)=>{Object.defineProperty(t,e,{configurable:!0,enumerable:!1,writable:i,value:n})},Mp=t=>{const e=parseFloat(t);return isNaN(e)?t:e};let tu;const Go=()=>tu||(tu=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function lc(t){if(Ge(t)){const e={};for(let n=0;n<t.length;n++){const i=t[n],r=Et(i)?Tp(i):lc(i);if(r)for(const s in r)e[s]=r[s]}return e}else if(Et(t)||lt(t))return t}const Ep=/;(?![^(]*\))/g,yp=/:([^]+)/,bp=/\/\*[^]*?\*\//g;function Tp(t){const e={};return t.replace(bp,"").split(Ep).forEach(n=>{if(n){const i=n.split(yp);i.length>1&&(e[i[0].trim()]=i[1].trim())}}),e}function Rr(t){let e="";if(Et(t))e=t;else if(Ge(t))for(let n=0;n<t.length;n++){const i=Rr(t[n]);i&&(e+=i+" ")}else if(lt(t))for(const n in t)t[n]&&(e+=n+" ");return e.trim()}const Ap="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",wp=rc(Ap);function fh(t){return!!t||t===""}function Rp(t,e){if(t.length!==e.length)return!1;let n=!0;for(let i=0;n&&i<t.length;i++)n=cc(t[i],e[i]);return n}function cc(t,e){if(t===e)return!0;let n=eu(t),i=eu(e);if(n||i)return n&&i?t.getTime()===e.getTime():!1;if(n=Vn(t),i=Vn(e),n||i)return t===e;if(n=Ge(t),i=Ge(e),n||i)return n&&i?Rp(t,e):!1;if(n=lt(t),i=lt(e),n||i){if(!n||!i)return!1;const r=Object.keys(t).length,s=Object.keys(e).length;if(r!==s)return!1;for(const o in t){const a=t.hasOwnProperty(o),l=e.hasOwnProperty(o);if(a&&!l||!a&&l||!cc(t[o],e[o]))return!1}}return String(t)===String(e)}const hh=t=>!!(t&&t.__v_isRef===!0),gt=t=>Et(t)?t:t==null?"":Ge(t)||lt(t)&&(t.toString===ah||!qe(t.toString))?hh(t)?gt(t.value):JSON.stringify(t,dh,2):String(t),dh=(t,e)=>hh(e)?dh(t,e.value):Mr(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((n,[i,r],s)=>(n[na(i,s)+" =>"]=r,n),{})}:sh(e)?{[`Set(${e.size})`]:[...e.values()].map(n=>na(n))}:Vn(e)?na(e):lt(e)&&!Ge(e)&&!lh(e)?String(e):e,na=(t,e="")=>{var n;return Vn(t)?`Symbol(${(n=t.description)!=null?n:e})`:t};let Jt;class Cp{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.__v_skip=!0,this.parent=Jt,!e&&Jt&&(this.index=(Jt.scopes||(Jt.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,n;if(this.scopes)for(e=0,n=this.scopes.length;e<n;e++)this.scopes[e].pause();for(e=0,n=this.effects.length;e<n;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,n;if(this.scopes)for(e=0,n=this.scopes.length;e<n;e++)this.scopes[e].resume();for(e=0,n=this.effects.length;e<n;e++)this.effects[e].resume()}}run(e){if(this._active){const n=Jt;try{return Jt=this,e()}finally{Jt=n}}}on(){++this._on===1&&(this.prevScope=Jt,Jt=this)}off(){this._on>0&&--this._on===0&&(Jt=this.prevScope,this.prevScope=void 0)}stop(e){if(this._active){this._active=!1;let n,i;for(n=0,i=this.effects.length;n<i;n++)this.effects[n].stop();for(this.effects.length=0,n=0,i=this.cleanups.length;n<i;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){for(n=0,i=this.scopes.length;n<i;n++)this.scopes[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0}}}function Pp(){return Jt}let dt;const ia=new WeakSet;class ph{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Jt&&Jt.active&&Jt.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,ia.has(this)&&(ia.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||gh(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,nu(this),_h(this);const e=dt,n=En;dt=this,En=!0;try{return this.fn()}finally{xh(this),dt=e,En=n,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)hc(e);this.deps=this.depsTail=void 0,nu(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?ia.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){ja(this)&&this.run()}get dirty(){return ja(this)}}let mh=0,rs,ss;function gh(t,e=!1){if(t.flags|=8,e){t.next=ss,ss=t;return}t.next=rs,rs=t}function uc(){mh++}function fc(){if(--mh>0)return;if(ss){let e=ss;for(ss=void 0;e;){const n=e.next;e.next=void 0,e.flags&=-9,e=n}}let t;for(;rs;){let e=rs;for(rs=void 0;e;){const n=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(i){t||(t=i)}e=n}}if(t)throw t}function _h(t){for(let e=t.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function xh(t){let e,n=t.depsTail,i=n;for(;i;){const r=i.prevDep;i.version===-1?(i===n&&(n=r),hc(i),Dp(i)):e=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=r}t.deps=e,t.depsTail=n}function ja(t){for(let e=t.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(vh(e.dep.computed)||e.dep.version!==e.version))return!0;return!!t._dirty}function vh(t){if(t.flags&4&&!(t.flags&16)||(t.flags&=-17,t.globalVersion===hs)||(t.globalVersion=hs,!t.isSSR&&t.flags&128&&(!t.deps&&!t._dirty||!ja(t))))return;t.flags|=2;const e=t.dep,n=dt,i=En;dt=t,En=!0;try{_h(t);const r=t.fn(t._value);(e.version===0||Ci(r,t._value))&&(t.flags|=128,t._value=r,e.version++)}catch(r){throw e.version++,r}finally{dt=n,En=i,xh(t),t.flags&=-3}}function hc(t,e=!1){const{dep:n,prevSub:i,nextSub:r}=t;if(i&&(i.nextSub=r,t.prevSub=void 0),r&&(r.prevSub=i,t.nextSub=void 0),n.subs===t&&(n.subs=i,!i&&n.computed)){n.computed.flags&=-5;for(let s=n.computed.deps;s;s=s.nextDep)hc(s,!0)}!e&&!--n.sc&&n.map&&n.map.delete(n.key)}function Dp(t){const{prevDep:e,nextDep:n}=t;e&&(e.nextDep=n,t.prevDep=void 0),n&&(n.prevDep=e,t.nextDep=void 0)}let En=!0;const Sh=[];function li(){Sh.push(En),En=!1}function ci(){const t=Sh.pop();En=t===void 0?!0:t}function nu(t){const{cleanup:e}=t;if(t.cleanup=void 0,e){const n=dt;dt=void 0;try{e()}finally{dt=n}}}let hs=0;class Lp{constructor(e,n){this.sub=e,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class dc{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!dt||!En||dt===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==dt)n=this.activeLink=new Lp(dt,this),dt.deps?(n.prevDep=dt.depsTail,dt.depsTail.nextDep=n,dt.depsTail=n):dt.deps=dt.depsTail=n,Mh(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const i=n.nextDep;i.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=i),n.prevDep=dt.depsTail,n.nextDep=void 0,dt.depsTail.nextDep=n,dt.depsTail=n,dt.deps===n&&(dt.deps=i)}return n}trigger(e){this.version++,hs++,this.notify(e)}notify(e){uc();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{fc()}}}function Mh(t){if(t.dep.sc++,t.sub.flags&4){const e=t.dep.computed;if(e&&!t.dep.subs){e.flags|=20;for(let i=e.deps;i;i=i.nextDep)Mh(i)}const n=t.dep.subs;n!==t&&(t.prevSub=n,n&&(n.nextSub=t)),t.dep.subs=t}}const Za=new WeakMap,$i=Symbol(""),Ja=Symbol(""),ds=Symbol("");function Vt(t,e,n){if(En&&dt){let i=Za.get(t);i||Za.set(t,i=new Map);let r=i.get(n);r||(i.set(n,r=new dc),r.map=i,r.key=n),r.track()}}function ti(t,e,n,i,r,s){const o=Za.get(t);if(!o){hs++;return}const a=l=>{l&&l.trigger()};if(uc(),e==="clear")o.forEach(a);else{const l=Ge(t),c=l&&ac(n);if(l&&n==="length"){const f=Number(i);o.forEach((h,u)=>{(u==="length"||u===ds||!Vn(u)&&u>=f)&&a(h)})}else switch((n!==void 0||o.has(void 0))&&a(o.get(n)),c&&a(o.get(ds)),e){case"add":l?c&&a(o.get("length")):(a(o.get($i)),Mr(t)&&a(o.get(Ja)));break;case"delete":l||(a(o.get($i)),Mr(t)&&a(o.get(Ja)));break;case"set":Mr(t)&&a(o.get($i));break}}fc()}function nr(t){const e=rt(t);return e===t?e:(Vt(e,"iterate",ds),mn(t)?e:e.map(bn))}function Ho(t){return Vt(t=rt(t),"iterate",ds),t}function yi(t,e){return ui(t)?Cr(ji(t)?bn(e):e):bn(e)}const Ip={__proto__:null,[Symbol.iterator](){return ra(this,Symbol.iterator,t=>yi(this,t))},concat(...t){return nr(this).concat(...t.map(e=>Ge(e)?nr(e):e))},entries(){return ra(this,"entries",t=>(t[1]=yi(this,t[1]),t))},every(t,e){return qn(this,"every",t,e,void 0,arguments)},filter(t,e){return qn(this,"filter",t,e,n=>n.map(i=>yi(this,i)),arguments)},find(t,e){return qn(this,"find",t,e,n=>yi(this,n),arguments)},findIndex(t,e){return qn(this,"findIndex",t,e,void 0,arguments)},findLast(t,e){return qn(this,"findLast",t,e,n=>yi(this,n),arguments)},findLastIndex(t,e){return qn(this,"findLastIndex",t,e,void 0,arguments)},forEach(t,e){return qn(this,"forEach",t,e,void 0,arguments)},includes(...t){return sa(this,"includes",t)},indexOf(...t){return sa(this,"indexOf",t)},join(t){return nr(this).join(t)},lastIndexOf(...t){return sa(this,"lastIndexOf",t)},map(t,e){return qn(this,"map",t,e,void 0,arguments)},pop(){return Hr(this,"pop")},push(...t){return Hr(this,"push",t)},reduce(t,...e){return iu(this,"reduce",t,e)},reduceRight(t,...e){return iu(this,"reduceRight",t,e)},shift(){return Hr(this,"shift")},some(t,e){return qn(this,"some",t,e,void 0,arguments)},splice(...t){return Hr(this,"splice",t)},toReversed(){return nr(this).toReversed()},toSorted(t){return nr(this).toSorted(t)},toSpliced(...t){return nr(this).toSpliced(...t)},unshift(...t){return Hr(this,"unshift",t)},values(){return ra(this,"values",t=>yi(this,t))}};function ra(t,e,n){const i=Ho(t),r=i[e]();return i!==t&&!mn(t)&&(r._next=r.next,r.next=()=>{const s=r._next();return s.done||(s.value=n(s.value)),s}),r}const Up=Array.prototype;function qn(t,e,n,i,r,s){const o=Ho(t),a=o!==t&&!mn(t),l=o[e];if(l!==Up[e]){const h=l.apply(t,s);return a?bn(h):h}let c=n;o!==t&&(a?c=function(h,u){return n.call(this,yi(t,h),u,t)}:n.length>2&&(c=function(h,u){return n.call(this,h,u,t)}));const f=l.call(o,c,i);return a&&r?r(f):f}function iu(t,e,n,i){const r=Ho(t);let s=n;return r!==t&&(mn(t)?n.length>3&&(s=function(o,a,l){return n.call(this,o,a,l,t)}):s=function(o,a,l){return n.call(this,o,yi(t,a),l,t)}),r[e](s,...i)}function sa(t,e,n){const i=rt(t);Vt(i,"iterate",ds);const r=i[e](...n);return(r===-1||r===!1)&&gc(n[0])?(n[0]=rt(n[0]),i[e](...n)):r}function Hr(t,e,n=[]){li(),uc();const i=rt(t)[e].apply(t,n);return fc(),ci(),i}const Np=rc("__proto__,__v_isRef,__isVue"),Eh=new Set(Object.getOwnPropertyNames(Symbol).filter(t=>t!=="arguments"&&t!=="caller").map(t=>Symbol[t]).filter(Vn));function Fp(t){Vn(t)||(t=String(t));const e=rt(this);return Vt(e,"has",t),e.hasOwnProperty(t)}class yh{constructor(e=!1,n=!1){this._isReadonly=e,this._isShallow=n}get(e,n,i){if(n==="__v_skip")return e.__v_skip;const r=this._isReadonly,s=this._isShallow;if(n==="__v_isReactive")return!r;if(n==="__v_isReadonly")return r;if(n==="__v_isShallow")return s;if(n==="__v_raw")return i===(r?s?qp:wh:s?Ah:Th).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(i)?e:void 0;const o=Ge(e);if(!r){let l;if(o&&(l=Ip[n]))return l;if(n==="hasOwnProperty")return Fp}const a=Reflect.get(e,n,Gt(e)?e:i);if((Vn(n)?Eh.has(n):Np(n))||(r||Vt(e,"get",n),s))return a;if(Gt(a)){const l=o&&ac(n)?a:a.value;return r&&lt(l)?el(l):l}return lt(a)?r?el(a):ko(a):a}}class bh extends yh{constructor(e=!1){super(!1,e)}set(e,n,i,r){let s=e[n];const o=Ge(e)&&ac(n);if(!this._isShallow){const c=ui(s);if(!mn(i)&&!ui(i)&&(s=rt(s),i=rt(i)),!o&&Gt(s)&&!Gt(i))return c||(s.value=i),!0}const a=o?Number(n)<e.length:st(e,n),l=Reflect.set(e,n,i,Gt(e)?e:r);return e===rt(r)&&(a?Ci(i,s)&&ti(e,"set",n,i):ti(e,"add",n,i)),l}deleteProperty(e,n){const i=st(e,n);e[n];const r=Reflect.deleteProperty(e,n);return r&&i&&ti(e,"delete",n,void 0),r}has(e,n){const i=Reflect.has(e,n);return(!Vn(n)||!Eh.has(n))&&Vt(e,"has",n),i}ownKeys(e){return Vt(e,"iterate",Ge(e)?"length":$i),Reflect.ownKeys(e)}}class Op extends yh{constructor(e=!1){super(!0,e)}set(e,n){return!0}deleteProperty(e,n){return!0}}const Bp=new bh,Vp=new Op,zp=new bh(!0);const Qa=t=>t,Ls=t=>Reflect.getPrototypeOf(t);function Gp(t,e,n){return function(...i){const r=this.__v_raw,s=rt(r),o=Mr(s),a=t==="entries"||t===Symbol.iterator&&o,l=t==="keys"&&o,c=r[t](...i),f=n?Qa:e?Cr:bn;return!e&&Vt(s,"iterate",l?Ja:$i),Ut(Object.create(c),{next(){const{value:h,done:u}=c.next();return u?{value:h,done:u}:{value:a?[f(h[0]),f(h[1])]:f(h),done:u}}})}}function Is(t){return function(...e){return t==="delete"?!1:t==="clear"?void 0:this}}function Hp(t,e){const n={get(r){const s=this.__v_raw,o=rt(s),a=rt(r);t||(Ci(r,a)&&Vt(o,"get",r),Vt(o,"get",a));const{has:l}=Ls(o),c=e?Qa:t?Cr:bn;if(l.call(o,r))return c(s.get(r));if(l.call(o,a))return c(s.get(a));s!==o&&s.get(r)},get size(){const r=this.__v_raw;return!t&&Vt(rt(r),"iterate",$i),r.size},has(r){const s=this.__v_raw,o=rt(s),a=rt(r);return t||(Ci(r,a)&&Vt(o,"has",r),Vt(o,"has",a)),r===a?s.has(r):s.has(r)||s.has(a)},forEach(r,s){const o=this,a=o.__v_raw,l=rt(a),c=e?Qa:t?Cr:bn;return!t&&Vt(l,"iterate",$i),a.forEach((f,h)=>r.call(s,c(f),c(h),o))}};return Ut(n,t?{add:Is("add"),set:Is("set"),delete:Is("delete"),clear:Is("clear")}:{add(r){!e&&!mn(r)&&!ui(r)&&(r=rt(r));const s=rt(this);return Ls(s).has.call(s,r)||(s.add(r),ti(s,"add",r,r)),this},set(r,s){!e&&!mn(s)&&!ui(s)&&(s=rt(s));const o=rt(this),{has:a,get:l}=Ls(o);let c=a.call(o,r);c||(r=rt(r),c=a.call(o,r));const f=l.call(o,r);return o.set(r,s),c?Ci(s,f)&&ti(o,"set",r,s):ti(o,"add",r,s),this},delete(r){const s=rt(this),{has:o,get:a}=Ls(s);let l=o.call(s,r);l||(r=rt(r),l=o.call(s,r)),a&&a.call(s,r);const c=s.delete(r);return l&&ti(s,"delete",r,void 0),c},clear(){const r=rt(this),s=r.size!==0,o=r.clear();return s&&ti(r,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(r=>{n[r]=Gp(r,t,e)}),n}function pc(t,e){const n=Hp(t,e);return(i,r,s)=>r==="__v_isReactive"?!t:r==="__v_isReadonly"?t:r==="__v_raw"?i:Reflect.get(st(n,r)&&r in i?n:i,r,s)}const kp={get:pc(!1,!1)},Wp={get:pc(!1,!0)},Xp={get:pc(!0,!1)};const Th=new WeakMap,Ah=new WeakMap,wh=new WeakMap,qp=new WeakMap;function Yp(t){switch(t){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Kp(t){return t.__v_skip||!Object.isExtensible(t)?0:Yp(xp(t))}function ko(t){return ui(t)?t:mc(t,!1,Bp,kp,Th)}function Rh(t){return mc(t,!1,zp,Wp,Ah)}function el(t){return mc(t,!0,Vp,Xp,wh)}function mc(t,e,n,i,r){if(!lt(t)||t.__v_raw&&!(e&&t.__v_isReactive))return t;const s=Kp(t);if(s===0)return t;const o=r.get(t);if(o)return o;const a=new Proxy(t,s===2?i:n);return r.set(t,a),a}function ji(t){return ui(t)?ji(t.__v_raw):!!(t&&t.__v_isReactive)}function ui(t){return!!(t&&t.__v_isReadonly)}function mn(t){return!!(t&&t.__v_isShallow)}function gc(t){return t?!!t.__v_raw:!1}function rt(t){const e=t&&t.__v_raw;return e?rt(e):t}function $p(t){return!st(t,"__v_skip")&&Object.isExtensible(t)&&uh(t,"__v_skip",!0),t}const bn=t=>lt(t)?ko(t):t,Cr=t=>lt(t)?el(t):t;function Gt(t){return t?t.__v_isRef===!0:!1}function bo(t){return Ch(t,!1)}function jp(t){return Ch(t,!0)}function Ch(t,e){return Gt(t)?t:new Zp(t,e)}class Zp{constructor(e,n){this.dep=new dc,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?e:rt(e),this._value=n?e:bn(e),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(e){const n=this._rawValue,i=this.__v_isShallow||mn(e)||ui(e);e=i?e:rt(e),Ci(e,n)&&(this._rawValue=e,this._value=i?e:bn(e),this.dep.trigger())}}function en(t){return Gt(t)?t.value:t}const Jp={get:(t,e,n)=>e==="__v_raw"?t:en(Reflect.get(t,e,n)),set:(t,e,n,i)=>{const r=t[e];return Gt(r)&&!Gt(n)?(r.value=n,!0):Reflect.set(t,e,n,i)}};function Ph(t){return ji(t)?t:new Proxy(t,Jp)}class Qp{constructor(e,n,i){this.fn=e,this.setter=n,this._value=void 0,this.dep=new dc(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=hs-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&dt!==this)return gh(this,!0),!0}get value(){const e=this.dep.track();return vh(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function em(t,e,n=!1){let i,r;return qe(t)?i=t:(i=t.get,r=t.set),new Qp(i,r,n)}const Us={},To=new WeakMap;let Hi;function tm(t,e=!1,n=Hi){if(n){let i=To.get(n);i||To.set(n,i=[]),i.push(t)}}function nm(t,e,n=pt){const{immediate:i,deep:r,once:s,scheduler:o,augmentJob:a,call:l}=n,c=b=>r?b:mn(b)||r===!1||r===0?Ai(b,1):Ai(b);let f,h,u,d,g=!1,v=!1;if(Gt(t)?(h=()=>t.value,g=mn(t)):ji(t)?(h=()=>c(t),g=!0):Ge(t)?(v=!0,g=t.some(b=>ji(b)||mn(b)),h=()=>t.map(b=>{if(Gt(b))return b.value;if(ji(b))return c(b);if(qe(b))return l?l(b,2):b()})):qe(t)?e?h=l?()=>l(t,2):t:h=()=>{if(u){li();try{u()}finally{ci()}}const b=Hi;Hi=f;try{return l?l(t,3,[d]):t(d)}finally{Hi=b}}:h=Fn,e&&r){const b=h,P=r===!0?1/0:r;h=()=>Ai(b(),P)}const m=Pp(),p=()=>{f.stop(),m&&m.active&&oc(m.effects,f)};if(s&&e){const b=e;e=(...P)=>{b(...P),p()}}let M=v?new Array(t.length).fill(Us):Us;const A=b=>{if(!(!(f.flags&1)||!f.dirty&&!b))if(e){const P=f.run();if(r||g||(v?P.some((D,L)=>Ci(D,M[L])):Ci(P,M))){u&&u();const D=Hi;Hi=f;try{const L=[P,M===Us?void 0:v&&M[0]===Us?[]:M,d];M=P,l?l(e,3,L):e(...L)}finally{Hi=D}}}else f.run()};return a&&a(A),f=new ph(h),f.scheduler=o?()=>o(A,!1):A,d=b=>tm(b,!1,f),u=f.onStop=()=>{const b=To.get(f);if(b){if(l)l(b,4);else for(const P of b)P();To.delete(f)}},e?i?A(!0):M=f.run():o?o(A.bind(null,!0),!0):f.run(),p.pause=f.pause.bind(f),p.resume=f.resume.bind(f),p.stop=p,p}function Ai(t,e=1/0,n){if(e<=0||!lt(t)||t.__v_skip||(n=n||new Map,(n.get(t)||0)>=e))return t;if(n.set(t,e),e--,Gt(t))Ai(t.value,e,n);else if(Ge(t))for(let i=0;i<t.length;i++)Ai(t[i],e,n);else if(sh(t)||Mr(t))t.forEach(i=>{Ai(i,e,n)});else if(lh(t)){for(const i in t)Ai(t[i],e,n);for(const i of Object.getOwnPropertySymbols(t))Object.prototype.propertyIsEnumerable.call(t,i)&&Ai(t[i],e,n)}return t}function bs(t,e,n,i){try{return i?t(...i):t()}catch(r){Wo(r,e,n)}}function zn(t,e,n,i){if(qe(t)){const r=bs(t,e,n,i);return r&&oh(r)&&r.catch(s=>{Wo(s,e,n)}),r}if(Ge(t)){const r=[];for(let s=0;s<t.length;s++)r.push(zn(t[s],e,n,i));return r}}function Wo(t,e,n,i=!0){const r=e?e.vnode:null,{errorHandler:s,throwUnhandledErrorInProduction:o}=e&&e.appContext.config||pt;if(e){let a=e.parent;const l=e.proxy,c=`https://vuejs.org/error-reference/#runtime-${n}`;for(;a;){const f=a.ec;if(f){for(let h=0;h<f.length;h++)if(f[h](t,l,c)===!1)return}a=a.parent}if(s){li(),bs(s,null,10,[t,l,c]),ci();return}}im(t,n,r,i,o)}function im(t,e,n,i=!0,r=!1){if(r)throw t;console.error(t)}const Xt=[];let Pn=-1;const Er=[];let bi=null,xr=0;const Dh=Promise.resolve();let Ao=null;function Lh(t){const e=Ao||Dh;return t?e.then(this?t.bind(this):t):e}function rm(t){let e=Pn+1,n=Xt.length;for(;e<n;){const i=e+n>>>1,r=Xt[i],s=ps(r);s<t||s===t&&r.flags&2?e=i+1:n=i}return e}function _c(t){if(!(t.flags&1)){const e=ps(t),n=Xt[Xt.length-1];!n||!(t.flags&2)&&e>=ps(n)?Xt.push(t):Xt.splice(rm(e),0,t),t.flags|=1,Ih()}}function Ih(){Ao||(Ao=Dh.then(Nh))}function sm(t){Ge(t)?Er.push(...t):bi&&t.id===-1?bi.splice(xr+1,0,t):t.flags&1||(Er.push(t),t.flags|=1),Ih()}function ru(t,e,n=Pn+1){for(;n<Xt.length;n++){const i=Xt[n];if(i&&i.flags&2){if(t&&i.id!==t.uid)continue;Xt.splice(n,1),n--,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function Uh(t){if(Er.length){const e=[...new Set(Er)].sort((n,i)=>ps(n)-ps(i));if(Er.length=0,bi){bi.push(...e);return}for(bi=e,xr=0;xr<bi.length;xr++){const n=bi[xr];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}bi=null,xr=0}}const ps=t=>t.id==null?t.flags&2?-1:1/0:t.id;function Nh(t){try{for(Pn=0;Pn<Xt.length;Pn++){const e=Xt[Pn];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),bs(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;Pn<Xt.length;Pn++){const e=Xt[Pn];e&&(e.flags&=-2)}Pn=-1,Xt.length=0,Uh(),Ao=null,(Xt.length||Er.length)&&Nh()}}let In=null,Fh=null;function wo(t){const e=In;return In=t,Fh=t&&t.type.__scopeId||null,e}function yr(t,e=In,n){if(!e||t._n)return t;const i=(...r)=>{i._d&&Po(-1);const s=wo(e);let o;try{o=t(...r)}finally{wo(s),i._d&&Po(1)}return o};return i._n=!0,i._c=!0,i._d=!0,i}function Ui(t,e,n,i){const r=t.dirs,s=e&&e.dirs;for(let o=0;o<r.length;o++){const a=r[o];s&&(a.oldValue=s[o].value);let l=a.dir[i];l&&(li(),zn(l,n,8,[t.el,a,t,e]),ci())}}function fo(t,e){if(qt){let n=qt.provides;const i=qt.parent&&qt.parent.provides;i===n&&(n=qt.provides=Object.create(i)),n[t]=e}}function si(t,e,n=!1){const i=ig();if(i||br){let r=br?br._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(r&&t in r)return r[t];if(arguments.length>1)return n&&qe(e)?e.call(i&&i.proxy):e}}const om=Symbol.for("v-scx"),am=()=>si(om);function ho(t,e,n){return Oh(t,e,n)}function Oh(t,e,n=pt){const{immediate:i,deep:r,flush:s,once:o}=n,a=Ut({},n),l=e&&i||!e&&s!=="post";let c;if(_s){if(s==="sync"){const d=am();c=d.__watcherHandles||(d.__watcherHandles=[])}else if(!l){const d=()=>{};return d.stop=Fn,d.resume=Fn,d.pause=Fn,d}}const f=qt;a.call=(d,g,v)=>zn(d,f,g,v);let h=!1;s==="post"?a.scheduler=d=>{jt(d,f&&f.suspense)}:s!=="sync"&&(h=!0,a.scheduler=(d,g)=>{g?d():_c(d)}),a.augmentJob=d=>{e&&(d.flags|=4),h&&(d.flags|=2,f&&(d.id=f.uid,d.i=f))};const u=nm(t,e,a);return _s&&(c?c.push(u):l&&u()),u}function lm(t,e,n){const i=this.proxy,r=Et(t)?t.includes(".")?Bh(i,t):()=>i[t]:t.bind(i,i);let s;qe(e)?s=e:(s=e.handler,n=e);const o=Ts(this),a=Oh(r,s.bind(i),n);return o(),a}function Bh(t,e){const n=e.split(".");return()=>{let i=t;for(let r=0;r<n.length&&i;r++)i=i[n[r]];return i}}const cm=Symbol("_vte"),um=t=>t.__isTeleport,fm=Symbol("_leaveCb");function xc(t,e){t.shapeFlag&6&&t.component?(t.transition=e,xc(t.component.subTree,e)):t.shapeFlag&128?(t.ssContent.transition=e.clone(t.ssContent),t.ssFallback.transition=e.clone(t.ssFallback)):t.transition=e}function Vh(t,e){return qe(t)?Ut({name:t.name},e,{setup:t}):t}function zh(t){t.ids=[t.ids[0]+t.ids[2]+++"-",0,0]}function su(t,e){let n;return!!((n=Object.getOwnPropertyDescriptor(t,e))&&!n.configurable)}const Ro=new WeakMap;function os(t,e,n,i,r=!1){if(Ge(t)){t.forEach((v,m)=>os(v,e&&(Ge(e)?e[m]:e),n,i,r));return}if(as(i)&&!r){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&os(t,e,n,i.component.subTree);return}const s=i.shapeFlag&4?bc(i.component):i.el,o=r?null:s,{i:a,r:l}=t,c=e&&e.r,f=a.refs===pt?a.refs={}:a.refs,h=a.setupState,u=rt(h),d=h===pt?rh:v=>su(f,v)?!1:st(u,v),g=(v,m)=>!(m&&su(f,m));if(c!=null&&c!==l){if(ou(e),Et(c))f[c]=null,d(c)&&(h[c]=null);else if(Gt(c)){const v=e;g(c,v.k)&&(c.value=null),v.k&&(f[v.k]=null)}}if(qe(l))bs(l,a,12,[o,f]);else{const v=Et(l),m=Gt(l);if(v||m){const p=()=>{if(t.f){const M=v?d(l)?h[l]:f[l]:g()||!t.k?l.value:f[t.k];if(r)Ge(M)&&oc(M,s);else if(Ge(M))M.includes(s)||M.push(s);else if(v)f[l]=[s],d(l)&&(h[l]=f[l]);else{const A=[s];g(l,t.k)&&(l.value=A),t.k&&(f[t.k]=A)}}else v?(f[l]=o,d(l)&&(h[l]=o)):m&&(g(l,t.k)&&(l.value=o),t.k&&(f[t.k]=o))};if(o){const M=()=>{p(),Ro.delete(t)};M.id=-1,Ro.set(t,M),jt(M,n)}else ou(t),p()}}}function ou(t){const e=Ro.get(t);e&&(e.flags|=8,Ro.delete(t))}Go().requestIdleCallback;Go().cancelIdleCallback;const as=t=>!!t.type.__asyncLoader,Gh=t=>t.type.__isKeepAlive;function hm(t,e){Hh(t,"a",e)}function dm(t,e){Hh(t,"da",e)}function Hh(t,e,n=qt){const i=t.__wdc||(t.__wdc=()=>{let r=n;for(;r;){if(r.isDeactivated)return;r=r.parent}return t()});if(Xo(e,i,n),n){let r=n.parent;for(;r&&r.parent;)Gh(r.parent.vnode)&&pm(i,e,n,r),r=r.parent}}function pm(t,e,n,i){const r=Xo(e,t,i,!0);kh(()=>{oc(i[e],r)},n)}function Xo(t,e,n=qt,i=!1){if(n){const r=n[t]||(n[t]=[]),s=e.__weh||(e.__weh=(...o)=>{li();const a=Ts(n),l=zn(e,n,t,o);return a(),ci(),l});return i?r.unshift(s):r.push(s),s}}const di=t=>(e,n=qt)=>{(!_s||t==="sp")&&Xo(t,(...i)=>e(...i),n)},mm=di("bm"),vc=di("m"),gm=di("bu"),_m=di("u"),Sc=di("bum"),kh=di("um"),xm=di("sp"),vm=di("rtg"),Sm=di("rtc");function Mm(t,e=qt){Xo("ec",t,e)}const Em=Symbol.for("v-ndc");function po(t,e,n,i){let r;const s=n,o=Ge(t);if(o||Et(t)){const a=o&&ji(t);let l=!1,c=!1;a&&(l=!mn(t),c=ui(t),t=Ho(t)),r=new Array(t.length);for(let f=0,h=t.length;f<h;f++)r[f]=e(l?c?Cr(bn(t[f])):bn(t[f]):t[f],f,void 0,s)}else if(typeof t=="number"){r=new Array(t);for(let a=0;a<t;a++)r[a]=e(a+1,a,void 0,s)}else if(lt(t))if(t[Symbol.iterator])r=Array.from(t,(a,l)=>e(a,l,void 0,s));else{const a=Object.keys(t);r=new Array(a.length);for(let l=0,c=a.length;l<c;l++){const f=a[l];r[l]=e(t[f],f,l,s)}}else r=[];return r}const tl=t=>t?cd(t)?bc(t):tl(t.parent):null,ls=Ut(Object.create(null),{$:t=>t,$el:t=>t.vnode.el,$data:t=>t.data,$props:t=>t.props,$attrs:t=>t.attrs,$slots:t=>t.slots,$refs:t=>t.refs,$parent:t=>tl(t.parent),$root:t=>tl(t.root),$host:t=>t.ce,$emit:t=>t.emit,$options:t=>Xh(t),$forceUpdate:t=>t.f||(t.f=()=>{_c(t.update)}),$nextTick:t=>t.n||(t.n=Lh.bind(t.proxy)),$watch:t=>lm.bind(t)}),oa=(t,e)=>t!==pt&&!t.__isScriptSetup&&st(t,e),ym={get({_:t},e){if(e==="__v_skip")return!0;const{ctx:n,setupState:i,data:r,props:s,accessCache:o,type:a,appContext:l}=t;if(e[0]!=="$"){const u=o[e];if(u!==void 0)switch(u){case 1:return i[e];case 2:return r[e];case 4:return n[e];case 3:return s[e]}else{if(oa(i,e))return o[e]=1,i[e];if(r!==pt&&st(r,e))return o[e]=2,r[e];if(st(s,e))return o[e]=3,s[e];if(n!==pt&&st(n,e))return o[e]=4,n[e];nl&&(o[e]=0)}}const c=ls[e];let f,h;if(c)return e==="$attrs"&&Vt(t.attrs,"get",""),c(t);if((f=a.__cssModules)&&(f=f[e]))return f;if(n!==pt&&st(n,e))return o[e]=4,n[e];if(h=l.config.globalProperties,st(h,e))return h[e]},set({_:t},e,n){const{data:i,setupState:r,ctx:s}=t;return oa(r,e)?(r[e]=n,!0):i!==pt&&st(i,e)?(i[e]=n,!0):st(t.props,e)||e[0]==="$"&&e.slice(1)in t?!1:(s[e]=n,!0)},has({_:{data:t,setupState:e,accessCache:n,ctx:i,appContext:r,props:s,type:o}},a){let l;return!!(n[a]||t!==pt&&a[0]!=="$"&&st(t,a)||oa(e,a)||st(s,a)||st(i,a)||st(ls,a)||st(r.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(t,e,n){return n.get!=null?t._.accessCache[e]=0:st(n,"value")&&this.set(t,e,n.value,null),Reflect.defineProperty(t,e,n)}};function au(t){return Ge(t)?t.reduce((e,n)=>(e[n]=null,e),{}):t}let nl=!0;function bm(t){const e=Xh(t),n=t.proxy,i=t.ctx;nl=!1,e.beforeCreate&&lu(e.beforeCreate,t,"bc");const{data:r,computed:s,methods:o,watch:a,provide:l,inject:c,created:f,beforeMount:h,mounted:u,beforeUpdate:d,updated:g,activated:v,deactivated:m,beforeDestroy:p,beforeUnmount:M,destroyed:A,unmounted:b,render:P,renderTracked:D,renderTriggered:L,errorCaptured:x,serverPrefetch:w,expose:te,inheritAttrs:N,components:k,directives:W,filters:ee}=e;if(c&&Tm(c,i,null),o)for(const U in o){const Q=o[U];qe(Q)&&(i[U]=Q.bind(n))}if(r){const U=r.call(n,n);lt(U)&&(t.data=ko(U))}if(nl=!0,s)for(const U in s){const Q=s[U],ne=qe(Q)?Q.bind(n,n):qe(Q.get)?Q.get.bind(n,n):Fn,_e=!qe(Q)&&qe(Q.set)?Q.set.bind(n):Fn,Me=Qt({get:ne,set:_e});Object.defineProperty(i,U,{enumerable:!0,configurable:!0,get:()=>Me.value,set:me=>Me.value=me})}if(a)for(const U in a)Wh(a[U],i,n,U);if(l){const U=qe(l)?l.call(n):l;Reflect.ownKeys(U).forEach(Q=>{fo(Q,U[Q])})}f&&lu(f,t,"c");function B(U,Q){Ge(Q)?Q.forEach(ne=>U(ne.bind(n))):Q&&U(Q.bind(n))}if(B(mm,h),B(vc,u),B(gm,d),B(_m,g),B(hm,v),B(dm,m),B(Mm,x),B(Sm,D),B(vm,L),B(Sc,M),B(kh,b),B(xm,w),Ge(te))if(te.length){const U=t.exposed||(t.exposed={});te.forEach(Q=>{Object.defineProperty(U,Q,{get:()=>n[Q],set:ne=>n[Q]=ne,enumerable:!0})})}else t.exposed||(t.exposed={});P&&t.render===Fn&&(t.render=P),N!=null&&(t.inheritAttrs=N),k&&(t.components=k),W&&(t.directives=W),w&&zh(t)}function Tm(t,e,n=Fn){Ge(t)&&(t=il(t));for(const i in t){const r=t[i];let s;lt(r)?"default"in r?s=si(r.from||i,r.default,!0):s=si(r.from||i):s=si(r),Gt(s)?Object.defineProperty(e,i,{enumerable:!0,configurable:!0,get:()=>s.value,set:o=>s.value=o}):e[i]=s}}function lu(t,e,n){zn(Ge(t)?t.map(i=>i.bind(e.proxy)):t.bind(e.proxy),e,n)}function Wh(t,e,n,i){let r=i.includes(".")?Bh(n,i):()=>n[i];if(Et(t)){const s=e[t];qe(s)&&ho(r,s)}else if(qe(t))ho(r,t.bind(n));else if(lt(t))if(Ge(t))t.forEach(s=>Wh(s,e,n,i));else{const s=qe(t.handler)?t.handler.bind(n):e[t.handler];qe(s)&&ho(r,s,t)}}function Xh(t){const e=t.type,{mixins:n,extends:i}=e,{mixins:r,optionsCache:s,config:{optionMergeStrategies:o}}=t.appContext,a=s.get(e);let l;return a?l=a:!r.length&&!n&&!i?l=e:(l={},r.length&&r.forEach(c=>Co(l,c,o,!0)),Co(l,e,o)),lt(e)&&s.set(e,l),l}function Co(t,e,n,i=!1){const{mixins:r,extends:s}=e;s&&Co(t,s,n,!0),r&&r.forEach(o=>Co(t,o,n,!0));for(const o in e)if(!(i&&o==="expose")){const a=Am[o]||n&&n[o];t[o]=a?a(t[o],e[o]):e[o]}return t}const Am={data:cu,props:uu,emits:uu,methods:Qr,computed:Qr,beforeCreate:Ht,created:Ht,beforeMount:Ht,mounted:Ht,beforeUpdate:Ht,updated:Ht,beforeDestroy:Ht,beforeUnmount:Ht,destroyed:Ht,unmounted:Ht,activated:Ht,deactivated:Ht,errorCaptured:Ht,serverPrefetch:Ht,components:Qr,directives:Qr,watch:Rm,provide:cu,inject:wm};function cu(t,e){return e?t?function(){return Ut(qe(t)?t.call(this,this):t,qe(e)?e.call(this,this):e)}:e:t}function wm(t,e){return Qr(il(t),il(e))}function il(t){if(Ge(t)){const e={};for(let n=0;n<t.length;n++)e[t[n]]=t[n];return e}return t}function Ht(t,e){return t?[...new Set([].concat(t,e))]:e}function Qr(t,e){return t?Ut(Object.create(null),t,e):e}function uu(t,e){return t?Ge(t)&&Ge(e)?[...new Set([...t,...e])]:Ut(Object.create(null),au(t),au(e??{})):e}function Rm(t,e){if(!t)return e;if(!e)return t;const n=Ut(Object.create(null),t);for(const i in e)n[i]=Ht(t[i],e[i]);return n}function qh(){return{app:null,config:{isNativeTag:rh,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Cm=0;function Pm(t,e){return function(i,r=null){qe(i)||(i=Ut({},i)),r!=null&&!lt(r)&&(r=null);const s=qh(),o=new WeakSet,a=[];let l=!1;const c=s.app={_uid:Cm++,_component:i,_props:r,_container:null,_context:s,_instance:null,version:cg,get config(){return s.config},set config(f){},use(f,...h){return o.has(f)||(f&&qe(f.install)?(o.add(f),f.install(c,...h)):qe(f)&&(o.add(f),f(c,...h))),c},mixin(f){return s.mixins.includes(f)||s.mixins.push(f),c},component(f,h){return h?(s.components[f]=h,c):s.components[f]},directive(f,h){return h?(s.directives[f]=h,c):s.directives[f]},mount(f,h,u){if(!l){const d=c._ceVNode||bt(i,r);return d.appContext=s,u===!0?u="svg":u===!1&&(u=void 0),t(d,f,u),l=!0,c._container=f,f.__vue_app__=c,bc(d.component)}},onUnmount(f){a.push(f)},unmount(){l&&(zn(a,c._instance,16),t(null,c._container),delete c._container.__vue_app__)},provide(f,h){return s.provides[f]=h,c},runWithContext(f){const h=br;br=c;try{return f()}finally{br=h}}};return c}}let br=null;const Dm=(t,e)=>e==="modelValue"||e==="model-value"?t.modelModifiers:t[`${e}Modifiers`]||t[`${Pi(e)}Modifiers`]||t[`${Ji(e)}Modifiers`];function Lm(t,e,...n){if(t.isUnmounted)return;const i=t.vnode.props||pt;let r=n;const s=e.startsWith("update:"),o=s&&Dm(i,e.slice(7));o&&(o.trim&&(r=n.map(f=>Et(f)?f.trim():f)),o.number&&(r=n.map(Mp)));let a,l=i[a=ea(e)]||i[a=ea(Pi(e))];!l&&s&&(l=i[a=ea(Ji(e))]),l&&zn(l,t,6,r);const c=i[a+"Once"];if(c){if(!t.emitted)t.emitted={};else if(t.emitted[a])return;t.emitted[a]=!0,zn(c,t,6,r)}}const Im=new WeakMap;function Yh(t,e,n=!1){const i=n?Im:e.emitsCache,r=i.get(t);if(r!==void 0)return r;const s=t.emits;let o={},a=!1;if(!qe(t)){const l=c=>{const f=Yh(c,e,!0);f&&(a=!0,Ut(o,f))};!n&&e.mixins.length&&e.mixins.forEach(l),t.extends&&l(t.extends),t.mixins&&t.mixins.forEach(l)}return!s&&!a?(lt(t)&&i.set(t,null),null):(Ge(s)?s.forEach(l=>o[l]=null):Ut(o,s),lt(t)&&i.set(t,o),o)}function qo(t,e){return!t||!Vo(e)?!1:(e=e.slice(2).replace(/Once$/,""),st(t,e[0].toLowerCase()+e.slice(1))||st(t,Ji(e))||st(t,e))}function fu(t){const{type:e,vnode:n,proxy:i,withProxy:r,propsOptions:[s],slots:o,attrs:a,emit:l,render:c,renderCache:f,props:h,data:u,setupState:d,ctx:g,inheritAttrs:v}=t,m=wo(t);let p,M;try{if(n.shapeFlag&4){const b=r||i,P=b;p=Dn(c.call(P,b,f,h,d,u,g)),M=a}else{const b=e;p=Dn(b.length>1?b(h,{attrs:a,slots:o,emit:l}):b(h,null)),M=e.props?a:Um(a)}}catch(b){cs.length=0,Wo(b,t,1),p=bt(Pr)}let A=p;if(M&&v!==!1){const b=Object.keys(M),{shapeFlag:P}=A;b.length&&P&7&&(s&&b.some(sc)&&(M=Nm(M,s)),A=Dr(A,M,!1,!0))}return n.dirs&&(A=Dr(A,null,!1,!0),A.dirs=A.dirs?A.dirs.concat(n.dirs):n.dirs),n.transition&&xc(A,n.transition),p=A,wo(m),p}const Um=t=>{let e;for(const n in t)(n==="class"||n==="style"||Vo(n))&&((e||(e={}))[n]=t[n]);return e},Nm=(t,e)=>{const n={};for(const i in t)(!sc(i)||!(i.slice(9)in e))&&(n[i]=t[i]);return n};function Fm(t,e,n){const{props:i,children:r,component:s}=t,{props:o,children:a,patchFlag:l}=e,c=s.emitsOptions;if(e.dirs||e.transition)return!0;if(n&&l>=0){if(l&1024)return!0;if(l&16)return i?hu(i,o,c):!!o;if(l&8){const f=e.dynamicProps;for(let h=0;h<f.length;h++){const u=f[h];if(Kh(o,i,u)&&!qo(c,u))return!0}}}else return(r||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?hu(i,o,c):!0:!!o;return!1}function hu(t,e,n){const i=Object.keys(e);if(i.length!==Object.keys(t).length)return!0;for(let r=0;r<i.length;r++){const s=i[r];if(Kh(e,t,s)&&!qo(n,s))return!0}return!1}function Kh(t,e,n){const i=t[n],r=e[n];return n==="style"&&lt(i)&&lt(r)?!cc(i,r):i!==r}function Om({vnode:t,parent:e},n){for(;e;){const i=e.subTree;if(i.suspense&&i.suspense.activeBranch===t&&(i.el=t.el),i===t)(t=e.vnode).el=n,e=e.parent;else break}}const $h={},jh=()=>Object.create($h),Zh=t=>Object.getPrototypeOf(t)===$h;function Bm(t,e,n,i=!1){const r={},s=jh();t.propsDefaults=Object.create(null),Jh(t,e,r,s);for(const o in t.propsOptions[0])o in r||(r[o]=void 0);n?t.props=i?r:Rh(r):t.type.props?t.props=r:t.props=s,t.attrs=s}function Vm(t,e,n,i){const{props:r,attrs:s,vnode:{patchFlag:o}}=t,a=rt(r),[l]=t.propsOptions;let c=!1;if((i||o>0)&&!(o&16)){if(o&8){const f=t.vnode.dynamicProps;for(let h=0;h<f.length;h++){let u=f[h];if(qo(t.emitsOptions,u))continue;const d=e[u];if(l)if(st(s,u))d!==s[u]&&(s[u]=d,c=!0);else{const g=Pi(u);r[g]=rl(l,a,g,d,t,!1)}else d!==s[u]&&(s[u]=d,c=!0)}}}else{Jh(t,e,r,s)&&(c=!0);let f;for(const h in a)(!e||!st(e,h)&&((f=Ji(h))===h||!st(e,f)))&&(l?n&&(n[h]!==void 0||n[f]!==void 0)&&(r[h]=rl(l,a,h,void 0,t,!0)):delete r[h]);if(s!==a)for(const h in s)(!e||!st(e,h))&&(delete s[h],c=!0)}c&&ti(t.attrs,"set","")}function Jh(t,e,n,i){const[r,s]=t.propsOptions;let o=!1,a;if(e)for(let l in e){if(is(l))continue;const c=e[l];let f;r&&st(r,f=Pi(l))?!s||!s.includes(f)?n[f]=c:(a||(a={}))[f]=c:qo(t.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,o=!0)}if(s){const l=rt(n),c=a||pt;for(let f=0;f<s.length;f++){const h=s[f];n[h]=rl(r,l,h,c[h],t,!st(c,h))}}return o}function rl(t,e,n,i,r,s){const o=t[n];if(o!=null){const a=st(o,"default");if(a&&i===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&qe(l)){const{propsDefaults:c}=r;if(n in c)i=c[n];else{const f=Ts(r);i=c[n]=l.call(null,e),f()}}else i=l;r.ce&&r.ce._setProp(n,i)}o[0]&&(s&&!a?i=!1:o[1]&&(i===""||i===Ji(n))&&(i=!0))}return i}const zm=new WeakMap;function Qh(t,e,n=!1){const i=n?zm:e.propsCache,r=i.get(t);if(r)return r;const s=t.props,o={},a=[];let l=!1;if(!qe(t)){const f=h=>{l=!0;const[u,d]=Qh(h,e,!0);Ut(o,u),d&&a.push(...d)};!n&&e.mixins.length&&e.mixins.forEach(f),t.extends&&f(t.extends),t.mixins&&t.mixins.forEach(f)}if(!s&&!l)return lt(t)&&i.set(t,Sr),Sr;if(Ge(s))for(let f=0;f<s.length;f++){const h=Pi(s[f]);du(h)&&(o[h]=pt)}else if(s)for(const f in s){const h=Pi(f);if(du(h)){const u=s[f],d=o[h]=Ge(u)||qe(u)?{type:u}:Ut({},u),g=d.type;let v=!1,m=!0;if(Ge(g))for(let p=0;p<g.length;++p){const M=g[p],A=qe(M)&&M.name;if(A==="Boolean"){v=!0;break}else A==="String"&&(m=!1)}else v=qe(g)&&g.name==="Boolean";d[0]=v,d[1]=m,(v||st(d,"default"))&&a.push(h)}}const c=[o,a];return lt(t)&&i.set(t,c),c}function du(t){return t[0]!=="$"&&!is(t)}const Mc=t=>t==="_"||t==="_ctx"||t==="$stable",Ec=t=>Ge(t)?t.map(Dn):[Dn(t)],Gm=(t,e,n)=>{if(e._n)return e;const i=yr((...r)=>Ec(e(...r)),n);return i._c=!1,i},ed=(t,e,n)=>{const i=t._ctx;for(const r in t){if(Mc(r))continue;const s=t[r];if(qe(s))e[r]=Gm(r,s,i);else if(s!=null){const o=Ec(s);e[r]=()=>o}}},td=(t,e)=>{const n=Ec(e);t.slots.default=()=>n},nd=(t,e,n)=>{for(const i in e)(n||!Mc(i))&&(t[i]=e[i])},Hm=(t,e,n)=>{const i=t.slots=jh();if(t.vnode.shapeFlag&32){const r=e._;r?(nd(i,e,n),n&&uh(i,"_",r,!0)):ed(e,i)}else e&&td(t,e)},km=(t,e,n)=>{const{vnode:i,slots:r}=t;let s=!0,o=pt;if(i.shapeFlag&32){const a=e._;a?n&&a===1?s=!1:nd(r,e,n):(s=!e.$stable,ed(e,r)),o=e}else e&&(td(t,e),o={default:1});if(s)for(const a in r)!Mc(a)&&o[a]==null&&delete r[a]},jt=Km;function Wm(t){return Xm(t)}function Xm(t,e){const n=Go();n.__VUE__=!0;const{insert:i,remove:r,patchProp:s,createElement:o,createText:a,createComment:l,setText:c,setElementText:f,parentNode:h,nextSibling:u,setScopeId:d=Fn,insertStaticContent:g}=t,v=(S,T,C,z=null,X=null,J=null,R=void 0,de=null,ce=!!T.dynamicChildren)=>{if(S===T)return;S&&!kr(S,T)&&(z=O(S),me(S,X,J,!0),S=null),T.patchFlag===-2&&(ce=!1,T.dynamicChildren=null);const{type:ae,ref:ue,shapeFlag:E}=T;switch(ae){case Yo:m(S,T,C,z);break;case Pr:p(S,T,C,z);break;case mo:S==null&&M(T,C,z,R);break;case on:k(S,T,C,z,X,J,R,de,ce);break;default:E&1?P(S,T,C,z,X,J,R,de,ce):E&6?W(S,T,C,z,X,J,R,de,ce):(E&64||E&128)&&ae.process(S,T,C,z,X,J,R,de,ce,fe)}ue!=null&&X?os(ue,S&&S.ref,J,T||S,!T):ue==null&&S&&S.ref!=null&&os(S.ref,null,J,S,!0)},m=(S,T,C,z)=>{if(S==null)i(T.el=a(T.children),C,z);else{const X=T.el=S.el;T.children!==S.children&&c(X,T.children)}},p=(S,T,C,z)=>{S==null?i(T.el=l(T.children||""),C,z):T.el=S.el},M=(S,T,C,z)=>{[S.el,S.anchor]=g(S.children,T,C,z,S.el,S.anchor)},A=({el:S,anchor:T},C,z)=>{let X;for(;S&&S!==T;)X=u(S),i(S,C,z),S=X;i(T,C,z)},b=({el:S,anchor:T})=>{let C;for(;S&&S!==T;)C=u(S),r(S),S=C;r(T)},P=(S,T,C,z,X,J,R,de,ce)=>{if(T.type==="svg"?R="svg":T.type==="math"&&(R="mathml"),S==null)D(T,C,z,X,J,R,de,ce);else{const ae=S.el&&S.el._isVueCE?S.el:null;try{ae&&ae._beginPatch(),w(S,T,X,J,R,de,ce)}finally{ae&&ae._endPatch()}}},D=(S,T,C,z,X,J,R,de)=>{let ce,ae;const{props:ue,shapeFlag:E,transition:_,dirs:I}=S;if(ce=S.el=o(S.type,J,ue&&ue.is,ue),E&8?f(ce,S.children):E&16&&x(S.children,ce,null,z,X,aa(S,J),R,de),I&&Ui(S,null,z,"created"),L(ce,S,S.scopeId,R,z),ue){for(const se in ue)se!=="value"&&!is(se)&&s(ce,se,null,ue[se],J,z);"value"in ue&&s(ce,"value",null,ue.value,J),(ae=ue.onVnodeBeforeMount)&&wn(ae,z,S)}I&&Ui(S,null,z,"beforeMount");const K=qm(X,_);K&&_.beforeEnter(ce),i(ce,T,C),((ae=ue&&ue.onVnodeMounted)||K||I)&&jt(()=>{ae&&wn(ae,z,S),K&&_.enter(ce),I&&Ui(S,null,z,"mounted")},X)},L=(S,T,C,z,X)=>{if(C&&d(S,C),z)for(let J=0;J<z.length;J++)d(S,z[J]);if(X){let J=X.subTree;if(T===J||od(J.type)&&(J.ssContent===T||J.ssFallback===T)){const R=X.vnode;L(S,R,R.scopeId,R.slotScopeIds,X.parent)}}},x=(S,T,C,z,X,J,R,de,ce=0)=>{for(let ae=ce;ae<S.length;ae++){const ue=S[ae]=de?ei(S[ae]):Dn(S[ae]);v(null,ue,T,C,z,X,J,R,de)}},w=(S,T,C,z,X,J,R)=>{const de=T.el=S.el;let{patchFlag:ce,dynamicChildren:ae,dirs:ue}=T;ce|=S.patchFlag&16;const E=S.props||pt,_=T.props||pt;let I;if(C&&Ni(C,!1),(I=_.onVnodeBeforeUpdate)&&wn(I,C,T,S),ue&&Ui(T,S,C,"beforeUpdate"),C&&Ni(C,!0),(E.innerHTML&&_.innerHTML==null||E.textContent&&_.textContent==null)&&f(de,""),ae?te(S.dynamicChildren,ae,de,C,z,aa(T,X),J):R||Q(S,T,de,null,C,z,aa(T,X),J,!1),ce>0){if(ce&16)N(de,E,_,C,X);else if(ce&2&&E.class!==_.class&&s(de,"class",null,_.class,X),ce&4&&s(de,"style",E.style,_.style,X),ce&8){const K=T.dynamicProps;for(let se=0;se<K.length;se++){const $=K[se],ye=E[$],ge=_[$];(ge!==ye||$==="value")&&s(de,$,ye,ge,X,C)}}ce&1&&S.children!==T.children&&f(de,T.children)}else!R&&ae==null&&N(de,E,_,C,X);((I=_.onVnodeUpdated)||ue)&&jt(()=>{I&&wn(I,C,T,S),ue&&Ui(T,S,C,"updated")},z)},te=(S,T,C,z,X,J,R)=>{for(let de=0;de<T.length;de++){const ce=S[de],ae=T[de],ue=ce.el&&(ce.type===on||!kr(ce,ae)||ce.shapeFlag&198)?h(ce.el):C;v(ce,ae,ue,null,z,X,J,R,!0)}},N=(S,T,C,z,X)=>{if(T!==C){if(T!==pt)for(const J in T)!is(J)&&!(J in C)&&s(S,J,T[J],null,X,z);for(const J in C){if(is(J))continue;const R=C[J],de=T[J];R!==de&&J!=="value"&&s(S,J,de,R,X,z)}"value"in C&&s(S,"value",T.value,C.value,X)}},k=(S,T,C,z,X,J,R,de,ce)=>{const ae=T.el=S?S.el:a(""),ue=T.anchor=S?S.anchor:a("");let{patchFlag:E,dynamicChildren:_,slotScopeIds:I}=T;I&&(de=de?de.concat(I):I),S==null?(i(ae,C,z),i(ue,C,z),x(T.children||[],C,ue,X,J,R,de,ce)):E>0&&E&64&&_&&S.dynamicChildren&&S.dynamicChildren.length===_.length?(te(S.dynamicChildren,_,C,X,J,R,de),(T.key!=null||X&&T===X.subTree)&&id(S,T,!0)):Q(S,T,C,ue,X,J,R,de,ce)},W=(S,T,C,z,X,J,R,de,ce)=>{T.slotScopeIds=de,S==null?T.shapeFlag&512?X.ctx.activate(T,C,z,R,ce):ee(T,C,z,X,J,R,ce):F(S,T,ce)},ee=(S,T,C,z,X,J,R)=>{const de=S.component=ng(S,z,X);if(Gh(S)&&(de.ctx.renderer=fe),rg(de,!1,R),de.asyncDep){if(X&&X.registerDep(de,B,R),!S.el){const ce=de.subTree=bt(Pr);p(null,ce,T,C),S.placeholder=ce.el}}else B(de,S,T,C,X,J,R)},F=(S,T,C)=>{const z=T.component=S.component;if(Fm(S,T,C))if(z.asyncDep&&!z.asyncResolved){U(z,T,C);return}else z.next=T,z.update();else T.el=S.el,z.vnode=T},B=(S,T,C,z,X,J,R)=>{const de=()=>{if(S.isMounted){let{next:E,bu:_,u:I,parent:K,vnode:se}=S;{const Ne=rd(S);if(Ne){E&&(E.el=se.el,U(S,E,R)),Ne.asyncDep.then(()=>{jt(()=>{S.isUnmounted||ae()},X)});return}}let $=E,ye;Ni(S,!1),E?(E.el=se.el,U(S,E,R)):E=se,_&&ta(_),(ye=E.props&&E.props.onVnodeBeforeUpdate)&&wn(ye,K,E,se),Ni(S,!0);const ge=fu(S),De=S.subTree;S.subTree=ge,v(De,ge,h(De.el),O(De),S,X,J),E.el=ge.el,$===null&&Om(S,ge.el),I&&jt(I,X),(ye=E.props&&E.props.onVnodeUpdated)&&jt(()=>wn(ye,K,E,se),X)}else{let E;const{el:_,props:I}=T,{bm:K,m:se,parent:$,root:ye,type:ge}=S,De=as(T);Ni(S,!1),K&&ta(K),!De&&(E=I&&I.onVnodeBeforeMount)&&wn(E,$,T),Ni(S,!0);{ye.ce&&ye.ce._hasShadowRoot()&&ye.ce._injectChildStyle(ge);const Ne=S.subTree=fu(S);v(null,Ne,C,z,S,X,J),T.el=Ne.el}if(se&&jt(se,X),!De&&(E=I&&I.onVnodeMounted)){const Ne=T;jt(()=>wn(E,$,Ne),X)}(T.shapeFlag&256||$&&as($.vnode)&&$.vnode.shapeFlag&256)&&S.a&&jt(S.a,X),S.isMounted=!0,T=C=z=null}};S.scope.on();const ce=S.effect=new ph(de);S.scope.off();const ae=S.update=ce.run.bind(ce),ue=S.job=ce.runIfDirty.bind(ce);ue.i=S,ue.id=S.uid,ce.scheduler=()=>_c(ue),Ni(S,!0),ae()},U=(S,T,C)=>{T.component=S;const z=S.vnode.props;S.vnode=T,S.next=null,Vm(S,T.props,z,C),km(S,T.children,C),li(),ru(S),ci()},Q=(S,T,C,z,X,J,R,de,ce=!1)=>{const ae=S&&S.children,ue=S?S.shapeFlag:0,E=T.children,{patchFlag:_,shapeFlag:I}=T;if(_>0){if(_&128){_e(ae,E,C,z,X,J,R,de,ce);return}else if(_&256){ne(ae,E,C,z,X,J,R,de,ce);return}}I&8?(ue&16&&re(ae,X,J),E!==ae&&f(C,E)):ue&16?I&16?_e(ae,E,C,z,X,J,R,de,ce):re(ae,X,J,!0):(ue&8&&f(C,""),I&16&&x(E,C,z,X,J,R,de,ce))},ne=(S,T,C,z,X,J,R,de,ce)=>{S=S||Sr,T=T||Sr;const ae=S.length,ue=T.length,E=Math.min(ae,ue);let _;for(_=0;_<E;_++){const I=T[_]=ce?ei(T[_]):Dn(T[_]);v(S[_],I,C,null,X,J,R,de,ce)}ae>ue?re(S,X,J,!0,!1,E):x(T,C,z,X,J,R,de,ce,E)},_e=(S,T,C,z,X,J,R,de,ce)=>{let ae=0;const ue=T.length;let E=S.length-1,_=ue-1;for(;ae<=E&&ae<=_;){const I=S[ae],K=T[ae]=ce?ei(T[ae]):Dn(T[ae]);if(kr(I,K))v(I,K,C,null,X,J,R,de,ce);else break;ae++}for(;ae<=E&&ae<=_;){const I=S[E],K=T[_]=ce?ei(T[_]):Dn(T[_]);if(kr(I,K))v(I,K,C,null,X,J,R,de,ce);else break;E--,_--}if(ae>E){if(ae<=_){const I=_+1,K=I<ue?T[I].el:z;for(;ae<=_;)v(null,T[ae]=ce?ei(T[ae]):Dn(T[ae]),C,K,X,J,R,de,ce),ae++}}else if(ae>_)for(;ae<=E;)me(S[ae],X,J,!0),ae++;else{const I=ae,K=ae,se=new Map;for(ae=K;ae<=_;ae++){const be=T[ae]=ce?ei(T[ae]):Dn(T[ae]);be.key!=null&&se.set(be.key,ae)}let $,ye=0;const ge=_-K+1;let De=!1,Ne=0;const pe=new Array(ge);for(ae=0;ae<ge;ae++)pe[ae]=0;for(ae=I;ae<=E;ae++){const be=S[ae];if(ye>=ge){me(be,X,J,!0);continue}let Re;if(be.key!=null)Re=se.get(be.key);else for($=K;$<=_;$++)if(pe[$-K]===0&&kr(be,T[$])){Re=$;break}Re===void 0?me(be,X,J,!0):(pe[Re-K]=ae+1,Re>=Ne?Ne=Re:De=!0,v(be,T[Re],C,null,X,J,R,de,ce),ye++)}const ve=De?Ym(pe):Sr;for($=ve.length-1,ae=ge-1;ae>=0;ae--){const be=K+ae,Re=T[be],Ce=T[be+1],ke=be+1<ue?Ce.el||sd(Ce):z;pe[ae]===0?v(null,Re,C,ke,X,J,R,de,ce):De&&($<0||ae!==ve[$]?Me(Re,C,ke,2):$--)}}},Me=(S,T,C,z,X=null)=>{const{el:J,type:R,transition:de,children:ce,shapeFlag:ae}=S;if(ae&6){Me(S.component.subTree,T,C,z);return}if(ae&128){S.suspense.move(T,C,z);return}if(ae&64){R.move(S,T,C,fe);return}if(R===on){i(J,T,C);for(let E=0;E<ce.length;E++)Me(ce[E],T,C,z);i(S.anchor,T,C);return}if(R===mo){A(S,T,C);return}if(z!==2&&ae&1&&de)if(z===0)de.beforeEnter(J),i(J,T,C),jt(()=>de.enter(J),X);else{const{leave:E,delayLeave:_,afterLeave:I}=de,K=()=>{S.ctx.isUnmounted?r(J):i(J,T,C)},se=()=>{J._isLeaving&&J[fm](!0),E(J,()=>{K(),I&&I()})};_?_(J,K,se):se()}else i(J,T,C)},me=(S,T,C,z=!1,X=!1)=>{const{type:J,props:R,ref:de,children:ce,dynamicChildren:ae,shapeFlag:ue,patchFlag:E,dirs:_,cacheIndex:I}=S;if(E===-2&&(X=!1),de!=null&&(li(),os(de,null,C,S,!0),ci()),I!=null&&(T.renderCache[I]=void 0),ue&256){T.ctx.deactivate(S);return}const K=ue&1&&_,se=!as(S);let $;if(se&&($=R&&R.onVnodeBeforeUnmount)&&wn($,T,S),ue&6)Ye(S.component,C,z);else{if(ue&128){S.suspense.unmount(C,z);return}K&&Ui(S,null,T,"beforeUnmount"),ue&64?S.type.remove(S,T,C,fe,z):ae&&!ae.hasOnce&&(J!==on||E>0&&E&64)?re(ae,T,C,!1,!0):(J===on&&E&384||!X&&ue&16)&&re(ce,T,C),z&&Ve(S)}(se&&($=R&&R.onVnodeUnmounted)||K)&&jt(()=>{$&&wn($,T,S),K&&Ui(S,null,T,"unmounted")},C)},Ve=S=>{const{type:T,el:C,anchor:z,transition:X}=S;if(T===on){$e(C,z);return}if(T===mo){b(S);return}const J=()=>{r(C),X&&!X.persisted&&X.afterLeave&&X.afterLeave()};if(S.shapeFlag&1&&X&&!X.persisted){const{leave:R,delayLeave:de}=X,ce=()=>R(C,J);de?de(S.el,J,ce):ce()}else J()},$e=(S,T)=>{let C;for(;S!==T;)C=u(S),r(S),S=C;r(T)},Ye=(S,T,C)=>{const{bum:z,scope:X,job:J,subTree:R,um:de,m:ce,a:ae}=S;pu(ce),pu(ae),z&&ta(z),X.stop(),J&&(J.flags|=8,me(R,S,T,C)),de&&jt(de,T),jt(()=>{S.isUnmounted=!0},T)},re=(S,T,C,z=!1,X=!1,J=0)=>{for(let R=J;R<S.length;R++)me(S[R],T,C,z,X)},O=S=>{if(S.shapeFlag&6)return O(S.component.subTree);if(S.shapeFlag&128)return S.suspense.next();const T=u(S.anchor||S.el),C=T&&T[cm];return C?u(C):T};let Y=!1;const le=(S,T,C)=>{let z;S==null?T._vnode&&(me(T._vnode,null,null,!0),z=T._vnode.component):v(T._vnode||null,S,T,null,null,null,C),T._vnode=S,Y||(Y=!0,ru(z),Uh(),Y=!1)},fe={p:v,um:me,m:Me,r:Ve,mt:ee,mc:x,pc:Q,pbc:te,n:O,o:t};return{render:le,hydrate:void 0,createApp:Pm(le)}}function aa({type:t,props:e},n){return n==="svg"&&t==="foreignObject"||n==="mathml"&&t==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:n}function Ni({effect:t,job:e},n){n?(t.flags|=32,e.flags|=4):(t.flags&=-33,e.flags&=-5)}function qm(t,e){return(!t||t&&!t.pendingBranch)&&e&&!e.persisted}function id(t,e,n=!1){const i=t.children,r=e.children;if(Ge(i)&&Ge(r))for(let s=0;s<i.length;s++){const o=i[s];let a=r[s];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=r[s]=ei(r[s]),a.el=o.el),!n&&a.patchFlag!==-2&&id(o,a)),a.type===Yo&&(a.patchFlag===-1&&(a=r[s]=ei(a)),a.el=o.el),a.type===Pr&&!a.el&&(a.el=o.el)}}function Ym(t){const e=t.slice(),n=[0];let i,r,s,o,a;const l=t.length;for(i=0;i<l;i++){const c=t[i];if(c!==0){if(r=n[n.length-1],t[r]<c){e[i]=r,n.push(i);continue}for(s=0,o=n.length-1;s<o;)a=s+o>>1,t[n[a]]<c?s=a+1:o=a;c<t[n[s]]&&(s>0&&(e[i]=n[s-1]),n[s]=i)}}for(s=n.length,o=n[s-1];s-- >0;)n[s]=o,o=e[o];return n}function rd(t){const e=t.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:rd(e)}function pu(t){if(t)for(let e=0;e<t.length;e++)t[e].flags|=8}function sd(t){if(t.placeholder)return t.placeholder;const e=t.component;return e?sd(e.subTree):null}const od=t=>t.__isSuspense;function Km(t,e){e&&e.pendingBranch?Ge(t)?e.effects.push(...t):e.effects.push(t):sm(t)}const on=Symbol.for("v-fgt"),Yo=Symbol.for("v-txt"),Pr=Symbol.for("v-cmt"),mo=Symbol.for("v-stc"),cs=[];let cn=null;function fn(t=!1){cs.push(cn=t?null:[])}function $m(){cs.pop(),cn=cs[cs.length-1]||null}let ms=1;function Po(t,e=!1){ms+=t,t<0&&cn&&e&&(cn.hasOnce=!0)}function jm(t){return t.dynamicChildren=ms>0?cn||Sr:null,$m(),ms>0&&cn&&cn.push(t),t}function hn(t,e,n,i,r,s){return jm(he(t,e,n,i,r,s,!0))}function Do(t){return t?t.__v_isVNode===!0:!1}function kr(t,e){return t.type===e.type&&t.key===e.key}const ad=({key:t})=>t??null,go=({ref:t,ref_key:e,ref_for:n})=>(typeof t=="number"&&(t=""+t),t!=null?Et(t)||Gt(t)||qe(t)?{i:In,r:t,k:e,f:!!n}:t:null);function he(t,e=null,n=null,i=0,r=null,s=t===on?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:t,props:e,key:e&&ad(e),ref:e&&go(e),scopeId:Fh,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:s,patchFlag:i,dynamicProps:r,dynamicChildren:null,appContext:null,ctx:In};return a?(yc(l,n),s&128&&t.normalize(l)):n&&(l.shapeFlag|=Et(n)?8:16),ms>0&&!o&&cn&&(l.patchFlag>0||s&6)&&l.patchFlag!==32&&cn.push(l),l}const bt=Zm;function Zm(t,e=null,n=null,i=0,r=null,s=!1){if((!t||t===Em)&&(t=Pr),Do(t)){const a=Dr(t,e,!0);return n&&yc(a,n),ms>0&&!s&&cn&&(a.shapeFlag&6?cn[cn.indexOf(t)]=a:cn.push(a)),a.patchFlag=-2,a}if(lg(t)&&(t=t.__vccOpts),e){e=Jm(e);let{class:a,style:l}=e;a&&!Et(a)&&(e.class=Rr(a)),lt(l)&&(gc(l)&&!Ge(l)&&(l=Ut({},l)),e.style=lc(l))}const o=Et(t)?1:od(t)?128:um(t)?64:lt(t)?4:qe(t)?2:0;return he(t,e,n,i,r,o,s,!0)}function Jm(t){return t?gc(t)||Zh(t)?Ut({},t):t:null}function Dr(t,e,n=!1,i=!1){const{props:r,ref:s,patchFlag:o,children:a,transition:l}=t,c=e?Qm(r||{},e):r,f={__v_isVNode:!0,__v_skip:!0,type:t.type,props:c,key:c&&ad(c),ref:e&&e.ref?n&&s?Ge(s)?s.concat(go(e)):[s,go(e)]:go(e):s,scopeId:t.scopeId,slotScopeIds:t.slotScopeIds,children:a,target:t.target,targetStart:t.targetStart,targetAnchor:t.targetAnchor,staticCount:t.staticCount,shapeFlag:t.shapeFlag,patchFlag:e&&t.type!==on?o===-1?16:o|16:o,dynamicProps:t.dynamicProps,dynamicChildren:t.dynamicChildren,appContext:t.appContext,dirs:t.dirs,transition:l,component:t.component,suspense:t.suspense,ssContent:t.ssContent&&Dr(t.ssContent),ssFallback:t.ssFallback&&Dr(t.ssFallback),placeholder:t.placeholder,el:t.el,anchor:t.anchor,ctx:t.ctx,ce:t.ce};return l&&i&&xc(f,l.clone(f)),f}function gs(t=" ",e=0){return bt(Yo,null,t,e)}function ld(t,e){const n=bt(mo,null,t);return n.staticCount=e,n}function Dn(t){return t==null||typeof t=="boolean"?bt(Pr):Ge(t)?bt(on,null,t.slice()):Do(t)?ei(t):bt(Yo,null,String(t))}function ei(t){return t.el===null&&t.patchFlag!==-1||t.memo?t:Dr(t)}function yc(t,e){let n=0;const{shapeFlag:i}=t;if(e==null)e=null;else if(Ge(e))n=16;else if(typeof e=="object")if(i&65){const r=e.default;r&&(r._c&&(r._d=!1),yc(t,r()),r._c&&(r._d=!0));return}else{n=32;const r=e._;!r&&!Zh(e)?e._ctx=In:r===3&&In&&(In.slots._===1?e._=1:(e._=2,t.patchFlag|=1024))}else qe(e)?(e={default:e,_ctx:In},n=32):(e=String(e),i&64?(n=16,e=[gs(e)]):n=8);t.children=e,t.shapeFlag|=n}function Qm(...t){const e={};for(let n=0;n<t.length;n++){const i=t[n];for(const r in i)if(r==="class")e.class!==i.class&&(e.class=Rr([e.class,i.class]));else if(r==="style")e.style=lc([e.style,i.style]);else if(Vo(r)){const s=e[r],o=i[r];o&&s!==o&&!(Ge(s)&&s.includes(o))&&(e[r]=s?[].concat(s,o):o)}else r!==""&&(e[r]=i[r])}return e}function wn(t,e,n,i=null){zn(t,e,7,[n,i])}const eg=qh();let tg=0;function ng(t,e,n){const i=t.type,r=(e?e.appContext:t.appContext)||eg,s={uid:tg++,vnode:t,type:i,parent:e,appContext:r,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Cp(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(r.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Qh(i,r),emitsOptions:Yh(i,r),emit:null,emitted:null,propsDefaults:pt,inheritAttrs:i.inheritAttrs,ctx:pt,data:pt,props:pt,attrs:pt,slots:pt,refs:pt,setupState:pt,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return s.ctx={_:s},s.root=e?e.root:s,s.emit=Lm.bind(null,s),t.ce&&t.ce(s),s}let qt=null;const ig=()=>qt||In;let Lo,sl;{const t=Go(),e=(n,i)=>{let r;return(r=t[n])||(r=t[n]=[]),r.push(i),s=>{r.length>1?r.forEach(o=>o(s)):r[0](s)}};Lo=e("__VUE_INSTANCE_SETTERS__",n=>qt=n),sl=e("__VUE_SSR_SETTERS__",n=>_s=n)}const Ts=t=>{const e=qt;return Lo(t),t.scope.on(),()=>{t.scope.off(),Lo(e)}},mu=()=>{qt&&qt.scope.off(),Lo(null)};function cd(t){return t.vnode.shapeFlag&4}let _s=!1;function rg(t,e=!1,n=!1){e&&sl(e);const{props:i,children:r}=t.vnode,s=cd(t);Bm(t,i,s,e),Hm(t,r,n||e);const o=s?sg(t,e):void 0;return e&&sl(!1),o}function sg(t,e){const n=t.type;t.accessCache=Object.create(null),t.proxy=new Proxy(t.ctx,ym);const{setup:i}=n;if(i){li();const r=t.setupContext=i.length>1?ag(t):null,s=Ts(t),o=bs(i,t,0,[t.props,r]),a=oh(o);if(ci(),s(),(a||t.sp)&&!as(t)&&zh(t),a){if(o.then(mu,mu),e)return o.then(l=>{gu(t,l)}).catch(l=>{Wo(l,t,0)});t.asyncDep=o}else gu(t,o)}else ud(t)}function gu(t,e,n){qe(e)?t.type.__ssrInlineRender?t.ssrRender=e:t.render=e:lt(e)&&(t.setupState=Ph(e)),ud(t)}function ud(t,e,n){const i=t.type;t.render||(t.render=i.render||Fn);{const r=Ts(t);li();try{bm(t)}finally{ci(),r()}}}const og={get(t,e){return Vt(t,"get",""),t[e]}};function ag(t){const e=n=>{t.exposed=n||{}};return{attrs:new Proxy(t.attrs,og),slots:t.slots,emit:t.emit,expose:e}}function bc(t){return t.exposed?t.exposeProxy||(t.exposeProxy=new Proxy(Ph($p(t.exposed)),{get(e,n){if(n in e)return e[n];if(n in ls)return ls[n](t)},has(e,n){return n in e||n in ls}})):t.proxy}function lg(t){return qe(t)&&"__vccOpts"in t}const Qt=(t,e)=>em(t,e,_s);function fd(t,e,n){try{Po(-1);const i=arguments.length;return i===2?lt(e)&&!Ge(e)?Do(e)?bt(t,null,[e]):bt(t,e):bt(t,null,e):(i>3?n=Array.prototype.slice.call(arguments,2):i===3&&Do(n)&&(n=[n]),bt(t,e,n))}finally{Po(1)}}const cg="3.5.29";let ol;const _u=typeof window<"u"&&window.trustedTypes;if(_u)try{ol=_u.createPolicy("vue",{createHTML:t=>t})}catch{}const hd=ol?t=>ol.createHTML(t):t=>t,ug="http://www.w3.org/2000/svg",fg="http://www.w3.org/1998/Math/MathML",Qn=typeof document<"u"?document:null,xu=Qn&&Qn.createElement("template"),hg={insert:(t,e,n)=>{e.insertBefore(t,n||null)},remove:t=>{const e=t.parentNode;e&&e.removeChild(t)},createElement:(t,e,n,i)=>{const r=e==="svg"?Qn.createElementNS(ug,t):e==="mathml"?Qn.createElementNS(fg,t):n?Qn.createElement(t,{is:n}):Qn.createElement(t);return t==="select"&&i&&i.multiple!=null&&r.setAttribute("multiple",i.multiple),r},createText:t=>Qn.createTextNode(t),createComment:t=>Qn.createComment(t),setText:(t,e)=>{t.nodeValue=e},setElementText:(t,e)=>{t.textContent=e},parentNode:t=>t.parentNode,nextSibling:t=>t.nextSibling,querySelector:t=>Qn.querySelector(t),setScopeId(t,e){t.setAttribute(e,"")},insertStaticContent(t,e,n,i,r,s){const o=n?n.previousSibling:e.lastChild;if(r&&(r===s||r.nextSibling))for(;e.insertBefore(r.cloneNode(!0),n),!(r===s||!(r=r.nextSibling)););else{xu.innerHTML=hd(i==="svg"?`<svg>${t}</svg>`:i==="mathml"?`<math>${t}</math>`:t);const a=xu.content;if(i==="svg"||i==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,n)}return[o?o.nextSibling:e.firstChild,n?n.previousSibling:e.lastChild]}},dg=Symbol("_vtc");function pg(t,e,n){const i=t[dg];i&&(e=(e?[e,...i]:[...i]).join(" ")),e==null?t.removeAttribute("class"):n?t.setAttribute("class",e):t.className=e}const vu=Symbol("_vod"),mg=Symbol("_vsh"),gg=Symbol(""),_g=/(?:^|;)\s*display\s*:/;function xg(t,e,n){const i=t.style,r=Et(n);let s=!1;if(n&&!r){if(e)if(Et(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();n[a]==null&&_o(i,a,"")}else for(const o in e)n[o]==null&&_o(i,o,"");for(const o in n)o==="display"&&(s=!0),_o(i,o,n[o])}else if(r){if(e!==n){const o=i[gg];o&&(n+=";"+o),i.cssText=n,s=_g.test(n)}}else e&&t.removeAttribute("style");vu in t&&(t[vu]=s?i.display:"",t[mg]&&(i.display="none"))}const Su=/\s*!important$/;function _o(t,e,n){if(Ge(n))n.forEach(i=>_o(t,e,i));else if(n==null&&(n=""),e.startsWith("--"))t.setProperty(e,n);else{const i=vg(t,e);Su.test(n)?t.setProperty(Ji(i),n.replace(Su,""),"important"):t[i]=n}}const Mu=["Webkit","Moz","ms"],la={};function vg(t,e){const n=la[e];if(n)return n;let i=Pi(e);if(i!=="filter"&&i in t)return la[e]=i;i=ch(i);for(let r=0;r<Mu.length;r++){const s=Mu[r]+i;if(s in t)return la[e]=s}return e}const Eu="http://www.w3.org/1999/xlink";function yu(t,e,n,i,r,s=wp(e)){i&&e.startsWith("xlink:")?n==null?t.removeAttributeNS(Eu,e.slice(6,e.length)):t.setAttributeNS(Eu,e,n):n==null||s&&!fh(n)?t.removeAttribute(e):t.setAttribute(e,s?"":Vn(n)?String(n):n)}function bu(t,e,n,i,r){if(e==="innerHTML"||e==="textContent"){n!=null&&(t[e]=e==="innerHTML"?hd(n):n);return}const s=t.tagName;if(e==="value"&&s!=="PROGRESS"&&!s.includes("-")){const a=s==="OPTION"?t.getAttribute("value")||"":t.value,l=n==null?t.type==="checkbox"?"on":"":String(n);(a!==l||!("_value"in t))&&(t.value=l),n==null&&t.removeAttribute(e),t._value=n;return}let o=!1;if(n===""||n==null){const a=typeof t[e];a==="boolean"?n=fh(n):n==null&&a==="string"?(n="",o=!0):a==="number"&&(n=0,o=!0)}try{t[e]=n}catch{}o&&t.removeAttribute(r||e)}function Sg(t,e,n,i){t.addEventListener(e,n,i)}function Mg(t,e,n,i){t.removeEventListener(e,n,i)}const Tu=Symbol("_vei");function Eg(t,e,n,i,r=null){const s=t[Tu]||(t[Tu]={}),o=s[e];if(i&&o)o.value=i;else{const[a,l]=yg(e);if(i){const c=s[e]=Ag(i,r);Sg(t,a,c,l)}else o&&(Mg(t,a,o,l),s[e]=void 0)}}const Au=/(?:Once|Passive|Capture)$/;function yg(t){let e;if(Au.test(t)){e={};let i;for(;i=t.match(Au);)t=t.slice(0,t.length-i[0].length),e[i[0].toLowerCase()]=!0}return[t[2]===":"?t.slice(3):Ji(t.slice(2)),e]}let ca=0;const bg=Promise.resolve(),Tg=()=>ca||(bg.then(()=>ca=0),ca=Date.now());function Ag(t,e){const n=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=n.attached)return;zn(wg(i,n.value),e,5,[i])};return n.value=t,n.attached=Tg(),n}function wg(t,e){if(Ge(e)){const n=t.stopImmediatePropagation;return t.stopImmediatePropagation=()=>{n.call(t),t._stopped=!0},e.map(i=>r=>!r._stopped&&i&&i(r))}else return e}const wu=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&t.charCodeAt(2)>96&&t.charCodeAt(2)<123,Rg=(t,e,n,i,r,s)=>{const o=r==="svg";e==="class"?pg(t,i,o):e==="style"?xg(t,n,i):Vo(e)?sc(e)||Eg(t,e,n,i,s):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):Cg(t,e,i,o))?(bu(t,e,i),!t.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&yu(t,e,i,o,s,e!=="value")):t._isVueCE&&(/[A-Z]/.test(e)||!Et(i))?bu(t,Pi(e),i,s,e):(e==="true-value"?t._trueValue=i:e==="false-value"&&(t._falseValue=i),yu(t,e,i,o))};function Cg(t,e,n,i){if(i)return!!(e==="innerHTML"||e==="textContent"||e in t&&wu(e)&&qe(n));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&t.tagName==="IFRAME"||e==="form"||e==="list"&&t.tagName==="INPUT"||e==="type"&&t.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const r=t.tagName;if(r==="IMG"||r==="VIDEO"||r==="CANVAS"||r==="SOURCE")return!1}return wu(e)&&Et(n)?!1:e in t}const Pg=Ut({patchProp:Rg},hg);let Ru;function Dg(){return Ru||(Ru=Wm(Pg))}const Lg=((...t)=>{const e=Dg().createApp(...t),{mount:n}=e;return e.mount=i=>{const r=Ug(i);if(!r)return;const s=e._component;!qe(s)&&!s.render&&!s.template&&(s.template=r.innerHTML),r.nodeType===1&&(r.textContent="");const o=n(r,!1,Ig(r));return r instanceof Element&&(r.removeAttribute("v-cloak"),r.setAttribute("data-v-app","")),o},e});function Ig(t){if(t instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&t instanceof MathMLElement)return"mathml"}function Ug(t){return Et(t)?document.querySelector(t):t}const vr=typeof document<"u";function dd(t){return typeof t=="object"||"displayName"in t||"props"in t||"__vccOpts"in t}function Ng(t){return t.__esModule||t[Symbol.toStringTag]==="Module"||t.default&&dd(t.default)}const it=Object.assign;function ua(t,e){const n={};for(const i in e){const r=e[i];n[i]=Tn(r)?r.map(t):t(r)}return n}const us=()=>{},Tn=Array.isArray;function Cu(t,e){const n={};for(const i in t)n[i]=i in e?e[i]:t[i];return n}const pd=/#/g,Fg=/&/g,Og=/\//g,Bg=/=/g,Vg=/\?/g,md=/\+/g,zg=/%5B/g,Gg=/%5D/g,gd=/%5E/g,Hg=/%60/g,_d=/%7B/g,kg=/%7C/g,xd=/%7D/g,Wg=/%20/g;function Tc(t){return t==null?"":encodeURI(""+t).replace(kg,"|").replace(zg,"[").replace(Gg,"]")}function Xg(t){return Tc(t).replace(_d,"{").replace(xd,"}").replace(gd,"^")}function al(t){return Tc(t).replace(md,"%2B").replace(Wg,"+").replace(pd,"%23").replace(Fg,"%26").replace(Hg,"`").replace(_d,"{").replace(xd,"}").replace(gd,"^")}function qg(t){return al(t).replace(Bg,"%3D")}function Yg(t){return Tc(t).replace(pd,"%23").replace(Vg,"%3F")}function Kg(t){return Yg(t).replace(Og,"%2F")}function xs(t){if(t==null)return null;try{return decodeURIComponent(""+t)}catch{}return""+t}const $g=/\/$/,jg=t=>t.replace($g,"");function fa(t,e,n="/"){let i,r={},s="",o="";const a=e.indexOf("#");let l=e.indexOf("?");return l=a>=0&&l>a?-1:l,l>=0&&(i=e.slice(0,l),s=e.slice(l,a>0?a:e.length),r=t(s.slice(1))),a>=0&&(i=i||e.slice(0,a),o=e.slice(a,e.length)),i=e_(i??e,n),{fullPath:i+s+o,path:i,query:r,hash:xs(o)}}function Zg(t,e){const n=e.query?t(e.query):"";return e.path+(n&&"?")+n+(e.hash||"")}function Pu(t,e){return!e||!t.toLowerCase().startsWith(e.toLowerCase())?t:t.slice(e.length)||"/"}function Jg(t,e,n){const i=e.matched.length-1,r=n.matched.length-1;return i>-1&&i===r&&Lr(e.matched[i],n.matched[r])&&vd(e.params,n.params)&&t(e.query)===t(n.query)&&e.hash===n.hash}function Lr(t,e){return(t.aliasOf||t)===(e.aliasOf||e)}function vd(t,e){if(Object.keys(t).length!==Object.keys(e).length)return!1;for(var n in t)if(!Qg(t[n],e[n]))return!1;return!0}function Qg(t,e){return Tn(t)?Du(t,e):Tn(e)?Du(e,t):t?.valueOf()===e?.valueOf()}function Du(t,e){return Tn(e)?t.length===e.length&&t.every((n,i)=>n===e[i]):t.length===1&&t[0]===e}function e_(t,e){if(t.startsWith("/"))return t;if(!t)return e;const n=e.split("/"),i=t.split("/"),r=i[i.length-1];(r===".."||r===".")&&i.push("");let s=n.length-1,o,a;for(o=0;o<i.length;o++)if(a=i[o],a!==".")if(a==="..")s>1&&s--;else break;return n.slice(0,s).join("/")+"/"+i.slice(o).join("/")}const gi={path:"/",name:void 0,params:{},query:{},hash:"",fullPath:"/",matched:[],meta:{},redirectedFrom:void 0};let ll=(function(t){return t.pop="pop",t.push="push",t})({}),ha=(function(t){return t.back="back",t.forward="forward",t.unknown="",t})({});function t_(t){if(!t)if(vr){const e=document.querySelector("base");t=e&&e.getAttribute("href")||"/",t=t.replace(/^\w+:\/\/[^\/]+/,"")}else t="/";return t[0]!=="/"&&t[0]!=="#"&&(t="/"+t),jg(t)}const n_=/^[^#]+#/;function i_(t,e){return t.replace(n_,"#")+e}function r_(t,e){const n=document.documentElement.getBoundingClientRect(),i=t.getBoundingClientRect();return{behavior:e.behavior,left:i.left-n.left-(e.left||0),top:i.top-n.top-(e.top||0)}}const Ko=()=>({left:window.scrollX,top:window.scrollY});function s_(t){let e;if("el"in t){const n=t.el,i=typeof n=="string"&&n.startsWith("#"),r=typeof n=="string"?i?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!r)return;e=r_(r,t)}else e=t;"scrollBehavior"in document.documentElement.style?window.scrollTo(e):window.scrollTo(e.left!=null?e.left:window.scrollX,e.top!=null?e.top:window.scrollY)}function Lu(t,e){return(history.state?history.state.position-e:-1)+t}const cl=new Map;function o_(t,e){cl.set(t,e)}function a_(t){const e=cl.get(t);return cl.delete(t),e}function l_(t){return typeof t=="string"||t&&typeof t=="object"}function Sd(t){return typeof t=="string"||typeof t=="symbol"}let xt=(function(t){return t[t.MATCHER_NOT_FOUND=1]="MATCHER_NOT_FOUND",t[t.NAVIGATION_GUARD_REDIRECT=2]="NAVIGATION_GUARD_REDIRECT",t[t.NAVIGATION_ABORTED=4]="NAVIGATION_ABORTED",t[t.NAVIGATION_CANCELLED=8]="NAVIGATION_CANCELLED",t[t.NAVIGATION_DUPLICATED=16]="NAVIGATION_DUPLICATED",t})({});const Md=Symbol("");xt.MATCHER_NOT_FOUND+"",xt.NAVIGATION_GUARD_REDIRECT+"",xt.NAVIGATION_ABORTED+"",xt.NAVIGATION_CANCELLED+"",xt.NAVIGATION_DUPLICATED+"";function Ir(t,e){return it(new Error,{type:t,[Md]:!0},e)}function Yn(t,e){return t instanceof Error&&Md in t&&(e==null||!!(t.type&e))}const c_=["params","query","hash"];function u_(t){if(typeof t=="string")return t;if(t.path!=null)return t.path;const e={};for(const n of c_)n in t&&(e[n]=t[n]);return JSON.stringify(e,null,2)}function f_(t){const e={};if(t===""||t==="?")return e;const n=(t[0]==="?"?t.slice(1):t).split("&");for(let i=0;i<n.length;++i){const r=n[i].replace(md," "),s=r.indexOf("="),o=xs(s<0?r:r.slice(0,s)),a=s<0?null:xs(r.slice(s+1));if(o in e){let l=e[o];Tn(l)||(l=e[o]=[l]),l.push(a)}else e[o]=a}return e}function Iu(t){let e="";for(let n in t){const i=t[n];if(n=qg(n),i==null){i!==void 0&&(e+=(e.length?"&":"")+n);continue}(Tn(i)?i.map(r=>r&&al(r)):[i&&al(i)]).forEach(r=>{r!==void 0&&(e+=(e.length?"&":"")+n,r!=null&&(e+="="+r))})}return e}function h_(t){const e={};for(const n in t){const i=t[n];i!==void 0&&(e[n]=Tn(i)?i.map(r=>r==null?null:""+r):i==null?i:""+i)}return e}const d_=Symbol(""),Uu=Symbol(""),Ac=Symbol(""),Ed=Symbol(""),ul=Symbol("");function Wr(){let t=[];function e(i){return t.push(i),()=>{const r=t.indexOf(i);r>-1&&t.splice(r,1)}}function n(){t=[]}return{add:e,list:()=>t.slice(),reset:n}}function Ti(t,e,n,i,r,s=o=>o()){const o=i&&(i.enterCallbacks[r]=i.enterCallbacks[r]||[]);return()=>new Promise((a,l)=>{const c=u=>{u===!1?l(Ir(xt.NAVIGATION_ABORTED,{from:n,to:e})):u instanceof Error?l(u):l_(u)?l(Ir(xt.NAVIGATION_GUARD_REDIRECT,{from:e,to:u})):(o&&i.enterCallbacks[r]===o&&typeof u=="function"&&o.push(u),a())},f=s(()=>t.call(i&&i.instances[r],e,n,c));let h=Promise.resolve(f);t.length<3&&(h=h.then(c)),h.catch(u=>l(u))})}function da(t,e,n,i,r=s=>s()){const s=[];for(const o of t)for(const a in o.components){let l=o.components[a];if(!(e!=="beforeRouteEnter"&&!o.instances[a]))if(dd(l)){const c=(l.__vccOpts||l)[e];c&&s.push(Ti(c,n,i,o,a,r))}else{let c=l();s.push(()=>c.then(f=>{if(!f)throw new Error(`Couldn't resolve component "${a}" at "${o.path}"`);const h=Ng(f)?f.default:f;o.mods[a]=f,o.components[a]=h;const u=(h.__vccOpts||h)[e];return u&&Ti(u,n,i,o,a,r)()}))}}return s}function p_(t,e){const n=[],i=[],r=[],s=Math.max(e.matched.length,t.matched.length);for(let o=0;o<s;o++){const a=e.matched[o];a&&(t.matched.find(c=>Lr(c,a))?i.push(a):n.push(a));const l=t.matched[o];l&&(e.matched.find(c=>Lr(c,l))||r.push(l))}return[n,i,r]}let m_=()=>location.protocol+"//"+location.host;function yd(t,e){const{pathname:n,search:i,hash:r}=e,s=t.indexOf("#");if(s>-1){let o=r.includes(t.slice(s))?t.slice(s).length:1,a=r.slice(o);return a[0]!=="/"&&(a="/"+a),Pu(a,"")}return Pu(n,t)+i+r}function g_(t,e,n,i){let r=[],s=[],o=null;const a=({state:u})=>{const d=yd(t,location),g=n.value,v=e.value;let m=0;if(u){if(n.value=d,e.value=u,o&&o===g){o=null;return}m=v?u.position-v.position:0}else i(d);r.forEach(p=>{p(n.value,g,{delta:m,type:ll.pop,direction:m?m>0?ha.forward:ha.back:ha.unknown})})};function l(){o=n.value}function c(u){r.push(u);const d=()=>{const g=r.indexOf(u);g>-1&&r.splice(g,1)};return s.push(d),d}function f(){if(document.visibilityState==="hidden"){const{history:u}=window;if(!u.state)return;u.replaceState(it({},u.state,{scroll:Ko()}),"")}}function h(){for(const u of s)u();s=[],window.removeEventListener("popstate",a),window.removeEventListener("pagehide",f),document.removeEventListener("visibilitychange",f)}return window.addEventListener("popstate",a),window.addEventListener("pagehide",f),document.addEventListener("visibilitychange",f),{pauseListeners:l,listen:c,destroy:h}}function Nu(t,e,n,i=!1,r=!1){return{back:t,current:e,forward:n,replaced:i,position:window.history.length,scroll:r?Ko():null}}function __(t){const{history:e,location:n}=window,i={value:yd(t,n)},r={value:e.state};r.value||s(i.value,{back:null,current:i.value,forward:null,position:e.length-1,replaced:!0,scroll:null},!0);function s(l,c,f){const h=t.indexOf("#"),u=h>-1?(n.host&&document.querySelector("base")?t:t.slice(h))+l:m_()+t+l;try{e[f?"replaceState":"pushState"](c,"",u),r.value=c}catch(d){console.error(d),n[f?"replace":"assign"](u)}}function o(l,c){s(l,it({},e.state,Nu(r.value.back,l,r.value.forward,!0),c,{position:r.value.position}),!0),i.value=l}function a(l,c){const f=it({},r.value,e.state,{forward:l,scroll:Ko()});s(f.current,f,!0),s(l,it({},Nu(i.value,l,null),{position:f.position+1},c),!1),i.value=l}return{location:i,state:r,push:a,replace:o}}function x_(t){t=t_(t);const e=__(t),n=g_(t,e.state,e.location,e.replace);function i(s,o=!0){o||n.pauseListeners(),history.go(s)}const r=it({location:"",base:t,go:i,createHref:i_.bind(null,t)},e,n);return Object.defineProperty(r,"location",{enumerable:!0,get:()=>e.location.value}),Object.defineProperty(r,"state",{enumerable:!0,get:()=>e.state.value}),r}function v_(t){return t=location.host?t||location.pathname+location.search:"",t.includes("#")||(t+="#"),x_(t)}let qi=(function(t){return t[t.Static=0]="Static",t[t.Param=1]="Param",t[t.Group=2]="Group",t})({});var yt=(function(t){return t[t.Static=0]="Static",t[t.Param=1]="Param",t[t.ParamRegExp=2]="ParamRegExp",t[t.ParamRegExpEnd=3]="ParamRegExpEnd",t[t.EscapeNext=4]="EscapeNext",t})(yt||{});const S_={type:qi.Static,value:""},M_=/[a-zA-Z0-9_]/;function E_(t){if(!t)return[[]];if(t==="/")return[[S_]];if(!t.startsWith("/"))throw new Error(`Invalid path "${t}"`);function e(d){throw new Error(`ERR (${n})/"${c}": ${d}`)}let n=yt.Static,i=n;const r=[];let s;function o(){s&&r.push(s),s=[]}let a=0,l,c="",f="";function h(){c&&(n===yt.Static?s.push({type:qi.Static,value:c}):n===yt.Param||n===yt.ParamRegExp||n===yt.ParamRegExpEnd?(s.length>1&&(l==="*"||l==="+")&&e(`A repeatable param (${c}) must be alone in its segment. eg: '/:ids+.`),s.push({type:qi.Param,value:c,regexp:f,repeatable:l==="*"||l==="+",optional:l==="*"||l==="?"})):e("Invalid state to consume buffer"),c="")}function u(){c+=l}for(;a<t.length;){if(l=t[a++],l==="\\"&&n!==yt.ParamRegExp){i=n,n=yt.EscapeNext;continue}switch(n){case yt.Static:l==="/"?(c&&h(),o()):l===":"?(h(),n=yt.Param):u();break;case yt.EscapeNext:u(),n=i;break;case yt.Param:l==="("?n=yt.ParamRegExp:M_.test(l)?u():(h(),n=yt.Static,l!=="*"&&l!=="?"&&l!=="+"&&a--);break;case yt.ParamRegExp:l===")"?f[f.length-1]=="\\"?f=f.slice(0,-1)+l:n=yt.ParamRegExpEnd:f+=l;break;case yt.ParamRegExpEnd:h(),n=yt.Static,l!=="*"&&l!=="?"&&l!=="+"&&a--,f="";break;default:e("Unknown state");break}}return n===yt.ParamRegExp&&e(`Unfinished custom RegExp for param "${c}"`),h(),o(),r}const Fu="[^/]+?",y_={sensitive:!1,strict:!1,start:!0,end:!0};var Wt=(function(t){return t[t._multiplier=10]="_multiplier",t[t.Root=90]="Root",t[t.Segment=40]="Segment",t[t.SubSegment=30]="SubSegment",t[t.Static=40]="Static",t[t.Dynamic=20]="Dynamic",t[t.BonusCustomRegExp=10]="BonusCustomRegExp",t[t.BonusWildcard=-50]="BonusWildcard",t[t.BonusRepeatable=-20]="BonusRepeatable",t[t.BonusOptional=-8]="BonusOptional",t[t.BonusStrict=.7000000000000001]="BonusStrict",t[t.BonusCaseSensitive=.25]="BonusCaseSensitive",t})(Wt||{});const b_=/[.+*?^${}()[\]/\\]/g;function T_(t,e){const n=it({},y_,e),i=[];let r=n.start?"^":"";const s=[];for(const c of t){const f=c.length?[]:[Wt.Root];n.strict&&!c.length&&(r+="/");for(let h=0;h<c.length;h++){const u=c[h];let d=Wt.Segment+(n.sensitive?Wt.BonusCaseSensitive:0);if(u.type===qi.Static)h||(r+="/"),r+=u.value.replace(b_,"\\$&"),d+=Wt.Static;else if(u.type===qi.Param){const{value:g,repeatable:v,optional:m,regexp:p}=u;s.push({name:g,repeatable:v,optional:m});const M=p||Fu;if(M!==Fu){d+=Wt.BonusCustomRegExp;try{`${M}`}catch(b){throw new Error(`Invalid custom RegExp for param "${g}" (${M}): `+b.message)}}let A=v?`((?:${M})(?:/(?:${M}))*)`:`(${M})`;h||(A=m&&c.length<2?`(?:/${A})`:"/"+A),m&&(A+="?"),r+=A,d+=Wt.Dynamic,m&&(d+=Wt.BonusOptional),v&&(d+=Wt.BonusRepeatable),M===".*"&&(d+=Wt.BonusWildcard)}f.push(d)}i.push(f)}if(n.strict&&n.end){const c=i.length-1;i[c][i[c].length-1]+=Wt.BonusStrict}n.strict||(r+="/?"),n.end?r+="$":n.strict&&!r.endsWith("/")&&(r+="(?:/|$)");const o=new RegExp(r,n.sensitive?"":"i");function a(c){const f=c.match(o),h={};if(!f)return null;for(let u=1;u<f.length;u++){const d=f[u]||"",g=s[u-1];h[g.name]=d&&g.repeatable?d.split("/"):d}return h}function l(c){let f="",h=!1;for(const u of t){(!h||!f.endsWith("/"))&&(f+="/"),h=!1;for(const d of u)if(d.type===qi.Static)f+=d.value;else if(d.type===qi.Param){const{value:g,repeatable:v,optional:m}=d,p=g in c?c[g]:"";if(Tn(p)&&!v)throw new Error(`Provided param "${g}" is an array but it is not repeatable (* or + modifiers)`);const M=Tn(p)?p.join("/"):p;if(!M)if(m)u.length<2&&(f.endsWith("/")?f=f.slice(0,-1):h=!0);else throw new Error(`Missing required param "${g}"`);f+=M}}return f||"/"}return{re:o,score:i,keys:s,parse:a,stringify:l}}function A_(t,e){let n=0;for(;n<t.length&&n<e.length;){const i=e[n]-t[n];if(i)return i;n++}return t.length<e.length?t.length===1&&t[0]===Wt.Static+Wt.Segment?-1:1:t.length>e.length?e.length===1&&e[0]===Wt.Static+Wt.Segment?1:-1:0}function bd(t,e){let n=0;const i=t.score,r=e.score;for(;n<i.length&&n<r.length;){const s=A_(i[n],r[n]);if(s)return s;n++}if(Math.abs(r.length-i.length)===1){if(Ou(i))return 1;if(Ou(r))return-1}return r.length-i.length}function Ou(t){const e=t[t.length-1];return t.length>0&&e[e.length-1]<0}const w_={strict:!1,end:!0,sensitive:!1};function R_(t,e,n){const i=T_(E_(t.path),n),r=it(i,{record:t,parent:e,children:[],alias:[]});return e&&!r.record.aliasOf==!e.record.aliasOf&&e.children.push(r),r}function C_(t,e){const n=[],i=new Map;e=Cu(w_,e);function r(h){return i.get(h)}function s(h,u,d){const g=!d,v=Vu(h);v.aliasOf=d&&d.record;const m=Cu(e,h),p=[v];if("alias"in h){const b=typeof h.alias=="string"?[h.alias]:h.alias;for(const P of b)p.push(Vu(it({},v,{components:d?d.record.components:v.components,path:P,aliasOf:d?d.record:v})))}let M,A;for(const b of p){const{path:P}=b;if(u&&P[0]!=="/"){const D=u.record.path,L=D[D.length-1]==="/"?"":"/";b.path=u.record.path+(P&&L+P)}if(M=R_(b,u,m),d?d.alias.push(M):(A=A||M,A!==M&&A.alias.push(M),g&&h.name&&!zu(M)&&o(h.name)),Td(M)&&l(M),v.children){const D=v.children;for(let L=0;L<D.length;L++)s(D[L],M,d&&d.children[L])}d=d||M}return A?()=>{o(A)}:us}function o(h){if(Sd(h)){const u=i.get(h);u&&(i.delete(h),n.splice(n.indexOf(u),1),u.children.forEach(o),u.alias.forEach(o))}else{const u=n.indexOf(h);u>-1&&(n.splice(u,1),h.record.name&&i.delete(h.record.name),h.children.forEach(o),h.alias.forEach(o))}}function a(){return n}function l(h){const u=L_(h,n);n.splice(u,0,h),h.record.name&&!zu(h)&&i.set(h.record.name,h)}function c(h,u){let d,g={},v,m;if("name"in h&&h.name){if(d=i.get(h.name),!d)throw Ir(xt.MATCHER_NOT_FOUND,{location:h});m=d.record.name,g=it(Bu(u.params,d.keys.filter(A=>!A.optional).concat(d.parent?d.parent.keys.filter(A=>A.optional):[]).map(A=>A.name)),h.params&&Bu(h.params,d.keys.map(A=>A.name))),v=d.stringify(g)}else if(h.path!=null)v=h.path,d=n.find(A=>A.re.test(v)),d&&(g=d.parse(v),m=d.record.name);else{if(d=u.name?i.get(u.name):n.find(A=>A.re.test(u.path)),!d)throw Ir(xt.MATCHER_NOT_FOUND,{location:h,currentLocation:u});m=d.record.name,g=it({},u.params,h.params),v=d.stringify(g)}const p=[];let M=d;for(;M;)p.unshift(M.record),M=M.parent;return{name:m,path:v,params:g,matched:p,meta:D_(p)}}t.forEach(h=>s(h));function f(){n.length=0,i.clear()}return{addRoute:s,resolve:c,removeRoute:o,clearRoutes:f,getRoutes:a,getRecordMatcher:r}}function Bu(t,e){const n={};for(const i of e)i in t&&(n[i]=t[i]);return n}function Vu(t){const e={path:t.path,redirect:t.redirect,name:t.name,meta:t.meta||{},aliasOf:t.aliasOf,beforeEnter:t.beforeEnter,props:P_(t),children:t.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:"components"in t?t.components||null:t.component&&{default:t.component}};return Object.defineProperty(e,"mods",{value:{}}),e}function P_(t){const e={},n=t.props||!1;if("component"in t)e.default=n;else for(const i in t.components)e[i]=typeof n=="object"?n[i]:n;return e}function zu(t){for(;t;){if(t.record.aliasOf)return!0;t=t.parent}return!1}function D_(t){return t.reduce((e,n)=>it(e,n.meta),{})}function L_(t,e){let n=0,i=e.length;for(;n!==i;){const s=n+i>>1;bd(t,e[s])<0?i=s:n=s+1}const r=I_(t);return r&&(i=e.lastIndexOf(r,i-1)),i}function I_(t){let e=t;for(;e=e.parent;)if(Td(e)&&bd(t,e)===0)return e}function Td({record:t}){return!!(t.name||t.components&&Object.keys(t.components).length||t.redirect)}function Gu(t){const e=si(Ac),n=si(Ed),i=Qt(()=>{const l=en(t.to);return e.resolve(l)}),r=Qt(()=>{const{matched:l}=i.value,{length:c}=l,f=l[c-1],h=n.matched;if(!f||!h.length)return-1;const u=h.findIndex(Lr.bind(null,f));if(u>-1)return u;const d=Hu(l[c-2]);return c>1&&Hu(f)===d&&h[h.length-1].path!==d?h.findIndex(Lr.bind(null,l[c-2])):u}),s=Qt(()=>r.value>-1&&O_(n.params,i.value.params)),o=Qt(()=>r.value>-1&&r.value===n.matched.length-1&&vd(n.params,i.value.params));function a(l={}){if(F_(l)){const c=e[en(t.replace)?"replace":"push"](en(t.to)).catch(us);return t.viewTransition&&typeof document<"u"&&"startViewTransition"in document&&document.startViewTransition(()=>c),c}return Promise.resolve()}return{route:i,href:Qt(()=>i.value.href),isActive:s,isExactActive:o,navigate:a}}function U_(t){return t.length===1?t[0]:t}const N_=Vh({name:"RouterLink",compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:"page"},viewTransition:Boolean},useLink:Gu,setup(t,{slots:e}){const n=ko(Gu(t)),{options:i}=si(Ac),r=Qt(()=>({[ku(t.activeClass,i.linkActiveClass,"router-link-active")]:n.isActive,[ku(t.exactActiveClass,i.linkExactActiveClass,"router-link-exact-active")]:n.isExactActive}));return()=>{const s=e.default&&U_(e.default(n));return t.custom?s:fd("a",{"aria-current":n.isExactActive?t.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:r.value},s)}}}),Tr=N_;function F_(t){if(!(t.metaKey||t.altKey||t.ctrlKey||t.shiftKey)&&!t.defaultPrevented&&!(t.button!==void 0&&t.button!==0)){if(t.currentTarget&&t.currentTarget.getAttribute){const e=t.currentTarget.getAttribute("target");if(/\b_blank\b/i.test(e))return}return t.preventDefault&&t.preventDefault(),!0}}function O_(t,e){for(const n in e){const i=e[n],r=t[n];if(typeof i=="string"){if(i!==r)return!1}else if(!Tn(r)||r.length!==i.length||i.some((s,o)=>s.valueOf()!==r[o].valueOf()))return!1}return!0}function Hu(t){return t?t.aliasOf?t.aliasOf.path:t.path:""}const ku=(t,e,n)=>t??e??n,B_=Vh({name:"RouterView",inheritAttrs:!1,props:{name:{type:String,default:"default"},route:Object},compatConfig:{MODE:3},setup(t,{attrs:e,slots:n}){const i=si(ul),r=Qt(()=>t.route||i.value),s=si(Uu,0),o=Qt(()=>{let c=en(s);const{matched:f}=r.value;let h;for(;(h=f[c])&&!h.components;)c++;return c}),a=Qt(()=>r.value.matched[o.value]);fo(Uu,Qt(()=>o.value+1)),fo(d_,a),fo(ul,r);const l=bo();return ho(()=>[l.value,a.value,t.name],([c,f,h],[u,d,g])=>{f&&(f.instances[h]=c,d&&d!==f&&c&&c===u&&(f.leaveGuards.size||(f.leaveGuards=d.leaveGuards),f.updateGuards.size||(f.updateGuards=d.updateGuards))),c&&f&&(!d||!Lr(f,d)||!u)&&(f.enterCallbacks[h]||[]).forEach(v=>v(c))},{flush:"post"}),()=>{const c=r.value,f=t.name,h=a.value,u=h&&h.components[f];if(!u)return Wu(n.default,{Component:u,route:c});const d=h.props[f],g=d?d===!0?c.params:typeof d=="function"?d(c):d:null,m=fd(u,it({},g,e,{onVnodeUnmounted:p=>{p.component.isUnmounted&&(h.instances[f]=null)},ref:l}));return Wu(n.default,{Component:m,route:c})||m}}});function Wu(t,e){if(!t)return null;const n=t(e);return n.length===1?n[0]:n}const Ad=B_;function V_(t){const e=C_(t.routes,t),n=t.parseQuery||f_,i=t.stringifyQuery||Iu,r=t.history,s=Wr(),o=Wr(),a=Wr(),l=jp(gi);let c=gi;vr&&t.scrollBehavior&&"scrollRestoration"in history&&(history.scrollRestoration="manual");const f=ua.bind(null,O=>""+O),h=ua.bind(null,Kg),u=ua.bind(null,xs);function d(O,Y){let le,fe;return Sd(O)?(le=e.getRecordMatcher(O),fe=Y):fe=O,e.addRoute(fe,le)}function g(O){const Y=e.getRecordMatcher(O);Y&&e.removeRoute(Y)}function v(){return e.getRoutes().map(O=>O.record)}function m(O){return!!e.getRecordMatcher(O)}function p(O,Y){if(Y=it({},Y||l.value),typeof O=="string"){const C=fa(n,O,Y.path),z=e.resolve({path:C.path},Y),X=r.createHref(C.fullPath);return it(C,z,{params:u(z.params),hash:xs(C.hash),redirectedFrom:void 0,href:X})}let le;if(O.path!=null)le=it({},O,{path:fa(n,O.path,Y.path).path});else{const C=it({},O.params);for(const z in C)C[z]==null&&delete C[z];le=it({},O,{params:h(C)}),Y.params=h(Y.params)}const fe=e.resolve(le,Y),V=O.hash||"";fe.params=f(u(fe.params));const S=Zg(i,it({},O,{hash:Xg(V),path:fe.path})),T=r.createHref(S);return it({fullPath:S,hash:V,query:i===Iu?h_(O.query):O.query||{}},fe,{redirectedFrom:void 0,href:T})}function M(O){return typeof O=="string"?fa(n,O,l.value.path):it({},O)}function A(O,Y){if(c!==O)return Ir(xt.NAVIGATION_CANCELLED,{from:Y,to:O})}function b(O){return L(O)}function P(O){return b(it(M(O),{replace:!0}))}function D(O,Y){const le=O.matched[O.matched.length-1];if(le&&le.redirect){const{redirect:fe}=le;let V=typeof fe=="function"?fe(O,Y):fe;return typeof V=="string"&&(V=V.includes("?")||V.includes("#")?V=M(V):{path:V},V.params={}),it({query:O.query,hash:O.hash,params:V.path!=null?{}:O.params},V)}}function L(O,Y){const le=c=p(O),fe=l.value,V=O.state,S=O.force,T=O.replace===!0,C=D(le,fe);if(C)return L(it(M(C),{state:typeof C=="object"?it({},V,C.state):V,force:S,replace:T}),Y||le);const z=le;z.redirectedFrom=Y;let X;return!S&&Jg(i,fe,le)&&(X=Ir(xt.NAVIGATION_DUPLICATED,{to:z,from:fe}),Me(fe,fe,!0,!1)),(X?Promise.resolve(X):te(z,fe)).catch(J=>Yn(J)?Yn(J,xt.NAVIGATION_GUARD_REDIRECT)?J:_e(J):Q(J,z,fe)).then(J=>{if(J){if(Yn(J,xt.NAVIGATION_GUARD_REDIRECT))return L(it({replace:T},M(J.to),{state:typeof J.to=="object"?it({},V,J.to.state):V,force:S}),Y||z)}else J=k(z,fe,!0,T,V);return N(z,fe,J),J})}function x(O,Y){const le=A(O,Y);return le?Promise.reject(le):Promise.resolve()}function w(O){const Y=$e.values().next().value;return Y&&typeof Y.runWithContext=="function"?Y.runWithContext(O):O()}function te(O,Y){let le;const[fe,V,S]=p_(O,Y);le=da(fe.reverse(),"beforeRouteLeave",O,Y);for(const C of fe)C.leaveGuards.forEach(z=>{le.push(Ti(z,O,Y))});const T=x.bind(null,O,Y);return le.push(T),re(le).then(()=>{le=[];for(const C of s.list())le.push(Ti(C,O,Y));return le.push(T),re(le)}).then(()=>{le=da(V,"beforeRouteUpdate",O,Y);for(const C of V)C.updateGuards.forEach(z=>{le.push(Ti(z,O,Y))});return le.push(T),re(le)}).then(()=>{le=[];for(const C of S)if(C.beforeEnter)if(Tn(C.beforeEnter))for(const z of C.beforeEnter)le.push(Ti(z,O,Y));else le.push(Ti(C.beforeEnter,O,Y));return le.push(T),re(le)}).then(()=>(O.matched.forEach(C=>C.enterCallbacks={}),le=da(S,"beforeRouteEnter",O,Y,w),le.push(T),re(le))).then(()=>{le=[];for(const C of o.list())le.push(Ti(C,O,Y));return le.push(T),re(le)}).catch(C=>Yn(C,xt.NAVIGATION_CANCELLED)?C:Promise.reject(C))}function N(O,Y,le){a.list().forEach(fe=>w(()=>fe(O,Y,le)))}function k(O,Y,le,fe,V){const S=A(O,Y);if(S)return S;const T=Y===gi,C=vr?history.state:{};le&&(fe||T?r.replace(O.fullPath,it({scroll:T&&C&&C.scroll},V)):r.push(O.fullPath,V)),l.value=O,Me(O,Y,le,T),_e()}let W;function ee(){W||(W=r.listen((O,Y,le)=>{if(!Ye.listening)return;const fe=p(O),V=D(fe,Ye.currentRoute.value);if(V){L(it(V,{replace:!0,force:!0}),fe).catch(us);return}c=fe;const S=l.value;vr&&o_(Lu(S.fullPath,le.delta),Ko()),te(fe,S).catch(T=>Yn(T,xt.NAVIGATION_ABORTED|xt.NAVIGATION_CANCELLED)?T:Yn(T,xt.NAVIGATION_GUARD_REDIRECT)?(L(it(M(T.to),{force:!0}),fe).then(C=>{Yn(C,xt.NAVIGATION_ABORTED|xt.NAVIGATION_DUPLICATED)&&!le.delta&&le.type===ll.pop&&r.go(-1,!1)}).catch(us),Promise.reject()):(le.delta&&r.go(-le.delta,!1),Q(T,fe,S))).then(T=>{T=T||k(fe,S,!1),T&&(le.delta&&!Yn(T,xt.NAVIGATION_CANCELLED)?r.go(-le.delta,!1):le.type===ll.pop&&Yn(T,xt.NAVIGATION_ABORTED|xt.NAVIGATION_DUPLICATED)&&r.go(-1,!1)),N(fe,S,T)}).catch(us)}))}let F=Wr(),B=Wr(),U;function Q(O,Y,le){_e(O);const fe=B.list();return fe.length?fe.forEach(V=>V(O,Y,le)):console.error(O),Promise.reject(O)}function ne(){return U&&l.value!==gi?Promise.resolve():new Promise((O,Y)=>{F.add([O,Y])})}function _e(O){return U||(U=!O,ee(),F.list().forEach(([Y,le])=>O?le(O):Y()),F.reset()),O}function Me(O,Y,le,fe){const{scrollBehavior:V}=t;if(!vr||!V)return Promise.resolve();const S=!le&&a_(Lu(O.fullPath,0))||(fe||!le)&&history.state&&history.state.scroll||null;return Lh().then(()=>V(O,Y,S)).then(T=>T&&s_(T)).catch(T=>Q(T,O,Y))}const me=O=>r.go(O);let Ve;const $e=new Set,Ye={currentRoute:l,listening:!0,addRoute:d,removeRoute:g,clearRoutes:e.clearRoutes,hasRoute:m,getRoutes:v,resolve:p,options:t,push:b,replace:P,go:me,back:()=>me(-1),forward:()=>me(1),beforeEach:s.add,beforeResolve:o.add,afterEach:a.add,onError:B.add,isReady:ne,install(O){O.component("RouterLink",Tr),O.component("RouterView",Ad),O.config.globalProperties.$router=Ye,Object.defineProperty(O.config.globalProperties,"$route",{enumerable:!0,get:()=>en(l)}),vr&&!Ve&&l.value===gi&&(Ve=!0,b(r.location).catch(fe=>{}));const Y={};for(const fe in gi)Object.defineProperty(Y,fe,{get:()=>l.value[fe],enumerable:!0});O.provide(Ac,Ye),O.provide(Ed,Rh(Y)),O.provide(ul,l);const le=O.unmount;$e.add(O),O.unmount=function(){$e.delete(O),$e.size<1&&(c=gi,W&&W(),W=null,l.value=gi,Ve=!1,U=!1),le()}}};function re(O){return O.reduce((Y,le)=>Y.then(()=>w(le)),Promise.resolve())}return Ye}const z_={class:"app-shell"},G_={class:"app-header"},H_={class:"app-nav"},k_={class:"app-main"},W_={__name:"App",setup(t){return(e,n)=>(fn(),hn("div",z_,[n[3]||(n[3]=he("div",{class:"app-shell__bg app-shell__bg--top"},null,-1)),n[4]||(n[4]=he("div",{class:"app-shell__bg app-shell__bg--bottom"},null,-1)),he("header",G_,[bt(en(Tr),{class:"brand",to:"/play"},{default:yr(()=>[...n[0]||(n[0]=[he("span",{class:"brand__eyebrow"},"Desert Ruins Sand Tetris",-1),he("strong",{class:"brand__title"},"砂冢方阵",-1)])]),_:1}),he("nav",H_,[bt(en(Tr),{to:"/play",class:"app-nav__link"},{default:yr(()=>[...n[1]||(n[1]=[gs("游戏",-1)])]),_:1}),bt(en(Tr),{to:"/about",class:"app-nav__link"},{default:yr(()=>[...n[2]||(n[2]=[gs("说明",-1)])]),_:1})])]),he("main",k_,[bt(en(Ad))])]))}};const wc="183",X_=0,Xu=1,q_=2,fs=1,Y_=2,es=3,Di=0,tn=1,ni=2,oi=0,Ar=1,qu=2,Yu=3,Ku=4,K_=5,Wi=100,$_=101,j_=102,Z_=103,J_=104,Q_=200,e0=201,t0=202,n0=203,fl=204,hl=205,i0=206,r0=207,s0=208,o0=209,a0=210,l0=211,c0=212,u0=213,f0=214,dl=0,pl=1,ml=2,Ur=3,gl=4,_l=5,xl=6,vl=7,wd=0,h0=1,d0=2,On=0,Rd=1,Cd=2,Pd=3,Rc=4,Dd=5,Ld=6,Id=7,Ud=300,Zi=301,Nr=302,pa=303,ma=304,$o=306,Sl=1e3,ri=1001,Ml=1002,It=1003,p0=1004,Ns=1005,zt=1006,ga=1007,Yi=1008,ln=1009,Nd=1010,Fd=1011,vs=1012,Cc=1013,Gn=1014,Un=1015,fi=1016,Pc=1017,Dc=1018,Ss=1020,Od=35902,Bd=35899,Vd=1021,zd=1022,Mn=1023,hi=1026,Ki=1027,Gd=1028,Lc=1029,Fr=1030,Ic=1031,Uc=1033,xo=33776,vo=33777,So=33778,Mo=33779,El=35840,yl=35841,bl=35842,Tl=35843,Al=36196,wl=37492,Rl=37496,Cl=37488,Pl=37489,Dl=37490,Ll=37491,Il=37808,Ul=37809,Nl=37810,Fl=37811,Ol=37812,Bl=37813,Vl=37814,zl=37815,Gl=37816,Hl=37817,kl=37818,Wl=37819,Xl=37820,ql=37821,Yl=36492,Kl=36494,$l=36495,jl=36283,Zl=36284,Jl=36285,Ql=36286,m0=3200,Hd=0,g0=1,wi="",dn="srgb",Or="srgb-linear",Io="linear",at="srgb",ir=7680,$u=519,_0=512,x0=513,v0=514,Nc=515,S0=516,M0=517,Fc=518,E0=519,ju=35044,Zu="300 es",Nn=2e3,Ms=2001;function y0(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Uo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function b0(){const t=Uo("canvas");return t.style.display="block",t}const Ju={};function Qu(...t){const e="THREE."+t.shift();console.log(e,...t)}function kd(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function ze(...t){t=kd(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function nt(...t){t=kd(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function No(...t){const e=t.join(" ");e in Ju||(Ju[e]=!0,ze(...t))}function T0(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const A0={[dl]:pl,[ml]:xl,[gl]:vl,[Ur]:_l,[pl]:dl,[xl]:ml,[vl]:gl,[_l]:Ur};class Vr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Eo=Math.PI/180,ec=180/Math.PI;function As(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ft[t&255]+Ft[t>>8&255]+Ft[t>>16&255]+Ft[t>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[n&63|128]+Ft[n>>8&255]+"-"+Ft[n>>16&255]+Ft[n>>24&255]+Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]).toLowerCase()}function Je(t,e,n){return Math.max(e,Math.min(n,t))}function w0(t,e){return(t%e+e)%e}function _a(t,e,n){return(1-n)*t+n*e}function Xr(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function $t(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}class et{constructor(e=0,n=0){et.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Je(this.x,e.x,n.x),this.y=Je(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Je(this.x,e,n),this.y=Je(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zr{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],f=i[r+2],h=i[r+3],u=s[o+0],d=s[o+1],g=s[o+2],v=s[o+3];if(h!==v||l!==u||c!==d||f!==g){let m=l*u+c*d+f*g+h*v;m<0&&(u=-u,d=-d,g=-g,v=-v,m=-m);let p=1-a;if(m<.9995){const M=Math.acos(m),A=Math.sin(M);p=Math.sin(p*M)/A,a=Math.sin(a*M)/A,l=l*p+u*a,c=c*p+d*a,f=f*p+g*a,h=h*p+v*a}else{l=l*p+u*a,c=c*p+d*a,f=f*p+g*a,h=h*p+v*a;const M=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=M,c*=M,f*=M,h*=M}}e[n]=l,e[n+1]=c,e[n+2]=f,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],f=i[r+3],h=s[o],u=s[o+1],d=s[o+2],g=s[o+3];return e[n]=a*g+f*h+l*d-c*u,e[n+1]=l*g+f*u+c*h-a*d,e[n+2]=c*g+f*d+a*u-l*h,e[n+3]=f*g-a*h-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(r/2),h=a(s/2),u=l(i/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=u*f*h+c*d*g,this._y=c*d*h-u*f*g,this._z=c*f*g+u*d*h,this._w=c*f*h-u*d*g;break;case"YXZ":this._x=u*f*h+c*d*g,this._y=c*d*h-u*f*g,this._z=c*f*g-u*d*h,this._w=c*f*h+u*d*g;break;case"ZXY":this._x=u*f*h-c*d*g,this._y=c*d*h+u*f*g,this._z=c*f*g+u*d*h,this._w=c*f*h-u*d*g;break;case"ZYX":this._x=u*f*h-c*d*g,this._y=c*d*h+u*f*g,this._z=c*f*g-u*d*h,this._w=c*f*h+u*d*g;break;case"YZX":this._x=u*f*h+c*d*g,this._y=c*d*h+u*f*g,this._z=c*f*g-u*d*h,this._w=c*f*h-u*d*g;break;case"XZY":this._x=u*f*h-c*d*g,this._y=c*d*h-u*f*g,this._z=c*f*g+u*d*h,this._w=c*f*h+u*d*g;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],f=n[6],h=n[10],u=i+a+h;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>h){const d=2*Math.sqrt(1+i-a-h);this._w=(f-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-i-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+f)/d}else{const d=2*Math.sqrt(1+h-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+o*a+r*c-s*l,this._y=r*f+o*l+s*a-i*c,this._z=s*f+o*c+i*l-r*a,this._w=o*f-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,n=Math.sin(n*c)/f,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(e=0,n=0,i=0){q.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(ef.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(ef.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),f=2*(a*n-s*r),h=2*(s*i-o*n);return this.x=n+l*c+o*h-a*f,this.y=i+l*f+a*c-s*h,this.z=r+l*h+s*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Je(this.x,e.x,n.x),this.y=Je(this.y,e.y,n.y),this.z=Je(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Je(this.x,e,n),this.y=Je(this.y,e,n),this.z=Je(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return xa.copy(this).projectOnVector(e),this.sub(xa)}reflect(e){return this.sub(xa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xa=new q,ef=new zr;class Xe{constructor(e,n,i,r,s,o,a,l,c){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=n,f[4]=s,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],h=i[7],u=i[2],d=i[5],g=i[8],v=r[0],m=r[3],p=r[6],M=r[1],A=r[4],b=r[7],P=r[2],D=r[5],L=r[8];return s[0]=o*v+a*M+l*P,s[3]=o*m+a*A+l*D,s[6]=o*p+a*b+l*L,s[1]=c*v+f*M+h*P,s[4]=c*m+f*A+h*D,s[7]=c*p+f*b+h*L,s[2]=u*v+d*M+g*P,s[5]=u*m+d*A+g*D,s[8]=u*p+d*b+g*L,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return n*o*f-n*a*c-i*s*f+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=f*o-a*c,u=a*l-f*s,d=c*s-o*l,g=n*h+i*u+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=h*v,e[1]=(r*c-f*i)*v,e[2]=(a*i-r*o)*v,e[3]=u*v,e[4]=(f*n-r*l)*v,e[5]=(r*s-a*n)*v,e[6]=d*v,e[7]=(i*l-c*n)*v,e[8]=(o*n-i*s)*v,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(va.makeScale(e,n)),this}rotate(e){return this.premultiply(va.makeRotation(-e)),this}translate(e,n){return this.premultiply(va.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const va=new Xe,tf=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nf=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function R0(){const t={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===at&&(r.r=ai(r.r),r.g=ai(r.g),r.b=ai(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===at&&(r.r=wr(r.r),r.g=wr(r.g),r.b=wr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===wi?Io:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return No("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return No("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Or]:{primaries:e,whitePoint:i,transfer:Io,toXYZ:tf,fromXYZ:nf,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:e,whitePoint:i,transfer:at,toXYZ:tf,fromXYZ:nf,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),t}const Qe=R0();function ai(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function wr(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let rr;class C0{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{rr===void 0&&(rr=Uo("canvas")),rr.width=e.width,rr.height=e.height;const r=rr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=rr}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Uo("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ai(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ai(n[i]/255)*255):n[i]=ai(n[i]);return{data:n,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let P0=0;class Oc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=As(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Sa(r[o].image)):s.push(Sa(r[o]))}else s=Sa(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Sa(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?C0.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}let D0=0;const Ma=new q;class Yt extends Vr{constructor(e=Yt.DEFAULT_IMAGE,n=Yt.DEFAULT_MAPPING,i=ri,r=ri,s=zt,o=Yi,a=Mn,l=ln,c=Yt.DEFAULT_ANISOTROPY,f=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=As(),this.name="",this.source=new Oc(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ma).x}get height(){return this.source.getSize(Ma).y}get depth(){return this.source.getSize(Ma).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){ze(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){ze(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ud)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sl:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case Ml:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sl:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case Ml:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Ud;Yt.DEFAULT_ANISOTROPY=1;class vt{constructor(e=0,n=0,i=0,r=1){vt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const A=(c+1)/2,b=(d+1)/2,P=(p+1)/2,D=(f+u)/4,L=(h+v)/4,x=(g+m)/4;return A>b&&A>P?A<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(A),r=D/i,s=L/i):b>P?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=D/r,s=x/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=L/s,r=x/s),this.set(i,r,s,n),this}let M=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(u-f)*(u-f));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-v)/M,this.z=(u-f)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Je(this.x,e.x,n.x),this.y=Je(this.y,e.y,n.y),this.z=Je(this.z,e.z,n.z),this.w=Je(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Je(this.x,e,n),this.y=Je(this.y,e,n),this.z=Je(this.z,e,n),this.w=Je(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class L0 extends Vr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new vt(0,0,e,n),this.scissorTest=!1,this.viewport=new vt(0,0,e,n),this.textures=[];const r={width:e,height:n,depth:i.depth},s=new Yt(r),o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const n={minFilter:zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new Oc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bn extends L0{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Wd extends Yt{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=It,this.minFilter=It,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class I0 extends Yt{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=It,this.minFilter=It,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mt{constructor(e,n,i,r,s,o,a,l,c,f,h,u,d,g,v,m){mt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,f,h,u,d,g,v,m)}set(e,n,i,r,s,o,a,l,c,f,h,u,d,g,v,m){const p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=f,p[10]=h,p[14]=u,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinant()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const n=this.elements,i=e.elements,r=1/sr.setFromMatrixColumn(e,0).length(),s=1/sr.setFromMatrixColumn(e,1).length(),o=1/sr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const u=o*f,d=o*h,g=a*f,v=a*h;n[0]=l*f,n[4]=-l*h,n[8]=c,n[1]=d+g*c,n[5]=u-v*c,n[9]=-a*l,n[2]=v-u*c,n[6]=g+d*c,n[10]=o*l}else if(e.order==="YXZ"){const u=l*f,d=l*h,g=c*f,v=c*h;n[0]=u+v*a,n[4]=g*a-d,n[8]=o*c,n[1]=o*h,n[5]=o*f,n[9]=-a,n[2]=d*a-g,n[6]=v+u*a,n[10]=o*l}else if(e.order==="ZXY"){const u=l*f,d=l*h,g=c*f,v=c*h;n[0]=u-v*a,n[4]=-o*h,n[8]=g+d*a,n[1]=d+g*a,n[5]=o*f,n[9]=v-u*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const u=o*f,d=o*h,g=a*f,v=a*h;n[0]=l*f,n[4]=g*c-d,n[8]=u*c+v,n[1]=l*h,n[5]=v*c+u,n[9]=d*c-g,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const u=o*l,d=o*c,g=a*l,v=a*c;n[0]=l*f,n[4]=v-u*h,n[8]=g*h+d,n[1]=h,n[5]=o*f,n[9]=-a*f,n[2]=-c*f,n[6]=d*h+g,n[10]=u-v*h}else if(e.order==="XZY"){const u=o*l,d=o*c,g=a*l,v=a*c;n[0]=l*f,n[4]=-h,n[8]=c*f,n[1]=u*h+v,n[5]=o*f,n[9]=d*h-g,n[2]=g*h-d,n[6]=a*f,n[10]=v*h+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(U0,e,N0)}lookAt(e,n,i){const r=this.elements;return rn.subVectors(e,n),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),_i.crossVectors(i,rn),_i.lengthSq()===0&&(Math.abs(i.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),_i.crossVectors(i,rn)),_i.normalize(),Fs.crossVectors(rn,_i),r[0]=_i.x,r[4]=Fs.x,r[8]=rn.x,r[1]=_i.y,r[5]=Fs.y,r[9]=rn.y,r[2]=_i.z,r[6]=Fs.z,r[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],h=i[5],u=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],M=i[3],A=i[7],b=i[11],P=i[15],D=r[0],L=r[4],x=r[8],w=r[12],te=r[1],N=r[5],k=r[9],W=r[13],ee=r[2],F=r[6],B=r[10],U=r[14],Q=r[3],ne=r[7],_e=r[11],Me=r[15];return s[0]=o*D+a*te+l*ee+c*Q,s[4]=o*L+a*N+l*F+c*ne,s[8]=o*x+a*k+l*B+c*_e,s[12]=o*w+a*W+l*U+c*Me,s[1]=f*D+h*te+u*ee+d*Q,s[5]=f*L+h*N+u*F+d*ne,s[9]=f*x+h*k+u*B+d*_e,s[13]=f*w+h*W+u*U+d*Me,s[2]=g*D+v*te+m*ee+p*Q,s[6]=g*L+v*N+m*F+p*ne,s[10]=g*x+v*k+m*B+p*_e,s[14]=g*w+v*W+m*U+p*Me,s[3]=M*D+A*te+b*ee+P*Q,s[7]=M*L+A*N+b*F+P*ne,s[11]=M*x+A*k+b*B+P*_e,s[15]=M*w+A*W+b*U+P*Me,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],h=e[6],u=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15],M=l*d-c*u,A=a*d-c*h,b=a*u-l*h,P=o*d-c*f,D=o*u-l*f,L=o*h-a*f;return n*(v*M-m*A+p*b)-i*(g*M-m*P+p*D)+r*(g*A-v*P+p*L)-s*(g*b-v*D+m*L)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=e[9],u=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],M=n*a-i*o,A=n*l-r*o,b=n*c-s*o,P=i*l-r*a,D=i*c-s*a,L=r*c-s*l,x=f*v-h*g,w=f*m-u*g,te=f*p-d*g,N=h*m-u*v,k=h*p-d*v,W=u*p-d*m,ee=M*W-A*k+b*N+P*te-D*w+L*x;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/ee;return e[0]=(a*W-l*k+c*N)*F,e[1]=(r*k-i*W-s*N)*F,e[2]=(v*L-m*D+p*P)*F,e[3]=(u*D-h*L-d*P)*F,e[4]=(l*te-o*W-c*w)*F,e[5]=(n*W-r*te+s*w)*F,e[6]=(m*b-g*L-p*A)*F,e[7]=(f*L-u*b+d*A)*F,e[8]=(o*k-a*te+c*x)*F,e[9]=(i*te-n*k-s*x)*F,e[10]=(g*D-v*b+p*M)*F,e[11]=(h*b-f*D-d*M)*F,e[12]=(a*w-o*N-l*x)*F,e[13]=(n*N-i*w+r*x)*F,e[14]=(v*A-g*P-m*M)*F,e[15]=(f*P-h*A+u*M)*F,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,f=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,f*a+i,f*l-r*o,0,c*l-r*a,f*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,f=o+o,h=a+a,u=s*c,d=s*f,g=s*h,v=o*f,m=o*h,p=a*h,M=l*c,A=l*f,b=l*h,P=i.x,D=i.y,L=i.z;return r[0]=(1-(v+p))*P,r[1]=(d+b)*P,r[2]=(g-A)*P,r[3]=0,r[4]=(d-b)*D,r[5]=(1-(u+p))*D,r[6]=(m+M)*D,r[7]=0,r[8]=(g+A)*L,r[9]=(m-M)*L,r[10]=(1-(u+v))*L,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinant();if(s===0)return i.set(1,1,1),n.identity(),this;let o=sr.set(r[0],r[1],r[2]).length();const a=sr.set(r[4],r[5],r[6]).length(),l=sr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),_n.copy(this);const c=1/o,f=1/a,h=1/l;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=f,_n.elements[5]*=f,_n.elements[6]*=f,_n.elements[8]*=h,_n.elements[9]*=h,_n.elements[10]*=h,n.setFromRotationMatrix(_n),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=Nn,l=!1){const c=this.elements,f=2*s/(n-e),h=2*s/(i-r),u=(n+e)/(n-e),d=(i+r)/(i-r);let g,v;if(l)g=s/(o-s),v=o*s/(o-s);else if(a===Nn)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Ms)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Nn,l=!1){const c=this.elements,f=2/(n-e),h=2/(i-r),u=-(n+e)/(n-e),d=-(i+r)/(i-r);let g,v;if(l)g=1/(o-s),v=o/(o-s);else if(a===Nn)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===Ms)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const sr=new q,_n=new mt,U0=new q(0,0,0),N0=new q(1,1,1),_i=new q,Fs=new q,rn=new q,rf=new mt,sf=new zr;class Hn{constructor(e=0,n=0,i=0,r=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],f=r[9],h=r[2],u=r[6],d=r[10];switch(n){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return rf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rf,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return sf.setFromEuler(this),this.setFromQuaternion(sf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class Xd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let F0=0;const of=new q,or=new zr,Kn=new mt,Os=new q,qr=new q,O0=new q,B0=new zr,af=new q(1,0,0),lf=new q(0,1,0),cf=new q(0,0,1),uf={type:"added"},V0={type:"removed"},ar={type:"childadded",child:null},Ea={type:"childremoved",child:null};class Tt extends Vr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=As(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new q,n=new Hn,i=new zr,r=new q(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new mt},normalMatrix:{value:new Xe}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return or.setFromAxisAngle(e,n),this.quaternion.multiply(or),this}rotateOnWorldAxis(e,n){return or.setFromAxisAngle(e,n),this.quaternion.premultiply(or),this}rotateX(e){return this.rotateOnAxis(af,e)}rotateY(e){return this.rotateOnAxis(lf,e)}rotateZ(e){return this.rotateOnAxis(cf,e)}translateOnAxis(e,n){return of.copy(e).applyQuaternion(this.quaternion),this.position.add(of.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(af,e)}translateY(e){return this.translateOnAxis(lf,e)}translateZ(e){return this.translateOnAxis(cf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Os.copy(e):Os.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(qr,Os,this.up):Kn.lookAt(Os,qr,this.up),this.quaternion.setFromRotationMatrix(Kn),r&&(Kn.extractRotation(r.matrixWorld),or.setFromRotationMatrix(Kn),this.quaternion.premultiply(or.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uf),ar.child=e,this.dispatchEvent(ar),ar.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(V0),Ea.child=e,this.dispatchEvent(Ea),Ea.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uf),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,e,O0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,B0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),h=o(e.shapes),u=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Tt.DEFAULT_UP=new q(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ii extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const z0={type:"move"};class ya{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const m=n.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(z0)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new ii;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function ba(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Ze{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=Qe.workingColorSpace){return this.r=e,this.g=n,this.b=i,Qe.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=Qe.workingColorSpace){if(e=w0(e,1),n=Je(n,0,1),i=Je(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=ba(o,s,e+1/3),this.g=ba(o,s,e),this.b=ba(o,s,e-1/3)}return Qe.colorSpaceToWorking(this,r),this}setStyle(e,n=dn){function i(s){s!==void 0&&parseFloat(s)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:ze("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=dn){const i=qd[e.toLowerCase()];return i!==void 0?this.setHex(i,n):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return Qe.workingToColorSpace(Ot.copy(this),e),Math.round(Je(Ot.r*255,0,255))*65536+Math.round(Je(Ot.g*255,0,255))*256+Math.round(Je(Ot.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Qe.workingColorSpace){Qe.workingToColorSpace(Ot.copy(this),n);const i=Ot.r,r=Ot.g,s=Ot.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,n=Qe.workingColorSpace){return Qe.workingToColorSpace(Ot.copy(this),n),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=dn){Qe.workingToColorSpace(Ot.copy(this),e);const n=Ot.r,i=Ot.g,r=Ot.b;return e!==dn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+n,xi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(xi),e.getHSL(Bs);const i=_a(xi.h,Bs.h,n),r=_a(xi.s,Bs.s,n),s=_a(xi.l,Bs.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ot=new Ze;Ze.NAMES=qd;class Bc{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ze(e),this.near=n,this.far=i}clone(){return new Bc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class G0 extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}const xn=new q,$n=new q,Ta=new q,jn=new q,lr=new q,cr=new q,ff=new q,Aa=new q,wa=new q,Ra=new q,Ca=new vt,Pa=new vt,Da=new vt;class pn{constructor(e=new q,n=new q,i=new q){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),xn.subVectors(e,n),r.cross(xn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){xn.subVectors(r,n),$n.subVectors(i,n),Ta.subVectors(e,n);const o=xn.dot(xn),a=xn.dot($n),l=xn.dot(Ta),c=$n.dot($n),f=$n.dot(Ta),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const u=1/h,d=(c*l-a*f)*u,g=(o*f-a*l)*u;return s.set(1-d-g,g,d)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,jn.x),l.addScaledVector(o,jn.y),l.addScaledVector(a,jn.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return Ca.setScalar(0),Pa.setScalar(0),Da.setScalar(0),Ca.fromBufferAttribute(e,n),Pa.fromBufferAttribute(e,i),Da.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ca,s.x),o.addScaledVector(Pa,s.y),o.addScaledVector(Da,s.z),o}static isFrontFacing(e,n,i,r){return xn.subVectors(i,n),$n.subVectors(e,n),xn.cross($n).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),xn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return pn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return pn.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return pn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;lr.subVectors(r,i),cr.subVectors(s,i),Aa.subVectors(e,i);const l=lr.dot(Aa),c=cr.dot(Aa);if(l<=0&&c<=0)return n.copy(i);wa.subVectors(e,r);const f=lr.dot(wa),h=cr.dot(wa);if(f>=0&&h<=f)return n.copy(r);const u=l*h-f*c;if(u<=0&&l>=0&&f<=0)return o=l/(l-f),n.copy(i).addScaledVector(lr,o);Ra.subVectors(e,s);const d=lr.dot(Ra),g=cr.dot(Ra);if(g>=0&&d<=g)return n.copy(s);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),n.copy(i).addScaledVector(cr,a);const m=f*g-d*h;if(m<=0&&h-f>=0&&d-g>=0)return ff.subVectors(s,r),a=(h-f)/(h-f+(d-g)),n.copy(r).addScaledVector(ff,a);const p=1/(m+v+u);return o=v*p,a=u*p,n.copy(i).addScaledVector(lr,o).addScaledVector(cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ws{constructor(e=new q(1/0,1/0,1/0),n=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(vn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(vn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=vn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vn):vn.fromBufferAttribute(s,o),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vs.copy(i.boundingBox)),Vs.applyMatrix4(e.matrixWorld),this.union(Vs)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yr),zs.subVectors(this.max,Yr),ur.subVectors(e.a,Yr),fr.subVectors(e.b,Yr),hr.subVectors(e.c,Yr),vi.subVectors(fr,ur),Si.subVectors(hr,fr),Fi.subVectors(ur,hr);let n=[0,-vi.z,vi.y,0,-Si.z,Si.y,0,-Fi.z,Fi.y,vi.z,0,-vi.x,Si.z,0,-Si.x,Fi.z,0,-Fi.x,-vi.y,vi.x,0,-Si.y,Si.x,0,-Fi.y,Fi.x,0];return!La(n,ur,fr,hr,zs)||(n=[1,0,0,0,1,0,0,0,1],!La(n,ur,fr,hr,zs))?!1:(Gs.crossVectors(vi,Si),n=[Gs.x,Gs.y,Gs.z],La(n,ur,fr,hr,zs))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Zn=[new q,new q,new q,new q,new q,new q,new q,new q],vn=new q,Vs=new ws,ur=new q,fr=new q,hr=new q,vi=new q,Si=new q,Fi=new q,Yr=new q,zs=new q,Gs=new q,Oi=new q;function La(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){Oi.fromArray(t,s);const a=r.x*Math.abs(Oi.x)+r.y*Math.abs(Oi.y)+r.z*Math.abs(Oi.z),l=e.dot(Oi),c=n.dot(Oi),f=i.dot(Oi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const Mt=new q,Hs=new et;let H0=0;class yn{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H0++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=ju,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Hs.fromBufferAttribute(this,n),Hs.applyMatrix3(e),this.setXY(n,Hs.x,Hs.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Mt.fromBufferAttribute(this,n),Mt.applyMatrix3(e),this.setXYZ(n,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Mt.fromBufferAttribute(this,n),Mt.applyMatrix4(e),this.setXYZ(n,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Mt.fromBufferAttribute(this,n),Mt.applyNormalMatrix(e),this.setXYZ(n,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Mt.fromBufferAttribute(this,n),Mt.transformDirection(e),this.setXYZ(n,Mt.x,Mt.y,Mt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Xr(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=$t(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Xr(n,this.array)),n}setX(e,n){return this.normalized&&(n=$t(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Xr(n,this.array)),n}setY(e,n){return this.normalized&&(n=$t(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Xr(n,this.array)),n}setZ(e,n){return this.normalized&&(n=$t(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Xr(n,this.array)),n}setW(e,n){return this.normalized&&(n=$t(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=$t(n,this.array),i=$t(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=$t(n,this.array),i=$t(i,this.array),r=$t(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=$t(n,this.array),i=$t(i,this.array),r=$t(r,this.array),s=$t(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ju&&(e.usage=this.usage),e}}class Yd extends yn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Kd extends yn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Dt extends yn{constructor(e,n,i){super(new Float32Array(e),n,i)}}const k0=new ws,Kr=new q,Ia=new q;class Rs{constructor(e=new q,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):k0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);const n=Kr.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Kr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ia.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(Ia)),this.expandByPoint(Kr.copy(e.center).sub(Ia))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let W0=0;const un=new mt,Ua=new Tt,dr=new q,sn=new ws,$r=new ws,Ct=new q;class Kt extends Vr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=As(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(y0(e)?Kd:Yd)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Xe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,n,i){return un.makeTranslation(e,n,i),this.applyMatrix4(un),this}scale(e,n,i){return un.makeScale(e,n,i),this.applyMatrix4(un),this}lookAt(e){return Ua.lookAt(e),Ua.updateMatrix(),this.applyMatrix4(Ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Dt(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ws);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];sn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rs);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const i=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(Ct.addVectors(sn.min,$r.min),sn.expandByPoint(Ct),Ct.addVectors(sn.max,$r.max),sn.expandByPoint(Ct)):(sn.expandByPoint($r.min),sn.expandByPoint($r.max))}sn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Ct.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ct));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Ct.fromBufferAttribute(a,c),l&&(dr.fromBufferAttribute(e,c),Ct.add(dr)),r=Math.max(r,i.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let x=0;x<i.count;x++)a[x]=new q,l[x]=new q;const c=new q,f=new q,h=new q,u=new et,d=new et,g=new et,v=new q,m=new q;function p(x,w,te){c.fromBufferAttribute(i,x),f.fromBufferAttribute(i,w),h.fromBufferAttribute(i,te),u.fromBufferAttribute(s,x),d.fromBufferAttribute(s,w),g.fromBufferAttribute(s,te),f.sub(c),h.sub(c),d.sub(u),g.sub(u);const N=1/(d.x*g.y-g.x*d.y);isFinite(N)&&(v.copy(f).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(N),m.copy(h).multiplyScalar(d.x).addScaledVector(f,-g.x).multiplyScalar(N),a[x].add(v),a[w].add(v),a[te].add(v),l[x].add(m),l[w].add(m),l[te].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let x=0,w=M.length;x<w;++x){const te=M[x],N=te.start,k=te.count;for(let W=N,ee=N+k;W<ee;W+=3)p(e.getX(W+0),e.getX(W+1),e.getX(W+2))}const A=new q,b=new q,P=new q,D=new q;function L(x){P.fromBufferAttribute(r,x),D.copy(P);const w=a[x];A.copy(w),A.sub(P.multiplyScalar(P.dot(w))).normalize(),b.crossVectors(D,w);const N=b.dot(l[x])<0?-1:1;o.setXYZW(x,A.x,A.y,A.z,N)}for(let x=0,w=M.length;x<w;++x){const te=M[x],N=te.start,k=te.count;for(let W=N,ee=N+k;W<ee;W+=3)L(e.getX(W+0)),L(e.getX(W+1)),L(e.getX(W+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new yn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);const r=new q,s=new q,o=new q,a=new q,l=new q,c=new q,f=new q,h=new q;if(e)for(let u=0,d=e.count;u<d;u+=3){const g=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(n,g),s.fromBufferAttribute(n,v),o.fromBufferAttribute(n,m),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(f),l.add(f),c.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=n.count;u<d;u+=3)r.fromBufferAttribute(n,u+0),s.fromBufferAttribute(n,u+1),o.fromBufferAttribute(n,u+2),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Ct.fromBufferAttribute(e,n),Ct.normalize(),e.setXYZ(n,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(a,l){const c=a.array,f=a.itemSize,h=a.normalized,u=new c.constructor(l.length*f);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*f;for(let p=0;p<f;p++)u[g++]=c[d++]}return new yn(u,f,h)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Kt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let f=0,h=c.length;f<h;f++){const u=c[f],d=e(u,i);l.push(d)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){const d=c[h];f.push(d.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const f=r[c];this.setAttribute(c,f.clone(n))}const s=e.morphAttributes;for(const c in s){const f=[],h=s[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,f=o.length;c<f;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let X0=0;class Qi extends Vr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=As(),this.name="",this.type="Material",this.blending=Ar,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fl,this.blendDst=hl,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ir,this.stencilZFail=ir,this.stencilZPass=ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){ze(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){ze(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ar&&(i.blending=this.blending),this.side!==Di&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fl&&(i.blendSrc=this.blendSrc),this.blendDst!==hl&&(i.blendDst=this.blendDst),this.blendEquation!==Wi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ur&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$u&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ir&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ir&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ir&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Jn=new q,Na=new q,ks=new q,Mi=new q,Fa=new q,Ws=new q,Oa=new q;class Vc{constructor(e=new q,n=new q(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Jn.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,n),Jn.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Na.copy(e).add(n).multiplyScalar(.5),ks.copy(n).sub(e).normalize(),Mi.copy(this.origin).sub(Na);const s=e.distanceTo(n)*.5,o=-this.direction.dot(ks),a=Mi.dot(this.direction),l=-Mi.dot(ks),c=Mi.lengthSq(),f=Math.abs(1-o*o);let h,u,d,g;if(f>0)if(h=o*l-a,u=o*a-l,g=s*f,h>=0)if(u>=-g)if(u<=g){const v=1/f;h*=v,u*=v,d=h*(h+o*u+2*a)+u*(o*h+u+2*l)+c}else u=s,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;else u=-s,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-o*s+a)),u=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+c):(h=Math.max(0,-(o*s+a)),u=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+u*(u+2*l)+c);else u=o>0?-s:s,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Na).addScaledVector(ks,u),d}intersectSphere(e,n){Jn.subVectors(e.center,this.origin);const i=Jn.dot(this.direction),r=Jn.dot(Jn)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),f>=0?(s=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(a=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,n,i,r,s){Fa.subVectors(n,e),Ws.subVectors(i,e),Oa.crossVectors(Fa,Ws);let o=this.direction.dot(Oa),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mi.subVectors(this.origin,e);const l=a*this.direction.dot(Ws.crossVectors(Mi,Ws));if(l<0)return null;const c=a*this.direction.dot(Fa.cross(Mi));if(c<0||l+c>o)return null;const f=-a*Mi.dot(Oa);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Fo extends Qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=wd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hf=new mt,Bi=new Vc,Xs=new Rs,df=new q,qs=new q,Ys=new q,Ks=new q,Ba=new q,$s=new q,pf=new q,js=new q;class Pt extends Tt{constructor(e=new Kt,n=new Fo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){$s.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const f=a[l],h=s[l];f!==0&&(Ba.fromBufferAttribute(h,e),o?$s.addScaledVector(Ba,f):$s.addScaledVector(Ba.sub(n),f))}n.add($s)}return n}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xs.copy(i.boundingSphere),Xs.applyMatrix4(s),Bi.copy(e.ray).recast(e.near),!(Xs.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(Xs,df)===null||Bi.origin.distanceToSquared(df)>(e.far-e.near)**2))&&(hf.copy(s).invert(),Bi.copy(e.ray).applyMatrix4(hf),!(i.boundingBox!==null&&Bi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Bi)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,u=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),A=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let b=M,P=A;b<P;b+=3){const D=a.getX(b),L=a.getX(b+1),x=a.getX(b+2);r=Zs(this,p,e,i,c,f,h,D,L,x),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const M=a.getX(m),A=a.getX(m+1),b=a.getX(m+2);r=Zs(this,o,e,i,c,f,h,M,A,b),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),A=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=M,P=A;b<P;b+=3){const D=b,L=b+1,x=b+2;r=Zs(this,p,e,i,c,f,h,D,L,x),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const M=m,A=m+1,b=m+2;r=Zs(this,o,e,i,c,f,h,M,A,b),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}}}function q0(t,e,n,i,r,s,o,a){let l;if(e.side===tn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Di,a),l===null)return null;js.copy(a),js.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(js);return c<n.near||c>n.far?null:{distance:c,point:js.clone(),object:t}}function Zs(t,e,n,i,r,s,o,a,l,c){t.getVertexPosition(a,qs),t.getVertexPosition(l,Ys),t.getVertexPosition(c,Ks);const f=q0(t,e,n,i,qs,Ys,Ks,pf);if(f){const h=new q;pn.getBarycoord(pf,qs,Ys,Ks,h),r&&(f.uv=pn.getInterpolatedAttribute(r,a,l,c,h,new et)),s&&(f.uv1=pn.getInterpolatedAttribute(s,a,l,c,h,new et)),o&&(f.normal=pn.getInterpolatedAttribute(o,a,l,c,h,new q),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new q,materialIndex:0};pn.getNormal(qs,Ys,Ks,u.normal),f.face=u,f.barycoord=h}return f}class Y0 extends Yt{constructor(e=null,n=1,i=1,r,s,o,a,l,c=It,f=It,h,u){super(null,o,a,l,c,f,r,s,h,u),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Va=new q,K0=new q,$0=new Xe;class ki{constructor(e=new q(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Va.subVectors(i,n).cross(K0.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(Va),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||$0.getNormalMatrix(e),r=this.coplanarPoint(Va).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vi=new Rs,j0=new et(.5,.5),Js=new q;class zc{constructor(e=new ki,n=new ki,i=new ki,r=new ki,s=new ki,o=new ki){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Nn,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],f=s[4],h=s[5],u=s[6],d=s[7],g=s[8],v=s[9],m=s[10],p=s[11],M=s[12],A=s[13],b=s[14],P=s[15];if(r[0].setComponents(c-o,d-f,p-g,P-M).normalize(),r[1].setComponents(c+o,d+f,p+g,P+M).normalize(),r[2].setComponents(c+a,d+h,p+v,P+A).normalize(),r[3].setComponents(c-a,d-h,p-v,P-A).normalize(),i)r[4].setComponents(l,u,m,b).normalize(),r[5].setComponents(c-l,d-u,p-m,P-b).normalize();else if(r[4].setComponents(c-l,d-u,p-m,P-b).normalize(),n===Nn)r[5].setComponents(c+l,d+u,p+m,P+b).normalize();else if(n===Ms)r[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Vi.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(e){Vi.center.set(0,0,0);const n=j0.distanceTo(e.center);return Vi.radius=.7071067811865476+n,Vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Js.x=r.normal.x>0?e.max.x:e.min.x,Js.y=r.normal.y>0?e.max.y:e.min.y,Js.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Js)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class $d extends Qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Oo=new q,Bo=new q,mf=new mt,jr=new Vc,Qs=new Rs,za=new q,gf=new q;class Z0 extends Tt{constructor(e=new Kt,n=new $d){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)Oo.fromBufferAttribute(n,r-1),Bo.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=Oo.distanceTo(Bo);e.setAttribute("lineDistance",new Dt(i,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qs.copy(i.boundingSphere),Qs.applyMatrix4(r),Qs.radius+=s,e.ray.intersectsSphere(Qs)===!1)return;mf.copy(r).invert(),jr.copy(e.ray).applyMatrix4(mf);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,f=i.index,u=i.attributes.position;if(f!==null){const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=c){const p=f.getX(v),M=f.getX(v+1),A=eo(this,e,jr,l,p,M,v);A&&n.push(A)}if(this.isLineLoop){const v=f.getX(g-1),m=f.getX(d),p=eo(this,e,jr,l,v,m,g-1);p&&n.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=c){const p=eo(this,e,jr,l,v,v+1,v);p&&n.push(p)}if(this.isLineLoop){const v=eo(this,e,jr,l,g-1,d,g-1);v&&n.push(v)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function eo(t,e,n,i,r,s,o){const a=t.geometry.attributes.position;if(Oo.fromBufferAttribute(a,r),Bo.fromBufferAttribute(a,s),n.distanceSqToSegment(Oo,Bo,za,gf)>i)return;za.applyMatrix4(t.matrixWorld);const c=e.ray.origin.distanceTo(za);if(!(c<e.near||c>e.far))return{distance:c,point:gf.clone().applyMatrix4(t.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:t}}const _f=new q,xf=new q;class J0 extends Z0{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,s=n.count;r<s;r+=2)_f.fromBufferAttribute(n,r),xf.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+_f.distanceTo(xf);e.setAttribute("lineDistance",new Dt(i,1))}else ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class jd extends Qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const vf=new mt,tc=new Vc,to=new Rs,no=new q;class Q0 extends Tt{constructor(e=new Kt,n=new jd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),to.copy(i.boundingSphere),to.applyMatrix4(r),to.radius+=s,e.ray.intersectsSphere(to)===!1)return;vf.copy(r).invert(),tc.copy(e.ray).applyMatrix4(vf);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=u,v=d;g<v;g++){const m=c.getX(g);no.fromBufferAttribute(h,m),Sf(no,m,l,r,e,n,this)}}else{const u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=u,v=d;g<v;g++)no.fromBufferAttribute(h,g),Sf(no,g,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Sf(t,e,n,i,r,s,o){const a=tc.distanceSqToPoint(t);if(a<n){const l=new q;tc.closestPointToPoint(t,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Zd extends Yt{constructor(e=[],n=Zi,i,r,s,o,a,l,c,f){super(e,n,i,r,s,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Es extends Yt{constructor(e,n,i=Gn,r,s,o,a=It,l=It,c,f=hi,h=1){if(f!==hi&&f!==Ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:n,depth:h};super(u,r,s,o,a,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Oc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class ex extends Es{constructor(e,n=Gn,i=Zi,r,s,o=It,a=It,l,c=hi){const f={width:e,height:e,depth:1},h=[f,f,f,f,f,f];super(e,e,n,i,r,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Jd extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Sn extends Kt{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],f=[],h=[];let u=0,d=0;g("z","y","x",-1,-1,i,n,e,o,s,0),g("z","y","x",1,-1,i,n,-e,o,s,1),g("x","z","y",1,1,e,i,n,r,o,2),g("x","z","y",1,-1,e,i,-n,r,o,3),g("x","y","z",1,-1,e,n,i,r,s,4),g("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(f,3)),this.setAttribute("uv",new Dt(h,2));function g(v,m,p,M,A,b,P,D,L,x,w){const te=b/L,N=P/x,k=b/2,W=P/2,ee=D/2,F=L+1,B=x+1;let U=0,Q=0;const ne=new q;for(let _e=0;_e<B;_e++){const Me=_e*N-W;for(let me=0;me<F;me++){const Ve=me*te-k;ne[v]=Ve*M,ne[m]=Me*A,ne[p]=ee,c.push(ne.x,ne.y,ne.z),ne[v]=0,ne[m]=0,ne[p]=D>0?1:-1,f.push(ne.x,ne.y,ne.z),h.push(me/L),h.push(1-_e/x),U+=1}}for(let _e=0;_e<x;_e++)for(let Me=0;Me<L;Me++){const me=u+Me+F*_e,Ve=u+Me+F*(_e+1),$e=u+(Me+1)+F*(_e+1),Ye=u+(Me+1)+F*_e;l.push(me,Ve,Ye),l.push(Ve,$e,Ye),Q+=6}a.addGroup(d,Q,w),d+=Q,u+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Gc extends Kt{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],c=new q,f=new et;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=n;h++,u+=3){const d=i+h/n*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[u]/e+1)/2,f.y=(o[u+1]/e+1)/2,l.push(f.x,f.y)}for(let h=1;h<=n;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Dt(o,3)),this.setAttribute("normal",new Dt(a,3)),this.setAttribute("uv",new Dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Hc extends Kt{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const f=[],h=[],u=[],d=[];let g=0;const v=[],m=i/2;let p=0;M(),o===!1&&(e>0&&A(!0),n>0&&A(!1)),this.setIndex(f),this.setAttribute("position",new Dt(h,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(d,2));function M(){const b=new q,P=new q;let D=0;const L=(n-e)/i;for(let x=0;x<=s;x++){const w=[],te=x/s,N=te*(n-e)+e;for(let k=0;k<=r;k++){const W=k/r,ee=W*l+a,F=Math.sin(ee),B=Math.cos(ee);P.x=N*F,P.y=-te*i+m,P.z=N*B,h.push(P.x,P.y,P.z),b.set(F,L,B).normalize(),u.push(b.x,b.y,b.z),d.push(W,1-te),w.push(g++)}v.push(w)}for(let x=0;x<r;x++)for(let w=0;w<s;w++){const te=v[w][x],N=v[w+1][x],k=v[w+1][x+1],W=v[w][x+1];(e>0||w!==0)&&(f.push(te,N,W),D+=3),(n>0||w!==s-1)&&(f.push(N,k,W),D+=3)}c.addGroup(p,D,0),p+=D}function A(b){const P=g,D=new et,L=new q;let x=0;const w=b===!0?e:n,te=b===!0?1:-1;for(let k=1;k<=r;k++)h.push(0,m*te,0),u.push(0,te,0),d.push(.5,.5),g++;const N=g;for(let k=0;k<=r;k++){const ee=k/r*l+a,F=Math.cos(ee),B=Math.sin(ee);L.x=w*B,L.y=m*te,L.z=w*F,h.push(L.x,L.y,L.z),u.push(0,te,0),D.x=F*.5+.5,D.y=B*.5*te+.5,d.push(D.x,D.y),g++}for(let k=0;k<r;k++){const W=P+k,ee=N+k;b===!0?f.push(ee,ee+1,W):f.push(ee+1,ee,W),x+=3}c.addGroup(p,x,b===!0?1:2),p+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const io=new q,ro=new q,Ga=new q,so=new pn;class tx extends Kt{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){const r=Math.pow(10,4),s=Math.cos(Eo*n),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],f=["a","b","c"],h=new Array(3),u={},d=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:v,b:m,c:p}=so;if(v.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),so.getNormal(Ga),h[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,h[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,h[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let M=0;M<3;M++){const A=(M+1)%3,b=h[M],P=h[A],D=so[f[M]],L=so[f[A]],x=`${b}_${P}`,w=`${P}_${b}`;w in u&&u[w]?(Ga.dot(u[w].normal)<=s&&(d.push(D.x,D.y,D.z),d.push(L.x,L.y,L.z)),u[w]=null):x in u||(u[x]={index0:c[M],index1:c[A],normal:Ga.clone()})}}for(const g in u)if(u[g]){const{index0:v,index1:m}=u[g];io.fromBufferAttribute(a,v),ro.fromBufferAttribute(a,m),d.push(io.x,io.y,io.z),d.push(ro.x,ro.y,ro.z)}this.setAttribute("position",new Dt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Cs extends Kt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,f=l+1,h=e/a,u=n/l,d=[],g=[],v=[],m=[];for(let p=0;p<f;p++){const M=p*u-o;for(let A=0;A<c;A++){const b=A*h-s;g.push(b,-M,0),v.push(0,0,1),m.push(A/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const A=M+c*p,b=M+c*(p+1),P=M+1+c*(p+1),D=M+1+c*p;d.push(A,b,D),d.push(b,P,D)}this.setIndex(d),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(v,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cs(e.width,e.height,e.widthSegments,e.heightSegments)}}function Br(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function kt(t){const e={};for(let n=0;n<t.length;n++){const i=Br(t[n]);for(const r in i)e[r]=i[r]}return e}function nx(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Qd(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const ix={clone:Br,merge:kt};var rx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends Qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rx,this.fragmentShader=sx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Br(e.uniforms),this.uniformsGroups=nx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class ox extends kn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class pr extends Qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hd,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ax extends Qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=m0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class lx extends Qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class kc extends Tt{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=n}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class cx extends kc{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const Ha=new mt,Mf=new q,Ef=new q;class ep{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zc,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,i=this.matrix;Mf.setFromMatrixPosition(e.matrixWorld),n.position.copy(Mf),Ef.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Ef),n.updateMatrixWorld(),Ha.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ha,n.coordinateSystem,n.reversedDepth),n.coordinateSystem===Ms||n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ha)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const oo=new q,ao=new zr,Rn=new q;class tp extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(oo,ao,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,ao,Rn.set(1,1,1)).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorld.decompose(oo,ao,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,ao,Rn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ei=new q,yf=new et,bf=new et;class an extends tp{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=ec*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Eo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ec*2*Math.atan(Math.tan(Eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z)}getViewSize(e,n){return this.getViewBounds(e,yf,bf),n.subVectors(bf,yf)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Eo*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class ux extends ep{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}}class Tf extends kc{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new ux}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class Wc extends tp{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class fx extends ep{constructor(){super(new Wc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hx extends kc{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new fx}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const mr=-90,gr=1;class dx extends Tt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new an(mr,gr,e,n);r.layers=this.layers,this.add(r);const s=new an(mr,gr,e,n);s.layers=this.layers,this.add(s);const o=new an(mr,gr,e,n);o.layers=this.layers,this.add(o);const a=new an(mr,gr,e,n);a.layers=this.layers,this.add(a);const l=new an(mr,gr,e,n);l.layers=this.layers,this.add(l);const c=new an(mr,gr,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const c of n)this.remove(c);if(e===Nn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ms)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,f]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,f),e.setRenderTarget(h,u,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class px extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Af(t,e,n,i){const r=mx(i);switch(n){case Vd:return t*e;case Gd:return t*e/r.components*r.byteLength;case Lc:return t*e/r.components*r.byteLength;case Fr:return t*e*2/r.components*r.byteLength;case Ic:return t*e*2/r.components*r.byteLength;case zd:return t*e*3/r.components*r.byteLength;case Mn:return t*e*4/r.components*r.byteLength;case Uc:return t*e*4/r.components*r.byteLength;case xo:case vo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case So:case Mo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case yl:case Tl:return Math.max(t,16)*Math.max(e,8)/4;case El:case bl:return Math.max(t,8)*Math.max(e,8)/2;case Al:case wl:case Cl:case Pl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Rl:case Dl:case Ll:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case zl:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case kl:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case ql:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Yl:case Kl:case $l:return Math.ceil(t/4)*Math.ceil(e/4)*16;case jl:case Zl:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Jl:case Ql:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function mx(t){switch(t){case ln:case Nd:return{byteLength:1,components:1};case vs:case Fd:case fi:return{byteLength:2,components:1};case Pc:case Dc:return{byteLength:2,components:4};case Gn:case Cc:case Un:return{byteLength:4,components:1};case Od:case Bd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wc}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wc);function np(){let t=null,e=!1,n=null,i=null;function r(s,o){n(s,o),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function gx(t){const e=new WeakMap;function n(a,l){const c=a.array,f=a.usage,h=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=t.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=t.HALF_FLOAT:d=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=t.SHORT;else if(c instanceof Uint32Array)d=t.UNSIGNED_INT;else if(c instanceof Int32Array)d=t.INT;else if(c instanceof Int8Array)d=t.BYTE;else if(c instanceof Uint8Array)d=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const f=l.array,h=l.updateRanges;if(t.bindBuffer(c,a),h.length===0)t.bufferSubData(c,0,f);else{h.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<h.length;d++){const g=h[u],v=h[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,h[u]=v)}h.length=u+1;for(let d=0,g=h.length;d<g;d++){const v=h[d];t.bufferSubData(c,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var _x=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xx=`#ifdef USE_ALPHAHASH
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
#endif`,vx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ex=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yx=`#ifdef USE_AOMAP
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
#endif`,bx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tx=`#ifdef USE_BATCHING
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
#endif`,Ax=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Px=`#ifdef USE_IRIDESCENCE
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
#endif`,Dx=`#ifdef USE_BUMPMAP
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
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zx=`#define PI 3.141592653589793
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
} // validated`,Gx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hx=`vec3 transformedNormal = objectNormal;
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
#endif`,kx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$x=`#ifdef USE_ENVMAP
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
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Zx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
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
#endif`,ev=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rv=`#ifdef USE_GRADIENTMAP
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
}`,sv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ov=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lv=`uniform bool receiveShadow;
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
#endif`,cv=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,uv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,mv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
	vec3 f0 = material.specularColorBlended;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,gv=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
#endif`,_v=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,xv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ev=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Av=`#if defined( USE_POINTS_UV )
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
#endif`,wv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lv=`#ifdef USE_MORPHTARGETS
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
#endif`,Iv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vv=`#ifdef USE_NORMALMAP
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
#endif`,zv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$v=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,Qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tS=`float getShadowMask() {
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
}`,nS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iS=`#ifdef USE_SKINNING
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
#endif`,rS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sS=`#ifdef USE_SKINNING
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
#endif`,oS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,aS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uS=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,fS=`#ifdef USE_TRANSMISSION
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
#endif`,hS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_S=`uniform sampler2D t2D;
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
}`,xS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,SS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,MS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ES=`#include <common>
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
}`,yS=`#if DEPTH_PACKING == 3200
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
}`,bS=`#define DISTANCE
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
}`,TS=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,AS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RS=`uniform float scale;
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
}`,CS=`uniform vec3 diffuse;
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
}`,PS=`#include <common>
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
}`,DS=`uniform vec3 diffuse;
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
}`,LS=`#define LAMBERT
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
}`,IS=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,US=`#define MATCAP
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
}`,NS=`#define MATCAP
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
}`,FS=`#define NORMAL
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
}`,OS=`#define NORMAL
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
}`,BS=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,zS=`#define STANDARD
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
}`,GS=`#define STANDARD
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
}`,HS=`#define TOON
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
}`,kS=`#define TOON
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
}`,WS=`uniform float size;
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
}`,XS=`uniform vec3 diffuse;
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
}`,qS=`#include <common>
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
}`,YS=`uniform vec3 color;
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
}`,KS=`uniform float rotation;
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
}`,$S=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:_x,alphahash_pars_fragment:xx,alphamap_fragment:vx,alphamap_pars_fragment:Sx,alphatest_fragment:Mx,alphatest_pars_fragment:Ex,aomap_fragment:yx,aomap_pars_fragment:bx,batching_pars_vertex:Tx,batching_vertex:Ax,begin_vertex:wx,beginnormal_vertex:Rx,bsdfs:Cx,iridescence_fragment:Px,bumpmap_pars_fragment:Dx,clipping_planes_fragment:Lx,clipping_planes_pars_fragment:Ix,clipping_planes_pars_vertex:Ux,clipping_planes_vertex:Nx,color_fragment:Fx,color_pars_fragment:Ox,color_pars_vertex:Bx,color_vertex:Vx,common:zx,cube_uv_reflection_fragment:Gx,defaultnormal_vertex:Hx,displacementmap_pars_vertex:kx,displacementmap_vertex:Wx,emissivemap_fragment:Xx,emissivemap_pars_fragment:qx,colorspace_fragment:Yx,colorspace_pars_fragment:Kx,envmap_fragment:$x,envmap_common_pars_fragment:jx,envmap_pars_fragment:Zx,envmap_pars_vertex:Jx,envmap_physical_pars_fragment:cv,envmap_vertex:Qx,fog_vertex:ev,fog_pars_vertex:tv,fog_fragment:nv,fog_pars_fragment:iv,gradientmap_pars_fragment:rv,lightmap_pars_fragment:sv,lights_lambert_fragment:ov,lights_lambert_pars_fragment:av,lights_pars_begin:lv,lights_toon_fragment:uv,lights_toon_pars_fragment:fv,lights_phong_fragment:hv,lights_phong_pars_fragment:dv,lights_physical_fragment:pv,lights_physical_pars_fragment:mv,lights_fragment_begin:gv,lights_fragment_maps:_v,lights_fragment_end:xv,logdepthbuf_fragment:vv,logdepthbuf_pars_fragment:Sv,logdepthbuf_pars_vertex:Mv,logdepthbuf_vertex:Ev,map_fragment:yv,map_pars_fragment:bv,map_particle_fragment:Tv,map_particle_pars_fragment:Av,metalnessmap_fragment:wv,metalnessmap_pars_fragment:Rv,morphinstance_vertex:Cv,morphcolor_vertex:Pv,morphnormal_vertex:Dv,morphtarget_pars_vertex:Lv,morphtarget_vertex:Iv,normal_fragment_begin:Uv,normal_fragment_maps:Nv,normal_pars_fragment:Fv,normal_pars_vertex:Ov,normal_vertex:Bv,normalmap_pars_fragment:Vv,clearcoat_normal_fragment_begin:zv,clearcoat_normal_fragment_maps:Gv,clearcoat_pars_fragment:Hv,iridescence_pars_fragment:kv,opaque_fragment:Wv,packing:Xv,premultiplied_alpha_fragment:qv,project_vertex:Yv,dithering_fragment:Kv,dithering_pars_fragment:$v,roughnessmap_fragment:jv,roughnessmap_pars_fragment:Zv,shadowmap_pars_fragment:Jv,shadowmap_pars_vertex:Qv,shadowmap_vertex:eS,shadowmask_pars_fragment:tS,skinbase_vertex:nS,skinning_pars_vertex:iS,skinning_vertex:rS,skinnormal_vertex:sS,specularmap_fragment:oS,specularmap_pars_fragment:aS,tonemapping_fragment:lS,tonemapping_pars_fragment:cS,transmission_fragment:uS,transmission_pars_fragment:fS,uv_pars_fragment:hS,uv_pars_vertex:dS,uv_vertex:pS,worldpos_vertex:mS,background_vert:gS,background_frag:_S,backgroundCube_vert:xS,backgroundCube_frag:vS,cube_vert:SS,cube_frag:MS,depth_vert:ES,depth_frag:yS,distance_vert:bS,distance_frag:TS,equirect_vert:AS,equirect_frag:wS,linedashed_vert:RS,linedashed_frag:CS,meshbasic_vert:PS,meshbasic_frag:DS,meshlambert_vert:LS,meshlambert_frag:IS,meshmatcap_vert:US,meshmatcap_frag:NS,meshnormal_vert:FS,meshnormal_frag:OS,meshphong_vert:BS,meshphong_frag:VS,meshphysical_vert:zS,meshphysical_frag:GS,meshtoon_vert:HS,meshtoon_frag:kS,points_vert:WS,points_frag:XS,shadow_vert:qS,shadow_frag:YS,sprite_vert:KS,sprite_frag:$S},Te={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Ln={basic:{uniforms:kt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:kt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:kt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:kt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:kt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:kt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:kt([Te.points,Te.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:kt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:kt([Te.common,Te.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:kt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:kt([Te.sprite,Te.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:kt([Te.common,Te.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:kt([Te.lights,Te.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Ln.physical={uniforms:kt([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const lo={r:0,b:0,g:0},zi=new Hn,jS=new mt;function ZS(t,e,n,i,r,s){const o=new Ze(0);let a=r===!0?0:1,l,c,f=null,h=0,u=null;function d(M){let A=M.isScene===!0?M.background:null;if(A&&A.isTexture){const b=M.backgroundBlurriness>0;A=e.get(A,b)}return A}function g(M){let A=!1;const b=d(M);b===null?m(o,a):b&&b.isColor&&(m(b,1),A=!0);const P=t.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,s):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||A)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function v(M,A){const b=d(A);b&&(b.isCubeTexture||b.mapping===$o)?(c===void 0&&(c=new Pt(new Sn(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Br(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,D,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),zi.copy(A.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),c.material.uniforms.envMap.value=b,c.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(jS.makeRotationFromEuler(zi)),c.material.toneMapped=Qe.getTransfer(b.colorSpace)!==at,(f!==b||h!==b.version||u!==t.toneMapping)&&(c.material.needsUpdate=!0,f=b,h=b.version,u=t.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Pt(new Cs(2,2),new kn({name:"BackgroundMaterial",uniforms:Br(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(b.colorSpace)!==at,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||h!==b.version||u!==t.toneMapping)&&(l.material.needsUpdate=!0,f=b,h=b.version,u=t.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,A){M.getRGB(lo,Qd(t)),n.buffers.color.setClear(lo.r,lo.g,lo.b,A,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,A=1){o.set(M),a=A,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,m(o,a)},render:g,addToRenderList:v,dispose:p}}function JS(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=u(null);let s=r,o=!1;function a(N,k,W,ee,F){let B=!1;const U=h(N,ee,W,k);s!==U&&(s=U,c(s.object)),B=d(N,ee,W,F),B&&g(N,ee,W,F),F!==null&&e.update(F,t.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,b(N,k,W,ee),F!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return t.createVertexArray()}function c(N){return t.bindVertexArray(N)}function f(N){return t.deleteVertexArray(N)}function h(N,k,W,ee){const F=ee.wireframe===!0;let B=i[k.id];B===void 0&&(B={},i[k.id]=B);const U=N.isInstancedMesh===!0?N.id:0;let Q=B[U];Q===void 0&&(Q={},B[U]=Q);let ne=Q[W.id];ne===void 0&&(ne={},Q[W.id]=ne);let _e=ne[F];return _e===void 0&&(_e=u(l()),ne[F]=_e),_e}function u(N){const k=[],W=[],ee=[];for(let F=0;F<n;F++)k[F]=0,W[F]=0,ee[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:W,attributeDivisors:ee,object:N,attributes:{},index:null}}function d(N,k,W,ee){const F=s.attributes,B=k.attributes;let U=0;const Q=W.getAttributes();for(const ne in Q)if(Q[ne].location>=0){const Me=F[ne];let me=B[ne];if(me===void 0&&(ne==="instanceMatrix"&&N.instanceMatrix&&(me=N.instanceMatrix),ne==="instanceColor"&&N.instanceColor&&(me=N.instanceColor)),Me===void 0||Me.attribute!==me||me&&Me.data!==me.data)return!0;U++}return s.attributesNum!==U||s.index!==ee}function g(N,k,W,ee){const F={},B=k.attributes;let U=0;const Q=W.getAttributes();for(const ne in Q)if(Q[ne].location>=0){let Me=B[ne];Me===void 0&&(ne==="instanceMatrix"&&N.instanceMatrix&&(Me=N.instanceMatrix),ne==="instanceColor"&&N.instanceColor&&(Me=N.instanceColor));const me={};me.attribute=Me,Me&&Me.data&&(me.data=Me.data),F[ne]=me,U++}s.attributes=F,s.attributesNum=U,s.index=ee}function v(){const N=s.newAttributes;for(let k=0,W=N.length;k<W;k++)N[k]=0}function m(N){p(N,0)}function p(N,k){const W=s.newAttributes,ee=s.enabledAttributes,F=s.attributeDivisors;W[N]=1,ee[N]===0&&(t.enableVertexAttribArray(N),ee[N]=1),F[N]!==k&&(t.vertexAttribDivisor(N,k),F[N]=k)}function M(){const N=s.newAttributes,k=s.enabledAttributes;for(let W=0,ee=k.length;W<ee;W++)k[W]!==N[W]&&(t.disableVertexAttribArray(W),k[W]=0)}function A(N,k,W,ee,F,B,U){U===!0?t.vertexAttribIPointer(N,k,W,F,B):t.vertexAttribPointer(N,k,W,ee,F,B)}function b(N,k,W,ee){v();const F=ee.attributes,B=W.getAttributes(),U=k.defaultAttributeValues;for(const Q in B){const ne=B[Q];if(ne.location>=0){let _e=F[Q];if(_e===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(_e=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(_e=N.instanceColor)),_e!==void 0){const Me=_e.normalized,me=_e.itemSize,Ve=e.get(_e);if(Ve===void 0)continue;const $e=Ve.buffer,Ye=Ve.type,re=Ve.bytesPerElement,O=Ye===t.INT||Ye===t.UNSIGNED_INT||_e.gpuType===Cc;if(_e.isInterleavedBufferAttribute){const Y=_e.data,le=Y.stride,fe=_e.offset;if(Y.isInstancedInterleavedBuffer){for(let V=0;V<ne.locationSize;V++)p(ne.location+V,Y.meshPerAttribute);N.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let V=0;V<ne.locationSize;V++)m(ne.location+V);t.bindBuffer(t.ARRAY_BUFFER,$e);for(let V=0;V<ne.locationSize;V++)A(ne.location+V,me/ne.locationSize,Ye,Me,le*re,(fe+me/ne.locationSize*V)*re,O)}else{if(_e.isInstancedBufferAttribute){for(let Y=0;Y<ne.locationSize;Y++)p(ne.location+Y,_e.meshPerAttribute);N.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Y=0;Y<ne.locationSize;Y++)m(ne.location+Y);t.bindBuffer(t.ARRAY_BUFFER,$e);for(let Y=0;Y<ne.locationSize;Y++)A(ne.location+Y,me/ne.locationSize,Ye,Me,me*re,me/ne.locationSize*Y*re,O)}}else if(U!==void 0){const Me=U[Q];if(Me!==void 0)switch(Me.length){case 2:t.vertexAttrib2fv(ne.location,Me);break;case 3:t.vertexAttrib3fv(ne.location,Me);break;case 4:t.vertexAttrib4fv(ne.location,Me);break;default:t.vertexAttrib1fv(ne.location,Me)}}}}M()}function P(){w();for(const N in i){const k=i[N];for(const W in k){const ee=k[W];for(const F in ee){const B=ee[F];for(const U in B)f(B[U].object),delete B[U];delete ee[F]}}delete i[N]}}function D(N){if(i[N.id]===void 0)return;const k=i[N.id];for(const W in k){const ee=k[W];for(const F in ee){const B=ee[F];for(const U in B)f(B[U].object),delete B[U];delete ee[F]}}delete i[N.id]}function L(N){for(const k in i){const W=i[k];for(const ee in W){const F=W[ee];if(F[N.id]===void 0)continue;const B=F[N.id];for(const U in B)f(B[U].object),delete B[U];delete F[N.id]}}}function x(N){for(const k in i){const W=i[k],ee=N.isInstancedMesh===!0?N.id:0,F=W[ee];if(F!==void 0){for(const B in F){const U=F[B];for(const Q in U)f(U[Q].object),delete U[Q];delete F[B]}delete W[ee],Object.keys(W).length===0&&delete i[k]}}}function w(){te(),o=!0,s!==r&&(s=r,c(s.object))}function te(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:w,resetDefaultState:te,dispose:P,releaseStatesOfGeometry:D,releaseStatesOfObject:x,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function QS(t,e,n){let i;function r(c){i=c}function s(c,f){t.drawArrays(i,c,f),n.update(f,i,1)}function o(c,f,h){h!==0&&(t.drawArraysInstanced(i,c,f,h),n.update(f,i,h))}function a(c,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,h);let d=0;for(let g=0;g<h;g++)d+=f[g];n.update(d,i,1)}function l(c,f,h,u){if(h===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],f[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,f,0,u,0,h);let g=0;for(let v=0;v<h;v++)g+=f[v]*u[v];n.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function eM(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(L){return!(L!==Mn&&i.convert(L)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){const x=L===fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==ln&&i.convert(L)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Un&&!x)}function l(L){if(L==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const f=l(c);f!==c&&(ze("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const h=n.logarithmicDepthBuffer===!0,u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),M=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),A=t.getParameter(t.MAX_VARYING_VECTORS),b=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),P=t.getParameter(t.MAX_SAMPLES),D=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:b,maxSamples:P,samples:D}}function tM(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new ki,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const d=h.length!==0||u||i!==0||r;return r=u,i=h.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){n=f(h,u,0)},this.setState=function(h,u,d){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=t.get(h);if(!r||g===null||g.length===0||s&&!m)s?f(null):c();else{const M=s?0:i,A=M*4;let b=p.clippingState||null;l.value=b,b=f(g,u,A,d);for(let P=0;P!==A;++P)b[P]=n[P];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,u,d,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=d+v*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,b=d;A!==v;++A,b+=4)o.copy(h[A]).applyMatrix4(M,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}const Ri=4,wf=[.125,.215,.35,.446,.526,.582],Xi=20,nM=256,Zr=new Wc,Rf=new Ze;let ka=null,Wa=0,Xa=0,qa=!1;const iM=new q;class Cf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=iM}=s;ka=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),Xa=this._renderer.getActiveMipmapLevel(),qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ka,Wa,Xa),this._renderer.xr.enabled=qa,e.scissorTest=!1,_r(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Zi||e.mapping===Nr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ka=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),Xa=this._renderer.getActiveMipmapLevel(),qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:zt,minFilter:zt,generateMipmaps:!1,type:fi,format:Mn,colorSpace:Or,depthBuffer:!1},r=Pf(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pf(e,n,i);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=rM(s)),this._blurMaterial=oM(s,e,n),this._ggxMaterial=sM(s,e,n)}return r}_compileMaterial(e){const n=new Pt(new Kt,e);this._renderer.compile(n,Zr)}_sceneToCubeUV(e,n,i,r,s){const l=new an(90,1,n,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Rf),h.toneMapping=On,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Pt(new Sn,new Fo({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1})));const v=this._backgroundBox,m=v.material;let p=!1;const M=e.background;M?M.isColor&&(m.color.copy(M),e.background=null,p=!0):(m.color.copy(Rf),p=!0);for(let A=0;A<6;A++){const b=A%3;b===0?(l.up.set(0,c[A],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+f[A],s.y,s.z)):b===1?(l.up.set(0,0,c[A]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+f[A],s.z)):(l.up.set(0,c[A],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+f[A]));const P=this._cubeSize;_r(r,b*P,A>2?P:0,P,P),h.setRenderTarget(r),p&&h.render(v,l),h.render(e,l)}h.toneMapping=d,h.autoClear=u,e.background=M}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===Zi||e.mapping===Nr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Df());const s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;const a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;_r(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,Zr)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);n.autoClear=i}_applyGGXFilter(e,n,i){const r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;const l=o.uniforms,c=i/(this._lodMeshes.length-1),f=n/(this._lodMeshes.length-1),h=Math.sqrt(c*c-f*f),u=0+c*1.25,d=h*u,{_lodMax:g}=this,v=this._sizeLods[i],m=3*v*(i>g-Ri?i-g+Ri:0),p=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=g-n,_r(s,m,p,3*v,2*v),r.setRenderTarget(s),r.render(a,Zr),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=g-i,_r(e,m,p,3*v,2*v),r.setRenderTarget(e),r.render(a,Zr)}_blur(e,n,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&nt("blur direction must be either latitudinal or longitudinal!");const f=3,h=this._lodMeshes[r];h.material=c;const u=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Xi-1),v=s/g,m=isFinite(s)?1+Math.floor(f*v):Xi;m>Xi&&ze(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xi}`);const p=[];let M=0;for(let L=0;L<Xi;++L){const x=L/v,w=Math.exp(-x*x/2);p.push(w),L===0?M+=w:L<m&&(M+=2*w)}for(let L=0;L<p.length;L++)p[L]=p[L]/M;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:A}=this;u.dTheta.value=g,u.mipInt.value=A-i;const b=this._sizeLods[r],P=3*b*(r>A-Ri?r-A+Ri:0),D=4*(this._cubeSize-b);_r(n,P,D,3*b,2*b),l.setRenderTarget(n),l.render(h,Zr)}}function rM(t){const e=[],n=[],i=[];let r=t;const s=t-Ri+1+wf.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let l=1/a;o>t-Ri?l=wf[o-t+Ri-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),f=-c,h=1+c,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*d),A=new Float32Array(m*g*d),b=new Float32Array(p*g*d);for(let D=0;D<d;D++){const L=D%3*2/3-1,x=D>2?0:-1,w=[L,x,0,L+2/3,x,0,L+2/3,x+1,0,L,x,0,L+2/3,x+1,0,L,x+1,0];M.set(w,v*g*D),A.set(u,m*g*D);const te=[D,D,D,D,D,D];b.set(te,p*g*D)}const P=new Kt;P.setAttribute("position",new yn(M,v)),P.setAttribute("uv",new yn(A,m)),P.setAttribute("faceIndex",new yn(b,p)),i.push(new Pt(P,null)),r>Ri&&r--}return{lodMeshes:i,sizeLods:e,sigmas:n}}function Pf(t,e,n){const i=new Bn(t,e,n);return i.texture.mapping=$o,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _r(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function sM(t,e,n){return new kn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:nM,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:jo(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function oM(t,e,n){const i=new Float32Array(Xi),r=new q(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:jo(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Df(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jo(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Lf(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function jo(){return`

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
	`}class ip extends Bn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Zd(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Sn(5,5,5),s=new kn({name:"CubemapFromEquirect",uniforms:Br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:oi});s.uniforms.tEquirect.value=n;const o=new Pt(r,s),a=n.minFilter;return n.minFilter===Yi&&(n.minFilter=zt),new dx(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}function aM(t){let e=new WeakMap,n=new WeakMap,i=null;function r(u,d=!1){return u==null?null:d?o(u):s(u)}function s(u){if(u&&u.isTexture){const d=u.mapping;if(d===pa||d===ma)if(e.has(u)){const g=e.get(u).texture;return a(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const v=new ip(g.height);return v.fromEquirectangularTexture(t,u),e.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){const d=u.mapping,g=d===pa||d===ma,v=d===Zi||d===Nr;if(g||v){let m=n.get(u);const p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Cf(t)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,n.set(u,m),m.texture;if(m!==void 0)return m.texture;{const M=u.image;return g&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new Cf(t)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,n.set(u,m),u.addEventListener("dispose",f),m.texture):null}}}return u}function a(u,d){return d===pa?u.mapping=Zi:d===ma&&(u.mapping=Nr),u}function l(u){let d=0;const g=6;for(let v=0;v<g;v++)u[v]!==void 0&&d++;return d===g}function c(u){const d=u.target;d.removeEventListener("dispose",c);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(u){const d=u.target;d.removeEventListener("dispose",f);const g=n.get(d);g!==void 0&&(n.delete(d),g.dispose())}function h(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function lM(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&No("WebGLRenderer: "+i+" extension not supported."),r}}}function cM(t,e,n,i){const r={},s=new WeakMap;function o(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete r[u.id];const d=s.get(u);d&&(e.remove(d),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function a(h,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,n.memory.geometries++),u}function l(h){const u=h.attributes;for(const d in u)e.update(u[d],t.ARRAY_BUFFER)}function c(h){const u=[],d=h.index,g=h.attributes.position;let v=0;if(g===void 0)return;if(d!==null){const M=d.array;v=d.version;for(let A=0,b=M.length;A<b;A+=3){const P=M[A+0],D=M[A+1],L=M[A+2];u.push(P,D,D,L,L,P)}}else{const M=g.array;v=g.version;for(let A=0,b=M.length/3-1;A<b;A+=3){const P=A+0,D=A+1,L=A+2;u.push(P,D,D,L,L,P)}}const m=new(g.count>=65535?Kd:Yd)(u,1);m.version=v;const p=s.get(h);p&&e.remove(p),s.set(h,m)}function f(h){const u=s.get(h);if(u){const d=h.index;d!==null&&u.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:f}}function uM(t,e,n){let i;function r(u){i=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,d){t.drawElements(i,d,s,u*o),n.update(d,i,1)}function c(u,d,g){g!==0&&(t.drawElementsInstanced(i,d,s,u*o,g),n.update(d,i,g))}function f(u,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];n.update(m,i,1)}function h(u,d,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,u,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*v[M];n.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function fM(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:nt("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function hM(t,e,n){const i=new WeakMap,r=new vt;function s(o,a,l){const c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0;let u=i.get(a);if(u===void 0||u.count!==h){let te=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",te)};var d=te;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],A=a.morphAttributes.color||[];let b=0;g===!0&&(b=1),v===!0&&(b=2),m===!0&&(b=3);let P=a.attributes.position.count*b,D=1;P>e.maxTextureSize&&(D=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const L=new Float32Array(P*D*4*h),x=new Wd(L,P,D,h);x.type=Un,x.needsUpdate=!0;const w=b*4;for(let N=0;N<h;N++){const k=p[N],W=M[N],ee=A[N],F=P*D*4*N;for(let B=0;B<k.count;B++){const U=B*w;g===!0&&(r.fromBufferAttribute(k,B),L[F+U+0]=r.x,L[F+U+1]=r.y,L[F+U+2]=r.z,L[F+U+3]=0),v===!0&&(r.fromBufferAttribute(W,B),L[F+U+4]=r.x,L[F+U+5]=r.y,L[F+U+6]=r.z,L[F+U+7]=0),m===!0&&(r.fromBufferAttribute(ee,B),L[F+U+8]=r.x,L[F+U+9]=r.y,L[F+U+10]=r.z,L[F+U+11]=ee.itemSize===4?r.w:1)}}u={count:h,texture:x,size:new et(P,D)},i.set(a,u),a.addEventListener("dispose",te)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(t,"morphTargetBaseInfluence",v),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:s}}function dM(t,e,n,i,r){let s=new WeakMap;function o(c){const f=r.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==f&&(e.update(u),s.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==f&&(d.update(),s.set(d,f))}return u}function a(){s=new WeakMap}function l(c){const f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:o,dispose:a}}const pM={[Rd]:"LINEAR_TONE_MAPPING",[Cd]:"REINHARD_TONE_MAPPING",[Pd]:"CINEON_TONE_MAPPING",[Rc]:"ACES_FILMIC_TONE_MAPPING",[Ld]:"AGX_TONE_MAPPING",[Id]:"NEUTRAL_TONE_MAPPING",[Dd]:"CUSTOM_TONE_MAPPING"};function mM(t,e,n,i,r){const s=new Bn(e,n,{type:t,depthBuffer:i,stencilBuffer:r}),o=new Bn(e,n,{type:fi,depthBuffer:!1,stencilBuffer:!1}),a=new Kt;a.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new Dt([0,2,0,0,2,0],2));const l=new ox({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Pt(a,l),f=new Wc(-1,1,1,-1,0,1);let h=null,u=null,d=!1,g,v=null,m=[],p=!1;this.setSize=function(M,A){s.setSize(M,A),o.setSize(M,A);for(let b=0;b<m.length;b++){const P=m[b];P.setSize&&P.setSize(M,A)}},this.setEffects=function(M){m=M,p=m.length>0&&m[0].isRenderPass===!0;const A=s.width,b=s.height;for(let P=0;P<m.length;P++){const D=m[P];D.setSize&&D.setSize(A,b)}},this.begin=function(M,A){if(d||M.toneMapping===On&&m.length===0)return!1;if(v=A,A!==null){const b=A.width,P=A.height;(s.width!==b||s.height!==P)&&this.setSize(b,P)}return p===!1&&M.setRenderTarget(s),g=M.toneMapping,M.toneMapping=On,!0},this.hasRenderPass=function(){return p},this.end=function(M,A){M.toneMapping=g,d=!0;let b=s,P=o;for(let D=0;D<m.length;D++){const L=m[D];if(L.enabled!==!1&&(L.render(M,P,b,A),L.needsSwap!==!1)){const x=b;b=P,P=x}}if(h!==M.outputColorSpace||u!==M.toneMapping){h=M.outputColorSpace,u=M.toneMapping,l.defines={},Qe.getTransfer(h)===at&&(l.defines.SRGB_TRANSFER="");const D=pM[u];D&&(l.defines[D]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(v),M.render(c,f),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){s.dispose(),o.dispose(),a.dispose(),l.dispose()}}const rp=new Yt,nc=new Es(1,1),sp=new Wd,op=new I0,ap=new Zd,If=[],Uf=[],Nf=new Float32Array(16),Ff=new Float32Array(9),Of=new Float32Array(4);function Gr(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=If[r];if(s===void 0&&(s=new Float32Array(r),If[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function At(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function wt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Zo(t,e){let n=Uf[e];n===void 0&&(n=new Int32Array(e),Uf[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function gM(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function _M(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(At(n,e))return;t.uniform2fv(this.addr,e),wt(n,e)}}function xM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(At(n,e))return;t.uniform3fv(this.addr,e),wt(n,e)}}function vM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(At(n,e))return;t.uniform4fv(this.addr,e),wt(n,e)}}function SM(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(At(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),wt(n,e)}else{if(At(n,i))return;Of.set(i),t.uniformMatrix2fv(this.addr,!1,Of),wt(n,i)}}function MM(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(At(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),wt(n,e)}else{if(At(n,i))return;Ff.set(i),t.uniformMatrix3fv(this.addr,!1,Ff),wt(n,i)}}function EM(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(At(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),wt(n,e)}else{if(At(n,i))return;Nf.set(i),t.uniformMatrix4fv(this.addr,!1,Nf),wt(n,i)}}function yM(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function bM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(At(n,e))return;t.uniform2iv(this.addr,e),wt(n,e)}}function TM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(At(n,e))return;t.uniform3iv(this.addr,e),wt(n,e)}}function AM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(At(n,e))return;t.uniform4iv(this.addr,e),wt(n,e)}}function wM(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function RM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(At(n,e))return;t.uniform2uiv(this.addr,e),wt(n,e)}}function CM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(At(n,e))return;t.uniform3uiv(this.addr,e),wt(n,e)}}function PM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(At(n,e))return;t.uniform4uiv(this.addr,e),wt(n,e)}}function DM(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?(nc.compareFunction=n.isReversedDepthBuffer()?Fc:Nc,s=nc):s=rp,n.setTexture2D(e||s,r)}function LM(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||op,r)}function IM(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||ap,r)}function UM(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||sp,r)}function NM(t){switch(t){case 5126:return gM;case 35664:return _M;case 35665:return xM;case 35666:return vM;case 35674:return SM;case 35675:return MM;case 35676:return EM;case 5124:case 35670:return yM;case 35667:case 35671:return bM;case 35668:case 35672:return TM;case 35669:case 35673:return AM;case 5125:return wM;case 36294:return RM;case 36295:return CM;case 36296:return PM;case 35678:case 36198:case 36298:case 36306:case 35682:return DM;case 35679:case 36299:case 36307:return LM;case 35680:case 36300:case 36308:case 36293:return IM;case 36289:case 36303:case 36311:case 36292:return UM}}function FM(t,e){t.uniform1fv(this.addr,e)}function OM(t,e){const n=Gr(e,this.size,2);t.uniform2fv(this.addr,n)}function BM(t,e){const n=Gr(e,this.size,3);t.uniform3fv(this.addr,n)}function VM(t,e){const n=Gr(e,this.size,4);t.uniform4fv(this.addr,n)}function zM(t,e){const n=Gr(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function GM(t,e){const n=Gr(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function HM(t,e){const n=Gr(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function kM(t,e){t.uniform1iv(this.addr,e)}function WM(t,e){t.uniform2iv(this.addr,e)}function XM(t,e){t.uniform3iv(this.addr,e)}function qM(t,e){t.uniform4iv(this.addr,e)}function YM(t,e){t.uniform1uiv(this.addr,e)}function KM(t,e){t.uniform2uiv(this.addr,e)}function $M(t,e){t.uniform3uiv(this.addr,e)}function jM(t,e){t.uniform4uiv(this.addr,e)}function ZM(t,e,n){const i=this.cache,r=e.length,s=Zo(n,r);At(i,s)||(t.uniform1iv(this.addr,s),wt(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=nc:o=rp;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function JM(t,e,n){const i=this.cache,r=e.length,s=Zo(n,r);At(i,s)||(t.uniform1iv(this.addr,s),wt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||op,s[o])}function QM(t,e,n){const i=this.cache,r=e.length,s=Zo(n,r);At(i,s)||(t.uniform1iv(this.addr,s),wt(i,s));for(let o=0;o!==r;++o)n.setTextureCube(e[o]||ap,s[o])}function eE(t,e,n){const i=this.cache,r=e.length,s=Zo(n,r);At(i,s)||(t.uniform1iv(this.addr,s),wt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||sp,s[o])}function tE(t){switch(t){case 5126:return FM;case 35664:return OM;case 35665:return BM;case 35666:return VM;case 35674:return zM;case 35675:return GM;case 35676:return HM;case 5124:case 35670:return kM;case 35667:case 35671:return WM;case 35668:case 35672:return XM;case 35669:case 35673:return qM;case 5125:return YM;case 36294:return KM;case 36295:return $M;case 36296:return jM;case 35678:case 36198:case 36298:case 36306:case 35682:return ZM;case 35679:case 36299:case 36307:return JM;case 35680:case 36300:case 36308:case 36293:return QM;case 36289:case 36303:case 36311:case 36292:return eE}}class nE{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=NM(n.type)}}class iE{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=tE(n.type)}}class rE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const Ya=/(\w+)(\])?(\[|\.)?/g;function Bf(t,e){t.seq.push(e),t.map[e.id]=e}function sE(t,e,n){const i=t.name,r=i.length;for(Ya.lastIndex=0;;){const s=Ya.exec(i),o=Ya.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Bf(n,c===void 0?new nE(a,t,e):new iE(a,t,e));break}else{let h=n.map[a];h===void 0&&(h=new rE(a),Bf(n,h)),n=h}}}class yo{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);sE(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function Vf(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const oE=37297;let aE=0;function lE(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const zf=new Xe;function cE(t){Qe._getMatrix(zf,Qe.workingColorSpace,t);const e=`mat3( ${zf.elements.map(n=>n.toFixed(4))} )`;switch(Qe.getTransfer(t)){case Io:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Gf(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+lE(t.getShaderSource(e),a)}else return s}function uE(t,e){const n=cE(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}const fE={[Rd]:"Linear",[Cd]:"Reinhard",[Pd]:"Cineon",[Rc]:"ACESFilmic",[Ld]:"AgX",[Id]:"Neutral",[Dd]:"Custom"};function hE(t,e){const n=fE[e];return n===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const co=new q;function dE(){Qe.getLuminanceCoefficients(co);const t=co.x.toFixed(4),e=co.y.toFixed(4),n=co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pE(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ts).join(`
`)}function mE(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function gE(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function ts(t){return t!==""}function Hf(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kf(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _E=/^[ \t]*#include +<([\w\d./]+)>/gm;function ic(t){return t.replace(_E,vE)}const xE=new Map;function vE(t,e){let n=Ke[e];if(n===void 0){const i=xE.get(e);if(i!==void 0)n=Ke[i],ze('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ic(n)}const SE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wf(t){return t.replace(SE,ME)}function ME(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Xf(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const EE={[fs]:"SHADOWMAP_TYPE_PCF",[es]:"SHADOWMAP_TYPE_VSM"};function yE(t){return EE[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const bE={[Zi]:"ENVMAP_TYPE_CUBE",[Nr]:"ENVMAP_TYPE_CUBE",[$o]:"ENVMAP_TYPE_CUBE_UV"};function TE(t){return t.envMap===!1?"ENVMAP_TYPE_CUBE":bE[t.envMapMode]||"ENVMAP_TYPE_CUBE"}const AE={[Nr]:"ENVMAP_MODE_REFRACTION"};function wE(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":AE[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const RE={[wd]:"ENVMAP_BLENDING_MULTIPLY",[h0]:"ENVMAP_BLENDING_MIX",[d0]:"ENVMAP_BLENDING_ADD"};function CE(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":RE[t.combine]||"ENVMAP_BLENDING_NONE"}function PE(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function DE(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=yE(n),c=TE(n),f=wE(n),h=CE(n),u=PE(n),d=pE(n),g=mE(s),v=r.createProgram();let m,p,M=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(ts).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(ts).join(`
`),p.length>0&&(p+=`
`)):(m=[Xf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ts).join(`
`),p=[Xf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==On?"#define TONE_MAPPING":"",n.toneMapping!==On?Ke.tonemapping_pars_fragment:"",n.toneMapping!==On?hE("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,uE("linearToOutputTexel",n.outputColorSpace),dE(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ts).join(`
`)),o=ic(o),o=Hf(o,n),o=kf(o,n),a=ic(a),a=Hf(a,n),a=kf(a,n),o=Wf(o),a=Wf(a),n.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",n.glslVersion===Zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const A=M+m+o,b=M+p+a,P=Vf(r,r.VERTEX_SHADER,A),D=Vf(r,r.FRAGMENT_SHADER,b);r.attachShader(v,P),r.attachShader(v,D),n.index0AttributeName!==void 0?r.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function L(N){if(t.debug.checkShaderErrors){const k=r.getProgramInfoLog(v)||"",W=r.getShaderInfoLog(P)||"",ee=r.getShaderInfoLog(D)||"",F=k.trim(),B=W.trim(),U=ee.trim();let Q=!0,ne=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(Q=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,v,P,D);else{const _e=Gf(r,P,"vertex"),Me=Gf(r,D,"fragment");nt("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+F+`
`+_e+`
`+Me)}else F!==""?ze("WebGLProgram: Program Info Log:",F):(B===""||U==="")&&(ne=!1);ne&&(N.diagnostics={runnable:Q,programLog:F,vertexShader:{log:B,prefix:m},fragmentShader:{log:U,prefix:p}})}r.deleteShader(P),r.deleteShader(D),x=new yo(r,v),w=gE(r,v)}let x;this.getUniforms=function(){return x===void 0&&L(this),x};let w;this.getAttributes=function(){return w===void 0&&L(this),w};let te=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return te===!1&&(te=r.getProgramParameter(v,oE)),te},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=aE++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=D,this}let LE=0;class IE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new UE(e),n.set(e,i)),i}}class UE{constructor(e){this.id=LE++,this.code=e,this.usedTimes=0}}function NE(t,e,n,i,r,s){const o=new Xd,a=new IE,l=new Set,c=[],f=new Map,h=i.logarithmicDepthBuffer;let u=i.precision;const d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function v(x,w,te,N,k){const W=N.fog,ee=k.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?N.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=e.get(x.envMap||F,B),Q=U&&U.mapping===$o?U.image.height:null,ne=d[x.type];x.precision!==null&&(u=i.getMaxPrecision(x.precision),u!==x.precision&&ze("WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));const _e=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Me=_e!==void 0?_e.length:0;let me=0;ee.morphAttributes.position!==void 0&&(me=1),ee.morphAttributes.normal!==void 0&&(me=2),ee.morphAttributes.color!==void 0&&(me=3);let Ve,$e,Ye,re;if(ne){const ot=Ln[ne];Ve=ot.vertexShader,$e=ot.fragmentShader}else Ve=x.vertexShader,$e=x.fragmentShader,a.update(x),Ye=a.getVertexShaderID(x),re=a.getFragmentShaderID(x);const O=t.getRenderTarget(),Y=t.state.buffers.depth.getReversed(),le=k.isInstancedMesh===!0,fe=k.isBatchedMesh===!0,V=!!x.map,S=!!x.matcap,T=!!U,C=!!x.aoMap,z=!!x.lightMap,X=!!x.bumpMap,J=!!x.normalMap,R=!!x.displacementMap,de=!!x.emissiveMap,ce=!!x.metalnessMap,ae=!!x.roughnessMap,ue=x.anisotropy>0,E=x.clearcoat>0,_=x.dispersion>0,I=x.iridescence>0,K=x.sheen>0,se=x.transmission>0,$=ue&&!!x.anisotropyMap,ye=E&&!!x.clearcoatMap,ge=E&&!!x.clearcoatNormalMap,De=E&&!!x.clearcoatRoughnessMap,Ne=I&&!!x.iridescenceMap,pe=I&&!!x.iridescenceThicknessMap,ve=K&&!!x.sheenColorMap,be=K&&!!x.sheenRoughnessMap,Re=!!x.specularMap,Ce=!!x.specularColorMap,ke=!!x.specularIntensityMap,G=se&&!!x.transmissionMap,Ee=se&&!!x.thicknessMap,Se=!!x.gradientMap,Le=!!x.alphaMap,xe=x.alphaTest>0,oe=!!x.alphaHash,Ie=!!x.extensions;let He=On;x.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(He=t.toneMapping);const ht={shaderID:ne,shaderType:x.type,shaderName:x.name,vertexShader:Ve,fragmentShader:$e,defines:x.defines,customVertexShaderID:Ye,customFragmentShaderID:re,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:fe,batchingColor:fe&&k._colorsTexture!==null,instancing:le,instancingColor:le&&k.instanceColor!==null,instancingMorph:le&&k.morphTexture!==null,outputColorSpace:O===null?t.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Or,alphaToCoverage:!!x.alphaToCoverage,map:V,matcap:S,envMap:T,envMapMode:T&&U.mapping,envMapCubeUVHeight:Q,aoMap:C,lightMap:z,bumpMap:X,normalMap:J,displacementMap:R,emissiveMap:de,normalMapObjectSpace:J&&x.normalMapType===g0,normalMapTangentSpace:J&&x.normalMapType===Hd,metalnessMap:ce,roughnessMap:ae,anisotropy:ue,anisotropyMap:$,clearcoat:E,clearcoatMap:ye,clearcoatNormalMap:ge,clearcoatRoughnessMap:De,dispersion:_,iridescence:I,iridescenceMap:Ne,iridescenceThicknessMap:pe,sheen:K,sheenColorMap:ve,sheenRoughnessMap:be,specularMap:Re,specularColorMap:Ce,specularIntensityMap:ke,transmission:se,transmissionMap:G,thicknessMap:Ee,gradientMap:Se,opaque:x.transparent===!1&&x.blending===Ar&&x.alphaToCoverage===!1,alphaMap:Le,alphaTest:xe,alphaHash:oe,combine:x.combine,mapUv:V&&g(x.map.channel),aoMapUv:C&&g(x.aoMap.channel),lightMapUv:z&&g(x.lightMap.channel),bumpMapUv:X&&g(x.bumpMap.channel),normalMapUv:J&&g(x.normalMap.channel),displacementMapUv:R&&g(x.displacementMap.channel),emissiveMapUv:de&&g(x.emissiveMap.channel),metalnessMapUv:ce&&g(x.metalnessMap.channel),roughnessMapUv:ae&&g(x.roughnessMap.channel),anisotropyMapUv:$&&g(x.anisotropyMap.channel),clearcoatMapUv:ye&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:ge&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:be&&g(x.sheenRoughnessMap.channel),specularMapUv:Re&&g(x.specularMap.channel),specularColorMapUv:Ce&&g(x.specularColorMap.channel),specularIntensityMapUv:ke&&g(x.specularIntensityMap.channel),transmissionMapUv:G&&g(x.transmissionMap.channel),thicknessMapUv:Ee&&g(x.thicknessMap.channel),alphaMapUv:Le&&g(x.alphaMap.channel),vertexTangents:!!ee.attributes.tangent&&(J||ue),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!ee.attributes.uv&&(V||Le),fog:!!W,useFog:x.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||ee.attributes.normal===void 0&&J===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Y,skinning:k.isSkinnedMesh===!0,morphTargets:ee.morphAttributes.position!==void 0,morphNormals:ee.morphAttributes.normal!==void 0,morphColors:ee.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:me,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:t.shadowMap.enabled&&te.length>0,shadowMapType:t.shadowMap.type,toneMapping:He,decodeVideoTexture:V&&x.map.isVideoTexture===!0&&Qe.getTransfer(x.map.colorSpace)===at,decodeVideoTextureEmissive:de&&x.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(x.emissiveMap.colorSpace)===at,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ni,flipSided:x.side===tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ie&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&x.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function m(x){const w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(const te in x.defines)w.push(te),w.push(x.defines[te]);return x.isRawShaderMaterial===!1&&(p(w,x),M(w,x),w.push(t.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function p(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapCubeUVHeight),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.morphAttributeCount),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function M(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),x.push(o.mask)}function A(x){const w=d[x.type];let te;if(w){const N=Ln[w];te=ix.clone(N.uniforms)}else te=x.uniforms;return te}function b(x,w){let te=f.get(w);return te!==void 0?++te.usedTimes:(te=new DE(t,w,x,r),c.push(te),f.set(w,te)),te}function P(x){if(--x.usedTimes===0){const w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),f.delete(x.cacheKey),x.destroy()}}function D(x){a.remove(x)}function L(){a.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:A,acquireProgram:b,releaseProgram:P,releaseShaderCache:D,programs:c,dispose:L}}function FE(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function OE(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function qf(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Yf(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,g,v,m,p){let M=t[e];return M===void 0?(M={id:u.id,object:u,geometry:d,material:g,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:p},t[e]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=g,M.materialVariant=o(u),M.groupOrder=v,M.renderOrder=u.renderOrder,M.z=m,M.group=p),e++,M}function l(u,d,g,v,m,p){const M=a(u,d,g,v,m,p);g.transmission>0?i.push(M):g.transparent===!0?r.push(M):n.push(M)}function c(u,d,g,v,m,p){const M=a(u,d,g,v,m,p);g.transmission>0?i.unshift(M):g.transparent===!0?r.unshift(M):n.unshift(M)}function f(u,d){n.length>1&&n.sort(u||OE),i.length>1&&i.sort(d||qf),r.length>1&&r.sort(d||qf)}function h(){for(let u=e,d=t.length;u<d;u++){const g=t[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:f}}function BE(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new Yf,t.set(i,[o])):r>=s.length?(o=new Yf,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function VE(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new q,color:new Ze};break;case"SpotLight":n={position:new q,direction:new q,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new q,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":n={direction:new q,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":n={color:new Ze,position:new q,halfWidth:new q,halfHeight:new q};break}return t[e.id]=n,n}}}function zE(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let GE=0;function HE(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function kE(t){const e=new VE,n=zE(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);const r=new q,s=new mt,o=new mt;function a(c){let f=0,h=0,u=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,M=0,A=0,b=0,P=0,D=0,L=0;c.sort(HE);for(let w=0,te=c.length;w<te;w++){const N=c[w],k=N.color,W=N.intensity,ee=N.distance;let F=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Fr?F=N.shadow.map.texture:F=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)f+=k.r*W,h+=k.g*W,u+=k.b*W;else if(N.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(N.sh.coefficients[B],W);L++}else if(N.isDirectionalLight){const B=e.get(N);if(B.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const U=N.shadow,Q=n.get(N);Q.shadowIntensity=U.intensity,Q.shadowBias=U.bias,Q.shadowNormalBias=U.normalBias,Q.shadowRadius=U.radius,Q.shadowMapSize=U.mapSize,i.directionalShadow[d]=Q,i.directionalShadowMap[d]=F,i.directionalShadowMatrix[d]=N.shadow.matrix,M++}i.directional[d]=B,d++}else if(N.isSpotLight){const B=e.get(N);B.position.setFromMatrixPosition(N.matrixWorld),B.color.copy(k).multiplyScalar(W),B.distance=ee,B.coneCos=Math.cos(N.angle),B.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),B.decay=N.decay,i.spot[v]=B;const U=N.shadow;if(N.map&&(i.spotLightMap[P]=N.map,P++,U.updateMatrices(N),N.castShadow&&D++),i.spotLightMatrix[v]=U.matrix,N.castShadow){const Q=n.get(N);Q.shadowIntensity=U.intensity,Q.shadowBias=U.bias,Q.shadowNormalBias=U.normalBias,Q.shadowRadius=U.radius,Q.shadowMapSize=U.mapSize,i.spotShadow[v]=Q,i.spotShadowMap[v]=F,b++}v++}else if(N.isRectAreaLight){const B=e.get(N);B.color.copy(k).multiplyScalar(W),B.halfWidth.set(N.width*.5,0,0),B.halfHeight.set(0,N.height*.5,0),i.rectArea[m]=B,m++}else if(N.isPointLight){const B=e.get(N);if(B.color.copy(N.color).multiplyScalar(N.intensity),B.distance=N.distance,B.decay=N.decay,N.castShadow){const U=N.shadow,Q=n.get(N);Q.shadowIntensity=U.intensity,Q.shadowBias=U.bias,Q.shadowNormalBias=U.normalBias,Q.shadowRadius=U.radius,Q.shadowMapSize=U.mapSize,Q.shadowCameraNear=U.camera.near,Q.shadowCameraFar=U.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=N.shadow.matrix,A++}i.point[g]=B,g++}else if(N.isHemisphereLight){const B=e.get(N);B.skyColor.copy(N.color).multiplyScalar(W),B.groundColor.copy(N.groundColor).multiplyScalar(W),i.hemi[p]=B,p++}}m>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;const x=i.hash;(x.directionalLength!==d||x.pointLength!==g||x.spotLength!==v||x.rectAreaLength!==m||x.hemiLength!==p||x.numDirectionalShadows!==M||x.numPointShadows!==A||x.numSpotShadows!==b||x.numSpotMaps!==P||x.numLightProbes!==L)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=b+P-D,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=L,x.directionalLength=d,x.pointLength=g,x.spotLength=v,x.rectAreaLength=m,x.hemiLength=p,x.numDirectionalShadows=M,x.numPointShadows=A,x.numSpotShadows=b,x.numSpotMaps=P,x.numLightProbes=L,i.version=GE++)}function l(c,f){let h=0,u=0,d=0,g=0,v=0;const m=f.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const A=c[p];if(A.isDirectionalLight){const b=i.directional[h];b.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),h++}else if(A.isSpotLight){const b=i.spot[d];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),d++}else if(A.isRectAreaLight){const b=i.rectArea[g];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(m),o.identity(),s.copy(A.matrixWorld),s.premultiply(m),o.extractRotation(s),b.halfWidth.set(A.width*.5,0,0),b.halfHeight.set(0,A.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(A.isPointLight){const b=i.point[u];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(m),u++}else if(A.isHemisphereLight){const b=i.hemi[v];b.direction.setFromMatrixPosition(A.matrixWorld),b.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function Kf(t){const e=new kE(t),n=[],i=[];function r(f){c.camera=f,n.length=0,i.length=0}function s(f){n.push(f)}function o(f){i.push(f)}function a(){e.setup(n)}function l(f){e.setupView(n,f)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function WE(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Kf(t),e.set(r,[a])):s>=o.length?(a=new Kf(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const XE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qE=`uniform sampler2D shadow_pass;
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
}`,YE=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],KE=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],$f=new mt,Jr=new q,Ka=new q;function $E(t,e,n){let i=new zc;const r=new et,s=new et,o=new vt,a=new ax,l=new lx,c={},f=n.maxTextureSize,h={[Di]:tn,[tn]:Di,[ni]:ni},u=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:XE,fragmentShader:qE}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const g=new Kt;g.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Pt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fs;let p=this.type;this.render=function(D,L,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||D.length===0)return;this.type===Y_&&(ze("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=fs);const w=t.getRenderTarget(),te=t.getActiveCubeFace(),N=t.getActiveMipmapLevel(),k=t.state;k.setBlending(oi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const W=p!==this.type;W&&L.traverse(function(ee){ee.material&&(Array.isArray(ee.material)?ee.material.forEach(F=>F.needsUpdate=!0):ee.material.needsUpdate=!0)});for(let ee=0,F=D.length;ee<F;ee++){const B=D[ee],U=B.shadow;if(U===void 0){ze("WebGLShadowMap:",B,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);const Q=U.getFrameExtents();r.multiply(Q),s.copy(U.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/Q.x),r.x=s.x*Q.x,U.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/Q.y),r.y=s.y*Q.y,U.mapSize.y=s.y));const ne=t.state.buffers.depth.getReversed();if(U.camera._reversedDepth=ne,U.map===null||W===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===es){if(B.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Bn(r.x,r.y,{format:Fr,type:fi,minFilter:zt,magFilter:zt,generateMipmaps:!1}),U.map.texture.name=B.name+".shadowMap",U.map.depthTexture=new Es(r.x,r.y,Un),U.map.depthTexture.name=B.name+".shadowMapDepth",U.map.depthTexture.format=hi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=It,U.map.depthTexture.magFilter=It}else B.isPointLight?(U.map=new ip(r.x),U.map.depthTexture=new ex(r.x,Gn)):(U.map=new Bn(r.x,r.y),U.map.depthTexture=new Es(r.x,r.y,Gn)),U.map.depthTexture.name=B.name+".shadowMap",U.map.depthTexture.format=hi,this.type===fs?(U.map.depthTexture.compareFunction=ne?Fc:Nc,U.map.depthTexture.minFilter=zt,U.map.depthTexture.magFilter=zt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=It,U.map.depthTexture.magFilter=It);U.camera.updateProjectionMatrix()}const _e=U.map.isWebGLCubeRenderTarget?6:1;for(let Me=0;Me<_e;Me++){if(U.map.isWebGLCubeRenderTarget)t.setRenderTarget(U.map,Me),t.clear();else{Me===0&&(t.setRenderTarget(U.map),t.clear());const me=U.getViewport(Me);o.set(s.x*me.x,s.y*me.y,s.x*me.z,s.y*me.w),k.viewport(o)}if(B.isPointLight){const me=U.camera,Ve=U.matrix,$e=B.distance||me.far;$e!==me.far&&(me.far=$e,me.updateProjectionMatrix()),Jr.setFromMatrixPosition(B.matrixWorld),me.position.copy(Jr),Ka.copy(me.position),Ka.add(YE[Me]),me.up.copy(KE[Me]),me.lookAt(Ka),me.updateMatrixWorld(),Ve.makeTranslation(-Jr.x,-Jr.y,-Jr.z),$f.multiplyMatrices(me.projectionMatrix,me.matrixWorldInverse),U._frustum.setFromProjectionMatrix($f,me.coordinateSystem,me.reversedDepth)}else U.updateMatrices(B);i=U.getFrustum(),b(L,x,U.camera,B,this.type)}U.isPointLightShadow!==!0&&this.type===es&&M(U,x),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,t.setRenderTarget(w,te,N)};function M(D,L){const x=e.update(v);u.defines.VSM_SAMPLES!==D.blurSamples&&(u.defines.VSM_SAMPLES=D.blurSamples,d.defines.VSM_SAMPLES=D.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new Bn(r.x,r.y,{format:Fr,type:fi})),u.uniforms.shadow_pass.value=D.map.depthTexture,u.uniforms.resolution.value=D.mapSize,u.uniforms.radius.value=D.radius,t.setRenderTarget(D.mapPass),t.clear(),t.renderBufferDirect(L,null,x,u,v,null),d.uniforms.shadow_pass.value=D.mapPass.texture,d.uniforms.resolution.value=D.mapSize,d.uniforms.radius.value=D.radius,t.setRenderTarget(D.map),t.clear(),t.renderBufferDirect(L,null,x,d,v,null)}function A(D,L,x,w){let te=null;const N=x.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(N!==void 0)te=N;else if(te=x.isPointLight===!0?l:a,t.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const k=te.uuid,W=L.uuid;let ee=c[k];ee===void 0&&(ee={},c[k]=ee);let F=ee[W];F===void 0&&(F=te.clone(),ee[W]=F,L.addEventListener("dispose",P)),te=F}if(te.visible=L.visible,te.wireframe=L.wireframe,w===es?te.side=L.shadowSide!==null?L.shadowSide:L.side:te.side=L.shadowSide!==null?L.shadowSide:h[L.side],te.alphaMap=L.alphaMap,te.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,te.map=L.map,te.clipShadows=L.clipShadows,te.clippingPlanes=L.clippingPlanes,te.clipIntersection=L.clipIntersection,te.displacementMap=L.displacementMap,te.displacementScale=L.displacementScale,te.displacementBias=L.displacementBias,te.wireframeLinewidth=L.wireframeLinewidth,te.linewidth=L.linewidth,x.isPointLight===!0&&te.isMeshDistanceMaterial===!0){const k=t.properties.get(te);k.light=x}return te}function b(D,L,x,w,te){if(D.visible===!1)return;if(D.layers.test(L.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&te===es)&&(!D.frustumCulled||i.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,D.matrixWorld);const W=e.update(D),ee=D.material;if(Array.isArray(ee)){const F=W.groups;for(let B=0,U=F.length;B<U;B++){const Q=F[B],ne=ee[Q.materialIndex];if(ne&&ne.visible){const _e=A(D,ne,w,te);D.onBeforeShadow(t,D,L,x,W,_e,Q),t.renderBufferDirect(x,null,W,_e,D,Q),D.onAfterShadow(t,D,L,x,W,_e,Q)}}}else if(ee.visible){const F=A(D,ee,w,te);D.onBeforeShadow(t,D,L,x,W,F,null),t.renderBufferDirect(x,null,W,F,D,null),D.onAfterShadow(t,D,L,x,W,F,null)}}const k=D.children;for(let W=0,ee=k.length;W<ee;W++)b(k[W],L,x,w,te)}function P(D){D.target.removeEventListener("dispose",P);for(const x in c){const w=c[x],te=D.target.uuid;te in w&&(w[te].dispose(),delete w[te])}}}function jE(t,e){function n(){let G=!1;const Ee=new vt;let Se=null;const Le=new vt(0,0,0,0);return{setMask:function(xe){Se!==xe&&!G&&(t.colorMask(xe,xe,xe,xe),Se=xe)},setLocked:function(xe){G=xe},setClear:function(xe,oe,Ie,He,ht){ht===!0&&(xe*=He,oe*=He,Ie*=He),Ee.set(xe,oe,Ie,He),Le.equals(Ee)===!1&&(t.clearColor(xe,oe,Ie,He),Le.copy(Ee))},reset:function(){G=!1,Se=null,Le.set(-1,0,0,0)}}}function i(){let G=!1,Ee=!1,Se=null,Le=null,xe=null;return{setReversed:function(oe){if(Ee!==oe){const Ie=e.get("EXT_clip_control");oe?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),Ee=oe;const He=xe;xe=null,this.setClear(He)}},getReversed:function(){return Ee},setTest:function(oe){oe?O(t.DEPTH_TEST):Y(t.DEPTH_TEST)},setMask:function(oe){Se!==oe&&!G&&(t.depthMask(oe),Se=oe)},setFunc:function(oe){if(Ee&&(oe=A0[oe]),Le!==oe){switch(oe){case dl:t.depthFunc(t.NEVER);break;case pl:t.depthFunc(t.ALWAYS);break;case ml:t.depthFunc(t.LESS);break;case Ur:t.depthFunc(t.LEQUAL);break;case gl:t.depthFunc(t.EQUAL);break;case _l:t.depthFunc(t.GEQUAL);break;case xl:t.depthFunc(t.GREATER);break;case vl:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Le=oe}},setLocked:function(oe){G=oe},setClear:function(oe){xe!==oe&&(xe=oe,Ee&&(oe=1-oe),t.clearDepth(oe))},reset:function(){G=!1,Se=null,Le=null,xe=null,Ee=!1}}}function r(){let G=!1,Ee=null,Se=null,Le=null,xe=null,oe=null,Ie=null,He=null,ht=null;return{setTest:function(ot){G||(ot?O(t.STENCIL_TEST):Y(t.STENCIL_TEST))},setMask:function(ot){Ee!==ot&&!G&&(t.stencilMask(ot),Ee=ot)},setFunc:function(ot,Wn,Xn){(Se!==ot||Le!==Wn||xe!==Xn)&&(t.stencilFunc(ot,Wn,Xn),Se=ot,Le=Wn,xe=Xn)},setOp:function(ot,Wn,Xn){(oe!==ot||Ie!==Wn||He!==Xn)&&(t.stencilOp(ot,Wn,Xn),oe=ot,Ie=Wn,He=Xn)},setLocked:function(ot){G=ot},setClear:function(ot){ht!==ot&&(t.clearStencil(ot),ht=ot)},reset:function(){G=!1,Ee=null,Se=null,Le=null,xe=null,oe=null,Ie=null,He=null,ht=null}}}const s=new n,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let f={},h={},u=new WeakMap,d=[],g=null,v=!1,m=null,p=null,M=null,A=null,b=null,P=null,D=null,L=new Ze(0,0,0),x=0,w=!1,te=null,N=null,k=null,W=null,ee=null;const F=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,U=0;const Q=t.getParameter(t.VERSION);Q.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(Q)[1]),B=U>=1):Q.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),B=U>=2);let ne=null,_e={};const Me=t.getParameter(t.SCISSOR_BOX),me=t.getParameter(t.VIEWPORT),Ve=new vt().fromArray(Me),$e=new vt().fromArray(me);function Ye(G,Ee,Se,Le){const xe=new Uint8Array(4),oe=t.createTexture();t.bindTexture(G,oe),t.texParameteri(G,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(G,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ie=0;Ie<Se;Ie++)G===t.TEXTURE_3D||G===t.TEXTURE_2D_ARRAY?t.texImage3D(Ee,0,t.RGBA,1,1,Le,0,t.RGBA,t.UNSIGNED_BYTE,xe):t.texImage2D(Ee+Ie,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,xe);return oe}const re={};re[t.TEXTURE_2D]=Ye(t.TEXTURE_2D,t.TEXTURE_2D,1),re[t.TEXTURE_CUBE_MAP]=Ye(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[t.TEXTURE_2D_ARRAY]=Ye(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),re[t.TEXTURE_3D]=Ye(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),O(t.DEPTH_TEST),o.setFunc(Ur),X(!1),J(Xu),O(t.CULL_FACE),C(oi);function O(G){f[G]!==!0&&(t.enable(G),f[G]=!0)}function Y(G){f[G]!==!1&&(t.disable(G),f[G]=!1)}function le(G,Ee){return h[G]!==Ee?(t.bindFramebuffer(G,Ee),h[G]=Ee,G===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=Ee),G===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=Ee),!0):!1}function fe(G,Ee){let Se=d,Le=!1;if(G){Se=u.get(Ee),Se===void 0&&(Se=[],u.set(Ee,Se));const xe=G.textures;if(Se.length!==xe.length||Se[0]!==t.COLOR_ATTACHMENT0){for(let oe=0,Ie=xe.length;oe<Ie;oe++)Se[oe]=t.COLOR_ATTACHMENT0+oe;Se.length=xe.length,Le=!0}}else Se[0]!==t.BACK&&(Se[0]=t.BACK,Le=!0);Le&&t.drawBuffers(Se)}function V(G){return g!==G?(t.useProgram(G),g=G,!0):!1}const S={[Wi]:t.FUNC_ADD,[$_]:t.FUNC_SUBTRACT,[j_]:t.FUNC_REVERSE_SUBTRACT};S[Z_]=t.MIN,S[J_]=t.MAX;const T={[Q_]:t.ZERO,[e0]:t.ONE,[t0]:t.SRC_COLOR,[fl]:t.SRC_ALPHA,[a0]:t.SRC_ALPHA_SATURATE,[s0]:t.DST_COLOR,[i0]:t.DST_ALPHA,[n0]:t.ONE_MINUS_SRC_COLOR,[hl]:t.ONE_MINUS_SRC_ALPHA,[o0]:t.ONE_MINUS_DST_COLOR,[r0]:t.ONE_MINUS_DST_ALPHA,[l0]:t.CONSTANT_COLOR,[c0]:t.ONE_MINUS_CONSTANT_COLOR,[u0]:t.CONSTANT_ALPHA,[f0]:t.ONE_MINUS_CONSTANT_ALPHA};function C(G,Ee,Se,Le,xe,oe,Ie,He,ht,ot){if(G===oi){v===!0&&(Y(t.BLEND),v=!1);return}if(v===!1&&(O(t.BLEND),v=!0),G!==K_){if(G!==m||ot!==w){if((p!==Wi||b!==Wi)&&(t.blendEquation(t.FUNC_ADD),p=Wi,b=Wi),ot)switch(G){case Ar:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case qu:t.blendFunc(t.ONE,t.ONE);break;case Yu:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Ku:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:nt("WebGLState: Invalid blending: ",G);break}else switch(G){case Ar:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case qu:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Yu:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ku:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",G);break}M=null,A=null,P=null,D=null,L.set(0,0,0),x=0,m=G,w=ot}return}xe=xe||Ee,oe=oe||Se,Ie=Ie||Le,(Ee!==p||xe!==b)&&(t.blendEquationSeparate(S[Ee],S[xe]),p=Ee,b=xe),(Se!==M||Le!==A||oe!==P||Ie!==D)&&(t.blendFuncSeparate(T[Se],T[Le],T[oe],T[Ie]),M=Se,A=Le,P=oe,D=Ie),(He.equals(L)===!1||ht!==x)&&(t.blendColor(He.r,He.g,He.b,ht),L.copy(He),x=ht),m=G,w=!1}function z(G,Ee){G.side===ni?Y(t.CULL_FACE):O(t.CULL_FACE);let Se=G.side===tn;Ee&&(Se=!Se),X(Se),G.blending===Ar&&G.transparent===!1?C(oi):C(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),s.setMask(G.colorWrite);const Le=G.stencilWrite;a.setTest(Le),Le&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),de(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?O(t.SAMPLE_ALPHA_TO_COVERAGE):Y(t.SAMPLE_ALPHA_TO_COVERAGE)}function X(G){te!==G&&(G?t.frontFace(t.CW):t.frontFace(t.CCW),te=G)}function J(G){G!==X_?(O(t.CULL_FACE),G!==N&&(G===Xu?t.cullFace(t.BACK):G===q_?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Y(t.CULL_FACE),N=G}function R(G){G!==k&&(B&&t.lineWidth(G),k=G)}function de(G,Ee,Se){G?(O(t.POLYGON_OFFSET_FILL),(W!==Ee||ee!==Se)&&(W=Ee,ee=Se,o.getReversed()&&(Ee=-Ee),t.polygonOffset(Ee,Se))):Y(t.POLYGON_OFFSET_FILL)}function ce(G){G?O(t.SCISSOR_TEST):Y(t.SCISSOR_TEST)}function ae(G){G===void 0&&(G=t.TEXTURE0+F-1),ne!==G&&(t.activeTexture(G),ne=G)}function ue(G,Ee,Se){Se===void 0&&(ne===null?Se=t.TEXTURE0+F-1:Se=ne);let Le=_e[Se];Le===void 0&&(Le={type:void 0,texture:void 0},_e[Se]=Le),(Le.type!==G||Le.texture!==Ee)&&(ne!==Se&&(t.activeTexture(Se),ne=Se),t.bindTexture(G,Ee||re[G]),Le.type=G,Le.texture=Ee)}function E(){const G=_e[ne];G!==void 0&&G.type!==void 0&&(t.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function _(){try{t.compressedTexImage2D(...arguments)}catch(G){nt("WebGLState:",G)}}function I(){try{t.compressedTexImage3D(...arguments)}catch(G){nt("WebGLState:",G)}}function K(){try{t.texSubImage2D(...arguments)}catch(G){nt("WebGLState:",G)}}function se(){try{t.texSubImage3D(...arguments)}catch(G){nt("WebGLState:",G)}}function $(){try{t.compressedTexSubImage2D(...arguments)}catch(G){nt("WebGLState:",G)}}function ye(){try{t.compressedTexSubImage3D(...arguments)}catch(G){nt("WebGLState:",G)}}function ge(){try{t.texStorage2D(...arguments)}catch(G){nt("WebGLState:",G)}}function De(){try{t.texStorage3D(...arguments)}catch(G){nt("WebGLState:",G)}}function Ne(){try{t.texImage2D(...arguments)}catch(G){nt("WebGLState:",G)}}function pe(){try{t.texImage3D(...arguments)}catch(G){nt("WebGLState:",G)}}function ve(G){Ve.equals(G)===!1&&(t.scissor(G.x,G.y,G.z,G.w),Ve.copy(G))}function be(G){$e.equals(G)===!1&&(t.viewport(G.x,G.y,G.z,G.w),$e.copy(G))}function Re(G,Ee){let Se=c.get(Ee);Se===void 0&&(Se=new WeakMap,c.set(Ee,Se));let Le=Se.get(G);Le===void 0&&(Le=t.getUniformBlockIndex(Ee,G.name),Se.set(G,Le))}function Ce(G,Ee){const Le=c.get(Ee).get(G);l.get(Ee)!==Le&&(t.uniformBlockBinding(Ee,Le,G.__bindingPointIndex),l.set(Ee,Le))}function ke(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),f={},ne=null,_e={},h={},u=new WeakMap,d=[],g=null,v=!1,m=null,p=null,M=null,A=null,b=null,P=null,D=null,L=new Ze(0,0,0),x=0,w=!1,te=null,N=null,k=null,W=null,ee=null,Ve.set(0,0,t.canvas.width,t.canvas.height),$e.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:O,disable:Y,bindFramebuffer:le,drawBuffers:fe,useProgram:V,setBlending:C,setMaterial:z,setFlipSided:X,setCullFace:J,setLineWidth:R,setPolygonOffset:de,setScissorTest:ce,activeTexture:ae,bindTexture:ue,unbindTexture:E,compressedTexImage2D:_,compressedTexImage3D:I,texImage2D:Ne,texImage3D:pe,updateUBOMapping:Re,uniformBlockBinding:Ce,texStorage2D:ge,texStorage3D:De,texSubImage2D:K,texSubImage3D:se,compressedTexSubImage2D:$,compressedTexSubImage3D:ye,scissor:ve,viewport:be,reset:ke}}function ZE(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,f=new WeakMap;let h;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,_){return d?new OffscreenCanvas(E,_):Uo("canvas")}function v(E,_,I){let K=1;const se=ue(E);if((se.width>I||se.height>I)&&(K=I/Math.max(se.width,se.height)),K<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const $=Math.floor(K*se.width),ye=Math.floor(K*se.height);h===void 0&&(h=g($,ye));const ge=_?g($,ye):h;return ge.width=$,ge.height=ye,ge.getContext("2d").drawImage(E,0,0,$,ye),ze("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+$+"x"+ye+")."),ge}else return"data"in E&&ze("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){t.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?t.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function A(E,_,I,K,se=!1){if(E!==null){if(t[E]!==void 0)return t[E];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let $=_;if(_===t.RED&&(I===t.FLOAT&&($=t.R32F),I===t.HALF_FLOAT&&($=t.R16F),I===t.UNSIGNED_BYTE&&($=t.R8)),_===t.RED_INTEGER&&(I===t.UNSIGNED_BYTE&&($=t.R8UI),I===t.UNSIGNED_SHORT&&($=t.R16UI),I===t.UNSIGNED_INT&&($=t.R32UI),I===t.BYTE&&($=t.R8I),I===t.SHORT&&($=t.R16I),I===t.INT&&($=t.R32I)),_===t.RG&&(I===t.FLOAT&&($=t.RG32F),I===t.HALF_FLOAT&&($=t.RG16F),I===t.UNSIGNED_BYTE&&($=t.RG8)),_===t.RG_INTEGER&&(I===t.UNSIGNED_BYTE&&($=t.RG8UI),I===t.UNSIGNED_SHORT&&($=t.RG16UI),I===t.UNSIGNED_INT&&($=t.RG32UI),I===t.BYTE&&($=t.RG8I),I===t.SHORT&&($=t.RG16I),I===t.INT&&($=t.RG32I)),_===t.RGB_INTEGER&&(I===t.UNSIGNED_BYTE&&($=t.RGB8UI),I===t.UNSIGNED_SHORT&&($=t.RGB16UI),I===t.UNSIGNED_INT&&($=t.RGB32UI),I===t.BYTE&&($=t.RGB8I),I===t.SHORT&&($=t.RGB16I),I===t.INT&&($=t.RGB32I)),_===t.RGBA_INTEGER&&(I===t.UNSIGNED_BYTE&&($=t.RGBA8UI),I===t.UNSIGNED_SHORT&&($=t.RGBA16UI),I===t.UNSIGNED_INT&&($=t.RGBA32UI),I===t.BYTE&&($=t.RGBA8I),I===t.SHORT&&($=t.RGBA16I),I===t.INT&&($=t.RGBA32I)),_===t.RGB&&(I===t.UNSIGNED_INT_5_9_9_9_REV&&($=t.RGB9_E5),I===t.UNSIGNED_INT_10F_11F_11F_REV&&($=t.R11F_G11F_B10F)),_===t.RGBA){const ye=se?Io:Qe.getTransfer(K);I===t.FLOAT&&($=t.RGBA32F),I===t.HALF_FLOAT&&($=t.RGBA16F),I===t.UNSIGNED_BYTE&&($=ye===at?t.SRGB8_ALPHA8:t.RGBA8),I===t.UNSIGNED_SHORT_4_4_4_4&&($=t.RGBA4),I===t.UNSIGNED_SHORT_5_5_5_1&&($=t.RGB5_A1)}return($===t.R16F||$===t.R32F||$===t.RG16F||$===t.RG32F||$===t.RGBA16F||$===t.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function b(E,_){let I;return E?_===null||_===Gn||_===Ss?I=t.DEPTH24_STENCIL8:_===Un?I=t.DEPTH32F_STENCIL8:_===vs&&(I=t.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Gn||_===Ss?I=t.DEPTH_COMPONENT24:_===Un?I=t.DEPTH_COMPONENT32F:_===vs&&(I=t.DEPTH_COMPONENT16),I}function P(E,_){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==It&&E.minFilter!==zt?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function D(E){const _=E.target;_.removeEventListener("dispose",D),x(_),_.isVideoTexture&&f.delete(_)}function L(E){const _=E.target;_.removeEventListener("dispose",L),te(_)}function x(E){const _=i.get(E);if(_.__webglInit===void 0)return;const I=E.source,K=u.get(I);if(K){const se=K[_.__cacheKey];se.usedTimes--,se.usedTimes===0&&w(E),Object.keys(K).length===0&&u.delete(I)}i.remove(E)}function w(E){const _=i.get(E);t.deleteTexture(_.__webglTexture);const I=E.source,K=u.get(I);delete K[_.__cacheKey],o.memory.textures--}function te(E){const _=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(_.__webglFramebuffer[K]))for(let se=0;se<_.__webglFramebuffer[K].length;se++)t.deleteFramebuffer(_.__webglFramebuffer[K][se]);else t.deleteFramebuffer(_.__webglFramebuffer[K]);_.__webglDepthbuffer&&t.deleteRenderbuffer(_.__webglDepthbuffer[K])}else{if(Array.isArray(_.__webglFramebuffer))for(let K=0;K<_.__webglFramebuffer.length;K++)t.deleteFramebuffer(_.__webglFramebuffer[K]);else t.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&t.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&t.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let K=0;K<_.__webglColorRenderbuffer.length;K++)_.__webglColorRenderbuffer[K]&&t.deleteRenderbuffer(_.__webglColorRenderbuffer[K]);_.__webglDepthRenderbuffer&&t.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const I=E.textures;for(let K=0,se=I.length;K<se;K++){const $=i.get(I[K]);$.__webglTexture&&(t.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(I[K])}i.remove(E)}let N=0;function k(){N=0}function W(){const E=N;return E>=r.maxTextures&&ze("WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),N+=1,E}function ee(E){const _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function F(E,_){const I=i.get(E);if(E.isVideoTexture&&ce(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&I.__version!==E.version){const K=E.image;if(K===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{re(I,E,_);return}}else E.isExternalTexture&&(I.__webglTexture=E.sourceTexture?E.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,I.__webglTexture,t.TEXTURE0+_)}function B(E,_){const I=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&I.__version!==E.version){re(I,E,_);return}else E.isExternalTexture&&(I.__webglTexture=E.sourceTexture?E.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,I.__webglTexture,t.TEXTURE0+_)}function U(E,_){const I=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&I.__version!==E.version){re(I,E,_);return}n.bindTexture(t.TEXTURE_3D,I.__webglTexture,t.TEXTURE0+_)}function Q(E,_){const I=i.get(E);if(E.isCubeDepthTexture!==!0&&E.version>0&&I.__version!==E.version){O(I,E,_);return}n.bindTexture(t.TEXTURE_CUBE_MAP,I.__webglTexture,t.TEXTURE0+_)}const ne={[Sl]:t.REPEAT,[ri]:t.CLAMP_TO_EDGE,[Ml]:t.MIRRORED_REPEAT},_e={[It]:t.NEAREST,[p0]:t.NEAREST_MIPMAP_NEAREST,[Ns]:t.NEAREST_MIPMAP_LINEAR,[zt]:t.LINEAR,[ga]:t.LINEAR_MIPMAP_NEAREST,[Yi]:t.LINEAR_MIPMAP_LINEAR},Me={[_0]:t.NEVER,[E0]:t.ALWAYS,[x0]:t.LESS,[Nc]:t.LEQUAL,[v0]:t.EQUAL,[Fc]:t.GEQUAL,[S0]:t.GREATER,[M0]:t.NOTEQUAL};function me(E,_){if(_.type===Un&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===zt||_.magFilter===ga||_.magFilter===Ns||_.magFilter===Yi||_.minFilter===zt||_.minFilter===ga||_.minFilter===Ns||_.minFilter===Yi)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(E,t.TEXTURE_WRAP_S,ne[_.wrapS]),t.texParameteri(E,t.TEXTURE_WRAP_T,ne[_.wrapT]),(E===t.TEXTURE_3D||E===t.TEXTURE_2D_ARRAY)&&t.texParameteri(E,t.TEXTURE_WRAP_R,ne[_.wrapR]),t.texParameteri(E,t.TEXTURE_MAG_FILTER,_e[_.magFilter]),t.texParameteri(E,t.TEXTURE_MIN_FILTER,_e[_.minFilter]),_.compareFunction&&(t.texParameteri(E,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(E,t.TEXTURE_COMPARE_FUNC,Me[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===It||_.minFilter!==Ns&&_.minFilter!==Yi||_.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const I=e.get("EXT_texture_filter_anisotropic");t.texParameterf(E,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Ve(E,_){let I=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",D));const K=_.source;let se=u.get(K);se===void 0&&(se={},u.set(K,se));const $=ee(_);if($!==E.__cacheKey){se[$]===void 0&&(se[$]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,I=!0),se[$].usedTimes++;const ye=se[E.__cacheKey];ye!==void 0&&(se[E.__cacheKey].usedTimes--,ye.usedTimes===0&&w(_)),E.__cacheKey=$,E.__webglTexture=se[$].texture}return I}function $e(E,_,I){return Math.floor(Math.floor(E/I)/_)}function Ye(E,_,I,K){const $=E.updateRanges;if($.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,_.width,_.height,I,K,_.data);else{$.sort((pe,ve)=>pe.start-ve.start);let ye=0;for(let pe=1;pe<$.length;pe++){const ve=$[ye],be=$[pe],Re=ve.start+ve.count,Ce=$e(be.start,_.width,4),ke=$e(ve.start,_.width,4);be.start<=Re+1&&Ce===ke&&$e(be.start+be.count-1,_.width,4)===Ce?ve.count=Math.max(ve.count,be.start+be.count-ve.start):(++ye,$[ye]=be)}$.length=ye+1;const ge=t.getParameter(t.UNPACK_ROW_LENGTH),De=t.getParameter(t.UNPACK_SKIP_PIXELS),Ne=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,_.width);for(let pe=0,ve=$.length;pe<ve;pe++){const be=$[pe],Re=Math.floor(be.start/4),Ce=Math.ceil(be.count/4),ke=Re%_.width,G=Math.floor(Re/_.width),Ee=Ce,Se=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,ke),t.pixelStorei(t.UNPACK_SKIP_ROWS,G),n.texSubImage2D(t.TEXTURE_2D,0,ke,G,Ee,Se,I,K,_.data)}E.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,ge),t.pixelStorei(t.UNPACK_SKIP_PIXELS,De),t.pixelStorei(t.UNPACK_SKIP_ROWS,Ne)}}function re(E,_,I){let K=t.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(K=t.TEXTURE_2D_ARRAY),_.isData3DTexture&&(K=t.TEXTURE_3D);const se=Ve(E,_),$=_.source;n.bindTexture(K,E.__webglTexture,t.TEXTURE0+I);const ye=i.get($);if($.version!==ye.__version||se===!0){n.activeTexture(t.TEXTURE0+I);const ge=Qe.getPrimaries(Qe.workingColorSpace),De=_.colorSpace===wi?null:Qe.getPrimaries(_.colorSpace),Ne=_.colorSpace===wi||ge===De?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let pe=v(_.image,!1,r.maxTextureSize);pe=ae(_,pe);const ve=s.convert(_.format,_.colorSpace),be=s.convert(_.type);let Re=A(_.internalFormat,ve,be,_.colorSpace,_.isVideoTexture);me(K,_);let Ce;const ke=_.mipmaps,G=_.isVideoTexture!==!0,Ee=ye.__version===void 0||se===!0,Se=$.dataReady,Le=P(_,pe);if(_.isDepthTexture)Re=b(_.format===Ki,_.type),Ee&&(G?n.texStorage2D(t.TEXTURE_2D,1,Re,pe.width,pe.height):n.texImage2D(t.TEXTURE_2D,0,Re,pe.width,pe.height,0,ve,be,null));else if(_.isDataTexture)if(ke.length>0){G&&Ee&&n.texStorage2D(t.TEXTURE_2D,Le,Re,ke[0].width,ke[0].height);for(let xe=0,oe=ke.length;xe<oe;xe++)Ce=ke[xe],G?Se&&n.texSubImage2D(t.TEXTURE_2D,xe,0,0,Ce.width,Ce.height,ve,be,Ce.data):n.texImage2D(t.TEXTURE_2D,xe,Re,Ce.width,Ce.height,0,ve,be,Ce.data);_.generateMipmaps=!1}else G?(Ee&&n.texStorage2D(t.TEXTURE_2D,Le,Re,pe.width,pe.height),Se&&Ye(_,pe,ve,be)):n.texImage2D(t.TEXTURE_2D,0,Re,pe.width,pe.height,0,ve,be,pe.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){G&&Ee&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Le,Re,ke[0].width,ke[0].height,pe.depth);for(let xe=0,oe=ke.length;xe<oe;xe++)if(Ce=ke[xe],_.format!==Mn)if(ve!==null)if(G){if(Se)if(_.layerUpdates.size>0){const Ie=Af(Ce.width,Ce.height,_.format,_.type);for(const He of _.layerUpdates){const ht=Ce.data.subarray(He*Ie/Ce.data.BYTES_PER_ELEMENT,(He+1)*Ie/Ce.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,xe,0,0,He,Ce.width,Ce.height,1,ve,ht)}_.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,xe,0,0,0,Ce.width,Ce.height,pe.depth,ve,Ce.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,xe,Re,Ce.width,Ce.height,pe.depth,0,Ce.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Se&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,xe,0,0,0,Ce.width,Ce.height,pe.depth,ve,be,Ce.data):n.texImage3D(t.TEXTURE_2D_ARRAY,xe,Re,Ce.width,Ce.height,pe.depth,0,ve,be,Ce.data)}else{G&&Ee&&n.texStorage2D(t.TEXTURE_2D,Le,Re,ke[0].width,ke[0].height);for(let xe=0,oe=ke.length;xe<oe;xe++)Ce=ke[xe],_.format!==Mn?ve!==null?G?Se&&n.compressedTexSubImage2D(t.TEXTURE_2D,xe,0,0,Ce.width,Ce.height,ve,Ce.data):n.compressedTexImage2D(t.TEXTURE_2D,xe,Re,Ce.width,Ce.height,0,Ce.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Se&&n.texSubImage2D(t.TEXTURE_2D,xe,0,0,Ce.width,Ce.height,ve,be,Ce.data):n.texImage2D(t.TEXTURE_2D,xe,Re,Ce.width,Ce.height,0,ve,be,Ce.data)}else if(_.isDataArrayTexture)if(G){if(Ee&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Le,Re,pe.width,pe.height,pe.depth),Se)if(_.layerUpdates.size>0){const xe=Af(pe.width,pe.height,_.format,_.type);for(const oe of _.layerUpdates){const Ie=pe.data.subarray(oe*xe/pe.data.BYTES_PER_ELEMENT,(oe+1)*xe/pe.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,oe,pe.width,pe.height,1,ve,be,Ie)}_.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,ve,be,pe.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Re,pe.width,pe.height,pe.depth,0,ve,be,pe.data);else if(_.isData3DTexture)G?(Ee&&n.texStorage3D(t.TEXTURE_3D,Le,Re,pe.width,pe.height,pe.depth),Se&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,ve,be,pe.data)):n.texImage3D(t.TEXTURE_3D,0,Re,pe.width,pe.height,pe.depth,0,ve,be,pe.data);else if(_.isFramebufferTexture){if(Ee)if(G)n.texStorage2D(t.TEXTURE_2D,Le,Re,pe.width,pe.height);else{let xe=pe.width,oe=pe.height;for(let Ie=0;Ie<Le;Ie++)n.texImage2D(t.TEXTURE_2D,Ie,Re,xe,oe,0,ve,be,null),xe>>=1,oe>>=1}}else if(ke.length>0){if(G&&Ee){const xe=ue(ke[0]);n.texStorage2D(t.TEXTURE_2D,Le,Re,xe.width,xe.height)}for(let xe=0,oe=ke.length;xe<oe;xe++)Ce=ke[xe],G?Se&&n.texSubImage2D(t.TEXTURE_2D,xe,0,0,ve,be,Ce):n.texImage2D(t.TEXTURE_2D,xe,Re,ve,be,Ce);_.generateMipmaps=!1}else if(G){if(Ee){const xe=ue(pe);n.texStorage2D(t.TEXTURE_2D,Le,Re,xe.width,xe.height)}Se&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ve,be,pe)}else n.texImage2D(t.TEXTURE_2D,0,Re,ve,be,pe);m(_)&&p(K),ye.__version=$.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function O(E,_,I){if(_.image.length!==6)return;const K=Ve(E,_),se=_.source;n.bindTexture(t.TEXTURE_CUBE_MAP,E.__webglTexture,t.TEXTURE0+I);const $=i.get(se);if(se.version!==$.__version||K===!0){n.activeTexture(t.TEXTURE0+I);const ye=Qe.getPrimaries(Qe.workingColorSpace),ge=_.colorSpace===wi?null:Qe.getPrimaries(_.colorSpace),De=_.colorSpace===wi||ye===ge?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);const Ne=_.isCompressedTexture||_.image[0].isCompressedTexture,pe=_.image[0]&&_.image[0].isDataTexture,ve=[];for(let oe=0;oe<6;oe++)!Ne&&!pe?ve[oe]=v(_.image[oe],!0,r.maxCubemapSize):ve[oe]=pe?_.image[oe].image:_.image[oe],ve[oe]=ae(_,ve[oe]);const be=ve[0],Re=s.convert(_.format,_.colorSpace),Ce=s.convert(_.type),ke=A(_.internalFormat,Re,Ce,_.colorSpace),G=_.isVideoTexture!==!0,Ee=$.__version===void 0||K===!0,Se=se.dataReady;let Le=P(_,be);me(t.TEXTURE_CUBE_MAP,_);let xe;if(Ne){G&&Ee&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Le,ke,be.width,be.height);for(let oe=0;oe<6;oe++){xe=ve[oe].mipmaps;for(let Ie=0;Ie<xe.length;Ie++){const He=xe[Ie];_.format!==Mn?Re!==null?G?Se&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ie,0,0,He.width,He.height,Re,He.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ie,ke,He.width,He.height,0,He.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ie,0,0,He.width,He.height,Re,Ce,He.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ie,ke,He.width,He.height,0,Re,Ce,He.data)}}}else{if(xe=_.mipmaps,G&&Ee){xe.length>0&&Le++;const oe=ue(ve[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Le,ke,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(pe){G?Se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ve[oe].width,ve[oe].height,Re,Ce,ve[oe].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ke,ve[oe].width,ve[oe].height,0,Re,Ce,ve[oe].data);for(let Ie=0;Ie<xe.length;Ie++){const ht=xe[Ie].image[oe].image;G?Se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ie+1,0,0,ht.width,ht.height,Re,Ce,ht.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ie+1,ke,ht.width,ht.height,0,Re,Ce,ht.data)}}else{G?Se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Re,Ce,ve[oe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ke,Re,Ce,ve[oe]);for(let Ie=0;Ie<xe.length;Ie++){const He=xe[Ie];G?Se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ie+1,0,0,Re,Ce,He.image[oe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ie+1,ke,Re,Ce,He.image[oe])}}}m(_)&&p(t.TEXTURE_CUBE_MAP),$.__version=se.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function Y(E,_,I,K,se,$){const ye=s.convert(I.format,I.colorSpace),ge=s.convert(I.type),De=A(I.internalFormat,ye,ge,I.colorSpace),Ne=i.get(_),pe=i.get(I);if(pe.__renderTarget=_,!Ne.__hasExternalTextures){const ve=Math.max(1,_.width>>$),be=Math.max(1,_.height>>$);se===t.TEXTURE_3D||se===t.TEXTURE_2D_ARRAY?n.texImage3D(se,$,De,ve,be,_.depth,0,ye,ge,null):n.texImage2D(se,$,De,ve,be,0,ye,ge,null)}n.bindFramebuffer(t.FRAMEBUFFER,E),de(_)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,K,se,pe.__webglTexture,0,R(_)):(se===t.TEXTURE_2D||se>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,K,se,pe.__webglTexture,$),n.bindFramebuffer(t.FRAMEBUFFER,null)}function le(E,_,I){if(t.bindRenderbuffer(t.RENDERBUFFER,E),_.depthBuffer){const K=_.depthTexture,se=K&&K.isDepthTexture?K.type:null,$=b(_.stencilBuffer,se),ye=_.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;de(_)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,R(_),$,_.width,_.height):I?t.renderbufferStorageMultisample(t.RENDERBUFFER,R(_),$,_.width,_.height):t.renderbufferStorage(t.RENDERBUFFER,$,_.width,_.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ye,t.RENDERBUFFER,E)}else{const K=_.textures;for(let se=0;se<K.length;se++){const $=K[se],ye=s.convert($.format,$.colorSpace),ge=s.convert($.type),De=A($.internalFormat,ye,ge,$.colorSpace);de(_)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,R(_),De,_.width,_.height):I?t.renderbufferStorageMultisample(t.RENDERBUFFER,R(_),De,_.width,_.height):t.renderbufferStorage(t.RENDERBUFFER,De,_.width,_.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function fe(E,_,I){const K=_.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const se=i.get(_.depthTexture);if(se.__renderTarget=_,(!se.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),K){if(se.__webglInit===void 0&&(se.__webglInit=!0,_.depthTexture.addEventListener("dispose",D)),se.__webglTexture===void 0){se.__webglTexture=t.createTexture(),n.bindTexture(t.TEXTURE_CUBE_MAP,se.__webglTexture),me(t.TEXTURE_CUBE_MAP,_.depthTexture);const Ne=s.convert(_.depthTexture.format),pe=s.convert(_.depthTexture.type);let ve;_.depthTexture.format===hi?ve=t.DEPTH_COMPONENT24:_.depthTexture.format===Ki&&(ve=t.DEPTH24_STENCIL8);for(let be=0;be<6;be++)t.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ve,_.width,_.height,0,Ne,pe,null)}}else F(_.depthTexture,0);const $=se.__webglTexture,ye=R(_),ge=K?t.TEXTURE_CUBE_MAP_POSITIVE_X+I:t.TEXTURE_2D,De=_.depthTexture.format===Ki?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(_.depthTexture.format===hi)de(_)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,De,ge,$,0,ye):t.framebufferTexture2D(t.FRAMEBUFFER,De,ge,$,0);else if(_.depthTexture.format===Ki)de(_)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,De,ge,$,0,ye):t.framebufferTexture2D(t.FRAMEBUFFER,De,ge,$,0);else throw new Error("Unknown depthTexture format")}function V(E){const _=i.get(E),I=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){const K=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),K){const se=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,K.removeEventListener("dispose",se)};K.addEventListener("dispose",se),_.__depthDisposeCallback=se}_.__boundDepthTexture=K}if(E.depthTexture&&!_.__autoAllocateDepthBuffer)if(I)for(let K=0;K<6;K++)fe(_.__webglFramebuffer[K],E,K);else{const K=E.texture.mipmaps;K&&K.length>0?fe(_.__webglFramebuffer[0],E,0):fe(_.__webglFramebuffer,E,0)}else if(I){_.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(n.bindFramebuffer(t.FRAMEBUFFER,_.__webglFramebuffer[K]),_.__webglDepthbuffer[K]===void 0)_.__webglDepthbuffer[K]=t.createRenderbuffer(),le(_.__webglDepthbuffer[K],E,!1);else{const se=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,$=_.__webglDepthbuffer[K];t.bindRenderbuffer(t.RENDERBUFFER,$),t.framebufferRenderbuffer(t.FRAMEBUFFER,se,t.RENDERBUFFER,$)}}else{const K=E.texture.mipmaps;if(K&&K.length>0?n.bindFramebuffer(t.FRAMEBUFFER,_.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=t.createRenderbuffer(),le(_.__webglDepthbuffer,E,!1);else{const se=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,$=_.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,$),t.framebufferRenderbuffer(t.FRAMEBUFFER,se,t.RENDERBUFFER,$)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function S(E,_,I){const K=i.get(E);_!==void 0&&Y(K.__webglFramebuffer,E,E.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),I!==void 0&&V(E)}function T(E){const _=E.texture,I=i.get(E),K=i.get(_);E.addEventListener("dispose",L);const se=E.textures,$=E.isWebGLCubeRenderTarget===!0,ye=se.length>1;if(ye||(K.__webglTexture===void 0&&(K.__webglTexture=t.createTexture()),K.__version=_.version,o.memory.textures++),$){I.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(_.mipmaps&&_.mipmaps.length>0){I.__webglFramebuffer[ge]=[];for(let De=0;De<_.mipmaps.length;De++)I.__webglFramebuffer[ge][De]=t.createFramebuffer()}else I.__webglFramebuffer[ge]=t.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){I.__webglFramebuffer=[];for(let ge=0;ge<_.mipmaps.length;ge++)I.__webglFramebuffer[ge]=t.createFramebuffer()}else I.__webglFramebuffer=t.createFramebuffer();if(ye)for(let ge=0,De=se.length;ge<De;ge++){const Ne=i.get(se[ge]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=t.createTexture(),o.memory.textures++)}if(E.samples>0&&de(E)===!1){I.__webglMultisampledFramebuffer=t.createFramebuffer(),I.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let ge=0;ge<se.length;ge++){const De=se[ge];I.__webglColorRenderbuffer[ge]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,I.__webglColorRenderbuffer[ge]);const Ne=s.convert(De.format,De.colorSpace),pe=s.convert(De.type),ve=A(De.internalFormat,Ne,pe,De.colorSpace,E.isXRRenderTarget===!0),be=R(E);t.renderbufferStorageMultisample(t.RENDERBUFFER,be,ve,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.RENDERBUFFER,I.__webglColorRenderbuffer[ge])}t.bindRenderbuffer(t.RENDERBUFFER,null),E.depthBuffer&&(I.__webglDepthRenderbuffer=t.createRenderbuffer(),le(I.__webglDepthRenderbuffer,E,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if($){n.bindTexture(t.TEXTURE_CUBE_MAP,K.__webglTexture),me(t.TEXTURE_CUBE_MAP,_);for(let ge=0;ge<6;ge++)if(_.mipmaps&&_.mipmaps.length>0)for(let De=0;De<_.mipmaps.length;De++)Y(I.__webglFramebuffer[ge][De],E,_,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De);else Y(I.__webglFramebuffer[ge],E,_,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(_)&&p(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(ye){for(let ge=0,De=se.length;ge<De;ge++){const Ne=se[ge],pe=i.get(Ne);let ve=t.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ve=E.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ve,pe.__webglTexture),me(ve,Ne),Y(I.__webglFramebuffer,E,Ne,t.COLOR_ATTACHMENT0+ge,ve,0),m(Ne)&&p(ve)}n.unbindTexture()}else{let ge=t.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ge=E.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ge,K.__webglTexture),me(ge,_),_.mipmaps&&_.mipmaps.length>0)for(let De=0;De<_.mipmaps.length;De++)Y(I.__webglFramebuffer[De],E,_,t.COLOR_ATTACHMENT0,ge,De);else Y(I.__webglFramebuffer,E,_,t.COLOR_ATTACHMENT0,ge,0);m(_)&&p(ge),n.unbindTexture()}E.depthBuffer&&V(E)}function C(E){const _=E.textures;for(let I=0,K=_.length;I<K;I++){const se=_[I];if(m(se)){const $=M(E),ye=i.get(se).__webglTexture;n.bindTexture($,ye),p($),n.unbindTexture()}}}const z=[],X=[];function J(E){if(E.samples>0){if(de(E)===!1){const _=E.textures,I=E.width,K=E.height;let se=t.COLOR_BUFFER_BIT;const $=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ye=i.get(E),ge=_.length>1;if(ge)for(let Ne=0;Ne<_.length;Ne++)n.bindFramebuffer(t.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ne,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ye.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ne,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer);const De=E.texture.mipmaps;De&&De.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ne=0;Ne<_.length;Ne++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(se|=t.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(se|=t.STENCIL_BUFFER_BIT)),ge){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ye.__webglColorRenderbuffer[Ne]);const pe=i.get(_[Ne]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,pe,0)}t.blitFramebuffer(0,0,I,K,0,0,I,K,se,t.NEAREST),l===!0&&(z.length=0,X.length=0,z.push(t.COLOR_ATTACHMENT0+Ne),E.depthBuffer&&E.resolveDepthBuffer===!1&&(z.push($),X.push($),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,X)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,z))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ge)for(let Ne=0;Ne<_.length;Ne++){n.bindFramebuffer(t.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ne,t.RENDERBUFFER,ye.__webglColorRenderbuffer[Ne]);const pe=i.get(_[Ne]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ye.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ne,t.TEXTURE_2D,pe,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const _=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[_])}}}function R(E){return Math.min(r.maxSamples,E.samples)}function de(E){const _=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ce(E){const _=o.render.frame;f.get(E)!==_&&(f.set(E,_),E.update())}function ae(E,_){const I=E.colorSpace,K=E.format,se=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||I!==Or&&I!==wi&&(Qe.getTransfer(I)===at?(K!==Mn||se!==ln)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",I)),_}function ue(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=k,this.setTexture2D=F,this.setTexture2DArray=B,this.setTexture3D=U,this.setTextureCube=Q,this.rebindTextures=S,this.setupRenderTarget=T,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=V,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=de,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function JE(t,e){function n(i,r=wi){let s;const o=Qe.getTransfer(r);if(i===ln)return t.UNSIGNED_BYTE;if(i===Pc)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Dc)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Od)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Bd)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nd)return t.BYTE;if(i===Fd)return t.SHORT;if(i===vs)return t.UNSIGNED_SHORT;if(i===Cc)return t.INT;if(i===Gn)return t.UNSIGNED_INT;if(i===Un)return t.FLOAT;if(i===fi)return t.HALF_FLOAT;if(i===Vd)return t.ALPHA;if(i===zd)return t.RGB;if(i===Mn)return t.RGBA;if(i===hi)return t.DEPTH_COMPONENT;if(i===Ki)return t.DEPTH_STENCIL;if(i===Gd)return t.RED;if(i===Lc)return t.RED_INTEGER;if(i===Fr)return t.RG;if(i===Ic)return t.RG_INTEGER;if(i===Uc)return t.RGBA_INTEGER;if(i===xo||i===vo||i===So||i===Mo)if(o===at)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===xo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===So)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===xo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===So)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Mo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===El||i===yl||i===bl||i===Tl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===El)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Tl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Al||i===wl||i===Rl||i===Cl||i===Pl||i===Dl||i===Ll)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Al||i===wl)return o===at?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Rl)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Cl)return s.COMPRESSED_R11_EAC;if(i===Pl)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Dl)return s.COMPRESSED_RG11_EAC;if(i===Ll)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Il||i===Ul||i===Nl||i===Fl||i===Ol||i===Bl||i===Vl||i===zl||i===Gl||i===Hl||i===kl||i===Wl||i===Xl||i===ql)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Il)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ul)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nl)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fl)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ol)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bl)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vl)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zl)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gl)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hl)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kl)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wl)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xl)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ql)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yl||i===Kl||i===$l)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Yl)return o===at?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$l)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jl||i===Zl||i===Jl||i===Ql)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===jl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Zl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ql)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ss?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const QE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ey=`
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

}`;class ty{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Jd(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new kn({vertexShader:QE,fragmentShader:ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Pt(new Cs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ny extends Vr{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new ty,p={},M=n.getContextAttributes();let A=null,b=null;const P=[],D=[],L=new et;let x=null;const w=new an;w.viewport=new vt;const te=new an;te.viewport=new vt;const N=[w,te],k=new px;let W=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let O=P[re];return O===void 0&&(O=new ya,P[re]=O),O.getTargetRaySpace()},this.getControllerGrip=function(re){let O=P[re];return O===void 0&&(O=new ya,P[re]=O),O.getGripSpace()},this.getHand=function(re){let O=P[re];return O===void 0&&(O=new ya,P[re]=O),O.getHandSpace()};function F(re){const O=D.indexOf(re.inputSource);if(O===-1)return;const Y=P[O];Y!==void 0&&(Y.update(re.inputSource,re.frame,c||o),Y.dispatchEvent({type:re.type,data:re.inputSource}))}function B(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",U);for(let re=0;re<P.length;re++){const O=D[re];O!==null&&(D[re]=null,P[re].disconnect(O))}W=null,ee=null,m.reset();for(const re in p)delete p[re];e.setRenderTarget(A),d=null,u=null,h=null,r=null,b=null,Ye.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){s=re,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){a=re,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(re){c=re},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,n)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(re){if(r=re,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",B),r.addEventListener("inputsourceschange",U),M.xrCompatible!==!0&&await n.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(L),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,le=null,fe=null;M.depth&&(fe=M.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Y=M.stencil?Ki:hi,le=M.stencil?Ss:Gn);const V={colorFormat:n.RGBA8,depthFormat:fe,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(V),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Bn(u.textureWidth,u.textureHeight,{format:Mn,type:ln,depthTexture:new Es(u.textureWidth,u.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const Y={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,n,Y),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Bn(d.framebufferWidth,d.framebufferHeight,{format:Mn,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ye.setContext(r),Ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function U(re){for(let O=0;O<re.removed.length;O++){const Y=re.removed[O],le=D.indexOf(Y);le>=0&&(D[le]=null,P[le].disconnect(Y))}for(let O=0;O<re.added.length;O++){const Y=re.added[O];let le=D.indexOf(Y);if(le===-1){for(let V=0;V<P.length;V++)if(V>=D.length){D.push(Y),le=V;break}else if(D[V]===null){D[V]=Y,le=V;break}if(le===-1)break}const fe=P[le];fe&&fe.connect(Y)}}const Q=new q,ne=new q;function _e(re,O,Y){Q.setFromMatrixPosition(O.matrixWorld),ne.setFromMatrixPosition(Y.matrixWorld);const le=Q.distanceTo(ne),fe=O.projectionMatrix.elements,V=Y.projectionMatrix.elements,S=fe[14]/(fe[10]-1),T=fe[14]/(fe[10]+1),C=(fe[9]+1)/fe[5],z=(fe[9]-1)/fe[5],X=(fe[8]-1)/fe[0],J=(V[8]+1)/V[0],R=S*X,de=S*J,ce=le/(-X+J),ae=ce*-X;if(O.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(ae),re.translateZ(ce),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),fe[10]===-1)re.projectionMatrix.copy(O.projectionMatrix),re.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{const ue=S+ce,E=T+ce,_=R-ae,I=de+(le-ae),K=C*T/E*ue,se=z*T/E*ue;re.projectionMatrix.makePerspective(_,I,K,se,ue,E),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function Me(re,O){O===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(O.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(r===null)return;let O=re.near,Y=re.far;m.texture!==null&&(m.depthNear>0&&(O=m.depthNear),m.depthFar>0&&(Y=m.depthFar)),k.near=te.near=w.near=O,k.far=te.far=w.far=Y,(W!==k.near||ee!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),W=k.near,ee=k.far),k.layers.mask=re.layers.mask|6,w.layers.mask=k.layers.mask&-5,te.layers.mask=k.layers.mask&-3;const le=re.parent,fe=k.cameras;Me(k,le);for(let V=0;V<fe.length;V++)Me(fe[V],le);fe.length===2?_e(k,w,te):k.projectionMatrix.copy(w.projectionMatrix),me(re,k,le)};function me(re,O,Y){Y===null?re.matrix.copy(O.matrixWorld):(re.matrix.copy(Y.matrixWorld),re.matrix.invert(),re.matrix.multiply(O.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(O.projectionMatrix),re.projectionMatrixInverse.copy(O.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=ec*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(re){l=re,u!==null&&(u.fixedFoveation=re),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=re)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(re){return p[re]};let Ve=null;function $e(re,O){if(f=O.getViewerPose(c||o),g=O,f!==null){const Y=f.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let le=!1;Y.length!==k.cameras.length&&(k.cameras.length=0,le=!0);for(let T=0;T<Y.length;T++){const C=Y[T];let z=null;if(d!==null)z=d.getViewport(C);else{const J=h.getViewSubImage(u,C);z=J.viewport,T===0&&(e.setRenderTargetTextures(b,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(b))}let X=N[T];X===void 0&&(X=new an,X.layers.enable(T),X.viewport=new vt,N[T]=X),X.matrix.fromArray(C.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(C.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(z.x,z.y,z.width,z.height),T===0&&(k.matrix.copy(X.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),le===!0&&k.cameras.push(X)}const fe=r.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=i.getBinding();const T=h.getDepthInformation(Y[0]);T&&T.isValid&&T.texture&&m.init(T,r.renderState)}if(fe&&fe.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let T=0;T<Y.length;T++){const C=Y[T].camera;if(C){let z=p[C];z||(z=new Jd,p[C]=z);const X=h.getCameraImage(C);z.sourceTexture=X}}}}for(let Y=0;Y<P.length;Y++){const le=D[Y],fe=P[Y];le!==null&&fe!==void 0&&fe.update(le,O,c||o)}Ve&&Ve(re,O),O.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:O}),g=null}const Ye=new np;Ye.setAnimationLoop($e),this.setAnimationLoop=function(re){Ve=re},this.dispose=function(){}}}const Gi=new Hn,iy=new mt;function ry(t,e){function n(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Qd(t)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,M,A,b){p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),f(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,A):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=e.get(p),A=M.envMap,b=M.envMapRotation;A&&(m.envMap.value=A,Gi.copy(b),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),m.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(Gi)),m.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=A*.5,p.map&&(m.map.value=p.map,n(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function sy(t,e,n,i){let r={},s={},o=[];const a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,A){const b=A.program;i.uniformBlockBinding(M,b)}function c(M,A){let b=r[M.id];b===void 0&&(g(M),b=f(M),r[M.id]=b,M.addEventListener("dispose",m));const P=A.program;i.updateUBOMapping(M,P);const D=e.render.frame;s[M.id]!==D&&(u(M),s[M.id]=D)}function f(M){const A=h();M.__bindingPointIndex=A;const b=t.createBuffer(),P=M.__size,D=M.usage;return t.bindBuffer(t.UNIFORM_BUFFER,b),t.bufferData(t.UNIFORM_BUFFER,P,D),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,A,b),b}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return nt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const A=r[M.id],b=M.uniforms,P=M.__cache;t.bindBuffer(t.UNIFORM_BUFFER,A);for(let D=0,L=b.length;D<L;D++){const x=Array.isArray(b[D])?b[D]:[b[D]];for(let w=0,te=x.length;w<te;w++){const N=x[w];if(d(N,D,w,P)===!0){const k=N.__offset,W=Array.isArray(N.value)?N.value:[N.value];let ee=0;for(let F=0;F<W.length;F++){const B=W[F],U=v(B);typeof B=="number"||typeof B=="boolean"?(N.__data[0]=B,t.bufferSubData(t.UNIFORM_BUFFER,k+ee,N.__data)):B.isMatrix3?(N.__data[0]=B.elements[0],N.__data[1]=B.elements[1],N.__data[2]=B.elements[2],N.__data[3]=0,N.__data[4]=B.elements[3],N.__data[5]=B.elements[4],N.__data[6]=B.elements[5],N.__data[7]=0,N.__data[8]=B.elements[6],N.__data[9]=B.elements[7],N.__data[10]=B.elements[8],N.__data[11]=0):(B.toArray(N.__data,ee),ee+=U.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,k,N.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function d(M,A,b,P){const D=M.value,L=A+"_"+b;if(P[L]===void 0)return typeof D=="number"||typeof D=="boolean"?P[L]=D:P[L]=D.clone(),!0;{const x=P[L];if(typeof D=="number"||typeof D=="boolean"){if(x!==D)return P[L]=D,!0}else if(x.equals(D)===!1)return x.copy(D),!0}return!1}function g(M){const A=M.uniforms;let b=0;const P=16;for(let L=0,x=A.length;L<x;L++){const w=Array.isArray(A[L])?A[L]:[A[L]];for(let te=0,N=w.length;te<N;te++){const k=w[te],W=Array.isArray(k.value)?k.value:[k.value];for(let ee=0,F=W.length;ee<F;ee++){const B=W[ee],U=v(B),Q=b%P,ne=Q%U.boundary,_e=Q+ne;b+=ne,_e!==0&&P-_e<U.storage&&(b+=P-_e),k.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=b,b+=U.storage}}}const D=b%P;return D>0&&(b+=P-D),M.__size=b,M.__cache={},this}function v(M){const A={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(A.boundary=4,A.storage=4):M.isVector2?(A.boundary=8,A.storage=8):M.isVector3||M.isColor?(A.boundary=16,A.storage=12):M.isVector4?(A.boundary=16,A.storage=16):M.isMatrix3?(A.boundary=48,A.storage=48):M.isMatrix4?(A.boundary=64,A.storage=64):M.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ze("WebGLRenderer: Unsupported uniform value type.",M),A}function m(M){const A=M.target;A.removeEventListener("dispose",m);const b=o.indexOf(A.__bindingPointIndex);o.splice(b,1),t.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function p(){for(const M in r)t.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}const oy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Cn=null;function ay(){return Cn===null&&(Cn=new Y0(oy,16,16,Fr,fi),Cn.name="DFG_LUT",Cn.minFilter=zt,Cn.magFilter=zt,Cn.wrapS=ri,Cn.wrapT=ri,Cn.generateMipmaps=!1,Cn.needsUpdate=!0),Cn}class ly{constructor(e={}){const{canvas:n=b0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ln}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const v=d,m=new Set([Uc,Ic,Lc]),p=new Set([ln,Gn,vs,Ss,Pc,Dc]),M=new Uint32Array(4),A=new Int32Array(4);let b=null,P=null;const D=[],L=[];let x=null;this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let te=!1;this._outputColorSpace=dn;let N=0,k=0,W=null,ee=-1,F=null;const B=new vt,U=new vt;let Q=null;const ne=new Ze(0);let _e=0,Me=n.width,me=n.height,Ve=1,$e=null,Ye=null;const re=new vt(0,0,Me,me),O=new vt(0,0,Me,me);let Y=!1;const le=new zc;let fe=!1,V=!1;const S=new mt,T=new q,C=new vt,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let X=!1;function J(){return W===null?Ve:1}let R=i;function de(y,H){return n.getContext(y,H)}try{const y={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${wc}`),n.addEventListener("webglcontextlost",Ie,!1),n.addEventListener("webglcontextrestored",He,!1),n.addEventListener("webglcontextcreationerror",ht,!1),R===null){const H="webgl2";if(R=de(H,y),R===null)throw de(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw nt("WebGLRenderer: "+y.message),y}let ce,ae,ue,E,_,I,K,se,$,ye,ge,De,Ne,pe,ve,be,Re,Ce,ke,G,Ee,Se,Le;function xe(){ce=new lM(R),ce.init(),Ee=new JE(R,ce),ae=new eM(R,ce,e,Ee),ue=new jE(R,ce),ae.reversedDepthBuffer&&u&&ue.buffers.depth.setReversed(!0),E=new fM(R),_=new FE,I=new ZE(R,ce,ue,_,ae,Ee,E),K=new aM(w),se=new gx(R),Se=new JS(R,se),$=new cM(R,se,E,Se),ye=new dM(R,$,se,Se,E),Ce=new hM(R,ae,I),ve=new tM(_),ge=new NE(w,K,ce,ae,Se,ve),De=new ry(w,_),Ne=new BE,pe=new WE(ce),Re=new ZS(w,K,ue,ye,g,l),be=new $E(w,ye,ae),Le=new sy(R,E,ae,ue),ke=new QS(R,ce,E),G=new uM(R,ce,E),E.programs=ge.programs,w.capabilities=ae,w.extensions=ce,w.properties=_,w.renderLists=Ne,w.shadowMap=be,w.state=ue,w.info=E}xe(),v!==ln&&(x=new mM(v,n.width,n.height,r,s));const oe=new ny(w,R);this.xr=oe,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const y=ce.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=ce.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Ve},this.setPixelRatio=function(y){y!==void 0&&(Ve=y,this.setSize(Me,me,!1))},this.getSize=function(y){return y.set(Me,me)},this.setSize=function(y,H,ie=!0){if(oe.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=y,me=H,n.width=Math.floor(y*Ve),n.height=Math.floor(H*Ve),ie===!0&&(n.style.width=y+"px",n.style.height=H+"px"),x!==null&&x.setSize(n.width,n.height),this.setViewport(0,0,y,H)},this.getDrawingBufferSize=function(y){return y.set(Me*Ve,me*Ve).floor()},this.setDrawingBufferSize=function(y,H,ie){Me=y,me=H,Ve=ie,n.width=Math.floor(y*ie),n.height=Math.floor(H*ie),this.setViewport(0,0,y,H)},this.setEffects=function(y){if(v===ln){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let H=0;H<y.length;H++)if(y[H].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(B)},this.getViewport=function(y){return y.copy(re)},this.setViewport=function(y,H,ie,Z){y.isVector4?re.set(y.x,y.y,y.z,y.w):re.set(y,H,ie,Z),ue.viewport(B.copy(re).multiplyScalar(Ve).round())},this.getScissor=function(y){return y.copy(O)},this.setScissor=function(y,H,ie,Z){y.isVector4?O.set(y.x,y.y,y.z,y.w):O.set(y,H,ie,Z),ue.scissor(U.copy(O).multiplyScalar(Ve).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(y){ue.setScissorTest(Y=y)},this.setOpaqueSort=function(y){$e=y},this.setTransparentSort=function(y){Ye=y},this.getClearColor=function(y){return y.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(y=!0,H=!0,ie=!0){let Z=0;if(y){let j=!1;if(W!==null){const Ae=W.texture.format;j=m.has(Ae)}if(j){const Ae=W.texture.type,Pe=p.has(Ae),we=Re.getClearColor(),Ue=Re.getClearAlpha(),Oe=we.r,We=we.g,je=we.b;Pe?(M[0]=Oe,M[1]=We,M[2]=je,M[3]=Ue,R.clearBufferuiv(R.COLOR,0,M)):(A[0]=Oe,A[1]=We,A[2]=je,A[3]=Ue,R.clearBufferiv(R.COLOR,0,A))}else Z|=R.COLOR_BUFFER_BIT}H&&(Z|=R.DEPTH_BUFFER_BIT),ie&&(Z|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&R.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Ie,!1),n.removeEventListener("webglcontextrestored",He,!1),n.removeEventListener("webglcontextcreationerror",ht,!1),Re.dispose(),Ne.dispose(),pe.dispose(),_.dispose(),K.dispose(),ye.dispose(),Se.dispose(),Le.dispose(),ge.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",qc),oe.removeEventListener("sessionend",Yc),Li.stop()};function Ie(y){y.preventDefault(),Qu("WebGLRenderer: Context Lost."),te=!0}function He(){Qu("WebGLRenderer: Context Restored."),te=!1;const y=E.autoReset,H=be.enabled,ie=be.autoUpdate,Z=be.needsUpdate,j=be.type;xe(),E.autoReset=y,be.enabled=H,be.autoUpdate=ie,be.needsUpdate=Z,be.type=j}function ht(y){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ot(y){const H=y.target;H.removeEventListener("dispose",ot),Wn(H)}function Wn(y){Xn(y),_.remove(y)}function Xn(y){const H=_.get(y).programs;H!==void 0&&(H.forEach(function(ie){ge.releaseProgram(ie)}),y.isShaderMaterial&&ge.releaseShaderCache(y))}this.renderBufferDirect=function(y,H,ie,Z,j,Ae){H===null&&(H=z);const Pe=j.isMesh&&j.matrixWorld.determinant()<0,we=fp(y,H,ie,Z,j);ue.setMaterial(Z,Pe);let Ue=ie.index,Oe=1;if(Z.wireframe===!0){if(Ue=$.getWireframeAttribute(ie),Ue===void 0)return;Oe=2}const We=ie.drawRange,je=ie.attributes.position;let Be=We.start*Oe,ct=(We.start+We.count)*Oe;Ae!==null&&(Be=Math.max(Be,Ae.start*Oe),ct=Math.min(ct,(Ae.start+Ae.count)*Oe)),Ue!==null?(Be=Math.max(Be,0),ct=Math.min(ct,Ue.count)):je!=null&&(Be=Math.max(Be,0),ct=Math.min(ct,je.count));const St=ct-Be;if(St<0||St===1/0)return;Se.setup(j,Z,we,ie,Ue);let _t,ut=ke;if(Ue!==null&&(_t=se.get(Ue),ut=G,ut.setIndex(_t)),j.isMesh)Z.wireframe===!0?(ue.setLineWidth(Z.wireframeLinewidth*J()),ut.setMode(R.LINES)):ut.setMode(R.TRIANGLES);else if(j.isLine){let Nt=Z.linewidth;Nt===void 0&&(Nt=1),ue.setLineWidth(Nt*J()),j.isLineSegments?ut.setMode(R.LINES):j.isLineLoop?ut.setMode(R.LINE_LOOP):ut.setMode(R.LINE_STRIP)}else j.isPoints?ut.setMode(R.POINTS):j.isSprite&&ut.setMode(R.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)No("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))ut.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Nt=j._multiDrawStarts,Fe=j._multiDrawCounts,nn=j._multiDrawCount,tt=Ue?se.get(Ue).bytesPerElement:1,gn=_.get(Z).currentProgram.getUniforms();for(let An=0;An<nn;An++)gn.setValue(R,"_gl_DrawID",An),ut.render(Nt[An]/tt,Fe[An])}else if(j.isInstancedMesh)ut.renderInstances(Be,St,j.count);else if(ie.isInstancedBufferGeometry){const Nt=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Fe=Math.min(ie.instanceCount,Nt);ut.renderInstances(Be,St,Fe)}else ut.render(Be,St)};function Xc(y,H,ie){y.transparent===!0&&y.side===ni&&y.forceSinglePass===!1?(y.side=tn,y.needsUpdate=!0,Ds(y,H,ie),y.side=Di,y.needsUpdate=!0,Ds(y,H,ie),y.side=ni):Ds(y,H,ie)}this.compile=function(y,H,ie=null){ie===null&&(ie=y),P=pe.get(ie),P.init(H),L.push(P),ie.traverseVisible(function(j){j.isLight&&j.layers.test(H.layers)&&(P.pushLight(j),j.castShadow&&P.pushShadow(j))}),y!==ie&&y.traverseVisible(function(j){j.isLight&&j.layers.test(H.layers)&&(P.pushLight(j),j.castShadow&&P.pushShadow(j))}),P.setupLights();const Z=new Set;return y.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Ae=j.material;if(Ae)if(Array.isArray(Ae))for(let Pe=0;Pe<Ae.length;Pe++){const we=Ae[Pe];Xc(we,ie,j),Z.add(we)}else Xc(Ae,ie,j),Z.add(Ae)}),P=L.pop(),Z},this.compileAsync=function(y,H,ie=null){const Z=this.compile(y,H,ie);return new Promise(j=>{function Ae(){if(Z.forEach(function(Pe){_.get(Pe).currentProgram.isReady()&&Z.delete(Pe)}),Z.size===0){j(y);return}setTimeout(Ae,10)}ce.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Jo=null;function up(y){Jo&&Jo(y)}function qc(){Li.stop()}function Yc(){Li.start()}const Li=new np;Li.setAnimationLoop(up),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(y){Jo=y,oe.setAnimationLoop(y),y===null?Li.stop():Li.start()},oe.addEventListener("sessionstart",qc),oe.addEventListener("sessionend",Yc),this.render=function(y,H){if(H!==void 0&&H.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(te===!0)return;const ie=oe.enabled===!0&&oe.isPresenting===!0,Z=x!==null&&(W===null||ie)&&x.begin(w,W);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(x===null||x.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(H),H=oe.getCamera()),y.isScene===!0&&y.onBeforeRender(w,y,H,W),P=pe.get(y,L.length),P.init(H),L.push(P),S.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),le.setFromProjectionMatrix(S,Nn,H.reversedDepth),V=this.localClippingEnabled,fe=ve.init(this.clippingPlanes,V),b=Ne.get(y,D.length),b.init(),D.push(b),oe.enabled===!0&&oe.isPresenting===!0){const Pe=w.xr.getDepthSensingMesh();Pe!==null&&Qo(Pe,H,-1/0,w.sortObjects)}Qo(y,H,0,w.sortObjects),b.finish(),w.sortObjects===!0&&b.sort($e,Ye),X=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,X&&Re.addToRenderList(b,y),this.info.render.frame++,fe===!0&&ve.beginShadows();const j=P.state.shadowsArray;if(be.render(j,y,H),fe===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Z&&x.hasRenderPass())===!1){const Pe=b.opaque,we=b.transmissive;if(P.setupLights(),H.isArrayCamera){const Ue=H.cameras;if(we.length>0)for(let Oe=0,We=Ue.length;Oe<We;Oe++){const je=Ue[Oe];$c(Pe,we,y,je)}X&&Re.render(y);for(let Oe=0,We=Ue.length;Oe<We;Oe++){const je=Ue[Oe];Kc(b,y,je,je.viewport)}}else we.length>0&&$c(Pe,we,y,H),X&&Re.render(y),Kc(b,y,H)}W!==null&&k===0&&(I.updateMultisampleRenderTarget(W),I.updateRenderTargetMipmap(W)),Z&&x.end(w),y.isScene===!0&&y.onAfterRender(w,y,H),Se.resetDefaultState(),ee=-1,F=null,L.pop(),L.length>0?(P=L[L.length-1],fe===!0&&ve.setGlobalState(w.clippingPlanes,P.state.camera)):P=null,D.pop(),D.length>0?b=D[D.length-1]:b=null};function Qo(y,H,ie,Z){if(y.visible===!1)return;if(y.layers.test(H.layers)){if(y.isGroup)ie=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(H);else if(y.isLight)P.pushLight(y),y.castShadow&&P.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||le.intersectsSprite(y)){Z&&C.setFromMatrixPosition(y.matrixWorld).applyMatrix4(S);const Pe=ye.update(y),we=y.material;we.visible&&b.push(y,Pe,we,ie,C.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||le.intersectsObject(y))){const Pe=ye.update(y),we=y.material;if(Z&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),C.copy(y.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),C.copy(Pe.boundingSphere.center)),C.applyMatrix4(y.matrixWorld).applyMatrix4(S)),Array.isArray(we)){const Ue=Pe.groups;for(let Oe=0,We=Ue.length;Oe<We;Oe++){const je=Ue[Oe],Be=we[je.materialIndex];Be&&Be.visible&&b.push(y,Pe,Be,ie,C.z,je)}}else we.visible&&b.push(y,Pe,we,ie,C.z,null)}}const Ae=y.children;for(let Pe=0,we=Ae.length;Pe<we;Pe++)Qo(Ae[Pe],H,ie,Z)}function Kc(y,H,ie,Z){const{opaque:j,transmissive:Ae,transparent:Pe}=y;P.setupLightsView(ie),fe===!0&&ve.setGlobalState(w.clippingPlanes,ie),Z&&ue.viewport(B.copy(Z)),j.length>0&&Ps(j,H,ie),Ae.length>0&&Ps(Ae,H,ie),Pe.length>0&&Ps(Pe,H,ie),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function $c(y,H,ie,Z){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[Z.id]===void 0){const Be=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[Z.id]=new Bn(1,1,{generateMipmaps:!0,type:Be?fi:ln,minFilter:Yi,samples:Math.max(4,ae.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}const Ae=P.state.transmissionRenderTarget[Z.id],Pe=Z.viewport||B;Ae.setSize(Pe.z*w.transmissionResolutionScale,Pe.w*w.transmissionResolutionScale);const we=w.getRenderTarget(),Ue=w.getActiveCubeFace(),Oe=w.getActiveMipmapLevel();w.setRenderTarget(Ae),w.getClearColor(ne),_e=w.getClearAlpha(),_e<1&&w.setClearColor(16777215,.5),w.clear(),X&&Re.render(ie);const We=w.toneMapping;w.toneMapping=On;const je=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),P.setupLightsView(Z),fe===!0&&ve.setGlobalState(w.clippingPlanes,Z),Ps(y,ie,Z),I.updateMultisampleRenderTarget(Ae),I.updateRenderTargetMipmap(Ae),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let ct=0,St=H.length;ct<St;ct++){const _t=H[ct],{object:ut,geometry:Nt,material:Fe,group:nn}=_t;if(Fe.side===ni&&ut.layers.test(Z.layers)){const tt=Fe.side;Fe.side=tn,Fe.needsUpdate=!0,jc(ut,ie,Z,Nt,Fe,nn),Fe.side=tt,Fe.needsUpdate=!0,Be=!0}}Be===!0&&(I.updateMultisampleRenderTarget(Ae),I.updateRenderTargetMipmap(Ae))}w.setRenderTarget(we,Ue,Oe),w.setClearColor(ne,_e),je!==void 0&&(Z.viewport=je),w.toneMapping=We}function Ps(y,H,ie){const Z=H.isScene===!0?H.overrideMaterial:null;for(let j=0,Ae=y.length;j<Ae;j++){const Pe=y[j],{object:we,geometry:Ue,group:Oe}=Pe;let We=Pe.material;We.allowOverride===!0&&Z!==null&&(We=Z),we.layers.test(ie.layers)&&jc(we,H,ie,Ue,We,Oe)}}function jc(y,H,ie,Z,j,Ae){y.onBeforeRender(w,H,ie,Z,j,Ae),y.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),j.onBeforeRender(w,H,ie,Z,y,Ae),j.transparent===!0&&j.side===ni&&j.forceSinglePass===!1?(j.side=tn,j.needsUpdate=!0,w.renderBufferDirect(ie,H,Z,j,y,Ae),j.side=Di,j.needsUpdate=!0,w.renderBufferDirect(ie,H,Z,j,y,Ae),j.side=ni):w.renderBufferDirect(ie,H,Z,j,y,Ae),y.onAfterRender(w,H,ie,Z,j,Ae)}function Ds(y,H,ie){H.isScene!==!0&&(H=z);const Z=_.get(y),j=P.state.lights,Ae=P.state.shadowsArray,Pe=j.state.version,we=ge.getParameters(y,j.state,Ae,H,ie),Ue=ge.getProgramCacheKey(we);let Oe=Z.programs;Z.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?H.environment:null,Z.fog=H.fog;const We=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;Z.envMap=K.get(y.envMap||Z.environment,We),Z.envMapRotation=Z.environment!==null&&y.envMap===null?H.environmentRotation:y.envMapRotation,Oe===void 0&&(y.addEventListener("dispose",ot),Oe=new Map,Z.programs=Oe);let je=Oe.get(Ue);if(je!==void 0){if(Z.currentProgram===je&&Z.lightsStateVersion===Pe)return Jc(y,we),je}else we.uniforms=ge.getUniforms(y),y.onBeforeCompile(we,w),je=ge.acquireProgram(we,Ue),Oe.set(Ue,je),Z.uniforms=we.uniforms;const Be=Z.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Be.clippingPlanes=ve.uniform),Jc(y,we),Z.needsLights=dp(y),Z.lightsStateVersion=Pe,Z.needsLights&&(Be.ambientLightColor.value=j.state.ambient,Be.lightProbe.value=j.state.probe,Be.directionalLights.value=j.state.directional,Be.directionalLightShadows.value=j.state.directionalShadow,Be.spotLights.value=j.state.spot,Be.spotLightShadows.value=j.state.spotShadow,Be.rectAreaLights.value=j.state.rectArea,Be.ltc_1.value=j.state.rectAreaLTC1,Be.ltc_2.value=j.state.rectAreaLTC2,Be.pointLights.value=j.state.point,Be.pointLightShadows.value=j.state.pointShadow,Be.hemisphereLights.value=j.state.hemi,Be.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Be.spotLightMatrix.value=j.state.spotLightMatrix,Be.spotLightMap.value=j.state.spotLightMap,Be.pointShadowMatrix.value=j.state.pointShadowMatrix),Z.currentProgram=je,Z.uniformsList=null,je}function Zc(y){if(y.uniformsList===null){const H=y.currentProgram.getUniforms();y.uniformsList=yo.seqWithValue(H.seq,y.uniforms)}return y.uniformsList}function Jc(y,H){const ie=_.get(y);ie.outputColorSpace=H.outputColorSpace,ie.batching=H.batching,ie.batchingColor=H.batchingColor,ie.instancing=H.instancing,ie.instancingColor=H.instancingColor,ie.instancingMorph=H.instancingMorph,ie.skinning=H.skinning,ie.morphTargets=H.morphTargets,ie.morphNormals=H.morphNormals,ie.morphColors=H.morphColors,ie.morphTargetsCount=H.morphTargetsCount,ie.numClippingPlanes=H.numClippingPlanes,ie.numIntersection=H.numClipIntersection,ie.vertexAlphas=H.vertexAlphas,ie.vertexTangents=H.vertexTangents,ie.toneMapping=H.toneMapping}function fp(y,H,ie,Z,j){H.isScene!==!0&&(H=z),I.resetTextureUnits();const Ae=H.fog,Pe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?H.environment:null,we=W===null?w.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Or,Ue=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Oe=K.get(Z.envMap||Pe,Ue),We=Z.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,je=!!ie.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Be=!!ie.morphAttributes.position,ct=!!ie.morphAttributes.normal,St=!!ie.morphAttributes.color;let _t=On;Z.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(_t=w.toneMapping);const ut=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Nt=ut!==void 0?ut.length:0,Fe=_.get(Z),nn=P.state.lights;if(fe===!0&&(V===!0||y!==F)){const Rt=y===F&&Z.id===ee;ve.setState(Z,y,Rt)}let tt=!1;Z.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==nn.state.version||Fe.outputColorSpace!==we||j.isBatchedMesh&&Fe.batching===!1||!j.isBatchedMesh&&Fe.batching===!0||j.isBatchedMesh&&Fe.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Fe.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Fe.instancing===!1||!j.isInstancedMesh&&Fe.instancing===!0||j.isSkinnedMesh&&Fe.skinning===!1||!j.isSkinnedMesh&&Fe.skinning===!0||j.isInstancedMesh&&Fe.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Fe.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Fe.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Fe.instancingMorph===!1&&j.morphTexture!==null||Fe.envMap!==Oe||Z.fog===!0&&Fe.fog!==Ae||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==ve.numPlanes||Fe.numIntersection!==ve.numIntersection)||Fe.vertexAlphas!==We||Fe.vertexTangents!==je||Fe.morphTargets!==Be||Fe.morphNormals!==ct||Fe.morphColors!==St||Fe.toneMapping!==_t||Fe.morphTargetsCount!==Nt)&&(tt=!0):(tt=!0,Fe.__version=Z.version);let gn=Fe.currentProgram;tt===!0&&(gn=Ds(Z,H,j));let An=!1,Ii=!1,er=!1;const ft=gn.getUniforms(),Lt=Fe.uniforms;if(ue.useProgram(gn.program)&&(An=!0,Ii=!0,er=!0),Z.id!==ee&&(ee=Z.id,Ii=!0),An||F!==y){ue.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ft.setValue(R,"projectionMatrix",y.projectionMatrix),ft.setValue(R,"viewMatrix",y.matrixWorldInverse);const mi=ft.map.cameraPosition;mi!==void 0&&mi.setValue(R,T.setFromMatrixPosition(y.matrixWorld)),ae.logarithmicDepthBuffer&&ft.setValue(R,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ft.setValue(R,"isOrthographic",y.isOrthographicCamera===!0),F!==y&&(F=y,Ii=!0,er=!0)}if(Fe.needsLights&&(nn.state.directionalShadowMap.length>0&&ft.setValue(R,"directionalShadowMap",nn.state.directionalShadowMap,I),nn.state.spotShadowMap.length>0&&ft.setValue(R,"spotShadowMap",nn.state.spotShadowMap,I),nn.state.pointShadowMap.length>0&&ft.setValue(R,"pointShadowMap",nn.state.pointShadowMap,I)),j.isSkinnedMesh){ft.setOptional(R,j,"bindMatrix"),ft.setOptional(R,j,"bindMatrixInverse");const Rt=j.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),ft.setValue(R,"boneTexture",Rt.boneTexture,I))}j.isBatchedMesh&&(ft.setOptional(R,j,"batchingTexture"),ft.setValue(R,"batchingTexture",j._matricesTexture,I),ft.setOptional(R,j,"batchingIdTexture"),ft.setValue(R,"batchingIdTexture",j._indirectTexture,I),ft.setOptional(R,j,"batchingColorTexture"),j._colorsTexture!==null&&ft.setValue(R,"batchingColorTexture",j._colorsTexture,I));const pi=ie.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&Ce.update(j,ie,gn),(Ii||Fe.receiveShadow!==j.receiveShadow)&&(Fe.receiveShadow=j.receiveShadow,ft.setValue(R,"receiveShadow",j.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&H.environment!==null&&(Lt.envMapIntensity.value=H.environmentIntensity),Lt.dfgLUT!==void 0&&(Lt.dfgLUT.value=ay()),Ii&&(ft.setValue(R,"toneMappingExposure",w.toneMappingExposure),Fe.needsLights&&hp(Lt,er),Ae&&Z.fog===!0&&De.refreshFogUniforms(Lt,Ae),De.refreshMaterialUniforms(Lt,Z,Ve,me,P.state.transmissionRenderTarget[y.id]),yo.upload(R,Zc(Fe),Lt,I)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(yo.upload(R,Zc(Fe),Lt,I),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ft.setValue(R,"center",j.center),ft.setValue(R,"modelViewMatrix",j.modelViewMatrix),ft.setValue(R,"normalMatrix",j.normalMatrix),ft.setValue(R,"modelMatrix",j.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Rt=Z.uniformsGroups;for(let mi=0,tr=Rt.length;mi<tr;mi++){const Qc=Rt[mi];Le.update(Qc,gn),Le.bind(Qc,gn)}}return gn}function hp(y,H){y.ambientLightColor.needsUpdate=H,y.lightProbe.needsUpdate=H,y.directionalLights.needsUpdate=H,y.directionalLightShadows.needsUpdate=H,y.pointLights.needsUpdate=H,y.pointLightShadows.needsUpdate=H,y.spotLights.needsUpdate=H,y.spotLightShadows.needsUpdate=H,y.rectAreaLights.needsUpdate=H,y.hemisphereLights.needsUpdate=H}function dp(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(y,H,ie){const Z=_.get(y);Z.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),_.get(y.texture).__webglTexture=H,_.get(y.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ie,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,H){const ie=_.get(y);ie.__webglFramebuffer=H,ie.__useDefaultFramebuffer=H===void 0};const pp=R.createFramebuffer();this.setRenderTarget=function(y,H=0,ie=0){W=y,N=H,k=ie;let Z=null,j=!1,Ae=!1;if(y){const we=_.get(y);if(we.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(R.FRAMEBUFFER,we.__webglFramebuffer),B.copy(y.viewport),U.copy(y.scissor),Q=y.scissorTest,ue.viewport(B),ue.scissor(U),ue.setScissorTest(Q),ee=-1;return}else if(we.__webglFramebuffer===void 0)I.setupRenderTarget(y);else if(we.__hasExternalTextures)I.rebindTextures(y,_.get(y.texture).__webglTexture,_.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const We=y.depthTexture;if(we.__boundDepthTexture!==We){if(We!==null&&_.has(We)&&(y.width!==We.image.width||y.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(y)}}const Ue=y.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ae=!0);const Oe=_.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Oe[H])?Z=Oe[H][ie]:Z=Oe[H],j=!0):y.samples>0&&I.useMultisampledRTT(y)===!1?Z=_.get(y).__webglMultisampledFramebuffer:Array.isArray(Oe)?Z=Oe[ie]:Z=Oe,B.copy(y.viewport),U.copy(y.scissor),Q=y.scissorTest}else B.copy(re).multiplyScalar(Ve).floor(),U.copy(O).multiplyScalar(Ve).floor(),Q=Y;if(ie!==0&&(Z=pp),ue.bindFramebuffer(R.FRAMEBUFFER,Z)&&ue.drawBuffers(y,Z),ue.viewport(B),ue.scissor(U),ue.setScissorTest(Q),j){const we=_.get(y.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+H,we.__webglTexture,ie)}else if(Ae){const we=H;for(let Ue=0;Ue<y.textures.length;Ue++){const Oe=_.get(y.textures[Ue]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Ue,Oe.__webglTexture,ie,we)}}else if(y!==null&&ie!==0){const we=_.get(y.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,we.__webglTexture,ie)}ee=-1},this.readRenderTargetPixels=function(y,H,ie,Z,j,Ae,Pe,we=0){if(!(y&&y.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=_.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ue=Ue[Pe]),Ue){ue.bindFramebuffer(R.FRAMEBUFFER,Ue);try{const Oe=y.textures[we],We=Oe.format,je=Oe.type;if(y.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+we),!ae.textureFormatReadable(We)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(je)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=y.width-Z&&ie>=0&&ie<=y.height-j&&R.readPixels(H,ie,Z,j,Ee.convert(We),Ee.convert(je),Ae)}finally{const Oe=W!==null?_.get(W).__webglFramebuffer:null;ue.bindFramebuffer(R.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(y,H,ie,Z,j,Ae,Pe,we=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=_.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ue=Ue[Pe]),Ue)if(H>=0&&H<=y.width-Z&&ie>=0&&ie<=y.height-j){ue.bindFramebuffer(R.FRAMEBUFFER,Ue);const Oe=y.textures[we],We=Oe.format,je=Oe.type;if(y.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+we),!ae.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Be=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Be),R.bufferData(R.PIXEL_PACK_BUFFER,Ae.byteLength,R.STREAM_READ),R.readPixels(H,ie,Z,j,Ee.convert(We),Ee.convert(je),0);const ct=W!==null?_.get(W).__webglFramebuffer:null;ue.bindFramebuffer(R.FRAMEBUFFER,ct);const St=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await T0(R,St,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Be),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Ae),R.deleteBuffer(Be),R.deleteSync(St),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,H=null,ie=0){const Z=Math.pow(2,-ie),j=Math.floor(y.image.width*Z),Ae=Math.floor(y.image.height*Z),Pe=H!==null?H.x:0,we=H!==null?H.y:0;I.setTexture2D(y,0),R.copyTexSubImage2D(R.TEXTURE_2D,ie,0,0,Pe,we,j,Ae),ue.unbindTexture()};const mp=R.createFramebuffer(),gp=R.createFramebuffer();this.copyTextureToTexture=function(y,H,ie=null,Z=null,j=0,Ae=0){let Pe,we,Ue,Oe,We,je,Be,ct,St;const _t=y.isCompressedTexture?y.mipmaps[Ae]:y.image;if(ie!==null)Pe=ie.max.x-ie.min.x,we=ie.max.y-ie.min.y,Ue=ie.isBox3?ie.max.z-ie.min.z:1,Oe=ie.min.x,We=ie.min.y,je=ie.isBox3?ie.min.z:0;else{const Lt=Math.pow(2,-j);Pe=Math.floor(_t.width*Lt),we=Math.floor(_t.height*Lt),y.isDataArrayTexture?Ue=_t.depth:y.isData3DTexture?Ue=Math.floor(_t.depth*Lt):Ue=1,Oe=0,We=0,je=0}Z!==null?(Be=Z.x,ct=Z.y,St=Z.z):(Be=0,ct=0,St=0);const ut=Ee.convert(H.format),Nt=Ee.convert(H.type);let Fe;H.isData3DTexture?(I.setTexture3D(H,0),Fe=R.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(I.setTexture2DArray(H,0),Fe=R.TEXTURE_2D_ARRAY):(I.setTexture2D(H,0),Fe=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,H.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,H.unpackAlignment);const nn=R.getParameter(R.UNPACK_ROW_LENGTH),tt=R.getParameter(R.UNPACK_IMAGE_HEIGHT),gn=R.getParameter(R.UNPACK_SKIP_PIXELS),An=R.getParameter(R.UNPACK_SKIP_ROWS),Ii=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,_t.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,_t.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Oe),R.pixelStorei(R.UNPACK_SKIP_ROWS,We),R.pixelStorei(R.UNPACK_SKIP_IMAGES,je);const er=y.isDataArrayTexture||y.isData3DTexture,ft=H.isDataArrayTexture||H.isData3DTexture;if(y.isDepthTexture){const Lt=_.get(y),pi=_.get(H),Rt=_.get(Lt.__renderTarget),mi=_.get(pi.__renderTarget);ue.bindFramebuffer(R.READ_FRAMEBUFFER,Rt.__webglFramebuffer),ue.bindFramebuffer(R.DRAW_FRAMEBUFFER,mi.__webglFramebuffer);for(let tr=0;tr<Ue;tr++)er&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,_.get(y).__webglTexture,j,je+tr),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,_.get(H).__webglTexture,Ae,St+tr)),R.blitFramebuffer(Oe,We,Pe,we,Be,ct,Pe,we,R.DEPTH_BUFFER_BIT,R.NEAREST);ue.bindFramebuffer(R.READ_FRAMEBUFFER,null),ue.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(j!==0||y.isRenderTargetTexture||_.has(y)){const Lt=_.get(y),pi=_.get(H);ue.bindFramebuffer(R.READ_FRAMEBUFFER,mp),ue.bindFramebuffer(R.DRAW_FRAMEBUFFER,gp);for(let Rt=0;Rt<Ue;Rt++)er?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Lt.__webglTexture,j,je+Rt):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Lt.__webglTexture,j),ft?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,pi.__webglTexture,Ae,St+Rt):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,pi.__webglTexture,Ae),j!==0?R.blitFramebuffer(Oe,We,Pe,we,Be,ct,Pe,we,R.COLOR_BUFFER_BIT,R.NEAREST):ft?R.copyTexSubImage3D(Fe,Ae,Be,ct,St+Rt,Oe,We,Pe,we):R.copyTexSubImage2D(Fe,Ae,Be,ct,Oe,We,Pe,we);ue.bindFramebuffer(R.READ_FRAMEBUFFER,null),ue.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else ft?y.isDataTexture||y.isData3DTexture?R.texSubImage3D(Fe,Ae,Be,ct,St,Pe,we,Ue,ut,Nt,_t.data):H.isCompressedArrayTexture?R.compressedTexSubImage3D(Fe,Ae,Be,ct,St,Pe,we,Ue,ut,_t.data):R.texSubImage3D(Fe,Ae,Be,ct,St,Pe,we,Ue,ut,Nt,_t):y.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Ae,Be,ct,Pe,we,ut,Nt,_t.data):y.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Ae,Be,ct,_t.width,_t.height,ut,_t.data):R.texSubImage2D(R.TEXTURE_2D,Ae,Be,ct,Pe,we,ut,Nt,_t);R.pixelStorei(R.UNPACK_ROW_LENGTH,nn),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,tt),R.pixelStorei(R.UNPACK_SKIP_PIXELS,gn),R.pixelStorei(R.UNPACK_SKIP_ROWS,An),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ii),Ae===0&&H.generateMipmaps&&R.generateMipmap(Fe),ue.unbindTexture()},this.initRenderTarget=function(y){_.get(y).__webglFramebuffer===void 0&&I.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?I.setTextureCube(y,0):y.isData3DTexture?I.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?I.setTexture2DArray(y,0):I.setTexture2D(y,0),ue.unbindTexture()},this.resetState=function(){N=0,k=0,W=null,ue.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),n.unpackColorSpace=Qe._getUnpackColorSpace()}}const jf=1.12,Zf=1.12,Jf=1.04,cy=-10,uy={__name:"GameScene",props:{game:{type:Object,required:!0},state:{type:Object,required:!1,default:null}},setup(t){const e=t,n=bo(null),i=bo(null);let r,s,o,a,l,c,f,h,u=0,d,g=0;const v=typeof window.__drainVirtualTimePending=="function",m=new Map,p=new q(0,0,0);function M(F,B){return new q((B-4.5)*1.08,cy+(19.5-F)*1.03,0)}function A(F){const B={solid:{color:13673579,emissive:2496013,roughness:.84,metalness:.06},packed:{color:12357984,emissive:1905163,roughness:.92,metalness:.04},eroding:{color:14781780,emissive:9124372,roughness:.55,metalness:.03},consumed:{color:9430231,emissive:3448720,roughness:.28,metalness:.18},active:{color:15982004,emissive:3899256,roughness:.52,metalness:.08},ghost:{color:8185810,emissive:1062452,roughness:.4,metalness:.08}},U=B[F]||B.solid;return new pr({color:U.color,emissive:U.emissive,roughness:U.roughness,metalness:U.metalness,transparent:F==="ghost",opacity:F==="ghost"?.18:1})}function b(){const F=new ii,B=new pr({color:15780223,roughness:1,metalness:0}),U=new Sn(.36,.36,.36);return[[-.18,-.2,-.14],[.16,-.08,.12],[-.08,.12,.06],[.18,.18,-.08]].forEach(([ne,_e,Me])=>{const me=new Pt(U,B);me.position.set(ne,_e,Me),me.castShadow=!0,me.receiveShadow=!0,F.add(me)}),F}function P(F){let B;if(F==="sand")B=b();else{const U=F==="packed"?.72:Zf,Q=new Sn(jf,U,Jf),ne=new Pt(Q,A(F));ne.castShadow=!0,ne.receiveShadow=!0,B=ne}return B.userData.kind=F,B.userData.target=new q,B.userData.phase=Math.random()*Math.PI*2,B}function D(F,B,U){const Q=`${F}:${B}`,ne=m.get(Q);ne&&l.remove(ne);const _e=P(U);_e.position.copy(M(F,B)),_e.userData.target.copy(M(F,B)),m.set(Q,_e),l.add(_e)}function L(F){const B=new Set;for(let U=0;U<F.board.length;U+=1)for(let Q=0;Q<F.board[U].length;Q+=1){const ne=F.board[U][Q];if(!ne)continue;const _e=`${U}:${Q}`;B.add(_e);const Me=M(U,Q),me=m.get(_e);!me||me.userData.kind!==ne?D(U,Q,ne):me.userData.target.copy(Me)}Array.from(m.entries()).forEach(([U,Q])=>{B.has(U)||(l.remove(Q),m.delete(U))})}function x(F,B,U,Q){if(F.clear(),!B)return;const ne=Q==="ghost"?"ghost":"active",_e=new Sn(jf,Zf,Jf),Me=new tx(_e);B.matrix.forEach(($e,Ye)=>{$e.forEach((re,O)=>{if(!re)return;const Y=new Pt(_e,A(ne));if(Y.position.set(O*1.08,-Ye*1.03,0),Y.castShadow=Q!=="ghost",Y.receiveShadow=!0,F.add(Y),Q==="active"){const le=new J0(Me,new $d({color:10349019,transparent:!0,opacity:.35}));le.position.copy(Y.position),F.add(le)}})});const me=U??B.y,Ve=M(me,B.x);F.userData.target=Ve}function w(){a=new ii,l=new ii,c=new ii,f=new ii;const F=new Pt(new Sn(12.6,22.2,1.4),new pr({color:7423528,emissive:1707528,roughness:.92,metalness:.02}));F.position.set(0,0,-1.55),F.receiveShadow=!0,a.add(F);const B=new Pt(new Cs(10.9,21),new Fo({color:15186808,transparent:!0,opacity:.18}));B.position.set(0,0,-.74),a.add(B);const U=new pr({color:4400409,roughness:.86,metalness:.05});[{size:[13.8,.9,1.6],pos:[0,11.7,-.2]},{size:[13.8,.9,1.6],pos:[0,-11.7,-.2]},{size:[.9,23.4,1.6],pos:[-6.95,0,-.2]},{size:[.9,23.4,1.6],pos:[6.95,0,-.2]}].forEach(O=>{const Y=new Pt(new Sn(...O.size),U);Y.position.set(...O.pos),Y.castShadow=!0,Y.receiveShadow=!0,a.add(Y)});const ne=new Pt(new Gc(20,48),new pr({color:6371618,roughness:.96,metalness:0}));ne.rotation.x=-Math.PI/2,ne.position.set(0,-12.9,4),ne.receiveShadow=!0,s.add(ne);const _e=new Hc(.55,.78,18,8),Me=new pr({color:5582877,roughness:.92,metalness:.05});[-10,-7.8,7.8,10].forEach(O=>{const Y=new Pt(_e,Me);Y.position.set(O,-2.5,-6.2),Y.castShadow=!0,Y.receiveShadow=!0,s.add(Y)});const me=new Sn(.16,.7,.08),Ve=new Fo({color:7596760,transparent:!0,opacity:.9});for(let O=0;O<6;O+=1){const Y=new Pt(me,Ve);Y.position.set(-5.8+O*2.25,11.3,.58),a.add(Y)}const $e=120,Ye=new Kt,re=new Float32Array($e*3);for(let O=0;O<$e;O+=1)re[O*3]=(Math.random()-.5)*24,re[O*3+1]=(Math.random()-.1)*22,re[O*3+2]=Math.random()*10-4;Ye.setAttribute("position",new yn(re,3)),h=new Q0(Ye,new jd({color:15320971,size:.09,transparent:!0,opacity:.42})),s.add(h),a.add(l),a.add(f),a.add(c),s.add(a)}function te(){if(!r||!n.value)return;const F=n.value.clientWidth,B=n.value.clientHeight;r.setSize(F,B,!1),o.aspect=F/B,o.updateProjectionMatrix()}function N(F){g||(g=F);const B=Math.min(40,F-g||16);g=F,v||e.game.advanceTime(B);const U=e.game.getRawState();L(U),x(c,U.activePiece,U.activePiece?.y,"active"),x(f,U.activePiece,U.ghostY,"ghost");const Q=c.userData.target||new q;p.lerp(Q,.24),c.position.copy(p),f.position.copy(f.userData.target||new q),m.forEach(ne=>{ne.position.lerp(ne.userData.target,.28),ne.userData.kind==="eroding"?(ne.rotation.z=Math.sin(F*.005+ne.userData.phase)*.05,ne.position.x+=Math.sin(F*.015+ne.userData.phase)*.006):ne.userData.kind==="sand"?(ne.rotation.y+=.01,ne.position.z=.04+Math.sin(F*.004+ne.userData.phase)*.05):ne.userData.kind==="packed"&&(ne.scale.y=.96+Math.sin(F*.0015+ne.userData.phase)*.01)}),U.consume?a.position.y=Math.sin(F*.025)*.06:a.position.y*=.9,h.rotation.y+=8e-4,h.position.x=Math.sin(F*35e-5)*.8,r.render(s,o),u=requestAnimationFrame(N)}function k(){const F=i.value;F&&(document.fullscreenElement?document.exitFullscreen?.():F.requestFullscreen?.())}function W(F){const B=F.key.toLowerCase();if((["arrowleft","arrowright","arrowdown","arrowup","a","d","s","w","q"," ","shift","c","b","p","escape","enter","f"].includes(B)||F.code==="Space")&&F.preventDefault(),B==="f"){k();return}e.game.handleKeyDown(F)}function ee(F){e.game.handleKeyUp(F)}return vc(()=>{s=new G0,s.background=new Ze(2167308),s.fog=new Bc(1904651,18,42),o=new an(30,1,.1,100),o.position.set(5.8,1.9,18.5),o.lookAt(0,-.4,0),r=new ly({antialias:!0,alpha:!0}),r.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),r.shadowMap.enabled=!0,r.toneMapping=Rc,r.toneMappingExposure=1.35,r.shadowMap.type=fs,n.value.appendChild(r.domElement);const F=new cx(14138513,2758157,1.9);s.add(F);const B=new hx(16177327,2.4);B.position.set(9,20,12),B.castShadow=!0,B.shadow.mapSize.set(1024,1024),B.shadow.camera.left=-18,B.shadow.camera.right=18,B.shadow.camera.top=18,B.shadow.camera.bottom=-18,s.add(B);const U=new Tf(7596760,1.4,38,2);U.position.set(-4.5,5,8.5),s.add(U);const Q=new Tf(15840105,1.2,34,2);Q.position.set(0,-5.5,10),s.add(Q),w(),a.scale.set(1.18,1.18,1.18),te(),d=new ResizeObserver(te),d.observe(n.value),window.addEventListener("keydown",W,{passive:!1}),window.addEventListener("keyup",ee),u=requestAnimationFrame(N)}),Sc(()=>{cancelAnimationFrame(u),d?.disconnect(),window.removeEventListener("keydown",W),window.removeEventListener("keyup",ee),r?.dispose(),r?.domElement&&n.value?.contains(r.domElement)&&n.value.removeChild(r.domElement)}),(F,B)=>(fn(),hn("div",{ref_key:"shellRef",ref:i,class:"scene-shell"},[he("div",{ref_key:"mountRef",ref:n,class:"scene-canvas"},null,512)],512))}},Bt=10,Zt=20,lp=760,fy=60,hy=420,dy=360,py=1e3,uo=110,my=650,Qf=130,eh=80,gy=2,ns={I:{matrix:[[0,0,0,0],[1,1,1,1],[0,0,0,0],[0,0,0,0]],note:"长碑适合压平高层沙脊。"},O:{matrix:[[0,1,1,0],[0,1,1,0],[0,0,0,0],[0,0,0,0]],note:"方碑稳定，适合补齐祭坛缺角。"},T:{matrix:[[1,1,1,0],[0,1,0,0],[0,0,0,0],[0,0,0,0]],note:"T 形祭砖适合做二次塌陷。"},L:{matrix:[[0,0,1,0],[1,1,1,0],[0,0,0,0],[0,0,0,0]],note:"L 形石砖适合封住陡坡边缘。"},J:{matrix:[[1,0,0,0],[1,1,1,0],[0,0,0,0],[0,0,0,0]],note:"J 形石砖擅长锁住右侧斜坡。"},S:{matrix:[[0,1,1,0],[1,1,0,0],[0,0,0,0],[0,0,0,0]],note:"蛇形裂砖适合修补碎裂层。"},Z:{matrix:[[1,1,0,0],[0,1,1,0],[0,0,0,0],[0,0,0,0]],note:"Z 形断层风险更高，但能制造机关口。"}},_y=["祭坛待命，先建立稳固底层。","真实 3D 场景会优先服务落点可读性。","锁定后未被支撑的石砖会先风化，再转成流沙。"],xy={solid:"完整石砖，当前仍是稳定承重结构。",eroding:"风化中的裂砖，马上会碎成流沙。",sand:"可流动的沙格，会继续向下滑落。",packed:"已经压实的沙层，能再次承重。",consumed:"吞沙机关标记层，马上会被祭坛抽空。"};function vy(){return Array.from({length:Zt},()=>Array.from({length:Bt},()=>null))}function th(t=0){return Array.from({length:Zt},()=>Array.from({length:Bt},()=>t))}function Sy(t){return t.map(e=>[...e])}function nh(t,e=3,n=0){return{type:t,matrix:Sy(ns[t].matrix),x:e,y:n}}function ih(){return{title:"砂冢方阵",mode:"ready",ruinLevel:1,score:0,chain:0,chainTimer:0,pressure:10,stability:"safe",stabilityLabel:"稳固",goalProgress:0,goalTotal:6,consumeCount:0,board:vy(),erosionTimers:th(0),sandRest:th(0),boardKinds:{solid:0,eroding:0,sand:0,packed:0,consumed:0},activePiece:null,holdType:null,nextQueue:[],canHold:!0,ghostY:0,fallTimer:0,fallInterval:lp,lockTimer:0,consume:null,waitingForSpawn:!1,erosionScanTimer:0,sandStepTimer:0,rngSeed:123456789,eventLog:[..._y],lastConsumeRows:0,pieceCount:0,tick:0}}function $a(t,e,n){const i=t.filter((r,s)=>!e.has(s)).map(r=>[...r]);for(;i.length<Zt;)i.unshift(Array.from({length:Bt},()=>n));return i}function My(t,e){const n=t.length,i=Array.from({length:n},()=>Array.from({length:n},()=>0));for(let r=0;r<n;r+=1)for(let s=0;s<n;s+=1)e>0?i[s][n-1-r]=t[r][s]:i[n-1-s][r]=t[r][s];return i}function cp(){let t=ih();const e=new Set,n={left:!1,right:!1,softDrop:!1,leftRepeat:0,rightRepeat:0};function i(){const V=O();e.forEach(S=>S(V))}function r(){n.left=!1,n.right=!1,n.softDrop=!1,n.leftRepeat=0,n.rightRepeat=0}function s(){return t.rngSeed=1664525*t.rngSeed+1013904223>>>0,t.rngSeed/4294967296}function o(){const V=Object.keys(ns);for(let S=V.length-1;S>0;S-=1){const T=Math.floor(s()*(S+1));[V[S],V[T]]=[V[T],V[S]]}return V}function a(){for(;t.nextQueue.length<5;)t.nextQueue.push(...o())}function l(V){t.eventLog.unshift(V),t.eventLog=t.eventLog.slice(0,6)}function c(){const V={solid:0,eroding:0,sand:0,packed:0,consumed:0};for(let S=0;S<Zt;S+=1)for(let T=0;T<Bt;T+=1){const C=t.board[S][T];C&&C in V&&(V[C]+=1)}return t.boardKinds=V,V}function f(){const V=c();return V.eroding>0||V.sand>0}function h(V,S){return V>=0&&V<Zt&&S>=0&&S<Bt&&!t.board[V][S]}function u(){if(!t.activePiece){t.ghostY=0;return}let V=t.activePiece.y;for(;!A(t.activePiece.matrix,t.activePiece.x,V+1);)V+=1;t.ghostY=V}function d(){const V=c(),S=V.solid+V.eroding+V.sand+V.packed+V.consumed,T=t.board.findIndex(R=>R.some(Boolean)),C=S/(Zt*Bt),z=T===-1?0:1-T/Zt,X=S?(V.eroding+V.sand)/S:0,J=Math.round(Math.min(96,8+C*100+z*48+X*22+t.chain*5));t.pressure=J,J>=78?(t.stability="critical",t.stabilityLabel="临界"):J>=45?(t.stability="strained",t.stabilityLabel="受压"):(t.stability="safe",t.stabilityLabel="稳固")}function g(V=null){a();const S=V||t.nextQueue.shift();t.activePiece=nh(S,3,0),t.lockTimer=0,t.fallTimer=0,t.waitingForSpawn=!1,t.canHold=!0,u(),A(t.activePiece.matrix,t.activePiece.x,t.activePiece.y)&&p()}function v(){t=ih(),t.mode="running",t.eventLog=["试炼启动，祭坛沙井重新张开。","先做平整底层，再利用风化制造连锁。","流沙不会立刻消失，它会继续滑落和压实。"],r(),a(),g(),d(),i()}function m(){v()}function p(){t.mode="gameover",t.activePiece=null,t.waitingForSpawn=!1,l("井口被黄沙封死，试炼结束。按开始试炼重新进入祭坛。"),d()}function M(){t.mode==="running"?(t.mode="paused",l("祭坛机关暂时停转。再次按 P 或 Esc 继续。")):t.mode==="paused"&&(t.mode="running",l("机关重新运转，流沙继续下泄。"))}function A(V,S,T){for(let C=0;C<V.length;C+=1)for(let z=0;z<V[C].length;z+=1){if(!V[C][z])continue;const X=S+z,J=T+C;if(X<0||X>=Bt||J>=Zt||J>=0&&t.board[J][X])return!0}return!1}function b(V,S){if(!t.activePiece)return!1;const T=t.activePiece.x+V,C=t.activePiece.y+S;return A(t.activePiece.matrix,T,C)?!1:(t.activePiece.x=T,t.activePiece.y=C,t.lockTimer=0,u(),!0)}function P(V=!1){return t.activePiece&&b(0,1)?(V&&(t.score+=1),!0):!1}function D(V){if(!t.activePiece)return!1;const S=My(t.activePiece.matrix,V),T=[0,-1,1,-2,2];for(const C of T)if(!A(S,t.activePiece.x+C,t.activePiece.y))return t.activePiece.matrix=S,t.activePiece.x+=C,t.lockTimer=0,u(),l(V>0?"符文石块顺时针旋转。":"符文石块逆时针旋转。"),!0;return!1}function L(){t.activePiece&&t.activePiece.matrix.forEach((V,S)=>{V.forEach((T,C)=>{if(!T)return;const z=t.activePiece.x+C,X=t.activePiece.y+S;X>=0&&X<Zt&&z>=0&&z<Bt&&(t.board[X][z]="solid",t.erosionTimers[X][z]=0,t.sandRest[X][z]=0)})})}function x(V,S){return t.board[V][S]!=="solid"||t.erosionTimers[V][S]>0?!1:(t.board[V][S]="eroding",t.erosionTimers[V][S]=my,t.sandRest[V][S]=0,!0)}function w(V="settle"){let S=0,T=0;for(let C=Zt-2;C>=0;C-=1)for(let z=0;z<Bt;z+=1){const X=t.board[C][z],J=t.board[C+1][z];if(X==="solid"&&!J){let R=0;(z===0||!t.board[C][z-1])&&(R+=1),(z===Bt-1||!t.board[C][z+1])&&(R+=1),z>0&&!t.board[C+1][z-1]&&(R+=1),z<Bt-1&&!t.board[C+1][z+1]&&(R+=1),R>0&&x(C,z)&&(S+=1)}else X==="packed"&&!J&&(t.board[C][z]="sand",t.sandRest[C][z]=0,T+=1)}return V==="lock"&&S>0?l(`落地后有 ${S} 格石砖开始风化。`):V==="consume"&&(S>0||T>0)&&l(`吞沙后释放 ${S+T} 格结构，沙层重新流动。`),{marked:S,released:T}}function te(V){let S=0;for(let T=0;T<Zt;T+=1)for(let C=0;C<Bt;C+=1)t.board[T][C]==="eroding"&&(t.erosionTimers[T][C]=Math.max(0,t.erosionTimers[T][C]-V),t.erosionTimers[T][C]===0&&(t.board[T][C]="sand",t.sandRest[T][C]=0,S+=1));return S}function N(V,S,T,C){t.board[T][C]="sand",t.board[V][S]=null,t.sandRest[T][C]=0,t.sandRest[V][S]=0,t.erosionTimers[T][C]=0,t.erosionTimers[V][S]=0}function k(){let V=0,S=0;const T=Math.floor(t.tick*.5)%2===0?[-1,1]:[1,-1];for(let C=Zt-1;C>=0;C-=1)for(let z=0;z<Bt;z+=1){if(t.board[C][z]!=="sand")continue;let X=null;if(h(C+1,z))X=[C+1,z];else for(const J of T)if(h(C+1,z+J)){X=[C+1,z+J];break}if(X){N(C,z,X[0],X[1]),V+=1;continue}t.sandRest[C][z]+=1,t.sandRest[C][z]>=gy&&(t.board[C][z]="packed",t.sandRest[C][z]=0,S+=1)}return{moved:V,packed:S}}function W(){return t.consume||f()?!1:ee()?!0:!t.activePiece&&t.waitingForSpawn?(g(),!0):!1}function ee(){const V=[];for(let S=0;S<Zt;S+=1){const T=t.board[S].filter(z=>z&&z!=="consumed").length,C=t.board[S].filter(z=>z==="solid"||z==="packed").length;T>=Math.ceil(Bt*.9)&&C/Math.max(1,T)>=.6&&V.push(S)}return V.length?(V.forEach(S=>{for(let T=0;T<Bt;T+=1)t.board[S][T]&&(t.board[S][T]="consumed",t.erosionTimers[S][T]=0,t.sandRest[S][T]=0)}),t.consume={rows:V,timer:dy},t.lastConsumeRows=V.length,t.consumeCount+=V.length,t.goalProgress=Math.min(t.consumeCount,t.goalTotal),t.chain=t.chainTimer>0?t.chain+1:1,t.chainTimer=py,t.score+=100*V.length+Math.max(0,t.chain-1)*120,l(`祭坛吞没 ${V.length} 层沙格，连锁提升到 x${t.chain}。`),!0):(t.lastConsumeRows=0,!1)}function F(){if(!t.consume)return;const V=new Set(t.consume.rows);t.board=$a(t.board,V,null),t.erosionTimers=$a(t.erosionTimers,V,0),t.sandRest=$a(t.sandRest,V,0),t.consume=null,t.ruinLevel=1+Math.floor(t.consumeCount/3),t.fallInterval=Math.max(220,lp-Math.floor(t.consumeCount/2)*24),w("consume"),W()}function B(){L(),t.activePiece=null,t.pieceCount+=1,t.lockTimer=0,t.waitingForSpawn=!0,w("lock"),W()}function U(){if(!t.activePiece||t.mode!=="running"||t.consume)return;let V=0;for(;P(!1);)V+=1;t.score+=V*2,l(`硬降完成，符文石块下探 ${V} 格。`),B(),d()}function Q(){if(!t.activePiece||!t.canHold||t.mode!=="running"||t.consume)return;const V=t.activePiece.type;if(t.holdType){const S=t.holdType;if(t.holdType=V,t.activePiece=nh(S,3,0),A(t.activePiece.matrix,t.activePiece.x,t.activePiece.y)){p();return}}else t.holdType=V,g();t.canHold=!1,t.lockTimer=0,u(),l(`祭坛暂存了 ${V} 形石砖。`)}function ne(V){t.mode!=="running"||t.consume||!t.activePiece||(n.left&&!n.right&&(n.leftRepeat-=V,n.leftRepeat<=0&&(b(-1,0),n.leftRepeat=uo)),n.right&&!n.left&&(n.rightRepeat-=V,n.rightRepeat<=0&&(b(1,0),n.rightRepeat=uo)))}function _e(V){t.consume&&(t.consume.timer-=V,t.consume.timer<=0&&F())}function Me(V){if(t.activePiece||t.consume)return;for(t.erosionScanTimer+=V;t.erosionScanTimer>=Qf;)t.erosionScanTimer-=Qf,w("settle");const S=te(V);S>0&&l(`${S} 格石砖已经风化成流沙。`),t.sandStepTimer+=V;let T=0,C=0;for(;t.sandStepTimer>=eh;){t.sandStepTimer-=eh;const z=k();T+=z.moved,C+=z.packed}C>0?l(`${C} 格流沙压实成新的承重层。`):T>=3&&l(`流沙沿裂缝滑落了 ${T} 格。`),W()}function me(V,S=!0){if(t.tick+=1,t.mode!=="running"){S&&i();return}if(t.chainTimer>0&&(t.chainTimer=Math.max(0,t.chainTimer-V),t.chainTimer===0&&!t.consume&&(t.chain=0)),_e(V),t.consume){d(),S&&i();return}if(!t.activePiece){Me(V),d(),S&&i();return}ne(V);const T=n.softDrop?fy:t.fallInterval;for(t.fallTimer+=V;t.fallTimer>=T&&(t.fallTimer-=T,!!P(n.softDrop)););t.activePiece&&A(t.activePiece.matrix,t.activePiece.x,t.activePiece.y+1)?(t.lockTimer+=V,t.lockTimer>=hy&&B()):t.lockTimer=0,d(),u(),S&&i()}function Ve(V){const S=16.666666666666668;let T=Math.max(S,V);for(;T>0;){const C=Math.min(S,T);me(C,!1),T-=C}i()}function $e(V){t.mode!=="running"||t.consume||!t.activePiece||(V==="left"?(b(-1,0),n.leftRepeat=uo):(b(1,0),n.rightRepeat=uo),d(),i())}function Ye(V){const S=(V.key||"").toLowerCase(),T=V.code||"";if((T==="Enter"||S==="enter")&&(t.mode==="ready"||t.mode==="gameover")){m();return}if((S==="p"||S==="escape")&&t.mode!=="ready"&&t.mode!=="gameover"){M(),i();return}if(t.mode==="running"){if(S==="arrowleft"||S==="a"){n.left||(n.left=!0,$e("left"));return}if(S==="arrowright"||S==="d"){n.right||(n.right=!0,$e("right"));return}if(S==="arrowdown"||S==="s"){n.softDrop=!0;return}if(S==="arrowup"||S==="w"){D(1)&&(d(),i());return}if(S==="q"){D(-1)&&(d(),i());return}if(T==="Space"||S===" "){U(),i();return}(S==="shift"||T==="ShiftLeft"||T==="ShiftRight"||S==="c"||S==="b")&&(Q(),d(),i())}}function re(V){const S=(V.key||"").toLowerCase();(S==="arrowleft"||S==="a")&&(n.left=!1,n.leftRepeat=0),(S==="arrowright"||S==="d")&&(n.right=!1,n.rightRepeat=0),(S==="arrowdown"||S==="s")&&(n.softDrop=!1)}function O(){return{title:t.title,mode:t.mode,ruinLevel:t.ruinLevel,score:t.score,chain:t.chain,pressure:t.pressure,stability:t.stability,stabilityLabel:t.stabilityLabel,goalProgress:t.goalProgress,goalTotal:t.goalTotal,consumeCount:t.consumeCount,boardKinds:{...t.boardKinds},waitingForSpawn:t.waitingForSpawn,fallInterval:t.fallInterval,holdType:t.holdType,nextQueue:t.nextQueue.slice(0,3),eventLog:t.eventLog.slice(0,5),activePiece:t.activePiece?{type:t.activePiece.type,x:t.activePiece.x,y:t.activePiece.y,ghostY:t.ghostY,matrix:t.activePiece.matrix.map(V=>[...V])}:null,consume:t.consume?{rows:[...t.consume.rows],timer:t.consume.timer}:null,board:t.board.map(V=>V.map(S=>S||"empty")),nextNote:ns[t.nextQueue[0]]?.note||"观察井内地形，再决定是否暂存。",holdNote:t.holdType?ns[t.holdType].note:"暂存区为空，适合保留高风险砖型。"}}function Y(){return JSON.stringify({coordinateSystem:{origin:"top-left of board",x:"right",y:"down"},title:t.title,mode:t.mode,ruinLevel:t.ruinLevel,score:t.score,chain:t.chain,pressure:t.pressure,stability:t.stability,consumeCount:t.consumeCount,waitingForSpawn:t.waitingForSpawn,boardKinds:{...t.boardKinds},holdType:t.holdType,nextQueue:t.nextQueue.slice(0,3),activePiece:t.activePiece?{type:t.activePiece.type,x:t.activePiece.x,y:t.activePiece.y,ghostY:t.ghostY,shape:t.activePiece.matrix}:null,board:t.board.map(V=>V.map(S=>S||"empty")),eventLog:t.eventLog.slice(0,3)})}function le(V){return e.add(V),V(O()),()=>e.delete(V)}function fe(){return t}return d(),{start:m,togglePause:M,advanceTime:Ve,handleKeyDown:Ye,handleKeyUp:re,subscribe:le,getSnapshot:O,getRawState:fe,getTextState:Y,kindDescriptions:xy,pieceCatalog:ns,board:{cols:Bt,rows:Zt}}}const Ey={class:"play-layout"},yy={class:"play-panel play-panel--stats"},by={class:"panel-head"},Ty={class:"panel-head__title"},Ay={class:"metric-grid"},wy={class:"metric-card"},Ry={class:"metric-card"},Cy={class:"metric-card"},Py={class:"metric-card"},Dy={class:"info-card"},Ly={class:"info-card__head"},Iy={class:"info-card"},Uy={class:"info-card__head"},Ny={class:"event-list"},Fy={class:"play-panel play-panel--board"},Oy={class:"board-head"},By={class:"board-head__tags"},Vy={class:"tag"},zy={class:"tag tag--accent"},Gy={class:"play-panel play-panel--side"},Hy={class:"info-card"},ky={class:"info-card__head"},Wy={class:"piece-preview"},Xy={class:"piece-preview__grid"},qy={class:"info-card"},Yy={class:"info-card__head"},Ky={class:"piece-preview"},$y={class:"piece-preview__grid"},jy={class:"info-card"},Zy={class:"kind-list"},Jy={class:"kind-row"},Qy={class:"kind-row"},eb={class:"kind-row"},tb={class:"kind-row"},nb={__name:"PlayView",setup(t){const e=cp(),n=bo(e.getSnapshot()),i=e.subscribe(h=>{n.value=h}),r=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],s=Qt(()=>({ready:"待命",running:"试炼进行中",paused:"已暂停",gameover:"试炼终结"})[n.value.mode]||n.value.mode),o=Qt(()=>String(n.value.score).padStart(6,"0")),a=Qt(()=>n.value.mode==="ready"?"这一版已经拆成真实游戏页和说明页。先开局，再看锁定后的风化和流沙。":n.value.mode==="gameover"?"堆叠过高或生成区被堵住时会失败。重新开始后先做平整底层。":n.value.waitingForSpawn?"当前没有活动方块，因为锁定后的板面仍在风化、滑落或压实。":"当前是下落阶段。石砖锁定后若下方悬空，会先风化成裂砖，再转成流沙。");function l(){e.start()}function c(h){return h?e.pieceCatalog[h].matrix:r}function f(h){return h.flat()}return vc(()=>{window.render_game_to_text=()=>e.getTextState(),window.advanceTime=h=>(e.advanceTime(h),Promise.resolve())}),Sc(()=>{i(),delete window.render_game_to_text,delete window.advanceTime}),(h,u)=>(fn(),hn("section",Ey,[he("aside",yy,[he("div",by,[u[0]||(u[0]=he("span",{class:"panel-head__eyebrow"},"Session",-1)),he("h1",Ty,gt(n.value.title),1)]),he("button",{id:"start-btn",class:"primary-button",type:"button",onClick:l},gt(n.value.mode==="ready"?"开始试炼":n.value.mode==="gameover"?"重新试炼":"重置试炼"),1),he("div",Ay,[he("article",wy,[u[1]||(u[1]=he("span",null,"模式",-1)),he("strong",null,gt(s.value),1)]),he("article",Ry,[u[2]||(u[2]=he("span",null,"得分",-1)),he("strong",null,gt(o.value),1)]),he("article",Cy,[u[3]||(u[3]=he("span",null,"压强",-1)),he("strong",null,gt(n.value.pressure)+"%",1)]),he("article",Py,[u[4]||(u[4]=he("span",null,"稳定度",-1)),he("strong",null,gt(n.value.stabilityLabel),1)])]),he("article",Dy,[he("div",Ly,[u[5]||(u[5]=he("span",null,"当前阶段",-1)),he("strong",null,"第 "+gt(String(n.value.ruinLevel).padStart(2,"0"))+" 祭坛层",1)]),he("p",null,gt(a.value),1)]),he("article",Iy,[he("div",Uy,[u[7]||(u[7]=he("span",null,"事件记录",-1)),bt(en(Tr),{to:"/about"},{default:yr(()=>[...u[6]||(u[6]=[gs("查看完整说明",-1)])]),_:1})]),he("ul",Ny,[(fn(!0),hn(on,null,po(n.value.eventLog.slice(0,4),(d,g)=>(fn(),hn("li",{key:`${g}-${d}`},gt(d),1))),128))])])]),he("section",Fy,[he("div",Oy,[u[8]||(u[8]=he("div",null,[he("span",{class:"panel-head__eyebrow"},"Ritual Chamber"),he("h2",{class:"panel-head__title panel-head__title--small"},"真实 3D 沙井")],-1)),he("div",By,[he("span",Vy,gt(n.value.waitingForSpawn?"板面演化中":"下落阶段"),1),he("span",zy,"吞沙 "+gt(n.value.goalProgress)+"/"+gt(n.value.goalTotal),1)])]),bt(uy,{game:en(e),state:n.value},null,8,["game","state"]),u[9]||(u[9]=ld('<div class="control-strip"><span class="control-pill"><kbd>A</kbd><kbd>D</kbd> 平移</span><span class="control-pill"><kbd>W</kbd><kbd>Q</kbd> 旋转</span><span class="control-pill"><kbd>S</kbd> 软降</span><span class="control-pill"><kbd>Space</kbd> 硬降</span><span class="control-pill"><kbd>Shift</kbd> 暂存</span><span class="control-pill"><kbd>F</kbd> 全屏</span></div>',1))]),he("aside",Gy,[he("article",Hy,[he("div",ky,[u[10]||(u[10]=he("span",null,"下一块",-1)),he("strong",null,gt(n.value.nextQueue[0]||"-"),1)]),he("div",Wy,[he("div",Xy,[(fn(!0),hn(on,null,po(f(c(n.value.nextQueue[0])),(d,g)=>(fn(),hn("span",{key:`next-${g}`,class:Rr(["piece-preview__cell",{"piece-preview__cell--filled":d}])},null,2))),128))])]),he("p",null,gt(n.value.nextNote),1)]),he("article",qy,[he("div",Yy,[u[11]||(u[11]=he("span",null,"暂存",-1)),he("strong",null,gt(n.value.holdType||"空"),1)]),he("div",Ky,[he("div",$y,[(fn(!0),hn(on,null,po(f(c(n.value.holdType)),(d,g)=>(fn(),hn("span",{key:`hold-${g}`,class:Rr(["piece-preview__cell",{"piece-preview__cell--filled":d}])},null,2))),128))])]),he("p",null,gt(n.value.holdNote),1)]),he("article",jy,[u[20]||(u[20]=he("div",{class:"info-card__head"},[he("span",null,"板面状态"),he("strong",null,"风化 / 流沙 / 压实")],-1)),he("div",Zy,[he("div",Jy,[u[12]||(u[12]=he("span",{class:"kind-dot kind-dot--eroding"},null,-1)),u[13]||(u[13]=he("span",null,"风化中",-1)),he("strong",null,gt(n.value.boardKinds.eroding),1)]),he("div",Qy,[u[14]||(u[14]=he("span",{class:"kind-dot kind-dot--sand"},null,-1)),u[15]||(u[15]=he("span",null,"流沙",-1)),he("strong",null,gt(n.value.boardKinds.sand),1)]),he("div",eb,[u[16]||(u[16]=he("span",{class:"kind-dot kind-dot--packed"},null,-1)),u[17]||(u[17]=he("span",null,"压实层",-1)),he("strong",null,gt(n.value.boardKinds.packed),1)]),he("div",tb,[u[18]||(u[18]=he("span",{class:"kind-dot kind-dot--solid"},null,-1)),u[19]||(u[19]=he("span",null,"稳定石砖",-1)),he("strong",null,gt(n.value.boardKinds.solid),1)])])])])]))}},ib={class:"about-layout"},rb={class:"about-hero panel-like"},sb={class:"about-grid"},ob={class:"about-card panel-like"},ab={class:"about-state"},lb={__name:"AboutView",setup(t){const e=cp().kindDescriptions,n={solid:"稳定石砖",eroding:"风化裂砖",sand:"流沙",packed:"压实层",consumed:"吞沙标记层"};return(i,r)=>(fn(),hn("section",ib,[he("header",rb,[r[1]||(r[1]=he("span",{class:"panel-head__eyebrow"},"Game Notes",-1)),r[2]||(r[2]=he("h1",{class:"panel-head__title"},"说明页",-1)),r[3]||(r[3]=he("p",null," 这一页专门放机制、状态定义和操作说明。真实可玩的内容留在游戏页，不再把所有信息都塞进同一屏。 ",-1)),bt(en(Tr),{class:"ghost-button",to:"/play"},{default:yr(()=>[...r[0]||(r[0]=[gs("返回游戏",-1)])]),_:1})]),he("section",sb,[r[5]||(r[5]=he("article",{class:"about-card panel-like"},[he("h2",null,"你提的问题，对应的调整"),he("ul",{class:"about-list"},[he("li",null,"3D 不再只是“方块有斜面”，而是改成 Three.js 场景、透视相机、灯光、阴影和遗迹井体。"),he("li",null,"玩法页和说明页拆开，游戏界面只保留必须的 HUD。"),he("li",null,"风化、流沙、压实三种状态会分别用不同材质和几何表现。"),he("li",null,"后续性能优化会围绕逻辑步进和渲染解耦，而不是继续堆 DOM。")])],-1)),he("article",ob,[r[4]||(r[4]=he("h2",null,"状态说明",-1)),he("div",ab,[(fn(!0),hn(on,null,po(en(e),(s,o)=>(fn(),hn("div",{key:o,class:"about-state__row"},[he("div",{class:Rr(["kind-dot",`kind-dot--${o}`])},null,2),he("div",null,[he("strong",null,gt(n[o]),1),he("p",null,gt(s),1)])]))),128))])]),r[6]||(r[6]=ld('<article class="about-card panel-like"><h2>控制</h2><ul class="about-list"><li><strong>A / D</strong>：左右移动</li><li><strong>W / 上</strong>：顺时针旋转</li><li><strong>Q</strong>：逆时针旋转</li><li><strong>S / 下</strong>：软降</li><li><strong>Space</strong>：硬降</li><li><strong>Shift / C / B</strong>：暂存</li><li><strong>P / Esc</strong>：暂停</li><li><strong>F</strong>：全屏</li></ul></article><article class="about-card panel-like"><h2>为什么现在改用 Vue</h2><ul class="about-list"><li>UI、页面路由、说明页和 HUD 管理用 Vue 更合适。</li><li>真正的 3D 场景渲染交给 Three.js，不让 DOM 和 Canvas 混在一个脚本里继续膨胀。</li><li>后面加设置页、关卡页、存档和模式切换时，Vue 结构能承受持续开发。</li></ul></article>',2))])]))}},cb=V_({history:v_(),routes:[{path:"/",redirect:"/play"},{path:"/play",component:nb},{path:"/about",component:lb}],scrollBehavior(){return{top:0}}});Lg(W_).use(cb).mount("#app");
