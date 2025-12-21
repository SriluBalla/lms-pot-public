import React, { useMemo, useState } from "react";
import PropTypes from "prop-types";

export default function ExamLinksTable({ data = [] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortColumn, setSortColumn] = useState("member_name");
  const [sortAsc, setSortAsc] = useState(true);

  // --- helpers ---------------------------------------------------------------
  const cmpText = (a = "", b = "") =>
    String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: "base" });
  const cmpNumber = (a, b) => (a ?? -Infinity) - (b ?? -Infinity);
  const cmpDate = (a, b) => Date.parse(a || 0) - Date.parse(b || 0);

  const isExpired = (row) =>
    !!row.expires_at && Date.parse(row.expires_at) < Date.now() && !row.completed_at;

  // status object used for display + sorting
  const statusOf = (row) => {
    if (row.completed_at) return { key: "completed", label: "✅ Completed", rank: 3 };
    if (isExpired(row)) return { key: "expired", label: "⛔️ Expired", rank: 1 };
    return { key: "pending", label: "⏳ Pending", rank: 2 };
  };

  const handleSort = (key) => {
    if (key === sortColumn) setSortAsc((s) => !s);
    else {
      setSortColumn(key);
      setSortAsc(true);
    }
  };
  const onHeaderKey = (key) => (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleSort(key);
    }
  };
  const getSortArrow = (col) =>
    sortColumn === col ? (sortAsc ? "⬆️" : "⬇️") : "↕️";

  const formatDate = (dt) => (dt ? new Date(dt).toLocaleString() : "—");
  const formatScore = (percent) => {
    if (percent == null) return "—";
    const label = `${percent}%`;
    if (percent < 75) return `❌ ${label}`;
    if (percent < 85) return `⚠️ ${label}`;
    return `✅ ${label}`;
  };

  // --- comparators (operate on whole rows) -----------------------------------
  const rowComparators = {
    member_name: (a, b) => cmpText(a.member_name, b.member_name),
    cert_name: (a, b) => cmpText(a.cert_name, b.cert_name),
    password: (a, b) => cmpText(a.password, b.password),
    expires_at: (a, b) => cmpDate(a.expires_at, b.expires_at),
    completed_at: (a, b) => cmpDate(a.completed_at, b.completed_at),
    status: (a, b) => {
      const A = statusOf(a);
      const B = statusOf(b);
      // sort by rank first (Expired 1 → Pending 2 → Completed 3), then by expires date
      return A.rank !== B.rank ? A.rank - B.rank : cmpDate(a.expires_at, b.expires_at);
    },
    score_percent: (a, b) => cmpNumber(a.score_percent, b.score_percent),
  };

  // --- filter + sort ---------------------------------------------------------
  const filteredSortedData = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = q
      ? data.filter(
          (row) =>
            (row.member_name || "").toLowerCase().includes(q) ||
            (row.cert_name || "").toLowerCase().includes(q)
        )
      : data;

    const cmp = rowComparators[sortColumn] || rowComparators.member_name;
    const sorted = [...filtered].sort((a, b) => {
      const res = cmp(a, b);
      return sortAsc ? res : -res;
    });
    return sorted;
  }, [data, searchQuery, sortColumn, sortAsc]);

  // --- render ----------------------------------------------------------------
  return (
    <div className="exam-links">
      <div className="exam-links__toolbar">
        <input
          type="search"
          className="exam-links__search"
          placeholder="Search by user or certificate…"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Search rows by user or certificate"
        />
        <div className="exam-links__count" aria-live="polite">
          {filteredSortedData.length} result{filteredSortedData.length === 1 ? "" : "s"}
        </div>
      </div>

      <div className="table table--scroll">
        <div className="table-responsive">
          <table className="table__el">
            <caption className="sr-only">Issued exams with status and results</caption>
            <thead>
              <tr>
                {[
                  ["member_name", "Member Name"],
                  ["cert_name", "Certificate"],
                  ["password", "Password"],
                  ["expires_at", "Expires"],
                  ["status", "Status"],
                  ["completed_at", "Completed On"],
                  ["score_percent", "Result"],
                ].map(([key, label]) => (
                  <th
                    key={key}
                    scope="col"
                    aria-sort={
                      sortColumn === key ? (sortAsc ? "ascending" : "descending") : "none"
                    }
                  >
                    <button
                      type="button"
                      className="th-btn"
                      onClick={() => handleSort(key)}
                      onKeyDown={onHeaderKey(key)}
                      aria-label={`Sort by ${label}`}
                      title={`Sort by ${label}`}
                    >
                      <span>{label}</span>
                      <span className="th-btn__arrow">{getSortArrow(key)}</span>
                    </button>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {filteredSortedData.map((row, index) => {
                const st = statusOf(row);
                return (
                  <tr key={row.exam_uuid || index}>
                    <th scope="row">
                      <strong>{row.member_name || "N/A"}</strong>
                    </th>
                    <td>{row.cert_name || "N/A"}</td>
                    <td><code>{row.password || "—"}</code></td>
                    <td>{formatDate(row.expires_at)}</td>
                    <td>{st.label}</td>
                    <td>{formatDate(row.completed_at)}</td>
                    <td style={{ textAlign: "right" }}>{formatScore(row.score_percent)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

ExamLinksTable.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      member_name: PropTypes.string.isRequired,
      cert_name: PropTypes.string.isRequired,
      password: PropTypes.string,
      expires_at: PropTypes.string.isRequired,  // ISO-ish date string
      completed_at: PropTypes.string,           // nullable
      score_percent: PropTypes.number,          // nullable
      exam_uuid: PropTypes.string.isRequired,
    })
  ).isRequired,
};
