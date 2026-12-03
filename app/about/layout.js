import { pageMeta } from '../../lib/site';

export const metadata = pageMeta({
  title: 'About',
  description: 'Founded by a Marine Corps veteran and Cornell MBA with Fortune 50 management experience.',
  path: '/about',
});

export default function AboutLayout({ children }) {
  return children;
}
