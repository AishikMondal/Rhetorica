import './LogoLoop.css';

function LogoLoop({
  logos = [],
  speed = 100,
  direction = 'left',
  gap = 40,
  logoHeight = 60,
  hoverSpeed = 0,
  scaleOnHover = false,
  fadeOut = false,
  fadeOutColor = '#ffffff',
  ariaLabel = 'Logo loop',
}) {
  const duration = `${(logos.length * 200) / speed}s`;
  const animClass = direction === 'left' ? 'logo-loop-left' : 'logo-loop-right';

  return (
    <div
      className="logo-loop-wrapper"
      aria-label={ariaLabel}
      style={{
        '--gap': `${gap}px`,
        '--logo-height': `${logoHeight}px`,
        '--duration': duration,
        '--hover-duration': hoverSpeed === 0 ? 'paused' : `${(logos.length * 200) / hoverSpeed}s`,
      }}
    >
      {fadeOut && (
        <>
          <div className="logo-loop-fade logo-loop-fade-left" style={{ '--fade-color': fadeOutColor }} />
          <div className="logo-loop-fade logo-loop-fade-right" style={{ '--fade-color': fadeOutColor }} />
        </>
      )}
      <div className={`logo-loop-track ${animClass}`}>
        {[...logos, ...logos].map((logo, i) => (
          <div
            key={i}
            className={`logo-loop-item${scaleOnHover ? ' scale-on-hover' : ''}`}
            style={{ height: 'var(--logo-height)' }}
          >
            {logo.href ? (
              <a href={logo.href} title={logo.title} target="_blank" rel="noopener noreferrer">
                {logo.node ?? <img src={logo.src} alt={logo.alt} style={{ height: '100%' }} />}
              </a>
            ) : (
              logo.node ?? <img src={logo.src} alt={logo.alt} style={{ height: '100%' }} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default LogoLoop;
