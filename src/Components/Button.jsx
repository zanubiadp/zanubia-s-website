import PropTypes from "prop-types";

function Button(props) {
  return (
    <a href={props.link} target="_blank" rel="noopener noreferrer">
      <button className="custom-button">{props.text}</button>
    </a>
  );
}

Button.propTypes = {
  text: PropTypes.string,
  link: PropTypes.string,
};

Button.defaultProps = {
  text: "Click Me",
  link: "",
};

export default Button;
