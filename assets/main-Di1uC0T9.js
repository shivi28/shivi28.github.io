import{d as r,m as f,u as de,a as _,b as M,c as V,j as e,G as j,B as O,S as L,C as I,e as C,T as z,f as B,r as w,P as ce,g as pe,F as me,h as xe,i as he,k as ge,H as ue,l as fe,p as v,n as $,o as be,q as ve,s as ye,t as je,v as we,w as ke}from"./profile-ChC8kStX.js";const ze=r.section`
  position: relative;
  min-height: 100vh;
  padding: 150px 24px 80px;
  overflow: hidden;

  @media (max-width: 768px) {
    padding: 120px 16px 60px;
  }
`,Se=r(f.div)`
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
`,Pe=r.div`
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
`,Le=r(f.div)`
  position: relative;
  z-index: 2;
`,Ie=r(f.div)`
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
`,Ce=r(f.p)`
  font-family: var(--font-display);
  font-size: 1.25rem;
  color: var(--text-muted);
  margin-bottom: 12px;

  strong {
    color: var(--text);
    font-weight: 600;
  }
`,Te=r(f.h1)`
  font-size: clamp(2.6rem, 6.2vw, 4.8rem);
  font-weight: 700;
  line-height: 1.04;
  letter-spacing: -0.035em;
  margin-bottom: 26px;
`,Re=r(f.p)`
  font-size: 1.15rem;
  line-height: 1.75;
  color: var(--text-muted);
  max-width: 560px;
  margin-bottom: 38px;
`,Fe=r(f.div)`
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
`,Ze=r.div`
  position: relative;
  height: 560px;
  perspective: 1200px;

  @media (max-width: 960px) {
    height: 480px;
  }

  @media (max-width: 480px) {
    height: 420px;
  }
`,He=r(f.div)`
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  display: grid;
  place-items: center;
`,S=r.div`
  position: absolute;
  transform-style: preserve-3d;
`,Ae=r.div`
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
`,Be=r.div`
  width: 380px;
  height: 380px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(192, 108, 240, 0.55), rgba(255, 126, 95, 0.25) 45%, transparent 70%);
  filter: blur(30px);
`,K=r.div`
  width: 300px;
  height: 380px;
  border-radius: 28px;
  border: 1px solid var(--border-strong);

  @media (max-width: 480px) {
    width: 240px;
    height: 300px;
  }
`,Me=r.div`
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
`,Ve=r.div`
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
`,N=[{top:"6%",left:"2%",z:90},{top:"30%",right:"0%",z:130},{bottom:"24%",left:"0%",z:110},{bottom:"6%",right:"4%",z:70}],$e=r(f.div)`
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
`,Ee=r.div`
  padding: 22px;
  border-radius: var(--radius-sm);
  background: var(--glass);
  border: 1px solid var(--border);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
`,Oe=r.div`
  font-family: var(--font-display);
  font-size: 1.7rem;
  font-weight: 700;
  margin-bottom: 4px;

  @media (max-width: 480px) {
    font-size: 1.3rem;
  }
`,qe=r.div`
  font-size: 0.85rem;
  color: var(--text-muted);
  line-height: 1.4;
`,P={hidden:{opacity:0,y:30},visible:{opacity:1,y:0,transition:{duration:.7,ease:"easeOut"}}},D={hidden:{},visible:{transition:{staggerChildren:.12}}},_e=({title:t="Shivani Singhal",role:i="",headline:a={lead:"",accent:"",tail:""},description:n="",imageSrc:s="",badges:o=[],highlights:c=[]})=>{const x=de(),p=_(0),g=_(0),u={stiffness:80,damping:18},l=M(V(p,[-.5,.5],[-16,16]),u),y=M(V(g,[-.5,.5],[12,-12]),u),k=M(V(p,[-.5,.5],[40,-40]),u),R=m=>{if(x||m.pointerType==="touch")return;const b=m.currentTarget.getBoundingClientRect();p.set((m.clientX-b.left)/b.width-.5),g.set((m.clientY-b.top)/b.height-.5)},d=()=>{p.set(0),g.set(0)};return e.jsxs(ze,{id:"top",onPointerMove:R,onPointerLeave:d,children:[e.jsx(Se,{style:{x:k}}),e.jsxs(Pe,{children:[e.jsxs(Le,{initial:"hidden",animate:"visible",variants:D,children:[i&&e.jsx(Ie,{variants:P,children:i}),e.jsxs(Ce,{variants:P,children:["Hi, I'm ",e.jsx("strong",{children:t})]}),e.jsxs(Te,{variants:P,children:[a.lead," ",e.jsx(j,{children:a.accent})," ",a.tail]}),e.jsx(Re,{variants:P,children:n}),e.jsxs(Fe,{variants:P,children:[e.jsx(O,{href:"#projects",children:"View my work →"}),e.jsx(O,{href:"#contact",$variant:"ghost",children:"Get in touch"})]})]}),e.jsx(Ze,{children:e.jsxs(He,{style:x?void 0:{rotateX:y,rotateY:l},initial:{opacity:0,scale:.9},animate:{opacity:1,scale:1},transition:{duration:1,ease:"easeOut"},children:[e.jsx(S,{style:{transform:"translateZ(-200px)"},children:e.jsx(Be,{})}),e.jsx(S,{style:{transform:"translateZ(-140px)"},children:e.jsx(Ae,{})}),e.jsx(S,{style:{transform:"translateZ(-90px) rotate(-10deg) translateX(-30px)"},children:e.jsx(K,{style:{background:"linear-gradient(160deg, rgba(255, 126, 95, 0.35), rgba(139, 92, 246, 0.15))"}})}),e.jsx(S,{style:{transform:"translateZ(-45px) rotate(7deg) translateX(26px)"},children:e.jsx(K,{style:{background:"linear-gradient(160deg, rgba(34, 211, 238, 0.25), rgba(139, 92, 246, 0.2))"}})}),e.jsx(S,{style:{transform:"translateZ(0)"},children:e.jsx(Me,{children:e.jsx("img",{src:s,alt:t})})}),o.slice(0,N.length).map((m,b)=>{const{z:oe,...le}=N[b];return e.jsx(S,{style:{...le,transform:`translateZ(${oe}px)`},children:e.jsx(Ve,{$duration:5+b,$delay:b*.6,children:m})},m)})]})})]}),c.length>0&&e.jsx($e,{initial:"hidden",animate:"visible",variants:D,children:c.map(m=>e.jsx(f.div,{variants:P,children:e.jsxs(Ee,{children:[e.jsx(Oe,{children:e.jsx(j,{children:m.value})}),e.jsx(qe,{children:m.label})]})},m.label))})]})},Ke=r.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`,Ne=r(f.div)`
  grid-column: span 3;

  @media (max-width: 960px) {
    grid-column: span 2;
  }

  @media (max-width: 560px) {
    grid-column: span 1;
  }
