import React, { useId } from "react";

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
  const generatedId = useId();
  const titleId = title ? `${id || generatedId}-title` : undefined;

  // Safe fallback for tokens and modifier classes
  const safeType = TOKENS[type] ? type : "note";
  const token = TOKENS[safeType];
  const computedRole = role || token.role;

  // Build clean class list aligned with Course.css
  const classes = [
    "callout",
    `callout--${safeType}`,
    compact && "callout--compact",
    className,
  ].filter(Boolean).join(" ");

  return (
    <section
      id={id}
      className={classes}
      role={computedRole}
      aria-labelledby={titleId}
      aria-label={!titleId ? (ariaLabel || token.label) : undefined}
      data-testid={dataTestId}
      {...rest}
    >
      <div className="callout__emoji" aria-hidden="true">
        {emoji || token.emoji}
      </div>

      <div className="callout__body">
        {title && (
          <div id={titleId} className="callout__title">
            {title}
          </div>
        )}

        <div className="callout__content">
          {Array.isArray(listItems) && listItems.length > 0 ? (
            <ul>
              {listItems.map((item, idx) => (
                <li key={typeof item === "string" ? `${idx}-${item.slice(0, 16)}` : idx}>
                  {item}
                </li>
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