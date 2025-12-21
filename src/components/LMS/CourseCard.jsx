import { useNavigate } from "react-router-dom";

function CourseCard({ title, path, disabled }) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (!disabled) {
      navigate(path);
    }
  };

  return (
    <li className={`course-card ${disabled ? "disabled" : ""}`}>
      <h3>{title}</h3>
      <button className="button" onClick={handleClick} disabled={disabled}>
        Start
      </button>
    </li>
  );
}

export default CourseCard;