`,De=r(B)`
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
`,We=r.div`
  grid-column: span 1;
  min-height: 320px;

  @media (max-width: 960px) {
    grid-column: span 2;
    min-height: 380px;
  }

  @media (max-width: 560px) {
    grid-column: span 1;
  }
`,Ge=r.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: var(--radius);
`,Je=r.div`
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
`,Xe=r.div`
  padding: 28px;
  transform-style: preserve-3d;
`,Ye=r.div`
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
`,Ue=r.h3`
  font-size: 1.25rem;
  margin-bottom: 10px;
  transform: translateZ(35px);
`,Qe=r.p`
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--text-muted);
  transform: translateZ(20px);
`,et=r(B)`
  grid-column: 1 / -1;
  padding: 26px 0;
  overflow: hidden;
  mask-image: linear-gradient(90deg, transparent, black 10%, black 90%, transparent);
  -webkit-mask-image: linear-gradient(90deg, transparent, black 10%, black 90%, transparent);
`,tt=r.div`
  display: flex;
  gap: 14px;
  width: max-content;
  animation: marquee 35s linear infinite;

  &:hover {
    animation-play-state: paused;
  }
`,rt=r.span`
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
`,it=({name:t="",paragraphs:i=[],pillars:a=[],skills:n=[],imageSrc:s=""})=>e.jsx(L,{id:"about",children:e.jsxs(I,{children:[e.jsx(C,{index:"01",eyebrow:"About",title:e.jsxs(e.Fragment,{children:["Engineer. Founder. ",e.jsx(j,{children:"Builder."})]})}),e.jsxs(Ke,{children:[e.jsx(Ne,{initial:{opacity:0,y:40},whileInView:{opacity:1,y:0},transition:{duration:.6},viewport:{once:!0,margin:"-60px"},children:e.jsx(De,{children:i.map((o,c)=>e.jsx("p",{children:o},c))})}),e.jsx(We,{children:e.jsxs(z,{max:8,delay:.1,children:[e.jsx(Ge,{src:s,alt:t}),e.jsxs(Je,{children:[e.jsx("strong",{children:"Shivani Singhal"}),"Bangalore, India"]})]})}),a.map((o,c)=>e.jsx(z,{delay:c*.08,children:e.jsxs(Xe,{children:[e.jsx(Ye,{children:o.icon}),e.jsx(Ue,{children:o.title}),e.jsx(Qe,{children:o.text})]})},o.title)),n.length>0&&e.jsx(et,{children:e.jsx(tt,{children:[...n,...n].map((o,c)=>e.jsx(rt,{children:o},c))})})]})]})}),at=r.div`
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 18px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`,nt=r.div`
  padding: 40px;
  transform-style: preserve-3d;

  @media (max-width: 560px) {
    padding: 26px;
  }
`,st=r.div`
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
`,ot=r.h3`
  font-size: clamp(2.2rem, 4vw, 3rem);
  font-weight: 700;
  margin-bottom: 4px;
  transform: translateZ(40px);
`,lt=r.div`
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--text-faint);
  margin-bottom: 22px;
`,dt=r.p`
  font-family: var(--font-display);
  font-size: 1.3rem;
  font-weight: 500;
  line-height: 1.45;
  margin-bottom: 18px;
  transform: translateZ(25px);
`,ct=r.p`
  color: var(--text-muted);
  line-height: 1.8;
  margin-bottom: 26px;
`,pt=r.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 28px;
  transform: translateZ(30px);
