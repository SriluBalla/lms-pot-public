// src/components/Hero/ProTips.jsx
import PropTypes from "prop-types";

export default function ProTips({
  items,
  tips,
  compact = false,
  className = "",
  ...rest
}) {
  const list = (items?.length ? items : tips) ?? [];
  if (!list.length) return null;

  return (
    <section
      className={["pro-tip", compact ? "pro-tips--compact" : "", className].join(" ")}
      {...rest}
    >
      <ul className="pro-tips__list">
        {list.map((tip, index) => (
          <li key={index} className="pro-tips__item">
            {tip}
          </li>
        ))}
      </ul>
    </section>
  );
}

ProTips.propTypes = {
  items: PropTypes.arrayOf(PropTypes.node),
  tips: PropTypes.arrayOf(PropTypes.node),
  heading: PropTypes.node,
  compact: PropTypes.bool,
  className: PropTypes.string,
};
