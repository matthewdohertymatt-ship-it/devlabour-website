"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, HardHat, Plus, Quote, ServiceIcon } from "./icons";
import { nav, services, faq, work, site, ABOUT_CAROUSEL_SPEED } from "@/lib/content";

/* Fades in every .reveal element as it scrolls into view */
export function RevealObserver() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

/* About us photo strip: drifts on its own, can be swiped or dragged, and has arrow buttons on larger screens.
   Speed is set by ABOUT_CAROUSEL_SPEED in lib/content.ts. */
export function AboutCarousel({ images }: { images: { src: string; alt: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // pause while the user is interacting, then pick up again after a short break
  const pause = (resumeAfter = 2500) => {
    paused.current = true;
    clearTimeout(resumeTimer.current);
    if (resumeAfter > 0) resumeTimer.current = setTimeout(() => (paused.current = false), resumeAfter);
  };
  const resume = () => {
    clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => (paused.current = false), 1500);
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();
    let pos = el.scrollLeft;
    const tick = (t: number) => {
      const dt = Math.min(64, t - last);
      last = t;
      const half = el.scrollWidth / 2;
      if (!paused.current && !reduced && ABOUT_CAROUSEL_SPEED > 0) {
        pos += (ABOUT_CAROUSEL_SPEED * dt) / 1000;
        if (pos >= half) pos -= half;
        el.scrollLeft = pos;
      } else {
        pos = el.scrollLeft;
      }
      // keep the loop seamless when the user scrolls past either end
      if (el.scrollLeft >= half) {
        el.scrollLeft -= half;
        pos = el.scrollLeft;
      } else if (el.scrollLeft <= 0 && paused.current) {
        el.scrollLeft += half;
        pos = el.scrollLeft;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resumeTimer.current);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".about-img");
    const gap = 30;
    pause(4000);
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 300) + gap), behavior: "smooth" });
  };

  return (
    <div className="about-carousel">
      <div
        ref={ref}
        className="about-scroller"
        onPointerEnter={(e) => e.pointerType === "mouse" && pause(0)}
        onPointerLeave={(e) => e.pointerType === "mouse" && resume()}
        onTouchStart={() => pause(0)}
        onTouchEnd={() => resume()}
        onWheel={() => pause()}
      >
        {[...images, ...images].map((img, i) => (
          <div className="about-img" key={i} aria-hidden={i >= images.length}>
            <Image src={img.src} alt={i < images.length ? img.alt : ""} fill sizes="(max-width: 700px) 70vw, 30vw" />
          </div>
        ))}
      </div>
      <button className="carousel-btn prev" aria-label="Previous photo" onClick={() => step(-1)}>
        <ArrowUpRight style={{ transform: "rotate(-135deg)" }} />
      </button>
      <button className="carousel-btn next" aria-label="Next photo" onClick={() => step(1)}>
        <ArrowUpRight style={{ transform: "rotate(45deg)" }} />
      </button>
    </div>
  );
}

/* Number that counts up when it becomes visible */
export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const dur = 1600;
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / dur);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return (
    <span ref={ref}>
      {n.toLocaleString("en-AU")}
      {suffix}
    </span>
  );
}

/* Navigation inside the hero image + mobile menu */
export function HeroNav() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <nav className="hero-nav" aria-label="Main navigation">
        {nav.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>
      <button
        className={`menu-btn ${open ? "is-open" : ""}`}
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span />
        <span />
      </button>
      <div className={`mobile-menu ${open ? "is-open" : ""}`}>
        {nav.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
      </div>
    </>
  );
}

