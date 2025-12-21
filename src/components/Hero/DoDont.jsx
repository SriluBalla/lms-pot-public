import "@styles/Hero/DoDont.css";
import PropTypes from "prop-types";

export default function DoDont({
  doTitle,
  dontTitle,
  doContent,
  dontContent,
  doItems,
  dontItems,
  doCaption,
  dontCaption,
  stackedOnMobile = true,
  align = "top",
  variant = "mixed",
  className = "",
  ...rest
}) {
  const alignClass =
    align === "center" ? "dodont--align-center" :
    align === "stretch" ? "dodont--align-stretch" :
    "dodont--align-top";

  const variantClass = `dodont--${variant}`;
  const layoutClass = stackedOnMobile ? "dodont--stacked" : "dodont--side";

  // Helper: auto-wrap string arrays into <ul><li>
  const renderList = (items) => (
    <ul>
      {items.map((item, idx) => (
        <li key={idx}>{item}</li>
      ))}
    </ul>
  );

  return (
    <section
      className={["dodont", alignClass, variantClass, layoutClass, className].join(" ").trim()}
      aria-label="Do and Don't comparison"
      {...rest}
    >
      {/* DO */}
      <figure className="dodont__panel dodont--do" role="group" aria-label="Do">
        <div className="dodont__header">
          <span className="dodont__badge dodont__badge--do" aria-hidden="true">✅ Do</span>
          {doTitle && <h4 className="dodont__title">{doTitle}</h4>}
        </div>
        <div className="dodont__content">
          {doItems ? renderList(doItems) : doContent}
        </div>
        {doCaption && <figcaption className="dodont__caption">{doCaption}</figcaption>}
      </figure>

      {/* DON'T */}
      <figure className="dodont__panel dodont--dont" role="group" aria-label="Don’t">
        <div className="dodont__header">
          <span className="dodont__badge dodont__badge--dont" aria-hidden="true">⛔ Don’t</span>
          {dontTitle && <h4 className="dodont__title">{dontTitle}</h4>}
        </div>
        <div className="dodont__content">
          {dontItems ? renderList(dontItems) : dontContent}
        </div>
        {dontCaption && <figcaption className="dodont__caption">{dontCaption}</figcaption>}
      </figure>
    </section>
  );
}

DoDont.propTypes = {
  doTitle: PropTypes.string,
  dontTitle: PropTypes.string,
  doContent: PropTypes.node,
  dontContent: PropTypes.node,
  doItems: PropTypes.arrayOf(PropTypes.node),   // was string
  dontItems: PropTypes.arrayOf(PropTypes.node), // was string
  doCaption: PropTypes.string,
  dontCaption: PropTypes.string,
  stackedOnMobile: PropTypes.bool,
  align: PropTypes.oneOf(["top", "center", "stretch"]),
  variant: PropTypes.oneOf(["image", "text", "mixed"]),
  className: PropTypes.string,
};

