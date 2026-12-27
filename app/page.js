"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ArrowRight, ArrowUpRight, Activity, Users, UserRound, Salad, Dumbbell, ShowerHead, LockKeyhole, UsersRound, ThumbsUp, TrendingUp, Menu, X, Sun, Moon, Headphones } from "lucide-react";

const facilities = [
  { title: "1 - 1 Trainer", icon: UserRound, color: "purple", text: "Personalized training tailored to your goals, with full attention from a certified expert to maximize results." },
  { title: "Nutrition Plan", icon: Salad, color: "green", text: "Get a diet plan that adapts to your lifestyle, food preferences, medical conditions, and fitness targets." },
  { title: "Exclusive Instruments", icon: Dumbbell, color: "yellow", text: "Fully equipped with the latest smart technology to deliver precise, high-quality output and results." },
  { title: "Shower Facility", icon: ShowerHead, color: "blue", text: "Clean, private, and fully equipped showers with hot water and premium amenities for your comfort." },
  { title: "Personal Locker", icon: LockKeyhole, color: "pink", text: "Keep your belongings safe and accessible with our secure personal lockers featuring smart lock access." },
  { title: "Fitness Community", icon: UsersRound, color: "gray", text: "A motivating global fitness community with expert trainers, group workouts, and modern facilities." }
];

const services = [
  { title: "Personal Training", image: "service-training", color: "lime", text: "Work one-on-one with a dedicated coach to build a training plan around your goals, schedule and experience." },
  { title: "Assessments", image: "service-assessment", color: "sky", text: "Understand your starting point with a personalized fitness assessment and track your progress over time." },
  { title: "Group Fitness Classes", image: "service-group", color: "lilac", text: "Find your rhythm in motivating group sessions, from strength and conditioning to yoga and mobility." },
  { title: "Nutrition Coaching", image: "service-nutrition", color: "rose", text: "Build sustainable eating habits with practical guidance tailored to your lifestyle and training." }
];

const trainers = [
  { name: "Alex Carter", role: "Strength Coach", image: "trainer-alex" },
  { name: "Iron Zen", role: "Fitness Coach", image: "trainer-iron" },
  { name: "FlexFuel", role: "Cardio Trainer", image: "trainer-flex" },
  { name: "Andy Joy", role: "Bodybuilding Coach", image: "trainer-andy" }
];

const reviews = [
  { name: "Celia Almeda", role: "Corporate Professional", image: "avatar-celia", color: "rose", quote: "Joining this gym has been the best decision for my health. The trainers are incredibly supportive, and the group classes keep me motivated every day!" },
  { name: "Caleb Hart", role: "Fitness Enthusiast", image: "avatar-caleb", color: "peach", quote: "The strength and conditioning program here has taken my performance to the next level. I've gained muscle, endurance, and confidence!" },
  { name: "Harper Quinn", role: "Homemaker", image: "avatar-harper", color: "mint", quote: "I love how clean and safe the facility is. The yoga and Zumba classes are perfect for my routine — fun, energizing, and beginner-friendly." }
];

const articles = [
  { title: "Best Full-Body Home Gym Machines!", category: "Gym", text: "A versatile home gym can start with a few well-chosen essentials. Consider an adjustable bench, resistance equipment and a compact cable system, and choose pieces that fit your space and training goals." },
  { title: "Ready, Set, Go! How to Start Running to Stay Fit", category: "Life Style", text: "Walking is a safe and effective mode of exercise. Start with a brisk walk, then alternate short easy runs with recovery walks. Increase your time gradually and give yourself days to recover." },
  { title: "Overcoming Laziness in Sports", category: "Life Style", text: "Make movement easier to begin. Choose a small goal, prepare your gear in advance and invite a friend to train with you. Consistency grows when your routine feels achievable." },
  { title: "Athletic Training Is a Hard Style of Training", category: "Bodybuilding", text: "Athletic training combines strength, mobility and conditioning. Balance demanding sessions with recovery and focus on good technique before increasing intensity." }
];

const categories = ["Medical Knowledge", "Bodybuilding", "Reggie Food", "Sickness", "Life Style", "Diet", "Diseases", "Healthy Food"];
const nav = [["Home", "home"], ["About", "about"], ["Blog", "blog"], ["Services", "services"], ["Trainers", "trainers"]];
const src = name => "/images/" + name + ".jpg";

