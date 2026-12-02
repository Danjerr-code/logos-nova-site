import ContactForm from '../components/ContactForm';
import { pageMeta, safeHttpUrl } from '../../lib/site';

export const metadata = pageMeta({
  title: 'Contact',
  description: 'Contact Danjerr Presson at Logos Nova LLC in Austin about AI for finance and operations.',
  path: '/contact',
});

export default function ContactPage() {
  const calendarUrl = safeHttpUrl(process.env.NEXT_PUBLIC_CALENDAR_URL);

  return (
    <article className="page">
      <div className="wrap grid gap-12 md:grid-cols-[minmax(0,1.3fr)_minmax(240px,0.7fr)]">
        <div>
          <p className="eyebrow">Contact</p>
          <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.5rem)] font-semibold">Send a message</h1>
          <p className="lede mt-5 mb-8">
            Send the process, where the numbers live, and what has to hold up. Hiring managers and referrers can use the same form.
          </p>
          <ContactForm calendarUrl={calendarUrl} />
        </div>
        <aside className="border-t border-white/10 pt-8 md:border-t-0 md:border-l md:pt-16 md:pl-10">
          <p className="text-ink">I read every message.</p>
          <p className="mt-4">
            <a className="text-link" href="mailto:danjerr@logosnova.com">
              danjerr@logosnova.com
            </a>
          </p>
          <p className="mt-2 text-sm text-muted">Austin, Texas</p>
          {calendarUrl ? (
            <p className="mt-6 text-sm text-muted">
              A calendar link is available next to the form.
            </p>
          ) : null}
        </aside>
      </div>
    </article>
  );
}
