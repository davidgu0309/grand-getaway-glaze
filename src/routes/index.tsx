import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/hero.jpg";
import suiteImg from "@/assets/suite.jpg";
import diningImg from "@/assets/dining.jpg";
import spaImg from "@/assets/spa.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maison Solène — A Five-Star Coastal Retreat" },
      { name: "description", content: "Maison Solène is an oceanfront five-star sanctuary of suites, fine dining, and bespoke spa rituals on a private cove." },
      { property: "og:title", content: "Maison Solène — A Five-Star Coastal Retreat" },
      { property: "og:description", content: "Oceanfront suites, Michelin-starred dining, and bespoke spa rituals on a private cove." },
      { property: "og:image", content: heroImg },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500&family=Inter:wght@300;400;500&display=swap" },
    ],
  }),
  component: Index,
});

function Nav() {
  return (
    <header className="absolute top-0 left-0 right-0 z-20">
      <div className="mx-auto max-w-7xl flex items-center justify-between px-6 lg:px-10 py-6">
        <a href="#" className="font-serif text-2xl tracking-wide text-foreground">
          Maison <span className="text-gold">Solène</span>
        </a>
        <nav className="hidden md:flex items-center gap-10 text-sm text-muted-foreground">
          <a href="#suites" className="hover:text-gold transition-colors">Suites</a>
          <a href="#dining" className="hover:text-gold transition-colors">Dining</a>
          <a href="#spa" className="hover:text-gold transition-colors">Spa</a>
          <a href="#contact" className="hover:text-gold transition-colors">Contact</a>
        </nav>
        <a href="#reserve" className="text-xs tracking-[0.25em] uppercase border border-gold/50 text-gold px-5 py-2.5 hover:bg-gold hover:text-primary-foreground transition-colors">
          Reserve
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      <img src={heroImg} alt="Maison Solène at golden hour" width={1920} height={1280} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/20 to-background" />
      <Nav />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 min-h-screen flex flex-col justify-end pb-24 pt-40">
        <p className="eyebrow mb-6">Est. 1924 · Côte d'Azur</p>
        <h1 className="text-display text-5xl sm:text-6xl md:text-8xl max-w-4xl">
          A quiet luxury,<br />
          <span className="italic text-gold-soft">written by the sea.</span>
        </h1>
        <p className="mt-8 max-w-xl text-muted-foreground leading-relaxed">
          Forty-two suites perched above a private cove. A century of considered hospitality, distilled into a single, unhurried stay.
        </p>
        <div className="mt-12 flex flex-wrap gap-4 items-center">
          <a href="#reserve" className="bg-gold text-primary-foreground px-8 py-4 text-xs tracking-[0.25em] uppercase hover:bg-gold-soft transition-colors">
            Plan your stay
          </a>
          <a href="#suites" className="text-foreground text-xs tracking-[0.25em] uppercase border-b border-gold/40 pb-1 hover:text-gold transition-colors">
            Discover the house
          </a>
        </div>
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="py-32 px-6 lg:px-10">
      <div className="mx-auto max-w-5xl text-center">
        <p className="eyebrow mb-8">The Maison</p>
        <h2 className="text-display text-4xl md:text-6xl leading-tight">
          Where the Mediterranean breathes slowly, and time keeps its own counsel.
        </h2>
        <div className="hairline w-24 mx-auto mt-12" />
        <p className="mt-12 text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Set into the cliffs of a forgotten cape, Maison Solène has welcomed writers, dignitaries and discreet romantics since the spring of 1924. Our craft is the rare art of remembering each guest, and forgetting nothing they did not wish remembered.
        </p>
      </div>
    </section>
  );
}

