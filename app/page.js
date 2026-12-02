import Link from 'next/link';
import GeometricBg from './components/GeometricBg';
import SupernovaCanvas from './components/SupernovaCanvas';
import CtaRow from './components/CtaRow';
import { approach, faqs, hero, problems, services } from '../lib/copy';
import { pageMeta, sbaProfile } from '../lib/site';

export const metadata = pageMeta({
  title: { absolute: 'AI that holds up in finance and operations | Logos Nova' },
  description: hero.subhead,
  path: '/',
});

const proof = [
  { label: 'United States Marine Corps' },
  { label: 'Cornell MBA' },
  { label: 'Prior employment: Johnson & Johnson finance manager on a $40 billion divestiture' },
  { label: 'SBA-certified SDVOSB', href: sbaProfile },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <GeometricBg />
        <div className="hero-pad wrap relative z-10 flex flex-col items-start gap-10 md:flex-row md:items-center">
          <div className="min-w-0 flex-1">
            <p className="eyebrow mb-4">Logos Nova</p>
            <h1 className="max-w-3xl text-[clamp(2.1rem,5vw,3.75rem)] font-semibold tracking-[-0.03em]">
              {hero.headline}
            </h1>
            <p className="lede mt-6">{hero.subhead}</p>
            <div className="mt-8">
              <CtaRow />
            </div>
          </div>
          <div className="hidden w-full max-w-[380px] shrink-0 md:block">
            <SupernovaCanvas />
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-navy-2" aria-label="Record">
        <ul className="wrap grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {proof.map((item) => (
            <li key={item.label} className="text-sm text-ink">
              {item.href ? (
                <a className="text-link" href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.label}
                </a>
              ) : (
                item.label
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="py-20" id="problem">
        <div className="wrap">
          <p className="eyebrow">The problem</p>
          <h2 className="mt-3 max-w-2xl text-3xl md:text-4xl">A pilot is not a close.</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {problems.map((item) => (
              <article key={item.title} className="border-t border-gold/40 pt-5">
                <h3 className="text-lg">{item.title}</h3>
                <p className="mt-3 text-sm text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-navy-2 py-20" id="approach">
        <div className="wrap">
          <p className="eyebrow">Approach</p>
          <h2 className="mt-3 max-w-2xl text-3xl md:text-4xl">How a pilot becomes the work.</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {approach.map((step) => (
              <li key={step.num}>
                <p className="eyebrow">{step.num}</p>
                <h3 className="mt-3 text-xl">{step.title}</h3>
                <p className="mt-3 text-sm text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20" id="work">
        <div className="wrap max-w-3xl">
          <p className="eyebrow">Work</p>
          <h2 className="mt-3 text-3xl md:text-4xl">My own practice, not a client engagement.</h2>
          <p className="lede mt-5">
            I design and run a multi-agent organization: Claude Code agents with defined roles, a ticketing workflow, and guardrails. It has shipped several live web products. Counts and names stay blank on the case study until I can take them from the operating record.
          </p>
          <Link href="/work" className="text-link mt-6 inline-block text-sm">
            Read the operating case study
          </Link>
        </div>
      </section>

      <section className="border-t border-white/10 py-20" id="about">
        <div className="wrap max-w-3xl">
          <p className="eyebrow">About</p>
          <h2 className="mt-3 text-3xl md:text-4xl">Logos Nova is the practice of Danjerr Presson.</h2>
          <p className="lede mt-5">
            One person, in Austin. United States Marine Corps, Cornell MBA, and prior employment as a Johnson & Johnson finance manager. The full record, credentials, and a headshot placeholder are on the About page.
          </p>
          <Link href="/about" className="text-link mt-6 inline-block text-sm">
            Read the record
          </Link>
        </div>
      </section>

      <section className="border-t border-white/10 bg-navy-2 py-20" id="services">
        <div className="wrap">
          <p className="eyebrow">Services</p>
          <h2 className="mt-3 max-w-xl text-3xl md:text-4xl">Finance, operations, and the adoption work around them.</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <Link key={service.href} href={service.href} className="card block hover:border-gold/40">
                <h3 className="text-lg">{service.title}</h3>
                <p className="mt-3 text-sm text-muted">{service.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20" id="faq">
        <div className="wrap max-w-3xl">
          <p className="eyebrow">FAQ</p>
          <h2 className="mt-3 text-3xl md:text-4xl">Direct answers.</h2>
          <div className="faq mt-8">
            {faqs.map((item) => (
              <details key={item.q} className="border-t border-white/10 py-4">
                <summary className="cursor-pointer font-display text-lg text-white">{item.q}</summary>
                <p className="mt-3 text-sm text-muted">
                  {item.a}{' '}
                  {item.href ? (
                    <Link href={item.href} className="text-link">
                      {item.hrefLabel}
                    </Link>
                  ) : null}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 py-20">
        <div className="wrap max-w-3xl">
          <h2 className="text-3xl md:text-4xl">Start with the work.</h2>
          <p className="lede mt-4">
            Send the process, where the numbers live, and what has to hold up.
          </p>
          <div className="mt-8">
            <CtaRow />
          </div>
        </div>
      </section>
    </>
  );
}
