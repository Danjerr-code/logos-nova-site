import { pageMeta } from '../../lib/site';

export const metadata = pageMeta({
  title: 'Services',
  description: 'Enterprise-grade AI consulting for federal and commercial clients.',
  path: '/services',
});

export default function ServicesLayout({ children }) {
  return children;
}