`,mt=r.div`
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
`,xt=r.a`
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
`,ht=r.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`,gt=r.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
`,ut=r.div`
  padding: 26px 22px;
  transform-style: preserve-3d;
`,ft=r.div`
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 3vw, 2.4rem);
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 6px;
  transform: translateZ(50px);
`,bt=r.div`
  font-size: 0.88rem;
  color: var(--text-muted);
  line-height: 1.4;
  transform: translateZ(20px);
`,vt=r(B)`
  padding: 30px;
  flex: 1;
`,yt=r.h4`
  font-family: var(--font-mono);
  font-weight: 500;
  font-size: 0.8rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--text-faint);
  margin-bottom: 18px;
`,jt=r.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,wt=r.li`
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
`,kt=r(f.blockquote)`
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
`,zt=({founder:t})=>{if(!t)return null;const{company:i,legalName:a,period:n,website:s,tagline:o,summary:c,metrics:x=[],recognition:p=[],responsibilities:g=[],learnings:u}=t;return e.jsx(L,{id:"founder",children:e.jsxs(I,{children:[e.jsx(C,{index:"02",eyebrow:"Founder Journey",title:e.jsxs(e.Fragment,{children:["From code to ",e.jsx(j,{children:"company"})]}),subtitle:"As a solo founder, I owned it all: product, engineering, infrastructure and go-to-market."}),e.jsxs(at,{children:[e.jsx(z,{max:6,children:e.jsxs(nt,{children:[e.jsx(st,{children:"Solo Founder"}),i&&e.jsx(ot,{children:e.jsx(j,{children:i})}),(a||n)&&e.jsx(lt,{children:[a,n].filter(Boolean).join(" · ")}),o&&e.jsx(dt,{children:o}),c&&e.jsx(ct,{children:c}),p.length>0&&e.jsx(pt,{children:p.map(l=>e.jsx(mt,{children:l},l))}),s&&e.jsxs(xt,{href:s,target:"_blank",rel:"noopener noreferrer",children:["Visit ",i||"website"," ",e.jsx("span",{children:"→"})]})]})}),e.jsxs(ht,{children:[x.length>0&&e.jsx(gt,{children:x.map((l,y)=>e.jsx(z,{max:14,delay:y*.08,children:e.jsxs(ut,{children:[e.jsx(ft,{children:e.jsx(j,{children:l.value})}),e.jsx(bt,{children:l.label})]})},l.label))}),g.length>0&&e.jsxs(vt,{children:[e.jsx(yt,{children:"What I owned end to end"}),e.jsx(jt,{children:g.map((l,y)=>e.jsxs(wt,{children:[e.jsxs("span",{children:["0",y+1]}),l]},y))})]})]})]}),u&&e.jsx(kt,{initial:{opacity:0,y:30},whileInView:{opacity:1,y:0},transition:{duration:.7},viewport:{once:!0},children:u})]})})},St=r.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;

  @media (max-width: 620px) {
    flex-direction: column;
    align-items: flex-start;
  }
`,Pt=r.div`
  display: flex;
  gap: 10px;
  margin-bottom: 56px;

  @media (max-width: 620px) {
    display: none;
  }
`,W=r.button`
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
`,Lt=r.div`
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
`,It=r.div`
  flex: 0 0 380px;
  scroll-snap-align: start;

  @media (max-width: 620px) {
    flex-basis: 85%;
  }
`,Ct=r.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  transform-style: preserve-3d;
`,Tt=r.div`
  position: relative;
  aspect-ratio: 16 / 9;
  margin: 12px;
  border-radius: 14px;
  overflow: hidden;
  background: #11111c;
  transform: translateZ(30px);
  box-shadow: 0 20px 40px -16px rgba(0, 0, 0, 0.8);
