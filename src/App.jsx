import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";

/* ─── DESIGN TOKENS ─────────────────────────────────────────────── */
const BG         = "#12086b";
const BG_ALT     = "#1a0e7a";
const SURFACE    = "rgba(255,255,255,0.04)";
const BORDER     = "rgba(255,255,255,0.09)";
const ACCENT1    = "#FF6B35";
const ACCENT2    = "#7C3AED";
const ACCENT3    = "#10B981";
const ACCENT4    = "#FFD93D";
const FD         = "'Bebas Neue', 'Impact', sans-serif";
const FB         = "'DM Sans', system-ui, sans-serif";

/* ─── DATA ──────────────────────────────────────────────────────── */
const NAV_LINKS = ["About", "Projects", "Skills", "Experience", "Contact"];

const PROJECTS = [
  { id: 1, title: "Cloak", tag: "Security · Python", year: "May '24", color: ACCENT2,
    desc: "AES-256 file encryption tool using a USB drive as a physical key. Files stay invisible without USB + master-password auth.",
    link: "https://github.com/chiruvarshith/webdev-practice/tree/main/CLOAK",
    thumb: "/assets/cloak.png" },
  { id: 2, title: "Reelcat", tag: "AI · Video Editing", year: "Jun '25", color: ACCENT1,
    desc: "AI-powered video editor controlled via natural chat instructions — built for beginners and content creators.", link: "#",
    gallery: [null, "/assets/reelcat-2.png", null] },
  { id: 3, title: "Recapit", tag: "EdTech · Python", year: "2024", color: ACCENT3,
    desc: "Educational revision assistant that sends daily reminders and quizzes users through spaced repetition.",
    link: "https://devpost.com/software/recapit-bnyc8t",
    bannerLabel: "Recapit" },
];

const SKILL_CATS = [
  { label: "Languages",        color: ACCENT2,    items: ["Python","C++","C","SQL","HTML","CSS","ReactJS"] },
  { label: "Cybersecurity",    color: "#EF4444",  items: ["Network Security","Cryptography","Ethical Hacking","Vulnerability Assessment","Kali Linux","Nmap","Burp Suite","Metasploit"] },
  { label: "Tools & Platforms",color: ACCENT1,    items: ["MongoDB","Tableau","ETL","Informatica IDQ","MS SQL Server","Excel","PowerPoint"] },
  { label: "Soft Skills",      color: ACCENT3,    items: ["Problem-Solving","Team Player","Time Management","Adaptability","Creativity","Communication"] },
];

/* ─── PRIMITIVES ────────────────────────────────────────────────── */
function useParallax(v, d) { return useTransform(v, [0,1], [-d,d]); }

function Reveal({ children, className="", delay=0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once:true, margin:"-80px" });
  return (
    <motion.div ref={ref} className={className}
      initial={{opacity:0,y:56}} animate={inView?{opacity:1,y:0}:{}}
      transition={{duration:0.8,delay,ease:[0.16,1,0.3,1]}}>
      {children}
    </motion.div>
  );
}

function Blob({ style }) {
  return (
    <motion.div animate={{y:[0,-22,0],rotate:[0,6,0]}}
      transition={{duration:7,repeat:Infinity,ease:"easeInOut"}}
      className="absolute rounded-full blur-3xl opacity-[0.16] pointer-events-none" style={style} />
  );
}

function Label({ text }) {
  return <span style={{fontFamily:FB,color:"rgba(255,255,255,0.35)",letterSpacing:"0.28em"}}
    className="text-xs uppercase block mb-4">✦ {text}</span>;
}

function H2({ children, className="" }) {
  return <h2 className={`text-white font-black leading-none ${className}`}
    style={{fontFamily:FD,fontSize:"clamp(44px,6.5vw,88px)",letterSpacing:"0.01em"}}>{children}</h2>;
}

function Card({ children, className="" }) {
  return <div className={`rounded-2xl p-6 ${className}`}
    style={{background:SURFACE,border:`1px solid ${BORDER}`}}>{children}</div>;
}

function Tag({ children, color }) {
  return <span className="px-3 py-1.5 rounded-xl text-xs font-medium tracking-wide"
    style={{background:`${color}14`,border:`1px solid ${color}2e`,color:"rgba(255,255,255,0.75)",fontFamily:FB}}>
    {children}
  </span>;
}

