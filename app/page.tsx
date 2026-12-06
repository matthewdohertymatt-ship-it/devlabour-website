import Image from "next/image";
import Link from "next/link";
import { about, contact, faq, footerLinks, hero, services, site, stats, testimonials, work } from "@/lib/content";
import { Facebook, Instagram, LinkedIn, Stars } from "@/components/icons";
import {
  ContactForm,
  Counter,
  CtaButton,
  FaqList,
  HeroNav,
  RevealObserver,
  ServicesAccordion,
  WorkStack,
} from "@/components/interactive";

function Badge({ children, tone = "dark" }: { children: React.ReactNode; tone?: "dark" | "muted" }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}

function SectionHead({ badge, title, text }: { badge: string; title: string; text: string }) {
  return (
    <div className="section-head reveal">
      <Badge>{badge}</Badge>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}

export default function Home() {
  const words = hero.title.split(" ");
  const half = Math.ceil(testimonials.items.length / 2);
  const rowA = testimonials.items.slice(0, half);
  const rowB = [...testimonials.items.slice(half), ...testimonials.items.slice(0, 1)];

  return (
    <>
      <RevealObserver />

      {/* HERO */}
      <header className="hero">
        <div className="hero-left">
          <a href="#" className="logo">
            Dev<span>Labour</span>
          </a>
          <div className="hero-content">
            <span className="status fade-in" style={{ animationDelay: "0.1s" }}>
              <span className="dot" />
              {hero.badge}
            </span>
            <h1 aria-label={hero.title}>
              {words.map((w, i) => (
                <span key={i} className="word" style={{ animationDelay: `${0.15 + i * 0.08}s` }} aria-hidden>
                  {w}&nbsp;
                </span>
              ))}
            </h1>
            <p className="hero-text fade-in" style={{ animationDelay: "0.8s" }}>
              {hero.text}
            </p>
            <div className="hero-ctas fade-in" style={{ animationDelay: "1s" }}>
              <CtaButton href="#contact" label={hero.cta} variant="dark" />
              <a href="#contact" className="hero-link">
                {hero.ctaSecondary}
              </a>
            </div>
          </div>
        </div>
        <div className="hero-media">
          <Image src={hero.image} alt={hero.imageAlt} fill priority sizes="(max-width: 900px) 100vw, 45vw" />
          <div className="hero-shade" />
          <HeroNav />
          <div className="hero-review fade-in" style={{ animationDelay: "1.2s" }}>
            <Stars size={20} />
            <p>{hero.review}</p>
          </div>
        </div>
      </header>

      <main>
        {/* ABOUT */}
        <section id="about" className="about">
          <div className="container about-grid">
            <div className="reveal">
              <Badge>{about.badge}</Badge>
              <h2>{about.title}</h2>
            </div>
            <p className="lead reveal">{about.text}</p>
          </div>
          <div className="marquee about-marquee">
            <div className="marquee-track">
              {[...about.images, ...about.images].map((img, i) => (
                <div className="about-img" key={i}>
                  <Image src={img.src} alt={i < about.images.length ? img.alt : ""} fill sizes="(max-width: 700px) 70vw, 30vw" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* NUMBERS */}
        <section className="stats">
          <div className="container stats-grid">
            {stats.map((s) => (
              <div key={s.title} className="stat reveal">
                <div className="stat-num">
                  <Counter value={s.value} suffix={s.suffix} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="soft">
          <div className="container">
            <SectionHead badge={services.badge} title={services.title} text={services.text} />
            <ServicesAccordion />
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="soft work">
          <div className="container">
            <SectionHead badge={work.badge} title={work.title} text={work.text} />
            <WorkStack />
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="testimonials" className="testimonials">
          <div className="container">
            <SectionHead badge={testimonials.badge} title={testimonials.title} text={testimonials.text} />
          </div>
          {[rowA, rowB].map((row, r) => (
            <div key={r} className={`marquee t-marquee ${r === 1 ? "reverse" : ""}`}>
              <div className="marquee-track">
                {[...row, ...row].map((t, i) => (
                  <figure key={i} className={`t-card ${(i + r) % 2 === 1 ? "is-alt" : ""}`} aria-hidden={i >= row.length}>
                    <Stars />
                    <blockquote>{t.text}</blockquote>
                    <figcaption className="person">
                      <span className="initials" aria-hidden>
                        {t.company
                          .split(" ")
                          .map((w) => w[0])
                          .join("")
                          .slice(0, 2)}
                      </span>
                      <span className="person-name">
                        {t.name}
                        <small>{t.company}</small>
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* FAQ */}
        <section id="faq" className="faq">
          <div className="container faq-grid">
            <div className="faq-intro reveal">
              <Badge>{faq.badge}</Badge>
              <h2>{faq.title}</h2>
              <p>{faq.text}</p>
              <CtaButton href="#contact" label={faq.cta} variant="light" />
            </div>
            <FaqList />
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="dark-block contact">
          <div className="contact-grid">
            <div className="contact-info reveal">
              <Badge tone="muted">{contact.badge}</Badge>
              <h2>{contact.title}</h2>
              <p className="lead">{contact.text}</p>
              <dl className="contact-rows">
                <div>
                  <dt>Based in</dt>
                  <dd>{site.address}</dd>
                </div>
                <div>
                  <dt>Service area</dt>
                  <dd>Sydney metro, regional NSW and FIFO sites</dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${site.email}`}>{site.email}</a>
                  </dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>
                    <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
                  </dd>
                </div>
              </dl>
              <div className="follow">
                <h3>Follow us</h3>
                <div className="socials">
                  <a href={site.social.instagram} aria-label="Instagram">
                    <Instagram />
                  </a>
                  <a href={site.social.facebook} aria-label="Facebook">
                    <Facebook />
                  </a>
                  <a href={site.social.linkedin} aria-label="LinkedIn">
                    <LinkedIn />
                  </a>
                </div>
              </div>
            </div>
            <div className="reveal">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="dark-block footer">
        <div className="footer-top">
          <a href="#" className="footer-logo">
            Dev<span>Labour</span>
          </a>
          <div>
            <h3>Quick links</h3>
            <ul className="footer-links">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {site.name}. ABN {site.abn}
          </span>
          <span className="legal">
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/terms">Terms of use</Link>
          </span>
        </div>
      </footer>
    </>
  );
}
