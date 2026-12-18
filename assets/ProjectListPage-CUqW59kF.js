import{d as t,m as x,j as e,i as d,k as p,H as c,C as m,G as f,B as g,v as h,p as l,T as v,P as b,g as j}from"./profile-CbUyGsUE.js";const w=t.main`
  padding: 150px 24px 100px;

  @media (max-width: 768px) {
    padding: 120px 16px 80px;
  }
`,y=t(x.div)`
  margin-bottom: 64px;
  max-width: 760px;
`,u=t.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--text-muted);
  margin-bottom: 28px;
  transition: color 0.2s ease, gap 0.2s ease;

  &:hover {
    color: var(--text);
    gap: 12px;
  }
`,k=t.h1`
  font-size: clamp(2.6rem, 6vw, 4.4rem);
  font-weight: 700;
  letter-spacing: -0.035em;
  margin-bottom: 18px;
`,L=t.span`
  font-family: var(--font-mono);
  font-size: 1rem;
  font-weight: 500;
  letter-spacing: 0;
  color: var(--text-faint);
  vertical-align: super;
  margin-left: 10px;
`,z=t.p`
  font-size: 1.15rem;
  line-height: 1.7;
  color: var(--text-muted);
`,P=t.div`
  display: flex;
  flex-direction: column;
  gap: 28px;
`,S=t.article`
  display: flex;
  flex-direction: ${({$reverse:i})=>i?"row-reverse":"row"};
  align-items: center;
  transform-style: preserve-3d;

  @media (max-width: 860px) {
    flex-direction: column;
    align-items: stretch;
  }
`,T=t.div`
  position: relative;
  flex: 0 0 52%;
  aspect-ratio: 16 / 9;
  margin: 14px;
  border-radius: 14px;
  overflow: hidden;
  background: #11111c;
  transform: translateZ(30px);
  box-shadow: 0 24px 48px -18px rgba(0, 0, 0, 0.85);

  @media (max-width: 860px) {
    flex: none;
    margin: 12px;
  }
`,B=t.div`
  flex: 1;
  padding: 28px 32px;
  transform-style: preserve-3d;

  @media (max-width: 860px) {
    padding: 10px 24px 26px;
  }
`,C=t.div`
  font-family: var(--font-mono);
  font-size: 0.8rem;
  letter-spacing: 0.12em;
  color: var(--accent);
  margin-bottom: 10px;
`,Z=t.h2`
  font-size: clamp(1.5rem, 2.6vw, 2rem);
  margin-bottom: 14px;
  transform: translateZ(40px);
`,G=t.p`
  color: var(--text-muted);
  line-height: 1.75;
  margin-bottom: 22px;
`,H=t.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
  transform: translateZ(25px);
`,I=t.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  transform: translateZ(35px);

  a {
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 0.92rem;
    padding: 9px 18px;
    border-radius: 999px;
    border: 1px solid var(--border-strong);
    transition: background 0.2s ease, color 0.2s ease;

    &:hover {
      background: var(--text);
      color: #0b0b12;
    }
  }
`,O=t.div`
  margin-top: 80px;
  text-align: center;

  p {
    font-family: var(--font-display);
    font-size: clamp(1.4rem, 3vw, 2rem);
    font-weight: 500;
    margin-bottom: 24px;
  }
`,R=t.a`
  display: inline-flex;
  margin-top: 22px;
  font-family: var(--font-display);
  font-weight: 600;
  color: var(--accent);
  transition: transform 0.2s ease;

  &:hover {
    transform: translateX(4px);
  }
`,_=({items:i})=>e.jsx(P,{children:i.map((a,n)=>e.jsx(v,{max:4,viewport:{once:!0},children:e.jsxs(S,{$reverse:n%2===1,children:[e.jsx(T,{children:e.jsx(b,{images:a.images||[a.image],title:a.title})}),e.jsxs(B,{children:[e.jsx(C,{children:String(n+1).padStart(2,"0")}),e.jsx(Z,{children:a.title}),e.jsx(G,{children:a.description}),e.jsx(H,{children:a.tags.map(r=>e.jsx(j,{children:r},r))}),(a.liveLink||a.codeLink)&&e.jsxs(I,{children:[a.liveLink&&e.jsx("a",{href:a.liveLink,target:"_blank",rel:"noopener noreferrer",children:"Live ↗"}),a.codeLink&&e.jsx("a",{href:a.codeLink,target:"_blank",rel:"noopener noreferrer",children:"Code ↗"})]})]})]})},a.id||n))}),D=({activePage:i,lead:a,accent:n,subtitle:r,items:o,crossLink:s})=>e.jsxs("div",{className:"app-container",children:[e.jsx(d,{}),e.jsx(p,{}),e.jsx(c,{base:"/",activePage:i}),e.jsx(w,{children:e.jsxs(m,{children:[e.jsxs(y,{initial:{opacity:0,y:30},animate:{opacity:1,y:0},transition:{duration:.6,ease:"easeOut"},children:[e.jsx(u,{href:"/",children:"← Back to home"}),e.jsxs(k,{children:[a," ",e.jsx(f,{children:n}),e.jsxs(L,{children:["(",String(o.length).padStart(2,"0"),")"]})]}),e.jsx(z,{children:r}),s&&e.jsx(R,{href:s.href,children:s.label})]}),e.jsx(_,{items:o}),e.jsxs(O,{children:[e.jsx("p",{children:"Have something in mind?"}),e.jsx(g,{href:"/#contact",children:"Let's build it together →"})]})]})}),e.jsx(h,{name:l.title,socialLinks:l.socialLinks,base:"/"})]});export{D as P};
