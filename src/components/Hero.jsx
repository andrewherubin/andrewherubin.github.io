const highlights = [
  { label: "Games", value: "Playable demos" },
  { label: "Tools", value: "Templates & APIs" },
  { label: "Source", value: "Open repositories" },
];

function Hero() {
  return (
    <section id="hero">
      <div className="hero-copy">
        <p className="eyebrow">Projects &amp; Demos</p>
        <h1>Build. Ship. Play.</h1>
        <p className="tagline">
          A central place to browse projects, try live demos, and jump into source repositories.
        </p>
      </div>
      <div className="hero-highlights" aria-label="Highlights">
        {highlights.map((item) => (
          <div className="highlight" key={item.label}>
            <div className="highlight-label">{item.label}</div>
            <div className="highlight-value">{item.value}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Hero;
