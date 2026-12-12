import{I as i,j as e,i as c,q as o,A as f}from"./iframe-DMs1fmYb.js";import"./preload-helper-C1FmrZbK.js";const j=o.div`
  color: #666;
  font-size: 12px;
`,k=o.h2`
    color: #666;
  font-size: 24px;
  line-height: 32px;
  margin-bottom: 24px;
`,y=o.li`
  display: flex;
  border: 1px lightgrey solid;
  border-radius: 12px;
  flex-direction: column;
  width: 96px;
  align-items: center;
  gap: 12px;
  padding: 12px;

  ${n=>n.minimal&&f`
      flex: none;
      min-width: auto;
      padding: 0;
      background: #fff;
      border: 1px solid #666;

      svg {
        display: block;
        margin-right: 0;
        width: 48px;
        height: 48px;
      }
    `};
`,I=o.ul`
  display: flex;
  flex-flow: row wrap;
  gap: 16px;
  list-style: none;
`,N={title:"Компоненты/Icon",component:i,parameters:{status:{type:"stable"},tags:["autodocs"]}},s={render:n=>e.jsxs(e.Fragment,{children:[e.jsxs(k,{children:["There are ",Object.keys(c).length," icons"]}),e.jsx(I,{children:Object.keys(c).map(t=>e.jsxs(y,{children:[e.jsx(i,{iconName:t,...n}),e.jsx(j,{children:t})]},t))})]}),args:{size:24}},a={render:n=>e.jsxs(e.Fragment,{children:["this is an inline ",e.jsx(i,{...n})," icon (default)"]}),args:{iconName:"user","aria-label":"user",size:24}},r={render:n=>e.jsxs(e.Fragment,{children:["this is a block ",e.jsx(i,{...n})," icon"]}),args:{iconName:"chevronUp","aria-label":"Happy face",block:!0,size:24}};var l,d,p;s.parameters={...s.parameters,docs:{...(l=s.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: args => <>
            <Heading>There are {Object.keys(icons).length} icons</Heading>
            <List>
                {Object.keys(icons).map(key => <Item key={key}>
                        <Icon iconName={key} {...args} />
                        <Meta>{key}</Meta>
                    </Item>)}
            </List>
        </>,
  args: {
    size: 24
  }
}`,...(p=(d=s.parameters)==null?void 0:d.docs)==null?void 0:p.source}}};var m,g,x;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: args => <>
            this is an inline <Icon {...args} /> icon (default)
        </>,
  args: {
    iconName: 'user',
    'aria-label': 'user',
    size: 24
  }
}`,...(x=(g=a.parameters)==null?void 0:g.docs)==null?void 0:x.source}}};var h,u,b;r.parameters={...r.parameters,docs:{...(h=r.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: args => <>
            this is a block <Icon {...args} /> icon
        </>,
  args: {
    iconName: 'chevronUp',
    'aria-label': 'Happy face',
    block: true,
    size: 24
  }
}`,...(b=(u=r.parameters)==null?void 0:u.docs)==null?void 0:b.source}}};const H=["withNames","InlinePlacement","BlockPlacement"];export{r as BlockPlacement,a as InlinePlacement,H as __namedExportsOrder,N as default,s as withNames};
