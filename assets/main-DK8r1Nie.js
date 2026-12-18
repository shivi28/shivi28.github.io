import{d as r,m as g,u as le,a as A,b as B,c as M,j as e,G as b,B as E,S,C as P,e as L,T as w,f as F,r as y,P as de,g as ce,F as pe,h as me,i as xe,k as he,H as ge,l as ue,p as u,n as V,o as fe,q as be,t as ve,s as ye,v as je}from"./profile-B60bC_Xc.js";const we=r.section`
  position: relative;
  min-height: 100vh;
  padding: 150px 24px 80px;
  overflow: hidden;

  @media (max-width: 768px) {
    padding: 120px 16px 60px;
  }
`,ke=r(g.div)`
  position: absolute;
  left: -50%;
  right: -50%;
  bottom: 0;
  height: 60%;
  background-image:
    linear-gradient(rgba(192, 108, 240, 0.35) 1px, transparent 1px),
    linear-gradient(90deg, rgba(192, 108, 240, 0.35) 1px, transparent 1px);
  background-size: 60px 60px;
  transform: perspective(500px) rotateX(70deg);
  transform-origin: center top;
  animation: gridScroll 3s linear infinite;
  mask-image: linear-gradient(to bottom, transparent 0%, black 40%, transparent 100%);
  -webkit-mask-image: linear-gradient(to bottom, transparent 0%, black 40%, transparent 100%);
  opacity: 0.45;
  pointer-events: none;
`,ze=r.div`
  position: relative;
  max-width: var(--max-width);
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  align-items: center;
  gap: 40px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    gap: 70px;
  }
`,Se=r(g.div)`
  position: relative;
  z-index: 2;
`,Pe=r(g.div)`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--text-muted);
  padding: 8px 16px;
  border-radius: 999px;
  background: var(--glass);
  border: 1px solid var(--border-strong);
  backdrop-filter: blur(10px);
  margin-bottom: 28px;

  &:before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--accent);
    box-shadow: 0 0 12px var(--accent);
  }
`,Le=r(g.p)`
  font-family: var(--font-display);
  font-size: 1.25rem;
  color: var(--text-muted);
  margin-bottom: 12px;

  strong {
    color: var(--text);
    font-weight: 600;
  }
`,Ce=r(g.h1)`
  font-size: clamp(2.6rem, 6.2vw, 4.8rem);
  font-weight: 700;
  line-height: 1.04;
  letter-spacing: -0.035em;
  margin-bottom: 26px;
`,Ie=r(g.p)`
  font-size: 1.15rem;
  line-height: 1.75;
  color: var(--text-muted);
  max-width: 560px;
  margin-bottom: 38px;
`,Te=r(g.div)`
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
`,Re=r.div`
  position: relative;
  height: 560px;
  perspective: 1200px;

  @media (max-width: 960px) {
    height: 480px;
  }

  @media (max-width: 480px) {
    height: 420px;
  }
`,Ze=r(g.div)`
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  display: grid;
  place-items: center;
`,k=r.div`
  position: absolute;
  transform-style: preserve-3d;
`,Fe=r.div`
  width: 470px;
  height: 470px;
  border-radius: 50%;
  border: 1px dashed rgba(255, 255, 255, 0.15);
  animation: spin 40s linear infinite;

  &:after {
    content: '';
    position: absolute;
    top: -6px;
    left: 50%;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--cyan);
    box-shadow: 0 0 20px var(--cyan);
  }

  @media (max-width: 480px) {
    width: 340px;
    height: 340px;
  }
`,He=r.div`
  width: 380px;
  height: 380px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(192, 108, 240, 0.55), rgba(255, 126, 95, 0.25) 45%, transparent 70%);
  filter: blur(30px);
`,q=r.div`
  width: 300px;
  height: 380px;
  border-radius: 28px;
  border: 1px solid var(--border-strong);

  @media (max-width: 480px) {
    width: 240px;
    height: 300px;
  }
`,Be=r.div`
  width: 300px;
  height: 380px;
  border-radius: 28px;
  padding: 10px;
  background: linear-gradient(160deg, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0.04));
  border: 1px solid var(--border-strong);
  box-shadow: 0 40px 80px -20px rgba(0, 0, 0, 0.8);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 20px;
  }

  @media (max-width: 480px) {
    width: 240px;
    height: 300px;
  }
`,Me=r.div`
  white-space: nowrap;
  font-family: var(--font-display);
  font-weight: 500;
  font-size: 0.9rem;
  padding: 10px 16px;
  border-radius: 14px;
  background: rgba(20, 20, 34, 0.75);
  border: 1px solid var(--border-strong);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: 0 20px 40px -12px rgba(0, 0, 0, 0.7);
  animation: float ${({$duration:t})=>t}s ease-in-out infinite;
  animation-delay: ${({$delay:t})=>t}s;

  @media (max-width: 480px) {
    font-size: 0.75rem;
    padding: 8px 12px;
  }
`,_=[{top:"6%",left:"2%",z:90},{top:"30%",right:"0%",z:130},{bottom:"24%",left:"0%",z:110},{bottom:"6%",right:"4%",z:70}],Ve=r(g.div)`
  position: relative;
  z-index: 2;
  max-width: var(--max-width);
  margin: 60px auto 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,$e=r.div`
  padding: 22px;
  border-radius: var(--radius-sm);
  background: var(--glass);
  border: 1px solid var(--border);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