function CountUp({ value }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setCount(value); return; }
    let frame;
    let start;
    const tick = time => {
      if (start === undefined) start = time;
      const progress = Math.min((time - start) / 1800, 1);
      setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return <strong aria-label={value + "+"}><span aria-hidden="true">{count}+</span></strong>;
}

function SectionTitle({ eyebrow, title, children }) {
  return <div className="section-title">{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h2>{title}</h2><p>{children}</p></div>;
}

export default function Home() {
  const [theme, setTheme] = useState("light");
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [dialog, setDialog] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [notice, setNotice] = useState("");
  const closeRef = useRef(null);
  const previousFocus = useRef(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("fitbegin-theme");
      const initial = saved === "dark" ? "dark" : "light";
      document.documentElement.dataset.theme = initial;
      setTheme(initial);
    } catch { document.documentElement.dataset.theme = "light"; }
  }, []);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !("IntersectionObserver" in window)) return;

    const targets = [...document.querySelectorAll(
      ".section-title, .facility-card, .about-section, .service-card, .club-section, " +
      ".trainer-card, .review-card, .blog-heading, .feature-article, .blog-text, " +
      ".runner-article, .training-article, .category-card, .footer"
    )];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.dataset.scrollReveal = "visible";
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0 });

    targets.forEach(target => {
      if (target.getBoundingClientRect().top < window.innerHeight * 0.92) return;
      const siblings = [...target.parentElement.children].filter(el => el.classList.contains(target.classList[0]));
      const index = Math.max(0, siblings.indexOf(target));
      const feature = target.matches(".about-section, .club-section");
      const heading = target.matches(".section-title, .blog-heading");
      target.dataset.revealStyle = feature ? (target.matches(".about-section") ? "left" : "right") :
        heading ? "heading" : index % 2 ? "right-card" : "left-card";
      target.style.setProperty("--scroll-delay", Math.min(index % 4, 3) * 65 + "ms");
      target.dataset.scrollReveal = "pending";
      observer.observe(target);
    });

    const reset = () => {
      observer.disconnect();
      targets.forEach(target => {
        delete target.dataset.scrollReveal;
        delete target.dataset.revealStyle;
        target.style.removeProperty("--scroll-delay");
      });
    };
    const onMotionChange = () => { if (motion.matches) reset(); };
    motion.addEventListener("change", onMotionChange);
    return () => {
      reset();
      motion.removeEventListener("change", onMotionChange);
    };
  }, []);

  function toggleTheme(event) {
    const next = theme === "light" ? "dark" : "light";
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const root = document.documentElement;
    root.style.setProperty("--reveal-x", x + "px");
    root.style.setProperty("--reveal-y", y + "px");
    root.style.setProperty("--reveal-radius", Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + "px");
    const change = () => {
      flushSync(() => { setTheme(next); root.dataset.theme = next; });
      try { localStorage.setItem("fitbegin-theme", next); } catch {}
    };
    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.startViewTransition(change);
    } else change();
  }

  function openDialog(data) {
    previousFocus.current = document.activeElement;
    setSubmitted(false);
    setDialog(data);
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!dialog) return;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = event => {
      if (event.key === "Escape") setDialog(null);
      if (event.key === "Tab") {
        const items = [...document.querySelectorAll(".dialog-panel button, .dialog-panel input, .dialog-panel a, .dialog-panel textarea")].filter(el => !el.disabled);
        if (!items.length) return;
        if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items.at(-1).focus(); }
        else if (!event.shiftKey && document.activeElement === items.at(-1)) { event.preventDefault(); items[0].focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", onKey);
      previousFocus.current?.focus?.();
    };
  }, [dialog]);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: "-15% 0px -65% 0px" });
    nav.forEach(([, id]) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  function saveLocal(key, value) {
    try {
      const existing = JSON.parse(localStorage.getItem(key) || "[]");
      localStorage.setItem(key, JSON.stringify([...existing, value]));
      return true;
    } catch { return false; }
  }

  function subscribe(event) {
    event.preventDefault();
    if (saveLocal("fitbegin-newsletter", email)) {
      setNotice("You're on the list on this device.");
      setEmail("");
    } else setNotice("Unable to save your email on this device.");
  }

  function showArticle(article) { openDialog({ type: "article", title: article.title, text: article.text, category: article.category }); }
  function showInfo(title, text) { openDialog({ type: "info", title, text }); }
  function showCall() { openDialog({ type: "call", title: "Request a bespoke call" }); }

  return <>
    <header className="site-header">
      <a className="brand" href="#home" onClick={() => { setActive("home"); setMenuOpen(false); }}>FITBEGIN</a>
      <nav className={menuOpen ? "main-nav open" : "main-nav"} aria-label="Main navigation">
        {nav.map(([label, id]) => <a key={id} className={active === id ? "active" : ""} href={"#" + id} onClick={() => { setActive(id); setMenuOpen(false); }}>{label}</a>)}
      </nav>
      <button className="header-call" onClick={showCall}>Bespoke Call</button>
      <button className="menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
    </header>

    <main>
      <section id="home" className="hero">
        <div className="hero-outline" aria-hidden="true">FITNESS CLUB</div>
        <div className="container hero-inner">
          <button className="theme-toggle" onClick={toggleTheme} aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"} aria-pressed={theme === "dark"}><span className="theme-orb">{theme === "light" ? <Moon size={19} /> : <Sun size={19} />}</span><span>{theme === "light" ? "Dark mode" : "Light mode"}</span></button>
          <div className="hero-copy">
            <div className="hero-kicker"><span /> Unleash Your Potential</div>
            <h1>Once you start<br /><span>EXERCISING</span><br />Never Stop</h1>
            <p>As soon as you start using our advanced training methodologies, you will see how effective and transformative they are. Start your journey to a healthier you today.</p>
            <div className="stats"><div><CountUp value={500} /><small>Members</small></div><i /><div><CountUp value={50} /><small>Trainers</small></div></div>
          </div>
          <div className="hero-art"><div className="hero-shield" aria-hidden="true" /><img className="hero-main-art" src="/images/hero-athlete-fixed.png" alt="Athlete jumping against a purple fitness graphic" />
            <button className="hero-guarantee" onClick={() => showInfo("100% Guaranteed", "Our team is committed to supporting your fitness goals with personalized guidance.")}><span aria-hidden="true">💪</span><div><strong>100%</strong><small>Guaranteed</small></div></button></div>
        </div>
      </section>

      <section className="facilities section-space">
        <div className="container">
          <SectionTitle eyebrow="Why Choose Us" title="Top Facilities">Discover a wide range of premium amenities designed to enhance your workout<br className="desktop-break" /> experience and support your fitness goals perfectly.</SectionTitle>
          <div className="facility-grid">
            {facilities.map(({ title, icon: Icon, color, text }) => <article className={"facility-card " + color} key={title}>
              <div className="facility-icon"><Icon size={24} strokeWidth={2.4} /></div>
              <Icon className="watermark" aria-hidden="true" />
              <h3>{title}</h3><p>{text}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section id="about" className="container about-section">
        <div className="about-copy">
          <span className="about-tag">About Company</span>
          <h2>We believe in doing the right thing</h2>
          <p>Foster a supportive and inclusive environment where our team can thrive. We believe in doing the right thing, always.</p>
          <div className="about-metrics">
            <div><span className="metric-icon yellow"><ThumbsUp size={20} /></span><h3>Growth</h3><p>Our mission’s to drive grow &amp; improve progress.</p></div>
            <div><span className="metric-icon green"><TrendingUp size={20} /></span><h3>Revenue</h3><p>Our mission’s to drive grow &amp; improve progress.</p></div>
          </div>
          <button className="outline-button" onClick={() => showInfo("About FitBegin", "FitBegin brings trainers, nutrition guidance and welcoming group classes together in one fitness club. Our goal is to help every member build a sustainable routine in a supportive environment.")}>Learn More <ArrowRight size={16} /></button>
        </div>
        <img className="about-photo" src={src("about-fitness")} alt="Members taking part in a group fitness class" />
      </section>

      <section id="services" className="container services-section">
        <SectionTitle title="Services">Train smarter, eat better, and recover faster with our complete range of services.</SectionTitle>
        <div className="service-grid">
          {services.map(service => <button className={"service-card " + service.color} key={service.title} onClick={() => openDialog({ type: "service", ...service })}>
            <div className="service-photo"><img src={src(service.image)} alt="" /></div>
            <div className="service-bottom"><h3>{service.title}</h3><span><ArrowUpRight size={22} /></span></div>
          </button>)}
        </div>
      </section>

      <section className="container club-section">
        <div className="club-copy">
          <span className="club-tag">Premium Fitness Experience</span>
          <h2>Build your best body at our <em>fitness club</em></h2>
          <p>Discover a space designed to inspire your best self. From cutting-edge equipment to expert coaching, group classes, and recovery zones — we have everything you need to transform.</p>
          <a className="dark-button" href="#services">Explore Now <ArrowRight size={16} /></a>
        </div>
        <div className="club-visual">
          <div className="club-collage">
            {[["club-gym", "Gym equipment"], ["club-training", "Personal training"], ["club-weights", "Strength training"], ["club-group", "Fitness club"]].map(([image, alt]) => <div className="club-tile" key={image}><img src={src(image)} alt={alt} /></div>)}
          </div>
          <button className="club-badge equipment" onClick={() => showInfo("Modern Equipment", "Explore our strength and cardio equipment with guidance from a FitBegin coach.")}><span><Activity size={21} /></span><span className="badge-text"><b>Modern</b><small>Equipment</small></span></button>
          <button className="club-badge support" onClick={() => showInfo("24/7 Expert Support", "Connect with the FitBegin team for help with training and membership questions.")}><span><Headphones size={21} /></span><span className="badge-text"><b>24/7</b><small>Expert Support</small></span></button>
        </div>
      </section>

      <section id="trainers" className="container trainers-section">
        <SectionTitle title="Our Trainers">Dedicated to helping you achieve your fitness goals with personalized guidance and motivation.</SectionTitle>
        <div className="trainer-grid">
          {trainers.map(trainer => {
            const openTrainer = () => openDialog({ type: "trainer", title: trainer.name, category: trainer.role, text: "Get personalized guidance and motivation from our " + trainer.role.toLowerCase() + ". Request a bespoke call to discuss your goals." });
            return <div key={trainer.name} className="trainer-card">
              <button className="trainer-portrait" aria-label={"Meet " + trainer.name} onClick={openTrainer}>
                <img src={"/images/portrait-" + trainer.image.replace("trainer-", "") + ".png"} alt="" />
              </button>
              <button className="trainer-label" onClick={openTrainer}><strong>{trainer.name}</strong><span>{trainer.role}</span></button>
            </div>;
          })}
        </div>
      </section>

      <section className="container testimonials-section">
        <SectionTitle title="Testimonial">See what our customers have to say about their experience working with us.</SectionTitle>
        <div className="review-grid">
          {reviews.map(review => <article className={"review-card " + review.color} key={review.name}>
            <span className="quote-mark" aria-hidden="true">“</span>
            <img src={src(review.image)} alt="" />
            <blockquote>“ {review.quote} ”</blockquote>
            <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
            <h3>{review.name}</h3><p>{review.role}</p>
          </article>)}
        </div>
      </section>

      <section id="blog" className="container blog-section">
        <div className="blog-heading"><h2>BLOG</h2><button className="outline-button" onClick={() => openDialog({ type: "articles", title: "Read Our Blog" })}>Read Our Blog <ArrowRight size={16} /></button></div>
        <button className="feature-article" onClick={() => showArticle(articles[0])}>
          <img src={src("blog-feature")} alt="Two athletes stretching outdoors" />
          <span className="feature-label sr-only"><small>Category. &nbsp;GYM &nbsp;|&nbsp; 22 Feb</small><strong>BEST FULL-BODY<br /> HOME GYM MACHINES!</strong></span>
        </button>
        <div className="blog-grid">
          <article className="blog-text lime">
            <button className="text-title" onClick={() => showArticle(articles[1])}>{articles[1].title}</button>
            <p>Walking Is Recognized As A Safe And Effective Mode Of Exercise When The Goal Is To Improve Fitness, Health, Or Both. Something As Simple As A Daily Brisk Walk Can Help Someone ...</p>
            {["How to Read Golf Green Grain Like a Pro", "How to Read Golf Green Grain Like a Pro"].map((title, i) => <button className="article-link" key={i} onClick={() => showInfo(title, "Reading the grain of a putting green takes practice. Observe the surface from different angles and notice how the grass catches the light.")}>{title}<ArrowRight size={15} /></button>)}
          </article>
          <button className="runner-article sky" onClick={() => showArticle(articles[2])}><strong>OVERCOMING LAZINESS IN SPORTS</strong><img src={src("blog-runner")} alt="" /></button>
          <button className="training-article" onClick={() => showArticle(articles[3])}><img src={src("blog-training-clean")} alt="" /><strong>ATHLETIC TRAINING IS FTAN HARD STYLES OF TRAINING</strong></button>
          <article className="category-card lilac">
            <div className="category-tags">{categories.map(category => <button key={category} onClick={() => openDialog({ type: "category", title: category, text: "Explore fitness and wellness guidance in " + category + "." })}>{category}</button>)}</div>
            <button className="all-categories" onClick={() => openDialog({ type: "categories", title: "All Categories" })}>View All Categories <span><ArrowRight size={16} /></span></button>
          </article>
        </div>
      </section>
    </main>

    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about"><a className="brand" href="#home">FITBEGIN</a><p>Curated journeys, cinematic cars, concierge drivers—engineered for bold, confident explorers.</p>
            <div className="status"><small>Live Fleet Status</small><strong>48 cities</strong><b>active now</b></div>
            <div className="socials">
              {["IG", "in", "Bē"].map(label => <button key={label} aria-label={label + " information"} onClick={() => showInfo(label, "Follow FitBegin for fitness updates and community news.")}>{label}</button>)}
            </div>
          </div>
          <div className="footer-links"><h3>Explore</h3>{[["Fleet Gallery", "#trainers"], ["Signature Routes", "#services"], ["Concierge", "#about"], ["Sustainability", "#about"]].map(([label, href]) => <a href={href} key={label}>{label}</a>)}</div>
          <div className="footer-links"><h3>Company</h3><a href="#about">About Us</a><button onClick={() => showInfo("Press & Awards", "For press enquiries and club information, request a bespoke call.")}>Press &amp; Awards</button><button onClick={() => showInfo("Privacy Policy", "This demo stores newsletter and call requests in your browser on this device. You can remove them by clearing the site's local storage.")}>Privacy Policy</button><button onClick={() => showInfo("Terms & Conditions", "FitBegin provides general fitness information. Contact the club to discuss membership terms and services.")}>Term &amp; Condition</button></div>
          <div className="footer-news"><h3>Signal Alerts</h3><p>Drop your email for crew-only dropoffs, prototype reveals, and midnight road calls.</p>
            <form onSubmit={subscribe}><label className="sr-only" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" type="email" required placeholder="you@email.com" value={email} onChange={e => setEmail(e.target.value)} /><button>Notify</button></form>
            <small aria-live="polite">{notice || "No spam. Just bespoke invites and route whispers."}</small>
          </div>
        </div>
        <div className="footer-bottom"><span>© 2026 FitBegin. Crafted for motion over stasis.</span><span>Need a bespoke route? <button onClick={showCall}>Request a curator call</button></span></div>
      </div>
    </footer>

    {dialog && <div className="dialog-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setDialog(null); }}>
      <section className="dialog-panel" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <button className="dialog-close" ref={closeRef} aria-label="Close dialog" onClick={() => setDialog(null)}><X size={22} /></button>
        <span className="eyebrow">{dialog.category || "FitBegin"}</span><h2 id="dialog-title">{dialog.title}</h2>
        {dialog.text && <p>{dialog.text}</p>}
        {dialog.type === "call" && (submitted ? <p role="status">Your call request has been saved on this device.</p> : <form className="dialog-form" onSubmit={e => { e.preventDefault(); const data = Object.fromEntries(new FormData(e.currentTarget)); if (saveLocal("fitbegin-calls", data)) setSubmitted(true); else setNotice("Unable to save your request on this device."); }}>
          <label>Your name<input name="name" required /></label><label>Email address<input name="email" type="email" required /></label><label>Phone number<input name="phone" type="tel" required /></label><button className="solid-button">Request call</button>
        </form>)}
        {dialog.type === "service" && <button className="solid-button" onClick={showCall}>Request a call <ArrowRight size={16} /></button>}
        {dialog.type === "trainer" && <button className="solid-button" onClick={showCall}>Request a call <ArrowRight size={16} /></button>}
        {dialog.type === "articles" && <div className="dialog-list">{articles.map(article => <button key={article.title} onClick={() => showArticle(article)}>{article.title}<ArrowRight size={16} /></button>)}</div>}
        {dialog.type === "categories" && <div className="dialog-list">{categories.map(category => <button key={category} onClick={() => openDialog({ type: "category", title: category, text: "Explore fitness and wellness guidance in " + category + "." })}>{category}<ArrowRight size={16} /></button>)}</div>}
      </section>
    </div>}
  </>;
}


