import{u as t,j as e,M as c}from"./iframe-ByQRFv_Y.js";import"./preload-helper-Ct5FWWRu.js";function o(s){const n={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",...t(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{title:"Getting started"}),`
`,e.jsx(n.h1,{id:"getting-started",children:"Getting started"}),`
`,e.jsxs(n.p,{children:["SPUD's design system is the code itself. ",e.jsx(n.code,{children:"design-system/tokens.json"})," holds every colour, type size, radius, shadow and motion value; ",e.jsx(n.code,{children:"src/components/ui"})," holds the components the app ships; ",e.jsx(n.code,{children:"design-system/components.json"}),` is each component's prop contract. The Figma file "SPUD · design system" mirrors them, and this Storybook renders the real components.`]}),`
`,e.jsx(n.h2,{id:"run-it",children:"Run it"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`npm run storybook        # http://localhost:6006
npm run ds:storybook     # build into spud-site/storybook (spud-site checked out beside SPUD)
`})}),`
`,e.jsxs(n.p,{children:["Every push to ",e.jsx(n.code,{children:"main"})," also publishes it to Chromatic."]}),`
`,e.jsx(n.h2,{id:"use-a-token",children:"Use a token"}),`
`,e.jsx(n.p,{children:"Tokens become Tailwind classes, so styling never uses a raw value:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`<div className="rounded-md bg-surface text-caption text-muted shadow-e2" />
`})}),`
`,e.jsxs(n.p,{children:["In CSS and SVG attributes use ",e.jsx(n.code,{children:"var(--color-glow)"})," or ",e.jsx(n.code,{children:"cv('glow')"}),". On canvas and in JS strings, where ",e.jsx(n.code,{children:"var()"})," doesn't work, use ",e.jsx(n.code,{children:"chrome"}),", ",e.jsx(n.code,{children:"overlay"})," and ",e.jsx(n.code,{children:"palette"})," from ",e.jsx(n.code,{children:"src/lib/palette.ts"}),". ",e.jsx(n.code,{children:"npm run ds:check"})," fails on hex or ",e.jsx(n.code,{children:"rgb()"})," literals, arbitrary colour classes and Tailwind's default palette in ",e.jsx(n.code,{children:"src/"}),"."]}),`
`,e.jsx(n.h2,{id:"use-a-component",children:"Use a component"}),`
`,e.jsxs(n.p,{children:["Import it from ",e.jsx(n.code,{children:"src/components/ui"}),"; each docs page shows the line. Its props are the contract in ",e.jsx(n.code,{children:"design-system/components.json"}),", and ",e.jsx(n.code,{children:"npm run ds:check"})," fails if the code and the contract disagree."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { Slider } from 'src/components/ui/Slider';

<Slider label="Exposure" value={v} min={-1} max={1} step={0.05} onChange={setV} />
`})}),`
`,e.jsx(n.h2,{id:"add-or-change-a-component",children:"Add or change a component"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:["Write or change it in ",e.jsx(n.code,{children:"src/components/ui"}),", using tokens only."]}),`
`,e.jsxs(n.li,{children:["Add or update its contract in ",e.jsx(n.code,{children:"design-system/components.json"}),"."]}),`
`,e.jsxs(n.li,{children:["Add a sample to ",e.jsx(n.code,{children:"design-system/shots/samples.tsx"})," (the /design screenshots and the Catalog use it)."]}),`
`,e.jsxs(n.li,{children:["Add ",e.jsx(n.code,{children:"design-system/stories/components/<group>/<Name>.stories.tsx"}),": ",e.jsx(n.code,{children:"...docs('<Name>', Component)"})," on the meta, an Overview story with live controls if it can run on its own, then one story per Figma variant. List the file in ",e.jsx(n.code,{children:".storybook/main.ts"}),"."]}),`
`,e.jsxs(n.li,{children:["Run ",e.jsx(n.code,{children:"npm run gate"}),", which starts with ",e.jsx(n.code,{children:"npm run ds:check"}),"."]}),`
`]}),`
`,e.jsxs(n.p,{children:["A new token goes in ",e.jsx(n.code,{children:"tokens.json"})," first, then ",e.jsx(n.code,{children:"npm run ds:tokens"})," and ",e.jsx(n.code,{children:"npm run ds:check"}),". See ",e.jsx(n.a,{href:"./?path=/story/governance-governance-and-releases--governance-and-releases",children:"Governance"})," for how a change flows and what Figma doesn't draw faithfully."]})]})}function i(s={}){const{wrapper:n}={...t(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(o,{...s})}):o(s)}export{i as default};
