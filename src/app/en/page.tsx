import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, Code2, Globe, Layers3 } from "lucide-react";
import InternationalInquiry from "@/components/InternationalInquiry";
import EnglishDocumentLanguage from "@/components/EnglishDocumentLanguage";

export const metadata: Metadata = {
  title: "Web Design & Development Studio | SouthDV Studio",
  description: "Independent web development studio in Italy. Custom business websites and e-commerce for international clients. Explore our work and discuss your project.",
  alternates: { canonical: "https://southdvstudio.eu/en" },
  openGraph: {
    title: "SouthDV Studio | Websites for international businesses",
    description: "Custom websites and e-commerce from an independent Italian web studio. Discuss your project in English.",
    url: "https://southdvstudio.eu/en",
    locale: "en_US",
    type: "website",
    images: ["/images/hero_showcase_devices.jpg"],
  },
};

const services = [
  { icon: Layers3, title: "Business websites", text: "Clear, mobile-friendly websites for service businesses, consultants and independent brands." },
  { icon: Globe, title: "E-commerce", text: "Online stores designed around your catalog, checkout and day-to-day operations." },
  { icon: Code2, title: "Custom development", text: "Tailored Next.js development, performance improvements and ongoing technical support." },
];

export default function EnglishPage() {
  return (
    <div lang="en" className="bg-white text-zinc-950">
      <EnglishDocumentLanguage />
      <header className="border-b-2 border-black bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-5">
          <a href="/en" className="font-mono text-lg font-black">southdv<span className="text-sky-600">.studio</span></a>
          <nav aria-label="International navigation" className="flex items-center gap-4 font-mono text-xs font-bold sm:text-sm">
            <a href="#work" className="hover:underline">Work</a>
            <a href="#services" className="hidden hover:underline sm:block">Services</a>
            <a href="/" lang="it" className="hover:underline">IT</a>
            <a href="#contact" className="border-2 border-black bg-sky-500 px-3 py-2 text-black">Get in touch</a>
          </nav>
        </div>
      </header>
      <section className="border-b-2 border-black bg-sky-50">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-sky-800">Independent web studio · Italy</p>
            <h1 className="mt-5 text-4xl font-black leading-tight tracking-tight sm:text-6xl">Websites built for your business.</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-700">We design and develop fast, mobile-friendly websites and online stores for businesses worldwide. Work directly with your developer from the first conversation.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="inline-flex items-center gap-2 border-2 border-black bg-sky-500 px-5 py-3 font-bold shadow-[3px_3px_0_#000]">Discuss your project <ArrowUpRight size={18} /></a>
              <a href="#work" className="inline-flex items-center gap-2 border-2 border-black bg-white px-5 py-3 font-bold">View our work <ArrowDown size={18} /></a>
            </div>
          </div>
          <figure className="overflow-hidden border-2 border-black bg-white shadow-[6px_6px_0_#000]">
            {/* Static showcase image already used by the studio's public site. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/hero_showcase_devices.jpg" alt="SouthDV Studio website showcase on desktop and mobile devices" className="h-auto w-full" />
            <figcaption className="border-t-2 border-black px-4 py-3 font-mono text-xs">SouthDV Studio · Web development</figcaption>
          </figure>
        </div>
      </section>
      <section id="services" className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-3xl font-black">What we build</h2>
        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {services.map(({ icon: Icon, title, text }) => <article key={title} className="border-2 border-black p-6 shadow-[3px_3px_0_#000]">
            <Icon className="text-sky-700" size={28} aria-hidden="true" />
            <h3 className="mt-4 text-xl font-black">{title}</h3>
            <p className="mt-2 leading-relaxed text-zinc-700">{text}</p>
          </article>)}
        </div>
      </section>
      <section id="work" className="border-y-2 border-black bg-zinc-50">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-3xl font-black">Selected work</h2>
          <p className="mt-2 text-zinc-700">Explore live websites from our portfolio.</p>
          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            {[
              { name: "Andrea Iacolare", type: "Developer portfolio", url: "https://andreaiacolare.eu", image: "/images/iacolareandrea_showcase.jpg", text: "A professional portfolio presenting development projects and contact information." },
              { name: "Foto Extracolor", type: "Photography business", url: "https://fotoextracolor.com", image: "/images/fotoextracolor_showcase.jpg", text: "A website presenting photography and print services for a local studio." },
            ].map((project) => <article key={project.name} className="overflow-hidden border-2 border-black bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={project.image} alt={project.name + " website showcase"} className="aspect-video w-full object-cover" loading="lazy" />
              <div className="p-5">
                <p className="font-mono text-xs uppercase text-sky-800">{project.type}</p>
                <h3 className="mt-2 text-xl font-black">{project.name}</h3>
                <p className="mt-2 text-zinc-700">{project.text}</p>
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 font-bold underline">Visit website <ArrowUpRight size={16} /></a>
              </div>
            </article>)}
          </div>
        </div>
      </section>
      <section id="contact" className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-black">Tell us about your project</h2>
          <p className="mt-3 text-lg text-zinc-700">Share your goals and we will get back to you about scope, timing and a quote.</p>
          <p className="mt-5">Prefer email? <a className="font-bold underline" href="mailto:management@southdvstudio.eu">management@southdvstudio.eu</a></p>
        </div>
        <InternationalInquiry />
      </section>
      <footer className="border-t-2 border-black px-5 py-6 font-mono text-xs">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4"><span>© SouthDV Studio · Italy</span><a href="/privacy-policy" className="underline">Privacy policy (Italian)</a><a href="/" className="underline">Italian website</a></div>
      </footer>
    </div>
  );
}
