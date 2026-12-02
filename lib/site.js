export const siteUrl = 'https://www.logosnova.com';
export const siteName = 'Logos Nova';
export const inbox = 'danjerr@logosnova.com';
export const sbaProfile = 'https://search.certifications.sba.gov/profile/QQNAYG2H7673/1ACY0';
export const uei = 'QQNAYG2H7673';
export const cage = '1ACY0';
export const notifyFrom = 'Logos Nova <notifications@logosnova.com>';
export const confirmFrom = 'Danjerr Presson <danjerr@logosnova.com>';

export function safeHttpUrl(value) {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  try {
    const url = new URL(trimmed);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function pageMeta({ title, description, path }) {
  const shareTitle = typeof title === 'string' ? `${title} | ${siteName}` : title.absolute;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: shareTitle,
      description,
      url: path,
      siteName,
      type: 'website',
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: shareTitle,
      description,
    },
  };
}

export function structuredData(linkedin) {
  const personId = `${siteUrl}/#danjerr-presson`;
  const orgId = `${siteUrl}/#logos-nova`;
  const address = {
    '@type': 'PostalAddress',
    addressLocality: 'Austin',
    addressRegion: 'TX',
    addressCountry: 'US',
  };

  const person = {
    '@type': 'Person',
    '@id': personId,
    name: 'Danjerr Presson',
    jobTitle: 'Managing Member',
    url: siteUrl,
    email: inbox,
    worksFor: { '@id': orgId },
    address,
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: 'Cornell University',
    },
    description:
      'U.S. Marine Corps 2011 to 2017, honorable discharge. Cornell MBA in Corporate Finance, 2024. Former Johnson & Johnson Finance Manager on a $40B divestiture. Deploys AI for finance and operations.',
    hasCredential: [
      'MBA, Corporate Finance, Cornell University, 2024',
      'PMP (Project Management Professional)',
      'Lean Six Sigma Black Belt',
      'Certified ScrumMaster',
      'Google Advanced Data Analytics',
      'UPenn AI for Business',
    ].map((name) => ({
      '@type': 'EducationalOccupationalCredential',
      name,
    })),
  };

  if (linkedin) person.sameAs = [linkedin];

  const organization = {
    '@type': 'Organization',
    '@id': orgId,
    name: 'Logos Nova LLC',
    url: siteUrl,
    email: inbox,
    address,
    identifier: [
      { '@type': 'PropertyValue', name: 'UEI', value: 'QQNAYG2H7673' },
      { '@type': 'PropertyValue', name: 'CAGE', value: '1ACY0' },
    ],
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [organization, person],
  };
}
