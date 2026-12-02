import Link from 'next/link';
import { pageMeta } from '../../lib/site';

export const metadata = pageMeta({
  title: 'Work',
  description:
    'An operating case study of the multi-agent organization Danjerr Presson runs in his own practice. Not a client engagement.',
  path: '/work',
});

const todos = [
  ['Products in production', 'TODO'],
  ['Agents in the organization', 'TODO'],
  ['Tickets completed', 'TODO'],
  ['Typical cycle time', 'TODO'],
  ['Names of the live products to list', 'TODO'],
];

export default function WorkPage() {
  return (
    <article className="page">
      <div className="wrap">
        <p className="eyebrow">Work</p>
        <h1 className="mt-3 max-w-3xl text-[clamp(2.2rem,5vw,3.5rem)] font-semibold">
          The agent organization I run
        </h1>
        <p className="mt-5 max-w-2xl border-l-2 border-gold pl-4 text-ink">
          This is my own practice, not a client engagement. Johnson & Johnson, listed on About, is prior employment.
        </p>
        <div className="prose mt-10">
          <h2 className="text-2xl">Problem</h2>
          <p>
            I ship software with AI agents. An agent that can edit files and call tools will do the wrong work unless someone assigns the role, tracks the task, and sets a limit. That is the problem this organization is built to solve.
          </p>

          <h2 className="text-2xl">How it is built</h2>
          <p>
            I design and run a multi-agent organization on Claude Code. Each agent has a defined role. Work moves through a ticketing workflow, so each task has an owner and a record. Guardrails limit what an agent is allowed to do.
          </p>

          <h2 className="text-2xl">What it has shipped</h2>
          <p>
            The organization has shipped several live web products. I am not listing names or counts on this page until I can take them from the operating record.
          </p>
        </div>

        <section className="todo mt-10 max-w-xl" aria-label="Operating numbers still to be filled in">
          <h2 className="text-xl">Operating numbers</h2>
          <p className="mt-3 text-sm text-ink">
            These lines are placeholders. I will replace them with figures from the operating record. They are not estimates.
          </p>
          <dl className="mt-5">
            {todos.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="prose mt-10">
          <h2 className="text-2xl">What I have learned</h2>
          <p>
            TODO: Danjerr, write the lesson you want a hiring manager to remember. Keep it specific. Do not add numbers unless they come from the operating record.
          </p>
          <p>
            Until that note is written, the claim on this page is the one above: defined roles, a ticketing workflow, guardrails, and several live web products shipped.
          </p>
        </div>

        <Link href="/contact" className="btn btn-primary mt-10">
          Send a message
        </Link>
      </div>
    </article>
  );
}