`,Ee=r.div`
  font-family: var(--font-display);
  font-size: 1.7rem;
  font-weight: 700;
  margin-bottom: 4px;

  @media (max-width: 480px) {
    font-size: 1.3rem;
  }
`,Oe=r.div`
  font-size: 0.85rem;
  color: var(--text-muted);
  line-height: 1.4;
`,z={hidden:{opacity:0,y:30},visible:{opacity:1,y:0,transition:{duration:.7,ease:"easeOut"}}},K={hidden:{},visible:{transition:{staggerChildren:.12}}},Ae=({title:t="Shivani Singhal",role:i="",headline:a={lead:"",accent:"",tail:""},description:s="",imageSrc:o="",badges:l=[],highlights:d=[]})=>{const x=le(),n=A(0),p=A(0),m={stiffness:80,damping:18},c=B(M(n,[-.5,.5],[-16,16]),m),v=B(M(p,[-.5,.5],[12,-12]),m),H=B(M(n,[-.5,.5],[40,-40]),m),ae=f=>{if(x||f.pointerType==="touch")return;const j=f.currentTarget.getBoundingClientRect();n.set((f.clientX-j.left)/j.width-.5),p.set((f.clientY-j.top)/j.height-.5)},ne=()=>{n.set(0),p.set(0)};return e.jsxs(we,{id:"top",onPointerMove:ae,onPointerLeave:ne,children:[e.jsx(ke,{style:{x:H}}),e.jsxs(ze,{children:[e.jsxs(Se,{initial:"hidden",animate:"visible",variants:K,children:[i&&e.jsx(Pe,{variants:z,children:i}),e.jsxs(Le,{variants:z,children:["Hi, I'm ",e.jsx("strong",{children:t})]}),e.jsxs(Ce,{variants:z,children:[a.lead," ",e.jsx(b,{children:a.accent})," ",a.tail]}),e.jsx(Ie,{variants:z,children:s}),e.jsxs(Te,{variants:z,children:[e.jsx(E,{href:"#projects",children:"View my work →"}),e.jsx(E,{href:"#contact",$variant:"ghost",children:"Get in touch"})]})]}),e.jsx(Re,{children:e.jsxs(Ze,{style:x?void 0:{rotateX:v,rotateY:c},initial:{opacity:0,scale:.9},animate:{opacity:1,scale:1},transition:{duration:1,ease:"easeOut"},children:[e.jsx(k,{style:{transform:"translateZ(-200px)"},children:e.jsx(He,{})}),e.jsx(k,{style:{transform:"translateZ(-140px)"},children:e.jsx(Fe,{})}),e.jsx(k,{style:{transform:"translateZ(-90px) rotate(-10deg) translateX(-30px)"},children:e.jsx(q,{style:{background:"linear-gradient(160deg, rgba(255, 126, 95, 0.35), rgba(139, 92, 246, 0.15))"}})}),e.jsx(k,{style:{transform:"translateZ(-45px) rotate(7deg) translateX(26px)"},children:e.jsx(q,{style:{background:"linear-gradient(160deg, rgba(34, 211, 238, 0.25), rgba(139, 92, 246, 0.2))"}})}),e.jsx(k,{style:{transform:"translateZ(0)"},children:e.jsx(Be,{children:e.jsx("img",{src:o,alt:t})})}),l.slice(0,_.length).map((f,j)=>{const{z:se,...oe}=_[j];return e.jsx(k,{style:{...oe,transform:`translateZ(${se}px)`},children:e.jsx(Me,{$duration:5+j,$delay:j*.6,children:f})},f)})]})})]}),d.length>0&&e.jsx(Ve,{initial:"hidden",animate:"visible",variants:K,children:d.map(f=>e.jsx(g.div,{variants:z,children:e.jsxs($e,{children:[e.jsx(Ee,{children:e.jsx(b,{children:f.value})}),e.jsx(Oe,{children:f.label})]})},f.label))})]})},qe=r.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`,_e=r(g.div)`
  grid-column: span 3;

  @media (max-width: 960px) {
    grid-column: span 2;
  }

  @media (max-width: 560px) {
    grid-column: span 1;
  }
`,Ke=r(F)`
  height: 100%;
  padding: 40px;

  p {
    font-size: 1.1rem;
    line-height: 1.8;
    color: var(--text-muted);
    margin-bottom: 18px;
  }

  p:first-child {
    font-size: 1.3rem;
    color: var(--text);
  }

  p:last-child {
    margin-bottom: 0;
  }

  @media (max-width: 560px) {
    padding: 26px;
  }
`,Ne=r.div`
  grid-column: span 1;
  min-height: 320px;

  @media (max-width: 960px) {
    grid-column: span 2;
    min-height: 380px;
  }

  @media (max-width: 560px) {
    grid-column: span 1;
  }
`,De=r.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: var(--radius);
`,We=r.div`
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: 16px;
  transform: translateZ(50px);
  padding: 12px 16px;
  border-radius: var(--radius-sm);
  background: rgba(14, 14, 24, 0.75);
  border: 1px solid var(--border-strong);
  backdrop-filter: blur(12px);
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--text-muted);

  strong {
    display: block;
    font-family: var(--font-display);
    font-size: 1rem;
    color: var(--text);
  }
`,Ge=r.div`
  padding: 28px;
  transform-style: preserve-3d;
`,Je=r.div`
  width: 52px;
  height: 52px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  font-size: 1.5rem;
  background: var(--gradient-soft);
  border: 1px solid var(--border-strong);
  margin-bottom: 22px;
  transform: translateZ(60px);
  box-shadow: 0 16px 30px -10px rgba(0, 0, 0, 0.6);
