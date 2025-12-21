// Callout.jsx (STRICT - supports listItems, no manual <ul>/<li>)

const TOKENS = {
  tip:     { label: "Tip",       emoji: "💡", role: "note"  },
  note:    { label: "Note",      emoji: "📝", role: "note"  },
  info:    { label: "Info",      emoji: "ℹ️", role: "note"  },
  warning: { label: "Warning",   emoji: "🔔", role: "alert" },
  danger:  { label: "Important", emoji: "❌", role: "alert" },
};

export default function Callout({
  id,
  ariaLabel,
  dataTestId,
  className = "",
  type = "note",       
  title,
  compact = false,
  emoji,               
  role,                
  listItems,           
  children,            
  ...rest
}) {
  const token = TOKENS[type] || TOKENS.note;
  const theRole = role || token.role;

  return (
    <section
      id={id}
      className={[
        "callout",
        `callout--${type}`,
        compact ? "is-compact" : "",
        className,
      ].join(" ").trim()}
      role={theRole}
      aria-label={ariaLabel || (title ? `${token.label}: ${title}` : token.label)}
      data-testid={dataTestId}
      {...rest}
    >
      <div className="callout__emoji" aria-hidden="true">
        {emoji || token.emoji}
      </div>
      <div className="callout__body">
        {title ? <div className="callout__title">{title}</div> : null}
        <div className="callout__content">
          {listItems ? (
            <ul>
              {listItems.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          ) : (
            children
          )}
        </div>
      </div>
    </section>
  );
}
