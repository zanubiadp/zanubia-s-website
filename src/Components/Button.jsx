import PropTypes from 'prop-types';

/**
 * Apple-style pill button.
 * variant: 'ghost-light' (white border, for dark bgs — default)
 *          'ghost-dark'  (black border, for light bgs)
 */
export default function Button({ text = 'Click Me', link = '', variant = 'ghost-light' }) {
  const cls = variant === 'ghost-dark' ? 'apple-cta-dark' : 'apple-cta';
  return (
    <a href={link} target="_blank" rel="noopener noreferrer" className={cls}>
      {text}
    </a>
  );
}

Button.propTypes = {
  text: PropTypes.string,
  link: PropTypes.string,
  variant: PropTypes.oneOf(['ghost-light', 'ghost-dark']),
};

