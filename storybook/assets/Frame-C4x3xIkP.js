const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./autoExposure-DReuW83c.js","./iframe-RdGjykpE.js","./preload-helper-Ct5FWWRu.js","./iframe-Ccptphzz.css","./index-CeBtj2w3.js"])))=>i.map(i=>d[i]);
import{r as G,R as oi,j as f}from"./iframe-RdGjykpE.js";import{_ as $1}from"./preload-helper-Ct5FWWRu.js";import{r as R1}from"./index-CeBtj2w3.js";const E1={ConformControl:{file:"ConformControl",group:"control",description:"Conform picker: how a clip of another size fills the frame (fit, fill, crop) for the given media paths.",exports:["ConformControl"],props:{paths:{type:"string[]",required:!0},wrap:{type:"(change: () => Promise<void>) => Promise<void>",note:"Wraps the change in an undo step."}}},ContextMenu:{file:"ContextMenu",group:"overlay",description:"Right-click menu at the pointer. Portals into body, stays inside the window, closes on outside click, Esc, scroll or resize.",exports:["ContextMenu","MenuItem"],props:{x:{type:"number",required:!0},y:{type:"number",required:!0},items:{type:"MenuItem[]",required:!0},onClose:{type:"() => void",required:!0}},states:["default","hover","danger","separated"],a11y:["Esc closes","closes on outside click"]},ErrorBoundary:{file:"ErrorBoundary",group:"feedback",description:"Contains a crash to one part of the window and offers Try again.",exports:["ErrorBoundary"],props:{label:{type:"string",required:!0,note:"What broke, for the message."},resetKey:{type:"unknown",note:"A change clears the error and retries."},children:{type:"ReactNode",required:!0},action:{type:"{ label: string; run: () => void }",note:"Extra action beside Try again."}},states:["ok","error"]},FramePicker:{file:"FramePicker",group:"control",description:"Aspect and size picker for a frame (own, preset ratios, custom).",exports:["FramePicker","Glyph"],props:{aspect:{type:"string|null",required:!0,note:"null = the clip's own, 'custom' = typed size."},current:{type:"[number, number]",required:!0},ownLabel:{type:"string"},onChange:{type:"(v: { aspect: string | null; size?: [number, number] }) => void",required:!0}}},IconButton:{file:"IconButton",group:"control",description:"32px icon button with an active state; also the Stars rating row.",exports:["IconButton","Stars"],props:{active:{type:"boolean"},className:{type:"string",default:"''"},children:{type:"ReactNode",required:!0}},states:["default","hover","active","disabled"],a11y:["pass aria-label or title: it has no text"]},Panel:{file:"Panel",group:"layout",description:"Dockable window panel: resizable, collapsible, maximizable, remembered per layout page.",exports:["Panel","PanelButtons","maximizePanel","useHiddenFor","usePanelKeys"],props:{id:{type:"string",required:!0},edge:{type:"Edge",note:"The side its divider is on."},axis:{type:"'x'|'y'"},flush:{type:"boolean",default:"false"},fill:{type:"boolean",default:"false"},collapsible:{type:"boolean",note:"Default: !fill."},maximizable:{type:"boolean",default:"true"},fallback:{type:"number"},sizeClass:{type:"string",default:"''"},className:{type:"string",default:"''"},outerClass:{type:"string",default:"''"},style:{type:"CSSProperties"},room:{type:"() => number"},controls:{type:"'top-right'|'top-left'|'bottom-right'|'bottom-before-rail'|'inline'|'none'",default:"top-right"},children:{type:"ReactNode",required:!0}},states:["default","collapsed","maximized","hidden-by-other"]},PresetPicker:{file:"PresetPicker",group:"overlay",description:"Popup list of presets to apply to the given media paths.",exports:["PresetPicker"],props:{x:{type:"number",required:!0},bottom:{type:"number",required:!0},paths:{type:"string[]",required:!0},onClose:{type:"() => void",required:!0}}},Rail:{file:"Rail",group:"navigation",description:"Vertical tab rail with a sliding highlight; icon-only or labelled.",exports:["Rail","RailItem"],props:{items:{type:"RailItem<T>[]",required:!0},active:{type:"T|null",required:!0},onSelect:{type:"(id: T) => void",required:!0},labeled:{type:"boolean",default:"false"},footer:{type:"ReactNode",note:"Pinned to the bottom: an action rather than a tab."}},states:["default","hover","active"]},ResetButton:{file:"ResetButton",group:"control",description:"Reset action with a confirm flash.",exports:["ResetButton"],props:{title:{type:"string",required:!0},disabled:{type:"boolean"},done:{type:"string",required:!0,note:"Text shown after the reset."},onReset:{type:"() => void",required:!0}}},Section:{file:"Section",group:"layout",description:"Tool card: icon and name, bypass eye, reset, opens smoothly; remembers its open state.",exports:["Section","SubHeading","useSectionFocus","focusSection"],props:{title:{type:"string",required:!0},children:{type:"ReactNode",required:!0},defaultOpen:{type:"boolean",default:"true"},active:{type:"boolean"},onReset:{type:"() => void"},right:{type:"ReactNode"},icon:{type:"LucideIcon"},ai:{type:"boolean"},onBypass:{type:"() => void"},bypassed:{type:"boolean"},tabs:{type:"ReactNode"},open:{type:"boolean",note:"Caller-controlled open state."},onOpenChange:{type:"(open: boolean, alt: boolean) => void"},summary:{type:"string"},focusKey:{type:"number"},style:{type:"CSSProperties"},tool:{type:"string",note:"data-tool on the card."}},states:["open","closed","edited","bypassed","reset-glow"]},Segmented:{file:"Segmented",group:"control",description:"Segmented control with a sliding thumb; falls back to compact when labels do not fit.",exports:["Segmented"],props:{value:{type:"T",required:!0},options:{type:"{ value: T; label: string }[]",required:!0},onChange:{type:"(v: T) => void",required:!0},disabled:{type:"boolean"}},states:["default","hover","selected","disabled"]},Slider:{file:"Slider",group:"control",description:"Label and value over a thin track. Double-click label resets; click value to type.",exports:["Slider"],props:{label:{type:"string",required:!0},value:{type:"number",required:!0},min:{type:"number",required:!0},max:{type:"number",required:!0},step:{type:"number",default:"1"},defaultValue:{type:"number",default:"0"},decimals:{type:"number",default:"0"},suffix:{type:"string",default:"''"},track:{type:"string",note:"CSS background for the track."},onChange:{type:"(v: number) => void",required:!0},onCommit:{type:"() => void"},kf:{type:"SliderKeyframe"},extra:{type:"ReactNode"},hint:{type:"string"},hintTitle:{type:"string"},formatValue:{type:"(v: number) => string"},parseValue:{type:"(text: string) => number | null"}},states:["default","hover","dragging","editing","keyframed"]},SpudMark:{file:"SpudMark",group:"brand",description:"The SPUD potato mark, with an optional glow.",exports:["SpudMark"],props:{size:{type:"number",default:"14"},className:{type:"string",default:"''"},glow:{type:"boolean",default:"false"}}},ShowSwitch:{file:"Tags",group:"control",description:"Picked, rejected or all filter switch with counts.",exports:["ShowSwitch"],props:{value:{type:"Show",required:!0},counts:{type:"Record<Show, number>",required:!0},onChange:{type:"(v: Show) => void",required:!0},compact:{type:"boolean"}}},TagBar:{file:"Tags",group:"control",description:"Rating, flag and colour label bar, in tag or filter mode.",exports:["TagBar","applyTag"],props:{mode:{type:"'tag'|'filter'",required:!0}}},TagFilterButton:{file:"Tags",group:"control",description:"Button that opens the tag filter, showing shown and total counts.",exports:["TagFilterButton"],props:{shown:{type:"number",required:!0},total:{type:"number",required:!0},align:{type:"'left'|'right'",default:"right"},up:{type:"boolean",default:"true"}}},TagMarks:{file:"Tags",group:"indicator",description:"Rating, flag and label marks for one item.",exports:["TagMarks","useRejected","rejectedClass","useFilteredMedia"],props:{path:{type:"string",required:!0},className:{type:"string",default:"''"}}},ThumbCard:{file:"ThumbCard",group:"card",description:"Preview tile with name and detail; selectable, optionally draggable. ThumbGrid lays them out.",exports:["ThumbCard","ThumbGrid"],props:{thumb:{type:"ReactNode",required:!0},name:{type:"string",required:!0},detail:{type:"ReactNode"},selected:{type:"boolean"},title:{type:"string"},style:{type:"CSSProperties"},onClick:{type:"() => void"},onDoubleClick:{type:"() => void"},onPointerDown:{type:"(e: PointerEvent) => void"},onPointerEnter:{type:"() => void"},onPointerLeave:{type:"() => void"},grab:{type:"boolean"},children:{type:"ReactNode"}},states:["default","hover","selected","grab"],a11y:["role=button, tabIndex 0"]},Toggle:{file:"Toggle",group:"control",description:"Switch.",exports:["Toggle"],props:{checked:{type:"boolean",required:!0},disabled:{type:"boolean"},onChange:{type:"(v: boolean) => void",required:!0}},states:["off","on","disabled"],a11y:["role=switch"]}},L1={components:E1};/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D1=t=>t?.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function G1(t,e,i=[]){if(e==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:D1(t),size:24,node:e,...i.length>0?{aliases:i}:{}}}/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C1=t=>{let e="",i=!1;for(const n of t){if(n==="-"||n==="_"||n<=" "){i=e.length>0;continue}e.length===0?e+=n.toLowerCase():e+=i?n.toUpperCase():n,i=!1}return e};/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P1=t=>{const e=C1(t);return e.charAt(0).toUpperCase()+e.slice(1)};/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tn=(...t)=>t.filter((e,i,n)=>!!e&&e.trim()!==""&&n.indexOf(e)===i).join(" ").trim();/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lt={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function Wi(t){return t!=null}function F1(t,e={}){const i=e.attributeNames??{},n=y=>i[y]??y,o=t.size??t.width??lt.width,r=t.size??t.height??lt.height,l=t.aliases?.filter(y=>typeof y=="string"&&y.trim()!=="").map(y=>`lucide-${y}`)??[],a=[...t.name?[`lucide-${t.name}`]:[],...l],s=e.className?.split(" ").filter(Boolean)??[],u=e.includeDefaultClasses===!1?Tn(...s):Tn("lucide",...a,...s),c=e.absoluteStrokeWidth?Number(e.strokeWidth??lt["stroke-width"])*Number(t.size??t.width??lt.width)/Number(e.size??e.width??lt.width):e.strokeWidth??lt["stroke-width"];return["svg",{...Object.entries(lt).reduce((y,[h,d])=>(y[n(h)]=d,y),{}),..."color"in e&&e.color&&{[n("stroke")]:e.color},..."size"in e&&Wi(e.size)&&{[n("width")]:e.size,[n("height")]:e.size},..."width"in e&&Wi(e.width)&&{[n("width")]:e.width},..."height"in e&&Wi(e.height)&&{[n("height")]:e.height},[n("stroke-width")]:c,...u&&{[n("class")]:u},[n("viewBox")]:`0 0 ${o} ${r}`,...e.hasA11yProp===!1?{[n("aria-hidden")]:"true"}:{},..."attributes"in e&&e.attributes},t.node.map(y=>{const[h,d,m]=y,g=e.nonScalingStroke?{[n("vector-effect")]:"non-scaling-stroke",...d}:d;return m?[h,g,m]:[h,g]})]}/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function N1(t,e={}){return F1(t,{...e,attributeNames:{...e.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z1=t=>{for(const e in t)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1},O1=G.createContext({}),I1=()=>G.useContext(O1),j1=G.forwardRef(({color:t,size:e,width:i,height:n,strokeWidth:o,absoluteStrokeWidth:r,nonScalingStroke:l,className:a="",children:s,iconNode:u=[],icon:c={node:u,aliases:[],size:24},...x},y)=>{const{size:h=24,strokeWidth:d=2,absoluteStrokeWidth:m=!1,nonScalingStroke:g=!1,color:b="currentColor",className:_=""}=I1()??{},w=!!s||z1(x),[v,k,A=[]]=N1(c,{color:t??b,width:i??e??h,height:n??e??h,strokeWidth:o??d,absoluteStrokeWidth:r??m,nonScalingStroke:l??g,className:Tn(_,a),hasA11yProp:w,attributes:x});return G.createElement(v,{ref:y,...k},[...A.map(([S,R])=>G.createElement(S,R)),...Array.isArray(s)?s:[s]])});/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function W(t,e=[],i=[]){const n=typeof t=="string"?G1(t,e,i):t,o=G.forwardRef(({className:r,...l},a)=>G.createElement(j1,{ref:a,icon:n,className:r,...l}));return n.name&&(o.displayName=P1(n.name)),o}/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wr={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]};wr.node;const B1=W(wr);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kr={name:"ban",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M4.929 4.929 19.07 19.071",key:"196cmz"}]]};kr.node;const Sr=W(kr);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mr={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};Mr.node;const q1=W(Mr);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tr={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]};Tr.node;const Ar=W(Tr);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $r={name:"chevron-left",size:24,node:[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]};$r.node;const Rr=W($r);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Er={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};Er.node;const An=W(Er);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lr={name:"chevron-up",size:24,node:[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]};Lr.node;const W1=W(Lr);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dr={name:"copy",size:24,node:[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]};Dr.node;const Po=W(Dr);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gr={name:"diamond",size:24,node:[["path",{d:"M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41l-7.59-7.59a2.41 2.41 0 0 0-3.41 0Z",key:"1f1r0c"}]]};Gr.node;const H1=W(Gr);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cr={name:"eye-off",size:24,node:[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]};Cr.node;const U1=W(Cr);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pr={name:"eye",size:24,node:[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]};Pr.node;const X1=W(Pr);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fr={name:"film",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M3 7.5h4",key:"zfgn84"}],["path",{d:"M3 12h18",key:"1i2n21"}],["path",{d:"M3 16.5h4",key:"1230mu"}],["path",{d:"M17 3v18",key:"in4fa5"}],["path",{d:"M17 7.5h4",key:"myr1c1"}],["path",{d:"M17 16.5h4",key:"go4c1d"}]]};Fr.node;const Nr=W(Fr);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zr={name:"flag",size:24,node:[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528",key:"1jaruq"}]]};zr.node;const Or=W(zr);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ir={name:"funnel",size:24,node:[["path",{d:"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",key:"sc7q7i"}]],aliases:["filter"]};Ir.node;const Fo=W(Ir);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jr={name:"image",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]]};jr.node;const V1=W(jr);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Br={name:"loader-circle",size:24,node:[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],aliases:["loader-2"]};Br.node;const Y1=W(Br);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qr={name:"maximize-2",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]]};qr.node;const K1=W(qr);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wr={name:"minimize-2",size:24,node:[["path",{d:"m14 10 7-7",key:"oa77jy"}],["path",{d:"M20 10h-6V4",key:"mjg0md"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M4 14h6v6",key:"rmj7iw"}]]};Wr.node;const J1=W(Wr);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hr={name:"minus",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}]]};Hr.node;const Z1=W(Hr);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ur={name:"palette",size:24,node:[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",key:"e79jfc"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor",key:"1okk4w"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor",key:"f64h9f"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor",key:"qy21gx"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor",key:"fotxhn"}]]};Ur.node;const Q1=W(Ur);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xr={name:"rectangle-horizontal",size:24,node:[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2",key:"9lu3g6"}]]};Xr.node;const el=W(Xr);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vr={name:"rectangle-vertical",size:24,node:[["rect",{width:"12",height:"20",x:"6",y:"2",rx:"2",key:"1oxtiu"}]]};Vr.node;const tl=W(Vr);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yr={name:"rotate-ccw",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]};Yr.node;const Kr=W(Yr);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jr={name:"scissors",size:24,node:[["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["path",{d:"M8.12 8.12 12 12",key:"1alkpv"}],["path",{d:"M20 4 8.12 15.88",key:"xgtan2"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M14.8 14.8 20 20",key:"ptml3r"}]]};Jr.node;const No=W(Jr);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zr={name:"sliders-horizontal",size:24,node:[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]]};Zr.node;const il=W(Zr);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qr={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]};Qr.node;const nl=W(Qr);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const es={name:"star",size:24,node:[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]]};es.node;const ol=W(es);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ts={name:"trash",size:24,node:[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],aliases:["trash-2"]};ts.node;const al=W(ts);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const is={name:"triangle-alert",size:24,node:[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:["alert-triangle"]};is.node;const rl=W(is);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ns={name:"undo-2",size:24,node:[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",key:"f3b9sd"}]]};ns.node;const sl=W(ns);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const os={name:"volume-2",size:24,node:[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]};os.node;const ll=W(os);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const as={name:"volume-x",size:24,node:[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z",key:"1p7khw"}],["path",{d:"m16.5 14.5 5-5",key:"cul3yw"}],["path",{d:"m16.5 9.5 5 5",key:"1akey5"}]]};as.node;const ul=W(as);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rs={name:"wand-sparkles",size:24,node:[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",key:"ul74o6"}],["path",{d:"m14 7 3 3",key:"1r5n42"}],["path",{d:"M5 6v4",key:"ilb8ba"}],["path",{d:"M19 14v4",key:"blhpug"}],["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M7 8H3",key:"zfb6yr"}],["path",{d:"M21 16h-4",key:"1cnmox"}],["path",{d:"M11 3H9",key:"1obp7u"}]],aliases:["wand-2"]};rs.node;const cl=W(rs);/**
 * @license lucide-react v1.60.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ss={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};ss.node;const xl=W(ss),zo=[23.976,24,25,29.97,30];function rt(t){if(!t||!Number.isFinite(t)||t>240)return 30;for(const e of[23.976,24,25,29.97,30,48,50,59.94,60,120])if(Math.abs(e-t)<.01)return e;return Math.round(t*1e3)/1e3}const ut=t=>String(+rt(t).toFixed(3));function io(t){if(!t||!(t.fps>0)||!(t.sourceFps>0))return 1;const e=rt(t.fps)/rt(t.sourceFps);return Math.abs(e-1)<1e-9?1:e}function yl(t,e,i="mute"){if(t===null||!(t>0)||!(e>0))return null;const n={fps:rt(t),sourceFps:rt(e),audio:i};return io(n)===1?null:n}function Oo(t){if(!t||typeof t!="object")return;const e={};for(const[i,n]of Object.entries(t)){const o=n;o&&Number.isFinite(o.x)&&Number.isFinite(o.y)&&(e[i]={x:o.x,y:o.y})}return Object.keys(e).length?e:void 0}const Io=t=>{let e;const i=new Set,n=(u,c)=>{const x=typeof u=="function"?u(e):u;if(!Object.is(x,e)){const y=e;e=c??(typeof x!="object"||x===null)?x:Object.assign({},e,x),i.forEach(h=>h(e,y))}},o=()=>e,a={setState:n,getState:o,getInitialState:()=>s,subscribe:u=>(i.add(u),()=>i.delete(u))},s=e=t(n,o,a);return a},hl=(t=>t?Io(t):Io),dl=t=>t;function ml(t,e=dl){const i=oi.useSyncExternalStore(t.subscribe,oi.useCallback(()=>e(t.getState()),[t,e]),oi.useCallback(()=>e(t.getInitialState()),[t,e]));return oi.useDebugValue(i),i}const jo=t=>{const e=hl(t),i=n=>ml(e,n);return Object.assign(i,e),i},Me=(t=>t?jo(t):jo),vi=4,Bo=100,fl=20,pl=180,gl=60,qo=(t,e,i)=>Math.min(i,Math.max(e,t)),vl=t=>(t%360+360)%360;function no(t){return Array.isArray(t)?t.filter(e=>!!e&&typeof e=="object").map(e=>({hue:vl(Number(e.hue)),amount:e.amount===void 0?0:qo(Number(e.amount),-Bo,Bo),width:e.width===void 0?gl:qo(Number(e.width),fl,pl)})).filter(e=>Number.isFinite(e.hue)&&Number.isFinite(e.amount)&&Number.isFinite(e.width)).slice(0,vi):[]}function bl(t){const e=new Float32Array(vi*3);return t.slice(0,vi).forEach((i,n)=>e.set([i.hue,i.amount/100,i.width],n*3)),e}const $n={lift:{neutral:0,min:-.1,max:.1,step:.001,decimals:3},gamma:{neutral:0,min:-1,max:1,step:.01,decimals:2},gain:{neutral:1,min:0,max:4,step:.01,decimals:2},offset:{neutral:25,min:0,max:50,step:.1,decimals:2}},ls=.5,Hi=t=>({y:t,r:t,g:t,b:t}),us=()=>({lift:Hi(0),gamma:Hi(0),gain:Hi(1),offset:{r:25,g:25,b:25},hue:0,lumMix:100,pivot:ls}),Ui=t=>!!t&&typeof t=="object"&&!Array.isArray(t),Rn=(t,e,i)=>Math.max(e,Math.min(i,t)),Ne=(t,e,i,n)=>typeof t=="number"&&Number.isFinite(t)?Rn(t,e,i):n;function cs(t){const e=us();if(!Ui(t))return e;const i=r=>{const l=$n[r],a=Ui(t[r])?t[r]:{};return{y:Ne(a.y,l.min,l.max,l.neutral),r:Ne(a.r,l.min,l.max,l.neutral),g:Ne(a.g,l.min,l.max,l.neutral),b:Ne(a.b,l.min,l.max,l.neutral)}},n=Ui(t.offset)?t.offset:{},o=$n.offset;return{lift:i("lift"),gamma:i("gamma"),gain:i("gain"),offset:{r:Ne(n.r,o.min,o.max,o.neutral),g:Ne(n.g,o.min,o.max,o.neutral),b:Ne(n.b,o.min,o.max,o.neutral)},hue:Ne(t.hue,-100,100,e.hue),lumMix:Ne(t.lumMix,0,100,e.lumMix),pivot:Ne(t.pivot,.01,.99,e.pivot)}}function Wo(t){if(!t)return!0;const e=(i,n)=>i.y===n&&i.r===n&&i.g===n&&i.b===n;return e(t.lift,0)&&e(t.gamma,0)&&e(t.gain,1)&&t.offset.r===25&&t.offset.g===25&&t.offset.b===25&&t.hue===0}function _l(t){const e=t/100*Math.PI,i=Math.cos(e),n=Math.sin(e)/Math.sqrt(3),o=(1-i)/3;return[i+o,o+n,o-n,o-n,i+o,o+n,o+n,o-n,i+o]}function wl(t,e=0){return{lift:[t.lift.r,t.lift.g,t.lift.b],gamma:[t.gamma.r,t.gamma.g,t.gamma.b],gain:[t.gain.r,t.gain.g,t.gain.b],offset:[(t.offset.r-25)/100,(t.offset.g-25)/100,(t.offset.b-25)/100],master:[t.lift.y+e,t.gamma.y,t.gain.y],lumMix:t.lumMix/100,hue:_l(t.hue),hueTurn:-Math.PI*t.hue/100}}function kl(t,e,i){const n=(r,l,a)=>{const s=$n[r];return Rn(l+(a-s.neutral)*i,s.min,s.max)},o=r=>({y:n(r,t[r].y,e[r].y),r:n(r,t[r].r,e[r].r),g:n(r,t[r].g,e[r].g),b:n(r,t[r].b,e[r].b)});return{lift:o("lift"),gamma:o("gamma"),gain:o("gain"),offset:{r:n("offset",t.offset.r,e.offset.r),g:n("offset",t.offset.g,e.offset.g),b:n("offset",t.offset.b,e.offset.b)},hue:Rn(t.hue+e.hue*i,-100,100),lumMix:t.lumMix,pivot:t.pivot}}const me=[.3127,.329],Li={r:[.64,.33],g:[.3,.6],b:[.15,.06],w:me},Ye={r:[.708,.292],g:[.17,.797],b:[.131,.046],w:me},Sl={r:[.7347,.2653],g:[.0263,.9737],b:[.1173,-.0224],w:me},Ml={r:[.766,.275],g:[.225,.8],b:[.089,-.087],w:me},Tl={r:[.73,.28],g:[.165,.84],b:[.1,-.03],w:me},Al={r:[.71,.31],g:[.21,.88],b:[.09,-.08],w:me},$l={r:[.7347,.2653],g:[.16,.84],b:[.09,-.08],w:me},Rl={r:[.76972,.322868],g:[.253439,.964892],b:[.14077,.035651],w:me},Ho={r:[.74,.27],g:[.17,1.14],b:[.08,-.1],w:me},El={r:[.73,.28],g:[.14,.855],b:[.1,-.05],w:me},Ll={r:[.684,.313],g:[.221,.848],b:[.0861,-.102],w:me},Dl={r:[.7347,.2653],g:[.1424,.8576],b:[.0991,-.0308],w:me},Gl={r:[.780308,.304253],g:[.121595,1.493994],b:[.095612,-.084589],w:me},Cl={r:[.7177215,.3171181],g:[.228041,.861569],b:[.1005841,-.0820452],w:me},pe={cut1:89e-5,cut2:.100537775223865,a:.555556,b:.009468,c:.344676,d:.790453,e:8.735631,f:.092864},ge={cut1:889e-6,cut2:.100686685370811,a:5.555556,b:.064829,c:.245281,d:.384316,e:8.799461,f:.092864},Pl={cut:171.2102946929/1023},Ze={cut1:.01,cut2:.181,b:.00873,c:.241514,d:.598206},de={r0:-.05641088,rt:.01,c:47.28711236,beta:.00964052,gamma:.08550479,delta:.69336945},Qe={a:3.664203,b:.088721,c:.399089,d:.47234},ve={cut:.0078,logCut:.14,s:6.025,o:.0929,a:.9892,b:.0108,c:.256663,d:.584555},te={h:475,a:16.285770761945304,k1:.059439938321493,b1:.304985337243402,k2:2.96093524549225,b2:.148314799066323,mid:.18,lin2:.028961695254132},ke={c:.24136077,k:87.09937546,o:.092864125},Y={c:.36726845,k:14.98325,oLo:.12783901,oHi:.12240537,s:1.9754798,o:.12512219,cutLo:.097465473,cutHi:.15277891},We={c:.432699,b:.037584,d:.646596,toe:.030001222851889303},Oe={cut1:.328,cut2:452/1023,a:650/1023,b:.0075,c:150/1023,d:619/1023},he={cut:.010591,a:5.555556,b:.052272,c:.24719,d:.385537,e:5.367655,f:.092809},Xi=(2**18-16)/117.45,ai=928/1023,Vi=95/1023,Te={a:Xi,b:ai,c:Vi,s:7*Math.LN2*2**(7-14*Vi/ai)/(Xi*ai),t:(2**(14*(-Vi/ai)+6)-64)/Xi},He={a:.224282,b:155.975327,c:.01,g:15.1927},fe={A:.08692876065491224,B:.005494072432257808,C:.5300133392291939,D:8.283605932402494,E:.09246575342465753,linCut:.005},be={cut1:.006,cut2:.138,a:8,b:.09,c:.27,d:1.3,e:.0115,f:.6},bi=.17883277,Fl=1-4*bi,Nl=.5-bi*Math.log(4*bi),Le={a:bi,b:Fl,c:Nl,scale:.18/(.38*.38/3)},re={m1:2610/16384,m2:2523/4096*128,c1:3424/4096,c2:2413/4096*32,c3:2392/4096*32,grey:26,gamma:1.2},En=[{id:"rec709",label:"Standard (Rec.709)",short:"Standard",index:0,gamut:Li,gamutName:"Rec.709",maker:null},{id:"flog",label:"Fujifilm F-Log",short:"F-Log",index:1,gamut:Ye,gamutName:"F-Gamut",maker:"Fujifilm"},{id:"flog2",label:"Fujifilm F-Log2",short:"F-Log2",index:2,gamut:Ye,gamutName:"F-Gamut",maker:"Fujifilm"},{id:"flog2c",label:"Fujifilm F-Log2 C",short:"F-Log2 C",index:3,gamut:Sl,gamutName:"F-Gamut C",maker:"Fujifilm"},{id:"slog3",label:"Sony S-Log3 (S-Gamut3.Cine)",short:"S-Log3",index:4,gamut:Ml,gamutName:"S-Gamut3.Cine",maker:"Other"},{id:"vlog",label:"Panasonic V-Log",short:"V-Log",index:5,gamut:Tl,gamutName:"V-Gamut",maker:"Other"},{id:"applelog",label:"Apple Log",short:"Apple Log",index:6,gamut:Ye,gamutName:"Rec.2020",maker:"Other",nominal:!0},{id:"dlogm",label:"DJI D-Log M (fitted)",short:"D-Log M",index:7,gamut:Rl,gamutName:"D-Log M (fitted)",maker:"DJI",nominal:!0},{id:"dlog",label:"DJI D-Log (D-Gamut)",short:"D-Log",index:8,gamut:Al,gamutName:"D-Gamut",maker:"DJI"},{id:"dlog2",label:"DJI D-Log2 (D-Gamut2)",short:"D-Log2",index:9,gamut:$l,gamutName:"D-Gamut2",maker:"DJI"},{id:"clog2",label:"Canon Log 2 (Cinema Gamut)",short:"C-Log2",index:10,gamut:Ho,gamutName:"Cinema Gamut",maker:"Other"},{id:"clog3",label:"Canon Log 3 (Cinema Gamut)",short:"C-Log3",index:11,gamut:Ho,gamutName:"Cinema Gamut",maker:"Other"},{id:"slog2",label:"Sony S-Log2 (S-Gamut)",short:"S-Log2",index:12,gamut:El,gamutName:"S-Gamut",maker:"Other"},{id:"nlog",label:"Nikon N-Log",short:"N-Log",index:13,gamut:Ye,gamutName:"N-Gamut (Rec.2020)",maker:"Other"},{id:"logc3",label:"ARRI LogC3 (EI 800, AWG3)",short:"LogC3",index:14,gamut:Ll,gamutName:"ALEXA Wide Gamut 3",maker:"Other"},{id:"logc4",label:"ARRI LogC4 (AWG4)",short:"LogC4",index:15,gamut:Dl,gamutName:"ARRI Wide Gamut 4",maker:"Other"},{id:"log3g10",label:"RED Log3G10 (REDWideGamutRGB)",short:"Log3G10",index:16,gamut:Gl,gamutName:"REDWideGamutRGB",maker:"Other"},{id:"bmdfilm5",label:"Blackmagic Film Gen 5",short:"BMD Film 5",index:17,gamut:Cl,gamutName:"Blackmagic Wide Gamut",maker:"Other"},{id:"llog",label:"Leica L-Log",short:"L-Log",index:18,gamut:Ye,gamutName:"Rec.2020",maker:"Other"},{id:"hlg",label:"HLG (Rec.2100)",short:"HLG",index:19,gamut:Ye,gamutName:"Rec.2020",maker:"HDR",nominal:!0},{id:"pq",label:"PQ / HDR10 (Rec.2100)",short:"PQ",index:20,gamut:Ye,gamutName:"Rec.2020",maker:"HDR",nominal:!0}],zl=t=>En.some(e=>e.id===t),Ln=t=>En.find(e=>e.id===t)??En[0],Di=(t,e)=>t.map(i=>e[0].map((n,o)=>i.reduce((r,l,a)=>r+l*e[a][o],0)));function pt(t){const[[e,i,n],[o,r,l],[a,s,u]]=t,c=r*u-l*s,x=l*a-o*u,y=o*s-r*a,h=e*c+i*x+n*y;return[[c/h,(n*s-i*u)/h,(i*l-n*r)/h],[x/h,(e*u-n*a)/h,(n*o-e*l)/h],[y/h,(i*a-e*s)/h,(e*r-i*o)/h]]}const ri=([t,e])=>[t/e,1,(1-t-e)/e];function At(t){const e=[ri(t.r),ri(t.g),ri(t.b)],i=[0,1,2].map(o=>e.map(r=>r[o])),n=Di(pt(i),ri(t.w).map(o=>[o])).map(o=>o[0]);return i.map(o=>o.map((r,l)=>r*n[l]))}const Uo=new Map;function oo(t){let e=Uo.get(t);return e||Uo.set(t,e=Di(pt(At(Li)),At(Ln(t).gamut))),e}const Ol=t=>pt(oo(t)),p=t=>{const e=String(t);return/[.e]/.test(e)?e:`${e}.0`},Il=`
float logToLinear(float v) {
  float cv = v * ${p(876/1023)} + ${p(64/1023)};
  if (u_input == 1) return cv < ${p(pe.cut2)} ? (cv - ${p(pe.f)}) / ${p(pe.e)} : (pow(10.0, (cv - ${p(pe.d)}) / ${p(pe.c)}) - ${p(pe.b)}) / ${p(pe.a)};
  if (u_input == 2 || u_input == 3) return cv < ${p(ge.cut2)} ? (cv - ${p(ge.f)}) / ${p(ge.e)} : (pow(10.0, (cv - ${p(ge.d)}) / ${p(ge.c)}) - ${p(ge.b)}) / ${p(ge.a)};
  if (u_input == 4) return cv >= ${p(Pl.cut)} ? pow(10.0, (cv * 1023.0 - 420.0) / 261.5) * 0.19 - 0.01 : (cv * 1023.0 - 95.0) * ${p(.01125/(171.2102946929-95))};
  if (u_input == 5) return cv < ${p(Ze.cut2)} ? (cv - 0.125) / 5.6 : pow(10.0, (cv - ${p(Ze.d)}) / ${p(Ze.c)}) - ${p(Ze.b)};
  if (u_input == 7) return (pow(10.0, (v - ${p(Qe.d)}) / ${p(Qe.c)}) - ${p(Qe.b)}) / ${p(Qe.a)};
  if (u_input == 8) return cv <= ${p(ve.logCut)} ? (cv - ${p(ve.o)}) / ${p(ve.s)} : (pow(10.0, (cv - ${p(ve.d)}) / ${p(ve.c)}) - ${p(ve.b)}) / ${p(ve.a)};
  if (u_input == 9) return cv >= ${p(te.b1)} ? ${p(te.h/(2**te.a-1))} * (exp2(${p(te.a)} * cv) - 1.0) : cv >= ${p(te.b2)} ? exp2((cv - ${p(te.b1)}) / ${p(te.k1)} + ${p(Math.log2(te.mid))}) : (cv - ${p(te.b2)}) / ${p(te.k2)} + ${p(te.lin2)};
  if (u_input == 10) return 0.9 * (cv < ${p(ke.o)} ? -(pow(10.0, (${p(ke.o)} - cv) / ${p(ke.c)}) - 1.0) / ${p(ke.k)} : (pow(10.0, (cv - ${p(ke.o)}) / ${p(ke.c)}) - 1.0) / ${p(ke.k)});
  if (u_input == 11) return 0.9 * (cv < ${p(Y.cutLo)} ? -(pow(10.0, (${p(Y.oLo)} - cv) / ${p(Y.c)}) - 1.0) / ${p(Y.k)} : cv <= ${p(Y.cutHi)} ? (cv - ${p(Y.o)}) / ${p(Y.s)} : (pow(10.0, (cv - ${p(Y.oHi)}) / ${p(Y.c)}) - 1.0) / ${p(Y.k)});
  if (u_input == 12) return ${p(.9*219/155)} * (v >= ${p(We.toe)} ? pow(10.0, (v - ${p(We.d)}) / ${p(We.c)}) - ${p(We.b)} : (v - ${p(We.toe)}) / 5.0);
  if (u_input == 13) { float t = cv / ${p(Oe.a)}; return cv < ${p(Oe.cut2)} ? t * t * t - ${p(Oe.b)} : exp((cv - ${p(Oe.d)}) / ${p(Oe.c)}); }
  if (u_input == 14) return cv > ${p(he.e*he.cut+he.f)} ? (pow(10.0, (cv - ${p(he.d)}) / ${p(he.c)}) - ${p(he.b)}) / ${p(he.a)} : (cv - ${p(he.f)}) / ${p(he.e)};
  if (u_input == 15) return cv >= 0.0 ? (exp2(14.0 * (cv - ${p(Te.c)}) / ${p(Te.b)} + 6.0) - 64.0) / ${p(Te.a)} : cv * ${p(Te.s)} + ${p(Te.t)};
  if (u_input == 16) return cv < 0.0 ? cv / ${p(He.g)} - ${p(He.c)} : (pow(10.0, cv / ${p(He.a)}) - 1.0) / ${p(He.b)} - ${p(He.c)};
  if (u_input == 17) return cv < ${p(fe.D*fe.linCut+fe.E)} ? (cv - ${p(fe.E)}) / ${p(fe.D)} : exp((cv - ${p(fe.C)}) / ${p(fe.A)}) - ${p(fe.B)};
  if (u_input == 18) return cv <= ${p(be.cut2)} ? (cv - ${p(be.b)}) / ${p(be.a)} : (pow(10.0, (cv - ${p(be.f)}) / ${p(be.c)}) - ${p(be.e)}) / ${p(be.d)};
  if (u_input == 19) { float e = max(v, 0.0); return ${p(Le.scale)} * (e <= 0.5 ? e * e / 3.0 : (exp((e - ${p(Le.c)}) / ${p(Le.a)}) + ${p(Le.b)}) / 12.0); }
  if (u_input == 20) { float p = pow(max(v, 0.0), ${p(1/re.m2)}); float n = 10000.0 * pow(max(p - ${p(re.c1)}, 0.0) / (${p(re.c2)} - ${p(re.c3)} * p), ${p(1/re.m1)}); return 0.18 * pow(n / ${p(re.grey)}, ${p(1/re.gamma)}); }
  float pt = ${p(de.c*(de.rt-de.r0)**2)};
  return v >= pt ? exp2((v - ${p(de.delta)}) / ${p(de.gamma)}) - ${p(de.beta)} : sqrt(max(v, 0.0) / ${p(de.c)}) + ${p(de.r0)};
}`,jl=`
float linearToLog(float x, int id) {
  if (id == 1) return x >= ${p(pe.cut1)} ? ${p(pe.c)} * log(${p(pe.a)} * x + ${p(pe.b)}) / log(10.0) + ${p(pe.d)} : ${p(pe.e)} * x + ${p(pe.f)};
  if (id == 2 || id == 3) return x >= ${p(ge.cut1)} ? ${p(ge.c)} * log(${p(ge.a)} * x + ${p(ge.b)}) / log(10.0) + ${p(ge.d)} : ${p(ge.e)} * x + ${p(ge.f)};
  if (id == 4) return x >= 0.01125 ? (420.0 + log((x + 0.01) / 0.19) / log(10.0) * 261.5) / 1023.0 : (x * ${p((171.2102946929-95)/.01125)} + 95.0) / 1023.0;
  if (id == 5) return x < ${p(Ze.cut1)} ? 5.6 * x + 0.125 : ${p(Ze.c)} * log(x + ${p(Ze.b)}) / log(10.0) + ${p(Ze.d)};
  if (id == 7) return ${p(Qe.c)} * log(max(${p(Qe.a)} * x + ${p(Qe.b)}, 1e-6)) / log(10.0) + ${p(Qe.d)};
  if (id == 8) return x <= ${p(ve.cut)} ? ${p(ve.s)} * x + ${p(ve.o)} : ${p(ve.c)} * log(${p(ve.a)} * x + ${p(ve.b)}) / log(10.0) + ${p(ve.d)};
  if (id == 9) return x >= ${p(te.mid)} ? log2(x * ${p((2**te.a-1)/te.h)} + 1.0) / ${p(te.a)} : x >= ${p(te.lin2)} ? ${p(te.k1)} * log2(x / ${p(te.mid)}) + ${p(te.b1)} : ${p(te.k2)} * (x - ${p(te.lin2)}) + ${p(te.b2)};
  if (id == 10) { float r = x / 0.9; return r < 0.0 ? -${p(ke.c)} * log(-r * ${p(ke.k)} + 1.0) / log(10.0) + ${p(ke.o)} : ${p(ke.c)} * log(r * ${p(ke.k)} + 1.0) / log(10.0) + ${p(ke.o)}; }
  if (id == 11) { float r = x / 0.9; return r < ${p((Y.cutLo-Y.o)/Y.s)} ? -${p(Y.c)} * log(-r * ${p(Y.k)} + 1.0) / log(10.0) + ${p(Y.oLo)} : r <= ${p((Y.cutHi-Y.o)/Y.s)} ? ${p(Y.s)} * r + ${p(Y.o)} : ${p(Y.c)} * log(r * ${p(Y.k)} + 1.0) / log(10.0) + ${p(Y.oHi)}; }
  if (id == 12) { float r = x * ${p(155/219/.9)}; float y = r >= 0.0 ? ${p(We.c)} * log(r + ${p(We.b)}) / log(10.0) + ${p(We.d)} : r * 5.0 + ${p(We.toe)}; return y * ${p(876/1023)} + ${p(64/1023)}; }
  if (id == 13) { float t = x + ${p(Oe.b)}; return x < ${p(Oe.cut1)} ? ${p(Oe.a)} * sign(t) * pow(abs(t), ${p(1/3)}) : ${p(Oe.c)} * log(x) + ${p(Oe.d)}; }
  if (id == 14) return x > ${p(he.cut)} ? ${p(he.c)} * log(${p(he.a)} * x + ${p(he.b)}) / log(10.0) + ${p(he.d)} : ${p(he.e)} * x + ${p(he.f)};
  if (id == 15) return x >= ${p(Te.t)} ? (log2(${p(Te.a)} * x + 64.0) - 6.0) / 14.0 * ${p(Te.b)} + ${p(Te.c)} : (x - ${p(Te.t)}) / ${p(Te.s)};
  if (id == 16) { float r = x + ${p(He.c)}; return r < 0.0 ? r * ${p(He.g)} : ${p(He.a)} * log(r * ${p(He.b)} + 1.0) / log(10.0); }
  if (id == 17) return x < ${p(fe.linCut)} ? ${p(fe.D)} * x + ${p(fe.E)} : ${p(fe.A)} * log(x + ${p(fe.B)}) + ${p(fe.C)};
  if (id == 18) return x <= ${p(be.cut1)} ? ${p(be.a)} * x + ${p(be.b)} : ${p(be.c)} * log(${p(be.d)} * x + ${p(be.e)}) / log(10.0) + ${p(be.f)};
  if (id == 19) { float e = max(x, 0.0) / ${p(Le.scale)}; return e <= ${p(1/12)} ? sqrt(3.0 * e) : ${p(Le.a)} * log(12.0 * e - ${p(Le.b)}) + ${p(Le.c)}; }
  if (id == 20) { float y = pow(${p(re.grey/1e4)} * pow(max(x, 0.0) / 0.18, ${p(re.gamma)}), ${p(re.m1)}); return pow((${p(re.c1)} + ${p(re.c2)} * y) / (1.0 + ${p(re.c3)} * y), ${p(re.m2)}); }
  if (x >= ${p(de.rt)}) return ${p(de.gamma)} * log2(x + ${p(de.beta)}) + ${p(de.delta)};
  return x >= ${p(de.r0)} ? ${p(de.c)} * (x - ${p(de.r0)}) * (x - ${p(de.r0)}) : 0.0;
}`,Bl={r:[.8,.313],g:[.1682,.9877],b:[.079,-.1155],w:me},ze={a:.0075,b:7,c:.07329248,m:10.44426855,linCut:.00262409,logCut:.02740668},Gi=()=>Di(pt(At(Bl)),At(Li)),ao=()=>pt(Gi()),_i=t=>`mat3(${[0,1,2].flatMap(e=>t.map(i=>p(+i[e].toFixed(9)))).join(", ")})`,xs=`
const mat3 TO_DWG = ${_i(Gi())};
const mat3 FROM_DWG = ${_i(ao())};
float diEnc(float x) { return x <= ${p(ze.linCut)} ? x * ${p(ze.m)} : (log2(x + ${p(ze.a)}) + ${p(ze.b)}) * ${p(ze.c)}; }
float diDec(float y) { return y <= ${p(ze.logCut)} ? y / ${p(ze.m)} : exp2(y / ${p(ze.c)} - ${p(ze.b)}) - ${p(ze.a)}; }
vec3 diEnc3(vec3 x) { return vec3(diEnc(x.r), diEnc(x.g), diEnc(x.b)); }
vec3 diDec3(vec3 y) { return vec3(diDec(y.r), diDec(y.g), diDec(y.b)); }`,Xo={grey:.42,white:28,g:1.35,t:.006,pathWhite:.6,mixChannel:.25,knee:.6903};function ql({grey:t,white:e,g:i,t:n}){const o=((t+.055)/1.055)**2.4,r=(1+Math.sqrt(1+4*n))/2,l=c=>{const x=r/(e/(e+c))**i,y=x*(.18/(.18+c))**i;return{m:x,err:y*y/(y+n)-o}};let a=1e-4,s=50;for(let c=0;c<200;c++){const x=(a+s)/2;l(x).err>0?a=x:s=x}const u=(a+s)/2;return{m:l(u).m,s:u}}const Z={...Xo,...ql(Xo)},mt=()=>Di(pt(At(Ye)),At(Li)),ys=`
const mat3 FILMIC_IN = ${_i(mt())};
const mat3 FILMIC_OUT = ${_i(pt(mt()))};
float filmicTone(float x) {
  float v = max(x, 0.0);
  float f = ${p(+Z.m.toFixed(9))} * pow(v / (v + ${p(+Z.s.toFixed(9))}), ${p(Z.g)});
  return min(f * f / (f + ${p(Z.t)}), 1.0);
}
// Filmic: the tonescale on max(R, G, B) in Rec.2020 (hue kept), a path to white, a little per-channel mixed back.
vec3 filmicOut(vec3 lin) {
  vec3 c = max(FILMIC_IN * lin, vec3(-0.02));
  float n = max(max(c.r, c.g), max(c.b, 1e-7));
  float tn = filmicTone(n);
  float w = smoothstep(${p(Z.pathWhite)}, 1.0, tn);
  vec3 r = c / n;
  vec3 hp = tn * (r + (1.0 - r) * w);
  vec3 pc = vec3(filmicTone(c.r), filmicTone(c.g), filmicTone(c.b));
  return FILMIC_OUT * mix(hp, pc, ${p(Z.mixChannel)});
}
// Saturation compressed towards luma once a channel needs more than the knee of its room to 0 or 1.
vec3 satCompress(vec3 c) {
  float y = luma(c);
  float need = 0.0;
  for (int i = 0; i < 3; i++) {
    float room = max(c[i] < y ? y : 1.0 - y, 1e-6);
    need = max(need, abs(c[i] - y) / room);
  }
  const float knee = ${p(Z.knee)};
  if (need > knee) c = y + (c - y) * ((knee + (1.0 - knee) * tanh((need - knee) / (1.0 - knee))) / need);
  return c;
}`,Wl=64,Hl=()=>({luminance:!0,lumMin:65,lumMax:100,lumSmooth:20,color:!1,hue:30,hueWidth:25,hueSmooth:30,satMin:10}),Yt=t=>!!t&&(t.luminance||t.color);function Vo(t){if(!et(t))return;const e=Hl(),i={luminance:typeof t.luminance=="boolean"?t.luminance:e.luminance,lumMin:U(t.lumMin,0,100,e.lumMin),lumMax:U(t.lumMax,0,100,e.lumMax),lumSmooth:U(t.lumSmooth,0,100,e.lumSmooth),color:typeof t.color=="boolean"?t.color:e.color,hue:(U(t.hue,-720,720,e.hue)%360+360)%360,hueWidth:U(t.hueWidth,0,180,e.hueWidth),hueSmooth:U(t.hueSmooth,0,100,e.hueSmooth),satMin:U(t.satMin,0,100,e.satMin)};return i.lumMin>i.lumMax&&([i.lumMin,i.lumMax]=[i.lumMax,i.lumMin]),i}function Ul(t){const e=Yt(t)&&t.luminance,i=Yt(t)&&t.color;return[e?t.lumMin/100:0,e?t.lumMax/100:1,e?Math.max(.002,t.lumSmooth/200):.002,e?1:0,i?t.hue:0,i?t.hueWidth:180,i?Math.max(.5,t.hueSmooth/100*90):.5,i?t.satMin/100:-1]}const ro=["exposure","contrast","highlights","shadows","whites","blacks","temperature","tint","saturation","clarity","dehaze","sharpness"],Xl={exposure:[-5,5],contrast:[-100,100],highlights:[-100,100],shadows:[-100,100],whites:[-100,100],blacks:[-100,100],temperature:[-100,100],tint:[-100,100],saturation:[-100,100],clarity:[-100,100],dehaze:[-100,100],sharpness:[-100,100]},Vl=8,so=1536,Yl=768,Ve=t=>t==="ai-subject"||t==="ai-sky"||t==="ai-foreground"||t==="ai-depth";let Kl=0;const Yo=()=>`m${Date.now().toString(36)}${(Kl++).toString(36)}${Math.random().toString(36).slice(2,6)}`,ii=()=>({exposure:0,contrast:0,highlights:0,shadows:0,whites:0,blacks:0,temperature:0,tint:0,saturation:0,clarity:0,dehaze:0,sharpness:0}),et=t=>!!t&&typeof t=="object"&&!Array.isArray(t),U=(t,e,i,n)=>typeof t=="number"&&Number.isFinite(t)?Math.min(i,Math.max(e,t)):n,Jl=["radial","linear","brush","polygon","ai-subject","ai-sky","ai-foreground","ai-depth"],Zl=["additive","subtractive","intersect"];function Ql(t,e){if(t==="radial")return{centerX:U(e.centerX,-1,2,.5),centerY:U(e.centerY,-1,2,.5),radiusX:U(e.radiusX,.001,4,.25),radiusY:U(e.radiusY,.001,4,.25),rotation:U(e.rotation,-360,360,0),feather:U(e.feather,0,1,.5)};if(t==="linear")return{startX:U(e.startX,-1,2,.25),startY:U(e.startY,-1,2,.5),endX:U(e.endX,-1,2,.75),endY:U(e.endY,-1,2,.5),range:U(e.range,.001,2,.1)};if(t==="polygon"){const n=Array.isArray(e.points)?e.points.filter(r=>typeof r=="number"&&Number.isFinite(r)):[],o=n.slice(0,Math.min(n.length>>1,Wl)*2).map(r=>Math.min(2,Math.max(-1,r)));return{points:o.length>=6?o:[.3,.3,.7,.3,.7,.7,.3,.7],feather:U(e.feather,0,100,0)}}if(t==="brush")return{lines:(Array.isArray(e.lines)?e.lines.filter(et):[]).map(o=>({tool:o.tool==="eraser"?"eraser":"brush",size:U(o.size,5e-4,1,.05),feather:U(o.feather,0,1,.5),flow:U(o.flow,1,100,100),points:Array.isArray(o.points)?o.points.filter(r=>typeof r=="number"&&Number.isFinite(r)).slice(0,o.points.length>>1<<1):[]}))};if(t==="ai-depth"){const n=U(e.near,0,1,0),o=U(e.far,0,1,.3);return{grow:0,feather:U(e.feather,0,100,30),near:Math.min(n,o),far:Math.max(n,o),...typeof e.photo=="string"&&e.photo?{photo:e.photo}:{}}}const i=Array.isArray(e.box)&&e.box.length===4&&e.box.every(n=>typeof n=="number"&&Number.isFinite(n))?e.box:void 0;return{grow:U(e.grow,-100,100,0),feather:U(e.feather,0,100,0),...i?{box:i}:{},...typeof e.photo=="string"&&e.photo?{photo:e.photo}:{}}}function lo(t){return Array.isArray(t)?t.filter(et).map(e=>{const i=ii();if(et(e.adjustments))for(const o of ro)i[o]=U(e.adjustments[o],...Xl[o],0);const n=Array.isArray(e.subMasks)?e.subMasks.filter(et):[];return{id:typeof e.id=="string"&&e.id?e.id:Yo(),name:typeof e.name=="string"?e.name:"Mask",visible:e.visible!==!1,invert:e.invert===!0,opacity:U(e.opacity,0,100,100),adjustments:i,...Vo(e.range)&&{range:Vo(e.range)},subMasks:n.filter(o=>Jl.includes(o.type)).map(o=>{const r=o.type;return{id:typeof o.id=="string"&&o.id?o.id:Yo(),type:r,visible:o.visible!==!1,invert:o.invert===!0,opacity:U(o.opacity,0,100,100),mode:Zl.includes(o.mode)?o.mode:"additive",parameters:Ql(r,et(o.parameters)?o.parameters:{}),...!Ve(r)&&e0(o)}})}}):[]}function e0(t){const e={},i=t.track;if(et(i)&&Array.isArray(i.box0)&&i.box0.length===4&&Array.isArray(i.samples)&&i.samples.length%6===0&&[...i.box0,...i.samples,i.t0].every(o=>typeof o=="number"&&Number.isFinite(o))&&(e.track={t0:i.t0,box0:i.box0,samples:i.samples,...i.followSize===!0&&{followSize:!0}}),Array.isArray(t.nudges)){const n=t.nudges.filter(et).filter(o=>[o.t,o.dx,o.dy,o.s].every(r=>typeof r=="number"&&Number.isFinite(r))).map(o=>({t:o.t,dx:Yi(o.dx,-2,2),dy:Yi(o.dy,-2,2),s:Yi(o.s,.05,20)})).sort((o,r)=>o.t-r.t);n.length&&(e.nudges=n)}return e}function uo(t,e){let i=!1;const n=t.map(o=>o.subMasks.some(r=>Ve(r.type)&&r.parameters.photo!==e)?(i=!0,{...o,subMasks:o.subMasks.map(r=>Ve(r.type)?{...r,parameters:{...r.parameters,photo:e}}:r)}):o);return i?n:t}const t0=t=>ro.some(e=>t.adjustments[e]!==0),i0=t=>t.subMasks.length>0||Yt(t.range);function n0(t,e,i=so){const n=Math.min(1,i/Math.max(t,e,1));return{w:Math.max(1,Math.round(t*n)),h:Math.max(1,Math.round(e*n))}}const Ie=t=>t<0?0:t>1?1:t,Yi=(t,e,i)=>t<e?e:t>i?i:t;function o0(t,e,i,n=new Float32Array(e*i)){const o=t.centerX*e,r=t.centerY*i,l=Math.max(t.radiusX*e,.01),a=Math.max(t.radiusY*i,.01),s=t.rotation*Math.PI/180,u=Math.cos(s),c=Math.sin(s),x=1-Ie(t.feather),y=Math.max(1-x,.01);for(let h=0;h<i;h++){const d=h+.5-r;for(let m=0;m<e;m++){const g=m+.5-o,b=(g*u+d*c)/l,_=(-g*c+d*u)/a;n[h*e+m]=Ie(1-(Math.sqrt(b*b+_*_)-x)/y)}}return n}function a0(t,e,i,n=new Float32Array(e*i)){const o=t.startX*e,r=t.startY*i,l=t.endX*e-o,a=t.endY*i-r,s=Math.hypot(l,a);if(s<.1)return n.fill(0);const u=-a/s,c=l/s,x=Math.max(t.range*e,.01);for(let y=0;y<i;y++){const h=y+.5-r;for(let d=0;d<e;d++)n[y*e+d]=Ie(.5-((d+.5-o)*u+h*c)/x*.5)}return n}function r0(t,e,i,n=new Float32Array(e*i)){n.fill(0);const o=t.points.length>>1;if(o<3)return n;const r=4,l=h=>t.points[h*2]*e,a=h=>t.points[h*2+1]*i;let s=1/0,u=-1/0;for(let h=0;h<o;h++)s=Math.min(s,a(h)),u=Math.max(u,a(h));const c=Math.max(0,Math.floor(s)),x=Math.min(i-1,Math.ceil(u)),y=[];for(let h=c;h<=x;h++)for(let d=0;d<r;d++){const m=h+(d+.5)/r;y.length=0;for(let g=0;g<o;g++){const b=(g+1)%o,_=a(g),w=a(b);_<=m!=w<=m&&y.push(l(g)+(m-_)/(w-_)*(l(b)-l(g)))}y.sort((g,b)=>g-b);for(let g=0;g+1<y.length;g+=2){const b=Math.max(0,y[g]),_=Math.min(e,y[g+1]);if(!(_<=b))for(let w=Math.floor(b);w<Math.ceil(_);w++)n[h*e+w]+=(Math.min(_,w+1)-Math.max(b,w))/r}}for(let h=0;h<n.length;h++)n[h]=Ie(n[h]);return t.feather>0&&hs(n,e,i,t.feather/100*Math.min(e,i)*.05),n}let si=null;function s0(t,e,i,n=new Float32Array(e*i)){n.fill(0),(!si||si.length<e*i)&&(si=new Float32Array(e*i));const o=si;for(const r of t.lines){const l=r.points;if(l.length<2)continue;const a=Math.max(r.size*e/2,.5),s=a*(1-Ie(r.feather)),u=Math.max(a-s,.01),c=Ie(r.flow/100);let x=1/0,y=1/0,h=-1/0,d=-1/0;for(let k=0;k<l.length;k+=2)x=Math.min(x,l[k]*e),h=Math.max(h,l[k]*e),y=Math.min(y,l[k+1]*i),d=Math.max(d,l[k+1]*i);const m=Math.max(0,Math.floor(x-a-1)),g=Math.max(0,Math.floor(y-a-1)),b=Math.min(e-1,Math.ceil(h+a+1)),_=Math.min(i-1,Math.ceil(d+a+1));if(m>b||g>_)continue;for(let k=g;k<=_;k++)o.fill(1/0,k*e+m,k*e+b+1);const w=Math.max(1,l.length/2-1);for(let k=0;k<w;k++){const A=l[k*2]*e,S=l[k*2+1]*i,R=l.length>=4?l[k*2+2]*e:A,E=l.length>=4?l[k*2+3]*i:S,z=R-A,N=E-S,I=z*z+N*N,V=Math.max(m,Math.floor(Math.min(A,R)-a)),$=Math.min(b,Math.ceil(Math.max(A,R)+a)),O=Math.max(g,Math.floor(Math.min(S,E)-a)),Q=Math.min(_,Math.ceil(Math.max(S,E)+a));for(let H=O;H<=Q;H++){const K=H+.5;for(let ee=V;ee<=$;ee++){const ie=ee+.5;let le=I>1e-6?((ie-A)*z+(K-S)*N)/I:0;le=le<0?0:le>1?1:le;const T=ie-A-le*z,L=K-S-le*N,j=T*T+L*L,ne=H*e+ee;j<o[ne]&&(o[ne]=j)}}}const v=r.tool==="eraser";for(let k=g;k<=_;k++)for(let A=m;A<=b;A++){const S=k*e+A,R=o[S];if(R>a*a)continue;let E=1;if(R>s*s){const z=Ie((Math.sqrt(R)-s)/u);E=1-z*z*(3-2*z)}E*=c,n[S]=v?n[S]*(1-E):n[S]+E-n[S]*E}}return n}function l0(t,e,i,n,o=new Float32Array(e*i)){if(n=Math.max(0,Math.round(n)),n===0)return t;const r=1/(2*n+1);for(let l=0;l<i;l++){const a=l*e;let s=0;for(let u=-n;u<=n;u++)s+=t[a+Math.min(e-1,Math.max(0,u))];for(let u=0;u<e;u++)o[a+u]=s*r,s+=t[a+Math.min(e-1,u+n+1)]-t[a+Math.max(0,u-n)]}for(let l=0;l<e;l++){let a=0;for(let s=-n;s<=n;s++)a+=o[Math.min(i-1,Math.max(0,s))*e+l];for(let s=0;s<i;s++)t[s*e+l]=a*r,a+=o[Math.min(i-1,s+n+1)*e+l]-o[Math.max(0,s-n)*e+l]}return t}function hs(t,e,i,n){if(n<.3)return t;const o=Math.sqrt(12*n*n/3+1);let r=Math.floor(o);r%2===0&&r--;const l=r+2,a=Math.round((12*n*n-3*r*r-12*r-9)/(-4*r-4)),s=new Float32Array(e*i);for(let u=0;u<3;u++)l0(t,e,i,((u<a?r:l)-1)/2,s);return t}function u0(t,e,i,n){const o=Math.round(Math.abs(n));if(!o)return t;const r=n>0,l=new Float32Array(e*i),a=r?Math.max:Math.min;for(let s=0;s<i;s++)for(let u=0;u<e;u++){let c=t[s*e+u];for(let x=Math.max(0,u-o);x<=Math.min(e-1,u+o);x++)c=a(c,t[s*e+x]);l[s*e+u]=c}for(let s=0;s<i;s++)for(let u=0;u<e;u++){let c=l[s*e+u];for(let x=Math.max(0,s-o);x<=Math.min(i-1,s+o);x++)c=a(c,l[x*e+u]);t[s*e+u]=c}return t}function c0(t,e,i,n,o){const r=Math.min(e,i);return Math.abs(n)>.01&&u0(t,e,i,n/100*r*.01),o>0&&hs(t,e,i,o/100*r*.005),t}function x0(t,e,i){if(e<0||i<0||e>1||i>1)return 0;const n=Math.min(t.w-1,Math.max(0,e*t.w-.5)),o=Math.min(t.h-1,Math.max(0,i*t.h-.5)),r=Math.floor(n),l=Math.floor(o),a=Math.min(t.w-1,r+1),s=Math.min(t.h-1,l+1),u=n-r,c=o-l,x=t.data,y=x[l*t.w+r]+(x[l*t.w+a]-x[l*t.w+r])*u,h=x[s*t.w+r]+(x[s*t.w+a]-x[s*t.w+r])*u;return y+(h-y)*c}function Ki(t,e,i,n=new Float32Array(e*i)){for(let o=0;o<i;o++)for(let r=0;r<e;r++)n[o*e+r]=x0(t,(r+.5)/e,(o+.5)/i);return n}const y0=t=>.01+Math.min(100,Math.max(0,t))/100*.25,Ko=(t,e,i)=>{if(e<=t)return i<t?0:1;const n=Math.min(1,Math.max(0,(i-t)/(e-t)));return n*n*(3-2*n)};function h0(t,e,i,n,o=new Float32Array(t.length)){const r=Math.min(e,i),l=Math.max(e,i);for(let a=0;a<t.length;a++){const s=t[a],u=r<=0?1:Ko(r-n,r,s),c=l>=1?1:1-Ko(l,l+n,s);o[a]=u<c?u:c}return o}function d0(t,e,i,n){if(t.type==="radial")return o0(t.parameters,e,i);if(t.type==="linear")return a0(t.parameters,e,i);if(t.type==="brush")return s0(t.parameters,e,i);if(t.type==="polygon")return r0(t.parameters,e,i);const o=t.parameters,r=n?.(t.type,o)??null;return r?t.type==="ai-depth"&&o.raw?Ki(r,e,i):t.type==="ai-depth"?h0(Ki(r,e,i),o.near??0,o.far??.3,y0(o.feather)):c0(Ki(r,e,i),e,i,o.grow,o.feather):null}function m0(t,e,i,n){const o=new Float32Array(e*i);!t.subMasks.length&&Yt(t.range)&&o.fill(1);for(const l of t.subMasks){if(!l.visible)continue;const a=d0(l,e,i,n);if(!a)continue;const s=Ie(l.opacity/100);for(let u=0;u<o.length;u++){let c=l.invert?1-a[u]:a[u];c*=s;const x=o[u];o[u]=l.mode==="additive"?c>x?c:x:l.mode==="subtractive"?x-c>0?x-c:0:c<x?c:x}}const r=Ie(t.opacity/100);if(t.invert||r<1)for(let l=0;l<o.length;l++)o[l]=(t.invert?1-o[l]:o[l])*r;return o}let co=0,xo=null;const ds=new Set;let wi=null,tt=null;function f0(t){wi=t}function p0(t){tt=t}function yo(){for(const t of ds)t()}function g0(t,e,i=12,n=8){if(!t?.length)return t;const o=s=>!!tt&&Ve(s.type)&&tt(s.parameters.photo),r=s=>o(s)||Dn(s);if(!t.some(s=>s.subMasks.some(r)))return t;const l=Math.max(0,Math.round(e*i*n)/(i*n)),a=s=>o(s)?{...s,parameters:{...s.parameters,at:l}}:Dn(s)?M0(s,l):s;return t.map(s=>s.subMasks.some(r)?{...s,subMasks:s.subMasks.map(a)}:s)}const v0=.3,Dn=t=>!Ve(t.type)&&(!!t.track||!!t.nudges?.length);function b0(t,e){const i=[];for(let u=0;u+5<t.samples.length;u+=6)t.samples[u+5]>=v0&&i.push(t.samples.slice(u,u+5));if(!i.length)return null;const n=u=>({cx:u[1],cy:u[2],w:u[3],h:u[4]});if(e<=i[0][0])return n(i[0]);if(e>=i[i.length-1][0])return n(i[i.length-1]);const o=i.findIndex(u=>u[0]>=e),r=i[o-1],l=i[o],a=l[0]>r[0]?(e-r[0])/(l[0]-r[0]):0,s=u=>r[u]+(l[u]-r[u])*a;return{cx:s(1),cy:s(2),w:s(3),h:s(4)}}function _0(t,e){if(!t?.length)return{dx:0,dy:0,s:1};if(e<=t[0].t)return t[0];const i=t[t.length-1];if(e>=i.t)return i;const n=t.findIndex(a=>a.t>=e),o=t[n-1],r=t[n],l=r.t>o.t?(e-o.t)/(r.t-o.t):0;return{dx:o.dx+(r.dx-o.dx)*l,dy:o.dy+(r.dy-o.dy)*l,s:o.s+(r.s-o.s)*l}}function w0(t,e){if(t==="radial")return{x:e.centerX,y:e.centerY};if(t==="linear"){const a=e;return{x:(a.startX+a.endX)/2,y:(a.startY+a.endY)/2}}const i=t==="polygon"?e.points??[]:e.lines?.flatMap(a=>a.points)??[];if(i.length<2)return{x:.5,y:.5};let[n,o,r,l]=[1/0,1/0,-1/0,-1/0];for(let a=0;a+1<i.length;a+=2)n=Math.min(n,i[a]),r=Math.max(r,i[a]),o=Math.min(o,i[a+1]),l=Math.max(l,i[a+1]);return{x:(n+r)/2,y:(o+l)/2}}function k0(t,e){if(!Dn(t))return null;const i=t.track,n=i?{x:(i.box0[0]+i.box0[2])/2,y:(i.box0[1]+i.box0[3])/2}:w0(t.type,t.parameters),o=i?b0(i,e):null,r=i?Math.max(1e-4,i.box0[2]-i.box0[0]):1,l=i?Math.max(1e-4,i.box0[3]-i.box0[1]):1,a=o&&i?.followSize?Math.sqrt(o.w*o.h/(r*l)):1,s=_0(t.nudges,e);return{a:n,b:{x:(o?o.cx:n.x)+s.dx,y:(o?o.cy:n.y)+s.dy},s:a*s.s}}function S0(t,e,i,n=!1){const[o,r,l]=n?[i.b,i.a,1/i.s]:[i.a,i.b,i.s],a=(s,u)=>[r.x+(s-o.x)*l,r.y+(u-o.y)*l];if(t==="radial"){const s=e,[u,c]=a(s.centerX,s.centerY);return{...s,centerX:u,centerY:c,radiusX:s.radiusX*l,radiusY:s.radiusY*l}}if(t==="linear"){const s=e,[u,c]=a(s.startX,s.startY),[x,y]=a(s.endX,s.endY);return{...s,startX:u,startY:c,endX:x,endY:y,range:s.range*l}}if(t==="polygon"){const s=e;return{...s,points:s.points.map((u,c)=>c%2?r.y+(u-o.y)*l:r.x+(u-o.x)*l)}}return t==="brush"?{lines:e.lines.map(u=>({...u,size:u.size*l,points:u.points.map((c,x)=>x%2?r.y+(c-o.y)*l:r.x+(c-o.x)*l)}))}:e}function M0(t,e){const i=k0(t,e);return i?{...t,parameters:{...S0(t.type,t.parameters,i),at:e}}:t}function C5(t,e){const i=g0(t.masks,e),n=!!t.skinPeople&&!!tt&&tt(t.skinPeople),o=!!t.fogDepth&&!!tt&&tt(t.fogDepth);if(i===t.masks&&!n&&!o)return t;const r=Math.max(0,Math.round(e*12*8)/96);return{...t,masks:i,...n&&{skinPeopleAt:r},...o&&{fogDepthAt:r}}}function T0(t,e){return{id:"fog-depth",name:"Fog: depth",visible:!0,invert:!1,opacity:100,adjustments:ii(),subMasks:[{id:"fog-depth",type:"ai-depth",visible:!0,invert:!1,opacity:100,mode:"additive",parameters:{grow:0,feather:0,near:0,far:1,raw:!0,photo:t,...e!==void 0&&{at:e}}}]}}const A0=t=>!!t.fogEnabled&&(t.fogAmount??0)>0&&!!t.fogDepth;function ms(t){const e=t.parameters;return!Ve(t.type)||!tt?.(e.photo)?!0:e.at!==void 0&&wi?.(t.type,e)!=="none"}const $0=t=>ms(t)&&Ve(t.type)&&!!xo?.(t.type,t.parameters);function R0(t){xo=t,co++}function fs(){co++;for(const t of ds)t()}const E0=new Map,L0=24,D0=new Map,G0=8;function C0(t){const e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=Math.round(Ie(t[i])*255);return e}function P0(t,e,i=null,n=[]){if(!t?.length&&!n.length)return null;const o=(t??[]).filter(x=>i0(x)&&(x.visible&&t0(x)||x.id===i)).slice(0,Vl-n.length),r=[...o,...n];if(!r.length)return null;const l=x=>x.subMasks.some(y=>y.parameters.at!==void 0),{w:a,h:s}=n0(e.width,e.height,r.some(l)?Yl:so),u=`${a}x${s}`,c=r.map(x=>{const y=x.subMasks.some(_=>Ve(_.type)),h=l(x),d=h&&wi?x.subMasks.map(_=>Ve(_.type)?wi(_.type,_.parameters):"").join(","):"",m=`${u}|${y?co:""}|${d}|${JSON.stringify([x.invert,x.opacity,x.subMasks])}`,g=h?D0:E0;let b=g.get(m);return b||(b=C0(m0(x,a,s,xo)),g.set(m,b),g.size>(h?G0:L0)&&g.delete(g.keys().next().value)),{id:m,data:b,adjustments:x.visible?x.adjustments:ii(),...Yt(x.range)&&{range:x.range}}});return{w:a,h:s,layers:c,overlay:o.findIndex(x=>x.id===i),extra:n.length?o.length:-1,key:c.map(x=>x.id).join("#")}}const ki=60,F0=90,N0=8,Jo=72,Gn=(t,e,i)=>Math.min(i,Math.max(e,t));function ps(t){return Array.isArray(t)?t.filter(e=>!!e&&typeof e=="object").map(e=>({hue:(Number(e.hue)%360+360)%360,shift:Gn(Number(e.shift),-ki,ki),width:Gn(e.width===void 0?F0:Number(e.width),10,180)})).filter(e=>Number.isFinite(e.hue)&&Number.isFinite(e.shift)&&Number.isFinite(e.width)&&e.shift!==0).slice(0,N0):[]}function z0(t,e){let i=0;for(const n of t){const o=Math.abs((e-n.hue+540)%360-180);o<n.width/2&&(i+=n.shift*Math.cos(Math.PI*o/n.width)**2)}return Gn(i,-ki*2,ki*2)}function O0(t){return Float32Array.from({length:Jo},(e,i)=>z0(t,i*360/Jo))}const Ji={line:"#3a3c38"},Ae={brand:{potatoDeep:"#d9667f"},channel:{primariesR:"#e5534b"},label:{yellow:"#f2cc4d",green:"#6fd585",blue:"#6aa9f5",purple:"#a78bf5",grey:"#9aa0aa"},canvas:{rgb245_245_247_92:"rgba(245, 245, 247, 0.92)",rgb232_137_157_95:"rgba(232, 137, 157, 0.95)",rgb217_102_127_70:"rgba(217, 102, 127, 0.7)",rgb217_102_127_35:"rgba(217, 102, 127, 0.35)"}},ho=["reds","oranges","yellows","greens","aquas","blues","purples","magentas"],I0=.88,gs=()=>({enabled:!1,mode:"perspective",cameraLock:!1,smoothness:30,shakiness:5,croppingRatio:I0,strength:1,crop:"static",zoom:0,fov:70,gyroOffset:0,gyroSync:!0,wobble:!0}),j0=["smooth","translation","gyro","perspective"],Zo=(t,e,i,n)=>typeof t=="number"&&Number.isFinite(t)?Math.max(e,Math.min(i,t)):n;function B0(t){const e=typeof t=="object"&&t?t:{},i=gs(),n=e.mode==="lock"||e.mode==="similarity"||e.mode===void 0?"smooth":e.mode,o=j0.includes(n)?n:"smooth";return{...i,...e,mode:typeof t=="object"&&t?o:i.mode,cameraLock:e.mode==="lock"?!0:e.cameraLock===!0,croppingRatio:Zo(e.croppingRatio,.5,1,i.croppingRatio),strength:Zo(e.strength,-2,2,i.strength)}}const q0=[8,16,35,65],Ue={stock:"kodak_vision3_250d",print:"kodak_2383",exposureEv:0,filmGamma:1,printExposure:1,yFilterShift:0,mFilterShift:0,scanLevels:!0,printGamma:1,preflash:0,couplers:1,colourRolloff:0,negativeScan:!1,grain:1,format:35,halation:1,colour:"stock",grainStock:"",grainSize:1,detail:1,halationSpread:1,anamorphic:1,grainShadows:1,colourGrain:1,halationTint:0,halationThreshold:0};function vs(t){const e=t&&typeof t=="object"?t:{},i=(o,r,l,a)=>typeof o=="number"&&Number.isFinite(o)?Math.min(a,Math.max(l,o)):r,n=(o,r)=>typeof o=="string"&&/^[a-z0-9_]+$/.test(o)?o:r;return{stock:n(e.stock,Ue.stock),print:n(e.print,Ue.print),exposureEv:i(e.exposureEv,0,-4,4),filmGamma:i(e.filmGamma,1,.5,2),printExposure:i(e.printExposure,1,.25,4),yFilterShift:i(e.yFilterShift,0,-50,50),mFilterShift:i(e.mFilterShift,0,-50,50),scanLevels:e.scanLevels!==!1,printGamma:i(e.printGamma,1,.5,1.5),preflash:i(e.preflash,0,0,.4),couplers:i(e.couplers,1,0,1.5),colourRolloff:i(e.colourRolloff,0,0,1),negativeScan:e.negativeScan===!0,grain:i(e.grain,Ue.grain,0,3),format:q0.includes(e.format)?e.format:Ue.format,halation:i(e.halation,Ue.halation,0,3),colour:e.colour==="keep"?"keep":"stock",grainStock:e.grainStock===""?"":n(e.grainStock,""),grainSize:i(e.grainSize,1,.75,1.5),detail:i(e.detail,1,.75,1.5),halationSpread:i(e.halationSpread,1,.5,2),anamorphic:(()=>{const o=i(e.anamorphic,1,1,2);return o<1.25?1:o})(),grainShadows:i(e.grainShadows,1,0,1),colourGrain:i(e.colourGrain,1,0,1),halationTint:i(e.halationTint,0,-1,1),halationThreshold:i(e.halationThreshold,0,0,1)}}const $e={tone:"filmic",gamut:"compress",output:"app",white:16,film:{...Ue},strength:1};function W0(t){const e=t&&typeof t=="object"?t:{},i=(n,o,r)=>o.includes(n)?n:r;return{tone:i(e.tone,["none","simple","filmic","film"],$e.tone),gamut:i(e.gamut,["none","compress"],$e.gamut),output:i(e.output,["app","gamma24"],$e.output),white:typeof e.white=="number"&&Number.isFinite(e.white)?Math.min(100,Math.max(1.5,e.white)):$e.white,film:vs(e.film),strength:typeof e.strength=="number"&&Number.isFinite(e.strength)?Math.min(1,Math.max(0,e.strength)):$e.strength}}const Bt=()=>[{x:0,y:0},{x:255,y:255}],li=()=>({hue:0,saturation:0,luminance:0}),qt=()=>({darks:0,shadows:0,highlights:0,lights:0,whiteLevel:0,blackLevel:0,split1:25,split2:50,split3:75}),H0=()=>({redHue:0,redSaturation:0,greenHue:0,greenSaturation:0,blueHue:0,blueSaturation:0,shadowsTint:0}),mo=.25;function D(t="rec709"){return{input:t,toneMapper:t==="rec709"?"basic":"cst",cst:{...$e},exposure:t==="rec709"?0:mo,brightness:0,contrast:0,highlights:0,shadows:0,whites:0,blacks:0,lift:0,highlightRollOff:0,whitePoint:100,temperature:0,tint:0,vibrance:0,saturation:0,density:0,satGain:1,satLift:0,satGamma:0,printerRed:0,printerGreen:0,printerBlue:0,hsl:Object.fromEntries(ho.map(e=>[e,{hue:0,saturation:0,luminance:0}])),colorCalibration:H0(),hueCurve:[],colorSpread:[],primaries:us(),colorGrading:{shadows:li(),midtones:li(),highlights:li(),global:li(),blending:50,balance:0},skinProtect:0,skinHue:0,skinSaturation:0,skinLuminance:0,skinSmooth:0,curves:{luma:Bt(),red:Bt(),green:Bt(),blue:Bt()},curveMode:"point",parametricCurve:{luma:qt(),red:qt(),green:qt(),blue:qt()},sharpness:0,smartSharpen:0,sharpnessThreshold:0,lumaNoiseReduction:0,colorNoiseReduction:0,chromaticAberrationRedCyan:0,chromaticAberrationBlueYellow:0,clarity:0,structure:0,smartContrast:0,dehaze:0,centre:0,centreX:.5,centreY:.5,glowAmount:0,glowRadius:50,glowThreshold:60,halationAmount:0,halationRadius:40,halationThreshold:70,motionGlowAmount:0,motionGlowAngle:0,motionGlowLength:50,motionGlowThreshold:60,mistAmount:0,mistStyle:"black",streakAmount:0,streakLength:50,streakColor:"blue",streakAngle:0,polarizer:0,ndAmount:0,ndTrails:!1,motionBlurAmount:0,videoNoiseTemporal:0,videoNoiseMotion:50,radialAmount:0,radialColor:"blue",flowAmount:0,diopterAmount:0,flowAngle:0,starAmount:0,starPoints:6,starLength:40,starAngle:0,starSoftness:40,starThreshold:50,starThickness:30,starGlow:25,starChroma:20,starColor:85,grainAmount:0,grainSize:25,grainRoughness:50,filmGrainAfterPrint:!1,vignetteAmount:0,vignetteMidpoint:50,vignetteRoundness:0,vignetteFeather:50,vignetteCenterX:.5,vignetteCenterY:.5,flareAmount:0,fogEnabled:!1,fogAmount:50,fogStart:0,fogDensity:50,fogHeight:0,fogVariation:25,fogGlow:25,fogTemperature:0,fogTint:0,lut:null,crop:null,aspectRatio:null,rotation:0,flipHorizontal:!1,flipVertical:!1,transformDistortion:0,transformVertical:0,transformHorizontal:0,transformRotate:0,transformAspect:0,transformScale:100,transformXOffset:0,transformYOffset:0,lensCorrectionMode:"manual",lensProfile:null,lensDistortionEnabled:!0,lensDistortionAmount:100,lensTcaEnabled:!0,lensTcaAmount:100,lensVignetteEnabled:!0,lensVignetteAmount:100,lensVignetting:0,stabilize:gs(),volume:100,muted:!1}}const Qo={lift:0,gain:1,saturation:1,highlight:0},Cn={lift:[-1,1],gain:[.5,1.5],saturation:[0,2],highlight:[-1,1]},ea=Object.keys(Cn);function U0(t){if(!t||typeof t!="object")return;const e=t,i={...Qo};for(const n of ea){const o=e[n];typeof o=="number"&&Number.isFinite(o)&&(i[n]=Math.max(Cn[n][0],Math.min(Cn[n][1],o)))}return ea.every(n=>i[n]===Qo[n])?void 0:i}const vt=(t,e,i)=>typeof t=="number"&&Number.isFinite(t)?Math.max(e,Math.min(i,t)):0,X0=t=>({...t,colorScience:t.colorScience===2?2:1});function fo(t){const e=D();return t?{...e,...t,hsl:{...e.hsl,...t.hsl??{}},colorCalibration:{...e.colorCalibration,...t.colorCalibration??{}},hueCurve:ps(t.hueCurve),colorSpread:no(t.colorSpread),primaries:cs(t.primaries),colorGrading:{...e.colorGrading,...t.colorGrading??{}},toneMapper:t.toneMapper==="basic"||t.toneMapper==="agx"||t.toneMapper==="cst"?t.toneMapper:e.toneMapper,cst:W0(t.cst),colorScience:t.colorScience===2?2:void 0,sdrTrim:U0(t.sdrTrim),curves:{...e.curves,...t.curves??{}},curveMode:t.curveMode==="parametric"?"parametric":"point",parametricCurve:Object.fromEntries(Object.keys(e.parametricCurve).map(i=>[i,{...e.parametricCurve[i],...t.parametricCurve?.[i]??{}}])),stabilize:B0(t.stabilize),input:zl(t.input)?t.input:"rec709",inputCalibration:typeof t.inputCalibration=="string"&&t.inputCalibration?t.inputCalibration:void 0,lensCorrectionMode:t.lensCorrectionMode==="auto"?"auto":"manual",mistStyle:t.mistStyle==="gold"||t.mistStyle==="white"?t.mistStyle:"black",streakColor:t.streakColor==="gold"?"gold":"blue",starPoints:t.starPoints===4||t.starPoints===8?t.starPoints:6,radialColor:t.radialColor==="red"||t.radialColor==="orange"?t.radialColor:"blue",masks:Array.isArray(t.masks)&&t.masks.length?lo(t.masks):void 0,skinPeople:typeof t.skinPeople=="string"&&t.skinPeople?t.skinPeople:void 0,fogDepth:typeof t.fogDepth=="string"&&t.fogDepth?t.fogDepth:void 0,density:vt(t.density,0,100),satGain:typeof t.satGain=="number"&&Number.isFinite(t.satGain)?Math.max(0,Math.min(2,t.satGain)):1,satLift:vt(t.satLift,-1,1),satGamma:vt(t.satGamma,-1,1),printerRed:vt(t.printerRed,-36,36),printerGreen:vt(t.printerGreen,-36,36),printerBlue:vt(t.printerBlue,-36,36),filmGrainAfterPrint:t.filmGrainAfterPrint===!0,smartSharpen:typeof t.smartSharpen=="number"&&Number.isFinite(t.smartSharpen)?Math.max(0,Math.min(100,t.smartSharpen)):0,nodes:Qt(t.nodes)}:e}const V0=30,Y0=t=>{const e=(t+16)/116;return t>8?e*e*e:t/(24389/27)},K0=t=>1/Y0(Math.min(100,Math.max(V0,Number.isFinite(t)?t:100)));function J0(t){const{colorScience:e,...i}=t;return JSON.stringify(i)===JSON.stringify(D(t.input))}function ta(t,e){return e==="rec709"?{...t,input:e,toneMapper:"basic"}:t.input!=="rec709"?{...t,input:e,toneMapper:t.toneMapper==="agx"?"agx":"cst"}:{...t,input:e,toneMapper:"cst",exposure:t.exposure===0?mo:t.exposure}}const Pn=["skinProtect","skinHue","skinSaturation","skinLuminance","skinSmooth"],ia=["motionBlurAmount","ndAmount","ndTrails"],na=["videoNoiseTemporal","videoNoiseMotion","lumaNoiseReduction","colorNoiseReduction"],ni=["toneMapper","cst","exposure","brightness","contrast","highlights","shadows","whites","blacks","lift","highlightRollOff","temperature","tint","vibrance","saturation","density","satGain","satLift","satGamma","printerRed","printerGreen","printerBlue","hsl","colorCalibration","hueCurve","colorSpread","primaries","colorGrading","skinProtect","skinHue","skinSaturation","skinLuminance","skinSmooth","curves","sharpness","smartSharpen","clarity","structure","smartContrast","dehaze","centre","glowAmount","glowRadius","glowThreshold","halationAmount","halationRadius","halationThreshold","motionGlowAmount","motionGlowAngle","motionGlowLength","motionGlowThreshold","mistAmount","mistStyle","streakAmount","streakLength","streakColor","streakAngle","polarizer","ndAmount","ndTrails","motionBlurAmount","videoNoiseTemporal","videoNoiseMotion","radialAmount","radialColor","flowAmount","diopterAmount","flowAngle","starAmount","starPoints","starLength","starAngle","starSoftness","starThreshold","starThickness","starGlow","starChroma","starColor","grainAmount","grainSize","grainRoughness","filmGrainAfterPrint","vignetteAmount","vignetteMidpoint","vignetteRoundness","vignetteFeather","lut","curveMode","centreX","centreY","parametricCurve","sharpnessThreshold","lumaNoiseReduction","colorNoiseReduction","chromaticAberrationRedCyan","chromaticAberrationBlueYellow","vignetteCenterX","vignetteCenterY","flareAmount","fogEnabled","fogAmount","fogStart","fogDensity","fogHeight","fogVariation","fogGlow","fogTemperature","fogTint","nodes"],Z0=["curveMode","centreX","centreY","parametricCurve","sharpnessThreshold","chromaticAberrationRedCyan","chromaticAberrationBlueYellow","vignetteCenterX","vignetteCenterY","flareAmount","transformDistortion","transformVertical","transformHorizontal","transformRotate","transformAspect","transformScale","transformXOffset","transformYOffset"];function Q0(t){const e=D(t.input),i={...t};for(const n of Z0)i[n]=structuredClone(e[n]);return t.nodes?.some(n=>n.mask||n.branches?.some(o=>o.mask))&&(i.nodes=t.nodes.map(({mask:n,...o})=>o.branches?{...o,branches:o.branches.map(({mask:r,...l})=>l)}:o)),i}function eu(t){const e=t.highlights/100,i=t.lights/100,n=t.darks/100,o=t.shadows/100,r=t.split1/100,l=t.split2/100,a=t.split3/100,s=(a+1)/2,u=r/2,c=[0,u,r,l,a,s,1],x=1.2,y=.35,h=(g,b)=>Math.tanh(g*x)*y*Math.sqrt(g>=0?1-b:b),d=[0,u+h(o,u),r+(h(o,r)+h(n,r))/2,l+(h(n,l)+h(i,l))/2,a+(h(i,a)+h(e,a))/2,s+h(e,s),1],m=c.map((g,b)=>({x:g*255,y:Math.max(0,Math.min(1,d[b]))*255}));return m[0].y=Math.max(0,Math.min(255,m[0].y+t.blackLevel)),m[6].y=Math.max(0,Math.min(255,m[6].y+t.whiteLevel)),m}const tu=t=>{const e=qt();return Object.keys(e).every(i=>t[i]===e[i])};function Ut(t){if(t.curveMode!=="parametric"||!t.parametricCurve)return t.curves;const e=t.parametricCurve,i=n=>tu(e[n])?Bt():eu(e[n]);return{luma:i("luma"),red:i("red"),green:i("green"),blue:i("blue")}}const iu=["exposure","temperature","tint","lift","whitePoint"];function nu(t,e,i=!1){const n=structuredClone(e);if(!i)for(const o of iu)delete n[o];return{...t,...n}}function oa(t){const e={};for(const i of ni)e[i]=structuredClone(t[i]);return e}function Xe(t){const e=[...t].sort((u,c)=>u.x-c.x),i=new Float32Array(256),n=e.length;if(n<2){for(let u=0;u<256;u++)i[u]=u/255;return i}const o=e.map(u=>u.x),r=e.map(u=>u.y),l=[],a=[];for(let u=0;u<n-1;u++)l.push((r[u+1]-r[u])/Math.max(o[u+1]-o[u],1e-6));a.push(l[0]);for(let u=1;u<n-1;u++)a.push(l[u-1]*l[u]<=0?0:(l[u-1]+l[u])/2);a.push(l[n-2]);for(let u=0;u<n-1;u++){if(l[u]===0){a[u]=0,a[u+1]=0;continue}const c=a[u]/l[u],x=a[u+1]/l[u],y=c*c+x*x;if(y>9){const h=3/Math.sqrt(y);a[u]=h*c*l[u],a[u+1]=h*x*l[u]}}let s=0;for(let u=0;u<256;u++){const c=u;let x;if(c<=o[0])x=r[0];else if(c>=o[n-1])x=r[n-1];else{for(;s<n-2&&c>o[s+1];)s++;const y=o[s+1]-o[s],h=(c-o[s])/y,d=h*h,m=d*h;x=(2*m-3*d+1)*r[s]+(m-2*d+h)*y*a[s]+(-2*m+3*d)*r[s+1]+(m-d)*y*a[s+1]}i[u]=Math.min(1,Math.max(0,x/255))}return i}function Kt(t){return t.length===2&&t[0].x===0&&t[0].y===0&&t[1].x===255&&t[1].y===255}const ou=["black","dark","shadow","light","highlight","specular"],au=[-6,-4,-2,0,1.2,2.3],bs={exposure:0,saturation:1,hue:0,tint:0},ru={exposure:[-2,2],saturation:[0,2],hue:[0,360],tint:[0,1]},su=.5,lu=(t,[e,i])=>Math.min(Math.max(t,e),i);function uu(t){const e=i=>typeof t?.[i]=="number"&&Number.isFinite(t[i])?lu(t[i],ru[i]):bs[i];return{exposure:e("exposure"),saturation:e("saturation"),hue:e("hue"),tint:e("tint")}}function cu(t,e){const i=(t%360+360)%360/60,n=l=>{const a=(l+i)%6;return 1-Math.max(0,Math.min(a,4-a,1))},o=[n(5),n(3),n(1)],r=(o[0]+o[1]+o[2])/3;return o.map(l=>(l-r)*e*su)}let xu;function yu(t=xu){const e=new Float32Array(24);return ou.forEach((i,n)=>{const o=t?.[i]?uu(t[i]):bs,r=cu(o.hue,o.tint);e.set([o.exposure,o.saturation,r[0],r[1]],n*4)}),{on:!!t,data:e}}const hu=`
uniform int u_zonesOn;
uniform vec4 u_zone[6]; // exposure, saturation, tint r, tint g (b = -r - g)
const float ZONE_C[6] = float[6](${au.map(t=>Number.isInteger(t)?t.toFixed(1):String(t)).join(", ")});
vec3 hdrZoneEdit(vec3 light) {
  if (u_zonesOn == 0) return light;
  float y = dot(light, vec3(0.2126, 0.7152, 0.0722));
  float st = log2(max(y, 1.0 / 256.0));
  float w[6];
  for (int i = 0; i < 6; i++) w[i] = 0.0;
  if (st <= ZONE_C[0]) w[0] = 1.0;
  else if (st >= ZONE_C[5]) w[5] = 1.0;
  else {
    int i = 0;
    for (int k = 0; k < 4; k++) if (st >= ZONE_C[k + 1]) i = k + 1;
    float a = 0.5 + 0.5 * cos(3.14159265 * (st - ZONE_C[i]) / (ZONE_C[i + 1] - ZONE_C[i]));
    w[i] = a;
    w[i + 1] = 1.0 - a;
  }
  float e = 0.0;
  float s = 1.0;
  vec3 t = vec3(0.0);
  for (int i = 0; i < 6; i++) {
    e += w[i] * u_zone[i].x;
    s += w[i] * (u_zone[i].y - 1.0);
    t += w[i] * vec3(u_zone[i].z, u_zone[i].w, -u_zone[i].z - u_zone[i].w);
  }
  vec3 o = light * exp2(e);
  float yo = dot(o, vec3(0.2126, 0.7152, 0.0722));
  return max((vec3(yo) + (o - yo) * s) * (1.0 + t), 0.0);
}`,xe=203,_s=.18,Se={top:1,m:Z.m,s:Z.s,g:Z.g},Fn={g:1.242,t1:.0166,cd:10.6558,wg:-.015,rhit100:10.5054,rhit10000:11.7623},aa=new Map;function ws(t){const e=aa.get(t);if(e)return e;const{g:i,t1:n,cd:o,wg:r,rhit100:l,rhit10000:a}=Fn,s=t/100,u=l+(a-l)*Math.log(t/100)/Math.log(100),c=.5*(s+Math.sqrt(s*(s+4*n))),x=c/(u/c/(u/c+1))**i,y=o/100*(1+Math.log2(t/100)*r),h=.5*(y+Math.sqrt(y*(y+4*n))),d=-(c*(h/x)**(1/i))/((h/x)**(1/i)-1),m=_s/d,g={peak:t,m:c/(u/c/(u/c+m))**i,s:m*c,g:i,top:s};return aa.set(t,g),g}const Zi=ws(100),ra=(t,e)=>t.map(i=>i[0]*e[0]+i[1]*e[1]+i[2]*e[2]);function ks(t){const[[e,i,n],[o,r,l],[a,s,u]]=t,c=r*u-l*s,x=l*a-o*u,y=o*s-r*a,h=e*c+i*x+n*y;return[[c/h,(n*s-i*u)/h,(i*l-n*r)/h],[x/h,(e*u-n*a)/h,(n*o-e*l)/h],[y/h,(i*a-e*s)/h,(e*r-i*o)/h]]}const di=[.2126,.7152,.0722],du=[.2627,.678,.0593],ue={pw:.5485,wmax:.9353,wpow:1.106,sat:.994,knee:.7695,q:1.4883,ext:.1},mu=(t,e,i)=>{const n=Math.min(Math.max((i-t)/(e-t),0),1);return n*n*(3-2*n)},fu=(t,e)=>ue.wmax*mu(ue.pw*e,e,t)**ue.wpow,pu=(t,e)=>Math.min(1,(1-t)/e),qe={printWhite:.955,white:.985,knee:.9},gu=(t,e)=>{const i=t[0]*di[0]+t[1]*di[1]+t[2]*di[2];let n=0;for(const o of t)n=Math.max(n,Math.abs(o-i)/Math.max(o<i?i:e-i,1e-9));return{y:i,need:n}},Ss=ue.knee+ue.q*(1-ue.knee);function vu(t){const e=Math.min(Math.max(t,0),1),i=(e+Math.sqrt(e*e+4*e*Z.t))/2,n=Math.min((i/Z.m)**(1/Z.g),1-1e-9);return Z.s*n/(1-n)}function bu(t){const{y:e,need:i}=gu(t,1),{knee:n,q:o}=ue;if(i<=n)return t;const r=Math.min((i-n)/(1-n),1),l=n+(Ss-n)*(1-(1-r)**(1/o));return t.map(a=>e+(a-e)*(l/i))}function sa(t,e=1){const i=bu(t.map(s=>Math.min(Math.max(s,0),1))),n=ra(mt(),i),o=Math.max(n[0],n[1],n[2],1e-7),r=o>1?Z.white*Math.exp((o-1)/ue.ext):vu(o),l=pu(fu(o,1),e),a=n.map(s=>r*(1-(1-s/o)/(ue.sat*l)));return ra(ks(mt()),a)}const F=t=>{const e=String(+t.toFixed(9));return/[.e]/.test(e)?e:`${e}.0`},Jt=t=>`mat3(${[0,1,2].flatMap(e=>t.map(i=>F(i[e]))).join(", ")})`,_u=`
float filmicToneInverse(float y) {
  float v = clamp(y, 0.0, 1.0);
  float f = (v + sqrt(v * v + ${F(4*Z.t)} * v)) * 0.5;
  float q = min(pow(f / ${F(Z.m)}, ${F(1/Z.g)}), 0.999999);
  return ${F(Z.s)} * q / (1.0 - q);
}`,Ms=`
const mat3 ODT_709_TO_2020 = ${Jt(mt())};
const mat3 ODT_2020_TO_709 = ${Jt(ks(mt()))};
const vec3 ODT_LUMA = vec3(${di.map(F).join(", ")});
const float ODT_KNEE = ${F(ue.knee)};
const float ODT_Q = ${F(ue.q)};
const float ODT_LIMIT = ${F(Ss)};
const float ODT_SAT = ${F(ue.sat)};
float odtPathToWhite(float tn, float top) {
  return ${F(ue.wmax)} * pow(smoothstep(${F(ue.pw)} * top, top, tn), ${F(ue.wpow)});
}
float odtNeed(vec3 c, float y, float top) {
  float need = 0.0;
  for (int i = 0; i < 3; i++) need = max(need, abs(c[i] - y) / max(c[i] < y ? y : top - y, 1e-9));
  return need;
}`,Ts=`
uniform vec4 u_odt; // the ODT shoulder: m, s, g, top (peak / reference white); SDR is Filmic's own, top 1
${Ms}
float odtTone(float x) {
  if (x < ${F(_s)}) return filmicTone(x);
  float v = max(x, 0.0);
  float f = u_odt.x * pow(v / (v + u_odt.y), u_odt.z);
  return min(f * f / (f + ${F(Z.t)}), u_odt.w);
}
// The ODT tone mapping (odtRgb in lib/odt.ts): the tonescale on max(R, G, B) in Rec.2020 (SDR keeps
// rising past scene white), the ratios to it, and a path to white that keeps the brightest channel on it.
// bleach < 1: the pixel came from an SDR picture (keepOf in lib/odt.ts).
vec3 odtRgb(vec3 lin, float bleach) {
  vec3 c = ODT_709_TO_2020 * lin;
  float n = max(max(c.r, c.g), max(c.b, 1e-7));
  float tn = u_odt.w <= 1.0 && n > ${F(Z.white)} ? 1.0 + ${F(ue.ext)} * log(n / ${F(Z.white)}) : odtTone(n);
  float k = min(1.0, (1.0 - odtPathToWhite(tn, u_odt.w)) / bleach);
  return ODT_2020_TO_709 * (tn * (1.0 - (1.0 - c / n) * ODT_SAT * k));
}
vec3 odtRgb(vec3 lin) { return odtRgb(lin, 1.0); }
// Saturation compressed towards luma past the knee, reaching the cube's edge (0 or the peak) at ODT_LIMIT.
vec3 odtCompress(vec3 c) {
  float y = dot(c, ODT_LUMA);
  float need = odtNeed(c, y, u_odt.w);
  if (need <= ODT_KNEE) return c;
  float u = min((need - ODT_KNEE) / (ODT_LIMIT - ODT_KNEE), 1.0);
  return y + (c - y) * ((ODT_KNEE + (1.0 - ODT_KNEE) * (1.0 - pow(1.0 - u, ODT_Q))) / need);
}`,wu=`
${Ms}
${$s()}`,As=$s();function $s(){return`
${_u}
// The SDR picture's display light with gamutCompress undone, in Rec.2020 (sdrInverse's first step).
vec3 sdrDecompress2020(vec3 display) {
  vec3 d = clamp(display, 0.0, 1.0);
  float y = dot(d, ODT_LUMA);
  float need = odtNeed(d, y, 1.0);
  if (need > ODT_KNEE) {
    float g = min((need - ODT_KNEE) / (1.0 - ODT_KNEE), 1.0);
    d = y + (d - y) * ((ODT_KNEE + (ODT_LIMIT - ODT_KNEE) * (1.0 - pow(1.0 - g, 1.0 / ODT_Q))) / need);
  }
  return ODT_709_TO_2020 * d;
}
// SDR display light back to scene light the SDR ODT (with that bleach) renders as exactly that picture (closed form).
vec3 sdrInverse(vec3 display, float bleach) {
  vec3 o = sdrDecompress2020(display);
  float tn = max(max(o.r, o.g), max(o.b, 1e-7));
  float n = tn > 1.0 ? ${F(Z.white)} * exp((tn - 1.0) / ${F(ue.ext)}) : filmicToneInverse(tn);
  float k = min(1.0, (1.0 - odtPathToWhite(tn, 1.0)) / bleach);
  return ODT_2020_TO_709 * (n * (1.0 - (1.0 - o / tn) / (ODT_SAT * k)));
}
vec3 sdrInverse(vec3 display) { return sdrInverse(display, 1.0); }
// What the SDR ODT's path to white kept of the picture's colour (sdrBleach in lib/odt.ts).
float sdrBleach(vec3 display) {
  vec3 o = sdrDecompress2020(display);
  return 1.0 - odtPathToWhite(max(max(o.r, o.g), max(o.b, 1e-7)), 1.0);
}`}const ku=1e3,Su=8,po=`
uniform vec4 u_hdrTone;
${hu}
const mat3 HDR_TO_DWG = ${Jt(Gi())};
const mat3 HDR_FROM_DWG = ${Jt(ao())};
float hdrSrgbDecode(float v) { return v <= 0.04045 ? v / 12.92 : pow((v + 0.055) / 1.055, 2.4); }
float hdrMap1(float w) {
  float c = clamp(w, 0.0, 1.0);
  float f = 0.5 * (c + sqrt(c * (c + ${F(4*Fn.t1)})));
  float u = pow(f / ${F(Zi.m)}, ${F(1/Zi.g)});
  float x = ${F(Zi.s)} * u / (1.0 - u);
  float fp = u_hdrTone.x * pow(x / (x + u_hdrTone.y), u_hdrTone.z);
  return min(fp * fp / (fp + ${F(Fn.t1)}), u_hdrTone.w) * ${F(100/xe)};
}
float hdrFilmDisplay(float m) {
  float x = max(m, 0.0) * ${F(qe.white/qe.printWhite)};
  return x <= ${F(qe.knee)} ? x : ${F(qe.knee)} + ${F(qe.white-qe.knee)} * tanh((x - ${F(qe.knee)}) / ${F(qe.white-qe.knee)});
}
vec3 hdrLight(vec3 sdr, float gamma24, vec2 mode) {
  vec3 c = clamp(sdr, 0.0, 1.0);
  vec3 lin = gamma24 > 0.5 ? pow(c, vec3(2.4)) : vec3(hdrSrgbDecode(c.r), hdrSrgbDecode(c.g), hdrSrgbDecode(c.b));
  vec3 w = clamp(HDR_TO_DWG * lin, 0.0, 1.0);
  vec3 cs2 = HDR_FROM_DWG * vec3(hdrMap1(w.r), hdrMap1(w.g), hdrMap1(w.b));
  vec3 film = HDR_FROM_DWG * vec3(hdrMap1(hdrFilmDisplay(w.r)), hdrMap1(hdrFilmDisplay(w.g)), hdrMap1(hdrFilmDisplay(w.b)));
  return hdrZoneEdit(lin * (1.0 - mode.x - mode.y) + cs2 * mode.x + film * mode.y);
}`,go=`
${po}
const mat3 HDR_709_TO_2020 = ${Jt(mt())};
const vec3 HDR_LUMA2020 = vec3(${du.map(F).join(", ")});
float hdrPq(float rel) {
  float y = pow(max(rel * ${F(xe/1e4)}, 0.0), ${F(re.m1)});
  return pow((${F(re.c1)} + ${F(re.c2)} * y) / (1.0 + ${F(re.c3)} * y), ${F(re.m2)});
}
float hdrHlgOetf(float e) { return e <= ${F(1/12)} ? sqrt(3.0 * e) : ${F(Le.a)} * log(12.0 * e - ${F(Le.b)}) + ${F(Le.c)}; }
// transfer: 0 HLG, 1 PQ. top: the master's peak / reference white.
vec3 hdrSignal(vec3 sdr, vec2 mode, float gamma24, int transfer, float top) {
  vec3 r = clamp(HDR_709_TO_2020 * hdrLight(sdr, gamma24, mode), 0.0, top);
  if (transfer == 1) return vec3(hdrPq(r.r), hdrPq(r.g), hdrPq(r.b));
  vec3 fd = r * ${F(xe/ku)};
  float yd = dot(fd, HDR_LUMA2020);
  // The inverse OOTF for a 1000-nit display (system gamma 1.2).
  float k = yd > 0.0 ? pow(yd, ${F((1-1.2)/1.2)}) : 0.0;
  fd *= k;
  return vec3(hdrHlgOetf(fd.r), hdrHlgOetf(fd.g), hdrHlgOetf(fd.b));
}`,Mu=[{id:"print-d65",name:"Print · 2383 D65",hint:"Print contrast and density, neutral white",axis:"kodak_vision3_250d>kodak_2383"},{id:"print-d55",name:"Print · 2383 D55",hint:"The same print under a warmer lamp",axis:"kodak_vision3_250d>kodak_2383",d55:!0},{id:"split-1",name:"Split · Film 1",hint:"250D on 2383: the print’s colour, tone kept",axis:"kodak_vision3_250d>kodak_2383",split:!0},{id:"split-2",name:"Split · Film 2",hint:"250D on 2393: the print’s colour, tone kept",axis:"kodak_vision3_250d>kodak_2393",split:!0},{id:"split-3",name:"Split · Film 3",hint:"Portra on Endura: the print’s colour, tone kept",axis:"kodak_portra_400>kodak_endura_premier",split:!0}],Tu=t=>Mu.find(e=>e.id===t),Au=["balance","contrast","color","look","curves","skin","lens","effects","finishing"],$u=()=>ni.filter(t=>t!=="nodes"&&!vo.includes(t)),vo=["exposure","brightness","contrast","highlights","shadows","whites","blacks","temperature","tint","vibrance","saturation","density","satGain","satLift","satGamma","printerRed","printerGreen","printerBlue","hsl","colorSpread","colorCalibration","primaries","colorGrading","curves","curveMode","parametricCurve"],Nn=16,mi=4,Rs=[{id:"normal",label:"Normal"},{id:"add",label:"Add"},{id:"screen",label:"Screen"},{id:"multiply",label:"Multiply"},{id:"overlay",label:"Overlay"},{id:"softlight",label:"Soft Light"}];let Ru=0;const Zt=()=>`n${Date.now().toString(36)}${(Ru++).toString(36)}${Math.random().toString(36).slice(2,5)}`,Es="n1",Eu=()=>({id:Es,name:"Base",enabled:!0,mix:100,adjustments:{}});function bo(){const t=D("rec709"),e={};for(const i of vo)e[i]=t[i];return e}const je=t=>!!t&&typeof t=="object"&&!Array.isArray(t),zn=(t,e,i,n)=>typeof t=="number"&&Number.isFinite(t)?Math.max(e,Math.min(i,t)):n;function gt(t){const e=bo();if(!je(t))return e;const i=t,n={...e};for(const o of vo){const r=i[o];r!==void 0&&(o==="primaries"?n[o]=cs(r):o==="colorSpread"?n[o]=no(r):typeof e[o]=="number"?n[o]=typeof r=="number"&&Number.isFinite(r)?r:e[o]:o==="curveMode"?n[o]=r==="parametric"?"parametric":"point":je(r)&&(n[o]={...e[o],...structuredClone(r)}))}return n}function Qt(t){if(!Array.isArray(t)||!t.length)return;const e=new Set,i=t.filter(je).slice(0,Nn).map((n,o)=>{let r=typeof n.id=="string"&&n.id?n.id:o===0?Es:Zt();if(e.has(r)&&(r=Zt()),e.add(r),o>0&&(n.kind==="parallel"||n.kind==="layer")){const y=Du(n.branches,e,n.kind);if(y.length)return{id:r,name:typeof n.name=="string"&&n.name.trim()?n.name.trim().slice(0,40):n.kind==="layer"?"Layer":"Parallel",enabled:n.enabled!==!1,mix:zn(n.mix,0,100,100),adjustments:{},kind:n.kind,branches:y}}const l=o>0&&je(n.mask)?lo([n.mask])[0]:void 0,a=o>0&&n.kind==="global",s=o>0&&!a&&n.scene===!0,u=Au.includes(n.role)?n.role:void 0,c=je(n.preset)&&typeof n.preset.id=="string"&&typeof n.preset.name=="string"?{id:n.preset.id,name:n.preset.name,...n.preset.cst===!0&&{cst:!0}}:void 0,x=o>0&&!a&&!s?Tu(typeof n.print=="string"?n.print:void 0)?.id:void 0;return{id:r,name:typeof n.name=="string"&&n.name.trim()?n.name.trim().slice(0,40):o===0?"Base":`Node ${o+1}`,enabled:o===0?!0:n.enabled!==!1,mix:o===0?100:zn(n.mix,0,100,100),adjustments:o===0?{}:a?ei(n.adjustments):gt(n.adjustments),...l&&!a&&!s?{mask:l}:{},...a?{kind:"global"}:{},...s?{scene:!0}:{},...u?{role:u}:{},...c?{preset:c}:{},...x?{print:x}:{}}});if(i.length&&!(i.length===1&&i[0].name==="Base"))return i}const Lu=Rs.map(t=>t.id);function Du(t,e,i){return Array.isArray(t)?t.filter(je).slice(0,mi).map((n,o)=>{let r=typeof n.id=="string"&&n.id?n.id:Zt();e.has(r)&&(r=Zt()),e.add(r);const l=je(n.mask)?lo([n.mask])[0]:void 0,a=Lu.includes(n.blend)?n.blend:"normal";return{id:r,name:typeof n.name=="string"&&n.name.trim()?n.name.trim().slice(0,40):`Branch ${o+1}`,enabled:n.enabled!==!1,mix:zn(n.mix,0,100,100),adjustments:gt(n.adjustments),...l?{mask:l}:{},...i==="layer"?{blend:a}:{}}}):[]}function Ls(t){return Ci(t).flatMap(e=>e.branches?[e,...e.branches]:[e])}function Ds(t,e){if(!Ls(t).some(n=>n.mask))return t;const i=n=>({...n,...n.mask?{mask:uo([n.mask],e)[0]}:{},...n.branches?{branches:n.branches.map(i)}:{}});return{...t,nodes:t.nodes.map(i)}}const Ci=t=>t.nodes?.length?t.nodes:[Eu()];function ei(t){if(!je(t))return{};const e=D("rec709"),i={};for(const n of $u()){const o=t[n];o===void 0||typeof o!=typeof e[n]&&!(n==="lut"&&(o===null||je(o)))||typeof o=="number"&&!Number.isFinite(o)||(i[n]=structuredClone(o))}return i}const la=new WeakMap;let Gu;function _o(t){if(t.branches)return t.branches.every(o=>!o.enabled||o.mix<=0||_o(o));if(t.kind==="global")return!Object.keys(ei(t.adjustments)).length;const e=je(t.adjustments)?t.adjustments:null,i=e?la.get(e):void 0;if(i!==void 0)return i;const n=JSON.stringify(gt(t.adjustments))===(Gu??=JSON.stringify(bo()));return e&&la.set(e,n),n}function Gt(t){return Ci(t).slice(1).filter(e=>e.kind!=="global"&&!e.scene&&e.enabled&&e.mix>0&&!_o(e))}const ua=new WeakMap;function Cu(t){const e=o=>o.kind==="global"||!!o.scene;if(!t.nodes?.some(e))return t;const i=ua.get(t);if(i)return i;let n={...t,nodes:Qt(t.nodes.filter(o=>!e(o)))};n.nodes||delete n.nodes;for(const o of t.nodes.filter(r=>e(r)&&r.enabled&&r.mix>0))n=Fu(n,o);return n.unfoldedExposure=t.unfoldedExposure??t.exposure??0,t.toneMapper==="cst"&&t.nodes.some(o=>o.preset&&!o.preset.cst&&o.enabled&&o.mix>0)&&(n={...n,presetOnCst:!0}),ua.set(t,n),n}function Pu(t,e){return t.presetOnCst&&!e?t.input==="rec709"?{toneMapper:0,cst:t.cst??$e}:{toneMapper:2,cst:$e}:{toneMapper:t.toneMapper==="cst"?2:t.toneMapper==="agx"?1:0,cst:t.cst??$e}}function Fu(t,e){const i=e.mix/100;if(e.scene)return zu(t,gt(e.adjustments),i);const n={...t},o=n;for(const[r,l]of Object.entries(ei(e.adjustments))){const a=o[r];o[r]=typeof l=="number"&&typeof a=="number"?a+(l-a)*i:i>=.5?structuredClone(l):a}return n}const ce=(t,e,i)=>Math.max(e,Math.min(i,t));function ui(t,e,i){const n=Math.PI/180,o=t.saturation*Math.cos(t.hue*n)+e.saturation*i*Math.cos(e.hue*n),r=t.saturation*Math.sin(t.hue*n)+e.saturation*i*Math.sin(e.hue*n),l=Math.hypot(o,r);return{hue:l>1e-6?(Math.atan2(r,o)/n%360+360)%360:t.hue,saturation:ce(l,0,100),luminance:ce(t.luminance+e.luminance*i,-100,100)}}function Nu(t,e,i){if(Kt(e)||i<=0)return t;if(Kt(t)&&i>=1)return structuredClone(e);const n=Xe(t),o=Xe(e);return[0,32,64,96,128,160,192,224,255].map(l=>{const a=n[l]*255,s=o[Math.round(ce(a,0,255))]*255;return{x:l,y:Math.round(ce(a+(s-a)*i,0,255)*100)/100}})}function zu(t,e,i){const n={...t,curves:Ut(t),curveMode:"point"},o=(c,x,y)=>n[c]=ce(n[c]+e[c]*i,x,y);o("exposure",-5,5),o("brightness",-5,5);for(const c of["contrast","highlights","shadows","whites","blacks","temperature","tint","vibrance","saturation"])n[c]=ce(n[c]+e[c]*i,-100,100);n.density=ce((n.density??0)+(e.density??0)*i,0,100);for(const c of["printerRed","printerGreen","printerBlue"])n[c]=ce((n[c]??0)+(e[c]??0)*i,-36,36);n.satGain=ce((n.satGain??1)*(1+((e.satGain??1)-1)*i),0,2),n.satLift=ce((n.satLift??0)+(e.satLift??0)*i,-1,1),n.satGamma=ce((n.satGamma??0)+(e.satGamma??0)*i,-1,1),n.hsl=Object.fromEntries(ho.map(c=>[c,{hue:ce(n.hsl[c].hue+e.hsl[c].hue*i,-100,100),saturation:ce(n.hsl[c].saturation+e.hsl[c].saturation*i,-100,100),luminance:ce(n.hsl[c].luminance+e.hsl[c].luminance*i,-100,100)}])),n.colorSpread=[...n.colorSpread??[],...e.colorSpread.map(c=>({...c,amount:c.amount*i}))].slice(0,vi),n.primaries=kl(n.primaries,{...e.primaries,lift:{...e.primaries.lift,y:0}},i),n.lift=ce(n.lift+e.primaries.lift.y*1e3*i,-100,100),n.colorCalibration=Object.fromEntries(Object.entries(n.colorCalibration).map(([c,x])=>[c,ce(x+e.colorCalibration[c]*i,-100,100)]));const r=n.colorGrading,l=e.colorGrading;n.colorGrading={...r,shadows:ui(r.shadows,l.shadows,i),midtones:ui(r.midtones,l.midtones,i),highlights:ui(r.highlights,l.highlights,i),global:ui(r.global,l.global,i)};const a=Ut(e),s=["luma","red","green","blue"];n.curves=Object.fromEntries(s.map(c=>[c,Nu(n.curves[c],a[c],i)]));const u=bo().colorGrading;return i>=.5&&(e.colorGrading.blending!==u.blending||e.colorGrading.balance!==u.balance)&&(n.colorGrading={...n.colorGrading,blending:e.colorGrading.blending,balance:e.colorGrading.balance}),s.every(c=>Kt(a[c]))&&(n.curves=t.curves,n.curveMode=t.curveMode),n}const Ou=8e3,ca=Me(()=>({waits:[]}));let Iu=0;function ju(t,e){const i=Date.now(),n=++Iu,o=setTimeout(()=>ca.setState(l=>({waits:[...l.waits,{id:n,path:t,since:i}]})),Ou),r=()=>{clearTimeout(o),ca.setState(l=>l.waits.some(a=>a.id===n)?{waits:l.waits.filter(a=>a.id!==n)}:l)};e.then(r,r)}async function C(t,e={},i){return window.__TAURI_INTERNALS__.invoke(t,e,i)}function Gs(t,e="asset"){return window.__TAURI_INTERNALS__.convertFileSrc(t,e)}const xa=t=>t.kind==="photo",Si=()=>typeof window<"u"&&"__TAURI_INTERNALS__"in window,Bu=t=>Gs(t);let On=null;Si()?Promise.race([C("media_base").then(t=>{On=t},()=>{}),new Promise(t=>setTimeout(t,1500))]):Promise.resolve();const wo=t=>On?On+encodeURIComponent(t):Gs(t),ye={listDir:(t,e=!1)=>C("list_dir",{path:t,recursive:e}),probe:t=>C("probe_media",{path:t}),diagLog:t=>Si()?C("diag_log",{line:`${new Date().toISOString()} ${t}`}).catch(()=>{}):Promise.resolve(),edrHeadroom:()=>Si()?C("edr_headroom"):Promise.resolve({current:1,potential:1}),lensMetadata:t=>C("lens_metadata",{path:t}),thumbnail:(t,e)=>C("get_thumbnail",{path:t,duration:e}),filmstrip:(t,e,i,n)=>C("get_filmstrip",{path:t,duration:e,width:i,height:n}),proxy:(t,e)=>C("make_proxy",{path:t,hasVideo:e}),retime:(t,e,i,n,o,r,l=null)=>C("make_retimed",{path:t,key:e,points:i,fps:n,tempo:o,smooth:r,audio:l}),flow:(t,e,i,n,o,r)=>C("make_flow",{path:t,proxy:e,key:i,start:n,end:o,times:r}),alphaProxy:t=>C("make_alpha_proxy",{path:t}),fileTimes:t=>C("file_times",{paths:t}),writeBytes:(t,e)=>C("write_bytes",{path:t,bytes:e}),photoMasks:t=>C("photo_masks",{path:t}),writeSidecar:(t,e)=>C("write_sidecar",{path:t,contents:e}),readText:t=>C("read_text_file",{path:t}),writeText:(t,e)=>C("write_text_file",{path:t,contents:e}),pathExists:t=>C("path_exists",{path:t}),reveal:t=>C("reveal_path",{path:t}),moveToTrash:t=>C("move_to_trash",{path:t}),openPath:t=>C("open_path",{path:t}),fileSize:t=>C("file_size",{path:t}),ffmpegAvailable:()=>C("ffmpeg_available"),cacheInfo:()=>C("cache_info"),cachePrune:(t,e=!1)=>C("cache_prune",{cap:t,clear:e}),waveform:t=>C("get_waveform",{path:t}).then(e=>new Uint8Array(e)),beats:t=>C("get_beats",{path:t}),sfxList:()=>C("sfx_list"),sfxFile:t=>C("sfx_file",{id:t}),sfxMix:t=>C("sfx_mix",{layers:t}),decodeFrame:(t,e,i,n,o=!1)=>C("decode_frame",{path:t,time:e,width:i,height:n,hw:o}).then(r=>new Uint8Array(r)),decodePixels:(t,e,i,n,o,r=!1)=>C("decode_frame",{path:t,time:e,width:i,height:n,hw:r,deep:o}).then(l=>o?new Uint16Array(l):new Uint8Array(l)),deleteTimelineFile:t=>C("delete_timeline_file",{id:t}),readSidecar:t=>C("read_sidecar",{path:t}),exportBegin:t=>C("export_begin",{job:t}),exportOpenSegment:(t,e)=>C("export_open_segment",{slot:t,segment:e}),exportCloseSegment:t=>C("export_close_segment",{slot:t}),exportReadFrame:t=>C("export_read_frame",{slot:t}),exportWriteFrame:t=>C("export_write_frame",t instanceof Uint8Array?t:new Uint8Array(t.buffer,t.byteOffset,t.byteLength)),exportFinish:()=>C("export_finish"),exportPhoto:t=>C("export_photo",t),exportCancel:()=>C("export_cancel"),smartSharpenPhoto:t=>C("smart_sharpen_photo",{path:t}),smartSharpenFrame:t=>C("smart_sharpen_frame",t).then(e=>new Uint8Array(e))};function qu(t,e,i,n){n&&ju(n,e);const o=Date.now();let r=!1;const l=setTimeout(()=>{r=!0,ye.diagLog(`still waiting after ${Math.round(i/1e3)} s: ${t}`)},i),a=s=>{clearTimeout(l),r&&ye.diagLog(`${s} after ${((Date.now()-o)/1e3).toFixed(1)} s: ${t}`)};return e.then(()=>a("finished"),s=>a(`failed (${String(s).slice(0,200)})`)),e}function Cs(t){let e=0;const i=[],n=()=>{e>=t||!i.length||(e++,i.shift()())};return o=>new Promise((r,l)=>{i.push(()=>{o().then(r,l).finally(()=>{e--,n()})}),n()})}const Ps=t=>/didn't finish in \d+ s/.test(String(t));async function Wu(t){try{return await t()}catch(e){if(!Ps(e))throw e;return t()}}const Fs=6e4,Hu=(t,e=Date.now())=>e-(t.at??0)>Fs,Uu=.1,Xu=8,In=["mistAmount","mistStyle","streakAmount","streakLength","streakColor","streakAngle","polarizer","radialAmount","radialColor","flowAmount","diopterAmount","flowAngle","starAmount","starPoints","starLength","starAngle","starSoftness","starThreshold","starThickness","starGlow","starChroma","starColor"],ya={"builtin-portrait-film":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:14.79},{x:15.94,y:25.45},{x:31.88,y:37.25},{x:47.81,y:50.11},{x:63.75,y:64.08},{x:79.69,y:80.16},{x:95.63,y:97.34},{x:111.56,y:113.11},{x:127.5,y:128.49},{x:143.44,y:140.37},{x:159.38,y:149.96},{x:175.31,y:156.44},{x:191.25,y:160.5},{x:207.19,y:164.14},{x:223.13,y:167.99},{x:239.06,y:171.95},{x:255,y:175.96}],green:[{x:0,y:17.36},{x:15.94,y:27.34},{x:31.88,y:37.97},{x:47.81,y:50.2},{x:63.75,y:64.01},{x:79.69,y:79.94},{x:95.63,y:97.47},{x:111.56,y:112.65},{x:127.5,y:127.87},{x:143.44,y:140.52},{x:159.38,y:149.56},{x:175.31,y:154.72},{x:191.25,y:158},{x:207.19,y:161.33},{x:223.13,y:164.88},{x:239.06,y:168.55},{x:255,y:172.26}],blue:[{x:0,y:19.4},{x:15.94,y:28.02},{x:31.88,y:37.81},{x:47.81,y:49.81},{x:63.75,y:63.68},{x:79.69,y:79.75},{x:95.63,y:97},{x:111.56,y:112.35},{x:127.5,y:127.82},{x:143.44,y:139.66},{x:159.38,y:147.32},{x:175.31,y:152.1},{x:191.25,y:156.17},{x:207.19,y:160.28},{x:223.13,y:164.61},{x:239.06,y:169.05},{x:255,y:173.53}]},satGain:.902},"builtin-print-film":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:26.5},{x:15.94,y:27.47},{x:31.88,y:28.92},{x:47.81,y:40.1},{x:63.75,y:54.39},{x:79.69,y:73.53},{x:95.63,y:95.84},{x:111.56,y:116.01},{x:127.5,y:132},{x:143.44,y:144.33},{x:159.38,y:157.53},{x:175.31,y:167.76},{x:191.25,y:176.61},{x:207.19,y:185.11},{x:223.13,y:193.73},{x:239.06,y:202.41},{x:255,y:211.11}],green:[{x:0,y:17.87},{x:15.94,y:25.36},{x:31.88,y:33.09},{x:47.81,y:43.07},{x:63.75,y:55.28},{x:79.69,y:73.65},{x:95.63,y:95.88},{x:111.56,y:117.01},{x:127.5,y:134.72},{x:143.44,y:148.22},{x:159.38,y:160.31},{x:175.31,y:171.07},{x:191.25,y:180.71},{x:207.19,y:190.3},{x:223.13,y:199.97},{x:239.06,y:209.69},{x:255,y:219.43}],blue:[{x:0,y:23.26},{x:15.94,y:28.39},{x:31.88,y:34.1},{x:47.81,y:42.77},{x:63.75,y:55.06},{x:79.69,y:73.67},{x:95.63,y:96.42},{x:111.56,y:117.44},{x:127.5,y:134.43},{x:143.44,y:148.19},{x:159.38,y:159.94},{x:175.31,y:169.8},{x:191.25,y:179.37},{x:207.19,y:189},{x:223.13,y:198.73},{x:239.06,y:208.52},{x:255,y:218.32}]},satGain:.915},"builtin-teal-orange":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:13.66},{x:15.94,y:18.3},{x:31.88,y:23.05},{x:47.81,y:39.24},{x:63.75,y:59.89},{x:79.69,y:77.79},{x:95.63,y:96.15},{x:111.56,y:114.65},{x:127.5,y:132.05},{x:143.44,y:148.56},{x:159.38,y:165},{x:175.31,y:181.41},{x:191.25,y:197.76},{x:207.19,y:214.07},{x:223.13,y:230.36},{x:239.06,y:246.64},{x:255,y:255}],green:[{x:0,y:7.82},{x:15.94,y:19.15},{x:31.88,y:30.61},{x:47.81,y:44.21},{x:63.75,y:60.64},{x:79.69,y:78.11},{x:95.63,y:96.58},{x:111.56,y:115.39},{x:127.5,y:131.26},{x:143.44,y:146.41},{x:159.38,y:161.99},{x:175.31,y:177.49},{x:191.25,y:192.97},{x:207.19,y:208.45},{x:223.13,y:223.92},{x:239.06,y:239.4},{x:255,y:254.88}],blue:[{x:0,y:15.68},{x:15.94,y:23.52},{x:31.88,y:31.66},{x:47.81,y:44.41},{x:63.75,y:60.84},{x:79.69,y:78.35},{x:95.63,y:96.6},{x:111.56,y:115.85},{x:127.5,y:130.29},{x:143.44,y:144.6},{x:159.38,y:158.49},{x:175.31,y:172.18},{x:191.25,y:185.93},{x:207.19,y:199.74},{x:223.13,y:213.58},{x:239.06,y:227.44},{x:255,y:241.31}]},satGain:1.004},"builtin-faded-matte":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:38.46},{x:15.94,y:46.63},{x:31.88,y:55.7},{x:47.81,y:65.66},{x:63.75,y:75.77},{x:79.69,y:86.44},{x:95.63,y:97.66},{x:111.56,y:109.15},{x:127.5,y:120.95},{x:143.44,y:132.22},{x:159.38,y:142.25},{x:175.31,y:150.7},{x:191.25,y:157.76},{x:207.19,y:164.16},{x:223.13,y:170.73},{x:239.06,y:177.4},{x:255,y:184.1}],green:[{x:0,y:38.35},{x:15.94,y:46.62},{x:31.88,y:55.74},{x:47.81,y:65.66},{x:63.75,y:75.72},{x:79.69,y:86.32},{x:95.63,y:97.83},{x:111.56,y:108.99},{x:127.5,y:120.55},{x:143.44,y:132.09},{x:159.38,y:142.89},{x:175.31,y:152.04},{x:191.25,y:159.16},{x:207.19,y:165.5},{x:223.13,y:172.02},{x:239.06,y:178.64},{x:255,y:185.29}],blue:[{x:0,y:38.86},{x:15.94,y:46.68},{x:31.88,y:55.65},{x:47.81,y:65.37},{x:63.75,y:75.43},{x:79.69,y:86.23},{x:95.63,y:97.66},{x:111.56,y:108.81},{x:127.5,y:120.71},{x:143.44,y:133.32},{x:159.38,y:144.37},{x:175.31,y:153.47},{x:191.25,y:161.5},{x:207.19,y:169.59},{x:223.13,y:177.83},{x:239.06,y:186.16},{x:255,y:194.52}]},satGain:.829},"builtin-mono-contrast":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:13.31},{x:15.94,y:18.69},{x:31.88,y:25.62},{x:47.81,y:39.92},{x:63.75,y:57.31},{x:79.69,y:76.36},{x:95.63,y:95.51},{x:111.56,y:113.83},{x:127.5,y:131.29},{x:143.44,y:150.26},{x:159.38,y:168.13},{x:175.31,y:182.17},{x:191.25,y:192.03},{x:207.19,y:198.89},{x:223.13,y:205.52},{x:239.06,y:212.2},{x:255,y:218.9}],green:[{x:0,y:13.31},{x:15.94,y:18.69},{x:31.88,y:25.62},{x:47.81,y:39.92},{x:63.75,y:57.31},{x:79.69,y:76.36},{x:95.63,y:95.51},{x:111.56,y:113.83},{x:127.5,y:131.29},{x:143.44,y:150.26},{x:159.38,y:168.13},{x:175.31,y:182.17},{x:191.25,y:192.03},{x:207.19,y:198.89},{x:223.13,y:205.52},{x:239.06,y:212.2},{x:255,y:218.9}],blue:[{x:0,y:13.31},{x:15.94,y:18.69},{x:31.88,y:25.62},{x:47.81,y:39.92},{x:63.75,y:57.31},{x:79.69,y:76.36},{x:95.63,y:95.51},{x:111.56,y:113.83},{x:127.5,y:131.29},{x:143.44,y:150.26},{x:159.38,y:168.13},{x:175.31,y:182.17},{x:191.25,y:192.03},{x:207.19,y:198.89},{x:223.13,y:205.52},{x:239.06,y:212.2},{x:255,y:218.9}]},satGain:1},"builtin-mist-forest":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:8.62},{x:15.94,y:16.31},{x:31.88,y:26.41},{x:47.81,y:42.8},{x:63.75,y:57.69},{x:79.69,y:75.67},{x:95.63,y:95.6},{x:111.56,y:115.29},{x:127.5,y:133.58},{x:143.44,y:147.64},{x:159.38,y:161.15},{x:175.31,y:173.88},{x:191.25,y:184.17},{x:207.19,y:193.04},{x:223.13,y:201.97},{x:239.06,y:210.94},{x:255,y:219.93}],green:[{x:0,y:12.11},{x:15.94,y:21.41},{x:31.88,y:31.15},{x:47.81,y:43.7},{x:63.75,y:57.96},{x:79.69,y:75.57},{x:95.63,y:95.53},{x:111.56,y:114.99},{x:127.5,y:133.94},{x:143.44,y:150.88},{x:159.38,y:164.32},{x:175.31,y:173.75},{x:191.25,y:180.9},{x:207.19,y:187.39},{x:223.13,y:193.99},{x:239.06,y:200.65},{x:255,y:207.34}],blue:[{x:0,y:16.7},{x:15.94,y:24.4},{x:31.88,y:32.83},{x:47.81,y:44.91},{x:63.75,y:59.03},{x:79.69,y:76.12},{x:95.63,y:95.17},{x:111.56,y:113.9},{x:127.5,y:132.58},{x:143.44,y:152.53},{x:159.38,y:170.78},{x:175.31,y:184.78},{x:191.25,y:196.41},{x:207.19,y:207.51},{x:223.13,y:218.59},{x:239.06,y:229.68},{x:255,y:240.78}]},satGain:.901},"builtin-slate-trail":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:10.34},{x:15.94,y:14.56},{x:31.88,y:21.58},{x:47.81,y:37.1},{x:63.75,y:50.7},{x:79.69,y:71.09},{x:95.63,y:94.31},{x:111.56,y:116.16},{x:127.5,y:137.74},{x:143.44,y:152.69},{x:159.38,y:164.94},{x:175.31,y:176.07},{x:191.25,y:184.86},{x:207.19,y:192.05},{x:223.13,y:199.17},{x:239.06,y:206.36},{x:255,y:213.57}],green:[{x:0,y:10.07},{x:15.94,y:17.55},{x:31.88,y:25.57},{x:47.81,y:37.11},{x:63.75,y:50.23},{x:79.69,y:69.94},{x:95.63,y:92.95},{x:111.56,y:115.54},{x:127.5,y:135.87},{x:143.44,y:153.16},{x:159.38,y:168.1},{x:175.31,y:180.24},{x:191.25,y:189.16},{x:207.19,y:196.33},{x:223.13,y:203.37},{x:239.06,y:210.46},{x:255,y:217.56}],blue:[{x:0,y:19.46},{x:15.94,y:24.92},{x:31.88,y:30.7},{x:47.81,y:39.5},{x:63.75,y:51.87},{x:79.69,y:70.21},{x:95.63,y:90.98},{x:111.56,y:113.61},{x:127.5,y:133.97},{x:143.44,y:150.4},{x:159.38,y:165.75},{x:175.31,y:178.69},{x:191.25,y:189.19},{x:207.19,y:198.24},{x:223.13,y:207.13},{x:239.06,y:216.06},{x:255,y:225}]},satGain:.887},"builtin-amber-wild":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:21.9},{x:15.94,y:23.97},{x:31.88,y:26.28},{x:47.81,y:38.22},{x:63.75,y:50.27},{x:79.69,y:68.83},{x:95.63,y:91.91},{x:111.56,y:114.03},{x:127.5,y:135.83},{x:143.44,y:154.77},{x:159.38,y:170.78},{x:175.31,y:185.1},{x:191.25,y:198.55},{x:207.19,y:211.9},{x:223.13,y:225.24},{x:239.06,y:238.59},{x:255,y:251.93}],green:[{x:0,y:20.47},{x:15.94,y:25.41},{x:31.88,y:30.37},{x:47.81,y:37.7},{x:63.75,y:49.56},{x:79.69,y:68.64},{x:95.63,y:90.93},{x:111.56,y:114.18},{x:127.5,y:136.15},{x:143.44,y:155.65},{x:159.38,y:174.12},{x:175.31,y:192.08},{x:191.25,y:209.56},{x:207.19,y:226.84},{x:223.13,y:244.06},{x:239.06,y:255},{x:255,y:255}],blue:[{x:0,y:26.92},{x:15.94,y:29.9},{x:31.88,y:32.87},{x:47.81,y:39.47},{x:63.75,y:51.33},{x:79.69,y:69.54},{x:95.63,y:89.27},{x:111.56,y:112.47},{x:127.5,y:134.62},{x:143.44,y:156.91},{x:159.38,y:178.45},{x:175.31,y:199.28},{x:191.25,y:219.62},{x:207.19,y:239.69},{x:223.13,y:255},{x:239.06,y:255},{x:255,y:255}]},satGain:.964},"builtin-amber-street":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:13.24},{x:15.94,y:20.92},{x:31.88,y:32.04},{x:47.81,y:43.7},{x:63.75,y:55.44},{x:79.69,y:74.43},{x:95.63,y:95.77},{x:111.56,y:115.23},{x:127.5,y:130.8},{x:143.44,y:141.11},{x:159.38,y:149.34},{x:175.31,y:155.8},{x:191.25,y:158.59},{x:207.19,y:159.79},{x:223.13,y:161.23},{x:239.06,y:162.8},{x:255,y:164.42}],green:[{x:0,y:12.86},{x:15.94,y:22.05},{x:31.88,y:32.9},{x:47.81,y:43.91},{x:63.75,y:56.47},{x:79.69,y:75.69},{x:95.63,y:96.32},{x:111.56,y:115.67},{x:127.5,y:130.6},{x:143.44,y:142.44},{x:159.38,y:151.15},{x:175.31,y:155.82},{x:191.25,y:157.07},{x:207.19,y:157.09},{x:223.13,y:157.12},{x:239.06,y:157.16},{x:255,y:157.42}],blue:[{x:0,y:14.47},{x:15.94,y:21.7},{x:31.88,y:30.42},{x:47.81,y:40.84},{x:63.75,y:53.83},{x:79.69,y:73.13},{x:95.63,y:93.69},{x:111.56,y:114.11},{x:127.5,y:129.69},{x:143.44,y:141.99},{x:159.38,y:150.14},{x:175.31,y:153.39},{x:191.25,y:153.65},{x:207.19,y:153.67},{x:223.13,y:153.93},{x:239.06,y:154.36},{x:255,y:154.83}]},satGain:.993},"builtin-concrete-street":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:12.47},{x:15.94,y:20.79},{x:31.88,y:31.4},{x:47.81,y:43.23},{x:63.75,y:55.05},{x:79.69,y:74.27},{x:95.63,y:95.35},{x:111.56,y:113.74},{x:127.5,y:129.38},{x:143.44,y:140.05},{x:159.38,y:149.84},{x:175.31,y:157.72},{x:191.25,y:161.61},{x:207.19,y:163.5},{x:223.13,y:165.58},{x:239.06,y:167.77},{x:255,y:170.01}],green:[{x:0,y:12.14},{x:15.94,y:21.81},{x:31.88,y:32.42},{x:47.81,y:43.58},{x:63.75,y:56.33},{x:79.69,y:75.77},{x:95.63,y:96.25},{x:111.56,y:114.31},{x:127.5,y:129.97},{x:143.44,y:142.05},{x:159.38,y:152.3},{x:175.31,y:159.3},{x:191.25,y:162.24},{x:207.19,y:163.32},{x:223.13,y:164.63},{x:239.06,y:166.07},{x:255,y:167.55}],blue:[{x:0,y:13.47},{x:15.94,y:21.53},{x:31.88,y:30.1},{x:47.81,y:40.42},{x:63.75,y:53.53},{x:79.69,y:72.94},{x:95.63,y:93.72},{x:111.56,y:112.89},{x:127.5,y:129.04},{x:143.44,y:141.9},{x:159.38,y:152.82},{x:175.31,y:159.47},{x:191.25,y:161.97},{x:207.19,y:162.79},{x:223.13,y:163.84},{x:239.06,y:165.02},{x:255,y:166.25}]},satGain:.958},"builtin-sodium-street":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:15.61},{x:15.94,y:24.74},{x:31.88,y:36.16},{x:47.81,y:47.78},{x:63.75,y:59.99},{x:79.69,y:76.75},{x:95.63,y:96.19},{x:111.56,y:111.23},{x:127.5,y:127.59},{x:143.44,y:143.68},{x:159.38,y:154.87},{x:175.31,y:161.35},{x:191.25,y:165.82},{x:207.19,y:170.45},{x:223.13,y:175.26},{x:239.06,y:180.17},{x:255,y:185.11}],green:[{x:0,y:14.85},{x:15.94,y:24.49},{x:31.88,y:34.3},{x:47.81,y:45.87},{x:63.75,y:60.22},{x:79.69,y:78},{x:95.63,y:96},{x:111.56,y:112.35},{x:127.5,y:129.82},{x:143.44,y:144.11},{x:159.38,y:152.15},{x:175.31,y:156.15},{x:191.25,y:159.31},{x:207.19,y:162.71},{x:223.13,y:166.33},{x:239.06,y:170.06},{x:255,y:173.84}],blue:[{x:0,y:13.99},{x:15.94,y:22.98},{x:31.88,y:32.37},{x:47.81,y:44.01},{x:63.75,y:58.79},{x:79.69,y:76.51},{x:95.63,y:94.49},{x:111.56,y:113.58},{x:127.5,y:130.52},{x:143.44,y:139.68},{x:159.38,y:142.93},{x:175.31,y:144.68},{x:191.25,y:146.62},{x:207.19,y:148.91},{x:223.13,y:151.47},{x:239.06,y:154.17},{x:255,y:156.93}]},satGain:.896},"builtin-steel-street":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:16.52},{x:15.94,y:24.77},{x:31.88,y:36.39},{x:47.81,y:48.16},{x:63.75,y:60.27},{x:79.69,y:76.83},{x:95.63,y:95.89},{x:111.56,y:111.85},{x:127.5,y:128.52},{x:143.44,y:145.12},{x:159.38,y:158.29},{x:175.31,y:166.79},{x:191.25,y:172.13},{x:207.19,y:176.88},{x:223.13,y:181.79},{x:239.06,y:186.8},{x:255,y:191.84}],green:[{x:0,y:14.64},{x:15.94,y:24.52},{x:31.88,y:34.58},{x:47.81,y:46.31},{x:63.75,y:60.65},{x:79.69,y:78.24},{x:95.63,y:95.76},{x:111.56,y:113.23},{x:127.5,y:131},{x:143.44,y:146.63},{x:159.38,y:157.92},{x:175.31,y:164.72},{x:191.25,y:169.07},{x:207.19,y:173.33},{x:223.13,y:177.77},{x:239.06,y:182.3},{x:255,y:186.87}],blue:[{x:0,y:13.55},{x:15.94,y:22.93},{x:31.88,y:32.68},{x:47.81,y:44.41},{x:63.75,y:59.23},{x:79.69,y:76.59},{x:95.63,y:94.33},{x:111.56,y:114.75},{x:127.5,y:132.47},{x:143.44,y:144.07},{x:159.38,y:150.05},{x:175.31,y:153.09},{x:191.25,y:156.07},{x:207.19,y:159.38},{x:223.13,y:162.91},{x:239.06,y:166.57},{x:255,y:170.27}]},satGain:.873},"builtin-soft-editorial":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:21.03},{x:15.94,y:29.03},{x:31.88,y:37.83},{x:47.81,y:47.23},{x:63.75,y:58.75},{x:79.69,y:73.83},{x:95.63,y:92.8},{x:111.56,y:111.02},{x:127.5,y:126.61},{x:143.44,y:137.63},{x:159.38,y:143.81},{x:175.31,y:147.3},{x:191.25,y:150.54},{x:207.19,y:154.03},{x:223.13,y:157.77},{x:239.06,y:161.63},{x:255,y:165.54}],green:[{x:0,y:20.7},{x:15.94,y:29.46},{x:31.88,y:38.57},{x:47.81,y:48.49},{x:63.75,y:59.78},{x:79.69,y:74.43},{x:95.63,y:93.04},{x:111.56,y:110.64},{x:127.5,y:126.9},{x:143.44,y:138.36},{x:159.38,y:143.46},{x:175.31,y:146.23},{x:191.25,y:148.88},{x:207.19,y:151.86},{x:223.13,y:155.08},{x:239.06,y:158.45},{x:255,y:161.85}],blue:[{x:0,y:20.4},{x:15.94,y:29.14},{x:31.88,y:38.24},{x:47.81,y:47.9},{x:63.75,y:58.84},{x:79.69,y:73.15},{x:95.63,y:91.19},{x:111.56,y:109.14},{x:127.5,y:126.29},{x:143.44,y:137.23},{x:159.38,y:141.91},{x:175.31,y:144.83},{x:191.25,y:147.56},{x:207.19,y:150.62},{x:223.13,y:153.93},{x:239.06,y:157.37},{x:255,y:160.86}]},satGain:.9},"builtin-cool-editorial":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:21},{x:15.94,y:30.4},{x:31.88,y:39.77},{x:47.81,y:49.23},{x:63.75,y:60.46},{x:79.69,y:74.94},{x:95.63,y:92.91},{x:111.56,y:111.01},{x:127.5,y:127.2},{x:143.44,y:139.19},{x:159.38,y:145.46},{x:175.31,y:148.97},{x:191.25,y:152.29},{x:207.19,y:155.85},{x:223.13,y:159.64},{x:239.06,y:163.55},{x:255,y:167.51}],green:[{x:0,y:20.82},{x:15.94,y:30.73},{x:31.88,y:40.61},{x:47.81,y:50.62},{x:63.75,y:61.65},{x:79.69,y:76},{x:95.63,y:93.31},{x:111.56,y:111.3},{x:127.5,y:127.97},{x:143.44,y:140.05},{x:159.38,y:145.8},{x:175.31,y:149.05},{x:191.25,y:152.11},{x:207.19,y:155.43},{x:223.13,y:158.98},{x:239.06,y:162.66},{x:255,y:166.38}],blue:[{x:0,y:20.28},{x:15.94,y:30.36},{x:31.88,y:40.45},{x:47.81,y:50.15},{x:63.75,y:60.98},{x:79.69,y:74.82},{x:95.63,y:91.94},{x:111.56,y:110.12},{x:127.5,y:127.67},{x:143.44,y:140.53},{x:159.38,y:146.6},{x:175.31,y:150.38},{x:191.25,y:153.71},{x:207.19,y:157.25},{x:223.13,y:161.01},{x:239.06,y:164.9},{x:255,y:168.83}]},satGain:.896},"builtin-metro-night":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:18.53},{x:15.94,y:23.85},{x:31.88,y:32.18},{x:47.81,y:44.71},{x:63.75,y:57.05},{x:79.69,y:74.46},{x:95.63,y:94.64},{x:111.56,y:111.17},{x:127.5,y:126.3},{x:143.44,y:140.32},{x:159.38,y:151.8},{x:175.31,y:159.72},{x:191.25,y:164.29},{x:207.19,y:167.39},{x:223.13,y:170.7},{x:239.06,y:174.11},{x:255,y:177.57}],green:[{x:0,y:15.98},{x:15.94,y:23.56},{x:31.88,y:31.4},{x:47.81,y:42.54},{x:63.75,y:56.84},{x:79.69,y:75.39},{x:95.63,y:94.77},{x:111.56,y:112.03},{x:127.5,y:128.39},{x:143.44,y:142.34},{x:159.38,y:152.25},{x:175.31,y:157.79},{x:191.25,y:160.68},{x:207.19,y:162.82},{x:223.13,y:165.19},{x:239.06,y:167.68},{x:255,y:170.22}],blue:[{x:0,y:15.52},{x:15.94,y:21.99},{x:31.88,y:29.35},{x:47.81,y:40.67},{x:63.75,y:55.3},{x:79.69,y:74.29},{x:95.63,y:93.06},{x:111.56,y:113.32},{x:127.5,y:129.66},{x:143.44,y:140.73},{x:159.38,y:146.67},{x:175.31,y:149.85},{x:191.25,y:152.45},{x:207.19,y:155.19},{x:223.13,y:158.17},{x:239.06,y:161.29},{x:255,y:164.45}]},satGain:.925},"builtin-azure-escape":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:3.75},{x:15.94,y:16.65},{x:31.88,y:30.6},{x:47.81,y:45.87},{x:63.75,y:60.29},{x:79.69,y:75.9},{x:95.63,y:94.67},{x:111.56,y:115.8},{x:127.5,y:139.01},{x:143.44,y:155.96},{x:159.38,y:165.89},{x:175.31,y:171.53},{x:191.25,y:175.37},{x:207.19,y:179.45},{x:223.13,y:183.69},{x:239.06,y:188.02},{x:255,y:192.39}],green:[{x:0,y:10.29},{x:15.94,y:20.42},{x:31.88,y:31.19},{x:47.81,y:44.53},{x:63.75,y:61.53},{x:79.69,y:79.35},{x:95.63,y:96.55},{x:111.56,y:116.4},{x:127.5,y:139.22},{x:143.44,y:156.22},{x:159.38,y:166.57},{x:175.31,y:172.92},{x:191.25,y:178.21},{x:207.19,y:183.69},{x:223.13,y:189.32},{x:239.06,y:195.02},{x:255,y:200.75}],blue:[{x:0,y:16.19},{x:15.94,y:24.18},{x:31.88,y:32.84},{x:47.81,y:45.82},{x:63.75,y:62.76},{x:79.69,y:80.3},{x:95.63,y:96.27},{x:111.56,y:115.97},{x:127.5,y:138.34},{x:143.44,y:156.65},{x:159.38,y:170.41},{x:175.31,y:182.02},{x:191.25,y:193.02},{x:207.19,y:203.94},{x:223.13,y:214.91},{x:239.06,y:225.9},{x:255,y:236.9}]},satGain:.921},"builtin-teal-coast":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:6.58},{x:15.94,y:15.24},{x:31.88,y:26.04},{x:47.81,y:39.72},{x:63.75,y:55.2},{x:79.69,y:74.43},{x:95.63,y:93.8},{x:111.56,y:110.95},{x:127.5,y:127.95},{x:143.44,y:140},{x:159.38,y:154.41},{x:175.31,y:166.75},{x:191.25,y:176.48},{x:207.19,y:185.16},{x:223.13,y:193.9},{x:239.06,y:202.69},{x:255,y:211.51}],green:[{x:0,y:7.96},{x:15.94,y:16.39},{x:31.88,y:26.09},{x:47.81,y:39.02},{x:63.75,y:54.16},{x:79.69,y:73.16},{x:95.63,y:92.63},{x:111.56,y:110.57},{x:127.5,y:126.95},{x:143.44,y:141.98},{x:159.38,y:155.42},{x:175.31,y:165.05},{x:191.25,y:172.11},{x:207.19,y:178.43},{x:223.13,y:184.88},{x:239.06,y:191.41},{x:255,y:197.97}],blue:[{x:0,y:16.77},{x:15.94,y:23.22},{x:31.88,y:31.62},{x:47.81,y:43.73},{x:63.75,y:58.14},{x:79.69,y:75.35},{x:95.63,y:92.4},{x:111.56,y:109.36},{x:127.5,y:125.04},{x:143.44,y:138.55},{x:159.38,y:150.57},{x:175.31,y:159.31},{x:191.25,y:166.63},{x:207.19,y:173.98},{x:223.13,y:181.47},{x:239.06,y:189.05},{x:255,y:196.65}]},satGain:.938},"builtin-warm-wanderer":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:9.06},{x:15.94,y:20.08},{x:31.88,y:31.84},{x:47.81,y:49.28},{x:63.75,y:66.17},{x:79.69,y:84.65},{x:95.63,y:111.96},{x:111.56,y:136.5},{x:127.5,y:150.84},{x:143.44,y:157.44},{x:159.38,y:160.46},{x:175.31,y:161.71},{x:191.25,y:162.58},{x:207.19,y:163.77},{x:223.13,y:165.2},{x:239.06,y:166.74},{x:255,y:168.33}],green:[{x:0,y:10.56},{x:15.94,y:20.97},{x:31.88,y:32.81},{x:47.81,y:51.42},{x:63.75,y:69.2},{x:79.69,y:90.17},{x:95.63,y:117.27},{x:111.56,y:138.76},{x:127.5,y:150.71},{x:143.44,y:157.18},{x:159.38,y:160.1},{x:175.31,y:161.25},{x:191.25,y:162.34},{x:207.19,y:163.73},{x:223.13,y:165.35},{x:239.06,y:167.1},{x:255,y:168.88}],blue:[{x:0,y:16.38},{x:15.94,y:19.92},{x:31.88,y:30.27},{x:47.81,y:49.86},{x:63.75,y:67.58},{x:79.69,y:89.92},{x:95.63,y:117.47},{x:111.56,y:137.87},{x:127.5,y:150.14},{x:143.44,y:156.05},{x:159.38,y:159.06},{x:175.31,y:161.11},{x:191.25,y:163.05},{x:207.19,y:165.25},{x:223.13,y:167.67},{x:239.06,y:170.2},{x:255,y:172.77}]},satGain:.866},"builtin-clean-wanderer":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:10.01},{x:15.94,y:20.08},{x:31.88,y:31.19},{x:47.81,y:48.71},{x:63.75,y:66.11},{x:79.69,y:85.05},{x:95.63,y:112.64},{x:111.56,y:136.95},{x:127.5,y:150.8},{x:143.44,y:156.74},{x:159.38,y:159.3},{x:175.31,y:160.27},{x:191.25,y:161.01},{x:207.19,y:162.11},{x:223.13,y:163.44},{x:239.06,y:164.9},{x:255,y:166.4}],green:[{x:0,y:10.99},{x:15.94,y:20.92},{x:31.88,y:32.32},{x:47.81,y:50.92},{x:63.75,y:69.18},{x:79.69,y:90.49},{x:95.63,y:117.78},{x:111.56,y:139.29},{x:127.5,y:151.01},{x:143.44,y:157.05},{x:159.38,y:159.57},{x:175.31,y:160.46},{x:191.25,y:161.38},{x:207.19,y:162.62},{x:223.13,y:164.1},{x:239.06,y:165.7},{x:255,y:167.35}],blue:[{x:0,y:16.08},{x:15.94,y:20.01},{x:31.88,y:29.86},{x:47.81,y:49.4},{x:63.75,y:67.54},{x:79.69,y:90.26},{x:95.63,y:117.94},{x:111.56,y:138.4},{x:127.5,y:150.59},{x:143.44,y:156.47},{x:159.38,y:159.17},{x:175.31,y:160.96},{x:191.25,y:162.7},{x:207.19,y:164.7},{x:223.13,y:166.92},{x:239.06,y:169.27},{x:255,y:171.65}]},satGain:.84},"builtin-moody-journey":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:11.34},{x:15.94,y:22.5},{x:31.88,y:33.93},{x:47.81,y:46.61},{x:63.75,y:60.48},{x:79.69,y:76.04},{x:95.63,y:93.73},{x:111.56,y:111.46},{x:127.5,y:130.15},{x:143.44,y:144.89},{x:159.38,y:155.71},{x:175.31,y:162.16},{x:191.25,y:166.12},{x:207.19,y:170.17},{x:223.13,y:174.42},{x:239.06,y:178.77},{x:255,y:183.15}],green:[{x:0,y:9.37},{x:15.94,y:20.11},{x:31.88,y:31.19},{x:47.81,y:45.3},{x:63.75,y:62.08},{x:79.69,y:79.28},{x:95.63,y:95.21},{x:111.56,y:112.08},{x:127.5,y:130.39},{x:143.44,y:145.29},{x:159.38,y:154.59},{x:175.31,y:159.34},{x:191.25,y:162.36},{x:207.19,y:165.71},{x:223.13,y:169.27},{x:239.06,y:172.94},{x:255,y:176.65}],blue:[{x:0,y:6.7},{x:15.94,y:18.71},{x:31.88,y:31.62},{x:47.81,y:46.77},{x:63.75,y:63.3},{x:79.69,y:80.14},{x:95.63,y:95.25},{x:111.56,y:111.39},{x:127.5,y:129.43},{x:143.44,y:142.25},{x:159.38,y:148.86},{x:175.31,y:153.41},{x:191.25,y:157.68},{x:207.19,y:162.28},{x:223.13,y:167.09},{x:239.06,y:172.01},{x:255,y:176.97}]},satGain:1.007},"builtin-trail-neutral":{highlights:-20,curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:10.19},{x:15.94,y:15.98},{x:31.88,y:24.02},{x:47.81,y:37.53},{x:63.75,y:50.59},{x:79.69,y:70.81},{x:95.63,y:94.12},{x:111.56,y:117.36},{x:127.5,y:140.1},{x:143.44,y:160.67},{x:159.38,y:177.62},{x:175.31,y:189.25},{x:191.25,y:197.58},{x:207.19,y:205.31},{x:223.13,y:213.09},{x:239.06,y:220.91},{x:255,y:228.74}],green:[{x:0,y:12.72},{x:15.94,y:19.34},{x:31.88,y:26.51},{x:47.81,y:37.06},{x:63.75,y:49.93},{x:79.69,y:69.36},{x:95.63,y:92.77},{x:111.56,y:116.11},{x:127.5,y:138.94},{x:143.44,y:158.8},{x:159.38,y:176.88},{x:175.31,y:191.3},{x:191.25,y:203.7},{x:207.19,y:215.67},{x:223.13,y:227.61},{x:239.06,y:239.56},{x:255,y:251.51}],blue:[{x:0,y:17.57},{x:15.94,y:23.02},{x:31.88,y:29.33},{x:47.81,y:39},{x:63.75,y:51.4},{x:79.69,y:69.68},{x:95.63,y:90.92},{x:111.56,y:114.62},{x:127.5,y:136.61},{x:143.44,y:152.64},{x:159.38,y:169.32},{x:175.31,y:185.74},{x:191.25,y:201.42},{x:207.19,y:216.83},{x:223.13,y:232.19},{x:239.06,y:247.55},{x:255,y:255}]},satGain:.917},"builtin-street-neutral":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:14.53},{x:15.94,y:20.48},{x:31.88,y:30.04},{x:47.81,y:42.26},{x:63.75,y:53.74},{x:79.69,y:73.09},{x:95.63,y:95.27},{x:111.56,y:116.05},{x:127.5,y:133.36},{x:143.44,y:144.58},{x:159.38,y:153.56},{x:175.31,y:161.48},{x:191.25,y:165.98},{x:207.19,y:168.2},{x:223.13,y:170.28},{x:239.06,y:172.48},{x:255,y:174.71}],green:[{x:0,y:13.23},{x:15.94,y:21.44},{x:31.88,y:31.21},{x:47.81,y:42.53},{x:63.75,y:54.87},{x:79.69,y:74.58},{x:95.63,y:96.06},{x:111.56,y:116.53},{x:127.5,y:133.64},{x:143.44,y:146.55},{x:159.38,y:156.21},{x:175.31,y:163.31},{x:191.25,y:166.64},{x:207.19,y:167.93},{x:223.13,y:169.25},{x:239.06,y:170.69},{x:255,y:172.17}],blue:[{x:0,y:14.75},{x:15.94,y:21.35},{x:31.88,y:29.04},{x:47.81,y:39.47},{x:63.75,y:52.18},{x:79.69,y:71.97},{x:95.63,y:93.45},{x:111.56,y:115.16},{x:127.5,y:132.65},{x:143.44,y:146.44},{x:159.38,y:156.51},{x:175.31,y:162.5},{x:191.25,y:164.94},{x:207.19,y:165.73},{x:223.13,y:166.73},{x:239.06,y:167.84},{x:255,y:168.99}]},satGain:.979},"builtin-city-neutral":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:16.42},{x:15.94,y:23.82},{x:31.88,y:33.39},{x:47.81,y:45.8},{x:63.75,y:57.95},{x:79.69,y:75.24},{x:95.63,y:96.28},{x:111.56,y:114.17},{x:127.5,y:131.7},{x:143.44,y:146.37},{x:159.38,y:156.35},{x:175.31,y:162.26},{x:191.25,y:166.36},{x:207.19,y:170.61},{x:223.13,y:175.05},{x:239.06,y:179.59},{x:255,y:184.16}],green:[{x:0,y:14.56},{x:15.94,y:23.39},{x:31.88,y:32.3},{x:47.81,y:43.71},{x:63.75,y:58},{x:79.69,y:76.69},{x:95.63,y:96.35},{x:111.56,y:115.46},{x:127.5,y:134.11},{x:143.44,y:148.18},{x:159.38,y:157.02},{x:175.31,y:161.97},{x:191.25,y:165.73},{x:207.19,y:169.61},{x:223.13,y:173.68},{x:239.06,y:177.86},{x:255,y:182.07}],blue:[{x:0,y:13.5},{x:15.94,y:21.76},{x:31.88,y:30.24},{x:47.81,y:41.62},{x:63.75,y:56.46},{x:79.69,y:75.28},{x:95.63,y:94.81},{x:111.56,y:117.16},{x:127.5,y:135.55},{x:143.44,y:146.95},{x:159.38,y:154.01},{x:175.31,y:158.71},{x:191.25,y:162.95},{x:207.19,y:167.25},{x:223.13,y:171.74},{x:239.06,y:176.34},{x:255,y:180.97}]},satGain:.864},"builtin-editorial-neutral":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:21.06},{x:15.94,y:28.98},{x:31.88,y:37.77},{x:47.81,y:47.05},{x:63.75,y:58.39},{x:79.69,y:73.42},{x:95.63,y:92.74},{x:111.56,y:111.77},{x:127.5,y:128.03},{x:143.44,y:139.96},{x:159.38,y:146.43},{x:175.31,y:149.89},{x:191.25,y:153.02},{x:207.19,y:156.36},{x:223.13,y:159.93},{x:239.06,y:163.63},{x:255,y:167.37}],green:[{x:0,y:20.56},{x:15.94,y:29.39},{x:31.88,y:38.54},{x:47.81,y:48.38},{x:63.75,y:59.6},{x:79.69,y:74.31},{x:95.63,y:93.09},{x:111.56,y:111.99},{x:127.5,y:128.84},{x:143.44,y:141.04},{x:159.38,y:146.78},{x:175.31,y:149.76},{x:191.25,y:152.49},{x:207.19,y:155.45},{x:223.13,y:158.66},{x:239.06,y:162},{x:255,y:165.38}],blue:[{x:0,y:20.16},{x:15.94,y:29.08},{x:31.88,y:38.27},{x:47.81,y:47.89},{x:63.75,y:58.77},{x:79.69,y:73.05},{x:95.63,y:91.51},{x:111.56,y:110.56},{x:127.5,y:128.12},{x:143.44,y:140.41},{x:159.38,y:145.98},{x:175.31,y:149.27},{x:191.25,y:152.16},{x:207.19,y:155.26},{x:223.13,y:158.61},{x:239.06,y:162.09},{x:255,y:165.62}]},satGain:.893},"builtin-metro-neutral":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:16.38},{x:15.94,y:24.38},{x:31.88,y:35.05},{x:47.81,y:47.04},{x:63.75,y:59.25},{x:79.69,y:76.06},{x:95.63,y:95.45},{x:111.56,y:111.93},{x:127.5,y:128},{x:143.44,y:141.53},{x:159.38,y:151.33},{x:175.31,y:157.04},{x:191.25,y:160.13},{x:207.19,y:162.87},{x:223.13,y:165.83},{x:239.06,y:168.9},{x:255,y:172.02}],green:[{x:0,y:14.6},{x:15.94,y:24},{x:31.88,y:33.56},{x:47.81,y:45.14},{x:63.75,y:59.46},{x:79.69,y:77.39},{x:95.63,y:95.51},{x:111.56,y:113.01},{x:127.5,y:130.45},{x:143.44,y:144.12},{x:159.38,y:152.84},{x:175.31,y:157.36},{x:191.25,y:159.93},{x:207.19,y:162.55},{x:223.13,y:165.39},{x:239.06,y:168.35},{x:255,y:171.35}],blue:[{x:0,y:13.58},{x:15.94,y:22.45},{x:31.88,y:31.66},{x:47.81,y:43.25},{x:63.75,y:58.12},{x:79.69,y:76},{x:95.63,y:94.23},{x:111.56,y:114.33},{x:127.5,y:132.32},{x:143.44,y:143.58},{x:159.38,y:150.89},{x:175.31,y:155.14},{x:191.25,y:158.62},{x:207.19,y:162.17},{x:223.13,y:165.93},{x:239.06,y:169.81},{x:255,y:173.74}]},satGain:.902},"builtin-voyage-neutral":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:16.68},{x:15.94,y:27.67},{x:31.88,y:39.02},{x:47.81,y:51.41},{x:63.75,y:63.75},{x:79.69,y:80.41},{x:95.63,y:99.18},{x:111.56,y:117.12},{x:127.5,y:137.21},{x:143.44,y:156.09},{x:159.38,y:171.81},{x:175.31,y:184.55},{x:191.25,y:195.21},{x:207.19,y:205.08},{x:223.13,y:214.97},{x:239.06,y:224.9},{x:255,y:234.84}],green:[{x:0,y:7.21},{x:15.94,y:16.54},{x:31.88,y:29.82},{x:47.81,y:46.23},{x:63.75,y:60.75},{x:79.69,y:79.7},{x:95.63,y:99.22},{x:111.56,y:117.78},{x:127.5,y:137.75},{x:143.44,y:156.31},{x:159.38,y:171.78},{x:175.31,y:184.18},{x:191.25,y:194.76},{x:207.19,y:204.89},{x:223.13,y:215.05},{x:239.06,y:225.24},{x:255,y:235.44}],blue:[{x:0,y:0},{x:15.94,y:11.7},{x:31.88,y:28.66},{x:47.81,y:46.23},{x:63.75,y:60.85},{x:79.69,y:78.89},{x:95.63,y:97.8},{x:111.56,y:117.68},{x:127.5,y:137.16},{x:143.44,y:153.74},{x:159.38,y:165.66},{x:175.31,y:174.23},{x:191.25,y:182.68},{x:207.19,y:191.39},{x:223.13,y:200.2},{x:239.06,y:209.06},{x:255,y:217.94}]},satGain:.897},"builtin-escape-neutral":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:15.25},{x:15.94,y:22.8},{x:31.88,y:31.58},{x:47.81,y:43.98},{x:63.75,y:58.43},{x:79.69,y:74.39},{x:95.63,y:94.81},{x:111.56,y:118.73},{x:127.5,y:144.12},{x:143.44,y:164.05},{x:159.38,y:177.94},{x:175.31,y:187.64},{x:191.25,y:195.14},{x:207.19,y:202.33},{x:223.13,y:209.6},{x:239.06,y:216.9},{x:255,y:224.23}],green:[{x:0,y:12.11},{x:15.94,y:20.01},{x:31.88,y:28.61},{x:47.81,y:41.56},{x:63.75,y:59.18},{x:79.69,y:77.77},{x:95.63,y:96.88},{x:111.56,y:119.35},{x:127.5,y:143.96},{x:143.44,y:163.99},{x:159.38,y:178.3},{x:175.31,y:188.95},{x:191.25,y:198.07},{x:207.19,y:207.16},{x:223.13,y:216.29},{x:239.06,y:225.45},{x:255,y:234.62}],blue:[{x:0,y:5.92},{x:15.94,y:16.23},{x:31.88,y:27.65},{x:47.81,y:42.51},{x:63.75,y:60.14},{x:79.69,y:78.93},{x:95.63,y:96.54},{x:111.56,y:118.7},{x:127.5,y:142.25},{x:143.44,y:160.65},{x:159.38,y:175.84},{x:175.31,y:189.59},{x:191.25,y:203},{x:207.19,y:216.3},{x:223.13,y:229.59},{x:239.06,y:242.88},{x:255,y:255}]},satGain:.922},"builtin-coast-neutral":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:5.69},{x:15.94,y:14.03},{x:31.88,y:23.8},{x:47.81,y:38.22},{x:63.75,y:54.48},{x:79.69,y:74.54},{x:95.63,y:94.88},{x:111.56,y:113.95},{x:127.5,y:130.83},{x:143.44,y:147.36},{x:159.38,y:162.87},{x:175.31,y:177.63},{x:191.25,y:191.86},{x:207.19,y:205.9},{x:223.13,y:219.94},{x:239.06,y:233.99},{x:255,y:248.05}],green:[{x:0,y:7.34},{x:15.94,y:15.3},{x:31.88,y:24.17},{x:47.81,y:37.68},{x:63.75,y:53.48},{x:79.69,y:73.14},{x:95.63,y:93.06},{x:111.56,y:112.85},{x:127.5,y:130.16},{x:143.44,y:147.34},{x:159.38,y:164.22},{x:175.31,y:179.8},{x:191.25,y:194.76},{x:207.19,y:209.51},{x:223.13,y:224.27},{x:239.06,y:239.02},{x:255,y:253.78}],blue:[{x:0,y:15.21},{x:15.94,y:22.39},{x:31.88,y:30.78},{x:47.81,y:43.28},{x:63.75,y:57.8},{x:79.69,y:75.1},{x:95.63,y:92.62},{x:111.56,y:111.35},{x:127.5,y:127.56},{x:143.44,y:140.7},{x:159.38,y:151.07},{x:175.31,y:159.02},{x:191.25,y:166.87},{x:207.19,y:174.9},{x:223.13,y:183.08},{x:239.06,y:191.34},{x:255,y:199.63}]},satGain:.925},"builtin-wanderer-neutral":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:9.31},{x:15.94,y:20.31},{x:31.88,y:32.31},{x:47.81,y:49.83},{x:63.75,y:66.63},{x:79.69,y:85.24},{x:95.63,y:112.27},{x:111.56,y:136.12},{x:127.5,y:149.98},{x:143.44,y:156.29},{x:159.38,y:158.85},{x:175.31,y:159.84},{x:191.25,y:160.65},{x:207.19,y:161.83},{x:223.13,y:163.25},{x:239.06,y:164.79},{x:255,y:166.37}],green:[{x:0,y:10.05},{x:15.94,y:21.14},{x:31.88,y:33.56},{x:47.81,y:52.11},{x:63.75,y:69.75},{x:79.69,y:90.66},{x:95.63,y:117.25},{x:111.56,y:138.44},{x:127.5,y:150.49},{x:143.44,y:156.78},{x:159.38,y:159.38},{x:175.31,y:160.35},{x:191.25,y:161.34},{x:207.19,y:162.65},{x:223.13,y:164.2},{x:239.06,y:165.87},{x:255,y:167.59}],blue:[{x:0,y:15.2},{x:15.94,y:20.17},{x:31.88,y:31.22},{x:47.81,y:50.57},{x:63.75,y:68.04},{x:79.69,y:90.48},{x:95.63,y:117.59},{x:111.56,y:137.87},{x:127.5,y:149.92},{x:143.44,y:155.76},{x:159.38,y:158.46},{x:175.31,y:160.28},{x:191.25,y:162.08},{x:207.19,y:164.17},{x:223.13,y:166.47},{x:239.06,y:168.9},{x:255,y:171.36}]},satGain:.852},"builtin-journey-neutral":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:14.97},{x:15.94,y:21.93},{x:31.88,y:29.95},{x:47.81,y:42.42},{x:63.75,y:57.9},{x:79.69,y:74.96},{x:95.63,y:95.53},{x:111.56,y:118.12},{x:127.5,y:142.48},{x:143.44,y:161.85},{x:159.38,y:175.21},{x:175.31,y:184.3},{x:191.25,y:191.11},{x:207.19,y:197.6},{x:223.13,y:204.19},{x:239.06,y:210.82},{x:255,y:217.48}],green:[{x:0,y:11.45},{x:15.94,y:18.9},{x:31.88,y:26.99},{x:47.81,y:39.81},{x:63.75,y:58.6},{x:79.69,y:78.47},{x:95.63,y:97.46},{x:111.56,y:118.53},{x:127.5,y:142.08},{x:143.44,y:161.59},{x:159.38,y:175.23},{x:175.31,y:185.01},{x:191.25,y:193.15},{x:207.19,y:201.26},{x:223.13,y:209.44},{x:239.06,y:217.67},{x:255,y:225.91}],blue:[{x:0,y:4.26},{x:15.94,y:14.63},{x:31.88,y:25.83},{x:47.81,y:41.21},{x:63.75,y:60.04},{x:79.69,y:79.54},{x:95.63,y:96.93},{x:111.56,y:117.81},{x:127.5,y:140.24},{x:143.44,y:156.9},{x:159.38,y:169.25},{x:175.31,y:179.86},{x:191.25,y:190.26},{x:207.19,y:200.67},{x:223.13,y:211.13},{x:239.06,y:221.63},{x:255,y:232.14}]},satGain:.913},"builtin-cine-halation":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:1.27},{x:15.94,y:10.84},{x:31.88,y:20.5},{x:47.81,y:39.1},{x:63.75,y:59.02},{x:79.69,y:77.3},{x:95.63,y:95.07},{x:111.56,y:113.86},{x:127.5,y:128.96},{x:143.44,y:143.71},{x:159.38,y:149.98},{x:175.31,y:151.76},{x:191.25,y:151.84},{x:207.19,y:152.13},{x:223.13,y:152.69},{x:239.06,y:153.39},{x:255,y:154.15}],green:[{x:0,y:1.58},{x:15.94,y:15.56},{x:31.88,y:29.55},{x:47.81,y:44.04},{x:63.75,y:60.29},{x:79.69,y:77.72},{x:95.63,y:95.45},{x:111.56,y:113.23},{x:127.5,y:129.55},{x:143.44,y:141.78},{x:159.38,y:146.14},{x:175.31,y:146.99},{x:191.25,y:147.02},{x:207.19,y:147.36},{x:223.13,y:147.99},{x:239.06,y:148.76},{x:255,y:149.59}],blue:[{x:0,y:16.22},{x:15.94,y:24.99},{x:31.88,y:33.76},{x:47.81,y:44.75},{x:63.75,y:60.42},{x:79.69,y:77.69},{x:95.63,y:95.68},{x:111.56,y:114},{x:127.5,y:129.06},{x:143.44,y:138.37},{x:159.38,y:142.27},{x:175.31,y:144.02},{x:191.25,y:145.25},{x:207.19,y:146.73},{x:223.13,y:148.49},{x:239.06,y:150.39},{x:255,y:152.35}]},satGain:.921,glowAmount:8,halationAmount:25},"builtin-night-neon":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:11.79},{x:15.94,y:20.37},{x:31.88,y:31.18},{x:47.81,y:46.6},{x:63.75,y:62.76},{x:79.69,y:79.34},{x:95.63,y:96.39},{x:111.56,y:119.86},{x:127.5,y:145.32},{x:143.44,y:162.72},{x:159.38,y:179.15},{x:175.31,y:195.37},{x:191.25,y:211.45},{x:207.19,y:227.42},{x:223.13,y:243.33},{x:239.06,y:255},{x:255,y:255}],green:[{x:0,y:11.5},{x:15.94,y:20.37},{x:31.88,y:31.29},{x:47.81,y:46.58},{x:63.75,y:62.65},{x:79.69,y:79.04},{x:95.63,y:96.36},{x:111.56,y:118.57},{x:127.5,y:142.68},{x:143.44,y:160.76},{x:159.38,y:178.2},{x:175.31,y:195.4},{x:191.25,y:212.42},{x:207.19,y:229.32},{x:223.13,y:246.15},{x:239.06,y:255},{x:255,y:255}],blue:[{x:0,y:12.53},{x:15.94,y:19.76},{x:31.88,y:30.2},{x:47.81,y:45.72},{x:63.75,y:62.12},{x:79.69,y:78.96},{x:95.63,y:96.7},{x:111.56,y:118.01},{x:127.5,y:141.57},{x:143.44,y:160.09},{x:159.38,y:177.94},{x:175.31,y:195.53},{x:191.25,y:212.93},{x:207.19,y:230.2},{x:223.13,y:247.39},{x:239.06,y:255},{x:255,y:255}]},satGain:.867,glowAmount:8,halationAmount:8,glowThreshold:70,halationThreshold:75},"builtin-soft-glow":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:1.73},{x:15.94,y:17.72},{x:31.88,y:33.64},{x:47.81,y:49.25},{x:63.75,y:64.56},{x:79.69,y:80.01},{x:95.63,y:94.83},{x:111.56,y:111.01},{x:127.5,y:124.71},{x:143.44,y:138.33},{x:159.38,y:148.95},{x:175.31,y:158.11},{x:191.25,y:165.52},{x:207.19,y:173.18},{x:223.13,y:181.01},{x:239.06,y:188.92},{x:255,y:196.86}],green:[{x:0,y:1.76},{x:15.94,y:17.73},{x:31.88,y:33.63},{x:47.81,y:49.25},{x:63.75,y:64.56},{x:79.69,y:80.18},{x:95.63,y:94.89},{x:111.56,y:110.92},{x:127.5,y:125.16},{x:143.44,y:139.39},{x:159.38,y:151.15},{x:175.31,y:159.64},{x:191.25,y:165.58},{x:207.19,y:168.07},{x:223.13,y:170.78},{x:239.06,y:173.6},{x:255,y:176.45}],blue:[{x:0,y:1.55},{x:15.94,y:17.67},{x:31.88,y:33.65},{x:47.81,y:49.23},{x:63.75,y:64.55},{x:79.69,y:80.05},{x:95.63,y:94.99},{x:111.56,y:111.58},{x:127.5,y:126.56},{x:143.44,y:141.54},{x:159.38,y:154.38},{x:175.31,y:161.3},{x:191.25,y:162.41},{x:207.19,y:162.44},{x:223.13,y:162.47},{x:239.06,y:162.49},{x:255,y:162.52}]},satGain:1,glowAmount:10,glowThreshold:46},"builtin-dreamy-bloom":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:26.37},{x:15.94,y:34.01},{x:31.88,y:41.65},{x:47.81,y:52.76},{x:63.75,y:68},{x:79.69,y:84.51},{x:95.63,y:100.79},{x:111.56,y:117.33},{x:127.5,y:132.99},{x:143.44,y:148.45},{x:159.38,y:157.53},{x:175.31,y:160.38},{x:191.25,y:160.41},{x:207.19,y:160.43},{x:223.13,y:160.46},{x:239.06,y:160.49},{x:255,y:160.51}],green:[{x:0,y:26.62},{x:15.94,y:34.04},{x:31.88,y:41.45},{x:47.81,y:52.44},{x:63.75,y:67.81},{x:79.69,y:84.43},{x:95.63,y:100.82},{x:111.56,y:116.81},{x:127.5,y:133.97},{x:143.44,y:148.98},{x:159.38,y:156.56},{x:175.31,y:157.15},{x:191.25,y:157.18},{x:207.19,y:157.2},{x:223.13,y:157.23},{x:239.06,y:157.25},{x:255,y:157.28}],blue:[{x:0,y:26.92},{x:15.94,y:34.03},{x:31.88,y:41.12},{x:47.81,y:52.21},{x:63.75,y:67.61},{x:79.69,y:84.34},{x:95.63,y:100.47},{x:111.56,y:117.86},{x:127.5,y:134.89},{x:143.44,y:147.14},{x:159.38,y:151.03},{x:175.31,y:151.05},{x:191.25,y:151.08},{x:207.19,y:151.1},{x:223.13,y:151.13},{x:239.06,y:151.15},{x:255,y:151.18}]},satGain:.894,glowAmount:30,glowThreshold:50},"builtin-pastel-forest":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:11.23},{x:15.94,y:20.17},{x:31.88,y:30.1},{x:47.81,y:43.4},{x:63.75,y:57.92},{x:79.69,y:75.74},{x:95.63,y:95.61},{x:111.56,y:115.12},{x:127.5,y:133.7},{x:143.44,y:149.61},{x:159.38,y:165.04},{x:175.31,y:180.37},{x:191.25,y:195.66},{x:207.19,y:210.93},{x:223.13,y:226.2},{x:239.06,y:241.47},{x:255,y:255}],green:[{x:0,y:8.47},{x:15.94,y:18.36},{x:31.88,y:29.43},{x:47.81,y:43.46},{x:63.75,y:58.06},{x:79.69,y:75.75},{x:95.63,y:95.67},{x:111.56,y:115.26},{x:127.5,y:133.64},{x:143.44,y:149.87},{x:159.38,y:165.31},{x:175.31,y:180.56},{x:191.25,y:195.73},{x:207.19,y:210.87},{x:223.13,y:226},{x:239.06,y:241.13},{x:255,y:255}],blue:[{x:0,y:9.29},{x:15.94,y:17.44},{x:31.88,y:29.26},{x:47.81,y:44.53},{x:63.75,y:59.13},{x:79.69,y:76.39},{x:95.63,y:95.17},{x:111.56,y:114.67},{x:127.5,y:131.58},{x:143.44,y:143.89},{x:159.38,y:151.13},{x:175.31,y:156.7},{x:191.25,y:161.96},{x:207.19,y:167.5},{x:223.13,y:173.24},{x:239.06,y:179.07},{x:255,y:184.94}]},satGain:.956},"builtin-golden-trail":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:9.93},{x:15.94,y:16.14},{x:31.88,y:24.57},{x:47.81,y:37.82},{x:63.75,y:50.83},{x:79.69,y:71.19},{x:95.63,y:94.64},{x:111.56,y:117.23},{x:127.5,y:139},{x:143.44,y:156.12},{x:159.38,y:171.66},{x:175.31,y:186},{x:191.25,y:199.72},{x:207.19,y:213.15},{x:223.13,y:226.54},{x:239.06,y:239.93},{x:255,y:253.32}],green:[{x:0,y:12.65},{x:15.94,y:19.46},{x:31.88,y:26.86},{x:47.81,y:37.31},{x:63.75,y:50.1},{x:79.69,y:69.89},{x:95.63,y:93.34},{x:111.56,y:116.2},{x:127.5,y:137.69},{x:143.44,y:155.02},{x:159.38,y:169.53},{x:175.31,y:182.98},{x:191.25,y:195.88},{x:207.19,y:208.55},{x:223.13,y:221.2},{x:239.06,y:233.86},{x:255,y:246.53}],blue:[{x:0,y:17.63},{x:15.94,y:23.07},{x:31.88,y:29.51},{x:47.81,y:39.16},{x:63.75,y:51.63},{x:79.69,y:70.42},{x:95.63,y:91.55},{x:111.56,y:114.74},{x:127.5,y:135.2},{x:143.44,y:146.53},{x:159.38,y:146.56},{x:175.31,y:146.58},{x:191.25,y:146.61},{x:207.19,y:146.63},{x:223.13,y:146.66},{x:239.06,y:146.69},{x:255,y:146.71}]},satGain:.944},"builtin-blue-wild":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:21.62},{x:15.94,y:23.73},{x:31.88,y:25.95},{x:47.81,y:37.7},{x:63.75,y:50.17},{x:79.69,y:68.25},{x:95.63,y:91.53},{x:111.56,y:114.27},{x:127.5,y:132.97},{x:143.44,y:147.91},{x:159.38,y:161.6},{x:175.31,y:174.07},{x:191.25,y:185.83},{x:207.19,y:197.36},{x:223.13,y:208.92},{x:239.06,y:220.52},{x:255,y:232.12}],green:[{x:0,y:19.72},{x:15.94,y:24.89},{x:31.88,y:30.07},{x:47.81,y:37.45},{x:63.75,y:49.6},{x:79.69,y:68.44},{x:95.63,y:90.37},{x:111.56,y:114.13},{x:127.5,y:135.39},{x:143.44,y:152.36},{x:159.38,y:169.63},{x:175.31,y:186.61},{x:191.25,y:202.95},{x:207.19,y:219.02},{x:223.13,y:235.05},{x:239.06,y:251.05},{x:255,y:255}],blue:[{x:0,y:25.26},{x:15.94,y:29.26},{x:31.88,y:33.26},{x:47.81,y:39.71},{x:63.75,y:51.38},{x:79.69,y:69.58},{x:95.63,y:89.2},{x:111.56,y:112.21},{x:127.5,y:134.41},{x:143.44,y:153.34},{x:159.38,y:171.97},{x:175.31,y:190.21},{x:191.25,y:207.98},{x:207.19,y:225.54},{x:223.13,y:243.03},{x:239.06,y:255},{x:255,y:255}]},satGain:.933},"builtin-forest-neutral":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:11.36},{x:15.94,y:19.79},{x:31.88,y:29.08},{x:47.81,y:42.27},{x:63.75,y:56.87},{x:79.69,y:74.96},{x:95.63,y:95.66},{x:111.56,y:116.25},{x:127.5,y:135.46},{x:143.44,y:153.03},{x:159.38,y:169.16},{x:175.31,y:183.61},{x:191.25,y:196.97},{x:207.19,y:209.84},{x:223.13,y:222.68},{x:239.06,y:235.53},{x:255,y:248.39}],green:[{x:0,y:8.28},{x:15.94,y:17.86},{x:31.88,y:28.33},{x:47.81,y:42.29},{x:63.75,y:57.02},{x:79.69,y:75.08},{x:95.63,y:95.95},{x:111.56,y:116.38},{x:127.5,y:135.58},{x:143.44,y:153.67},{x:159.38,y:169.66},{x:175.31,y:183.92},{x:191.25,y:197.18},{x:207.19,y:210.02},{x:223.13,y:222.86},{x:239.06,y:235.7},{x:255,y:248.54}],blue:[{x:0,y:8.95},{x:15.94,y:16.97},{x:31.88,y:27.88},{x:47.81,y:43.2},{x:63.75,y:58.13},{x:79.69,y:75.78},{x:95.63,y:95.36},{x:111.56,y:115.66},{x:127.5,y:134},{x:143.44,y:150.37},{x:159.38,y:163.77},{x:175.31,y:175.51},{x:191.25,y:186.51},{x:207.19,y:197.32},{x:223.13,y:208.2},{x:239.06,y:219.1},{x:255,y:230.02}]},satGain:.96},"builtin-wild-neutral":{highlights:-20,curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:22.68},{x:15.94,y:24.23},{x:31.88,y:25.98},{x:47.81,y:37.94},{x:63.75,y:50.12},{x:79.69,y:68.71},{x:95.63,y:92.14},{x:111.56,y:114.29},{x:127.5,y:136.37},{x:143.44,y:158.5},{x:159.38,y:176.28},{x:175.31,y:188.55},{x:191.25,y:197.43},{x:207.19,y:205.83},{x:223.13,y:214.28},{x:239.06,y:222.75},{x:255,y:231.25}],green:[{x:0,y:20.74},{x:15.94,y:25.51},{x:31.88,y:30.32},{x:47.81,y:37.56},{x:63.75,y:49.41},{x:79.69,y:68.55},{x:95.63,y:91.49},{x:111.56,y:114.57},{x:127.5,y:136.35},{x:143.44,y:158.2},{x:159.38,y:178.86},{x:175.31,y:194.92},{x:191.25,y:209.2},{x:207.19,y:223.03},{x:223.13,y:236.81},{x:239.06,y:250.58},{x:255,y:255}],blue:[{x:0,y:27.45},{x:15.94,y:30.15},{x:31.88,y:32.85},{x:47.81,y:39.15},{x:63.75,y:50.89},{x:79.69,y:69.37},{x:95.63,y:89.72},{x:111.56,y:112.93},{x:127.5,y:134.58},{x:143.44,y:155.2},{x:159.38,y:175.07},{x:175.31,y:193.83},{x:191.25,y:211.83},{x:207.19,y:229.52},{x:223.13,y:247.12},{x:239.06,y:255},{x:255,y:255}]},satGain:.96},"builtin-metro-day":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:15.94},{x:15.94,y:24.3},{x:31.88,y:35.26},{x:47.81,y:47.08},{x:63.75,y:59.31},{x:79.69,y:76.2},{x:95.63,y:95.96},{x:111.56,y:112.35},{x:127.5,y:130.96},{x:143.44,y:150.09},{x:159.38,y:166.18},{x:175.31,y:180.51},{x:191.25,y:193.78},{x:207.19,y:206.62},{x:223.13,y:219.45},{x:239.06,y:232.3},{x:255,y:245.15}],green:[{x:0,y:14.61},{x:15.94,y:24.07},{x:31.88,y:33.67},{x:47.81,y:45.27},{x:63.75,y:59.63},{x:79.69,y:77.76},{x:95.63,y:96.01},{x:111.56,y:113.89},{x:127.5,y:133.33},{x:143.44,y:149.03},{x:159.38,y:162.05},{x:175.31,y:173.59},{x:191.25,y:184.27},{x:207.19,y:194.66},{x:223.13,y:205.12},{x:239.06,y:215.61},{x:255,y:226.12}],blue:[{x:0,y:13.71},{x:15.94,y:22.7},{x:31.88,y:32.03},{x:47.81,y:43.72},{x:63.75,y:58.6},{x:79.69,y:76.68},{x:95.63,y:94.59},{x:111.56,y:115.84},{x:127.5,y:133.86},{x:143.44,y:145.09},{x:159.38,y:152.25},{x:175.31,y:157.67},{x:191.25,y:162.46},{x:207.19,y:167.18},{x:223.13,y:172.09},{x:239.06,y:177.1},{x:255,y:182.14}]},satGain:.949},"builtin-golden-voyage":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:16.14},{x:15.94,y:28.15},{x:31.88,y:40.26},{x:47.81,y:52.24},{x:63.75,y:64.48},{x:79.69,y:80.92},{x:95.63,y:99.08},{x:111.56,y:116.41},{x:127.5,y:137.64},{x:143.44,y:160.38},{x:159.38,y:182.49},{x:175.31,y:204.12},{x:191.25,y:225.39},{x:207.19,y:246.42},{x:223.13,y:255},{x:239.06,y:255},{x:255,y:255}],green:[{x:0,y:2.19},{x:15.94,y:16.42},{x:31.88,y:32.16},{x:47.81,y:47.35},{x:63.75,y:61.75},{x:79.69,y:80.37},{x:95.63,y:99.33},{x:111.56,y:117.5},{x:127.5,y:138.14},{x:143.44,y:158.5},{x:159.38,y:178.2},{x:175.31,y:197.56},{x:191.25,y:216.67},{x:207.19,y:235.61},{x:223.13,y:254.45},{x:239.06,y:255},{x:255,y:255}],blue:[{x:0,y:0},{x:15.94,y:12.67},{x:31.88,y:31.28},{x:47.81,y:47.44},{x:63.75,y:61.86},{x:79.69,y:79.64},{x:95.63,y:98},{x:111.56,y:117.59},{x:127.5,y:137.45},{x:143.44,y:154.45},{x:159.38,y:170.98},{x:175.31,y:187.38},{x:191.25,y:203.67},{x:207.19,y:219.9},{x:223.13,y:236.09},{x:239.06,y:252.25},{x:255,y:255}]},satGain:.898},"builtin-blue-voyage":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:1.37},{x:15.94,y:16.86},{x:31.88,y:34.76},{x:47.81,y:52.6},{x:63.75,y:64.89},{x:79.69,y:81.1},{x:95.63,y:99.19},{x:111.56,y:117.79},{x:127.5,y:139.42},{x:143.44,y:154.83},{x:159.38,y:167.31},{x:175.31,y:181.14},{x:191.25,y:195.02},{x:207.19,y:208.91},{x:223.13,y:222.8},{x:239.06,y:236.71},{x:255,y:250.61}],green:[{x:0,y:12.58},{x:15.94,y:24.89},{x:31.88,y:37.43},{x:47.81,y:48.61},{x:63.75,y:62.23},{x:79.69,y:80.52},{x:95.63,y:98.94},{x:111.56,y:118.58},{x:127.5,y:140.04},{x:143.44,y:159.45},{x:159.38,y:176.98},{x:175.31,y:194.02},{x:191.25,y:210.87},{x:207.19,y:227.61},{x:223.13,y:244.29},{x:239.06,y:255},{x:255,y:255}],blue:[{x:0,y:16.75},{x:15.94,y:26.66},{x:31.88,y:36.83},{x:47.81,y:48.09},{x:63.75,y:62.03},{x:79.69,y:79.55},{x:95.63,y:97.59},{x:111.56,y:118.52},{x:127.5,y:139.73},{x:143.44,y:162.87},{x:159.38,y:186.07},{x:175.31,y:208.72},{x:191.25,y:230.95},{x:207.19,y:252.9},{x:223.13,y:255},{x:239.06,y:255},{x:255,y:255}]},satGain:.838},"builtin-sunlit-escape":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:14.2},{x:15.94,y:22.99},{x:31.88,y:33.36},{x:47.81,y:46.11},{x:63.75,y:60.11},{x:79.69,y:75.6},{x:95.63,y:94.72},{x:111.56,y:115.11},{x:127.5,y:138.86},{x:143.44,y:160.83},{x:159.38,y:181.56},{x:175.31,y:201.69},{x:191.25,y:221.45},{x:207.19,y:241.01},{x:223.13,y:255},{x:239.06,y:255},{x:255,y:255}],green:[{x:0,y:11.83},{x:15.94,y:20.61},{x:31.88,y:30.58},{x:47.81,y:44.51},{x:63.75,y:61.64},{x:79.69,y:79.09},{x:95.63,y:96.53},{x:111.56,y:115.95},{x:127.5,y:139.05},{x:143.44,y:159.01},{x:159.38,y:177.8},{x:175.31,y:196.04},{x:191.25,y:213.97},{x:207.19,y:231.75},{x:223.13,y:249.45},{x:239.06,y:255},{x:255,y:255}],blue:[{x:0,y:7.84},{x:15.94,y:18.34},{x:31.88,y:30.68},{x:47.81,y:45.86},{x:63.75,y:62.73},{x:79.69,y:80.23},{x:95.63,y:96.33},{x:111.56,y:115.5},{x:127.5,y:136.71},{x:143.44,y:145.75},{x:159.38,y:145.78},{x:175.31,y:145.8},{x:191.25,y:145.83},{x:207.19,y:145.86},{x:223.13,y:145.88},{x:239.06,y:145.91},{x:255,y:145.93}]},satGain:.992},"builtin-golden-coast":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:3.42},{x:15.94,y:13.92},{x:31.88,y:25.05},{x:47.81,y:38.74},{x:63.75,y:54.81},{x:79.69,y:74.76},{x:95.63,y:95.1},{x:111.56,y:114.25},{x:127.5,y:131.19},{x:143.44,y:144.23},{x:159.38,y:157.54},{x:175.31,y:170.99},{x:191.25,y:184.54},{x:207.19,y:198.15},{x:223.13,y:211.81},{x:239.06,y:225.49},{x:255,y:239.17}],green:[{x:0,y:5.84},{x:15.94,y:15.27},{x:31.88,y:25.18},{x:47.81,y:38.03},{x:63.75,y:53.69},{x:79.69,y:73.35},{x:95.63,y:93.3},{x:111.56,y:113.07},{x:127.5,y:130.24},{x:143.44,y:145.14},{x:159.38,y:160.41},{x:175.31,y:175.69},{x:191.25,y:190.99},{x:207.19,y:206.29},{x:223.13,y:221.61},{x:239.06,y:236.92},{x:255,y:252.24}],blue:[{x:0,y:15.88},{x:15.94,y:22.65},{x:31.88,y:30.45},{x:47.81,y:42.69},{x:63.75,y:57.72},{x:79.69,y:75.17},{x:95.63,y:92.74},{x:111.56,y:111.31},{x:127.5,y:126.71},{x:143.44,y:136.19},{x:159.38,y:145.69},{x:175.31,y:155.57},{x:191.25,y:165.74},{x:207.19,y:176.13},{x:223.13,y:186.64},{x:239.06,y:197.22},{x:255,y:207.83}]},satGain:.936},"builtin-bright-journey":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:14.79},{x:15.94,y:22.95},{x:31.88,y:32.14},{x:47.81,y:44.82},{x:63.75,y:59.53},{x:79.69,y:75.71},{x:95.63,y:95.33},{x:111.56,y:116.32},{x:127.5,y:140.33},{x:143.44,y:163.53},{x:159.38,y:186},{x:175.31,y:207.92},{x:191.25,y:229.44},{x:207.19,y:250.7},{x:223.13,y:255},{x:239.06,y:255},{x:255,y:255}],green:[{x:0,y:10.92},{x:15.94,y:19.71},{x:31.88,y:29.1},{x:47.81,y:42.81},{x:63.75,y:60.93},{x:79.69,y:79.37},{x:95.63,y:97.09},{x:111.56,y:116.77},{x:127.5,y:139.76},{x:143.44,y:161.07},{x:159.38,y:181.67},{x:175.31,y:201.81},{x:191.25,y:221.62},{x:207.19,y:241.23},{x:223.13,y:255},{x:239.06,y:255},{x:255,y:255}],blue:[{x:0,y:4.81},{x:15.94,y:16.34},{x:31.88,y:28.75},{x:47.81,y:44.28},{x:63.75,y:62.21},{x:79.69,y:80.43},{x:95.63,y:96.66},{x:111.56,y:116},{x:127.5,y:137.64},{x:143.44,y:156.04},{x:159.38,y:173.97},{x:175.31,y:191.65},{x:191.25,y:209.15},{x:207.19,y:226.54},{x:223.13,y:243.86},{x:239.06,y:255},{x:255,y:255}]},satGain:.932}},ha={"builtin-portrait-film":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:19.43},{x:15.94,y:32.55},{x:31.88,y:45.89},{x:47.81,y:61.57},{x:63.75,y:82.04},{x:79.69,y:102.95},{x:95.63,y:118.99},{x:111.56,y:130.47},{x:127.5,y:140.28},{x:143.44,y:149.18},{x:159.38,y:157.31},{x:175.31,y:165.22},{x:191.25,y:173.35},{x:207.19,y:181.68},{x:223.13,y:190.14},{x:239.06,y:198.66},{x:255,y:207.22}],green:[{x:0,y:19.44},{x:15.94,y:32.4},{x:31.88,y:45.74},{x:47.81,y:60.98},{x:63.75,y:81.27},{x:79.69,y:102.76},{x:95.63,y:119.07},{x:111.56,y:130.68},{x:127.5,y:140.36},{x:143.44,y:148.62},{x:159.38,y:156.57},{x:175.31,y:164.64},{x:191.25,y:172.97},{x:207.19,y:181.5},{x:223.13,y:190.16},{x:239.06,y:198.89},{x:255,y:207.64}],blue:[{x:0,y:19.19},{x:15.94,y:32.26},{x:31.88,y:45.37},{x:47.81,y:61.01},{x:63.75,y:81.29},{x:79.69,y:102.64},{x:95.63,y:118.58},{x:111.56,y:130.04},{x:127.5,y:139.76},{x:143.44,y:148.73},{x:159.38,y:157.45},{x:175.31,y:166.32},{x:191.25,y:175.44},{x:207.19,y:184.73},{x:223.13,y:194.13},{x:239.06,y:203.6},{x:255,y:213.08}]},satGain:.91},"builtin-print-film":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:28.73},{x:15.94,y:30.46},{x:31.88,y:34.83},{x:47.81,y:47.85},{x:63.75,y:69.41},{x:79.69,y:99.44},{x:95.63,y:124.49},{x:111.56,y:139.67},{x:127.5,y:148.99},{x:143.44,y:157.75},{x:159.38,y:165.91},{x:175.31,y:172.22},{x:191.25,y:177.35},{x:207.19,y:182.4},{x:223.13,y:187.61},{x:239.06,y:192.89},{x:255,y:198.2}],green:[{x:0,y:24.91},{x:15.94,y:30.16},{x:31.88,y:36.41},{x:47.81,y:48.17},{x:63.75,y:69.11},{x:79.69,y:99.35},{x:95.63,y:124.91},{x:111.56,y:140.17},{x:127.5,y:149.31},{x:143.44,y:157.72},{x:159.38,y:166.05},{x:175.31,y:173.15},{x:191.25,y:179.61},{x:207.19,y:186.25},{x:223.13,y:193.01},{x:239.06,y:199.85},{x:255,y:206.71}],blue:[{x:0,y:23.16},{x:15.94,y:29.4},{x:31.88,y:36.38},{x:47.81,y:48.12},{x:63.75,y:69},{x:79.69,y:98.87},{x:95.63,y:124.05},{x:111.56,y:139.46},{x:127.5,y:149.04},{x:143.44,y:158.03},{x:159.38,y:167.08},{x:175.31,y:175.14},{x:191.25,y:182.96},{x:207.19,y:190.93},{x:223.13,y:199.01},{x:239.06,y:207.15},{x:255,y:215.3}]},satGain:.85},"builtin-teal-orange":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:13.91},{x:15.94,y:21.71},{x:31.88,y:31.46},{x:47.81,y:51.24},{x:63.75,y:74.71},{x:79.69,y:98.69},{x:95.63,y:118.74},{x:111.56,y:133.98},{x:127.5,y:144.03},{x:143.44,y:156.28},{x:159.38,y:171.09},{x:175.31,y:186.27},{x:191.25,y:201.33},{x:207.19,y:216.33},{x:223.13,y:231.31},{x:239.06,y:246.28},{x:255,y:255}],green:[{x:0,y:11.82},{x:15.94,y:22.51},{x:31.88,y:34.74},{x:47.81,y:52.51},{x:63.75,y:74.34},{x:79.69,y:98.48},{x:95.63,y:118.96},{x:111.56,y:134.35},{x:127.5,y:145.73},{x:143.44,y:156.79},{x:159.38,y:170.39},{x:175.31,y:185.13},{x:191.25,y:199.98},{x:207.19,y:214.79},{x:223.13,y:229.59},{x:239.06,y:244.39},{x:255,y:255}],blue:[{x:0,y:15.24},{x:15.94,y:23.31},{x:31.88,y:34.81},{x:47.81,y:52.59},{x:63.75,y:73.84},{x:79.69,y:98.02},{x:95.63,y:118.07},{x:111.56,y:133.53},{x:127.5,y:145.15},{x:143.44,y:156.97},{x:159.38,y:170.92},{x:175.31,y:185.72},{x:191.25,y:200.49},{x:207.19,y:215.24},{x:223.13,y:229.96},{x:239.06,y:244.68},{x:255,y:255}]},satGain:.857},"builtin-faded-matte":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:40.48},{x:15.94,y:51.22},{x:31.88,y:62.01},{x:47.81,y:73.74},{x:63.75,y:87.96},{x:79.69,y:102.11},{x:95.63,y:114.9},{x:111.56,y:125.78},{x:127.5,y:135.57},{x:143.44,y:144.67},{x:159.38,y:152.12},{x:175.31,y:158.12},{x:191.25,y:163.63},{x:207.19,y:169.4},{x:223.13,y:175.35},{x:239.06,y:181.4},{x:255,y:187.49}],green:[{x:0,y:41.07},{x:15.94,y:51.41},{x:31.88,y:62.14},{x:47.81,y:73.71},{x:63.75,y:87.77},{x:79.69,y:101.98},{x:95.63,y:115.03},{x:111.56,y:125.93},{x:127.5,y:135.92},{x:143.44,y:144.93},{x:159.38,y:152.39},{x:175.31,y:158.57},{x:191.25,y:164.38},{x:207.19,y:170.45},{x:223.13,y:176.69},{x:239.06,y:183.03},{x:255,y:189.4}],blue:[{x:0,y:41.56},{x:15.94,y:51.54},{x:31.88,y:61.9},{x:47.81,y:73.47},{x:63.75,y:87.58},{x:79.69,y:101.91},{x:95.63,y:114.9},{x:111.56,y:125.77},{x:127.5,y:135.62},{x:143.44,y:144.46},{x:159.38,y:152.65},{x:175.31,y:159.99},{x:191.25,y:167.22},{x:207.19,y:174.67},{x:223.13,y:182.29},{x:239.06,y:189.98},{x:255,y:197.7}]},satGain:.863},"builtin-mono-contrast":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:18.8},{x:15.94,y:22.73},{x:31.88,y:28.23},{x:47.81,y:45.26},{x:63.75,y:68.56},{x:79.69,y:96.04},{x:95.63,y:119.27},{x:111.56,y:134.98},{x:127.5,y:146.43},{x:143.44,y:158.34},{x:159.38,y:171.22},{x:175.31,y:184.36},{x:191.25,y:197.56},{x:207.19,y:210.77},{x:223.13,y:223.99},{x:239.06,y:237.21},{x:255,y:250.43}],green:[{x:0,y:18.8},{x:15.94,y:22.73},{x:31.88,y:28.23},{x:47.81,y:45.26},{x:63.75,y:68.56},{x:79.69,y:96.04},{x:95.63,y:119.27},{x:111.56,y:134.98},{x:127.5,y:146.43},{x:143.44,y:158.34},{x:159.38,y:171.22},{x:175.31,y:184.36},{x:191.25,y:197.56},{x:207.19,y:210.77},{x:223.13,y:223.99},{x:239.06,y:237.21},{x:255,y:250.43}],blue:[{x:0,y:18.8},{x:15.94,y:22.73},{x:31.88,y:28.23},{x:47.81,y:45.26},{x:63.75,y:68.56},{x:79.69,y:96.04},{x:95.63,y:119.27},{x:111.56,y:134.98},{x:127.5,y:146.43},{x:143.44,y:158.34},{x:159.38,y:171.22},{x:175.31,y:184.36},{x:191.25,y:197.56},{x:207.19,y:210.77},{x:223.13,y:223.99},{x:239.06,y:237.21},{x:255,y:250.43}]},satGain:1},"builtin-mist-forest":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:12.82},{x:15.94,y:22.59},{x:31.88,y:34.87},{x:47.81,y:51.5},{x:63.75,y:72.82},{x:79.69,y:97.79},{x:95.63,y:118.43},{x:111.56,y:132.69},{x:127.5,y:142.27},{x:143.44,y:153.11},{x:159.38,y:163.98},{x:175.31,y:173.79},{x:191.25,y:183.14},{x:207.19,y:192.62},{x:223.13,y:202.19},{x:239.06,y:211.81},{x:255,y:221.44}],green:[{x:0,y:15.6},{x:15.94,y:24.09},{x:31.88,y:36.27},{x:47.81,y:51.86},{x:63.75,y:72.68},{x:79.69,y:98},{x:95.63,y:118.84},{x:111.56,y:133.04},{x:127.5,y:142.94},{x:143.44,y:152.49},{x:159.38,y:162.66},{x:175.31,y:172.74},{x:191.25,y:182.73},{x:207.19,y:192.86},{x:223.13,y:203.06},{x:239.06,y:213.31},{x:255,y:223.58}],blue:[{x:0,y:16.67},{x:15.94,y:25.21},{x:31.88,y:37.61},{x:47.81,y:53.59},{x:63.75,y:72.97},{x:79.69,y:96.69},{x:95.63,y:116.7},{x:111.56,y:130.79},{x:127.5,y:141.34},{x:143.44,y:151.92},{x:159.38,y:162.33},{x:175.31,y:172.61},{x:191.25,y:182.91},{x:207.19,y:193.34},{x:223.13,y:203.84},{x:239.06,y:214.38},{x:255,y:224.94}]},satGain:.89},"builtin-slate-trail":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:12.87},{x:15.94,y:20.15},{x:31.88,y:29.81},{x:47.81,y:44.32},{x:63.75,y:67.37},{x:79.69,y:96.38},{x:95.63,y:119.89},{x:111.56,y:134.63},{x:127.5,y:144.02},{x:143.44,y:154.4},{x:159.38,y:164.67},{x:175.31,y:174.38},{x:191.25,y:183.89},{x:207.19,y:193.53},{x:223.13,y:203.26},{x:239.06,y:213.03},{x:255,y:222.82}],green:[{x:0,y:14.53},{x:15.94,y:20.5},{x:31.88,y:29.84},{x:47.81,y:43.5},{x:63.75,y:66.03},{x:79.69,y:95.19},{x:95.63,y:118.98},{x:111.56,y:133.73},{x:127.5,y:143.36},{x:143.44,y:152.35},{x:159.38,y:161.74},{x:175.31,y:171.33},{x:191.25,y:181.01},{x:207.19,y:190.83},{x:223.13,y:200.75},{x:239.06,y:210.71},{x:255,y:220.68}],blue:[{x:0,y:17.91},{x:15.94,y:23.76},{x:31.88,y:32.86},{x:47.81,y:45.68},{x:63.75,y:66.48},{x:79.69,y:92.63},{x:95.63,y:115.78},{x:111.56,y:131.56},{x:127.5,y:141.46},{x:143.44,y:150.41},{x:159.38,y:159.31},{x:175.31,y:168.65},{x:191.25,y:178.23},{x:207.19,y:187.97},{x:223.13,y:197.81},{x:239.06,y:207.7},{x:255,y:217.61}]},satGain:.858},"builtin-amber-wild":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:21.24},{x:15.94,y:26.4},{x:31.88,y:32.74},{x:47.81,y:44.23},{x:63.75,y:66.2},{x:79.69,y:94.94},{x:95.63,y:117.31},{x:111.56,y:133.17},{x:127.5,y:143.59},{x:143.44,y:155.43},{x:159.38,y:167.31},{x:175.31,y:178.34},{x:191.25,y:188.78},{x:207.19,y:199.16},{x:223.13,y:209.6},{x:239.06,y:220.07},{x:255,y:230.56}],green:[{x:0,y:11.98},{x:15.94,y:21.44},{x:31.88,y:31.16},{x:47.81,y:42.63},{x:63.75,y:64.93},{x:79.69,y:94.37},{x:95.63,y:118.5},{x:111.56,y:135.22},{x:127.5,y:146.13},{x:143.44,y:156.45},{x:159.38,y:167.63},{x:175.31,y:178.71},{x:191.25,y:189.61},{x:207.19,y:200.53},{x:223.13,y:211.5},{x:239.06,y:222.51},{x:255,y:233.52}],blue:[{x:0,y:12.59},{x:15.94,y:22.77},{x:31.88,y:33.24},{x:47.81,y:45.68},{x:63.75,y:65.42},{x:79.69,y:91.06},{x:95.63,y:115.36},{x:111.56,y:132.89},{x:127.5,y:145.01},{x:143.44,y:155.83},{x:159.38,y:166.92},{x:175.31,y:178.03},{x:191.25,y:189.09},{x:207.19,y:200.21},{x:223.13,y:211.38},{x:239.06,y:222.58},{x:255,y:233.79}]},satGain:.864},"builtin-amber-street":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:16.1},{x:15.94,y:25.3},{x:31.88,y:36.92},{x:47.81,y:49.14},{x:63.75,y:71.8},{x:79.69,y:103.51},{x:95.63,y:128.8},{x:111.56,y:144.64},{x:127.5,y:155.8},{x:143.44,y:165.12},{x:159.38,y:173.3},{x:175.31,y:180.94},{x:191.25,y:188.65},{x:207.19,y:196.5},{x:223.13,y:204.43},{x:239.06,y:212.42},{x:255,y:220.42}],green:[{x:0,y:17.28},{x:15.94,y:24.77},{x:31.88,y:35.93},{x:47.81,y:48.75},{x:63.75,y:72.53},{x:79.69,y:104.85},{x:95.63,y:129.11},{x:111.56,y:144.25},{x:127.5,y:154.73},{x:143.44,y:163.59},{x:159.38,y:172.12},{x:175.31,y:180.55},{x:191.25,y:189.11},{x:207.19,y:197.79},{x:223.13,y:206.55},{x:239.06,y:215.36},{x:255,y:224.17}],blue:[{x:0,y:13.34},{x:15.94,y:20.75},{x:31.88,y:31.64},{x:47.81,y:45.14},{x:63.75,y:70.27},{x:79.69,y:103.44},{x:95.63,y:127.63},{x:111.56,y:141.85},{x:127.5,y:152.39},{x:143.44,y:161.24},{x:159.38,y:169.96},{x:175.31,y:178.75},{x:191.25,y:187.7},{x:207.19,y:196.78},{x:223.13,y:205.93},{x:239.06,y:215.12},{x:255,y:224.33}]},satGain:.777},"builtin-concrete-street":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:16.79},{x:15.94,y:25.38},{x:31.88,y:36.02},{x:47.81,y:47.14},{x:63.75,y:68.8},{x:79.69,y:101.54},{x:95.63,y:127.11},{x:111.56,y:144.36},{x:127.5,y:156.49},{x:143.44,y:166.45},{x:159.38,y:175.05},{x:175.31,y:183.11},{x:191.25,y:191.18},{x:207.19,y:199.37},{x:223.13,y:207.64},{x:239.06,y:215.95},{x:255,y:224.27}],green:[{x:0,y:15.4},{x:15.94,y:25},{x:31.88,y:36.68},{x:47.81,y:49.12},{x:63.75,y:72.33},{x:79.69,y:103.61},{x:95.63,y:128.16},{x:111.56,y:144.34},{x:127.5,y:155.99},{x:143.44,y:165.75},{x:159.38,y:174.58},{x:175.31,y:183.1},{x:191.25,y:191.66},{x:207.19,y:200.33},{x:223.13,y:209.08},{x:239.06,y:217.86},{x:255,y:226.65}],blue:[{x:0,y:9.28},{x:15.94,y:19.14},{x:31.88,y:30.33},{x:47.81,y:42.71},{x:63.75,y:65.43},{x:79.69,y:98.95},{x:95.63,y:126.17},{x:111.56,y:141.96},{x:127.5,y:153.68},{x:143.44,y:163.15},{x:159.38,y:171.72},{x:175.31,y:180.08},{x:191.25,y:188.54},{x:207.19,y:197.12},{x:223.13,y:205.79},{x:239.06,y:214.5},{x:255,y:223.23}]},satGain:.448},"builtin-sodium-street":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:20.82},{x:15.94,y:32.36},{x:31.88,y:44},{x:47.81,y:57.51},{x:63.75,y:79.6},{x:79.69,y:102.23},{x:95.63,y:117.11},{x:111.56,y:129.43},{x:127.5,y:140.44},{x:143.44,y:150.43},{x:159.38,y:159.3},{x:175.31,y:168.11},{x:191.25,y:177.15},{x:207.19,y:186.36},{x:223.13,y:195.68},{x:239.06,y:205.05},{x:255,y:214.45}],green:[{x:0,y:12},{x:15.94,y:26.38},{x:31.88,y:40.76},{x:47.81,y:56.63},{x:63.75,y:80.12},{x:79.69,y:102.06},{x:95.63,y:118.79},{x:111.56,y:131.59},{x:127.5,y:141.74},{x:143.44,y:149.88},{x:159.38,y:157.98},{x:175.31,y:166.43},{x:191.25,y:175.15},{x:207.19,y:184.06},{x:223.13,y:193.08},{x:239.06,y:202.16},{x:255,y:211.26}],blue:[{x:0,y:11.59},{x:15.94,y:25.25},{x:31.88,y:39.1},{x:47.81,y:55.62},{x:63.75,y:79.37},{x:79.69,y:101.06},{x:95.63,y:119.5},{x:111.56,y:132.57},{x:127.5,y:141.58},{x:143.44,y:149.28},{x:159.38,y:157.36},{x:175.31,y:165.82},{x:191.25,y:174.55},{x:207.19,y:183.47},{x:223.13,y:192.5},{x:239.06,y:201.6},{x:255,y:210.72}]},satGain:.905},"builtin-steel-street":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:21.91},{x:15.94,y:33.31},{x:31.88,y:44.64},{x:47.81,y:58.02},{x:63.75,y:79.7},{x:79.69,y:102.18},{x:95.63,y:117.56},{x:111.56,y:130.45},{x:127.5,y:141.68},{x:143.44,y:152.27},{x:159.38,y:161.65},{x:175.31,y:170.7},{x:191.25,y:179.9},{x:207.19,y:189.25},{x:223.13,y:198.7},{x:239.06,y:208.2},{x:255,y:217.72}],green:[{x:0,y:12.89},{x:15.94,y:27.49},{x:31.88,y:41.77},{x:47.81,y:57.76},{x:63.75,y:80.76},{x:79.69,y:101.99},{x:95.63,y:119.31},{x:111.56,y:132.71},{x:127.5,y:143.3},{x:143.44,y:152.23},{x:159.38,y:160.7},{x:175.31,y:169.35},{x:191.25,y:178.23},{x:207.19,y:187.28},{x:223.13,y:196.43},{x:239.06,y:205.65},{x:255,y:214.88}],blue:[{x:0,y:12.13},{x:15.94,y:26.28},{x:31.88,y:40.03},{x:47.81,y:56.45},{x:63.75,y:79.54},{x:79.69,y:100.82},{x:95.63,y:120.26},{x:111.56,y:133.77},{x:127.5,y:143.02},{x:143.44,y:151.47},{x:159.38,y:160.02},{x:175.31,y:168.91},{x:191.25,y:178.02},{x:207.19,y:187.3},{x:223.13,y:196.68},{x:239.06,y:206.12},{x:255,y:215.58}]},satGain:.883},"builtin-soft-editorial":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:24.78},{x:15.94,y:34.06},{x:31.88,y:43.56},{x:47.81,y:56.26},{x:63.75,y:77.33},{x:79.69,y:103.44},{x:95.63,y:123.3},{x:111.56,y:136.07},{x:127.5,y:147.4},{x:143.44,y:157.5},{x:159.38,y:167.3},{x:175.31,y:177.26},{x:191.25,y:187.36},{x:207.19,y:197.56},{x:223.13,y:207.83},{x:239.06,y:218.14},{x:255,y:228.46}],green:[{x:0,y:22.25},{x:15.94,y:33.39},{x:31.88,y:44.26},{x:47.81,y:56.91},{x:63.75,y:77.87},{x:79.69,y:103.98},{x:95.63,y:123.56},{x:111.56,y:136.38},{x:127.5,y:146.57},{x:143.44,y:155.86},{x:159.38,y:165.19},{x:175.31,y:174.76},{x:191.25,y:184.49},{x:207.19,y:194.34},{x:223.13,y:204.28},{x:239.06,y:214.26},{x:255,y:224.26}],blue:[{x:0,y:19.96},{x:15.94,y:32.38},{x:31.88,y:43.85},{x:47.81,y:56.34},{x:63.75,y:77.09},{x:79.69,y:102.58},{x:95.63,y:121.99},{x:111.56,y:134.68},{x:127.5,y:143.97},{x:143.44,y:152.03},{x:159.38,y:160.4},{x:175.31,y:169.09},{x:191.25,y:178.01},{x:207.19,y:187.1},{x:223.13,y:196.3},{x:239.06,y:205.56},{x:255,y:214.83}]},satGain:.972},"builtin-cool-editorial":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:27.47},{x:15.94,y:37.13},{x:31.88,y:46.87},{x:47.81,y:60.32},{x:63.75,y:80.92},{x:79.69,y:104.38},{x:95.63,y:121.51},{x:111.56,y:133.34},{x:127.5,y:145.3},{x:143.44,y:156.23},{x:159.38,y:166.6},{x:175.31,y:177.07},{x:191.25,y:187.67},{x:207.19,y:198.36},{x:223.13,y:209.12},{x:239.06,y:219.91},{x:255,y:230.72}],green:[{x:0,y:25.36},{x:15.94,y:36.84},{x:31.88,y:47.95},{x:47.81,y:61.48},{x:63.75,y:82.1},{x:79.69,y:104.93},{x:95.63,y:121.78},{x:111.56,y:133.8},{x:127.5,y:144.9},{x:143.44,y:155.11},{x:159.38,y:165.15},{x:175.31,y:175.37},{x:191.25,y:185.74},{x:207.19,y:196.22},{x:223.13,y:206.77},{x:239.06,y:217.36},{x:255,y:227.96}],blue:[{x:0,y:23.47},{x:15.94,y:36.06},{x:31.88,y:47.54},{x:47.81,y:60.76},{x:63.75,y:80.74},{x:79.69,y:103.17},{x:95.63,y:120.15},{x:111.56,y:132.45},{x:127.5,y:142.86},{x:143.44,y:152.49},{x:159.38,y:162.25},{x:175.31,y:172.25},{x:191.25,y:182.43},{x:207.19,y:192.74},{x:223.13,y:203.13},{x:239.06,y:213.56},{x:255,y:224.01}]},satGain:.949},"builtin-metro-night":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:17.95},{x:15.94,y:27.74},{x:31.88,y:38.7},{x:47.81,y:51.61},{x:63.75,y:73.55},{x:79.69,y:100},{x:95.63,y:118.93},{x:111.56,y:133.48},{x:127.5,y:144.9},{x:143.44,y:155.44},{x:159.38,y:165.26},{x:175.31,y:174.65},{x:191.25,y:184.07},{x:207.19,y:193.63},{x:223.13,y:203.27},{x:239.06,y:212.96},{x:255,y:222.67}],green:[{x:0,y:8.91},{x:15.94,y:21.45},{x:31.88,y:35.15},{x:47.81,y:49.83},{x:63.75,y:73.78},{x:79.69,y:99.81},{x:95.63,y:120.82},{x:111.56,y:135.81},{x:127.5,y:146.34},{x:143.44,y:155.25},{x:159.38,y:164.08},{x:175.31,y:173.06},{x:191.25,y:182.23},{x:207.19,y:191.54},{x:223.13,y:200.94},{x:239.06,y:210.39},{x:255,y:219.86}],blue:[{x:0,y:10.08},{x:15.94,y:20.69},{x:31.88,y:33.28},{x:47.81,y:48.58},{x:63.75,y:72.74},{x:79.69,y:98.42},{x:95.63,y:121.31},{x:111.56,y:136.34},{x:127.5,y:145.81},{x:143.44,y:154.81},{x:159.38,y:163.96},{x:175.31,y:173.34},{x:191.25,y:182.9},{x:207.19,y:192.59},{x:223.13,y:202.37},{x:239.06,y:212.19},{x:255,y:222.04}]},satGain:.887},"builtin-azure-escape":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:17.61},{x:15.94,y:29.95},{x:31.88,y:42.5},{x:47.81,y:57.1},{x:63.75,y:76.78},{x:79.69,y:100.58},{x:95.63,y:121.1},{x:111.56,y:135.74},{x:127.5,y:149.57},{x:143.44,y:164.99},{x:159.38,y:180.44},{x:175.31,y:195.76},{x:191.25,y:210.96},{x:207.19,y:226.06},{x:223.13,y:241.12},{x:239.06,y:255},{x:255,y:255}],green:[{x:0,y:14.19},{x:15.94,y:27.01},{x:31.88,y:40.58},{x:47.81,y:57.8},{x:63.75,y:79.52},{x:79.69,y:102.01},{x:95.63,y:122.34},{x:111.56,y:138.67},{x:127.5,y:152.99},{x:143.44,y:167.07},{x:159.38,y:181.09},{x:175.31,y:195.02},{x:191.25,y:208.86},{x:207.19,y:222.64},{x:223.13,y:236.4},{x:239.06,y:250.14},{x:255,y:255}],blue:[{x:0,y:11.85},{x:15.94,y:26.71},{x:31.88,y:41.79},{x:47.81,y:59.17},{x:63.75,y:80.6},{x:79.69,y:100.81},{x:95.63,y:121.09},{x:111.56,y:137.34},{x:127.5,y:151.42},{x:143.44,y:165.42},{x:159.38,y:179.16},{x:175.31,y:192.81},{x:191.25,y:206.39},{x:207.19,y:219.94},{x:223.13,y:233.46},{x:239.06,y:246.98},{x:255,y:255}]},satGain:.869},"builtin-teal-coast":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:10.64},{x:15.94,y:19.65},{x:31.88,y:30.61},{x:47.81,y:46.81},{x:63.75,y:70.2},{x:79.69,y:96.81},{x:95.63,y:119.79},{x:111.56,y:135.01},{x:127.5,y:145.08},{x:143.44,y:156.01},{x:159.38,y:167.54},{x:175.31,y:178.26},{x:191.25,y:188.46},{x:207.19,y:198.75},{x:223.13,y:209.1},{x:239.06,y:219.48},{x:255,y:229.88}],green:[{x:0,y:12.41},{x:15.94,y:19.62},{x:31.88,y:30.14},{x:47.81,y:45.63},{x:63.75,y:68.58},{x:79.69,y:95.29},{x:95.63,y:118.91},{x:111.56,y:133.87},{x:127.5,y:143.68},{x:143.44,y:153.76},{x:159.38,y:164.64},{x:175.31,y:175.62},{x:191.25,y:186.53},{x:207.19,y:197.53},{x:223.13,y:208.6},{x:239.06,y:219.69},{x:255,y:230.81}],blue:[{x:0,y:17.85},{x:15.94,y:25.12},{x:31.88,y:35.76},{x:47.81,y:50.7},{x:63.75,y:70.56},{x:79.69,y:94.16},{x:95.63,y:115.26},{x:111.56,y:130.32},{x:127.5,y:140.24},{x:143.44,y:150.24},{x:159.38,y:160.88},{x:175.31,y:172.18},{x:191.25,y:183.58},{x:207.19,y:195.08},{x:223.13,y:206.66},{x:239.06,y:218.26},{x:255,y:229.88}]},satGain:.888},"builtin-warm-wanderer":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:5.13},{x:15.94,y:20.79},{x:31.88,y:38.01},{x:47.81,y:59.5},{x:63.75,y:82.15},{x:79.69,y:115.81},{x:95.63,y:142.14},{x:111.56,y:149.94},{x:127.5,y:154.91},{x:143.44,y:160.1},{x:159.38,y:164.4},{x:175.31,y:168.58},{x:191.25,y:173.12},{x:207.19,y:177.92},{x:223.13,y:182.88},{x:239.06,y:187.93},{x:255,y:193.01}],green:[{x:0,y:15.56},{x:15.94,y:25.01},{x:31.88,y:39.29},{x:47.81,y:60.26},{x:63.75,y:85.28},{x:79.69,y:120.53},{x:95.63,y:142.85},{x:111.56,y:151.02},{x:127.5,y:155.13},{x:143.44,y:158.99},{x:159.38,y:163.17},{x:175.31,y:167.7},{x:191.25,y:172.59},{x:207.19,y:177.74},{x:223.13,y:183.04},{x:239.06,y:188.43},{x:255,y:193.86}],blue:[{x:0,y:19.15},{x:15.94,y:25.76},{x:31.88,y:37.62},{x:47.81,y:58.83},{x:63.75,y:84.4},{x:79.69,y:119.35},{x:95.63,y:140.9},{x:111.56,y:149},{x:127.5,y:153.72},{x:143.44,y:157.89},{x:159.38,y:162.33},{x:175.31,y:167.17},{x:191.25,y:172.37},{x:207.19,y:177.81},{x:223.13,y:183.42},{x:239.06,y:189.11},{x:255,y:194.83}]},satGain:.729},"builtin-clean-wanderer":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:4.9},{x:15.94,y:20.2},{x:31.88,y:37.27},{x:47.81,y:58.38},{x:63.75,y:81.41},{x:79.69,y:115.58},{x:95.63,y:140.87},{x:111.56,y:148.11},{x:127.5,y:154.55},{x:143.44,y:160.21},{x:159.38,y:164.62},{x:175.31,y:168.85},{x:191.25,y:173.44},{x:207.19,y:178.29},{x:223.13,y:183.29},{x:239.06,y:188.39},{x:255,y:193.51}],green:[{x:0,y:14.76},{x:15.94,y:24.55},{x:31.88,y:39.27},{x:47.81,y:60.41},{x:63.75,y:85.38},{x:79.69,y:120.85},{x:95.63,y:142.87},{x:111.56,y:150.95},{x:127.5,y:155.23},{x:143.44,y:159.09},{x:159.38,y:163.2},{x:175.31,y:167.68},{x:191.25,y:172.51},{x:207.19,y:177.59},{x:223.13,y:182.84},{x:239.06,y:188.17},{x:255,y:193.53}],blue:[{x:0,y:17.93},{x:15.94,y:25.28},{x:31.88,y:37.84},{x:47.81,y:58.75},{x:63.75,y:84.05},{x:79.69,y:119.33},{x:95.63,y:141.1},{x:111.56,y:149.19},{x:127.5,y:153.86},{x:143.44,y:157.98},{x:159.38,y:162.25},{x:175.31,y:166.95},{x:191.25,y:172.01},{x:207.19,y:177.32},{x:223.13,y:182.79},{x:239.06,y:188.34},{x:255,y:193.93}]},satGain:.7},"builtin-moody-journey":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:16.45},{x:15.94,y:29.75},{x:31.88,y:43.12},{x:47.81,y:57.56},{x:63.75,y:77.32},{x:79.69,y:100.93},{x:95.63,y:121.33},{x:111.56,y:137.04},{x:127.5,y:152.15},{x:143.44,y:167.35},{x:159.38,y:182.36},{x:175.31,y:197.2},{x:191.25,y:211.91},{x:207.19,y:226.54},{x:223.13,y:241.12},{x:239.06,y:255},{x:255,y:255}],green:[{x:0,y:13.22},{x:15.94,y:26.49},{x:31.88,y:40.59},{x:47.81,y:57.85},{x:63.75,y:79.49},{x:79.69,y:101.97},{x:95.63,y:122.03},{x:111.56,y:138.59},{x:127.5,y:153.22},{x:143.44,y:167.44},{x:159.38,y:181.49},{x:175.31,y:195.42},{x:191.25,y:209.25},{x:207.19,y:223.03},{x:223.13,y:236.78},{x:239.06,y:250.51},{x:255,y:255}],blue:[{x:0,y:12.36},{x:15.94,y:26.35},{x:31.88,y:41.31},{x:47.81,y:59.04},{x:63.75,y:80.8},{x:79.69,y:101.4},{x:95.63,y:120.89},{x:111.56,y:137.17},{x:127.5,y:151.31},{x:143.44,y:165.22},{x:159.38,y:178.94},{x:175.31,y:192.55},{x:191.25,y:206.1},{x:207.19,y:219.61},{x:223.13,y:233.1},{x:239.06,y:246.59},{x:255,y:255}]},satGain:.896},"builtin-trail-neutral":{highlights:-20,curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:12.42},{x:15.94,y:20.79},{x:31.88,y:30.92},{x:47.81,y:44.83},{x:63.75,y:68.25},{x:79.69,y:97.41},{x:95.63,y:121.67},{x:111.56,y:138.32},{x:127.5,y:148.65},{x:143.44,y:159.18},{x:159.38,y:170.5},{x:175.31,y:180.17},{x:191.25,y:188.54},{x:207.19,y:196.75},{x:223.13,y:205.04},{x:239.06,y:213.38},{x:255,y:221.74}],green:[{x:0,y:14.32},{x:15.94,y:20.65},{x:31.88,y:30.18},{x:47.81,y:43.54},{x:63.75,y:65.91},{x:79.69,y:95.37},{x:95.63,y:120.6},{x:111.56,y:137.1},{x:127.5,y:147.74},{x:143.44,y:157.22},{x:159.38,y:167.64},{x:175.31,y:177.49},{x:191.25,y:186.7},{x:207.19,y:195.87},{x:223.13,y:205.11},{x:239.06,y:214.41},{x:255,y:223.71}],blue:[{x:0,y:18.4},{x:15.94,y:23.67},{x:31.88,y:32.81},{x:47.81,y:45.59},{x:63.75,y:66.62},{x:79.69,y:93.03},{x:95.63,y:117.6},{x:111.56,y:134.7},{x:127.5,y:145.67},{x:143.44,y:155.61},{x:159.38,y:166.02},{x:175.31,y:176.19},{x:191.25,y:186.09},{x:207.19,y:196.05},{x:223.13,y:206.09},{x:239.06,y:216.17},{x:255,y:226.26}]},satGain:.789},"builtin-street-neutral":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:17.01},{x:15.94,y:24.68},{x:31.88,y:34.44},{x:47.81,y:46.49},{x:63.75,y:68.02},{x:79.69,y:101.3},{x:95.63,y:128.98},{x:111.56,y:146.52},{x:127.5,y:158.16},{x:143.44,y:168.01},{x:159.38,y:176.79},{x:175.31,y:184.98},{x:191.25,y:193.1},{x:207.19,y:201.33},{x:223.13,y:209.63},{x:239.06,y:217.97},{x:255,y:226.33}],green:[{x:0,y:16.31},{x:15.94,y:24.09},{x:31.88,y:34.34},{x:47.81,y:47.04},{x:63.75,y:69.78},{x:79.69,y:102.57},{x:95.63,y:129.35},{x:111.56,y:146.22},{x:127.5,y:157.57},{x:143.44,y:167.33},{x:159.38,y:176.37},{x:175.31,y:185.06},{x:191.25,y:193.74},{x:207.19,y:202.5},{x:223.13,y:211.34},{x:239.06,y:220.2},{x:255,y:229.09}],blue:[{x:0,y:11.61},{x:15.94,y:19.64},{x:31.88,y:29.67},{x:47.81,y:42.42},{x:63.75,y:65.77},{x:79.69,y:99.99},{x:95.63,y:127.91},{x:111.56,y:143.99},{x:127.5,y:155.34},{x:143.44,y:165.15},{x:159.38,y:174.39},{x:175.31,y:183.42},{x:191.25,y:192.5},{x:207.19,y:201.67},{x:223.13,y:210.91},{x:239.06,y:220.18},{x:255,y:229.47}]},satGain:.662},"builtin-city-neutral":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:19.1},{x:15.94,y:29.9},{x:31.88,y:41.28},{x:47.81,y:54.18},{x:63.75,y:75.96},{x:79.69,y:100.92},{x:95.63,y:117.71},{x:111.56,y:130.12},{x:127.5,y:139.99},{x:143.44,y:149.75},{x:159.38,y:158.75},{x:175.31,y:167.72},{x:191.25,y:176.93},{x:207.19,y:186.31},{x:223.13,y:195.79},{x:239.06,y:205.33},{x:255,y:214.9}],green:[{x:0,y:10.78},{x:15.94,y:24.22},{x:31.88,y:38.18},{x:47.81,y:53.37},{x:63.75,y:77.02},{x:79.69,y:100.81},{x:95.63,y:119.28},{x:111.56,y:132.28},{x:127.5,y:141.82},{x:143.44,y:149.72},{x:159.38,y:157.66},{x:175.31,y:166.04},{x:191.25,y:174.69},{x:207.19,y:183.53},{x:223.13,y:192.48},{x:239.06,y:201.5},{x:255,y:210.54}],blue:[{x:0,y:11.01},{x:15.94,y:23.32},{x:31.88,y:36.48},{x:47.81,y:52.03},{x:63.75,y:75.92},{x:79.69,y:99.32},{x:95.63,y:119.78},{x:111.56,y:132.97},{x:127.5,y:141.55},{x:143.44,y:149.26},{x:159.38,y:157.2},{x:175.31,y:165.58},{x:191.25,y:174.22},{x:207.19,y:183.06},{x:223.13,y:192.01},{x:239.06,y:201.03},{x:255,y:210.08}]},satGain:.901},"builtin-editorial-neutral":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:25.01},{x:15.94,y:34.05},{x:31.88,y:43.35},{x:47.81,y:55.83},{x:63.75,y:76.74},{x:79.69,y:102.95},{x:95.63,y:123.04},{x:111.56,y:135.68},{x:127.5,y:147.04},{x:143.44,y:157.56},{x:159.38,y:167.61},{x:175.31,y:177.77},{x:191.25,y:188.05},{x:207.19,y:198.44},{x:223.13,y:208.89},{x:239.06,y:219.37},{x:255,y:229.87}],green:[{x:0,y:22.5},{x:15.94,y:33.48},{x:31.88,y:44.26},{x:47.81,y:56.91},{x:63.75,y:77.68},{x:79.69,y:103.48},{x:95.63,y:123.24},{x:111.56,y:136.06},{x:127.5,y:146.41},{x:143.44,y:155.95},{x:159.38,y:165.5},{x:175.31,y:175.27},{x:191.25,y:185.19},{x:207.19,y:195.24},{x:223.13,y:205.36},{x:239.06,y:215.52},{x:255,y:225.69}],blue:[{x:0,y:20.33},{x:15.94,y:32.53},{x:31.88,y:43.92},{x:47.81,y:56.25},{x:63.75,y:76.6},{x:79.69,y:101.87},{x:95.63,y:121.63},{x:111.56,y:134.6},{x:127.5,y:143.95},{x:143.44,y:152.45},{x:159.38,y:161.32},{x:175.31,y:170.49},{x:191.25,y:179.87},{x:207.19,y:189.41},{x:223.13,y:199.04},{x:239.06,y:208.72},{x:255,y:218.42}]},satGain:.917},"builtin-metro-neutral":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:19.69},{x:15.94,y:30.66},{x:31.88,y:42.18},{x:47.81,y:55.18},{x:63.75,y:77.02},{x:79.69,y:101.2},{x:95.63,y:118.34},{x:111.56,y:131.61},{x:127.5,y:142.51},{x:143.44,y:153.13},{x:159.38,y:162.7},{x:175.31,y:171.92},{x:191.25,y:181.27},{x:207.19,y:190.77},{x:223.13,y:200.36},{x:239.06,y:210},{x:255,y:219.66}],green:[{x:0,y:11.11},{x:15.94,y:25.02},{x:31.88,y:39.26},{x:47.81,y:54.54},{x:63.75,y:78.18},{x:79.69,y:101.22},{x:95.63,y:120.18},{x:111.56,y:134.09},{x:127.5,y:144.42},{x:143.44,y:152.96},{x:159.38,y:161.33},{x:175.31,y:169.94},{x:191.25,y:178.79},{x:207.19,y:187.79},{x:223.13,y:196.91},{x:239.06,y:206.08},{x:255,y:215.27}],blue:[{x:0,y:11.15},{x:15.94,y:23.99},{x:31.88,y:37.39},{x:47.81,y:53.21},{x:63.75,y:76.83},{x:79.69,y:99.7},{x:95.63,y:120.7},{x:111.56,y:134.59},{x:127.5,y:143.98},{x:143.44,y:152.39},{x:159.38,y:160.86},{x:175.31,y:169.64},{x:191.25,y:178.65},{x:207.19,y:187.82},{x:223.13,y:197.09},{x:239.06,y:206.42},{x:255,y:215.77}]},satGain:.88},"builtin-voyage-neutral":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:19.76},{x:15.94,y:34.93},{x:31.88,y:49.81},{x:47.81,y:62.53},{x:63.75,y:81.7},{x:79.69,y:103.57},{x:95.63,y:119.65},{x:111.56,y:132.67},{x:127.5,y:142.47},{x:143.44,y:154.2},{x:159.38,y:166.21},{x:175.31,y:178.18},{x:191.25,y:190.15},{x:207.19,y:202.18},{x:223.13,y:214.26},{x:239.06,y:226.36},{x:255,y:238.46}],green:[{x:0,y:16.7},{x:15.94,y:30.27},{x:31.88,y:44.24},{x:47.81,y:58.42},{x:63.75,y:80.24},{x:79.69,y:103.3},{x:95.63,y:121.03},{x:111.56,y:134.19},{x:127.5,y:144.86},{x:143.44,y:154.4},{x:159.38,y:164.57},{x:175.31,y:175.73},{x:191.25,y:187.19},{x:207.19,y:198.74},{x:223.13,y:210.34},{x:239.06,y:221.98},{x:255,y:233.62}],blue:[{x:0,y:10.38},{x:15.94,y:26.43},{x:31.88,y:42.78},{x:47.81,y:57.95},{x:63.75,y:79.23},{x:79.69,y:101.82},{x:95.63,y:120.8},{x:111.56,y:133.43},{x:127.5,y:144.05},{x:143.44,y:154.54},{x:159.38,y:164.18},{x:175.31,y:174.5},{x:191.25,y:185.05},{x:207.19,y:195.71},{x:223.13,y:206.44},{x:239.06,y:217.21},{x:255,y:227.99}]},satGain:.791},"builtin-escape-neutral":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:15.53},{x:15.94,y:27.75},{x:31.88,y:40.25},{x:47.81,y:54.4},{x:63.75,y:74.07},{x:79.69,y:99.52},{x:95.63,y:121.85},{x:111.56,y:137.62},{x:127.5,y:150.26},{x:143.44,y:165.36},{x:159.38,y:180.69},{x:175.31,y:195.96},{x:191.25,y:211.11},{x:207.19,y:226.17},{x:223.13,y:241.19},{x:239.06,y:255},{x:255,y:255}],green:[{x:0,y:12.63},{x:15.94,y:24.46},{x:31.88,y:37.43},{x:47.81,y:54.52},{x:63.75,y:76.9},{x:79.69,y:100.86},{x:95.63,y:122.88},{x:111.56,y:139.75},{x:127.5,y:153.62},{x:143.44,y:167.4},{x:159.38,y:181.21},{x:175.31,y:194.99},{x:191.25,y:208.68},{x:207.19,y:222.32},{x:223.13,y:235.93},{x:239.06,y:249.53},{x:255,y:255}],blue:[{x:0,y:11.38},{x:15.94,y:24.01},{x:31.88,y:38.06},{x:47.81,y:55.62},{x:63.75,y:78.23},{x:79.69,y:99.75},{x:95.63,y:121.45},{x:111.56,y:138.37},{x:127.5,y:152.22},{x:143.44,y:165.92},{x:159.38,y:179.15},{x:175.31,y:192.3},{x:191.25,y:205.41},{x:207.19,y:218.49},{x:223.13,y:231.56},{x:239.06,y:244.62},{x:255,y:255}]},satGain:.806},"builtin-coast-neutral":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:9.89},{x:15.94,y:19.7},{x:31.88,y:31},{x:47.81,y:47.48},{x:63.75,y:70.69},{x:79.69,y:97.83},{x:95.63,y:121.3},{x:111.56,y:137.09},{x:127.5,y:147.04},{x:143.44,y:158.56},{x:159.38,y:170.28},{x:175.31,y:180.47},{x:191.25,y:189.66},{x:207.19,y:198.8},{x:223.13,y:208.01},{x:239.06,y:217.25},{x:255,y:226.52}],green:[{x:0,y:13.56},{x:15.94,y:19.97},{x:31.88,y:29.83},{x:47.81,y:45.65},{x:63.75,y:68.58},{x:79.69,y:95.64},{x:95.63,y:119.72},{x:111.56,y:134.74},{x:127.5,y:144.88},{x:143.44,y:155.59},{x:159.38,y:166.62},{x:175.31,y:177.3},{x:191.25,y:187.62},{x:207.19,y:198},{x:223.13,y:208.44},{x:239.06,y:218.92},{x:255,y:229.42}],blue:[{x:0,y:20.95},{x:15.94,y:26.59},{x:31.88,y:36.38},{x:47.81,y:51.06},{x:63.75,y:71.56},{x:79.69,y:95.2},{x:95.63,y:116.85},{x:111.56,y:131.33},{x:127.5,y:141.29},{x:143.44,y:152.13},{x:159.38,y:163.13},{x:175.31,y:174.39},{x:191.25,y:185.63},{x:207.19,y:196.96},{x:223.13,y:208.35},{x:239.06,y:219.77},{x:255,y:231.2}]},satGain:.803},"builtin-wanderer-neutral":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:5.01},{x:15.94,y:20.71},{x:31.88,y:38.26},{x:47.81,y:59.05},{x:63.75,y:81.54},{x:79.69,y:115.4},{x:95.63,y:140.91},{x:111.56,y:148.72},{x:127.5,y:154.97},{x:143.44,y:160.56},{x:159.38,y:164.79},{x:175.31,y:168.87},{x:191.25,y:173.31},{x:207.19,y:178.01},{x:223.13,y:182.87},{x:239.06,y:187.82},{x:255,y:192.8}],green:[{x:0,y:14.47},{x:15.94,y:25.02},{x:31.88,y:40.28},{x:47.81,y:61.21},{x:63.75,y:85.98},{x:79.69,y:120.72},{x:95.63,y:142.7},{x:111.56,y:150.84},{x:127.5,y:155.15},{x:143.44,y:159.12},{x:159.38,y:163.28},{x:175.31,y:167.78},{x:191.25,y:172.63},{x:207.19,y:177.73},{x:223.13,y:182.99},{x:239.06,y:188.34},{x:255,y:193.73}],blue:[{x:0,y:18.65},{x:15.94,y:25.86},{x:31.88,y:38.55},{x:47.81,y:59.02},{x:63.75,y:84.9},{x:79.69,y:119.78},{x:95.63,y:140.89},{x:111.56,y:148.99},{x:127.5,y:153.64},{x:143.44,y:157.69},{x:159.38,y:162.06},{x:175.31,y:166.86},{x:191.25,y:172.02},{x:207.19,y:177.43},{x:223.13,y:182.99},{x:239.06,y:188.65},{x:255,y:194.34}]},satGain:.673},"builtin-journey-neutral":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:16.2},{x:15.94,y:28.27},{x:31.88,y:40.46},{x:47.81,y:54.65},{x:63.75,y:74.58},{x:79.69,y:100.16},{x:95.63,y:122.43},{x:111.56,y:137.36},{x:127.5,y:150.36},{x:143.44,y:166.72},{x:159.38,y:183.23},{x:175.31,y:199.62},{x:191.25,y:215.83},{x:207.19,y:231.92},{x:223.13,y:247.93},{x:239.06,y:255},{x:255,y:255}],green:[{x:0,y:13.16},{x:15.94,y:24.74},{x:31.88,y:37.39},{x:47.81,y:54.69},{x:63.75,y:77.19},{x:79.69,y:101.32},{x:95.63,y:123.11},{x:111.56,y:139.73},{x:127.5,y:153.58},{x:143.44,y:167.63},{x:159.38,y:182.08},{x:175.31,y:196.65},{x:191.25,y:211.11},{x:207.19,y:225.51},{x:223.13,y:239.86},{x:239.06,y:254.18},{x:255,y:255}],blue:[{x:0,y:11.59},{x:15.94,y:24.32},{x:31.88,y:38.19},{x:47.81,y:55.87},{x:63.75,y:78.67},{x:79.69,y:100.13},{x:95.63,y:121.46},{x:111.56,y:138.12},{x:127.5,y:151.88},{x:143.44,y:164.57},{x:159.38,y:176.09},{x:175.31,y:187.87},{x:191.25,y:199.69},{x:207.19,y:211.52},{x:223.13,y:223.37},{x:239.06,y:235.23},{x:255,y:247.09}]},satGain:.823},"builtin-cine-halation":{glowAmount:8,halationAmount:25,curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:5.37},{x:15.94,y:17.52},{x:31.88,y:31.76},{x:47.81,y:52.45},{x:63.75,y:75.23},{x:79.69,y:98.9},{x:95.63,y:117.27},{x:111.56,y:129.62},{x:127.5,y:137.65},{x:143.44,y:146.83},{x:159.38,y:156.07},{x:175.31,y:165.65},{x:191.25,y:175.46},{x:207.19,y:185.45},{x:223.13,y:195.53},{x:239.06,y:205.68},{x:255,y:215.84}],green:[{x:0,y:5.58},{x:15.94,y:19.28},{x:31.88,y:34.28},{x:47.81,y:52.83},{x:63.75,y:75},{x:79.69,y:98.79},{x:95.63,y:116.93},{x:111.56,y:128.54},{x:127.5,y:136.07},{x:143.44,y:143.28},{x:159.38,y:152.15},{x:175.31,y:161.74},{x:191.25,y:171.59},{x:207.19,y:181.63},{x:223.13,y:191.79},{x:239.06,y:202},{x:255,y:212.24}],blue:[{x:0,y:7.12},{x:15.94,y:20.94},{x:31.88,y:35.35},{x:47.81,y:53.35},{x:63.75,y:75.22},{x:79.69,y:98.63},{x:95.63,y:116.49},{x:111.56,y:127.4},{x:127.5,y:134.9},{x:143.44,y:141.77},{x:159.38,y:149.87},{x:175.31,y:158.54},{x:191.25,y:167.52},{x:207.19,y:176.72},{x:223.13,y:186.05},{x:239.06,y:195.46},{x:255,y:204.89}]},satGain:.903},"builtin-night-neon":{glowAmount:8,halationAmount:8,glowThreshold:70,halationThreshold:75,curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:10.73},{x:15.94,y:23.48},{x:31.88,y:37.67},{x:47.81,y:56.08},{x:63.75,y:77.81},{x:79.69,y:100.15},{x:95.63,y:120.11},{x:111.56,y:139.15},{x:127.5,y:155.68},{x:143.44,y:171.27},{x:159.38,y:185.76},{x:175.31,y:199.68},{x:191.25,y:213.39},{x:207.19,y:227.01},{x:223.13,y:240.59},{x:239.06,y:254.15},{x:255,y:255}],green:[{x:0,y:12.68},{x:15.94,y:23.74},{x:31.88,y:38.03},{x:47.81,y:56.07},{x:63.75,y:77.36},{x:79.69,y:100.14},{x:95.63,y:120.53},{x:111.56,y:137.94},{x:127.5,y:150.98},{x:143.44,y:163.79},{x:159.38,y:176.86},{x:175.31,y:190.17},{x:191.25,y:203.5},{x:207.19,y:216.82},{x:223.13,y:230.12},{x:239.06,y:243.42},{x:255,y:255}],blue:[{x:0,y:12.04},{x:15.94,y:23.38},{x:31.88,y:37.55},{x:47.81,y:55.9},{x:63.75,y:76.71},{x:79.69,y:99.84},{x:95.63,y:119.53},{x:111.56,y:136.26},{x:127.5,y:149.54},{x:143.44,y:163.6},{x:159.38,y:177.88},{x:175.31,y:192.13},{x:191.25,y:206.33},{x:207.19,y:220.47},{x:223.13,y:234.59},{x:239.06,y:248.69},{x:255,y:255}]},satGain:.806},"builtin-soft-glow":{glowAmount:10,glowThreshold:46,curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:7.17},{x:15.94,y:24.85},{x:31.88,y:42.78},{x:47.81,y:61.02},{x:63.75,y:81.62},{x:79.69,y:101.27},{x:95.63,y:117.43},{x:111.56,y:130.32},{x:127.5,y:141.36},{x:143.44,y:152.9},{x:159.38,y:164.63},{x:175.31,y:176.52},{x:191.25,y:188.51},{x:207.19,y:200.57},{x:223.13,y:212.68},{x:239.06,y:224.81},{x:255,y:236.95}],green:[{x:0,y:7.84},{x:15.94,y:25.03},{x:31.88,y:43.08},{x:47.81,y:60.94},{x:63.75,y:81.43},{x:79.69,y:101.2},{x:95.63,y:117.6},{x:111.56,y:130.5},{x:127.5,y:142.15},{x:143.44,y:152.72},{x:159.38,y:163.19},{x:175.31,y:173.93},{x:191.25,y:184.85},{x:207.19,y:195.86},{x:223.13,y:206.95},{x:239.06,y:218.07},{x:255,y:229.2}],blue:[{x:0,y:8.93},{x:15.94,y:25.31},{x:31.88,y:42.7},{x:47.81,y:60.79},{x:63.75,y:81.14},{x:79.69,y:101},{x:95.63,y:117.14},{x:111.56,y:129.82},{x:127.5,y:141.43},{x:143.44,y:152.86},{x:159.38,y:163.19},{x:175.31,y:173.66},{x:191.25,y:184.3},{x:207.19,y:195.04},{x:223.13,y:205.86},{x:239.06,y:216.71},{x:255,y:227.58}]},satGain:.922},"builtin-dreamy-bloom":{glowAmount:30,glowThreshold:50,lift:-20,curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:1.57},{x:15.94,y:22.57},{x:31.88,y:43.57},{x:47.81,y:65.05},{x:63.75,y:86.99},{x:79.69,y:105.77},{x:95.63,y:120.79},{x:111.56,y:130.85},{x:127.5,y:139.18},{x:143.44,y:147.83},{x:159.38,y:157.06},{x:175.31,y:166.67},{x:191.25,y:176.51},{x:207.19,y:186.51},{x:223.13,y:196.62},{x:239.06,y:206.77},{x:255,y:216.95}],green:[{x:0,y:4.03},{x:15.94,y:24},{x:31.88,y:43.96},{x:47.81,y:64.5},{x:63.75,y:86.68},{x:79.69,y:105.45},{x:95.63,y:120.51},{x:111.56,y:130.5},{x:127.5,y:138.99},{x:143.44,y:146.15},{x:159.38,y:154.2},{x:175.31,y:162.84},{x:191.25,y:171.76},{x:207.19,y:180.87},{x:223.13,y:190.11},{x:239.06,y:199.42},{x:255,y:208.75}],blue:[{x:0,y:2.6},{x:15.94,y:23.23},{x:31.88,y:43.87},{x:47.81,y:64.31},{x:63.75,y:86.63},{x:79.69,y:105.52},{x:95.63,y:120.09},{x:111.56,y:129.96},{x:127.5,y:138.49},{x:143.44,y:146.26},{x:159.38,y:153.96},{x:175.31,y:162.1},{x:191.25,y:170.54},{x:207.19,y:179.19},{x:223.13,y:187.97},{x:239.06,y:196.83},{x:255,y:205.71}]},satGain:.893},"builtin-pastel-forest":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:21.1},{x:15.94,y:27.12},{x:31.88,y:36.7},{x:47.81,y:53.09},{x:63.75,y:74.47},{x:79.69,y:98.76},{x:95.63,y:118.93},{x:111.56,y:133.01},{x:127.5,y:142.89},{x:143.44,y:153.69},{x:159.38,y:164.68},{x:175.31,y:174.44},{x:191.25,y:183.49},{x:207.19,y:192.66},{x:223.13,y:201.92},{x:239.06,y:211.23},{x:255,y:220.55}],green:[{x:0,y:21.51},{x:15.94,y:26.55},{x:31.88,y:36.18},{x:47.81,y:52.47},{x:63.75,y:72.97},{x:79.69,y:97.87},{x:95.63,y:118.59},{x:111.56,y:132.91},{x:127.5,y:142.63},{x:143.44,y:152.28},{x:159.38,y:162.79},{x:175.31,y:173.19},{x:191.25,y:183.44},{x:207.19,y:193.8},{x:223.13,y:204.24},{x:239.06,y:214.72},{x:255,y:225.21}],blue:[{x:0,y:21.68},{x:15.94,y:26.59},{x:31.88,y:36.64},{x:47.81,y:53.96},{x:63.75,y:73.46},{x:79.69,y:97.01},{x:95.63,y:116.97},{x:111.56,y:130.81},{x:127.5,y:140.74},{x:143.44,y:150.97},{x:159.38,y:162.01},{x:175.31,y:173.27},{x:191.25,y:184.56},{x:207.19,y:195.96},{x:223.13,y:207.42},{x:239.06,y:218.91},{x:255,y:230.42}]},satGain:.83},"builtin-golden-trail":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:18.05},{x:15.94,y:23.76},{x:31.88,y:31.58},{x:47.81,y:45.76},{x:63.75,y:69.24},{x:79.69,y:97.64},{x:95.63,y:120.63},{x:111.56,y:135.1},{x:127.5,y:144.4},{x:143.44,y:154.84},{x:159.38,y:165.22},{x:175.31,y:174.89},{x:191.25,y:184.23},{x:207.19,y:193.69},{x:223.13,y:203.23},{x:239.06,y:212.82},{x:255,y:222.42}],green:[{x:0,y:17.3},{x:15.94,y:22.72},{x:31.88,y:31.01},{x:47.81,y:43.99},{x:63.75,y:66.52},{x:79.69,y:95.36},{x:95.63,y:119.11},{x:111.56,y:133.69},{x:127.5,y:143.13},{x:143.44,y:152.05},{x:159.38,y:161.62},{x:175.31,y:171.5},{x:191.25,y:181.46},{x:207.19,y:191.55},{x:223.13,y:201.73},{x:239.06,y:211.96},{x:255,y:222.21}],blue:[{x:0,y:20.87},{x:15.94,y:25.19},{x:31.88,y:33.07},{x:47.81,y:46.07},{x:63.75,y:67.28},{x:79.69,y:93.39},{x:95.63,y:116.15},{x:111.56,y:131.44},{x:127.5,y:140.65},{x:143.44,y:149.45},{x:159.38,y:158.42},{x:175.31,y:168.12},{x:191.25,y:178.06},{x:207.19,y:188.17},{x:223.13,y:198.37},{x:239.06,y:208.62},{x:255,y:218.88}]},satGain:.822},"builtin-blue-wild":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:22.61},{x:15.94,y:26.56},{x:31.88,y:31.63},{x:47.81,y:43.28},{x:63.75,y:64.14},{x:79.69,y:93.7},{x:95.63,y:117.37},{x:111.56,y:132.83},{x:127.5,y:142.95},{x:143.44,y:155.64},{x:159.38,y:168.03},{x:175.31,y:179.24},{x:191.25,y:189.82},{x:207.19,y:200.4},{x:223.13,y:211.03},{x:239.06,y:221.69},{x:255,y:232.36}],green:[{x:0,y:11.57},{x:15.94,y:21.3},{x:31.88,y:31.13},{x:47.81,y:42.6},{x:63.75,y:64.77},{x:79.69,y:94.21},{x:95.63,y:118.36},{x:111.56,y:134.89},{x:127.5,y:145.86},{x:143.44,y:156.33},{x:159.38,y:167.46},{x:175.31,y:178.32},{x:191.25,y:188.93},{x:207.19,y:199.56},{x:223.13,y:210.25},{x:239.06,y:220.97},{x:255,y:231.7}],blue:[{x:0,y:13.95},{x:15.94,y:23.78},{x:31.88,y:33.67},{x:47.81,y:45.09},{x:63.75,y:65.58},{x:79.69,y:90.99},{x:95.63,y:114.83},{x:111.56,y:132.05},{x:127.5,y:144.25},{x:143.44,y:155.31},{x:159.38,y:166.44},{x:175.31,y:177.34},{x:191.25,y:188.11},{x:207.19,y:198.94},{x:223.13,y:209.82},{x:239.06,y:220.74},{x:255,y:231.66}]},satGain:.796},"builtin-forest-neutral":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:11.05},{x:15.94,y:22.67},{x:31.88,y:35.13},{x:47.81,y:51.04},{x:63.75,y:72.71},{x:79.69,y:98.03},{x:95.63,y:118.86},{x:111.56,y:133.24},{x:127.5,y:142.89},{x:143.44,y:153.14},{x:159.38,y:163.84},{x:175.31,y:174.14},{x:191.25,y:184.23},{x:207.19,y:194.44},{x:223.13,y:204.72},{x:239.06,y:215.04},{x:255,y:225.38}],green:[{x:0,y:12.51},{x:15.94,y:22.73},{x:31.88,y:35.38},{x:47.81,y:51.01},{x:63.75,y:71.9},{x:79.69,y:97.58},{x:95.63,y:118.82},{x:111.56,y:133.3},{x:127.5,y:143.06},{x:143.44,y:152.39},{x:159.38,y:162.44},{x:175.31,y:172.72},{x:191.25,y:183.09},{x:207.19,y:193.58},{x:223.13,y:204.15},{x:239.06,y:214.76},{x:255,y:225.38}],blue:[{x:0,y:12},{x:15.94,y:22.79},{x:31.88,y:36.08},{x:47.81,y:53.08},{x:63.75,y:72.08},{x:79.69,y:96.13},{x:95.63,y:116.98},{x:111.56,y:131.41},{x:127.5,y:141.57},{x:143.44,y:151.9},{x:159.38,y:162.31},{x:175.31,y:172.88},{x:191.25,y:183.58},{x:207.19,y:194.39},{x:223.13,y:205.28},{x:239.06,y:216.21},{x:255,y:227.15}]},satGain:.825},"builtin-wild-neutral":{highlights:-20,curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:25.14},{x:15.94,y:28.57},{x:31.88,y:33.38},{x:47.81,y:45.22},{x:63.75,y:67.17},{x:79.69,y:95.55},{x:95.63,y:117.32},{x:111.56,y:133.73},{x:127.5,y:143.63},{x:143.44,y:155.89},{x:159.38,y:168.69},{x:175.31,y:179.19},{x:191.25,y:187.59},{x:207.19,y:195.53},{x:223.13,y:203.54},{x:239.06,y:211.6},{x:255,y:219.67}],green:[{x:0,y:13.86},{x:15.94,y:22.62},{x:31.88,y:31.67},{x:47.81,y:43.17},{x:63.75,y:65.32},{x:79.69,y:94.13},{x:95.63,y:117.76},{x:111.56,y:134.68},{x:127.5,y:145.88},{x:143.44,y:156.56},{x:159.38,y:168.72},{x:175.31,y:179.6},{x:191.25,y:189},{x:207.19,y:198.16},{x:223.13,y:207.38},{x:239.06,y:216.64},{x:255,y:225.91}],blue:[{x:0,y:14.75},{x:15.94,y:23.96},{x:31.88,y:33.55},{x:47.81,y:45.85},{x:63.75,y:66.1},{x:79.69,y:91.02},{x:95.63,y:114.95},{x:111.56,y:132.58},{x:127.5,y:144.3},{x:143.44,y:155.75},{x:159.38,y:167.74},{x:175.31,y:179.28},{x:191.25,y:190.09},{x:207.19,y:200.87},{x:223.13,y:211.71},{x:239.06,y:222.57},{x:255,y:233.45}]},satGain:.809},"builtin-metro-day":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:21.47},{x:15.94,y:32.63},{x:31.88,y:43.89},{x:47.81,y:57.4},{x:63.75,y:79.5},{x:79.69,y:102.23},{x:95.63,y:117.59},{x:111.56,y:130.69},{x:127.5,y:142},{x:143.44,y:152.6},{x:159.38,y:161.98},{x:175.31,y:170.96},{x:191.25,y:180.05},{x:207.19,y:189.29},{x:223.13,y:198.63},{x:239.06,y:208.03},{x:255,y:217.44}],green:[{x:0,y:12.33},{x:15.94,y:26.59},{x:31.88,y:40.79},{x:47.81,y:56.71},{x:63.75,y:80.11},{x:79.69,y:101.97},{x:95.63,y:119.51},{x:111.56,y:132.94},{x:127.5,y:143.59},{x:143.44,y:152.31},{x:159.38,y:160.68},{x:175.31,y:169.3},{x:191.25,y:178.16},{x:207.19,y:187.18},{x:223.13,y:196.31},{x:239.06,y:205.5},{x:255,y:214.7}],blue:[{x:0,y:11.74},{x:15.94,y:25.45},{x:31.88,y:39.1},{x:47.81,y:55.61},{x:63.75,y:79.08},{x:79.69,y:100.74},{x:95.63,y:120.13},{x:111.56,y:133.61},{x:127.5,y:143.2},{x:143.44,y:151.95},{x:159.38,y:160.6},{x:175.31,y:169.53},{x:191.25,y:178.68},{x:207.19,y:187.99},{x:223.13,y:197.41},{x:239.06,y:206.88},{x:255,y:216.37}]},satGain:.896},"builtin-golden-voyage":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:22.99},{x:15.94,y:38.61},{x:31.88,y:53.01},{x:47.81,y:65.9},{x:63.75,y:84.93},{x:79.69,y:104.45},{x:95.63,y:118.94},{x:111.56,y:131.82},{x:127.5,y:142.69},{x:143.44,y:153.84},{x:159.38,y:165.36},{x:175.31,y:177.14},{x:191.25,y:189.06},{x:207.19,y:201.04},{x:223.13,y:213.08},{x:239.06,y:225.13},{x:255,y:237.2}],green:[{x:0,y:23.91},{x:15.94,y:34.45},{x:31.88,y:47.31},{x:47.81,y:61.81},{x:63.75,y:83.21},{x:79.69,y:104.09},{x:95.63,y:120.24},{x:111.56,y:133.06},{x:127.5,y:143.82},{x:143.44,y:153.32},{x:159.38,y:163.5},{x:175.31,y:174.91},{x:191.25,y:186.71},{x:207.19,y:198.59},{x:223.13,y:210.53},{x:239.06,y:222.49},{x:255,y:234.47}],blue:[{x:0,y:17.48},{x:15.94,y:30.96},{x:31.88,y:46.2},{x:47.81,y:61.24},{x:63.75,y:82.46},{x:79.69,y:103.18},{x:95.63,y:120.26},{x:111.56,y:132.52},{x:127.5,y:143.09},{x:143.44,y:153.24},{x:159.38,y:163.11},{x:175.31,y:173.83},{x:191.25,y:184.77},{x:207.19,y:195.83},{x:223.13,y:206.94},{x:239.06,y:218.1},{x:255,y:229.27}]},satGain:.799},"builtin-blue-voyage":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:23.61},{x:15.94,y:38.33},{x:31.88,y:51.78},{x:47.81,y:64.31},{x:63.75,y:83.42},{x:79.69,y:104.2},{x:95.63,y:119.48},{x:111.56,y:132.04},{x:127.5,y:140.87},{x:143.44,y:151.51},{x:159.38,y:163.26},{x:175.31,y:175.43},{x:191.25,y:187.77},{x:207.19,y:200.17},{x:223.13,y:212.61},{x:239.06,y:225.08},{x:255,y:237.56}],green:[{x:0,y:20.22},{x:15.94,y:34.49},{x:31.88,y:47.73},{x:47.81,y:61.71},{x:63.75,y:82.88},{x:79.69,y:104.24},{x:95.63,y:120.77},{x:111.56,y:133.64},{x:127.5,y:144.05},{x:143.44,y:153.55},{x:159.38,y:163.57},{x:175.31,y:174.09},{x:191.25,y:184.82},{x:207.19,y:195.67},{x:223.13,y:206.58},{x:239.06,y:217.53},{x:255,y:228.49}],blue:[{x:0,y:13.3},{x:15.94,y:30.81},{x:31.88,y:46.66},{x:47.81,y:61.54},{x:63.75,y:81.64},{x:79.69,y:102.54},{x:95.63,y:120.35},{x:111.56,y:132.99},{x:127.5,y:143.91},{x:143.44,y:154.33},{x:159.38,y:164.47},{x:175.31,y:174.83},{x:191.25,y:185.35},{x:207.19,y:195.99},{x:223.13,y:206.69},{x:239.06,y:217.44},{x:255,y:228.19}]},satGain:.838},"builtin-sunlit-escape":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:21.95},{x:15.94,y:31.37},{x:31.88,y:43.9},{x:47.81,y:58.11},{x:63.75,y:77.86},{x:79.69,y:101.29},{x:95.63,y:121.62},{x:111.56,y:137.56},{x:127.5,y:153.11},{x:143.44,y:168.64},{x:159.38,y:184.02},{x:175.31,y:199.39},{x:191.25,y:214.62},{x:207.19,y:229.76},{x:223.13,y:244.52},{x:239.06,y:255},{x:255,y:255}],green:[{x:0,y:20},{x:15.94,y:28.49},{x:31.88,y:40.83},{x:47.81,y:58.25},{x:63.75,y:79.93},{x:79.69,y:102.18},{x:95.63,y:122.48},{x:111.56,y:138.79},{x:127.5,y:153.17},{x:143.44,y:166.96},{x:159.38,y:181.06},{x:175.31,y:195.37},{x:191.25,y:209.59},{x:207.19,y:223.75},{x:223.13,y:237.88},{x:239.06,y:250.9},{x:255,y:255}],blue:[{x:0,y:19.59},{x:15.94,y:28.34},{x:31.88,y:41.66},{x:47.81,y:59.34},{x:63.75,y:81.51},{x:79.69,y:101.97},{x:95.63,y:121.26},{x:111.56,y:137.25},{x:127.5,y:150.88},{x:143.44,y:161.98},{x:159.38,y:171.82},{x:175.31,y:181.99},{x:191.25,y:192.28},{x:207.19,y:202.62},{x:223.13,y:213.02},{x:239.06,y:223.44},{x:255,y:233.87}]},satGain:.855},"builtin-golden-coast":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:17.9},{x:15.94,y:22.82},{x:31.88,y:31.58},{x:47.81,y:49.08},{x:63.75,y:72.48},{x:79.69,y:98.68},{x:95.63,y:121.24},{x:111.56,y:136.46},{x:127.5,y:146.69},{x:143.44,y:158.63},{x:159.38,y:170.09},{x:175.31,y:180.25},{x:191.25,y:189.41},{x:207.19,y:198.51},{x:223.13,y:207.69},{x:239.06,y:216.9},{x:255,y:226.13}],green:[{x:0,y:17.52},{x:15.94,y:22.37},{x:31.88,y:30.79},{x:47.81,y:46.27},{x:63.75,y:69.11},{x:79.69,y:95.54},{x:95.63,y:119.44},{x:111.56,y:134.39},{x:127.5,y:144.71},{x:143.44,y:155.55},{x:159.38,y:166.86},{x:175.31,y:178.01},{x:191.25,y:188.72},{x:207.19,y:199.51},{x:223.13,y:210.35},{x:239.06,y:221.23},{x:255,y:232.12}],blue:[{x:0,y:23.45},{x:15.94,y:27.73},{x:31.88,y:36.11},{x:47.81,y:51.63},{x:63.75,y:71.5},{x:79.69,y:94.93},{x:95.63,y:116.54},{x:111.56,y:130.96},{x:127.5,y:140.9},{x:143.44,y:152.21},{x:159.38,y:163.65},{x:175.31,y:175.52},{x:191.25,y:187.38},{x:207.19,y:199.31},{x:223.13,y:211.3},{x:239.06,y:223.32},{x:255,y:235.34}]},satGain:.853},"builtin-bright-journey":{curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:21.78},{x:15.94,y:31.72},{x:31.88,y:43.75},{x:47.81,y:58},{x:63.75,y:77.93},{x:79.69,y:101.4},{x:95.63,y:121.82},{x:111.56,y:137.11},{x:127.5,y:151.85},{x:143.44,y:168.04},{x:159.38,y:184.02},{x:175.31,y:199.86},{x:191.25,y:215.54},{x:207.19,y:231.1},{x:223.13,y:245.94},{x:239.06,y:255},{x:255,y:255}],green:[{x:0,y:19.75},{x:15.94,y:28.57},{x:31.88,y:40.76},{x:47.81,y:58.31},{x:63.75,y:79.98},{x:79.69,y:102.26},{x:95.63,y:122.41},{x:111.56,y:138.74},{x:127.5,y:152.99},{x:143.44,y:167.03},{x:159.38,y:181.47},{x:175.31,y:196.1},{x:191.25,y:210.64},{x:207.19,y:225.11},{x:223.13,y:239.54},{x:239.06,y:252.29},{x:255,y:255}],blue:[{x:0,y:19.09},{x:15.94,y:28.52},{x:31.88,y:41.63},{x:47.81,y:59.46},{x:63.75,y:81.48},{x:79.69,y:101.56},{x:95.63,y:121.04},{x:111.56,y:137.08},{x:127.5,y:151.27},{x:143.44,y:163.96},{x:159.38,y:174.93},{x:175.31,y:186.06},{x:191.25,y:197.22},{x:207.19,y:208.41},{x:223.13,y:219.61},{x:239.06,y:230.83},{x:255,y:242.05}]},satGain:.875}},ci={"builtin-warm-film-diary":{look:{mistStyle:"black",mistAmount:20,blacks:-50,shadows:-12,polarizer:0,skinProtect:50,toneMapper:"cst",exposure:.24,highlights:-54.76,whites:-1,temperature:2.45,tint:.58,saturation:.34,vibrance:-37.65,halationAmount:18,grainAmount:16,grainSize:30,vignetteAmount:-18,hsl:{reds:{hue:0,saturation:10,luminance:0},oranges:{hue:-3,saturation:4,luminance:-4},yellows:{hue:-10,saturation:5,luminance:0},greens:{hue:-30,saturation:-63,luminance:-10},aquas:{hue:-60,saturation:-16,luminance:6},blues:{hue:-5,saturation:-8,luminance:0},purples:{hue:0,saturation:0,luminance:0},magentas:{hue:0,saturation:0,luminance:0}},satGain:1.096,cst:{tone:"film",gamut:"compress",output:"app",white:16,film:{stock:"kodak_portra_400",print:"kodak_portra_endura",exposureEv:0,filmGamma:1,printExposure:1,yFilterShift:0,mFilterShift:0,scanLevels:!0,printGamma:1,preflash:0,couplers:1,colourRolloff:0,negativeScan:!1,grain:1,format:35,halation:1,colour:"stock",grainStock:"",grainSize:1,detail:1,halationSpread:1,anamorphic:1},strength:1},contrast:-24.61,colorGrading:{shadows:{hue:225,saturation:56.6,luminance:0},midtones:{hue:0,saturation:0,luminance:0},highlights:{hue:45,saturation:56.6,luminance:0},global:{hue:0,saturation:0,luminance:0},blending:50,balance:0},curves:{red:[{x:0,y:0},{x:64,y:64},{x:255,y:255}],green:[{x:0,y:0},{x:64,y:64},{x:255,y:255}],blue:[{x:0,y:0},{x:64,y:64},{x:255,y:255}],luma:[{x:0,y:0},{x:64,y:64},{x:128,y:128},{x:200,y:189},{x:255,y:225}]}},logLook:{mistStyle:"black",mistAmount:20,blacks:-50,shadows:-12,polarizer:0,skinProtect:50,toneMapper:"cst",exposure:.25,highlights:-59.95,whites:-1,temperature:3.54,tint:2.29,saturation:27.75,vibrance:-22.8,halationAmount:18,grainAmount:16,grainSize:30,vignetteAmount:-18,hsl:{reds:{hue:0,saturation:10,luminance:0},oranges:{hue:3,saturation:4,luminance:-4},yellows:{hue:-10,saturation:5,luminance:0},greens:{hue:39,saturation:-24,luminance:-10},aquas:{hue:-60,saturation:24,luminance:6},blues:{hue:-5,saturation:-56,luminance:0},purples:{hue:0,saturation:0,luminance:0},magentas:{hue:0,saturation:0,luminance:0}},satGain:.962,cst:{tone:"film",gamut:"compress",output:"app",white:16,film:{stock:"kodak_portra_400",print:"kodak_portra_endura",exposureEv:0,filmGamma:1,printExposure:1,yFilterShift:0,mFilterShift:0,scanLevels:!0,printGamma:1,preflash:0,couplers:1,colourRolloff:0,negativeScan:!1,grain:1,format:35,halation:1,colour:"stock",grainStock:"",grainSize:1,detail:1,halationSpread:1,anamorphic:1},strength:1},contrast:-18.61,colorGrading:{shadows:{hue:221,saturation:53.3,luminance:0},midtones:{hue:0,saturation:0,luminance:0},highlights:{hue:45,saturation:56.6,luminance:0},global:{hue:0,saturation:0,luminance:0},blending:50,balance:0},curves:{red:[{x:0,y:0},{x:64,y:64},{x:255,y:255}],green:[{x:0,y:0},{x:64,y:64},{x:255,y:255}],blue:[{x:0,y:0},{x:64,y:64},{x:255,y:255}],luma:[{x:0,y:0},{x:64,y:64},{x:128,y:128},{x:200,y:194},{x:255,y:237}]}}},"builtin-soft-film-diary":{look:{mistStyle:"black",mistAmount:20,blacks:-50,shadows:-12,polarizer:0,skinProtect:50,toneMapper:"cst",exposure:.32,highlights:-76.46,whites:-1,temperature:-1.28,tint:.43,saturation:-13.49,vibrance:-28.61,halationAmount:18,grainAmount:16,grainSize:30,vignetteAmount:-18,hsl:{reds:{hue:0,saturation:10,luminance:0},oranges:{hue:-3,saturation:4,luminance:-4},yellows:{hue:-10,saturation:5,luminance:0},greens:{hue:-34,saturation:-56,luminance:-10},aquas:{hue:-48,saturation:-58,luminance:6},blues:{hue:-5,saturation:20,luminance:0},purples:{hue:0,saturation:0,luminance:0},magentas:{hue:0,saturation:0,luminance:0}},satGain:1.117,cst:{tone:"film",gamut:"compress",output:"app",white:16,film:{stock:"fujifilm_pro_400h",print:"fujifilm_crystal_archive_typeii",exposureEv:0,filmGamma:1,printExposure:1,yFilterShift:0,mFilterShift:0,scanLevels:!0,printGamma:1,preflash:0,couplers:1,colourRolloff:0,negativeScan:!1,grain:1,format:35,halation:1,colour:"stock",grainStock:"",grainSize:1,detail:1,halationSpread:1,anamorphic:1},strength:1},contrast:-39.9,colorGrading:{shadows:{hue:229,saturation:52.7,luminance:0},midtones:{hue:0,saturation:0,luminance:0},highlights:{hue:70,saturation:20.8,luminance:0},global:{hue:0,saturation:0,luminance:0},blending:50,balance:0},curves:{red:[{x:0,y:6},{x:64,y:64},{x:255,y:255}],green:[{x:0,y:1},{x:64,y:64},{x:255,y:255}],blue:[{x:0,y:0},{x:64,y:64},{x:255,y:255}],luma:[{x:0,y:0},{x:64,y:64},{x:128,y:128},{x:200,y:193},{x:255,y:234}]}},logLook:{mistStyle:"black",mistAmount:20,blacks:-50,shadows:-12,polarizer:0,skinProtect:50,toneMapper:"cst",exposure:.42,highlights:-90.25,whites:-1,temperature:2.82,tint:2.77,saturation:-12.21,vibrance:-1.75,halationAmount:18,grainAmount:16,grainSize:30,vignetteAmount:-18,hsl:{reds:{hue:0,saturation:10,luminance:0},oranges:{hue:-5,saturation:4,luminance:-4},yellows:{hue:-10,saturation:5,luminance:0},greens:{hue:-25,saturation:-21,luminance:-10},aquas:{hue:-60,saturation:-37,luminance:6},blues:{hue:-5,saturation:-11,luminance:0},purples:{hue:0,saturation:0,luminance:0},magentas:{hue:0,saturation:0,luminance:0}},satGain:.953,cst:{tone:"film",gamut:"compress",output:"app",white:16,film:{stock:"fujifilm_pro_400h",print:"fujifilm_crystal_archive_typeii",exposureEv:0,filmGamma:1,printExposure:1,yFilterShift:0,mFilterShift:0,scanLevels:!0,printGamma:1,preflash:0,couplers:1,colourRolloff:0,negativeScan:!1,grain:1,format:35,halation:1,colour:"stock",grainStock:"",grainSize:1,detail:1,halationSpread:1,anamorphic:1},strength:1},contrast:-31.01,colorGrading:{shadows:{hue:248,saturation:43.2,luminance:0},midtones:{hue:0,saturation:0,luminance:0},highlights:{hue:83,saturation:34.1,luminance:0},global:{hue:0,saturation:0,luminance:0},blending:50,balance:0},curves:{red:[{x:0,y:9},{x:64,y:64},{x:255,y:255}],green:[{x:0,y:0},{x:64,y:64},{x:255,y:255}],blue:[{x:0,y:0},{x:64,y:64},{x:255,y:255}],luma:[{x:0,y:0},{x:64,y:64},{x:128,y:128},{x:200,y:188},{x:255,y:222}]}}},"builtin-golden-diary":{look:{mistStyle:"gold",mistAmount:12,polarizer:0,exposure:.02,skinProtect:85,toneMapper:"cst",highlights:-33.3,shadows:27,whites:10,blacks:19.03,temperature:-.86,tint:-1.5,saturation:1.39,vibrance:7.95,clarity:-6,glowAmount:8,halationAmount:12,grainAmount:10,grainSize:26,vignetteAmount:-12,hsl:{reds:{hue:0,saturation:8,luminance:0},oranges:{hue:1,saturation:0,luminance:4},yellows:{hue:-6,saturation:16,luminance:0},greens:{hue:69,saturation:40,luminance:-6},aquas:{hue:12,saturation:40,luminance:-25},blues:{hue:-6,saturation:3,luminance:4},purples:{hue:0,saturation:0,luminance:0},magentas:{hue:0,saturation:0,luminance:0}},satGain:1.009,cst:{tone:"film",gamut:"compress",output:"app",white:16,film:{stock:"kodak_portra_400",print:"kodak_ultra_endura",exposureEv:0,filmGamma:1,printExposure:1,yFilterShift:0,mFilterShift:0,scanLevels:!0,printGamma:1,preflash:0,couplers:1,colourRolloff:0,negativeScan:!1,grain:1,format:35,halation:1,colour:"stock",grainStock:"",grainSize:1,detail:1,halationSpread:1,anamorphic:1},strength:1},contrast:-29.87,colorGrading:{shadows:{hue:136,saturation:55.9,luminance:0},midtones:{hue:0,saturation:0,luminance:0},highlights:{hue:45,saturation:56.6,luminance:0},global:{hue:0,saturation:0,luminance:0},blending:50,balance:0},curves:{red:[{x:0,y:0},{x:64,y:64},{x:255,y:255}],green:[{x:0,y:3},{x:64,y:64},{x:255,y:255}],blue:[{x:0,y:0},{x:64,y:64},{x:255,y:255}],luma:[{x:0,y:6},{x:64,y:66},{x:128,y:128},{x:200,y:199},{x:255,y:251}]}},logLook:{mistStyle:"gold",mistAmount:12,polarizer:0,exposure:.32,skinProtect:85,toneMapper:"cst",highlights:-69.82,shadows:27,whites:10,blacks:-50,temperature:-3.84,tint:-7.97,saturation:15.33,vibrance:-4.07,clarity:-6,glowAmount:8,halationAmount:12,grainAmount:10,grainSize:26,vignetteAmount:-12,hsl:{reds:{hue:0,saturation:8,luminance:0},oranges:{hue:6,saturation:0,luminance:4},yellows:{hue:-6,saturation:16,luminance:0},greens:{hue:54,saturation:40,luminance:-6},aquas:{hue:2,saturation:40,luminance:-25},blues:{hue:-6,saturation:-60,luminance:4},purples:{hue:0,saturation:0,luminance:0},magentas:{hue:0,saturation:0,luminance:0}},satGain:.921,cst:{tone:"film",gamut:"compress",output:"app",white:16,film:{stock:"kodak_portra_400",print:"kodak_ultra_endura",exposureEv:0,filmGamma:1,printExposure:1,yFilterShift:0,mFilterShift:0,scanLevels:!0,printGamma:1,preflash:0,couplers:1,colourRolloff:0,negativeScan:!1,grain:1,format:35,halation:1,colour:"stock",grainStock:"",grainSize:1,detail:1,halationSpread:1,anamorphic:1},strength:1},contrast:-39.44,colorGrading:{shadows:{hue:207,saturation:44.7,luminance:0},midtones:{hue:0,saturation:0,luminance:0},highlights:{hue:43,saturation:55.1,luminance:0},global:{hue:0,saturation:0,luminance:0},blending:50,balance:0},curves:{red:[{x:0,y:10},{x:64,y:64},{x:255,y:255}],green:[{x:0,y:7},{x:64,y:64},{x:255,y:255}],blue:[{x:0,y:0},{x:64,y:64},{x:255,y:255}],luma:[{x:0,y:0},{x:64,y:64},{x:128,y:128},{x:200,y:199},{x:255,y:253}]}}},"builtin-teal-diary":{look:{mistStyle:"black",mistAmount:12,polarizer:0,exposure:.08,skinProtect:50,toneMapper:"cst",highlights:-64.23,shadows:21,whites:4,blacks:23.02,temperature:-8.77,tint:-5.38,saturation:-29.65,vibrance:-40,clarity:-6,glowAmount:8,halationAmount:12,grainAmount:10,grainSize:26,vignetteAmount:-12,hsl:{reds:{hue:0,saturation:8,luminance:0},oranges:{hue:-5,saturation:0,luminance:4},yellows:{hue:-6,saturation:16,luminance:0},greens:{hue:9,saturation:-55,luminance:-6},aquas:{hue:45,saturation:-18,luminance:-25},blues:{hue:-6,saturation:21,luminance:4},purples:{hue:0,saturation:0,luminance:0},magentas:{hue:0,saturation:0,luminance:0}},satGain:.952,cst:{tone:"film",gamut:"compress",output:"app",white:16,film:{stock:"kodak_vision3_250d",print:"kodak_2383",exposureEv:0,filmGamma:1,printExposure:1,yFilterShift:0,mFilterShift:0,scanLevels:!0,printGamma:1,preflash:0,couplers:1,colourRolloff:0,negativeScan:!1,grain:1,format:35,halation:1,colour:"stock",grainStock:"",grainSize:1,detail:1,halationSpread:1,anamorphic:1},strength:1},contrast:-19.65,colorGrading:{shadows:{hue:225,saturation:56.4,luminance:0},midtones:{hue:0,saturation:0,luminance:0},highlights:{hue:112,saturation:13.6,luminance:0},global:{hue:0,saturation:0,luminance:0},blending:50,balance:0},curves:{red:[{x:0,y:0},{x:64,y:64},{x:255,y:255}],green:[{x:0,y:6},{x:64,y:64},{x:255,y:255}],blue:[{x:0,y:12},{x:64,y:64},{x:255,y:255}],luma:[{x:0,y:3},{x:64,y:65},{x:128,y:128},{x:200,y:199},{x:255,y:251}]}},logLook:{mistStyle:"black",mistAmount:12,polarizer:0,exposure:.09,skinProtect:50,toneMapper:"cst",highlights:-63.24,shadows:21,whites:4,blacks:-10.51,temperature:-4.84,tint:-3.25,saturation:-24.61,vibrance:-22.79,clarity:-6,glowAmount:8,halationAmount:12,grainAmount:10,grainSize:26,vignetteAmount:-12,hsl:{reds:{hue:0,saturation:8,luminance:0},oranges:{hue:-2,saturation:0,luminance:4},yellows:{hue:-6,saturation:16,luminance:0},greens:{hue:80,saturation:40,luminance:-6},aquas:{hue:8,saturation:-21,luminance:-25},blues:{hue:-6,saturation:-49,luminance:4},purples:{hue:0,saturation:0,luminance:0},magentas:{hue:0,saturation:0,luminance:0}},satGain:.93,cst:{tone:"film",gamut:"compress",output:"app",white:16,film:{stock:"kodak_vision3_250d",print:"kodak_2383",exposureEv:0,filmGamma:1,printExposure:1,yFilterShift:0,mFilterShift:0,scanLevels:!0,printGamma:1,preflash:0,couplers:1,colourRolloff:0,negativeScan:!1,grain:1,format:35,halation:1,colour:"stock",grainStock:"",grainSize:1,detail:1,halationSpread:1,anamorphic:1},strength:1},contrast:-26.33,colorGrading:{shadows:{hue:229,saturation:53.3,luminance:0},midtones:{hue:0,saturation:0,luminance:0},highlights:{hue:161,saturation:25.6,luminance:0},global:{hue:0,saturation:0,luminance:0},blending:50,balance:0},curves:{red:[{x:0,y:0},{x:64,y:64},{x:255,y:255}],green:[{x:0,y:9},{x:64,y:64},{x:255,y:255}],blue:[{x:0,y:18},{x:64,y:64},{x:255,y:255}],luma:[{x:0,y:0},{x:64,y:64},{x:128,y:128},{x:200,y:195},{x:255,y:242}]}}},"builtin-film-diary-neutral":{look:{mistStyle:"black",mistAmount:20,blacks:-50,shadows:0,polarizer:0,skinProtect:50,toneMapper:"cst",exposure:.25,highlights:-76.32,whites:-1,temperature:-2.52,tint:-.85,saturation:-28.3,vibrance:-12.07,halationAmount:18,grainAmount:16,grainSize:30,vignetteAmount:-18,hsl:{reds:{hue:0,saturation:10,luminance:0},oranges:{hue:-2,saturation:4,luminance:-4},yellows:{hue:-10,saturation:5,luminance:0},greens:{hue:60,saturation:-17,luminance:-10},aquas:{hue:-45,saturation:-14,luminance:6},blues:{hue:-5,saturation:60,luminance:0},purples:{hue:0,saturation:0,luminance:0},magentas:{hue:0,saturation:0,luminance:0}},satGain:1.141,cst:{tone:"film",gamut:"compress",output:"app",white:16,film:{stock:"kodak_vision3_250d",print:"kodak_endura_premier",exposureEv:0,filmGamma:1,printExposure:1,yFilterShift:0,mFilterShift:0,scanLevels:!0,printGamma:1,preflash:0,couplers:1,colourRolloff:0,negativeScan:!1,grain:1,format:35,halation:1,colour:"stock",grainStock:"",grainSize:1,detail:1,halationSpread:1,anamorphic:1},strength:1},contrast:-40,colorGrading:{shadows:{hue:225,saturation:56.6,luminance:0},midtones:{hue:0,saturation:0,luminance:0},highlights:{hue:74,saturation:5.6,luminance:0},global:{hue:0,saturation:0,luminance:0},blending:50,balance:0},curves:{red:[{x:0,y:0},{x:64,y:64},{x:255,y:255}],green:[{x:0,y:1},{x:64,y:64},{x:255,y:255}],blue:[{x:0,y:0},{x:64,y:64},{x:255,y:255}],luma:[{x:0,y:0},{x:64,y:64},{x:128,y:128},{x:200,y:186},{x:255,y:215}]}},logLook:{mistStyle:"black",mistAmount:20,blacks:-41.55,shadows:0,polarizer:0,skinProtect:50,toneMapper:"cst",exposure:.24,highlights:-100,whites:-1,temperature:2.96,tint:-1.43,saturation:-40,vibrance:-10.2,halationAmount:18,grainAmount:16,grainSize:30,vignetteAmount:-18,hsl:{reds:{hue:0,saturation:10,luminance:0},oranges:{hue:-1,saturation:4,luminance:-4},yellows:{hue:-10,saturation:5,luminance:0},greens:{hue:25,saturation:30,luminance:-10},aquas:{hue:-60,saturation:-9,luminance:6},blues:{hue:-5,saturation:-27,luminance:0},purples:{hue:0,saturation:0,luminance:0},magentas:{hue:0,saturation:0,luminance:0}},satGain:.83,cst:{tone:"film",gamut:"compress",output:"app",white:16,film:{stock:"kodak_vision3_250d",print:"kodak_endura_premier",exposureEv:0,filmGamma:1,printExposure:1,yFilterShift:0,mFilterShift:0,scanLevels:!0,printGamma:1,preflash:0,couplers:1,colourRolloff:0,negativeScan:!1,grain:1,format:35,halation:1,colour:"stock",grainStock:"",grainSize:1,detail:1,halationSpread:1,anamorphic:1},strength:1},contrast:-40,colorGrading:{shadows:{hue:263,saturation:40.3,luminance:0},midtones:{hue:0,saturation:0,luminance:0},highlights:{hue:123,saturation:47.8,luminance:0},global:{hue:0,saturation:0,luminance:0},blending:50,balance:0},curves:{red:[{x:0,y:0},{x:64,y:64},{x:255,y:255}],green:[{x:0,y:0},{x:64,y:64},{x:255,y:255}],blue:[{x:0,y:0},{x:64,y:64},{x:255,y:255}],luma:[{x:0,y:0},{x:64,y:64},{x:128,y:128},{x:200,y:187},{x:255,y:218}]}}},"builtin-diary-neutral":{look:{mistStyle:"gold",mistAmount:12,polarizer:0,exposure:.19,skinProtect:50,toneMapper:"cst",highlights:-69.64,shadows:39,whites:10,blacks:-8.61,temperature:-8.06,tint:-1.07,saturation:8.97,vibrance:3.66,clarity:-6,glowAmount:8,halationAmount:12,grainAmount:10,grainSize:26,vignetteAmount:-12,hsl:{reds:{hue:0,saturation:8,luminance:0},oranges:{hue:-9,saturation:0,luminance:4},yellows:{hue:-6,saturation:16,luminance:0},greens:{hue:80,saturation:-15,luminance:-6},aquas:{hue:-6,saturation:-2,luminance:-25},blues:{hue:-6,saturation:51,luminance:4},purples:{hue:0,saturation:0,luminance:0},magentas:{hue:0,saturation:0,luminance:0}},satGain:.934,cst:{tone:"film",gamut:"compress",output:"app",white:16,film:{stock:"fujifilm_pro_400h",print:"kodak_supra_endura",exposureEv:0,filmGamma:1,printExposure:1,yFilterShift:0,mFilterShift:0,scanLevels:!0,printGamma:1,preflash:0,couplers:1,colourRolloff:0,negativeScan:!1,grain:1,format:35,halation:1,colour:"stock",grainStock:"",grainSize:1,detail:1,halationSpread:1,anamorphic:1},strength:1},contrast:-15.34,colorGrading:{shadows:{hue:238,saturation:47.1,luminance:0},midtones:{hue:0,saturation:0,luminance:0},highlights:{hue:179,saturation:34,luminance:0},global:{hue:0,saturation:0,luminance:0},blending:50,balance:0},curves:{red:[{x:0,y:0},{x:64,y:64},{x:255,y:255}],green:[{x:0,y:0},{x:64,y:64},{x:255,y:255}],blue:[{x:0,y:1},{x:64,y:64},{x:255,y:255}],luma:[{x:0,y:0},{x:64,y:64},{x:128,y:128},{x:200,y:186},{x:255,y:215}]}},logLook:{mistStyle:"gold",mistAmount:12,polarizer:0,exposure:.2,skinProtect:50,toneMapper:"cst",highlights:-74.76,shadows:39,whites:10,blacks:-10.2,temperature:-6.22,tint:-2.03,saturation:6.78,vibrance:-2.94,clarity:-6,glowAmount:8,halationAmount:12,grainAmount:10,grainSize:26,vignetteAmount:-12,hsl:{reds:{hue:0,saturation:8,luminance:0},oranges:{hue:-10,saturation:0,luminance:4},yellows:{hue:-6,saturation:16,luminance:0},greens:{hue:80,saturation:40,luminance:-6},aquas:{hue:-2,saturation:26,luminance:-25},blues:{hue:-6,saturation:60,luminance:4},purples:{hue:0,saturation:0,luminance:0},magentas:{hue:0,saturation:0,luminance:0}},satGain:.814,cst:{tone:"film",gamut:"compress",output:"app",white:16,film:{stock:"fujifilm_pro_400h",print:"kodak_supra_endura",exposureEv:0,filmGamma:1,printExposure:1,yFilterShift:0,mFilterShift:0,scanLevels:!0,printGamma:1,preflash:0,couplers:1,colourRolloff:0,negativeScan:!1,grain:1,format:35,halation:1,colour:"stock",grainStock:"",grainSize:1,detail:1,halationSpread:1,anamorphic:1},strength:1},contrast:-11.78,colorGrading:{shadows:{hue:290,saturation:42.4,luminance:0},midtones:{hue:0,saturation:0,luminance:0},highlights:{hue:252,saturation:22.4,luminance:0},global:{hue:0,saturation:0,luminance:0},blending:50,balance:0},curves:{red:[{x:0,y:0},{x:64,y:64},{x:255,y:255}],green:[{x:0,y:0},{x:64,y:64},{x:255,y:255}],blue:[{x:0,y:0},{x:64,y:64},{x:255,y:255}],luma:[{x:0,y:0},{x:64,y:64},{x:128,y:128},{x:200,y:186},{x:255,y:215}]}}}},Vu=[{id:"builtin-ladder-250d-negative",name:"Vision3 250D · Negative",film:{stock:"kodak_vision3_250d",negativeScan:!0}},{id:"builtin-ladder-250d-print-soft",name:"Vision3 250D · Print soft",film:{stock:"kodak_vision3_250d",print:"kodak_2383",printGamma:.9,preflash:.02}},{id:"builtin-ladder-250d-print",name:"Vision3 250D · Print",film:{stock:"kodak_vision3_250d",print:"kodak_2383"}},{id:"builtin-ladder-250d-print-dense",name:"Vision3 250D · Print dense",film:{stock:"kodak_vision3_250d",print:"kodak_2383",printGamma:1.15}},{id:"builtin-ladder-500t-negative",name:"Vision3 500T · Negative",film:{stock:"kodak_vision3_500t",negativeScan:!0}},{id:"builtin-ladder-500t-print",name:"Vision3 500T · Print",film:{stock:"kodak_vision3_500t",print:"kodak_2383"}},{id:"builtin-ladder-portra400-paper",name:"Portra 400 · Paper",film:{stock:"kodak_portra_400",print:"kodak_portra_endura"}},{id:"builtin-ladder-portra400-paper-soft",name:"Portra 400 · Paper soft",film:{stock:"kodak_portra_400",print:"kodak_portra_endura",printGamma:.9,preflash:.02}},{id:"builtin-ladder-pro400h-paper",name:"Pro 400H · Paper",film:{stock:"fujifilm_pro_400h",print:"fujifilm_crystal_archive_typeii"}}],Yu="Genzō",Ku=t=>({toneMapper:"cst",cst:{...$e,tone:"film",film:{...Ue,print:t.negativeScan?Ue.print:t.print??Ue.print,...t}}}),Ju=Vu.map(({id:t,name:e,film:i})=>{const n=Ku(i);return{id:t,name:e,builtIn:!0,category:Yu,look:n,cs2:{look:n}}}),Zu=["Cinematic","Nature","Streets","Travel","Diary","Genzō"],Qu=["curves","curveMode","parametricCurve","lift","contrast","primaries","satGain","satLift","satGamma","brightness"];function da(t){const e={...t};for(const i of Qu)delete e[i];return e}function ec(t,e){return t.cs2?e&&e!=="rec709"&&t.cs2.logLook||t.cs2.look:t.colorScience===2?t.look:null}const M=(t,e,i=0)=>({hue:t,saturation:e,luminance:i}),P=(t,e,i,n=50,o=0)=>({shadows:t,midtones:e,highlights:i,global:M(0,0),blending:n,balance:o}),ae=M(0,0);function B(t){const e={red:Xe(t.red),green:Xe(t.green),blue:Xe(t.blue)},i=[...Array.from({length:16},(o,r)=>r*16),255],n=o=>i.map(r=>{const l=(e.red[r]+e.green[r]+e.blue[r])/3;return{x:r,y:Math.round(Math.min(1,Math.max(0,r/255+e[o][r]-l))*255)}});return{red:n("red"),green:n("green"),blue:n("blue")}}const Ns=[{id:"builtin-soft-glow",name:"Soft Glow",builtIn:!0,category:"Cinematic",look:{mistStyle:"black",mistAmount:25,glowAmount:22,glowRadius:60,glowThreshold:26,highlights:-12,contrast:-5}},{id:"builtin-cine-halation",name:"Cine Halation",builtIn:!0,category:"Cinematic",look:{skinProtect:45,saturation:-10,whites:-20,highlights:-25,mistStyle:"black",mistAmount:25,halationAmount:47,halationRadius:45,halationThreshold:74,glowAmount:18,contrast:14,temperature:4,grainAmount:18,grainSize:30,colorGrading:P(M(195,72,-2),ae,M(38,28,-4),30,46)}},{id:"builtin-portrait-film",name:"Portrait Film",builtIn:!0,category:"Cinematic",look:{temperature:12,tint:3,contrast:-8,highlights:-18,shadows:10,vibrance:4,saturation:-5,colorGrading:P(M(195,7),M(32,13),M(48,17)),hsl:{...D().hsl,reds:{hue:2,saturation:-6,luminance:0},oranges:{hue:0,saturation:9,luminance:7},yellows:{hue:-4,saturation:-8,luminance:0},greens:{hue:-12,saturation:-20,luminance:-2},aquas:{hue:0,saturation:-14,luminance:0},blues:{hue:-4,saturation:-16,luminance:0}},curves:{...D().curves,luma:[{x:0,y:9},{x:64,y:62},{x:192,y:196},{x:255,y:245}]},grainAmount:12,grainSize:25,grainRoughness:50}},{id:"builtin-print-film",name:"Print Film",builtIn:!0,category:"Cinematic",look:{skinProtect:45,mistStyle:"black",mistAmount:20,contrast:21,saturation:-4,blacks:14,halationAmount:35,grainAmount:25,grainRoughness:60,vignetteAmount:-32,colorGrading:P(M(190,50,-5),ae,M(42,28,-2),24,76),curves:{luma:[{x:0,y:14},{x:64,y:58},{x:192,y:202},{x:255,y:245}],red:[{x:0,y:0},{x:255,y:255}],green:[{x:0,y:0},{x:255,y:255}],blue:[{x:0,y:0},{x:255,y:255}]}}},{id:"builtin-teal-orange",name:"Teal & Orange",builtIn:!0,category:"Cinematic",look:{contrast:19,vibrance:9,colorGrading:P(M(185,60,-4),ae,M(32,60,-16),100,-44),hsl:{...D().hsl,oranges:{hue:0,saturation:9,luminance:33},greens:{hue:1,saturation:-20,luminance:-18},blues:{hue:-2,saturation:21,luminance:-5}}}},{id:"builtin-faded-matte",name:"Faded Matte",builtIn:!0,category:"Cinematic",look:{contrast:-12,saturation:-15,grainAmount:20,temperature:1,curves:{luma:[{x:0,y:34},{x:128,y:132},{x:255,y:236}],red:[{x:0,y:0},{x:255,y:255}],green:[{x:0,y:0},{x:255,y:255}],blue:[{x:0,y:0},{x:255,y:255}]}}},{id:"builtin-dreamy-bloom",name:"Dreamy Bloom",builtIn:!0,category:"Cinematic",look:{whites:-28,mistStyle:"white",mistAmount:20,glowAmount:65,glowRadius:80,glowThreshold:10,dehaze:-20,highlights:-14,temperature:6,saturation:-21}},{id:"builtin-night-neon",name:"Night Neon",builtIn:!0,category:"Cinematic",look:{glowAmount:40,glowThreshold:50,halationAmount:38,halationThreshold:55,vibrance:26,temperature:-2,contrast:11,clarity:34}},{id:"builtin-mono-contrast",name:"Mono Contrast",builtIn:!0,category:"Cinematic",look:{saturation:-100,contrast:37,clarity:26,grainAmount:30,vignetteAmount:-40}},{id:"builtin-pastel-forest",name:"Pastel Forest",builtIn:!0,category:"Nature",look:{tint:-1.5,polarizer:25,exposure:.13,temperature:12,toneMapper:"basic",contrast:15.8,highlights:-6,shadows:8,whites:0,blacks:4,saturation:-6,vibrance:14,clarity:-4,halationAmount:6,grainAmount:8,grainSize:22,vignetteAmount:-8,colorGrading:P(M(30,4),M(330,6),M(22,28)),hsl:{...D().hsl,oranges:{hue:0,saturation:6,luminance:4},yellows:{hue:-6,saturation:-15,luminance:0},greens:{hue:-10,saturation:-24,luminance:4},aquas:{hue:0,saturation:-22,luminance:-18},blues:{hue:0,saturation:-14,luminance:-20}},curves:{luma:[{x:0,y:4},{x:16,y:21},{x:64,y:62},{x:128,y:126},{x:200,y:200},{x:255,y:250}],...B({red:[{x:0,y:0},{x:48,y:31},{x:64,y:44},{x:80,y:59},{x:96,y:79},{x:112,y:103},{x:160,y:185},{x:176,y:206},{x:192,y:219},{x:255,y:255}],green:[{x:0,y:0},{x:48,y:31},{x:64,y:44},{x:80,y:59},{x:96,y:78},{x:112,y:103},{x:160,y:185},{x:176,y:206},{x:192,y:219},{x:255,y:255}],blue:[{x:0,y:0},{x:64,y:46},{x:80,y:61},{x:96,y:79},{x:112,y:102},{x:160,y:182},{x:176,y:200},{x:192,y:214},{x:255,y:255}]})}}},{id:"builtin-mist-forest",name:"Mist Forest",builtIn:!0,category:"Nature",look:{tint:3.6,polarizer:25,exposure:.13,temperature:-8,skinProtect:45,toneMapper:"basic",contrast:15.8,highlights:-6,shadows:8,whites:0,blacks:4,saturation:0,vibrance:14,clarity:-4,halationAmount:6,grainAmount:8,grainSize:22,vignetteAmount:-8,colorGrading:P(M(190,16),ae,M(200,8)),hsl:{...D().hsl,oranges:{hue:0,saturation:6,luminance:4},yellows:{hue:-6,saturation:-18,luminance:0},greens:{hue:-10,saturation:-24,luminance:4},aquas:{hue:0,saturation:-22,luminance:-18},blues:{hue:0,saturation:-14,luminance:-20}},curves:{luma:[{x:0,y:4},{x:16,y:21},{x:64,y:62},{x:128,y:126},{x:200,y:200},{x:255,y:250}],...B({red:[{x:0,y:0},{x:48,y:31},{x:64,y:44},{x:80,y:59},{x:96,y:79},{x:112,y:103},{x:160,y:185},{x:176,y:206},{x:192,y:219},{x:255,y:255}],green:[{x:0,y:0},{x:48,y:31},{x:64,y:44},{x:80,y:59},{x:96,y:78},{x:112,y:103},{x:160,y:185},{x:176,y:206},{x:192,y:219},{x:255,y:255}],blue:[{x:0,y:0},{x:64,y:46},{x:80,y:61},{x:96,y:79},{x:112,y:102},{x:160,y:182},{x:176,y:200},{x:192,y:214},{x:255,y:255}]})}}},{id:"builtin-golden-trail",name:"Golden Trail",builtIn:!0,category:"Nature",look:{tint:-1.5,polarizer:25,temperature:10.5,exposure:.23,toneMapper:"basic",contrast:17.8,highlights:-14,shadows:6,whites:12,blacks:-6,saturation:-14,vibrance:-8,clarity:12,dehaze:6,grainAmount:6,vignetteAmount:-22,colorGrading:P(M(185,12),M(30,8),M(40,40)),hsl:{...D().hsl,oranges:{hue:0,saturation:10,luminance:0},yellows:{hue:-10,saturation:-7,luminance:-15},greens:{hue:-20,saturation:-30,luminance:-28},aquas:{hue:0,saturation:10,luminance:-30},blues:{hue:0,saturation:-10,luminance:-24}},curves:{luma:[{x:0,y:4},{x:16,y:17},{x:60,y:48},{x:128,y:120},{x:200,y:205},{x:255,y:250}],...B({red:[{x:0,y:2},{x:48,y:36},{x:64,y:50},{x:80,y:68},{x:96,y:90},{x:144,y:168},{x:160,y:190},{x:176,y:207},{x:192,y:220},{x:224,y:239},{x:255,y:255}],green:[{x:0,y:0},{x:48,y:34},{x:64,y:47},{x:80,y:64},{x:96,y:85},{x:144,y:165},{x:160,y:186},{x:176,y:202},{x:255,y:255}],blue:[{x:0,y:3},{x:64,y:49},{x:80,y:64},{x:96,y:83},{x:112,y:106},{x:144,y:156},{x:160,y:177},{x:176,y:194},{x:255,y:255}]})}}},{id:"builtin-slate-trail",name:"Slate Trail",builtIn:!0,category:"Nature",look:{tint:-3.6,polarizer:25,temperature:-6,skinProtect:45,exposure:.23,toneMapper:"basic",contrast:17.8,highlights:-14,shadows:3,whites:15,blacks:-6,saturation:-14,vibrance:4,clarity:12,dehaze:6,grainAmount:6,vignetteAmount:-22,colorGrading:P(M(200,24),M(30,4),M(40,12)),hsl:{...D().hsl,oranges:{hue:0,saturation:10,luminance:0},yellows:{hue:-10,saturation:-13,luminance:-15},greens:{hue:-20,saturation:-36,luminance:-28},aquas:{hue:0,saturation:10,luminance:-30},blues:{hue:0,saturation:-10,luminance:-24}},curves:{luma:[{x:0,y:4},{x:16,y:17},{x:60,y:48},{x:128,y:120},{x:200,y:205},{x:255,y:250}],...B({red:[{x:0,y:2},{x:48,y:36},{x:64,y:50},{x:80,y:68},{x:96,y:90},{x:144,y:168},{x:160,y:190},{x:176,y:207},{x:192,y:220},{x:224,y:239},{x:255,y:255}],green:[{x:0,y:0},{x:48,y:34},{x:64,y:47},{x:80,y:64},{x:96,y:85},{x:144,y:165},{x:160,y:186},{x:176,y:202},{x:255,y:255}],blue:[{x:0,y:3},{x:64,y:49},{x:80,y:64},{x:96,y:83},{x:112,y:106},{x:144,y:156},{x:160,y:177},{x:176,y:194},{x:255,y:255}]})}}},{id:"builtin-amber-wild",name:"Amber Wild",builtIn:!0,category:"Nature",look:{polarizer:25,tint:6.6,toneMapper:"basic",exposure:.13,contrast:17.8,highlights:7,shadows:3,whites:16,blacks:-10,temperature:-5,saturation:16,vibrance:20,clarity:12,structure:14,dehaze:14,grainAmount:6,vignetteAmount:-24,colorGrading:P(M(185,60),M(200,6),M(36,12)),hsl:{...D().hsl,oranges:{hue:0,saturation:8,luminance:0},yellows:{hue:-12,saturation:-11,luminance:-6},greens:{hue:-10,saturation:0,luminance:-20},aquas:{hue:-6,saturation:-14,luminance:-8},blues:{hue:-4,saturation:-5,luminance:-40}},curves:{luma:[{x:0,y:4},{x:16,y:18},{x:60,y:46},{x:128,y:118},{x:200,y:200},{x:255,y:250}],...B({red:[{x:0,y:10},{x:64,y:56},{x:80,y:71},{x:96,y:93},{x:144,y:171},{x:160,y:192},{x:176,y:208},{x:192,y:221},{x:255,y:255}],green:[{x:0,y:0},{x:64,y:54},{x:80,y:70},{x:96,y:90},{x:144,y:171},{x:160,y:195},{x:176,y:212},{x:192,y:224},{x:255,y:255}],blue:[{x:0,y:0},{x:32,y:30},{x:80,y:71},{x:96,y:89},{x:112,y:111},{x:144,y:164},{x:160,y:188},{x:176,y:206},{x:192,y:219},{x:255,y:255}]})}}},{id:"builtin-blue-wild",name:"Blue Wild",builtIn:!0,category:"Nature",look:{polarizer:25,tint:.9,toneMapper:"basic",exposure:.13,contrast:17.8,highlights:7,shadows:3,whites:16,blacks:-10,temperature:-25,saturation:-16,vibrance:20,clarity:12,structure:14,dehaze:14,grainAmount:6,vignetteAmount:-24,colorGrading:P(M(185,60),M(200,6),M(36,12)),hsl:{...D().hsl,oranges:{hue:0,saturation:8,luminance:0},yellows:{hue:-12,saturation:-11,luminance:-6},greens:{hue:-10,saturation:-3,luminance:-20},aquas:{hue:-6,saturation:-14,luminance:-8},blues:{hue:-4,saturation:4,luminance:-40}},curves:{luma:[{x:0,y:4},{x:16,y:18},{x:60,y:46},{x:128,y:118},{x:200,y:200},{x:255,y:250}],...B({red:[{x:0,y:10},{x:64,y:56},{x:80,y:71},{x:96,y:93},{x:144,y:171},{x:160,y:192},{x:176,y:208},{x:192,y:221},{x:255,y:255}],green:[{x:0,y:0},{x:64,y:54},{x:80,y:70},{x:96,y:90},{x:144,y:171},{x:160,y:195},{x:176,y:212},{x:192,y:224},{x:255,y:255}],blue:[{x:0,y:0},{x:32,y:30},{x:80,y:71},{x:96,y:89},{x:112,y:111},{x:144,y:164},{x:160,y:188},{x:176,y:206},{x:192,y:219},{x:255,y:255}]})}}},{id:"builtin-amber-street",name:"Amber Street",builtIn:!0,category:"Streets",look:{vibrance:2.5,temperature:14.4,tint:7.6,skinProtect:50,exposure:-.32,contrast:12.8,highlights:-7,whites:10,shadows:5,blacks:10,saturation:-47,grainAmount:20,vignetteAmount:-35,polarizer:40,mistAmount:25,mistStyle:"black",colorGrading:P(M(210,10),M(60,10),M(45,8)),hsl:{...D().hsl,oranges:{hue:0,saturation:5,luminance:0},yellows:{hue:-12,saturation:-25,luminance:6},greens:{hue:-25,saturation:-35,luminance:22},aquas:{hue:0,saturation:-35,luminance:-54},blues:{hue:0,saturation:-16,luminance:-42}},curves:{luma:[{x:0,y:4},{x:16,y:19},{x:64,y:53},{x:192,y:210},{x:255,y:250}],...B({red:[{x:0,y:11},{x:64,y:60},{x:80,y:75},{x:96,y:91},{x:112,y:110},{x:128,y:133},{x:160,y:184},{x:176,y:206},{x:192,y:223},{x:208,y:234},{x:255,y:255}],green:[{x:0,y:10},{x:48,y:50},{x:96,y:97},{x:112,y:116},{x:128,y:138},{x:160,y:189},{x:176,y:210},{x:192,y:225},{x:208,y:235},{x:255,y:255}],blue:[{x:0,y:6},{x:64,y:58},{x:96,y:88},{x:112,y:106},{x:128,y:129},{x:160,y:183},{x:176,y:206},{x:192,y:220},{x:255,y:255}]})}}},{id:"builtin-concrete-street",name:"Concrete Street",builtIn:!0,category:"Streets",look:{vibrance:-5,temperature:-12,tint:4,skinProtect:50,exposure:-.17,contrast:12.8,highlights:-4,whites:10,shadows:5,blacks:10,saturation:-69,grainAmount:20,vignetteAmount:-35,polarizer:40,mistAmount:25,mistStyle:"black",colorGrading:P(M(210,10),M(60,10),M(45,8)),hsl:{...D().hsl,oranges:{hue:0,saturation:5,luminance:0},yellows:{hue:-12,saturation:-25,luminance:6},greens:{hue:-25,saturation:-35,luminance:22},aquas:{hue:0,saturation:-35,luminance:-54},blues:{hue:0,saturation:-40,luminance:-54}},curves:{luma:[{x:0,y:4},{x:16,y:19},{x:64,y:53},{x:192,y:210},{x:255,y:250}],...B({red:[{x:0,y:11},{x:64,y:60},{x:80,y:75},{x:96,y:91},{x:112,y:110},{x:128,y:133},{x:160,y:184},{x:176,y:206},{x:192,y:223},{x:208,y:234},{x:255,y:255}],green:[{x:0,y:10},{x:48,y:50},{x:96,y:97},{x:112,y:116},{x:128,y:138},{x:160,y:189},{x:176,y:210},{x:192,y:225},{x:208,y:235},{x:255,y:255}],blue:[{x:0,y:6},{x:64,y:58},{x:96,y:88},{x:112,y:106},{x:128,y:129},{x:160,y:183},{x:176,y:206},{x:192,y:220},{x:255,y:255}]})}}},{id:"builtin-sodium-street",name:"Sodium Street",builtIn:!0,category:"Streets",look:{mistAmount:0,polarizer:0,vibrance:-7.5,tint:6.6,exposure:.02,contrast:-8.2,highlights:-24,whites:-10,saturation:-19,temperature:20,grainAmount:15,colorGrading:P(M(175,20),ae,M(42,60)),hsl:{...D().hsl,oranges:{hue:0,saturation:8,luminance:4},yellows:{hue:-10,saturation:-17,luminance:8},greens:{hue:-20,saturation:-20,luminance:15},aquas:{hue:0,saturation:-10,luminance:0},blues:{hue:-10,saturation:-12,luminance:0}},curves:{luma:[{x:0,y:4},{x:16,y:18},{x:64,y:55},{x:192,y:198},{x:255,y:250}],...B({red:[{x:0,y:9},{x:16,y:27},{x:32,y:43},{x:96,y:95},{x:144,y:142},{x:176,y:179},{x:208,y:221},{x:224,y:237},{x:240,y:247},{x:255,y:255}],green:[{x:0,y:0},{x:16,y:20},{x:80,y:85},{x:144,y:143},{x:160,y:163},{x:192,y:211},{x:208,y:229},{x:224,y:240},{x:255,y:255}],blue:[{x:0,y:0},{x:32,y:36},{x:80,y:83},{x:128,y:122},{x:144,y:140},{x:160,y:164},{x:176,y:192},{x:192,y:215},{x:208,y:230},{x:224,y:240},{x:255,y:255}]})}}},{id:"builtin-steel-street",name:"Steel Street",builtIn:!0,category:"Streets",look:{blacks:-3,mistAmount:0,polarizer:0,vibrance:-10,tint:-.6,exposure:.1,contrast:-11,highlights:-18,whites:-4,saturation:-21,temperature:6,grainAmount:15,colorGrading:P(M(175,20),ae,M(42,60)),hsl:{...D().hsl,oranges:{hue:0,saturation:8,luminance:4},yellows:{hue:-10,saturation:-20,luminance:8},greens:{hue:-20,saturation:-20,luminance:15},aquas:{hue:0,saturation:-10,luminance:0},blues:{hue:-10,saturation:-12,luminance:0}},curves:{luma:[{x:0,y:4},{x:16,y:18},{x:64,y:55},{x:192,y:198},{x:255,y:250}],...B({red:[{x:0,y:9},{x:16,y:27},{x:32,y:43},{x:96,y:95},{x:144,y:142},{x:176,y:179},{x:208,y:221},{x:224,y:237},{x:240,y:247},{x:255,y:255}],green:[{x:0,y:0},{x:16,y:20},{x:80,y:85},{x:144,y:143},{x:160,y:163},{x:192,y:211},{x:208,y:229},{x:224,y:240},{x:255,y:255}],blue:[{x:0,y:0},{x:32,y:36},{x:80,y:83},{x:128,y:122},{x:144,y:140},{x:160,y:164},{x:176,y:192},{x:192,y:215},{x:208,y:230},{x:224,y:240},{x:255,y:255}]})}}},{id:"builtin-soft-editorial",name:"Soft Editorial",builtIn:!0,category:"Streets",look:{mistAmount:0,polarizer:0,tint:6,temperature:12,exposure:-.3,toneMapper:"basic",contrast:-18.2,highlights:-24,shadows:12,whites:-25,blacks:8,saturation:-23,vibrance:5,clarity:6,grainAmount:8,vignetteAmount:-12,colorGrading:P(M(200,14),ae,M(38,14)),hsl:{...D().hsl,reds:{hue:0,saturation:-15,luminance:0},oranges:{hue:0,saturation:-12,luminance:0},yellows:{hue:-10,saturation:-29,luminance:-6},greens:{hue:-15,saturation:-45,luminance:-15},aquas:{hue:0,saturation:-30,luminance:-10},blues:{hue:0,saturation:-25,luminance:-20}},curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:12},{x:48,y:37},{x:64,y:48},{x:80,y:61},{x:96,y:77},{x:112,y:97},{x:160,y:172},{x:176,y:193},{x:192,y:211},{x:208,y:224},{x:255,y:255}],green:[{x:0,y:10},{x:48,y:39},{x:64,y:51},{x:80,y:64},{x:96,y:81},{x:112,y:102},{x:160,y:173},{x:176,y:194},{x:192,y:211},{x:208,y:224},{x:255,y:255}],blue:[{x:0,y:8},{x:64,y:50},{x:80,y:63},{x:96,y:79},{x:112,y:98},{x:160,y:166},{x:176,y:187},{x:192,y:205},{x:224,y:232},{x:255,y:255}]}}},{id:"builtin-cool-editorial",name:"Cool Editorial",builtIn:!0,category:"Streets",look:{mistAmount:0,polarizer:0,tint:6,temperature:-4.5,exposure:-.12,toneMapper:"basic",contrast:-31,highlights:-30,shadows:6,whites:-25,blacks:8,saturation:-33,vibrance:-12,clarity:6,grainAmount:8,vignetteAmount:-12,colorGrading:P(M(200,14),ae,M(38,14)),hsl:{...D().hsl,reds:{hue:0,saturation:-15,luminance:0},oranges:{hue:0,saturation:-12,luminance:0},yellows:{hue:-10,saturation:-29,luminance:-6},greens:{hue:-15,saturation:-45,luminance:-15},aquas:{hue:0,saturation:-30,luminance:-10},blues:{hue:0,saturation:-37,luminance:-20}},curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:12},{x:48,y:37},{x:64,y:48},{x:80,y:61},{x:96,y:77},{x:112,y:97},{x:160,y:172},{x:176,y:193},{x:192,y:211},{x:208,y:224},{x:255,y:255}],green:[{x:0,y:10},{x:48,y:39},{x:64,y:51},{x:80,y:64},{x:96,y:81},{x:112,y:102},{x:160,y:173},{x:176,y:194},{x:192,y:211},{x:208,y:224},{x:255,y:255}],blue:[{x:0,y:8},{x:64,y:50},{x:80,y:63},{x:96,y:79},{x:112,y:98},{x:160,y:166},{x:176,y:187},{x:192,y:205},{x:224,y:232},{x:255,y:255}]}}},{id:"builtin-metro-day",name:"Metro Day",builtIn:!0,category:"Streets",look:{mistAmount:0,polarizer:25,vibrance:-10,tint:6,exposure:.15,contrast:-8.2,highlights:-18,whites:-4,saturation:-11,temperature:12,grainAmount:15,colorGrading:P(M(175,20),ae,M(42,60)),hsl:{...D().hsl,oranges:{hue:0,saturation:8,luminance:4},yellows:{hue:-10,saturation:-20,luminance:8},greens:{hue:-20,saturation:-20,luminance:15},aquas:{hue:0,saturation:-10,luminance:0},blues:{hue:-10,saturation:-12,luminance:0}},curves:{luma:[{x:0,y:4},{x:16,y:18},{x:64,y:55},{x:192,y:198},{x:255,y:250}],...B({red:[{x:0,y:9},{x:16,y:27},{x:32,y:43},{x:96,y:95},{x:144,y:142},{x:176,y:179},{x:208,y:221},{x:224,y:237},{x:240,y:247},{x:255,y:255}],green:[{x:0,y:0},{x:16,y:20},{x:80,y:85},{x:144,y:143},{x:160,y:163},{x:192,y:211},{x:208,y:229},{x:224,y:240},{x:255,y:255}],blue:[{x:0,y:0},{x:32,y:36},{x:80,y:83},{x:128,y:122},{x:144,y:140},{x:160,y:164},{x:176,y:192},{x:192,y:215},{x:208,y:230},{x:224,y:240},{x:255,y:255}]})}}},{id:"builtin-metro-night",name:"Metro Night",builtIn:!0,category:"Streets",look:{shadows:-2,blacks:-10,mistStyle:"black",mistAmount:12,polarizer:0,vibrance:-5,tint:3,exposure:-.15,contrast:8,highlights:-10,whites:5,saturation:-4,temperature:12,grainAmount:15,colorGrading:P(M(175,20),ae,M(42,60)),hsl:{...D().hsl,oranges:{hue:0,saturation:8,luminance:4},yellows:{hue:-10,saturation:-20,luminance:8},greens:{hue:-20,saturation:-20,luminance:15},aquas:{hue:0,saturation:-10,luminance:0},blues:{hue:-10,saturation:-12,luminance:0}},curves:{luma:[{x:0,y:4},{x:16,y:18},{x:64,y:55},{x:192,y:198},{x:255,y:250}],...B({red:[{x:0,y:9},{x:16,y:27},{x:32,y:43},{x:96,y:95},{x:144,y:142},{x:176,y:179},{x:208,y:221},{x:224,y:237},{x:240,y:247},{x:255,y:255}],green:[{x:0,y:0},{x:16,y:20},{x:80,y:85},{x:144,y:143},{x:160,y:163},{x:192,y:211},{x:208,y:229},{x:224,y:240},{x:255,y:255}],blue:[{x:0,y:0},{x:32,y:36},{x:80,y:83},{x:128,y:122},{x:144,y:140},{x:160,y:164},{x:176,y:192},{x:192,y:215},{x:208,y:230},{x:224,y:240},{x:255,y:255}]})}}},{id:"builtin-golden-voyage",name:"Golden Voyage",builtIn:!0,category:"Travel",look:{blacks:-14,polarizer:30,tint:7.6,temperature:18.4,exposure:.4,contrast:-9.2,highlights:-25,shadows:35,whites:10,vibrance:-7.5,saturation:-26,clarity:12,dehaze:8,vignetteAmount:-10,colorGrading:P(M(345,22),M(30,12),M(160,8)),hsl:{...D().hsl,reds:{hue:0,saturation:20,luminance:0},oranges:{hue:0,saturation:18,luminance:0},yellows:{hue:0,saturation:24,luminance:0},greens:{hue:-15,saturation:-55,luminance:-10},aquas:{hue:0,saturation:-5,luminance:-40},blues:{hue:-6,saturation:2,luminance:0}},curves:{luma:[{x:0,y:4},{x:16,y:25},{x:64,y:64},{x:192,y:200},{x:255,y:255}],...B({red:[{x:0,y:19},{x:32,y:62},{x:48,y:81},{x:160,y:191},{x:192,y:225},{x:208,y:238},{x:224,y:247},{x:240,y:253},{x:255,y:255}],green:[{x:0,y:24},{x:48,y:73},{x:96,y:127},{x:144,y:175},{x:176,y:215},{x:192,y:233},{x:208,y:244},{x:240,y:255},{x:255,y:255}],blue:[{x:0,y:16},{x:80,y:108},{x:128,y:155},{x:144,y:173},{x:176,y:216},{x:192,y:233},{x:208,y:244},{x:240,y:255},{x:255,y:255}]})}}},{id:"builtin-blue-voyage",name:"Blue Voyage",builtIn:!0,category:"Travel",look:{blacks:-14,polarizer:30,tint:7.6,temperature:-4,skinProtect:45,exposure:.4,contrast:-9.2,highlights:-25,shadows:32,whites:10,vibrance:12.5,saturation:-10,clarity:12,dehaze:8,vignetteAmount:-10,colorGrading:P(M(205,28),M(30,4),M(40,10)),hsl:{...D().hsl,reds:{hue:0,saturation:20,luminance:0},oranges:{hue:0,saturation:18,luminance:0},yellows:{hue:0,saturation:24,luminance:0},greens:{hue:-15,saturation:-43,luminance:-10},aquas:{hue:0,saturation:-5,luminance:-40},blues:{hue:-6,saturation:2,luminance:0}},curves:{luma:[{x:0,y:4},{x:16,y:25},{x:64,y:64},{x:192,y:200},{x:255,y:255}],...B({red:[{x:0,y:19},{x:32,y:62},{x:48,y:81},{x:160,y:191},{x:192,y:225},{x:208,y:238},{x:224,y:247},{x:240,y:253},{x:255,y:255}],green:[{x:0,y:24},{x:48,y:73},{x:96,y:127},{x:144,y:175},{x:176,y:215},{x:192,y:233},{x:208,y:244},{x:240,y:255},{x:255,y:255}],blue:[{x:0,y:16},{x:80,y:108},{x:128,y:155},{x:144,y:173},{x:176,y:216},{x:192,y:233},{x:208,y:244},{x:240,y:255},{x:255,y:255}]})}}},{id:"builtin-sunlit-escape",name:"Sunlit Escape",builtIn:!0,category:"Travel",look:{polarizer:30,toneMapper:"basic",exposure:.08,contrast:-6.2,highlights:-34,shadows:32,whites:8,blacks:-10,temperature:20,tint:8,saturation:-18,vibrance:-11.5,clarity:14,dehaze:8,sharpness:10,vignetteAmount:-12,colorGrading:P(M(50,4),ae,M(215,6)),hsl:{...D().hsl,reds:{hue:0,saturation:6,luminance:0},oranges:{hue:0,saturation:-4,luminance:6},yellows:{hue:-8,saturation:14,luminance:2},greens:{hue:-15,saturation:12,luminance:6},aquas:{hue:-4,saturation:2,luminance:-25},blues:{hue:-8,saturation:-6,luminance:-28}},curves:{luma:[{x:0,y:4},{x:16,y:18},{x:32,y:30},{x:128,y:124},{x:200,y:220},{x:240,y:252},{x:255,y:255}],...B({red:[{x:0,y:10},{x:16,y:30},{x:32,y:48},{x:48,y:62},{x:96,y:99},{x:128,y:131},{x:208,y:219},{x:224,y:234},{x:255,y:255}],green:[{x:0,y:10},{x:80,y:94},{x:128,y:139},{x:160,y:174},{x:192,y:211},{x:208,y:226},{x:224,y:237},{x:255,y:255}],blue:[{x:0,y:10},{x:80,y:97},{x:128,y:138},{x:144,y:153},{x:192,y:209},{x:208,y:223},{x:255,y:255}]})}}},{id:"builtin-azure-escape",name:"Azure Escape",builtIn:!0,category:"Travel",look:{polarizer:30,toneMapper:"basic",exposure:.08,contrast:-6.2,highlights:-34,shadows:44,whites:8,blacks:-4,temperature:-3,skinProtect:45,tint:3,saturation:2,vibrance:-11.5,clarity:14,dehaze:8,sharpness:10,vignetteAmount:-12,colorGrading:P(M(200,24),ae,M(210,8)),hsl:{...D().hsl,reds:{hue:0,saturation:6,luminance:0},oranges:{hue:0,saturation:-4,luminance:6},yellows:{hue:-8,saturation:26,luminance:2},greens:{hue:-15,saturation:12,luminance:6},aquas:{hue:-4,saturation:2,luminance:-25},blues:{hue:-8,saturation:-6,luminance:-28}},curves:{luma:[{x:0,y:4},{x:16,y:18},{x:32,y:30},{x:128,y:124},{x:200,y:220},{x:240,y:252},{x:255,y:255}],...B({red:[{x:0,y:10},{x:16,y:30},{x:32,y:48},{x:48,y:62},{x:96,y:99},{x:128,y:131},{x:208,y:219},{x:224,y:234},{x:255,y:255}],green:[{x:0,y:10},{x:80,y:94},{x:128,y:139},{x:160,y:174},{x:192,y:211},{x:208,y:226},{x:224,y:237},{x:255,y:255}],blue:[{x:0,y:10},{x:80,y:97},{x:128,y:138},{x:144,y:153},{x:192,y:209},{x:208,y:223},{x:255,y:255}]})}}},{id:"builtin-golden-coast",name:"Golden Coast",builtIn:!0,category:"Travel",look:{tint:-3,polarizer:30,temperature:13.4,exposure:-.02,skinProtect:50,toneMapper:"basic",contrast:17.8,highlights:2,shadows:36,whites:2,blacks:-2,vibrance:0,saturation:0,clarity:4,sharpness:8,halationAmount:14,grainAmount:12,grainSize:30,vignetteAmount:-18,colorGrading:P(M(195,4),M(30,6),M(40,30),60),hsl:{...D().hsl,oranges:{hue:0,saturation:-6,luminance:0},yellows:{hue:-8,saturation:-3,luminance:0},greens:{hue:-18,saturation:-30,luminance:-6},aquas:{hue:0,saturation:8,luminance:-28},blues:{hue:0,saturation:15,luminance:-30}},curves:{luma:[{x:0,y:4},{x:16,y:18},{x:48,y:43},{x:128,y:122},{x:200,y:200},{x:255,y:250}],...B({red:[{x:0,y:1},{x:64,y:46},{x:80,y:59},{x:96,y:76},{x:112,y:98},{x:176,y:207},{x:192,y:229},{x:208,y:238},{x:255,y:255}],green:[{x:0,y:0},{x:80,y:55},{x:96,y:70},{x:112,y:91},{x:176,y:200},{x:192,y:218},{x:208,y:230},{x:255,y:255}],blue:[{x:0,y:5},{x:32,y:29},{x:80,y:61},{x:96,y:74},{x:112,y:92},{x:128,y:115},{x:160,y:167},{x:176,y:189},{x:192,y:207},{x:255,y:255}]})}}},{id:"builtin-teal-coast",name:"Teal Coast",builtIn:!0,category:"Travel",look:{polarizer:30,temperature:-7,exposure:-.1,skinProtect:50,toneMapper:"basic",contrast:17.8,highlights:2,shadows:12,whites:-4,blacks:-2,vibrance:2.5,saturation:0,clarity:4,sharpness:8,halationAmount:14,grainAmount:12,grainSize:30,vignetteAmount:-18,colorGrading:P(M(195,4),M(30,6),M(40,30),60),hsl:{...D().hsl,oranges:{hue:0,saturation:-6,luminance:0},yellows:{hue:-8,saturation:-3,luminance:0},greens:{hue:-18,saturation:-30,luminance:-6},aquas:{hue:0,saturation:8,luminance:-28},blues:{hue:0,saturation:15,luminance:-30}},curves:{luma:[{x:0,y:4},{x:16,y:18},{x:48,y:43},{x:128,y:122},{x:200,y:200},{x:255,y:250}],...B({red:[{x:0,y:1},{x:64,y:46},{x:80,y:59},{x:96,y:76},{x:112,y:98},{x:176,y:207},{x:192,y:229},{x:208,y:238},{x:255,y:255}],green:[{x:0,y:0},{x:80,y:55},{x:96,y:70},{x:112,y:91},{x:176,y:200},{x:192,y:218},{x:208,y:230},{x:255,y:255}],blue:[{x:0,y:5},{x:32,y:29},{x:80,y:61},{x:96,y:74},{x:112,y:92},{x:128,y:115},{x:160,y:167},{x:176,y:189},{x:192,y:207},{x:255,y:255}]})}}},{id:"builtin-warm-wanderer",name:"Warm Wanderer",builtIn:!0,category:"Travel",look:{exposure:-.1,polarizer:15,skinProtect:50,contrast:19.8,highlights:-24,shadows:4,whites:-8,blacks:-6,temperature:12,tint:5.6,vibrance:8.5,saturation:-6,clarity:6,grainAmount:4,vignetteAmount:-8,colorGrading:P(M(35,8),M(38,6),M(45,10)),hsl:{...D().hsl,reds:{hue:0,saturation:0,luminance:-6},oranges:{hue:0,saturation:6,luminance:0},yellows:{hue:-6,saturation:8,luminance:0},greens:{hue:-12,saturation:-12,luminance:-12},aquas:{hue:-4,saturation:0,luminance:-6},blues:{hue:-8,saturation:6,luminance:-8}},curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:2},{x:32,y:41},{x:96,y:105},{x:112,y:124},{x:160,y:193},{x:176,y:208},{x:192,y:220},{x:208,y:227},{x:240,y:238},{x:255,y:241}],green:[{x:0,y:5},{x:32,y:46},{x:80,y:103},{x:128,y:171},{x:144,y:192},{x:160,y:206},{x:176,y:217},{x:192,y:224},{x:240,y:238},{x:255,y:241}],blue:[{x:0,y:7},{x:32,y:45},{x:64,y:80},{x:80,y:101},{x:128,y:172},{x:144,y:192},{x:160,y:205},{x:176,y:215},{x:208,y:227},{x:255,y:241}]}}},{id:"builtin-clean-wanderer",name:"Clean Wanderer",builtIn:!0,category:"Travel",look:{exposure:-.1,polarizer:30,skinProtect:50,contrast:19.8,highlights:-24,shadows:16,whites:-8,blacks:-6,temperature:2,tint:2,vibrance:22,saturation:-11,clarity:6,grainAmount:4,vignetteAmount:-8,colorGrading:P(M(35,8),M(38,6),M(45,10)),hsl:{...D().hsl,reds:{hue:0,saturation:0,luminance:-6},oranges:{hue:0,saturation:6,luminance:0},yellows:{hue:-6,saturation:-4,luminance:0},greens:{hue:-12,saturation:-12,luminance:-12},aquas:{hue:-4,saturation:0,luminance:-6},blues:{hue:-8,saturation:6,luminance:-8}},curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:2},{x:32,y:41},{x:96,y:105},{x:112,y:124},{x:160,y:193},{x:176,y:208},{x:192,y:220},{x:208,y:227},{x:240,y:238},{x:255,y:241}],green:[{x:0,y:5},{x:32,y:46},{x:80,y:103},{x:128,y:171},{x:144,y:192},{x:160,y:206},{x:176,y:217},{x:192,y:224},{x:240,y:238},{x:255,y:241}],blue:[{x:0,y:7},{x:32,y:45},{x:64,y:80},{x:80,y:101},{x:128,y:172},{x:144,y:192},{x:160,y:205},{x:176,y:215},{x:208,y:227},{x:255,y:241}]}}},{id:"builtin-bright-journey",name:"Bright Journey",builtIn:!0,category:"Travel",look:{polarizer:30,toneMapper:"basic",exposure:.13,contrast:-6.2,highlights:-34,shadows:56,whites:17,blacks:-4,temperature:14.4,tint:8,saturation:-2,vibrance:-11.5,clarity:14,dehaze:8,sharpness:10,vignetteAmount:-12,colorGrading:P(M(50,4),ae,M(215,6)),hsl:{...D().hsl,reds:{hue:0,saturation:6,luminance:0},oranges:{hue:0,saturation:-4,luminance:6},yellows:{hue:-8,saturation:14,luminance:2},greens:{hue:-15,saturation:12,luminance:6},aquas:{hue:-4,saturation:2,luminance:-25},blues:{hue:-8,saturation:-6,luminance:-28}},curves:{luma:[{x:0,y:4},{x:16,y:18},{x:32,y:30},{x:128,y:124},{x:200,y:220},{x:240,y:252},{x:255,y:255}],...B({red:[{x:0,y:10},{x:16,y:30},{x:32,y:48},{x:48,y:62},{x:96,y:99},{x:128,y:131},{x:208,y:219},{x:224,y:234},{x:255,y:255}],green:[{x:0,y:10},{x:80,y:94},{x:128,y:139},{x:160,y:174},{x:192,y:211},{x:208,y:226},{x:224,y:237},{x:255,y:255}],blue:[{x:0,y:10},{x:80,y:97},{x:128,y:138},{x:144,y:153},{x:192,y:209},{x:208,y:223},{x:255,y:255}]})}}},{id:"builtin-moody-journey",name:"Moody Journey",builtIn:!0,category:"Travel",look:{mistStyle:"black",mistAmount:20,polarizer:0,toneMapper:"basic",exposure:-.12,contrast:-6.2,highlights:-34,shadows:41,whites:14,blacks:-4,temperature:14.4,tint:4,saturation:2,vibrance:-11.5,clarity:14,dehaze:8,sharpness:10,vignetteAmount:-12,colorGrading:P(M(50,4),ae,M(215,6)),hsl:{...D().hsl,reds:{hue:0,saturation:6,luminance:0},oranges:{hue:0,saturation:-4,luminance:6},yellows:{hue:-8,saturation:14,luminance:2},greens:{hue:-15,saturation:12,luminance:6},aquas:{hue:-4,saturation:2,luminance:-25},blues:{hue:-8,saturation:-6,luminance:-28}},curves:{luma:[{x:0,y:4},{x:16,y:18},{x:32,y:30},{x:128,y:124},{x:200,y:220},{x:240,y:252},{x:255,y:255}],...B({red:[{x:0,y:10},{x:16,y:30},{x:32,y:48},{x:48,y:62},{x:96,y:99},{x:128,y:131},{x:208,y:219},{x:224,y:234},{x:255,y:255}],green:[{x:0,y:10},{x:80,y:94},{x:128,y:139},{x:160,y:174},{x:192,y:211},{x:208,y:226},{x:224,y:237},{x:255,y:255}],blue:[{x:0,y:10},{x:80,y:97},{x:128,y:138},{x:144,y:153},{x:192,y:209},{x:208,y:223},{x:255,y:255}]})}}},{id:"builtin-warm-film-diary",name:"Warm Film Diary",builtIn:!0,category:"Diary",look:{mistStyle:"black",mistAmount:20,blacks:-3,shadows:-12,polarizer:0,skinProtect:50,toneMapper:"basic",exposure:-.32,contrast:5.8,highlights:-18,whites:-1,temperature:20,tint:8,saturation:-24,vibrance:-23.5,halationAmount:18,grainAmount:16,grainSize:30,vignetteAmount:-18,colorGrading:P(M(28,45),M(28,10),M(42,22)),hsl:{...D().hsl,reds:{hue:0,saturation:10,luminance:0},oranges:{hue:0,saturation:4,luminance:-4},yellows:{hue:-10,saturation:5,luminance:0},greens:{hue:-25,saturation:60,luminance:-10},aquas:{hue:0,saturation:-20,luminance:6},blues:{hue:-5,saturation:-25,luminance:0}},curves:{luma:[{x:0,y:4},{x:16,y:17},{x:64,y:52},{x:128,y:110},{x:200,y:188},{x:255,y:250}],...B({red:[{x:0,y:0},{x:112,y:77},{x:144,y:106},{x:160,y:122},{x:176,y:141},{x:224,y:208},{x:255,y:243}],green:[{x:0,y:3},{x:96,y:70},{x:112,y:84},{x:128,y:101},{x:144,y:121},{x:176,y:170},{x:192,y:193},{x:208,y:211},{x:255,y:255}],blue:[{x:0,y:0},{x:48,y:31},{x:80,y:56},{x:112,y:87},{x:128,y:106},{x:144,y:130},{x:160,y:156},{x:176,y:180},{x:192,y:199},{x:255,y:255}]})}}},{id:"builtin-soft-film-diary",name:"Soft Film Diary",builtIn:!0,category:"Diary",look:{mistStyle:"black",mistAmount:20,blacks:-3,shadows:-12,polarizer:0,skinProtect:50,toneMapper:"basic",exposure:-.32,contrast:-9.8,highlights:-18,whites:-1,temperature:8,tint:8,saturation:-34,vibrance:-26,halationAmount:18,grainAmount:16,grainSize:30,vignetteAmount:-18,colorGrading:P(M(28,45),M(28,10),M(42,22)),hsl:{...D().hsl,reds:{hue:0,saturation:10,luminance:0},oranges:{hue:0,saturation:4,luminance:-4},yellows:{hue:-10,saturation:5,luminance:0},greens:{hue:-25,saturation:60,luminance:-10},aquas:{hue:0,saturation:-20,luminance:6},blues:{hue:-5,saturation:-25,luminance:0}},curves:{luma:[{x:0,y:4},{x:16,y:17},{x:64,y:52},{x:128,y:110},{x:200,y:188},{x:255,y:250}],...B({red:[{x:0,y:0},{x:112,y:77},{x:144,y:106},{x:160,y:122},{x:176,y:141},{x:224,y:208},{x:255,y:243}],green:[{x:0,y:3},{x:96,y:70},{x:112,y:84},{x:128,y:101},{x:144,y:121},{x:176,y:170},{x:192,y:193},{x:208,y:211},{x:255,y:255}],blue:[{x:0,y:0},{x:48,y:31},{x:80,y:56},{x:112,y:87},{x:128,y:106},{x:144,y:130},{x:160,y:156},{x:176,y:180},{x:192,y:199},{x:255,y:255}]})}}},{id:"builtin-golden-diary",name:"Golden Diary",builtIn:!0,category:"Diary",look:{mistStyle:"gold",mistAmount:12,polarizer:0,exposure:-.12,skinProtect:50,toneMapper:"basic",contrast:11.8,highlights:-18,shadows:27,whites:10,blacks:2,temperature:15,tint:8,saturation:-6,vibrance:-17.5,clarity:-6,glowAmount:8,halationAmount:12,grainAmount:10,grainSize:26,vignetteAmount:-12,colorGrading:P(M(28,32),M(40,8),M(48,26),50,10),hsl:{...D().hsl,reds:{hue:0,saturation:8,luminance:0},oranges:{hue:0,saturation:0,luminance:4},yellows:{hue:-6,saturation:16,luminance:0},greens:{hue:-15,saturation:8,luminance:-6},aquas:{hue:0,saturation:-12,luminance:-25},blues:{hue:-6,saturation:-12,luminance:4}},curves:{luma:[{x:0,y:4},{x:16,y:20},{x:64,y:56},{x:128,y:118},{x:200,y:200},{x:255,y:250}],...B({red:[{x:0,y:0},{x:96,y:61},{x:112,y:73},{x:128,y:87},{x:176,y:139},{x:192,y:159},{x:224,y:203},{x:255,y:242}],green:[{x:0,y:3},{x:80,y:60},{x:112,y:88},{x:144,y:123},{x:160,y:143},{x:192,y:189},{x:208,y:209},{x:224,y:226},{x:255,y:255}],blue:[{x:0,y:2},{x:48,y:35},{x:80,y:62},{x:112,y:95},{x:128,y:113},{x:144,y:133},{x:176,y:179},{x:192,y:199},{x:208,y:215},{x:255,y:255}]})}}},{id:"builtin-teal-diary",name:"Teal Diary",builtIn:!0,category:"Diary",look:{mistStyle:"black",mistAmount:12,polarizer:0,exposure:-.12,skinProtect:50,toneMapper:"basic",contrast:-3.8,highlights:-18,shadows:21,whites:4,blacks:2,temperature:0,tint:8,saturation:0,vibrance:-3.5,clarity:-6,glowAmount:8,halationAmount:12,grainAmount:10,grainSize:26,vignetteAmount:-12,colorGrading:P(M(28,32),M(40,8),M(48,26),50,10),hsl:{...D().hsl,reds:{hue:0,saturation:8,luminance:0},oranges:{hue:0,saturation:0,luminance:4},yellows:{hue:-6,saturation:16,luminance:0},greens:{hue:-15,saturation:8,luminance:-6},aquas:{hue:0,saturation:-12,luminance:-25},blues:{hue:-6,saturation:-12,luminance:4}},curves:{luma:[{x:0,y:4},{x:16,y:20},{x:64,y:56},{x:128,y:118},{x:200,y:200},{x:255,y:250}],...B({red:[{x:0,y:0},{x:96,y:61},{x:112,y:73},{x:128,y:87},{x:176,y:139},{x:192,y:159},{x:224,y:203},{x:255,y:242}],green:[{x:0,y:3},{x:80,y:60},{x:112,y:88},{x:144,y:123},{x:160,y:143},{x:192,y:189},{x:208,y:209},{x:224,y:226},{x:255,y:255}],blue:[{x:0,y:2},{x:48,y:35},{x:80,y:62},{x:112,y:95},{x:128,y:113},{x:144,y:133},{x:176,y:179},{x:192,y:199},{x:208,y:215},{x:255,y:255}]})}}},{id:"builtin-forest-neutral",name:"Forest Neutral",builtIn:!0,category:"Nature",look:{tint:0,polarizer:25,exposure:.23,temperature:3,toneMapper:"basic",contrast:18,highlights:-6,shadows:5,whites:0,blacks:4,saturation:4,vibrance:16.5,clarity:-4,halationAmount:6,grainAmount:8,grainSize:22,vignetteAmount:-8,colorGrading:P(M(30,4),M(330,6),M(22,28)),hsl:{...D().hsl,oranges:{hue:0,saturation:6,luminance:4},yellows:{hue:-6,saturation:-9,luminance:0},greens:{hue:-10,saturation:-24,luminance:4},aquas:{hue:0,saturation:-22,luminance:-18},blues:{hue:0,saturation:-14,luminance:-20}},curves:{luma:[{x:0,y:4},{x:16,y:21},{x:64,y:62},{x:128,y:126},{x:200,y:200},{x:255,y:250}],...B({red:[{x:0,y:0},{x:48,y:31},{x:64,y:44},{x:80,y:59},{x:96,y:79},{x:112,y:103},{x:160,y:185},{x:176,y:206},{x:192,y:219},{x:255,y:255}],green:[{x:0,y:0},{x:48,y:31},{x:64,y:44},{x:80,y:59},{x:96,y:78},{x:112,y:103},{x:160,y:185},{x:176,y:206},{x:192,y:219},{x:255,y:255}],blue:[{x:0,y:0},{x:64,y:46},{x:80,y:61},{x:96,y:79},{x:112,y:102},{x:160,y:182},{x:176,y:200},{x:192,y:214},{x:255,y:255}]})}}},{id:"builtin-trail-neutral",name:"Trail Neutral",builtIn:!0,category:"Nature",look:{tint:-1.8,polarizer:25,temperature:3,exposure:.28,toneMapper:"basic",contrast:18,highlights:-2,shadows:3,whites:12,blacks:-6,saturation:-20,vibrance:-5.5,clarity:12,dehaze:6,grainAmount:6,vignetteAmount:-22,colorGrading:P(M(185,12),M(30,8),M(40,40)),hsl:{...D().hsl,oranges:{hue:0,saturation:10,luminance:0},yellows:{hue:-10,saturation:5,luminance:-15},greens:{hue:-20,saturation:-30,luminance:-28},aquas:{hue:0,saturation:10,luminance:-30},blues:{hue:0,saturation:-10,luminance:-24}},curves:{luma:[{x:0,y:4},{x:16,y:17},{x:60,y:48},{x:128,y:120},{x:200,y:205},{x:255,y:250}],...B({red:[{x:0,y:2},{x:48,y:36},{x:64,y:50},{x:80,y:68},{x:96,y:90},{x:144,y:168},{x:160,y:190},{x:176,y:207},{x:192,y:220},{x:224,y:239},{x:255,y:255}],green:[{x:0,y:0},{x:48,y:34},{x:64,y:47},{x:80,y:64},{x:96,y:85},{x:144,y:165},{x:160,y:186},{x:176,y:202},{x:255,y:255}],blue:[{x:0,y:3},{x:64,y:49},{x:80,y:64},{x:96,y:83},{x:112,y:106},{x:144,y:156},{x:160,y:177},{x:176,y:194},{x:255,y:255}]})}}},{id:"builtin-wild-neutral",name:"Wild Neutral",builtIn:!0,category:"Nature",look:{polarizer:25,tint:-1.8,toneMapper:"basic",exposure:.23,contrast:18,highlights:7,shadows:3,whites:16,blacks:-10,temperature:3,saturation:6,vibrance:22.5,clarity:12,structure:14,dehaze:14,grainAmount:6,vignetteAmount:-24,colorGrading:P(M(185,60),M(200,6),M(36,12)),hsl:{...D().hsl,oranges:{hue:0,saturation:8,luminance:0},yellows:{hue:-12,saturation:1,luminance:-6},greens:{hue:-10,saturation:0,luminance:-20},aquas:{hue:-6,saturation:-14,luminance:-8},blues:{hue:-4,saturation:-5,luminance:-40}},curves:{luma:[{x:0,y:4},{x:16,y:18},{x:60,y:46},{x:128,y:118},{x:200,y:200},{x:255,y:250}],...B({red:[{x:0,y:10},{x:64,y:56},{x:80,y:71},{x:96,y:93},{x:144,y:171},{x:160,y:192},{x:176,y:208},{x:192,y:221},{x:255,y:255}],green:[{x:0,y:0},{x:64,y:54},{x:80,y:70},{x:96,y:90},{x:144,y:171},{x:160,y:195},{x:176,y:212},{x:192,y:224},{x:255,y:255}],blue:[{x:0,y:0},{x:32,y:30},{x:80,y:71},{x:96,y:89},{x:112,y:111},{x:144,y:164},{x:160,y:188},{x:176,y:206},{x:192,y:219},{x:255,y:255}]})}}},{id:"builtin-street-neutral",name:"Street Neutral",builtIn:!0,category:"Streets",look:{vibrance:2.5,temperature:0,tint:0,skinProtect:50,exposure:-.22,contrast:18,highlights:2,whites:10,shadows:5,blacks:-2,saturation:-57,grainAmount:20,vignetteAmount:-35,polarizer:40,mistAmount:25,mistStyle:"black",colorGrading:P(M(210,10),M(60,10),M(45,8)),hsl:{...D().hsl,oranges:{hue:0,saturation:5,luminance:0},yellows:{hue:-12,saturation:-25,luminance:6},greens:{hue:-25,saturation:-35,luminance:22},aquas:{hue:0,saturation:-35,luminance:-66},blues:{hue:0,saturation:-16,luminance:-45}},curves:{luma:[{x:0,y:4},{x:16,y:19},{x:64,y:53},{x:192,y:210},{x:255,y:250}],...B({red:[{x:0,y:11},{x:64,y:60},{x:80,y:75},{x:96,y:91},{x:112,y:110},{x:128,y:133},{x:160,y:184},{x:176,y:206},{x:192,y:223},{x:208,y:234},{x:255,y:255}],green:[{x:0,y:10},{x:48,y:50},{x:96,y:97},{x:112,y:116},{x:128,y:138},{x:160,y:189},{x:176,y:210},{x:192,y:225},{x:208,y:235},{x:255,y:255}],blue:[{x:0,y:6},{x:64,y:58},{x:96,y:88},{x:112,y:106},{x:128,y:129},{x:160,y:183},{x:176,y:206},{x:192,y:220},{x:255,y:255}]})}}},{id:"builtin-city-neutral",name:"City Neutral",builtIn:!0,category:"Streets",look:{mistAmount:0,polarizer:0,vibrance:-7.5,tint:0,exposure:.12,contrast:-.4,highlights:-24,whites:-10,saturation:-9,temperature:3,grainAmount:15,colorGrading:P(M(175,20),ae,M(42,60)),hsl:{...D().hsl,oranges:{hue:0,saturation:8,luminance:4},yellows:{hue:-10,saturation:-17,luminance:8},greens:{hue:-20,saturation:-20,luminance:15},aquas:{hue:0,saturation:-10,luminance:0},blues:{hue:-10,saturation:-12,luminance:0}},curves:{luma:[{x:0,y:4},{x:16,y:18},{x:64,y:55},{x:192,y:198},{x:255,y:250}],...B({red:[{x:0,y:9},{x:16,y:27},{x:32,y:43},{x:96,y:95},{x:144,y:142},{x:176,y:179},{x:208,y:221},{x:224,y:237},{x:240,y:247},{x:255,y:255}],green:[{x:0,y:0},{x:16,y:20},{x:80,y:85},{x:144,y:143},{x:160,y:163},{x:192,y:211},{x:208,y:229},{x:224,y:240},{x:255,y:255}],blue:[{x:0,y:0},{x:32,y:36},{x:80,y:83},{x:128,y:122},{x:144,y:140},{x:160,y:164},{x:176,y:192},{x:192,y:215},{x:208,y:230},{x:224,y:240},{x:255,y:255}]})}}},{id:"builtin-editorial-neutral",name:"Editorial Neutral",builtIn:!0,category:"Streets",look:{mistAmount:0,polarizer:0,tint:1.8,temperature:3,exposure:-.2,toneMapper:"basic",contrast:-18.2,highlights:-24,shadows:3,whites:-25,blacks:8,saturation:-35,vibrance:10,clarity:6,grainAmount:8,vignetteAmount:-12,colorGrading:P(M(200,14),ae,M(38,14)),hsl:{...D().hsl,reds:{hue:0,saturation:-15,luminance:0},oranges:{hue:0,saturation:-12,luminance:0},yellows:{hue:-10,saturation:-29,luminance:-6},greens:{hue:-15,saturation:-45,luminance:-15},aquas:{hue:0,saturation:-30,luminance:-10},blues:{hue:0,saturation:-25,luminance:-20}},curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:12},{x:48,y:37},{x:64,y:48},{x:80,y:61},{x:96,y:77},{x:112,y:97},{x:160,y:172},{x:176,y:193},{x:192,y:211},{x:208,y:224},{x:255,y:255}],green:[{x:0,y:10},{x:48,y:39},{x:64,y:51},{x:80,y:64},{x:96,y:81},{x:112,y:102},{x:160,y:173},{x:176,y:194},{x:192,y:211},{x:208,y:224},{x:255,y:255}],blue:[{x:0,y:8},{x:64,y:50},{x:80,y:63},{x:96,y:79},{x:112,y:98},{x:160,y:166},{x:176,y:187},{x:192,y:205},{x:224,y:232},{x:255,y:255}]}}},{id:"builtin-metro-neutral",name:"Metro Neutral",builtIn:!0,category:"Streets",look:{mistAmount:0,polarizer:25,vibrance:-10,tint:0,exposure:-.03,contrast:-3.2,highlights:-15,whites:-4,saturation:-11,temperature:0,grainAmount:15,colorGrading:P(M(175,20),ae,M(42,60)),hsl:{...D().hsl,oranges:{hue:0,saturation:8,luminance:4},yellows:{hue:-10,saturation:-20,luminance:8},greens:{hue:-20,saturation:-20,luminance:15},aquas:{hue:0,saturation:-10,luminance:-12},blues:{hue:-10,saturation:-12,luminance:0}},curves:{luma:[{x:0,y:4},{x:16,y:18},{x:64,y:55},{x:192,y:198},{x:255,y:250}],...B({red:[{x:0,y:9},{x:16,y:27},{x:32,y:43},{x:96,y:95},{x:144,y:142},{x:176,y:179},{x:208,y:221},{x:224,y:237},{x:240,y:247},{x:255,y:255}],green:[{x:0,y:0},{x:16,y:20},{x:80,y:85},{x:144,y:143},{x:160,y:163},{x:192,y:211},{x:208,y:229},{x:224,y:240},{x:255,y:255}],blue:[{x:0,y:0},{x:32,y:36},{x:80,y:83},{x:128,y:122},{x:144,y:140},{x:160,y:164},{x:176,y:192},{x:192,y:215},{x:208,y:230},{x:224,y:240},{x:255,y:255}]})}}},{id:"builtin-voyage-neutral",name:"Voyage Neutral",builtIn:!0,category:"Travel",look:{blacks:-14,polarizer:30,tint:0,temperature:3,exposure:.3,contrast:-1.4,highlights:-21,shadows:35,whites:10,vibrance:-5,saturation:-20,clarity:12,dehaze:8,vignetteAmount:-10,colorGrading:P(M(345,22),M(30,12),M(160,8)),hsl:{...D().hsl,reds:{hue:0,saturation:20,luminance:0},oranges:{hue:0,saturation:18,luminance:0},yellows:{hue:0,saturation:24,luminance:0},greens:{hue:-15,saturation:-52,luminance:-10},aquas:{hue:0,saturation:-5,luminance:-40},blues:{hue:-6,saturation:14,luminance:0}},curves:{luma:[{x:0,y:4},{x:16,y:25},{x:64,y:64},{x:192,y:200},{x:255,y:255}],...B({red:[{x:0,y:19},{x:32,y:62},{x:48,y:81},{x:160,y:191},{x:192,y:225},{x:208,y:238},{x:224,y:247},{x:240,y:253},{x:255,y:255}],green:[{x:0,y:24},{x:48,y:73},{x:96,y:127},{x:144,y:175},{x:176,y:215},{x:192,y:233},{x:208,y:244},{x:240,y:255},{x:255,y:255}],blue:[{x:0,y:16},{x:80,y:108},{x:128,y:155},{x:144,y:173},{x:176,y:216},{x:192,y:233},{x:208,y:244},{x:240,y:255},{x:255,y:255}]})}}},{id:"builtin-escape-neutral",name:"Escape Neutral",builtIn:!0,category:"Travel",look:{polarizer:30,toneMapper:"basic",exposure:.21,contrast:1.6,highlights:-30,shadows:32,whites:11,blacks:-10,temperature:0,tint:0,saturation:-8,vibrance:-9,clarity:14,dehaze:8,sharpness:10,vignetteAmount:-12,colorGrading:P(M(50,4),ae,M(215,6)),hsl:{...D().hsl,reds:{hue:0,saturation:6,luminance:0},oranges:{hue:0,saturation:-4,luminance:6},yellows:{hue:-8,saturation:26,luminance:2},greens:{hue:-15,saturation:24,luminance:6},aquas:{hue:-4,saturation:2,luminance:-25},blues:{hue:-8,saturation:-6,luminance:-28}},curves:{luma:[{x:0,y:4},{x:16,y:18},{x:32,y:30},{x:128,y:124},{x:200,y:220},{x:240,y:252},{x:255,y:255}],...B({red:[{x:0,y:10},{x:16,y:30},{x:32,y:48},{x:48,y:62},{x:96,y:99},{x:128,y:131},{x:208,y:219},{x:224,y:234},{x:255,y:255}],green:[{x:0,y:10},{x:80,y:94},{x:128,y:139},{x:160,y:174},{x:192,y:211},{x:208,y:226},{x:224,y:237},{x:255,y:255}],blue:[{x:0,y:10},{x:80,y:97},{x:128,y:138},{x:144,y:153},{x:192,y:209},{x:208,y:223},{x:255,y:255}]})}}},{id:"builtin-coast-neutral",name:"Coast Neutral",builtIn:!0,category:"Travel",look:{tint:-1.8,polarizer:30,temperature:3,exposure:.03,skinProtect:50,toneMapper:"basic",contrast:18,highlights:2,shadows:36,whites:2,blacks:-2,vibrance:-21.5,saturation:-22,clarity:4,sharpness:8,halationAmount:14,grainAmount:12,grainSize:30,vignetteAmount:-18,colorGrading:P(M(195,4),M(30,6),M(40,30),60),hsl:{...D().hsl,oranges:{hue:0,saturation:-6,luminance:0},yellows:{hue:-8,saturation:-3,luminance:0},greens:{hue:-18,saturation:-30,luminance:-6},aquas:{hue:0,saturation:8,luminance:-28},blues:{hue:0,saturation:15,luminance:-30}},curves:{luma:[{x:0,y:4},{x:16,y:18},{x:48,y:43},{x:128,y:122},{x:200,y:200},{x:255,y:250}],...B({red:[{x:0,y:1},{x:64,y:46},{x:80,y:59},{x:96,y:76},{x:112,y:98},{x:176,y:207},{x:192,y:229},{x:208,y:238},{x:255,y:255}],green:[{x:0,y:0},{x:80,y:55},{x:96,y:70},{x:112,y:91},{x:176,y:200},{x:192,y:218},{x:208,y:230},{x:255,y:255}],blue:[{x:0,y:5},{x:32,y:29},{x:80,y:61},{x:96,y:74},{x:112,y:92},{x:128,y:115},{x:160,y:167},{x:176,y:189},{x:192,y:207},{x:255,y:255}]})}}},{id:"builtin-wanderer-neutral",name:"Wanderer Neutral",builtIn:!0,category:"Travel",look:{exposure:-.1,polarizer:30,skinProtect:50,contrast:18,highlights:-24,shadows:7,whites:-8,blacks:-6,temperature:3,tint:-1.8,vibrance:11,saturation:-20,clarity:6,grainAmount:4,vignetteAmount:-8,colorGrading:P(M(35,8),M(38,6),M(45,10)),hsl:{...D().hsl,reds:{hue:0,saturation:0,luminance:-6},oranges:{hue:0,saturation:6,luminance:0},yellows:{hue:-6,saturation:20,luminance:0},greens:{hue:-12,saturation:-12,luminance:-12},aquas:{hue:-4,saturation:0,luminance:-6},blues:{hue:-8,saturation:6,luminance:-8}},curves:{luma:[{x:0,y:0},{x:255,y:255}],red:[{x:0,y:2},{x:32,y:41},{x:96,y:105},{x:112,y:124},{x:160,y:193},{x:176,y:208},{x:192,y:220},{x:208,y:227},{x:240,y:238},{x:255,y:241}],green:[{x:0,y:5},{x:32,y:46},{x:80,y:103},{x:128,y:171},{x:144,y:192},{x:160,y:206},{x:176,y:217},{x:192,y:224},{x:240,y:238},{x:255,y:241}],blue:[{x:0,y:7},{x:32,y:45},{x:64,y:80},{x:80,y:101},{x:128,y:172},{x:144,y:192},{x:160,y:205},{x:176,y:215},{x:208,y:227},{x:255,y:241}]}}},{id:"builtin-journey-neutral",name:"Journey Neutral",builtIn:!0,category:"Travel",look:{polarizer:30,toneMapper:"basic",exposure:.15,contrast:1.6,highlights:-30,shadows:68,whites:17,blacks:-4,temperature:3,tint:-1.8,saturation:-4,vibrance:-9,clarity:14,dehaze:8,sharpness:10,vignetteAmount:-12,colorGrading:P(M(50,4),ae,M(215,6)),hsl:{...D().hsl,reds:{hue:0,saturation:6,luminance:0},oranges:{hue:0,saturation:-4,luminance:6},yellows:{hue:-8,saturation:26,luminance:2},greens:{hue:-15,saturation:18,luminance:6},aquas:{hue:-4,saturation:2,luminance:-25},blues:{hue:-8,saturation:-6,luminance:-28}},curves:{luma:[{x:0,y:4},{x:16,y:18},{x:32,y:30},{x:128,y:124},{x:200,y:220},{x:240,y:252},{x:255,y:255}],...B({red:[{x:0,y:10},{x:16,y:30},{x:32,y:48},{x:48,y:62},{x:96,y:99},{x:128,y:131},{x:208,y:219},{x:224,y:234},{x:255,y:255}],green:[{x:0,y:10},{x:80,y:94},{x:128,y:139},{x:160,y:174},{x:192,y:211},{x:208,y:226},{x:224,y:237},{x:255,y:255}],blue:[{x:0,y:10},{x:80,y:97},{x:128,y:138},{x:144,y:153},{x:192,y:209},{x:208,y:223},{x:255,y:255}]})}}},{id:"builtin-film-diary-neutral",name:"Film Diary Neutral",builtIn:!0,category:"Diary",look:{mistStyle:"black",mistAmount:20,blacks:-3,shadows:0,polarizer:0,skinProtect:50,toneMapper:"basic",exposure:-.32,contrast:13.6,highlights:-18,whites:-1,temperature:3,tint:1.8,saturation:-46,vibrance:-45,halationAmount:18,grainAmount:16,grainSize:30,vignetteAmount:-18,colorGrading:P(M(28,27),M(28,6),M(42,13)),hsl:{...D().hsl,reds:{hue:0,saturation:10,luminance:0},oranges:{hue:0,saturation:4,luminance:-4},yellows:{hue:-10,saturation:5,luminance:0},greens:{hue:-25,saturation:60,luminance:-10},aquas:{hue:0,saturation:-20,luminance:6},blues:{hue:-5,saturation:-25,luminance:0}},curves:{luma:[{x:0,y:4},{x:16,y:17},{x:64,y:52},{x:128,y:110},{x:200,y:188},{x:255,y:250}],...B({red:[{x:0,y:0},{x:112,y:77},{x:144,y:106},{x:160,y:122},{x:176,y:141},{x:224,y:208},{x:255,y:243}],green:[{x:0,y:3},{x:96,y:70},{x:112,y:84},{x:128,y:101},{x:144,y:121},{x:176,y:170},{x:192,y:193},{x:208,y:211},{x:255,y:255}],blue:[{x:0,y:0},{x:48,y:31},{x:80,y:56},{x:112,y:87},{x:128,y:106},{x:144,y:130},{x:160,y:156},{x:176,y:180},{x:192,y:199},{x:255,y:255}]})}}},{id:"builtin-diary-neutral",name:"Diary Neutral",builtIn:!0,category:"Diary",look:{mistStyle:"gold",mistAmount:12,polarizer:0,exposure:.06,skinProtect:50,toneMapper:"basic",contrast:18,highlights:-21,shadows:39,whites:10,blacks:2,temperature:0,tint:-1.8,saturation:-24,vibrance:-15,clarity:-6,glowAmount:8,halationAmount:12,grainAmount:10,grainSize:26,vignetteAmount:-12,colorGrading:P(M(28,32),M(40,8),M(48,26),50,10),hsl:{...D().hsl,reds:{hue:0,saturation:8,luminance:0},oranges:{hue:0,saturation:0,luminance:4},yellows:{hue:-6,saturation:16,luminance:0},greens:{hue:-15,saturation:8,luminance:-6},aquas:{hue:0,saturation:-12,luminance:-25},blues:{hue:-6,saturation:-12,luminance:4}},curves:{luma:[{x:0,y:4},{x:16,y:20},{x:64,y:56},{x:128,y:118},{x:200,y:200},{x:255,y:250}],...B({red:[{x:0,y:0},{x:96,y:61},{x:112,y:73},{x:128,y:87},{x:176,y:139},{x:192,y:159},{x:224,y:203},{x:255,y:242}],green:[{x:0,y:3},{x:80,y:60},{x:112,y:88},{x:144,y:123},{x:160,y:143},{x:192,y:189},{x:208,y:209},{x:224,y:226},{x:255,y:255}],blue:[{x:0,y:2},{x:48,y:35},{x:80,y:62},{x:112,y:95},{x:128,y:113},{x:144,y:133},{x:176,y:179},{x:192,y:199},{x:208,y:215},{x:255,y:255}]})}}}],Mi={"builtin-teal-orange":{top:242,floor:4},"builtin-night-neon":{top:238,floor:4},"builtin-print-film":{top:236},"builtin-mono-contrast":{top:242,floor:4},"builtin-dreamy-bloom":{top:246},"builtin-soft-editorial":{top:246},"builtin-cool-editorial":{top:246},"builtin-editorial-neutral":{top:246}};function zs(t,{top:e,floor:i}){const n=t.curves?.luma?.length?t.curves.luma:[{x:0,y:0},{x:255,y:255}],o=Xe(n),r=[...new Set([...n.map(c=>c.x),192,208,224,240,255])].sort((c,x)=>c-x),l=o[192]*255,a=o[255]*255;let s=-1;const u=r.map(c=>{let x=o[c]*255;return e!==void 0&&c>192&&a>l&&(x=l+(x-l)*((e-l)/(a-l))),i!==void 0&&(x=Math.max(x,i+c/255*.5)),x=Math.max(s+(c===0?0:.5),Math.round(x)),s=x,{x:c,y:x}});return{...t,curves:{...D().curves,...t.curves,luma:u}}}const ma={from:159.38,slope:.65};function fa(t){const e=t.curves;if(!e?.red?.length||!e.green?.length||!e.blue?.length)return t;const i=["red","green","blue"],n=e.red.findIndex(c=>Math.abs(c.x-ma.from)<.01),o=e.red.length-1;if(n<0||n>=o||i.some(c=>e[c].length!==e.red.length||e[c].some((x,y)=>x.x!==e.red[y].x)))return t;const r=e.red.map(c=>c.x),l=[.2126,.7152,.0722],a=c=>i.reduce((x,y,h)=>x+l[h]*e[y][c].y,0),s=Math.min(ma.slope,(a(o)-a(n))/(r[o]-r[n])),u=c=>e[c].map((x,y)=>{if(y<=n)return x;const h=(r[y]-r[n])/(r[o]-r[n]),d=e[c][n].y+(r[y]-r[n])*s,m=a(n)+(r[y]-r[n])*s;return{x:x.x,y:Math.round(Math.min(255,(1-h)*d+h*m)*100)/100}});return{...t,curves:{...e,red:u("red"),green:u("green"),blue:u("blue")}}}const tc=[...Ns.map(t=>Mi[t.id]?{...t,look:zs(t.look,Mi[t.id])}:t).map(t=>ci[t.id]?{...t,look:ci[t.id].look,cs2:{look:ci[t.id].look,logLook:ci[t.id].logLook}}:ya[t.id]?{...t,cs2:{look:{...da(t.look),...fa(ya[t.id])},...ha[t.id]&&{logLook:{...da(t.look),...fa(ha[t.id])}}}}:t),...Ju],ic=["builtin-dreamy-bloom","builtin-soft-editorial","builtin-cool-editorial","builtin-editorial-neutral"],nc=new Map(Ns.filter(t=>Mi[t.id]&&ic.includes(t.id)).map(t=>[t.id,{toned:JSON.stringify(zs(t.look,Mi[t.id])),look:t.look}]));function oc(t){const e=nc.get(t.id);return e&&JSON.stringify(t.look)===e.toned?e.look:t.look}const Pi=t=>t.cst?.tone==="film"?vs(t.cst.film):null,Qi=[{x:0,y:4},{x:8,y:18},{x:16,y:29},{x:32,y:49},{x:48,y:71},{x:64,y:96},{x:96,y:141},{x:128,y:175},{x:160,y:199},{x:255,y:255}],ac=-15,rc=-.08,sc=3,lc={reds:{hue:6,saturation:14,luminance:40},oranges:{hue:-4,saturation:31,luminance:17},yellows:{hue:-12,saturation:37,luminance:5},greens:{hue:-3,saturation:25,luminance:16},aquas:{hue:-14,saturation:51},blues:{hue:-20,saturation:28,luminance:-5},purples:{hue:-22,saturation:-8,luminance:50},magentas:{hue:5,saturation:18,luminance:50}};function uc(t){if(!t||Kt(t))return structuredClone(Qi);const e=Xe(t),i=[...new Set([...Qi.map(o=>o.x),...t.map(o=>o.x)])].sort((o,r)=>o-r),n=Xe(Qi);return i.map(o=>({x:o,y:Math.round(e[Math.round(n[o]*255)]*255)}))}function Os(t,e,i=!1){const n=D(t.input),o={...t},r=Pn.some(h=>(e[h]??0)!==0),l=In.some(h=>h in e&&e[h]!==n[h]),a=ia.some(h=>h in e&&e[h]!==n[h]),s=na.some(h=>h in e&&e[h]!==n[h]),u=[...r?[]:Pn,...l?[]:In,...a?[]:ia,...s?[]:na],c=ni.filter(h=>!u.includes(h));for(const h of c)o[h]=structuredClone(n[h]);const x=structuredClone(e);for(const h of u)delete x[h];const y=Pi(e);if(y&&(x.toneMapper="cst",x.cst={...t.cst,tone:"film",film:{...y}}),t.input!=="rec709"&&e.toneMapper!=="agx"&&(y||(x.toneMapper="cst",x.cst={...$e,film:{...t.cst.film}}),x.exposure=(e.exposure??0)+mo,!y&&!i&&e.curveMode!=="parametric"&&e.lut?.input!=="log")){x.exposure+=rc,x.curves={...n.curves,...e.curves,luma:uc(e.curves?.luma)},x.saturation=Math.max(-100,Math.min(100,(e.saturation??0)+ac));for(const d of["highlights","whites"])(e[d]??0)<0&&(x[d]=Math.max(-100,e[d]*sc));const h={...n.hsl,...e.hsl};for(const[d,m]of Object.entries(lc)){const g={...h[d]};for(const b of["hue","saturation","luminance"])g[b]=Math.max(-100,Math.min(100,g[b]+(m[b]??0)));h[d]=g}x.hsl=h}return fo({...o,...x})}const Ct={balance:["exposure","temperature","tint","printerRed","printerGreen","printerBlue"],contrast:["contrast","highlights","shadows","whites","blacks"],color:["vibrance","saturation","satGain","satLift","satGamma","density","hsl","colorCalibration"],look:["colorGrading"],curves:["brightness","curves","curveMode","parametricCurve"],skin:[...Pn],lens:[...In],effects:["glowAmount","glowRadius","glowThreshold","halationAmount","halationRadius","halationThreshold","motionGlowAmount","motionGlowAngle","motionGlowLength","motionGlowThreshold","flareAmount","fogEnabled","fogAmount","fogStart","fogDensity","fogHeight","fogVariation","fogGlow","fogTemperature","fogTint"],finishing:[]},cc={balance:"Balance",contrast:"Contrast",color:"Color",skin:"Skin",look:"Look",curves:"Tone Curve",lens:"Lens Filters",effects:"Effects",finishing:"Film & Texture"};function xc(t){const{grainAmount:e,grainSize:i,grainRoughness:n,...o}=t;return o}const Is=t=>Pi(t)?.colour==="keep",js=t=>(!Pi(t.look)||Is(t.look))&&t.outputSpace||null;function pa(t,e){const i=D(t.input),n=t.colorScience===2?ec(e,t.input):null,o=n??(t.input!=="rec709"?oc(e):e.look),r=t.input!=="rec709"&&!Is(e.look)?xc(o):o,l=js(e),a=Os(i,r,!!l||!!n),s=i,u=m=>JSON.stringify(a[m])!==JSON.stringify(s[m]),c=[],x=(m,g,b=!1)=>c.push({...b?{}:{scene:!0},id:Zt(),name:cc[m],enabled:!0,mix:100,adjustments:g,role:m,preset:{id:e.id,name:e.name,...l&&{cst:!0}},...b?{kind:"global"}:{}});for(const m of["balance","contrast","color","look","curves"]){const g=Ct[m].filter(u);if(!g.length)continue;const b={};for(const _ of g)b[_]=typeof a[_]=="number"?_==="satGain"?a[_]/(s[_]||1):a[_]-s[_]:structuredClone(a[_]);m==="curves"&&g.includes("curveMode")&&!g.includes("parametricCurve")&&!g.includes("curves")&&delete b.curveMode,x(m,gt(b))}const y=ei(Object.fromEntries(Ct.skin.filter(u).map(m=>[m,a[m]])));Object.keys(y).length&&x("skin",y,!0);const h=m=>ei(Object.fromEntries(m.filter(g=>u(g)&&a[g]!==t[g]).map(g=>[g,a[g]]))),d=ni.filter(m=>m!=="nodes"&&m!=="toneMapper"&&m!=="cst"&&!Object.values(Ct).some(g=>g.includes(m)));for(const[m,g]of[["lens",Ct.lens],["effects",Ct.effects],["finishing",d]]){const b=h(g);Object.keys(b).length&&x(m,b,!0)}return c}function yc(t,e,i=!1){const n=Pi(e.look);n&&(t={...t,toneMapper:"cst",cst:{...t.cst,tone:"film",film:{...n}}});const o=js(e);o&&(t={...t,toneMapper:"cst",cst:{...t.cst,...o,...n&&{tone:"film"}}});const r=Ci(t),l=r.findIndex(x=>x.preset),a=r.filter(x=>!x.preset),s=new Map(r.filter(x=>x.preset?.id===e.id&&x.role).map(x=>[x.role,x]));if(i&&s.size)return{...t,nodes:Qt(hc(r,pa(t,e),Nn))};const u=pa(t,e).map(x=>{const y=x.role&&s.get(x.role);return y?{...y,preset:x.preset}:x}).slice(0,Math.max(0,Nn-a.length)),c=l<0?[...a,...u]:[...a.slice(0,Math.min(l,a.length)),...u,...a.slice(Math.min(l,a.length))];return{...t,nodes:Qt(c)}}function hc(t,e,i){const n=new Map(e.map(a=>[a.role,a])),o=new Set,r=[];for(const a of t){if(!a.preset){r.push(a);continue}const s=a.role?n.get(a.role):void 0;!s||o.has(s)||(o.add(s),r.push({...s,id:a.id,name:a.name,enabled:a.enabled,mix:a.mix,...a.mask?{mask:a.mask}:{}}))}const l=a=>r.findIndex(s=>s.role===a.role&&s.preset);return e.forEach((a,s)=>{if(o.has(a)||r.length>=i)return;const u=e.slice(0,s).reverse().find(y=>o.has(y)),c=e.slice(s+1).find(y=>o.has(y)),x=u?l(u)+1:c?l(c):r.length;r.splice(x,0,a),o.add(a)}),r}const dc=(t,e,i=!1)=>e.id.startsWith("rapidraw-own-")?Os(t,e.look):yc(t,e,i);function P5(t){return{...t,nodes:Qt(Ci(t).filter(e=>!e.preset))}}function mc(t,e){return[...[...new Set([...e,...t.map(n=>n.group).filter(n=>!!n)])].map(n=>({name:n,presets:t.filter(o=>o.group===n)})),{name:null,presets:t.filter(n=>!n.group)}]}const $t=" / ";function en(t){return t.split(/\s+\/\s+/).map(e=>e.trim()).filter(Boolean).join($t)}function Re(t){const e=t.indexOf($t);return e<0?{top:t,sub:null}:{top:t.slice(0,e),sub:t.slice(e+$t.length)}}const ct=(t,e)=>t===e||t.startsWith(e+$t),ti=(t,e)=>mc(t,e).flatMap(i=>i.name===null?[]:[i.name]),fc=t=>[...new Set(t.map(e=>Re(e).top))];function Bs(t,e,i,n){const o=ti(t,e),r=fc(o),l=r.indexOf(i),a=l+n;return l<0||a<0||a>=r.length?o:([r[l],r[a]]=[r[a],r[l]],r.flatMap(s=>o.filter(u=>Re(u).top===s)))}function qs(t,e,i,n){const o=ti(t,e),{top:r,sub:l}=Re(i);if(l===null)return o;const a=o.filter(x=>Re(x).top===r&&Re(x).sub!==null),s=a.indexOf(i),u=s+n;if(s<0||u<0||u>=a.length)return o;[a[s],a[u]]=[a[u],a[s]];let c=0;return o.map(x=>Re(x).top===r&&Re(x).sub!==null?a[c++]:x)}function pc(t,e,i){const n=t.findIndex(a=>a.id===e);if(n<0)return t;const o=t.flatMap((a,s)=>(a.group??"")===(t[n].group??"")?[s]:[]),r=o[o.indexOf(n)+i];if(r===void 0)return t;const l=[...t];return[l[n],l[r]]=[l[r],l[n]],l}function gc(t,e,i,n){const{sub:o}=Re(i);return(o===null?Bs(t,e,i,n):qs(t,e,i,n)).join(`
`)!==ti(t,e).join(`
`)}const Ws="0.2.79",vc=1,bc="rr.builtinPresets";function ga(t,e){const i=t.split(".").map(Number),n=e.split(".").map(Number);for(let o=0;o<3;o++){const r=(i[o]||0)-(n[o]||0);if(r)return Math.sign(r)}return 0}const va=t=>typeof t=="string"&&/^\d+\.\d+\.\d+$/.test(t),_e=t=>typeof t=="object"&&t!==null&&!Array.isArray(t);function jn(t,e){return typeof e=="number"?typeof t=="number"&&Number.isFinite(t):typeof e=="string"||typeof e=="boolean"?typeof t==typeof e:Array.isArray(e)?Array.isArray(t)&&(!_e(e[0])||t.every(i=>jn(i,e[0]))):_e(e)?_e(t)&&Object.entries(t).every(([i,n])=>i in e&&jn(n,e[i])):!1}const _c=new Set(ni.filter(t=>t!=="nodes"));function tn(t){if(!_e(t))return null;const e=D();for(const[o,r]of Object.entries(t))if(!_c.has(o)||(o==="lut"?r!==null:!jn(r,e[o])))return null;const i=fo({...e,...t}),n={};for(const o of Object.keys(t)){if(typeof t[o]=="string"&&i[o]!==t[o])return null;n[o]=i[o]}for(const o of Object.keys(n))_e(t[o])&&_e(n[o])&&(n[o]=Hs(n[o],t[o]));return n}function Hs(t,e){return Object.fromEntries(Object.keys(e).map(i=>[i,_e(e[i])&&_e(t[i])?Hs(t[i],e[i]):t[i]]))}function wc(t,e=Ws){let i=t;if(typeof t=="string")try{i=JSON.parse(t)}catch{return null}if(!_e(i)||i.schema!==vc||!Array.isArray(i.presets)||!va(i.minAppVersion)||!va(i.appVersion)||ga(e,i.minAppVersion)<0||ga(i.appVersion,e)<0)return null;const n=[],o=[],r=new Set;for(const l of i.presets){const a=_e(l)&&typeof l.id=="string"?l.id:"?",s=_e(l)?tn(l.look):null;if(!(_e(l)&&a.startsWith("builtin-")&&!r.has(a)&&typeof l.name=="string"&&l.name.trim()!==""&&s)){o.push(a);continue}r.add(a);const c=Zu.includes(l.category)?l.category:void 0,x=_e(l.cs2)?tn(l.cs2.look):null,y=x&&_e(l.cs2)&&l.cs2.logLook!==void 0?tn(l.cs2.logLook):null;n.push({id:a,name:l.name.trim(),builtIn:!0,...c&&{category:c},look:s,...x&&{cs2:{look:x,...y&&{logLook:y}}}})}return n.length?{presets:n,skipped:o}:null}function kc(t,e=tc){if(!t?.length)return e;const i=new Set(t.map(r=>r.id)),n=new Map(e.map(r=>[r.id,r.category]));return[...t.map(r=>r.category||!n.get(r.id)?r:{...r,category:n.get(r.id)}),...e.filter(r=>!i.has(r.id))]}function Sc(t,e=Ws){let i=null;try{i=(t??globalThis.localStorage)?.getItem(bc)??null}catch{}return kc(i?wc(i,e)?.presets??null:null)}function Mc(t,e){const i=t.filter(l=>e===l||e.startsWith(l.replace(/\/$/,"")+"/")).sort((l,a)=>a.length-l.length)[0];if(!i)return[];const n=i.replace(/\/$/,""),o=[i];let r=n;for(const l of e.slice(n.length).split("/").filter(Boolean).slice(0,-1))r+="/"+l,o.push(r);return o}const Tc=t=>(Math.round(t/90)%4+4)%4;function ko(t,e,i){return Tc(i)%2?{w:e,h:t}:{w:t,h:e}}const nn=21,bt=33,Ac=[[0,.03125,.0625,.09375,.125,.15625,.1875,.21875,.25,.28125,.3125,.34375,.375,.40625,.4375,.46875,.5,.53125,.5625,.59375,.625,.65625,.6875,.71875,.75,.78125,.8125,.84375,.875,.90625,.9375,.96875,1],[0,.03035,.05904,.08846,.11786,.14727,.17671,.20618,.23662,.26542,.29526,.3252,.35537,.38578,.41636,.44819,.47834,.50979,.54133,.57322,.60531,.63761,.67019,.70283,.73664,.76861,.80165,.83473,.86784,.90094,.93402,.96795,1],[0,.02845,.0553,.08275,.11017,.13758,.16506,.1926,.2212,.24828,.27659,.30509,.33405,.3635,.3933,.42476,.45461,.48623,.51804,.55058,.58357,.61701,.65104,.68519,.72083,.75457,.78959,.82469,.85986,.89502,.93016,.96608,1],[0,.02644,.05138,.07675,.10207,.12737,.15279,.17827,.20489,.23014,.25678,.28368,.31127,.3396,.36846,.39942,.42887,.46056,.49256,.5257,.55958,.59417,.62974,.66552,.70319,.73889,.7761,.81346,.85093,.8884,.92583,.96399,1],[0,.02436,.0473,.07053,.09368,.11679,.14005,.16339,.18795,.21126,.23607,.26123,.2873,.31434,.34206,.37231,.40115,.43275,.46477,.49842,.5331,.56883,.60601,.64352,.68339,.72122,.76089,.80078,.84085,.88092,.92096,.96164,1],[0,.02224,.04317,.06422,.08518,.10607,.12711,.14826,.17065,.19191,.21479,.2381,.26247,.28797,.31431,.34358,.37157,.40285,.43467,.4686,.50396,.5407,.57949,.61875,.66105,.70123,.74363,.78634,.82937,.87242,.9154,.95896,1],[0,.02011,.03902,.05791,.07666,.09534,.11415,.13307,.15325,.17243,.19327,.21459,.23708,.26085,.28556,.31352,.34034,.37096,.40227,.43624,.47196,.50948,.54983,.59083,.6357,.6784,.72387,.76979,.81617,.86264,.90903,.95587,1],[0,.01803,.03494,.05168,.06827,.08476,.10138,.1181,.13602,.15308,.17182,.19106,.21157,.23342,.25623,.28252,.30782,.33738,.36774,.40131,.43705,.47498,.51662,.55918,.60678,.65216,.70106,.75062,.80085,.85127,.90161,.95229,1],[0,.01599,.03096,.04564,.06014,.07448,.08895,.10352,.1192,.13416,.15074,.16785,.18625,.20603,.22678,.25104,.27445,.30246,.33139,.36403,.39925,.43712,.47964,.52332,.57364,.62177,.67449,.72818,.78288,.8379,.8929,.9481,1],[0,.01402,.02712,.03981,.05229,.06461,.077,.08948,.10299,.11588,.13031,.14525,.16149,.17911,.1977,.21961,.24079,.26676,.29372,.32482,.35888,.396,.43867,.48276,.53556,.58633,.64323,.70155,.76146,.82197,.8825,.9431,1],[0,.01215,.02347,.03429,.04488,.05525,.06566,.07614,.08753,.09842,.11073,.12355,.13762,.15302,.16936,.18879,.20758,.23098,.25544,.28431,.31643,.352,.39393,.43751,.49202,.54481,.6061,.6696,.73556,.80267,.8699,.93703,1],[0,.01038,.02004,.02908,.03789,.04645,.05499,.06358,.07296,.08194,.09223,.10297,.11487,.12804,.14212,.15906,.17545,.19594,.21744,.24335,.27271,.30579,.34597,.38801,.44267,.49616,.56171,.63073,.70375,.77885,.85432,.92952,1],[0,.00871,.0168,.02422,.03136,.03824,.04506,.0519,.05939,.06657,.07489,.08364,.09346,.10448,.11632,.13078,.14482,.16234,.18071,.20308,.22887,.25847,.29569,.33493,.38768,.43987,.50857,.58289,.6639,.74879,.83452,.92001,1],[0,.00719,.01381,.0197,.02531,.03064,.03586,.04109,.04684,.05234,.05882,.06569,.07353,.08246,.09215,.10422,.11595,.13075,.1462,.16474,.18633,.21154,.2445,.27956,.32878,.37748,.44575,.52354,.61303,.70991,.80865,.90758,1],[0,.00575,.01103,.01555,.01976,.02367,.02744,.03119,.03531,.03926,.04405,.04918,.05516,.06212,.06976,.07952,.08905,.10137,.11423,.12929,.14655,.16675,.19423,.22377,.26782,.31174,.3745,.45054,.54696,.65817,.77348,.89067,1],[0,.00445,.0085,.01175,.01469,.0173,.01975,.02216,.0248,.02736,.03059,.03412,.03839,.0435,.04923,.05682,.06427,.07419,.08464,.09706,.11067,.12596,.14711,.17006,.20693,.24414,.29897,.36651,.46113,.58746,.72332,.86655,1],[0,.00325,.00616,.00827,.01007,.01152,.01276,.01395,.01528,.01659,.0184,.02046,.02316,.0266,.03058,.03617,.04169,.04936,.05751,.06761,.07866,.09039,.10523,.12126,.14923,.17792,.22393,.27958,.35779,.49039,.64727,.82979,1],[0,.00216,.00403,.0051,.00587,.00629,.00645,.00658,.00672,.00688,.00743,.00818,.00946,.01137,.01375,.01751,.02127,.02689,.03291,.04068,.04967,.05956,.0697,.07997,.09806,.1171,.15169,.19585,.25644,.37169,.5239,.76924,1],[0,.00117,.00212,.00226,.00226,.00226,.00226,.00226,.00226,.00226,.00226,.00226,.00226,.00226,.00226,.00226,.00296,.00671,.01083,.01645,.02315,.03098,.03923,.04729,.05632,.06607,.08733,.11723,.16286,.23427,.33068,.66697,1],[0,27e-5,38e-5,38e-5,38e-5,38e-5,38e-5,38e-5,38e-5,38e-5,38e-5,38e-5,38e-5,38e-5,38e-5,38e-5,38e-5,38e-5,38e-5,38e-5,.00127,.00508,.01241,.02011,.02432,.02818,.03603,.05025,.07761,.12833,.19081,.57295,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.02238,.05095,.47894,1]],$c=`
const float CONTRAST_T[${nn*bt}] = float[](${Ac.flat().map(t=>t.toFixed(5)).join(", ")});
float contrastRow(int k, float x) {
  int j = min(int(floor(x)), ${bt-2});
  float s = x - float(j);
  int b = k * ${bt} + j;
  return mix(CONTRAST_T[b], CONTRAST_T[b + 1], s);
}
float contrastH(float u, float c) {
  float f = clamp((c - 1.0) / 0.05, 0.0, ${nn-1}.0);
  int k = min(int(floor(f)), ${nn-2});
  float x = clamp(u, 0.0, 1.0) * ${bt-1}.0;
  return mix(contrastRow(k, x), contrastRow(k + 1, x), f - float(k));
}
float contrastTone(float x, float c, float p) {
  if (c <= 1.0) return p + (x - p) * c;
  float e = contrastH(1.0 / ${bt-1}.0, c) * ${bt-1}.0;
  if (x > 1.0) return 1.0 + (x - 1.0) * e;
  if (x < 0.0) return x * e;
  return x < p ? p * contrastH(x / p, c) : 1.0 - (1.0 - p) * contrastH((1.0 - x) / (1.0 - p), c);
}
vec3 contrastTone3(vec3 v, float c, float p) { return vec3(contrastTone(v.r, c, p), contrastTone(v.g, c, p), contrastTone(v.b, c, p)); }`,Rc=1.01,Ec=400,Lc=.995,Dc=.02,Gc=254.5/255,xt=t=>Number.isInteger(t)?`${t}.0`:`${t}`,Us=`
vec3 falseColour(vec3 sdr, vec3 light, int out_, float top) {
  vec3 grey = vec3(dot(clamp(sdr, 0.0, 1.0), vec3(0.2126, 0.7152, 0.0722)));
  vec3 blue = vec3(0.18, 0.42, 1.0);
  vec3 yellow = vec3(1.0, 0.86, 0.1);
  vec3 red = vec3(1.0, 0.12, 0.08);
  if (out_ == 0) {
    float m = max(max(sdr.r, sdr.g), sdr.b);
    return m >= ${xt(Gc)} ? red : m < ${xt(Dc)} ? blue : grey;
  }
  vec3 r = clamp(HDR_709_TO_2020 * light, 0.0, top);
  float n = max(max(r.r, r.g), r.b) * ${xt(xe)};
  float peak = top * ${xt(xe)};
  if (n >= peak * ${xt(Lc)}) return red;
  if (n > ${xt(Ec)}) return yellow;
  return n > ${xt(xe*Rc)} ? blue : grey;
}`;Me(t=>({falseColour:!1,split:null,set:e=>t(e)}));const on={hue:[-8,4,20,26],sat:[.12,.2,.75,.9],luma:[.03,.1,.93,.99]},Cc=.35,Ke=17,ba=1.8556,_a=1.5748;function Pc(t,e=[]){let i=Math.max(0,1+t/100);for(const n of e)i*=Math.max(0,1+(n.saturation??0)/100*(n.mix/100));return i}const Fc=[.1,.3];function Nc(t,e){const[i,n]=Fc,o=Math.min(1,Math.max(0,(e-i)/(n-i)));return t*o*o*(3-2*o)}const an=3,wa=6,ka=.3,Xs=t=>Number.isInteger(t)?t.toFixed(1):String(t),rn=t=>`vec4(${t.map(Xs).join(", ")})`,zc=`
float skinBand(float x, vec4 r) { return smoothstep(r.x, r.y, x) * (1.0 - smoothstep(r.z, r.w, x)); }
float skinMask(vec3 c) {
  float mx = max(c.r, max(c.g, c.b));
  float d = mx - min(c.r, min(c.g, c.b));
  if (d < 1e-6 || mx <= 0.0) return 0.0;
  float h;
  if (mx == c.r) h = mod((c.g - c.b) / d, 6.0);
  else if (mx == c.g) h = (c.b - c.r) / d + 2.0;
  else h = (c.r - c.g) / d + 4.0;
  h *= 60.0;
  if (h > 180.0) h -= 360.0;
  return skinBand(h, ${rn(on.hue)}) * skinBand(d / max(mx, ${Xs(Cc)}), ${rn(on.sat)}) * skinBand(luma(c), ${rn(on.luma)});
}
float skinMedian(float k[${Ke}]) {
  // Keys are 0 or more: with half or fewer above 0 the median is 0 (most of a frame, no sorting).
  int on = 0;
  for (int i = 0; i < ${Ke}; i++) on += int(k[i] > 0.0);
  if (on <= ${(Ke-1)/2}) return 0.0;
  float m = k[0];
  for (int i = 0; i < ${Ke}; i++) {
    int lo = 0;
    int le = 0;
    for (int j = 0; j < ${Ke}; j++) { lo += int(k[j] < k[i]); le += int(k[j] <= k[i]); }
    if (lo <= ${(Ke-1)/2} && le > ${(Ke-1)/2}) m = k[i];
  }
  return m;
}
vec3 skinYcc(vec3 c) { float y = luma(c); return vec3(y, (c.b - y) / ${ba}, (c.r - y) / ${_a}); }
vec3 skinRgb(vec3 q) {
  float r = q.x + ${_a} * q.z;
  float b = q.x + ${ba} * q.y;
  return vec3(r, (q.x - 0.2126 * r - 0.0722 * b) / 0.7152, b);
}
vec3 skinPull(vec3 c, vec3 ref, float k) {
  if (k <= 0.0) return c;
  k = min(k, 1.0);
  vec3 q = skinYcc(c);
  vec3 rq = skinYcc(ref);
  float scale = clamp(q.x / max(rq.x, 1e-4), 0.5, 2.0);
  float mc = length(q.yz);
  float mr = length(rq.yz) * scale;
  float ar = mr > 1e-5 ? atan(rq.z, rq.y) : 0.0;
  float ac = mc > 1e-5 ? atan(q.z, q.y) : ar;
  float d = (mr > 1e-5 ? ar : ac) - ac;
  d -= 6.283185307 * floor((d + 3.141592654) / 6.283185307);
  float a = ac + d * k;
  float m = mix(mc, mr, k);
  return skinRgb(vec3(q.x, m * cos(a), m * sin(a)));
}
vec3 skinShift(vec3 c, float hue, float sat, float lum) {
  vec3 q = skinYcc(c);
  float t = radians(hue);
  float s = max(0.0, 1.0 + sat);
  float g = exp2(lum * 0.5);
  vec2 n = vec2(q.y * cos(t) - q.z * sin(t), q.y * sin(t) + q.z * cos(t)) * s;
  return skinRgb(vec3(q.x, n) * g);
}
`;function Oc(t,e){return{id:"skin-people",name:"Skin: people",visible:!0,invert:!1,opacity:100,adjustments:ii(),subMasks:[{id:"skin-people",type:"ai-subject",visible:!0,invert:!1,opacity:100,mode:"additive",parameters:{grow:25,feather:35,photo:t,people:!0,...e!==void 0&&{at:e}}}]}}const Ic=`#version 300 es
out vec2 v_uv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  v_uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,Be=`
const vec3 LW = vec3(0.2126, 0.7152, 0.0722);
float luma(vec3 c) { return dot(c, LW); }
float toLinear(float c) { return c <= 0.04045 ? c / 12.92 : pow((c + 0.055) / 1.055, 2.4); }
float toGamma(float x) { x = max(x, 0.0); return x <= 0.0031308 ? x * 12.92 : 1.055 * pow(x, 1.0 / 2.4) - 0.055; }
vec3 toLinear3(vec3 c) { return vec3(toLinear(c.r), toLinear(c.g), toLinear(c.b)); }
vec3 toGamma3(vec3 c) { return vec3(toGamma(c.r), toGamma(c.g), toGamma(c.b)); }
`,jc=`#version 300 es
precision highp float;
in vec2 v_uv;
layout(location = 0) out vec4 o;
// Photo masks: where in the source this pixel comes from (0..1, y down; outside = no picture), read by FINAL.
layout(location = 1) out vec4 o_src;
uniform sampler2D u_src;
uniform sampler2D u_sharp;     // Smart Sharpen: the source deblurred by NAFNet (rr-sharpen), same size
uniform float u_sharpAmount;   // how much of it (0 = off)
uniform vec2 u_srcSize;   // source size in pixels
uniform vec4 u_crop;      // x, y, w, h (normalized, y down)
uniform vec2 u_frame;     // the crop frame in pixels (the source, on its side after a quarter turn)
uniform float u_rotation; // radians
uniform vec2 u_flip;      // ±1
uniform vec3 u_gain;      // white balance * exposure
uniform vec2 u_stabT;     // vid.stab transform: translation (source pixels)
uniform vec2 u_stabAZ;    // vid.stab transform: angle (radians), scale z = 1 - zoom/100
uniform int u_stabMode;   // 0: vid.stab similarity, 1: gyro homography, 2: perspective homography + mesh
uniform mat3 u_stabH[3];  // gyro: centre-, top- and bottom-row homographies (pixels from centre / width)
uniform vec2 u_stabMesh[81]; // perspective: 9×9 source offsets over the frame (pixels from centre / width)
uniform int u_input;      // 0: Rec.709 (display sRGB), else a camera log curve (INPUT_PROFILES index)
uniform int u_keepGamut;  // 1 (tone mapper CST or AgX): colours outside Rec.709 stay (negative), for the tone mapper to map in
uniform mat3 u_inputGamut; // camera gamut → linear Rec.709
// Photo geometry, RapidRAW's warp_image_geometry (image_processing.rs), all in source pixels (y down):
uniform int u_geo;         // 1: transform / distortion / lens profile on
uniform mat3 u_geoInv;     // inverse of build_transform_matrices: warped pixel → source pixel
uniform vec4 u_geoLens;    // lens profile k1, k2, k3 and its strength (lensDistortion in renderer.ts); 0 = off
uniform int u_geoPtLens;   // 1: PTLens model, 0: polynomial
uniform float u_geoLensR;  // the profile's r = 1, in pixels
uniform vec2 u_geoDist;    // manual distortion k (slider / 100 × 2.5), auto-crop scale
// Per-channel radial scales about the centre (lens profile TCA × RapidRAW's CA correction); 1 = none.
uniform vec2 u_caScale;    // red, blue
uniform vec4 u_lensVig;    // lens profile vignetting k1, k2, k3, amount (slider / 100 × 0.8); amount 0 = off
uniform float u_lensVigManual; // manual vignetting k1 (0 = off)
uniform int u_cs2;         // 1: Color Science 2 (hidden flag): Rec.709 comes in through the inverse SDR ODT
${Be}
${Il}
${wu}
// warp_image_geometry's mapping for one output pixel: transform, auto-crop, lens profile, manual distortion.
vec2 warpGeometry(vec2 s) {
  vec2 c = u_srcSize * 0.5;
  float hd = length(c);
  vec3 v = u_geoInv * vec3(s, 1.0);
  // Behind the projection (a strong keystone): no picture, rather than the scene flipped back in.
  if (v.z < 1e-6) return vec2(-1e6);
  vec2 p = v.xy / v.z;
  if (u_geoDist.y > 1.0) p = c + (p - c) / u_geoDist.y;
  if (u_geoLens.w != 0.0) {
    vec2 d = p - c;
    float ru = length(d);
    if (ru > 1e-6) {
      float rn = ru / u_geoLensR;
      float rn2 = rn * rn;
      float rd = u_geoPtLens == 1
        ? rn * (u_geoLens.x * rn2 * rn + u_geoLens.y * rn2 + u_geoLens.z * rn + (1.0 - u_geoLens.x - u_geoLens.y - u_geoLens.z))
        : rn * (1.0 + u_geoLens.x * rn2 + u_geoLens.y * rn2 * rn2 + u_geoLens.z * rn2 * rn2 * rn2);
      // Past the radius where the correction turns back on itself it would repeat the picture inward: none there.
      float slope = u_geoPtLens == 1
        ? 4.0 * u_geoLens.x * rn2 * rn + 3.0 * u_geoLens.y * rn2 + 2.0 * u_geoLens.z * rn + (1.0 - u_geoLens.x - u_geoLens.y - u_geoLens.z)
        : 1.0 + 3.0 * u_geoLens.x * rn2 + 5.0 * u_geoLens.y * rn2 * rn2 + 7.0 * u_geoLens.z * rn2 * rn2 * rn2;
      if (1.0 + (slope - 1.0) * u_geoLens.w <= 0.0) return vec2(-1e6);
      p = c + d * ((rn + (rd - rn) * u_geoLens.w) / rn);
    }
  }
  if (u_geoDist.x != 0.0) {
    vec2 d = p - c;
    float r2 = dot(d, d) / (hd * hd);
    // Strong negative distortion turns back past r² = −1/(3k) and would repeat the picture inward.
    // Just past it (a moderate fix's corners) the edge is held there, so the frame stays filled;
    // further out (extreme settings) there is no picture, rather than a long stretched streak.
    if (u_geoDist.x < 0.0) {
      float rt2 = -1.0 / (3.0 * u_geoDist.x);
      if (r2 > rt2 * 1.3225) return vec2(-1e6); // 15% past the turning radius
      if (r2 > rt2) {
        d *= sqrt(rt2 / r2);
        r2 = rt2;
      }
    }
    p = c + d * (1.0 + u_geoDist.x * r2);
  }
  return p;
}
// What the SDR ODT bleached of a Rec.709 picture under Color Science 2 (sdrBleach), written to the
// base target's alpha for FINAL and the nodes' output transform; 1 for log footage.
float g_bleach = 1.0;
// Log footage becomes scene-linear (mid grey 0.18, highlights above 1) for AgX to roll off.
vec3 linearize(vec3 v) {
  if (u_input == 0 && u_cs2 == 1) {
    vec3 d = toLinear3(v);
    g_bleach = sdrBleach(d);
    return sdrInverse(d, g_bleach);
  }
  if (u_input == 0) return toLinear3(v);
  vec3 c = u_inputGamut * vec3(logToLinear(v.r), logToLinear(v.g), logToLinear(v.b));
  return u_keepGamut == 1 ? c : max(c, 0.0);
}
// Catmull-Rom bicubic in 9 bilinear taps (after Jimenez / MJP): keeps rotated,
// zoomed and stabilized frames sharp where plain bilinear would soften them.
vec3 sampleBicubic(sampler2D tex, vec2 uv) {
  vec2 size = u_srcSize;
  vec2 pos = uv * size;
  vec2 tc = floor(pos - 0.5) + 0.5;
  vec2 f = pos - tc;
  vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f));
  vec2 w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
  vec2 w2 = f * (0.5 + f * (2.0 - 1.5 * f));
  vec2 w3 = f * f * (-0.5 + 0.5 * f);
  vec2 w12 = w1 + w2;
  vec2 o12 = w2 / w12;
  vec2 t0 = (tc - 1.0) / size;
  vec2 t3 = (tc + 2.0) / size;
  vec2 t12 = (tc + o12) / size;
  vec3 r = vec3(0.0);
  r += texture(tex, vec2(t0.x, t0.y)).rgb * w0.x * w0.y;
  r += texture(tex, vec2(t12.x, t0.y)).rgb * w12.x * w0.y;
  r += texture(tex, vec2(t3.x, t0.y)).rgb * w3.x * w0.y;
  r += texture(tex, vec2(t0.x, t12.y)).rgb * w0.x * w12.y;
  r += texture(tex, vec2(t12.x, t12.y)).rgb * w12.x * w12.y;
  r += texture(tex, vec2(t3.x, t12.y)).rgb * w3.x * w12.y;
  r += texture(tex, vec2(t0.x, t3.y)).rgb * w0.x * w3.y;
  r += texture(tex, vec2(t12.x, t3.y)).rgb * w12.x * w3.y;
  r += texture(tex, vec2(t3.x, t3.y)).rgb * w3.x * w3.y;
  return clamp(r, 0.0, 1.0);
}
// The source at uv, with Smart Sharpen's deblurred version blended in.
vec3 sourceAt(vec2 uv) {
  vec3 c = sampleBicubic(u_src, uv);
  return u_sharpAmount > 0.0 ? mix(c, sampleBicubic(u_sharp, uv), u_sharpAmount) : c;
}
void main() {
  o_src = vec4(-1.0, -1.0, 0.0, 1.0);
  vec2 uv = vec2(v_uv.x, 1.0 - v_uv.y);
  vec2 p = u_crop.xy + uv * u_crop.zw;
  vec2 px = (p - 0.5) * u_frame;
  float c = cos(u_rotation), s = sin(u_rotation);
  px = vec2(c * px.x - s * px.y, s * px.x + c * px.y);
  vec2 q = px / u_srcSize + 0.5;
  q = (q - 0.5) * u_flip + 0.5;
  // Stabilization, exactly vid.stab's warp: src = c + z·R(α)·(dst − c) − t.
  vec2 sc = (q - 0.5) * u_srcSize;
  if (u_stabMode == 1) {
    // Gyro: src = H·dst. Rolling shutter blends the top/bottom-row matrices by the source row
    // the centre matrix lands on (they equal the centre one when the readout time is unknown).
    vec3 p = vec3(sc / u_srcSize.x, 1.0);
    vec3 s0 = u_stabH[0] * p;
    float row = clamp(s0.y / max(s0.z, 1e-6) * u_srcSize.x / u_srcSize.y + 0.5, 0.0, 1.0);
    mat3 h = row < 0.5 ? u_stabH[0] + (u_stabH[1] - u_stabH[0]) * (1.0 - 2.0 * row)
                       : u_stabH[0] + (u_stabH[2] - u_stabH[0]) * (2.0 * row - 1.0);
    vec3 s = h * p;
    if (s.z <= 0.0) { o = vec4(0.0, 0.0, 0.0, 1.0); return; }
    q = s.xy / s.z * u_srcSize.x / u_srcSize + 0.5;
  } else if (u_stabMode == 2) {
    // Perspective: src = H·dst, then the mesh's offset where that lands (bilinear between its vertices).
    vec3 s = u_stabH[0] * vec3(sc / u_srcSize.x, 1.0);
    if (s.z <= 0.0) { o = vec4(0.0, 0.0, 0.0, 1.0); return; }
    vec2 m = s.xy / s.z;
    vec2 g = clamp((m * vec2(1.0, u_srcSize.x / u_srcSize.y) + 0.5) * 8.0, vec2(0.0), vec2(7.9999));
    ivec2 i = ivec2(g);
    vec2 f = g - vec2(i);
    int k = i.y * 9 + i.x;
    m += mix(mix(u_stabMesh[k], u_stabMesh[k + 1], f.x), mix(u_stabMesh[k + 9], u_stabMesh[k + 10], f.x), f.y);
    q = m * u_srcSize.x / u_srcSize + 0.5;
  } else {
    float ca = cos(u_stabAZ.x), sa = sin(u_stabAZ.x);
    sc = u_stabAZ.y * vec2(ca * sc.x - sa * sc.y, sa * sc.x + ca * sc.y) - u_stabT;
    q = sc / u_srcSize + 0.5;
  }
  if (u_geo == 1) q = warpGeometry(q * u_srcSize) / u_srcSize;
  o_src = vec4(q, 0.0, 1.0);
  if (q.x < 0.0 || q.y < 0.0 || q.x > 1.0 || q.y > 1.0) { o = vec4(0.0, 0.0, 0.0, 1.0); return; }
  vec3 src = sourceAt(q);
  // Lateral CA: red and blue come from radially scaled positions (RapidRAW's interpolate_pixel_with_tca / apply_ca_correction).
  if (u_caScale != vec2(1.0)) {
    src.r = sourceAt(0.5 + (q - 0.5) * u_caScale.x).r;
    src.b = sourceAt(0.5 + (q - 0.5) * u_caScale.y).b;
  }
  vec3 col = linearize(src);
  // Lens vignetting correction: gain 1 / (1 + k1·r² + k2·r⁴ + k3·r⁶), r from the centre over the half diagonal.
  if (u_lensVig.w != 0.0 || u_lensVigManual != 0.0) {
    vec2 d = (q - 0.5) * u_srcSize;
    float r2 = dot(d, d) / dot(u_srcSize * 0.5, u_srcSize * 0.5);
    float g = 1.0;
    if (u_lensVig.w != 0.0) {
      float vf = 1.0 + u_lensVig.x * r2 + u_lensVig.y * r2 * r2 + u_lensVig.z * r2 * r2 * r2;
      if (vf > 1e-6) g *= 1.0 + (1.0 / vf - 1.0) * u_lensVig.w;
    }
    if (u_lensVigManual != 0.0) g /= max(1.0 + u_lensVigManual * r2, 0.05);
    col *= g;
  }
  o = vec4(col * u_gain, g_bleach);
}`,Bc=`#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 o;
uniform sampler2D u_tex;
uniform vec2 u_step;       // half a destination texel, in source uv
uniform int u_brightPass;
uniform float u_threshold; // linear
uniform float u_knee;
uniform float u_encode;    // > 0: blur in sRGB encoding, of the input divided by this (RapidRAW blurs its sRGB input)
${Be}
vec3 t(vec2 off) {
  vec3 c = texture(u_tex, v_uv + off * u_step).rgb;
  return u_encode > 0.0 ? toGamma3(c / u_encode) : c;
}
void main() {
  vec3 a = t(vec2(-2, 2)), b = t(vec2(0, 2)), c = t(vec2(2, 2));
  vec3 d = t(vec2(-2, 0)), e = t(vec2(0, 0)), f = t(vec2(2, 0));
  vec3 g = t(vec2(-2, -2)), h = t(vec2(0, -2)), i = t(vec2(2, -2));
  vec3 j = t(vec2(-1, 1)), k = t(vec2(1, 1)), l = t(vec2(-1, -1)), m = t(vec2(1, -1));
  vec3 col = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  if (u_brightPass == 1) {
    col = min(col, vec3(16.0)); // tame fireflies
    // Luminance, not max channel: saturated blues/magentas aren't "highlights".
    float br = dot(col, vec3(0.2126, 0.7152, 0.0722));
    float rq = clamp(br - u_threshold + u_knee, 0.0, 2.0 * u_knee);
    rq = rq * rq / (4.0 * u_knee + 1e-5);
    col *= max(rq, br - u_threshold) / max(br, 1e-5);
  }
  o = vec4(col, 1.0);
}`,qc=`#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 o;
uniform sampler2D u_low;
uniform sampler2D u_cur;
uniform vec2 u_texel;  // texel size of u_low
uniform float u_curWeight;
vec3 t(vec2 off) { return texture(u_low, v_uv + off * u_texel).rgb; }
void main() {
  vec3 s = t(vec2(-1, -1)) + t(vec2(1, -1)) + t(vec2(-1, 1)) + t(vec2(1, 1));
  s += 2.0 * (t(vec2(0, -1)) + t(vec2(-1, 0)) + t(vec2(1, 0)) + t(vec2(0, 1)));
  s += 4.0 * t(vec2(0, 0));
  vec3 col = s / 16.0;
  if (u_curWeight > 0.0) col += texture(u_cur, v_uv).rgb * u_curWeight;
  o = vec4(col, 1.0);
}`,Wc=`#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D u_tex;
uniform vec2 u_dst;
uniform int u_moments;
uniform float u_scale;
${Be}
void main() {
  vec2 src = vec2(textureSize(u_tex, 0));
  vec2 ratio = src / u_dst;
  ivec2 taps = ivec2(clamp(ceil(ratio), vec2(1.0), vec2(8.0)));
  vec2 origin = floor(gl_FragCoord.xy) * ratio;
  ivec2 mx = ivec2(src) - 1;
  vec4 sum = vec4(0.0);
  for (int j = 0; j < 8; j++) {
    if (j >= taps.y) break;
    for (int i = 0; i < 8; i++) {
      if (i >= taps.x) break;
      vec2 pos = origin + (vec2(float(i), float(j)) + 0.5) / vec2(taps) * ratio;
      vec4 s = texelFetch(u_tex, clamp(ivec2(pos), ivec2(0), mx), 0);
      if (u_moments == 1) {
        vec3 lin = clamp(s.rgb / u_scale, 0.0, 65504.0);
        float l = log2(max(luma(lin), 1e-4));
        float d = log2(max(min(lin.r, min(lin.g, lin.b)), 1e-4));
        s = vec4(l, l * l, d, d * d);
      }
      sum += s;
    }
  }
  o = sum / float(taps.x * taps.y);
}`,Hc=`#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D u_tex;
uniform ivec2 u_dir;
uniform int u_radius;
void main() {
  ivec2 mx = textureSize(u_tex, 0) - 1;
  ivec2 p = ivec2(gl_FragCoord.xy);
  float sigma = max(float(u_radius) * 0.5, 0.5);
  vec4 total = vec4(0.0);
  float ws = 0.0;
  for (int k = -32; k <= 32; k++) {
    if (k < -u_radius || k > u_radius) continue;
    float w = exp(-float(k * k) / (2.0 * sigma * sigma));
    total += texelFetch(u_tex, clamp(p + u_dir * k, ivec2(0), mx), 0) * w;
    ws += w;
  }
  o = total / ws;
}`,Uc=`#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D u_tex;
uniform float u_eps;
void main() {
  vec4 m = texelFetch(u_tex, ivec2(gl_FragCoord.xy), 0);
  vec2 mean = vec2(m.x, m.z);
  vec2 v = max(vec2(m.y, m.w) - mean * mean, 0.0);
  vec2 a = v / (v + u_eps);
  vec2 b = mean * (1.0 - a);
  o = vec4(a.x, b.x, a.y, b.y);
}`,Xc=`#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 o;
uniform sampler2D u_tex;
uniform float u_amount;     // slider / 100
uniform float u_brightness; // RapidRAW units (slider / 0.8)
uniform float u_whites;     // RapidRAW units (slider / 40)
${Be}
// flare.wgsl apply_filmic_exposure (linear light).
vec3 filmic(vec3 c, float adj) {
  if (adj == 0.0) return c;
  float y = luma(c);
  if (abs(y) < 0.00001) return c;
  float scale = exp2(adj * 0.05);
  float k = exp2(-adj * 0.95 * 1.2);
  float ya = abs(y);
  float fl = floor(ya);
  float fr = ya - fl;
  float ny = sign(y) * (fl + fr / (fr + (1.0 - fr) * k)) * scale;
  return vec3(ny) + (c - y) * pow(ny / y, 0.8);
}
void main() {
  vec3 c = filmic(texture(u_tex, v_uv).rgb, u_brightness);
  if (u_whites != 0.0) c /= max(1.0 - u_whites * 0.25, 0.01);
  float l = luma(c);
  float thr = mix(0.88, 0.50, clamp(u_amount, 0.0, 1.0));
  float knee = 0.15;
  float x = min(l, 1.0) - thr + knee;
  float b = x <= 0.0 ? 0.0 : x < knee * 2.0 ? x * x / (knee * 4.0) : x - knee;
  o = vec4(c * (b / max(l, 0.001)), 1.0);
}`,Vc=`#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 o;
uniform sampler2D u_tex;    // the threshold map (linear filtering, clamped)
uniform float u_amount;
uniform float u_aspect;     // frame width / height
vec3 S(vec2 uv) { return texture(u_tex, clamp(uv, 0.0, 1.0)).rgb; }
bool inside(vec2 p) { return p.x >= 0.0 && p.x <= 1.0 && p.y >= 0.0 && p.y <= 1.0; }
vec2 spikeDir(int spike, float aspect) {
  float angle = float(spike) * 3.14159265 / 6.0 + 0.5236;
  vec2 dir = vec2(cos(angle), sin(angle));
  dir.x /= aspect;
  return normalize(dir);
}
vec3 starburstRays(vec2 uv, float aspect) {
  vec3 result = vec3(0.0);
  for (int spike = 0; spike < 6; spike++) {
    vec2 dir = spikeDir(spike, aspect);
    vec3 ray = vec3(0.0);
    float ws = 0.0;
    for (int i = 1; i <= 24; i++) {
      float t = float(i) / 24.0;
      float dist = t * t * 0.65;
      float falloff = exp(-dist * 2.5) + 0.4 * exp(-dist * 0.8);
      for (int sgn = 0; sgn < 2; sgn++) {
        float s = sgn == 0 ? 1.0 : -1.0;
        vec2 p = uv + s * dir * dist;
        if (inside(p)) {
          ray.r += S(uv + s * dir * dist * 1.01).r * falloff;
          ray.g += S(p).g * falloff;
          ray.b += S(uv + s * dir * dist * 0.99).b * falloff;
          ws += falloff;
        }
      }
    }
    if (ws > 0.0) result += ray / ws;
  }
  return result / 6.0 * 3.0;
}
vec3 starburstInner(vec2 uv, float aspect) {
  vec3 result = vec3(0.0);
  for (int spike = 0; spike < 6; spike++) {
    vec2 dir = spikeDir(spike, aspect);
    vec3 ray = vec3(0.0);
    float ws = 0.0;
    for (int i = 1; i <= 16; i++) {
      float dist = float(i) / 16.0 * 0.2;
      float falloff = exp(-dist * 8.0);
      if (inside(uv + dir * dist)) { ray += S(uv + dir * dist) * falloff; ws += falloff; }
      if (inside(uv - dir * dist)) { ray += S(uv - dir * dist) * falloff; ws += falloff; }
    }
    if (ws > 0.0) result += ray / ws;
  }
  return result / 6.0 * 2.0;
}
vec3 radialGlow(vec2 uv, float aspect) {
  vec3 result = S(uv) * 2.0;
  float ws = 2.0;
  for (int ring = 1; ring <= 3; ring++) {
    float radius = float(ring) / 3.0 * 0.08;
    float rw = exp(-radius * radius * 200.0);
    for (int s = 0; s < 12; s++) {
      float angle = float(s) * 6.28318 / 12.0 + float(ring) * 0.5;
      vec2 off = vec2(cos(angle), sin(angle)) * radius;
      off.x /= aspect;
      vec2 p = uv + off;
      if (inside(p)) { result += S(p) * rw; ws += rw; }
    }
  }
  return result / ws;
}
vec3 irisPattern(vec2 uv, float aspect) {
  vec3 result = vec3(0.0);
  float cd = length((uv - 0.5) * vec2(aspect, 1.0));
  vec3 src = S(vec2(1.0) - uv);
  vec4 radii = vec4(0.15, 0.25, 0.35, 0.48);
  vec4 widths = vec4(0.02, 0.025, 0.03, 0.035);
  vec4 gains = vec4(0.4, 0.3, 0.2, 0.15);
  vec2 av = (uv - 0.5) * vec2(aspect, 1.0);
  float hexMod = 0.9 + 0.1 * pow(abs(cos(atan(av.y, av.x) * 3.0)), 4.0);
  for (int r = 0; r < 4; r++) result += src * exp(-pow((cd - radii[r]) / widths[r], 2.0)) * gains[r] * hexMod;
  return result * vec3(0.7, 0.8, 1.0);
}
vec3 ghost(vec2 guv, vec2 av, float lo, float hi, vec3 tint, float gain) {
  float vig = 1.0 - smoothstep(lo, hi, length((guv - 0.5) * av));
  return S(guv) * tint * gain * vig;
}
void main() {
  vec2 uv = v_uv;
  float aspect = u_aspect;
  vec2 av = vec2(aspect, 1.0);
  vec2 fuv = vec2(1.0) - uv;
  vec3 flare = starburstRays(uv, aspect) * vec3(1.0, 0.95, 0.85) * 3.5;
  flare += starburstInner(uv, aspect) * vec3(1.0, 0.9, 0.8) * 1.5;
  flare += radialGlow(uv, aspect) * vec3(1.0, 0.95, 0.9) * 0.4;
  flare += irisPattern(uv, aspect) * 0.2;
  flare += ghost(0.5 + (fuv - 0.5) * 0.75, av, 0.15, 0.6, vec3(1.0, 0.92, 0.85), 0.05);
  flare += ghost(0.5 + (fuv - 0.5) * 0.4, av, 0.1, 0.45, vec3(0.92, 1.0, 0.95), 0.07);
  flare += ghost(0.5 + (fuv - 0.5) * 0.2, av, 0.08, 0.35, vec3(0.95, 0.97, 1.0), 0.08);
  flare += ghost(0.5 + (fuv - 0.5) * 0.12, av, 0.05, 0.25, vec3(1.0, 1.0, 0.97), 0.07);
  vec2 g5 = 0.5 + (uv - 0.5) * 1.8;
  if (g5.x > 0.0 && g5.x < 1.0 && g5.y > 0.0 && g5.y < 1.0) flare += ghost(g5, av, 0.25, 0.75, vec3(0.85, 0.9, 1.0), 0.03);
  vec2 g6 = 0.5 + (fuv - 0.5) * 1.3;
  if (g6.x > 0.0 && g6.x < 1.0 && g6.y > 0.0 && g6.y < 1.0) flare += ghost(g6, av, 0.2, 0.55, vec3(1.0, 0.9, 0.95), 0.03);
  flare += ghost(0.5 + (fuv - 0.5) * 0.55, av, 0.2, 0.5, vec3(0.97, 0.95, 1.0), 0.04);
  vec3 halo = S(fuv);
  float cd = length((uv - 0.5) * av);
  flare += halo * vec3(0.85, 0.92, 1.0) * exp(-pow((cd - 0.4) / 0.05, 2.0)) * 0.07;
  flare += halo * vec3(0.92, 0.88, 1.0) * exp(-pow((cd - 0.22) / 0.035, 2.0)) * 0.05;
  flare += halo * vec3(0.85, 0.95, 0.97) * exp(-pow((cd - 0.55) / 0.06, 2.0)) * 0.03;
  vec3 streak = vec3(0.0);
  float len = 0.4 / aspect;
  float tw = 0.0;
  for (int i = 0; i < 64; i++) {
    float t = float(i) / 63.0 * 2.0 - 1.0;
    float off = t * len;
    float w = exp(-t * t * 3.5);
    tw += w;
    float sx = uv.x + off;
    if (sx > 0.0 && sx < 1.0) {
      streak.r += S(vec2(uv.x + off * 1.015, uv.y)).r * w;
      streak.g += S(vec2(sx, uv.y)).g * w;
      streak.b += S(vec2(uv.x + off * 0.985, uv.y)).b * w;
    }
  }
  flare += streak / tw * vec3(0.85, 0.92, 1.0);
  o = vec4(flare * u_amount * 1.5, 1.0);
}`,Sa=`#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 o;
uniform sampler2D u_tex;   // the base pass (linear, exposure applied)
uniform vec2 u_texel;      // one source texel
${Be}
void main() {
  vec3 c = vec3(0.0);
  for (int i = -1; i <= 1; i++) c += min(texture(u_tex, v_uv + vec2(0.0, float(i) * u_texel.y)).rgb, vec3(16.0));
  c /= 3.0;
  // Only the brightest points throw a streak: lamps, the sun, specular glints. The brightest
  // channel, so a coloured stage lamp counts (log footage and RAW go past 1.0, a JPEG tops out there).
  float mx = max(c.r, max(c.g, c.b));
  float m = smoothstep(0.5, 0.95, mx);
  // Points, not areas: a lit costume or a white wall is about as bright as its surroundings
  // (about 1% of the frame's height away), a lamp stands out from them.
  vec2 r = vec2(0.012 * u_texel.x / u_texel.y, 0.012);
  float around = 0.0;
  for (int i = 0; i < 8; i++) {
    float t = float(i) * 0.785398163;
    vec3 n = texture(u_tex, v_uv + vec2(cos(t), sin(t)) * r).rgb;
    around += max(n.r, max(n.g, n.b));
  }
  around /= 8.0;
  m *= smoothstep(0.3, 0.65, (mx - around) / max(mx, 1e-3));
  o = vec4(c * m * m * (1.0 + max(mx - 1.0, 0.0)), 1.0);
}`,Ma=`#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 o;
uniform sampler2D u_tex;
uniform vec2 u_dir;     // tap spacing and direction, uv
uniform float u_decay;  // weight falloff per tap
uniform float u_keep;   // share of the core kept
void main() {
  vec3 core = texture(u_tex, v_uv).rgb;
  vec3 s = core;
  float wsum = 1.0;
  float w = 1.0;
  for (int i = 1; i <= 8; i++) {
    w *= u_decay;
    s += (texture(u_tex, v_uv + float(i) * u_dir).rgb + texture(u_tex, v_uv - float(i) * u_dir).rgb) * w;
    wsum += 2.0 * w;
  }
  o = vec4(s / wsum * (1.0 - u_keep) + core * u_keep, 1.0);
}`,Yc=`#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 o;
uniform sampler2D u_tex;   // the base pass (linear, exposure applied)
uniform vec2 u_texel;      // one source texel
uniform vec2 u_cell;       // one cell, in source uv
uniform vec2 u_white;      // scene values that render near white: where stars start, and full white
${Be}
float bright(vec3 c) { return max(c.r, max(c.g, c.b)); }
void main() {
  vec3 col = vec3(0.0);
  float area = 0.0;
  float mx = 0.0;
  // 6 × 6 taps across the cell: each stands for 1/36 of its area.
  for (int y = 0; y < 6; y++) {
    for (int x = 0; x < 6; x++) {
      vec2 uv = v_uv + (vec2(float(x), float(y)) - 2.5) / 6.0 * u_cell;
      // Brightness relative to white, so only lights that render near white make stars, whatever
      // the colour science (Color Science 2's scene values run far above 1; a dusk sky sits near 1).
      vec3 c = min(texture(u_tex, uv).rgb / u_white.y, vec3(16.0));
      float b = bright(c);
      float w = smoothstep(u_white.x / u_white.y, 1.0, b) * max(b, 1.0);
      area += w;
      col += c * w;
      mx = max(mx, b);
    }
  }
  if (area <= 0.0) { o = vec4(0.0); return; }
  col /= max(bright(col), 1e-4);
  // Points, not areas: a star needs dark round it. Of 16 points on a ring about 2% of the frame's
  // height out, at most a few may be about as bright (a lamp's own arm, a wire), and the ring on the
  // whole must be well below the point, so a sky, a window, a white wall and their edges throw nothing.
  vec2 r = vec2(0.02 * u_texel.x / u_texel.y, 0.02);
  float near = 0.0;
  float ringMean = 0.0;
  for (int i = 0; i < 16; i++) {
    float t = (float(i) + 0.5) * 0.392699082;
    float b = bright(texture(u_tex, v_uv + vec2(cos(t), sin(t)) * r).rgb) / u_white.y;
    near += step(0.8 * mx, b);
    ringMean += b / 16.0;
  }
  float m = (1.0 - smoothstep(0.15, 0.35, near / 16.0)) * (1.0 - smoothstep(0.55, 0.85, ringMean / max(mx, 1e-3)));
  // Isolated lights, not a field of them: many bright bits close together (foliage, a lit window
  // grid) are damped by how many of their wider surroundings are about as bright. A short row of
  // lights (a brake light's LEDs) keeps its stars.
  vec2 r2 = r * 2.0;
  float crowd = 0.0;
  for (int i = 0; i < 24; i++) {
    float t = (float(i) + 0.5) * 0.261799388;
    crowd += step(0.75 * mx, bright(texture(u_tex, v_uv + vec2(cos(t), sin(t)) * r2).rgb) / u_white.y);
  }
  m *= 1.0 - smoothstep(0.2, 0.45, crowd / 24.0);
  // Energy: clipped area in units of the frame's height² (scale-free).
  float cellArea = (u_cell.x / u_texel.x) * (u_cell.y / u_texel.y) * u_texel.y * u_texel.y;
  o = vec4(col, area / 36.0 * cellArea * m);
}`,Kc=`#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 o;
uniform sampler2D u_tex;   // step 1's cells
uniform sampler2D u_src;   // the base pass
uniform float u_min;       // the least energy that makes a star
uniform int u_mode;        // 0: the light's colour and energy; 1: its centre (uv) and energy
uniform vec2 u_white;      // as step 1
float bright(vec3 c) { return max(c.r, max(c.g, c.b)); }
void main() {
  ivec2 size = textureSize(u_tex, 0);
  ivec2 p = ivec2(v_uv * vec2(size));
  vec4 c = texelFetch(u_tex, p, 0);
  if (c.a <= 0.0) { o = vec4(0.0); return; }
  float sum = 0.0;
  for (int y = -2; y <= 2; y++) {
    for (int x = -2; x <= 2; x++) {
      ivec2 q = clamp(p + ivec2(x, y), ivec2(0), size - 1);
      float e = texelFetch(u_tex, q, 0).a;
      // Ties go to the lower-left cell, so two equal cells don't both win.
      if (e > c.a || (e == c.a && (y < 0 || (y == 0 && x < 0)))) { o = vec4(0.0); return; }
      sum += e;
    }
  }
  if (sum < u_min) { o = vec4(0.0); return; }
  if (u_mode == 0) { o = vec4(c.rgb, sum); return; }
  // The light's centre: brightness-weighted, over the 3 × 3 cells around the seed.
  vec2 cuv = (vec2(p) + 0.5) / vec2(size);
  vec2 cs = 1.0 / vec2(size);
  vec2 acc = vec2(0.0);
  float wsum = 0.0;
  for (int y = 0; y < 12; y++) {
    for (int x = 0; x < 12; x++) {
      vec2 uv = cuv + (vec2(float(x), float(y)) - 5.5) / 4.0 * cs;
      float w = smoothstep(u_white.x, u_white.y, bright(texture(u_src, uv).rgb));
      acc += uv * w;
      wsum += w;
    }
  }
  o = vec4(wsum > 0.0 ? acc / wsum : cuv, 0.0, sum);
}`,Jc=`#version 300 es
precision highp float;
uniform sampler2D u_seed;   // step 2
uniform sampler2D u_centre;  // step 2, its centres
uniform vec2 u_px;          // the target's size in pixels
uniform float u_len;        // the reference ray length, in pixels (a typical street lamp)
uniform float u_eref;       // that lamp's energy
out vec2 v_p;               // this fragment's offset from the light, in pixels
out vec3 v_col;
out float v_e;              // energy relative to the reference lamp
out float v_len;            // ray length, pixels
out float v_core;           // the light's own radius, pixels
void main() {
  ivec2 size = textureSize(u_seed, 0);
  ivec2 cell = ivec2(gl_InstanceID % size.x, gl_InstanceID / size.x);
  vec4 s = texelFetch(u_seed, cell, 0);
  if (s.a <= 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec2 c = texelFetch(u_centre, cell, 0).xy;
  float e = s.a / u_eref;
  float len = u_len * clamp(sqrt(e), 0.2, 1.3);
  v_col = s.rgb;
  v_e = e;
  v_len = len;
  // The clipped area as a disc: its radius in pixels.
  v_core = sqrt(s.a * u_px.y * u_px.y / 3.14159);
  vec2 corner = vec2(float((gl_VertexID & 1) * 2 - 1), float((gl_VertexID >> 1 & 1) * 2 - 1));
  if (gl_VertexID >= 4) corner = gl_VertexID == 4 ? vec2(1.0, -1.0) : vec2(-1.0, 1.0);
  vec2 half_ = vec2(len * 1.08 + 4.0);
  v_p = corner * half_;
  gl_Position = vec4((c + v_p / u_px) * 2.0 - 1.0, 0.0, 1.0);
}`,Zc=`#version 300 es
precision highp float;
in vec2 v_p;
in vec3 v_col;
in float v_e;
in float v_len;
in float v_core;
out vec4 o;
uniform vec2 u_dirs[4];     // each pair of rays' direction (unit, pixels)
uniform float u_pairWeight[4];
uniform int u_pairs;
uniform float u_gain;
uniform float u_falloff;    // the falloff's power (Softness: lower = more even rays)
uniform float u_chroma;     // how much further red reaches than blue
uniform float u_width;      // Thickness: the rays' width, times the light's own
uniform float u_glow;       // Glow: the halo round the light
uniform float u_colorize;   // Colour: 0 white rays, 1 the light's own colour
${Be}
float ray(float t, float s, float len, float w0) {
  float u = t / len;
  if (u >= 1.0) return 0.0;
  // Width: the light's own at the core, tapering to a hair at the tip.
  float w = max(0.45, w0 * pow(1.0 - u, 1.3));
  float across = exp(-0.5 * s * s / (w * w));
  float t0 = max(1.5, 0.05 * len + w0);
  float along = pow(t0 / (t0 + t), u_falloff) * (1.0 - smoothstep(0.55, 1.0, u));
  return across * along;
}
void main() {
  float r = length(v_p);
  // Diffraction spikes stay thin whatever the light's size: about a pixel, a little more for big lights.
  float w0 = clamp(0.55 + 0.1 * v_core, 0.55, 2.0) * u_width;
  vec3 spikes = vec3(0.0);
  for (int k = 0; k < 4; k++) {
    if (k >= u_pairs) break;
    vec2 d = u_dirs[k];
    float t = abs(dot(v_p, d));
    float s = abs(d.x * v_p.y - d.y * v_p.x);
    float wk = u_pairWeight[k];
    spikes.r += wk * ray(t, s, v_len * (1.0 + u_chroma), w0);
    spikes.g += wk * ray(t, s, v_len, w0);
    spikes.b += wk * ray(t, s, v_len * (1.0 - u_chroma), w0);
  }
  // A soft halo round the light: the glass spreads a little light every way.
  float rc = clamp(v_core, 1.0, 8.0);
  float rh = 2.5 * rc + 0.04 * v_len;
  float halo = u_glow * pow(1.0 + (r * r) / (rh * rh), -1.5) * (1.0 - smoothstep(0.2 * v_len, 0.6 * v_len, r));
  float gain = u_gain * clamp(sqrt(v_e), 0.4, 2.0);
  vec3 tint = mix(vec3(1.0), v_col, u_colorize);
  vec3 light = (spikes + halo) * tint * gain;
  o = vec4(max(light, 0.0), 0.0);
}`,Qc=`#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 o;
uniform sampler2D u_tex;   // the base pass (linear, before exposure)
uniform float u_ev;        // exposure gain
uniform float u_cut;       // threshold, linear
${Be}
void main() {
  vec3 c = min(texture(u_tex, v_uv).rgb * u_ev, vec3(16.0));
  float l = luma(max(c, 0.0));
  o = vec4(c * smoothstep(u_cut, u_cut * 1.8 + 0.05, l), 1.0);
}`,e2=`#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 o;
uniform sampler2D u_src;
uniform vec2 u_px; // one destination pixel, in uv
uniform int u_luma;
void main() {
  vec2 q = u_px * 0.25;
  vec3 c = 0.25 * (texture(u_src, v_uv - q).rgb + texture(u_src, v_uv + q).rgb +
                   texture(u_src, v_uv + vec2(q.x, -q.y)).rgb + texture(u_src, v_uv + vec2(-q.x, q.y)).rgb);
  float y = u_luma == 1 ? dot(clamp(c, 0.0, 4.0), vec3(0.2126, 0.7152, 0.0722)) : c.r;
  o = vec4(y, 0.0, 0.0, 1.0);
}`,t2=`#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 o;
uniform sampler2D u_cur;
uniform sampler2D u_prev;
uniform sampler2D u_init; // the next coarser level's flow, in its pixels
uniform int u_hasInit;
uniform vec2 u_up; // this level's size over the coarser one's
uniform int u_radius;
uniform int u_subpx;
float cost(float cur[25], ivec2 p, ivec2 d, ivec2 sz) {
  float c = 0.0;
  for (int j = 0; j < 5; j++)
    for (int i = 0; i < 5; i++)
      c += abs(cur[j * 5 + i] - texelFetch(u_prev, clamp(p + ivec2(i - 2, j - 2) - d, ivec2(0), sz - 1), 0).r);
  // Ties and textureless areas go to "not moving".
  return c + 0.004 * length(vec2(d)) + (d == ivec2(0) ? 0.0 : 0.03);
}
void main() {
  ivec2 sz = textureSize(u_cur, 0);
  ivec2 p = ivec2(gl_FragCoord.xy);
  float cur[25];
  for (int j = 0; j < 5; j++)
    for (int i = 0; i < 5; i++) cur[j * 5 + i] = texelFetch(u_cur, clamp(p + ivec2(i - 2, j - 2), ivec2(0), sz - 1), 0).r;
  ivec2 d0 = u_hasInit == 1 ? ivec2(round(texture(u_init, v_uv).rg * u_up)) : ivec2(0);
  float best = 1e9;
  ivec2 bd = d0;
  for (int dy = -u_radius; dy <= u_radius; dy++)
    for (int dx = -u_radius; dx <= u_radius; dx++) {
      ivec2 d = d0 + ivec2(dx, dy);
      float c = cost(cur, p, d, sz);
      if (c < best) { best = c; bd = d; }
    }
  // Also around "not moving": a coarse guess spills past a moving thing's edges, and ±1 a level
  // can't bring the still pixels beside it back to zero.
  if (u_hasInit == 1)
    for (int dy = -1; dy <= 1; dy++)
      for (int dx = -1; dx <= 1; dx++) {
        ivec2 d = ivec2(dx, dy);
        float c = cost(cur, p, d, sz);
        if (c < best) { best = c; bd = d; }
      }
  vec2 f = vec2(bd);
  if (u_subpx == 1) {
    float xm = cost(cur, p, bd - ivec2(1, 0), sz), xp = cost(cur, p, bd + ivec2(1, 0), sz);
    float ym = cost(cur, p, bd - ivec2(0, 1), sz), yp = cost(cur, p, bd + ivec2(0, 1), sz);
    f.x += clamp(0.5 * (xm - xp) / max(xm - 2.0 * best + xp, 1e-5), -0.5, 0.5);
    f.y += clamp(0.5 * (ym - yp) / max(ym - 2.0 * best + yp, 1e-5), -0.5, 0.5);
  }
  o = vec4(f, 0.0, 1.0);
}`,i2=`#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 o;
uniform sampler2D u_flow;
uniform sampler2D u_lum;
void main() {
  ivec2 sz = textureSize(u_flow, 0);
  ivec2 p = ivec2(gl_FragCoord.xy);
  float lc = texelFetch(u_lum, p, 0).r;
  vec2 acc = vec2(0.0);
  float ws = 0.0;
  for (int j = -2; j <= 2; j++)
    for (int i = -2; i <= 2; i++) {
      ivec2 q = clamp(p + ivec2(i, j), ivec2(0), sz - 1);
      float w = exp(-abs(texelFetch(u_lum, q, 0).r - lc) * 30.0);
      acc += w * texelFetch(u_flow, q, 0).rg;
      ws += w;
    }
  o = vec4(acc / ws, 0.0, 1.0);
}`,n2=`#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 o;
uniform sampler2D u_src;
uniform sampler2D u_flow; // in the flow's pixels
uniform float u_scale; // shutter time over the time between the frames
void main() {
  vec2 f = texture(u_flow, v_uv).rg;
  float fl = length(f);
  // Under a third of a flow pixel is match noise, not motion.
  f *= max(fl - 0.35, 0.0) / max(fl, 1e-5);
  vec2 ext = f / vec2(textureSize(u_flow, 0)) * u_scale;
  float len = length(ext);
  if (len > 0.08) ext *= 0.08 / len;
  if (len * float(textureSize(u_src, 0).x) < 0.5) {
    o = vec4(texture(u_src, v_uv).rgb, 1.0);
    return;
  }
  vec3 acc = vec3(0.0);
  for (int i = 0; i < 16; i++) {
    float t = (float(i) + 0.5) / 16.0 - 0.5;
    acc += pow(max(texture(u_src, v_uv + ext * t).rgb, 0.0), vec3(2.2));
  }
  o = vec4(pow(acc / 16.0, vec3(1.0 / 2.2)), 1.0);
}`,o2=`#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 o;
uniform sampler2D u_src;
uniform sampler2D u_hist;
uniform float u_alpha; // how much of the new frame goes in (1 = start over)
uniform int u_mode;
void main() {
  if (u_mode == 1) {
    o = vec4(pow(max(texture(u_hist, v_uv).rgb, 0.0), vec3(1.0 / 2.2)), 1.0);
    return;
  }
  vec3 s = pow(max(texture(u_src, v_uv).rgb, 0.0), vec3(2.2));
  vec3 m = mix(texture(u_hist, v_uv).rgb, s, u_alpha);
  // u_mode 2, light trails: a pixel keeps the brightest it has been, fading back at the shutter's rate.
  o = vec4(u_mode == 2 ? max(s, m) : m, 1.0);
}`,Vs=`
uniform sampler2D u_src;
uniform sampler2D u_hist; // the last frame's output
uniform sampler2D u_flow; // in the flow's pixels: this pixel was at (here − flow) in the last frame
const vec3 W = vec3(0.2126, 0.7152, 0.0722);
vec2 nrAlign(vec2 uv, out vec3 cs, out vec3 hs) {
  vec2 f = texture(u_flow, uv).rg;
  float fl = length(f);
  // Under a third of a flow pixel is match noise, not motion.
  f *= max(fl - 0.35, 0.0) / max(fl, 1e-5);
  vec2 hv = uv - f / vec2(textureSize(u_flow, 0));
  vec2 px = 1.0 / vec2(textureSize(u_src, 0));
  cs = vec3(0.0);
  hs = vec3(0.0);
  for (int j = -1; j <= 1; j++)
    for (int i = -1; i <= 1; i++) {
      vec2 d = vec2(float(i), float(j)) * px;
      cs += texture(u_src, uv + d).rgb;
      hs += texture(u_hist, hv + d).rgb;
    }
  cs /= 9.0;
  hs /= 9.0;
  return hv;
}`,a2=`#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 o;
${Vs}
uniform vec2 u_nr; // blend cap (0 = just the frame), threshold for a 3 × 3 mean's difference
void main() {
  vec3 c = texture(u_src, v_uv).rgb;
  if (u_nr.x <= 0.0) { o = vec4(c, 1.0); return; }
  vec3 cs, hs;
  vec2 hv = nrAlign(v_uv, cs, hs);
  vec3 h = texture(u_hist, hv).rgb;
  float T = u_nr.y;
  float dl = abs(dot(cs - hs, W));
  float dc = length((cs - dot(cs, W)) - (hs - dot(hs, W)));
  // A wide luma falloff: a hard cut-off leaves noise-tail pixels untouched among cleaned ones,
  // which reads as speckle.
  float wl = u_nr.x * (1.0 - smoothstep(0.5 * T, 1.5 * T, dl));
  float wc = u_nr.x * (1.0 - smoothstep(0.75 * T, 1.5 * T, dc));
  float y = mix(dot(c, W), dot(h, W), wl);
  vec3 ch = mix(c - dot(c, W), h - dot(h, W), wc);
  o = vec4(ch + y, 1.0);
}`,r2=`#version 300 es
precision highp float;
out vec4 o;
${Vs}
uniform ivec2 u_origin;
void main() {
  vec2 uv = (vec2(u_origin) + gl_FragCoord.xy) / vec2(textureSize(u_src, 0));
  vec3 cs, hs;
  nrAlign(uv, cs, hs);
  o = vec4(dot(cs - hs, W), 0.0, 0.0, 1.0);
}`,Bn=`#version 300 es
precision highp float;
precision highp sampler3D;
in vec2 v_uv;
layout(location = 0) out vec4 o;
// With later colour nodes: the ungraded skin colour (rgb, display) and skin mask (a), for the last
// node to pull skin back after the whole grade.
layout(location = 1) out vec4 o_skin;

// Photo masks (local adjustments, lib/masks.ts): one 8-bit layer per mask, in the source photo,
// so they follow straighten, flips, transform and lens correction. Each mask's adjustments are
// added to the global ones where it is on, as in RapidRAW.
precision highp sampler2DArray;
uniform sampler2DArray u_masks;
uniform int u_maskCount;     // 0 = none
uniform sampler2D u_srcMap;  // BASE's o_src: each pixel's source position
uniform vec4 u_maskCrop;     // the decoded part of the photo (x, y, w, h): export may decode only a window
// Per mask, three vec4s: exposure (EV), contrast, highlights, shadows | whites, blacks, temperature, tint
// | saturation, clarity, dehaze, sharpness (all but exposure slider / 100).
uniform vec4 u_maskAdj[24];
// Per mask, two vec4s narrowing it to a range (lib/masks.ts rangeUniform): (brightness min, max,
// fade, on) | (hue°, half width°, fade°, minimum saturation; < 0 = colour off).
uniform vec4 u_maskRange[16];
uniform int u_maskOverlay;   // the layer shown red, -1 = none
float maskAt(vec2 uv, int i) {
  vec2 q = texture(u_srcMap, uv).xy;
  if (q.x < 0.0 || q.y < 0.0 || q.x > 1.0 || q.y > 1.0) return 0.0;
  return texture(u_masks, vec3(u_maskCrop.xy + q * u_maskCrop.zw, float(i))).r;
}

// Every setting is in RapidRAW's own units (image_processing.rs SCALES), and the steps below run
// in RapidRAW's order with its formulas (shader.wgsl), so a look matches RapidRAW's render.
uniform sampler2D u_base;     // linear, exposure applied (u_ev)
uniform vec2 u_baseTexel;
uniform float u_ev;           // the exposure gain in u_base: RapidRAW measures local detail before exposure
// Guided-filter coefficients of log2 luma (GF_* in renderer.ts), read with texelFetch:
uniform sampler2D u_gfClarity; // xy: clarity (radius 8 at 1080p)
uniform sampler2D u_gfTonal;   // xy: tonal base (radius 10)
uniform sampler2D u_gfCoarse;  // xy: structure / broad (radius 40), zw: the dark channel (dehaze)
uniform sampler2D u_wideTex;   // sRGB-encoded wide blur of the frame before exposure (glow, negative dehaze)
uniform sampler2D u_softTex;   // sRGB-encoded soft blur (halation)
uniform sampler2D u_clarityTex; // fog
uniform sampler2D u_hazeTex;    // fog
uniform sampler2D u_curves; // 256x1, rgba = master, red, green, blue
uniform sampler3D u_lut;
uniform int u_lutLog;       // 0: the LUT takes display values; else it takes this log curve (INPUT_PROFILES index)
uniform mat3 u_lutGamut;    // linear Rec.709 → that camera's gamut

uniform int u_bypass;
uniform int u_toneMapper;   // 0: basic (sRGB), 1: AgX, 2: CST (scene-referred, u_cst)
uniform vec4 u_filmGrain;   // CST Film grain: amount (0 = off), film gauge (mm), grain size (1 = the gauge's), anamorphic squeeze (1 = spherical)
uniform int u_filmKeep;     // CST Film on Keep my colour: the grain goes on the picture's own colour (no film LUT)
uniform float u_filmDetail; // CST Film scan detail: unsharp amount, 0 = as rendered, below 0 softer
uniform vec2 u_filmGrainMix; // CST Film grain: in the shadows (1 = the film's own, 0 none), colour (1 = per layer, 0 mono)
uniform float u_filmHalStretch; // CST Film halation: sideways spread of an anamorphic squeeze, in uv (0 = round)
uniform vec4 u_filmHal;     // CST Film halation: strength per DWG layer (r, g), threshold (DWG linear, 0 = none), on (u_softTex holds its blur)
uniform vec3 u_filmD[64];   // the negative's CMY density along a grey ramp of DI log 0..1
uniform vec3 u_filmDmax;    // per layer: maximum density (with base)
uniform vec3 u_filmDmin;    // base density
uniform vec3 u_filmPart;    // silver particle area, µm²
uniform vec3 u_filmUni;     // grain uniformity
uniform vec4 u_cst;         // CST out: tone (0 none, 1 simple, 2 filmic, 3 film LUT in u_lut), gamut compress (0/1), output (0 app, 1 gamma 2.4), white
uniform float u_cstMix;     // CST out strength, 0..1: blend to the full CST out (1) from tone None / no gamut mapping (0); Film blends from Filmic
uniform float u_rollOff;    // 0..1: highlight roll-off under the basic tone mapper
uniform int u_flipY;
uniform float u_sharpness;
uniform float u_clarity;    // slider / 125
uniform float u_structure;  // slider / 125
uniform float u_brightness; // slider / 0.8
uniform float u_lift;       // slider / 1000: the black level's share of white (display)
// Primaries (lib/primaries.ts), on the display picture.
uniform int u_priOn;
uniform vec3 u_priLift;
uniform vec3 u_priGamma;
uniform vec3 u_priGain;
uniform vec3 u_priOffset;
uniform vec3 u_priMaster;   // lift, gamma, gain moving every channel
uniform float u_priLumMix;
uniform mat3 u_priHue;     // Legacy: hue as a turn about the grey axis
uniform float u_priHueT;   // Color Science 2: hue as the reference's chroma turn, radians
uniform float u_pivot;      // the tone Contrast turns around
uniform float u_centre;     // slider / 250
uniform vec2 u_centrePos;   // photos: Centré's centre, 0..1, y down
uniform float u_dehaze;     // slider / 750
uniform float u_glow;       // slider / 100
uniform float u_halation;   // slider / 100
uniform vec2 u_glowCutoff;  // glow, halation: shift of RapidRAW's bright cut-off (RapidReel's Threshold sliders)
uniform vec3 u_wbGains;     // white balance: natural-log LMS gains (lib/whiteBalance.ts)
uniform vec3 u_maskWb[8];   // each mask's own white balance gains
uniform float u_contrast;   // slider / 100
uniform vec4 u_tone;        // blacks / 40, shadows / 120, highlights / 120, whites / 40
uniform float u_whiteScale; // 1 / the White point's linear luminance: Whites and Highlights work up to the picture's own white
uniform float u_saturation;
uniform float u_vibrance;
uniform float u_density;   // subtractive colour, 0..1
uniform vec3 u_satGain;    // HSV saturation: gain (1 = none), lift and gamma (-1..1, 0 = none)
uniform vec3 u_printer;    // printer points as linear gains per channel (1 = none)
uniform int u_useCurves;
uniform int u_useHsl;
uniform vec3 u_hsl[8];      // hue × 0.3, saturation / 100, luminance / 100
uniform int u_useHueCurve;
uniform float u_hueCurve[72]; // hue vs hue: the turn in degrees every 5° of hue (hueCurve.ts)
uniform int u_useSpread;
uniform vec3 u_spread[4];   // colour spread: picked hue (degrees), amount (-1..1), range (degrees) (colorSpread.ts)
uniform int u_spreadShow;   // 1: grey out what the spread leaves alone (Show range)
uniform int u_spreadProbe;  // 1: output the hue entering the spread (the eyedropper), nothing else
float g_spreadW = 0.0;      // how much the spread reaches this pixel, for Show range
// Color grading wheels as RapidRAW applies them: each wheel is the offset it adds in
// linear light (tint and luminance, times that wheel's strength), weighted by its luma mask.
uniform int u_useGrading;
uniform vec3 u_gradeShadows;
uniform vec3 u_gradeMidtones;
uniform vec3 u_gradeHighlights;
uniform vec3 u_gradeGlobal;
uniform vec2 u_gradeParams; // balance (slider / 200), blending (slider / 100)
uniform int u_useCal;
uniform vec3 u_calHue;      // red, green, blue primary rotation (RapidRAW units: slider / 400)
uniform vec3 u_calSat;      // red, green, blue saturation (slider / 120)
uniform float u_calShadowsTint; // slider / 400
uniform float u_lutAmount;
uniform float u_lutSize;
uniform vec4 u_vignette;    // amount (-1..1), midpoint, roundness (-1..1), feather (0..1)
uniform vec3 u_grain;       // amount, size, roughness (0..1)
uniform float u_seed;
uniform vec4 u_sdrTrim;     // SDR trim (lift, gain, saturation, highlight): adjustments.sdrTrim; u_sdrTrimOn 0 = none
uniform int u_sdrTrimOn;
uniform float u_ditherLsb;  // one output step: 1/255, or 1/1023 for a 16-bit export to 10-bit video
// Color Science 2 timeline (phase 3): the clip's finished picture goes to its layer in DI log,
// undithered (present applies the output transform and the dither once, for the frame).
uniform int u_layerDI;
uniform vec2 u_outSize;
// Photo tools (RapidRAW). All off at their defaults, so video renders exactly as before.
uniform vec4 u_nr;          // luma, color (slider / 100), resolution scale (short side / 1080), exposure gain
uniform float u_sharpThreshold; // slider / 100
uniform float u_flare;      // slider / 100
uniform sampler2D u_mistTex;   // sRGB-encoded medium blur (diffusion filter)
uniform sampler2D u_streakTex; // horizontal streaks from bright points (linear)
uniform vec2 u_mist;        // amount (0..1), style (0 black, 1 gold, 2 white)
uniform vec4 u_streak;      // amount (0..1), tint rgb
uniform sampler2D u_motionTex; // motion glow: bright areas smeared along one direction (linear, exposed)
uniform float u_motionGlow; // amount (0..1)
uniform float u_polarizer;  // 0..1
uniform vec4 u_radial;      // amount (0..1), filter transmission rgb
uniform vec3 u_flow;        // amount (0..1), direction (unit, in output pixels, y down)
uniform float u_diopter;    // 0..1: a close-up diopter's soft, fringed edges
uniform float u_smartContrast; // slider / 100
uniform sampler2D u_flareTex;
uniform vec4 u_fog;         // amount, start, density, height (RapidRAW units), amount 0 = off
uniform vec2 u_fogMore;     // variation, glow
uniform vec3 u_fogTint;
uniform int u_fogDepth;     // the mask layer holding the depth map (0 nearest .. 1 furthest), -1 = by the frame's height
uniform vec2 u_vigCenter;   // 0..1, y down
// Skin (lib/skin.ts): on when any Skin setting or its overlay is.
uniform int u_skinOn;
uniform vec4 u_skin;        // protect (0..1), hue (degrees), saturation, luminance (slider / 100)
uniform float u_skinSmooth; // slider / 100
uniform int u_skinPeople;   // the mask layer holding the people map skin is limited to, -1 = none (or a clip's masks not made)
uniform int u_skinOverlay;  // 1: dim everything but skin (Show skin mask)
uniform int u_skinAgx;      // 1: under Output Space, skin is found and referenced on AgX (log input)
uniform float u_skinRefGain; // undoes the exposure folded scene and finishing nodes add (renderer.ts), for skin under Output Space
uniform int u_deferFinish;  // 1: node 1 of several (grain, mask overlay and dither come after the last node)

${Be}
${zc}
${jl}

float curve(float x, int ch) {
  float fx = clamp(x, 0.0, 1.0) * 255.0;
  int i0 = int(floor(fx));
  int i1 = min(i0 + 1, 255);
  vec4 a = texelFetch(u_curves, ivec2(i0, 0), 0);
  vec4 b = texelFetch(u_curves, ivec2(i1, 0), 0);
  float f = fx - float(i0);
  if (ch == 0) return mix(a.r, b.r, f);
  if (ch == 1) return mix(a.g, b.g, f);
  if (ch == 2) return mix(a.b, b.b, f);
  return mix(a.a, b.a, f);
}

// RapidRAW's AgX (agx_full_transform): into an inset, rotated Rec.2020 rendering space,
// log2 encode over [-15.2, +5] stops around 0.18, its toe / linear / shoulder sigmoid, gamma
// 2.4, back out. Linear sRGB in, display values out; highlights roll off instead of clipping.
const mat3 AGX_IN = mat3(0.568242342, 0.128118236, 0.073470808, 0.373125131, 0.778313625, 0.162096312, 0.058632527, 0.093568139, 0.764432880);
const mat3 AGX_OUT = mat3(1.940429221, -0.276003293, -0.143889960, -0.829610909, 1.306733340, -0.224840319, -0.110818312, -0.030730048, 1.368730279);
float agxSigmoid(float x) { return x / pow(1.0 + pow(x, 1.5), 1.0 / 1.5); }
float agxCurve(float x) {
  const float slope = 2.3843, tx = 0.6060606, ty = 0.43446;
  float r;
  if (x < tx) r = -1.0359 * agxSigmoid(slope * (x - tx) / -1.0359) + ty;
  else if (x <= tx) r = slope * x - 1.0112;
  else r = 1.3475 * agxSigmoid(slope * (x - tx) / 1.3475) + ty;
  return clamp(r, 0.0, 1.0);
}
${xs}
${$c}
${ys}
${Ts}
// CST out's Simple tone curve on scene-linear luminance: 18% grey stays 18%, u_cst.w rolls off to white.
float cstCurve(float y) {
  float w2 = u_cst.w * u_cst.w;
  float g = 0.18 * (1.0 + 0.18 / w2) / 1.18;
  return y * (1.0 + y / w2) / (1.0 + y) * (0.18 / g);
}
// Film grain, defined after hash / seedOffset below.
vec3 filmGrainAt(vec3 d);

// The bleach a Rec.709 clip's input carried under Color Science 2 (base target's alpha, read at the start
// of main): the output transform renders its scene back to exactly the picture, then follows the grade.
float g_bleach = 1.0;
// The base target's scene without its exposure (u_ev): the picture's own colours, read with g_bleach.
vec3 g_baseLin = vec3(0.0);

// CST out: linear Rec.709 (wide colours kept, negative) → tone map → saturation compression → encoding.
// Filmic: a hue-keeping tonescale with a path to white (lib/logCurves.ts FILMIC, filmicOut).
vec3 cstOutFull(vec3 lin) {
  vec3 c = lin;
  if (u_cst.x > 2.5) {
    // Film: the stock, print and scan baked into the LUT texture (lib/filmLut.ts), sampled in
    // DI log of DWG; it gives display-linear Rec.709, already in gamut.
    vec3 d = clamp(diEnc3(TO_DWG * lin), 0.0, 1.0);
    if (u_filmGrain.x > 0.0) d = filmGrainAt(d);
    c = texture(u_lut, (d * (u_lutSize - 1.0) + 0.5) / u_lutSize).rgb;
    // A JPG's pale highlights (g_bleach < 1) come in with only the colour the camera's own path to white
    // left them; the film's shoulder and the grade's highlight moves whiten them further, so the print
    // renders them white (pale pink petals). Where the picture was bleached and has a colour, carry the
    // picture's own colour onto the print's brightness: the base scene without its exposure, back through
    // the output transform with its bleach, is the JPG's pixel exactly (sdrInverse undone); with the
    // exposure it would climb the shoulder and whiten again. Neutral highlights keep the print's own
    // white. After the LUT: restoring the colour before it lands on the film's unstable
    // saturated highlights speckles. Log footage and Legacy clips have g_bleach 1: the film unchanged.
    if (g_bleach < 1.0) {
      vec3 p = clamp(odtCompress(odtRgb(g_baseLin, g_bleach)), 0.0, 1.0);
      float pm = max(max(p.r, p.g), max(p.b, 1e-6));
      float tint = smoothstep(0.03, 0.15, (pm - min(min(p.r, p.g), p.b)) / pm);
      // The camera's path to white took more of the colour the more it bleached: give back that share
      // (half of it, around the print's brightness), so the grade's own highlight moves leave it pink.
      float y = luma(c);
      vec3 q = p * (y / max(luma(p), 1e-6));
      q = clamp(y + (q - y) * (1.0 + 0.5 * (1.0 - g_bleach)), 0.0, 1.0);
      c = mix(c, q, smoothstep(1.0, 0.6, g_bleach) * tint);
    }
    c = clamp(c, 0.0, 1.0);
    return u_cst.z > 0.5 ? pow(c, vec3(1.0 / 2.4)) : toGamma3(c);
  }
  if (u_cst.x > 1.5) {
    c = filmicOut(lin);
  } else if (u_cst.x > 0.5) {
    c = max(lin, 0.0);
    float y = luma(c);
    if (y > 1e-6) c *= cstCurve(y) / y;
  }
  if (u_cst.y > 0.5) c = satCompress(c);
  c = clamp(c, 0.0, 1.0);
  return u_cst.z > 0.5 ? pow(c, vec3(1.0 / 2.4)) : toGamma3(c);
}

// Color Science 2 (hidden flag, docs/plans/2026-11-26-color-science-2.md): the tone mapping is the
// output transform, one for every clip (the ODT in u_odt, then gamut compression), whatever tone mapper
// the clip had; CST Film keeps its own print. With the flag off nothing below runs.
uniform int u_cs2;
vec3 cs2Out(vec3 lin);

// CST out's strength. Film below 1 blends with the picture it would have without the film: Filmic with
// gamut compression (the ODT under Color Science 2), so half a film is half its character on a correct
// picture, not on a clipped one (docs/plans/2026-11-26-gamut-lut-research.md, step A). The other tones
// blend with tone None / no gamut mapping, as before.
vec3 cstOut(vec3 lin) {
  vec3 full = cstOutFull(lin);
  if (u_cstMix >= 1.0) return full;
  vec3 base;
  if (u_cst.x > 2.5) {
    if (u_cs2 == 1) base = cs2Out(lin);
    else {
      vec3 c = clamp(satCompress(filmicOut(lin)), 0.0, 1.0);
      base = u_cst.z > 0.5 ? pow(c, vec3(1.0 / 2.4)) : toGamma3(c);
    }
  } else {
    vec3 c = clamp(lin, 0.0, 1.0);
    base = u_cst.z > 0.5 ? pow(c, vec3(1.0 / 2.4)) : toGamma3(c);
  }
  return mix(base, full, u_cstMix);
}
bool cs2On() { return u_cs2 == 1 && !(u_toneMapper == 2 && u_cst.x > 2.5); }
// 2 is HDR's gain pass (export and the timeline's HDR view): the clip's last pass writes the gain plane
// (hdrPlane) instead of the picture.
uniform int u_hdrGain;
uniform float u_hdrDecode24; // the clip's SDR picture is a 2.4 power (CST output gamma24), not the sRGB curve
uniform vec2 u_hdrMode;      // how the clip becomes HDR: the CS2 and film shares (hdrLight in lib/odt.ts)
// The gain plane: the CS2 share in red, the SDR decode in green, the film share in blue, opaque. Zero in
// red and blue is SDR as is (what overlays write), and the compositor's blends stay blends of the shares.
// The encode pass (HDR_ENCODE_FRAG) maps the SDR picture with them.
vec4 hdrPlane() { return vec4(u_hdrMode.x, u_hdrDecode24, u_hdrMode.y, 1.0); }
vec3 cs2Out(vec3 lin) {
  vec3 c = clamp(odtCompress(odtRgb(lin, g_bleach)), 0.0, 1.0);
  return u_cst.z > 0.5 ? pow(c, vec3(1.0 / 2.4)) : toGamma3(c);
}
${As}
// The SDR picture cs2Out makes, back to the scene light it rendered (exact inside SDR).
vec3 cs2In(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return sdrInverse(u_cst.z > 0.5 ? pow(c, vec3(2.4)) : toLinear3(c), g_bleach);
}
// A timeline layer's DI: the finished picture read with the output's own curve (sRGB), whatever the
// clip's CST output was, so it keeps the code values it shows today.
vec3 tlDispToDi(vec3 c) { return diEnc3(TO_DWG * sdrInverse(toLinear3(clamp(c, 0.0, 1.0)))); }

vec3 agx(vec3 c) {
  float mn = min(c.r, min(c.g, c.b));
  if (mn < 0.0) c -= mn;
  vec3 x = AGX_IN * c;
  x = clamp((log2(max(x / 0.18, vec3(1e-6))) + 15.2) / 20.2, 0.0, 1.0);
  x = pow(max(vec3(agxCurve(x.r), agxCurve(x.g), agxCurve(x.b)), 0.0), vec3(2.4));
  return AGX_OUT * x;
}

// RapidRAW's Brightness ("filmic exposure"): a rational curve on display-encoded
// luma that moves midtones while black and white stay anchored; chroma follows
// the luma change and is rolled off near white.
vec3 filmicBrightness(vec3 c, float adj) {
  float y = luma(c);
  if (adj == 0.0 || abs(y) < 1e-5) return c;
  float k = exp2(-adj * 1.2);
  float ya = abs(y);
  float shaped = ya <= 1.0 ? ya / (ya + (1.0 - ya) * k) : 1.0 + (ya - 1.0) * k;
  float scale = shaped / ya;
  float dynExp = mix(0.95, 0.65, clamp(shaped, 0.0, 2.0) * 0.5);
  float rolloff = clamp((1.05 - shaped) / max(1.05 - y, 1e-4), 0.0, 1.0);
  float chromaScale = pow(scale, dynExp) * mix(1.0, rolloff, clamp(abs(adj), 0.0, 1.0));
  return vec3(sign(y) * shaped) + (c - y) * chromaScale;
}

// RapidRAW's Centré weighting: 1 in the middle, fading to 0 towards the edges.
float centreMask() {
  float aspect = u_outSize.y / u_outSize.x;
  // Centred (always, for video): the original expression, so its output stays bit-identical.
  vec2 uv = u_flipY == 1 ? vec2(v_uv.x, 1.0 - v_uv.y) : v_uv;
  vec2 p = u_centrePos == vec2(0.5) ? v_uv - 0.5 : vec2(uv.x, 1.0 - uv.y) - u_centrePos;
  float d = length(p * 2.0 * vec2(1.0, aspect)) * 0.5;
  return 1.0 - smoothstep(0.025, 0.775, d);
}

// RapidRAW's Color Calibration (linear light): each primary leans towards its
// neighbours, then saturation is scaled per primary and the shadows tinted.
vec3 calibrate(vec3 color) {
  float hr = u_calHue.r, hg = u_calHue.g, hb = u_calHue.b;
  mat3 hue = mat3(vec3(1.0 - abs(hr), max(0.0, hr), max(0.0, -hr)),
                  vec3(max(0.0, -hg), 1.0 - abs(hg), max(0.0, hg)),
                  vec3(max(0.0, hb), max(0.0, -hb), 1.0 - abs(hb)));
  vec3 c = hue * color;
  vec3 satVec = c - luma(max(c, 0.0));
  float sum = c.r + c.g + c.b;
  vec3 masks = sum > 0.001 ? c / sum : vec3(0.0);
  c += satVec * dot(masks, u_calSat);
  float st = u_calShadowsTint;
  if (abs(st) > 0.001) {
    float m = 1.0 - smoothstep(0.0, 0.3, luma(max(c, 0.0)));
    c = mix(c, c * vec3(1.0 + st * 0.25, 1.0 - st * 0.25, 1.0 + st * 0.25), m);
  }
  return c;
}

vec3 rgb2hsv(vec3 c) {
  float mx = max(c.r, max(c.g, c.b));
  float mn = min(c.r, min(c.g, c.b));
  float d = mx - mn;
  float h = 0.0;
  if (d > 1e-6) {
    if (mx == c.r) h = mod((c.g - c.b) / d, 6.0);
    else if (mx == c.g) h = (c.b - c.r) / d + 2.0;
    else h = (c.r - c.g) / d + 4.0;
  }
  return vec3(h * 60.0, mx > 0.0 ? d / mx : 0.0, mx);
}

// How much a display colour is in mask i's range (1 = no range). Brightness is the sRGB-encoded
// luminance; the hue test fades out greys, which have no colour to match.
float maskRange(int i, vec3 display) {
  vec4 a = u_maskRange[i * 2];
  vec4 b = u_maskRange[i * 2 + 1];
  float w = 1.0;
  if (a.w > 0.5) {
    float L = toGamma(luma(toLinear3(clamp(display, 0.0, 1.0))));
    w *= smoothstep(a.x - a.z, a.x, L) * (1.0 - smoothstep(a.y, a.y + a.z, L));
  }
  if (b.w >= 0.0) {
    vec3 hsv = rgb2hsv(clamp(display, 0.0, 1.0));
    float dist = abs(mod(hsv.x - b.x + 540.0, 360.0) - 180.0);
    w *= (1.0 - smoothstep(b.y, b.y + b.z, dist)) * smoothstep(b.w, b.w + 0.08, hsv.y);
  }
  return w;
}

// RapidRAW's creative saturation / vibrance (skin tones protected), linear light.
vec3 creativeColor(vec3 c, float sat, float vib) {
  if (sat == 0.0 && vib == 0.0) return c;
  float y = luma(max(c, 0.0));
  vec3 hsv = rgb2hsv(toGamma3(max(c, 0.0)));
  float vf = 0.0;
  if (vib > 0.0) {
    float hd = min(abs(hsv.x - 25.0), 360.0 - abs(hsv.x - 25.0));
    vf = vib * pow(max(1.0 - hsv.y, 0.0), 1.25) * mix(1.0, 0.5, 1.0 - smoothstep(12.0, 38.0, hd)) * 1.5;
  } else if (vib < 0.0) {
    vf = vib * smoothstep(0.05, 0.75, hsv.y);
  }
  float m = max(1.0 + sat, 0.0) * max(1.0 + vf, 0.0);
  return max(mix(vec3(y), c, m), 0.0);
}

// Subtractive colour (Harbor's subtractive-colour tool; film dyes add density as they add colour):
// saturated colours get richer and darker together, neutrals stay as they are. Linear light.
vec3 subtractiveDensity(vec3 c, float d) {
  if (d <= 0.0) return c;
  c = max(c, 0.0);
  float mx = max(c.r, max(c.g, c.b));
  if (mx <= 1e-6) return c;
  float s = (mx - min(c.r, min(c.g, c.b))) / mx;
  vec3 rich = mix(vec3(luma(c)), c, 1.0 + 0.3 * d * s);
  return max(rich * (1.0 - 0.35 * d * s), 0.0);
}

// HSV saturation gain ("Color Space HSV, channel 2 only, Gain"; display-referred, like the HSL
// mixer): S = (max − min) / max goes through lift, gamma and gain, V = max(R,G,B) and hue stay, so strong
// colours get richer and darker, muted ones barely move and greys not at all. Each channel keeps its place
// between min and max. Above S 0.8 a soft knee rolls off towards 1 instead of clipping.
float satKnee(float s) {
  if (s <= 0.8) return s;
  float x = (s - 0.8) / 0.2;
  return 0.8 + 0.2 * x / (1.0 + x);
}
vec3 hsvSatGain(vec3 c, vec3 k) {
  if (k == vec3(1.0, 0.0, 0.0)) return c;
  c = max(c, 0.0);
  float mx = max(c.r, max(c.g, c.b));
  float mn = min(c.r, min(c.g, c.b));
  if (mx <= 1e-6 || mx - mn <= 1e-6) return c;
  float s = (mx - mn) / mx;
  // Lift: + raises low saturation (faded in over the first few %, so near-greys don't pick up noise as colour).
  float l = 0.5 * k.y;
  s = l >= 0.0 ? s + l * (1.0 - s) * smoothstep(0.0, 0.08, s) : s * (1.0 + l);
  s = pow(clamp(s, 0.0, 1.0), exp2(-k.z));
  s = satKnee(s * k.x);
  float mn2 = mx * (1.0 - s);
  return mn2 + (c - mn) / (mx - mn) * (mx - mn2);
}

vec3 hsv2rgb(vec3 c) {
  float C = c.z * c.y;
  float X = C * (1.0 - abs(mod(c.x / 60.0, 2.0) - 1.0));
  float m = c.z - C;
  vec3 p;
  if (c.x < 60.0) p = vec3(C, X, 0.0);
  else if (c.x < 120.0) p = vec3(X, C, 0.0);
  else if (c.x < 180.0) p = vec3(0.0, C, X);
  else if (c.x < 240.0) p = vec3(0.0, X, C);
  else if (c.x < 300.0) p = vec3(X, 0.0, C);
  else p = vec3(C, 0.0, X);
  return p + m;
}

// RapidRAW's colour mixer (apply_hsl_panel): eight bands with Gaussian falloff on the hue of
// the sRGB-encoded colour; hue and saturation move in HSV, luminance scales linear luma.
const vec2 HSL_RANGES[8] = vec2[8](vec2(358.0, 35.0), vec2(25.0, 45.0), vec2(60.0, 40.0), vec2(115.0, 90.0),
                                   vec2(180.0, 60.0), vec2(225.0, 60.0), vec2(280.0, 55.0), vec2(330.0, 50.0));
vec3 applyHsl(vec3 color) {
  vec3 c = max(color, 0.0);
  if (abs(c.r - c.g) < 0.001 && abs(c.g - c.b) < 0.001) return c;
  vec3 hsv = rgb2hsv(toGamma3(c));
  float y = luma(c);
  float satMask = smoothstep(0.05, 0.20, hsv.y);
  float lumW = smoothstep(0.0, 1.0, hsv.y);
  if (satMask < 0.001 && lumW < 0.001) return c;
  float infl[8];
  float total = 0.0;
  for (int i = 0; i < 8; i++) {
    float d = min(abs(hsv.x - HSL_RANGES[i].x), 360.0 - abs(hsv.x - HSL_RANGES[i].x));
    float f = d / (HSL_RANGES[i].y * 0.5);
    infl[i] = exp(-1.5 * f * f);
    total += infl[i];
  }
  float dh = 0.0, ds = 0.0, dl = 0.0;
  for (int i = 0; i < 8; i++) {
    float n = infl[i] / total;
    dh += u_hsl[i].x * 2.0 * n * satMask;
    ds += u_hsl[i].y * n * satMask;
    dl += u_hsl[i].z * n * lumW;
  }
  if (hsv.y * (1.0 + ds) < 0.0001) return vec3(y * (1.0 + dl));
  vec3 shifted = toLinear3(hsv2rgb(vec3(mod(hsv.x + dh + 360.0, 360.0), clamp(hsv.y * (1.0 + ds), 0.0, 1.0), hsv.z)));
  float ny = luma(shifted);
  float ty = y * (1.0 + dl);
  if (ny < 0.0001) return vec3(max(0.0, ty));
  return shifted * (ty / ny);
}

// Turns hue by dh for the hue curve and Colour spread, luminance kept. The turn is worked out on the
// colour's in-gamut part c (max(color, 0), hsv its HSV); what lay below 0 (a saturated colour's
// negative channel in linear light) is added back after, so the colour keeps its saturation.
vec3 turnHue(vec3 color, vec3 c, vec3 hsv, float dh) {
  vec3 shifted = toLinear3(hsv2rgb(vec3(mod(hsv.x + dh + 360.0, 360.0), hsv.y, hsv.z)));
  float ny = luma(shifted);
  vec3 turned = ny < 0.0001 ? c : shifted * (luma(c) / ny);
  return turned + (color - c);
}

// Hue vs hue (hueCurve.ts): turns each hue by the table's amount, read as the HSL mixer reads hue
// but from 2 % saturation (the mixer fades out below 20 %), luminance kept.
vec3 applyHueCurve(vec3 color) {
  vec3 c = max(color, 0.0);
  vec3 hsv = rgb2hsv(toGamma3(c));
  float gate = smoothstep(0.02, 0.08, hsv.y);
  if (gate < 0.001) return color;
  float x = hsv.x / 5.0;
  int i0 = int(floor(x)) % 72;
  float dh = mix(u_hueCurve[i0], u_hueCurve[(i0 + 1) % 72], fract(x)) * gate;
  if (abs(dh) < 0.01) return color;
  return turnHue(color, c, hsv, dh);
}

// Colour spread (colorSpread.ts): around each picked hue, hues move away from it (or toward it), the
// picked one staying put. Gated and luminance-kept as the hue curve is. skin (0..1, spreadSkin) is how
// much of the colour is skin: the turn fades out on it, so a wide range around a wall's yellow leaves
// faces where they were.
vec3 applySpread(vec3 color, float skin) {
  vec3 c = max(color, 0.0);
  vec3 hsv = rgb2hsv(toGamma3(c));
  float gate = smoothstep(0.02, 0.08, hsv.y);
  if (gate < 0.001) return color;
  float h = hsv.x;
  for (int i = 0; i < 4; i++) {
    float w = u_spread[i].z;
    if (w <= 0.0) continue;
    float d = mod(h - u_spread[i].x + 540.0, 360.0) - 180.0;
    if (abs(d) >= w * 0.5) continue;
    float f = cos(3.14159265 * d / w);
    h = mod(h + u_spread[i].y * d * f * f, 360.0);
    // Show range: the whole range, fading only at its edges (the picked hue included).
    g_spreadW = max(g_spreadW, gate * (1.0 - skin) * smoothstep(0.0, 0.35, 1.0 - abs(d) / (w * 0.5)));
  }
  float dh = (mod(h - hsv.x + 540.0, 360.0) - 180.0) * gate * (1.0 - skin);
  if (abs(dh) < 0.01) return color;
  return turnHue(color, c, hsv, dh);
}

// The eyedropper's reading of a colour: its hue as a point on a circle (so red doesn't average to
// cyan) and its saturation.
vec4 spreadProbe(vec3 color) {
  vec3 hsv = rgb2hsv(toGamma3(max(color, 0.0)));
  float a = radians(hsv.x);
  return vec4(0.5 + 0.5 * cos(a), 0.5 + 0.5 * sin(a), hsv.y, 1.0);
}

// ── RapidRAW's local detail (guided filter, shader.wgsl) ──
// Coefficients are stored at a lower resolution; read them bilinearly like sample_gf_tex.
vec4 gfAt(sampler2D t, vec2 uv) {
  ivec2 n = textureSize(t, 0);
  vec2 p = uv * vec2(n) - 0.5;
  vec2 fl = floor(p);
  vec2 w = p - fl;
  ivec2 c0 = clamp(ivec2(fl), ivec2(0), n - 1);
  ivec2 c1 = clamp(ivec2(fl) + 1, ivec2(0), n - 1);
  return mix(mix(texelFetch(t, c0, 0), texelFetch(t, ivec2(c1.x, c0.y), 0), w.x),
             mix(texelFetch(t, ivec2(c0.x, c1.y), 0), texelFetch(t, c1, 0), w.x), w.y);
}
float shapeDetail(float d, float sigma) {
  float x = d / sigma;
  return d / (1.0 + x * x);
}
float shapeDetailGf(float d) { return shapeDetail(d, d > 0.0 ? 0.8 : 1.5); }

// RapidRAW's Whites, Shadows, Blacks and Contrast (apply_tonal_adjustments), linear light.
// The basic tone mapper's clip to white. With Roll-off, tones above a knee bend towards white and
// never quite reach it; below the knee nothing changes, and the bend starts with the same slope.
vec3 rollOff(vec3 lin) {
  if (u_rollOff <= 0.0) return clamp(lin, 0.0, 1.0);
  float k = 1.0 - 0.7 * u_rollOff;
  float room = 1.0 - k;
  vec3 v = max(lin, 0.0);
  vec3 bent = k + room * (1.0 - exp(-(v - k) / room));
  return clamp(mix(v, bent, step(k, v)), 0.0, 1.0);
}

vec3 tonal(vec3 color, float localLog, float midLog, float con, float sh, float wh, float bl) {
  vec3 rgb = color;
  if (wh != 0.0) {
    // Worked out as if the picture's own white (White point) were white, so a low-key frame's
    // brightest tones move as a bright frame's do.
    rgb *= u_whiteScale;
    float wl = max(luma(max(rgb, 0.0)), 0.0001);
    float wBase = max(wl * exp2(-clamp(localLog + midLog, -3.0, 3.0)), 0.0001);
    float tw = pow(wBase, 0.4545);
    float u = max(tw - 0.45, 0.0);
    float tn = tw;
    if (wh > 0.0) tn = tw + wh * 0.25 * (u * u) / (1.0 + u * u);
    else if (u > 0.0) tn = 0.45 + u / (1.0 + (-wh) * 0.3 * u);
    float ramp = smoothstep(0.25, 0.9, tw);
    tn = mix(tw, tn, ramp);
    float amount = abs(tn - tw) * ramp;
    rgb *= pow(tn, 2.2) / wBase;
    float ld = localLog * 0.4545;
    float sd = exp2(ld / (1.0 + abs(ld) * 0.4));
    rgb *= pow(pow(sd, 1.0 + amount) / sd, 2.2);
    rgb *= exp2(shapeDetail(midLog, 0.8) * amount * 4.0);
    rgb /= u_whiteScale;
  }
  float pl = max(luma(max(rgb, 0.0)), 0.0001);
  if (sh != 0.0 || bl != 0.0) {
    float tp = pow(pl, 0.4545);
    float td = exp2(localLog * 0.4545);
    float tb = tp / max(td, 0.0001);
    float shadowLift = sh * tp * pow(max(1.0 - tp, 0.0), 4.5);
    float blackLift = bl * tp * pow(max(1.0 - tp, 0.0), 12.0);
    float lift = max(shadowLift + blackLift, 0.0);
    float curved = max(tp + shadowLift + blackLift, 0.0);
    float stretch = 1.0 + lift * (1.0 - smoothstep(0.1, 0.85, tp)) * 4.4;
    float detailFocus = 1.0 - smoothstep(0.05, 0.55, tp);
    float ratio = pow(max(0.2 + (curved - 0.2) * stretch, 0.0), 2.2) / pl;
    rgb *= ratio;
    float logD = log2(max(td, 0.0001));
    float sd = exp2(logD / (1.0 + abs(logD) * 0.4));
    float protect = smoothstep(0.0, 0.1, tb);
    float amp = 1.0 + lift * detailFocus * 1.5 * protect;
    rgb *= pow(pow(sd, amp) / sd, 2.2);
    rgb *= exp2(shapeDetail(midLog, 0.8) * lift * detailFocus * protect * 6.0);
    if (ratio > 1.0) rgb = mix(rgb, vec3(luma(rgb)), clamp((ratio - 1.0) * 0.05, 0.0, 0.12));
  }
  if (con != 0.0) {
    vec3 safe = max(rgb, 0.0);
    vec3 p = clamp(pow(safe, vec3(1.0 / 2.2)), 0.0, 1.0);
    float k = exp2(con * 1.25);
    // Pivot: the curve's middle (0.5) stretched onto the chosen tone, and back after.
    if (u_pivot != 0.5) p = mix(1.0 - 0.5 * (1.0 - p) / (1.0 - u_pivot), 0.5 * p / u_pivot, vec3(lessThan(p, vec3(u_pivot))));
    vec3 hi = 1.0 - 0.5 * pow(2.0 * (1.0 - p), vec3(k));
    vec3 lo = 0.5 * pow(2.0 * p, vec3(k));
    vec3 curvedP = mix(hi, lo, vec3(lessThan(p, vec3(0.5))));
    if (u_pivot != 0.5) curvedP = mix(1.0 - 2.0 * (1.0 - curvedP) * (1.0 - u_pivot), 2.0 * curvedP * u_pivot, vec3(lessThan(curvedP, vec3(0.5))));
    rgb = mix(pow(curvedP, vec3(2.2)), rgb, smoothstep(vec3(1.0), vec3(1.01), safe));
  }
  return rgb;
}

// RapidRAW's Highlights (apply_highlights_adjustment): compresses or lifts the local base above
// a pivot and puts the local detail back on top.
vec3 highlightsAdj(vec3 color0, float localLog, float midLog, float h) {
  if (abs(h) < 0.001) return color0;
  // Up to the picture's own white (see tonal).
  vec3 color = color0 * u_whiteScale;
  float pl = luma(max(color, 0.0));
  const float pivot = 0.06;
  if (pl <= pivot) return color0;
  float lb = pl * exp2(-localLog);
  float ld = log2(clamp(pl / max(lb, 1e-4), 0.65, 1.55));
  float soft = ld / (1.0 + abs(ld) * 0.4);
  float delta = max(lb - pivot, 0.0);
  float blend = smoothstep(pivot, pivot + 0.22, pl);
  float target;
  if (h < 0.0) {
    float k = -h;
    float tb = pivot + delta / (1.0 + k * 2.2 * (delta / (1.0 + delta * 0.35)));
    float rec = exp2(localLog / (1.0 + abs(localLog) * 0.8) * (1.0 + k * 0.3) + shapeDetail(midLog, 0.8) * k * 0.6);
    target = mix(pl, tb * rec, blend);
  } else {
    float tb = pivot + delta * (1.0 + h * 0.7 / (1.0 + delta * 0.25));
    target = mix(pl, tb * exp2(soft * (1.0 + h * 0.2)), blend);
  }
  vec3 c = color * (target / pl);
  if (h < 0.0 && pl > 1.0) c = mix(c, vec3(target), smoothstep(1.0, 3.5, pl) * -h * 0.4);
  return c / u_whiteScale;
}

// RapidRAW's Glow (apply_glow_bloom): the wide blur, exposed and toned like the picture, blooms
// above a cut-off that falls as the amount rises.
float perceptualLuma(float l) { return l <= 1.0 ? pow(max(l, 0.0), 1.0 / 2.2) : 1.0 + pow(l - 1.0, 1.0 / 2.2); }
vec3 glowBloom(vec3 color, vec3 blurred, float amount) {
  float l = luma(max(blurred, 0.0));
  float pl = perceptualLuma(l);
  float cutoff = mix(0.75, 0.08, clamp(amount, 0.0, 1.0)) + u_glowCutoff.x;
  float fade = smoothstep(cutoff, cutoff + 0.15, pl);
  float intensity = pow(smoothstep(0.0, 1.0, max(pl - cutoff, 0.0) / 5.5), 0.45);
  vec3 bloom = l > 0.01 ? blurred / l * vec3(1.03, 1.0, 0.97) : vec3(1.0, 0.99, 0.98);
  bloom *= intensity * pow(l, 0.6) * fade * pow(smoothstep(0.0, 0.5, l), 0.5);
  return color + bloom * amount * 3.8 * (1.0 - smoothstep(1.0, 2.2, luma(max(color, 0.0))));
}
// RapidRAW's Halation (apply_halation): a red-orange glow from the soft blur's brightest parts.
vec3 halation(vec3 color, vec3 blurred, float amount) {
  float l = luma(max(blurred, 0.0));
  float pl = perceptualLuma(l);
  float cutoff = mix(0.85, 0.1, clamp(amount, 0.0, 1.0)) + u_glowCutoff.y;
  if (pl <= cutoff) return color;
  float m = smoothstep(0.0, max(1.5 - cutoff, 0.1) * 0.6, pl - cutoff);
  vec3 tint = mix(vec3(1.0, 0.32, 0.10), vec3(1.0, 0.15, 0.03), smoothstep(0.0, 0.7, m));
  vec3 c = mix(color, vec3(luma(max(color, 0.0))), m * 0.12);
  c = mix(vec3(0.5), c, 1.0 - m * 0.06);
  return c + tint * m * l * amount * 2.5;
}
// Diffusion filter (deep / warm / haze): highlights spill softly into their surroundings and
// contrast falls a little, as with a glass diffusion filter in front of the lens. Black keeps the
// blacks, gold warms the spill, white is heavier and lifts the blacks too.
vec3 mistFilter(vec3 c, vec3 b, float amount, float style) {
  float gold = style > 0.5 && style < 1.5 ? 1.0 : 0.0;
  float heavy = style > 1.5 ? 1.0 : 0.0;
  vec3 tint = mix(vec3(1.0), vec3(1.0, 0.70, 0.36), gold);
  // Light is moved, not added: part of each highlight is taken away and spread over its
  // surroundings (the blur's highlights), so highlights soften and halo while the frame keeps its level.
  float hc = smoothstep(0.25, 0.9, perceptualLuma(luma(max(c, 0.0))));
  float hb = smoothstep(0.25, 0.9, perceptualLuma(luma(max(b, 0.0))));
  float s = amount * mix(0.55, 0.85, heavy);
  c += (b * hb * hb * tint - c * hc * hc) * s;
  // The veil: a little of the blurred frame's brightness over everything, softening contrast. Only
  // brightness, as the scattered light is faint: colours keep their saturation, as through the glass.
  float yc = max(luma(max(c, 0.0)), 1e-4);
  float yv = mix(yc, luma(max(b * tint, 0.0)), min(amount * mix(0.06, 0.2, heavy), 0.9));
  c *= yv / yc;
  // Gold warms the picture a little too; white lifts the blacks into a haze.
  c *= mix(vec3(1.0), vec3(1.06, 1.0, 0.88), amount * gold);
  c += heavy * vec3(0.016) * amount;
  return max(c, 0.0);
}

// Circular polarizer: blue sky (blue well above red and green) goes deeper and richer, the
// glare off water and leaves (bright, washed-out colour) is cut, and colour gains a little.
vec3 polarize(vec3 c, float k) {
  vec3 p = max(c, 0.0);
  float l = luma(p);
  float mx = max(p.r, max(p.g, p.b));
  float sat = mx > 1e-4 ? (mx - min(p.r, min(p.g, p.b))) / mx : 0.0;
  float sky = smoothstep(0.04, 0.3, (p.b - max(p.r, p.g * 0.85)) / max(p.b, 1e-4)) * smoothstep(0.02, 0.15, l);
  c *= 1.0 - k * 0.42 * sky;
  c = mix(vec3(luma(max(c, 0.0))), c, 1.0 + k * (0.3 + 0.45 * sky));
  float glare = smoothstep(0.45, 1.3, l) * (1.0 - smoothstep(0.08, 0.35, sat));
  c *= 1.0 - k * 0.22 * glare;
  return max(c, 0.0);
}

// Kinetic streaks filter: an etched glass that smears the picture one way, as if it were moving.
// Each pixel gathers what lies behind it along the flow, the nearest most; bright parts throw
// longer, stronger trails. The middle of the frame stays sharp, the effect builds to the edges.
vec3 motionFlow(vec3 c, vec2 uv, float amount, vec2 dirPx) {
  vec2 p = (v_uv - 0.5) * vec2(u_outSize.x / u_outSize.y, 1.0);
  float m = smoothstep(0.1, 0.62, length(p));
  if (m <= 0.0) return c;
  // Up to a quarter of the frame's height long, in source uv.
  vec2 stride = dirPx * vec2(u_outSize.y / u_outSize.x, 1.0) * 0.25 * amount * m / 24.0;
  vec3 sum = vec3(0.0);
  float wsum = 0.0;
  for (int i = 1; i <= 24; i++) {
    float t = (float(i) - 0.5) / 24.0;
    vec3 s = max(texture(u_base, uv - stride * float(i)).rgb, 0.0);
    // The etched pattern repeats the picture in a few ghosted bands: the flow lines.
    float w = pow(max(1.0 - t, 1e-3), 1.3) * (0.55 + 0.45 * cos(t * 31.4159)) * (1.0 + 4.0 * smoothstep(0.5, 1.6, luma(s)));
    sum += s * w;
    wsum += w;
  }
  vec3 trail = sum / wsum;
  // Bright trails also add light over what they cross, like a real smear of a lamp.
  vec3 glow = max(trail - c, 0.0) * smoothstep(0.4, 1.2, luma(trail));
  return mix(c, trail, m * amount * 0.85) + glow * m * amount * 0.5;
}

// A close-up diopter's edges: softness growing away from a sharp centre, and red and blue landing
// at slightly different sizes. Light stays where it was: only a blur and a small radial shift.
vec3 diopter(vec3 c, vec2 uv, float amount) {
  float aspect = u_outSize.x / u_outSize.y;
  vec2 p = (v_uv - 0.5) * vec2(aspect, 1.0);
  float m = smoothstep(0.16, 0.72, length(p));
  if (m <= 0.0) return c;
  vec2 fromCentre = uv - 0.5;
  vec2 fringe = fromCentre * amount * m * m * 0.012;
  float radius = amount * m * 0.016;
  vec3 sum = vec3(0.0);
  float wsum = 0.0;
  for (int ring = 0; ring < 3; ring++) {
    float rr = radius * (float(ring) + 1.0) / 3.0;
    float weight = 1.0 - float(ring) * 0.25;
    for (int i = 0; i < 8; i++) {
      float a = (float(i) + float(ring) * 0.5) * 0.7854;
      vec2 o = vec2(cos(a) * rr / aspect, sin(a) * rr);
      sum += weight * vec3(
        max(texture(u_base, uv + o + fringe).r, 0.0),
        max(texture(u_base, uv + o).g, 0.0),
        max(texture(u_base, uv + o - fringe).b, 0.0));
      wsum += weight;
    }
  }
  return mix(c, sum / wsum, min(m * 1.3, 1.0));
}

// The blurs as RapidRAW's glow sees them: exposure, Brightness and Whites applied.
vec3 tonedBlur(sampler2D t, vec2 uv) {
  vec3 b = toLinear3(texture(t, uv).rgb) * u_ev;
  b = filmicBrightness(b, u_brightness);
  return tonal(b, 0.0, 0.0, 0.0, 0.0, u_tone.w, 0.0);
}

// RapidRAW's Dehaze (apply_dehaze): positive divides out the haze estimated from the guided
// dark channel; negative mixes towards the atmosphere, more where the wide blur is bright.
vec3 dehaze(vec3 color, vec2 uv, float amount) {
  const vec3 atmo = vec3(0.95, 0.97, 1.0);
  if (amount > 0.0) {
    vec3 inp = max(texture(u_base, uv).rgb / u_ev, 0.0);
    float di = log2(max(min(inp.r, min(inp.g, inp.b)), 1e-4));
    vec2 ab = gfAt(u_gfCoarse, uv).zw;
    float sd = max(exp2(ab.x * di + ab.y) - 0.02, 0.0);
    float t = max(1.0 - amount * (sd / (sd + 0.2)) * 1.5, 0.08);
    vec3 rec = (color - atmo) / t + atmo;
    rec += smoothstep(0.1, 0.0, luma(max(rec, 0.0))) * (1.0 - t) * 0.15;
    rec = mix(vec3(luma(max(rec, 0.0))), rec, 1.0 + (1.0 - t) * 0.5);
    return max(rec, 0.0);
  }
  vec3 b = toLinear3(texture(u_wideTex, uv).rgb);
  float sd = max(min(b.r, min(b.g, b.b)) - 0.02, 0.0);
  return mix(color, atmo, abs(amount) * 0.7 * mix(0.4, 1.0, sd / (sd + 0.2)));
}

// RapidRAW's white balance (apply_white_balance): Bradford LMS gains, keeping white's luma.
const mat3 RGB_TO_LMS = mat3(0.422658041, 0.055690800, 0.021379241, 0.491356641, 0.961556208, 0.087643922, 0.027364497, 0.023189375, 0.980743433);
const mat3 LMS_TO_RGB = mat3(2.538447974, -0.146000365, -0.042288376, -1.293482568, 1.116622407, -0.071590070, -0.040243247, -0.022328520, 1.022507310);
vec3 whiteBalance(vec3 c, vec3 logGains) {
  vec3 g = exp(logGains);
  vec3 white = LMS_TO_RGB * (g * (RGB_TO_LMS * vec3(1.0)));
  return LMS_TO_RGB * (g * (RGB_TO_LMS * c)) / luma(white);
}

// Hash without sine (Dave Hoskins, hash12). It scales the input down before
// fract(), so it stays random for large coordinates; the old one multiplied by
// ~456 first and ran out of float precision once the per-frame seed grew,
// turning grain and dither into vertical stripes a few seconds into a clip.
float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// RapidRAW's film grain: gradient noise at a size measured against 1080p, kept off black and white.
float gradientNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec2 ga = vec2(hash(i), hash(i + vec2(11.0, 37.0))) * 2.0 - 1.0;
  vec2 gb = vec2(hash(i + vec2(1.0, 0.0)), hash(i + vec2(1.0, 0.0) + vec2(11.0, 37.0))) * 2.0 - 1.0;
  vec2 gc = vec2(hash(i + vec2(0.0, 1.0)), hash(i + vec2(0.0, 1.0) + vec2(11.0, 37.0))) * 2.0 - 1.0;
  vec2 gd = vec2(hash(i + vec2(1.0, 1.0)), hash(i + vec2(1.0, 1.0) + vec2(11.0, 37.0))) * 2.0 - 1.0;
  return mix(mix(dot(ga, f), dot(gb, f - vec2(1.0, 0.0)), u.x), mix(dot(gc, f - vec2(0.0, 1.0)), dot(gd, f - vec2(1.0, 1.0)), u.x), u.y);
}
// A new, bounded offset per frame (golden-ratio steps), so coordinates stay small.
vec2 seedOffset(float k) {
  return fract(u_seed * vec2(0.6180339887, 0.7548776662) + k) * 512.0;
}

// Film grain (spektrafilm's Poisson-binomial particle model, spektrafilm-model grain.rs): each layer's
// developed density D is made of N = pixel area / particle area silver particles, so it varies by
// σ² = D · (1 − uniformity · D / Dmax) · Dmax / N. That noise is put on the negative's density
// and carried to the print through the film LUT, by moving the layer's input along its density
// curve by δD / slope. Grain is per output pixel (then blurred 0.65 px, as spektrafilm does), so it
// scales with resolution as film's does.
float gaussNoiseAt(vec2 px, float k) {
  float u1 = max(hash(px + seedOffset(k)), 1e-6);
  float u2 = hash(px.yx * 1.37 + 11.0 + seedOffset(k + 0.5));
  return sqrt(-2.0 * log(u1)) * cos(6.2831853 * u2);
}
// The noise blurred as spektrafilm blurs its grain (grain.blur, a 0.65 px Gaussian): 3×3 weights.
float gaussNoise(float k) {
  float s = 0.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      float w = (x == 0 && y == 0) ? 1.0 : (x == 0 || y == 0) ? 0.3063 : 0.0938;
      s += w * gaussNoiseAt(gl_FragCoord.xy + vec2(float(x), float(y)), k);
    }
  }
  return s / 2.6004;
}
// Coarser grain (a bigger grain size, or stretched sideways by an anamorphic squeeze): the noise drawn
// on cells sc pixels wide and blended smoothly between them, its spread brought back to the blurred
// per-pixel noise's (gaussNoise: σ ≈ 0.457) so a size just past 1 matches it.
float gaussNoiseCoarse(float k, vec2 sc) {
  vec2 q = (gl_FragCoord.xy - 0.5) / sc;
  vec2 i = floor(q);
  vec2 f = q - i;
  f = f * f * (3.0 - 2.0 * f);
  f *= step(1.0001, sc); // an axis at one pixel per cell keeps its own cells
  float v = mix(mix(gaussNoiseAt(i, k), gaussNoiseAt(i + vec2(1.0, 0.0), k), f.x),
                mix(gaussNoiseAt(i + vec2(0.0, 1.0), k), gaussNoiseAt(i + vec2(1.0, 1.0), k), f.x), f.y);
  // Blending loses spread between cells (smoothstep weights: 0.743 of the variance per axis on average).
  vec2 norm = mix(vec2(1.0), vec2(1.160), step(1.0001, sc));
  return v * norm.x * norm.y * 0.457;
}
vec3 filmGrainAt(vec3 d) {
  float pix = u_filmGrain.y * 1000.0 / max(u_outSize.x, u_outSize.y);
  float gs = u_filmGrain.z > 0.0 ? u_filmGrain.z : 1.0;
  float ana = max(u_filmGrain.w, 1.0);
  // A bigger grain has fewer, larger particles per pixel; an anamorphic negative is squeezed, so each
  // pixel sees 1 / squeeze of the film's area.
  vec3 n = (pix * pix) / (u_filmPart * gs * gs * ana);
  vec2 sc = max(vec2(gs * ana, gs), vec2(1.0));
  // Coarse cells no smaller than 1.3 px, about the 0.65 px blur's softness, so an axis left at one pixel
  // (the height, on an anamorphic squeeze) is as soft as round grain is.
  vec2 cs = max(sc, vec2(1.3));
  vec3 z = sc == vec2(1.0)
    ? vec3(gaussNoise(0.11), gaussNoise(0.37), gaussNoise(0.73))
    : vec3(gaussNoiseCoarse(0.11, cs), gaussNoiseCoarse(0.37, cs), gaussNoiseCoarse(0.73, cs));
  // Colour grain: towards one grain shared by the three layers (their mean, back to unit spread), the mix
  // renormalised so the grain's strength holds in between.
  float cg = u_filmGrainMix.y;
  if (cg < 1.0) {
    float zm = (z.r + z.g + z.b) * 0.57735;
    z = mix(vec3(zm), z, cg) / sqrt((1.0 - cg) * (1.0 - cg) + cg * cg + 2.0 * cg * (1.0 - cg) * 0.57735);
  }
  vec3 outD = d;
  for (int c = 0; c < 3; c++) {
    float x = d[c] * 63.0;
    int i = int(min(floor(x), 62.0));
    float f = x - float(i);
    float dens = mix(u_filmD[i][c], u_filmD[i + 1][c], f) + u_filmDmin[c];
    float slope = (u_filmD[i + 1][c] - u_filmD[i][c]) * 63.0;
    float p = clamp(dens / u_filmDmax[c], 1e-6, 1.0 - 1e-6);
    float sigma = sqrt(max(dens, 0.0) * (1.0 - p * u_filmUni[c]) * u_filmDmax[c] / n[c]);
    // Shadow grain: eased out from about a stop under grey down to about two and a half under.
    float sh = mix(u_filmGrainMix.x, 1.0, smoothstep(0.15, 0.34, d[c]));
    outD[c] = d[c] + clamp(u_filmGrain.x * sh * sigma * z[c] / max(abs(slope), 0.05), -0.08, 0.08);
  }
  return clamp(outD, 0.0, 1.0);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

// ── RapidRAW's classic noise reduction (shader.wgsl apply_noise_reduction): a 5×5 edge-aware,
// outlier-rejecting luma filter and a wider, luma- and chroma-guided chroma filter. In the base
// texture's units divided by the exposure gain, so its tolerances mean what they do in RapidRAW. ──
ivec2 nrMax;
vec3 nrFetch(ivec2 p) { return texelFetch(u_base, clamp(p, ivec2(0), nrMax), 0).rgb / u_nr.w; }
float nrLumaTap(ivec2 ci, int dx, int dy, float extra, vec2 j) {
  float rf = max(abs(dx), abs(dy)) == 2 ? 1.0 : 0.5;
  float grow = 1.0 + extra * rf;
  vec2 off = vec2(float(dx) * grow + j.x, float(dy) * grow + j.y);
  return luma(max(nrFetch(ci + ivec2(round(off))), 0.0));
}
vec3 noiseReduction(vec3 centerIn, ivec2 ci) {
  float la = clamp(u_nr.x, 0.0, 1.0);
  float ca = clamp(u_nr.y, 0.0, 1.0);
  nrMax = textureSize(u_base, 0) - 1;
  vec3 center = centerIn / u_nr.w;
  float cl = luma(max(center, 0.0));
  vec3 chroma = center - cl;
  float resF = clamp(sqrt(u_nr.z), 0.5, 2.0);
  float newL = cl;
  vec3 newC = chroma;
  if (la > 0.001) {
    float lc = sqrt(la);
    float stride = mix(1.0, 2.0, smoothstep(0.45, 0.95, la)) * resF;
    float extra = clamp(stride - 1.0, 0.0, 1.0);
    float ls = mix(1.0, 1.5, lc);
    float lsn = -1.0 / max(2.0 * ls * ls, 1e-6);
    vec2 jit = (vec2(hash(vec2(ci)), hash(vec2(ci) + vec2(17.31, 71.13))) - 0.5) * 2.0 * extra;
    float L[25];
    float SP[25];
    int k = 0;
    float lmin = cl, lmax = cl;
    for (int dy = -2; dy <= 2; dy++) for (int dx = -2; dx <= 2; dx++) {
      float l = (dx == 0 && dy == 0) ? cl : nrLumaTap(ci, dx, dy, extra, jit);
      L[k] = l;
      SP[k] = (dx == 0 && dy == 0) ? 1.0 : exp(float(dx * dx + dy * dy) * lsn);
      lmin = min(lmin, l);
      lmax = max(lmax, l);
      k++;
    }
    float edge = smoothstep(0.04, 0.20, lmax - lmin);
    float mid = (lmin + lmax) * 0.5;
    bool cside = cl > mid;
    float tol = mix(mix(0.025, 0.075, lc), mix(0.010, 0.025, lc), edge);
    float G[25];
    float sa = 0.0, wa = 0.0;
    for (int i = 0; i < 25; i++) {
      float gr = 1.0 - smoothstep(tol * 0.6, tol, abs(L[i] - cl));
      float ge = mix(1.0, (L[i] > mid) == cside ? 1.0 : 0.0, edge);
      float w = SP[i] * gr * ge;
      G[i] = w;
      sa += L[i] * w;
      wa += w;
    }
    float mean0 = sa / max(wa, 1e-4);
    float otol = mix(0.07, 0.025, edge);
    float sb = 0.0, wb = 0.0;
    for (int i = 0; i < 25; i++) {
      if (G[i] > 0.0001) {
        float r = abs(L[i] - mean0) / otol;
        float bis = max(0.0, 1.0 - r * r);
        float w = G[i] * bis * bis;
        sb += L[i] * w;
        wb += w;
      }
    }
    float robust = wb > 0.01 ? sb / max(wb, 1e-6) : mean0;
    newL = mix(cl, robust, la * mix(1.0, 0.6, edge));
  }
  if (ca > 0.001) {
    float cry = center.r - cl, cby = center.b - cl;
    float cc = sqrt(ca);
    float stride = mix(2.0, 3.5, cc) * resF;
    float cs = mix(2.0, 3.5, cc);
    float csn = -1.0 / max(2.0 * cs * cs, 1e-6);
    float lt = mix(0.12, 0.04, cc);
    float ltn = -1.0 / max(2.0 * lt * lt, 1e-6);
    float ct = mix(0.20, 0.08, cc);
    float ctn = -1.0 / max(2.0 * ct * ct, 1e-6);
    vec2 jit = (vec2(hash(vec2(ci) + vec2(43.7, 91.1)), hash(vec2(ci) + vec2(73.3, 17.9))) - 0.5) * stride * 0.5;
    float sr = cry, sbb = cby, ws = 1.0;
    for (int dy = -2; dy <= 2; dy++) for (int dx = -2; dx <= 2; dx++) {
      if (dx == 0 && dy == 0) continue;
      vec3 s = nrFetch(ci + ivec2(round(vec2(float(dx), float(dy)) * stride + jit)));
      float sl = luma(max(s, 0.0));
      float sry = s.r - sl, sby = s.b - sl;
      float dl = sl - cl;
      float dr = sry - cry, db = sby - cby;
      float w = exp(float(dx * dx + dy * dy) * csn) * exp(dl * dl * ltn) * exp((dr * dr + db * db) * ctn);
      sr += sry * w;
      sbb += sby * w;
      ws += w;
    }
    float nry = mix(cry, sr / max(ws, 1e-6), ca);
    float nby = mix(cby, sbb / max(ws, 1e-6), ca);
    newC = vec3(nry, -(LW.r * nry + LW.b * nby) / LW.g, nby);
  }
  return (vec3(newL) + newC) * u_nr.w;
}

// RapidRAW's fog_noise (fog.rs): 4 octaves of value noise.
float fogNoise(vec2 p) {
  float v = 0.0, amp = 0.5, freq = 1.0;
  for (int i = 0; i < 4; i++) {
    v += vnoise(vec2(p.x * freq + float(i) * 17.3, p.y * freq)) * amp;
    amp *= 0.5;
    freq *= 2.0;
  }
  return v / 0.9375;
}

// RapidRAW's Fog (fog.rs apply_fog). Depth is the clip's depth map when it's made (u_fogDepth),
// otherwise the height in the frame (the bottom is near, the top far). The atmosphere colour is
// read from the wide blur (the scene's mean and the mean of its far part), the scatter from the
// softer one.
vec3 applyFog(vec3 lin, vec2 uv) {
  vec2 dp = vec2(uv.x, 1.0 - uv.y);
  vec3 meanC = vec3(0.0), farSum = vec3(0.0);
  float farW = 0.0;
  for (int j = 0; j < 6; j++) for (int i = 0; i < 8; i++) {
    vec2 sp = (vec2(float(i), float(j)) + 0.5) / vec2(8.0, 6.0);
    vec3 c = texture(u_hazeTex, vec2(sp.x, 1.0 - sp.y)).rgb;
    meanC += c;
    float w = clamp((0.3 - sp.y) / 0.3, 0.0, 1.0);
    farSum += c * w;
    farW += w;
  }
  meanC /= 48.0;
  vec3 farC = farW > 0.0 ? farSum / farW : meanC;
  float farL = max(luma(farC), 1e-4);
  float atm = max(farL, luma(meanC));
  float tintL = max(luma(u_fogTint), 1e-3);
  vec3 chroma = max(farC, 0.0) / farL;
  vec3 fogRgb = (chroma + (1.0 - chroma) * 0.4) * atm * u_fogTint / tintL;

  float amount = u_fog.x, start = u_fog.y, density = u_fog.z, height = u_fog.w;
  // d is nearness (1 near, 0 far), like RapidRAW's depth map. The depth layer is 8-bit: a
  // half-step of noise hides its steps where 1 / (d + near) stretches them (the far end). Seeded
  // from gl_FragCoord: seeding from u_outSize drew every frame black in the app (macOS WebKit).
  float d = clamp(dp.y, 0.0, 1.0);
  if (u_fogDepth >= 0) d = clamp(1.0 - maskAt(uv, u_fogDepth) + (hash(gl_FragCoord.xy + 5.17) - 0.5) / 255.0, 0.0, 1.0);
  const float near = 0.1;
  float zNear = 1.0 / (1.0 + near);
  float zRange = 1.0 / near - zNear;
  float dist = (1.0 / (d + near) - zNear) / zRange;
  float t = clamp((dist - start) / (1.0 - start), 0.0, 1.0);
  float up = 1.0 - dp.y;
  float aspect = u_outSize.x / u_outSize.y;
  float patches = max(1.0 + 1.6 * u_fogMore.x * (fogNoise(vec2(dp.x * 3.0 * aspect, dp.y * 8.0)) * 2.0 - 1.0), 0.0);
  float optical = density * t * exp(-height * up) * patches;
  float fog = clamp(amount * (1.0 - exp(-optical)) / (1.0 - exp(-density)), 0.0, 1.0);
  if (fog <= 0.0) return lin;
  vec3 scattered = fogRgb + (texture(u_clarityTex, uv).rgb - fogRgb) * 0.35;
  vec3 halo = vec3(0.0);
  if (u_fogMore.y > 0.0) {
    vec3 wide = texture(u_hazeTex, uv).rgb;
    float k = smoothstep(0.0, 1.0, (luma(wide) - atm * 0.8) / (atm * 1.7));
    halo = wide * k * u_fogMore.y;
  }
  return lin * (1.0 - fog) + (scattered + halo) * fog;
}

// Color grading wheels: RapidRAW's masks, shadows below 0.1, highlights above 0.5 (linear luma);
// Balance moves those crossovers, Blending feathers them.
vec3 colorGrade(vec3 lin) {
  float y = luma(max(lin, 0.0));
  float bal = u_gradeParams.x;
  float hiX = 0.5 - max(0.0, bal) * 0.5;
  float shX = min(0.1 + max(0.0, -bal) * 0.5, hiX - 0.01);
  float f = max(0.2 * u_gradeParams.y, 1e-4);
  float sh = 1.0 - smoothstep(shX - f, shX + f, y);
  float hi = smoothstep(hiX - f, hiX + f, y);
  float mid = max(0.0, 1.0 - sh - hi);
  return lin + u_gradeShadows * sh + u_gradeMidtones * mid + u_gradeHighlights * hi + u_gradeGlobal;
}

// Black moves to l, white stays; then a power for the midtones and a multiplier that pins black.
vec3 liftGammaGain(vec3 c, vec3 l, vec3 gamma, vec3 gain) {
  vec3 v = gain * (l + c * (1.0 - l));
  return sign(v) * pow(abs(v), pow(vec3(4.0), -gamma));
}

vec3 primaries(vec3 c) {
  vec3 own = liftGammaGain(c, u_priLift, u_priGamma, u_priGain);
  vec3 m = liftGammaGain(own, vec3(u_priMaster.x), vec3(u_priMaster.y), vec3(u_priMaster.z));
  if (u_priLumMix < 1.0) {
    // Lightness only: the channels keep their distance from it.
    float y = luma(own);
    float my = liftGammaGain(vec3(y), vec3(u_priMaster.x), vec3(u_priMaster.y), vec3(u_priMaster.z)).x;
    m = mix(own + (my - y), m, u_priLumMix);
  }
  return u_priHue * (m + u_priOffset);
}

// Film grain (RapidRAW: amount / 200, size / 50, sized against 1080p; moves every frame). It reaches down
// into the blacks (RapidRAW fades it out below 0.15) and rolls off in the highlights, as grain laid at
// mid grey does (ASC, 2020); only true black, such as letterbox bars, stays clean.
vec3 filmGrain(vec3 c) {
  if (u_grain.x <= 0.0) return c;
  vec2 pc = gl_FragCoord.xy * (1080.0 / min(u_outSize.x, u_outSize.y));
  float freq = 1.0 / max(u_grain.y * 2.0, 0.1);
  vec2 so = seedOffset(0.0);
  float n = mix(gradientNoise(pc * freq + so), gradientNoise(pc * freq * 0.6 + vec2(5.2, 1.3) + so), u_grain.z);
  float Yg = max(0.0, luma(c));
  return c + n * u_grain.x * 0.25 * smoothstep(0.0, 0.04, Yg) * (1.0 - smoothstep(0.6, 1.0, Yg));
}

// The selected mask shown red (Masks panel), then a triangular ±1 LSB dither (u_ditherLsb) that
// hides banding in soft glows and gradients.
// The mask overlay and dither, given the overlay layer's range r. The node pass works out r in
// its own maskRange call (see NODE_FRAG).
// The SDR trim (sdrTrimRgb in lib/adjustments.ts, same order): lift, gain, saturation, highlights above 0.7.
vec3 sdrTrim(vec3 c) {
  c = c + u_sdrTrim.x * 0.1 * (1.0 - c);
  c *= u_sdrTrim.y;
  float y = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = vec3(y) + (c - vec3(y)) * u_sdrTrim.z;
  vec3 part = max(c - 0.7, 0.0);
  return clamp(c + u_sdrTrim.w * 0.5 * (part * part) / (part + 0.05), 0.0, 1.0);
}
vec3 finishRange(vec3 c, vec2 uv, float r) {
  if (u_sdrTrimOn == 1) c = sdrTrim(c);
  if (u_maskOverlay >= 0) c = mix(c, vec3(1.0, 0.16, 0.16), maskAt(uv, u_maskOverlay) * r * 0.55);
  if (u_layerDI == 1) return c;
  return c + (hash(gl_FragCoord.xy + seedOffset(0.31)) + hash(gl_FragCoord.yx + 17.0 + seedOffset(0.67)) - 1.0) * u_ditherLsb;
}
vec3 finish(vec3 c, vec2 uv) {
  float r = u_maskOverlay >= 0 ? maskRange(u_maskOverlay, toGamma3(max(texture(u_base, uv).rgb, 0.0))) : 0.0;
  return finishRange(c, uv, r);
}

// Color Science 2 (phase 2, docs/plans/2026-11-26-cs2-phase2-grading.md): Brightness, Curves, Lift,
// the primaries, saturation and both kinds of LUT grade the scene before the output transform, on
// DI log (DWG, mid grey 0.336), as pro grading curves, LGGO and LUT nodes do.
vec3 diBrightness(vec3 lin) {
  if (u_brightness == 0.0) return lin;
  return FROM_DWG * diDec3(filmicBrightness(diEnc3(TO_DWG * lin), u_brightness));
}
// Saturation: each channel's distance from luma scaled, with the weights the reference grading app's
// Sat uses on DI (0.21, 0.70, 0.09, measured 2026-11-29); Sat Lift and Sat Gamma then work as in Legacy.
vec3 diSat(vec3 d, vec3 k) {
  if (k.x != 1.0) {
    float y = dot(d, vec3(0.21, 0.70, 0.09));
    d = y + (d - y) * k.x;
  }
  return hsvSatGain(d, vec3(1.0, k.yz));
}
// Skin Protect and grain on DI, before the output transform: skin back to its ungraded DI colour
// (ref), then grain at half strength (the ODT doubles a DI step at mid grey).
vec3 diSkinGrain(vec3 d, vec3 ref, float k) {
  if (k > 0.0) d = skinPull(d, ref, k);
  if (u_grain.x > 0.0) d += 0.5 * (filmGrain(d) - d);
  return d;
}
// The primaries node on Color Science 2, matched to the reference grading app on DI (2026-11-29 calibration,
// its exported LUTs): Offset, then each channel's Lift, Gamma and Gain, then Contrast; the master wheels
// move lightness alone, and Lum Mix says how much of that lightness move lands (0 = none).
float diY(vec3 v) { return dot(v, vec3(0.2126, 0.7152, 0.0722)); }
vec3 diLgg(vec3 c, vec3 l, vec3 g, vec3 k) {
  vec3 v = l + c * (1.0 - l);
  vec3 e = mix(1.0 - g, 1.0 / (1.0 + g), step(0.0, g));
  return k * sign(v) * pow(abs(v), e);
}
vec3 diPrimaries(vec3 d) {
  bool on = u_priOn == 1;
  vec3 o = on ? u_priOffset : vec3(0.0);
  vec3 m = on ? u_priMaster : vec3(0.0, 0.0, 1.0);
  float ml = 1.0 - (1.0 - u_lift) * (1.0 - m.x);
  float c = 1.0 + u_contrast;
  float p = clamp(0.435 + (u_pivot - 0.5), 0.01, 0.99);
  vec3 cp = on ? diLgg(d + o, u_priLift, u_priGamma, u_priGain) : d;
  cp = contrastTone3(cp, c, p);
  float y = diY(d);
  float t = contrastTone(diLgg(vec3(y), vec3(ml), vec3(m.y), vec3(m.z)).x + diY(o), c, p);
  return cp + (t - diY(cp)) * (on ? u_priLumMix : 1.0);
}
// Hue on Color Science 2: the reference's turn of the two chroma axes, each scaled (measured weights and scales).
vec3 diHue(vec3 c, float t) {
  const float wr = 0.2086, wb = 0.0891, sr = 0.1174, sb = 0.1149;
  float wg = 1.0 - wr - wb;
  float y = c.r * wr + c.g * wg + c.b * wb;
  float cr = (c.r - y) / sr, cb = (c.b - y) / sb;
  float cs = cos(t), sn = sin(t);
  float r = y + (cr * cs - cb * sn) * sr;
  float b = y + (cr * sn + cb * cs) * sb;
  return vec3(r, (y - wr * r - wb * b) / wg, b);
}
vec3 diGrade(vec3 lin) {
  vec3 d = diEnc3(TO_DWG * lin);
  // A log LUT reads the camera's own log, as before; its Rec.709 picture comes back to the scene.
  if (u_lutLog > 0 && u_lutAmount > 0.0) {
    vec3 g = max(u_lutGamut * lin, 0.0);
    vec3 lc = clamp(vec3(linearToLog(g.r, u_lutLog), linearToLog(g.g, u_lutLog), linearToLog(g.b, u_lutLog)), 0.0, 1.0);
    vec3 t = texture(u_lut, (lc * (u_lutSize - 1.0) + 0.5) / u_lutSize).rgb;
    d = mix(d, diEnc3(TO_DWG * cs2In(t)), u_lutAmount);
  }
  d = filmicBrightness(d, u_brightness);
  if (u_useCurves == 1) {
    d = vec3(curve(d.r, 0), curve(d.g, 0), curve(d.b, 0));
    d = vec3(curve(d.r, 1), curve(d.g, 2), curve(d.b, 3));
  }
  // Lift, the wheels and Contrast as one primaries node (Pivot 0.5 = the reference's default 0.435).
  if (u_priOn == 1 || u_lift != 0.0 || u_contrast != 0.0) d = diPrimaries(d);
  d = diSat(d, u_satGain);
  if (u_priOn == 1 && u_priHueT != 0.0) d = diHue(d, u_priHueT);
  vec3 l = FROM_DWG * diDec3(d);
  // A display LUT is wrapped in the output transform and its inverse: it sees the SDR picture, as it
  // was made for, and what it changes comes back as scene light (the light above SDR white kept).
  if (u_lutAmount > 0.0 && u_lutLog == 0) {
    vec3 s = clamp(cs2Out(l), 0.0, 1.0);
    vec3 t = texture(u_lut, (s * (u_lutSize - 1.0) + 0.5) / u_lutSize).rgb;
    l += cs2In(mix(s, t, u_lutAmount)) - cs2In(s);
  }
  return l;
}

// Skin is found, and Protect measured, on the picture as it would display without creative colour.
vec3 skinDisplay(vec3 lin) {
  if (cs2On()) return cs2Out(diBrightness(lin));
  return filmicBrightness(u_toneMapper == 2 ? cstOut(lin) : u_toneMapper == 1 ? agx(lin) : toGamma3(rollOff(lin)), u_brightness);
}
// Under Output Space, skin is found on the camera-style picture the wedge was fitted on: Simple
// for Rec.709, AgX for log (log's own Simple display shows skin at the scene's yellower hue, +8 Lab
// on an Apple Log face). Filmic's per-channel toe pushes shadowed skin past the wedge's saturation
// ceiling and its shoulder lit skin past the hue edge.
vec3 skinFind(vec3 lin) {
  if (u_toneMapper != 2) return skinDisplay(lin);
  return filmicBrightness(u_skinAgx == 1 ? agx(lin) : toGamma3(rollOff(lin)), u_brightness);
}
// Skin under Output Space is found and referenced at the clip's own exposure: a look's added
// exposure (folded into node 1) pushes a bright face up the display's shoulder, yellower and out of
// the wedge (AgX for log, Simple for Rec.709), and Protect would bring back that yellower skin. On
// AgX log faces sit a few degrees higher than the wedge was fitted on (Rec.709), so the wedge is
// turned ${an}° towards yellow for them only.
bool skinLogAgx() { return u_toneMapper == 2 && u_skinAgx == 1; }
vec3 skinBase(vec3 lin) { return u_toneMapper == 2 ? lin * u_skinRefGain : lin; }
float skinFound(vec3 lin) {
  vec3 f = skinFind(skinBase(lin));
  return skinMask(skinLogAgx() ? skinShift(f, -${an.toFixed(1)}, 0.0, 0.0) : f);
}
// Colour spread's skin hold: the skin wedge on this colour alone (a smooth function of colour, so no
// edges), and the wedge turned ${wa}° further towards yellow (lib/skin.ts SPREAD_SKIN_WARM), so warm-lit
// faces (hue 25-29) are held too; full from half the weight. Straw, sand and walls from hue 30 still
// spread. scene: lin is the scene (node 1, or a later node on Color Science 2), found as skinFound
// finds it; otherwise it is a later node's display picture linearised, read as it displays.
float spreadSkin(vec3 lin, bool scene) {
  vec3 c = max(lin, 0.0);
  vec3 f = scene ? skinFind(skinBase(c)) : toGamma3(c);
  float lift = scene && skinLogAgx() ? ${an.toFixed(1)} : 0.0;
  float k = max(skinMask(skinShift(f, -lift, 0.0, 0.0)), skinMask(skinShift(f, -lift - ${wa.toFixed(1)}, 0.0, 0.0)));
  return smoothstep(0.0, 0.5, k);
}
// One tap of the skin key (lib/skin.ts SKIN_TAPS): a source colour, white balanced and rescaled to the
// pixel's luminance (yl), so the key reads its hue and saturation in the pixel's own tone.
float skinTap(vec2 p, vec3 wb, float yl) {
  vec3 c = texture(u_base, p).rgb;
  if (wb != vec3(0.0)) c = whiteBalance(c, wb);
  return skinFound(c * (yl / max(luma(max(c, 0.0)), 1e-6)));
}
// Protect's reference under Output Space: that picture's hue and saturation (a scaled colour keeps
// both) at the Output Space display's luminance.
vec3 skinRefDisplay(vec3 lin) {
  vec3 d = skinDisplay(lin);
  if (u_toneMapper != 2) return d;
  vec3 s = skinFind(lin);
  return s * (luma(d) / max(luma(s), 1e-6));
}

void main() {
  vec2 uv = v_uv;
  if (u_flipY == 1) uv.y = 1.0 - uv.y;
  vec4 base = texture(u_base, uv);
  vec3 lin = base.rgb;
  g_bleach = clamp(base.a, 0.05, 1.0);
  g_baseLin = base.rgb / max(u_ev, 1e-6);
  if (u_bypass == 1) { o = vec4(clamp(toGamma3(lin), 0.0, 1.0), 1.0); return; }

  // ── Photo masks: each one's adjustments, weighted by how much it covers this pixel, added to
  // the global ones as RapidRAW does. The locals below shadow the global uniforms for the rest of
  // main(). The mask uniforms are slider / 100: rescaled to RapidRAW's units here. ──
  vec4 mA = vec4(0.0), mB = vec4(0.0), mC = vec4(0.0);
  vec3 wbGains = u_wbGains;
  // A mask's range is tested on the picture as it comes in, before any mask's adjustments.
  vec3 inDisplay = toGamma3(max(lin, 0.0));
  for (int i = 0; i < 8; i++) {
    if (i >= u_maskCount) break;
    float m = maskAt(uv, i);
    if (m > 0.0) m *= maskRange(i, inDisplay);
    mA += u_maskAdj[i * 3] * m;
    mB += u_maskAdj[i * 3 + 1] * m;
    mC += u_maskAdj[i * 3 + 2] * m;
    wbGains += u_maskWb[i] * m;
  }
  float u_contrast = u_contrast + mA.y;
  vec4 u_tone = u_tone + vec4(mB.y * 2.5, mA.w / 1.2, mA.z / 1.2, mB.x * 2.5); // blacks, shadows, highlights, whites
  float u_saturation = u_saturation + mC.x;
  float u_clarity = u_clarity + mC.y * 0.8;
  float u_dehaze = u_dehaze + mC.z / 7.5;
  float u_sharpness = u_sharpness + mC.w;

  // ── Details (linear light) ──
  if (u_nr.x > 0.0 || u_nr.y > 0.0) lin = noiseReduction(lin, ivec2(uv * vec2(textureSize(u_base, 0))));
  if (u_sharpness > 0.0) {
    vec3 n = texture(u_base, uv + vec2(u_baseTexel.x, 0.0)).rgb + texture(u_base, uv - vec2(u_baseTexel.x, 0.0)).rgb
           + texture(u_base, uv + vec2(0.0, u_baseTexel.y)).rgb + texture(u_base, uv - vec2(0.0, u_baseTexel.y)).rgb;
    float amt = u_sharpness;
    // RapidRAW's sharpening threshold (apply_sharpen): detail below it, in display units, is left alone.
    if (u_sharpThreshold > 0.0) {
      float t = max(u_sharpThreshold * 0.15, 1e-4);
      amt *= smoothstep(t * 0.20, t * 0.85, abs(toGamma(luma(lin)) - toGamma(luma(n * 0.25))));
    }
    lin = max(lin + (lin - n * 0.25) * amt * 1.5, 0.0);
  }
  // CST Film Detail: the scan's sharpness, the same four-neighbour unsharp mask (below 0 it softens).
  if (u_filmDetail != 0.0) {
    vec3 n = texture(u_base, uv + vec2(u_baseTexel.x, 0.0)).rgb + texture(u_base, uv - vec2(u_baseTexel.x, 0.0)).rgb
           + texture(u_base, uv + vec2(0.0, u_baseTexel.y)).rgb + texture(u_base, uv - vec2(0.0, u_baseTexel.y)).rgb;
    lin = max(lin + (lin - n * 0.25) * u_filmDetail * 1.5, 0.0);
  }

  // ── Clarity and Structure: local contrast in log2 luma, measured before exposure ──
  float gfLuma = max(luma(max(lin / u_ev, 0.0)), 1e-4);
  float gfI = log2(gfLuma);
  float cm = u_centre != 0.0 ? centreMask() : 0.0;
  // Centré adds clarity in the middle and softens the edges.
  float clarity = u_clarity + u_centre * (2.0 * cm - 1.0) * 0.9;
  float lcGain = 0.0;
  if (clarity != 0.0 || u_structure != 0.0) {
    float gate = smoothstep(0.0, 0.01, gfLuma) * (1.0 - smoothstep(0.9, 1.0, gfLuma));
    if (clarity != 0.0) {
      vec2 ab = gfAt(u_gfClarity, uv).xy;
      // Negative Structure takes over the smoothing from negative clarity.
      float overlap = clarity < 0.0 ? 1.0 - clamp(-u_structure, 0.0, 1.0) : 1.0;
      lcGain += shapeDetailGf(gfI - (ab.x * gfI + ab.y)) * clarity * overlap * (clarity > 0.0 ? 1.8 * gate : 1.0);
    }
    if (u_structure != 0.0) {
      vec2 ab = gfAt(u_gfCoarse, uv).xy;
      lcGain += shapeDetailGf(gfI - (ab.x * gfI + ab.y)) * u_structure * (u_structure > 0.0 ? 1.8 * gate : 1.0);
    }
    lin *= exp2(lcGain);
  }
  // ── Smart Contrast: local contrast at two scales plus a gentle midtone curve, all faded out
  // towards black and white, so the midtones and detail gain punch while shadows don't crush and
  // highlights don't blow. The guided filters keep it from haloing at edges. ──
  if (u_smartContrast != 0.0) {
    float y = max(luma(max(lin, 0.0)), 1e-4);
    float pl = perceptualLuma(y);
    float midW = smoothstep(0.03, 0.22, pl) * (1.0 - smoothstep(0.72, 0.97, pl));
    vec2 t = gfAt(u_gfTonal, uv).xy;
    vec2 broad = gfAt(u_gfCoarse, uv).xy;
    float fine = shapeDetailGf(gfI - (t.x * gfI + t.y));
    float coarse = shapeDetailGf(gfI - (broad.x * gfI + broad.y));
    float m = log2(y / 0.18);
    float k = u_smartContrast * (u_smartContrast > 0.0 ? 1.5 : 1.0);
    lin *= exp2((fine * 0.9 + coarse * 0.6 + m / (1.0 + abs(m) * 0.6) * 0.12) * k * midW);
  }
  lin *= exp2(mA.x / 0.8); // masks' exposure (RapidRAW: slider / 0.8 stops)

  if (u_fog.x > 0.0) lin = applyFog(lin, uv);

  // ── Light effects ──
  if (u_glow > 0.0) lin = glowBloom(lin, tonedBlur(u_wideTex, uv), u_glow);
  if (u_halation > 0.0) lin = halation(lin, tonedBlur(u_softTex, uv), u_halation);
  // CST Film halation (spektrafilm diffusion.rs apply_halation_um): each film layer gets back a blur
  // of its own exposure (light reflected off the base, three bounces folded into the blur's size),
  // red most, then renormalised so a flat field keeps its level.
  if (u_filmHal.w > 0.0) {
    vec3 l = TO_DWG * lin;
    vec3 hb = tonedBlur(u_softTex, uv);
    // An anamorphic squeeze stretches the halo sideways: the blur averaged along the row.
    if (u_filmHalStretch > 0.0) {
      vec2 o = vec2(u_filmHalStretch, 0.0);
      hb = (hb + tonedBlur(u_softTex, uv + o * 0.5) + tonedBlur(u_softTex, uv - o * 0.5) + tonedBlur(u_softTex, uv + o) + tonedBlur(u_softTex, uv - o)) / 5.0;
    }
    // Threshold: only the blur's light above it halates; below, the layer keeps its own, so a flat field
    // still keeps its level.
    vec3 h = vec3(u_filmHal.xy, 0.0);
    float thr = u_filmHal.z;
    hb = TO_DWG * hb;
    l = (l + h * (max(hb - thr, 0.0) + min(l, vec3(thr)))) / (1.0 + h);
    lin = FROM_DWG * l;
  }
  if (u_motionGlow > 0.0) {
    // Added light, held off what is already bright so the smear doesn't clip.
    vec3 m = texture(u_motionTex, uv).rgb * 1.6;
    m /= 1.0 + luma(m) * 0.35;
    lin += m * u_motionGlow * (1.0 - smoothstep(0.9, 2.2, perceptualLuma(luma(max(lin, 0.0)))));
  }
  // ── Lens filters ──
  if (u_mist.x > 0.0) lin = mistFilter(lin, tonedBlur(u_mistTex, uv), u_mist.x, u_mist.y);
  if (u_streak.x > 0.0) {
    // The blur spreads a small light along hundreds of pixels: gain it back up, rolling off softly.
    vec3 s = texture(u_streakTex, uv).rgb * 14.0;
    s /= 1.0 + luma(s) * 0.5;
    vec3 streak = u_streak.yzw * luma(s) * 0.95 + s * 0.05;
    lin += streak * u_streak.x * (1.0 - smoothstep(0.8, 2.0, perceptualLuma(luma(max(lin, 0.0)))));
  }
  if (u_diopter > 0.0) lin = diopter(lin, uv, u_diopter);
  if (u_flow.x > 0.0) lin = motionFlow(lin, uv, u_flow.x, u_flipY == 1 ? u_flow.yz : vec2(u_flow.y, -u_flow.z));
  // RapidRAW's light flares (shader.wgsl main): squared, kept off what is already bright.
  if (u_flare > 0.0) {
    vec3 f = texture(u_flareTex, uv).rgb * 1.4;
    f *= f;
    lin += f * u_flare * (1.0 - smoothstep(0.7, 1.8, perceptualLuma(luma(max(lin, 0.0)))));
  }

  if (u_dehaze != 0.0) lin = dehaze(lin, uv, u_dehaze);
  if (wbGains != vec3(0.0)) lin = whiteBalance(lin, wbGains);
  if (u_printer != vec3(1.0)) lin *= u_printer;
  if (u_polarizer > 0.0) lin = polarize(lin, u_polarizer);

  // ── Centré: the middle gets brighter and more vivid, the edges calmer ──
  if (u_centre != 0.0) {
    lin *= exp2(cm * u_centre * 0.5);
    lin = creativeColor(lin, cm * u_centre * 0.3 - (1.0 - cm) * u_centre * 0.8, cm * u_centre * 0.4);
  }

  // ── Tone: Whites, Shadows, Blacks, Contrast, then Highlights, on the local base (tonal guided
  // filter) so detail survives ──
  float localLog = 0.0, midLog = 0.0;
  if (u_tone != vec4(0.0)) {
    vec2 t = gfAt(u_gfTonal, uv).xy;
    vec2 broad = gfAt(u_gfCoarse, uv).xy;
    float tb = t.x * gfI + t.y;
    localLog = gfI - tb + lcGain;
    midLog = tb - (broad.x * gfI + broad.y);
  }
  // Color Science 2: Contrast works on DI in diGrade ; a mask's own stays here.
  lin = tonal(lin, localLog, midLog, cs2On() ? mA.y : u_contrast, u_tone.y, u_tone.w, u_tone.x);
  lin = highlightsAdj(lin, localLog, midLog, u_tone.z);

  // ── Skin: found on the colour before any creative colour (after white balance and tone),
  // smoothed, and remembered so Protect can bring it back after the grade ──
  float skinM = 0.0;
  vec3 skinRef = lin;
  if (u_skinOn == 1) {
    // The key is the median of 17 taps (lib/skin.ts SKIN_TAPS): the pixel and two rings of 8 at about
    // 6 and 12 px at 1080p, the outer turned half a step. It follows regions of skin instead of grain,
    // compression blocks and pores, and a single warm-grey tap can't key a pixel.
    vec2 r = u_baseTexel * 6.0 * max(1.0, min(u_outSize.x, u_outSize.y) / 1080.0);
    float yl = luma(max(lin, 0.0));
    float k[${Ke}];
    k[0] = skinTap(uv, wbGains, yl);
    for (int i = 0; i < 8; i++) {
      float t = float(i) * 0.785398163;
      k[1 + i] = skinTap(uv + vec2(cos(t), sin(t)) * r, wbGains, yl);
      k[9 + i] = skinTap(uv + vec2(cos(t + 0.392699082), sin(t + 0.392699082)) * r * 2.0, wbGains, yl);
    }
    skinM = skinMedian(k);
    if (u_skinPeople >= 0) skinM *= maskAt(uv, u_skinPeople);
    if (u_skinSmooth > 0.0 && skinM > 0.0) {
      // Fine detail is the luma's distance from the clarity guided filter's base: take most of it away.
      vec2 ab = gfAt(u_gfClarity, uv).xy;
      float detail = clamp(gfI - (ab.x * gfI + ab.y), -1.0, 1.0);
      lin *= exp2(-detail * u_skinSmooth * 0.85 * skinM);
      skinRef = lin;
    }
  }

  // ── Colour (RapidRAW order, linear light) ──
  if (u_useCal == 1) lin = calibrate(lin);
  if (u_useHsl == 1) lin = applyHsl(lin);
  if (u_useHueCurve == 1) lin = applyHueCurve(lin);
  if (u_spreadProbe == 1) { o = spreadProbe(lin); return; }
  if (u_useSpread == 1) lin = applySpread(lin, spreadSkin(lin, true));
  lin = creativeColor(lin, u_saturation, u_vibrance);
  lin = subtractiveDensity(lin, u_density);
  if (u_useGrading == 1) lin = colorGrade(lin);

  // ── Radial gradient filter: coloured glass that is clear in the middle and builds towards the
  // edges, so it absorbs the other colours there (a multiply, like any colour filter) ──
  if (u_radial.x > 0.0) {
    vec2 p = (v_uv - 0.5) * vec2(u_outSize.x / u_outSize.y, 1.0);
    float m = smoothstep(0.12, 0.85, length(p));
    lin *= mix(vec3(1.0), u_radial.yzw, m * m * u_radial.x * 1.4);
  }

  // ── Vignette (linear light, before the tone mapper) ──
  if (u_vignette.x != 0.0) {
    // Centred (always, for video): from the middle of the frame.
    vec2 p = u_vigCenter == vec2(0.5) ? (v_uv - 0.5) * 2.0 : (vec2(uv.x, 1.0 - uv.y) - u_vigCenter) * 2.0;
    float r = 1.0 - u_vignette.z;
    p = sign(p) * pow(abs(p), vec2(r));
    float d = length(p * vec2(1.0, u_outSize.y / u_outSize.x)) * 0.5;
    float fe = u_vignette.w * 0.5;
    float m = smoothstep(u_vignette.y - fe, u_vignette.y + fe, d);
    if (u_vignette.x < 0.0) lin *= 1.0 + u_vignette.x * m;
    else lin = mix(lin, vec3(1.0), u_vignette.x * m);
  }

  // CST Film on Keep my colour: the film's grain, on the picture's own log signal as it would be on the
  // negative's (there's no film LUT to carry it); the colour stays the edit's.
  if (u_filmKeep == 1 && u_filmGrain.x > 0.0) {
    vec3 d = diEnc3(TO_DWG * lin);
    vec3 dc = clamp(d, 0.0, 1.0);
    lin = FROM_DWG * diDec3(d + (filmGrainAt(dc) - dc));
  }

  // ── Tone mapper, Brightness, Curves (display) ──
  vec3 c;
  // Color Science 2: the whole grade on DI, then the output transform once (diGrade).
  if (cs2On()) {
    lin = diGrade(lin);
    if (u_deferFinish == 0 && (skinM * u_skin.x > 0.0 || u_grain.x > 0.0))
      lin = FROM_DWG * diDec3(diSkinGrain(diEnc3(TO_DWG * lin), diEnc3(TO_DWG * skinBase(skinRef)), u_skin.x * skinM));
    c = cs2Out(lin);
  }
  else {
  // CST (scene-referred): colours outside Rec.709 kept from the input, then CST out to Rec.709. Curves,
  // Lift and the primaries stay on the display picture below, as presets were made for them.
  if (u_toneMapper == 2) c = cstOut(lin);
  else c = u_toneMapper == 1 ? agx(lin) : toGamma3(rollOff(lin));
  // A log LUT (Fujifilm's F-Log2 film simulations, a colorist's F-Log2 → Rec.709) takes the graded
  // picture back in the camera's own log and gamut, as it would right after the input transform
  // in a node grade, and is itself the conversion to Rec.709: it stands in for the tone mapper.
  if (u_lutLog > 0 && u_lutAmount > 0.0) {
    vec3 g = max(u_lutGamut * lin, 0.0);
    vec3 lc = clamp(vec3(linearToLog(g.r, u_lutLog), linearToLog(g.g, u_lutLog), linearToLog(g.b, u_lutLog)), 0.0, 1.0);
    c = mix(c, texture(u_lut, (lc * (u_lutSize - 1.0) + 0.5) / u_lutSize).rgb, u_lutAmount);
  }
  c = filmicBrightness(c, u_brightness);
  if (u_useCurves == 1) {
    c = vec3(curve(c.r, 0), curve(c.g, 0), curve(c.b, 0));
    c = vec3(curve(c.r, 1), curve(c.g, 2), curve(c.b, 3));
  }
  // Lift: black moves to u_lift, white stays, everything between follows in proportion (a curve's
  // toe raised, which Blacks can't do: it works on light and fades out before the deepest tones).
  if (u_lift != 0.0) c = u_lift + c * (1.0 - u_lift);
  if (u_priOn == 1) c = primaries(c);
  c = hsvSatGain(c, u_satGain);

  if (u_lutAmount > 0.0 && u_lutLog == 0) {
    c = clamp(c, 0.0, 1.0);
    vec3 lc = (c * (u_lutSize - 1.0) + 0.5) / u_lutSize;
    c = mix(c, texture(u_lut, lc).rgb, u_lutAmount);
  }
  }

  // ── Skin: back to its ungraded hue and saturation (Protect), then the Skin sliders, keeping
  // the grade's luminance. After curves and the LUT, so neither can push skin off either. With
  // later colour nodes it waits for the last node (it gets the reference and the mask). ──
  // Under Color Science 2 Protect pulled on DI above (the later nodes get the DI reference).
  o_skin = vec4(skinM > 0.0 ? (cs2On() ? diEnc3(TO_DWG * skinBase(skinRef)) : skinRefDisplay(skinBase(skinRef))) : vec3(0.0), skinM);
  if (skinM > 0.0 && u_deferFinish == 0) {
    if (!cs2On()) c = skinPull(c, skinRefDisplay(skinBase(skinRef)), u_skin.x * skinM);
    if (u_skin.yzw != vec3(0.0)) c = mix(c, skinShift(c, u_skin.y, u_skin.z, u_skin.w), skinM);
  }

  // With later colour nodes this pass is node 1: grain and the finishing wait for the last node.
  if (u_deferFinish == 0 && !cs2On()) c = filmGrain(c);

  // Show skin mask: everything that isn't skin dimmed to grey.
  if (u_skinOverlay == 1) c = mix(vec3(0.05 + luma(max(c, 0.0)) * 0.2), c, skinM);

  if (u_deferFinish == 0) c = finish(c, uv);

  if (u_spreadShow == 1) c = mix(vec3(luma(max(c, 0.0))), c, g_spreadW);
  // Ahead of later nodes the picture keeps what's above white (they may bring it back down).
  o = vec4(u_deferFinish == 1 ? max(c, 0.0) : clamp(c, 0.0, 1.0), 1.0);
  // Color Science 2: later nodes get the graded scene on DI (the output transform waits for the last).
  if (cs2On() && u_deferFinish == 1) o.rgb = diEnc3(TO_DWG * (u_skinOverlay == 1 ? cs2In(c) : lin));
  if (cs2On() && u_deferFinish == 1 && u_spreadShow == 1) o.rgb = diEnc3(TO_DWG * cs2In(c));
  if (u_layerDI == 1 && u_deferFinish == 0) o.rgb = tlDispToDi(o.rgb);
  if (u_hdrGain == 2 && u_deferFinish == 0) o = hdrPlane();
}`,s2=Bn.slice(0,Bn.indexOf("void main() {"))+`
uniform sampler2D u_prev;  // the picture so far, display-referred, in the base's orientation
uniform float u_nodeGain;  // this node's exposure gain
uniform float u_nodeMix;   // 0..1
uniform int u_nodeMask;    // its mask layer, -1 = everywhere
uniform int u_last;        // 1: the last node
uniform int u_gfOn;        // 1: node 1's guided filters are there (tone works on the local base, as in node 1)
uniform sampler2D u_skinRef; // node 1's ungraded skin (rgb) and skin mask (a); the last node restores skin
uniform int u_branch;      // 1: a mixer's branch: out = its graded picture (rgb) and where it applies (a)
uniform int u_printNode;   // 1: a print node (lib/printCurves.ts)

void main() {
  vec2 uv = v_uv;
  if (u_flipY == 1) uv.y = 1.0 - uv.y;
  vec3 prev = texture(u_prev, uv).rgb;
  vec3 c = prev;
  g_bleach = clamp(texture(u_base, uv).a, 0.05, 1.0);
  g_baseLin = texture(u_base, uv).rgb / max(u_ev, 1e-6);
  // Color Science 2: the nodes hand the scene on DI to each other; the last
  // node applies the output transform. Masks still qualify on the picture as it displays.
  bool di = cs2On();
  vec3 prevDisplay = di ? cs2Out(FROM_DWG * diDec3(prev)) : prev;
  // A print node grades the picture as the output shows it, sRGB-encoded as without Color Science 2, and
  // hands it back on DI through the output's exact inverse: a print is made from the finished picture, and
  // per-channel curves on the scene would push a bright colour's top channel into the output's path to
  // white. What the scene held above white stays white from here on.
  bool pd = di && u_printNode == 1;
  bool dg = di && !pd;
  vec3 src = pd ? (u_cst.z > 0.5 ? toGamma3(pow(prevDisplay, vec3(2.4))) : prevDisplay) : prev;
  // A node's mask range is tested on the node's own input, as a qualifier is; the last node also
  // needs the overlay layer's range (on the ungraded picture, as FINAL's finish() tests it). Both
  // come from one maskRange call: with a second copy of it in this program, the macOS Metal
  // compiler crashes building the pipeline, the draw fails and the viewer stops updating.
  vec2 rng = vec2(1.0, 0.0);
  int nRng = u_last == 1 && u_maskOverlay >= 0 ? 2 : 1;
  for (int k = 0; k < nRng; k++) {
    int i = k == 0 ? u_nodeMask : u_maskOverlay;
    if (i >= 0) rng[k] = maskRange(i, k == 0 ? prevDisplay : toGamma3(max(texture(u_base, uv).rgb, 0.0)));
  }
  float m = u_nodeMix * (u_nodeMask >= 0 ? maskAt(uv, u_nodeMask) * rng.x : 1.0);
  vec3 graded = prev;
  if (m > 0.0) {
    vec3 lin = (dg ? FROM_DWG * diDec3(prev) : toLinear3(max(src, 0.0))) * u_nodeGain;
    if (u_wbGains != vec3(0.0)) lin = whiteBalance(lin, u_wbGains);
    if (u_printer != vec3(1.0)) lin *= u_printer;
    // Whites, Shadows, Blacks and Highlights on the same local base node 1 uses, so detail survives.
    float localLog = 0.0, midLog = 0.0;
    if (u_tone != vec4(0.0) && u_gfOn == 1) {
      float gfI = log2(max(luma(max(texture(u_base, uv).rgb / u_ev, 0.0)), 1e-4));
      vec2 t = gfAt(u_gfTonal, uv).xy;
      vec2 broad = gfAt(u_gfCoarse, uv).xy;
      float tb = t.x * gfI + t.y;
      localLog = gfI - tb;
      midLog = tb - (broad.x * gfI + broad.y);
    }
    lin = tonal(lin, localLog, midLog, dg ? 0.0 : u_contrast, u_tone.y, u_tone.w, u_tone.x);
    lin = highlightsAdj(lin, localLog, midLog, u_tone.z);
    if (u_useCal == 1) lin = calibrate(lin);
    if (u_useHsl == 1) lin = applyHsl(lin);
    if (u_spreadProbe == 1) { o = spreadProbe(lin); return; }
    if (u_useSpread == 1) lin = applySpread(lin, spreadSkin(lin, dg));
    lin = creativeColor(lin, u_saturation, u_vibrance);
    lin = subtractiveDensity(lin, u_density);
    if (u_useGrading == 1) lin = colorGrade(lin);
    vec3 g;
    if (dg) g = diEnc3(TO_DWG * diGrade(lin));
    else {
      g = filmicBrightness(toGamma3(u_last == 1 ? clamp(lin, 0.0, 1.0) : max(lin, 0.0)), u_brightness);
      if (u_useCurves == 1) {
        g = vec3(curve(g.r, 0), curve(g.g, 0), curve(g.b, 0));
        g = vec3(curve(g.r, 1), curve(g.g, 2), curve(g.b, 3));
      }
      if (u_priOn == 1) g = primaries(g);
      g = hsvSatGain(g, u_satGain);
    }
    graded = g;
    c = mix(src, g, m);
    if (pd) {
      graded = diEnc3(TO_DWG * cs2In(u_cst.z > 0.5 ? pow(toLinear3(clamp(g, 0.0, 1.0)), vec3(1.0 / 2.4)) : g));
      c = diEnc3(TO_DWG * cs2In(u_cst.z > 0.5 ? pow(toLinear3(clamp(c, 0.0, 1.0)), vec3(1.0 / 2.4)) : c));
    }
  }
  if (u_spreadShow == 1) {
    c = mix(vec3(luma(max(c, 0.0))), c, g_spreadW * min(m * 100.0, 1.0));
    graded = mix(vec3(luma(max(graded, 0.0))), graded, g_spreadW);
  }
  if (u_branch == 1) {
    o = vec4(di ? graded : max(graded, 0.0), m);
    return;
  }
  if (u_last == 1) {
    // Skin back to its ungraded colour after every node (Protect), then the Skin sliders. Under
    // Color Science 2 Protect and grain go on DI, then the output transform.
    vec4 sk = u_skinOn == 1 ? texture(u_skinRef, uv) : vec4(0.0);
    if (di) c = cs2Out(FROM_DWG * diDec3(diSkinGrain(c, sk.rgb, u_skin.x * sk.a)));
    if (sk.a > 0.0) {
      if (!di) c = skinPull(clamp(c, 0.0, 1.0), sk.rgb, u_skin.x * sk.a);
      if (u_skin.yzw != vec3(0.0)) c = mix(c, skinShift(c, u_skin.y, u_skin.z, u_skin.w), sk.a);
    }
    c = finishRange(di ? c : filmGrain(c), uv, rng.y);
  }
  // FINAL's alpha carries through the nodes.
  o = vec4(u_last == 1 ? clamp(c, 0.0, 1.0) : di ? c : max(c, 0.0), texture(u_prev, uv).a);
  if (u_layerDI == 1 && u_last == 1) o.rgb = tlDispToDi(o.rgb);
  if (u_hdrGain == 2 && u_last == 1) o = hdrPlane();
}`,Fi=`
${Be}
${xs}
${ys}
${Ts}
${As}
uniform int u_tlDI;
vec3 tlDispToDi(vec3 c) { return diEnc3(TO_DWG * sdrInverse(toLinear3(clamp(c, 0.0, 1.0)))); }
vec3 tlDiToDisp(vec3 d) { return toGamma3(clamp(odtCompress(odtRgb(FROM_DWG * diDec3(d))), 0.0, 1.0)); }
// Premultiplied layers convert their straight colour.
vec4 tlToDisp(vec4 p) { if (u_tlDI == 0) return p; return p.a > 0.0 ? vec4(tlDiToDisp(p.rgb / p.a) * p.a, p.a) : vec4(0.0); }
vec4 tlToDi(vec4 p) { if (u_tlDI == 0) return p; return p.a > 0.0 ? vec4(tlDispToDi(p.rgb / p.a) * p.a, p.a) : vec4(0.0); }`,l2=`#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 o;
uniform sampler2D u_in;
uniform sampler2D u_b0;
uniform sampler2D u_b1;
uniform sampler2D u_b2;
uniform sampler2D u_b3;
uniform int u_count;
uniform int u_layer;      // 0: parallel, 1: layer
uniform ivec4 u_blend;    // per branch: 0 normal, 1 add, 2 screen, 3 multiply, 4 overlay, 5 soft light
uniform float u_mix;

vec3 blendOp(vec3 a, vec3 b, int m) {
  if (m == 1) return a + b;
  if (m == 2) return 1.0 - (1.0 - a) * (1.0 - b);
  if (m == 3) return a * b;
  if (m == 4) return mix(2.0 * a * b, 1.0 - 2.0 * (1.0 - a) * (1.0 - b), step(0.5, a));
  if (m == 5) return (1.0 - 2.0 * b) * a * a + 2.0 * b * a;
  return b;
}

vec4 branchAt(int k, vec2 uv) {
  if (k == 0) return texture(u_b0, uv);
  if (k == 1) return texture(u_b1, uv);
  if (k == 2) return texture(u_b2, uv);
  return texture(u_b3, uv);
}

void main() {
  vec3 base = texture(u_in, v_uv).rgb;
  vec3 c = base;
  for (int k = 0; k < 4; k++) {
    if (k >= u_count) break;
    vec4 b = branchAt(k, v_uv);
    if (u_layer == 0) c += (b.rgb - base) * b.a;
    else c = mix(c, blendOp(clamp(c, 0.0, 1.0), b.rgb, u_blend[k]), b.a);
  }
  o = vec4(max(mix(base, c, u_mix), 0.0), texture(u_in, v_uv).a); // FINAL's alpha carries through
}`,u2=`#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 o;
uniform sampler2D u_a;
uniform sampler2D u_b;
uniform float u_p;
uniform int u_type;
uniform int u_flipY;
uniform float u_aspect;   // frame width / height, so a spin turns a picture without shearing it
uniform float u_strength; // 0-1, the transition's strength (Blur Dissolve: the peak blur)
// Parametric engine (type 20, see lib/transitions/engine.ts). Poses are far ends: the outgoing picture
// goes from rest to u_eOut, the incoming one from u_eIn to rest, along the move curve.
uniform vec4 u_eOut;     // x, y (frame units, y down), zoom (stops), rotation (radians, clockwise)
uniform vec2 u_eOutS;    // stretch x, y (stops)
uniform vec4 u_eIn;
uniform vec2 u_eInS;
uniform vec4 u_eMove;    // curve steepness, shutter (progress), samples, cover
uniform vec4 u_eMix;     // mode, at, soft, angle (radians)
uniform vec4 u_eMix2;    // invert, noise scale, glow, edge (0 background, 1 clamp, 2 mirror, 3 wrap)
uniform vec3 u_eEcho;    // echo trail: amount, copies per side, spacing (x the frame's travel)
uniform vec4 u_eLiquid;  // liquid stretch: length (frame heights, 0 off), angle (radians), pre (progress before the cut), tube smoothing (px at 1080 wide)
uniform vec2 u_eLiquidKey;  // tube key: below lo the trail only blurs, above hi it is a solid tube (0-1 luma)
uniform vec3 u_eMixCol;
uniform vec2 u_eFlash;   // amount, width
uniform vec3 u_eFlashCol;
uniform vec3 u_eLeak;    // amount, size, angle (radians)
uniform vec3 u_eLeakCol;
uniform vec3 u_eGlitch;  // amount, bands, split
uniform vec3 u_eBg;
uniform float u_light;   // the white of flashes, leaks and grid lines: 1, or 0 in HDR export's gain pass (they sit at graphics white)
${Fi}
// Colour Science 2 (phase 3 PR 2): transitions blend on bounded DI. A picture's colour x (as shown) goes in
// as b(x): the tonescale undone on its brightest channel only, display ratios kept, so near-white colours
// never reach the extreme scene values the exact inverse gives. The body runs twice: part 0 blends b(x),
// part 1 blends the remainder x - F(b(x)) in display (F is the output transform). The frame is F(blend of
// b) + blend of remainders, so a cut's first and last frames are exactly the clips, and highlights carry
// through the middle. Light over the picture (flashes, glows, leaks) goes in display:
// a mix towards white on DI blew the flashes out.
const float TL_CAP = 0.995;
int g_part = 0;
bool g_disp = false;   // reads return the picture as shown (luma keys)
vec3 tlBounded(vec3 x) {
  vec3 l = toLinear3(clamp(x, 0.0, 1.0));
  float tn = max(max(l.r, l.g), max(l.b, 1e-7));
  return diEnc3(TO_DWG * (l / tn * filmicToneInverse(min(tn, TL_CAP))));
}
vec3 tlPart(vec3 x) {
  vec3 b = tlBounded(x);
  return g_part == 0 ? b : x - tlDiToDisp(b);
}
vec4 tlTex(sampler2D s, vec2 uv) {
  vec4 p = texture(s, uv);
  if (u_tlDI == 0) return p;
  vec3 x = tlDiToDisp(p.rgb);
  return vec4(g_disp ? x : tlPart(x), p.a);
}
// A colour given as shown, in the signal being blended.
vec3 tlCol(vec3 c) { return u_tlDI == 1 && !g_disp ? tlPart(c) : c; }
// Light added in display: all of it in the remainder part.
vec3 tlAdd(vec3 c) { return u_tlDI == 0 || g_disp || g_part == 1 ? c : vec3(0.0); }
float g_keyA = 0.0;

const float PI = 3.14159265;
float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }

vec3 A(vec2 q) {
  if (q.x < 0.0 || q.y < 0.0 || q.x > 1.0 || q.y > 1.0) return vec3(0.0);
  return tlTex(u_a, vec2(q.x, 1.0 - q.y)).rgb;
}
vec3 B(vec2 q) {
  if (q.x < 0.0 || q.y < 0.0 || q.x > 1.0 || q.y > 1.0) return vec3(0.0);
  return tlTex(u_b, vec2(q.x, 1.0 - q.y)).rgb;
}
// The two clips side by side as one strip (outgoing, then incoming to its right), edges held.
vec3 strip(float x, float y) {
  return x < 1.0 ? tlTex(u_a, vec2(clamp(x, 0.0, 1.0), 1.0 - y)).rgb : tlTex(u_b, vec2(clamp(x - 1.0, 0.0, 1.0), 1.0 - y)).rgb;
}

// Edge-held reads, for the moves that scale or turn a picture past its own frame.
vec3 Ac(vec2 q) { return tlTex(u_a, vec2(clamp(q.x, 0.0, 1.0), 1.0 - clamp(q.y, 0.0, 1.0))).rgb; }
vec3 Bc(vec2 q) { return tlTex(u_b, vec2(clamp(q.x, 0.0, 1.0), 1.0 - clamp(q.y, 0.0, 1.0))).rgb; }

// The two clips as one strip along an axis. Forward: outgoing at 0..1, incoming at 1..2. Reverse: incoming at -1..0.
vec3 stripAt(float x, float o, bool vert, bool rev) {
  bool inA = rev ? x >= 0.0 : x < 1.0;
  float xs = clamp(rev ? (inA ? x : x + 1.0) : (inA ? x : x - 1.0), 0.0, 1.0);
  vec2 q = vert ? vec2(o, xs) : vec2(xs, o);
  if (inA) return tlTex(u_a, vec2(q.x, 1.0 - q.y)).rgb;
  return tlTex(u_b, vec2(q.x, 1.0 - q.y)).rgb;
}

// Whip pan: the strip flies along the axis on a steep ease, smeared along the move.
vec3 whip(vec2 d, bool vert, bool rev, float p) {
  const float K = 9.0;
  float n = tanh(K * 0.5);
  float s = 0.5 + 0.5 * tanh(K * (p - 0.5)) / n;
  float ch = cosh(K * (p - 0.5));
  // Blur length follows the speed (ds/dp, 4.5 at the middle): a wide smear at the peak, none at the ends.
  float len = 0.09 * (0.5 * K / (n * ch * ch));
  float m = vert ? d.y : d.x;
  float o = vert ? d.x : d.y;
  float sgn = rev ? -1.0 : 1.0;
  vec3 acc = vec3(0.0);
  for (int i = 0; i < 32; i++) acc += stripAt(m + sgn * s + len * (float(i) / 31.0 - 0.5), o, vert, rev);
  return acc / 32.0;
}

// Radial blur toward the centre of a picture scaled by scale; blur is how far the smear reaches.
vec3 radial(bool outgoing, vec2 d, float scale, float blur) {
  vec3 acc = vec3(0.0);
  for (int i = 0; i < 24; i++) {
    vec2 q = 0.5 + (d - 0.5) / (scale * (1.0 + blur * float(i) / 23.0));
    acc += outgoing ? Ac(q) : Bc(q);
  }
  return acc / 24.0;
}

// The sample position for a picture turned by ang about the centre, zoomed just enough to fill the frame.
vec2 turned(vec2 d, float ang) {
  float c = cos(ang), s = sin(ang);
  float cover = max((u_aspect * abs(c) + abs(s)) / u_aspect, u_aspect * abs(s) + abs(c));
  vec2 v = (d - 0.5) * vec2(u_aspect, 1.0);
  v = vec2(c * v.x - s * v.y, s * v.x + c * v.y) / max(cover, 1.0);
  return 0.5 + v / vec2(u_aspect, 1.0);
}

// Gaussian blur of one picture, radius r as a fraction of the frame height (sigma = r / 2), edges held.
// 11 x 11 taps: their spacing stays under half a sigma, so the blur is smooth without noise.
vec3 gauss(bool outgoing, vec2 d, float r) {
  if (r < 0.0005) return outgoing ? Ac(d) : Bc(d);
  vec2 st = vec2(r / u_aspect, r) / 5.0;
  vec3 acc = vec3(0.0);
  float wsum = 0.0;
  for (int j = -5; j <= 5; j++) {
    for (int i = -5; i <= 5; i++) {
      float w = exp(-0.5 * float(i * i + j * j) / 6.25);
      vec2 q = d + vec2(float(i), float(j)) * st;
      acc += w * (outgoing ? Ac(q) : Bc(q));
      wsum += w;
    }
  }
  return acc / wsum;
}

vec3 spun(bool outgoing, vec2 d, float ang, float blur) {
  vec3 acc = vec3(0.0);
  for (int i = 0; i < 16; i++) {
    vec2 q = turned(d, ang + blur * (float(i) / 15.0 - 0.5));
    acc += outgoing ? Ac(q) : Bc(q);
  }
  return acc / 16.0;
}

// ───── parametric engine ─────
float eCurve(float p) {
  float K = u_eMove.x;
  if (K < -0.5) { float t = clamp(p, 0.0, 1.0); return t * t * t * (t * (6.0 * t - 15.0) + 10.0); }   // smootherstep
  if (K < 0.05) return p;
  return 0.5 + 0.5 * tanh(K * (p - 0.5)) / tanh(0.5 * K);
}
// Where pixel d samples a picture posed by pose (offset, zoom, turn) and stretch.
vec2 ePosed(vec2 d, vec4 pose, vec2 st) {
  vec2 v = (d - 0.5 - pose.xy) * vec2(u_aspect, 1.0);
  float c = cos(pose.w), s = sin(pose.w);
  v = vec2(c * v.x + s * v.y, -s * v.x + c * v.y);
  float cover = u_eMove.w > 0.5 ? max((u_aspect * abs(c) + abs(s)) / u_aspect, u_aspect * abs(s) + abs(c)) : 1.0;
  v /= exp2(pose.z) * cover * exp2(st);
  return 0.5 + v / vec2(u_aspect, 1.0);
}
vec3 eTex(bool outgoing, vec2 q) {
  q = clamp(q, 0.0, 1.0);
  return outgoing ? tlTex(u_a, vec2(q.x, 1.0 - q.y)).rgb : tlTex(u_b, vec2(q.x, 1.0 - q.y)).rgb;
}
// One picture at q: rgb, and alpha 1 inside its frame (outside, the edge mode fills it).
vec3 eRgb(bool outgoing, vec2 q, float p) {
  if (u_eGlitch.x > 0.0) {
    // Bands tear sideways and split into red and blue, most at the middle.
    float g = u_eGlitch.x * sin(PI * p);
    float tick = floor(p * 24.0);
    float band = floor(q.y * u_eGlitch.y) + tick * 3.0;
    float torn = step(0.45, hash(band * 1.7 + tick));
    vec2 off = vec2((hash(band) - 0.5) * 0.14 * g * torn, 0.0);
    float split = 0.02 * g * u_eGlitch.z;
    return vec3(eTex(outgoing, q + off + vec2(split, 0.0)).r, eTex(outgoing, q + off).g, eTex(outgoing, q + off - vec2(split, 0.0)).b);
  }
  return eTex(outgoing, q);
}
vec4 eRead(bool outgoing, vec2 q, float p) {
  float inside = step(0.0, q.x) * step(0.0, q.y) * step(q.x, 1.0) * step(q.y, 1.0);
  float edge = u_eMix2.w;
  if (inside < 0.5) {
    if (edge < 0.5) return vec4(tlCol(u_eBg), 0.0);
    if (edge > 2.5) {             // wrap: the picture tiles, so it still covers (the shots cross everywhere)
      q = fract(q);
      inside = 1.0;
    } else if (edge > 1.5) q = 1.0 - abs(1.0 - mod(q, 2.0));
  }
  vec3 c = eRgb(outgoing, q, p);
  int mode = int(u_eMix.x + 0.5);
  if (u_tlDI == 1 && outgoing && (mode == 3 || mode == 7)) {
    // Luma keys follow the picture as shown, the same in both parts.
    bool was = g_disp;
    g_disp = true;
    g_keyA = dot(eRgb(true, q, p), vec3(0.2126, 0.7152, 0.0722));
    g_disp = was;
  }
  return vec4(c, inside);
}
float eNoise(vec2 x) {
  vec2 i = floor(x), f = fract(x);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i.x + i.y * 57.0), b = hash(i.x + 1.0 + i.y * 57.0), c = hash(i.x + (i.y + 1.0) * 57.0), d = hash(i.x + 1.0 + (i.y + 1.0) * 57.0);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float eFbm(vec2 x) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * eNoise(x); x *= 2.03; a *= 0.5; }
  return v / 0.9375;
}
// The switch across a key (0-1, low keys first): 0 before, 1 after, over the softness.
float eSweep(float key, float p, float soft) {
  float x = p * (1.0 + soft);
  return soft < 1e-4 ? step(key, x) : smoothstep(key, key + soft, x);
}
vec3 eMixed(vec4 a, vec4 b, vec2 d, float p) {
  int mode = int(u_eMix.x + 0.5);
  float at = u_eMix.y, soft = u_eMix.z;
  float w = soft < 1e-4 ? step(at, p) : smoothstep(at - 0.5 * soft, at + 0.5 * soft, p);
  // Neither picture here: the fills (background or held / mirrored edges), crossed.
  if (a.a < 0.5 && b.a < 0.5) return mix(a.rgb, b.rgb, w);
  if (mode == 1) return b.a > 0.5 ? b.rgb : a.rgb;          // over: the incoming picture on top
  if (mode == 2) return a.a > 0.5 ? a.rgb : b.rgb;          // under: the outgoing picture on top
  if (a.a < 0.5) return b.rgb;
  if (b.a < 0.5) return a.rgb;
  if (mode == 3) {                                          // luma: highlights (or shadows) first
    float l = u_tlDI == 1 ? g_keyA : dot(a.rgb, vec3(0.2126, 0.7152, 0.0722));
    return mix(a.rgb, b.rgb, eSweep(u_eMix2.x > 0.5 ? l : 1.0 - l, p, soft));
  }
  if (mode == 4) {                                          // wipe at an angle
    vec2 dir = vec2(cos(u_eMix.w), sin(u_eMix.w));
    float reach = 0.5 * (abs(dir.x) + abs(dir.y));
    return mix(a.rgb, b.rgb, eSweep(clamp(dot(d - 0.5, dir) / (2.0 * reach) + 0.5, 0.0, 1.0), p, soft));
  }
  if (mode == 5) {                                          // dip to a colour, held there for soft of it
    float lo = clamp(at - 0.5 * soft, 0.0, 1.0), hi = clamp(at + 0.5 * soft, 0.0, 1.0);
    vec3 mc = tlCol(u_eMixCol);
    if (p < lo) return mix(a.rgb, mc, smoothstep(0.0, max(lo, 1e-4), p));
    if (p < hi) return mc;
    return mix(mc, b.rgb, smoothstep(hi, 1.0, p));
  }
  if (mode == 6) {                                          // burn through noise, glowing at the edge
    float key = eFbm(d * vec2(u_aspect, 1.0) * u_eMix2.y);
    float k = eSweep(key, p, max(soft, 0.02));
    float edgeGlow = 4.0 * k * (1.0 - k) * u_eMix2.z;
    return mix(a.rgb, b.rgb, k) + tlAdd(u_eMixCol * edgeGlow);
  }
  if (mode == 7) {                                          // luma wipe: a wipe whose edge follows the brightness
    vec2 dir = vec2(cos(u_eMix.w), sin(u_eMix.w));
    float reach = 0.5 * (abs(dir.x) + abs(dir.y));
    float along = clamp(dot(d - 0.5, dir) / (2.0 * reach) + 0.5, 0.0, 1.0);
    float l = u_tlDI == 1 ? g_keyA : dot(a.rgb, vec3(0.2126, 0.7152, 0.0722));
    return mix(a.rgb, b.rgb, eSweep(mix(along, u_eMix2.x > 0.5 ? l : 1.0 - l, u_eMix2.y), p, soft));
  }
  return mix(a.rgb, b.rgb, w);                              // cross
}
vec3 eBlurred(vec2 d, float p) {
  int n = int(clamp(u_eMove.z, 1.0, 32.0) + 0.5);
  vec3 acc = vec3(0.0);
  for (int i = 0; i < 32; i++) {
    if (i >= n) break;
    // Motion blur: the frame sampled across the shutter, so the smear follows the speed of the move.
    float ps = n > 1 ? clamp(p + u_eMove.y * (float(i) / float(n - 1) - 0.5), 0.0, 1.0) : p;
    float s = eCurve(ps);
    vec4 a = eRead(true, ePosed(d, u_eOut * s, u_eOutS * s), ps);
    vec4 b = eRead(false, ePosed(d, u_eIn * (1.0 - s), u_eInS * (1.0 - s)), ps);
    acc += eMixed(a, b, d, ps);
  }
  return acc / float(n);
}
// Liquid stretch: the frame stays put; each pixel takes the lighten and the average of the picture ahead of
// it along the angle (edges held), mixed on brightness, so bright parts extrude into solid tubes and dark
// parts blur. It pulls on the outgoing shot just before the cut, peaks on it and eases back out.
float eLiquidLen(float p) {
  float cut = u_eMix.y, pre = u_eLiquid.z;
  float L;
  if (p < cut) {
    float q = pre > 1e-4 ? (p - (cut - pre)) / pre : 0.0;
    L = q > 0.0 ? 0.25 * q * q * q : 0.0;  // a slight pull on the outgoing shot
  } else {
    float r = 1.0 - (p - cut) / max(1.0 - cut, 1e-4);
    L = r * sqrt(r);                       // full out on the cut, eased back (frames sit at their centres)
  }
  return L * u_eLiquid.x;
}
vec3 eLiquid(vec2 d, float p, vec3 c, float L) {
  vec2 step1 = L * vec2(cos(u_eLiquid.y) / u_aspect, sin(u_eLiquid.y));
  // The trail at the pixel gives the average (soft smear) and the lighten (tubes). The lighten is box-blurred by
  // u_eLiquid.w px (at 1080 wide, so it scales with the frame) before the key, which takes the stair edges off
  // the tubes: the pixel's lighten and four more at the corners of a rotated grid, equal weights, with the
  // box's spread (each corner runs its own trail). No smoothing: the pixel's lighten alone.
  vec3 mx = c, acc = c;
  for (int i = 1; i <= 128; i++) {
    vec3 s = eBlurred(clamp(d + step1 * (float(i) / 128.0), 0.0, 1.0), p);
    mx = max(mx, s);
    acc += s;
  }
  acc /= 129.0;
  float r5 = u_eLiquid.w;
  if (r5 > 0.0) {
    float sm = sqrt(r5 * (r5 + 1.0) / 3.0 / 0.8) / 1080.0;  // a (2r+1) px box's spread, over 5 equal points
    vec3 tube = mx;
    for (int k = 0; k < 4; k++) {
      vec2 d0 = clamp(d + sm * vec2(k == 0 || k == 3 ? 1.0 : -1.0, (k < 2 ? 1.0 : -1.0) * u_aspect), 0.0, 1.0);
      vec3 m = eBlurred(d0, p);
      for (int i = 1; i <= 128; i++) m = max(m, eBlurred(clamp(d0 + step1 * (float(i) / 128.0), 0.0, 1.0), p));
      tube += m;
    }
    mx = tube / 5.0;
  }
  float w = smoothstep(u_eLiquidKey.x, max(u_eLiquidKey.y, u_eLiquidKey.x + 1e-3), dot(mx, vec3(0.2126, 0.7152, 0.0722)));
  return mix(acc, mx, w);
}
vec3 g_liq;  // the liquid frame as shown (Colour Science 2), worked out in part 0 and shared by both parts
vec3 engine(vec2 d, float p) {
  float L = u_eLiquid.x > 0.0 ? eLiquidLen(p) : 0.0;
  // Under a pixel of stretch (at 1080 wide) the frame stays as it is.
  if (L * 1080.0 / u_aspect >= 1.0) {
    if (u_tlDI == 0) return eLiquid(d, p, eBlurred(d, p), L);
    // The tube key and the lighten follow the picture as shown, so the liquid runs once on display reads and each
    // part takes its share of the result (the parts add back to it exactly).
    if (g_part == 0) {
      g_disp = true;
      g_liq = eLiquid(d, p, eBlurred(d, p), L);
      g_disp = false;
    }
    return tlPart(g_liq);
  }
  vec3 c = eBlurred(d, p);
  if (u_eLiquid.x > 0.0) return c;
  if (u_eEcho.x <= 0.0) return c;
  // Echo trail: copies either side along the move, lightened in. They sit spacing x this frame's own travel
  // apart (the shutter's span of the curve; a tenth of the move without blur), so they open up with the speed.
  float h = 0.5 * max(u_eMove.y, 0.1);
  float travel = eCurve(min(p + h, 1.0)) - eCurve(max(p - h, 0.0));
  vec2 v = 0.5 * (u_eOut.xy - u_eIn.xy) * travel * u_eEcho.z;
  if (dot(v, v) < 1e-10) return c;
  int copies = int(clamp(u_eEcho.y, 1.0, 6.0) + 0.5);
  vec3 res = c;
  for (int i = 1; i <= 6; i++) {
    if (i > copies) break;
    float w = u_eEcho.x * (1.0 - float(i - 1) / float(copies));
    res = max(res, eBlurred(d - float(i) * v, p) * w);
    res = max(res, eBlurred(d + float(i) * v, p) * w);
  }
  return res;
}
// The engine's flash and light leak, over the picture as shown.
vec3 eLeakOver(vec3 c, vec2 d, float p) {
  if (u_eFlash.x > 0.0) {
    float f = u_eFlash.x * pow(max(0.0, 1.0 - abs(p - u_eMix.y) / u_eFlash.y), 2.0);
    c = mix(c, u_eFlashCol, clamp(f, 0.0, 1.0));
  }
  if (u_eLeak.x > 0.0) {
    // A glow drifts across the frame along the angle, screened over the picture.
    vec2 dir = vec2(cos(u_eLeak.z), sin(u_eLeak.z));
    vec2 at = 0.5 + dir * mix(-0.7, 0.7, p) + vec2(-dir.y, dir.x) * 0.12 * sin(6.0 * p);
    float r = length((d - at) * vec2(u_aspect, 1.0)) / u_eLeak.y;
    float glow = (exp(-3.0 * r * r) + 0.3 * (0.5 + 0.5 * dot(d - 0.5, dir))) * u_eLeak.x * sin(PI * p);
    c = 1.0 - (1.0 - clamp(c, 0.0, 1.0)) * (1.0 - u_eLeakCol * min(glow, 1.0));
  }
  return clamp(c, 0.0, 1.0);
}

// The blend (before light laid over it in display).
vec3 body(vec2 d, float p) {
  float e = p * p * (3.0 - 2.0 * p);
  vec3 c;
  if (u_type == 20) {           // parametric engine (transition packs)
    c = engine(d, p);
  } else if (u_type == 0) {     // dissolve
    c = mix(A(d), B(d), e);
  } else if (u_type == 1) {     // dip to black
    c = p < 0.5 ? A(d) * (1.0 - 2.0 * p) : B(d) * (2.0 * p - 1.0);
  } else if (u_type == 2) {     // flash
    c = mix(A(d), B(d), smoothstep(0.35, 0.65, p));
  } else if (u_type == 3) {     // wipe left: the new clip sweeps in from the right
    c = mix(A(d), B(d), smoothstep(1.0 - e - 0.01, 1.0 - e + 0.01, d.x));
  } else if (u_type == 4) {     // wipe right
    c = mix(A(d), B(d), 1.0 - smoothstep(e - 0.01, e + 0.01, d.x));
  } else if (u_type == 5) {     // slide left (push)
    c = d.x < 1.0 - e ? A(d + vec2(e, 0.0)) : B(d - vec2(1.0 - e, 0.0));
  } else if (u_type == 6) {     // slide up (push)
    c = d.y < 1.0 - e ? A(d + vec2(0.0, e)) : B(d - vec2(0.0, 1.0 - e));
  } else if (u_type == 8) {     // whip pan left: the strip flies left
    c = whip(d, false, false, p);
  } else if (u_type == 9) {     // zoom blur: punches in through a radial smear, lands from zoomed
    float blur = 0.5 * sin(PI * p);
    c = mix(radial(true, d, 1.0 + e, blur), radial(false, d, 2.0 - e, blur), smoothstep(0.4, 0.6, p));
  } else if (u_type == 10) {    // whip pan right
    c = whip(d, false, true, p);
  } else if (u_type == 11) {    // whip up
    c = whip(d, true, false, p);
  } else if (u_type == 12) {    // whip down
    c = whip(d, true, true, p);
  } else if (u_type == 13) {    // spin: both pictures turn a quarter turn about the centre, the new one lands upright
    float blur = 0.6 * sin(PI * p);
    c = mix(spun(true, d, 0.5 * PI * e, blur), spun(false, d, -0.5 * PI * (1.0 - e), blur), smoothstep(0.35, 0.65, p));
  } else if (u_type == 14) {    // glitch: bands tear sideways, split into red and blue, and flip to the new clip at random
    float g = sin(PI * p);
    float tick = floor(p * 24.0);
    float band = floor(d.y * 14.0) + tick * 3.0;
    float torn = step(0.45, hash(band * 1.7 + tick));
    vec2 off = vec2((hash(band) - 0.5) * 0.14 * g * torn, 0.0);
    float split = 0.02 * g;
    vec3 a = vec3(Ac(d + off + vec2(split, 0.0)).r, Ac(d + off).g, Ac(d + off - vec2(split, 0.0)).b);
    vec3 b = vec3(Bc(d + off + vec2(split, 0.0)).r, Bc(d + off).g, Bc(d + off - vec2(split, 0.0)).b);
    c = mix(a, b, step(hash(floor(d.y * 14.0) * 3.1), smoothstep(0.2, 0.8, p)));
  } else if (u_type == 15) {    // light leak: a warm glow drifts across and burns over the cut
    c = mix(A(d), B(d), smoothstep(0.3, 0.7, p));
  } else if (u_type == 16) {    // mask reveal: the incoming shot settles in behind the outgoing subject (drawn on top by the compositor)
    vec3 a = A(0.5 + (d - 0.5) / (1.0 + 0.25 * e));
    vec3 b = B(0.5 + (d - 0.5) / (1.25 - 0.25 * e));
    c = mix(a, b, smoothstep(0.2, 0.7, p));
  } else if (u_type == 17) {    // grid reveal: the new clip pops in cell by cell, in a random order, over thin grid lines
    // 6 columns and as many rows as keep the cells square: the grid lines look's default, so the two line up.
    vec2 grid = vec2(6.0, max(1.0, floor(6.0 / u_aspect + 0.5)));
    vec2 g = d * grid;
    vec2 cell = floor(g);
    float start = 0.8 * hash(cell.x * 31.7 + cell.y * 7.3 + 1.0);
    float k = smoothstep(start, start + 0.15, p);
    vec2 lc = abs(fract(g) - 0.5);
    c = max(lc.x, lc.y) < 0.5 * k ? B(d) : A(d);
    // One-pixel lines either side of each cell edge, there only while the cells land.
    vec2 px = min(fract(g), 1.0 - fract(g)) / max(fwidth(g), vec2(1e-5));
    float line = 1.0 - smoothstep(0.5, 1.5, min(px.x, px.y));
    c = mix(c, tlCol(vec3(u_light)), 0.7 * line * sin(PI * p));
  } else if (u_type == 18) {    // strip reveal: vertical strips open from their middles, left to right, the new clip rising inside them
    const float N = 6.0;
    float i = floor(d.x * N);
    float start = 0.6 * i / (N - 1.0);
    // Overshoot the ease so each strip closes at speed and stays shut, leaving no 1 px line of A at its edges.
    float w = min(1.0, 1.15 * smoothstep(start, start + 0.4, p));
    float lx = abs(fract(d.x * N) - 0.5);
    float aa = fwidth(d.x * N);
    float m = w >= 1.0 ? 1.0 : clamp((0.5 * w - lx) / aa + 0.5, 0.0, 1.0);
    c = mix(A(d), Bc(d + vec2(0.0, 0.12 * (1.0 - w))), m);
  } else if (u_type == 19) {    // blur dissolve: the outgoing clip blurs up, they crossfade at full blur, the incoming one sharpens
    float r = 0.06 * clamp(u_strength, 0.0, 1.0);
    float ra = r * smoothstep(0.0, 0.5, p);
    float rb = r * (1.0 - smoothstep(0.5, 1.0, p));
    float k = smoothstep(0.25, 0.75, p);
    vec3 a = k < 0.999 ? gauss(true, d, ra) : vec3(0.0);
    vec3 b = k > 0.001 ? gauss(false, d, rb) : vec3(0.0);
    c = mix(a, b, k);
  } else {                      // zoom: outgoing punches in, incoming settles from zoomed
    vec3 a = A(0.5 + (d - 0.5) / (1.0 + 0.6 * e));
    vec3 b = B(0.5 + (d - 0.5) / (1.6 - 0.6 * e));
    c = mix(a, b, smoothstep(0.3, 0.7, p));
  }
  return c;
}

// Light over the blend, as shown: the light leak's glow and the engine's leak.
vec3 lightOver(vec3 c, vec2 d, float p) {
  if (u_type == 20) return eLeakOver(c, d, p);
  if (u_type == 2) return mix(c, vec3(u_light), pow(1.0 - abs(2.0 * p - 1.0), 2.0));   // flash
  if (u_type == 15) {           // light leak: a warm glow drifts across and burns over the cut
    float g = sin(PI * p);
    vec2 at = vec2(mix(-0.2, 1.2, p), 0.35 + 0.1 * sin(6.0 * p));
    float r = length((d - at) * vec2(0.6 * u_aspect, 1.0));
    float glow = exp(-3.0 * r * r) + 0.3 * (0.5 + 0.5 * d.x);
    return 1.0 - (1.0 - c) * (1.0 - vec3(1.0, 0.55, 0.2) * u_light * min(glow * g, 1.0));
  }
  return c;
}

void main() {
  vec2 d = vec2(v_uv.x, u_flipY == 1 ? v_uv.y : 1.0 - v_uv.y);
  float p = clamp(u_p, 0.0, 1.0);
  if (u_tlDI == 0) {
    o = vec4(lightOver(body(d, p), d, p), 1.0);
    return;
  }
  g_part = 0;
  vec3 bl = body(d, p);
  g_part = 1;
  vec3 rest = body(d, p);
  vec3 c = clamp(tlDiToDisp(bl) + rest, 0.0, 1.0);
  o = vec4(tlDispToDi(lightOver(c, d, p)), 1.0);
}`,c2=`#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 o;
uniform sampler2D u_layer;
uniform vec2 u_size;     // frame size, px
uniform vec2 u_offset;   // px, display coordinates (y down)
uniform float u_scale;
uniform float u_rot;     // radians, clockwise
uniform float u_opacity;
uniform int u_flipY;
void main() {
  vec2 d = vec2(v_uv.x, u_flipY == 1 ? v_uv.y : 1.0 - v_uv.y);
  vec2 p = d * u_size - 0.5 * u_size - u_offset;
  float c = cos(-u_rot), s = sin(-u_rot);
  p = vec2(c * p.x - s * p.y, s * p.x + c * p.y) / max(u_scale, 1e-4);
  vec2 q = p / u_size + 0.5;
  vec3 col = vec3(0.0);
  if (q.x >= 0.0 && q.y >= 0.0 && q.x <= 1.0 && q.y <= 1.0) col = texture(u_layer, vec2(q.x, 1.0 - q.y)).rgb * u_opacity;
  o = vec4(col, 1.0);
}`,x2=`#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 o;
uniform sampler2D u_base;
uniform sampler2D u_top;
uniform int u_hasBase;
uniform vec2 u_size;     // frame size, px
uniform vec2 u_offset;   // px, display coordinates (y down)
uniform float u_scale;
uniform float u_rot;     // radians, clockwise
uniform float u_opacity;
uniform int u_screen;
uniform vec4 u_crop;     // left, right, top, bottom edge of the window the layer shows through, 0..1 of the frame (y down)
uniform int u_black;     // the layer shows flat: 1 black (a cell gone dark), 2 white (a pop)
uniform sampler2D u_win; // the main clip's cut-out (premultiplied, unplaced), the window the layer shows through
uniform int u_winMode;   // 0: no window; 1: only inside the cut-out; 2: only outside it
uniform vec2 u_winOffset; // the main clip's placement, as u_offset / u_scale / u_rot
uniform float u_winScale;
uniform float u_winRot;
${Fi}
void main() {
  vec3 base = u_hasBase == 1 ? texture(u_base, v_uv).rgb : vec3(0.0);
  vec2 d = vec2(v_uv.x, 1.0 - v_uv.y);
  vec2 p = d * u_size - 0.5 * u_size - u_offset;
  float c = cos(-u_rot), s = sin(-u_rot);
  float k = max(u_scale, 1e-4);
  p = vec2(c * p.x - s * p.y, s * p.x + c * p.y) / k;
  vec2 q = p / u_size + 0.5;
  // Distance (output px) from this pixel's centre to the layer's edge, positive inside.
  vec2 e = min(q, 1.0 - q) * u_size * k;
  float cover = clamp(min(e.x, e.y) + 0.5, 0.0, 1.0);
  // Hard edge: a pixel is inside when its centre is (the window's edges are whole pixels).
  if (v_uv.x < u_crop.x || v_uv.x >= u_crop.y || d.y < u_crop.z || d.y >= u_crop.w) cover = 0.0;
  vec4 top = cover > 0.0 ? texture(u_top, vec2(q.x, 1.0 - q.y)) * (cover * u_opacity) : vec4(0.0);
  if (u_black == 1) top.rgb = vec3(0.0);
  if (u_winMode > 0) {
    vec2 wp = d * u_size - 0.5 * u_size - u_winOffset;
    float wc = cos(-u_winRot), ws = sin(-u_winRot);
    wp = vec2(wc * wp.x - ws * wp.y, ws * wp.x + wc * wp.y) / max(u_winScale, 1e-4);
    vec2 wq = wp / u_size + 0.5;
    float wa = wq.x >= 0.0 && wq.y >= 0.0 && wq.x <= 1.0 && wq.y <= 1.0 ? texture(u_win, vec2(wq.x, 1.0 - wq.y)).a : 0.0;
    top *= u_winMode == 1 ? wa : 1.0 - wa;
  }
  // Both blends work on the picture as shown, as in 0.2.47. On DI, a partly covered pixel would mix the
  // inverse's scene values, which run far out near SDR white (white is scene 28, warm whites go
  // negative in blue), so a 60% layer over black turned bright skies yellow.
  vec3 b = u_tlDI == 1 ? tlDiToDisp(base) : base;
  vec4 tp = tlToDisp(top);
  if (u_black == 2) tp.rgb = vec3(tp.a);
  vec3 bl;
  if (u_screen == 1) bl = b + tp.rgb - b * tp.rgb;
  else bl = b * (1.0 - tp.a) + tp.rgb;
  o = vec4(u_tlDI == 1 ? tlDispToDi(bl) : bl, 1.0);
}`,y2=`#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 o;
uniform sampler2D u_layer;
uniform sampler2D u_src;
uniform sampler2D u_srcMap;
uniform vec2 u_size;
uniform vec4 u_rect;   // px, GL orientation
void main() {
  vec2 r = (v_uv * u_size - u_rect.xy) / u_rect.zw;
  if (r.x < 0.0 || r.y < 0.0 || r.x > 1.0 || r.y > 1.0) { o = vec4(0.0); return; }
  vec2 q = texture(u_srcMap, r).xy;
  float a = q.x < 0.0 || q.y < 0.0 || q.x > 1.0 || q.y > 1.0 ? 0.0 : texture(u_src, q).a;
  vec4 c = texture(u_layer, v_uv);
  o = vec4(c.rgb * a, c.a * a);
}`,h2=`#version 300 es
precision highp float;
precision highp sampler2DArray;
in vec2 v_uv;
out vec4 o;
uniform sampler2D u_layer;
uniform sampler2D u_srcMap;
uniform sampler2DArray u_masks;
uniform float u_index;
uniform vec4 u_maskCrop;
uniform vec2 u_size;
uniform vec4 u_rect;   // px, GL orientation
uniform vec4 u_fill;   // rgb: the flat colour; a: how much of the cut-out turns into it
uniform float u_gain;  // exposure, linear
uniform float u_opacity;
uniform vec3 u_blocks; // cols, rows, threshold; cols 0 = the cut-out as it is
uniform vec4 u_line;   // rgb: the outline's colour; a: its width in output px (0 = none)
uniform float u_hollow; // 1: the outline alone, without the cut-out inside it
uniform vec4 u_glow;   // rgb: the halo's colour; a: its reach in output px (0 = none)
uniform float u_glowK; // the halo's strength
${Fi}
// How much the AI map covers the frame point uv (0..1 of the layer, GL orientation); 0 outside the picture.
float coverAt(vec2 uv) {
  vec2 r = (uv * u_size - u_rect.xy) / u_rect.zw;
  if (r.x < 0.0 || r.y < 0.0 || r.x > 1.0 || r.y > 1.0) return 0.0;
  vec2 q = texture(u_srcMap, r).xy;
  return q.x < 0.0 || q.y < 0.0 || q.x > 1.0 || q.y > 1.0 ? 0.0 : texture(u_masks, vec3(u_maskCrop.xy + q * u_maskCrop.zw, u_index)).r;
}
void main() {
  float a;
  if (u_blocks.x > 0.0) {
    // Blocks: the cell this pixel is in, all in or all out by how much of it (6 × 6 samples) the map covers.
    // Equal cells, so counting rows from the bottom gives the same lines as from the top.
    vec2 cell = floor(v_uv * u_blocks.xy);
    float cov = 0.0;
    for (int j = 0; j < 6; j++)
      for (int i = 0; i < 6; i++) cov += coverAt((cell + (vec2(float(i), float(j)) + 0.5) / 6.0) / u_blocks.xy);
    a = cov / 36.0 >= u_blocks.z ? 1.0 : 0.0;
  } else {
    a = coverAt(v_uv);
  }
  vec4 c = tlToDisp(texture(u_layer, v_uv));
  // Premultiplied: brightened, mixed towards the fill colour, kept within its alpha.
  vec3 rgb = min(mix(c.rgb * u_gain, u_fill.rgb * c.a, u_fill.a), vec3(c.a));
  float k = a * u_opacity * (u_hollow > 0.5 ? 0.0 : 1.0);
  o = vec4(rgb * k, c.a * k);
  if (u_line.a > 0.0 && u_blocks.x <= 0.0) {
    // Outline: the band where the map, looked at around this pixel (16 directions at half and full reach),
    // is both in and out, so it is centred on the edge and as wide as u_line.a.
    float lo = a, hi = a;
    for (int i = 0; i < 16; i++) {
      float ang = 6.2831853 * float(i) / 16.0;
      vec2 dir = vec2(cos(ang), sin(ang)) / u_size;
      for (int j = 1; j <= 2; j++) {
        float m = coverAt(v_uv + dir * (0.25 * u_line.a * float(j)));
        lo = min(lo, m);
        hi = max(hi, m);
      }
    }
    float l = smoothstep(0.2, 0.6, hi) * (1.0 - smoothstep(0.4, 0.8, lo)) * u_opacity;
    o = vec4(u_line.rgb * l + o.rgb * (1.0 - l), l + o.a * (1.0 - l));
  }
  if (u_glow.a > 0.0 && u_blocks.x <= 0.0) {
    // Glow: the map blurred over the glow's reach (3 rings of 12 samples, each ring turned half a step, weighted
    // down with distance), so it is brightest at the edge and falls off smoothly; drawn behind the cut-out.
    float acc = a * 1.5;
    float wsum = 1.5;
    for (int j = 1; j <= 3; j++) {
      float f = float(j) / 3.0;
      float w = exp(-2.2 * f * f);
      for (int i = 0; i < 12; i++) {
        float ang = 6.2831853 * (float(i) + 0.5 * float(j)) / 12.0;
        acc += w * coverAt(v_uv + vec2(cos(ang), sin(ang)) * f * u_glow.a / u_size);
        wsum += w;
      }
    }
    float g = clamp(acc / wsum * 2.0 * u_glowK, 0.0, 1.0) * u_opacity;
    g *= 1.0 - o.a;
    o = vec4(o.rgb + u_glow.rgb * g, o.a + g);
  }
  o = tlToDi(o);
}`,d2=`#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 o;
uniform sampler2D u_side;
void main() {
  o = vec4(texture(u_side, vec2(v_uv.x * 0.5, v_uv.y)).rgb, texture(u_side, vec2(0.5 + v_uv.x * 0.5, v_uv.y)).r);
}`,Ta=`#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 o;
uniform sampler2D u_frame;   // GL orientation
uniform sampler2D u_over;    // uploaded from a 2D canvas: row 0 = top
uniform int u_hasFrame;
uniform int u_hasOver;
uniform int u_flipY;
uniform int u_gainPlane; // HDR export's gain pass: titles cover the gain (no lift), so they sit at graphics white
uniform int u_present;   // DI frames: 1 presents (display, dithered once), 0 draws over and writes DI back
uniform int u_invert;    // a flash on the picture, under the titles (final present only): 1 colours flipped, 2 burnt hard, 3 burnt softer
uniform float u_ditherLsb;
uniform float u_seed;
${Fi}
float tlHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
void main() {
  vec2 d = vec2(v_uv.x, u_flipY == 1 ? v_uv.y : 1.0 - v_uv.y);
  vec3 base = u_hasFrame == 1 ? texture(u_frame, vec2(d.x, 1.0 - d.y)).rgb : vec3(0.0);
  if (u_tlDI == 1) {
    vec3 di = base;
    base = tlDiToDisp(base);
    // The frame's one dither (the layers have none): triangular, ±1 output step, on the picture only.
    // Titles over it and empty black (letterbox, pillarbox) stay clean, as when each clip dithered its
    // own layer; dithered black would lift PQ's near-black codes.
    vec2 so = fract(u_seed * vec2(0.6180339887, 0.7548776662)) * 512.0;
    if (u_present == 1 && max(di.r, max(di.g, di.b)) > 0.0) base += (tlHash(gl_FragCoord.xy + so + 0.31 * 512.0) + tlHash(gl_FragCoord.yx + 17.0 + so + 0.67 * 512.0) - 1.0) * u_ditherLsb;
  }
  // Flipped in display light, so DI and plain timelines show the same negative; the HDR gain pass has no lift left in it.
  if (u_invert == 1) base = u_gainPlane == 1 ? vec3(0.0) : vec3(1.0) - clamp(base, 0.0, 1.0);
  // A burn flash: the picture overexposed in display light (a strobe that keeps the shot and any transition under it).
  else if (u_invert >= 2 && u_gainPlane == 0) base = clamp(base, 0.0, 1.0) * (u_invert == 2 ? 3.5 : 2.25) + (u_invert == 2 ? 40.0 : 15.0) / 255.0;
  vec4 ov = u_hasOver == 1 ? texture(u_over, d) : vec4(0.0);
  vec3 c = base * (1.0 - ov.a) + (u_gainPlane == 1 ? vec3(0.0) : ov.rgb);
  if (u_tlDI == 1 && u_present == 0) c = tlDispToDi(c);
  o = vec4(c, 1.0);
}`,Ys=`
vec3 hdrCode(vec3 hdr) { return floor(pow(clamp(hdr / ${Su}.0, 0.0, 1.0), vec3(1.0 / 2.4)) * 65535.0 + 0.5); }
// band: 2 the SDR picture (top), 1 the code's high bytes, 0 its low bytes (bottom).
vec4 hdrBand(int band, vec3 sdr, vec3 code) {
  if (band == 2) return vec4(sdr, 1.0);
  return vec4(band == 1 ? floor(code / 256.0) / 255.0 : mod(code, 256.0) / 255.0, 1.0);
}`,m2=`#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D u_frame; // the w × h picture, GL orientation (the HDR light is made from this one)
uniform sampler2D u_frameSdr; // the SDR picture with its SDR trim, when u_hasSdr is 1 (the top band shows it instead)
uniform int u_hasSdr;
uniform int u_h;
uniform vec2 u_hdrMode;
uniform float u_hdrDecode24;
${po}
${Ys}
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  int band = p.y / u_h;
  ivec2 s = ivec2(p.x, p.y - band * u_h);
  vec3 c = texelFetch(u_frame, s, 0).rgb;
  vec3 shown = band == 2 && u_hasSdr == 1 ? texelFetch(u_frameSdr, s, 0).rgb : c;
  o = hdrBand(band, shown, band == 2 ? vec3(0.0) : hdrCode(hdrLight(c, u_hdrDecode24, u_hdrMode)));
}`,f2=`#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D u_sdr;
uniform sampler2D u_gain;
uniform int u_h;
${po}
${Ys}
float hdrHash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  int band = p.y / u_h;
  ivec2 s = ivec2(p.x, u_h - 1 - (p.y - band * u_h));
  vec3 c = texelFetch(u_sdr, s, 0).rgb;
  if (band == 2) {
    float n = hdrHash(vec2(p)) + hdrHash(vec2(p) + 17.0) - 1.0;
    o = vec4(clamp(c + n / 255.0, 0.0, 1.0), 1.0);
    return;
  }
  vec4 g = texelFetch(u_gain, s, 0);
  o = hdrBand(band, c, hdrCode(hdrLight(c, g.g, g.rb)));
}`,p2=`#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D u_sdr;
uniform sampler2D u_gain;
uniform int u_transfer; // 0 HLG, 1 PQ
uniform float u_top;    // the master's peak / reference white
${go}
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  vec4 g = texelFetch(u_gain, p, 0);
  o = vec4(hdrSignal(texelFetch(u_sdr, p, 0).rgb, g.rb, g.g, u_transfer, u_top), 1.0);
}`,g2=`#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D u_frame;
uniform vec2 u_hdrMode;
uniform float u_hdrDecode24;
uniform int u_out;   // 0 Rec.709, 1 HLG / PQ
uniform float u_top; // the master's peak / reference white
${go}
${Us}
void main() {
  vec3 c = texelFetch(u_frame, ivec2(gl_FragCoord.xy), 0).rgb;
  o = vec4(falseColour(c, hdrLight(c, u_hdrDecode24, u_hdrMode), u_out, u_top), 1.0);
}`,v2=`#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D u_sdr;
uniform sampler2D u_gain;
uniform int u_h;
uniform int u_out;
uniform float u_top;
${go}
${Us}
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  ivec2 s = ivec2(p.x, u_h - 1 - p.y);
  vec3 c = texelFetch(u_sdr, s, 0).rgb;
  vec4 g = texelFetch(u_gain, s, 0);
  o = vec4(falseColour(c, hdrLight(c, g.g, g.rb), u_out, u_top), 1.0);
}`;function b2(t,e,i,n){const o=Math.max(1,Math.round(t));return{cols:o,rows:e&&e>=1?Math.round(e):Math.max(1,Math.round(o*n/Math.max(1,i)))}}function _2(t,e,i,n=16){const o=[],r=new Float64Array(n*n);for(let l=0;l+n<=i;l+=n)for(let a=0;a+n<=e;a+=n){let s=0;for(let u=l;u<l+n;u++)for(let c=a;c<a+n;c++)r[s++]=Math.abs(t[u*e+c]);r.sort(),o.push(r[s>>1]/.6745)}return o.length?(o.sort((l,a)=>l-a),o[Math.floor(o.length*.25)]):0}const w2=t=>.85*Math.pow(Math.min(Math.max(t,0),100)/100,.4),k2=t=>1.5+3*Math.min(Math.max(t,0),100)/100,Aa=[8e-4,.04],Ks=[];function S2(t,e,i=Ks){return!t||e==="rec709"?null:i.find(n=>n.id===t&&n.input===e)??null}const sn=(t,e)=>t.map(i=>e[0].map((n,o)=>i.reduce((r,l,a)=>r+l*e[a][o],0))),M2=([[t,e,i],[n,o,r],[l,a,s]])=>t*(o*s-r*a)-e*(n*s-r*l)+i*(n*a-o*l);function T2(t,e,i=Ks){const n=oo(t),o=S2(e,t,i);return o?sn(ao(),sn(o.matrix,sn(Gi(),n))):n}const A2=[[.8951,.2664,-.1614],[-.7502,1.7135,.0367],[.0389,-.0685,1.0296]];function $2(t){const[[e,i,n],[o,r,l],[a,s,u]]=t,c=M2(t);return[[(r*u-l*s)/c,(n*s-i*u)/c,(i*l-n*r)/c],[(l*a-o*u)/c,(e*u-n*a)/c,(n*o-e*l)/c],[(o*s-r*a)/c,(i*a-e*s)/c,(e*r-i*o)/c]]}$2(A2);const R2=2e3,$a=5e4,Ra=150,E2=1.5,L2=1.5,qn=-3e3,D2=.25,ln=[.8951,.2664,-.1614,-.7502,1.7135,.0367,.0389,-.0685,1.0296],it=[[0,.18006,.26352,-.24341],[10,.18066,.26589,-.25479],[20,.18133,.26846,-.26876],[30,.18208,.27119,-.28539],[40,.18293,.27407,-.3047],[50,.18388,.27709,-.32675],[60,.18494,.28021,-.35156],[70,.18611,.28342,-.37915],[80,.1874,.28668,-.40955],[90,.1888,.28997,-.44278],[100,.19032,.29326,-.47888],[125,.19462,.30141,-.58204],[150,.19962,.30921,-.70471],[175,.20525,.31647,-.84901],[200,.21142,.32312,-1.0182],[225,.21807,.32909,-1.2168],[250,.22511,.33439,-1.4512],[275,.23247,.33904,-1.7298],[300,.2401,.34308,-2.0637],[325,.24792,.34655,-2.4681],[350,.25591,.34951,-2.9641],[375,.264,.352,-3.5814],[400,.27218,.35407,-4.3633],[425,.28039,.35577,-5.3762],[450,.28863,.35714,-6.7262],[475,.29685,.35823,-8.5955],[500,.30505,.35907,-11.324],[525,.3132,.35968,-15.628],[550,.32129,.36011,-23.325],[575,.32931,.36038,-40.77],[600,.33724,.36051,-116.45]],Wn=t=>{const e=Math.hypot(1,t);return[1/e,t/e]};function G2(t,e){const i=1.5-t+6*e,n=2*t/i,o=3*e/i;let r=0,l=[0,0];for(let a=1;a<it.length;a++){const[s,u,c,x]=it[a],y=Wn(x),h=(o-c)*y[0]-(n-u)*y[1];if(h<=0||a===it.length-1){const d=Math.max(-h,0),m=a===1?0:d/(r+d),[g,b,_]=it[a-1],w=b*m+u*(1-m),v=_*m+c*(1-m),k=y[0]*(1-m)+l[0]*m,A=y[1]*(1-m)+l[1]*m,S=((n-w)*k+(o-v)*A)/Math.hypot(k,A);return{temperature:1e6/(g*m+s*(1-m)),tint:S*qn}}r=h,l=y}throw new Error("unreachable")}function C2(t){const e=1e6/t.temperature;let i=it.findIndex((v,k)=>k>0&&e<v[0]);i<0&&(i=it.length-1);const[n,o,r,l]=it[i-1],[a,s,u,c]=it[i],x=(a-e)/(a-n),y=Wn(l),h=Wn(c),d=y[0]*x+h[0]*(1-x),m=y[1]*x+h[1]*(1-x),g=Math.hypot(d,m),b=o*x+s*(1-x)+d/g*t.tint/qn,_=r*x+u*(1-x)+m/g*t.tint/qn,w=b-4*_+2;return[1.5*b/w,_/w]}const Hn=G2(.3127,.329);function Un(t,e,i){if(e===0&&i===0)return t;const n=1e6/t.temperature-e*E2;return{temperature:Math.min($a,Math.max(R2,1e6/Math.max(n,1e6/$a))),tint:Math.min(Ra,Math.max(-Ra,t.tint+i*L2))}}function Ea(t){const e=o=>{const[r,l]=C2(o),a=[r/l,1,(1-r-l)/l];return[0,1,2].map(s=>ln[s*3]*a[0]+ln[s*3+1]*a[1]+ln[s*3+2]*a[2])},i=e(t),n=e({temperature:t.temperature,tint:0});return[0,1,2].map(o=>Math.max(i[o],n[o]*D2))}function Js(t,e){const i=Ea(t),n=Ea(e);return[Math.log(i[0]/n[0]),Math.log(i[1]/n[1]),Math.log(i[2]/n[2])]}function P2(t,e){return!t&&!e?[0,0,0]:Js(Hn,Un(Hn,t,e))}const Rt=(t,e)=>`${e}|${t.stock}|${t.print}|${t.exposureEv}|${t.filmGamma}|${t.printExposure}|${t.yFilterShift}|${t.mFilterShift}|${t.scanLevels?1:0}|${t.printGamma}|${t.preflash}|${t.couplers}|${t.colourRolloff}|${t.negativeScan?1:0}`,Wt=new Map,Zs=({grain:t,format:e,halation:i,colour:n,grainStock:o,grainSize:r,detail:l,halationSpread:a,anamorphic:s,grainShadows:u,colourGrain:c,halationTint:x,halationThreshold:y,...h})=>h,nt=new Map,Qs=new Set;function Ni(t){return t.toneMapper==="cst"&&t.cst?.tone==="film"?t.cst.film:null}function F2(t){const e=Ni(t);return e&&e.colour!=="keep"?e:null}const Ti=t=>Math.max(0,t??0)/50;function La(t){const e=Ni(t);return e&&Ti(t.halationAmount)>0?e:null}const un=t=>!!Ni(t)&&Ti(t.grainAmount)>0&&!t.filmGrainAfterPrint,zi=t=>`${t.stock}|${t.print}`,e1=new Map;function t1(t,e=33){const i=Rt(t,e);let n=Wt.get(i);if(!n){const o=performance.now();n=C("film_lut_data",{settings:Zs(t),size:e}).then(r=>{const l=new Float32Array(r);if(l.length!==e*e*e*3)throw new Error(`Film LUT is ${l.length} values, expected ${e**3*3}`);const a={size:e,data:l,title:`${t.stock} → ${t.print}`};if(nt.set(i,a),e===33&&e1.set(zi(t),a),Math.round(performance.now()-o),nt.size>24){const s=nt.keys().next().value;nt.delete(s),Wt.delete(s)}for(const s of Qs)s();return a}),n.catch(()=>Wt.delete(i)),Wt.set(i,n)}return n}let cn=!1,_t=null;function i1(t,e){const i=Rt(t,e);if(!(nt.has(i)||Wt.has(i))){if(cn){_t&&Rt(_t.film,_t.size),_t={film:t,size:e};return}cn=!0,t1(t,e).catch(()=>{}).finally(()=>{cn=!1;const n=_t;_t=null,n&&i1(n.film,n.size)})}}function N2(t,e=33){const i=Rt(t,e),n=nt.get(i);return n||(e===65?(t1(t,e).catch(()=>{}),nt.get(Rt(t,33))):(i1(t,e),e1.get(zi(t))))}const z2=(t,e,i)=>!!i&&nt.get(Rt(t,e))===i,Xn=t=>t.grainStock&&t.grainStock!==t.stock?{...t,stock:t.grainStock}:t,So=t=>`${t.grainStock||t.stock}|${t.print}|${t.exposureEv}|${t.filmGamma}`,Ht=new Map,Mt=new Map,n1=new Map;function O2(t){const e=So(t);let i=Ht.get(e);return i||(i=C("film_grain_info",{settings:Zs(Xn(t))}).then(n=>{if(Mt.set(e,n),n1.set(zi(Xn(t)),n),Mt.size>24){const o=Mt.keys().next().value;Mt.delete(o),Ht.delete(o)}for(const o of Qs)o();return n}),i.catch(()=>Ht.delete(e)),Ht.set(e,i)),i}let xn=!1,yn=null;function o1(t){const e=So(t);if(!(Mt.has(e)||Ht.has(e))){if(xn){yn=t;return}xn=!0,O2(t).catch(()=>{}).finally(()=>{xn=!1;const i=yn;yn=null,i&&o1(i)})}}function I2(t){const e=Mt.get(So(t));return e||(o1(t),n1.get(zi(Xn(t))))}const Da=32859,xi=540,j2=240,Ga=4e-5,B2=540,Ca={radius:8,eps:.25},Pa={radius:10,eps:.25},Pt={radius:40,eps:.5,div:4},Fa=20,q2=4,W2=10;function a1(t,e){const i=1080*Math.max(e.w,e.h)/Math.max(1,Math.min(e.w,e.h));return 65*1.254/(t.format*1e3/i)*(t.halationSpread??1)}function H2(t,e){const i=t.anamorphic??1;if(i<=1)return 0;const n=1080*e.w/Math.max(1,Math.min(e.w,e.h));return a1(t,e)*2*(i-1)/n}const U2={blue:[.12,.42,1],gold:[1,.55,.12]},X2={black:0,gold:1,white:2},V2=t=>{const e=Math.max(0,Math.min(100,t))/100;return e*1.6+e*e*1.2},Y2={blue:[.2,.45,1],red:[1,.25,.3],orange:[1,.5,.14]};function K2(t){const e=.97-.18*((t.starThreshold??50)/100),i=Math.min(e+.08,.995);return t.colorScience!==2?[e,Math.min(i,1)]:[sa([e,e,e])[0],sa([i,i,i])[0]]}function J2(t){const e=.015+.09*Math.pow((t.starLength??40)/100,1.2),i=(t.starSoftness??40)/100;return{len:e,falloff:1.9-.9*i,gain:.45*Math.pow((t.starAmount??0)/100,1.4),width:.6+1.4*((t.starThickness??30)/100),glow:.5*((t.starGlow??25)/100),chroma:.45*((t.starChroma??20)/100),colorize:(t.starColor??85)/100}}const Z2=3,Q2=t=>.02*Math.pow(50,Math.max(0,Math.min(100,t))/100),ex=t=>Math.max(0,Math.min(100,t))/100*.04,yt=t=>Math.pow(2,t/.8);function tx(t,e,i){const n=o=>{const r=(o+t*12)%12,l=e*Math.min(i,1-i);return i-l*Math.max(-1,Math.min(r-3,9-r,1))};return[n(0),n(8),n(4)]}function yi(t,e,i){if(!t)return[0,0,0];const n=t.saturation/500*e,o=t.luminance/500*i;if(t.saturation/500<=.001)return[o,o,o];const[r,l,a]=tx(t.hue%360/360,1,.5);return[(r-.5)*n+o,(l-.5)*n+o,(a-.5)*n+o]}const ix=(t,e)=>[0,1,2].flatMap(i=>[0,1,2].map(n=>t[i*3]*e[n]+t[i*3+1]*e[3+n]+t[i*3+2]*e[6+n]));function nx(t){const[e,i,n,o,r,l,a,s,u]=t,c=r*u-l*s,x=-(o*u-l*a),y=o*s-r*a,h=e*c+i*x+n*y;if(Math.abs(h)<1e-12)return null;const d=1/h;return[c,-(i*u-n*s),i*l-n*r,x,e*u-n*a,-(e*l-n*o),y,-(e*s-i*a),e*r-i*o].map(m=>m*d)}function Mo(t){return(t.transformDistortion??0)!==0||(t.transformVertical??0)!==0||(t.transformHorizontal??0)!==0||(t.transformRotate??0)!==0||(t.transformAspect??0)!==0||(t.transformScale??100)!==100||(t.transformXOffset??0)!==0||(t.transformYOffset??0)!==0||!!Oi(t,1,1)}function Oi(t,e,i){const n=t.lensProfile;if(!n||t.lensDistortionEnabled===!1||![n.k1,n.k2,n.k3].some(r=>Math.abs(r)>1e-6))return null;const o=(t.lensDistortionAmount??100)/100;return n.radius?{lp:n,amount:o,unit:n.radius*Math.max(e,i)}:{lp:n,amount:o*2.5,unit:Math.hypot(e/2,i/2)}}function r1(t,e){const i=e*e;return t.ptLens?e*(t.k1*i*e+t.k2*i+t.k3*e+(1-t.k1-t.k2-t.k3)):e*(1+t.k1*i+t.k2*i*i+t.k3*i*i*i)}function s1(t,e,i){const n=e/2,o=i/2,r=(t.transformVertical??0)/1e5*(2e3/i),l=-(t.transformHorizontal??0)/1e5*(2e3/e),a=(t.transformRotate??0)*Math.PI/180,s=t.transformAspect??0,u=s>=0?1+s/100:1/(1+Math.abs(s)/100),c=(t.transformScale??100)/100,x=(t.transformXOffset??0)/100*e,y=(t.transformYOffset??0)/100*i,h=Math.sin(a),d=Math.cos(a);return[[1,0,n,0,1,o,0,0,1],[1,0,x,0,1,y,0,0,1],[1,0,0,0,1,0,l,r,1],[d,-h,0,h,d,0,0,0,1],[c*u,0,0,0,c,0,0,0,1],[1,0,-n,0,1,-o,0,0,1]].reduce(ix)}function l1(t,e,i){const n=e/2,o=i/2,r=Math.hypot(n,o),l=Oi(t,e,i),a=(t.transformDistortion??0)/100*2.5;if(!l&&Math.abs(a)<=1e-5)return 1;let s=1;for(const[u,c]of[[n,0],[n,i],[0,o],[e,o],[0,0],[e,0],[0,i],[e,i]]){let x=u-n,y=c-o;const h=Math.hypot(x,y);if(!(h<1e-6)){if(l){const d=h/l.unit,m=(d+(r1(l.lp,d)-d)*l.amount)/d;x*=m,y*=m}if(Math.abs(a)>1e-5){const d=1+a*(x*x+y*y)/(r*r);x*=d,y*=d}s=Math.max(s,Math.hypot(x,y)/h)}}return s>1?s*1.002:s}const Na=t=>Math.max(2,Math.round(t/2)*2),wt=t=>({x:Math.round(t.x),y:Math.round(t.y),w:Math.max(2,Math.round(t.w)),h:Math.max(2,Math.round(t.h))});function To(t){return t.crop??{x:0,y:0,width:1,height:1}}function F5(t,e,i){const n=To(t),o=ko(e,i,t.rotation);return{width:Na(n.width*o.w),height:Na(n.height*o.h)}}const hn=t=>(t.skinProtect??0)>0||!!t.skinHue||!!t.skinSaturation||!!t.skinLuminance||(t.skinSmooth??0)>0,za=(t,e)=>Nc((t.skinProtect??0)/100,Pc(t.saturation,e.filter(i=>!i.mask&&!i.branches).map(i=>({saturation:gt(i.adjustments).saturation,mix:i.mix}))));class N5{constructor(e){this.layerClip=null,this.srcW=0,this.srcH=0,this.lutSize=2,this.hasLut=!1,this.lutObj=void 0,this.userLut=null,this.filmQuality=33,this.filmGrainObj=null,this.filmGrainD=null,this.transition=null,this.placeProg=null,this.stackProg=null,this.overlayProg=null,this.hdrPackProg=null,this.hdrPeak=null,this.hdrTone=null,this.hdrMode=[0,0],this.hdrStage=null,this.sdrTrimOff=!1,this.hdrOut=null,this.hdrEncodeProg=null,this.hdrView=!1,this.hdrViewPacked=!1,this.hdrViewFc=!1,this.hdrViewProg=null,this.falseColour=null,this.falseColourProg=null,this.falseColourGainProg=null,this.hdrDecode24=0,this.pixelsProcessed=null,this.cs2Conv={cs2:0,toneMapper:0,cst:[0,0,0,1]},this.overlayTex=null,this.curvesKey="",this.adj=null,this.stab=null,this.targets=new Map,this.readbackBuf=null,this.deepOut=!1,this.timelineDI=!1,this.invertFrame=!1,this.layerOut=!1,this.layerSeed=0,this.srcRaw=!1,this.srcRawDeep=!1,this.srcImage=null,this.srcVersion=0,this.sharpTex=null,this.sharpFor=-1,this.sharpImage=null,this.sharpW=0,this.sharpH=0,this.flareProgs=null,this.streakProgs=null,this.starProgs=null,this.motionBright=null,this.ndProg=null,this.clock=null,this.nd=null,this.mbProgs=null,this.flowSlots=[],this.flowTick=0,this.frameSerial=0,this.mbOut="",this.nrProgs=null,this.nrSigmas=new Map,this.gfProgs=null,this.flareKey="",this.maskTex=null,this.maskLayers=null,this.maskKey="",this.masks=null,this.maskOverlay=null,this.skinPeopleLayer=-1,this.fogDepthLayer=-1,this.matteMask=null,this.matteLayer=-1,this.matteCutProg=null,this.nodeMaskLayer=new Map,this.nodeProg=null,this.mixProg=null,this.nodeCurves=new Map,this.nodeLooks=new WeakMap,this.skinOverlay=!1,this.spreadShow=null,this.spreadProbe=!1,this.skinRefGain=1,this.srcMap=null,this.wantSrcMap=!1,this.matteTex=null,this.matteFb=null,this.matteProg=null,this.alphaProg=null;const i=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!i)throw new Error("WebGL2 is not available on this system.");this.gl=i,this.floatTargets=!!i.getExtension("EXT_color_buffer_float"),this.norm16=!!i.getExtension("EXT_texture_norm16"),this.floatLinear=!!i.getExtension("OES_texture_float_linear"),this.vao=i.createVertexArray(),this.base=this.program(jc),this.down=this.program(Bc),this.up=this.program(qc),this.final=this.program(Bn),this.srcTex=this.texture2d(),this.blackTex=this.texture2d(),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),this.curvesTex=i.createTexture(),i.bindTexture(i.TEXTURE_2D,this.curvesTex),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.NEAREST),this.lutTex=i.createTexture(),i.bindTexture(i.TEXTURE_3D,this.lutTex);for(const n of[i.TEXTURE_WRAP_S,i.TEXTURE_WRAP_T,i.TEXTURE_WRAP_R])i.texParameteri(i.TEXTURE_3D,n,i.CLAMP_TO_EDGE);i.texParameteri(i.TEXTURE_3D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_3D,i.TEXTURE_MAG_FILTER,i.LINEAR),this.setLut(null)}async withoutSdrTrim(e){const i=this.sdrTrimOff;this.sdrTrimOff=!0;try{return await e()}finally{this.sdrTrimOff=i}}program(e,i=Ic){const n=this.gl,o=(l,a)=>{const s=n.createShader(l);if(n.shaderSource(s,a),n.compileShader(s),!n.getShaderParameter(s,n.COMPILE_STATUS))throw new Error(n.getShaderInfoLog(s)??"shader error");return s},r=n.createProgram();if(n.attachShader(r,o(n.VERTEX_SHADER,i)),n.attachShader(r,o(n.FRAGMENT_SHADER,e)),n.linkProgram(r),!n.getProgramParameter(r,n.LINK_STATUS))throw new Error(n.getProgramInfoLog(r)??"link error");return{prog:r,loc:new Map}}u(e,i){return e.loc.has(i)||e.loc.set(i,this.gl.getUniformLocation(e.prog,i)),e.loc.get(i)}texture2d(){const e=this.gl,i=e.createTexture();return e.bindTexture(e.TEXTURE_2D,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),i}target(e,i,n,o=!0){const r=this.targets.get(e),l=o===!1&&this.deepOut&&e!=="scope";if(r&&r.w===i&&r.h===n&&!!r.deep===l)return r;const a=this.gl;r&&(a.deleteTexture(r.tex),a.deleteFramebuffer(r.fb));const s=this.texture2d(),u=!!o&&this.floatTargets,c=u&&(o==="f32"||o==="f32l");c&&o==="f32"&&(a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST)),a.texImage2D(a.TEXTURE_2D,0,c?a.RGBA32F:u?a.RGBA16F:l?Da:a.RGBA8,i,n,0,a.RGBA,c?a.FLOAT:u?a.HALF_FLOAT:l?a.UNSIGNED_SHORT:a.UNSIGNED_BYTE,null);const x=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,x),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,s,0);const y={fb:x,tex:s,w:i,h:n,deep:l};return this.targets.set(e,y),y}get layerDI(){return this.timelineDI&&this.floatTargets&&this.hdrStage!=="gain"}layerTarget(e,i,n){return this.layerDI?this.target(`di:${e}`,i,n,this.floatLinear?"f32l":!0):this.target(e,i,n,!1)}tlUniforms(e,i){const n=this.gl;n.uniform1i(this.u(e,"u_tlDI"),i?1:0),n.uniform4f(this.u(e,"u_odt"),Se.m,Se.s,Se.g,Se.top)}bindTex(e,i,n=this.gl.TEXTURE_2D){const o=this.gl;o.activeTexture(o.TEXTURE0+e),o.bindTexture(n,i)}drawTo(e,i,n,o=0,r=0){const l=this.gl;l.bindFramebuffer(l.FRAMEBUFFER,e?e.fb:null),l.viewport(o,r,i,n),l.bindVertexArray(this.vao);const a=this.layerClip&&e===this.layerClip.t?this.layerClip:null;a&&(l.enable(l.SCISSOR_TEST),l.scissor(a.x,a.y,a.w,a.h)),l.drawArrays(l.TRIANGLES,0,3),a&&l.disable(l.SCISSOR_TEST)}get deepSources(){return this.norm16&&this.floatTargets}get deepOutput(){return this.norm16}get sourceSize(){return{width:this.srcW,height:this.srcH}}uploadSource(e,i,n){if(e instanceof HTMLImageElement&&e===this.srcImage)return;this.srcImage=e instanceof HTMLImageElement?e:null;const o=this.gl;o.bindTexture(o.TEXTURE_2D,this.srcTex),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,e),this.srcVersion++,this.clock=null,this.srcRaw=!1,this.srcW=i,this.srcH=n}uploadMatted(e,i,n){const o=this.gl,r=Math.round(i/2);this.matteTex??=this.texture2d(),o.bindTexture(o.TEXTURE_2D,this.matteTex),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,e),o.bindTexture(o.TEXTURE_2D,this.srcTex),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,r,n,0,o.RGBA,o.UNSIGNED_BYTE,null),this.matteFb??=o.createFramebuffer(),o.bindFramebuffer(o.FRAMEBUFFER,this.matteFb),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,this.srcTex,0);const l=this.matteProg??=this.program(d2);o.useProgram(l.prog),this.bindTex(0,this.matteTex),o.uniform1i(this.u(l,"u_side"),0),this.drawTo({fb:this.matteFb},r,n),o.bindFramebuffer(o.FRAMEBUFFER,null),this.srcImage=null,this.srcVersion++,this.clock=null,this.srcRaw=!1,this.srcW=r,this.srcH=n}setSharp(e){const i=this.gl,n=e instanceof HTMLImageElement?e.naturalWidth:e.width,o=e instanceof HTMLImageElement?e.naturalHeight:e.height;n!==this.srcW||o!==this.srcH||(this.sharpTex||(this.sharpTex=this.texture2d()),e instanceof HTMLImageElement&&e===this.sharpImage||(i.bindTexture(i.TEXTURE_2D,this.sharpTex),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_ALIGNMENT,1),e instanceof HTMLImageElement?i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,e):!this.sharpImage&&n===this.sharpW&&o===this.sharpH?i.texSubImage2D(i.TEXTURE_2D,0,0,0,n,o,i.RGBA,i.UNSIGNED_BYTE,e.data):i.texImage2D(i.TEXTURE_2D,0,i.RGBA,n,o,0,i.RGBA,i.UNSIGNED_BYTE,e.data),this.sharpImage=e instanceof HTMLImageElement?e:null,this.sharpW=n,this.sharpH=o),this.sharpFor=this.srcVersion)}readSource(){if(!this.srcW)return null;const e=this.gl,i=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,i),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.srcTex,0);const n=new Uint8Array(this.srcW*this.srcH*4);return e.readPixels(0,0,this.srcW,this.srcH,e.RGBA,e.UNSIGNED_BYTE,n),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(i),{data:n,width:this.srcW,height:this.srcH}}uploadRaw(e,i,n){const o=this.gl;let r=e instanceof Uint16Array;r&&!this.deepSources&&(e=Uint8Array.from(e,a=>a>>8),r=!1),o.bindTexture(o.TEXTURE_2D,this.srcTex),o.pixelStorei(o.UNPACK_ALIGNMENT,r?8:1);const l=r?o.UNSIGNED_SHORT:o.UNSIGNED_BYTE;this.srcRaw&&this.srcRawDeep===r&&i===this.srcW&&n===this.srcH?o.texSubImage2D(o.TEXTURE_2D,0,0,0,i,n,o.RGBA,l,e):o.texImage2D(o.TEXTURE_2D,0,r?Da:o.RGBA,i,n,0,o.RGBA,l,e),o.pixelStorei(o.UNPACK_ALIGNMENT,1),this.srcVersion++,this.clock=null,this.srcRaw=!0,this.srcRawDeep=r,this.srcImage=null,this.srcW=i,this.srcH=n}setFrameClock(e,i=0){this.clock=e?{stream:e,t:i}:null}ndSource(e,i,n=""){const o=e.ndAmount??0,r=this.clock;if(o<=0||!r||!this.srcW)return this.nd=null,i;const l=this.gl,a=this.srcW,s=this.srcH,u=this.ndProg??=this.program(o2),c=this.target("nd:a",a,s),x=this.target("nd:b",a,s),y=this.target("nd:enc",a,s),h=!!e.ndTrails,d=this.nd,m=!d||d.trails!==h||d.input!==n||d.stream!==r.stream||d.w!==a||d.h!==s||r.t<d.t-.001||r.t-d.t>.5;if(d&&!m&&d.version===this.srcVersion)return y.tex;const g=m?1:1-Math.exp(-(r.t-d.t)/Q2(o)),b=d&&!m?d.flip:!1;if(!m&&g<=0)return this.nd={...d,version:this.srcVersion},y.tex;const[_,w]=b?[x,c]:[c,x];return l.useProgram(u.prog),this.bindTex(0,i),this.bindTex(1,_.tex),l.uniform1i(this.u(u,"u_src"),0),l.uniform1i(this.u(u,"u_hist"),1),l.uniform1f(this.u(u,"u_alpha"),g),l.uniform1i(this.u(u,"u_mode"),h?2:0),this.drawTo(w,a,s),this.bindTex(1,w.tex),l.uniform1i(this.u(u,"u_mode"),1),this.drawTo(y,a,s),this.nd={stream:r.stream,t:r.t,version:this.srcVersion,w:a,h:s,flip:!b,trails:h,input:n},y.tex}shutterSource(e){const i=this.clock;if(!i||!this.srcW||(e.videoNoiseTemporal??0)<=0&&(e.motionBlurAmount??0)<=0)return this.ndSource(e,this.srcTex);const n=this.flowSlot(i),o=this.nrSource(e,n,i.stream),r=o===this.srcTex?"":`nr ${n.s.nr.key}`,l=this.motionBlurSource(e,n,o,r);return this.ndSource(e,l,l===o?r:`${r} mb ${e.motionBlurAmount}`)}flowSlot(e){const i=this.srcW,n=this.srcH,o=Math.min(1,640/Math.max(i,n)),r=Math.max(16,Math.round(i*o)),l=Math.max(16,Math.round(n*o)),a=++this.flowTick,s=S=>S.stream===e.stream&&S.w===i&&S.h===n,u=this.flowSlots.findIndex(S=>s(S)&&(S.version===this.srcVersion||Math.abs(S.t-e.t)<1e-6));if(u>=0){const S=this.flowSlots[u];return S.version=this.srcVersion,S.used=a,{s:S,i:u,isNew:!1}}let c=-1;this.flowSlots.forEach((S,R)=>{s(S)&&e.t-S.t>1e-4&&e.t-S.t<=.5&&(c<0||S.t>this.flowSlots[c].t)&&(c=R)});const x=c>=0;x||(this.flowSlots.length<Z2?c=this.flowSlots.length:c=this.flowSlots.reduce((S,R,E)=>R.used<this.flowSlots[S].used?E:S,0),this.flowSlots[c]={stream:e.stream,t:e.t,version:0,w:i,h:n,set:1,lw:r,lh:l,dt:null,used:a,frame:0,prevFrame:-1,nr:null});const y=this.flowSlots[c],h=4,d=y.set===0?1:0,m=Array.from({length:h},(S,R)=>[Math.max(1,r>>R),Math.max(1,l>>R)]),g=m.map(([S,R],E)=>this.target(`mb:p${c}:${d}:${E}`,S,R)),b=m.map(([S,R],E)=>this.target(`mb:p${c}:${1-d}:${E}`,S,R)),_=m.map(([S,R],E)=>this.target(`mb:f:${E}`,S,R)),w=this.target(`mb:fs:${c}`,r,l),v=this.gl,k=this.mbProgs??={down:this.program(e2),flow:this.program(t2),smooth:this.program(i2),blur:this.program(n2)};v.useProgram(k.down.prog),v.uniform1i(this.u(k.down,"u_src"),0);for(let S=0;S<h;S++)this.bindTex(0,S===0?this.srcTex:g[S-1].tex),v.uniform2f(this.u(k.down,"u_px"),1/m[S][0],1/m[S][1]),v.uniform1i(this.u(k.down,"u_luma"),S===0?1:0),this.drawTo(g[S],m[S][0],m[S][1]);const A=x?e.t-y.t:null;if(Object.assign(y,{t:e.t,version:this.srcVersion,set:d,dt:A,used:a,prevFrame:x?y.frame:-1,frame:++this.frameSerial}),!x)return{s:y,i:c,isNew:!0};v.useProgram(k.flow.prog),v.uniform1i(this.u(k.flow,"u_cur"),0),v.uniform1i(this.u(k.flow,"u_prev"),1),v.uniform1i(this.u(k.flow,"u_init"),2);for(let S=h-1;S>=0;S--)this.bindTex(0,g[S].tex),this.bindTex(1,b[S].tex),this.bindTex(2,S<h-1?_[S+1].tex:this.blackTex),v.uniform1i(this.u(k.flow,"u_hasInit"),S<h-1?1:0),v.uniform2f(this.u(k.flow,"u_up"),S<h-1?m[S][0]/m[S+1][0]:1,S<h-1?m[S][1]/m[S+1][1]:1),v.uniform1i(this.u(k.flow,"u_radius"),S===h-1?4:1),v.uniform1i(this.u(k.flow,"u_subpx"),S===0?1:0),this.drawTo(_[S],m[S][0],m[S][1]);return v.useProgram(k.smooth.prog),this.bindTex(0,_[0].tex),this.bindTex(1,g[0].tex),v.uniform1i(this.u(k.smooth,"u_flow"),0),v.uniform1i(this.u(k.smooth,"u_lum"),1),this.drawTo(w,r,l),{s:y,i:c,isNew:!0}}nrSource(e,i,n){const o=e.videoNoiseTemporal??0,{s:r,i:l,isNew:a}=i;if(o<=0)return r.nr=null,this.srcTex;const s=this.srcW,u=this.srcH,c=`${o}|${e.videoNoiseMotion??50}`,x=r.nr,y=this.target(`nr:${l}:a`,s,u),h=this.target(`nr:${l}:b`,s,u);if(!a&&x&&x.key===c&&x.frame===r.frame)return(x.flip?h:y).tex;const d=!a&&!!x&&x.frame===r.frame,m=d?x.ready:!!x&&x.frame===r.prevFrame&&r.dt!==null&&r.dt<=.1,g=x?d?x.flip:!x.flip:!1,[b,_]=g?[y,h]:[h,y],w=m?this.target(`mb:fs:${l}`,r.lw,r.lh):null,v=w?this.noiseSigma(n,s,u,b.tex,w.tex):0,k=this.gl,A=this.nrPrograms();return k.useProgram(A.blend.prog),this.bindTex(0,this.srcTex),this.bindTex(1,b.tex),this.bindTex(2,w?w.tex:this.blackTex),k.uniform1i(this.u(A.blend,"u_src"),0),k.uniform1i(this.u(A.blend,"u_hist"),1),k.uniform1i(this.u(A.blend,"u_flow"),2),k.uniform2f(this.u(A.blend,"u_nr"),m?w2(o):0,k2(e.videoNoiseMotion??50)*v*.85),this.drawTo(_,s,u),r.nr={key:c,flip:g,ready:m,frame:r.frame},_.tex}nrPrograms(){return this.nrProgs??={blend:this.program(a2),probe:this.program(r2)}}noiseSigma(e,i,n,o,r){const l=`${e}|${i}x${n}`,a=this.nrSigmas.get(l);if(a!==void 0)return a;let s=.005;const u=Math.floor(Math.min(512,i,n)/16)*16;if(this.floatTargets&&u>=32)try{const c=this.gl,x=this.target("nr:probe",u,u,"f32"),y=this.nrPrograms();c.useProgram(y.probe.prog),this.bindTex(0,this.srcTex),this.bindTex(1,o),this.bindTex(2,r),c.uniform1i(this.u(y.probe,"u_src"),0),c.uniform1i(this.u(y.probe,"u_hist"),1),c.uniform1i(this.u(y.probe,"u_flow"),2),c.uniform2i(this.u(y.probe,"u_origin"),i-u>>1,n-u>>1),this.drawTo(x,u,u);const h=new Float32Array(u*u*4);c.readPixels(0,0,u,u,c.RGBA,c.FLOAT,h);const d=new Float32Array(u*u);for(let m=0;m<d.length;m++)d[m]=h[m*4];s=_2(d,u,u)}catch{s=.005}return s=Math.min(Aa[1],Math.max(Aa[0],s||.005)),this.nrSigmas.size>64&&this.nrSigmas.clear(),this.nrSigmas.set(l,s),s}motionBlurSource(e,i,n,o){const r=e.motionBlurAmount??0,{s:l,i:a}=i;if(r<=0||l.dt===null||l.dt<=1e-4||l.dt>.5)return n;const s=this.target("mb:out",this.srcW,this.srcH),u=`${a}|${l.frame}|${r}|${o}`;if(u===this.mbOut)return s.tex;const c=this.target(`mb:fs:${a}`,l.lw,l.lh),x=this.gl,y=this.mbProgs;return x.useProgram(y.blur.prog),this.bindTex(0,n),this.bindTex(1,c.tex),x.uniform1i(this.u(y.blur,"u_src"),0),x.uniform1i(this.u(y.blur,"u_flow"),1),x.uniform1f(this.u(y.blur,"u_scale"),ex(r)/l.dt),this.drawTo(s,this.srcW,this.srcH),this.mbOut=u,s.tex}setLut(e){this.userLut=e,this.uploadLut(e)}uploadLut(e){if(e===this.lutObj)return;this.lutObj=e;const i=this.gl;if(i.bindTexture(i.TEXTURE_3D,this.lutTex),e)i.pixelStorei(i.UNPACK_ALIGNMENT,1),i.texImage3D(i.TEXTURE_3D,0,i.RGB16F,e.size,e.size,e.size,0,i.RGB,i.FLOAT,e.data),this.lutSize=e.size,this.hasLut=!0;else{const n=new Float32Array([0,0,0,1,0,0,0,1,0,1,1,0,0,0,1,1,0,1,0,1,1,1,1,1]);i.texImage3D(i.TEXTURE_3D,0,i.RGB16F,2,2,2,0,i.RGB,i.FLOAT,n),this.lutSize=2,this.hasLut=!1}}setStabilization(e){this.stab=e}setMatte(e){this.matteMask=e}setAdjustments(e){const i=Cu(e);this.adj=i,this.skinRefGain=yt(i.unfoldedExposure??e.exposure??0)/yt(i.exposure??0);const n=i.skinPeople&&(hn(i)||this.skinOverlay)?Oc(i.skinPeople,i.skinPeopleAt):null,o=n&&ms(n.subMasks[0])?[n]:[],r=Ls(i).slice(1).filter(d=>!!d.mask&&d.enabled),l=r.map(d=>({...d.mask,adjustments:ii()})),a=A0(i)?T0(i.fogDepth,i.fogDepthAt):null,s=a&&$0(a.subMasks[0])?[a]:[],u=[...o,...l,...this.matteMask?[this.matteMask]:[],...s];this.masks=(i.masks?.length||u.length)&&this.srcW?P0(i.masks,{width:this.srcW/(i.maskWindow?.width??1),height:this.srcH/(i.maskWindow?.height??1)},this.maskOverlay,u):null;const c=this.masks?.extra??-1;this.skinPeopleLayer=c>=0&&o.length?c:-1,this.matteLayer=c>=0&&this.matteMask?c+o.length+r.length:-1,this.fogDepthLayer=c>=0&&s.length?c+u.length-1:-1,this.nodeMaskLayer=new Map(c>=0?r.map((d,m)=>[d.id,c+o.length+m]):[]);const x=r.find(d=>d.mask.id===this.maskOverlay);this.masks&&x&&(this.masks.overlay=this.nodeMaskLayer.get(x.id)??-1);const y=Ut(i),h=JSON.stringify(y);h!==this.curvesKey&&(this.curvesKey=h,this.gl.bindTexture(this.gl.TEXTURE_2D,this.curvesTex),this.uploadCurves(y))}pyramid(e,i,n,o,r,l=0){const a=this.gl,s=Math.min(xi,i.h),u=Math.max(1,Math.round(s*i.w/i.h)),c=[];let x=u,y=s;for(let m=0;m<=n;m++){if(m>0){if(x<4||y<4)break;x=Math.ceil(x/2),y=Math.ceil(y/2)}c.push(this.target(`${e}:d${m}`,x,y))}a.useProgram(this.down.prog),a.uniform1i(this.u(this.down,"u_tex"),0);let h=i;c.forEach((m,g)=>{this.bindTex(0,h.tex),a.uniform2f(this.u(this.down,"u_step"),.5/m.w,.5/m.h),a.uniform1i(this.u(this.down,"u_brightPass"),g===0&&r?1:0),a.uniform1f(this.u(this.down,"u_encode"),g===0?l:0),r&&(a.uniform1f(this.u(this.down,"u_threshold"),r.threshold),a.uniform1f(this.u(this.down,"u_knee"),r.knee)),this.drawTo(m,m.w,m.h),h=m}),a.useProgram(this.up.prog),a.uniform1i(this.u(this.up,"u_low"),0),a.uniform1i(this.u(this.up,"u_cur"),1),a.uniform1f(this.u(this.up,"u_curWeight"),o?1:0);let d=c[c.length-1];for(let m=c.length-2;m>=0;m--){const g=c[m],b=this.target(`${e}:u${m}`,g.w,g.h);this.bindTex(0,d.tex),this.bindTex(1,g.tex),a.uniform2f(this.u(this.up,"u_texel"),1/d.w,1/d.h),this.drawTo(b,b.w,b.h),d=b}return{tex:d.tex,terms:o?c.length:1}}process(e,i,n=!1){const o=this.gl,r=this.adj,l=n?this.srcTex:this.shutterSource(r),a=this.target("base",e,i);this.srcMap=this.masks||this.wantSrcMap?this.target("baseSrc",e,i):null;const s=To(r);o.useProgram(this.base.prog),this.bindTex(0,l),o.uniform1i(this.u(this.base,"u_src"),0);const u=!n&&l===this.srcTex&&(r.smartSharpen??0)>0&&this.sharpTex&&this.sharpFor===this.srcVersion;this.bindTex(1,u?this.sharpTex:this.blackTex),o.uniform1i(this.u(this.base,"u_sharp"),1),o.uniform1f(this.u(this.base,"u_sharpAmount"),u?r.smartSharpen/100:0),o.uniform2f(this.u(this.base,"u_srcSize"),this.srcW||1,this.srcH||1),o.uniform4f(this.u(this.base,"u_crop"),s.x,s.y,s.width,s.height);const c=ko(this.srcW||1,this.srcH||1,r.rotation);o.uniform2f(this.u(this.base,"u_frame"),c.w,c.h),o.uniform1f(this.u(this.base,"u_rotation"),r.rotation*Math.PI/180),o.uniform2f(this.u(this.base,"u_flip"),r.flipHorizontal?-1:1,r.flipVertical?-1:1);const x=yt(r.exposure),y=n?null:this.stab,h=this.srcW||1,d=this.srcH||1;o.uniform2f(this.u(this.base,"u_stabT"),(y?.x??0)*h,(y?.y??0)*d),o.uniform2f(this.u(this.base,"u_stabAZ"),y?.angle??0,1-(y?.zoom??0)/100),o.uniform1i(this.u(this.base,"u_stabMode"),y?.mesh?2:y?.h?1:0),y?.h&&o.uniformMatrix3fv(this.u(this.base,"u_stabH"),!0,y.h.flat()),y?.mesh&&o.uniform2fv(this.u(this.base,"u_stabMesh"),y.mesh);const m=n?"rec709":r.input;if(o.uniform1i(this.u(this.base,"u_input"),Ln(m).index),o.uniform1i(this.u(this.base,"u_cs2"),!n&&r.colorScience===2?1:0),o.uniformMatrix3fv(this.u(this.base,"u_inputGamut"),!0,(n?oo(m):T2(m,r.inputCalibration)).flat()),o.uniform1i(this.u(this.base,"u_keepGamut"),!n&&(r.toneMapper==="cst"||r.toneMapper==="agx")?1:0),this.geometryUniforms(r,h,d,n),n?o.uniform3f(this.u(this.base,"u_gain"),1,1,1):o.uniform3f(this.u(this.base,"u_gain"),x,x,x),o.bindFramebuffer(o.FRAMEBUFFER,a.fb),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT1,o.TEXTURE_2D,this.srcMap?.tex??null,0),o.drawBuffers(this.srcMap?[o.COLOR_ATTACHMENT0,o.COLOR_ATTACHMENT1]:[o.COLOR_ATTACHMENT0]),this.drawTo(a,e,i),n)return{base:a,fx:{clarity:null,haze:null,wide:null,soft:null,flare:null,mist:null,streak:null,motion:null,gf:null}};(r.starAmount??0)>0&&this.star(r,a);const g=!!r.fogEnabled&&(r.fogAmount??0)>0,b=(...I)=>!!this.masks?.layers.some(V=>I.some($=>V.adjustments[$]!==0)),_=(r.smartContrast??0)!==0,w=Gt(r).flatMap(I=>I.branches??[I]).some(I=>["shadows","highlights","whites","blacks"].some(V=>this.nodeLook(I).adj[V]!==0)),v=_||w||[r.shadows,r.highlights,r.whites,r.blacks].some(I=>I!==0)||b("shadows","highlights","whites","blacks"),k=r.clarity!==0||r.centre!==0||b("clarity")||(r.skinSmooth??0)>0,A=v||(r.structure??0)!==0||r.dehaze>0||b("dehaze"),S=Fa*Math.pow(2,((r.glowRadius??50)-50)/25),R=q2*Math.pow(2,((r.halationRadius??40)-40)/25),E=La(r),z=E?a1(E,a):0,N={clarity:g?this.pyramid("clarity",a,4,!1,null):null,haze:g?this.pyramid("haze",a,6,!1,null):null,flare:(r.flareAmount??0)>0?this.flare(r,a):null,wide:r.glowAmount>0||r.dehaze<0||b("dehaze")?this.pyramid("wide",a,this.blurLevels(a,r.glowAmount>0?S:Fa),!1,null,x):null,soft:E?this.pyramid("soft",a,this.blurLevels(a,z),!1,null,x):r.halationAmount>0?this.pyramid("soft",a,this.blurLevels(a,R),!1,null,x):null,mist:(r.mistAmount??0)>0?this.pyramid("mist",a,this.blurLevels(a,W2),!1,null,x):null,streak:(r.streakAmount??0)>0?this.streak(r,a):null,motion:(r.motionGlowAmount??0)>0?this.motionGlow(r,a,x):null,gf:k||v||A?this.guidedFilter(a,x,k,v,A):null};return{base:a,fx:N}}blurLevels(e,i){const n=Math.min(xi,e.h),o=Math.max(1,Math.round(n*e.w/e.h)),r=i*Math.min(o,n)/1080;return Math.max(0,Math.min(7,Math.round(Math.log2(Math.max(r,.3)/.6))))}guidedFilter(e,i,n,o,r){const l=this.gl,a=this.gfProgs??={down:this.program(Wc),blur:this.program(Hc),coeffs:this.program(Uc)},s=Math.min(1,B2/Math.max(1,Math.min(e.w,e.h))),u=Math.max(1,Math.round(e.w*s)),c=Math.max(1,Math.round(e.h*s)),x=Math.min(u,c),y=(w,v=1)=>Math.max(1,Math.ceil(w*x/1080/v)),h=(w,v,k,A)=>{l.useProgram(w.prog),this.bindTex(0,v.tex),l.uniform1i(this.u(w,"u_tex"),0),A(),this.drawTo(k,k.w,k.h)},d=(w,v,k)=>h(a.down,w,v,()=>{l.uniform2f(this.u(a.down,"u_dst"),v.w,v.h),l.uniform1i(this.u(a.down,"u_moments"),k?1:0),l.uniform1f(this.u(a.down,"u_scale"),i)}),m=(w,v,k,A)=>{for(const[S,R,E]of[[w,v,[1,0]],[v,k,[0,1]]])h(a.blur,S,R,()=>{l.uniform2i(this.u(a.blur,"u_dir"),E[0],E[1]),l.uniform1i(this.u(a.blur,"u_radius"),A)})},g=(w,v,k,A,S)=>{const R=this.target(`gf:tmp:${S}`,v.w,v.h,"f32"),E=this.target(`gf:mean:${S}`,v.w,v.h,"f32"),z=this.target(`gf:ab:${S}`,v.w,v.h,"f32"),N=this.target(`gf:${w}`,v.w,v.h,"f32");return m(v,R,E,k),h(a.coeffs,E,z,()=>l.uniform1f(this.u(a.coeffs,"u_eps"),A)),m(z,R,N,k),N},b=this.target("gf:moments",u,c,"f32");d(e,b,!0);const _={clarity:null,tonal:null,coarse:null};if(n&&(_.clarity=g("clarity",b,y(Ca.radius),Ca.eps,"full")),o&&(_.tonal=g("tonal",b,y(Pa.radius),Pa.eps,"full")),r){const w=this.target("gf:coarseMoments",Math.max(1,Math.ceil(u/Pt.div)),Math.max(1,Math.ceil(c/Pt.div)),"f32");d(b,w,!1),_.coarse=g("coarse",w,y(Pt.radius,Pt.div),Pt.eps,"coarse")}return _}geometryUniforms(e,i,n,o){const r=this.gl,l=this.base,a=Mo(e);r.uniform1i(this.u(l,"u_geo"),a?1:0);const s=e.lensProfile,u=Oi(e,i,n);if(a){const d=nx(s1(e,i,n))??[1,0,0,0,1,0,0,0,1];r.uniformMatrix3fv(this.u(l,"u_geoInv"),!0,d),r.uniform4f(this.u(l,"u_geoLens"),s?.k1??0,s?.k2??0,s?.k3??0,u?.amount??0),r.uniform1i(this.u(l,"u_geoPtLens"),s?.ptLens?1:0),r.uniform1f(this.u(l,"u_geoLensR"),u?.unit??1),r.uniform2f(this.u(l,"u_geoDist"),(e.transformDistortion??0)/100*2.5,l1(e,i,n))}let c=1,x=1;if(!o){if(s&&e.lensTcaEnabled!==!1){const d=(e.lensTcaAmount??100)/100;Math.abs(s.tcaRed-1)>1e-5&&(c=s.tcaRed+(1-s.tcaRed)*(1-d)),Math.abs(s.tcaBlue-1)>1e-5&&(x=s.tcaBlue+(1-s.tcaBlue)*(1-d))}c*=1-(e.chromaticAberrationRedCyan??0)/1e4,x*=1-(e.chromaticAberrationBlueYellow??0)/1e4}r.uniform2f(this.u(l,"u_caScale"),c,x);const y=(e.lensVignetteAmount??100)/100*.8*.8,h=!o&&!!s&&e.lensVignetteEnabled!==!1&&y>.01&&[s.vig1,s.vig2,s.vig3].some(d=>Math.abs(d)>1e-6);r.uniform4f(this.u(l,"u_lensVig"),s?.vig1??0,s?.vig2??0,s?.vig3??0,h?y:0),r.uniform1f(this.u(l,"u_lensVigManual"),o?0:-(e.lensVignetting??0)/100*.5)}flare(e,i){const n=this.gl,o=this.flareProgs??={threshold:this.program(Xc),ghosts:this.program(Vc)},r=this.target("flare:t",512,512),l=this.target("flare:g",512,512),{keyframes:a,...s}=e,u=`${this.srcVersion}|${i.w}x${i.h}|${JSON.stringify(s)}|${JSON.stringify(this.stab)}`;if(u===this.flareKey)return{tex:l.tex};this.flareKey=u;const c=(e.flareAmount??0)/100;return n.useProgram(o.threshold.prog),this.bindTex(0,i.tex),n.uniform1i(this.u(o.threshold,"u_tex"),0),n.uniform1f(this.u(o.threshold,"u_amount"),c),n.uniform1f(this.u(o.threshold,"u_brightness"),e.brightness/.8),n.uniform1f(this.u(o.threshold,"u_whites"),e.whites/40),this.drawTo(r,512,512),n.useProgram(o.ghosts.prog),this.bindTex(0,r.tex),n.uniform1i(this.u(o.ghosts,"u_tex"),0),n.uniform1f(this.u(o.ghosts,"u_amount"),c),n.uniform1f(this.u(o.ghosts,"u_aspect"),i.w/i.h),this.drawTo(l,512,512),{tex:l.tex}}streak(e,i){const n=this.gl,o=this.streakProgs??={bright:this.program(Sa),blur:this.program(Ma)},r=e.streakAngle??0,l=Math.min(xi,i.h),a=Math.max(8,Math.round(l*i.w/i.h/(r?1:2))),s=Math.max(8,l);let u=this.target("streak:a",a,s),c=this.target("streak:b",a,s);n.useProgram(o.bright.prog),this.bindTex(0,i.tex),n.uniform1i(this.u(o.bright,"u_tex"),0),n.uniform2f(this.u(o.bright,"u_texel"),1/i.w,1/i.h),this.drawTo(u,a,s),n.useProgram(o.blur.prog),n.uniform1i(this.u(o.blur,"u_tex"),0);const x=.6*Math.pow(2,((e.streakLength??50)-50)/30)*2/l,y=r*Math.PI/180,h=[Math.cos(y)*i.h/i.w,Math.sin(y)];return this.directionalBlur(o.blur,u,c,a,s,h,x,.8,.5)}star(e,i){const n=this.gl,o=this.starProgs??={cell:this.program(Yc),seed:this.program(Kc),sprite:this.program(Zc,Jc)},r=Math.max(8,Math.min(j2,i.h)),l=Math.max(8,Math.round(r*i.w/i.h)),a=this.target("star:c",l,r,"f32"),s=this.target("star:s",l,r,"f32"),u=this.target("star:p",l,r,"f32");n.useProgram(o.cell.prog),this.bindTex(0,i.tex),n.uniform1i(this.u(o.cell,"u_tex"),0),n.uniform2f(this.u(o.cell,"u_texel"),1/i.w,1/i.h),n.uniform2f(this.u(o.cell,"u_cell"),1/l,1/r);const c=K2(e);n.uniform2f(this.u(o.cell,"u_white"),c[0],c[1]),this.drawTo(a,l,r),n.useProgram(o.seed.prog),this.bindTex(0,a.tex),this.bindTex(1,i.tex),n.uniform1i(this.u(o.seed,"u_tex"),0),n.uniform1i(this.u(o.seed,"u_src"),1),n.uniform1f(this.u(o.seed,"u_min"),Ga*.04),n.uniform2f(this.u(o.seed,"u_white"),c[0],c[1]),n.uniform1i(this.u(o.seed,"u_mode"),0),this.drawTo(s,l,r),n.uniform1i(this.u(o.seed,"u_mode"),1),this.drawTo(u,l,r);const{len:x,falloff:y,gain:h,chroma:d,width:m,glow:g,colorize:b}=J2(e),_=(e.starPoints??6)/2,w=[],v=[];for(let A=0;A<4;A++){const S=((e.starAngle??0)+A*180/_)*Math.PI/180;w.push(Math.cos(S),Math.sin(S)),v.push(A<_?_===4&&A%2===1?.7:1:0)}const k=o.sprite;n.useProgram(k.prog),this.bindTex(0,s.tex),n.uniform1i(this.u(k,"u_seed"),0),this.bindTex(1,u.tex),n.uniform1i(this.u(k,"u_centre"),1),n.uniform2f(this.u(k,"u_px"),i.w,i.h),n.uniform1f(this.u(k,"u_len"),x*i.h),n.uniform1f(this.u(k,"u_eref"),Ga),n.uniform2fv(this.u(k,"u_dirs"),w),n.uniform1fv(this.u(k,"u_pairWeight"),v),n.uniform1i(this.u(k,"u_pairs"),_),n.uniform1f(this.u(k,"u_gain"),h),n.uniform1f(this.u(k,"u_falloff"),y),n.uniform1f(this.u(k,"u_chroma"),d),n.uniform1f(this.u(k,"u_width"),m),n.uniform1f(this.u(k,"u_glow"),g),n.uniform1f(this.u(k,"u_colorize"),b),n.bindFramebuffer(n.FRAMEBUFFER,i.fb),n.drawBuffers([n.COLOR_ATTACHMENT0]),n.viewport(0,0,i.w,i.h),n.bindVertexArray(this.vao),n.enable(n.BLEND),n.blendEquation(n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE,n.ZERO,n.ONE),n.drawArraysInstanced(n.TRIANGLES,0,6,l*r),n.disable(n.BLEND)}directionalBlur(e,i,n,o,r,l,a,s,u){const c=this.gl;c.useProgram(e.prog),c.uniform1i(this.u(e,"u_tex"),0),c.uniform1f(this.u(e,"u_decay"),s),c.uniform1f(this.u(e,"u_keep"),u);for(let x=0;x<4;x++){this.bindTex(0,i.tex);const y=Math.pow(3,x)*a;c.uniform2f(this.u(e,"u_dir"),l[0]*y,l[1]*y),this.drawTo(n,o,r),[i,n]=[n,i]}return{tex:i.tex}}motionGlow(e,i,n){const o=this.gl,r=this.motionBright??=this.program(Qc),l=(this.streakProgs??={bright:this.program(Sa),blur:this.program(Ma)}).blur,a=Math.max(8,Math.min(xi,i.h)),s=Math.max(8,Math.round(a*i.w/i.h)),u=this.target("motion:a",s,a),c=this.target("motion:b",s,a);o.useProgram(r.prog),this.bindTex(0,i.tex),o.uniform1i(this.u(r,"u_tex"),0),o.uniform1f(this.u(r,"u_ev"),n),o.uniform1f(this.u(r,"u_cut"),.1*Math.pow(16,(e.motionGlowThreshold??60)/100)),this.drawTo(u,s,a);const x=.0012*Math.pow(2,((e.motionGlowLength??50)-50)/20),y=(e.motionGlowAngle??0)*Math.PI/180;return this.directionalBlur(l,u,c,s,a,[Math.cos(y)*i.h/i.w,Math.sin(y)],x,.92,0)}finalPass(e,i,n,o,r){const l=r.bypass?[]:Gt(this.adj);if(!l.length)return this.drawFinal(e,i,n,o,r,!1);const{base:a}=e,s={flipY:!1,bypass:!1,seed:r.seed},u=this.gl;let c=this.target("node:a",a.w,a.h);const x=this.target("node:skin",a.w,a.h);u.bindFramebuffer(u.FRAMEBUFFER,c.fb),u.framebufferTexture2D(u.FRAMEBUFFER,u.COLOR_ATTACHMENT1,u.TEXTURE_2D,x.tex,0),u.drawBuffers([u.COLOR_ATTACHMENT0,u.COLOR_ATTACHMENT1]),this.drawFinal(e,c,a.w,a.h,s,!0),u.bindFramebuffer(u.FRAMEBUFFER,c.fb),u.framebufferTexture2D(u.FRAMEBUFFER,u.COLOR_ATTACHMENT1,u.TEXTURE_2D,null,0),u.drawBuffers([u.COLOR_ATTACHMENT0]),l.forEach((y,h)=>{const d=h===l.length-1,m=y.branches?this.mixerPass.bind(this):this.nodePass.bind(this);if(d)return m(e,x,c,y,h,!0,i,n,o,r);const g=this.target(h%2?"node:a":"node:b",a.w,a.h);m(e,x,c,y,h,!1,g,a.w,a.h,s),c=g})}outRect(e,i,n,o){const r=this.gl;return o.rect&&(r.bindFramebuffer(r.FRAMEBUFFER,e?e.fb:null),r.viewport(0,0,i,n),r.clearColor(0,0,0,o.transparent?0:1),r.clear(r.COLOR_BUFFER_BIT)),o.rect??{x:0,y:0,w:i,h:n}}drawRect(e,i,n,o){this.drawTo(e,i.w,i.h,i.x,o?i.y:n-i.y-i.h)}mixerPass(e,i,n,o,r,l,a,s,u,c){const x=this.gl,{base:y}=e,h={flipY:!1,seed:c.seed},d=(o.branches??[]).filter(w=>w.enabled&&w.mix>0&&!_o(w)).slice(0,mi),m=d.map((w,v)=>{const k=this.target(`mix:b${v}`,y.w,y.h);return this.nodePass(e,i,n,w,100+r*mi+v,!1,k,y.w,y.h,h,!0),k}),g=l?this.target("mix:out",y.w,y.h):a;this.mixProg||(this.mixProg=this.program(l2));const b=this.mixProg;x.useProgram(b.prog),this.bindTex(0,n.tex),x.uniform1i(this.u(b,"u_in"),0);for(let w=0;w<mi;w++)this.bindTex(1+w,m[w]?.tex??this.blackTex),x.uniform1i(this.u(b,`u_b${w}`),1+w);x.uniform1i(this.u(b,"u_count"),m.length),x.uniform1i(this.u(b,"u_layer"),o.kind==="layer"?1:0);const _=w=>Math.max(0,Rs.findIndex(v=>v.id===(w.blend??"normal")));x.uniform4i(this.u(b,"u_blend"),...[0,1,2,3].map(w=>d[w]?_(d[w]):0)),x.uniform1f(this.u(b,"u_mix"),o.mix/100),this.drawTo(g,y.w,y.h),l&&this.nodePass(e,i,g,{id:`${o.id}:finish`,name:"",enabled:!0,mix:0,adjustments:{}},r,!0,a,s,u,c)}nodeLook(e){const i=e.adjustments;let n=this.nodeLooks.get(i);if(!n){const o=gt(e.adjustments),r=Ut(o);this.nodeLooks.set(i,n={adj:o,curves:r,key:JSON.stringify(r)})}return n}nodePass(e,i,n,o,r,l,a,s,u,c,x=!1){const y=this.gl,h=this.adj;this.nodeProg||(this.nodeProg=this.program(s2));const d=this.nodeProg,m=this.nodeLook(o),g={...h,...m.adj},{curves:b,key:_}=m;let w=this.nodeCurves.get(r);w||this.nodeCurves.set(r,w={tex:this.texture2d(),key:""}),this.bindTex(5,w.tex),w.key!==_&&(w.key=_,this.uploadCurves(b));const v=this.outRect(a,s,u,c);y.useProgram(d.prog),this.bindTex(0,n.tex),y.uniform1i(this.u(d,"u_prev"),0),y.uniform1i(this.u(d,"u_curves"),5),y.uniform1i(this.u(d,"u_lut"),6);const{base:k,fx:A}=e;this.bindTex(1,k.tex),this.bindTex(2,l?i.tex:this.blackTex),this.bindTex(9,A.gf?.tonal?.tex??this.blackTex),this.bindTex(10,A.gf?.coarse?.tex??this.blackTex),y.uniform1i(this.u(d,"u_base"),1),y.uniform1i(this.u(d,"u_skinRef"),2),y.uniform1i(this.u(d,"u_gfTonal"),9),y.uniform1i(this.u(d,"u_gfCoarse"),10),y.uniform1i(this.u(d,"u_gfOn"),A.gf?.tonal&&A.gf.coarse?1:0),y.uniform1f(this.u(d,"u_ev"),yt(h.exposure)),y.uniform1i(this.u(d,"u_skinOn"),l&&hn(h)?1:0),y.uniform1i(this.u(d,"u_skinAgx"),h.input!=="rec709"?1:0),y.uniform1f(this.u(d,"u_skinRefGain"),this.skinRefGain),y.uniform4f(this.u(d,"u_skin"),za(h,Gt(h)),(h.skinHue??0)*ka,(h.skinSaturation??0)/100,(h.skinLuminance??0)/100),this.colorUniforms(d,g),y.uniform1i(this.u(d,"u_spreadShow"),this.spreadShow===o.id?1:0),y.uniform1i(this.u(d,"u_spreadProbe"),this.spreadProbe&&l&&!x?1:0),y.uniform1f(this.u(d,"u_nodeGain"),yt(g.exposure)),y.uniform1f(this.u(d,"u_nodeMix"),o.mix/100),y.uniform1i(this.u(d,"u_nodeMask"),this.nodeMaskLayer.get(o.id)??-1),y.uniform1i(this.u(d,"u_last"),l?1:0),y.uniform1i(this.u(d,"u_branch"),x?1:0),y.uniform1i(this.u(d,"u_printNode"),o.print?1:0),y.uniform1i(this.u(d,"u_hdrGain"),this.hdrStage==="gain"?2:0),y.uniform1f(this.u(d,"u_hdrDecode24"),this.hdrDecode24),y.uniform2f(this.u(d,"u_hdrMode"),this.hdrMode[0],this.hdrMode[1]);const S=this.cs2Conv;y.uniform1i(this.u(d,"u_cs2"),S.cs2),y.uniform1i(this.u(d,"u_toneMapper"),S.toneMapper),y.uniform4f(this.u(d,"u_cst"),...S.cst),y.uniform4f(this.u(d,"u_odt"),Se.m,Se.s,Se.g,Se.top),y.uniform1i(this.u(d,"u_flipY"),c.flipY?1:0),y.uniform2f(this.u(d,"u_outSize"),v.w,v.h),y.uniform1f(this.u(d,"u_seed"),c.seed%997),y.uniform1f(this.u(d,"u_ditherLsb"),this.deepOut?1/1023:1/255),y.uniform1i(this.u(d,"u_layerDI"),this.layerOut?1:0),this.sdrTrimUniforms(d,h),y.uniform3f(this.u(d,"u_grain"),un(h)?0:h.grainAmount/100,h.grainSize/100,h.grainRoughness/100),this.maskUniforms(d,h),this.drawRect(a,v,u,c.flipY)}uploadCurves(e){const n=["luma","red","green","blue"].map(l=>Xe(e[l])),o=new Float32Array(256*4);for(let l=0;l<256;l++)for(let a=0;a<4;a++)o[l*4+a]=n[a][l];const r=this.gl;r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST),r.texImage2D(r.TEXTURE_2D,0,r.RGBA32F,256,1,0,r.RGBA,r.FLOAT,o)}colorUniforms(e,i,n=0){const o=this.gl,r=!!i.primaries&&!Wo(i.primaries);if(o.uniform1i(this.u(e,"u_priOn"),r?1:0),o.uniform1f(this.u(e,"u_pivot"),i.primaries?.pivot??ls),r){const d=wl(i.primaries,n);o.uniform3fv(this.u(e,"u_priLift"),d.lift),o.uniform3fv(this.u(e,"u_priGamma"),d.gamma),o.uniform3fv(this.u(e,"u_priGain"),d.gain),o.uniform3fv(this.u(e,"u_priOffset"),d.offset),o.uniform3fv(this.u(e,"u_priMaster"),d.master),o.uniform1f(this.u(e,"u_priLumMix"),d.lumMix),o.uniformMatrix3fv(this.u(e,"u_priHue"),!1,d.hue),o.uniform1f(this.u(e,"u_priHueT"),d.hueTurn)}o.uniform1f(this.u(e,"u_brightness"),i.brightness/.8),o.uniform3fv(this.u(e,"u_wbGains"),P2(i.temperature,i.tint)),o.uniform1f(this.u(e,"u_contrast"),i.contrast/100),o.uniform4f(this.u(e,"u_tone"),i.blacks/40,i.shadows/120,i.highlights/120,i.whites/40),o.uniform1f(this.u(e,"u_whiteScale"),K0(i.whitePoint)),o.uniform1f(this.u(e,"u_saturation"),i.saturation/100),o.uniform1f(this.u(e,"u_vibrance"),i.vibrance/100),o.uniform1f(this.u(e,"u_density"),(i.density??0)/100);const l=(d,m,g,b)=>typeof d=="number"&&Number.isFinite(d)?Math.max(m,Math.min(g,d)):b;o.uniform3f(this.u(e,"u_satGain"),l(i.satGain,0,2,1),l(i.satLift,-1,1,0),l(i.satGamma,-1,1,0)),o.uniform3f(this.u(e,"u_printer"),2**((i.printerRed??0)/12),2**((i.printerGreen??0)/12),2**((i.printerBlue??0)/12));const a=Object.values(Ut(i)).some(d=>!Kt(d));o.uniform1i(this.u(e,"u_useCurves"),a?1:0);const s=new Float32Array(24);let u=!1;ho.forEach((d,m)=>{const g=i.hsl[d];s[m*3]=g.hue*.3,s[m*3+1]=g.saturation/100,s[m*3+2]=g.luminance/100,(g.hue||g.saturation||g.luminance)&&(u=!0)}),o.uniform1i(this.u(e,"u_useHsl"),u?1:0),o.uniform3fv(this.u(e,"u_hsl"),s);const c=no(i.colorSpread);o.uniform1i(this.u(e,"u_useSpread"),c.some(d=>d.amount!==0)||this.spreadShow!==null?1:0),o.uniform3fv(this.u(e,"u_spread"),bl(c));const x=i.colorGrading,y=[x.shadows,x.midtones,x.highlights,x.global].some(d=>d&&(d.saturation>0||d.luminance!==0));o.uniform1i(this.u(e,"u_useGrading"),y?1:0),o.uniform3fv(this.u(e,"u_gradeShadows"),yi(x.shadows,.1,.5)),o.uniform3fv(this.u(e,"u_gradeMidtones"),yi(x.midtones,.6,.8)),o.uniform3fv(this.u(e,"u_gradeHighlights"),yi(x.highlights,.8,1)),o.uniform3fv(this.u(e,"u_gradeGlobal"),yi(x.global,1,1)),o.uniform2f(this.u(e,"u_gradeParams"),x.balance/200,x.blending/100);const h=i.colorCalibration;o.uniform1i(this.u(e,"u_useCal"),h&&Object.values(h).some(d=>d!==0)?1:0),h&&(o.uniform3f(this.u(e,"u_calHue"),h.redHue/400,h.greenHue/400,h.blueHue/400),o.uniform3f(this.u(e,"u_calSat"),h.redSaturation/120,h.greenSaturation/120,h.blueSaturation/120),o.uniform1f(this.u(e,"u_calShadowsTint"),h.shadowsTint/400))}drawFinal(e,i,n,o,r,l){const a=this.gl,s=this.adj,u=this.final,c=this.outRect(i,n,o,r),{base:x,fx:y}=e;a.useProgram(u.prog),a.uniform1i(this.u(u,"u_deferFinish"),l?1:0),this.bindTex(0,x.tex),this.bindTex(1,y.clarity?.tex??this.blackTex),this.bindTex(2,y.haze?.tex??this.blackTex),this.bindTex(3,y.wide?.tex??this.blackTex),this.bindTex(4,y.soft?.tex??this.blackTex),this.bindTex(5,this.curvesTex);const h=Ni(s),d=F2(s),m=d?N2(d,this.filmQuality):void 0;d&&z2(d,this.filmQuality,m),this.uploadLut(d?m??this.userLut:this.userLut),this.bindTex(6,this.lutTex,a.TEXTURE_3D),this.bindTex(7,y.flare?.tex??this.blackTex),this.bindTex(8,y.gf?.clarity?.tex??this.blackTex),this.bindTex(9,y.gf?.tonal?.tex??this.blackTex),this.bindTex(10,y.gf?.coarse?.tex??this.blackTex),this.bindTex(11,y.mist?.tex??this.blackTex),this.bindTex(12,y.streak?.tex??this.blackTex),this.bindTex(13,y.motion?.tex??this.blackTex),["u_base","u_clarityTex","u_hazeTex","u_wideTex","u_softTex","u_curves","u_lut","u_flareTex","u_gfClarity","u_gfTonal","u_gfCoarse","u_mistTex","u_streakTex","u_motionTex"].forEach((O,Q)=>a.uniform1i(this.u(u,O),Q)),a.uniform2f(this.u(u,"u_baseTexel"),1/x.w,1/x.h),a.uniform1i(this.u(u,"u_bypass"),r.bypass?1:0);const g=Pu(s,!!d);a.uniform1i(this.u(u,"u_toneMapper"),g.toneMapper);let b=0;{const O=g.cst,Q=b=O.tone==="none"?0:O.tone==="simple"?1:O.tone==="film"&&m?3:2,H=Ti(s.grainAmount),K=!!h&&!d,ee=h&&(m||K)&&un(s)?I2(h):void 0;a.uniform4f(this.u(u,"u_filmGrain"),ee?H:0,h?.format??35,h?.grainSize??1,h?.anamorphic??1),a.uniform1i(this.u(u,"u_filmKeep"),K?1:0),a.uniform1f(this.u(u,"u_filmDetail"),h?((h.detail??1)-1)*1.2:0),a.uniform2f(this.u(u,"u_filmGrainMix"),h?.grainShadows??1,h?.colourGrain??1),ee&&(this.filmGrainObj!==ee&&(this.filmGrainObj=ee,this.filmGrainD=new Float32Array(ee.density.flat())),a.uniform3fv(this.u(u,"u_filmD"),this.filmGrainD),a.uniform3fv(this.u(u,"u_filmDmax"),ee.densityMax),a.uniform3fv(this.u(u,"u_filmDmin"),ee.densityMin),a.uniform3fv(this.u(u,"u_filmPart"),ee.particleAreaUm2),a.uniform3fv(this.u(u,"u_filmUni"),ee.uniformity)),a.uniform1f(this.u(u,"u_cstMix"),O.strength??1),this.cs2Conv={cs2:s.colorScience===2?1:0,toneMapper:g.toneMapper,cst:[Q,O.gamut==="compress"?1:0,O.output==="gamma24"?1:0,O.white]},a.uniform4f(this.u(u,"u_cst"),...this.cs2Conv.cst)}a.uniform1i(this.u(u,"u_cs2"),s.colorScience===2?1:0),a.uniform4f(this.u(u,"u_odt"),Se.m,Se.s,Se.g,Se.top),a.uniform1i(this.u(u,"u_hdrGain"),this.hdrStage==="gain"?2:0),this.hdrDecode24=(s.colorScience===2||g.toneMapper===2)&&g.cst.output==="gamma24"?1:0,a.uniform1f(this.u(u,"u_hdrDecode24"),this.hdrDecode24);const _=s.colorScience===2&&g.toneMapper===2&&b===3;this.hdrMode=[s.colorScience===2&&!_?1:0,_?1:0],a.uniform2f(this.u(u,"u_hdrMode"),this.hdrMode[0],this.hdrMode[1]),a.uniform1f(this.u(u,"u_rollOff"),(s.highlightRollOff??0)/100),a.uniform1i(this.u(u,"u_flipY"),r.flipY?1:0),a.uniform2f(this.u(u,"u_outSize"),c.w,c.h),a.uniform1f(this.u(u,"u_seed"),r.seed%997),a.uniform1f(this.u(u,"u_ditherLsb"),this.deepOut?1/1023:1/255),a.uniform1i(this.u(u,"u_layerDI"),this.layerOut?1:0),this.sdrTrimUniforms(u,s),a.uniform1f(this.u(u,"u_ev"),yt(s.exposure)),a.uniform1f(this.u(u,"u_sharpness"),s.sharpness/100),a.uniform1f(this.u(u,"u_clarity"),s.clarity/125),a.uniform1f(this.u(u,"u_structure"),(s.structure??0)/125),a.uniform1f(this.u(u,"u_centre"),s.centre/250),a.uniform2f(this.u(u,"u_centrePos"),s.centreX??.5,s.centreY??.5),a.uniform1f(this.u(u,"u_dehaze"),s.dehaze/750),a.uniform1f(this.u(u,"u_glow"),y.wide?s.glowAmount/100:0);const w=La(s);a.uniform1f(this.u(u,"u_halation"),y.soft&&!w?s.halationAmount/100:0);const v=Ti(s.halationAmount);a.uniform4f(this.u(u,"u_filmHal"),w?.05*v:0,w?.015*v*(1+(w.halationTint??0)):0,w?1.44*(w.halationThreshold??0):0,w&&y.soft?1:0),a.uniform1f(this.u(u,"u_filmHalStretch"),w&&y.soft?H2(w,x):0),a.uniform2f(this.u(u,"u_glowCutoff"),((s.glowThreshold??60)-60)/100*.6,((s.halationThreshold??70)-70)/100*.6);const k=(s.lift??0)/1e3,A=!!s.primaries&&!Wo(s.primaries);this.colorUniforms(u,s,A?k:0),a.uniform1i(this.u(u,"u_spreadShow"),this.spreadShow===""?1:0),a.uniform1i(this.u(u,"u_spreadProbe"),this.spreadProbe&&!Gt(s).length?1:0),a.uniform1f(this.u(u,"u_lift"),A?0:k);const S=ps(s.hueCurve);a.uniform1i(this.u(u,"u_useHueCurve"),S.length?1:0),S.length&&a.uniform1fv(this.u(u,"u_hueCurve"),O0(S)),a.uniform1f(this.u(u,"u_lutAmount"),!d&&this.hasLut&&s.lut?s.lut.intensity/100:0),a.uniform1f(this.u(u,"u_lutSize"),this.lutSize);const R=!d&&s.lut?.input==="log"&&s.input!=="rec709"?s.input:null;a.uniform1i(this.u(u,"u_lutLog"),R?Ln(R).index:0),R&&a.uniformMatrix3fv(this.u(u,"u_lutGamut"),!0,Ol(R).flat()),a.uniform4f(this.u(u,"u_vignette"),s.vignetteAmount/100,s.vignetteMidpoint/100,s.vignetteRoundness/100,s.vignetteFeather/100),a.uniform3f(this.u(u,"u_grain"),un(s)?0:s.grainAmount/100,s.grainSize/100,s.grainRoughness/100),a.uniform4f(this.u(u,"u_nr"),(s.lumaNoiseReduction??0)/100,(s.colorNoiseReduction??0)/100,Math.max(.1,Math.min(x.w,x.h)/1080),yt(s.exposure)),a.uniform1f(this.u(u,"u_sharpThreshold"),(s.sharpnessThreshold??0)/100),a.uniform1f(this.u(u,"u_flare"),y.flare?(s.flareAmount??0)/100:0),a.uniform1f(this.u(u,"u_smartContrast"),y.gf?.tonal&&y.gf.coarse?(s.smartContrast??0)/100:0),a.uniform2f(this.u(u,"u_mist"),y.mist?V2(s.mistAmount??0):0,X2[s.mistStyle??"black"]);const E=U2[s.streakColor??"blue"];a.uniform4f(this.u(u,"u_streak"),y.streak?(s.streakAmount??0)/100:0,E[0],E[1],E[2]),a.uniform1f(this.u(u,"u_motionGlow"),y.motion?(s.motionGlowAmount??0)/100:0),a.uniform1f(this.u(u,"u_polarizer"),(s.polarizer??0)/100);const z=Y2[s.radialColor??"blue"];a.uniform4f(this.u(u,"u_radial"),(s.radialAmount??0)/100,z[0],z[1],z[2]);const N=(s.flowAngle??0)*Math.PI/180;a.uniform1f(this.u(u,"u_diopter"),(s.diopterAmount??0)/100),a.uniform3f(this.u(u,"u_flow"),(s.flowAmount??0)/100,Math.cos(N),-Math.sin(N));const I=!!s.fogEnabled&&(s.fogAmount??0)>0&&!!y.clarity&&!!y.haze;a.uniform4f(this.u(u,"u_fog"),I?s.fogAmount/100:0,Math.min(s.fogStart/100,.99),.5+s.fogDensity/100*7.5,s.fogHeight/100*6),a.uniform2f(this.u(u,"u_fogMore"),s.fogVariation/100,s.fogGlow/100*1.5);const V=s.fogTemperature/100,$=s.fogTint/100;a.uniform3f(this.u(u,"u_fogTint"),Math.max(0,1+.45*V+.15*$),Math.max(0,1-.35*$),Math.max(0,1-.45*V+.15*$)),a.uniform2f(this.u(u,"u_vigCenter"),s.vignetteCenterX??.5,s.vignetteCenterY??.5),a.uniform1i(this.u(u,"u_skinOn"),hn(s)||this.skinOverlay?1:0),a.uniform4f(this.u(u,"u_skin"),za(s,Gt(s)),(s.skinHue??0)*ka,(s.skinSaturation??0)/100,(s.skinLuminance??0)/100),a.uniform1f(this.u(u,"u_skinSmooth"),y.gf?.clarity?(s.skinSmooth??0)/100:0),a.uniform1i(this.u(u,"u_skinPeople"),this.skinPeopleLayer),a.uniform1i(this.u(u,"u_fogDepth"),this.fogDepthLayer),a.uniform1i(this.u(u,"u_skinOverlay"),this.skinOverlay?1:0),a.uniform1i(this.u(u,"u_skinAgx"),s.input!=="rec709"?1:0),a.uniform1f(this.u(u,"u_skinRefGain"),this.skinRefGain),this.maskUniforms(u,s),this.drawRect(i,c,o,r.flipY)}setSkinOverlay(e){this.skinOverlay=e}setSpreadOverlay(e){this.spreadShow=e}setSpreadProbe(e){this.spreadProbe=e}setMaskOverlay(e){this.maskOverlay=e}maskUniforms(e,i){const n=this.gl,o=this.masks;if(this.maskTex||(this.maskTex=n.createTexture(),n.bindTexture(n.TEXTURE_2D_ARRAY,this.maskTex),n.texParameteri(n.TEXTURE_2D_ARRAY,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D_ARRAY,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D_ARRAY,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D_ARRAY,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texImage3D(n.TEXTURE_2D_ARRAY,0,n.R8,1,1,1,0,n.RED,n.UNSIGNED_BYTE,new Uint8Array(1))),this.bindTex(15,this.maskTex,n.TEXTURE_2D_ARRAY),o&&o.key!==this.maskKey){this.maskKey=o.key,n.pixelStorei(n.UNPACK_ALIGNMENT,1);const c=o.layers.map(y=>y.id),x=this.maskLayers;if(x&&x.w===o.w&&x.h===o.h&&x.ids.length===c.length)c.forEach((y,h)=>{y!==x.ids[h]&&n.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,h,o.w,o.h,1,n.RED,n.UNSIGNED_BYTE,o.layers[h].data)});else{const y=o.w*o.h,h=new Uint8Array(y*o.layers.length);o.layers.forEach((d,m)=>h.set(d.data,m*y)),n.texImage3D(n.TEXTURE_2D_ARRAY,0,n.R8,o.w,o.h,o.layers.length,0,n.RED,n.UNSIGNED_BYTE,h)}this.maskLayers={w:o.w,h:o.h,ids:c}}if(this.bindTex(14,this.srcMap?.tex??this.blackTex),n.activeTexture(n.TEXTURE0),n.uniform1i(this.u(e,"u_masks"),15),n.uniform1i(this.u(e,"u_srcMap"),14),n.uniform1i(this.u(e,"u_maskCount"),o?.layers.length??0),n.uniform1i(this.u(e,"u_maskOverlay"),o?.overlay??-1),!o)return;const r=i.maskWindow??{x:0,y:0,width:1,height:1};n.uniform4f(this.u(e,"u_maskCrop"),r.x,r.y,r.width,r.height);const l=new Float32Array(96);o.layers.forEach((c,x)=>ro.forEach((y,h)=>l[x*12+h]=y==="exposure"?c.adjustments[y]:c.adjustments[y]/100)),n.uniform4fv(this.u(e,"u_maskAdj"),l);const a=new Float32Array(64);for(let c=0;c<8;c++)a.set(Ul(o.layers[c]?.range),c*8);n.uniform4fv(this.u(e,"u_maskRange"),a);const s=Un(Hn,i.temperature,i.tint),u=new Float32Array(24);o.layers.slice(0,8).forEach((c,x)=>{const y=c.adjustments.temperature,h=c.adjustments.tint;(y||h)&&u.set(Js(s,Un(s,y,h)),x*3)}),n.uniform3fv(this.u(e,"u_maskWb"),u)}renderToCanvas(e,i,n={}){if(!this.adj||!this.srcW)return null;this.sizeCanvas(e,i);const o=n.rect,r=this.process(Math.max(2,Math.round(o?.w??e)),Math.max(2,Math.round(o?.h??i)),!!n.bypass);return this.finalPass(r,null,e,i,{flipY:!1,bypass:!!n.bypass,seed:n.seed??0,rect:o&&wt(o)}),r}renderHdrToCanvas(e,i,n,o={}){if(!this.adj||!this.srcW)return null;const r=this.gl,l=o.rect,a=Math.max(2,Math.round(l?.w??e)),s=Math.max(2,Math.round(l?.h??i)),u=!!this.adj.sdrTrim;let c=null,x=this.process(a,s,!1);if(u){c=this.target("hdrOutSdr",e,i),this.finalPass(x,c,e,i,{flipY:!1,bypass:!1,seed:o.seed??0,rect:l&&wt(l)}),this.sdrTrimOff=!0;try{x=this.process(a,s,!1)}catch(d){throw this.sdrTrimOff=!1,d}}const y=this.target("hdrOut",e,i);try{this.finalPass(x,y,e,i,{flipY:!1,bypass:!1,seed:o.seed??0,rect:l&&wt(l)})}finally{this.sdrTrimOff=!1}const h=this.hdrPackProg??=this.program(m2);return this.sizeCanvas(e,i*3),r.useProgram(h.prog),this.bindTex(0,y.tex),r.uniform1i(this.u(h,"u_frame"),0),c&&this.bindTex(1,c.tex),r.uniform1i(this.u(h,"u_frameSdr"),1),r.uniform1i(this.u(h,"u_hasSdr"),c?1:0),r.uniform1i(this.u(h,"u_h"),i),r.uniform2f(this.u(h,"u_hdrMode"),this.hdrMode[0],this.hdrMode[1]),r.uniform1f(this.u(h,"u_hdrDecode24"),this.hdrDecode24),this.hdrToneUniform(h,Math.round(n/25)*25),this.drawTo(null,e,i*3),x}renderFalseColourToCanvas(e,i,n,o={}){if(!this.adj||!this.srcW)return null;const r=this.gl,l=o.rect,a=this.process(Math.max(2,Math.round(l?.w??e)),Math.max(2,Math.round(l?.h??i)),!1),s=this.target("hdrOut",e,i);this.finalPass(a,s,e,i,{flipY:!1,bypass:!1,seed:o.seed??0,rect:l&&wt(l)});const u=this.falseColourProg??=this.program(g2);return this.sizeCanvas(e,i),r.useProgram(u.prog),this.bindTex(0,s.tex),r.uniform1i(this.u(u,"u_frame"),0),r.uniform2f(this.u(u,"u_hdrMode"),this.hdrMode[0],this.hdrMode[1]),r.uniform1f(this.u(u,"u_hdrDecode24"),this.hdrDecode24),this.falseColourUniforms(u,n),this.drawTo(null,e,i),a}falseColourUniforms(e,i){const n=i.transfer==="sdr"?xe:Math.min(Math.max(i.peakNits,xe),xe*8);this.gl.uniform1i(this.u(e,"u_out"),i.transfer==="sdr"?0:1),this.gl.uniform1f(this.u(e,"u_top"),n/xe),this.hdrToneUniform(e,Math.round(n/25)*25)}sdrTrimUniforms(e,i){const n=i.sdrTrim,o=!!n&&!this.sdrTrimOff&&this.hdrStage!=="sdr";this.gl.uniform1i(this.u(e,"u_sdrTrimOn"),o?1:0),o&&this.gl.uniform4f(this.u(e,"u_sdrTrim"),n.lift,n.gain,n.saturation,n.highlight)}hdrToneUniform(e,i){this.hdrTone?.peak!==i&&(this.hdrTone=ws(i));const n=this.hdrTone;this.gl.uniform4f(this.u(e,"u_hdrTone"),n.m,n.s,n.g,n.top);const o=yu();this.gl.uniform1i(this.u(e,"u_zonesOn"),o.on?1:0),o.on&&this.gl.uniform4fv(this.u(e,"u_zone"),o.data)}clearCanvas(e,i){const n=this.gl;this.sizeCanvas(e,i),n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,e,i),n.clearColor(0,0,0,1),n.clear(n.COLOR_BUFFER_BIT)}sizeCanvas(e,i){const n=this.gl.canvas;(n.width!==e||n.height!==i)&&(n.width=e,n.height=i)}readScope(e,i=256,n={}){const o=this.gl,{base:r}=e,l=Math.min(i,r.w),a=Math.max(1,Math.round(l*r.h/r.w)),s=this.target("scope",l,a,!1);this.finalPass(e,s,l,a,{flipY:!0,bypass:!!n.bypass,seed:0});const u=new Uint8Array(l*a*4);return o.readPixels(0,0,l,a,o.RGBA,o.UNSIGNED_BYTE,u),{pixels:u,width:l,height:a,light:this.scopeLight}}get scopeLight(){return{cs2:this.hdrMode[0],film:this.hdrMode[1],gamma24:this.hdrDecode24===1}}get lastPixelsProcessed(){return this.pixelsProcessed}readback(e,i){const n=this.gl;if(this.hdrStage)return this.hdrReadback(e,i);const o=this.deepOut;return(this.readbackBuf?.length!==e*i*4||this.readbackBuf instanceof Uint16Array!==o)&&(this.readbackBuf=o?new Uint16Array(e*i*4):new Uint8Array(e*i*4)),n.pixelStorei(n.PACK_ALIGNMENT,o?8:1),n.readPixels(0,0,e,i,n.RGBA,o?n.UNSIGNED_SHORT:n.UNSIGNED_BYTE,this.readbackBuf),this.readbackBuf}setHdrOutput(e){this.hdrOut=e&&{transfer:e.transfer,peak:Math.min(Math.max(e.peakNits,xe),xe*8)},this.hdrStage=null,this.hdrPeak=null,e&&(this.deepOut=!0)}beginHdrFrame(e){if(!this.hdrOut)throw new Error("HDR output is off");this.hdrStage=e,this.hdrPeak=e==="gain"?Math.round(this.hdrOut.peak/25)*25:null}drawHdrView(e,i){this.deepOut=this.norm16,this.hdrView=!0,this.hdrViewPacked=!1,this.hdrViewFc=!1;try{this.hdrStage="sdr",this.hdrPeak=null,i(),this.hdrStage="gain",this.hdrPeak=Math.round(Math.min(Math.max(e,xe),xe*8)/25)*25,i()}finally{this.hdrStage=null,this.hdrPeak=null,this.hdrView=!1}return this.hdrViewPacked}get hdrViewFalseColour(){return this.hdrViewFc}hdrReadback(e,i){const n=this.gl,o=this.target("export",e,i,!1);if(this.hdrStage==="sdr"){const c=this.target("hdr:sdr",e,i,!1);return n.bindFramebuffer(n.READ_FRAMEBUFFER,o.fb),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,c.fb),n.blitFramebuffer(0,0,e,i,0,0,e,i,n.COLOR_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.FRAMEBUFFER,null),this.hdrStage=null,new Uint16Array(0)}const r=this.hdrPeak??xe;this.hdrStage=null,this.hdrPeak=null;const l=this.target("hdr:sdr",e,i,!1);if(this.hdrView&&this.falseColour){const c=this.falseColourGainProg??=this.program(v2);return this.sizeCanvas(e,i),n.useProgram(c.prog),this.bindTex(0,l.tex),this.bindTex(1,o.tex),n.uniform1i(this.u(c,"u_sdr"),0),n.uniform1i(this.u(c,"u_gain"),1),n.uniform1i(this.u(c,"u_h"),i),this.falseColourUniforms(c,this.falseColour),this.drawTo(null,e,i),this.hdrViewFc=!0,new Uint16Array(0)}if(this.hdrView){const c=this.hdrViewProg??=this.program(f2);return this.sizeCanvas(e,i*3),n.useProgram(c.prog),this.bindTex(0,l.tex),this.bindTex(1,o.tex),n.uniform1i(this.u(c,"u_sdr"),0),n.uniform1i(this.u(c,"u_gain"),1),n.uniform1i(this.u(c,"u_h"),i),this.hdrToneUniform(c,r),this.drawTo(null,e,i*3),this.hdrViewPacked=!0,new Uint16Array(0)}const a=this.hdrOut,s=this.target("hdr:enc",e,i,!1),u=this.hdrEncodeProg??=this.program(p2);return n.useProgram(u.prog),this.bindTex(0,l.tex),this.bindTex(1,o.tex),n.uniform1i(this.u(u,"u_sdr"),0),n.uniform1i(this.u(u,"u_gain"),1),n.uniform1i(this.u(u,"u_transfer"),a.transfer==="pq"?1:0),n.uniform1f(this.u(u,"u_top"),a.peak/xe),this.hdrToneUniform(u,r),this.drawTo(s,e,i),(!(this.readbackBuf instanceof Uint16Array)||this.readbackBuf.length!==e*i*4)&&(this.readbackBuf=new Uint16Array(e*i*4)),n.pixelStorei(n.PACK_ALIGNMENT,8),n.readPixels(0,0,e,i,n.RGBA,n.UNSIGNED_SHORT,this.readbackBuf),this.readbackBuf}renderToPixels(e,i,n,o){const r=this.process(Math.max(2,Math.round(o?.w??e)),Math.max(2,Math.round(o?.h??i)));this.pixelsProcessed=r;const l=this.target("export",e,i,!1);return this.finalPass(r,l,e,i,{flipY:!0,bypass:!1,seed:n,rect:o&&wt(o)}),this.readback(e,i)}renderLayer(e,i,n,o){if(!this.adj||!this.srcW)return null;const r=wt(o.rect??{x:0,y:0,w:i,h:n});this.wantSrcMap=!!o.sourceAlpha||!!o.matte;const l=this.process(r.w,r.h);this.wantSrcMap=!1;const a=this.layerTarget(`layer-${e}`,i,n);this.layerSeed=o.seed;const s=o.window;if(s){const u=Math.max(0,Math.floor(s.x*i)-2),c=Math.min(i,Math.ceil((s.x+s.w)*i)+2),x=Math.max(0,Math.floor((s.y??0)*n)-2),y=Math.min(n,Math.ceil(((s.y??0)+(s.h??1))*n)+2);this.layerClip={t:a,x:u,y:n-y,w:Math.max(0,c-u),h:Math.max(0,y-x)}}this.layerOut=this.layerDI;try{this.finalPass(l,a,i,n,{flipY:!1,bypass:!1,seed:o.seed,rect:r,transparent:e==="top"||e==="win"})}finally{this.layerClip=null,this.layerOut=!1}return o.sourceAlpha&&this.srcMap?this.cutByAlpha(a,r,i,n):o.matte?this.srcMap&&this.matteLayer>=0?this.cutByMatte(a,r,i,n,o.matte===!0?null:o.matte,e==="win"?"layer-matte-win":"layer-matte"):null:a}cutByMatte(e,i,n,o,r,l="layer-matte"){const a=this.gl,s=this.matteCutProg??=this.program(h2),u=this.layerTarget(l,n,o);a.useProgram(s.prog),this.tlUniforms(s,this.layerDI),this.bindTex(0,e.tex),this.bindTex(2,this.srcMap.tex),this.bindTex(15,this.maskTex,a.TEXTURE_2D_ARRAY),a.uniform1i(this.u(s,"u_layer"),0),a.uniform1i(this.u(s,"u_srcMap"),2),a.uniform1i(this.u(s,"u_masks"),15),a.uniform1f(this.u(s,"u_index"),this.matteLayer);const c=this.hdrStage==="gain",x=c?[0,0,0]:r?.color??[1,1,1];a.uniform4f(this.u(s,"u_fill"),x[0],x[1],x[2],r?.fill??0),a.uniform1f(this.u(s,"u_gain"),c?1:r?.gain??1),a.uniform1f(this.u(s,"u_opacity"),r?.opacity??1);const y=r?.blocks,h=y?b2(y.cols,y.rows,n,o):null;a.uniform3f(this.u(s,"u_blocks"),h?.cols??0,h?.rows??0,y?.threshold??.35);const d=r?.outline,m=c?[0,0,0]:d?.color??[1,1,1];a.uniform4f(this.u(s,"u_line"),m[0],m[1],m[2],d?Math.max(1,d.width*o/1080):0),a.uniform1f(this.u(s,"u_hollow"),d?.hollow?1:0);const g=r?.glow,b=c?[0,0,0]:g?.color??[1,1,1];a.uniform4f(this.u(s,"u_glow"),b[0],b[1],b[2],g?Math.max(1,g.radius*o/1080):0),a.uniform1f(this.u(s,"u_glowK"),g?.strength??1);const _=this.adj?.maskWindow??{x:0,y:0,width:1,height:1};return a.uniform4f(this.u(s,"u_maskCrop"),_.x,_.y,_.width,_.height),a.uniform2f(this.u(s,"u_size"),n,o),a.uniform4f(this.u(s,"u_rect"),i.x,o-i.y-i.h,i.w,i.h),this.drawTo(u,n,o),a.activeTexture(a.TEXTURE0),u}cutByAlpha(e,i,n,o){const r=this.gl,l=this.alphaProg??=this.program(y2),a=this.layerTarget("layer-alpha",n,o);return r.useProgram(l.prog),this.bindTex(0,e.tex),this.bindTex(1,this.srcTex),this.bindTex(2,this.srcMap.tex),r.uniform1i(this.u(l,"u_layer"),0),r.uniform1i(this.u(l,"u_src"),1),r.uniform1i(this.u(l,"u_srcMap"),2),r.uniform2f(this.u(l,"u_size"),n,o),r.uniform4f(this.u(l,"u_rect"),i.x,o-i.y-i.h,i.w,i.h),this.drawTo(a,n,o),a}stackLayer(e,i,n,o,r,l,a="stacked",s,u=!1,c){const x=this.gl,y=this.stackProg??=this.program(x2),h=this.layerTarget(a,n,o);x.useProgram(y.prog),this.tlUniforms(y,this.layerDI),this.bindTex(0,e?.tex??this.blackTex),this.bindTex(1,i.tex),x.uniform1i(this.u(y,"u_base"),0),x.uniform1i(this.u(y,"u_top"),1),x.uniform1i(this.u(y,"u_hasBase"),e?1:0),x.uniform2f(this.u(y,"u_size"),n,o),x.uniform2f(this.u(y,"u_offset"),r.x*n,r.y*o),x.uniform1f(this.u(y,"u_scale"),r.scale),x.uniform1f(this.u(y,"u_rot"),r.rotation*Math.PI/180),x.uniform1f(this.u(y,"u_opacity"),Math.min(1,Math.max(0,r.opacity))),x.uniform1i(this.u(y,"u_screen"),l==="screen"?1:0),x.uniform1i(this.u(y,"u_black"),u==="white"?2:u?1:0),this.bindTex(2,c?.t.tex??this.blackTex),x.uniform1i(this.u(y,"u_win"),2),x.uniform1i(this.u(y,"u_winMode"),c?c.outside?2:1:0),x.uniform2f(this.u(y,"u_winOffset"),(c?.xf.x??0)*n,(c?.xf.y??0)*o),x.uniform1f(this.u(y,"u_winScale"),c?.xf.scale??1),x.uniform1f(this.u(y,"u_winRot"),(c?.xf.rotation??0)*Math.PI/180);const d=s?.y??0,m=s?.h??1;return x.uniform4f(this.u(y,"u_crop"),s?Math.round(s.x*n)/n:0,s?Math.round((s.x+s.w)*n)/n:1,Math.round(d*o)/o,Math.round((d+m)*o)/o),this.drawTo(h,n,o),h}compositeTo(e,i,n,o,r,l,a,s,u=.5,c,x=!1){const y=this.gl,h=this.transition??=this.program(u2);y.useProgram(h.prog),this.tlUniforms(h,x),this.bindTex(0,i.tex),this.bindTex(1,n.tex),y.uniform1i(this.u(h,"u_a"),0),y.uniform1i(this.u(h,"u_b"),1),y.uniform1f(this.u(h,"u_p"),r),y.uniform1i(this.u(h,"u_type"),o),y.uniform1f(this.u(h,"u_aspect"),l/a),y.uniform1f(this.u(h,"u_strength"),u),y.uniform1i(this.u(h,"u_flipY"),s?1:0);const d=this.hdrStage==="gain";y.uniform1f(this.u(h,"u_light"),d?0:1),c&&(y.uniform4fv(this.u(h,"u_eOut"),c.out),y.uniform2fv(this.u(h,"u_eOutS"),c.outStretch),y.uniform4fv(this.u(h,"u_eIn"),c.in),y.uniform2fv(this.u(h,"u_eInS"),c.inStretch),y.uniform4fv(this.u(h,"u_eMove"),c.move),y.uniform4fv(this.u(h,"u_eMix"),c.mix),y.uniform4fv(this.u(h,"u_eMix2"),c.mix2),y.uniform3fv(this.u(h,"u_eMixCol"),d?[0,0,0]:c.mixColor),y.uniform2fv(this.u(h,"u_eFlash"),c.flash),y.uniform3fv(this.u(h,"u_eFlashCol"),d?[0,0,0]:c.flashColor),y.uniform3fv(this.u(h,"u_eLeak"),c.leak),y.uniform3fv(this.u(h,"u_eLeakCol"),d?[0,0,0]:c.leakColor),y.uniform3fv(this.u(h,"u_eGlitch"),c.glitch),y.uniform3fv(this.u(h,"u_eEcho"),c.echo),y.uniform4fv(this.u(h,"u_eLiquid"),c.liquid),y.uniform2fv(this.u(h,"u_eLiquidKey"),c.liquidKey),y.uniform3fv(this.u(h,"u_eBg"),d?[0,0,0]:c.background)),this.drawTo(e,l,a)}place(e,i,n,o,r,l){const a=this.gl,s=this.placeProg??=this.program(c2);a.useProgram(s.prog),this.bindTex(0,e.tex),a.uniform1i(this.u(s,"u_layer"),0),a.uniform2f(this.u(s,"u_size"),n,o),a.uniform2f(this.u(s,"u_offset"),r.x*n,r.y*o),a.uniform1f(this.u(s,"u_scale"),r.scale),a.uniform1f(this.u(s,"u_rot"),r.rotation*Math.PI/180),a.uniform1f(this.u(s,"u_opacity"),Math.min(1,Math.max(0,r.opacity))),a.uniform1i(this.u(s,"u_flipY"),l?1:0),this.drawTo(i,n,o)}placeLayer(e,i,n,o,r){const l=this.layerTarget(`placed-${i}`,n,o);return this.place(e,l,n,o,r,!1),l}placeToCanvas(e,i,n,o){this.sizeCanvas(i,n),this.place(e,null,i,n,o,!1)}placeToPixels(e,i,n,o){const r=this.target("export",i,n,!1);return this.place(e,r,i,n,o,!0),this.readback(i,n)}compositeLayer(e,i,n,o,r,l,a,s){const u=this.layerTarget("composed",r,l);return this.compositeTo(u,e,i,n,o,r,l,!1,a,s,this.layerDI),u}drawOver(e,i,n,o,r="under"){const l=this.gl,a=this.overlayProg??=this.program(Ta),s=this.layerTarget(r,n,o);return this.overlayTex??=this.texture2d(),l.bindTexture(l.TEXTURE_2D,this.overlayTex),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,i),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),l.useProgram(a.prog),this.bindTex(0,e?.tex??this.blackTex),this.bindTex(1,this.overlayTex),l.uniform1i(this.u(a,"u_frame"),0),l.uniform1i(this.u(a,"u_over"),1),l.uniform1i(this.u(a,"u_hasFrame"),e?1:0),l.uniform1i(this.u(a,"u_hasOver"),1),l.uniform1i(this.u(a,"u_flipY"),0),l.uniform1i(this.u(a,"u_gainPlane"),this.hdrStage==="gain"?1:0),this.tlUniforms(a,this.layerDI),l.uniform1i(this.u(a,"u_present"),0),l.uniform1i(this.u(a,"u_invert"),0),this.drawTo(s,n,o),s}present(e,i,n,o,r){const l=this.gl,a=this.overlayProg??=this.program(Ta),s=r==="pixels"?this.target("export",n,o,!1):null;return i&&(this.overlayTex??=this.texture2d(),l.bindTexture(l.TEXTURE_2D,this.overlayTex),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,i),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)),l.useProgram(a.prog),this.bindTex(0,e?.tex??this.blackTex),this.bindTex(1,i&&this.overlayTex?this.overlayTex:this.blackTex),l.uniform1i(this.u(a,"u_frame"),0),l.uniform1i(this.u(a,"u_over"),1),l.uniform1i(this.u(a,"u_hasFrame"),e?1:0),l.uniform1i(this.u(a,"u_hasOver"),i?1:0),l.uniform1i(this.u(a,"u_flipY"),r==="pixels"?1:0),l.uniform1i(this.u(a,"u_gainPlane"),this.hdrStage==="gain"?1:0),this.tlUniforms(a,this.layerDI&&!!e),l.uniform1i(this.u(a,"u_present"),1),l.uniform1i(this.u(a,"u_invert"),Number(this.invertFrame)),l.uniform1f(this.u(a,"u_ditherLsb"),this.deepOut?1/1023:1/255),l.uniform1f(this.u(a,"u_seed"),this.layerSeed%997),r==="canvas"?(this.sizeCanvas(n,o),this.drawTo(null,n,o),null):(this.drawTo(s,n,o),this.readback(n,o))}compositeToCanvas(e,i,n,o,r,l,a,s){this.sizeCanvas(r,l),this.compositeTo(null,e,i,n,o,r,l,!1,a,s)}compositeToPixels(e,i,n,o,r,l,a,s){const u=this.target("export",r,l,!1);return this.compositeTo(u,e,i,n,o,r,l,!0,a,s),this.readback(r,l)}dispose(){const e=this.gl;for(const i of this.targets.values())e.deleteTexture(i.tex),e.deleteFramebuffer(i.fb);this.targets.clear(),this.flareKey="",this.nd=null,this.flowSlots=[],this.mbOut="";for(const i of this.nodeCurves.values())e.deleteTexture(i.tex);this.nodeCurves.clear(),this.sharpTex&&e.deleteTexture(this.sharpTex),this.sharpTex=null,this.sharpImage=null,this.sharpFor=-1}destroy(){this.dispose(),this.readbackBuf=null,this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}function ox(t){const[e,i,n,o,r,l,a,s,u]=t,c=r*u-l*s,x=-(o*u-l*a),y=o*s-r*a,h=e*c+i*x+n*y;if(Math.abs(h)<1e-12)return null;const d=1/h;return[c,-(i*u-n*s),i*l-n*r,x,e*u-n*a,-(e*l-n*o),y,-(e*s-i*a),e*r-i*o].map(m=>m*d)}function ax(t,e,i,n={}){const o=n.crop===!1?{x:0,y:0,width:1,height:1}:To(t),r=t.rotation*Math.PI/180,l=Math.cos(r),a=Math.sin(r),s=Mo(t),u=s?ox(s1(t,e,i)):null,c=s?Oi(t,e,i):null,x=s?(t.transformDistortion??0)/100*2.5:0,y=s?l1(t,e,i):1,h=e/2,d=i/2,m=Math.hypot(h,d),g=(_,w)=>{let v=_,k=w;if(u){const A=u[6]*_+u[7]*w+u[8];if(A<1e-6)return{x:-1e6,y:-1e6};v=(u[0]*_+u[1]*w+u[2])/A,k=(u[3]*_+u[4]*w+u[5])/A}if(y>1&&(v=h+(v-h)/y,k=d+(k-d)/y),c&&c.amount!==0){const{lp:A,amount:S}=c,R=v-h,E=k-d,z=Math.hypot(R,E);if(z>1e-6){const N=z/c.unit,I=N*N,V=r1(A,N);if(1+((A.ptLens?4*A.k1*I*N+3*A.k2*I+2*A.k3*N+(1-A.k1-A.k2-A.k3):1+3*A.k1*I+5*A.k2*I*I+7*A.k3*I*I*I)-1)*S<=0)return{x:-1e6,y:-1e6};const O=(N+(V-N)*S)/N;v=h+R*O,k=d+E*O}}if(x!==0){let A=v-h,S=k-d,R=(A*A+S*S)/(m*m);const E=x<0?-1/(3*x):1/0;if(R>E*1.3225)return{x:-1e6,y:-1e6};if(R>E){const N=Math.sqrt(E/R);A*=N,S*=N,R=E}const z=1+x*R;v=h+A*z,k=d+S*z}return{x:v,y:k}},b=ko(e,i,t.rotation);return(_,w)=>{const v=(o.x+_*o.width-.5)*b.w,k=(o.y+w*o.height-.5)*b.h;let A=(l*v-a*k)/e+.5,S=(a*v+l*k)/i+.5;if(t.flipHorizontal&&(A=1-A),t.flipVertical&&(S=1-S),!s)return{x:A,y:S};const R=g(A*e,S*i);return{x:R.x/e,y:R.y/i}}}function rx(t,e,i,n){if(!e.rotation&&!e.flipHorizontal&&!e.flipVertical&&!Mo(e))return t;const o=ax(e,i,n,{crop:!1}),r=(l,a)=>{const u=o(l,a),c=o(l+.001,a),x=Math.hypot((c.x-u.x)*i,(c.y-u.y)*n)/(.001*i),y=Math.atan2((c.y-u.y)*n,(c.x-u.x)*i)*180/Math.PI;return{p:u,scale:x,turn:y}};return t.map(l=>({...l,subMasks:l.subMasks.map(a=>{if(a.type==="radial"){const y=a.parameters,h=r(y.centerX,y.centerY);return{...a,parameters:{...y,centerX:h.p.x,centerY:h.p.y,radiusX:y.radiusX*h.scale,radiusY:y.radiusY*h.scale,rotation:y.rotation+h.turn}}}if(a.type==="linear"){const y=a.parameters,h=o(y.startX,y.startY),d=o(y.endX,y.endY),m=r((y.startX+y.endX)/2,(y.startY+y.endY)/2);return{...a,parameters:{startX:h.x,startY:h.y,endX:d.x,endY:d.y,range:y.range*m.scale}}}if(a.type==="polygon"){const y=a.parameters,h=[];for(let d=0;d+1<y.points.length;d+=2){const m=o(y.points[d],y.points[d+1]);h.push(m.x,m.y)}return{...a,parameters:{...y,points:h}}}if(a.type==="brush"){const y=a.parameters;return{...a,parameters:{lines:y.lines.map(h=>{const d=[];for(let g=0;g+1<h.points.length;g+=2){const b=o(h.points[g],h.points[g+1]);d.push(b.x,b.y)}const m=h.points.length>=2?r(h.points[0],h.points[1]):{scale:1};return{...h,size:h.size*m.scale,points:d}})}}}const s=a.parameters;if(!s.box)return a;const u=[o(s.box[0],s.box[1]),o(s.box[2],s.box[1]),o(s.box[0],s.box[3]),o(s.box[2],s.box[3])],c=u.map(y=>y.x),x=u.map(y=>y.y);return{...a,parameters:{...s,box:[Math.min(...c),Math.min(...x),Math.max(...c),Math.max(...x)]}}})}))}var Vn;(function(t){t[t.Audio=1]="Audio",t[t.Cache=2]="Cache",t[t.Config=3]="Config",t[t.Data=4]="Data",t[t.LocalData=5]="LocalData",t[t.Document=6]="Document",t[t.Download=7]="Download",t[t.Picture=8]="Picture",t[t.Public=9]="Public",t[t.Video=10]="Video",t[t.Resource=11]="Resource",t[t.Temp=12]="Temp",t[t.AppConfig=13]="AppConfig",t[t.AppData=14]="AppData",t[t.AppLocalData=15]="AppLocalData",t[t.AppCache=16]="AppCache",t[t.AppLog=17]="AppLog",t[t.Desktop=18]="Desktop",t[t.Executable=19]="Executable",t[t.Font=20]="Font",t[t.Home=21]="Home",t[t.Runtime=22]="Runtime",t[t.Template=23]="Template"})(Vn||(Vn={}));async function sx(){return C("plugin:path|resolve_directory",{directory:Vn.AppData})}async function lx(...t){return C("plugin:path|join",{paths:t})}const ux=.15,cx=384,xx=6,Xt=(t,e,i)=>{const n=Math.min(1,Math.max(0,(i-t)/(e-t)));return n*n*(3-2*n)};function Je(t,e,i,n){const o=new Float32Array(e*i),r=new Float32Array(e*i);for(let l=0;l<i;l++){let a=0,s=0;for(let u=0;u<=Math.min(e-1,n);u++)a+=t[l*e+u],s++;for(let u=0;u<e;u++){o[l*e+u]=a/s;const c=u+n+1,x=u-n;c<e&&(a+=t[l*e+c],s++),x>=0&&(a-=t[l*e+x],s--)}}for(let l=0;l<e;l++){let a=0,s=0;for(let u=0;u<=Math.min(i-1,n);u++)a+=o[u*e+l],s++;for(let u=0;u<i;u++){r[u*e+l]=a/s;const c=u+n+1,x=u-n;c<i&&(a+=o[c*e+l],s++),x>=0&&(a-=o[x*e+l],s--)}}return r}function u1(t,e,i,n,o,r){const l=i*n,a=new Float32Array(l),s=new Float32Array(l);for(let _=0;_<l;_++)a[_]=t[_]*e[_],s[_]=t[_]*t[_];const u=Je(t,i,n,o),c=Je(e,i,n,o),x=Je(a,i,n,o),y=Je(s,i,n,o),h=new Float32Array(l),d=new Float32Array(l);for(let _=0;_<l;_++){const w=y[_]-u[_]*u[_];h[_]=(x[_]-u[_]*c[_])/(w+r),d[_]=c[_]-h[_]*u[_]}const m=Je(h,i,n,o),g=Je(d,i,n,o),b=new Float32Array(l);for(let _=0;_<l;_++)b[_]=Math.min(1,Math.max(0,m[_]*t[_]+g[_]));return b}function c1(t,e,i){const n=new Float32Array(e*i);for(let o=0;o<e*i;o++)n[o]=(.2126*t[o*4]+.7152*t[o*4+1]+.0722*t[o*4+2])/255;return n}function ot(t,e,i){if(t.w===e&&t.h===i)return t.data.slice();const n=new Float32Array(e*i);for(let o=0;o<i;o++){const r=Math.min(t.h-1,Math.max(0,(o+.5)*t.h/i-.5)),l=Math.floor(r),a=Math.min(t.h-1,l+1),s=r-l;for(let u=0;u<e;u++){const c=Math.min(t.w-1,Math.max(0,(u+.5)*t.w/e-.5)),x=Math.floor(c),y=Math.min(t.w-1,x+1),h=c-x,d=t.data[l*t.w+x]+(t.data[l*t.w+y]-t.data[l*t.w+x])*h,m=t.data[a*t.w+x]+(t.data[a*t.w+y]-t.data[a*t.w+x])*h;n[o*e+u]=d+(m-d)*s}}return n}function x1(t){const{rgba:e,w:i,h:n}=t,o={w:i,h:n,data:new Float32Array(i*n)};if(!(t.skyScore>=ux)||i<4||n<4)return o;const r=Math.min(1,cx/Math.max(i,n)),l=Math.max(4,Math.round(i*r)),a=Math.max(4,Math.round(n*r)),s=new Float32Array(l*a),u=new Float32Array(l*a),c=new Float32Array(l*a);for(let T=0;T<a;T++)for(let L=0;L<l;L++){const j=Math.floor(L*i/l),ne=Math.max(j+1,Math.floor((L+1)*i/l)),J=Math.floor(T*n/a),oe=Math.max(J+1,Math.floor((T+1)*n/a));let Ce=0,we=0,Pe=0,st=0;for(let Fe=J;Fe<oe;Fe++)for(let Bi=j;Bi<ne;Bi++){const qi=(Fe*i+Bi)*4;Ce+=e[qi],we+=e[qi+1],Pe+=e[qi+2],st++}const Dt=T*l+L;s[Dt]=Ce/st/255,u[Dt]=we/st/255,c[Dt]=Pe/st/255}const x=t.exclude?ot(t.exclude,l,a):null,y=new Float32Array(l*a);for(let T=0;T<a;T++)for(let L=0;L<l;L++){const j=T*l+L;let ne=0;for(const[J,oe]of[[1,0],[-1,0],[0,1],[0,-1]]){const Ce=Math.min(l-1,Math.max(0,L+J)),Pe=Math.min(a-1,Math.max(0,T+oe))*l+Ce;ne+=Math.abs(s[j]-s[Pe])+Math.abs(u[j]-u[Pe])+Math.abs(c[j]-c[Pe])}y[j]=ne/4}const h=Je(y,l,a,1),d=new Uint8Array(l*a);for(let T=0;T<l*a;T++){if(x&&x[T]>.3||h[T]>.12)continue;const L=.2126*s[T]+.7152*u[T]+.0722*c[T],j=Math.max(s[T],u[T],c[T]),ne=j>0?(j-Math.min(s[T],u[T],c[T]))/j:0,J=c[T]>s[T]+.02&&c[T]>=u[T]-.04&&L>.18,oe=L>.45&&ne<.22&&c[T]>=s[T]-.03;(J||oe)&&(d[T]=1)}const m=new Uint8Array(l*a),g=[],b=Math.max(1,Math.round(a*.03));for(let T=0;T<b;T++)for(let L=0;L<l;L++){const j=T*l+L;d[j]&&!m[j]&&(m[j]=1,g.push(j))}for(;g.length;){const T=g.pop(),L=T%l,j=(T-L)/l,ne=[L>0?T-1:-1,L<l-1?T+1:-1,j>0?T-l:-1,j<a-1?T+l:-1];for(const J of ne)J>=0&&d[J]&&!m[J]&&(m[J]=1,g.push(J))}let _=0,w=0,v=0,k=0,A=0;for(let T=0;T<l*a;T++)m[T]&&(_++,w+=s[T],v+=u[T],k+=c[T],A=Math.max(A,Math.floor(T/l)));if(_<l*a*.002)return o;w/=_,v/=_,k/=_;const S=new Uint8Array(l*a);for(let T=0;T<l*a;T++){if(!d[T]||m[T]||S[T]||Math.floor(T/l)>A)continue;const L=[T];S[T]=1;let j=0,ne=0,J=0;for(let Ce=0;Ce<L.length;Ce++){const we=L[Ce];j+=s[we],ne+=u[we],J+=c[we];const Pe=we%l,st=(we-Pe)/l,Dt=[Pe>0?we-1:-1,Pe<l-1?we+1:-1,st>0?we-l:-1,st<a-1?we+l:-1];for(const Fe of Dt)Fe>=0&&d[Fe]&&!m[Fe]&&!S[Fe]&&(S[Fe]=1,L.push(Fe))}if(Math.hypot(j/L.length-w,ne/L.length-v,J/L.length-k)<.12)for(const Ce of L)m[Ce]=2}const R=new Uint8Array(l*a);for(let T=0;T<a;T++)for(let L=0;L<l;L++){const j=T*l+L;(L===0||L===l-1||T===a-1)&&!m[j]&&!R[j]&&(R[j]=1,g.push(j))}for(;g.length;){const T=g.pop(),L=T%l,j=(T-L)/l,ne=[L>0?T-1:-1,L<l-1?T+1:-1,j>0?T-l:-1,j<a-1?T+l:-1];for(const J of ne)J>=0&&!m[J]&&!R[J]&&(R[J]=1,g.push(J))}for(let T=0;T<l*a;T++)!m[T]&&!R[T]&&!(x&&x[T]>.3)&&(m[T]=3);const E=yx(s,u,c,m),z=new Uint8Array(l*a),N=new Uint8Array(l*a),I=[];for(let T=0;T<l*a;T++)m[T]&&I.push(T);for(let T=0;T<I.length;T++){const L=I[T];if(N[L]>=xx)continue;const j=L%l,ne=(L-j)/l,J=[j>0?L-1:-1,j<l-1?L+1:-1,ne>0?L-l:-1,ne<a-1?L+l:-1];for(const oe of J)oe<0||m[oe]||z[oe]||Math.floor(oe/l)>A||x&&x[oe]>.3||h[oe]>.3||Oa(E,s[oe],u[oe],c[oe])<.5||(z[oe]=1,N[oe]=N[L]+1,I.push(oe))}const V=new Float32Array(l*a),$=new Float32Array(l*a);for(let T=0;T<l*a;T++)V[T]=m[T]?1:0,$[T]=m[T]||z[T]?1:0;const O=hx($,l,a,2),Q=ot({w:l,h:a,data:V},i,n),H=ot({w:l,h:a,data:O},i,n),K=t.exclude?ot(t.exclude,i,n):null,ee=new Float32Array(i*n);for(let T=0;T<i*n;T++){if(H[T]<=0||K&&K[T]>.5)continue;const L=Oa(E,e[T*4]/255,e[T*4+1]/255,e[T*4+2]/255);ee[T]=Math.max(L*Xt(0,1,H[T]),Xt(.85,1,Q[T])*.9)}const ie=c1(e,i,n),le=u1(ie,ee,i,n,Math.max(2,Math.round(Math.max(i,n)/400)),.002);for(let T=0;T<i*n;T++){let L=Xt(.15,.85,le[T]);K&&(L*=1-K[T]),le[T]=L}return{w:i,h:n,data:le}}function yx(t,e,i,n){const o=[new Float64Array(7),new Float64Array(7)];for(let l=0;l<n.length;l++){if(!n[l])continue;const a=.2126*t[l]+.7152*e[l]+.0722*i[l],s=t[l]-a,u=i[l]-a,c=u>.05?0:1,x=o[c];x[0]++,x[1]+=a,x[2]+=s,x[3]+=u,x[4]+=a*a,x[5]+=s*s,x[6]+=u*u}const r=[];for(const l of o){if(l[0]<8)continue;const a=l[0],s=l[1]/a,u=l[2]/a,c=l[3]/a,x=Math.sqrt(Math.max(0,l[4]/a-s*s)),y=Math.sqrt(Math.max(0,(l[5]/a-u*u+l[6]/a-c*c)/2));r.push({y:s,cr:u,cb:c,sy:Math.min(Math.max(x,.08),.2),sc:Math.min(Math.max(y,.02),.04)})}return r}function Oa(t,e,i,n){const o=.2126*e+.7152*i+.0722*n,r=e-o,l=n-o,[a,s=a]=t;if(!a)return 0;const u=[s.y-a.y,s.cr-a.cr,s.cb-a.cb],c=u[0]*u[0]+u[1]*u[1]+u[2]*u[2],x=c>1e-9?Math.min(1,Math.max(0,((o-a.y)*u[0]+(r-a.cr)*u[1]+(l-a.cb)*u[2])/c)):0,y=a.sy+(s.sy-a.sy)*x,h=a.sc+(s.sc-a.sc)*x,d=(o-(a.y+u[0]*x))/(2.5*y),m=Math.hypot(r-(a.cr+u[1]*x),l-(a.cb+u[2]*x))/(2*h);return Xt(.15,.6,Math.exp(-.5*(d*d+m*m)))}function hx(t,e,i,n){const o=new Float32Array(e*i),r=new Float32Array(e*i);for(let l=0;l<i;l++)for(let a=0;a<e;a++){let s=0;for(let u=Math.max(0,a-n);u<=Math.min(e-1,a+n);u++)s=Math.max(s,t[l*e+u]);o[l*e+a]=s}for(let l=0;l<i;l++)for(let a=0;a<e;a++){let s=0;for(let u=Math.max(0,l-n);u<=Math.min(i-1,l+n);u++)s=Math.max(s,o[u*e+a]);r[l*e+a]=s}return r}var Ia;(function(t){t.WINDOW_RESIZED="tauri://resize",t.WINDOW_MOVED="tauri://move",t.WINDOW_CLOSE_REQUESTED="tauri://close-requested",t.WINDOW_DESTROYED="tauri://destroyed",t.WINDOW_FOCUS="tauri://focus",t.WINDOW_BLUR="tauri://blur",t.WINDOW_SCALE_FACTOR_CHANGED="tauri://scale-change",t.WINDOW_THEME_CHANGED="tauri://theme-changed",t.WINDOW_CREATED="tauri://window-created",t.WINDOW_SUSPENDED="tauri://suspended",t.WINDOW_RESUMED="tauri://resumed",t.WEBVIEW_CREATED="tauri://webview-created",t.DRAG_ENTER="tauri://drag-enter",t.DRAG_OVER="tauri://drag-over",t.DRAG_DROP="tauri://drag-drop",t.DRAG_LEAVE="tauri://drag-leave"})(Ia||(Ia={}));const dx=12,ja=8,mx=6,fx=6,px=48,gx=24,y1=Me(()=>({made:{},jobs:{},errors:{}})),vx=t=>({dir:t.dir,duration:t.duration,w:t.w,h:t.h,frames:new Map(Object.entries(t.frames).map(([e,i])=>[Number(e),i]))}),Ba=t=>{const e=[...t].sort((n,o)=>n-o),i=e.length>>1;return e.length%2?e[i]:(e[i-1]+e[i])/2};function bx(t,e,i=fx){const n=[],o=[];for(let l=e-i;l<=e+i;l++){const a=t.get(l);a&&(n.push(a.lo),o.push(a.hi))}if(!n.length)return{lo:0,hi:1};const r=Ba(n);return{lo:r,hi:Math.max(Ba(o),r+1e-6)}}function _x(t,e,i,n=new Float32Array(t.length)){const o=e.hi-e.lo,r=1/Math.max(i.hi-i.lo,1e-6);for(let l=0;l<t.length;l++){const a=e.hi-t[l]/65535*o,s=(i.hi-a)*r;n[l]=s<0?0:s>1?1:s}return n}function wx(t){if(t.length===1)return t[0];const e=new Float32Array(t[0].length);if(t.length===2){for(let r=0;r<e.length;r++)e[r]=(t[0][r]+t[1][r])/2;return e}const[i,n,o]=t;for(let r=0;r<e.length;r++){const l=i[r],a=n[r],s=o[r];e[r]=Math.max(Math.min(l,a),Math.min(Math.max(l,a),s))}return e}const Yn=new Map;function kx(t){let e=Yn.get(t);return e||(e=C("video_depth_status",{path:t,start:0,end:1e6,photo:ft(t)}).then(i=>{const n=vx(i);return y1.setState(o=>({made:{...o.made,[t]:n}})),h1(t),n}).catch(()=>null),Yn.set(t,e)),e}const Sx=t=>{const e=y1.getState().made[t];return!e&&!Yn.has(t)&&kx(t),e},h1=t=>ft(t)?fs():yo(),Et=new Map,dn=new Map,Kn=new Map,dt=(t,e)=>`${t}|${e}`,Mx=(t,e)=>`${t}/d${String(e).padStart(5,"0")}.u16`;function Ao(t,e,i,n){t.delete(e),t.set(e,i),t.size>n&&t.delete(t.keys().next().value)}function qa(t,e,i){const n=dt(e.dir,i),o=Et.get(n);if(o)return Promise.resolve(o);let r=dn.get(n);return r||(r=fetch(wo(Mx(e.dir,i))).then(l=>l.ok?l.arrayBuffer():Promise.reject(new Error(`depth ${i}: ${l.status}`))).then(l=>{const a=new Uint16Array(l);return a.length!==e.w*e.h?null:(Ao(Et,n,a,px),h1(t),a)}).catch(()=>null).finally(()=>dn.delete(n)),dn.set(n,r)),r}function Vt(t,e){const i=dt(t.dir,e),n=Kn.get(i);if(n)return n;const o=[e-1,e,e+1].filter(s=>t.frames.has(s));if(!o.includes(e)||o.some(s=>!Et.has(dt(t.dir,s))))return null;const r=bx(t.frames,e),l=o.map(s=>_x(Et.get(dt(t.dir,s)),t.frames.get(s),r)),a={w:t.w,h:t.h,data:wx(l)};return Ao(Kn,i,a,gx),a}const Tx=(t,e,i)=>[e-1,e,i,i+1,i+2].filter(n=>n>=0&&t.frames.has(n));function Ax(t){const e=Math.max(0,t*dx),i=Math.floor(e+1e-6),n=Math.round((e-i)*ja)/ja;return n>=1?{k0:i+1,k1:i+2,w:0}:{k0:i,k1:i+1,w:n}}function d1(t,e){const i=t.photo;if(!i)return null;const n=Sx(i);if(!n)return null;if(ft(i))return n.frames.has(0)?(Et.has(dt(n.dir,0))||qa(i,n,0),Vt(n,0)?{made:n,k0:0,k1:0,w:0}:null):null;if(t.at===void 0)return null;const{k0:o,k1:r,w:l}=Ax(t.at);for(const c of Tx(n,o,r))Et.has(dt(n.dir,c))||qa(i,n,c);const a=n.frames.has(o)&&Vt(n,o),s=l>0&&n.frames.has(r)&&Vt(n,r);if(a&&s)return{made:n,k0:o,k1:r,w:l};if(a&&(l===0||!n.frames.has(r)))return{made:n,k0:o,k1:o,w:0};if(s&&!n.frames.has(o))return{made:n,k0:r,k1:r,w:0};if(!e)return null;const u=l<.5?o:r;for(let c=0;c<=mx;c++)for(const x of c?[u-c,u+c]:[u])if(x>=0&&n.frames.has(x)&&Kn.has(dt(n.dir,x)))return{made:n,k0:x,k1:x,w:0};return null}const Wa=new Map;function $x(t,e=!0){const i=d1(t,e);if(!i)return null;const n=Vt(i.made,i.k0);if(!i.w)return n;const o=`${i.made.dir}|${i.k0}|${i.w}`;let r=Wa.get(o);if(!r){const l=Vt(i.made,i.k1),a=new Float32Array(n.data.length);for(let s=0;s<a.length;s++)a[s]=n.data[s]+(l.data[s]-n.data[s])*i.w;r={w:n.w,h:n.h,data:a},Ao(Wa,o,r,8)}return r}function Rx(t){const e=d1(t,!0);return e?`d${e.k0}:${e.k1}:${e.w}`:"none"}const m1=12,Ha=8,Ex=6,Lx=64,f1=Me(()=>({made:{},jobs:{},errors:{}})),Dx=t=>({dir:t.dir,duration:t.duration,frames:new Map(Object.entries(t.frames).map(([e,i])=>[Number(e),i]))});function p1(t,e=m1){const i=Math.max(0,t*e),n=Math.floor(i+1e-6),o=Math.round((i-n)*Ha)/Ha;return o>=1?{k0:n+1,k1:n+2,w:0}:{k0:n,k1:n+1,w:o}}function Gx(t,e,i,n,o=m1){const{k0:r,k1:l,w:a}=p1(t,o),s=e(r)&&i(r),u=a>0&&e(l)&&i(l);if(s&&u)return{k0:r,k1:l,w:a};if(s&&(a===0||!e(l)))return{k0:r,k1:r,w:0};if(u&&!e(r))return{k0:l,k1:l,w:0};if(!n)return null;const c=a<.5?r:l;for(let x=0;x<=Ex;x++)for(const y of x?[c-x,c+x]:[c])if(y>=0&&e(y)&&i(y))return{k0:y,k1:y,w:0};return null}const Cx=.8;function Px(t,e){if(t.w!==e.w||t.h!==e.h)return 0;let i=0,n=0;for(let o=0;o<t.data.length;o+=4){const r=t.data[o]>.5,l=e.data[o]>.5;r&&l&&i++,(r||l)&&n++}return n?i/n:1}const Fx=(t,e)=>Px(t,e)>=Cx;function Nx(t,e,i){if(i<=0)return t;if(t.w!==e.w||t.h!==e.h)return i<.5?t:e;const n=new Float32Array(t.data.length);for(let o=0;o<n.length;o++)n[o]=t.data[o]+(e.data[o]-t.data[o])*i;return{w:t.w,h:t.h,data:n}}const Jn=new Map;function zx(t){let e=Jn.get(t);return e||(e=C("video_masks_status",{path:t,start:0,end:1e6}).then(i=>{const n=Dx(i);return f1.setState(o=>({made:{...o.made,[t]:n}})),yo(),n}).catch(()=>null),Jn.set(t,e)),e}const Ox=t=>{const e=f1.getState().made[t];return!e&&!Jn.has(t)&&zx(t),e},Ix=(t,e)=>t==="ai-subject"&&e.people?"people":t,jx=2,g1=t=>`${t==="people"?"people":t==="ai-subject"?"subject":t==="ai-foreground"?"fg":"sky"}-${jx}.png`,Ii=(t,e)=>`${t}/f${String(e).padStart(5,"0")}`,Ee=new Map,mn=new Map,Tt=(t,e,i)=>`${t}|${e}|${i}`,Bx=t=>t?t.data.reduce((e,i)=>e+i,0)/t.data.length:0;function qx(t,e){Ee.delete(t),Ee.set(t,e),Ee.size>Lx&&Ee.delete(Ee.keys().next().value)}function Wx(t){const e=document.createElement("canvas");e.width=t.w,e.height=t.h;const i=e.getContext("2d"),n=i.createImageData(t.w,t.h);for(let o=0;o<t.data.length;o++)n.data[o*4]=n.data[o*4+1]=n.data[o*4+2]=Math.round(Math.max(0,Math.min(1,t.data[o]))*255),n.data[o*4+3]=255;return i.putImageData(n,0,0),new Promise((o,r)=>e.toBlob(l=>l?void l.arrayBuffer().then(a=>o([...new Uint8Array(a)])):r(new Error("Could not encode a mask")),"image/png"))}const Hx=.002,Ux=.5;function Xx(t){const e=t.length?t.filter(i=>i>Hx).length/t.length:0;return{follows:t.length&&e>=Ux?"person":"foreground",share:Math.round(e*100)/100}}const Ua=new Map;function Vx(t,e){let i=Ua.get(e.dir);return i||(i=fetch(wo(`${e.dir}/subject.json`)).then(n=>n.ok?n.json():null).catch(()=>null).then(async n=>{if(n?.follows==="person"||n?.follows==="foreground")return n.follows;const o=[...e.frames.keys()].sort((u,c)=>u-c),r=Math.max(1,o.length/24),l=Array.from({length:Math.min(24,o.length)},(u,c)=>o[Math.floor(c*r)]),a=await Promise.all(l.map(u=>e.frames.get(u).person?at(`${Ii(e.dir,u)}/person.png`).then(Bx,()=>0):0)),s=Xx(a);return await C("video_masks_write",{path:t,frame:0,name:"subject.json",bytes:[...new TextEncoder().encode(JSON.stringify(s))]}).catch(()=>{}),s.follows}),Ua.set(e.dir,i)),i}const Xa=2;function Va(t,e,i){const n=t.map(a=>a?ot(a,e,i):new Float32Array(e*i));if(n.length===1)return{w:e,h:i,data:n[0]};const o=new Float32Array(e*i),r=new Float32Array(n.length),l=n.length>>1;for(let a=0;a<o.length;a++){for(let s=0;s<n.length;s++)r[s]=n[s][a];r.sort(),o[a]=n.length%2?r[l]:(r[l-1]+r[l])/2}return{w:e,h:i,data:o}}function Ya(t,e){const i=t.frames.get(e),n=Ii(t.dir,e);return Promise.all([i.person?at(`${n}/person.png`):null,i.foreground?at(`${n}/foreground.png`):null])}async function Yx(t,e,i,n){const o=e.frames.get(i),r=Ii(e.dir,i),l=await Ro(`${r}/frame.jpg`),[a,s]=await Ya(e,i),u=()=>({w:l.w,h:l.h,data:new Float32Array(l.w*l.h)}),c=async()=>{const y=Array.from({length:2*Xa+1},(h,d)=>i-Xa+d).filter(h=>e.frames.has(h));return Promise.all(y.map(h=>h===i?Promise.resolve([a,s]):Ya(e,h).catch(()=>[null,null])))};let x;if(n==="ai-sky"){let y=null;for(const h of[a,s]){if(!h)continue;const d=fi(l.rgba,l.w,l.h,h,!1);if(y)for(let m=0;m<d.data.length;m++)y.data[m]=Math.max(y.data[m],d.data[m]);else y=d}x=x1({rgba:l.rgba,w:l.w,h:l.h,exclude:y,skyScore:o.skyScore})}else if(n==="people"){const y=(await c()).map(([h])=>h);x=y.some(Boolean)?fi(l.rgba,l.w,l.h,Va(y,l.w,l.h)):u()}else{const y=n==="ai-subject"?await Vx(t,e):"foreground",h=([m,g])=>n==="ai-foreground"?g:y==="person"?m??g:g??m,d=(await c()).map(h);x=d.some(Boolean)?fi(l.rgba,l.w,l.h,Va(d,l.w,l.h)):u()}return await C("video_masks_write",{path:t,frame:i,name:g1(n),bytes:await Wx(x)}).catch(()=>{}),x}function Kx(t,e,i,n){if(!e.frames.has(i))return Promise.resolve(null);const o=Tt(e.dir,i,n),r=Ee.get(o);if(r)return Promise.resolve(r);let l=mn.get(o);return l||(l=at(`${Ii(e.dir,i)}/${g1(n)}`).catch(()=>null).then(a=>a??Yx(t,e,i,n)).then(a=>(qx(o,a),a)).catch(()=>null).finally(()=>{mn.delete(o),yo()}),mn.set(o,l)),l}const $o=t=>!!t&&!ft(t),Ft=new Map;function v1(t,e,i){const n=Ix(t,e),o=e.photo,r=Ox(o);if(!r||e.at===void 0)return null;const l=d=>r.frames.has(d),a=d=>Ee.has(Tt(r.dir,d,n)),{k0:s,k1:u}=p1(e.at);for(const d of[s,u,u+1])l(d)&&!a(d)&&Kx(o,r,d,n);const c=Gx(e.at,l,a,i);if(!c||!c.w)return c&&{made:r,type:n,...c};const x=`${r.dir}|${c.k0}|${n}`;let y=Ft.get(x);if(y===void 0&&(y=Fx(Ee.get(Tt(r.dir,c.k0,n)),Ee.get(Tt(r.dir,c.k1,n))),Ft.set(x,y),Ft.size>256&&Ft.delete(Ft.keys().next().value)),y)return{made:r,type:n,...c};const h=c.w<.5?c.k0:c.k1;return{made:r,type:n,k0:h,k1:h,w:0}}const Nt=new Map;function Jx(t,e,i=!0){const n=v1(t,e,i);if(!n)return null;const o=Ee.get(Tt(n.made.dir,n.k0,n.type));if(!n.w)return o;const r=`${n.made.dir}|${n.k0}|${n.w}|${n.type}`;let l=Nt.get(r);return l||(l=Nx(o,Ee.get(Tt(n.made.dir,n.k1,n.type)),n.w),Nt.set(r,l),Nt.size>8&&Nt.delete(Nt.keys().next().value)),l}function Zx(t,e){if(!$o(e.photo)||e.at===void 0)return"";if(t==="ai-depth")return Rx(e);const i=v1(t,e,!0);return i?`${i.k0}:${i.k1}:${i.w}`:"none"}f0(Zx);p0($o);const Qx=Me(()=>({status:{},errors:{}})),fn=(t,e,i)=>Qx.setState(n=>({status:{...n.status,[t]:e},errors:i?{...n.errors,[t]:i}:n.errors})),Zn=new Map,pn=new Map;function Ro(t,e=1/0){return new Promise((i,n)=>{const o=new Image;o.crossOrigin="anonymous",o.onload=()=>{const r=Math.min(1,e/Math.max(o.naturalWidth,o.naturalHeight)),l=Math.max(1,Math.round(o.naturalWidth*r)),a=Math.max(1,Math.round(o.naturalHeight*r)),s=document.createElement("canvas");s.width=l,s.height=a;const u=s.getContext("2d",{willReadFrequently:!0});u.imageSmoothingQuality="high",u.drawImage(o,0,0,l,a),i({rgba:u.getImageData(0,0,l,a).data,w:l,h:a})},o.onerror=()=>n(new Error(`Could not read ${t}`)),o.src=wo(t)})}async function at(t,e=!1){if(!t)return null;const{rgba:i,w:n,h:o}=await Ro(t),r=new Float32Array(n*o);for(let l=0;l<n*o;l++)r[l]=e?i[l*4]:i[l*4]/255;return{w:n,h:o,data:r}}function ey(t){const e=Zn.get(t);if(e)return Promise.resolve(e);let i=pn.get(t);return i||(fn(t,"loading"),i=(async()=>{try{const n=await ye.photoMasks(t),[o,r,l,a,s]=await Promise.all([Ro(n.image,so),at(n.person),at(n.foreground),at(n.instanceMap,!0),at(n.skyMatte)]),u={info:n,...o,person:r,foreground:l,instances:a,skyMatte:s,boxes:new Map};return Zn.set(t,u),fn(t,"ready"),fs(),u}catch(n){return fn(t,"error",n instanceof Error?n.message:String(n)),null}finally{pn.delete(t)}})(),pn.set(t,i),i)}const ty=t=>t?t.data.reduce((e,i)=>e+i,0)/t.data.length:0;function fi(t,e,i,n,o=!0){const r=ot(n,e,i);if(!o)return{w:e,h:i,data:r};const l=Math.max(2,Math.round(Math.max(e,i)/384)),a=u1(c1(t,e,i),r,e,i,l,.002),s=new Float32Array(e*i);for(let x=0;x<e*i;x++)s[x]=r[x]>.5?1:0;const u=Je(s,e,i,2*l),c=new Float32Array(e*i);for(let x=0;x<e*i;x++)c[x]=u[x]<1e-4?0:u[x]>1-1e-4?1:Xt(.1,.9,a[x]);return{w:e,h:i,data:c}}const Eo=(t,e)=>fi(t.rgba,t.w,t.h,e);function iy(t){if(t.subject)return t.subject;const e=ty(t.person)>.002?t.person:t.foreground;return e?(t.subject=Eo(t,e),t.subject):null}function ny(t,e){const i=e.join(","),n=t.boxes.get(i);if(n)return n;const o=.05,[r,l,a,s]=[Math.min(e[0],e[2])-o,Math.min(e[1],e[3])-o,Math.max(e[0],e[2])+o,Math.max(e[1],e[3])+o],u=(g,b)=>g>=r&&g<=a&&b>=l&&b<=s,{w:c,h:x}=t,y=new Float32Array(c*x),h=t.instances;if(h&&t.foreground){const g=new Map,b=new Map;for(let w=0;w<h.h;w++)for(let v=0;v<h.w;v++){const k=h.data[w*h.w+v];k&&(g.set(k,(g.get(k)??0)+1),u((v+.5)/h.w,(w+.5)/h.h)&&b.set(k,(b.get(k)??0)+1))}const _=new Set([...g].filter(([w,v])=>(b.get(w)??0)/v>.5).map(([w])=>w));if(_.size){const w=ot(t.foreground,c,x);for(let v=0;v<x;v++)for(let k=0;k<c;k++){const A=h.data[Math.min(h.h-1,Math.floor((v+.5)/x*h.h))*h.w+Math.min(h.w-1,Math.floor((k+.5)/c*h.w))];_.has(A)&&(y[v*c+k]=w[v*c+k])}}}const d=t.person?Eo(t,t.person).data:null;if(d)for(let g=0;g<x;g++)for(let b=0;b<c;b++)u((b+.5)/c,(g+.5)/x)&&(y[g*c+b]=Math.max(y[g*c+b],d[g*c+b]));const m={w:c,h:x,data:y};return t.boxes.set(i,m),m}function oy(t){if(t.sky)return t.sky;if(t.skyMatte)return t.sky=t.skyMatte,t.sky;let e=null;for(const i of[t.person,t.foreground]){if(!i)continue;const n=ot(i,t.w,t.h);if(e)for(let o=0;o<n.length;o++)e.data[o]=Math.max(e.data[o],n[o]);else e={w:t.w,h:t.h,data:n}}return t.sky=x1({rgba:t.rgba,w:t.w,h:t.h,exclude:e,skyScore:t.info.skyScore}),t.sky}function ay(t,e){if(!e.photo)return null;if(t==="ai-depth")return $x(e);if($o(e.photo))return Jx(t,e);const i=Zn.get(e.photo);return i?t==="ai-sky"?oy(i):t==="ai-foreground"?i.foreground?i.fg??=Eo(i,i.foreground):null:e.box?ny(i,e.box):iy(i):(ey(e.photo),null)}R0(ay);const Lo=[{id:"dissolve",label:"Dissolve"},{id:"dipblack",label:"Dip to Black"},{id:"flash",label:"Flash"},{id:"wipeleft",label:"Wipe Left"},{id:"wiperight",label:"Wipe Right"},{id:"slideleft",label:"Slide Left"},{id:"slideup",label:"Slide Up"},{id:"zoom",label:"Zoom"},{id:"whip",label:"Whip Pan"},{id:"zoomblur",label:"Zoom Blur"},{id:"whipright",label:"Whip Right"},{id:"whipup",label:"Whip Up"},{id:"whipdown",label:"Whip Down"},{id:"spin",label:"Spin"},{id:"glitch",label:"Glitch"},{id:"leak",label:"Light Leak"},{id:"maskreveal",label:"Mask Reveal"},{id:"gridreveal",label:"Grid Reveal"},{id:"stripreveal",label:"Strip Reveal"},{id:"blurdissolve",label:"Blur Dissolve"}];Object.fromEntries(Lo.map((t,e)=>[t.id,e]));const ry=[{id:"16:9",note:"YouTube, TV · 9:16 Reels, TikTok, Shorts"},{id:"4:3",note:"Classic TV, iPad"},{id:"3:2",note:"Photo / 35 mm"},{id:"5:4",note:"4:5 Instagram feed"},{id:"1:1",note:"Square"},{id:"2:1",note:"Univisium"},{id:"2.39:1",note:"Cinemascope"}];function sy(t){const e=/^\s*(\d+(?:\.\d+)?)\s*:\s*(\d+(?:\.\d+)?)\s*$/.exec(t);if(!e)return null;const i=parseFloat(e[1]),n=parseFloat(e[2]);return i>0&&n>0?i/n:null}function Ka(t,e){const[i,n]=t.split(":");return e&&i!==n?`${n}:${i}`:`${i}:${n}`}function ly(t){const[e,i]=t.split(":");return parseFloat(e)<parseFloat(i)?`${i}:${e}`:t}const Qn=["cross","over","under","luma","wipe","dip","burn","lumawipe"],Ja=["background","clamp","mirror","wrap"],ht=Math.PI/180;function uy(t,e){const i=t.match(/\s*(\d+\.?\d*(?:e[-+]?\d+)?|\.\d+|\$[a-zA-Z_][a-zA-Z0-9_]*|min|max|abs|sin|cos|rand|[-+*/(),])\s*/gy);if(!i||i.join("").replace(/\s+/g,"")!==t.replace(/\s+/g,""))throw new Error(`Bad expression "${t}"`);const n=i.map(x=>x.trim());let o=0;const r=()=>n[o],l=x=>{const y=n[o++];if(x!==void 0&&y!==x)throw new Error(`Bad expression "${t}": expected ${x}`);return y},a=()=>{const x=l();if(x===void 0)throw new Error(`Bad expression "${t}"`);if(x==="("){const h=u();return l(")"),h}if(x==="-")return-a();if(x==="+")return a();if(x==="min"||x==="max"||x==="abs"||x==="sin"||x==="cos"||x==="rand"){l("(");const h=[u()];for(;r()===",";)l(","),h.push(u());return l(")"),x==="sin"?Math.sin(h[0]*ht):x==="cos"?Math.cos(h[0]*ht):x==="rand"?cy(h[0]):x==="abs"?Math.abs(h[0]):x==="min"?Math.min(...h):Math.max(...h)}if(x[0]==="$"){const h=e[x.slice(1)];if(h===void 0)throw new Error(`Unknown variable ${x} in "${t}"`);return h}const y=Number(x);if(!Number.isFinite(y))throw new Error(`Bad expression "${t}"`);return y},s=()=>{let x=a();for(;r()==="*"||r()==="/";)x=l()==="*"?x*a():x/a();return x},u=()=>{let x=s();for(;r()==="+"||r()==="-";)x=l()==="+"?x+s():x-s();return x},c=u();if(o!==n.length)throw new Error(`Bad expression "${t}"`);return Number.isFinite(c)?c:0}function cy(t){let e=(Math.round(t*1e3)^2654435769)>>>0;e=e+1831565813>>>0;let i=Math.imul(e^e>>>15,1|e);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}const xy=(t,e,i)=>t===void 0?i:typeof t=="number"?t:uy(t,e);function b1(t){const e=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(t.trim());if(!e)throw new Error(`Bad colour "${t}"`);const i=e[1].length===3?[...e[1]].map(n=>n+n).join(""):e[1];return[0,2,4].map(n=>parseInt(i.slice(n,n+2),16)/255)}function yy(t,e){const i={};for(const n of t.params)i[n.id]=_1(n,e?.[n.id])??n.default;return i}function _1(t,e){if(e!=null)switch(t.kind){case"number":{const i=typeof e=="number"?e:Number(e);return Number.isFinite(i)?Math.min(t.max??1/0,Math.max(t.min??-1/0,i)):void 0}case"bool":return typeof e=="boolean"?e:e===1||e==="true"?!0:e===0||e==="false"?!1:void 0;case"enum":return typeof e=="string"&&t.options?.some(i=>i.value===e)?e:void 0;case"color":try{return b1(String(e)),String(e).startsWith("#")?String(e):`#${String(e)}`}catch{return}}}function hy(t,e){const i={};for(const n of t.params){const o=e[n.id];if(n.kind==="number")i[n.id]=Number(o);else if(n.kind==="bool")i[n.id]=o?1:0;else if(n.kind==="enum"){const r=n.options?.find(l=>l.value===o)??n.options?.[0];i[n.id]=Math.max(0,n.options?.indexOf(r)??0),Object.assign(i,r?.vars)}}return i}const hi=(t,e,i)=>{const n=t===void 0?i:t.startsWith("$")?String(e[t.slice(1)]??i):t;return b1(n)};function Za(t,e){const i=t.engine??{},n=yy(t,e),o=hy(t,n),r=(_,w)=>xy(_,o,w),l=_=>[[r(_?.x,0),r(_?.y,0),r(_?.zoom,0),r(_?.rotate,0)*ht],[r(_?.stretchX,0),r(_?.stretchY,0)]],a=i.motion??{},[s,u]=l(a.out),[c,x]=l(a.in),y=typeof a.edge=="string"&&Ja.includes(a.edge)?Ja.indexOf(a.edge):r(a.edge,0),h=i.mix??{},d=(_,w,v)=>Math.min(v,Math.max(w,_)),m=Math.max(0,Qn.indexOf(h.mode??"cross")),g=h.mode==="dip"?d(r(h.hold,0),0,.9):d(r(h.soft,.3),0,1),b=h.mode==="lumawipe"?d(r(h.luma,.5),0,1):Math.max(.1,r(h.scale,4));return{out:s,outStretch:u,in:c,inStretch:x,move:[a.curve==="smootherstep"?-1:Math.max(0,r(a.curve,3)),d(r(a.blur,0),0,1),Math.round(d(r(a.samples,1),1,32)),r(a.cover,0)?1:0],mix:[m,d(r(h.at,.5),0,1),g,r(h.angle,0)*ht],mix2:[r(h.invert,0)?1:0,b,d(r(h.glow,1),0,4),d(Math.round(y),0,3)],mixColor:hi(h.color,n,"#000000"),flash:[d(r(i.flash?.amount,0),0,1),Math.max(.01,r(i.flash?.width,.25))],flashColor:hi(i.flash?.color,n,"#ffffff"),leak:[d(r(i.leak?.amount,0),0,2),Math.max(.05,r(i.leak?.size,.6)),r(i.leak?.angle,0)*ht],leakColor:hi(i.leak?.color,n,"#ff8c33"),glitch:[d(r(i.glitch?.amount,0),0,2),Math.max(1,Math.round(r(i.glitch?.bands,14))),Math.max(0,r(i.glitch?.split,1))],echo:[d(r(i.echo?.amount,0),0,1),Math.round(d(r(i.echo?.copies,3),1,6)),d(r(i.echo?.spacing,.5),.05,3)],ghost:[d(r(i.ghost?.amount,0),0,1),Math.round(d(r(i.ghost?.copies,4),1,8)),d(r(i.ghost?.spacing,.05),0,.5),r(i.ghost?.angle,180)*ht],liquid:[d(r(i.liquid?.length,0),0,1),r(i.liquid?.angle,0)*ht,d(r(i.liquid?.pre,.25),0,.5),d(r(i.liquid?.smooth,5),0,12)],liquidKey:[d(r(i.liquid?.lo,140),0,254)/255,d(r(i.liquid?.hi,215),1,255)/255],background:hi(i.background,n,"#000000")}}const dy="Smear",my=1,fy="SPUD",py="AGPL-3.0-only (original parametric looks, no third-party assets)",gy=[{id:"whipsmear",label:"Whip Smear",category:"Motion",duration:.2,description:"A whip at any angle: the outgoing shot slides out and the next slides in behind it on one eased move, motion-blurred by its own speed, crossing in the middle.",params:[{id:"angle",label:"Angle",kind:"number",default:0,min:0,max:360,step:1,unit:"°",hint:"Direction of the move: 0 right, 90 down, 180 left, 270 up"},{id:"random",label:"Random Angle",kind:"bool",default:!1,hint:"Pick the angle from the seed instead"},{id:"seed",label:"Seed",kind:"number",default:7,min:0,max:9999,step:1,hint:"With Random Angle: a different seed per cut gives a different direction"},{id:"travel",label:"Travel",kind:"number",default:.6,min:.1,max:1.5,step:.05,unit:"%",hint:"How far each shot slides, as a fraction of the frame"},{id:"echo",label:"Echo",kind:"number",default:0,min:0,max:1,step:.05,unit:"%",hint:"Lightened copies along the move, spaced by its speed (0 = none)"},{id:"copies",label:"Echo Copies",kind:"number",default:3,min:1,max:6,step:1,hint:"Copies on each side of the picture"},{id:"spacing",label:"Echo Spacing",kind:"number",default:.5,min:.1,max:2,step:.05,group:"settings",hint:"Gap between copies, as a share of the frame's own travel"},{id:"blur",label:"Motion Blur",kind:"number",default:.17,min:0,max:.5,step:.01,unit:"%",group:"settings",hint:"Shutter as a share of the move: 0.17 is one frame of a 6-frame whip, so the smear grows with the speed"},{id:"samples",label:"Blur Samples",kind:"number",default:16,min:1,max:32,step:1,group:"settings",hint:"More samples, smoother blur, slower render"},{id:"fade",label:"Crossfade",kind:"number",default:.12,min:.02,max:.6,step:.01,unit:"%",group:"settings",hint:"How much of the move the quick crossfade in the middle takes"},{id:"edge",label:"Edges",kind:"enum",default:"wrap",group:"background",options:[{value:"background",label:"Colour"},{value:"clamp",label:"Stretch"},{value:"mirror",label:"Mirror"},{value:"wrap",label:"Wrap"}],hint:"What shows past a picture's edge as it slides: Wrap (default) tiles it, so no black edge shows"},{id:"background",label:"Background",kind:"color",default:"#000000",group:"background"}],engine:{motion:{curve:"smootherstep",blur:"$blur",samples:"$samples",edge:"$edge",out:{x:"cos($random * rand($seed) * 360 + (1 - $random) * $angle) * $travel",y:"sin($random * rand($seed) * 360 + (1 - $random) * $angle) * $travel"},in:{x:"-cos($random * rand($seed) * 360 + (1 - $random) * $angle) * $travel",y:"-sin($random * rand($seed) * 360 + (1 - $random) * $angle) * $travel"}},mix:{mode:"cross",at:.5,soft:"$fade"},echo:{amount:"$echo",copies:"$copies",spacing:"$spacing"},background:"$background"}},{id:"echotrail",label:"Echo Trail",category:"Motion",duration:.2,description:"A whip smear with lightened echo copies along the move that open up and fade with its speed (the prism look).",params:[{id:"angle",label:"Angle",kind:"number",default:0,min:0,max:360,step:1,unit:"°",hint:"Direction of the move: 0 right, 90 down, 180 left, 270 up"},{id:"random",label:"Random Angle",kind:"bool",default:!1,hint:"Pick the angle from the seed instead"},{id:"seed",label:"Seed",kind:"number",default:7,min:0,max:9999,step:1,hint:"With Random Angle: a different seed per cut gives a different direction"},{id:"travel",label:"Travel",kind:"number",default:.6,min:.1,max:1.5,step:.05,unit:"%",hint:"How far each shot slides, as a fraction of the frame"},{id:"echo",label:"Echo",kind:"number",default:.5,min:0,max:1,step:.05,unit:"%",hint:"Lightened copies along the move, spaced by its speed (0 = none)"},{id:"copies",label:"Echo Copies",kind:"number",default:3,min:1,max:6,step:1,hint:"Copies on each side of the picture"},{id:"spacing",label:"Echo Spacing",kind:"number",default:.5,min:.1,max:2,step:.05,group:"settings",hint:"Gap between copies, as a share of the frame's own travel"},{id:"blur",label:"Motion Blur",kind:"number",default:.17,min:0,max:.5,step:.01,unit:"%",group:"settings",hint:"Shutter as a share of the move: 0.17 is one frame of a 6-frame whip, so the smear grows with the speed"},{id:"samples",label:"Blur Samples",kind:"number",default:16,min:1,max:32,step:1,group:"settings",hint:"More samples, smoother blur, slower render"},{id:"fade",label:"Crossfade",kind:"number",default:.12,min:.02,max:.6,step:.01,unit:"%",group:"settings",hint:"How much of the move the quick crossfade in the middle takes"},{id:"edge",label:"Edges",kind:"enum",default:"wrap",group:"background",options:[{value:"background",label:"Colour"},{value:"clamp",label:"Stretch"},{value:"mirror",label:"Mirror"},{value:"wrap",label:"Wrap"}],hint:"What shows past a picture's edge as it slides: Wrap (default) tiles it, so no black edge shows"},{id:"background",label:"Background",kind:"color",default:"#000000",group:"background"}],engine:{motion:{curve:"smootherstep",blur:"$blur",samples:"$samples",edge:"$edge",out:{x:"cos($random * rand($seed) * 360 + (1 - $random) * $angle) * $travel",y:"sin($random * rand($seed) * 360 + (1 - $random) * $angle) * $travel"},in:{x:"-cos($random * rand($seed) * 360 + (1 - $random) * $angle) * $travel",y:"-sin($random * rand($seed) * 360 + (1 - $random) * $angle) * $travel"}},mix:{mode:"cross",at:.5,soft:"$fade"},echo:{amount:"$echo",copies:"$copies",spacing:"$spacing"},background:"$background"}},{id:"liquid",label:"Liquid Stretch",category:"Motion",duration:.267,description:"The frame stays put while the picture stretches in place along an angle like liquid metal: bright parts pull out into solid tubes, dark parts smear soft. It snaps out on the cut and retracts over the next shot (the prism look). Best in black and white with a flash on the cut.",params:[{id:"angle",label:"Angle",kind:"number",default:0,min:0,max:360,step:1,unit:"°",hint:"Direction of the stretch: 0 right, 90 down, 180 left, 270 up"},{id:"random",label:"Random Angle",kind:"bool",default:!1,hint:"Pick the angle from the seed instead"},{id:"seed",label:"Seed",kind:"number",default:7,min:0,max:9999,step:1,hint:"With Random Angle: a different seed per cut gives a different direction"},{id:"length",label:"Stretch",kind:"number",default:.33,min:.05,max:.6,unit:"%",hint:"Longest stretch, on the cut, as a fraction of the frame height"},{id:"pre",label:"Lead-in",kind:"number",default:.25,min:0,max:.5,unit:"%",group:"settings",hint:"How much of the transition the outgoing shot starts stretching before the cut"},{id:"lo",label:"Tube Low",kind:"number",default:140,min:0,max:254,step:1,group:"settings",hint:"Below this brightness (0–255) the stretch is only a soft smear"},{id:"hi",label:"Tube High",kind:"number",default:215,min:1,max:255,step:1,group:"settings",hint:"Above this brightness (0–255) the stretch is a solid tube; between the two it eases over"},{id:"smooth",label:"Tube Smoothing",kind:"number",default:5,min:0,max:12,step:1,unit:"px",group:"settings",hint:"Blurs the tubes so their edges don't step (pixels at 1080 wide, scaled with the frame)"}],engine:{motion:{samples:1,blur:0,edge:"clamp"},mix:{mode:"cross",at:.5,soft:0},liquid:{length:"$length",angle:"($random * rand($seed) * 360 + (1 - $random) * $angle)",pre:"$pre",lo:"$lo",hi:"$hi",smooth:"$smooth"}}},{id:"ghostmask",label:"Ghost Mask",category:"Motion",duration:.5,description:"The outgoing subject is left behind as fading copies drifting along an angle while the shots cross underneath, so the background stays clean. Needs the outgoing clip's AI masks (make_masks / track_mask); without them it is a dissolve.",params:[{id:"amount",label:"Ghost",kind:"number",default:.8,min:0,max:1,step:.05,unit:"%",hint:"Opacity of the nearest copy"},{id:"copies",label:"Copies",kind:"number",default:4,min:1,max:8,step:1,hint:"Copies trailing the subject"},{id:"spacing",label:"Spacing",kind:"number",default:.06,min:0,max:.3,step:.01,unit:"%",hint:"Gap between copies at the end, as a fraction of the frame"},{id:"angle",label:"Angle",kind:"number",default:180,min:0,max:360,step:1,unit:"°",hint:"Where the copies trail: 0 right, 90 down, 180 left, 270 up"},{id:"fade",label:"Crossfade",kind:"number",default:.5,min:.05,max:1,step:.05,unit:"%",group:"settings",hint:"How much of the transition the shots take to cross under the ghosts"}],engine:{mix:{mode:"cross",at:.5,soft:"$fade"},ghost:{amount:"$amount",copies:"$copies",spacing:"$spacing",angle:"$angle"}}}],vy={name:dy,version:my,author:fy,license:py,transitions:gy},by="Starter Pack",_y=1,wy="SPUD",ky="AGPL-3.0-only (original parametric looks, no third-party assets)",Sy=JSON.parse(`[{"id":"swish","label":"Swish Pan","category":"Motion","duration":0.3,"description":"Both shots fly past on a whip of the camera, smeared along the move.","params":[{"id":"direction","label":"Direction","kind":"enum","default":"left","options":[{"value":"left","label":"Left","vars":{"dx":-1,"dy":0}},{"value":"right","label":"Right","vars":{"dx":1,"dy":0}},{"value":"up","label":"Up","vars":{"dx":0,"dy":-1}},{"value":"down","label":"Down","vars":{"dx":0,"dy":1}}]},{"id":"blur","label":"Motion Blur","kind":"number","default":0.6,"min":0,"max":1,"step":0.05,"unit":"%","hint":"How far each frame smears along the move"},{"id":"samples","label":"Blur Samples","kind":"number","default":24,"min":1,"max":32,"step":1,"group":"settings","hint":"More samples, smoother blur, slower render"},{"id":"snap","label":"Snap","kind":"number","default":9,"min":0,"max":14,"step":0.5,"group":"settings","hint":"Steepness of the move: 0 even, 3 smooth, 9 a whip"},{"id":"edge","label":"Edges","kind":"enum","default":"background","group":"background","options":[{"value":"background","label":"Colour"},{"value":"clamp","label":"Stretch"},{"value":"mirror","label":"Mirror"}],"hint":"What shows outside a picture that moved or shrank"},{"id":"background","label":"Background","kind":"color","default":"#000000","group":"background"}],"engine":{"motion":{"curve":"$snap","blur":"$blur * 0.15","samples":"$samples","edge":"$edge","out":{"x":"$dx","y":"$dy"},"in":{"x":"-$dx","y":"-$dy"}},"background":"$background"}},{"id":"tilt","label":"Tilt","category":"Motion","duration":0.35,"description":"A whip of the camera up or down, with a small push-in at the cut.","params":[{"id":"direction","label":"Direction","kind":"enum","default":"up","options":[{"value":"up","label":"Up","vars":{"dy":-1}},{"value":"down","label":"Down","vars":{"dy":1}}]},{"id":"zoom","label":"Push-in","kind":"number","default":0.3,"min":0,"max":1,"step":0.05,"unit":"%"},{"id":"blur","label":"Motion Blur","kind":"number","default":0.6,"min":0,"max":1,"step":0.05,"unit":"%","hint":"How far each frame smears along the move"},{"id":"samples","label":"Blur Samples","kind":"number","default":24,"min":1,"max":32,"step":1,"group":"settings","hint":"More samples, smoother blur, slower render"},{"id":"snap","label":"Snap","kind":"number","default":8,"min":0,"max":14,"step":0.5,"group":"settings","hint":"Steepness of the move: 0 even, 3 smooth, 9 a whip"},{"id":"edge","label":"Edges","kind":"enum","default":"background","group":"background","options":[{"value":"background","label":"Colour"},{"value":"clamp","label":"Stretch"},{"value":"mirror","label":"Mirror"}],"hint":"What shows outside a picture that moved or shrank"},{"id":"background","label":"Background","kind":"color","default":"#000000","group":"background"}],"engine":{"motion":{"curve":"$snap","blur":"$blur * 0.15","samples":"$samples","edge":"$edge","out":{"y":"$dy","zoom":"$zoom * 0.5"},"in":{"y":"-$dy","zoom":"$zoom * 0.5"}},"background":"$background"}},{"id":"zoomin","label":"Zoom In","category":"Motion","duration":0.4,"description":"Punches into the outgoing shot through a radial smear; the next shot lands from close in, or flies in from far out.","params":[{"id":"amount","label":"Zoom","kind":"number","default":1.5,"min":0.2,"max":3,"step":0.1,"unit":" stops"},{"id":"landing","label":"Landing","kind":"enum","default":"punch","options":[{"value":"punch","label":"Punch","vars":{"land":1}},{"value":"fly","label":"Fly-through","vars":{"land":-1}}]},{"id":"flash","label":"Flash","kind":"number","default":0,"min":0,"max":1,"step":0.05,"unit":"%"},{"id":"blur","label":"Motion Blur","kind":"number","default":0.7,"min":0,"max":1,"step":0.05,"unit":"%","hint":"How far each frame smears along the move"},{"id":"samples","label":"Blur Samples","kind":"number","default":24,"min":1,"max":32,"step":1,"group":"settings","hint":"More samples, smoother blur, slower render"},{"id":"snap","label":"Snap","kind":"number","default":6,"min":0,"max":14,"step":0.5,"group":"settings","hint":"Steepness of the move: 0 even, 3 smooth, 9 a whip"},{"id":"edge","label":"Edges","kind":"enum","default":"mirror","group":"background","options":[{"value":"background","label":"Colour"},{"value":"clamp","label":"Stretch"},{"value":"mirror","label":"Mirror"}],"hint":"What shows outside a picture that moved or shrank"},{"id":"background","label":"Background","kind":"color","default":"#000000","group":"background"}],"engine":{"motion":{"curve":"$snap","blur":"$blur * 0.15","samples":"$samples","edge":"$edge","out":{"zoom":"$amount"},"in":{"zoom":"$land * $amount"}},"mix":{"mode":"cross","at":0.5,"soft":0.12},"flash":{"amount":"$flash","width":0.2},"background":"$background"}},{"id":"zoomout","label":"Zoom Out","category":"Motion","duration":0.4,"description":"The outgoing shot falls away into the distance, the next one arrives from close in.","params":[{"id":"amount","label":"Zoom","kind":"number","default":1.2,"min":0.2,"max":3,"step":0.1,"unit":" stops"},{"id":"blur","label":"Motion Blur","kind":"number","default":0.6,"min":0,"max":1,"step":0.05,"unit":"%","hint":"How far each frame smears along the move"},{"id":"samples","label":"Blur Samples","kind":"number","default":24,"min":1,"max":32,"step":1,"group":"settings","hint":"More samples, smoother blur, slower render"},{"id":"snap","label":"Snap","kind":"number","default":6,"min":0,"max":14,"step":0.5,"group":"settings","hint":"Steepness of the move: 0 even, 3 smooth, 9 a whip"},{"id":"edge","label":"Edges","kind":"enum","default":"mirror","group":"background","options":[{"value":"background","label":"Colour"},{"value":"clamp","label":"Stretch"},{"value":"mirror","label":"Mirror"}],"hint":"What shows outside a picture that moved or shrank"},{"id":"background","label":"Background","kind":"color","default":"#000000","group":"background"}],"engine":{"motion":{"curve":"$snap","blur":"$blur * 0.15","samples":"$samples","edge":"$edge","out":{"zoom":"-$amount"},"in":{"zoom":"$amount"}},"mix":{"mode":"cross","at":0.5,"soft":0.12},"background":"$background"}},{"id":"spinblur","label":"Spin Blur","category":"Motion","duration":0.45,"description":"Both shots turn about the centre with a push-in, blurred along the turn.","params":[{"id":"angle","label":"Angle","kind":"number","default":180,"min":30,"max":720,"step":15,"unit":"°"},{"id":"direction","label":"Direction","kind":"enum","default":"cw","options":[{"value":"cw","label":"Clockwise","vars":{"sgn":1}},{"value":"ccw","label":"Anticlockwise","vars":{"sgn":-1}}]},{"id":"zoom","label":"Push-in","kind":"number","default":0.3,"min":0,"max":1.5,"step":0.05,"unit":" stops"},{"id":"blur","label":"Motion Blur","kind":"number","default":0.7,"min":0,"max":1,"step":0.05,"unit":"%","hint":"How far each frame smears along the move"},{"id":"samples","label":"Blur Samples","kind":"number","default":24,"min":1,"max":32,"step":1,"group":"settings","hint":"More samples, smoother blur, slower render"},{"id":"snap","label":"Snap","kind":"number","default":6,"min":0,"max":14,"step":0.5,"group":"settings","hint":"Steepness of the move: 0 even, 3 smooth, 9 a whip"},{"id":"edge","label":"Edges","kind":"enum","default":"mirror","group":"background","options":[{"value":"background","label":"Colour"},{"value":"clamp","label":"Stretch"},{"value":"mirror","label":"Mirror"}],"hint":"What shows outside a picture that moved or shrank"},{"id":"background","label":"Background","kind":"color","default":"#000000","group":"background"}],"engine":{"motion":{"curve":"$snap","blur":"$blur * 0.15","samples":"$samples","edge":"$edge","out":{"rotate":"$sgn * $angle / 2","zoom":"$zoom"},"cover":1,"in":{"rotate":"-$sgn * $angle / 2","zoom":"$zoom"}},"mix":{"mode":"cross","at":0.5,"soft":0.1},"background":"$background"}},{"id":"push","label":"Push","category":"Motion","duration":0.5,"description":"The next shot pushes the outgoing one out of frame.","params":[{"id":"direction","label":"Direction","kind":"enum","default":"left","options":[{"value":"left","label":"Left","vars":{"dx":-1,"dy":0}},{"value":"right","label":"Right","vars":{"dx":1,"dy":0}},{"value":"up","label":"Up","vars":{"dx":0,"dy":-1}},{"value":"down","label":"Down","vars":{"dx":0,"dy":1}}]},{"id":"blur","label":"Motion Blur","kind":"number","default":0.2,"min":0,"max":1,"step":0.05,"unit":"%","hint":"How far each frame smears along the move"},{"id":"samples","label":"Blur Samples","kind":"number","default":12,"min":1,"max":32,"step":1,"group":"settings","hint":"More samples, smoother blur, slower render"},{"id":"snap","label":"Snap","kind":"number","default":3.5,"min":0,"max":14,"step":0.5,"group":"settings","hint":"Steepness of the move: 0 even, 3 smooth, 9 a whip"},{"id":"edge","label":"Edges","kind":"enum","default":"background","group":"background","options":[{"value":"background","label":"Colour"},{"value":"clamp","label":"Stretch"},{"value":"mirror","label":"Mirror"}],"hint":"What shows outside a picture that moved or shrank"},{"id":"background","label":"Background","kind":"color","default":"#000000","group":"background"}],"engine":{"motion":{"curve":"$snap","blur":"$blur * 0.15","samples":"$samples","edge":"$edge","out":{"x":"$dx","y":"$dy"},"in":{"x":"-$dx","y":"-$dy"}},"background":"$background"}},{"id":"slideover","label":"Slide Over","category":"Motion","duration":0.5,"description":"The next shot slides in over the outgoing one, which drifts a little the same way.","params":[{"id":"direction","label":"Direction","kind":"enum","default":"left","options":[{"value":"left","label":"Left","vars":{"dx":-1,"dy":0}},{"value":"right","label":"Right","vars":{"dx":1,"dy":0}},{"value":"up","label":"Up","vars":{"dx":0,"dy":-1}},{"value":"down","label":"Down","vars":{"dx":0,"dy":1}}]},{"id":"parallax","label":"Drift","kind":"number","default":0.25,"min":0,"max":1,"step":0.05,"unit":"%"},{"id":"blur","label":"Motion Blur","kind":"number","default":0.15,"min":0,"max":1,"step":0.05,"unit":"%","hint":"How far each frame smears along the move"},{"id":"samples","label":"Blur Samples","kind":"number","default":12,"min":1,"max":32,"step":1,"group":"settings","hint":"More samples, smoother blur, slower render"},{"id":"snap","label":"Snap","kind":"number","default":3.5,"min":0,"max":14,"step":0.5,"group":"settings","hint":"Steepness of the move: 0 even, 3 smooth, 9 a whip"},{"id":"edge","label":"Edges","kind":"enum","default":"background","group":"background","options":[{"value":"background","label":"Colour"},{"value":"clamp","label":"Stretch"},{"value":"mirror","label":"Mirror"}],"hint":"What shows outside a picture that moved or shrank"},{"id":"background","label":"Background","kind":"color","default":"#000000","group":"background"}],"engine":{"motion":{"curve":"$snap","blur":"$blur * 0.15","samples":"$samples","edge":"$edge","out":{"x":"$dx * $parallax","y":"$dy * $parallax"},"in":{"x":"-$dx","y":"-$dy"}},"mix":{"mode":"over"},"background":"$background"}},{"id":"stretch","label":"Stretch","category":"Motion","duration":0.3,"description":"The outgoing shot stretches out to a streak and snaps back as the next one.","params":[{"id":"axis","label":"Axis","kind":"enum","default":"h","options":[{"value":"h","label":"Horizontal","vars":{"sx":1,"sy":0}},{"value":"v","label":"Vertical","vars":{"sx":0,"sy":1}}]},{"id":"amount","label":"Stretch","kind":"number","default":2.5,"min":0.5,"max":5,"step":0.1,"unit":" stops"},{"id":"blur","label":"Motion Blur","kind":"number","default":0.4,"min":0,"max":1,"step":0.05,"unit":"%","hint":"How far each frame smears along the move"},{"id":"samples","label":"Blur Samples","kind":"number","default":16,"min":1,"max":32,"step":1,"group":"settings","hint":"More samples, smoother blur, slower render"},{"id":"snap","label":"Snap","kind":"number","default":7,"min":0,"max":14,"step":0.5,"group":"settings","hint":"Steepness of the move: 0 even, 3 smooth, 9 a whip"},{"id":"edge","label":"Edges","kind":"enum","default":"clamp","group":"background","options":[{"value":"background","label":"Colour"},{"value":"clamp","label":"Stretch"},{"value":"mirror","label":"Mirror"}],"hint":"What shows outside a picture that moved or shrank"},{"id":"background","label":"Background","kind":"color","default":"#000000","group":"background"}],"engine":{"motion":{"curve":"$snap","blur":"$blur * 0.15","samples":"$samples","edge":"$edge","out":{"stretchX":"$sx * $amount","stretchY":"$sy * $amount"},"in":{"stretchX":"$sx * $amount","stretchY":"$sy * $amount"}},"mix":{"mode":"cross","at":0.5,"soft":0.15},"background":"$background"}},{"id":"lightleak","label":"Light Leak","category":"Light","duration":0.8,"description":"A warm glow drifts across the frame and burns over a soft dissolve.","params":[{"id":"color","label":"Colour","kind":"color","default":"#ff8a3d"},{"id":"amount","label":"Amount","kind":"number","default":1,"min":0,"max":2,"step":0.05,"unit":"%"},{"id":"size","label":"Size","kind":"number","default":0.7,"min":0.2,"max":2,"step":0.05},{"id":"angle","label":"Drift","kind":"number","default":0,"min":0,"max":360,"step":5,"unit":"°"},{"id":"soft","label":"Dissolve","kind":"number","default":0.5,"min":0,"max":1,"step":0.05,"unit":"%"}],"engine":{"mix":{"mode":"cross","at":0.5,"soft":"$soft"},"leak":{"amount":"$amount","size":"$size","angle":"$angle","color":"$color"}}},{"id":"filmburn","label":"Film Burn","category":"Light","duration":0.7,"description":"The next shot burns through the outgoing one in blotches with hot glowing edges.","params":[{"id":"color","label":"Burn Colour","kind":"color","default":"#ff6a1a"},{"id":"glow","label":"Glow","kind":"number","default":1.2,"min":0,"max":3,"step":0.05},{"id":"scale","label":"Blotch Size","kind":"number","default":3,"min":1,"max":12,"step":0.5,"hint":"Smaller numbers, bigger blotches"},{"id":"soft","label":"Edge Width","kind":"number","default":0.25,"min":0,"max":1,"step":0.05,"unit":"%"}],"engine":{"mix":{"mode":"burn","soft":"$soft","scale":"$scale","glow":"$glow","color":"$color"},"leak":{"amount":"$glow * 0.35","size":1.2,"angle":200,"color":"$color"}}},{"id":"rgbglitch","label":"Digital Glitch","category":"Glitch","duration":0.4,"description":"Bands tear sideways and split into red and blue around a hard switch.","params":[{"id":"amount","label":"Amount","kind":"number","default":1,"min":0,"max":2,"step":0.05,"unit":"%"},{"id":"split","label":"Colour Split","kind":"number","default":1,"min":0,"max":3,"step":0.05},{"id":"bands","label":"Bands","kind":"number","default":14,"min":2,"max":60,"step":1,"group":"settings"},{"id":"soft","label":"Switch","kind":"number","default":0.1,"min":0,"max":1,"step":0.05,"unit":"%"}],"engine":{"mix":{"mode":"cross","at":0.5,"soft":"$soft"},"glitch":{"amount":"$amount","bands":"$bands","split":"$split"}}},{"id":"lumafade","label":"Luma Fade","category":"Dissolve","duration":0.7,"description":"The next shot appears through the outgoing one's highlights first (or its shadows).","params":[{"id":"order","label":"Order","kind":"enum","default":"bright","options":[{"value":"bright","label":"Highlights first","vars":{"inv":0}},{"value":"dark","label":"Shadows first","vars":{"inv":1}}]},{"id":"soft","label":"Softness","kind":"number","default":0.3,"min":0,"max":1,"step":0.05,"unit":"%"}],"engine":{"mix":{"mode":"luma","soft":"$soft","invert":"$inv"}}},{"id":"softwipe","label":"Soft Wipe","category":"Wipe","duration":0.5,"description":"A straight wipe at any angle with a feathered edge.","params":[{"id":"angle","label":"Angle","kind":"number","default":0,"min":0,"max":360,"step":5,"unit":"°"},{"id":"soft","label":"Softness","kind":"number","default":0.15,"min":0,"max":1,"step":0.05,"unit":"%"}],"engine":{"mix":{"mode":"wipe","angle":"$angle","soft":"$soft"}}},{"id":"lumawipe","label":"Luma Wipe","category":"Wipe","duration":0.6,"description":"A wipe whose edge runs ahead through the bright parts of the picture (or the dark), so it follows the shapes in the shot.","params":[{"id":"angle","label":"Angle","kind":"number","default":0,"min":0,"max":360,"step":5,"unit":"°"},{"id":"follow","label":"Follow Brightness","kind":"number","default":0.3,"min":0,"max":1,"step":0.05,"unit":"%","hint":"0 is a straight wipe, 100% a luma fade."},{"id":"order","label":"Order","kind":"enum","default":"bright","options":[{"value":"bright","label":"Highlights first","vars":{"inv":0}},{"value":"dark","label":"Shadows first","vars":{"inv":1}}]},{"id":"soft","label":"Softness","kind":"number","default":0.2,"min":0,"max":1,"step":0.05,"unit":"%"}],"engine":{"mix":{"mode":"lumawipe","angle":"$angle","luma":"$follow","invert":"$inv","soft":"$soft"}}},{"id":"colorflash","label":"Colour Flash","category":"Light","duration":0.3,"description":"A flash of colour peaks on the cut.","params":[{"id":"color","label":"Colour","kind":"color","default":"#ffffff"},{"id":"amount","label":"Amount","kind":"number","default":1,"min":0,"max":1,"step":0.05,"unit":"%"},{"id":"width","label":"Length","kind":"number","default":0.35,"min":0.05,"max":1,"step":0.05,"unit":"%"}],"engine":{"mix":{"mode":"cross","at":0.5,"soft":0.1},"flash":{"amount":"$amount","width":"$width","color":"$color"}}},{"id":"dipcolor","label":"Dip to Colour","category":"Dissolve","duration":0.6,"description":"Fades out to a colour and back in to the next shot.","params":[{"id":"color","label":"Colour","kind":"color","default":"#000000"}],"engine":{"mix":{"mode":"dip","at":0.5,"color":"$color"}}},{"id":"dipwhite","label":"Dip to White","category":"Dissolve","duration":0.4,"description":"Fades up to white, holds there a moment and fades down into the next shot: a chapter beat.","params":[{"id":"hold","label":"Hold on White","kind":"number","default":0.25,"min":0,"max":0.9,"step":0.05,"unit":"%","hint":"The part of the transition spent on pure white."},{"id":"balance","label":"Balance","kind":"number","default":0.5,"min":0.1,"max":0.9,"step":0.05,"unit":"%","hint":"Where the white peak sits: earlier is a quick flash up and a slow fade into the next shot."},{"id":"color","label":"Colour","kind":"color","default":"#ffffff","group":"settings"}],"engine":{"mix":{"mode":"dip","at":"$balance","hold":"$hold","color":"$color"}}}]`),My={name:by,version:_y,author:wy,license:ky,transitions:Sy},Ty={dissolve:"Dissolve",dipblack:"Dissolve",blurdissolve:"Dissolve",flash:"Light",leak:"Light",wipeleft:"Wipe",wiperight:"Wipe",gridreveal:"Wipe",stripreveal:"Wipe",maskreveal:"Wipe",slideleft:"Motion",slideup:"Motion",zoom:"Motion",zoomblur:"Motion",whip:"Motion",whipright:"Motion",whipup:"Motion",whipdown:"Motion",spin:"Motion",glitch:"Glitch"},Ay={id:"strength",label:"Blur",kind:"number",default:.5,min:0,max:1,step:.05,unit:"%",hint:"How far the pictures blur at the middle of the dissolve"},$y=Lo.map((t,e)=>({id:t.id,label:t.label,category:Ty[t.id],builtin:e,params:t.id==="blurdissolve"?[Ay]:[],pack:"Built-in"})),Ry=/^[a-z0-9][a-z0-9-]{0,40}$/,Qa=["number","enum","color","bool"];function Ai(t,e=()=>!1){const i=typeof t=="string"?JSON.parse(t):t;if(!i||typeof i!="object"||!Array.isArray(i.transitions))throw new Error("A transition pack is {name, transitions: [...]}");const n=typeof i.name=="string"&&i.name.trim()?i.name.trim():"Pack",o=new Set,r=i.transitions.map((l,a)=>{const s=l,u=`transition ${a+1}${typeof s?.id=="string"?` (${s.id})`:""}`;if(!s||typeof s.id!="string"||!Ry.test(s.id))throw new Error(`${u}: id must be lower-case letters, digits and dashes`);if(Lo.some(y=>y.id===s.id))throw new Error(`${u}: "${s.id}" is a built-in transition`);if(o.has(s.id)||e(s.id))throw new Error(`${u}: "${s.id}" is already used`);if(o.add(s.id),typeof s.label!="string"||!s.label.trim())throw new Error(`${u}: needs a label`);if(s.builtin!==void 0)throw new Error(`${u}: packs describe an engine, not a built-in effect`);if(!s.engine||typeof s.engine!="object")throw new Error(`${u}: needs an engine`);if(s.engine.mix?.mode!==void 0&&!Qn.includes(s.engine.mix.mode))throw new Error(`${u}: mix mode must be one of ${Qn.join(", ")}`);const c=(Array.isArray(s.params)?s.params:[]).map((y,h)=>{const d=`${u}, param ${h+1}`;if(!y||typeof y.id!="string"||!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(y.id))throw new Error(`${d}: id must be a word`);if(!Qa.includes(y.kind))throw new Error(`${d}: kind must be one of ${Qa.join(", ")}`);if(y.kind==="enum"&&(!Array.isArray(y.options)||!y.options.length))throw new Error(`${d}: an enum needs options`);if(_1(y,y.default)===void 0)throw new Error(`${d}: default ${JSON.stringify(y.default)} doesn't fit a ${y.kind}`);return{...y,label:typeof y.label=="string"&&y.label?y.label:y.id}}),x={id:s.id,label:s.label.trim(),category:typeof s.category=="string"&&s.category.trim()?s.category.trim():"Other",...typeof s.description=="string"&&{description:s.description},...typeof s.duration=="number"&&Number.isFinite(s.duration)&&{duration:Math.min(2,Math.max(.04,s.duration))},engine:s.engine,params:c,pack:n};try{Za(x);for(const y of c.filter(h=>h.kind==="enum"))for(const h of y.options)Za(x,{[y.id]:h.value})}catch(y){throw new Error(`${u}: ${y.message}`)}return x});return{name:n,...typeof i.version=="number"&&{version:i.version},...typeof i.author=="string"&&{author:i.author},...typeof i.license=="string"&&{license:i.license},transitions:r}}const Ey=[Ai(My),Ai(vy)],er=async()=>lx(await sx(),"transition-packs.json");Me((t,e)=>{const i=async n=>{t({packs:n}),await ye.writeText(await er(),JSON.stringify({packs:n}))};return{packs:[],loaded:!1,async load(){if(!e().loaded)try{const n=JSON.parse(await ye.readText(await er())),o=[];for(const r of n.packs??[])try{o.push(Ai(r,l=>tr(l)!==void 0||o.some(a=>a.transitions.some(s=>s.id===l))))}catch{}t({packs:o,loaded:!0})}catch{t({loaded:!0})}},async add(n){await e().load();const o=e().packs.filter(l=>l.name.toLowerCase()!==n.name.toLowerCase()),r=Ai(n,l=>tr(l)!==void 0||o.some(a=>a.transitions.some(s=>s.id===l)));await i([...o,r].sort((l,a)=>l.name.localeCompare(a.name)))},async remove(n){await e().load(),await i(e().packs.filter(o=>o.name!==n))}}});const tr=t=>$y.find(e=>e.id===t)??Ey.flatMap(e=>e.transitions).find(e=>e.id===t);Me(()=>({busy:{},errors:{}}));Me(()=>({painting:!1,erase:!1,size:8,feather:30}));const Ly={font:"IBM Plex Sans",weight:700,size:7,color:"#ffffff",align:"center",x:.5,y:.5,letterSpacing:0,lineHeight:1.15,uppercase:!1,box:!1,boxColor:"#000000",boxOpacity:.6,shadow:"soft",stroke:0,strokeColor:"#000000"},Dy=t=>({...t,style:{...Ly,...t.style},runs:t.runs?.length&&t.runs.map(e=>e.text).join("")===t.text?t.runs:void 0}),ji=[{id:"red",name:"Red",color:Ae.channel.primariesR},{id:"yellow",name:"Yellow",color:Ae.label.yellow},{id:"green",name:"Green",color:Ae.label.green},{id:"blue",name:"Blue",color:Ae.label.blue},{id:"purple",name:"Purple",color:Ae.label.purple},{id:"grey",name:"Grey",color:Ae.label.grey}],w1=t=>ji.find(e=>e.id===t).color,Do=t=>ji.find(e=>e.id===t).name;function Go(t){const e=Number(t?.rating);return{rating:Number.isFinite(e)?Math.max(0,Math.min(5,Math.round(e))):0,flag:t?.flag==="picked"||t?.flag==="rejected"?t.flag:null,label:ji.some(i=>i.id===t?.label)?t.label:null}}const ir={rating:0,atLeast:!0,flag:null,labels:[]},k1=t=>t.rating>0||!!t.flag||t.labels.length>0;function Gy(t,e){return!(e.rating>0&&(e.atLeast?t.rating<e.rating:t.rating!==e.rating)||e.flag&&t.flag!==e.flag||e.labels.length&&(!t.label||!e.labels.includes(t.label)))}const Cy=(t,e)=>e==="all"||e==="photos"===t;function Py(t,e,i,n,o){const r=k1(n),l={all:0,videos:0,photos:0},a=[];for(const s of t){if(r&&!Gy(e(s.path),n))continue;const u=i(s);l.all++,l[u?"photos":"videos"]++,Cy(u,o)&&a.push(s)}return{shown:a,counts:l}}function gn(t){const e=[];return t.rating&&e.push(`${t.atLeast?"≥":""}${t.rating}★`),t.flag&&e.push(t.flag==="picked"?"Picked":"Rejected"),t.labels.length&&e.push(t.labels.map(Do).join(", ")),e.join(" · ")}const $i=()=>({adjustments:D(),trim:null,rating:0,flag:null,label:null,conform:null}),Fy=$i();function ft(t){const e=X.getState().media[t];return e&&!("error"in e)?!!e.still:/\.(jpe?g|png|heic|heif|tiff?|raf|dng)$/i.test(t)}const nr=(t,e)=>ft(t)?Ds(e,t):Q0(e);function or(t,e){if(!t){const i=$i();return{...i,adjustments:{...i.adjustments,colorScience:2}}}try{const i=JSON.parse(t),n=i.conform&&io(i.conform)!==1?{audio:"mute",...i.conform}:null,o=Ds(fo(i.adjustments),e);o.masks&&(o.masks=uo(o.masks,e)),o.skinPeople&&(o.skinPeople=e),o.fogDepth&&(o.fogDepth=e);const r=Ri(i.speed);return{adjustments:o,trim:i.trim??null,...Go(i),conform:n,...r!==1&&{speed:r},...Oo(i.nodeLayout)&&{nodeLayout:Oo(i.nodeLayout)},...ar(i.titles)&&{titles:ar(i.titles)}}}catch{return $i()}}function Ri(t){if(typeof t!="number"||!Number.isFinite(t))return 1;const e=Math.min(Xu,Math.max(Uu,t));return Math.abs(e-1)<1e-6?1:+e.toFixed(3)}function ar(t){if(!Array.isArray(t))return;const e=t.filter(i=>i&&typeof i=="object"&&typeof i.id=="string"&&i.style).map(i=>Dy(i));return e.length?e:void 0}function rr(t){try{return!!t&&JSON.parse(t).adjustments?.input!==void 0}catch{return!1}}const Ny=t=>!!t&&(!J0(t.adjustments)||!!t.trim||!!t.conform||Ri(t.speed)!==1||!!t.titles?.length),zy=(t,e="rec709")=>!t||!Ny(t)&&!Oy(t)&&t.adjustments.input===e,Oy=t=>!!t&&(!!t.rating||!!t.flag||!!t.label),q={get(t,e){try{const i=localStorage.getItem(t);return i?JSON.parse(i):e}catch{return e}},set(t,e){try{localStorage.setItem(t,JSON.stringify(e))}catch{}}};async function Iy(t,e,i,n,o){const{measureAutoTone:r,withAutoTone:l,describeAutoTone:a}=await $1(async()=>{const{measureAutoTone:h,withAutoTone:d,describeAutoTone:m}=await import("./autoExposure-DReuW83c.js");return{measureAutoTone:h,withAutoTone:d,describeAutoTone:m}},__vite__mapDeps([0,1,2,3,4]),import.meta.url),s=X.getState,u=Object.fromEntries(e.map(h=>[h,s().edit(h).adjustments]));let c=0,x="";const y={};for(const h of e)try{const d=await r(h,i[h]);if(s().edit(h).adjustments!==u[h])continue;o(h,l(u[h],d,!0)),y[h]=d,c++,x=a(d)}catch{}return c&&s().toast(n?`Auto exposure set on ${c} of ${e.length} item${e.length>1?"s":""} before “${t}”`:`“${t}” on the shot's own exposure · ${x}`,"success"),y}const jy=Cs(4),By=Cs(3),sr=new Set,kt=new Map,vn=new Map;let zt=!1;const bn=new Set,X=Me((t,e)=>{const i=a=>{clearTimeout(kt.get(a)),kt.set(a,setTimeout(()=>{const s=e().edits[a],u=e().media[a],c=zy(s,u&&!("error"in u)&&u.logProfile||"rec709");ye.writeSidecar(a,c?null:JSON.stringify({version:1,...s,adjustments:X0(s.adjustments)},null,2)).catch(x=>e().toast(String(x),"error"))},400))},n=(a,s)=>{t(u=>({edits:{...u.edits,[a]:s(u.edits[a]??$i())}})),i(a)},o=(a,s)=>{s&&t(u=>{const c=u.edits[a];return!c||c.adjustments.input!=="rec709"?{}:{edits:{...u.edits,[a]:{...c,adjustments:ta(c.adjustments,s)}}}})},r=a=>{const s=e(),u=s.videos.filter(xa).length,c=u>0&&u<s.videos.length?a??"all":"all";return Py(s.videos,x=>Go(s.edits[x]),xa,s.tagFilter,c).shown},l=a=>{const s=e();return a?.length?a:s.view!=="library"&&s.activePath?s.selection.length>1&&s.selection.includes(s.activePath)?s.selection:[s.activePath]:s.selection};return{view:"library",returnView:"library",prevView:"library",catalog:q.get("rr.catalog",{layout:"grid",size:240,sort:"name",descending:!1,showInfo:!0}),roots:q.get("rr.roots",[]),hiddenFolders:q.get("rr.hiddenFolders",[]),missingRoots:[],expanded:{},children:{},currentFolder:null,navHistory:[],navIndex:-1,loadingFolder:null,videos:[],audioFiles:[],edits:{},media:{},thumbs:{},selection:[],selectionOrder:null,activePath:null,colorPath:null,past:[],future:[],pendingBase:null,clipboard:null,showOriginal:!1,splitView:!1,showSkinMask:!1,wbPicking:!1,spreadPicking:null,spreadShow:null,previewBypass:[],rightPanel:"adjust",userPresets:q.get("rr.presets",[]),presetGroups:q.get("rr.presetGroups",[]),autoExposePreset:q.get("rr.autoExposePreset",!0),favoritePresets:q.get("rr.presetFavorites",[]),toggleFavoritePreset(a){const u=e().favoritePresets.includes(a)?e().favoritePresets.filter(c=>c!==a):[...e().favoritePresets,a];q.set("rr.presetFavorites",u),t({favoritePresets:u})},builtInPresets:Sc(),setBuiltInPresets:a=>t({builtInPresets:a}),toasts:[],tagFilter:ir,async addRoot(a){if(e().roots.some(u=>a!==u&&a.startsWith(u.replace(/\/$/,"")+"/"))){await e().openFolder(a),await e().revealFolder(a);return}const s=e().roots.includes(a)?e().roots:[...e().roots,a];q.set("rr.roots",s),t({roots:s}),await e().openFolder(a),await e().toggleExpand(a)},hideFolder(a){const s=[...new Set([...e().hiddenFolders,a])];q.set("rr.hiddenFolders",s),t({hiddenFolders:s});const u=e().currentFolder;u&&(u===a||u.startsWith(a+"/"))?e().openFolder(a.slice(0,a.lastIndexOf("/"))||a):u&&a.startsWith(u+"/")&&e().refreshFolder()},unhideChildren(a){const s=e().hiddenFolders.filter(c=>c.slice(0,c.lastIndexOf("/"))!==a);q.set("rr.hiddenFolders",s),t({hiddenFolders:s});const u=e().currentFolder;u&&(u===a||a.startsWith(u+"/")||u.startsWith(a+"/"))&&e().refreshFolder()},async trashFolder(a){await ye.moveToTrash(a);const s=a.slice(0,a.lastIndexOf("/")),u=y=>y===a||y.startsWith(a+"/"),c=e().roots.filter(y=>!u(y));q.set("rr.roots",c),t(y=>({roots:c,children:Object.fromEntries(Object.entries(y.children).filter(([h])=>!u(h)).map(([h,d])=>[h,h===s?d.filter(m=>m.path!==a):d]))}));const x=e().currentFolder;x&&u(x)?s&&c.some(y=>s===y||s.startsWith(y+"/"))?await e().openFolder(s):t({currentFolder:null,videos:[],audioFiles:[],selection:[]}):x&&a.startsWith(x+"/")&&await e().refreshFolder()},removeRoot(a){const s=e().roots.filter(u=>u!==a);q.set("rr.roots",s),t(u=>({roots:s,missingRoots:u.missingRoots.filter(c=>c!==a)}))},async checkRoots(){if(!Si())return;const a=e().roots,s=await Promise.all(a.map(c=>ye.pathExists(c).catch(()=>!0))),u=a.filter((c,x)=>!s[x]);u.join(`
`)!==e().missingRoots.join(`
`)&&t({missingRoots:u})},removeMissingRoots(){const a=new Set(e().missingRoots);if(!a.size)return 0;const s=e().roots.filter(x=>!a.has(x)),u=x=>[...a].some(y=>x===y||x.startsWith(y+"/")),c=e().hiddenFolders.filter(x=>!u(x));return q.set("rr.roots",s),q.set("rr.hiddenFolders",c),t({roots:s,hiddenFolders:c,missingRoots:[]}),a.size},async toggleExpand(a){const s=!e().expanded[a];if(t(u=>({expanded:{...u.expanded,[a]:s}})),s&&!e().children[a])try{const u=await ye.listDir(a);t(c=>({children:{...c.children,[a]:u.folders}}))}catch(u){e().toast(String(u),"error")}},async revealFolder(a){for(const s of Mc(e().roots,a))if(!e().expanded[s])await e().toggleExpand(s);else if(!e().children[s]){const u=await ye.listDir(s).catch(()=>null);u&&t(c=>({children:{...c.children,[s]:u.folders}}))}},goBack(){const a=e().navIndex-1;a<0||(zt=!0,t({navIndex:a}),e().openFolder(e().navHistory[a]))},goForward(){const a=e().navIndex+1;a>=e().navHistory.length||(zt=!0,t({navIndex:a}),e().openFolder(e().navHistory[a]))},async openFolder(a){t({loadingFolder:a});try{const s=await ye.listDir(a,e().catalog.subfolders!==!1),u=e().hiddenFolders.filter(x=>x.startsWith(a+"/"));if(u.length){const x=y=>!u.some(h=>y.path.startsWith(h+"/"));s.videos=s.videos.filter(x),s.audio=(s.audio??[]).filter(x)}const c={...e().edits};for(const x of s.videos)c[x.path]=or(x.sidecar,x.path);if(t(x=>({currentFolder:a,videos:s.videos,audioFiles:s.audio??[],edits:c,selection:x.view==="editor"&&x.activePath?[x.activePath]:[],children:{...x.children,[a]:s.folders}})),q.set("rr.lastFolder",a),zt)zt=!1;else if(e().navHistory[e().navIndex]!==a){const x=[...e().navHistory.slice(0,e().navIndex+1),a].slice(-50);t({navHistory:x,navIndex:x.length-1})}s.truncated&&e().toast(`Showing the first ${s.videos.length+s.audio.length} files: this folder holds more. Open a subfolder to see the rest.`);for(const x of s.videos){if(rr(x.sidecar))continue;const y=e().media[x.path];y&&!("error"in y)?o(x.path,y.logProfile):bn.add(x.path)}}catch(s){e().toast(String(s),"error")}finally{zt=!1,e().loadingFolder===a&&t({loadingFolder:null})}},async refreshFolder(){const a=e().currentFolder;if(a){const s=e().view;await e().openFolder(a),t({view:s})}},ensureMedia(a){const s=e().media[a];if(s&&!("error"in s&&Hu(s)))return Promise.resolve("error"in s?null:s);let u=vn.get(a);return u||(u=Wu(()=>jy(()=>qu(`probe ${a}`,ye.probe(a),3e4,a))).then(c=>(t(x=>({media:{...x.media,[a]:c}})),bn.delete(a)&&o(a,c.logProfile),c)).catch(c=>(Ps(c)||t(x=>({media:{...x.media,[a]:{error:String(c),at:Date.now()}}})),null)).finally(()=>vn.delete(a)),vn.set(a,u)),u},async ensureThumb(a){if(e().thumbs[a]!==void 0)return;t(u=>({thumbs:{...u.thumbs,[a]:""}}));const s=await e().ensureMedia(a);if(!s){sr.has(a)||(sr.add(a),setTimeout(()=>{t(u=>{const{[a]:c,...x}=u.thumbs;return{thumbs:x}}),e().ensureThumb(a)},Fs+1e3));return}if(s.hasVideo)try{const u=await By(()=>ye.thumbnail(a,s.duration));t(c=>({thumbs:{...c.thumbs,[a]:Bu(u)}}))}catch{}},select(a,s="single"){const u=e();if(s==="toggle")t({selection:u.selection.includes(a)?u.selection.filter(c=>c!==a):[...u.selection,a]});else if(s==="range"&&u.selection.length){const c=u.selectionOrder??r(u.catalog.show).map(m=>m.path),x=c.indexOf(u.selection[u.selection.length-1]),y=c.indexOf(a),[h,d]=x<y?[x,y]:[y,x];t({selection:Array.from(new Set([...u.selection,...c.slice(h,d+1)]))})}else t({selection:[a]})},setSelectionOrder(a){t({selectionOrder:a})},selectAll(){t({selection:e().selectionOrder??r(e().catalog.show).map(a=>a.path)})},clearSelection(){const a=e();t({selection:a.view==="editor"&&a.activePath?[a.activePath]:[]})},openEditor(a){const s=e().view;e().loadEdit(a),t({view:"editor",returnView:s==="editor"?e().returnView:s,activePath:a,colorPath:a,selection:[a],past:[],future:[],pendingBase:null,showOriginal:!1})},closeEditor(){e().commit(),t({view:e().returnView,showOriginal:!1,colorPath:e().activePath})},setView(a){if(a==="editor"){const s=e().colorPath??e().activePath??e().selection[0];s&&e().openEditor(s);return}e().commit(),t({view:a,prevView:e().view,showOriginal:!1,...e().view==="editor"?{colorPath:e().activePath}:{}})},setActive(a){a!==e().activePath&&(e().commit(),a&&e().loadEdit(a),t({activePath:a,past:[],future:[],pendingBase:null}))},setCatalog(a){const s={...e().catalog,...a};q.set("rr.catalog",s),t({catalog:s})},async loadEdit(a){const s=e().edits[a];if(s)return s;const u=await ye.readSidecar(a).catch(()=>null);let c=or(u,a),x=!1;if(!rr(u)){const y=await e().ensureMedia(a);x=!y,y?.logProfile&&(c={...c,adjustments:ta(c.adjustments,y.logProfile)})}return e().edits[a]||t(y=>({edits:{...y.edits,[a]:c}})),x&&bn.add(a),e().edits[a]},async reloadEdits(a){const s=[];for(const u of a){clearTimeout(kt.get(u)),kt.delete(u);const c=e().edits[u];t(y=>{const{[u]:h,...d}=y.edits;return{edits:d}});const x=await e().loadEdit(u);JSON.stringify(c)!==JSON.stringify(x)&&s.push(u),u===e().activePath&&t({past:[],future:[],pendingBase:null})}return s},async restoreSidecar(a,s){clearTimeout(kt.get(a)),kt.delete(a),await ye.writeSidecar(a,s),await e().reloadEdits([a])},stepClip(a){const s=e(),u=r(s.catalog.stripShow).map(y=>y.path),c=u.indexOf(s.activePath??""),x=u[c+a];x&&s.openEditor(x)},edit(a){const s=a??e().activePath;return s&&e().edits[s]||Fy},update(a,s=!0){const u=e().activePath;if(!u)return;const c=e().edit(u).adjustments,x=e().pendingBase??c,y=a(c);n(u,h=>({...h,adjustments:y})),s?t(h=>({past:[...h.past.slice(-99),x],future:[],pendingBase:null})):e().pendingBase||t({pendingBase:c})},async updateFor(a,s){if(a===e().activePath&&e().view==="editor")return e().update(s);await e().loadEdit(a),n(a,u=>({...u,adjustments:s(u.adjustments)}))},commit(){const a=e().pendingBase;a&&t(s=>({past:[...s.past.slice(-99),a],future:[],pendingBase:null}))},undo(){const a=e(),s=a.activePath;if(!s||!a.past.length)return;const u=a.past[a.past.length-1],c=a.edit(s).adjustments;t({past:a.past.slice(0,-1),future:[c,...a.future],pendingBase:null}),n(s,x=>({...x,adjustments:u}))},redo(){const a=e(),s=a.activePath;if(!s||!a.future.length)return;const[u,...c]=a.future,x=a.edit(s).adjustments;t({future:c,past:[...a.past,x],pendingBase:null}),n(s,y=>({...y,adjustments:u}))},resetAdjustments(a){for(const s of l(a))s===e().activePath&&t(u=>({past:[...u.past,u.edit(s).adjustments],future:[]})),n(s,u=>({...u,adjustments:{...D(u.adjustments.input),colorScience:2}}))},setTrim(a){const s=e().activePath;s&&n(s,u=>({...u,trim:a}))},async setTrimFor(a,s){await e().loadEdit(a),n(a,u=>({...u,trim:s}))},async setConform(a,s,u){const c=await Promise.all(a.map(y=>e().ensureMedia(y)));await Promise.all(a.map(y=>e().loadEdit(y)));let x=0;return a.forEach((y,h)=>{const d=c[h];if(!d?.hasVideo||d.still)return;const m=e().edits[y]?.conform??null,g=yl(s,d.fps,u??m?.audio??"mute");JSON.stringify(g)!==JSON.stringify(m)&&(x++,n(y,b=>({...b,conform:g})))}),x},async setFileSpeed(a,s){const u=await Promise.all(a.map(y=>e().ensureMedia(y)));await Promise.all(a.map(y=>e().loadEdit(y)));const c=Ri(s);let x=0;return a.forEach((y,h)=>{const d=u[h];!d?.hasVideo||d.still||Ri(e().edits[y]?.speed)!==c&&(x++,n(y,m=>{const{speed:g,...b}=m;return c===1?b:{...b,speed:c}}))}),x},setNodeLayout(a,s){n(a,u=>({...u,nodeLayout:s}))},setTitles(a,s){n(a,u=>{const{titles:c,...x}=u;return s.length?{...x,titles:s}:x})},setRating(a,s){for(const u of l(s))n(u,c=>({...c,rating:a}))},setFlag(a,s){for(const u of l(s))n(u,c=>({...c,flag:a}))},setLabel(a,s){for(const u of l(s))n(u,c=>({...c,label:a}))},tagTargets:()=>l(),copyLook(){const a=e().view==="editor"?e().activePath:e().selection[0];a&&(t({clipboard:oa(e().edit(a).adjustments)}),e().toast("Copied the look — paste it onto other clips with ⌘V","success"))},pasteLook(a,s=!1){const u=e().clipboard;if(!u)return;const c=l(a),x=Object.fromEntries(c.map(h=>[h,e().edit(h).adjustments]));for(const h of c)h===e().activePath&&t(d=>({past:[...d.past,d.edit(h).adjustments],future:[]})),n(h,d=>({...d,adjustments:nr(h,nu(d.adjustments,u,s))}));if(!c.length)return;const y=`${c.length} clip${c.length>1?"s":""}`;if(s)return void e().toast(`Pasted the whole grade onto ${y}`,"success");e().toast(`Pasted the look onto ${y} · kept each one's exposure and white balance`,"success",{label:"Paste all",run:()=>{for(const h of c)n(h,d=>({...d,adjustments:x[h]}));e().pasteLook(c,!0)}})},setAutoExposePreset(a){q.set("rr.autoExposePreset",a),t({autoExposePreset:a})},applyPreset(a,s,u=!1,c=!1,x=e().autoExposePreset){const y=l(s),h=Object.fromEntries(y.map(m=>[m,e().edit(m).adjustments])),d=x?y.filter(m=>h[m].exposure===0):[];for(const m of y)m===e().activePath&&t(g=>({past:[...g.past,g.edit(m).adjustments],future:[]})),n(m,g=>{let b=dc(g.adjustments,a,c);if(a.geometry&&ft(m)&&(b={...b,...structuredClone(a.geometry)}),a.masks?.length&&ft(m)){const _=e().media[m],w=_&&!("error"in _)?rx(structuredClone(a.masks),b,_.width,_.height):structuredClone(a.masks);b={...b,masks:uo(w,m)}}return{...g,adjustments:nr(m,b)}});if(y.length>1||u&&y.length){const m=y.length;e().toast(`${c?"Re-applied":"Applied"} “${a.name}” to ${m===1?"1 item":`${m} items`}`,"success",{label:"Undo",run:()=>{for(const g of y)n(g,b=>({...b,adjustments:h[g]}));e().toast(`Undid “${a.name}” on ${m===1?"1 item":`${m} items`}`)}})}if(d.length)return Iy(a.name,d,h,y.length>1||u,(m,g)=>n(m,b=>({...b,adjustments:g})))},savePreset(a){const s=e().activePath;if(!s)return;const u=e().edit(s).adjustments;if(u.colorScience!==2){e().toast("This clip is on Legacy colour: convert it to Color Science 2 first, then save the preset","info");return}const c={id:`user-${Date.now()}`,name:a,look:oa(u),colorScience:2},x=[...e().userPresets,c];q.set("rr.presets",x),t({userPresets:x}),e().toast(`Saved preset “${a}”`,"success")},addPreset(a){const s=[...e().userPresets,a];q.set("rr.presets",s),t({userPresets:s})},importPresets(a,s=[]){const u=new Map(a.map(d=>[d.id,d])),c=e().userPresets,x=c.filter(d=>u.has(d.id)).length,y=[...c.map(d=>u.get(d.id)??d),...[...u.values()].filter(d=>!c.some(m=>m.id===d.id))],h=[...e().presetGroups];for(const d of s)d&&!h.includes(d)&&h.push(d);for(const d of u.values())d.group&&!h.includes(d.group)&&h.push(d.group);return q.set("rr.presets",y),q.set("rr.presetGroups",h),t({userPresets:y,presetGroups:h}),{added:u.size-x,replaced:x}},renamePreset(a,s){const u=e().userPresets.map(c=>c.id===a?{...c,name:s}:c);q.set("rr.presets",u),t({userPresets:u})},setPresetCs2(a,s){const u=e().userPresets.map(c=>{if(c.id!==a)return c;const{cs2:x,...y}=c;return s?{...y,cs2:s}:y});q.set("rr.presets",u),t({userPresets:u})},deletePreset(a){const s=e().userPresets.filter(u=>u.id!==a);q.set("rr.presets",s),t({userPresets:s})},addPresetGroup(a){const s=en(a);if(!s||e().presetGroups.includes(s)||e().userPresets.some(c=>c.group===s))return!1;const u=[...e().presetGroups,s];return q.set("rr.presetGroups",u),t({presetGroups:u}),!0},renamePresetGroup(a,s){const u=en(s);if(!u||u===a)return!1;const c=m=>ct(m,a)?u+m.slice(a.length):m,x=new Set([...e().presetGroups,...e().userPresets.flatMap(m=>m.group?[m.group]:[])]);if([...x].filter(m=>ct(m,a)).some(m=>x.has(c(m))&&!ct(c(m),a)))return!1;const h=[...new Set(e().presetGroups.map(c))],d=e().userPresets.map(m=>m.group&&ct(m.group,a)?{...m,group:c(m.group)}:m);return q.set("rr.presetGroups",h),q.set("rr.presets",d),t({presetGroups:h,userPresets:d}),!0},deletePresetGroup(a,s=!1){const u=e().presetGroups.filter(y=>!ct(y,a)),x=(s?e().userPresets.filter(y=>!y.group||!ct(y.group,a)):e().userPresets).map(y=>{if(!y.group||!ct(y.group,a))return y;const{group:h,...d}=y;return d});q.set("rr.presetGroups",u),q.set("rr.presets",x),t({presetGroups:u,userPresets:x})},setPresetGroup(a,s){const u=e().userPresets.map(x=>{if(x.id!==a)return x;const{group:y,...h}=x;return s?{...h,group:s}:h}),c=s&&!e().presetGroups.includes(s)?[...e().presetGroups,s]:e().presetGroups;q.set("rr.presetGroups",c),q.set("rr.presets",u),t({presetGroups:c,userPresets:u})},movePresetGroup(a,s){const{userPresets:u,presetGroups:c}=e();if(!gc(u,c,a,s))return!1;const x=Re(a).sub===null?Bs(u,c,a,s):qs(u,c,a,s);return q.set("rr.presetGroups",x),t({presetGroups:x}),!0},movePreset(a,s){const u=pc(e().userPresets,a,s);if(u===e().userPresets)return;const c=ti(u,e().presetGroups);q.set("rr.presets",u),q.set("rr.presetGroups",c),t({userPresets:u,presetGroups:c})},moveCategoryToPack(a,s){const{sub:u}=Re(a);if(u===null||en(s)!==s||s.includes($t))return!1;const c=s+$t+u;if(!e().renamePresetGroup(a,c))return!1;const x=ti(e().userPresets,e().presetGroups).filter(d=>d!==c),y=x.reduce((d,m,g)=>Re(m).top===s?g+1:d,x.length),h=[...x.slice(0,y),c,...x.slice(y)];return q.set("rr.presetGroups",h),t({presetGroups:h}),!0},setShowOriginal(a){t(a?{showOriginal:!0,splitView:!1}:{showOriginal:!1})},togglePreviewBypass(a){const s=e().previewBypass,u=a.every(c=>s.includes(c));t({previewBypass:u?s.filter(c=>!a.includes(c)):[...new Set([...s,...a])]})},setSplitView(a){t(a?{splitView:!0,showOriginal:!1}:{splitView:!1})},setRightPanel(a){t({rightPanel:a})},setTagFilter(a){if(t({tagFilter:a?{...e().tagFilter,...a}:ir}),e().view==="library"&&e().selection.length){const s=new Set(r(e().catalog.show).map(c=>c.path)),u=e().selection.filter(c=>s.has(c));u.length!==e().selection.length&&t({selection:u})}},toast(a,s="info",u,c){const x=Date.now()+Math.random();t(h=>({toasts:[...h.toasts,{id:x,message:a,kind:s,action:u}]}));const y=c??(s==="error"?6e3:u?7e3:2600);return y!==1/0&&setTimeout(()=>e().dismissToast(x),y),x},updateToast(a,s){t(u=>({toasts:u.toasts.map(c=>c.id===a?{...c,...s}:c)}))},dismissToast(a){t(s=>({toasts:s.toasts.filter(u=>u.id!==a)}))}}}),_n=t=>`${+(t*100).toFixed(t===.5||t===1?0:1)} %`;function qy({paths:t,wrap:e}){const i=X($=>$.edits),n=X($=>$.media),[o,r]=G.useState(null),[l,a]=G.useState(null),s=t.join(`
`);G.useEffect(()=>{for(const $ of s.split(`
`).filter(Boolean))X.getState().ensureMedia($),X.getState().loadEdit($)},[s]);const u=t.map($=>{const O=n[$];return O&&!("error"in O)?O:null}),c=t.filter(($,O)=>u[O]?.hasVideo);if(!c.length)return f.jsx("div",{className:"text-body text-faint",children:t.length?"Reading clip…":"No clip selected."});const x=c.map($=>i[$]?.conform??null),y=[...new Set(c.map($=>rt(u[t.indexOf($)].fps)))],h=[...new Set(x.map($=>$?rt($.fps):"native"))],d=h.length===1?h[0]:null,m=y.length===1?y[0]:null,g=[...new Set(x.map($=>io($)))],b=g.length===1?g[0]:null,_=x.filter($=>!!$),w=c.some($=>u[t.indexOf($)]?.hasAudio),v=[...new Set(_.map($=>$.audio))],k=v.length===1?v[0]:null,A=c.length>1,S=A?`${c.length} clips`:"Clip",R=$=>a(O=>({key:$,n:(O?.n??0)+1})),E=async($,O,Q)=>{R($),r($);try{let H=0;const K=async()=>{H=await O()};await(e?e(K):K()),H&&X.getState().toast(Q(H),"success")}catch(H){X.getState().toast(String(H),"error")}finally{r(null)}},z=$=>E(String($??"native"),()=>X.getState().setConform(c,$),O=>{const Q=A?`${O} clip${O>1?"s":""}`:"Clip";if($===null)return`${Q} back to ${A?"their":"its"} shot frame rate`;const H=m?rt($)/m:null;return`${Q} now ${A?"play":"plays"} at ${ut($)} fps${H&&H!==1?` · ${_n(H)} speed, every frame`:""}`}),N=$=>E(`audio-${$}`,async()=>{const O=new Map;for(const H of c){const K=i[H]?.conform;K&&O.set(K.fps,[...O.get(K.fps)??[],H])}let Q=0;for(const[H,K]of O)Q+=await X.getState().setConform(K,H,$);return Q},()=>$==="keep"?"Keeping the sound, slowed with its pitch preserved":"Sound muted while conformed"),I=($,O,Q,H,K,ee=!1)=>f.jsxs("button",{disabled:ee||o!==null,onClick:H,title:K,className:`relative flex items-center justify-center gap-1 rounded-md px-2 py-1 text-body-sm font-medium tabular-nums transition-colors disabled:cursor-default ${l?.key===$?"rr-press":""} ${Q?"bg-text text-surface shadow-e2":"bg-surface-3 text-muted enabled:hover:text-text disabled:opacity-40"}`,children:[o===$&&f.jsx(Y1,{size:10,className:"animate-spin"}),O]},`${$}-${l?.key===$?l.n:0}`),V=d!==null&&d!=="native"&&!zo.includes(d)?[d]:[];return f.jsxs("div",{children:[f.jsxs("div",{className:"mb-2 flex items-center gap-1.5 text-body-sm",children:[f.jsx("span",{className:"rounded-md bg-surface-3 px-1.5 py-0.5 tabular-nums text-muted",title:`${S} shot at ${m?`${ut(m)} fps`:"different rates"}`,children:m?`${ut(m)}p`:"Mixed"}),f.jsx(B1,{size:11,className:`text-faint transition-transform duration-300 ${b!==1?"translate-x-0.5 text-glow":""}`}),f.jsx("span",{className:`rr-pop rounded-md px-1.5 py-0.5 tabular-nums ${d!=="native"&&d!==null?"bg-glow/15 text-glow":"bg-surface-3 text-muted"}`,children:d===null?"Mixed":d==="native"?"As shot":`${ut(d)} fps`},String(d)),f.jsx("span",{className:"rr-rise ml-auto text-faint",children:b===null?"Speeds differ":b===1?"Normal speed":`${_n(b)} speed`},`r-${b}`)]}),f.jsx(Wy,{ratio:b??1}),f.jsx("div",{className:"mb-1 mt-2.5 text-body-sm text-faint",children:"Play at"}),f.jsxs("div",{className:"flex flex-wrap gap-1",children:[I("native","Native",d==="native",()=>void z(null),"Play as shot"),[...zo,...V].map($=>I(String($),ut($),d===$,()=>void z($),m===$?`Already shot at ${ut($)} fps`:`Play every frame at ${ut($)} fps${m?` (${_n($/m)} speed)`:""}`,!A&&m===$))]}),_.length>0&&w&&f.jsxs("div",{className:"rr-enter mt-2.5",children:[f.jsx("div",{className:"mb-1 text-body-sm text-faint",children:"Clip sound"}),f.jsx("div",{className:"flex rounded-lg bg-surface-3/60 p-0.5",children:[["mute","Mute",ul,"Silence the clip while conformed"],["keep","Keep",ll,"Keep the sound, slowed or sped up with the pitch preserved"]].map(([$,O,Q,H])=>f.jsxs("button",{disabled:o!==null,onClick:()=>k!==$&&void N($),title:H,className:`flex flex-1 items-center justify-center gap-1.5 rounded-md py-1 text-body transition-colors ${l?.key===`audio-${$}`?"rr-press":""} ${k===$?"bg-text font-medium text-app":"text-muted hover:text-text"}`,children:[f.jsx(Q,{size:12})," ",O]},`${$}-${l?.key===`audio-${$}`?l.n:0}`))})]},"audio"),f.jsxs("p",{className:"mt-2 text-body-sm leading-relaxed text-faint",children:["As a clip attribute: every frame plays once at the new rate — true slow motion on a timeline of that rate. Saved with the",A?" clips":" clip",", so it applies on the Color page, on every timeline that uses ",A?"them":"it",", and in exports."]})]})}function Wy({ratio:t}){return f.jsx("div",{className:"space-y-1 rounded-lg bg-scrim-1 p-1.5","aria-hidden":!0,children:[1,t].map((i,n)=>f.jsx("div",{className:"flex h-[14px] overflow-hidden",children:Array.from({length:8},(o,r)=>f.jsx("div",{className:"shrink-0 pr-[2px] transition-[width] duration-500 ease-out motion-reduce:transition-none",style:{width:`${12.5/i}%`},children:f.jsx("div",{className:`grid h-full place-items-center rounded-sm text-micro tabular-nums ${n===0?"bg-surface-3 text-faint":t===1?"bg-surface-3 text-muted":"bg-glow/25 text-glow ring-1 ring-inset ring-glow/30"}`,children:r+1})},r))},n))})}var S1=R1();function Hy({x:t,y:e,items:i,onClose:n}){const o=G.useRef(null),[r,l]=G.useState({left:t,top:e});return G.useLayoutEffect(()=>{const a=o.current;if(!a)return;const{offsetWidth:s,offsetHeight:u}=a;l({left:Math.max(6,Math.min(t,window.innerWidth-s-6)),top:Math.max(6,Math.min(e,window.innerHeight-u-6))})},[t,e]),G.useEffect(()=>{const a=u=>!o.current?.contains(u.target)&&n(),s=u=>{u.key==="Escape"&&(u.preventDefault(),u.stopPropagation(),n())};return window.addEventListener("mousedown",a,!0),window.addEventListener("keydown",s,!0),window.addEventListener("scroll",n,!0),window.addEventListener("resize",n),window.addEventListener("blur",n),()=>{window.removeEventListener("mousedown",a,!0),window.removeEventListener("keydown",s,!0),window.removeEventListener("scroll",n,!0),window.removeEventListener("resize",n),window.removeEventListener("blur",n)}},[n]),S1.createPortal(f.jsx("div",{ref:o,role:"menu",className:"rr-pop fixed z-[90] min-w-[190px] rounded-xl border border-line/70 bg-surface-2/95 p-1 shadow-e3 backdrop-blur",style:r,onClick:a=>a.stopPropagation(),onDoubleClick:a=>a.stopPropagation(),onContextMenu:a=>{a.preventDefault(),a.stopPropagation()},children:i.map(a=>f.jsxs("div",{children:[a.separated&&f.jsx("div",{className:"mx-2 my-1 h-px bg-hairline-1"}),f.jsxs("button",{role:"menuitem",onClick:()=>{n(),a.onSelect()},className:`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-title-sm transition-colors active:scale-[0.98] ${a.danger?"text-danger hover:bg-danger/15":"text-text hover:bg-hairline-1"}`,children:[a.icon?f.jsx(a.icon,{size:14,className:a.danger?"":"text-muted"}):i.some(s=>s.icon)&&f.jsx("span",{className:"w-[14px] shrink-0"}),a.label]})]},a.label))}),document.body)}class Uy extends G.Component{constructor(){super(...arguments),this.state={error:null,attempt:0}}static getDerivedStateFromError(e){return{error:e}}componentDidCatch(e,i){console.error(`SPUD ${this.props.label} crashed:`,e,i.componentStack),ye.diagLog(`${this.props.label} crashed: ${e.message||String(e)}
${(i.componentStack??"").trim()}
${e.stack??""}`),X.getState().toast(`Something went wrong in this ${this.props.label}. It's been reset: try again.`,"error")}componentDidUpdate(e){this.state.error&&e.resetKey!==this.props.resetKey&&this.setState({error:null})}render(){const{error:e,attempt:i}=this.state;if(!e)return f.jsx(Xy,{children:this.props.children},i);const{label:n,action:o}=this.props;return f.jsx("div",{className:"grid h-full min-h-[160px] place-items-center p-4",children:f.jsxs("div",{className:"rr-pop flex max-w-[300px] flex-col items-center gap-2.5 rounded-xl bg-surface-2 px-4 py-4 text-center ring-1 ring-danger/30",children:[f.jsx("span",{className:"grid h-9 w-9 place-items-center rounded-full bg-danger/15 text-danger",children:f.jsx(rl,{size:18})}),f.jsxs("div",{className:"text-title-sm font-medium text-text",children:["This ",n," hit a problem"]}),f.jsx("p",{className:"line-clamp-3 break-words text-body-sm leading-snug text-faint",title:e.stack??e.message,children:e.message||String(e)}),f.jsxs("div",{className:"mt-1 flex gap-1.5",children:[f.jsxs("button",{onClick:()=>this.setState(r=>({error:null,attempt:r.attempt+1})),className:"rr-press flex items-center gap-1.5 rounded-lg bg-text px-3 py-1.5 text-body font-semibold text-app transition hover:bg-text active:scale-95",children:[f.jsx(Kr,{size:12})," Try again"]}),o&&f.jsx("button",{onClick:()=>{this.setState({error:null}),o.run()},className:"rounded-lg bg-surface-3 px-3 py-1.5 text-body text-text ring-1 ring-hairline-1 transition hover:bg-hairline-1 active:scale-95",children:o.label})]})]})})}}function Xy({children:t}){return f.jsx(f.Fragment,{children:t})}function Vy({w:t,h:e,size:i=14}){const n=i/Math.max(t,e);return f.jsx("span",{className:"grid shrink-0 place-items-center",style:{width:i,height:i},children:f.jsx("span",{className:"block rounded-xs border-[1.5px] border-current",style:{width:Math.max(5,t*n),height:Math.max(5,e*n)}})})}const lr=t=>Math.max(16,Math.min(8192,Math.round(t/2)*2));function ur({value:t,onChange:e,onDone:i}){const n=G.useRef(!1);return f.jsx("input",{value:t,inputMode:"numeric",onChange:o=>e(o.target.value.replace(/[^0-9]/g,"")),onFocus:o=>{n.current=!0,o.target.select()},onMouseUp:o=>{n.current&&o.preventDefault(),n.current=!1},onBlur:i,onKeyDown:o=>{o.stopPropagation(),o.key==="Enter"&&i()},className:"w-20 rounded-md bg-surface-3/60 px-2 py-1 text-right tabular-nums outline-none focus:ring-1 focus:ring-text/40"})}const wn=t=>`flex flex-col items-center gap-1 rounded-lg px-1 py-2 text-body-sm tabular-nums transition active:scale-[0.96] ${t?"bg-text font-medium text-app shadow-lift":"bg-surface-3/60 text-muted hover:bg-surface-3 hover:text-text"}`;function Yy({aspect:t,current:e,ownLabel:i,onChange:n}){const[o,r]=e,l=t===null,a=t==="custom",s=r>o,u=o===r,c=l||a?null:ly(t),[x,y]=G.useState(String(o)),[h,d]=G.useState(String(r));G.useEffect(()=>{y(String(o)),d(String(r))},[o,r]);const m=()=>{a?n({aspect:"custom",size:[r,o]}):c&&!u&&n({aspect:Ka(c,!s)})},g=()=>{const _=lr(Number(x)||o),w=lr(Number(h)||r);y(String(_)),d(String(w)),n({aspect:"custom",size:[_,w]})},b=l||u;return f.jsxs("div",{children:[f.jsxs("div",{className:"grid grid-cols-4 gap-1.5",children:[i&&f.jsxs("button",{className:wn(l),onClick:()=>n({aspect:null}),title:"Keep the source's own frame",children:[f.jsx("span",{className:"grid h-[18px] place-items-center",children:f.jsx(Nr,{size:14})}),i]}),ry.map(_=>{const w=Ka(_.id,s);return f.jsxs("button",{className:wn(c===_.id),onClick:()=>n({aspect:w}),title:_.note,children:[f.jsx(Vy,{w:sy(w)??1,h:1,size:18}),w]},_.id)}),f.jsxs("button",{className:wn(a),onClick:()=>n({aspect:"custom",size:[o,r]}),title:"Any width × height",children:[f.jsx("span",{className:"grid h-[18px] place-items-center text-title-sm leading-none",children:"⋯"}),"Custom"]})]}),f.jsx("div",{className:"mt-2 flex rounded-lg bg-surface-3/60 p-0.5",children:[!1,!0].map(_=>f.jsxs("button",{disabled:b,onClick:()=>_!==s&&m(),title:l?"Follows the source":u?"A square frame has no orientation":void 0,className:`flex flex-1 items-center justify-center gap-1.5 rounded-md py-1 text-body transition disabled:opacity-40 ${!b&&_===s?"bg-text font-medium text-app":"text-muted hover:text-text"}`,children:[_?f.jsx(tl,{size:13}):f.jsx(el,{size:13}),_?"Portrait":"Landscape"]},String(_)))}),a&&f.jsxs("div",{className:"mt-2 flex items-center gap-1.5 text-body",children:[f.jsx(ur,{value:x,onChange:y,onDone:g}),f.jsx("span",{className:"text-faint",children:"×"}),f.jsx(ur,{value:h,onChange:d,onDone:g}),f.jsx("span",{className:"text-faint",children:"px"})]})]})}function pi({children:t,active:e,className:i="",...n}){return f.jsx("button",{...n,className:`grid h-8 w-8 place-items-center rounded-lg transition-[color,background-color,transform] duration-150 enabled:active:scale-90 disabled:opacity-30 ${e?"bg-surface-3 text-text shadow-e1":"text-muted hover:bg-surface-2 hover:text-text"} ${i}`,children:t})}function Ky({value:t,onChange:e,size:i=14}){const[n,o]=G.useState(0),[r,l]=G.useState(0),a=n||t;return f.jsx("div",{className:"flex items-center gap-0.5",onMouseLeave:()=>o(0),children:[1,2,3,4,5].map(s=>f.jsx("button",{className:`leading-none transition-[color,transform] duration-150 hover:scale-125 active:scale-90 ${s<=a?n&&s>t?"text-text/60":"text-text":"text-faint hover:text-muted"} ${r&&s<=t?"rr-pop":""}`,style:{fontSize:i,animationDelay:`${(s-1)*45}ms`},onMouseEnter:()=>o(s),onClick:()=>{e(s===t?0:s),l(u=>u+1)},title:`${s} star${s>1?"s":""}`,children:"★"},`${s}-${s<=t?r:0}`))})}function Jy({items:t,active:e,onSelect:i,labeled:n=!1,footer:o}){const r=t.findIndex(a=>a.id===e),l=n?{w:58,h:54}:{w:32,h:32};return f.jsxs("div",{className:"relative flex flex-col gap-1 rounded-xl bg-surface p-1.5",children:[f.jsx("span",{className:`pointer-events-none absolute left-1.5 rounded-lg bg-surface-3 shadow-e2 transition-[top,opacity] duration-300 ease-[cubic-bezier(0.2,0.9,0.3,1.15)] motion-reduce:transition-none ${r<0?"opacity-0":"opacity-100"}`,style:{top:`calc(0.375rem + ${Math.max(0,r)} * (${l.h}px + 0.25rem))`,width:l.w,height:l.h},children:f.jsx("span",{className:"absolute -left-1.5 top-1/2 h-4 w-[3px] -translate-y-1/2 rounded-r-full bg-glow shadow-glow-sm"})}),t.map(({id:a,icon:s,label:u,short:c,node:x})=>f.jsxs("button",{onClick:()=>i(a),"aria-label":u,title:n?u:void 0,style:{width:l.w,height:l.h},className:`group relative z-10 flex flex-col items-center justify-center gap-1 rounded-lg transition-[color,background-color,transform] duration-150 active:scale-90 ${a===e?"text-text":"text-muted hover:bg-hairline-1 hover:text-text"}`,children:[x??f.jsx(s,{size:n?17:16}),n?f.jsx("span",{className:"text-caption font-medium leading-none",children:c??u}):f.jsx("span",{className:"pointer-events-none absolute right-full top-1/2 mr-2.5 -translate-y-1/2 translate-x-1 whitespace-nowrap rounded-md border border-hairline-2 bg-surface-3 px-2 py-1 text-body-sm font-medium text-text opacity-0 shadow-lg transition-[opacity,transform] duration-150 group-hover:translate-x-0 group-hover:opacity-100 group-hover:delay-300",children:u})]},a)),o]})}function Zy({title:t,disabled:e,done:i,onReset:n}){const[o,r]=G.useState(0);return f.jsx(pi,{title:t,disabled:e,onClick:()=>{n(),r(l=>l+1),X.getState().toast(i)},children:f.jsx("span",{className:o?"rr-spin-once":"",children:f.jsx(Kr,{size:15})},o)})}const Qy=Me(()=>({title:null,n:0})),e5=(t,e)=>{try{const i=localStorage.getItem(`rr.section.${t}`);return i==null?e:i==="1"}catch{return e}};function t5({title:t,children:e,defaultOpen:i=!0,active:n,onReset:o,right:r,icon:l,ai:a,onBypass:s,bypassed:u,tabs:c,open:x,onOpenChange:y,summary:h,focusKey:d,style:m,tool:g}){const[b,_]=G.useState(()=>e5(t,i)),w=x!==void 0,v=w?x:b,k=($,O=!1)=>{if(w)return y?.($,O);_($);try{localStorage.setItem(`rr.section.${t}`,$?"1":"0")}catch{}},A=G.useRef(null),S=Qy($=>$.title===t?$.n:0);G.useEffect(()=>{S&&(k(!0),A.current?.scrollIntoView({block:"start",behavior:"smooth"}))},[S]),G.useEffect(()=>{if(!d)return;const $=setTimeout(()=>A.current?.scrollIntoView({block:"start",behavior:"smooth"}),340);return()=>clearTimeout($)},[d]);const[R,E]=G.useState(v),[z,N]=G.useState(v),[I,V]=G.useState(!1);return G.useEffect(()=>{if(!I)return;const $=setTimeout(()=>V(!1),450);return()=>clearTimeout($)},[I]),G.useEffect(()=>{v&&E(!0),N(!1);const $=setTimeout(()=>{N(!0),v||E(!1)},320);return()=>clearTimeout($)},[v]),f.jsxs("div",{ref:A,style:m,"data-tool":g,className:`min-w-0 overflow-hidden rounded-xl transition-[background-color,box-shadow] duration-500 ${I?"bg-glow/10 shadow-[inset_0_0_0_1px_rgba(232,137,157,0.45)] duration-75":v?"bg-surface-2":"bg-surface-2/70 hover:bg-surface-2"}`,children:[f.jsxs("div",{className:`group/card flex min-w-0 items-center gap-1 py-2.5 pl-3.5 pr-2 ${v?"border-b border-hairline-1":""}`,children:[f.jsxs("button",{className:"group/title flex min-w-0 flex-1 items-center gap-2.5 text-left",onClick:$=>k(!v,$.altKey),title:h&&!v?`${t}: ${h}`:void 0,children:[l&&f.jsx(l,{size:16,className:`shrink-0 transition-colors ${u?"text-faint":"text-text/80 group-hover/title:text-text"}`}),f.jsx("span",{className:`truncate text-title font-medium transition-colors ${u?"text-faint line-through decoration-hairline-3":"text-text group-hover/title:text-text"}`,children:t}),a&&f.jsx("sup",{className:"-ml-1.5 text-micro font-bold text-glow",children:"AI"}),n&&!u&&f.jsx("span",{className:"rr-pop h-1.5 w-1.5 shrink-0 rounded-full bg-glow shadow-glow-sm",title:"Has adjustments"},"dot")]}),r,s&&n&&f.jsx("button",{className:`grid h-7 w-7 shrink-0 place-items-center rounded-md transition hover:bg-hairline-1 active:scale-90 ${u?"text-glow":"text-muted hover:text-text"}`,onClick:s,title:u?`Show ${t} again`:`Preview without ${t}`,children:u?f.jsx(U1,{size:15}):f.jsx(X1,{size:15})}),o&&n&&f.jsx("button",{className:"rr-pop grid h-7 w-7 shrink-0 place-items-center rounded-md text-muted transition hover:bg-hairline-1 hover:text-text active:scale-90",onClick:()=>{V(!0),o()},title:`Reset ${t}`,children:f.jsx(sl,{size:15})}),f.jsx("button",{className:"grid h-7 w-7 shrink-0 place-items-center rounded-md text-faint transition hover:bg-hairline-1 hover:text-text",onClick:$=>k(!v,$.altKey),"aria-label":v?"Collapse":"Expand",children:f.jsx(Ar,{size:15,className:`transition-transform duration-300 ${v?"rotate-180":""}`})})]}),h&&!v&&f.jsx("button",{className:"rr-enter -mt-1.5 block w-full min-w-0 truncate pb-2 pl-[42px] pr-3 text-left text-body-sm tabular-nums text-faint transition-colors hover:text-muted",onClick:$=>k(!0,$.altKey),children:h}),f.jsx("div",{className:`grid grid-cols-[minmax(0,1fr)] transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${v?"grid-rows-[1fr] opacity-100":"grid-rows-[0fr] opacity-0"}`,children:f.jsx("div",{className:`min-h-0 min-w-0 ${v&&z?"overflow-visible":"overflow-hidden"}`,children:R&&f.jsxs(f.Fragment,{children:[c,f.jsx("div",{className:`px-3.5 pb-3 pt-2 transition-opacity ${u?"opacity-50":""}`,children:e})]})})})]})}function i5({value:t,options:e,onChange:i,disabled:n}){const o=e.findIndex(x=>x.value===t),r=e.length,l=G.useRef(null),a=G.useRef(null),[s,u]=G.useState(!0),c=e.map(x=>x.label).join("\0");return G.useLayoutEffect(()=>{const x=l.current,y=a.current;if(!x||!y)return;const h=()=>{const m=x.clientWidth;if(!m)return;const g=Math.max(0,...Array.from(y.children).map(b=>b.offsetWidth));u(g*r+4<=m)};h();const d=new ResizeObserver(h);return d.observe(x),()=>d.disconnect()},[c,r]),f.jsxs("div",{ref:l,className:`relative min-w-0 transition-opacity ${n?"opacity-40":""}`,children:[f.jsx("div",{"aria-hidden":!0,className:"pointer-events-none invisible absolute inset-0 overflow-hidden",children:f.jsx("div",{ref:a,className:"absolute left-0 top-0 flex w-max whitespace-nowrap",children:e.map(x=>f.jsx("span",{className:"px-2.5 text-body font-medium",children:x.label},String(x.value)))})}),s?f.jsxs("div",{className:"relative flex h-8 rounded-lg bg-surface-3/60 p-0.5",children:[f.jsx("span",{className:`pointer-events-none absolute inset-y-0.5 rounded-md bg-text shadow-e2 transition-[left,opacity] duration-300 ease-[cubic-bezier(0.2,0.9,0.3,1.15)] motion-reduce:transition-none ${o<0?"opacity-0":""}`,style:{left:`calc(0.125rem + ${Math.max(0,o)} * (100% - 0.25rem) / ${r})`,width:`calc((100% - 0.25rem) / ${r})`}}),e.map(x=>f.jsx("button",{disabled:n,onClick:()=>i(x.value),className:`relative min-w-0 flex-1 truncate whitespace-nowrap rounded-md px-1 text-body transition-[color,transform] duration-150 enabled:active:scale-95 ${t===x.value?"font-medium text-app":"text-muted enabled:hover:text-text"}`,children:x.label},String(x.value)))]}):f.jsxs("select",{disabled:n,value:o<0?"":String(o),onChange:x=>i(e[Number(x.target.value)].value),className:"h-8 w-full min-w-0 cursor-pointer truncate rounded-lg bg-surface-3/60 px-2 text-body text-text outline-none transition hover:bg-surface-3 focus:ring-1 focus:ring-text/40",children:[o<0&&f.jsx("option",{value:"",disabled:!0}),e.map((x,y)=>f.jsx("option",{value:String(y),children:x.label},String(x.value)))]})]})}function cr({label:t,value:e,min:i,max:n,step:o=1,defaultValue:r=0,decimals:l=0,suffix:a="",track:s,onChange:u,onCommit:c,kf:x,extra:y,hint:h,hintTitle:d,formatValue:m,parseValue:g}){const[b,_]=G.useState(!1),[w,v]=G.useState(""),k=G.useRef(null);G.useEffect(()=>{b&&k.current?.select()},[b]);const A=ie=>Math.min(n,Math.max(i,ie)),S=m?m(e)+a:(e>0&&i<0?"+":"")+e.toFixed(l)+a,R=()=>{const ie=w.trim()===(m?m(e):e.toFixed(l)),le=g?g(w):parseFloat(w);!ie&&le!=null&&!Number.isNaN(le)&&(u(A(le)),c?.()),_(!1)},E=Math.abs(e-r)>1e-9,[z,N]=G.useState(0),I=()=>{u(r),c?.(),E&&N(ie=>ie+1)},V=ie=>{const le=(Math.min(n,Math.max(i,ie))-i)/(n-i||1);return`calc(${(le*100).toFixed(3)}% + ${((.5-le)*15).toFixed(2)}px)`},$=Ji.line,O=Ae.canvas.rgb245_245_247_92,[Q,H]=e<r?[V(e),V(r)]:[V(r),V(e)],K=E?`linear-gradient(90deg, ${$} ${Q}, ${O} ${Q}, ${O} ${H}, ${$} ${H})`:i<r&&r<n?`linear-gradient(90deg, \${base} calc(\${at(defaultValue)} - 1px), ${Ji.line} calc(\${at(defaultValue)} - 1px), ${Ji.line} calc(${V(r)} + 1px), ${$} calc(${V(r)} + 1px))`:void 0,ee=s??K;return f.jsxs("div",{className:"group min-w-0 py-1",children:[f.jsxs("div",{"data-anchor":t,className:"flex min-w-0 items-center justify-between text-title-sm leading-5",children:[x&&f.jsx(o5,{kf:x}),f.jsxs("span",{className:`min-w-0 flex-1 cursor-default truncate ${E||x?.state!=="none"&&x?"text-text":"text-muted"}`,onDoubleClick:I,title:d?`${t} · ${d}`:`${t} · double-click to reset`,children:[t,h&&f.jsx("span",{className:"ml-1.5 text-caption text-glow/75",children:h})]}),b?f.jsx("input",{ref:k,className:"ml-2 w-14 shrink-0 rounded-sm bg-surface-3 px-1 text-right text-body outline-none",value:w,onChange:ie=>v(ie.target.value),onBlur:R,onKeyDown:ie=>{ie.key==="Enter"&&R(),ie.key==="Escape"&&_(!1),ie.stopPropagation()}}):f.jsx("span",{className:`ml-2 shrink-0 tabular-nums cursor-text rounded-sm px-0.5 transition-colors hover:bg-hairline-1 ${E?"text-text":"text-muted"} ${z?"rr-flash":""}`,title:"Click to type a value",onClick:()=>{v(m?m(e):e.toFixed(l)),_(!0)},children:S},z),y&&f.jsx("span",{className:"ml-1.5 flex shrink-0 items-center",children:y})]}),f.jsx("input",{type:"range",className:"rr-slider w-full",style:ee?{"--track":ee}:void 0,min:i,max:n,step:o,value:e,onChange:ie=>u(parseFloat(ie.target.value)),onPointerUp:()=>c?.(),onKeyUp:()=>c?.(),onDoubleClick:I})]})}const n5=[{id:"smooth",label:"S"},{id:"linear",label:"L"},{id:"hold",label:"H"},{id:"out",label:"O"}];function o5({kf:t}){const e=t.state==="key";return f.jsxs("span",{className:"mr-1.5 flex items-center",children:[t.state!=="none"&&f.jsx("button",{className:"text-faint enabled:hover:text-text disabled:opacity-25",disabled:!t.onPrev,onClick:()=>t.onPrev?.(),title:"Previous keyframe",children:f.jsx(Rr,{size:11})}),f.jsx("button",{onClick:t.onToggle,title:e?"Remove keyframe":"Add keyframe at playhead",className:`grid h-4 w-4 place-items-center ${e?"text-keyframe":t.state==="animated"?"text-keyframe/70 hover:text-keyframe":"text-faint opacity-50 hover:opacity-100 group-hover:opacity-100"}`,children:f.jsx(H1,{size:10,fill:e?"currentColor":"none",strokeWidth:2.5})}),t.state!=="none"&&f.jsx("button",{className:"text-faint enabled:hover:text-text disabled:opacity-25",disabled:!t.onNext,onClick:()=>t.onNext?.(),title:"Next keyframe",children:f.jsx(An,{size:11})}),e&&f.jsx("span",{className:"ml-1 flex overflow-hidden rounded-sm border border-line",title:"Interpolation to the next key: Smooth, Linear, Hold, Out (fast, then brakes)",children:n5.map(i=>f.jsx("button",{onClick:()=>t.onEase(i.id),className:`px-1 text-micro leading-[14px] ${t.ease===i.id?"bg-keyframe text-app":"text-faint hover:text-text"}`,children:i.label},i.id))})]})}function kn({size:t=14,className:e="",glow:i=!1}){return f.jsx("svg",{width:t,height:t,viewBox:"0 0 100 100","aria-hidden":"true",className:e,style:i?{filter:`drop-shadow(0 0 3px ${Ae.canvas.rgb232_137_157_95}) drop-shadow(0 0 9px ${Ae.canvas.rgb217_102_127_70}) drop-shadow(0 0 18px ${Ae.canvas.rgb217_102_127_35})`,overflow:"visible"}:void 0,children:f.jsx("path",{fill:Ae.brand.potatoDeep,d:"M95.10 36.40C97.23 41.92 98.52 48.58 98.00 54.56C97.48 60.53 95.20 67.12 92.00 72.23C88.81 77.35 83.76 81.91 78.80 85.25C73.85 88.60 67.95 90.80 62.29 92.30C56.63 93.79 50.66 94.48 44.84 94.23C39.02 93.98 32.80 93.05 27.36 90.81C21.93 88.56 16.25 85.06 12.21 80.74C8.17 76.41 4.82 70.54 3.11 64.85C1.41 59.17 1.17 52.52 2.00 46.63C2.83 40.75 5.09 34.68 8.07 29.53C11.05 24.38 15.22 19.45 19.87 15.75C24.52 12.05 30.30 8.97 35.99 7.30C41.68 5.64 48.17 5.17 54.01 5.77C59.85 6.37 65.82 8.32 71.02 10.92C76.23 13.53 81.21 17.16 85.23 21.41C89.24 25.65 92.97 30.87 95.10 36.40Z"})})}const xr=[{id:"all",icon:null,label:"All"},{id:"videos",icon:Nr,label:"Videos"},{id:"photos",icon:V1,label:"Photos"}];function a5({value:t,counts:e,onChange:i,compact:n}){const o=Math.max(0,xr.findIndex(r=>r.id===t));return f.jsxs("div",{className:"relative flex shrink-0 items-center rounded-xl bg-surface-2 p-1",role:"radiogroup","aria-label":"Show",children:[f.jsx("span",{className:"pointer-events-none absolute inset-y-1 rounded-lg bg-surface-3 shadow-e2 transition-[left] duration-300 ease-[cubic-bezier(0.2,0.9,0.3,1.15)] motion-reduce:transition-none",style:{left:`calc(0.25rem + ${o} * (100% - 0.5rem) / 3)`,width:"calc((100% - 0.5rem) / 3)"}}),xr.map(({id:r,icon:l,label:a})=>f.jsxs("button",{role:"radio","aria-checked":r===t,title:`Show ${r==="all"?"videos and photos":a.toLowerCase()} (${e[r].toLocaleString()})`,onClick:()=>{r!==t&&(i(r),X.getState().toast(r==="all"?"Showing videos and photos":`Showing ${e[r].toLocaleString()} ${a.toLowerCase()}`))},className:`relative flex items-center justify-center gap-1.5 rounded-lg text-body transition-[color,transform] duration-150 active:scale-95 ${n?"h-7 w-[58px]":"h-8 w-[84px]"} ${r===t?"text-text":"text-muted hover:text-text"}`,children:[l&&f.jsx(l,{size:13}),(!n||!l)&&a,f.jsx("span",{className:`rr-pop text-caption tabular-nums ${r===t?"text-muted":"text-faint"}`,children:e[r]>999?`${(e[r]/1e3).toFixed(1)}k`:e[r]},e[r])]},r))]})}const Ot=t=>`${t} item${t===1?"":"s"}`;function Sn(t,e,i=!0){const n=X.getState(),o=n.tagTargets();if(!o.length){n.toast("Select something to tag first");return}const r=o.length;if(t==="rating"){n.setRating(e,o);return}const a=i&&e!==null&&(s=>o.every(u=>(n.edits[u]?.[t]??null)===s))(e)?null:e;t==="flag"?(n.setFlag(a,o),n.toast(a==="picked"?`Picked ${Ot(r)}`:a==="rejected"?`Rejected ${Ot(r)}`:`Unflagged ${Ot(r)}`,a==="picked"?"success":"info")):(n.setLabel(a,o),n.toast(a?`${Do(a)} label on ${Ot(r)}`:`Cleared the colour label on ${Ot(r)}`))}const yr=()=>f.jsx("span",{className:"mx-1.5 h-5 w-px shrink-0 bg-line"});function r5({label:t,on:e,onClick:i,title:n}){return f.jsx("button",{title:n,"aria-pressed":e,onClick:i,className:`grid h-6 w-6 place-items-center rounded-full transition-transform duration-150 hover:scale-110 active:scale-90 ${e?"scale-110":""}`,children:f.jsx("span",{className:`block h-[18px] w-[18px] rounded-full transition-shadow ${e?"rr-pop ring-2 ring-text ring-offset-2 ring-offset-surface-2":"opacity-85 hover:opacity-100"}`,style:{background:w1(t)}},String(e))})}function M1({mode:t}){const e=X(v=>v.tagFilter),i=X(v=>v.setTagFilter),n=X(v=>(v.view!=="library"&&v.activePath?v.activePath:v.selection[0])??null),o=X(v=>v.view!=="library"&&v.activePath?1:v.selection.length),r=X(v=>n?v.edits[n]:void 0),l=Go(r),[a,s]=G.useState(0),[u,c]=G.useState(0),x=t==="filter",y=x?e.rating:l.rating,h=a||y,d=!x&&!o,m=o>1?`the ${o} selected`:"this",g=v=>{c(k=>k+1),x?i({rating:v===e.rating?0:v}):Sn("rating",v===l.rating?0:v)},b=v=>{x?i({flag:e.flag===v?null:v}):Sn("flag",v)},_=v=>{x?i({labels:e.labels.includes(v)?e.labels.filter(k=>k!==v):[...e.labels,v]}):Sn("label",v)},w=v=>x?e.flag===v:l.flag===v;return f.jsxs("div",{className:`flex h-10 shrink-0 items-center rounded-xl px-2.5 transition-opacity ${x?"bg-surface-2 ring-1 ring-glow/40":"bg-surface-2"} ${d?"pointer-events-none opacity-35":""}`,onMouseLeave:()=>s(0),role:"toolbar","aria-label":x?"Filter the view by tags":"Tag the selection",children:[[1,2,3,4,5].map(v=>f.jsx("button",{onMouseEnter:()=>s(v),onClick:()=>g(v),title:x?`Show ${e.atLeast?"at least":"exactly"} ${v} star${v>1?"s":""}`:`Rate ${m} ${v} star${v>1?"s":""} (${v})`,className:`grid h-7 w-6 place-items-center transition-[color,transform] duration-150 hover:scale-125 active:scale-90 ${v<=h?a&&v>y?"text-text/60":"text-text":"text-faint hover:text-muted"} ${u&&v<=y?"rr-pop":""}`,style:{animationDelay:`${(v-1)*45}ms`},children:f.jsx(ol,{size:17,strokeWidth:1.75,fill:v<=h?"currentColor":"none"})},`${v}-${v<=y?u:0}`)),x&&f.jsx("button",{onClick:()=>i({atLeast:!e.atLeast}),title:e.atLeast?"Stars: at least (click for exactly)":"Stars: exactly (click for at least)",className:`ml-1 grid h-7 w-7 place-items-center rounded-md text-title font-semibold transition active:scale-90 ${e.atLeast?"bg-hairline-1 text-text":"text-muted hover:text-text"}`,children:f.jsx("span",{className:"rr-pop",children:e.atLeast?"≥":"="},String(e.atLeast))}),f.jsx(yr,{}),f.jsx("button",{onClick:()=>b("picked"),"aria-pressed":w("picked"),title:x?"Show picked only":`Pick ${m} (P)`,className:`grid h-7 w-7 place-items-center rounded-md transition active:scale-90 ${w("picked")?"bg-hairline-1 text-text":"text-muted hover:text-text"}`,children:f.jsx(Or,{size:17,strokeWidth:1.75,fill:w("picked")?"currentColor":"none",className:w("picked")?"rr-pop":""},String(w("picked")))}),f.jsx("button",{onClick:()=>b("rejected"),"aria-pressed":w("rejected"),title:x?"Show rejected only":`Reject ${m} (X)`,className:`grid h-7 w-7 place-items-center rounded-md transition active:scale-90 ${w("rejected")?"bg-danger/15 text-danger":"text-muted hover:text-text"}`,children:f.jsx(Sr,{size:17,strokeWidth:1.75,className:w("rejected")?"rr-pop":""},String(w("rejected")))}),f.jsx(yr,{}),f.jsx("div",{className:"flex items-center gap-0.5",children:ji.map((v,k)=>f.jsx(r5,{label:v.id,on:x?e.labels.includes(v.id):l.label===v.id,onClick:()=>_(v.id),title:x?`Show ${v.name.toLowerCase()} labels`:`${v.name} label on ${m}${k<4?` (${k+6})`:""}`},v.id))})]})}function s5({shown:t,total:e,align:i="right",up:n=!0}){const o=X(c=>c.tagFilter),r=X(c=>c.setTagFilter),[l,a]=G.useState(!1),s=G.useRef(null);G.useEffect(()=>{if(!l)return;const c=y=>!s.current?.contains(y.target)&&a(!1),x=y=>{y.key==="Escape"&&(y.stopPropagation(),a(!1))};return window.addEventListener("mousedown",c),window.addEventListener("keydown",x,!0),()=>{window.removeEventListener("mousedown",c),window.removeEventListener("keydown",x,!0)}},[l]);const u=k1(o);return f.jsxs("div",{ref:s,className:"relative flex shrink-0 items-center",children:[f.jsxs("button",{onClick:()=>a(c=>!c),title:u?`Filtering by ${gn(o)}: ${t} of ${e} shown`:"Filter by rating, flag and colour label",className:`flex h-8 items-center gap-1.5 whitespace-nowrap rounded-lg px-2 text-body transition active:scale-95 ${u?"bg-glow/15 text-glow ring-1 ring-glow/50":l?"bg-surface-3 text-text":"text-muted hover:bg-surface-2 hover:text-text"}`,children:[f.jsx(Fo,{size:14,fill:u?"currentColor":"none"}),u?f.jsxs("span",{className:"rr-pop flex items-center gap-1 tabular-nums",children:[gn(o),f.jsxs("span",{className:"text-glow/70",children:[t,"/",e]})]},gn(o)):"Filter"]}),u&&f.jsx("button",{onClick:()=>{r(null),X.getState().toast("Filter cleared: showing everything")},title:"Clear the filter",className:"rr-pop ml-0.5 grid h-5 w-5 place-items-center rounded-full bg-glow/20 text-glow transition hover:bg-glow/35 active:scale-90",children:f.jsx(xl,{size:11,strokeWidth:3})}),l&&f.jsxs("div",{className:`rr-rise absolute z-50 rounded-xl border border-line/70 bg-surface-2 p-2.5 shadow-2xl ${n?"bottom-[calc(100%+10px)]":"top-[calc(100%+8px)]"} ${i==="right"?"right-0":"left-0"}`,children:[f.jsxs("div",{className:"mb-2 flex items-center gap-2 px-1",children:[f.jsx(Fo,{size:12,className:"text-glow"}),f.jsx("span",{className:"text-body font-medium text-text",children:"Filter the view"}),f.jsx("span",{className:"flex-1 text-body-sm text-faint",children:"doesn’t change any tags"}),f.jsx("button",{disabled:!u,onClick:()=>r(null),className:"rounded-md px-1.5 py-0.5 text-body-sm text-muted transition hover:bg-surface-3 hover:text-text disabled:opacity-40",children:"Clear"})]}),f.jsx(M1,{mode:"filter"})]})]})}function l5({path:t,className:e=""}){const i=X(o=>o.edits[t]?.flag??null),n=X(o=>o.edits[t]?.label??null);return!i&&!n?null:f.jsxs("span",{className:`pointer-events-none flex items-center gap-1 ${e}`,children:[i&&f.jsx("span",{className:`rr-pop grid h-4 w-4 place-items-center rounded-sm bg-scrim-3 ${i==="picked"?"text-text":"text-danger"}`,title:i==="picked"?"Picked":"Rejected",children:i==="picked"?f.jsx(Or,{size:9,fill:"currentColor"}):f.jsx(Sr,{size:10,strokeWidth:2.5})},i),n&&f.jsx("span",{className:"rr-pop block h-3 w-3 rounded-full ring-2 ring-scrim-3",style:{background:w1(n)},title:`${Do(n)} label`},n)]})}function hr({thumb:t,name:e,detail:i,selected:n,title:o,style:r,onClick:l,onDoubleClick:a,onPointerDown:s,onPointerEnter:u,onPointerLeave:c,grab:x,children:y}){return f.jsxs("div",{role:"button",tabIndex:0,title:o,style:r,onClick:l,onDoubleClick:a,onPointerDown:s,onPointerEnter:u,onPointerLeave:c,onKeyDown:h=>{(h.key==="Enter"||h.key===" ")&&l&&(h.preventDefault(),l())},className:`rr-enter group relative flex h-12 select-none items-stretch overflow-hidden rounded-md bg-surface-2 outline-none ring-1 transition duration-200 hover:-translate-y-px hover:bg-surface-3 hover:shadow-e3 focus-visible:ring-2 focus-visible:ring-text/50 active:scale-[0.98] ${n?"ring-2 ring-glow shadow-glow-md":"ring-hairline-1 hover:ring-hairline-3"} ${x?"cursor-grab active:cursor-grabbing":"cursor-pointer"}`,children:[f.jsx("div",{className:"relative w-[76px] shrink-0 overflow-hidden bg-scrim-3",children:t}),f.jsxs("div",{className:"flex min-w-0 flex-1 flex-col justify-center border-l border-scrim-2 px-3",children:[f.jsx("span",{className:`truncate text-title-sm leading-tight ${n?"font-medium text-text":"text-text/85 group-hover:text-text"}`,children:e}),i&&f.jsx("span",{className:"truncate text-caption leading-tight text-faint",children:i})]}),n&&f.jsx("span",{className:"rr-pop absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-glow shadow-glow-sm"}),y]})}const Ge={"library.sidebar":{def:248,min:200,max:440,label:"Folders"},"library.grid":{def:null,min:320,max:99999,label:"Clips"},"editor.sidebar":{def:248,min:200,max:440,label:"Folders"},"editor.viewer":{def:null,min:320,max:99999,label:"Viewer"},"editor.nodes":{def:420,min:260,max:900,label:"Nodes"},"editor.strip":{def:null,min:0,max:99999,label:"Clips"},"editor.graph":{def:230,min:150,max:560,label:"Nodes"},"editor.panel":{def:320,min:280,max:560,label:"Panel"},"timeline.pool":{def:560,min:340,max:900,label:"Media"},"timeline.viewer":{def:null,min:320,max:99999,label:"Viewer"},"timeline.inspector":{def:null,min:280,max:640,label:"Inspector"},"timeline.nodes":{def:230,min:150,max:560,label:"Nodes"},"timeline.tracks":{def:null,min:150,max:1400,label:"Timeline"},"deliver.settings":{def:340,min:300,max:640,label:"Export settings"},"deliver.queue":{def:null,min:320,max:99999,label:"Render queue"}},u5={library:["library.sidebar"],editor:["editor.sidebar","editor.strip","editor.graph","editor.panel"],timeline:["timeline.pool","timeline.inspector","timeline.nodes"],deliver:["deliver.settings"]},eo={titles:{def:26,min:22,max:80,label:"Titles"},v2:{def:44,min:30,max:160,label:"Video 2"},v1:{def:62,min:34,max:200,label:"Video 1"},a1:{def:30,min:22,max:140,label:"Audio 1"},music:{def:34,min:22,max:140,label:"Music"},sfx:{def:30,min:22,max:140,label:"SFX"}},dr=28,Lt=(t,e,i)=>Math.min(i,Math.max(e,t)),Co=()=>({sizes:{},collapsed:{},maximized:{},tracks:{},slimTracks:{}}),mr=t=>typeof t=="number"&&Number.isFinite(t),It=t=>t&&typeof t=="object"&&!Array.isArray(t)?t:{};function c5(t){const e=It(t),i=Co();for(const[n,o]of Object.entries(It(e.sizes))){const r=Ge[n];r&&mr(o)&&(i.sizes[n]=Math.round(Lt(o,r.min,r.max)))}for(const[n,o]of Object.entries(It(e.collapsed)))Ge[n]&&o===!0&&(i.collapsed[n]=!0);for(const[n,o]of Object.entries(It(e.tracks))){const r=eo[n];r&&mr(o)&&(i.tracks[n]=Math.round(Lt(o,r.min,r.max)))}for(const[n,o]of Object.entries(It(e.slimTracks)))eo[n]&&o===!0&&(i.slimTracks[n]=!0);return i}function x5(t,e){return t.sizes[e]??Ge[e]?.def??null}function fr(t,e,i,n,o=1/0){const r=Ge[t],l=Math.max(r.min,Math.min(r.max,o));return Math.round(Lt(e+i*n,r.min,l))}const Ei=t=>t.split(".")[0],T1="rr.layout.v1";function y5(){try{const t=c5(JSON.parse(localStorage.getItem(T1)??"{}")),e=Number(localStorage.getItem("rr.poolWidth"));return e&&t.sizes["timeline.pool"]===void 0&&(t.sizes["timeline.pool"]=Lt(e,Ge["timeline.pool"].min,Ge["timeline.pool"].max)),t}catch{return Co()}}function h5(t){try{const{maximized:e,...i}=t;localStorage.setItem(T1,JSON.stringify(i))}catch{}}const d5=t=>({sizes:t.sizes,collapsed:t.collapsed,maximized:t.maximized,tracks:t.tracks,slimTracks:t.slimTracks}),De=Me((t,e)=>{const i=(n,o=!0)=>{t(n),o&&h5(d5(e()))};return{...y5(),hiddenAll:{},toggleHideAll:n=>{const o={...e().collapsed},r=e().hiddenAll[n];if(r){for(const u of r)delete o[u];const{[n]:a,...s}=e().hiddenAll;return t({hiddenAll:s}),i({collapsed:o}),!1}const l=u5[n].filter(a=>!o[a]);for(const a of l)o[a]=!0;return t({hiddenAll:{...e().hiddenAll,[n]:l}}),i({collapsed:o,maximized:{...e().maximized,[n]:void 0}}),!0},resetLayout:()=>{t({hiddenAll:{}}),i(Co())},setSize:(n,o,r=!0)=>{const l=Ge[n];l&&i({sizes:{...e().sizes,[n]:Math.round(Lt(o,l.min,l.max))}},r)},resetSize:n=>{const{[n]:o,...r}=e().sizes,{[n]:l,...a}=e().collapsed;i({sizes:r,collapsed:a})},setCollapsed:(n,o)=>{const r=Ei(n),l={...e().collapsed};o?l[n]=!0:delete l[n];const a=e().hiddenAll[r];if(!o&&a?.includes(n)){const u=a.filter(y=>y!==n),{[r]:c,...x}=e().hiddenAll;t({hiddenAll:u.length?{...x,[r]:u}:x})}const s=o&&e().maximized[r]===n?{...e().maximized,[r]:void 0}:e().maximized;i({collapsed:l,maximized:s})},toggleMaximized:n=>{const o=Ei(n),r=e().maximized[o]===n,l={...e().collapsed};r||delete l[n],i({maximized:{...e().maximized,[o]:r?void 0:n},collapsed:l})},restore:n=>e().maximized[n]?(t({maximized:{...e().maximized,[n]:void 0}}),!0):!1,setTrack:(n,o,r=!0)=>{const l=eo[n],a={...e().slimTracks};delete a[n],i({tracks:{...e().tracks,[n]:Math.round(Lt(o,l.min,l.max))},slimTracks:a},r)},resetTrack:n=>{const{[n]:o,...r}=e().tracks,{[n]:l,...a}=e().slimTracks;i({tracks:r,slimTracks:a})},setTrackSlim:(n,o)=>{const r={...e().slimTracks};o?r[n]=!0:delete r[n],i({slimTracks:r})}}}),St=["library","editor","timeline"],jt=["editor","timeline"],to=[{id:"shortcuts",label:"Keyboard shortcuts",group:"General",pages:[...St,"deliver"],keys:["?"]},{id:"undo",label:"Undo",group:"General",pages:St,keys:["Mod+Z"]},{id:"redo",label:"Redo",group:"General",pages:St,keys:["Mod+Shift+Z"]},{id:"playPause",label:"Play / pause",group:"General",pages:jt,keys:["Space"]},{id:"frameBack",label:"Back one frame",group:"General",pages:jt,keys:["ArrowLeft"]},{id:"frameForward",label:"Forward one frame",group:"General",pages:jt,keys:["ArrowRight"]},{id:"secondBack",label:"Back one second",group:"General",pages:jt,keys:["Shift+ArrowLeft"]},{id:"secondForward",label:"Forward one second",group:"General",pages:jt,keys:["Shift+ArrowRight"]},{id:"maximizePanel",label:"Maximise / restore the panel under the pointer",group:"General",pages:[...St,"deliver"],keys:["`"]},{id:"collapsePanel",label:"Collapse / open the panel under the pointer",group:"General",pages:[...St,"deliver"],keys:["~"]},{id:"hidePanels",label:"Hide / show every side panel",group:"General",pages:[...St,"deliver"],keys:["Mod+\\"]},{id:"selectAll",label:"Select all clips",group:"Library",pages:["library","editor"],keys:["Mod+A"]},{id:"deselectAll",label:"Deselect all",group:"Library",pages:["library","editor"],keys:["Mod+Shift+A"]},{id:"clearSelection",label:"Clear the selection",group:"Library",pages:["library"],keys:["Escape"]},{id:"openSelected",label:"Open clip on the Color page",group:"Library",pages:["library"],keys:["Enter"]},{id:"copyLook",label:"Copy look",group:"Library",pages:["library","editor"],keys:["Mod+C"]},{id:"pasteLook",label:"Paste look",group:"Library",pages:["library","editor"],keys:["Mod+V"]},...[0,1,2,3,4,5].map(t=>({id:`rate${t}`,label:t?`Rate ${t} star${t>1?"s":""}`:"Clear rating",group:"Library",pages:["library","editor"],keys:[String(t)]})),{id:"pick",label:"Pick (flag)",group:"Library",pages:["library","editor"],keys:["P"]},{id:"reject",label:"Reject",group:"Library",pages:["library","editor"],keys:["X"]},{id:"unflag",label:"Unflag",group:"Library",pages:["library","editor"],keys:["U"]},...["red","yellow","green","blue"].map((t,e)=>({id:`label-${t}`,label:`${t[0].toUpperCase()}${t.slice(1)} label (again to clear)`,group:"Library",pages:["library","editor"],keys:[String(e+6)]})),{id:"compare",label:"Show before the grade",group:"Color",pages:["editor","timeline"],keys:["\\"]},{id:"zoomIn",label:"Zoom in",group:"Color",pages:["editor"],keys:["Mod+=","Mod++"]},{id:"zoomOut",label:"Zoom out",group:"Color",pages:["editor"],keys:["Mod+-"]},{id:"zoomFit",label:"Zoom to fit",group:"Color",pages:["editor"],keys:["Mod+0"]},{id:"addNode",label:"Add a colour node after the selected one",group:"Color",pages:["editor","timeline"],keys:["Alt+S"]},{id:"addParallel",label:"Parallel node: the selected node and a new branch side by side",group:"Color",pages:["editor","timeline"],keys:["Alt+P"]},{id:"addLayer",label:"Layer node: the selected node and a new branch stacked",group:"Color",pages:["editor","timeline"],keys:["Alt+L"]},{id:"splitView",label:"Before / after split",group:"Color",pages:["editor"],keys:["Y"]},{id:"findTool",label:"Find a tool in Edits",group:"Color",pages:["editor","timeline"],keys:["Mod+F"]},{id:"hideNodes",label:"Hide all nodes",group:"Color",pages:["editor"],keys:["Shift+\\"]},{id:"crop",label:"Crop",group:"Color",pages:["editor"],keys:["R"]},{id:"focus",label:"Full-screen viewer",group:"Color",pages:["editor"],keys:["F"]},{id:"markIn",label:"Mark in",group:"Color",pages:["editor"],keys:["I"]},{id:"markOut",label:"Mark out",group:"Color",pages:["editor"],keys:["O"]},{id:"prevClip",label:"Previous clip",group:"Color",pages:["editor"],keys:["ArrowUp"]},{id:"nextClip",label:"Next clip",group:"Color",pages:["editor"],keys:["ArrowDown"]},{id:"export",label:"Export panel",group:"Color",pages:["editor"],keys:["Mod+E"]},{id:"closeEditor",label:"Close crop / back to Library",group:"Color",pages:["editor"],keys:["Escape"]},{id:"split",label:"Split at playhead",group:"Timeline",pages:["timeline"],keys:["S","Mod+B"]},{id:"deleteClip",label:"Delete selected",group:"Timeline",pages:["timeline"],keys:["Backspace","Delete"]},{id:"duplicate",label:"Duplicate selected",group:"Timeline",pages:["timeline"],keys:["Mod+D"]},{id:"selectTool",label:"Select tool",group:"Timeline",pages:["timeline"],keys:["A"]},{id:"bladeTool",label:"Blade tool",group:"Timeline",pages:["timeline"],keys:["B"]},{id:"snapping",label:"Snapping on / off",group:"Timeline",pages:["timeline"],keys:["N"]},{id:"prevEdit",label:"Previous edit point",group:"Timeline",pages:["timeline"],keys:["ArrowUp"]},{id:"nextEdit",label:"Next edit point",group:"Timeline",pages:["timeline"],keys:["ArrowDown"]},{id:"toStart",label:"Go to start",group:"Timeline",pages:["timeline"],keys:["Home"]},{id:"toEnd",label:"Go to end",group:"Timeline",pages:["timeline"],keys:["End"]},{id:"zoomIn",label:"Zoom in",group:"Timeline",pages:["timeline"],keys:["Mod+=","Mod++"]},{id:"zoomOut",label:"Zoom out",group:"Timeline",pages:["timeline"],keys:["Mod+-"]},{id:"deselect",label:"Deselect",group:"Timeline",pages:["timeline"],keys:["Escape"]}],gi=new Map(to.map(t=>[t.id,t])),A1="rr-keymap-v1";function m5(){try{const t=JSON.parse(localStorage.getItem(A1)??"{}"),e={};for(const[i,n]of Object.entries(t))gi.has(i)&&Array.isArray(n)&&(e[i]=n.filter(o=>typeof o=="string"));return e}catch{return{}}}function f5(t){try{localStorage.setItem(A1,JSON.stringify(t))}catch{}}const p5=(t,e)=>t.length===e.length&&t.every((i,n)=>i===e[n]),g5=(t,e)=>t.pages.some(i=>e.pages.includes(i));Me((t,e)=>{const i=n=>{for(const[o,r]of Object.entries(n))p5(r,gi.get(o).keys)&&delete n[o];f5(n),t({overrides:n})};return{overrides:m5(),open:!1,setOpen:n=>t({open:n}),keysOf:n=>e().overrides[n]??gi.get(n)?.keys??[],bind:(n,o,r)=>{const l=gi.get(n);if(!l)return[];const a={...e().overrides},s=[];for(const x of to){if(x.id===n||!g5(l,x))continue;const y=e().keysOf(x.id);y.includes(o)&&(a[x.id]=y.filter(h=>h!==o),s.push(x.id))}const u=e().keysOf(n),c=r&&u.includes(r)?u.map(x=>x===r?o:x):[...u,o];return a[n]=c.filter((x,y)=>c.indexOf(x)===y),i(a),s},unbind:(n,o)=>i({...e().overrides,[n]:e().keysOf(n).filter(r=>r!==o)}),reset:n=>{if(!n)return i({});const o={...e().overrides};delete o[n],i(o)},actionFor:(n,o)=>{for(const r of to)if(r.pages.includes(o)&&e().keysOf(r.id).includes(n))return r.id;return null}}});const v5=G.createContext(null),pr="__rrPanel";function gr({id:t,edge:e,axis:i,flush:n=!1,fill:o=!1,collapsible:r=!o,maximizable:l=!0,fallback:a,sizeClass:s="",className:u="",outerClass:c="",style:x,room:y,controls:h="top-right",children:d}){const m=Ei(t),g=Ge[t],b=De(N=>x5(N,t))??a??null,_=De(N=>!!N.collapsed[t]),w=De(N=>N.maximized[m]),v=w===t,k=!!w&&!v,S=e?e==="left"||e==="right"?"x":"y":i??"x",R={...x};let E="";v?E="min-w-0 min-h-0 flex-1":o?(E="min-h-0 flex-1",R.minWidth=`min(${g?.min??0}px, 15%)`):b!=null?(R.flex=`0 1 ${b}px`,S==="x"?(R.width=b,R.minWidth=g?.min):R.minHeight=g?.min):E=`shrink-0 ${s}`;const z=N=>{const I=N.nativeEvent;I[pr]||!l||(I[pr]=t)};return _&&!v?f.jsxs(f.Fragment,{children:[f.jsx(w5,{id:t,label:g?.label??t,axis:S,edge:e,hidden:k}),f.jsx("div",{className:"hidden",children:d})]}):f.jsxs("div",{"data-panel":t,"data-fill":o?g?.min:void 0,onPointerOver:z,className:`group/panel relative ${E} ${k?"hidden":""} ${v?"rr-enter":""} ${c}`,style:R,children:[f.jsx("div",{className:`h-full w-full ${u}`,children:f.jsx(v5.Provider,{value:{id:t,collapsible:r&&!v,maximizable:l,maximized:v},children:d})}),e&&!o&&!v&&f.jsx(k5,{id:t,edge:e,flush:n,room:y}),h!=="none"&&h!=="inline"&&(r||l)&&f.jsx(b5,{id:t,position:h,collapsible:r&&!v,maximizable:l,maximized:v})]})}function b5({id:t,position:e,collapsible:i,maximizable:n,maximized:o}){const r=Ge[t]?.label??"panel",{setCollapsed:l}=De.getState(),a={"top-right":"right-1.5 top-1.5","top-left":"left-1.5 top-1.5","bottom-right":"right-1.5 bottom-1.5","bottom-before-rail":"right-[56px] bottom-1.5"}[e];return f.jsxs("div",{className:`absolute z-[35] flex items-center gap-0.5 rounded-md bg-scrim-3 p-0.5 opacity-30 shadow-e2 ring-1 ring-hairline-2 backdrop-blur-sm transition-opacity duration-150 focus-within:opacity-100 hover:!opacity-100 group-hover/panel:opacity-70 ${a} ${o?"!opacity-90":""}`,children:[i&&f.jsx("button",{className:"grid h-5 w-5 place-items-center rounded-sm text-muted transition hover:bg-hairline-2 hover:text-text active:scale-90",title:`Collapse ${r}`,"aria-label":`Collapse ${r}`,onClick:s=>{s.stopPropagation(),l(t,!0)},children:f.jsx(Z1,{size:12,strokeWidth:2.5})}),n&&f.jsx("button",{className:`grid h-5 w-5 place-items-center rounded-sm transition hover:bg-hairline-2 hover:text-text active:scale-90 ${o?"text-glow":"text-muted"}`,title:o?`Restore ${r} (Esc or \`)`:`Maximise ${r} (\`)`,"aria-label":o?`Restore ${r}`:`Maximise ${r}`,onClick:s=>{s.stopPropagation(),_5(t)},children:o?f.jsx(J1,{size:11,strokeWidth:2.5}):f.jsx(K1,{size:11,strokeWidth:2.5})})]})}function _5(t){const e=De.getState().maximized[Ei(t)]===t;De.getState().toggleMaximized(t),e||X.getState().toast(`${Ge[t]?.label??"Panel"} maximised: Esc or \` restores`,"info",void 0,1800)}function w5({id:t,label:e,axis:i,edge:n,hidden:o}){const r=()=>De.getState().setCollapsed(t,!1),l=n==="left"?Rr:n==="right"?An:n==="top"?W1:i==="x"?An:Ar;return f.jsxs("button",{"data-panel":t,onClick:r,title:`Show ${e}`,className:`rr-enter group/bar flex shrink-0 items-center gap-1.5 rounded-xl bg-surface text-body font-medium text-text/75 ring-1 ring-hairline-1 transition hover:bg-surface-2 hover:text-text hover:ring-glow/30 active:scale-[0.98] ${i==="x"?"flex-col py-2.5":"px-3"} ${o?"hidden":""}`,style:i==="x"?{width:dr}:{height:dr},children:[f.jsx(l,{size:13,className:"shrink-0 rotate-180 transition group-hover/bar:text-glow"}),f.jsx("span",{className:i==="x"?"[writing-mode:vertical-rl]":"",children:e})]})}function k5({id:t,edge:e,flush:i,room:n}){const o=e==="left"||e==="right",r=e==="left"||e==="top"?-1:1,l=G.useRef(null),[a,s]=G.useState(null),[u,c]=G.useState(0),x=g=>{if(g.button!==0)return;g.preventDefault(),g.stopPropagation();const b=l.current?.parentElement;if(!b)return;const _=b.getBoundingClientRect(),w=o?_.width:_.height,v=o?g.clientX:g.clientY,k=n?.()??vr(b,w,o),{setSize:A}=De.getState();let S=Math.round(w);l.current.setPointerCapture(g.pointerId),document.body.style.cursor=o?"col-resize":"row-resize",s({px:S,x:g.clientX,y:g.clientY});const R=z=>{S=fr(t,w,(o?z.clientX:z.clientY)-v,r,k),A(t,S,!1),s({px:S,x:z.clientX,y:z.clientY})},E=()=>{l.current?.removeEventListener("pointermove",R),l.current?.removeEventListener("pointerup",E),l.current?.removeEventListener("pointercancel",E),document.body.style.cursor="",A(t,S),s(null)};l.current.addEventListener("pointermove",R),l.current.addEventListener("pointerup",E),l.current.addEventListener("pointercancel",E)},y=g=>{const _=(o?["ArrowLeft","ArrowRight"]:["ArrowUp","ArrowDown"]).indexOf(g.key);if(_<0)return;g.preventDefault(),g.stopPropagation();const w=l.current?.parentElement;if(!w)return;const v=w.getBoundingClientRect(),k=o?v.width:v.height;De.getState().setSize(t,fr(t,k,(_?1:-1)*(g.shiftKey?64:16),r,n?.()??vr(w,k,o)))},h=i?"-4px":"-8px",d=o?{top:0,bottom:0,width:8,[e]:h}:{left:0,right:0,height:8,[e]:h},m=Ge[t]?.label??"panel";return f.jsxs(f.Fragment,{children:[f.jsxs("div",{ref:l,role:"separator",tabIndex:0,"aria-orientation":o?"vertical":"horizontal","aria-label":`Resize ${m}`,title:`Drag to resize ${m} · double-click to reset`,onPointerDown:x,onKeyDown:y,onDoubleClick:g=>{g.stopPropagation(),De.getState().resetSize(t),c(b=>b+1)},className:`group/div absolute z-30 flex items-center justify-center outline-none ${o?"cursor-col-resize":"cursor-row-resize"}`,style:d,children:[f.jsx("span",{className:`pointer-events-none rounded-full transition-[background-color,box-shadow,opacity] duration-150 ${o?"h-full w-[2px]":"h-[2px] w-full"} ${a?"bg-glow shadow-glow-sm":"bg-glow/0 group-hover/div:bg-glow/60 group-focus-visible/div:bg-glow/60"} ${u?"rr-flash":""}`},u),f.jsx("span",{className:`pointer-events-none absolute rounded-full bg-hairline-3 opacity-0 transition-opacity group-hover/div:opacity-100 ${o?"h-7 w-[4px]":"h-[4px] w-7"} ${a?"!opacity-0":""}`})]}),a&&f.jsxs("span",{className:"rr-pop pointer-events-none fixed z-[90] rounded-md bg-scrim-4 px-1.5 py-0.5 text-caption font-semibold tabular-nums text-text shadow-lg ring-1 ring-hairline-2",style:{left:a.x+14,top:a.y+14},children:[m," ",a.px,"px"]})]})}function vr(t,e,i){let n=0,o=!1;for(const r of Array.from(t.parentElement?.children??[])){const l=r.dataset?.fill;if(r===t||l===void 0)continue;const a=r.getBoundingClientRect();n+=Math.max(0,(i?a.width:a.height)-Number(l)),o=!0}return o?e+n:1/0}function S5({x:t,bottom:e,paths:i,onClose:n}){const o=G.useRef(null),r=X(y=>y.userPresets),l=X(y=>y.builtInPresets),[a,s]=G.useState(null),u=X(y=>y.applyPreset);G.useEffect(()=>{const y=d=>!o.current?.contains(d.target)&&n(),h=d=>{d.key==="Escape"&&(d.preventDefault(),d.stopPropagation(),n())};return window.addEventListener("mousedown",y,!0),window.addEventListener("keydown",h,!0),window.addEventListener("resize",n),()=>{window.removeEventListener("mousedown",y,!0),window.removeEventListener("keydown",h,!0),window.removeEventListener("resize",n)}},[n]);const c=y=>{u(y,i,!0),s(y.id),setTimeout(n,380)},x=y=>f.jsxs("button",{role:"menuitem",onClick:()=>c(y),className:"flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-title-sm text-text transition-colors hover:bg-hairline-1 active:scale-[0.98]",children:[f.jsx("span",{className:"flex-1 truncate",children:y.name}),a===y.id&&f.jsx(q1,{size:13,strokeWidth:3,className:"rr-pop text-ok"})]},y.id);return S1.createPortal(f.jsxs("div",{ref:o,role:"menu",className:"rr-pop scroll-thin fixed z-[90] max-h-[min(60vh,420px)] w-[230px] overflow-y-auto rounded-xl border border-line/70 bg-surface-2/95 p-1 shadow-e3 backdrop-blur",style:{left:Math.max(6,Math.min(t,window.innerWidth-236)),bottom:e},onClick:y=>y.stopPropagation(),children:[f.jsxs("div",{className:"px-2.5 pb-1 pt-1.5 text-caption uppercase tracking-wider text-faint",children:["Apply to ",i.length," item",i.length===1?"":"s"]}),r.length>0&&f.jsxs(f.Fragment,{children:[r.map(x),f.jsx("div",{className:"mx-2 my-1 h-px bg-hairline-1"})]}),l.map(x)]}),document.body)}function br({checked:t,disabled:e,onChange:i}){return f.jsx("button",{type:"button",role:"switch","aria-checked":t,disabled:e,onClick:()=>i(!t),className:`relative h-[18px] w-[32px] shrink-0 rounded-full transition-[background-color,box-shadow,transform] duration-200 enabled:active:scale-95 ${t?"bg-glow shadow-glow-sm":"bg-surface-3"}`,children:f.jsx("span",{className:`absolute left-[2px] top-[2px] h-[14px] w-[14px] rounded-full bg-text shadow-e1 transition-transform duration-200 ease-[cubic-bezier(0.2,0.9,0.3,1.25)] motion-reduce:transition-none ${t?"translate-x-[14px]":""}`})})}const M5=t=>({id:t,name:t,builtIn:!0,category:"Cinematic",look:{}}),_r={path:"/clip.mov",name:"DSCF0916.MOV",duration:12,hasVideo:!0,hasAudio:!0,width:3840,height:2160,fps:50,videoCodec:"hevc",audioCodec:"aac",sampleRate:48e3,channels:2};X.setState({media:{"/clip.mov":_r},ensureMedia:async()=>_r,loadEdit:async()=>{},edits:{"/shot.mov":{flag:"picked",label:"red"},"/clip.mov":{conform:{fps:25,sourceFps:50,audio:"mute"}}},builtInPresets:["Soft Glow","Cine Halation","Print Film","Teal & Orange"].map(M5)});const se=()=>{},Mn=()=>f.jsx("div",{className:"h-full w-full bg-gradient-to-br from-data-clip-video to-data-clip-title"}),T5=()=>{throw new Error("Sample error")};function A5(){const[t,e]=G.useState(.35),[i,n]=G.useState(12);return f.jsxs("div",{className:"flex w-72 flex-col gap-3",children:[f.jsx(cr,{label:"Exposure",value:t,min:-3,max:3,step:.05,decimals:2,defaultValue:0,onChange:e}),f.jsx(cr,{label:"Warmth",value:i,min:-100,max:100,defaultValue:0,onChange:n,kf:{state:"key",ease:"smooth",onToggle:se,onPrev:se,onNext:null,onEase:se}})]})}De.setState({collapsed:{"editor.panel":!0}});const $5={ConformControl:.8,IconButton:2,ResetButton:2.5,Toggle:2,TagFilterButton:2,ShowSwitch:1.5,Segmented:1.5,TagMarks:1.5},R5={IconButton:()=>f.jsxs("div",{className:"flex flex-col items-center gap-4",children:[f.jsxs("div",{className:"flex gap-2",children:[f.jsx(pi,{title:"Cut",children:f.jsx(No,{size:14})}),f.jsx(pi,{title:"Copy",active:!0,children:f.jsx(Po,{size:14})}),f.jsx(pi,{title:"Magic",disabled:!0,children:f.jsx(cl,{size:14})})]}),f.jsx(Ky,{value:3,onChange:se})]}),Toggle:()=>f.jsxs("div",{className:"flex gap-4",children:[f.jsx(br,{checked:!1,onChange:se}),f.jsx(br,{checked:!0,onChange:se})]}),Segmented:()=>f.jsx("div",{className:"w-72",children:f.jsx(i5,{value:"fill",options:[{value:"fit",label:"Fit"},{value:"fill",label:"Fill"},{value:"crop",label:"Crop"}],onChange:se})}),Slider:A5,ResetButton:()=>f.jsx(Zy,{title:"Reset exposure",done:"Exposure reset",onReset:se}),FramePicker:()=>f.jsx("div",{className:"w-80",children:f.jsx(Yy,{aspect:"9:16",current:[1080,1920],onChange:se})}),Rail:()=>f.jsx(Jy,{labeled:!0,active:"color",onSelect:se,items:[{id:"light",icon:il,label:"Light"},{id:"color",icon:Q1,label:"Colour"},{id:"fx",icon:nl,label:"Effects"}]}),Section:()=>f.jsx("div",{className:"w-80",children:f.jsx(t5,{title:"Balance",active:!0,onReset:se,onBypass:se,defaultOpen:!0,summary:"Warm +12",children:f.jsx("div",{className:"px-3 pb-3 text-body-sm text-muted",children:"Temperature, tint and white point."})})}),ContextMenu:()=>f.jsx(Hy,{x:150,y:40,onClose:se,items:[{label:"Copy grade",icon:Po,onSelect:se},{label:"Cut here",icon:No,onSelect:se},{label:"Delete clip",icon:al,onSelect:se,danger:!0,separated:!0}]}),ThumbCard:()=>f.jsxs("div",{className:"flex gap-3",children:[f.jsx("div",{className:"w-52",children:f.jsx(hr,{thumb:f.jsx(Mn,{}),name:"DSCF0916.MOV",detail:"0:12 · 4K"})}),f.jsx("div",{className:"w-52",children:f.jsx(hr,{thumb:f.jsx(Mn,{}),name:"DSCF0933.MOV",detail:"0:08 · 4K",selected:!0})})]}),ConformControl:()=>f.jsx("div",{className:"w-[26rem]",children:f.jsx(qy,{paths:["/clip.mov"]})}),Panel:()=>f.jsxs("div",{className:"flex h-44 w-[440px] gap-2",children:[f.jsxs(gr,{id:"library.sidebar",edge:"right",fallback:180,className:"rounded-xl bg-surface p-3 ring-1 ring-hairline-1",children:[f.jsx("div",{className:"mb-2 text-body font-medium text-text",children:"Folders"}),["Japan 2026","Sydney","Kyoto"].map((t,e)=>f.jsx("div",{className:`rounded-md px-2 py-1 text-body-sm ${e===1?"bg-surface-3 text-text":"text-muted"}`,children:t},t))]}),f.jsx("div",{className:"flex-1 rounded-xl bg-surface-2/60 ring-1 ring-hairline-1"}),f.jsx(gr,{id:"editor.panel",edge:"left",children:f.jsx("div",{})})]}),ErrorBoundary:()=>f.jsx("div",{className:"h-36 w-80 rounded-lg bg-surface",children:f.jsx(Uy,{label:"render queue",children:f.jsx(T5,{})})}),SpudMark:()=>f.jsxs("div",{className:"flex items-center gap-6",children:[f.jsx(kn,{size:14}),f.jsx(kn,{size:28}),f.jsx(kn,{size:56,glow:!0})]}),ShowSwitch:()=>f.jsx(a5,{value:"videos",counts:{all:128,videos:96,photos:32},onChange:se}),TagBar:()=>f.jsx(M1,{mode:"filter"}),TagFilterButton:()=>f.jsx(s5,{shown:96,total:128,up:!1}),TagMarks:()=>f.jsxs("div",{className:"relative h-24 w-40 overflow-hidden rounded-md",children:[f.jsx(Mn,{}),f.jsx(l5,{path:"/shot.mov",className:"absolute top-1.5 left-1.5"})]}),PresetPicker:()=>f.jsx(S5,{x:150,bottom:24,paths:[],onClose:se})},E5=L1.components;function z5({name:t,shot:e}){const i=e??R5[t],n=E5[t],o=Object.entries(n?.props??{});return f.jsxs("figure",{className:"m-0 flex w-[560px] flex-col gap-4",children:[f.jsx("div",{className:"relative flex h-[280px] items-center justify-center overflow-hidden rounded-xl bg-app ring-1 ring-line",children:f.jsx("div",{style:{zoom:$5[t]??1},children:f.jsx(i,{})})}),f.jsxs("figcaption",{className:"flex flex-col gap-1",children:[f.jsx("span",{className:"text-title-sm font-semibold text-text",children:t}),n?.description&&f.jsx("span",{className:"text-body text-muted",children:n.description}),n&&f.jsxs("code",{className:"font-mono text-caption text-faint",children:["src/components/ui/",n.file,".tsx"]})]}),o.length>0&&f.jsxs("table",{className:"w-full border-collapse text-left text-body-sm",children:[f.jsx("thead",{children:f.jsxs("tr",{className:"text-caption text-faint",children:[f.jsx("th",{className:"border-b border-line py-1.5 pr-3 font-medium",children:"Prop"}),f.jsx("th",{className:"border-b border-line py-1.5 pr-3 font-medium",children:"Type"}),f.jsx("th",{className:"border-b border-line py-1.5 font-medium",children:"Note"})]})}),f.jsx("tbody",{children:o.map(([r,l])=>f.jsxs("tr",{className:"align-top",children:[f.jsxs("td",{className:"border-b border-hairline-1 py-1.5 pr-3 font-mono text-text",children:[r,l.required?"":"?"]}),f.jsx("td",{className:"border-b border-hairline-1 py-1.5 pr-3 font-mono text-muted",children:l.type}),f.jsx("td",{className:"border-b border-hairline-1 py-1.5 text-muted",children:l.note??""})]},r))})]})]})}export{z5 as F,S5 as P,N5 as R,ye as a,Na as e,C5 as m,F5 as o,P5 as r,X as u,Cu as w};
