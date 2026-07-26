import{d as c,j as e}from"./index-DVozTAI0.js";import{C as l}from"./unavailable-CjZ2nkcf.js";/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p=c("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);function u({total:t,limit:n,offset:a,onOffsetChange:s}){const i=t===0?0:a+1,r=Math.min(a+n,t),o=a>0,d=r<t;return e.jsxs("div",{className:"flex items-center justify-between border-t border-line px-3 py-2 text-caption text-ink-muted",children:[e.jsxs("span",{children:[i.toLocaleString(),"–",r.toLocaleString()," of"," ",t.toLocaleString()]}),e.jsxs("div",{className:"flex items-center gap-1",children:[e.jsx("button",{type:"button",onClick:()=>s(Math.max(0,a-n)),disabled:!o,"aria-label":"Previous page",className:"rounded p-1 hover:bg-raised disabled:cursor-not-allowed disabled:opacity-40",children:e.jsx(p,{size:16})}),e.jsx("button",{type:"button",onClick:()=>s(a+n),disabled:!d,"aria-label":"Next page",className:"rounded p-1 hover:bg-raised disabled:cursor-not-allowed disabled:opacity-40",children:e.jsx(l,{size:16})})]})]})}export{u as P};
