"use client";

import { useState } from "react";
import {
  AirplaneTilt, CalendarDots, CaretDown, Check, CheckCircle, CircleNotch,
  Clock, Compass, CreditCard, DeviceMobile, EnvelopeSimple, House,
  List, LockKey, Microphone, Phone, Play, ShieldCheck, Sparkle, Target,
  UserCircle, UsersThree, X,
} from "@phosphor-icons/react";

const products = [
  [Sparkle, "Nevo Mind", "The intelligence at the center of Nevo — reasoning, memory, context, orchestration, and the ability to decide what should happen next.", "Explore Nevo Mind"],
  [Phone, "Nevo Desk", "Your AI receptionist and business relationship manager. Answer calls, handle SMS and WhatsApp, book appointments, route callers, follow up, collect deposits, and keep the business moving.", "Meet Nevo Desk"],
  [CreditCard, "Nevo Merchant", "Turn conversations into commerce. Help customers discover products, ask questions, place orders, pay, and arrange delivery through the channels they already use.", "Sell with Nevo"],
  [House, "Nevo Realty", "AI-first property management for owners and managers — listings, showings, renter communication, screening, maintenance coordination, rent workflows, and smart access.", "Discover Nevo Realty"],
  [UsersThree, "Nevo Family", "A caring layer for households and the people who support them — reminders, check-ins, coordination, communication, and connected-home experiences designed around everyday life.", "Explore Nevo Family"],
  [Target, "Nevo Pass & Events", "Membership, access, subscriptions, communities, registrations, and events — all with Nevo helping people join, pay, remember, attend, and stay engaged.", "See more Nevo products"],
];

const features = [
  [UserCircle, "Understands You", "Natural conversations, in your language, with your context."],
  [Sparkle, "Thinks With You", "Nevo reasons, remembers, and anticipates what you need."],
  [Compass, "Acts For You", "It connects to the right services and gets things done."],
  [ShieldCheck, "Protects You", "Your data stays private and you stay in control."],
  [Clock, "Looks Ahead", "Nevo learns and evolves to serve you better every day."],
];

function Logo({ inverse = false }) {
  return <svg className="logo" viewBox="0 0 90 60" aria-hidden="true"><path d="M20 45C8 45 3 31 9 18 16 4 30 5 40 19l12 18c6 9 15 9 20 0 6-11 0-25-10-25-8 0-12 5-17 13l-8 12C30 48 25 45 20 45Z" fill="none" stroke={inverse ? "#fff" : "url(#logoGradient)"} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round"/><defs><linearGradient id="logoGradient"><stop stopColor="#7fd063"/><stop offset=".5" stopColor="#2fb044"/><stop offset="1" stopColor="#0a9b38"/></linearGradient></defs></svg>;
}

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="nav-shell"><nav className="nav container" aria-label="Main navigation">
    <a href="#top" className="brand"><Logo/><span>nevo</span></a>
    <div className={`nav-links ${open ? "open" : ""}`}>
      <a href="#product" onClick={() => setOpen(false)}>Product <CaretDown/></a>
      <a href="#solutions" onClick={() => setOpen(false)}>Solutions <CaretDown/></a>
      <a href="#developers" onClick={() => setOpen(false)}>Developers</a>
      <a href="#pricing" onClick={() => setOpen(false)}>Pricing</a>
      <a href="#about" onClick={() => setOpen(false)}>About</a>
      <a href="#blog" onClick={() => setOpen(false)}>Blog</a>
    </div>
    <div className="nav-actions"><a className="login" href="#login">Log in</a><a className="button small" href="#start">Try Nevo</a><button className="menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <List/>}</button></div>
  </nav></header>;
}

