import{d as t,m as o,j as e,i as l,k as d,H as x,C as c,G as p,q as r,T as m,P as g,g as f,B as h,s as v,p as s,v as j,r as b}from"./profile-B60bC_Xc.js";const u=t.main`
  padding: 150px 24px 100px;

  @media (max-width: 768px) {
    padding: 120px 16px 80px;
  }
`,w=t(o.div)`
  margin-bottom: 64px;
  max-width: 760px;
`,y=t.a`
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
`,S=t.div`
  display: flex;
  flex-direction: column;
  gap: 28px;
`,B=t.article`
  display: flex;
  flex-direction: ${({$reverse:a})=>a?"row-reverse":"row"};
  align-items: center;
  transform-style: preserve-3d;

  @media (max-width: 860px) {
    flex-direction: column;
    align-items: stretch;
  }
`,P=t.div`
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
`,T=t.div`
  flex: 1;
  padding: 28px 32px;
  transform-style: preserve-3d;

  @media (max-width: 860px) {
    padding: 10px 24px 26px;
  }
`,I=t.div`
  font-family: var(--font-mono);
  font-size: 0.8rem;
  letter-spacing: 0.12em;
  color: var(--accent);
  margin-bottom: 10px;
`,C=t.h2`
  font-size: clamp(1.5rem, 2.6vw, 2rem);
  margin-bottom: 14px;
  transform: translateZ(40px);
`,E=t.p`
  color: var(--text-muted);
  line-height: 1.75;
  margin-bottom: 22px;
`,Z=t.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
  transform: translateZ(25px);
`,G=t.div`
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
`,H=t.div`
  margin-top: 80px;
  text-align: center;

  p {
    font-family: var(--font-display);
    font-size: clamp(1.4rem, 3vw, 2rem);
    font-weight: 500;
    margin-bottom: 24px;
  }
`,R=()=>e.jsxs("div",{className:"app-container",children:[e.jsx(l,{}),e.jsx(d,{}),e.jsx(x,{base:"/",activePage:"projects"}),e.jsx(u,{children:e.jsxs(c,{children:[e.jsxs(w,{initial:{opacity:0,y:30},animate:{opacity:1,y:0},transition:{duration:.6,ease:"easeOut"},children:[e.jsx(y,{href:"/",children:"← Back to home"}),e.jsxs(k,{children:["All ",e.jsx(p,{children:"projects"}),e.jsxs(L,{children:["(",String(r.length).padStart(2,"0"),")"]})]}),e.jsx(z,{children:"AI products, agents, hackathon wins and full-stack platforms I've designed and built."})]}),e.jsx(S,{children:r.map((a,i)=>e.jsx(m,{max:4,viewport:{once:!0},children:e.jsxs(B,{$reverse:i%2===1,children:[e.jsx(P,{children:e.jsx(g,{images:a.images||[a.image],title:a.title})}),e.jsxs(T,{children:[e.jsx(I,{children:String(i+1).padStart(2,"0")}),e.jsx(C,{children:a.title}),e.jsx(E,{children:a.description}),e.jsx(Z,{children:a.tags.map(n=>e.jsx(f,{children:n},n))}),(a.liveLink||a.codeLink)&&e.jsxs(G,{children:[a.liveLink&&e.jsx("a",{href:a.liveLink,target:"_blank",rel:"noopener noreferrer",children:"Live ↗"}),a.codeLink&&e.jsx("a",{href:a.codeLink,target:"_blank",rel:"noopener noreferrer",children:"Code ↗"})]})]})]})},a.id||i))}),e.jsxs(H,{children:[e.jsx("p",{children:"Have something in mind?"}),e.jsx(h,{href:"/#contact",children:"Let's build it together →"})]})]})}),e.jsx(v,{name:s.title,socialLinks:s.socialLinks,base:"/"})]});j.createRoot(document.getElementById("root")).render(e.jsx(b.StrictMode,{children:e.jsx(R,{})}));
