import fs from 'node:fs';
import path from 'node:path';
import Image from 'next/image';
import Link from 'next/link';
import { pageMeta, safeHttpUrl, sbaProfile } from '../../lib/site';

export const metadata = pageMeta({
  title: 'About',
  description:
    'Danjerr Presson is Managing Member of Logos Nova LLC in Austin. Marine Corps 2011 to 2017, Cornell MBA 2024, former Johnson & Johnson finance manager.',
  path: '/about',
});

const record = [
  'U.S. Marine Corps, 2011 to 2017, honorable discharge.',
  'Cornell MBA in Corporate Finance, 2024. President of the Graduate Student Veteran Association.',
  'Prior employment: Finance Manager at Johnson & Johnson, supporting a $40 billion divestiture.',
];

const credentials = [
  'PMP (Project Management Professional)',
  'Lean Six Sigma Black Belt',
  'Certified ScrumMaster',
  'Google Advanced Data Analytics',
  'UPenn AI for Business',
];

function findHeadshot() {
  const candidates = ['headshot.jpg', 'headshot.jpeg', 'headshot.png', 'headshot.webp'];
  for (const name of candidates) {
    if (fs.existsSync(path.join(process.cwd(), 'public', name))) return `/${name}`;
  }
  return null;
}

export default function AboutPage() {
  // TODO(danjerr): add public/headshot.jpg (png or webp also work) and set NEXT_PUBLIC_LINKEDIN_URL.
  const headshot = findHeadshot();
  const linkedin = safeHttpUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL);

  return (
    <article className="page">
      <div className="wrap">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">About</p>
            <h1 className="mt-3 text-[clamp(2.4rem,6vw,4rem)] font-semibold">Danjerr Presson</h1>
            <p className="mt-3 text-ink">Managing Member, Logos Nova LLC. Austin, Texas.</p>
          </div>
          <div>
            {headshot ? (
              <Image src={headshot} alt="Danjerr Presson" width={160} height={160} className="headshot" />
            ) : (
              <div>
                <div className="headshot-fallback" role="img" aria-label="Headshot not on file">
                  DP
                </div>
                <p className="mt-2 text-xs tracking-wide text-muted uppercase">Photo not on file</p>
              </div>
            )}
          </div>
        </div>

        <div className="prose mt-12">
          <p>
            Logos Nova is my practice. I deploy AI in finance and operations, and I run a multi-agent organization that ships my own software. The Work page is that system. It is not a client engagement.
          </p>
          <p>I am open to operator and AI-deployment roles.</p>

          <h2 className="text-2xl">Record</h2>
          <ul className="plain-list">
            {record.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h2 className="text-2xl">Tools</h2>
          <p>Excel, Tableau, Power BI, and financial modeling.</p>

          <h2 className="text-2xl">Credentials</h2>
          <ul className="plain-list">
            {credentials.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          {linkedin ? (
            <p>
              <a className="text-link" href={linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </p>
          ) : (
            <p className="text-sm text-gold">LinkedIn (TODO URL)</p>
          )}

          <h2 className="text-2xl">A secondary credential</h2>
          <p>
            Logos Nova LLC holds active SBA certifications as a Service-Disabled Veteran-Owned Small Business (SDVOSB) and a Veteran-Owned Small Business (VOSB), from May 7, 2026 to May 7, 2029. UEI QQNAYG2H7673. CAGE 1ACY0.
          </p>
          <p>
            <a
              className="text-link"
              href={sbaProfile}
              target="_blank"
              rel="noopener noreferrer"
            >
              SBA certification profile
            </a>
          </p>
          <p>The work I am taking is finance, operations, and AI deployment.</p>
        </div>

        <Link href="/contact" className="btn btn-primary mt-10">
          Send a message
        </Link>
      </div>
    </article>
  );
}
