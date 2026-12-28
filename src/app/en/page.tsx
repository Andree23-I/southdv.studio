import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, Code2, Globe, Layers3 } from "lucide-react";
import InternationalInquiry from "@/components/InternationalInquiry";
import EnglishDocumentLanguage from "@/components/EnglishDocumentLanguage";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Web Design & Development Studio | SouthDV Studio",
  description: "Independent web development studio in Italy. Custom business websites and e-commerce for international clients. Explore our work and discuss your project.",
  alternates: { canonical: "https://southdvstudio.eu/en" },
  openGraph: {
    title: "SouthDV Studio | Websites for international businesses",
    description: "Custom websites and e-commerce from an independent Italian web studio.",
    url: "https://southdvstudio.eu/en",
    locale: "en_US",
    type: "website",
    images: ["/images/fotoextracolor_showcase.jpg"],
  },
};

const services = [
  { icon: Layers3, title: "Business websites", text: "Mobile-friendly websites that make your services easy to explore and your business easy to contact." },
  { icon: Globe, title: "E-commerce", text: "Online stores designed around your catalog, checkout and day-to-day operations." },
  { icon: Code2, title: "Custom development", text: "Tailored Next.js development, performance improvements and ongoing technical support." },
];

const projects = [
  { name: "Andrea Iacolare", type: "Developer portfolio", url: "https://andreaiacolare.eu", image: "/images/iacolareandrea_showcase.jpg", text: "A professional portfolio for development projects and direct contact." },
  { name: "Foto Extracolor", type: "Photography business", url: "https://fotoextracolor.com", image: "/images/fotoextracolor_showcase.jpg", text: "A website presenting photography and print services for a local studio." },
];

export default function EnglishPage() {
  return (
    <div lang="en" className={styles.page}>
      <EnglishDocumentLanguage />
      <header className={styles.header}>
        <div className={styles.nav}>
          <a href="/en" className={styles.logo}>southdv<span>.studio</span></a>
          <nav aria-label="International navigation" className={styles.links}>
            <a href="#services" className={styles.optional}>Services</a>
            <a href="#work">Work</a>
            <a href="/" lang="it" aria-label="Italian website">IT</a>
            <a href="#contact" className={styles.primary}>Get in touch <ArrowUpRight size={16} /></a>
          </nav>
        </div>
      </header>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div>
            <p className={styles.eyebrow}>✦ Independent web studio · Italy</p>
            <h1>Websites that <span>stand out.</span></h1>
            <p className={styles.intro}>Custom websites and online stores for ambitious businesses. Built for mobile, with direct access to your developer.</p>
            <div className={styles.actions}>
              <a href="#contact" className={styles.primary}>Discuss your project <ArrowUpRight size={18} /></a>
              <a href="#work" className={styles.secondary}>View our work <ArrowDown size={18} /></a>
            </div>
          </div>
          <figure className={styles.showcase}>
            <div className={styles.browserBar} aria-hidden="true"><i /><i /><i /><span>SouthDV / Selected work</span></div>
            <div className={styles.preview} aria-hidden="true">
              <div className={styles.previewNav}><b>southdv<span>.studio</span></b><span>DESIGN / DEVELOPMENT</span></div>
              <div className={styles.previewContent}>
                <span className={styles.previewTag}>CREATIVE DEVELOPMENT</span>
                <strong>Digital experiences<br /><em>built to perform.</em></strong>
                <div className={styles.previewShapes}><i /><i /><i /></div>
              </div>
            </div>
            <figcaption>SouthDV Studio / Design preview <a href="#work">Explore projects <ArrowUpRight size={14} /></a></figcaption>
          </figure>
        </div>
      </section>
      <section id="services" className={styles.section}>
        <p className={styles.kicker}>01 / Services</p>
        <h2>What we build</h2>
        <div className={styles.cards}>
          {services.map(({ icon: Icon, title, text }) => <article key={title} className={styles.card}>
            <Icon className={styles.icon} size={28} aria-hidden="true" />
            <h3>{title}</h3><p>{text}</p>
          </article>)}
        </div>
      </section>
      <section id="work" className={styles.work}>
        <div className={styles.section}>
          <p className={styles.kicker}>02 / Portfolio</p>
          <h2>Selected work</h2>
          <p className={styles.description}>Explore live websites from our portfolio.</p>
          <div className={styles.projects}>
            {projects.map((project) => <article key={project.name} className={styles.project}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={project.image} alt={project.name + " website showcase"} loading="lazy" />
              <div className={styles.projectBody}>
                <p className={styles.kicker}>{project.type}</p>
                <h3>{project.name}</h3><p>{project.text}</p>
                <a href={project.url} target="_blank" rel="noopener noreferrer">Visit website <ArrowUpRight size={16} /></a>
              </div>
            </article>)}
          </div>
        </div>
      </section>
      <section id="contact" className={styles.section + " " + styles.contact}>
        <div>
          <p className={styles.kicker}>03 / Contact</p>
          <h2>Tell us about your project</h2>
          <p className={styles.description}>Share your goals and we will get back to you about scope, timing and a quote.</p>
          <p className={styles.description}>Prefer email? <a href="mailto:management@southdvstudio.eu">management@southdvstudio.eu</a></p>
        </div>
        <InternationalInquiry />
      </section>
      <footer className={styles.footer}><div><span>© SouthDV Studio · Italy</span><a href="/privacy-policy">Privacy policy (Italian)</a><a href="/">Italian website</a></div></footer>
    </div>
  );
}