`,Xe=r.h3`
  font-size: 1.25rem;
  margin-bottom: 10px;
  transform: translateZ(35px);
`,Ye=r.p`
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--text-muted);
  transform: translateZ(20px);
`,Ue=r(F)`
  grid-column: 1 / -1;
  padding: 26px 0;
  overflow: hidden;
  mask-image: linear-gradient(90deg, transparent, black 10%, black 90%, transparent);
  -webkit-mask-image: linear-gradient(90deg, transparent, black 10%, black 90%, transparent);
`,Qe=r.div`
  display: flex;
  gap: 14px;
  width: max-content;
  animation: marquee 35s linear infinite;

  &:hover {
    animation-play-state: paused;
  }
`,et=r.span`
  font-family: var(--font-display);
  font-weight: 500;
  font-size: 1.05rem;
  padding: 10px 22px;
  border-radius: 999px;
  border: 1px solid var(--border-strong);
  background: rgba(255, 255, 255, 0.03);
  white-space: nowrap;

  &:nth-child(3n + 1):before {
    content: '◆ ';
    color: var(--accent);
  }

  &:nth-child(3n + 2):before {
    content: '◆ ';
    color: var(--violet);
  }

  &:nth-child(3n):before {
    content: '◆ ';
    color: var(--cyan);
  }
`,tt=({name:t="",paragraphs:i=[],pillars:a=[],skills:s=[],imageSrc:o=""})=>e.jsx(S,{id:"about",children:e.jsxs(P,{children:[e.jsx(L,{index:"01",eyebrow:"About",title:e.jsxs(e.Fragment,{children:["Engineer. Founder. ",e.jsx(b,{children:"Builder."})]})}),e.jsxs(qe,{children:[e.jsx(_e,{initial:{opacity:0,y:40},whileInView:{opacity:1,y:0},transition:{duration:.6},viewport:{once:!0,margin:"-60px"},children:e.jsx(Ke,{children:i.map((l,d)=>e.jsx("p",{children:l},d))})}),e.jsx(Ne,{children:e.jsxs(w,{max:8,delay:.1,children:[e.jsx(De,{src:o,alt:t}),e.jsxs(We,{children:[e.jsx("strong",{children:"Shivani Singhal"}),"Bangalore, India"]})]})}),a.map((l,d)=>e.jsx(w,{delay:d*.08,children:e.jsxs(Ge,{children:[e.jsx(Je,{children:l.icon}),e.jsx(Xe,{children:l.title}),e.jsx(Ye,{children:l.text})]})},l.title)),s.length>0&&e.jsx(Ue,{children:e.jsx(Qe,{children:[...s,...s].map((l,d)=>e.jsx(et,{children:l},d))})})]})]})}),rt=r.div`
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 18px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`,it=r.div`
  padding: 40px;
  transform-style: preserve-3d;

  @media (max-width: 560px) {
    padding: 26px;
  }
`,at=r.div`
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #0b0b12;
  background: var(--gradient);
  padding: 6px 14px;
  border-radius: 999px;
  margin-bottom: 22px;
  transform: translateZ(50px);
`,nt=r.h3`
  font-size: clamp(2.2rem, 4vw, 3rem);
  font-weight: 700;
  margin-bottom: 4px;
  transform: translateZ(40px);
`,st=r.div`
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--text-faint);
  margin-bottom: 22px;
`,ot=r.p`
  font-family: var(--font-display);
  font-size: 1.3rem;
  font-weight: 500;
  line-height: 1.45;
  margin-bottom: 18px;
  transform: translateZ(25px);
`,lt=r.p`
  color: var(--text-muted);
  line-height: 1.8;
  margin-bottom: 26px;
`,dt=r.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 28px;
  transform: translateZ(30px);
`,ct=r.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 0.92rem;
  line-height: 1.5;
  padding: 12px 14px;
  border-radius: var(--radius-sm);
  background: rgba(255, 126, 95, 0.08);
  border: 1px solid rgba(255, 126, 95, 0.25);

  &:before {
    content: '🏆';
  }
