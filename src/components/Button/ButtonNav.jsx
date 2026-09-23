import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";

const ButtonNav = ({ id, label, to, onClick }) => {
  const navigate = useNavigate();

  const handleClick = (e) => {
    if (onClick) {
      onClick(e);
    } else if (to) {
      navigate(to);
    }
  };

  return (
    <button id={id} className="button" onClick={handleClick}>
      {label}
    </button>
  );
};

ButtonNav.propTypes = {
  id: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  to: PropTypes.string,
  onClick: PropTypes.func,
};

export default ButtonNav;