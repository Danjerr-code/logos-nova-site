'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Logo from '../components/Logo';
import { companySizes, questions, readinessFromScore } from '../../lib/assessment-questions';
import { inbox } from '../../lib/site';

function QuestionView({ questionIndex, onSelect, onBack }) {
  const question = questions[questionIndex];
  const [typewriterText, setTypewriterText] = useState('');
  const [typewriterDone, setTypewriterDone] = useState(false);
  const [optionsVisible, setOptionsVisible] = useState([false, false, false, false]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [hoveredOption, setHoveredOption] = useState(null);

  useEffect(() => {
    const full = question.question;
    let i = 0;
    const timer = setInterval(() => {
      i += 1;
      setTypewriterText(full.slice(0, i));
      if (i >= full.length) {
        clearInterval(timer);
        setTypewriterDone(true);
      }
    }, 30);
    return () => clearInterval(timer);
  }, [question]);

  useEffect(() => {
    if (!typewriterDone) return undefined;
    const timers = question.options.map((_, index) =>
      setTimeout(() => {
        setOptionsVisible((prev) => {
          const next = [...prev];
          next[index] = true;
          return next;
        });
      }, index * 100)
    );
    return () => timers.forEach(clearTimeout);
  }, [typewriterDone, question]);

  return (
    <>
      <p className="eyebrow mb-6">{question.category}</p>
      <h2 className="mb-8 min-h-24 text-[clamp(1.5rem,3.5vw,2.25rem)] font-semibold">
        {typewriterText}
        {!typewriterDone ? (
          <span className="text-gold" style={{ animation: 'blink 1s step-end infinite' }}>
            |
          </span>
        ) : null}
      </h2>
      <div>
        {question.options.map((option, index) => {
          const selected = selectedOption === index;
          const hovered = hoveredOption === index;
          return (
            <button
              key={option}
              type="button"
              onClick={() => {
                if (selectedOption !== null) return;
                setSelectedOption(index);
                onSelect(index);
              }}
              onMouseEnter={() => setHoveredOption(index)}
              onMouseLeave={() => setHoveredOption(null)}
              className="mb-3 block w-full max-w-[560px] px-6 py-4 text-left text-[15px]"
              style={{
                background: selected ? 'rgba(201,168,76,0.10)' : hovered ? 'rgba(201,168,76,0.06)' : 'rgba(13,24,41,0.8)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderLeft: selected || hovered ? '3px solid #c9a84c' : '3px solid transparent',
                color: selected || hovered ? '#ffffff' : '#c8cdd8',
                borderRadius: '4px',
                opacity: optionsVisible[index] ? 1 : 0,
                transform: optionsVisible[index] ? 'translateY(0)' : 'translateY(8px)',
                transition: 'opacity 0.2s ease, transform 0.2s ease, background 0.15s ease',
              }}
            >
              {option}
            </button>
          );
        })}
      </div>
      {questionIndex > 0 ? (
        <button type="button" className="mt-4 text-sm text-muted" onClick={onBack}>
          Back
        </button>
      ) : null}
    </>
  );
}

const bg = {
  minHeight: 'calc(100vh - 64px)',
  backgroundColor: '#080e1a',
  backgroundImage:
    'linear-gradient(rgba(201,168,76,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.03) 1px, transparent 1px)',
  backgroundSize: '60px 60px',
  display: 'flex',
  flexDirection: 'column',
};

export default function AssessmentPage() {
  const [step, setStep] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [userData, setUserData] = useState({ firstName: '', company: '', email: '', companySize: '' });
  const [results, setResults] = useState(null);
  const [source, setSource] = useState(null);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [leadNotice, setLeadNotice] = useState('');

  function handleOptionSelect(optionIndex) {
    const updated = [...answers];
    updated[currentQuestion] = { optionIndex };
    setAnswers(updated);

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion((value) => value + 1);
      } else {
        setStep(1);
      }
    }, 280);
  }

  async function handleSubmitUserData(event) {
    event.preventDefault();
    setError('');
    setFieldErrors({});
    setStep(2);

    try {
      const response = await fetch('/api/assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          answers: answers.map((answer) => answer.optionIndex),
          userData,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success) {
        setError(data.error || 'The assessment did not complete. Try again.');
        setFieldErrors(data.fields || {});
        setStep(1);
        return;
      }

      setResults(data.analysis);
      setSource(data.source);
      setStep(3);
      window.scrollTo(0, 0);

      const leadResponse = await fetch('/api/capture-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: userData.firstName,
          company: userData.company,
          email: userData.email,
          companySize: userData.companySize,
          score: data.analysis.score,
          topStrengths: data.analysis.top_strengths,
          criticalGaps: data.analysis.critical_gaps,
        }),
      });
      const lead = await leadResponse.json().catch(() => ({}));
      if (!leadResponse.ok || !lead.success) {
        setLeadNotice(`I could not email this to myself. If you want a follow-up, write to ${inbox}.`);
      } else if (lead.owner === 'sent') {
        const confirmation =
          lead.confirmation === 'sent' ? ' A short confirmation is on its way to your email.' : '';
        setLeadNotice(`I have a copy of this in my inbox.${confirmation}`);
      }
    } catch {
      setError('The assessment did not complete. Try again.');
      setStep(1);
    }
  }

  function resetAssessment() {
    setStep(0);
    setCurrentQuestion(0);
    setAnswers([]);
    setUserData({ firstName: '', company: '', email: '', companySize: '' });
    setResults(null);
    setSource(null);
    setError('');
    setFieldErrors({});
    setLeadNotice('');
  }

  if (step === 0) {
    const question = questions[currentQuestion];
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    return (
      <div style={bg}>
        <h1 className="sr-only">AI readiness assessment</h1>
        <div className="sticky top-16 z-40 bg-navy/95 px-5 pt-4 pb-3">
          <div className="mx-auto flex max-w-[680px] justify-between">
            <span className="eyebrow">{question.category}</span>
            <span className="eyebrow">
              Question {currentQuestion + 1} of {questions.length}
            </span>
          </div>
          <div className="mx-auto mt-2 h-0.5 max-w-[680px] bg-[#1a2235]">
            <div className="h-full bg-gold" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="flex flex-1 items-center py-10">
          <div className="mx-auto w-full max-w-[680px] px-5">
            <QuestionView
              key={currentQuestion}
              questionIndex={currentQuestion}
              onSelect={handleOptionSelect}
              onBack={() => setCurrentQuestion((value) => value - 1)}
            />
          </div>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div style={{ ...bg, justifyContent: 'center' }}>
        <div className="mx-auto w-full max-w-md px-5 py-16">
          <h1 className="text-4xl font-semibold">Your details</h1>
          <p className="mt-3 mb-8 text-muted">
            I use these to send you the note and to keep a copy for myself.
          </p>
          {error ? (
            <p role="alert" className="mb-4 text-sm text-[#f3c1c1]">
              {error}
            </p>
          ) : null}
          <form onSubmit={handleSubmitUserData} className="flex flex-col gap-4" noValidate>
            <label className="text-sm text-muted">
              Name
              <input
                className="field mt-2"
                required
                name="firstName"
                autoComplete="name"
                value={userData.firstName}
                onChange={(event) => setUserData({ ...userData, firstName: event.target.value })}
              />
              {fieldErrors.firstName ? <span className="field-error">{fieldErrors.firstName}</span> : null}
            </label>
            <label className="text-sm text-muted">
              Company
              <input
                className="field mt-2"
                required
                name="company"
                autoComplete="organization"
                value={userData.company}
                onChange={(event) => setUserData({ ...userData, company: event.target.value })}
              />
              {fieldErrors.company ? <span className="field-error">{fieldErrors.company}</span> : null}
            </label>
            <label className="text-sm text-muted">
              Work email
              <input
                className="field mt-2"
                required
                type="email"
                name="email"
                autoComplete="email"
                value={userData.email}
                onChange={(event) => setUserData({ ...userData, email: event.target.value })}
              />
              {fieldErrors.email ? <span className="field-error">{fieldErrors.email}</span> : null}
            </label>
            <label className="text-sm text-muted">
              Company size
              <select
                className="field mt-2"
                name="companySize"
                required
                value={userData.companySize}
                onChange={(event) => setUserData({ ...userData, companySize: event.target.value })}
              >
                <option value="">Choose a size</option>
                {companySizes.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
              {fieldErrors.companySize ? <span className="field-error">{fieldErrors.companySize}</span> : null}
            </label>
            <button className="btn btn-primary mt-2" type="submit">
              Get my report
            </button>
            <p className="text-sm text-muted">
              <Link href="/privacy" className="text-link">
                Privacy policy
              </Link>
            </p>
          </form>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div style={{ ...bg, alignItems: 'center', justifyContent: 'center' }}>
        <div className="text-center">
          <div className="mb-6 inline-block" style={{ animation: 'spin 3s linear infinite' }}>
            <Logo size={64} />
          </div>
          <p className="eyebrow">Reading your answers</p>
        </div>
      </div>
    );
  }

  const strengths = Array.isArray(results?.top_strengths) ? results.top_strengths : [];
  const gaps = Array.isArray(results?.critical_gaps) ? results.critical_gaps : [];
  const recommendations = Array.isArray(results?.priority_recommendations) ? results.priority_recommendations : [];

  if (!results) {
    return (
      <div style={{ ...bg, alignItems: 'center', justifyContent: 'center' }} className="px-5 text-center">
        <p className="mb-6 text-xl">The assessment did not complete.</p>
        <button type="button" className="btn btn-primary" onClick={resetAssessment}>
          Try again
        </button>
      </div>
    );
  }

  const readiness = readinessFromScore(results.score);

  return (
    <div style={bg}>
      <div className="mx-auto w-full max-w-[720px] px-5 py-16">
        <p className="eyebrow">Your result</p>
        <p className="mt-4 text-5xl font-semibold" style={{ color: readiness.color }}>
          {readiness.label}
        </p>
        <p className="mt-3">
          <span className="text-5xl font-semibold text-white">{results.score}</span>
          <span className="ml-2 text-xl text-muted">/ 40</span>
        </p>
        <p className="mt-6 text-2xl text-white">{results.headline}</p>
        {source === 'fallback' ? (
          <p className="mt-4 text-sm text-muted">
            This summary is calculated from your answers. A model-written note was not generated.
          </p>
        ) : null}

        <h2 className="eyebrow mt-12 mb-4">Strengths</h2>
        <ul className="plain-list">
          {strengths.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h2 className="eyebrow mt-10 mb-4">Critical gaps</h2>
        <ul className="plain-list">
          {gaps.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h2 className="eyebrow mt-10 mb-4">Priority recommendations</h2>
        <div>
          {recommendations.map((item, index) => (
            <div key={`${item.action}-${index}`} className="mb-6 border-l-[3px] border-gold pl-5">
              <p className="eyebrow">
                {String(index + 1).padStart(2, '0')} · {item.timeline}
                {item.impact ? ` · ${item.impact}` : ''}
              </p>
              <p className="mt-2 text-ink">{item.action}</p>
            </div>
          ))}
        </div>

        {results.logos_nova_note ? (
          <div className="mt-8 border border-gold/30 border-l-[3px] border-l-gold p-6">
            <p className="eyebrow mb-3">A note from Danjerr</p>
            <p className="text-ink">{results.logos_nova_note}</p>
          </div>
        ) : null}

        {leadNotice ? <p className="mt-6 text-sm text-muted">{leadNotice}</p> : null}

        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/contact" className="btn btn-primary">
            Contact Danjerr
          </Link>
          <button type="button" className="btn btn-ghost" onClick={resetAssessment}>
            Retake assessment
          </button>
        </div>
      </div>
    </div>
  );
}
