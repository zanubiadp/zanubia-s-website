const timeline = [
  {
    type: 'education',
    period: '2022 – 2026',
    title: 'BSc in [Your Degree]',
    org: 'University Name',
    description:
      'Placeholder — add your degree, honours, relevant courses, thesis title, and key achievements here.',
  },
  {
    type: 'work',
    period: 'Summer 2024',
    title: 'Software / Engineering Intern',
    org: 'Company Name',
    description:
      'Placeholder — describe your role, main responsibilities, technologies used, and measurable impact.',
  },
  {
    type: 'education',
    period: '2019 – 2022',
    title: 'A-Levels / IB / Previous Qualification',
    org: 'School / College Name',
    description:
      'Placeholder — list subjects, grades, and any notable projects or awards.',
  },
  {
    type: 'work',
    period: '2023',
    title: 'Research Assistant',
    org: 'Lab / Institution Name',
    description:
      'Placeholder — describe the research area, your contribution, and any papers or reports produced.',
  },
];

const skills = [
  'Python', 'C++', 'ROS', 'MATLAB', 'Simulink',
  'Control Theory', 'Machine Learning', 'React', 'Git',
  'Linux', 'Docker', 'LaTeX',
];

export function Experience() {
  return (
    <div style={{ fontFamily: 'inherit', background: '#f5f5f7', minHeight: '100vh' }}>

      {/* ── Dark hero ─────────────────────────────────────── */}
      <div
        style={{
          background: '#000',
          color: '#f5f5f7',
          paddingTop: 'clamp(6rem, 14vw, 10rem)',
          paddingBottom: 'clamp(4rem, 8vw, 7rem)',
          paddingLeft: 'clamp(1.5rem, 8vw, 10rem)',
          paddingRight: 'clamp(1.5rem, 5vw, 4rem)',
        }}
      >
        <p
          style={{
            fontSize: '0.8125rem',
            color: '#6e6e73',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            marginBottom: '1rem',
          }}
        >
          Background
        </p>
        <h1
          style={{
            fontSize: 'clamp(3rem, 8vw, 6.5rem)',
            fontWeight: 700,
            letterSpacing: '-0.028em',
            lineHeight: 1.04,
            maxWidth: '12ch',
          }}
        >
          Education &amp; Experience
        </h1>
        <p
          style={{
            fontSize: 'clamp(1rem, 1.8vw, 1.25rem)',
            color: '#6e6e73',
            marginTop: '1.5rem',
            maxWidth: '42ch',
            lineHeight: 1.6,
          }}
        >
          A journey through academia and industry — building the skills
          to bridge theory and practice.
        </p>
      </div>

      {/* ── Timeline ──────────────────────────────────────── */}
      <div
        style={{
          background: '#fff',
          padding:
            'clamp(4rem, 8vw, 7rem) clamp(1.5rem, 8vw, 10rem)',
        }}
      >
        <h2
          style={{
            fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
            fontWeight: 700,
            color: '#1d1d1f',
            letterSpacing: '-0.02em',
            marginBottom: '3.5rem',
          }}
        >
          Timeline
        </h2>

        <ol
          style={{
            listStyle: 'none',
            position: 'relative',
            paddingLeft: '2rem',
            borderLeft: '2px solid #d2d2d7',
            display: 'flex',
            flexDirection: 'column',
            gap: '3rem',
          }}
        >
          {timeline.map((item, i) => (
            <li key={i} style={{ position: 'relative' }}>
              {/* Timeline dot */}
              <span
                style={{
                  position: 'absolute',
                  left: '-2.6rem',
                  top: '0.3rem',
                  width: '14px',
                  height: '14px',
                  borderRadius: '50%',
                  background: item.type === 'education' ? '#1d1d1f' : '#0071e3',
                  border: '2px solid #fff',
                  boxShadow: '0 0 0 2px ' + (item.type === 'education' ? '#1d1d1f' : '#0071e3'),
                }}
              />

              {/* Period badge */}
              <span
                style={{
                  display: 'inline-block',
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  color: item.type === 'education' ? '#1d1d1f' : '#0071e3',
                  background: item.type === 'education' ? '#f5f5f7' : '#e8f0fe',
                  padding: '0.2rem 0.75rem',
                  borderRadius: '980px',
                  marginBottom: '0.75rem',
                  letterSpacing: '0.01em',
                }}
              >
                {item.period} · {item.type === 'education' ? 'Education' : 'Work'}
              </span>

              <h3
                style={{
                  fontSize: '1.1875rem',
                  fontWeight: 600,
                  color: '#1d1d1f',
                  letterSpacing: '-0.01em',
                  marginBottom: '0.25rem',
                }}
              >
                {item.title}
              </h3>
              <p
                style={{
                  fontSize: '0.9375rem',
                  color: '#6e6e73',
                  marginBottom: '0.75rem',
                  fontWeight: 500,
                }}
              >
                {item.org}
              </p>
              <p
                style={{
                  fontSize: '0.9375rem',
                  color: '#3d3d3f',
                  lineHeight: 1.6,
                  maxWidth: '56ch',
                }}
              >
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>

      {/* ── Skills ────────────────────────────────────────── */}
      <div
        style={{
          background: '#f5f5f7',
          padding:
            'clamp(4rem, 8vw, 7rem) clamp(1.5rem, 8vw, 10rem)',
        }}
      >
        <h2
          style={{
            fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
            fontWeight: 700,
            color: '#1d1d1f',
            letterSpacing: '-0.02em',
            marginBottom: '2rem',
          }}
        >
          Skills &amp; Technologies
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.625rem' }}>
          {skills.map((s) => (
            <span key={s} className="skill-tag">
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Experience;
