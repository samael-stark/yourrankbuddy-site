import { Search, Sparkles } from 'lucide-react';

/**
 * Illustrative search results page — the outcome YourRankBuddy works toward:
 * a page that is cited in the AI answer and holds the top organic result.
 * It is an illustration (placeholder domain), not a claim about a specific client.
 */
export function SerpVisual() {
  return (
    <figure className="serp" aria-label="Illustration: a brand's article cited in Google's AI Overview and ranking first">
      <div className="serp__window">
        <div className="serp__bar">
          <span className="serp__dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <div className="serp__search">
            <Search aria-hidden="true" />
            <span className="serp__query">how to choose a crm for small teams</span>
            <span className="serp__caret" aria-hidden="true" />
          </div>
        </div>

        <div className="serp__body">
          <div className="serp__ai serp__step" style={{ ['--step' as string]: 1 }}>
            <p className="serp__ai-label">
              <Sparkles aria-hidden="true" /> AI Overview
            </p>
            <span className="serp__line serp__line--w90" />
            <span className="serp__line serp__line--w75" />
            <span className="serp__line serp__line--w60" />
            <div className="serp__sources">
              <span className="serp__source serp__source--you">yourbrand.com</span>
              <span className="serp__source" />
              <span className="serp__source" />
            </div>
          </div>

          <div className="serp__result serp__result--you serp__step" style={{ ['--step' as string]: 2 }}>
            <span className="serp__pos" aria-hidden="true">
              #1
            </span>
            <p className="serp__url">yourbrand.com › blog › choosing-a-crm</p>
            <p className="serp__title">How to Choose a CRM: A Practical Guide for Small Teams</p>
            <span className="serp__line serp__line--w90 serp__line--soft" />
            <span className="serp__line serp__line--w60 serp__line--soft" />
          </div>

          <div className="serp__result serp__step" style={{ ['--step' as string]: 3 }}>
            <span className="serp__line serp__line--w40 serp__line--url" />
            <span className="serp__line serp__line--w75 serp__line--title" />
            <span className="serp__line serp__line--w90 serp__line--soft" />
          </div>
        </div>
      </div>

      <span className="serp__tag serp__tag--a serp__step" style={{ ['--step' as string]: 4 }}>
        <i className="dot" /> Search intent matched
      </span>
      <span className="serp__tag serp__tag--b serp__step" style={{ ['--step' as string]: 5 }}>
        <i className="dot" /> Cited in the AI answer
      </span>
      <figcaption className="sr-only">Illustration of the goal: a brand’s article cited in Google’s AI Overview and holding the top organic result.</figcaption>
    </figure>
  );
}
