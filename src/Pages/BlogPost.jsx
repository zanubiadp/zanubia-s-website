import { useParams, Link } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';

export function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div
        style={{
          background: '#f5f5f7',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: '4rem',
          color: '#1d1d1f',
          gap: '1.5rem',
        }}
      >
        <h1 style={{ fontSize: '2rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
          Post not found
        </h1>
        <Link to="/" className="apple-cta-dark">Back to home</Link>
      </div>
    );
  }

  return (
    <div style={{ background: '#fff', minHeight: '100vh' }}>

      {/* ── Hero ──────────────────────────────────────────── */}
      <div
        style={{
          background: post.color,
          paddingTop: 'clamp(6rem, 14vw, 10rem)',
          paddingBottom: 'clamp(3rem, 6vw, 5rem)',
          paddingLeft: 'clamp(1.5rem, 8vw, 10rem)',
          paddingRight: 'clamp(1.5rem, 8vw, 10rem)',
          color: '#fff',
        }}
      >
        {/* Back link */}
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.375rem',
            fontSize: '0.875rem',
            color: 'rgba(255,255,255,0.7)',
            textDecoration: 'none',
            marginBottom: '2rem',
            transition: 'color 0.2s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}
        >
          ← Blog
        </Link>

        {/* Category */}
        <span
          style={{
            display: 'inline-block',
            fontSize: '0.75rem',
            fontWeight: 500,
            background: 'rgba(255,255,255,0.2)',
            backdropFilter: 'blur(8px)',
            padding: '0.25rem 0.75rem',
            borderRadius: '980px',
            marginBottom: '1.25rem',
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
          }}
        >
          {post.category}
        </span>

        <h1
          style={{
            fontSize: 'clamp(2rem, 5.5vw, 4rem)',
            fontWeight: 700,
            letterSpacing: '-0.025em',
            lineHeight: 1.1,
            maxWidth: '18ch',
            marginBottom: '1.25rem',
          }}
        >
          {post.title}
        </h1>

        <time style={{ fontSize: '0.9375rem', opacity: 0.75 }}>{post.date}</time>
      </div>

      {/* ── Article body ──────────────────────────────────── */}
      <article
        style={{
          maxWidth: '680px',
          margin: '0 auto',
          padding: 'clamp(3rem, 6vw, 5rem) clamp(1.5rem, 5vw, 2rem)',
          color: '#1d1d1f',
          fontSize: '1.0625rem',
          lineHeight: 1.75,
        }}
      >
        {/* Excerpt as lead paragraph */}
        <p
          style={{
            fontSize: '1.25rem',
            fontWeight: 300,
            color: '#3d3d3f',
            lineHeight: 1.6,
            marginBottom: '2.5rem',
            letterSpacing: '-0.005em',
          }}
        >
          {post.excerpt}
        </p>

        {/* Placeholder body — replace with real MDX / CMS content */}
        <p style={{ marginBottom: '1.5rem' }}>
          This is a placeholder article. Replace this content with your
          real writing — import Markdown, use a CMS, or write JSX directly.
        </p>

        <h2
          style={{
            fontSize: '1.5rem',
            fontWeight: 600,
            letterSpacing: '-0.015em',
            marginBottom: '0.875rem',
            marginTop: '2.5rem',
            color: '#1d1d1f',
          }}
        >
          Section heading
        </h2>

        <p style={{ marginBottom: '1.5rem' }}>
          Add your paragraphs here. You can structure the article with
          headings, code blocks, figures, and links just by editing this
          component — or connect it to a headless CMS.
        </p>

        <p style={{ marginBottom: '1.5rem' }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
          euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, nec
          aliquam nisl nisl sit amet nisl. Sed euismod, nisl vel ultricies
          lacinia, nisl nisl aliquam nisl.
        </p>

        {/* Back link at the bottom */}
        <div style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid #e5e5ea' }}>
          <Link to="/" className="apple-cta-dark">
            ← Back to home
          </Link>
        </div>
      </article>
    </div>
  );
}

export default BlogPost;
