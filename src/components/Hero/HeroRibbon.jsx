// HeroRibbon.jsx
import "@styles/Hero/Ribbon.css";

export default function HeroRibbon({ staticText, messages, colorClass = "" }) {
  const displayMessages = Array.isArray(messages) 
    ? messages 
    : messages.split('•').map(m => m.trim()).filter(Boolean);

  const secondsPerStep = 4; // Adjusted to 4s for better readability
  const totalDuration = displayMessages.length * secondsPerStep;

  return (
    <div 
      className={`ribbon-container ${colorClass}`} 
      style={{ 
        '--items': displayMessages.length,
        '--duration': `${totalDuration}s`,
        '--step': `${secondsPerStep}s`
      }}
    >
      <div className="ribbon-static">{staticText}</div>
      <div className="ribbon-slides">
        {displayMessages.map((text, index) => (
          <span 
            key={index} 
            className="slide"
            style={{ animationDelay: `${index * secondsPerStep}s` }}
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}