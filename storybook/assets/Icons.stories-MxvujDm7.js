import{W as o,j as e,R as c,Y as r,Z as i,$ as l,a0 as m,a1 as d,a2 as x,a3 as p,a4 as h,a5 as g,D as f,p as u,q as N,a6 as v,X as w,a7 as I}from"./iframe-ByQRFv_Y.js";import"./preload-helper-Ct5FWWRu.js";/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t={name:"maximize",size:24,node:[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]]};t.node;const y=o(t),C={title:"Components/Icons",parameters:{layout:"padded"}},j=[["rotate-ccw",c],["chevron-down",r],["chevron-left",i],["chevron-right",l],["eye",m],["star",d],["flag",x],["ban",p],["funnel",h],["check",g],["diamond",f],["sliders",u],["image",N],["arrow-right",v],["x",w],["maximize",y],["triangle-alert",I]],a={name:"Icons",render:()=>e.jsxs("section",{className:"flex w-full max-w-[760px] flex-col gap-4",children:[e.jsxs("header",{className:"flex flex-col gap-1",children:[e.jsx("h2",{className:"m-0 text-title font-semibold text-text",children:"Icons"}),e.jsx("p",{className:"m-0 text-body text-muted",children:"lucide-react, 24px here. Components set their own size (11 to 17px)."})]}),e.jsx("div",{className:"grid grid-cols-6 gap-3",children:j.map(([s,n])=>e.jsxs("div",{className:"flex flex-col items-center gap-2 rounded-lg bg-surface py-4 ring-1 ring-hairline-1",children:[e.jsx(n,{size:24,className:"text-text"}),e.jsxs("span",{className:"font-mono text-caption text-faint",children:["Icon/",s]})]},s))})]})},b=["Icons"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Icons',
  render: () => (
    <section className="flex w-full max-w-[760px] flex-col gap-4">
      <header className="flex flex-col gap-1">
        <h2 className="m-0 text-title font-semibold text-text">Icons</h2>
        <p className="m-0 text-body text-muted">lucide-react, 24px here. Components set their own size (11 to 17px).</p>
      </header>
      <div className="grid grid-cols-6 gap-3">
        {icons.map(([name, I]) => (
          <div key={name} className="flex flex-col items-center gap-2 rounded-lg bg-surface py-4 ring-1 ring-hairline-1">
            <I size={24} className="text-text" />
            <span className="font-mono text-caption text-faint">Icon/{name}</span>
          </div>
        ))}
      </div>
    </section>
  ),
}`,...a.parameters?.docs?.source}}};export{a as Icons,b as __namedExportsOrder,C as default};
