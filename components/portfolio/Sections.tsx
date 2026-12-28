'use client';

import { useState } from 'react';
import {
  CERTIFICATIONS,
  CREDENTIALS,
  EDUCATION,
  ME,
  SKILLS,
  STEP_ICON_PATHS,
  STEPS,
  WORK_GROUPS,
} from '@/lib/data';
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
        <p className="work-lede" data-fade="work-lede">
          Every repository on my GitHub that has something to show, sorted by what it is for — plus a
          few builds that live outside a repository.
        </p>

        {WORK_GROUPS.map((group, groupIndex) => (
          <div key={group.id} className="work-group">
            <div className="work-group__head" data-fade={`work-group-${groupIndex}`} data-work-group>
              <h3 className="work-group__title">{group.label}</h3>
              <span className="work-group__count">
                {group.items.length} {group.items.length === 1 ? 'project' : 'projects'}
              </span>
              <p className="work-group__note">{group.note}</p>
            </div>

            <div className="work-grid">
              {group.items.map((project) => {
                const primary = project.links[0];
                return (
                  <article key={project.id} className="work-card" data-card>
                    <span className="work-card__tape" aria-hidden="true" />
                    <a
                      className="work-card__visual"
                      href={primary.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={-1}
                      aria-hidden="true"
                    >
                      <WorkVisual id={project.id} />
                    </a>
                    <h4 className="work-card__title">
                      <a href={primary.href} target="_blank" rel="noopener noreferrer">
                        {project.name}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </h4>
                    <p className="work-card__line">{project.line}</p>
                    <ul className="work-card__tags" aria-label={`${project.name} stack`}>
                      {project.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                    <div className="work-card__links">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          className="work-card__link"
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.name}: ${link.label} (opens in a new tab)`}
                        >
                          {link.label}
                          <span className="work-card__arrow" aria-hidden="true">
                            ↗
                          </span>
                        </a>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function CredentialsSection() {
  return (
    <section id="credentials" className="section credentials" aria-labelledby="credentials-title">
      <div className="container">
        <p className="kicker" data-fade="credentials-kicker">
          {CREDENTIALS.kicker}
        </p>
        <Handwritten
          id="credentials-title"
          className="hand-heading"
          text={CREDENTIALS.heading}
          writeKey="credentials"
        />
        <p className="credentials__intro" data-fade="credentials-intro">
          {CREDENTIALS.intro}
        </p>

        <div className="credentials__block">
          <h3 className="kicker" data-fade="credentials-edu">
            Education
          </h3>
          <ol className="edu-list" data-fade="credentials-edu">
            {EDUCATION.map((item) => (
              <li key={item.id} className="edu-item">
                <p className="edu-item__period">{item.period}</p>
                <div className="edu-item__body">
                  <h4 className="edu-item__school">{item.school}</h4>
                  <p className="edu-item__credential">
                    {item.credential}
                    <span>{item.place}</span>
                  </p>
                  <p className="edu-item__note">{item.note}</p>
                  <ul className="edu-item__tags" aria-label="Highlights">
                    {item.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="credentials__block credentials__block--certs">
          <h3 className="kicker" data-fade="credentials-certs">
            Certifications
          </h3>
          <div className="cert-grid">
            {CERTIFICATIONS.map((cert) => (
              <article key={cert.id} className="cert-card" data-card>
                <div className="cert-card__head">
                  <span className="cert-card__issuer">{cert.issuer}</span>
                  <span className="cert-card__stamp">{cert.date}</span>
                </div>
                <h4 className="cert-card__title">{cert.name}</h4>
                <p className="cert-card__how">{cert.how}</p>
                {cert.verify ? (
                  <a
                    className="cert-card__verify"
                    href={cert.verify}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Verify ${cert.name} — ${cert.issuer} (opens in a new tab)`}
                  >
                    Verify certificate
                    <span className="cert-card__verify-arrow" aria-hidden="true">
                      ↗
                    </span>
                    <svg
                      className="cert-card__verify-line"
                      viewBox="0 0 64 8"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path pathLength={1} d="M2 5.4 C13 2.2 25 6.8 38 4.1 S 55 2.8 62 4.8" />
                    </svg>
                  </a>
                ) : null}
              </article>
            ))}
          </div>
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