`,pt=r.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-display);
  font-weight: 600;
  color: var(--accent);
  transform: translateZ(30px);
  transition: gap 0.2s ease;

  &:hover {
    gap: 14px;
  }
`,mt=r.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`,xt=r.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
`,ht=r.div`
  padding: 26px 22px;
  transform-style: preserve-3d;
`,gt=r.div`
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 3vw, 2.4rem);
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 6px;
  transform: translateZ(50px);
`,ut=r.div`
  font-size: 0.88rem;
  color: var(--text-muted);
  line-height: 1.4;
  transform: translateZ(20px);
`,ft=r(F)`
  padding: 30px;
  flex: 1;
`,bt=r.h4`
  font-family: var(--font-mono);
  font-weight: 500;
  font-size: 0.8rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--text-faint);
  margin-bottom: 18px;
`,vt=r.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,yt=r.li`
  display: grid;
  grid-template-columns: 28px 1fr;
  gap: 10px;
  color: var(--text-muted);
  line-height: 1.55;

  span {
    font-family: var(--font-mono);
    font-size: 0.8rem;
    color: var(--accent);
    padding-top: 2px;
  }
`,jt=r(g.blockquote)`
  margin-top: 60px;
  text-align: center;
  font-family: var(--font-display);
  font-size: clamp(1.3rem, 2.6vw, 1.9rem);
  font-weight: 500;
  line-height: 1.45;
  max-width: 900px;
  margin-left: auto;
  margin-right: auto;
  color: var(--text-muted);

  &:before {
    content: '“';
    display: block;
    font-size: 4rem;
    line-height: 1;
    color: var(--accent);
  }
`,wt=({founder:t})=>{if(!t)return null;const{company:i,legalName:a,period:s,website:o,tagline:l,summary:d,metrics:x=[],recognition:n=[],responsibilities:p=[],learnings:m}=t;return e.jsx(S,{id:"founder",children:e.jsxs(P,{children:[e.jsx(L,{index:"02",eyebrow:"Founder Journey",title:e.jsxs(e.Fragment,{children:["From code to ",e.jsx(b,{children:"company"})]}),subtitle:"I stepped out to build a startup as a solo founder: product, engineering, infrastructure and go-to-market, all on my own."}),e.jsxs(rt,{children:[e.jsx(w,{max:6,children:e.jsxs(it,{children:[e.jsx(at,{children:"Solo Founder"}),i&&e.jsx(nt,{children:e.jsx(b,{children:i})}),(a||s)&&e.jsx(st,{children:[a,s].filter(Boolean).join(" · ")}),l&&e.jsx(ot,{children:l}),d&&e.jsx(lt,{children:d}),n.length>0&&e.jsx(dt,{children:n.map(c=>e.jsx(ct,{children:c},c))}),o&&e.jsxs(pt,{href:o,target:"_blank",rel:"noopener noreferrer",children:["Visit ",i||"website"," ",e.jsx("span",{children:"→"})]})]})}),e.jsxs(mt,{children:[x.length>0&&e.jsx(xt,{children:x.map((c,v)=>e.jsx(w,{max:14,delay:v*.08,children:e.jsxs(ht,{children:[e.jsx(gt,{children:e.jsx(b,{children:c.value})}),e.jsx(ut,{children:c.label})]})},c.label))}),p.length>0&&e.jsxs(ft,{children:[e.jsx(bt,{children:"What I owned end to end"}),e.jsx(vt,{children:p.map((c,v)=>e.jsxs(yt,{children:[e.jsxs("span",{children:["0",v+1]}),c]},v))})]})]})]}),m&&e.jsx(jt,{initial:{opacity:0,y:30},whileInView:{opacity:1,y:0},transition:{duration:.7},viewport:{once:!0},children:m})]})})},kt=r.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;

  @media (max-width: 620px) {
    flex-direction: column;
    align-items: flex-start;
  }
`,zt=r.div`
  display: flex;
  gap: 10px;
  margin-bottom: 56px;

  @media (max-width: 620px) {
    display: none;
  }
`,N=r.button`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 1.2rem;
  color: var(--text);
  background: var(--glass-strong);
  border: 1px solid var(--border-strong);
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease, opacity 0.2s ease;

  &:hover:not(:disabled) {
    background: var(--text);
    color: #0b0b12;
  }

  &:disabled {
    opacity: 0.35;
    cursor: default;
  }
`,St=r.div`
  display: flex;
  gap: 18px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  /* Vertical padding leaves room for the 3D tilt and shadows */
  padding: 24px 4px 32px;
  margin: -24px -4px 0;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.2) transparent;

  &::-webkit-scrollbar {
    height: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.2);
    border-radius: 999px;
  }
`,Pt=r.div`
  flex: 0 0 380px;
  scroll-snap-align: start;

  @media (max-width: 620px) {
    flex-basis: 85%;
  }
`,Lt=r.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  transform-style: preserve-3d;
`,Ct=r.div`
  position: relative;
  aspect-ratio: 16 / 9;
  margin: 12px;
  border-radius: 14px;
  overflow: hidden;
  background: #11111c;
  transform: translateZ(30px);
  box-shadow: 0 20px 40px -16px rgba(0, 0, 0, 0.8);
`,It=r.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 10px 24px 24px;
  transform-style: preserve-3d;
`,Tt=r.div`
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 8px;
`,Rt=r.h3`
  font-size: 1.3rem;
  margin-bottom: 10px;
  transform: translateZ(40px);
`,Zt=r.p`
  color: var(--text-muted);
  font-size: 0.93rem;
  line-height: 1.65;
  margin-bottom: 18px;
  flex: 1;
