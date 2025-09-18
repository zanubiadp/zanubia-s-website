import PropTypes from "prop-types";
import Button from "./Button";
import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

// props of a section:
// title
// button_text
// button_link
// text_pos
// bg_type
// bg_color
// bg_image
// bg_video
// credits
// button_to

function Section(props) {
  const bgRef = useRef(null);
  const contentRef = useRef(null);

  // Map text_pos to flex alignment classes
  const alignmentMap = {
    left: "justify-start items-center",
    center: "justify-center items-center",
    right: "justify-end items-center",
  };
  const alignmentClass = alignmentMap[props.text_pos] || alignmentMap.center;

  useEffect(() => {
    if (bgRef.current) {
      gsap.fromTo(
        bgRef.current,
        { filter: "brightness(1)" }, // start fully bright
        {
          filter: "brightness(0.3)", // fade to 50%
          scrollTrigger: {
            trigger: bgRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }
  }, []);

  return (
    <section className="relative overflow-hidden aspect-[16/9.2] w-full">
      {/* Background element */}
      {props.bg_type === "image" && (
        <div
          ref={bgRef}
          className="absolute inset-0 w-full h-full"
          style={{
            backgroundImage: `url(${props.bg_image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            zIndex: 0,
          }}
        />
      )}
      {props.bg_type === "video" && (
        <video
          ref={bgRef}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ zIndex: 0 }}
          src={props.bg_video}
        />
      )}

      {/* Content */}
      <div
        ref={contentRef}
        className={`relative flex ${alignmentClass} px-6 md:px-12 lg:px-20 w-full h-full`}
        style={{ zIndex: 10 }}
      >
        <div className="w-1/3 text-center">
          <h1
            className="font-bold mb-6 break-words text-white text-center"
            style={{ fontSize: "clamp(1rem, 4.5vw, 5rem)" }}
          >
            {props.title}
          </h1>
          <div className="flex space-x-6"></div>
          <Link to={props.button_to}>
            <Button link={props.button_link} text={props.button_text} />
          </Link>
        </div>
      </div>
      {props.credits && (
        <div className="absolute left-4 bottom-2 z-20 text-xs italic text-gray-600 opacity-80 pointer-events-none">
          {props.credits}
        </div>
      )}
    </section>
  );
}

// title
// button
// text_pos
// bg_type
// bg_color
// bg_image
// bg_video
// credits
// button_to

Section.propTypes = {
  title: PropTypes.string,
  button_text: PropTypes.string,
  button_link: PropTypes.string,
  text_pos: PropTypes.oneOf(["left", "center", "right"]),
  bg_type: PropTypes.oneOf(["color", "image", "video"]),
  bg_color: PropTypes.string,
  bg_image: PropTypes.string,
  bg_video: PropTypes.string,
  credits: PropTypes.string,
  button_to: PropTypes.string,
};

Section.defaultProps = {
  title: "Title Here",
  button_text: "Click Me",
  button_link: "",
  text_pos: "center",
  bg_type: "color",
  bg_color: "#ffffff",
  bg_image: "",
  bg_video: "",
  credits: "",
  button_to: "/",
};

export default Section;
