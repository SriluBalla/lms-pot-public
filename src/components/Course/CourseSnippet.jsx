import "@styles/Course/Hero.css";
import React, { useState } from "react";

const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error("Failed to copy text: ", err);
    return false;
  }
};

export default function CourseSnippet({
  id = "",
  dataTestId,
  ariaLabel,
  className = "",
  colorClass = "sql-color",
  heading = "",
  headingLevel = "h3",
  snippetCode = "",
  commentExplanation = "",
  snippets = null,
}) {
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = async (text, key) => {
    const success = await copyToClipboard(text);
    if (success) {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    }
  };

  const HeadingTag = (() => {
    const s = String(headingLevel).toLowerCase().replace(/[^1-6]/g, "");
    return `h${s || 3}`;
  })();

  const sectionId = id || undefined;
  const headingId = heading ? `${sectionId || "sql"}-heading` : undefined;
  const hasMultiItems = Array.isArray(snippets) && snippets.length > 0;

  return (
    <section
      id={sectionId}
      className={`hero-sql-container ${colorClass} ${className}`.trim()}
      aria-label={ariaLabel}
      aria-labelledby={!ariaLabel && heading ? headingId : undefined}
      data-testid={dataTestId || id}
    >
      {heading &&
        React.createElement(
          HeadingTag,
          { id: headingId, className: "sql-title" },
          heading
        )}

      <div className="sql-code-block">
        {commentExplanation && (
          <span className="sql-comment">{commentExplanation}</span>
        )}

        {hasMultiItems ? (
          <div className="snippet-multi-list">
            {snippets.map((item, idx) => {
              const itemKey = `${item.label || "item"}-${idx}`;
              const isCopied = copiedKey === itemKey;
              return (
                <div key={itemKey} className="snippet-multi-row">
                  {item.label && (
                    <span className="snippet-multi-label">{item.label}</span>
                  )}
                  <code className="snippet-multi-value">{item.value}</code>
                  <button
                    type="button"
                    onClick={() => handleCopy(item.value, itemKey)}
                    className={`button snippet-multi-btn ${isCopied ? "copied" : ""}`}
                    aria-label={`Copy ${item.label || "value"}`}
                  >
                    {isCopied ? "Copied!" : "Copy"}
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <pre className="hero-copy-text">{snippetCode}</pre>
        )}
      </div>

      {!hasMultiItems && (
        <div className="sql-buttons-wrap">
          <button
            type="button"
            onClick={() => handleCopy(snippetCode, "single")}
            className={`button ${copiedKey === "single" ? "copied" : ""}`}
            aria-label="Copy snippet"
          >
            {copiedKey === "single" ? "Copied snippet!" : "Copy snippet"}
          </button>
        </div>
      )}
    </section>
  );
}