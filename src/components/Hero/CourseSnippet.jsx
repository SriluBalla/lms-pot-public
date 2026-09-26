import "@styles/Course/Hero_Cool.css";
import React, { useState } from 'react';

// A simple utility to copy text to the clipboard
const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error('Failed to copy text: ', err);
    return false;
  }
};

/**
 * @typedef {object} CourseSqlProps
 * @property {string} [id] - The unique ID for the section.
 * @property {string} [dataTestId] - ID for testing purposes.
 * @property {string} [ariaLabel] - Accessibility label for the section.
 * @property {string} [className] - Optional extra CSS class for the container.
 * @property {string} [colorClass] - Class to drive section colors (default: 'sql-color').
 * @property {string | number} [headingLevel] - The HTML heading level (e.g., 'h3', 3).
 * @property {string} snippetCode - The SQL query string.
 * @property {string} commentExplanation - A comment explaining how or why to use the query.
 */

/**
 * A component to display an SQL query with its purpose, explanation, and copy options.
 *
 * @param {CourseSqlProps} props
 * @returns {JSX.Element}
 */
export default function CourseSnippet({
  id = "",
  dataTestId,
  ariaLabel,
  className = "",
  colorClass = "sql-color",
  heading = "",
  headingLevel = "h3",
  snippetCode,
  commentExplanation,
}) {
  const [copyStatus, setCopyStatus] = useState(null); // 'all', 'query', or null

  const formattedContent = (
    `${commentExplanation}\n` +
    snippetCode
  );

  const handleCopy = async (type) => {
    let textToCopy = "";
    if (type === 'all') {
      // The full content includes the heading for context, comment, and query
      textToCopy = `## ${heading}\n\n${formattedContent}`;
    } else if (type === 'query') {
      textToCopy = snippetCode;
    }

    const success = await copyToClipboard(textToCopy);

    if (success) {
      setCopyStatus(type);
      // Clear the status after 2 seconds
      setTimeout(() => setCopyStatus(null), 2000);
    }
  };

  const HeadingTag = (() => {
    const s = String(headingLevel).toLowerCase().replace(/[^1-6]/g, "");
    return `h${s || 3}`; // Default to h3
  })();

  const sectionId = id || undefined;
  const headingId = heading ? `${sectionId || "sql"}-heading` : undefined;


  return (
    <section
      id={sectionId}
      className={`hero-sql-container ${colorClass} ${className}`.trim()}
      aria-label={ariaLabel}
      aria-labelledby={!ariaLabel && heading ? headingId : undefined}
      data-testid={id}
    >
      {/* Heading Explaining the Purpose */}
      {heading && React.createElement(HeadingTag, { id: headingId, className: "sql-title" }, heading)}

      {/* SQL Query Display Area */}
      <div className="sql-code-block">
        <span className="sql-comment">
          {`${commentExplanation}`}
        </span>
        <pre className="hero-copy-text">{snippetCode}</pre>
      </div>

      {/* Copy Buttons */}
      <div className="sql-buttons-wrap">
        {/* <button
          onClick={() => handleCopy('all')}
          className={`button ${copyStatus === 'all' ? 'copied' : ''}`}
          aria-label="Copy entire content"
        >
          {copyStatus === 'all' ? 'Copied with Comment!' : 'Copy with Comment'}
        </button> */}

        <button
          onClick={() => handleCopy('query')}
          className={`button ${copyStatus === 'query' ? 'copied' : ''}`}
          aria-label="Copy SQL Query only"
        >
          {copyStatus === 'query' ? 'Copied snippet!' : 'Copy snippet'}
        </button>
      </div>
    </section>
  );
}