import{j as e,F as t,T as s,f as m,o as h,d as l,a as p}from"./iframe-ByQRFv_Y.js";import{n as c}from"./kit-bTnjY3c1.js";import"./preload-helper-Ct5FWWRu.js";p();const{useArgs:u}=__STORYBOOK_MODULE_PREVIEW_API__,C={title:"Components/Control/Toggle",tags:["autodocs"],...l("Toggle",s)},o={tags:["!dev"],...h("Toggle",["checked","disabled"],{handlers:["onChange={setChecked}"]}),args:{checked:!0,disabled:!1},decorators:[m("Toggle")],render:function(n){const[,d]=u();return e.jsx(s,{...n,checked:n.checked,onChange:g=>d({checked:g})})}},r={name:"State=off",render:()=>e.jsx(t,{name:"Toggle",shot:()=>e.jsx(s,{checked:!1,onChange:c})})},a={name:"State=on",render:()=>e.jsx(t,{name:"Toggle",shot:()=>e.jsx(s,{checked:!0,onChange:c})})},O=["Overview","Off","On"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  tags: ['!dev'],
  ...overview('Toggle', ['checked', 'disabled'], { handlers: ['onChange={setChecked}'] }),
  args: { checked: true, disabled: false },
  decorators: [framed('Toggle')],
  render: function Render(args) {
    const [, update] = useArgs();
    return <Toggle {...args} checked={args.checked} onChange={(checked) => update({ checked })} />;
  },
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{ name: 'State=off', render: () => <Frame name="Toggle" shot={() => <Toggle checked={false} onChange={noop} />} /> }`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{ name: 'State=on', render: () => <Frame name="Toggle" shot={() => <Toggle checked onChange={noop} />} /> }`,...a.parameters?.docs?.source}}};export{r as Off,a as On,o as Overview,O as __namedExportsOrder,C as default};
