import Button from "../Components/Button";
import Section from "../Components/Section";
import welcomeVideo from "../../public/videos/Zanubia.mp4";
import projectsVideo from "../../public/videos/dancing_robot.mp4";
import experienceVideo from "../../public/videos/travel.mp4";
import cvVideo from "../../public/videos/bubbles.mp4";
import { Link } from "react-router-dom";

export function Home() {
  return (
    <div className="min-h-screen w-full bg-gray-50 text-gray-900">
      {/* Welcome Section */}
      <Section
        title="Welcome to my website"
        button_text="Learn More"
        button_to="/welcome"
        text_pos="right"
        bg_type="video"
        //bg_image="https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
        //bg_video="https://www.w3schools.com/html/mov_bbb.mp4"
        bg_video={welcomeVideo}
      />

      {/* Experience Section */}
      <Section
        title="My education and working experience"
        button_text="See Details"
        button_to="/experience"
        text_pos="left"
        bg_type="video"
        bg_video={experienceVideo}
        credits="Video Credits: invisiblepower from Pixabay"
      />

      {/* Projects Section */}
      <Section
        title="Projects"
        button_text="Come Explore"
        button_to="/projects"
        text_pos="right"
        bg_type="video"
        bg_video={projectsVideo}
        credits="Video Credits: AdisResic from Pixabay"
      />

      {/* Blog/Notes Section */}
      <section
        className=" px-6 aspect-[16/9.2] w-full flex flex-col justify-center"
        id="blog"
      >
        <h2
          className="text-3xl font-semibold mb-4"
          style={{ fontSize: "clamp(1rem, 4.5vw, 5rem)" }}
        >
          Blog / Notes
        </h2>
        <p className="text-gray-700">
          Coming soon — I’ll post notes, thoughts, and reflections on control
          theory, robotics, and physics here.
        </p>
      </section>

      {/* Chat with my CV */}
      <Section
        title="In a hurry?"
        button_text="Chat with my CV"
        button_link="https://www.chatbase.co/chatbot-iframe/1g9ZBk-Btl6Y7L0X4Pfbd"
        text_pos="center"
        bg_type="video"
        bg_video={cvVideo}
        credits="Video Credits: Relaxing_Guru from Pixabay"
      />

      {/* Contact Section */}
      <section
        className="bg-gray-900 text-gray-100 px-6 aspect-[16/9.2] w-full flex flex-col justify-center"
        id="contact"
      >
        <h2
          className="text-6xl font-semibold text-center mb-6"
          style={{ fontSize: "clamp(1rem, 4.5vw, 5rem)" }}
        >
          Get in Touch
        </h2>

        <p className="text-center mb-6">
          Feel free to reach out if you’d like to collaborate or just say hi ✨
        </p>
        <div className="flex justify-center gap-6">
          <Button text="Send me an Email" link="mailto:zanubiadp@gmail.com" />
          <Button
            text="Connect on LinkedIn"
            link="https://www.linkedin.com/in/zanubia-de-pasquale/"
          />
        </div>
      </section>
    </div>
  );
}

export default Home;
