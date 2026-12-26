import { ME } from '@/lib/data';
import { InkBottle } from './Props';

const GREETING = "hi, i'm nityam";
const [headlineStart, headlineEnd] = ME.headline.split('resilient');

function PencilGlyph() {
  return (
    <svg className="hint-pencil" viewBox="0 0 18 18" aria-hidden="true" focusable="false">
      <path d="M3 15 L4.2 11.2 L12.4 3 L15 5.6 L6.8 13.8 Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M10.6 4.8 L13.2 7.4 M4.2 11.2 L6.8 13.8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

interface HeroProps {
  hasDoodle: boolean;
  onClearDoodle: () => void;
}

export function Hero({ hasDoodle, onClearDoodle }: HeroProps) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <canvas className="hero__canvas-doodle" data-doodle-canvas aria-hidden="true" />

      <div className="hero__content">
        <p className="hero__greet" data-greeting aria-hidden="true">
          {Array.from(GREETING).map((ch, i) => (
            <span key={i} className="greet-char" data-greet-char>
              {ch}
            </span>
          ))}
        </p>

        <div className="hero__portfolio">
          <canvas
            className="hero__portfolio-canvas"
            data-portfolio-canvas
            role="img"
            aria-label="portfolio, handwritten"
          />
        </div>

        <h1 className="hero__headline" id="hero-title" data-stagger="1">
          {headlineStart}
          <em>resilient</em>
          {headlineEnd}
        </h1>

        <p className="hero__subline" data-stagger="2">
          {ME.subline}
        </p>

        <div className="hero__actions" data-stagger="3">
          <a className="btn btn--solid" href="#work">
            See my work
          </a>
          <a className="btn btn--ghost" href="#contact">
            {"Let's talk ↗"}
          </a>
        </div>
      </div>

      <p className="hero__hint" data-stagger="4">
        <span className="hint-fine">
          psst… draw anywhere up here, then scroll. the pen keeps going <PencilGlyph />
        </span>
        <span className="hint-coarse">
          scroll down. the pen keeps writing <PencilGlyph />
        </span>
      </p>

      <InkBottle />

      {hasDoodle ? (
        <button type="button" className="hero__clear" onClick={onClearDoodle} aria-label="Clear doodles">
          clear
          <svg className="hero__clear-x" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
            <path d="M2 2 L10 10 M10 2 L2 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      ) : null}
    </section>
  );
}
