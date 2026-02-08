import "@styles/main.css";

export default function HeroFull({
  imageSrc,
  imageAlt,
  title,
  subtitle,
  children, 
  dataTestId,
  id = "",
  ariaLabel,
  className = "",
}) {
  const fullImageSrc = `${import.meta.env.BASE_URL}${imageSrc}`;

  return (
    <div 
      className="hfb-slide" 
      style={{ backgroundImage: `url(${fullImageSrc})` }}
      data-testid={dataTestId}
    >
      {/* Overlay to ensure text readability against the image */}
      <div className="hfb-overlay">
        <div className="hfb-content">
          <h1 className="hfb-title">{title}</h1>
          {subtitle && <p className="hfb-subtitle">{subtitle}</p>}
          <div className="hfb-actions">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}