/* ─── STICKER ───────────────────────────────────────────────────── */
function Sticker({ label, color, rotate, x, y, delay=0 }) {
  return (
    <motion.div initial={{opacity:0,scale:0.5,rotate:rotate-10}} animate={{opacity:1,scale:1,rotate}}
      transition={{duration:0.6,delay,type:"spring",bounce:0.5}} whileHover={{scale:1.15,rotate:rotate+5}}
      className="absolute select-none cursor-default" style={{left:x,top:y}}>
      <div className="px-3 py-1.5 rounded-xl text-xs font-black tracking-widest uppercase shadow-lg border-2 border-black/10"
        style={{background:color,color:"#fff",fontFamily:FB}}>{label}</div>
    </motion.div>
  );
}

/* ─── HERO CARD ─────────────────────────────────────────────────── */
function HeroCard() {
  return (
    <motion.div animate={{y:[0,-18,0],rotateY:[0,8,0],rotateX:[0,4,0]}}
      transition={{duration:5,repeat:Infinity,ease:"easeInOut"}}
      className="relative w-64 h-64 md:w-80 md:h-80" style={{perspective:"800px"}}>
      <div className="w-full h-full rounded-3xl shadow-2xl relative overflow-hidden"
        style={{background:`linear-gradient(135deg,${ACCENT1} 0%,${ACCENT4} 100%)`,
          boxShadow:`0 40px 80px rgba(255,107,53,0.4),0 0 0 1px rgba(255,255,255,0.1)`}}>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <div className="w-16 h-16 rounded-2xl bg-white/30 backdrop-blur flex items-center justify-center">
            <span className="text-3xl">✦</span>
          </div>
          <span className="text-white font-black text-xl tracking-wider" style={{fontFamily:FD}}>CV</span>
          <span className="text-white/70 text-xs tracking-widest uppercase" style={{fontFamily:FB}}>Dev · Security</span>
        </div>
        <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20"/>
        <div className="absolute bottom-4 left-4 w-5 h-5 rounded-full bg-white/20"/>
        <div className="absolute top-1/2 left-2 w-3 h-12 rounded-full bg-white/10"/>
      </div>
      <div className="absolute -bottom-4 left-4 right-4 h-8 rounded-3xl blur-xl opacity-50" style={{background:ACCENT1}}/>
      <Sticker label="Open for work" color={ACCENT3} rotate={-6} x="-80px" y="20px" delay={0.8}/>
      <Sticker label="2025" color={ACCENT2} rotate={8} x="200px" y="10px" delay={1.0}/>
      <Sticker label="Hackathon 🏆" color="#EF4444" rotate={-4} x="170px" y="230px" delay={1.2}/>
    </motion.div>
  );
}

/* ─── NAVBAR ────────────────────────────────────────────────────── */
function NavBar() {
  const [sc, setSc] = useState(false);
  useEffect(() => { const h=()=>setSc(window.scrollY>40); window.addEventListener("scroll",h); return()=>window.removeEventListener("scroll",h); },[]);
  return (
    <motion.nav initial={{y:-30,opacity:0}} animate={{y:0,opacity:1}}
      transition={{duration:0.7,ease:[0.16,1,0.3,1]}}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 transition-all duration-300"
      style={{background:sc?"rgba(18,8,107,0.9)":"transparent",backdropFilter:sc?"blur(20px)":"none",
        borderBottom:sc?`1px solid ${BORDER}`:"none"}}>
      <div className="flex items-center gap-2">
        <span className="text-white font-black text-lg tracking-widest" style={{fontFamily:FD}}>CV</span>
        <span className="text-white/40 text-xs tracking-widest uppercase ml-2" style={{fontFamily:FB}}>Portfolio</span>
      </div>
      <ul className="hidden md:flex items-center gap-8">
        {NAV_LINKS.map(l=>(
          <li key={l}><a href={`#${l.toLowerCase()}`}
            className="text-white/60 hover:text-white text-sm tracking-wide transition-colors duration-200 font-medium"
            style={{fontFamily:FB}}>{l}</a></li>
        ))}
      </ul>
      <a href="#contact">
        <motion.button whileHover={{scale:1.05}} whileTap={{scale:0.97}}
          className="px-5 py-2 rounded-full text-white text-sm font-semibold tracking-wide"
          style={{background:"rgba(255,255,255,0.1)",border:"1px solid rgba(255,255,255,0.2)",
            backdropFilter:"blur(8px)",fontFamily:FB}}>Hire Me</motion.button>
      </a>
    </motion.nav>
  );
}

