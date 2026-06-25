import { Link } from "react-router-dom";
import GradualBlur from "./GradualBlur";
import DotGrid from "./DotGrid";

// Hero.jsx
// GradualBlur needs REAL layered visual content behind it to show blur.
// We achieve this with:
//   - A fixed background layer (grid + glowing blobs) as position:absolute
//   - Content scrolls OVER it
//   - GradualBlur sits on top and blurs the background layer at the edges
function Hero({ title, subtitle, ctaText, ctaLink, secondaryText, secondaryLink }) {
  return (
    <section className="hero" style={{ position: "relative", overflow: "hidden" }}>

      {/* ── BACKGROUND LAYER (what GradualBlur actually blurs) ── */}
      <div className="hero__bg" aria-hidden="true">
        {/* SVG dot-grid texture */}
        <svg className="hero__bg-grid" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="rgba(255,255,255,0.12)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Canvas dot-grid interactive layer */}
        <DotGrid
          dotSize={10}
          gap={18}
          baseColor="#9e1010bc"
          activeColor="#a90606e1"
          proximity={120}
          shockRadius={100}
          shockStrength={6}
          resistance={750}
          returnDuration={1.2}
        />

        {/* Glowing colour blobs — these give the blur its colour to work with */}
        <div className="hero__blob hero__blob--blue"   />
        <div className="hero__blob hero__blob--cyan"   />
        <div className="hero__blob hero__blob--purple" />
        <div className="hero__blob hero__blob--teal"   />
      </div>

      {/* ── FOREGROUND CONTENT ── */}
      <div className="hero__container" style={{ position: "relative", zIndex: 2 }}>
        <div className="hero__content">
          <span className="hero__badge">🚀 Kerala's Rising Tech Studio</span>
          <h1 className="hero__title">{title}</h1>
          <p className="hero__subtitle">{subtitle}</p>
          <div className="hero__actions">
            <Link to={ctaLink}      className="btn btn--primary">{ctaText}</Link>
            {secondaryText && (
              <Link to={secondaryLink} className="btn btn--outline">{secondaryText}</Link>
            )}
          </div>
        </div>

        {/* Decorative code card */}
        <div className="hero__visual">
          <div className="hero__graphic">
            <div className="hero__circle hero__circle--lg" />
            <div className="hero__circle hero__circle--md" />
            <div className="hero__circle hero__circle--sm" />
            <div className="hero__code-block">
              <span className="hero__code-line">const idea = yourDream();</span>
              <span className="hero__code-line">const result = portfolix.build(idea);</span>
              <span className="hero__code-line hero__code-line--highlight">// 🚀 Launching...</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── GradualBlur TOP — blends into black navbar ── */}
      <GradualBlur
        target="parent"
        position="top"
        height="6rem"
        strength={4}
        divCount={10}
        curve="bezier"
        exponential={false}
        opacity={1}
        zIndex={5}
      />

      {/* ── GradualBlur BOTTOM — fades into next section ── */}
      <GradualBlur
        target="parent"
        position="bottom"
        height="8rem"
        strength={4}
        divCount={10}
        curve="bezier"
        exponential={true}
        opacity={1}
        zIndex={5}
      />
    </section>
  );
}

export default Hero;