`,Ft=r.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
  transform: translateZ(25px);
`,Ht=r.div`
  display: flex;
  gap: 18px;
  transform: translateZ(35px);

  a {
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 0.95rem;
    color: var(--text);
    transition: color 0.2s ease;

    &:hover {
      color: var(--accent);
    }
  }
`,Bt=r.a`
  display: inline-flex;
  margin-top: 28px;
  font-family: var(--font-display);
  font-weight: 600;
  color: var(--accent);
  transition: transform 0.2s ease;
  
  &:hover {
    transform: translateX(4px);
  }
`,Mt=({projects:t=[]})=>{const i=y.useRef(null),[a,s]=y.useState(!1),[o,l]=y.useState(!0),d=y.useCallback(()=>{const n=i.current;n&&(s(n.scrollLeft>4),l(n.scrollLeft+n.clientWidth<n.scrollWidth-4))},[]);y.useEffect(()=>(d(),window.addEventListener("resize",d),()=>window.removeEventListener("resize",d)),[d]);const x=n=>{const p=i.current,m=p==null?void 0:p.firstElementChild;m&&p.scrollBy({left:n*(m.offsetWidth+18)})};return e.jsx(S,{id:"projects",children:e.jsxs(P,{children:[e.jsxs(kt,{children:[e.jsx(L,{index:"03",eyebrow:"Projects",title:e.jsxs(e.Fragment,{children:["Things I've ",e.jsx(b,{children:"built"})]}),subtitle:"AI products, agents and full-stack platforms, from hackathon wins to production tools."}),e.jsxs(zt,{children:[e.jsx(N,{onClick:()=>x(-1),disabled:!a,"aria-label":"Previous projects",children:"←"}),e.jsx(N,{onClick:()=>x(1),disabled:!o,"aria-label":"Next projects",children:"→"})]})]}),e.jsx(St,{ref:i,onScroll:d,children:t.map((n,p)=>e.jsx(Pt,{children:e.jsx(w,{max:9,delay:Math.min(p,3)*.08,viewport:{once:!0},children:e.jsxs(Lt,{children:[e.jsx(Ct,{children:e.jsx(de,{images:n.images||[n.image],title:n.title})}),e.jsxs(It,{children:[p===0&&e.jsx(Tt,{children:"Featured"}),e.jsx(Rt,{children:n.title}),e.jsx(Zt,{children:n.description}),e.jsx(Ft,{children:n.tags.map(m=>e.jsx(ce,{children:m},m))}),(n.liveLink||n.codeLink)&&e.jsxs(Ht,{children:[n.liveLink&&e.jsx("a",{href:n.liveLink,target:"_blank",rel:"noopener noreferrer",children:"Live ↗"}),n.codeLink&&e.jsx("a",{href:n.codeLink,target:"_blank",rel:"noopener noreferrer",children:"Code ↗"})]})]})]})})},n.id||p))}),e.jsx(Bt,{href:"/projects/",children:"View all projects →"})]})})},Vt={repos:4,pullRequests:92,commits:231,issues:35},$t=[{id:"kubernetes-sigs-cluster-api",repoName:"cluster-api",repoOwner:"kubernetes-sigs",description:"Cluster API is a Kubernetes subproject focused on providing declarative APIs and tooling to simplify provisioning, upgrading, and operating multiple Kubernetes clusters. Cluster API can be extended to support any infrastructure (AWS, Azure, vSphere, etc.), bootstrap or control plane (kubeadm is built-in) provider.",pullRequests:5,commits:13,issues:1,link:"https://github.com/kubernetes-sigs/cluster-api",role:"Contributor"},{id:"kubernetes-sigs-cluster-api-provider-aws",repoName:"cluster-api-provider-aws",repoOwner:"kubernetes-sigs",description:"The Cluster API brings declarative, Kubernetes-style APIs and it is shared across multiple cloud providers allowing for true AWS hybrid deployments of Kubernetes. It is built atop the lessons learned from previous cluster managers such as kops and kubicorn.",pullRequests:41,commits:103,issues:14,link:"https://github.com/kubernetes-sigs/cluster-api-provider-aws",role:"Reviewer"},{id:"vmware-tanzu-cluster-api-provider-bringyourownhost",repoName:"cluster-api-provider-byoh",repoOwner:"vmware-tanzu",description:"BYOH is a Cluster API Infrastructure Provider for already-provisioned hosts running Linux. This provider allows operators to adopt Cluster API for deploying and managing kubernetes nodes without also having to adopt a specific infrastructure service",pullRequests:26,commits:65,issues:18,link:"https://github.com/vmware-tanzu/cluster-api-provider-bringyourownhost",role:"Maintainer"},{id:"kubernetes-retired-multi-tenancy",repoName:"multi-tenancy",repoOwner:"kubernetes-retired",description:"The multi-tenancy working group is in charge of Hierararchical namespaces (aka HNC): allows namespaces to own each other, policy propagation between related namespaces, and delegated namespace creation",pullRequests:20,commits:50,issues:2,link:"https://github.com/kubernetes-retired/multi-tenancy",role:"Contributor"}],G={stats:Vt,contributions:$t},D={Maintainer:0,Reviewer:1,Contributor:2},Et=[...G.contributions].sort((t,i)=>(D[t.role]??3)-(D[i.role]??3)),Ot=r(g.div)`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  margin-bottom: 18px;
  background: var(--glass);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,At=r.div`
  padding: 28px;
  border-right: 1px solid var(--border);

  &:last-child {
    border-right: none;
  }

  @media (max-width: 768px) {
    &:nth-child(2) {
      border-right: none;
    }
    &:nth-child(-n + 2) {
      border-bottom: 1px solid var(--border);
    }
  }
`,qt=r.div`
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 2.8rem);
  font-weight: 700;
  line-height: 1;
  margin-bottom: 8px;
`,_t=r.div`
  font-size: 0.9rem;
  color: var(--text-muted);
`,Kt=r.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`,Nt=r.div`
  padding: 30px;
  display: flex;
  flex-direction: column;
  height: 100%;
  transform-style: preserve-3d;
`,Dt=r.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 18px;
  transform: translateZ(40px);
`,Wt=r.div`
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--text-faint);
  margin-bottom: 4px;
`,Gt=r.h3`
  font-size: 1.35rem;
  word-break: break-word;
`,Jt=r.span`
  flex-shrink: 0;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 6px 12px;
  border-radius: 999px;

  ${({$role:t})=>t==="Maintainer"?`
      color: #0b0b12;
      background: var(--gradient);
      box-shadow: 0 8px 24px -6px rgba(192, 108, 240, 0.7);
    `:t==="Reviewer"?`
      color: #e9ddff;
      background: rgba(139, 92, 246, 0.2);
      border: 1px solid rgba(139, 92, 246, 0.5);
    `:`
      color: var(--text-muted);
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--border-strong);
    `}
