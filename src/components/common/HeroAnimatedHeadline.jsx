export default function HeroAnimatedHeadline({ text, className = '' }) {
  const words = text.split(' ');
  return (
    <h1 className={className} aria-label={text}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          <span
            aria-hidden="true"
            className="inline-block overflow-hidden align-bottom pb-1"
          >
            <span className="hero-word inline-block will-change-transform">
              {word}
            </span>
          </span>
          {index < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </h1>
  );
}
