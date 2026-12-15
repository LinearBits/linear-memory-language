import { useId } from 'react';
import { useLetterKeysPref } from './useConsoleKeys';

/**
 * The cheat sheet's footer switch for the page's own letters. A learner whose
 * speech input or switch device types single letters can turn L and S off
 * without losing anything: the dock and the palette still open every face.
 */
export function LetterKeysToggle() {
  const [on, setOn] = useLetterKeysPref();
  const hintId = useId();
  return (
    <div className="mroom-letterkeys">
      <label className="mroom-letterkeys__label">
        <input
          type="checkbox"
          className="mroom-letterkeys__input"
          checked={on}
          aria-describedby={hintId}
          onChange={(event) => setOn(event.currentTarget.checked)}
        />
        <span>Single-letter keys for this page (E, L, S)</span>
      </label>
      <p className="mroom-letterkeys__hint" id={hintId}>
        The dock and the search palette open the same faces.
      </p>
    </div>
  );
}
