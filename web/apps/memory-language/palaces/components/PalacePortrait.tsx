/** The drawn façade that stands for a palace on its card. */
export function PalacePortrait({ palaceId }: { readonly palaceId: string }) {
  return (
    <div className="palace-portrait" data-palace={palaceId} aria-hidden="true">
      <div className="portrait-orbit portrait-orbit-one" />
      <div className="portrait-orbit portrait-orbit-two" />
      <div className="portrait-building">
        <span className="portrait-tower portrait-tower-left" />
        <span className="portrait-tower portrait-tower-right" />
        <span className="portrait-roof" />
        <span className="portrait-window portrait-window-one" />
        <span className="portrait-window portrait-window-two" />
        <span className="portrait-window portrait-window-three" />
        <span className="portrait-door" />
      </div>
      <span className="portrait-path" />
      <span className="portrait-star portrait-star-one" />
      <span className="portrait-star portrait-star-two" />
      <span className="portrait-star portrait-star-three" />
    </div>
  );
}
