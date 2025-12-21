// HeroRibbon.jsx (FIXED)
import "@styles/Hero/Ribbon.css";

export default function HeroRibbon ({
  staticText,
  scrollText,
  colorClass = "",
})  {
  return (
    <div className={`ribbon-container ${colorClass}`}>
      <div className="ribbon-static">{staticText}</div>
      <div className="ribbon-scroll">
        <div className="scroll-text">{scrollText}</div>
      </div>
    </div>
  );
}