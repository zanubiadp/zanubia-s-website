import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

export default function BlogCard({ slug, title, excerpt, category, date, color }) {
  return (
    <Link to={`/blog/${slug}`} className="blog-card" style={{ textDecoration: 'none' }}>
      {/* Coloured header band */}
      <div
        style={{
          height: '160px',
          background: `linear-gradient(135deg, ${color} 0%, ${color}bb 100%)`,
          display: 'flex',
          alignItems: 'flex-end',
          padding: '1rem',
          flexShrink: 0,
        }}
      >
        <span
          style={{
            background: 'rgba(255,255,255,0.18)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            color: '#fff',
            padding: '0.25rem 0.75rem',
            borderRadius: '980px',
            fontSize: '0.6875rem',
            fontWeight: 500,
            letterSpacing: '0.03em',
            textTransform: 'uppercase',
          }}
        >
          {category}
        </span>
      </div>

      {/* Text content */}
      <div
        style={{
          padding: '1.25rem 1.25rem 1.5rem',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <h3
          style={{
            fontSize: '1.0625rem',
            fontWeight: 600,
            color: '#1d1d1f',
            lineHeight: 1.3,
            letterSpacing: '-0.01em',
            marginBottom: '0.625rem',
          }}
        >
          {title}
        </h3>
        <p
          style={{
            fontSize: '0.875rem',
            color: '#6e6e73',
            lineHeight: 1.55,
            flex: 1,
          }}
        >
          {excerpt}
        </p>
        <time
          style={{
            display: 'block',
            fontSize: '0.75rem',
            color: '#aeaeb2',
            marginTop: '1rem',
          }}
        >
          {date}
        </time>
      </div>
    </Link>
  );
}

BlogCard.propTypes = {
  slug: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  excerpt: PropTypes.string.isRequired,
  category: PropTypes.string.isRequired,
  date: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
};
