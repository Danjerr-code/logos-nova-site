import { pageMeta } from '../../lib/site';

export const metadata = pageMeta({
  title: 'Privacy Policy',
  description: 'How Logos Nova LLC collects and uses names, emails, and assessment answers.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <article className="page">
      <div className="wrap">
        <p className="eyebrow">Privacy</p>
        <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.5rem)] font-semibold">Privacy policy</h1>
        <div className="prose mt-8">
          <p>Current as of December 2, 2026.</p>
          <p>
            Logos Nova LLC is operated by Danjerr Presson, Managing Member, in Austin, Texas. This page covers the contact form and the AI readiness assessment on logosnova.com.
          </p>

          <h2 className="text-2xl">What I collect</h2>
          <p>Contact form: name, email address, message, and company if you include it.</p>
          <p>Assessment: name, email address, company, company size, and your answers.</p>
          <p>
            The contact form has a hidden field meant to catch automated submissions. Leave it blank. It is not used for anything else.
          </p>

          <h2 className="text-2xl">How I use it</h2>
          <p>I use the contact form to read your message and reply.</p>
          <p>
            I use the assessment to show you a report and to email myself a copy so I can follow up. When an Anthropic API key is configured, your answers, company name, and company size are sent to Anthropic to write that note. When it is not, the note is calculated on this server from your score and is not sent to Anthropic.
          </p>

          <h2 className="text-2xl">Email</h2>
          <p>
            Messages go through Resend to danjerr@logosnova.com, from notifications@logosnova.com. If you finish the assessment, I may also send a short confirmation to the address you entered. That confirmation is a fixed message. It does not include your name, company, answers, or anything else you typed.
          </p>
          <p>I do not send marketing mail from this site.</p>

          <h2 className="text-2xl">What I do not do</h2>
          <p>I do not sell personal information. This site does not use advertising cookies, and it does not keep a separate marketing database. The record of your message is the email I receive.</p>
          <p>
            The site limits how often a network address can submit a form. That limit is held in server memory for a short window and is not stored as a profile.
          </p>

          <h2 className="text-2xl">How long I keep it</h2>
          <p>
            I keep the email as long as I need it for the conversation you started, and then I delete it.
          </p>

          <h2 className="text-2xl">Who else processes it</h2>
          <p>Vercel hosts the site. Resend delivers the email. Anthropic processes assessment answers only when the model is configured, under their terms.</p>

          <h2 className="text-2xl">Contact</h2>
          <p>
            Danjerr Presson
            <br />
            Logos Nova LLC
            <br />
            Austin, Texas
            <br />
            <a className="text-link" href="mailto:danjerr@logosnova.com">
              danjerr@logosnova.com
            </a>
          </p>
          <p>This site is not directed at children.</p>
        </div>
      </div>
    </article>
  );
}
