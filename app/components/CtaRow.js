import Link from 'next/link';
import { safeHttpUrl } from '../../lib/site';

export default function CtaRow() {
  const linkedin = safeHttpUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL);
  const calendar = safeHttpUrl(process.env.NEXT_PUBLIC_CALENDAR_URL);

  return (
    <div className="flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center">
      <Link href="/contact" className="btn btn-primary">
        Send a message
      </Link>
      {linkedin ? (
        <a className="text-link text-sm" href={linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
      ) : (
        <span className="text-sm text-gold">LinkedIn (TODO URL)</span>
      )}
      {calendar ? (
        <a className="text-link text-sm" href={calendar} target="_blank" rel="noopener noreferrer">
          Calendar
        </a>
      ) : null}
    </div>
  );
}
