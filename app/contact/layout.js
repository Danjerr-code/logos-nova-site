import { pageMeta } from '../../lib/site';

export const metadata = pageMeta({
  title: 'Contact',
  description: 'Federal and commercial engagements welcome. SDVOSB set-aside opportunities prioritized.',
  path: '/contact',
});

export default function ContactLayout({ children }) {
  return children;
}