/* Services: accordion with changing image */
export function ServicesAccordion() {
  const [active, setActive] = useState(0);
  return (
    <div className="services-grid">
      <div className="services-media reveal">
        {services.items.map((s, i) => (
          <Image
            key={s.image}
            src={s.image}
            alt={s.title}
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
            className={i === active ? "is-active" : ""}
          />
        ))}
      </div>
      <div className="services-list">
        {services.items.map((s, i) => {
          const isOpen = i === active;
          return (
            <div key={s.title} className={`service-item ${isOpen ? "is-open" : ""}`}>
              <button
                className="service-head"
                aria-expanded={isOpen}
                onClick={() => setActive(isOpen ? -1 : i)}
              >
                <span className="service-icon">
                  <ServiceIcon name={s.icon} />
                </span>
                <span className="service-title">{s.title}</span>
                <Plus className="toggle" />
              </button>
              <div className="collapse">
                <div>
                  <p>{s.text}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* Projects: cards that stack on top of each other while scrolling */
export function WorkStack() {
  const refs = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const cards = refs.current.filter(Boolean) as HTMLElement[];
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        const inner = card.firstElementChild as HTMLElement;
        if (!next) {
          inner.style.transform = "";
          return;
        }
        const top = card.getBoundingClientRect().top;
        const nextTop = next.getBoundingClientRect().top;
        const h = card.offsetHeight;
        const p = Math.min(1, Math.max(0, 1 - (nextTop - top) / h));
        inner.style.transform = `scale(${1 - p * 0.06})`;
        inner.style.filter = `brightness(${1 - p * 0.12})`;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="work-stack">
      {work.items.map((w, i) => (
        <article
          key={w.title}
          className="work-sticky"
          ref={(el) => {
            refs.current[i] = el;
          }}
        >
          <div className={`work-card ${w.dark ? "is-dark" : ""}`}>
            <div className="work-img">
              <Image src={w.image} alt={w.title} fill sizes="(max-width: 900px) 100vw, 40vw" />
            </div>
            <div className="work-body">
              <h3>{w.title}</h3>
              <p className="work-text">{w.text}</p>
              <div className="tags">
                {w.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
              <blockquote>
                <Quote className="quote-mark" />
                <p>{w.highlight}</p>
              </blockquote>
              <div className="person crew">
                <span className="crew-icon">
                  <HardHat />
                </span>
                <span>{w.crew}</span>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

/* FAQ accordion */
export function FaqList() {
  const [active, setActive] = useState(0);
  return (
    <div className="faq-list">
      {faq.items.map((f, i) => {
        const isOpen = i === active;
        return (
          // "reveal" sits on a wrapper: React rewrites this item's className when it opens,
          // which would wipe the "is-visible" class the scroll observer adds and fade it out.
          <div key={f.q} className="reveal">
            <div className={`faq-item ${isOpen ? "is-open" : ""}`}>
              <button aria-expanded={isOpen} onClick={() => setActive(isOpen ? -1 : i)}>
                <span>{f.q}</span>
                <Plus className="toggle" />
              </button>
              <div className="collapse">
                <div>
                  <p>{f.a}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* Contact form – opens the email client with a prefilled message.
   TODO: swap for a form service or API route once the business email is set up. */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [type, setType] = useState<"hire" | "work">("hire");
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = type === "hire" ? "Workers needed – website enquiry" : "Looking for work – website enquiry";
    const body = `Enquiry: ${type === "hire" ? "I need workers" : "I'm looking for work"}\nName: ${d.get("name")}\nEmail: ${d.get("email")}\nPhone: ${d.get("phone") || "-"}\n\n${d.get("message")}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }
  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="enquiry-toggle" role="radiogroup" aria-label="Enquiry type">
        <button type="button" role="radio" aria-checked={type === "hire"} className={type === "hire" ? "is-active" : ""} onClick={() => setType("hire")}>
          I need workers
        </button>
        <button type="button" role="radio" aria-checked={type === "work"} className={type === "work" ? "is-active" : ""} onClick={() => setType("work")}>
          I&apos;m looking for work
        </button>
      </div>
      <label>
        <span>
          {type === "hire" ? "Name and company" : "Name"}<i>*</i>
        </span>
        <input name="name" required placeholder={type === "hire" ? "Sam Smith, Smith Constructions" : "Sam Smith"} autoComplete="name" />
      </label>
      <label>
        <span>
          Email<i>*</i>
        </span>
        <input name="email" type="email" required placeholder="sam@example.com" autoComplete="email" />
      </label>
      <label>
        <span>Phone number</span>
        <input name="phone" type="tel" placeholder="0400 123 456" autoComplete="tel" />
      </label>
      <label>
        <span>
          {type === "hire" ? "What do you need?" : "Your trade and tickets"}<i>*</i>
        </span>
        <textarea
          name="message"
          required
          rows={6}
          placeholder={
            type === "hire"
              ? "e.g. 4 labourers and 2 carpenters, Parramatta, starting Monday for 3 weeks"
              : "e.g. General labourer, White Card, forklift licence, open to FIFO"
          }
        />
      </label>
      <button type="submit" className="submit">
        {sent ? "Thanks, we'll be in touch!" : type === "hire" ? "Request workers" : "Send my details"}
      </button>
    </form>
  );
}

export function CtaButton({ href, label, variant = "dark" }: { href: string; label: string; variant?: "dark" | "light" | "ghost" }) {
  return (
    <a href={href} className={`cta cta-${variant}`}>
      <span>{label}</span>
      <span className="cta-circle">
        <ArrowUpRight />
      </span>
    </a>
  );
}