`,Xt=r.p`
  color: var(--text-muted);
  font-size: 0.95rem;
  line-height: 1.7;
  margin-bottom: 24px;
  flex: 1;
`,Yt=r.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding-top: 18px;
  border-top: 1px solid var(--border);
  font-family: var(--font-mono);
  font-size: 0.82rem;
  color: var(--text-muted);
  transform: translateZ(25px);

  a {
    color: var(--text);
    font-family: var(--font-display);
    font-weight: 600;

    &:hover {
      color: var(--accent);
    }
  }
`,Ut=()=>{const{stats:t}=G,i=[{value:t.repos,label:"Kubernetes projects"},{value:t.pullRequests,label:"Pull requests"},{value:t.commits,label:"Commits"},{value:t.issues,label:"Issues"}];return e.jsx(S,{id:"opensource",children:e.jsxs(P,{children:[e.jsx(L,{index:"04",eyebrow:"Open Source",title:e.jsxs(e.Fragment,{children:["Maintainer in the ",e.jsx(b,{children:"Kubernetes"})," ecosystem"]}),subtitle:"Years of building and reviewing core infrastructure for Cluster API, the project behind multi-cloud Kubernetes cluster lifecycle management."}),e.jsx(Ot,{initial:{opacity:0,y:30},whileInView:{opacity:1,y:0},transition:{duration:.6},viewport:{once:!0},children:i.map(a=>e.jsxs(At,{children:[e.jsx(qt,{children:e.jsx(b,{children:a.value})}),e.jsx(_t,{children:a.label})]},a.label))}),e.jsx(Kt,{children:Et.map((a,s)=>e.jsx(w,{max:7,delay:s*.08,children:e.jsxs(Nt,{children:[e.jsxs(Dt,{children:[e.jsxs("div",{children:[e.jsxs(Wt,{children:[a.repoOwner," /"]}),e.jsx(Gt,{children:a.repoName})]}),e.jsx(Jt,{$role:a.role,children:a.role})]}),e.jsx(Xt,{children:a.description}),e.jsxs(Yt,{children:[e.jsxs("span",{children:[a.pullRequests," PRs · ",a.commits," commits"]}),e.jsx("a",{href:a.link,target:"_blank",rel:"noopener noreferrer",children:"Repo ↗"})]})]})},a.id))})]})})},Qt=r.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 620px) {
    grid-template-columns: 1fr;
  }
`,er=r.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  transform-style: preserve-3d;
`,tr=r.div`
  position: relative;
  aspect-ratio: 2 / 1;
  margin: 12px;
  border-radius: 14px;
  overflow: hidden;
  background: #11111c;
  transform: translateZ(30px);
  box-shadow: 0 20px 40px -16px rgba(0, 0, 0, 0.8);
`,rr=r.span`
  position: absolute;
  top: 12px;
  left: 12px;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  padding: 5px 10px;
  border-radius: 999px;
  color: var(--text);
  background: rgba(11, 11, 18, 0.75);
  border: 1px solid var(--border-strong);
  backdrop-filter: blur(8px);
`,ir=r.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 10px 24px 24px;
  transform-style: preserve-3d;
`,ar=r.div`
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--accent);
  margin-bottom: 10px;
`,nr=r.h3`
  font-size: 1.25rem;
  margin-bottom: 12px;
  transform: translateZ(35px);
`,sr=r.p`
  color: var(--text-muted);
  font-size: 0.93rem;
  line-height: 1.65;
  margin-bottom: 20px;
  flex: 1;
`,or=r.div`
  display: flex;
  gap: 10px;
  transform: translateZ(30px);

  a {
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 0.88rem;
    padding: 8px 16px;
    border-radius: 999px;
    border: 1px solid var(--border-strong);
    transition: background 0.2s ease, color 0.2s ease;

    &:hover {
      background: var(--text);
      color: #0b0b12;
    }
  }
`,lr=r.div`
  margin-top: 50px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 18px;
  text-align: center;

  p {
    color: var(--text-muted);
  }