function Suites() {
  return (
    <section id="suites" className="py-24 px-6 lg:px-10 bg-card">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div className="relative">
          <img src={suiteImg} alt="Oceanfront suite" loading="lazy" width={1280} height={1600} className="w-full h-auto object-cover" />
          <div className="absolute -bottom-6 -right-6 hidden md:block border border-gold/40 bg-background px-6 py-4 text-xs tracking-[0.25em] uppercase text-gold">
            42 Suites · 12 Villas
          </div>
        </div>
        <div>
          <p className="eyebrow mb-6">The Suites</p>
          <h2 className="text-display text-4xl md:text-5xl mb-8">
            Rooms with a view of forever.
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-10">
            Each suite faces the open sea — a private terrace, a deep marble bath, linen drawn each morning, the soft murmur of the cove below. Interiors by Atelier Pinault, restored stone, brushed brass, the patina of a hundred summers.
          </p>
          <ul className="space-y-4">
            {[
              ["Junior Suite", "from €890"],
              ["Solène Suite", "from €1,420"],
              ["Cliffside Villa", "from €3,200"],
            ].map(([name, price]) => (
              <li key={name} className="flex items-baseline justify-between border-b border-border pb-4">
                <span className="font-serif text-xl">{name}</span>
                <span className="text-sm text-gold tracking-wider">{price}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Dining() {
  return (
    <section id="dining" className="py-24 px-6 lg:px-10">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div className="order-2 lg:order-1">
          <p className="eyebrow mb-6">Dining</p>
          <h2 className="text-display text-4xl md:text-5xl mb-8">
            Two stars. <span className="italic text-gold-soft">One horizon.</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Chef Camille Renaud composes a daily tasting menu drawn from the boats that moor below us at dawn and the kitchen garden tended on the south terrace. Wines from a cellar dug into the bedrock in 1931.
          </p>
          <div className="grid grid-cols-2 gap-8 mt-10">
            <div>
              <p className="font-serif text-3xl text-gold">★★</p>
              <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mt-2">Michelin Guide</p>
            </div>
            <div>
              <p className="font-serif text-3xl text-gold">9.6</p>
              <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mt-2">Gault & Millau</p>
            </div>
          </div>
        </div>
        <img src={diningImg} alt="The dining room at Maison Solène" loading="lazy" width={1280} height={1280} className="order-1 lg:order-2 w-full h-auto object-cover" />
      </div>
    </section>
  );
}

function Spa() {
  return (
    <section id="spa" className="relative py-32 px-6 lg:px-10 overflow-hidden">
      <img src={spaImg} alt="The hammam at Maison Solène" loading="lazy" width={1280} height={1280} className="absolute inset-0 w-full h-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40" />
      <div className="relative mx-auto max-w-3xl">
        <p className="eyebrow mb-6">The Spa</p>
        <h2 className="text-display text-4xl md:text-6xl mb-8">
          A hammam carved from the cliff itself.
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-10 max-w-xl">
          Six treatment chambers, a heated seawater pool, and rituals devised with the perfumers of Grasse. Reserved exclusively for residents of the house.
        </p>
        <a href="#reserve" className="text-foreground text-xs tracking-[0.25em] uppercase border-b border-gold/40 pb-1 hover:text-gold transition-colors">
          Explore rituals
        </a>
      </div>
    </section>
  );
}

function Testimonial() {
  return (
    <section className="py-32 px-6 lg:px-10 bg-card">
      <div className="mx-auto max-w-4xl text-center">
        <p className="font-serif text-3xl md:text-4xl italic leading-relaxed text-foreground">
          "There are hotels, and then there is Solène. One does not stay here so much as one is gently kept."
        </p>
        <div className="hairline w-16 mx-auto my-10" />
        <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground">
          Condé Nast Traveler · Gold List 2025
        </p>
      </div>
    </section>
  );
}

function Reserve() {
  return (
    <section id="reserve" className="py-32 px-6 lg:px-10">
      <div className="mx-auto max-w-3xl text-center">
        <p className="eyebrow mb-6">Reservations</p>
        <h2 className="text-display text-4xl md:text-6xl mb-10">
          The house is open.
        </h2>
        <form className="grid sm:grid-cols-3 gap-3 max-w-2xl mx-auto text-left">
          <label className="block">
            <span className="block text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">Arrive</span>
            <input type="date" className="w-full bg-secondary border border-border px-4 py-3 text-foreground focus:border-gold outline-none" />
          </label>
          <label className="block">
            <span className="block text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">Depart</span>
            <input type="date" className="w-full bg-secondary border border-border px-4 py-3 text-foreground focus:border-gold outline-none" />
          </label>
          <label className="block">
            <span className="block text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">Guests</span>
            <select className="w-full bg-secondary border border-border px-4 py-3 text-foreground focus:border-gold outline-none">
              <option>2 guests</option><option>1 guest</option><option>3 guests</option><option>4 guests</option>
            </select>
          </label>
          <button type="submit" className="sm:col-span-3 mt-4 bg-gold text-primary-foreground px-8 py-4 text-xs tracking-[0.25em] uppercase hover:bg-gold-soft transition-colors">
            Check availability
          </button>
        </form>
        <p className="mt-12 text-sm text-muted-foreground">
          Or speak with our concierge — <span className="text-gold">+33 4 93 00 00 00</span>
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="border-t border-border py-16 px-6 lg:px-10">
      <div className="mx-auto max-w-7xl grid md:grid-cols-4 gap-10 text-sm">
        <div>
          <p className="font-serif text-2xl">Maison <span className="text-gold">Solène</span></p>
          <p className="text-muted-foreground mt-4 leading-relaxed">
            Cap d'Antibes<br />06160 France
          </p>
        </div>
        <div>
          <p className="eyebrow mb-4">The House</p>
          <ul className="space-y-2 text-muted-foreground">
            <li>Suites</li><li>Villas</li><li>Private events</li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">Experience</p>
          <ul className="space-y-2 text-muted-foreground">
            <li>Dining</li><li>Spa</li><li>Sailing</li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">Contact</p>
          <ul className="space-y-2 text-muted-foreground">
            <li>+33 4 93 00 00 00</li><li>concierge@solene.fr</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-7xl mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between gap-4 text-xs text-muted-foreground">
        <p>© 2026 Maison Solène. All rights reserved.</p>
        <p className="tracking-[0.2em] uppercase">Leading Hotels of the World</p>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <main>
      <Hero />
      <Intro />
      <Suites />
      <Dining />
      <Spa />
      <Testimonial />
      <Reserve />
      <Footer />
    </main>
  );
}
