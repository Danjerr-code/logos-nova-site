import Link from 'next/link';
import { pageMeta } from '../../lib/site';

export const metadata = pageMeta({
  title: 'Services',
  description:
    'AI readiness and workflow design, AI-enabled finance and operations, and a small agent workflow with roles, tickets, and guardrails.',
  path: '/services',
});

const services = [
  {
    id: 'readiness',
    num: '01',
    name: 'AI readiness and workflow design',
    text: 'I look at how a finance or operations process actually runs: where the numbers live, who touches them, and which steps repeat. You get a written plan that says what to automate, what to leave with a person, and the order to do the work.',
  },
  {
    id: 'finance',
    num: '02',
    name: 'AI-enabled finance and operations',
    text: 'I implement the workflow with you. That covers reporting, close support, reconciliations, and the handoff between Excel, Tableau or Power BI, and a financial model. Where an agent helps, it works inside a defined role. A person stays accountable for the number.',
  },
  {
    id: 'agents',
    num: '03',
    name: 'A small agent workflow',
    text: 'I help a finance or operations group stand up a small agent workflow the way I run my own practice: named roles, a ticket for each piece of work, and guardrails on what the agent is allowed to change. This is an operating design. It is not a promise to replace people.',
  },
];

export default function ServicesPage() {
  return (
    <article className="page">
      <div className="wrap">
        <p className="eyebrow">Services</p>
        <h1 className="mt-3 max-w-3xl text-[clamp(2.2rem,5vw,3.5rem)] font-semibold">
          What I do
        </h1>
        <p className="lede mt-6">
          Three kinds of work. No rate card. If a job sits outside this list, I will say so.
        </p>

        <div className="mt-12 grid gap-6">
          {services.map((service) => (
            <section key={service.id} id={service.id} className="card">
              <p className="eyebrow">{service.num}</p>
              <h2 className="mt-4 text-2xl">{service.name}</h2>
              <p className="mt-3 max-w-3xl text-ink">{service.text}</p>
            </section>
          ))}
        </div>

        <div className="mt-14 max-w-xl">
          <h2 className="text-2xl">Start with a note</h2>
          <p className="mt-3 text-muted">
            Tell me the process, the system the numbers live in, and what has to hold up.
          </p>
          <Link href="/contact" className="btn btn-primary mt-6">
            Send a message
          </Link>
        </div>
      </div>
    </article>
  );
}