`,dr=({talks:t=[]})=>e.jsx(S,{id:"talks",children:e.jsxs(P,{children:[e.jsx(L,{index:"05",eyebrow:"Speaking",title:e.jsxs(e.Fragment,{children:["On stage at ",e.jsx(b,{children:"KubeCon"})," & beyond"]}),subtitle:"I speak at international tech conferences on Kubernetes, cloud native infrastructure and distributed systems."}),e.jsx(Qt,{children:t.map((i,a)=>e.jsx(w,{max:9,delay:a*.08,children:e.jsxs(er,{children:[e.jsxs(tr,{children:[e.jsx(pe,{src:i.image,alt:i.title}),e.jsx(rr,{children:i.date})]}),e.jsxs(ir,{children:[e.jsx(ar,{children:i.venue}),e.jsx(nr,{children:i.title}),e.jsx(sr,{children:i.description}),e.jsxs(or,{children:[i.videoLink&&e.jsx("a",{href:i.videoLink,target:"_blank",rel:"noopener noreferrer",children:"▶ Watch"}),i.slidesLink&&e.jsx("a",{href:i.slidesLink,target:"_blank",rel:"noopener noreferrer",children:"Slides ↗"})]})]})]})},i.id||a))}),e.jsxs(lr,{children:[e.jsx("p",{children:"Organising a conference or meetup?"}),e.jsx(E,{href:"#contact",children:"Invite me to speak"})]})]})});class C{constructor(i=0,a="Network Error"){this.status=i,this.text=a}}const cr=()=>{if(!(typeof localStorage>"u"))return{get:t=>Promise.resolve(localStorage.getItem(t)),set:(t,i)=>Promise.resolve(localStorage.setItem(t,i)),remove:t=>Promise.resolve(localStorage.removeItem(t))}},h={origin:"https://api.emailjs.com",blockHeadless:!1,storageProvider:cr()},O=t=>t?typeof t=="string"?{publicKey:t}:t.toString()==="[object Object]"?t:{}:{},J=(t,i="https://api.emailjs.com")=>{if(!t)return;const a=O(t);h.publicKey=a.publicKey,h.blockHeadless=a.blockHeadless,h.storageProvider=a.storageProvider,h.blockList=a.blockList,h.limitRate=a.limitRate,h.origin=a.origin||i},X=async(t,i,a={})=>{const s=await fetch(h.origin+t,{method:"POST",headers:a,body:i}),o=await s.text(),l=new C(s.status,o);if(s.ok)return l;throw l},Y=(t,i,a)=>{if(!t||typeof t!="string")throw"The public key is required. Visit https://dashboard.emailjs.com/admin/account";if(!i||typeof i!="string")throw"The service ID is required. Visit https://dashboard.emailjs.com/admin";if(!a||typeof a!="string")throw"The template ID is required. Visit https://dashboard.emailjs.com/admin/templates"},pr=t=>{if(t&&t.toString()!=="[object Object]")throw"The template params have to be the object. Visit https://www.emailjs.com/docs/sdk/send/"},U=t=>t.webdriver||!t.languages||t.languages.length===0,Q=()=>new C(451,"Unavailable For Headless Browser"),mr=(t,i)=>{if(!Array.isArray(t))throw"The BlockList list has to be an array";if(typeof i!="string")throw"The BlockList watchVariable has to be a string"},xr=t=>{var i;return!((i=t.list)!=null&&i.length)||!t.watchVariable},hr=(t,i)=>t instanceof FormData?t.get(i):t[i],ee=(t,i)=>{if(xr(t))return!1;mr(t.list,t.watchVariable);const a=hr(i,t.watchVariable);return typeof a!="string"?!1:t.list.includes(a)},te=()=>new C(403,"Forbidden"),gr=(t,i)=>{if(typeof t!="number"||t<0)throw"The LimitRate throttle has to be a positive number";if(i&&typeof i!="string")throw"The LimitRate ID has to be a non-empty string"},ur=async(t,i,a)=>{const s=Number(await a.get(t)||0);return i-Date.now()+s},re=async(t,i,a)=>{if(!i.throttle||!a)return!1;gr(i.throttle,i.id);const s=i.id||t;return await ur(s,i.throttle,a)>0?!0:(await a.set(s,Date.now().toString()),!1)},ie=()=>new C(429,"Too Many Requests"),fr=async(t,i,a,s)=>{const o=O(s),l=o.publicKey||h.publicKey,d=o.blockHeadless||h.blockHeadless,x=o.storageProvider||h.storageProvider,n={...h.blockList,...o.blockList},p={...h.limitRate,...o.limitRate};return d&&U(navigator)?Promise.reject(Q()):(Y(l,t,i),pr(a),a&&ee(n,a)?Promise.reject(te()):await re(location.pathname,p,x)?Promise.reject(ie()):X("/api/v1.0/email/send",JSON.stringify({lib_version:"4.4.1",user_id:l,service_id:t,template_id:i,template_params:a}),{"Content-type":"application/json"}))},br=t=>{if(!t||t.nodeName!=="FORM")throw"The 3rd parameter is expected to be the HTML form element or the style selector of the form"},vr=t=>typeof t=="string"?document.querySelector(t):t,yr=async(t,i,a,s)=>{const o=O(s),l=o.publicKey||h.publicKey,d=o.blockHeadless||h.blockHeadless,x=h.storageProvider||o.storageProvider,n={...h.blockList,...o.blockList},p={...h.limitRate,...o.limitRate};if(d&&U(navigator))return Promise.reject(Q());const m=vr(a);Y(l,t,i),br(m);const c=new FormData(m);return ee(n,c)?Promise.reject(te()):await re(location.pathname,p,x)?Promise.reject(ie()):(c.append("lib_version","4.4.1"),c.append("service_id",t),c.append("template_id",i),c.append("user_id",l),X("/api/v1.0/email/send-form",c))},jr={init:J,send:fr,sendForm:yr,EmailJSResponseStatus:C};J("EmyZJ2rZQZDTMJU0-");const I={serviceId:"service_t7gqejc",templateId:"template_i4og3zw",publicKey:"EmyZJ2rZQZDTMJU0-",toEmail:"shivani.singhal2804@gmail.com"},wr=()=>{const[t,i]=y.useState({name:"",email:"",subject:"",message:""}),[a,s]=y.useState(!1),[o,l]=y.useState(null),[d,x]=y.useState(!1);return{formData:t,loading:a,error:o,success:d,handleChange:m=>{const{id:c,value:v}=m.target;i(H=>({...H,[c]:v}))},handleSubmit:async m=>{m.preventDefault(),s(!0),l(null);try{const c={from_name:t.name,from_email:t.email,subject:t.subject,message:t.message,to_email:I.toEmail},v=await jr.send(I.serviceId,I.templateId,c,I.publicKey);console.log("Email sent successfully:",v),i({name:"",email:"",subject:"",message:""}),x(!0),setTimeout(()=>{x(!1)},5e3)}catch(c){console.error("Error sending email:",c),l("There was an error sending your message. Please try again.")}finally{s(!1)}}}},kr=r.div`
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 18px;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`,zr=r(g.div)`
  display: flex;
  flex-direction: column;
  gap: 18px;