/* ─── HERO ──────────────────────────────────────────────────────── */
function Hero() {
  const ref = useRef(null);
  const {scrollYProgress} = useScroll({target:ref,offset:["start start","end start"]});
  const y = useParallax(scrollYProgress,80);
  const op = useTransform(scrollYProgress,[0,0.6],[1,0]);
  return (
    <section ref={ref} id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{background:"linear-gradient(135deg,#1a0a6b 0%,#2d1b9e 40%,#1e0f8b 100%)"}}>
      <Blob style={{width:500,height:500,background:ACCENT2,top:"-10%",left:"-10%"}}/>
      <Blob style={{width:400,height:400,background:ACCENT1,bottom:"0%",right:"-5%"}}/>
      <Blob style={{width:300,height:300,background:ACCENT3,top:"40%",left:"60%"}}/>
      <motion.div style={{opacity:op}} className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-12 pt-24">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1">
            <motion.div initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{duration:0.6,delay:0.2}}
              className="flex items-center gap-2 mb-6">
              <span className="text-white/50 text-xs tracking-[0.3em] uppercase" style={{fontFamily:FB}}>✦ Open For Any Work Offer</span>
            </motion.div>
            <div className="overflow-hidden mb-1">
              <motion.h1 initial={{y:"100%"}} animate={{y:0}}
                transition={{duration:0.9,delay:0.3,ease:[0.16,1,0.3,1]}}
                className="font-black leading-none text-white"
                style={{fontSize:"clamp(56px,11vw,152px)",fontFamily:FD,letterSpacing:"0.01em"}}>
                Chiru
              </motion.h1>
            </div>
            <div className="overflow-hidden">
              <motion.h1 initial={{y:"100%"}} animate={{y:0}}
                transition={{duration:0.9,delay:0.45,ease:[0.16,1,0.3,1]}}
                className="font-black leading-none"
                style={{fontSize:"clamp(56px,11vw,152px)",fontFamily:FD,letterSpacing:"0.01em",
                  WebkitTextStroke:"2px rgba(255,255,255,0.9)",color:"transparent"}}>
                Varshith
              </motion.h1>
            </div>
            <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.7,delay:0.7}}
              className="text-white/50 text-sm tracking-widest uppercase mt-6 mb-8 font-medium" style={{fontFamily:FB}}>
              Technology Analyst · Software Development · Cybersecurity
            </motion.p>
            <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.7,delay:0.85}}
              className="flex flex-wrap items-center gap-3">
              <motion.a href="#projects"
                whileHover={{scale:1.05,boxShadow:`0 20px 40px rgba(255,107,53,0.4)`}} whileTap={{scale:0.97}}
                className="px-7 py-4 rounded-2xl text-white font-bold tracking-wide text-sm inline-block"
                style={{background:`linear-gradient(135deg,${ACCENT1},#FF8C00)`,fontFamily:FB}}>
                View Projects →
              </motion.a>
              <motion.a href="/resume.pdf" download whileHover={{scale:1.05}} whileTap={{scale:0.97}}
                className="px-7 py-4 rounded-2xl text-white/80 font-semibold tracking-wide text-sm inline-block"
                style={{background:"rgba(255,255,255,0.08)",border:"1px solid rgba(255,255,255,0.16)",backdropFilter:"blur(8px)",fontFamily:FB}}>
                ↓ Resume
              </motion.a>
              <motion.a href="https://www.linkedin.com/in/chiru-varshith-peddisetty-5376b2274/"
                target="_blank" rel="noreferrer" whileHover={{scale:1.08}} whileTap={{scale:0.96}}
                className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-xs"
                style={{background:"rgba(255,255,255,0.08)",border:"1px solid rgba(255,255,255,0.13)",color:"rgba(255,255,255,0.7)",fontFamily:FB}}>
                in
              </motion.a>
              <motion.a href="https://github.com/chiruvarshith" target="_blank" rel="noreferrer"
                whileHover={{scale:1.08}} whileTap={{scale:0.96}}
                className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-xs"
                style={{background:"rgba(255,255,255,0.08)",border:"1px solid rgba(255,255,255,0.13)",color:"rgba(255,255,255,0.7)",fontFamily:FB}}>
                GH
              </motion.a>
            </motion.div>
          </div>
          <motion.div style={{y}} className="flex-shrink-0 relative"><HeroCard/></motion.div>
        </div>
        <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.4,duration:1}}
          className="flex items-center gap-8 mt-16 pt-8 border-t border-white/10">
          {[["3+","Projects Built"],["2","Hackathon Awards"],["1","Internship"]].map(([n,l])=>(
            <div key={l}>
              <div className="text-white font-black text-3xl tracking-tight" style={{fontFamily:FD}}>{n}</div>
              <div className="text-white/40 text-xs tracking-widest uppercase mt-1" style={{fontFamily:FB}}>{l}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
      <motion.div animate={{y:[0,10,0]}} transition={{duration:2,repeat:Infinity}}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="text-white/30 text-xs tracking-widest uppercase" style={{fontFamily:FB}}>Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent"/>
      </motion.div>
    </section>
  );
}

/* ─── ABOUT ─────────────────────────────────────────────────────── */
function About() {
  return (
    <section id="about" className="py-32 px-6 md:px-12 relative overflow-hidden" style={{background:BG_ALT}}>
      <Blob style={{width:420,height:420,background:ACCENT2,top:"-8%",right:"-8%"}}/>
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
        <Reveal>
          <div className="w-full aspect-square rounded-3xl overflow-hidden relative"
            style={{background:`linear-gradient(135deg,${ACCENT2}22,${ACCENT1}22)`,border:`1px solid ${BORDER}`}}>
            <img src="/about-campus.png" alt="Lovely Professional University campus"
              className="absolute inset-0 w-full h-full object-cover"/>
            <div className="absolute bottom-6 left-6 right-6">
              <div className="rounded-2xl p-4"
                style={{background:"rgba(18,8,107,0.7)",backdropFilter:"blur(16px)",border:`1px solid ${BORDER}`}}>
                <div className="text-white font-bold text-sm" style={{fontFamily:FB}}>Available for freelance</div>
                <div className="text-white/50 text-xs mt-1" style={{fontFamily:FB}}>Response within 24h ✓</div>
              </div>
            </div>
          </div>
        </Reveal>
        <div>
          <Reveal delay={0.1}>
            <Label text="About Me"/>
            <h2 className="text-white font-black leading-tight mb-6"
              style={{fontSize:"clamp(36px,5vw,62px)",fontFamily:FD,letterSpacing:"0.01em"}}>
              Building Systems That Protect & Innovate
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-white/55 leading-relaxed mb-5" style={{fontFamily:FB}}>
              I'm a B.Tech CSE student at Lovely Professional University with hands-on experience in software development, cybersecurity, and UI/UX. I've built encryption tools, AI-powered apps, and ed-tech products that solve real problems.
            </p>
            <p className="text-white/55 leading-relaxed mb-8" style={{fontFamily:FB}}>
              Hackathon winner. Open to internships, freelance, and full-time roles in tech, security, or product. Let's build something that matters.
            </p>
            <div className="flex flex-wrap gap-3">
              {["Python · C++","Cybersecurity","ReactJS","UI/UX","AI Tools"].map(t=>(
                <span key={t} className="px-4 py-2 rounded-full text-white/70 text-xs tracking-widest uppercase"
                  style={{background:"rgba(255,255,255,0.07)",border:`1px solid ${BORDER}`,fontFamily:FB}}>{t}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─── PROJECTS ──────────────────────────────────────────────────── */
function ProjCard({ p, i }) {
  const ref = useRef(null);
  const inView = useInView(ref,{once:true,margin:"-60px"});
  return (
    <motion.div ref={ref} initial={{opacity:0,y:80}} animate={inView?{opacity:1,y:0}:{}}
      transition={{duration:0.7,delay:i*0.12,ease:[0.16,1,0.3,1]}} whileHover={{y:-8}}
      className="group relative rounded-3xl overflow-hidden cursor-pointer"
      style={{background:SURFACE,border:`1px solid ${BORDER}`,boxShadow:"0 20px 60px rgba(0,0,0,0.35)"}}>
      <div className="aspect-video flex items-center justify-center relative overflow-hidden"
        style={{background:`linear-gradient(135deg,${p.color}1a,${p.color}33)`}}>
        {p.bannerLabel ? (
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{
              background: `linear-gradient(145deg, ${ACCENT2} 0%, #5b21b6 42%, #4c1d95 100%)`,
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)",
            }}>
            <span
              className="text-white font-black tracking-[0.12em] select-none"
              style={{
                fontFamily: FD,
                fontSize: "clamp(2.25rem, 6vw, 3.25rem)",
                textShadow: "0 2px 24px rgba(0,0,0,0.25)",
              }}>
              {p.bannerLabel}
            </span>
          </div>
        ) : p.gallery ? (
          <div className="absolute inset-0 grid grid-cols-3">
            {p.gallery.map((src, gi) => (
              <div key={gi} className={`relative h-full overflow-hidden ${gi < 2 ? "border-r border-white/10" : ""}`}
                style={{background: src ? undefined : `linear-gradient(135deg,${p.color}1a,${p.color}33)`}}>
                {src ? (
                  <img src={src} alt="" className="absolute inset-0 h-full w-full object-cover"/>
                ) : null}
              </div>
            ))}
          </div>
        ) : p.thumb ? (
          <img src={p.thumb} alt="" className="absolute inset-0 h-full w-full object-cover"/>
        ) : (
          <motion.div className="w-20 h-20 rounded-2xl" style={{background:p.color}}
            animate={{rotate:[0,5,0],scale:[1,1.05,1]}} transition={{duration:4,repeat:Infinity,ease:"easeInOut"}}/>
        )}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
          style={{background:`${p.color}1a`,backdropFilter:"blur(2px)"}}>
          <div className="px-6 py-3 rounded-2xl text-white font-bold text-sm" style={{background:p.color,fontFamily:FB}}>View Project →</div>
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs tracking-widest uppercase font-semibold" style={{color:p.color,fontFamily:FB}}>{p.tag}</span>
          <span className="text-white/30 text-xs" style={{fontFamily:FB}}>{p.year}</span>
        </div>
        <h3 className="text-white font-black text-2xl" style={{fontFamily:FD}}>{p.title}</h3>
        <p className="text-white/45 text-sm mt-2 leading-relaxed" style={{fontFamily:FB}}>{p.desc}</p>
        {p.link&&p.link!=="#"&&(
          <a href={p.link} target="_blank" rel="noreferrer"
            className="text-xs mt-3 inline-block font-semibold tracking-wide" style={{color:p.color,fontFamily:FB}}>View →</a>
        )}
      </div>
    </motion.div>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-32 px-6 md:px-12 relative overflow-hidden" style={{background:BG}}>
      <Blob style={{width:380,height:380,background:ACCENT1,bottom:"0",right:"0"}}/>
      <div className="max-w-6xl mx-auto relative z-10">
        <Reveal className="mb-16"><Label text="Selected Work"/><H2>Projects</H2></Reveal>
        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((p,i)=><ProjCard key={p.id} p={p} i={i}/>)}
        </div>
      </div>
    </section>
  );
}

/* ─── SKILLS ────────────────────────────────────────────────────── */
function Skills() {
  return (
    <section id="skills" className="py-32 px-6 md:px-12 relative overflow-hidden" style={{background:BG_ALT}}>
      <Blob style={{width:350,height:350,background:ACCENT3,top:"5%",left:"-5%"}}/>
      <div className="max-w-6xl mx-auto relative z-10">
        <Reveal className="mb-16"><Label text="Expertise"/><H2>Skills</H2></Reveal>
        <div className="grid md:grid-cols-2 gap-6">
          {SKILL_CATS.map((cat,ci)=>(
            <Reveal key={cat.label} delay={ci*0.1}>
              <Card>
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-2.5 h-2.5 rounded-full" style={{background:cat.color}}/>
                  <span className="text-sm font-black tracking-widest uppercase" style={{color:cat.color,fontFamily:FD}}>{cat.label}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map(item=><Tag key={item} color={cat.color}>{item}</Tag>)}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── EXPERIENCE ────────────────────────────────────────────────── */
function Experience() {
  return (
    <section id="experience" className="py-32 px-6 md:px-12 relative overflow-hidden" style={{background:BG}}>
      <Blob style={{width:440,height:440,background:ACCENT2,top:"-5%",right:"-8%"}}/>
      <div className="max-w-6xl mx-auto relative z-10">
        <Reveal className="mb-16"><Label text="Experience & Credentials"/><H2>Journey</H2></Reveal>
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <Reveal delay={0}>
            <Card className="h-full">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-black tracking-widest uppercase" style={{color:ACCENT2,fontFamily:FD}}>Internship</span>
                <span className="text-white/30 text-xs" style={{fontFamily:FB}}>Mar–Sep '24</span>
              </div>
              <h3 className="text-white font-black text-xl mb-1" style={{fontFamily:FD}}>UI/UX Designer</h3>
              <p className="text-white/40 text-xs mb-5 tracking-wide" style={{fontFamily:FB}}>Startup Environment · Remote</p>
              <ul className="space-y-3">
                {["Designed product flows, wireframes, and interfaces from scratch.",
                  "Collaborated with founders to improve usability and visual consistency.",
                  "Earned $900 USD stipend over 5 months based on performance."].map(b=>(
                  <li key={b} className="text-white/50 text-xs flex gap-2 leading-relaxed" style={{fontFamily:FB}}>
                    <span style={{color:ACCENT2}}>▸</span>{b}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
          <Reveal delay={0.1}>
            <Card className="h-full">
              <span className="text-xs font-black tracking-widest uppercase block mb-5" style={{color:ACCENT3,fontFamily:FD}}>Certifications</span>
              <ul className="space-y-5">
                <li>
                  <div className="text-white font-bold text-sm" style={{fontFamily:FB}}>Cyber Security Essentials</div>
                  <div className="text-white/40 text-xs mt-1" style={{fontFamily:FB}}>Cipher Schools · Jun '25 ✓</div>
                </li>
                <li>
                  <div className="text-white font-bold text-sm" style={{fontFamily:FB}}>Master Generative AI & AI Tools</div>
                  <div className="text-white/40 text-xs mt-1" style={{fontFamily:FB}}>Cipher Schools · In Progress</div>
                </li>
              </ul>
            </Card>
          </Reveal>
          <Reveal delay={0.2}>
            <Card className="h-full">
              <span className="text-xs font-black tracking-widest uppercase block mb-5" style={{color:ACCENT1,fontFamily:FD}}>Achievements</span>
              <ul className="space-y-5">
                <li className="flex gap-3">
                  <span className="text-2xl">🏆</span>
                  <div>
                    <div className="text-white font-bold text-sm" style={{fontFamily:FB}}>Most Viral Project</div>
                    <div className="text-white/40 text-xs mt-1" style={{fontFamily:FB}}>Zero to One Hackathon · Convex</div>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="text-2xl">🥈</span>
                  <div>
                    <div className="text-white font-bold text-sm" style={{fontFamily:FB}}>2nd Place — College Hackathon</div>
                    <div className="text-white/40 text-xs mt-1" style={{fontFamily:FB}}>Cloak · Encryption Security Software</div>
                  </div>
                </li>
              </ul>
            </Card>
          </Reveal>
        </div>
        <Reveal delay={0.25}>
          <Card>
            <span className="text-xs font-black tracking-widest uppercase block mb-6" style={{color:ACCENT4,fontFamily:FD}}>Education</span>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {inst:"Lovely Professional University",deg:"B.Tech · CSE",detail:"CGPA: 6.5",period:"Aug '23 – '27"},
                {inst:"Kendriya Vidyalaya No.1 Uppal",deg:"Intermediate · PCM",detail:"79%",period:"Mar '21 – May '23"},
                {inst:"Kendriya Vidyalaya No.1 Uppal",deg:"Schooling · Class 1–10",detail:"89.6%",period:"Apr '11 – Mar '21"},
              ].map(e=>(
                <div key={e.deg} className="pl-4 border-l-2" style={{borderColor:`${ACCENT4}44`}}>
                  <div className="text-white font-bold text-sm" style={{fontFamily:FB}}>{e.inst}</div>
                  <div className="text-white/55 text-xs mt-1" style={{fontFamily:FB}}>{e.deg}</div>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-white/30 text-xs" style={{fontFamily:FB}}>{e.period}</span>
                    <span className="text-xs font-black" style={{color:ACCENT4,fontFamily:FD}}>{e.detail}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── CONTACT ───────────────────────────────────────────────────── */
function Contact() {
  return (
    <section id="contact" className="py-32 px-6 md:px-12 relative overflow-hidden" style={{background:BG_ALT}}>
      <Blob style={{width:500,height:500,background:ACCENT2,top:"-10%",left:"-12%"}}/>
      <Blob style={{width:300,height:300,background:ACCENT1,bottom:"0%",right:"-6%"}}/>
      <div className="max-w-3xl mx-auto text-center relative z-10">
        <Reveal>
          <Label text="Get In Touch"/>
          <h2 className="text-white font-black mb-6"
            style={{fontSize:"clamp(44px,8vw,100px)",fontFamily:FD,letterSpacing:"0.01em"}}>
            Let's Work Together
          </h2>
          <p className="text-white/50 mb-10 leading-relaxed" style={{fontFamily:FB}}>
            Got a project in mind? I'd love to hear about it. Send me a message and let's make something great.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <a href="mailto:chiruvarshithpeddisetty@gmail.com">
            <motion.button whileHover={{scale:1.05,boxShadow:`0 30px 60px ${ACCENT2}88`}} whileTap={{scale:0.97}}
              className="px-12 py-5 rounded-2xl text-white font-bold tracking-wide text-base mb-10 inline-block"
              style={{background:`linear-gradient(135deg,${ACCENT2},#4F46E5)`,fontFamily:FB}}>
              Say Hello →
            </motion.button>
          </a>
          <div className="flex flex-wrap items-center justify-center gap-6 mt-2">
            {[
              {label:"Gmail",href:"mailto:chiruvarshithpeddisetty@gmail.com"},
              {label:"+91 93471 90819",href:"tel:+919347190819"},
              {label:"LinkedIn",href:"https://www.linkedin.com/in/chiru-varshith-peddisetty-5376b2274/"},
              {label:"GitHub",href:"https://github.com/chiruvarshith"},
            ].map(s=>(
              <motion.a key={s.label} href={s.href}
                target={s.href.startsWith("http")?"_blank":undefined} rel="noreferrer"
                whileHover={{y:-3}} className="text-white/40 hover:text-white/90 text-sm tracking-wide transition-colors"
                style={{fontFamily:FB}}>{s.label}</motion.a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── FAB ───────────────────────────────────────────────────────── */
function FAB() {
  const [open,setOpen] = useState(false);
  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col-reverse items-end gap-3">
      <AnimatePresence>
        {open&&[["↑","Back to top","#hero"],["✉","Contact","#contact"],["★","Projects","#projects"]].map(([icon,label,href],i)=>(
          <motion.a key={label} href={href}
            initial={{opacity:0,y:20,scale:0.8}} animate={{opacity:1,y:0,scale:1}}
            exit={{opacity:0,y:20,scale:0.8}} transition={{delay:i*0.05}}
            onClick={()=>setOpen(false)} className="flex items-center gap-3 text-white text-sm font-semibold">
            <span className="text-white/60 text-xs whitespace-nowrap tracking-wide" style={{fontFamily:FB}}>{label}</span>
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg"
              style={{background:"rgba(18,8,107,0.8)",backdropFilter:"blur(16px)",border:`1px solid ${BORDER}`}}>
              {icon}
            </div>
          </motion.a>
        ))}
      </AnimatePresence>
      <motion.button whileHover={{scale:1.1}} whileTap={{scale:0.95}} onClick={()=>setOpen(!open)}
        className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-xl shadow-2xl"
        style={{background:`linear-gradient(135deg,${ACCENT1},#FF8C00)`,boxShadow:`0 10px 30px rgba(255,107,53,0.4)`}}
        animate={{rotate:open?45:0}} transition={{duration:0.3}}>
        ✦
      </motion.button>
    </div>
  );
}

/* ─── ROOT ──────────────────────────────────────────────────────── */
export default function Portfolio() {
  useEffect(()=>{
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500;600;700&display=swap";
    document.head.appendChild(link);
  },[]);
  return (
    <div style={{fontFamily:FB,background:BG}}>
      <NavBar/>
      <Hero/>
      <About/>
      <Projects/>
      <Skills/>
      <Experience/>
      <Contact/>
      <footer className="py-8 text-center border-t" style={{background:BG,borderColor:BORDER}}>
        <p className="text-white/30 text-xs tracking-widest uppercase" style={{fontFamily:FB}}>
          © 2025 P Chiru Varshith · Built with ♥
        </p>
      </footer>
      <FAB/>
    </div>
  );
}