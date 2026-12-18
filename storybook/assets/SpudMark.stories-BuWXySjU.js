import{j as e,F as t,S as o,f as d,o as p,d as m}from"./iframe-ByQRFv_Y.js";import"./preload-helper-Ct5FWWRu.js";const l={title:"Components/Brand/SpudMark",tags:["autodocs"],...m("SpudMark",o)},r={tags:["!dev"],...p("SpudMark",["size","glow"]),args:{size:48,glow:!0},argTypes:{size:{control:{type:"range",min:8,max:120,step:2}},glow:{control:"boolean"}},decorators:[d("SpudMark")],render:n=>e.jsx(o,{...n})},a={name:"Glow=false",render:()=>e.jsx(t,{name:"SpudMark",shot:()=>e.jsx(o,{size:24})})},s={name:"Glow=true",render:()=>e.jsx(t,{name:"SpudMark",shot:()=>e.jsx(o,{size:24,glow:!0})})},i=["Overview","Plain","Glow"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  tags: ['!dev'],
  ...overview('SpudMark', ['size', 'glow']),
  args: { size: 48, glow: true },
  argTypes: { size: { control: { type: 'range', min: 8, max: 120, step: 2 } }, glow: { control: 'boolean' } },
  decorators: [framed('SpudMark')],
  render: (args) => <SpudMark {...args} />,
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{ name: 'Glow=false', render: () => <Frame name="SpudMark" shot={() => <SpudMark size={24} />} /> }`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{ name: 'Glow=true', render: () => <Frame name="SpudMark" shot={() => <SpudMark size={24} glow />} /> }`,...s.parameters?.docs?.source}}};export{s as Glow,r as Overview,a as Plain,i as __namedExportsOrder,l as default};
