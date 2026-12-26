import { Fragment } from 'react';

interface HandwrittenProps {
  text: string;
  writeKey: string;
  as?: 'h2' | 'h3';
  className?: string;
  id?: string;
}

/**
 * Heading split into per-character spans (grouped by word so words never break)
 * so the pen can reveal letters as it passes. Screen readers get the full text once.
 */
export function Handwritten({ text, writeKey, as = 'h2', className, id }: HandwrittenProps) {
  const Tag = as;
  const words = text.split(' ');
  return (
    <Tag id={id} className={className} data-write={writeKey}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wi) => (
          <Fragment key={`${word}-${wi}`}>
            <span className="wh-word">
              {Array.from(word).map((ch, ci) => (
                <span key={ci} className="wh-char" data-wh-char>
                  {ch}
                </span>
              ))}
            </span>
            {wi < words.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}