function ChatDemo() {
  const [message, setMessage] = useState("");
  const [turns, setTurns] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    const text = message.trim();
    if (!text || busy) return;
    const id = crypto.randomUUID();
    setBusy(true);
    setError("");
    setMessage("");
    setTurns((prev) => [...prev, { id, role: "user", text }]);
    try {
      const response = await fetch("/api/nevo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || typeof data.reply !== "string") {
        setError(typeof data.error === "string" ? data.error : "Nevo could not answer just now.");
        return;
      }
      setTurns((prev) => [...prev, { id: `${id}-reply`, role: "assistant", text: data.reply }]);
    } catch {
      setError("Nevo could not answer just now.");
    } finally {
      setBusy(false);
    }
  };
  return <section className="demo-wrap" aria-label="Nevo assistant preview">
    <div className="chat-card">
      <div className="chat-head"><div className="chat-identity"><Logo/><div><b>Nevo</b><span>Online</span></div></div><div className="chat-tools">⌕ ···</div></div>
      <div className="messages">
        <div className="bubble user-msg">I need to book a flight to Seattle next week, find a hotel, and remind me about my meeting.<small>10:30 AM ✓✓</small></div>
        <div className="bubble ai-msg">I&apos;ve got you. Here&apos;s what I can do for you.</div>
        <div className="tasks">{[[AirplaneTilt,"Search flights to Seattle"],[House,"Find hotels near downtown Seattle"],[CalendarDots,"Check your calendar for meetings"],[Clock,"Set reminders"]].map(([Icon,label]) => <div className="task" key={label}><Icon/><span>{label}</span><Check/></div>)}</div>
        <div className="final-msg"><span className="avatar"><Logo inverse/></span><div className="final-bubble">All set! Your trip is booked and your reminders are ready.<small>10:31 AM</small></div></div>
        {turns.map((turn) => <div className={`bubble demo-response ${turn.role === "user" ? "user-msg" : "ai-msg"}`} key={turn.id}>{turn.text}</div>)}
        {busy && <p className="chat-status">Nevo is thinking…</p>}
        {error && <p className="chat-status error" role="alert">{error}</p>}
      </div>
      <form className="composer" onSubmit={submit}><input aria-label="Message Nevo" maxLength={500} value={message} onChange={e => {setMessage(e.target.value); setError("")}} placeholder="Ask Nevo anything..." disabled={busy}/><button aria-label="Send message" disabled={busy || !message.trim()}><Microphone/></button></form>
    </div>
    <div className="integration-bar">{[[AirplaneTilt,"Travel","Book & manage"],[CalendarDots,"Calendar","Schedule & remind"],[CheckCircle,"Tasks","Plan & organize"],[EnvelopeSimple,"Messages","Read & respond"],[CreditCard,"Payments","Send & receive"],[DeviceMobile,"100+","Integrations"]].map(([Icon,title,sub],i)=><div className={`integration i${i}`} key={title}><span><Icon/></span><div><b>{title}</b><small>{sub}</small></div></div>)}</div>
  </section>;
}

function SectionHead({ kicker, title, copy }) { return <div className="section-head"><div><div className="kicker">{kicker}</div><h2>{title}</h2></div>{copy && <p>{copy}</p>}</div>; }

