import { pageMeta } from '../../lib/site';

export const metadata = pageMeta({
  title: 'AI Readiness Assessment',
  description:
    '10 questions. Instant analysis. Personalized recommendations from an AI consultant trained on federal and commercial implementation patterns.',
  path: '/assessment',
});

export default function AssessmentLayout({ children }) {
  return children;
}
