import { useMemo } from 'react';
import type { CodeSample } from '../../data/types';
import { highlight } from './highlight';
import styles from './CodeBlock.module.css';

interface CodeBlockProps {
  sample: CodeSample;
  /** Niveau du titre du bloc, selon la section qui l'accueille. */
  headingLevel?: 3 | 4;
}

/** Bloc de code façon documentation, en verre, avec coloration syntaxique. */
export function CodeBlock({ sample, headingLevel = 3 }: CodeBlockProps) {
  const tokens = useMemo(() => highlight(sample.code, sample.language), [sample.code, sample.language]);
  const Heading = headingLevel === 3 ? 'h3' : 'h4';

  return (
    <figure className={`glass ${styles.block}`}>
      <div className={styles.head}>
        <Heading className={styles.title}>{sample.title}</Heading>
        <span className={styles.label}>{sample.label}</span>
      </div>
      {/* tabIndex : le défilement horizontal reste accessible au clavier. */}
      <pre className={styles.pre} tabIndex={0} aria-label={sample.title}>
        <code>
          {tokens.map((t, i) =>
            t.kind ? (
              <span key={i} className={styles[t.kind]}>
                {t.text}
              </span>
            ) : (
              t.text
            ),
          )}
        </code>
      </pre>
      {sample.caption ? <figcaption className={styles.caption}>{sample.caption}</figcaption> : null}
    </figure>
  );
}