export default function Home() {
  return <main id="top">
    <Header/>
    <div className="container">
      <section className="hero" id="product"><div className="hero-copy"><div className="eyebrow">The World&apos;s First Social Intelligence Platform</div><h1>Where human<br/>conversation meets<br/><em>real-world action.</em></h1><p className="hero-sub">Nevo understands you, the way you speak, the way you think, and gets things done across the services and people you rely on.</p><div className="cta-row"><a className="button" href="#start">Try Nevo for Free <span>→</span></a><a className="secondary" href="#how"><Play weight="fill"/> Watch demo</a></div><div className="trust"><span><LockKey/>Private by design</span><span><CircleNotch/>Works in real time</span><span><UsersThree/>Built for everyone</span><span><ShieldCheck/>You&apos;re in control</span></div></div><ChatDemo/></section>
      <section className="feature-strip">{features.map(([Icon,title,desc])=><article className="feature" key={title}><Icon/><div><h3>{title}</h3><p>{desc}</p></div></article>)}</section>
      <section className="section" id="solutions"><SectionHead kicker="One intelligence. Many ways to use it." title="Nevo becomes the assistant behind your life, work, business, and home." copy="Nevo is not a single-purpose chatbot. It is a connected intelligence layer that can understand the conversation, remember the context, call the right tools, and complete real tasks across different parts of your world."/><div className="product-grid">{products.map(([Icon,title,desc,link])=><article className="product-card" key={title}><span className="product-icon"><Icon/></span><h3>{title}</h3><p>{desc}</p><a href="#start">{link} →</a></article>)}</div></section>
      <section className="section"><div className="mind-panel"><div className="mind-copy"><div className="kicker">Powered by Nevo Mind</div><h2>It does more than answer. It thinks about what needs to happen.</h2><p>A request can start as a normal conversation and turn into a sequence of actions. Nevo can interpret intent, gather context, use the right service, wait for a result, recover when something fails, and return with an answer that moves the task forward.</p><div className="mind-list">{[["Understands intent.","It follows natural speech instead of forcing people through rigid menus."],["Uses context.","Nevo can take account of the customer, business, conversation, schedule, and task history."],["Chooses tools.","Calendar, communications, payments, travel, business systems, and other integrations can become actions."],["Handles multi-step work.","One request can become several coordinated actions instead of a single response."],["Keeps the conversation human.","Nevo can acknowledge quickly, keep someone informed, and continue working in the background."]].map(([b,t])=><div key={b}><Check/><span><b>{b}</b> {t}</span></div>)}</div></div><div className="mind-visual"><div className="brain-orbit" aria-label="Nevo Mind intelligence"><span className="orbit-ring ring-one"/><span className="orbit-ring ring-two"/>{[...Array(10)].map((_,i)=><span className={`orbit-particle particle-${i+1}`} key={i}/>)}<div className="brain">Nevo<br/>Mind</div></div><div className="signals">{[["Listen","Voice, text, messages"],["Reason","Intent, memory, context"],["Act","Tools, apps, services"],["Learn","Preferences & patterns"],["Coordinate","People & workflows"],["Follow through","Results & reminders"]].map(([b,t])=><div key={b}><b>{b}</b><span>{t}</span></div>)}</div></div></div></section>
      <section className="section" id="how"><SectionHead kicker="How Nevo works" title="Speak naturally. Nevo figures out the rest." copy="The experience is designed to feel simple on the surface even when the work behind it is complex."/><div className="steps">{[["01","Ask normally","Call, speak, type, or message Nevo the same way you would talk to a capable person."],["02","Nevo understands","It identifies the goal, who is involved, what information matters, and what may need clarification."],["03","Nevo takes action","It calls the right tools and services, coordinates the steps, and keeps the conversation moving."],["04","Nevo follows through","It confirms the outcome, sets reminders, handles next steps, and remembers the context for later."]].map(([n,t,p])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{p}</p></article>)}</div></section>
      <section className="section"><SectionHead kicker="Everywhere conversations happen" title="One Nevo experience across voice, messaging, devices, and business systems."/><div className="channels"><div className="channel-card"><h3>Meet people where they already are.</h3><p>Nevo is being built around the reality that people do not want another complicated dashboard for every task. The intelligence should meet them through familiar channels, then connect the conversation to the systems that actually get the work done.</p><div className="pills">{["Voice","Phone","SMS","WhatsApp","Instagram","Web","Mobile app","Calendar","Payments","Business systems","Smart devices"].map(x=><span key={x}>{x}</span>)}</div></div><div className="usecases">{[[Phone,"A customer calls a business","Nevo answers, qualifies the request, books or routes it, and follows up by text."],[EnvelopeSimple,"A shopper sends a DM","Nevo helps them choose, takes the order, sends payment instructions, and coordinates delivery."],[House,"A renter needs help","Nevo understands the issue, creates the task, coordinates access, and keeps the owner informed."],[AirplaneTilt,"You need something done","Travel, reminders, scheduling, coordination, messages, and everyday tasks can begin with one conversation."]].map(([Icon,t,p])=><article key={t}><span className="product-icon"><Icon/></span><div><h4>{t}</h4><p>{p}</p></div></article>)}</div></div></section>
      <section className="section"><div className="promise"><div><div className="kicker">Designed around trust</div><h2>Helpful enough to act. Careful enough to ask.</h2></div><div><p>The more capable an assistant becomes, the more important control becomes. Nevo is designed so users stay informed, sensitive actions can require confirmation, and the system can distinguish between helping automatically and asking before it commits.</p><div className="promise-grid">{["User-controlled permissions","Confirmation for sensitive actions","Private-by-design architecture","Clear action history","Business-specific policies","Human handoff when needed"].map(x=><span key={x}>{x}</span>)}</div></div></div></section>
      <section className="big-cta" id="start"><div className="kicker">A different kind of AI</div><h2>Nevo is where conversation becomes action.</h2><p>One intelligence that can understand you, work across the services around you, and grow into a trusted assistant for everyday life and business.</p><div className="cta-row"><a className="button" href="mailto:hello@nevo.ai">Try Nevo for Free →</a><a className="secondary" href="#how"><Play weight="fill"/> See Nevo in action</a></div></section>
      <Footer/>
    </div>
  </main>;
}

function Footer(){return <footer><div className="footer-brand"><a className="brand" href="#top"><Logo/><span>nevo</span></a><p>Human conversation connected to real-world action.</p></div>{[["Product","Nevo Mind","Nevo Desk","Nevo Merchant","Nevo Realty"],["Solutions","Business","Home & Family","Commerce","Events & Membership"],["Company","About","Developers","Blog","Contact"],["Legal","Privacy","Terms","Security"]].map(([head,...links])=><div className="footer-col" key={head}><h4>{head}</h4>{links.map(x=><a href="#top" key={x}>{x}</a>)}</div>)}<div className="copyright">© 2026 Nevo. All rights reserved.</div></footer>}
