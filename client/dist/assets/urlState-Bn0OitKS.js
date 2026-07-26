import{d as o}from"./index-xqHmg7xR.js";/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u=o("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function c(n,a,e=""){return n.get(a)??e}function f(n,a,e){const t=n.get(a);if(t===null||t.trim()==="")return e;const r=Number(t);return Number.isFinite(r)?r:e}function m(n,a){const e=new URLSearchParams(n);for(const[t,r]of Object.entries(a))if(e.delete(t),!(r==null||r===""))if(Array.isArray(r))for(const i of r)i!==""&&e.append(t,i);else e.set(t,String(r));return e.sort(),e}export{u as X,c as a,f as r,m as w};
