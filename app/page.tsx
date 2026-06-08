"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { ArrowDownRight, ArrowRight, BarChart3, ChevronDown, CircleCheck, ExternalLink, Instagram, Linkedin, Mail, MapPin, Menu, MessageCircle, Phone, Play, Sparkles, Target, TrendingUp, X, Zap } from "lucide-react";
import { FormEvent, useRef, useState } from "react";

const metrics = [
  ["1,000+", "Leads generated"], ["876+", "Conversions"], ["₹2.73", "Lowest cost / conversion"], ["100K+", "People reached"],
];
const services = [
  { icon: Target, no: "01", title: "Meta Ads", desc: "High-intent campaigns built to generate leads and conversions at an efficient cost.", tags: ["Lead generation", "Retargeting", "Awareness"] },
  { icon: BarChart3, no: "02", title: "Google Ads", desc: "Demand capture and discovery strategies that turn search and attention into revenue.", tags: ["Demand Gen", "Search campaigns", "Tracking"] },
  { icon: TrendingUp, no: "03", title: "Social Growth", desc: "Consistent, audience-first social systems that build trust and compound visibility.", tags: ["Content planning", "Community", "Audience growth"] },
  { icon: Sparkles, no: "04", title: "Content Strategy", desc: "Growth content and brand storytelling designed to attract, engage and convert.", tags: ["Reels strategy", "Authority", "Brand stories"] },
];
const cases = [
  { id: "01", client: "IQ Business Growth", type: "Recruitment lead generation", stat: "138", label: "qualified leads", cost: "₹3.56 CPL", color: "blue", desc: "Generated high-volume recruitment leads while maintaining an exceptionally low acquisition cost." },
  { id: "02", client: "Women's Day Campaign", type: "Seasonal lead generation", stat: "68", label: "high-intent leads", cost: "₹32.28 CPL", color: "pink", desc: "Captured timely demand with a focused seasonal offer and tightly defined audience." },
  { id: "03", client: "Lional Music", type: "Google Demand Gen", stat: "876", label: "conversions", cost: "₹2.73 / conversion", color: "orange", desc: "Built and optimized a scalable conversion engine with a 16.05% conversion rate." },
  { id: "04", client: "Le Roy", type: "Brand awareness", stat: "101K", label: "people reached", cost: "123K impressions", color: "cyan", desc: "Expanded local visibility through strategic audience targeting and efficient delivery." },
  { id: "05", client: "Bulls & Prime", type: "Landing page traffic", stat: "153", label: "landing page views", cost: "₹3.10 / view", color: "lime", desc: "Drove qualified traffic to a focused landing page while keeping acquisition costs lean." },
];
const skills = ["Meta Ads", "Lead Generation", "Performance Marketing", "Social Media Management", "Google Ads", "Content Strategy"];
const faqs = [
  ["How much budget do I need to run ads?", "It depends on your goal, market and sales cycle. I recommend a practical testing budget first, then scale based on verified performance."],
  ["Can you manage both Meta and Google Ads?", "Yes. I plan, launch, track and optimize campaigns across both platforms based on where your audience and opportunity are strongest."],
  ["Do you provide content strategy?", "Yes. I build content pillars, calendars and growth-focused creative direction that work alongside paid campaigns."],
  ["How long before I see results?", "Early signals usually arrive within the first two weeks. Reliable performance improves as campaigns gather quality data and are optimized."],
  ["Do you work with local businesses?", "Absolutely. Local targeting and lead generation are key areas of my performance marketing work."],
];

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: .65 }}>{children}</motion.div>
}
function Counter({ value }: { value: string }) {
  const ref = useRef(null); const seen = useInView(ref, { once: true }); return <motion.strong ref={ref} initial={{ opacity: 0, y: 12 }} animate={seen ? { opacity: 1, y: 0 } : {}}>{value}</motion.strong>
}
function SectionHead({ eyebrow, title, copy }: { eyebrow: string; title: React.ReactNode; copy?: string }) {
  return <Reveal className="section-head"><span className="eyebrow"><i />{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</Reveal>
}

export default function Home() {
  const [menu, setMenu] = useState(false); const [openFaq, setOpenFaq] = useState(0); const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true); };
  return <main>
    <div className="noise" />
    <nav><a className="brand" href="#"><span>A</span>ABISHEK.</a><div className={`navlinks ${menu ? "show": ""}`}>{["About","Services","Work","Contact"].map(x=><a key={x} href={`#${x.toLowerCase()}`} onClick={()=>setMenu(false)}>{x}</a>)}<a className="nav-cta" href="#contact">Let&apos;s talk <ArrowUp /></a></div><button className="menu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></nav>

    <section className="hero">
      <div className="orb one" /><div className="orb two" />
      <motion.div className="hero-copy" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.7}}>
        <span className="available"><i /> Available for growth projects</span>
        <h1>Performance marketing that delivers <em>measurable growth.</em></h1>
        <p>I help ambitious brands generate qualified leads, grow visibility and scale revenue through data-driven advertising and strategic content.</p>
        <div className="actions"><a className="primary" href="#work">View case studies <ArrowDownRight /></a><a className="secondary" href="#contact"><Play /> Schedule a consultation</a></div>
        <div className="hero-social"><span>Follow</span><a href="https://www.linkedin.com/in/abishek-ragavaraj" aria-label="LinkedIn"><Linkedin /></a><a href="https://www.instagram.com/abishek_ragavaraj" aria-label="Instagram"><Instagram /></a></div>
      </motion.div>
      <motion.div className="portrait" initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} transition={{duration:1}}>
        <div className="portrait-ring" /><Image src="/abishek-portrait.jpeg" alt="Abishek Ragavaraj" fill priority sizes="(max-width: 900px) 100vw, 50vw" />
        <div className="portrait-tag"><Zap/><span><b>1.5+ years</b> driving growth</span></div>
      </motion.div>
      <div className="metric-strip">{metrics.map(([a,b])=><div key={b}><Counter value={a}/><span>{b}</span></div>)}</div>
    </section>

    <section className="about" id="about"><div className="about-number">01</div><div className="about-left"><span className="eyebrow"><i />About me</span><h2>Strategy meets <em>performance.</em></h2></div><Reveal className="about-copy"><p className="lead">I&apos;m Abishek, a Performance Marketing Specialist who turns attention into measurable business outcomes.</p><p>Instead of chasing vanity metrics, I build marketing systems that generate leads, conversions and revenue. I combine performance advertising with storytelling to help brands attract, engage and convert their ideal audience.</p><div className="about-facts"><span><MapPin/> Tamil Nadu, India</span><span><CircleCheck/> Meta & Google Ads</span></div></Reveal></section>

    <section id="services"><SectionHead eyebrow="What I do" title={<>Growth services built for <em>outcomes.</em></>} copy="A connected mix of paid media, content and conversion strategy, designed around what moves your business forward."/><div className="service-grid">{services.map((s,i)=><Reveal className="service-card" key={s.title}><div className="service-top"><s.icon/><span>{s.no}</span></div><h3>{s.title}</h3><p>{s.desc}</p><div className="tags">{s.tags.map(t=><span key={t}>{t}</span>)}</div><ArrowUpRight/></Reveal>)}</div></section>

    <section id="work" className="work"><SectionHead eyebrow="Selected work" title={<>Proof, not <em>promises.</em></>} copy="Real campaign outcomes created through strategic thinking, fast iteration and relentless optimization."/><div className="case-grid">{cases.map((c,i)=><Reveal className={`case-card ${c.color}`} key={c.id}><div className="case-head"><span>CASE {c.id}</span><ExternalLink/></div><div className="case-visual"><div className="mini-chart">{[38,58,45,72,63,88,100].map((h,j)=><i key={j} style={{height:`${h}%`}}/> )}</div><div className="big-stat"><strong>{c.stat}</strong><span>{c.label}</span></div></div><span className="case-type">{c.type}</span><h3>{c.client}</h3><p>{c.desc}</p><div className="case-cost">{c.cost}<ArrowRight/></div></Reveal>)}</div></section>

    <section className="dashboard"><SectionHead eyebrow="The numbers" title={<>Marketing performance, <em>at a glance.</em></>}/><div className="dash-grid"><Reveal className="dash-feature"><span>Google Ads · Demand Gen</span><strong>876</strong><p>Total conversions at an average cost of just ₹2.73</p><div className="linegraph"><svg viewBox="0 0 500 130"><path d="M0 110 C50 95,70 108,110 78 S170 82,210 55 S290 80,330 38 S410 50,500 5"/><path className="fill" d="M0 110 C50 95,70 108,110 78 S170 82,210 55 S290 80,330 38 S410 50,500 5 L500 130 L0 130Z"/></svg></div></Reveal><Reveal className="dash-card"><Target/><span>Meta Ads</span><strong>189</strong><p>Qualified leads</p><b>₹8.97 CPL</b></Reveal><Reveal className="dash-card"><TrendingUp/><span>Conversion rate</span><strong>16.05%</strong><p>Google Demand Gen</p><b>+ efficient growth</b></Reveal><Reveal className="dash-card"><BarChart3/><span>Brand awareness</span><strong>123K</strong><p>Total impressions</p><b>101,668 reach</b></Reveal></div></section>

    <section className="brands"><span>Trusted by growing brands</span><div>{["BULLS & PRIME","LE ROY","LIONAL MUSIC","IQ BUSINESS GROWTH","NJ WEALTH","ANT CAR SPA"].map(x=><b key={x}>{x}</b>)}</div></section>
    <section className="process"><SectionHead eyebrow="How I work" title={<>From insight to <em>impact.</em></>}/><div className="steps">{["Research","Strategy","Creative development","Campaign launch","Optimization","Scaling"].map((x,i)=><Reveal className="step" key={x}><span>0{i+1}</span><i/><h3>{x}</h3></Reveal>)}</div></section>
    <section className="skills"><div><SectionHead eyebrow="Core expertise" title={<>Built to make every click <em>count.</em></>} copy="A mix of platform fluency, strategic thinking and creative instincts, focused on driving sustainable growth."/></div><div className="skill-list">{skills.map((skill, index)=><Reveal className="skill" key={skill}><span>0{index + 1}</span><strong>{skill}</strong><ArrowUpRight /></Reveal>)}</div></section>

    <section className="faq"><SectionHead eyebrow="FAQ" title={<>Questions, <em>answered.</em></>}/><div className="faq-list">{faqs.map(([q,a],i)=><button key={q} onClick={()=>setOpenFaq(openFaq===i?-1:i)} className={openFaq===i?"open":""}><div><span>0{i+1}</span><strong>{q}</strong><ChevronDown/></div><p>{a}</p></button>)}</div></section>
    <section id="contact" className="contact"><div className="contact-copy"><span className="eyebrow"><i />Let&apos;s work together</span><h2>Let&apos;s build your next <em>growth campaign.</em></h2><p>Have an ambitious goal? Tell me where you want to go. I&apos;ll help map out how performance marketing can get you there.</p><div className="contact-links"><a href="mailto:Abishekragavaraj@gmail.com"><Mail/>Abishekragavaraj@gmail.com</a><a href="tel:+918270038502"><Phone/>+91 82700 38502</a><a href="https://wa.me/918270038502"><MessageCircle/>WhatsApp me</a></div></div><form onSubmit={submit}><div className="field-row"><label>Your name<input required name="name" placeholder="Jane Smith"/></label><label>Company<input required name="company" placeholder="Your company"/></label></div><div className="field-row"><label>Email address<input required type="email" name="email" placeholder="you@company.com"/></label><label>Phone<input required name="phone" placeholder="+91 00000 00000"/></label></div><label>Tell me about your project<textarea required name="details" placeholder="Goals, challenges, timelines..."/></label><button className="primary" type="submit">{sent?"Message ready — I'll be in touch":"Start a conversation"}<ArrowUpRight/></button></form></section>
    <footer><a className="brand" href="#"><span>A</span>ABISHEK.</a><p>Performance marketing built around outcomes.</p><div><a href="https://www.linkedin.com/in/abishek-ragavaraj">LinkedIn</a><a href="https://www.instagram.com/abishek_ragavaraj">Instagram</a><a href="mailto:Abishekragavaraj@gmail.com">Email</a></div><span>© 2026 Abishek Ragavaraj</span></footer>
  </main>
}

function ArrowUp(){return <ArrowUpRight/>}
function ArrowUpRight(){return <ArrowDownRight className="arrow-up"/>}
