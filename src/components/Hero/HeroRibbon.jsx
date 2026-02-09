// HeroRibbon.jsx
import "@styles/Hero/Ribbon.css";

export default function HeroRibbon({ staticText, helpers = [], colorClass = "" }) {
  return (
    <div className={`ribbon-container ${colorClass}`}>
      <div className="ribbon-static">{staticText}</div>
      <div className="ribbon-helpers">
        {helpers.slice(0, 3).map((helper, index) => (
          <a 
            key={index} 
            href={helper.href} 
            className="ribbon-helper-link"
          >
            {helper.text}
            {helper.tooltip && (
              <span className="ribbon-tooltip">{helper.tooltip}</span>
            )}
          </a>
        ))}
      </div>
    </div>
  );
}