`,Rt=r.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 10px 24px 24px;
  transform-style: preserve-3d;
`,Ft=r.div`
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 8px;
`,Zt=r.h3`
  font-size: 1.3rem;
  margin-bottom: 10px;
  transform: translateZ(40px);
`,Ht=r.p`
  color: var(--text-muted);
  font-size: 0.93rem;
  line-height: 1.65;
  margin-bottom: 18px;
  flex: 1;
`,At=r.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
  transform: translateZ(25px);
`,Bt=r.div`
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
`,Mt=r.a`
  display: inline-flex;
  margin-top: 28px;
  font-family: var(--font-display);
  font-weight: 600;
  color: var(--accent);
  transition: transform 0.2s ease;
  
  &:hover {
    transform: translateX(4px);
  }
`,G=({projects:t=[],id:i="projects",index:a="03",eyebrow:n="Projects",title:s=e.jsxs(e.Fragment,{children:["Things I've ",e.jsx(j,{children:"built"})]}),subtitle:o="AI products, agents and full-stack platforms, from hackathon wins to production tools.",featureFirst:c=!0,viewAll:x={href:"/projects/",label:"View all projects →"}})=>{const p=w.useRef(null),[g,u]=w.useState(!1),[l,y]=w.useState(!0),k=w.useCallback(()=>{const d=p.current;d&&(u(d.scrollLeft>4),y(d.scrollLeft+d.clientWidth<d.scrollWidth-4))},[]);w.useEffect(()=>(k(),window.addEventListener("resize",k),()=>window.removeEventListener("resize",k)),[k]);const R=d=>{const m=p.current,b=m==null?void 0:m.firstElementChild;b&&m.scrollBy({left:d*(b.offsetWidth+18)})};return e.jsx(L,{id:i,children:e.jsxs(I,{children:[e.jsxs(St,{children:[e.jsx(C,{index:a,eyebrow:n,title:s,subtitle:o}),e.jsxs(Pt,{style:{visibility:g||l?"visible":"hidden"},children:[e.jsx(W,{onClick:()=>R(-1),disabled:!g,"aria-label":"Previous projects",children:"←"}),e.jsx(W,{onClick:()=>R(1),disabled:!l,"aria-label":"Next projects",children:"→"})]})]}),e.jsx(Lt,{ref:p,onScroll:k,children:t.map((d,m)=>e.jsx(It,{children:e.jsx(z,{max:9,delay:Math.min(m,3)*.08,viewport:{once:!0},children:e.jsxs(Ct,{children:[e.jsx(Tt,{children:e.jsx(ce,{images:d.images||[d.image],title:d.title})}),e.jsxs(Rt,{children:[c&&m===0&&e.jsx(Ft,{children:"Featured"}),e.jsx(Zt,{children:d.title}),e.jsx(Ht,{children:d.description}),e.jsx(At,{children:d.tags.map(b=>e.jsx(pe,{children:b},b))}),(d.liveLink||d.codeLink)&&e.jsxs(Bt,{children:[d.liveLink&&e.jsx("a",{href:d.liveLink,target:"_blank",rel:"noopener noreferrer",children:"Live ↗"}),d.codeLink&&e.jsx("a",{href:d.codeLink,target:"_blank",rel:"noopener noreferrer",children:"Code ↗"})]})]})]})})},d.id||m))}),x&&e.jsx(Mt,{href:x.href,children:x.label})]})})},Vt={repos:4,pullRequests:92,commits:231,issues:35},$t=[{id:"kubernetes-sigs-cluster-api",repoName:"cluster-api",repoOwner:"kubernetes-sigs",description:"Cluster API is a Kubernetes subproject focused on providing declarative APIs and tooling to simplify provisioning, upgrading, and operating multiple Kubernetes clusters. Cluster API can be extended to support any infrastructure (AWS, Azure, vSphere, etc.), bootstrap or control plane (kubeadm is built-in) provider.",pullRequests:5,commits:13,issues:1,link:"https://github.com/kubernetes-sigs/cluster-api",role:"Contributor"},{id:"kubernetes-sigs-cluster-api-provider-aws",repoName:"cluster-api-provider-aws",repoOwner:"kubernetes-sigs",description:"The Cluster API brings declarative, Kubernetes-style APIs and it is shared across multiple cloud providers allowing for true AWS hybrid deployments of Kubernetes. It is built atop the lessons learned from previous cluster managers such as kops and kubicorn.",pullRequests:41,commits:103,issues:14,link:"https://github.com/kubernetes-sigs/cluster-api-provider-aws",role:"Reviewer"},{id:"vmware-tanzu-cluster-api-provider-bringyourownhost",repoName:"cluster-api-provider-byoh",repoOwner:"vmware-tanzu",description:"BYOH is a Cluster API Infrastructure Provider for already-provisioned hosts running Linux. This provider allows operators to adopt Cluster API for deploying and managing kubernetes nodes without also having to adopt a specific infrastructure service",pullRequests:26,commits:65,issues:18,link:"https://github.com/vmware-tanzu/cluster-api-provider-bringyourownhost",role:"Maintainer"},{id:"kubernetes-retired-multi-tenancy",repoName:"multi-tenancy",repoOwner:"kubernetes-retired",description:"The multi-tenancy working group is in charge of Hierararchical namespaces (aka HNC): allows namespaces to own each other, policy propagation between related namespaces, and delegated namespace creation",pullRequests:20,commits:50,issues:2,link:"https://github.com/kubernetes-retired/multi-tenancy",role:"Contributor"}],Y={stats:Vt,contributions:$t},J={Maintainer:0,Reviewer:1,Contributor:2},Et=[...Y.contributions].sort((t,i)=>(J[t.role]??3)-(J[i.role]??3)),Ot=r(f.div)`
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
`,qt=r.div`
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
`,_t=r.div`
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 2.8rem);
  font-weight: 700;
  line-height: 1;
  margin-bottom: 8px;
