export const questions = [
  {
    category: 'Data Infrastructure',
    question: 'How is your operational data currently stored?',
    options: [
      'Spreadsheets and manual files',
      'Mixed systems with limited integration',
      'Centralized database',
      'Cloud platform with integrated systems',
    ],
  },
  {
    category: 'Data Infrastructure',
    question: 'What percentage of your key data fields are consistently populated?',
    options: ['Less than 50%', '50-70%', '70-90%', 'Over 90%'],
  },
  {
    category: 'Data Infrastructure',
    question: 'Do you have documented data definitions and ownership for your core datasets?',
    options: [
      'No documentation exists',
      'Partial documentation',
      'Mostly documented',
      'Fully documented with clear ownership',
    ],
  },
  {
    category: 'Process Maturity',
    question: 'What percentage of your core business processes are formally documented?',
    options: ['Less than 25%', '25-50%', '50-75%', 'Over 75%'],
  },
  {
    category: 'Process Maturity',
    question: 'How do your teams currently handle repetitive data-heavy tasks?',
    options: [
      'Fully manual',
      'Mostly manual with some basic tools',
      'Mix of manual and automated',
      'Mostly automated',
    ],
  },
  {
    category: 'Process Maturity',
    question: 'How quickly can your organization implement a new technology or process change?',
    options: ['Over 12 months', '6-12 months', '3-6 months', 'Under 3 months'],
  },
  {
    category: 'Leadership and Strategy',
    question: 'Does your organization have a defined AI or digital transformation strategy?',
    options: [
      'No strategy exists',
      'Informal discussions only',
      'Strategy in development',
      'Defined and funded strategy',
    ],
  },
  {
    category: 'Leadership and Strategy',
    question: 'How would you describe leadership attitude toward AI adoption?',
    options: [
      'Resistant or unaware',
      'Cautious but open',
      'Supportive',
      'Actively championing AI initiatives',
    ],
  },
  {
    category: 'Technical Readiness',
    question: 'What is your current cloud infrastructure situation?',
    options: [
      'On-premise only',
      'Hybrid with limited cloud',
      'Significant cloud presence',
      'Cloud-first architecture',
    ],
  },
  {
    category: 'Technical Readiness',
    question: 'Do you have technical staff capable of supporting AI implementation?',
    options: [
      'No technical staff',
      'Limited capability',
      'Moderate capability',
      'Strong internal capability',
    ],
  },
];

export const companySizes = ['1-10', '11-50', '51-200', '201-500', '500+'];

export function readinessFromScore(score) {
  if (score <= 19) return { label: 'Early Stage', color: '#ef4444' };
  if (score <= 27) return { label: 'Developing', color: '#f97316' };
  if (score <= 34) return { label: 'Advancing', color: '#eab308' };
  return { label: 'AI-Ready', color: '#22c55e' };
}
