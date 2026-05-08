import Section from '../Components/Section';
import BlogCard from '../Components/BlogCard';
import Button from '../Components/Button';
import { blogPosts } from '../data/blogPosts';

const welcomeVideo = '/videos/Zanubia.mp4';
const experienceVideo = '/videos/travel.mp4';
const projectsVideo = '/videos/dancing_robot.mp4';
const cvVideo = '/videos/bubbles.mp4';

export function Home() {
  return (
    <div style={{ background: '#000', color: '#f5f5f7' }}>

      {/* ── Welcome ─────────────────────────────────────── */}
      <Section
        title="Welcome to my website"
        subtitle="Engineer, thinker, builder."
        cta_text="My experience"
        cta_to="/experience"
        text_pos="center"
        bg_type="video"
        bg_video={welcomeVideo}
      />

      {/* ── Experience ──────────────────────────────────── */}
      <Section
        title="Education & working experience"
        subtitle="From classrooms to industry — building the skills that matter."
        cta_text="Explore my CV"
        cta_to="/experience"
        text_pos="left"
        bg_type="video"
        bg_video={experienceVideo}
        credits="Video: invisiblepower · Pixabay"
      />

      {/* ── Projects ────────────────────────────────────── */}
      <Section
        title="Projects"
        subtitle="Things I built to understand how things work."
        cta_text="Come explore"
        cta_to="/projects"
        text_pos="right"
        bg_type="video"
        bg_video={projectsVideo}
        credits="Video: AdisResic · Pixabay"
      />

      {/* ── Blog — light section, horizontal scroll ──────── */}
      <section
        id="blog"
        style={{
          background: '#f5f5f7',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          paddingTop: 'clamp(5rem, 10vw, 8rem)',
          paddingBottom: 'clamp(4rem, 8vw, 7rem)',
        }}
      >
        {/* Heading */}
        <div
          style={{
            padding: '0 clamp(1.5rem, 5vw, 6rem)',
            marginBottom: '3rem',
          }}
        >
          <p
            style={{
              fontSize: '0.8125rem',
              color: '#6e6e73',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              marginBottom: '0.625rem',
            }}
          >
            Latest Posts
          </p>
          <h2
            style={{
              fontSize: 'clamp(2rem, 5vw, 4rem)',
              fontWeight: 700,
              color: '#1d1d1f',
              letterSpacing: '-0.022em',
              lineHeight: 1.1,
            }}
          >
            Blog & Notes
          </h2>
          <p
            style={{
              fontSize: '1.0625rem',
              color: '#6e6e73',
              marginTop: '0.875rem',
              maxWidth: '40ch',
              lineHeight: 1.55,
            }}
          >
            Thoughts on control theory, robotics, and the physics behind it all.
          </p>
        </div>

        {/* Horizontal scroll cards */}
        <div
          className="no-scrollbar"
          style={{
            display: 'flex',
            gap: '1.25rem',
            overflowX: 'auto',
            padding: '0.5rem clamp(1.5rem, 5vw, 6rem) 1rem',
            scrollSnapType: 'x mandatory',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          {blogPosts.map((post) => (
            <BlogCard key={post.slug} {...post} />
          ))}
        </div>
      </section>

      {/* ── Chat with my CV ──────────────────────────────── */}
      <Section
        title="In a hurry?"
        subtitle="Chat with an AI version of my CV and get answers instantly."
        cta_text="Chat with my CV"
        cta_href="https://www.chatbase.co/chatbot-iframe/1g9ZBk-Btl6Y7L0X4Pfbd"
        text_pos="center"
        bg_type="video"
        bg_video={cvVideo}
        credits="Video: Relaxing_Guru · Pixabay"
      />

      {/* ── Contact — dark color section with sticky scroll ─ */}
      <Section
        title="Get in touch"
        subtitle="Feel free to reach out if you'd like to collaborate or just say hi."
        text_pos="center"
        bg_type="color"
        bg_color="#1d1d1f"
      />

      {/* Contact buttons sit below the sticky scroll area */}
      <div
        style={{
          background: '#1d1d1f',
          display: 'flex',
          justifyContent: 'center',
          gap: '1.25rem',
          flexWrap: 'wrap',
          padding: '3rem 1.5rem 5rem',
        }}
      >
        <Button text="Send me an email" link="mailto:zanubiadp@gmail.com" />
        <Button
          text="Connect on LinkedIn"
          link="https://www.linkedin.com/in/zanubia-de-pasquale/"
        />
      </div>
    </div>
  );
}

export default Home;
