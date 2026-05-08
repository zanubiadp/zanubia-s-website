import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

/**
 * Full-screen sticky-scroll section.
 *
 * How the effect works (pure CSS, no JS):
 *   - Outer wrapper is 200 vh tall so scrolling creates room.
 *   - The background layer is `position: sticky; top: 0; height: 100vh`
 *     so it stays pinned at the top of the viewport.
 *   - The text overlay is `position: absolute; top: 0; height: 100vh`
 *     inside the relative wrapper, so it scrolls up naturally as the
 *     page scrolls while the background stays fixed.
 *   - The sticky pin releases exactly when the text has fully scrolled
 *     away (at 100 vh of scroll), giving the Apple-style effect.
 */
function Section({
  title = 'Title',
  subtitle,
  cta_text,
  cta_to,
  cta_href,
  text_pos = 'center',
  bg_type = 'color',
  bg_color = '#000000',
  bg_video,
  bg_image,
  credits,
}) {
  // Horizontal text/content alignment
  const align = {
    left: {
      alignItems: 'flex-start',
      textAlign: 'left',
      paddingLeft: 'clamp(1.5rem, 8vw, 10rem)',
      paddingRight: '2rem',
    },
    right: {
      alignItems: 'flex-end',
      textAlign: 'right',
      paddingRight: 'clamp(1.5rem, 8vw, 10rem)',
      paddingLeft: '2rem',
    },
    center: {
      alignItems: 'center',
      textAlign: 'center',
      padding: '0 clamp(1.5rem, 5vw, 6rem)',
    },
  }[text_pos] ?? {
    alignItems: 'center',
    textAlign: 'center',
    padding: '0 clamp(1.5rem, 5vw, 6rem)',
  };

  const cta =
    cta_text && cta_to ? (
      <Link to={cta_to} className="apple-cta">
        {cta_text}
      </Link>
    ) : cta_text && cta_href ? (
      <a
        href={cta_href}
        target="_blank"
        rel="noopener noreferrer"
        className="apple-cta"
      >
        {cta_text}
      </a>
    ) : null;

  return (
    /* Outer wrapper — 200 vh creates the scroll room */
    <div style={{ position: 'relative', height: '200vh' }}>

      {/* ── Sticky background layer ──────────────────────── */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          width: '100%',
          overflow: 'hidden',
          zIndex: 1,
        }}
      >
        {bg_type === 'video' && (
          <video
            autoPlay
            loop
            muted
            playsInline
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          >
            <source src={bg_video} type="video/mp4" />
          </video>
        )}

        {bg_type === 'image' && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `url(${bg_image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
        )}

        {bg_type === 'color' && (
          <div
            style={{ position: 'absolute', inset: 0, background: bg_color }}
          />
        )}

        {/* Gradient to boost text legibility on video/image */}
        {(bg_type === 'video' || bg_type === 'image') && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(to bottom, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.52) 100%)',
            }}
          />
        )}

        {/* Credits stay inside sticky layer so they're always at the bottom */}
        {credits && (
          <p
            style={{
              position: 'absolute',
              bottom: '1rem',
              left: '1rem',
              fontSize: '0.6875rem',
              color: 'rgba(255,255,255,0.3)',
              zIndex: 5,
              pointerEvents: 'none',
            }}
          >
            {credits}
          </p>
        )}
      </div>

      {/* ── Text overlay — scrolls up while bg stays sticky ─ */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100vh',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          color: '#f5f5f7',
          ...align,
        }}
      >
        <h2
          style={{
            fontSize: 'clamp(2.5rem, 7vw, 7rem)',
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: '-0.025em',
            maxWidth: '14ch',
          }}
        >
          {title}
        </h2>

        {subtitle && (
          <p
            style={{
              fontSize: 'clamp(1rem, 1.8vw, 1.375rem)',
              fontWeight: 300,
              lineHeight: 1.6,
              marginTop: '1.5rem',
              opacity: 0.82,
              maxWidth: '36ch',
            }}
          >
            {subtitle}
          </p>
        )}

        {cta && <div style={{ marginTop: '2.5rem' }}>{cta}</div>}
      </div>
    </div>
  );
}

Section.propTypes = {
  title: PropTypes.string,
  subtitle: PropTypes.string,
  cta_text: PropTypes.string,
  cta_to: PropTypes.string,
  cta_href: PropTypes.string,
  text_pos: PropTypes.oneOf(['left', 'center', 'right']),
  bg_type: PropTypes.oneOf(['color', 'image', 'video']),
  bg_color: PropTypes.string,
  bg_image: PropTypes.string,
  bg_video: PropTypes.string,
  credits: PropTypes.string,
};


export default Section;
