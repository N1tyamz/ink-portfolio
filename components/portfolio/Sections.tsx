'use client';

import { useState } from 'react';
import { ME, SKILLS, STEP_ICON_PATHS, STEPS, WORK } from '@/lib/data';
import { Handwritten } from './Handwritten';
import { WaxSeal } from './Props';
import { WorkVisual } from './WorkVisual';

export function AboutSection() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <p className="kicker" data-fade="about-kicker">
          About me
        </p>
        <Handwritten id="about-title" className="hand-heading" text={ME.aboutHeading} writeKey="about" />
        <p className="about-copy" data-fade="about-copy">
          {ME.about}
        </p>
        <ul className="skills" data-fade="about-pills" aria-label="Skills">
          {SKILLS.map((skill) => (
            <li key={skill} className="skill">
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section id="process" className="section" aria-labelledby="process-title">
      <div className="container">
        <p className="kicker" data-fade="process-kicker">
          How I build
        </p>
        <Handwritten id="process-title" className="hand-heading" text="Discover, architect, build, launch." writeKey="process" />

        <ol className="steps">
          {STEPS.map((step, i) => (
            <li key={step.title} className={`step${i % 2 === 1 ? ' step--flip' : ''}`}>
              <div className="step__num" data-step-num={i} aria-hidden="true">
                {i + 1}
              </div>

              <div className="step__body">
                <Handwritten as="h3" className="step__title" text={step.title} writeKey={`step-${i}`} />
                <p className="step__desc" data-fade={`step-desc-${i}`}>
                  {step.line}
                </p>
              </div>

              <div className="step__icon" data-icon-box={i} aria-hidden="true">
                <svg viewBox="0 0 70 60" className="icon-fallback" focusable="false">
                  {STEP_ICON_PATHS[step.icon].map((d, k) => (
                    <path key={k} d={d} />
                  ))}
                </svg>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function WorkSection() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container container--wide">
        <p className="kicker" data-fade="work-kicker">
          Selected work
        </p>
        <Handwritten id="work-title" className="hand-heading" text="Things I've built." writeKey="work" />

        <div className="work-grid">
          {WORK.map((project) => (
            <a
              key={project.id}
              className="work-card"
              data-card
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="work-card__tape" aria-hidden="true" />
              <span className="work-card__visual" aria-hidden="true">
                <WorkVisual id={project.id} />
              </span>
              <h3 className="work-card__title">{project.name}</h3>
              <p className="work-card__line">{project.line}</p>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ME.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${ME.email}`;
    }
  };

  return (
    <section id="contact" className="section contact" data-contact-section aria-labelledby="contact-title">
      <div className="container container--narrow">
        <p className="kicker" data-fade="contact-kicker">
          Contact
        </p>
        <Handwritten
          id="contact-title"
          className="hand-heading contact__heading"
          text="Let's build something resilient together."
          writeKey="contact"
        />

        <div className="contact__cta">
          <a
            className="btn btn--solid"
            data-contact-btn
            href={`mailto:${ME.email}?subject=Hi%20Nityam%20%F0%9F%91%8B`}
          >
            say hi to nityam ↗
          </a>
        </div>

        <div className="contact__links">
          <button
            type="button"
            className="contact__email"
            onClick={copyEmail}
            title="Copy email address"
          >
            <span>{ME.email}</span>
            <span className="sr-only"> — copy email address</span>
            <span className={`contact__email-note${copied ? ' show' : ''}`} aria-live="polite">
              {copied ? 'copied!' : ''}
            </span>
          </button>
          <a className="contact__gh" href={ME.github} target="_blank" rel="noopener noreferrer">
            {ME.githubHandle} ↗
          </a>
        </div>

        <WaxSeal />
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <span>{'© Nityam Jain · written by hand'}</span>
      <span>{'scroll back up, the pen rewinds ↑'}</span>
    </footer>
  );
}