`,Kt=r.div`
  font-size: 0.9rem;
  color: var(--text-muted);
`,Nt=r.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`,Dt=r.div`
  padding: 30px;
  display: flex;
  flex-direction: column;
  height: 100%;
  transform-style: preserve-3d;
`,Wt=r.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 18px;
  transform: translateZ(40px);
`,Gt=r.div`
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--text-faint);
  margin-bottom: 4px;
`,Jt=r.h3`
  font-size: 1.35rem;
  word-break: break-word;
`,Xt=r.span`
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
`,Yt=r.p`
  color: var(--text-muted);
  font-size: 0.95rem;
  line-height: 1.7;
  margin-bottom: 24px;
  flex: 1;
`,Ut=r.div`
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
`,Qt=()=>{const{stats:t}=Y,i=[{value:t.repos,label:"Kubernetes projects"},{value:t.pullRequests,label:"Pull requests"},{value:t.commits,label:"Commits"},{value:t.issues,label:"Issues"}];return e.jsx(L,{id:"opensource",children:e.jsxs(I,{children:[e.jsx(C,{index:"05",eyebrow:"Open Source",title:e.jsxs(e.Fragment,{children:["Maintainer in the ",e.jsx(j,{children:"Kubernetes"})," ecosystem"]}),subtitle:"Years of building and reviewing core infra for Cluster API, the heart of Kubernetes cluster lifecycle."}),e.jsx(Ot,{initial:{opacity:0,y:30},whileInView:{opacity:1,y:0},transition:{duration:.6},viewport:{once:!0},children:i.map(a=>e.jsxs(qt,{children:[e.jsx(_t,{children:e.jsx(j,{children:a.value})}),e.jsx(Kt,{children:a.label})]},a.label))}),e.jsx(Nt,{children:Et.map((a,n)=>e.jsx(z,{max:7,delay:n*.08,children:e.jsxs(Dt,{children:[e.jsxs(Wt,{children:[e.jsxs("div",{children:[e.jsxs(Gt,{children:[a.repoOwner," /"]}),e.jsx(Jt,{children:a.repoName})]}),e.jsx(Xt,{$role:a.role,children:a.role})]}),e.jsx(Yt,{children:a.description}),e.jsxs(Ut,{children:[e.jsxs("span",{children:[a.pullRequests," PRs · ",a.commits," commits"]}),e.jsx("a",{href:a.link,target:"_blank",rel:"noopener noreferrer",children:"Repo ↗"})]})]})},a.id))})]})})},er=r.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 620px) {
    grid-template-columns: 1fr;
  }
`,tr=r.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  transform-style: preserve-3d;
`,rr=r.div`
  position: relative;
  aspect-ratio: 2 / 1;
  margin: 12px;
  border-radius: 14px;
  overflow: hidden;
  background: #11111c;
  transform: translateZ(30px);
  box-shadow: 0 20px 40px -16px rgba(0, 0, 0, 0.8);