`,T=r(F)`
  padding: 26px 28px;
`,R=r.div`
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--text-faint);
  margin-bottom: 8px;
`,$=r.a`
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 500;
  word-break: break-all;
  transition: color 0.2s ease;

  &[href]:hover {
    color: var(--accent);
  }
`,Sr=r(g.form)`
  padding: 34px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  background: var(--glass);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
    padding: 24px;
  }
`,Z=r.label`
  display: flex;
  flex-direction: column;
  gap: 8px;
  grid-column: ${({$full:t})=>t?"1 / -1":"auto"};
  font-size: 0.85rem;
  color: var(--text-muted);

  input, textarea {
    font-family: var(--font-body);
    font-size: 1rem;
    color: var(--text);
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius-sm);
    padding: 14px 16px;
    outline: none;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;

    &::placeholder {
      color: var(--text-faint);
    }

    &:focus {
      border-color: var(--violet);
      box-shadow: 0 0 0 4px rgba(139, 92, 246, 0.18);
    }
  }

  textarea {
    min-height: 140px;
    resize: vertical;
  }
`,Pr=r.button`
  grid-column: 1 / -1;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 1rem;
  color: #0b0b12;
  background: var(--gradient);
  border: none;
  border-radius: 999px;
  padding: 15px;
  cursor: pointer;
  transition: transform 0.2s ease, opacity 0.2s ease;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`,W=r.p`
  grid-column: 1 / -1;
  font-size: 0.9rem;
  color: ${({$success:t})=>t?"#4ade80":"#f87171"};
`,Lr=({email:t="",phone:i="",location:a="",socialLinks:s=[]})=>{const{formData:o,loading:l,error:d,success:x,handleChange:n,handleSubmit:p}=wr();return e.jsx(S,{id:"contact",children:e.jsxs(P,{children:[e.jsx(L,{index:"06",eyebrow:"Contact",title:e.jsxs(e.Fragment,{children:["Let's build something ",e.jsx(b,{children:"together"})]}),subtitle:"Whether it's a role, a collaboration, a speaking invite or just a chat about AI and distributed systems, my inbox is open."}),e.jsxs(kr,{children:[e.jsxs(zr,{initial:{opacity:0,y:30},whileInView:{opacity:1,y:0},transition:{duration:.6},viewport:{once:!0},children:[e.jsxs(T,{children:[e.jsx(R,{children:"Email"}),e.jsx($,{href:`mailto:${t}`,children:t})]}),i&&e.jsxs(T,{children:[e.jsx(R,{children:"Phone"}),e.jsx($,{href:`tel:${i.replace(/\s/g,"")}`,children:i})]}),e.jsxs(T,{children:[e.jsx(R,{children:"Based in"}),e.jsx($,{as:"div",children:a})]}),e.jsxs(T,{children:[e.jsx(R,{children:"Elsewhere"}),e.jsx(me,{links:s})]})]}),e.jsxs(Sr,{onSubmit:p,initial:{opacity:0,y:30},whileInView:{opacity:1,y:0},transition:{duration:.6,delay:.1},viewport:{once:!0},children:[e.jsxs(Z,{children:["Name",e.jsx("input",{id:"name",type:"text",placeholder:"Your name",value:o.name,onChange:n,required:!0})]}),e.jsxs(Z,{children:["Email",e.jsx("input",{id:"email",type:"email",placeholder:"you@company.com",value:o.email,onChange:n,required:!0})]}),e.jsxs(Z,{$full:!0,children:["Subject",e.jsx("input",{id:"subject",type:"text",placeholder:"What's this about?",value:o.subject,onChange:n,required:!0})]}),e.jsxs(Z,{$full:!0,children:["Message",e.jsx("textarea",{id:"message",placeholder:"Tell me a bit more…",value:o.message,onChange:n,required:!0})]}),e.jsx(Pr,{type:"submit",disabled:l,children:l?"Sending…":"Send message →"}),d&&e.jsx(W,{children:d}),x&&e.jsx(W,{$success:!0,children:"Message sent! I'll get back to you soon."})]})]})]})})};function Cr(){return e.jsxs("div",{className:"app-container",children:[e.jsx(xe,{}),e.jsx(he,{}),e.jsx(ge,{}),e.jsxs("main",{children:[e.jsx(Ae,{title:u.title,role:u.role,headline:u.headline,description:u.description,imageSrc:u.heroImage,badges:u.heroBadges,highlights:ue}),e.jsx(tt,{name:u.title,imageSrc:u.aboutImage,paragraphs:V.paragraphs,pillars:V.pillars,skills:V.skills}),e.jsx(wt,{founder:fe}),e.jsx(Mt,{projects:be}),e.jsx(Ut,{}),e.jsx(dr,{talks:ve}),e.jsx(Lr,{email:u.email,phone:u.phone,location:u.location,socialLinks:u.socialLinks})]}),e.jsx(ye,{name:u.title,socialLinks:u.socialLinks})]})}je.createRoot(document.getElementById("root")).render(e.jsx(y.StrictMode,{children:e.jsx(Cr,{})}));
