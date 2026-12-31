export default function HeroAnimatedHeadline({ text, className = '' }) {
  const words = text.split(' ');
  return (
    <h1 className={className} aria-label={text}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-bottom mr-[0.25em] last:mr-0 pb-1"
        >
          <span className="hero-word inline-block will-change-transform">
            {word}
          </span>
        </span>
      ))}
    </h1>
  );
}