`,ir=r.span`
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
`,ar=r.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 10px 24px 24px;
  transform-style: preserve-3d;
`,nr=r.div`
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--accent);
  margin-bottom: 10px;
`,sr=r.h3`
  font-size: 1.25rem;
  margin-bottom: 12px;
  transform: translateZ(35px);
`,or=r.p`
  color: var(--text-muted);
  font-size: 0.93rem;
  line-height: 1.65;
  margin-bottom: 20px;
  flex: 1;
`,lr=r.div`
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
`,dr=r.div`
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
`,cr=({talks:t=[]})=>e.jsx(L,{id:"talks",children:e.jsxs(I,{children:[e.jsx(C,{index:"06",eyebrow:"Speaking",title:e.jsxs(e.Fragment,{children:["On stage at ",e.jsx(j,{children:"KubeCon"})," & beyond"]}),subtitle:"I speak at international conferences on Kubernetes, cloud native and distributed systems."}),e.jsx(er,{children:t.map((i,a)=>e.jsx(z,{max:9,delay:a*.08,children:e.jsxs(tr,{children:[e.jsxs(rr,{children:[e.jsx(me,{src:i.image,alt:i.title}),e.jsx(ir,{children:i.date})]}),e.jsxs(ar,{children:[e.jsx(nr,{children:i.venue}),e.jsx(sr,{children:i.title}),e.jsx(or,{children:i.description}),e.jsxs(lr,{children:[i.videoLink&&e.jsx("a",{href:i.videoLink,target:"_blank",rel:"noopener noreferrer",children:"▶ Watch"}),i.slidesLink&&e.jsx("a",{href:i.slidesLink,target:"_blank",rel:"noopener noreferrer",children:"Slides ↗"})]})]})]})},i.id||a))}),e.jsxs(dr,{children:[e.jsx("p",{children:"Organising a conference or meetup?"}),e.jsx(O,{href:"#contact",children:"Invite me to speak"})]})]})});class T{constructor(i=0,a="Network Error"){this.status=i,this.text=a}}const pr=()=>{if(!(typeof localStorage>"u"))return{get:t=>Promise.resolve(localStorage.getItem(t)),set:(t,i)=>Promise.resolve(localStorage.setItem(t,i)),remove:t=>Promise.resolve(localStorage.removeItem(t))}},h={origin:"https://api.emailjs.com",blockHeadless:!1,storageProvider:pr()},q=t=>t?typeof t=="string"?{publicKey:t}:t.toString()==="[object Object]"?t:{}:{},U=(t,i="https://api.emailjs.com")=>{if(!t)return;const a=q(t);h.publicKey=a.publicKey,h.blockHeadless=a.blockHeadless,h.storageProvider=a.storageProvider,h.blockList=a.blockList,h.limitRate=a.limitRate,h.origin=a.origin||i},Q=async(t,i,a={})=>{const n=await fetch(h.origin+t,{method:"POST",headers:a,body:i}),s=await n.text(),o=new T(n.status,s);if(n.ok)return o;throw o},ee=(t,i,a)=>{if(!t||typeof t!="string")throw"The public key is required. Visit https://dashboard.emailjs.com/admin/account";if(!i||typeof i!="string")throw"The service ID is required. Visit https://dashboard.emailjs.com/admin";if(!a||typeof a!="string")throw"The template ID is required. Visit https://dashboard.emailjs.com/admin/templates"},mr=t=>{if(t&&t.toString()!=="[object Object]")throw"The template params have to be the object. Visit https://www.emailjs.com/docs/sdk/send/"},te=t=>t.webdriver||!t.languages||t.languages.length===0,re=()=>new T(451,"Unavailable For Headless Browser"),xr=(t,i)=>{if(!Array.isArray(t))throw"The BlockList list has to be an array";if(typeof i!="string")throw"The BlockList watchVariable has to be a string"},hr=t=>{var i;return!((i=t.list)!=null&&i.length)||!t.watchVariable},gr=(t,i)=>t instanceof FormData?t.get(i):t[i],ie=(t,i)=>{if(hr(t))return!1;xr(t.list,t.watchVariable);const a=gr(i,t.watchVariable);return typeof a!="string"?!1:t.list.includes(a)},ae=()=>new T(403,"Forbidden"),ur=(t,i)=>{if(typeof t!="number"||t<0)throw"The LimitRate throttle has to be a positive number";if(i&&typeof i!="string")throw"The LimitRate ID has to be a non-empty string"},fr=async(t,i,a)=>{const n=Number(await a.get(t)||0);return i-Date.now()+n},ne=async(t,i,a)=>{if(!i.throttle||!a)return!1;ur(i.throttle,i.id);const n=i.id||t;return await fr(n,i.throttle,a)>0?!0:(await a.set(n,Date.now().toString()),!1)},se=()=>new T(429,"Too Many Requests"),br=async(t,i,a,n)=>{const s=q(n),o=s.publicKey||h.publicKey,c=s.blockHeadless||h.blockHeadless,x=s.storageProvider||h.storageProvider,p={...h.blockList,...s.blockList},g={...h.limitRate,...s.limitRate};return c&&te(navigator)?Promise.reject(re()):(ee(o,t,i),mr(a),a&&ie(p,a)?Promise.reject(ae()):await ne(location.pathname,g,x)?Promise.reject(se()):Q("/api/v1.0/email/send",JSON.stringify({lib_version:"4.4.1",user_id:o,service_id:t,template_id:i,template_params:a}),{"Content-type":"application/json"}))},vr=t=>{if(!t||t.nodeName!=="FORM")throw"The 3rd parameter is expected to be the HTML form element or the style selector of the form"},yr=t=>typeof t=="string"?document.querySelector(t):t,jr=async(t,i,a,n)=>{const s=q(n),o=s.publicKey||h.publicKey,c=s.blockHeadless||h.blockHeadless,x=h.storageProvider||s.storageProvider,p={...h.blockList,...s.blockList},g={...h.limitRate,...s.limitRate};if(c&&te(navigator))return Promise.reject(re());const u=yr(a);ee(o,t,i),vr(u);const l=new FormData(u);return ie(p,l)?Promise.reject(ae()):await ne(location.pathname,g,x)?Promise.reject(se()):(l.append("lib_version","4.4.1"),l.append("service_id",t),l.append("template_id",i),l.append("user_id",o),Q("/api/v1.0/email/send-form",l))},wr={init:U,send:br,sendForm:jr,EmailJSResponseStatus:T};U("EmyZJ2rZQZDTMJU0-");const F={serviceId:"service_t7gqejc",templateId:"template_i4og3zw",publicKey:"EmyZJ2rZQZDTMJU0-",toEmail:"shivani.singhal2804@gmail.com"},kr=()=>{const[t,i]=w.useState({name:"",email:"",subject:"",message:""}),[a,n]=w.useState(!1),[s,o]=w.useState(null),[c,x]=w.useState(!1);return{formData:t,loading:a,error:s,success:c,handleChange:u=>{const{id:l,value:y}=u.target;i(k=>({...k,[l]:y}))},handleSubmit:async u=>{u.preventDefault(),n(!0),o(null);try{const l={from_name:t.name,from_email:t.email,subject:t.subject,message:t.message,to_email:F.toEmail},y=await wr.send(F.serviceId,F.templateId,l,F.publicKey);console.log("Email sent successfully:",y),i({name:"",email:"",subject:"",message:""}),x(!0),setTimeout(()=>{x(!1)},5e3)}catch(l){console.error("Error sending email:",l),o("There was an error sending your message. Please try again.")}finally{n(!1)}}}},zr=r.div`
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 18px;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`,Sr=r(f.div)`
  display: flex;
  flex-direction: column;
  gap: 18px;
`,Z=r(B)`
  padding: 26px 28px;
`,H=r.div`
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--text-faint);
  margin-bottom: 8px;
`,E=r.a`
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 500;
  word-break: break-all;
  transition: color 0.2s ease;

  &[href]:hover {
    color: var(--accent);
  }
`,Pr=r(f.form)`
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
`,A=r.label`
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
`,Lr=r.button`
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
`,X=r.p`
  grid-column: 1 / -1;
  font-size: 0.9rem;
  color: ${({$success:t})=>t?"#4ade80":"#f87171"};
`,Ir=({email:t="",phone:i="",location:a="",socialLinks:n=[]})=>{const{formData:s,loading:o,error:c,success:x,handleChange:p,handleSubmit:g}=kr();return e.jsx(L,{id:"contact",children:e.jsxs(I,{children:[e.jsx(C,{index:"07",eyebrow:"Contact",title:e.jsxs(e.Fragment,{children:["Let's build something ",e.jsx(j,{children:"together"})]}),subtitle:"A role, a collaboration, a speaking invite or a chat about AI and systems, my inbox is open."}),e.jsxs(zr,{children:[e.jsxs(Sr,{initial:{opacity:0,y:30},whileInView:{opacity:1,y:0},transition:{duration:.6},viewport:{once:!0},children:[e.jsxs(Z,{children:[e.jsx(H,{children:"Email"}),e.jsx(E,{href:`mailto:${t}`,children:t})]}),i&&e.jsxs(Z,{children:[e.jsx(H,{children:"Phone"}),e.jsx(E,{href:`tel:${i.replace(/\s/g,"")}`,children:i})]}),e.jsxs(Z,{children:[e.jsx(H,{children:"Based in"}),e.jsx(E,{as:"div",children:a})]}),e.jsxs(Z,{children:[e.jsx(H,{children:"Elsewhere"}),e.jsx(xe,{links:n})]})]}),e.jsxs(Pr,{onSubmit:g,initial:{opacity:0,y:30},whileInView:{opacity:1,y:0},transition:{duration:.6,delay:.1},viewport:{once:!0},children:[e.jsxs(A,{children:["Name",e.jsx("input",{id:"name",type:"text",placeholder:"Your name",value:s.name,onChange:p,required:!0})]}),e.jsxs(A,{children:["Email",e.jsx("input",{id:"email",type:"email",placeholder:"you@company.com",value:s.email,onChange:p,required:!0})]}),e.jsxs(A,{$full:!0,children:["Subject",e.jsx("input",{id:"subject",type:"text",placeholder:"What's this about?",value:s.subject,onChange:p,required:!0})]}),e.jsxs(A,{$full:!0,children:["Message",e.jsx("textarea",{id:"message",placeholder:"Tell me a bit more…",value:s.message,onChange:p,required:!0})]}),e.jsx(Lr,{type:"submit",disabled:o,children:o?"Sending…":"Send message →"}),c&&e.jsx(X,{children:c}),x&&e.jsx(X,{$success:!0,children:"Message sent! I'll get back to you soon."})]})]})]})})};function Cr(){return e.jsxs("div",{className:"app-container",children:[e.jsx(he,{}),e.jsx(ge,{}),e.jsx(ue,{}),e.jsxs("main",{children:[e.jsx(_e,{title:v.title,role:v.role,headline:v.headline,description:v.description,imageSrc:v.heroImage,badges:v.heroBadges,highlights:fe}),e.jsx(it,{name:v.title,imageSrc:v.aboutImage,paragraphs:$.paragraphs,pillars:$.pillars,skills:$.skills}),e.jsx(zt,{founder:be}),e.jsx(G,{projects:ve}),e.jsx(G,{projects:ye,id:"ai-lab",index:"04",eyebrow:"AI Lab",title:e.jsxs(e.Fragment,{children:["AI & side projects I ",e.jsx(j,{children:"ship"})]}),subtitle:"Live AI products and apps I've designed, built and launched end to end.",featureFirst:!1,viewAll:{href:"/ai-lab/",label:"View all AI projects →"}}),e.jsx(Qt,{}),e.jsx(cr,{talks:je}),e.jsx(Ir,{email:v.email,phone:v.phone,location:v.location,socialLinks:v.socialLinks})]}),e.jsx(we,{name:v.title,socialLinks:v.socialLinks})]})}ke.createRoot(document.getElementById("root")).render(e.jsx(w.StrictMode,{children:e.jsx(Cr,{})}));
