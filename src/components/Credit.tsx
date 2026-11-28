/** The author's credit and copyright — shown at the bottom of the page (see LICENSE). */
import { AUTHOR, AUTHOR_EN, AUTHOR_URL, REPO_URL } from '../content/credit';

export default function Credit() {
  return (
    <p className="credit">
      נבנה על ידי{' '}
      <a href={AUTHOR_URL} target="_blank" rel="noopener noreferrer">
        {AUTHOR} (<span lang="en">{AUTHOR_EN}</span>)
      </a>{' '}
      · © 2026 כל הזכויות שמורות ·{' '}
      <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
        הקוד והרישיון
      </a>
    </p>
  );
}
