import { pageMeta } from '../../lib/site';

export const metadata = pageMeta({
  title: 'Privacy Policy',
  description: 'How Logos Nova LLC collects and uses names, emails, and assessment answers.',
  path: '/privacy',
});

export default function PrivacyPage() {
  const section = { maxWidth: '760px', margin: '0 auto', padding: '120px 24px 80px' };
  const heading = {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '28px',
    color: '#ffffff',
    marginTop: '36px',
    marginBottom: '12px',
  };
  const text = { color: '#c8cdd8', fontSize: '16px', lineHeight: 1.7, marginBottom: '12px' };

  return (
    <article style={section}>
      <p style={{ fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#c9a84c', marginBottom: '16px' }}>
        Privacy
      </p>
      <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(36px, 5vw, 56px)', color: '#ffffff' }}>
        Privacy policy
      </h1>
      <p style={{ ...text, marginTop: '24px' }}>Current as of December 2, 2026.</p>
      <p style={text}>
        Logos Nova LLC is operated by Danjerr Presson, Managing Member, in Austin, Texas. This page covers the contact form and the AI readiness assessment on logosnova.com.
      </p>
      <h2 style={heading}>What I collect</h2>
      <p style={text}>Contact form: name, email address, message, and company if you include it.</p>
      <p style={text}>Assessment: name, email address, company, company size, and your answers.</p>
      <p style={text}>
        The contact form has a hidden field meant to catch automated submissions. Leave it blank. It is not used for anything else.
      </p>
      <h2 style={heading}>How I use it</h2>
      <p style={text}>I use the contact form to read your message and reply.</p>
      <p style={text}>
        I use the assessment to show you a report and to email myself a copy so I can follow up. When an Anthropic API key is configured, your answers, company name, and company size are sent to Anthropic to write that note. When it is not, the note is calculated on this server from your score and is not sent to Anthropic.
      </p>
      <h2 style={heading}>Email</h2>
      <p style={text}>
        Messages go through Resend to danjerr@logosnova.com, from notifications@logosnova.com. If you finish the assessment, I may also send a short confirmation to the address you entered. That confirmation is a fixed message. It does not include your name, company, answers, or anything else you typed.
      </p>
      <p style={text}>I do not send marketing mail from this site.</p>
      <h2 style={heading}>What I do not do</h2>
      <p style={text}>I do not sell personal information. This site does not use advertising cookies, and it does not keep a separate marketing database. The record of your message is the email I receive.</p>
      <p style={text}>
        The site limits how often a network address can submit a form. That limit is held in server memory for a short window and is not stored as a profile.
      </p>
      <h2 style={heading}>How long I keep it</h2>
      <p style={text}>I keep the email as long as I need it for the conversation you started, and then I delete it.</p>
      <h2 style={heading}>Who else processes it</h2>
      <p style={text}>Vercel hosts the site. Resend delivers the email. Anthropic processes assessment answers only when the model is configured, under their terms.</p>
      <h2 style={heading}>Contact</h2>
      <p style={text}>
        Danjerr Presson
        <br />
        Logos Nova LLC
        <br />
        Austin, Texas
        <br />
        <a href="mailto:danjerr@logosnova.com" style={{ color: '#c9a84c' }}>danjerr@logosnova.com</a>
      </p>
      <p style={text}>This site is not directed at children.</p>
    </article>
  );
}
