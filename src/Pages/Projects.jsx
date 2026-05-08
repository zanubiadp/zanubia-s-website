const projects = [
  {
    title: 'Robot Arm Controller',
    description:
      'A PID-based controller for a 6-DOF robot arm, including kinematics simulation and real-time trajectory planning. Placeholder — replace with your actual project description.',
    tags: ['Python', 'ROS', 'PID'],
    color: '#004f8e',
    link: '#',
  },
  {
    title: 'Double Pendulum Sim',
    description:
      'Interactive real-time simulation of a double pendulum, visualising chaos and sensitivity to initial conditions. Placeholder — add your project details here.',
    tags: ['C++', 'OpenGL', 'Physics'],
    color: '#1a5c38',
    link: '#',
  },
  {
    title: 'Drone Autopilot',
    description:
      'Custom altitude-hold autopilot using sensor fusion and a cascaded PID loop. Placeholder — replace with your actual project description.',
    tags: ['Python', 'Control Theory', 'Embedded'],
    color: '#5b2d8e',
    link: '#',
  },
  {
    title: 'AI CV Chatbot',
    description:
      'Conversational AI that answers questions about my background using retrieval-augmented generation. Placeholder — add details and a real link.',
    tags: ['Python', 'LLM', 'RAG'],
    color: '#8e3a2d',
    link: 'https://www.chatbase.co/chatbot-iframe/1g9ZBk-Btl6Y7L0X4Pfbd',
  },
  {
    title: 'State Space Analysis Tool',
    description:
      'A small web app for visualising eigenvalue plots and stability regions of linear systems. Placeholder — describe your tool here.',
    tags: ['React', 'JavaScript', 'MATLAB'],
    color: '#2d5e8e',
    link: '#',
  },
  {
    title: 'Kalman Filter Library',
    description:
      'Lightweight Python implementation of a Kalman filter for sensor fusion tasks. Placeholder — replace with your real project.',
    tags: ['Python', 'NumPy', 'Estimation'],
    color: '#004f8e',
    link: '#',
  },
];

export function Projects() {
  return (
    <div style={{ background: '#f5f5f7', minHeight: '100vh' }}>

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
          Portfolio
        </p>
        <h1
          style={{
            fontSize: 'clamp(3rem, 8vw, 6.5rem)',
            fontWeight: 700,
            letterSpacing: '-0.028em',
            lineHeight: 1.04,
            maxWidth: '10ch',
          }}
        >
          Projects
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
          Things I built to understand how the world works —
          from robot arms to physics simulators.
        </p>
      </div>

      {/* ── Project grid ──────────────────────────────────── */}
      <div
        style={{
          background: '#fff',
          padding: 'clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 5rem)',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {projects.map((p) => (
            <div key={p.title} className="project-card">
              {/* Colour header */}
              <div
                style={{
                  height: '140px',
                  background: `linear-gradient(135deg, ${p.color} 0%, ${p.color}aa 100%)`,
                  flexShrink: 0,
                }}
              />

              {/* Content */}
              <div style={{ padding: '1.25rem 1.25rem 1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3
                  style={{
                    fontSize: '1.125rem',
                    fontWeight: 600,
                    color: '#1d1d1f',
                    letterSpacing: '-0.01em',
                    marginBottom: '0.5rem',
                  }}
                >
                  {p.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.875rem',
                    color: '#6e6e73',
                    lineHeight: 1.55,
                    flex: 1,
                    marginBottom: '1.25rem',
                  }}
                >
                  {p.description}
                </p>

                {/* Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem', marginBottom: '1.25rem' }}>
                  {p.tags.map((tag) => (
                    <span key={tag} className="skill-tag" style={{ fontSize: '0.75rem' }}>
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Link */}
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: '0.875rem',
                    color: '#0071e3',
                    textDecoration: 'none',
                    fontWeight: 500,
                  }}
                >
                  View project →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Projects;
