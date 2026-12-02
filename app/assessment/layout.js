import { pageMeta } from '../../lib/site';

export const metadata = pageMeta({
  title: 'AI Readiness Assessment',
  description:
    'Ten questions on data, process, leadership, and technical readiness. You get a score, strengths, gaps, and a short note.',
  path: '/assessment',
});

export default function AssessmentLayout({ children }) {
  return children;
}
