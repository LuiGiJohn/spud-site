import{j as e,t}from"./iframe-ByQRFv_Y.js";import"./preload-helper-Ct5FWWRu.js";const r=s=>Object.entries(s).filter(([a])=>!a.startsWith("$"));function i({title:s,note:a,children:n}){return e.jsxs("section",{className:"flex w-full max-w-[760px] flex-col gap-4",children:[e.jsxs("header",{className:"flex flex-col gap-1",children:[e.jsx("h2",{className:"m-0 text-title font-semibold text-text",children:s}),e.jsx("p",{className:"m-0 text-body text-muted",children:a})]}),n]})}function f({name:s,value:a,description:n}){return e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"h-10 w-14 shrink-0 rounded-md ring-1 ring-hairline-2",style:{background:a}}),e.jsxs("div",{className:"flex min-w-0 flex-col",children:[e.jsxs("span",{className:"font-mono text-body-sm text-text",children:[s," ",e.jsx("span",{className:"text-faint",children:a})]}),n&&e.jsx("span",{className:"text-caption text-muted",children:n})]})]})}const N={title:"Foundations",parameters:{layout:"padded"}},l={render:()=>e.jsxs(i,{title:"Colour",note:"Chrome colours style the interface. Overlays are black washes and white hairlines for use over imagery.",children:[e.jsx("div",{className:"grid grid-cols-2 gap-x-6 gap-y-3",children:r(t.color).map(([s,a])=>e.jsx(f,{name:s,value:a.value,description:a.description},s))}),e.jsx("div",{className:"grid grid-cols-2 gap-x-6 gap-y-3 rounded-xl p-4",style:{background:"linear-gradient(135deg, #b8a38a, #5f6f7d)"},children:r(t.overlay).map(([s,a])=>e.jsx(f,{name:s,value:a.value,description:a.description},s))})]})},c={render:()=>e.jsx(i,{title:"Data colours",note:"Colours that describe the user's media (clip kinds, scopes, labels). They keep exact values and are never merged into chrome.",children:Object.entries(t.data).filter(([s])=>!s.startsWith("$")).map(([s,a])=>{const n=a,u=Object.entries(n.values).filter(([,o])=>typeof o=="string");return u.length?e.jsxs("div",{className:"flex flex-col gap-2",children:[e.jsxs("span",{className:"text-body text-text",children:[s," ",e.jsx("span",{className:"text-caption text-muted",children:n.description})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:u.map(([o,h])=>e.jsxs("div",{className:"flex flex-col items-start gap-1",children:[e.jsx("div",{className:"h-8 w-16 rounded-sm ring-1 ring-hairline-2",style:{background:h}}),e.jsx("span",{className:"font-mono text-micro text-faint",children:o})]},o))})]},s):null})})},d={render:()=>e.jsx(i,{title:"Type",note:`${t.fonts.sans.value.split(",")[0].replace(/'/g,"")} for the interface, ${t.fonts.mono.value.split(",")[0].replace(/'/g,"")} for numbers and code. A dense scale for a grading app.`,children:Object.entries(t.type).filter(([s])=>!s.startsWith("$")).map(([s,a])=>{const n=a;return e.jsxs("div",{className:"flex items-baseline gap-4 border-b border-hairline-1 pb-2",children:[e.jsxs("span",{className:"w-24 shrink-0 font-mono text-caption text-faint",children:[s," · ",n.size]}),e.jsx("span",{className:"text-text",style:{fontSize:n.size},children:"Grade the shot, then match the cut."})]},s)})})},p={render:()=>e.jsx(i,{title:"Radius",note:"Corner radii from chips to sheets.",children:e.jsx("div",{className:"flex flex-wrap gap-4",children:r(t.radius).map(([s,a])=>e.jsxs("div",{className:"flex flex-col items-center gap-1",children:[e.jsx("div",{className:"h-14 w-20 bg-surface-3",style:{borderRadius:a.value}}),e.jsxs("span",{className:"font-mono text-caption text-faint",children:[s," · ",a.value]})]},s))})})},m={render:()=>e.jsx(i,{title:"Elevation",note:"The shadows and glows that lift a surface.",children:e.jsx("div",{className:"flex flex-wrap gap-6 rounded-xl bg-surface p-6",children:r(t.elevation).map(([s,a])=>e.jsxs("div",{className:"flex flex-col items-center gap-2",children:[e.jsx("div",{className:"h-14 w-20 rounded-lg bg-surface-2",style:{boxShadow:a.value}}),e.jsx("span",{className:"font-mono text-caption text-faint",children:s})]},s))})})},x={render:()=>e.jsxs(i,{title:"Motion",note:"Durations and easings. Hover a bar to play it.",children:[r(t.motion.duration).map(([s,a])=>e.jsxs("div",{className:"group flex items-center gap-4",children:[e.jsxs("span",{className:"w-40 shrink-0 font-mono text-caption text-faint",children:[s," · ",a.value]}),e.jsx("div",{className:"h-2 flex-1 overflow-hidden rounded-full bg-surface-3",children:e.jsx("div",{className:"h-full w-1/6 rounded-full bg-glow transition-[width] group-hover:w-full",style:{transitionDuration:a.value,transitionTimingFunction:t.motion.easing.standard.value}})}),e.jsx("span",{className:"w-64 text-caption text-muted",children:a.description})]},s)),r(t.motion.easing).map(([s,a])=>e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsx("span",{className:"w-40 shrink-0 font-mono text-caption text-faint",children:s}),e.jsx("code",{className:"font-mono text-caption text-muted",children:a.value}),e.jsx("span",{className:"text-caption text-muted",children:a.description})]},s))]})},k=["Colour","Data","Type","Radius","Elevation","Motion"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Sheet title="Colour" note="Chrome colours style the interface. Overlays are black washes and white hairlines for use over imagery.">
      <div className="grid grid-cols-2 gap-x-6 gap-y-3">
        {rows(tokens.color).map(([k, v]) => <Swatch key={k} name={k} value={v.value} description={v.description} />)}
      </div>
      <div className="grid grid-cols-2 gap-x-6 gap-y-3 rounded-xl p-4" style={{ background: 'linear-gradient(135deg, #b8a38a, #5f6f7d)' }}>
        {rows(tokens.overlay).map(([k, v]) => <Swatch key={k} name={k} value={v.value} description={v.description} />)}
      </div>
    </Sheet>
  ),
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Sheet title="Data colours" note="Colours that describe the user's media (clip kinds, scopes, labels). They keep exact values and are never merged into chrome.">
      {Object.entries(tokens.data).filter(([k]) => !k.startsWith('$')).map(([k, d]) => {
        const g = d as { description: string; values: Record<string, string> };
        const flat = Object.entries(g.values).filter(([, v]) => typeof v === 'string');
        if (!flat.length) return null;
        return (
          <div key={k} className="flex flex-col gap-2">
            <span className="text-body text-text">{k} <span className="text-caption text-muted">{g.description}</span></span>
            <div className="flex flex-wrap gap-2">
              {flat.map(([n, v]) => (
                <div key={n} className="flex flex-col items-start gap-1">
                  <div className="h-8 w-16 rounded-sm ring-1 ring-hairline-2" style={{ background: v }} />
                  <span className="font-mono text-micro text-faint">{n}</span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </Sheet>
  ),
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Sheet title="Type" note={\`\${tokens.fonts.sans.value.split(',')[0].replace(/'/g, '')} for the interface, \${tokens.fonts.mono.value.split(',')[0].replace(/'/g, '')} for numbers and code. A dense scale for a grading app.\`}>
      {Object.entries(tokens.type).filter(([k]) => !k.startsWith('$')).map(([k, t]) => {
        const v = t as { size: string; description: string };
        return (
          <div key={k} className="flex items-baseline gap-4 border-b border-hairline-1 pb-2">
            <span className="w-24 shrink-0 font-mono text-caption text-faint">{k} · {v.size}</span>
            <span className="text-text" style={{ fontSize: v.size }}>Grade the shot, then match the cut.</span>
          </div>
        );
      })}
    </Sheet>
  ),
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Sheet title="Radius" note="Corner radii from chips to sheets.">
      <div className="flex flex-wrap gap-4">
        {rows(tokens.radius).map(([k, v]) => (
          <div key={k} className="flex flex-col items-center gap-1">
            <div className="h-14 w-20 bg-surface-3" style={{ borderRadius: v.value }} />
            <span className="font-mono text-caption text-faint">{k} · {v.value}</span>
          </div>
        ))}
      </div>
    </Sheet>
  ),
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Sheet title="Elevation" note="The shadows and glows that lift a surface.">
      <div className="flex flex-wrap gap-6 rounded-xl bg-surface p-6">
        {rows(tokens.elevation).map(([k, v]) => (
          <div key={k} className="flex flex-col items-center gap-2">
            <div className="h-14 w-20 rounded-lg bg-surface-2" style={{ boxShadow: v.value }} />
            <span className="font-mono text-caption text-faint">{k}</span>
          </div>
        ))}
      </div>
    </Sheet>
  ),
}`,...m.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Sheet title="Motion" note="Durations and easings. Hover a bar to play it.">
      {rows(tokens.motion.duration).map(([k, v]) => (
        <div key={k} className="group flex items-center gap-4">
          <span className="w-40 shrink-0 font-mono text-caption text-faint">{k} · {v.value}</span>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-3">
            <div className="h-full w-1/6 rounded-full bg-glow transition-[width] group-hover:w-full" style={{ transitionDuration: v.value, transitionTimingFunction: tokens.motion.easing.standard.value }} />
          </div>
          <span className="w-64 text-caption text-muted">{v.description}</span>
        </div>
      ))}
      {rows(tokens.motion.easing).map(([k, v]) => (
        <div key={k} className="flex items-center gap-4">
          <span className="w-40 shrink-0 font-mono text-caption text-faint">{k}</span>
          <code className="font-mono text-caption text-muted">{v.value}</code>
          <span className="text-caption text-muted">{v.description}</span>
        </div>
      ))}
    </Sheet>
  ),
}`,...x.parameters?.docs?.source}}};export{l as Colour,c as Data,m as Elevation,x as Motion,p as Radius,d as Type,k as __namedExportsOrder,N as default};
