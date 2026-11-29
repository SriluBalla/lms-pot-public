import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import CourseSnippet from "@components/Course/CourseSnippet";
import PrsnUttar from "@components/Course/PrsnUttar";

function BoundaryPayloads() {
  return (
    <>
      <CourseContent
        colorClass="lite-blue-r"
        id="boundary-payloads-intro"
      >
        <p>
          Every text box, search bar, file upload name, and JSON attribute is an entry point into a chain of input parsers, regex evaluators, serialization engines, and database column constraints. Standard alphanumeric inputs verify happy-path rendering while leaving silent truncation, multi-byte UTF-8 crashes, floating-point drift, and unescaped script execution completely untested.
        </p>
        <p>
          The payload sets below provide deterministic length-marked strings, Unicode edge cases, invisible whitespace characters, numeric extremes, and non-destructive security canaries ready for one-click copy and paste.
        </p>
      </CourseContent>

      <Callout
        type="warning"
        title="Authorized Lower-Environment Usage Only"
        colorClass="amber"
        id="boundary-payloads-callout"
      >
        Execute fuzzing, overflow, and canary probes strictly against <strong>authorized lower environments</strong> (DEV, QA, or Staging). All XSS, SQL, and CSV formula probes below are non-destructive diagnostic strings engineered to verify output encoding and parameterized query safety without mutating schema state.
      </Callout>

      {/* =========================================================
          1. EXACT LENGTH & TRUNCATION PROBES
         ========================================================= */}
      <Heading
        heading="Exact Length & Database Truncation Probes"
        headingLevel="h2"
        id="bp-section-length"
      />

      <CourseSnippet

        commentExplanation="Each string is padded to an exact character count and terminated with an explicit marker (END050, END255, END1000). Querying the database after submission immediately reveals whether trailing characters persisted intact or were silently clipped by VARCHAR limits."
        id="snippet-bp-lengths"
        snippets={[
          {
            label: "Exact 20 Characters",
            value: "POT_Length_Probe_020",
          },
          {
            label: "Exact 50 Characters",
            value: "POT_Boundary_String_Padding_Verification_Check_050",
          },
          {
            label: "Exact 100 Characters",
            value:
              "POT_Boundary_String_Padding_Verification_Payload_For_Varchar_Column_Length_Audit_Inspection_Check100",
          },
          {
            label: "Exact 255 Characters (VARCHAR Max)",
            value:
              "POT_Boundary_String_Padding_Verification_Payload_Designed_To_Match_Standard_SQL_Varchar_Two_Hundred_Fifty_Five_Character_Column_Limits_Without_Overflowing_Into_Truncation_Errors_During_Form_Or_API_Persistence_Audits_Across_Relational_Tables_Check_END_255",
          },
          {
            label: "256 Characters (VARCHAR+1 Overflow)",
            value:
              "POT_Boundary_String_Padding_Verification_Payload_Designed_To_Exceed_Standard_SQL_Varchar_Two_Hundred_Fifty_Five_Character_Column_Limits_By_Exactly_One_Byte_To_Expose_Silent_Clipping_Or_Unhandled_500_Data_Truncation_Exceptions_In_Relational_Tables_END_0256",
          },
          {
            label: "1,000 Characters (Regex & Buffer Stress)",
            value: `${"POT_1000_Char_Stress_Block_".repeat(36)}END_1000`,
          },
        ]}
      />

      {/* =========================================================
          2. UNICODE, MULTI-BYTE UTF-8 & RTL SCRIPTS
         ========================================================= */}
      <Heading
        heading="Unicode, Multi-Byte UTF-8 & Bidirectional Text"
        headingLevel="h2"
        id="bp-section-unicode"
      />

      <CourseSnippet
        heading="Multi-Byte Characters, Emojis & RTL Strings"
        headingLevel="h3"
        commentExplanation="Exposes discrepancies between JavaScript UTF-16 code-unit length (.length) and database UTF-8 byte allocations, legacy latin1 column crashes, and broken CSV/PDF exports."
        id="snippet-bp-unicode"
        snippets={[
          { label: "4-Byte Emoji Sequence (ZWJ Family)", value: "Audit 👨‍👩‍👧‍👦🚀🔥✅ Complete" },
          { label: "European Diacritics & Ligatures", value: "Søren Æblegård-Müller Straße" },
          { label: "CJK Multi-Byte Characters", value: "ソフトウェア品質保証テスト 漢字" },
          { label: "Right-to-Left (Arabic / Hebrew)", value: "اختبار تكامل البرمجيات שלום" },
          { label: "Mixed LTR + RTL Bidirectional Text", value: "Order #9042 — العميل المميز — Approved" },
          { label: "Combining Accent Marks (Zalgo Light)", value: "T̸e̷s̸t̵i̸n̷g̵ 360°" },
        ]}
      />

      {/* =========================================================
          3. WHITESPACE, NULL & INVISIBLE CHARACTERS
         ========================================================= */}
      <Heading
        heading="Whitespace, Delimiter & Invisible Control Probes"
        headingLevel="h2"
        id="bp-section-whitespace"
      />

      <CourseSnippet
        heading="Leading/Trailing Spaces, Zero-Width & Line Breaks"
        headingLevel="h3"
        commentExplanation="Verifies input trimming, empty-string rejection, and safe serialization of tabs, newlines, and invisible Unicode separators."
        id="snippet-bp-whitespace"
        snippets={[
          { label: "Spaces Only (8 Spaces)", value: "        " },
          { label: "Leading & Trailing Padding", value: "   Trimmed Payload Check   " },
          { label: "Internal Multiple Spaces", value: "Multiple     Internal     Spaces" },
          { label: "Zero-Width Space (U+200B)", value: "Zero\u200BWidth\u200BSpace" },
          { label: "Non-Breaking Space (U+00A0)", value: "Non\u00A0Breaking\u00A0Space" },
          { label: "Tab & Newline Injection", value: "LineOne\tTabbed\nLineTwo" },
          { label: "String Literal 'null' & 'undefined'", value: "null" },
          { label: "String Literal 'NaN'", value: "NaN" },
        ]}
      />

      {/* =========================================================
          4. NUMERIC, CURRENCY & PRECISION BOUNDARIES
         ========================================================= */}
      <Heading
        heading="Numeric, Currency & Floating-Point Boundaries"
        headingLevel="h2"
        id="bp-section-numeric"
      />

      <CourseSnippet
        heading="Zero, Negative, Sub-Cent & Integer Overflow Values"
        headingLevel="h3"
        commentExplanation="Tests cart totals, quantity selectors, discount inputs, and API numeric fields against negative injection, zero-dollar gateway bypasses, floating-point rounding drift, and 32/64-bit integer limits."
        id="snippet-bp-numeric"
        snippets={[
          { label: "Zero Value", value: "0" },
          { label: "Zero Decimal Currency", value: "0.00" },
          { label: "Negative Penny (-0.01)", value: "-0.01" },
          { label: "Negative Integer (-1)", value: "-1" },
          { label: "Sub-Cent Precision (4 Decimals)", value: "19.9999" },
          { label: "Classic Float Drift (0.1 + 0.2)", value: "0.30000000000000004" },
          { label: "Max 32-Bit Signed Integer", value: "2147483647" },
          { label: "32-Bit Signed Overflow (+1)", value: "2147483648" },
          { label: "Scientific Notation String", value: "1e10" },
        ]}
      />

      {/* =========================================================
          5. NON-DESTRUCTIVE SECURITY & INJECTION CANARIES
         ========================================================= */}
      <Heading
        heading="Non-Destructive Security & Sanitization Canaries"
        headingLevel="h2"
        id="bp-section-security"
      />

      <CourseSnippet
        heading="XSS, SQL Quote, CSV Formula & Path Traversal Canaries"
        headingLevel="h3"
        commentExplanation="Harmless diagnostic strings to confirm HTML entity escaping, parameterized SQL execution, spreadsheet export neutralization, and directory path sanitization."
        id="snippet-bp-security"
        snippets={[
          {
            label: "XSS Script Tag Canary",
            value: "<script>console.warn('POT_XSS_SCRIPT_CANARY')</script>",
          },
          {
            label: "XSS Event Handler Canary",
            value: "<img src=x onerror=console.warn('POT_XSS_IMG_CANARY')>",
          },
          {
            label: "XSS SVG Onload Canary",
            value: "<svg/onload=console.warn('POT_XSS_SVG_CANARY')>",
          },
          {
            label: "SQL Single-Quote Escape Probe",
            value: "O'Reilly' OR '1'='1",
          },
          {
            label: "SQL Comment Terminator Probe",
            value: "admin'--",
          },
          {
            label: "CSV Spreadsheet Formula Canary",
            value: "=2+5",
          },
          {
            label: "Path Traversal String Probe",
            value: "../../../../etc/passwd",
          },
          {
            label: "Template Injection Probe (SSTI)",
            value: "{{7*7}}",
          },
        ]}
      />

      <PrsnUttar
        id="prsn-boundary-payloads"
        heading="Boundary & Input Resilience Toolkit"
        qaPairs={[
          {
            question:
              "Why test both 255-character and 256-character strings against text fields?",
            answer:
              "Relational databases commonly define text columns as VARCHAR(255). A 255-character payload verifies that maximum valid data commits without error, while a 256-character payload exposes whether the API rejects excess input with a clean 400/422 validation error, silently truncates the trailing byte, or crashes with an unhandled 500 database exception.",
          },
          {
            question:
              "How does the =2+5 CSV formula canary uncover hidden export risks?",
            answer:
              "Web interfaces safely render '=2+5' as plain text inside HTML DOM nodes. When an admin exports that record to a CSV file and opens it in desktop spreadsheet software, unescaped leading '=', '+', '-', or '@' characters execute as live spreadsheet formulas—indicating a CSV formula injection vulnerability.",
          },
          {
            question:
              "Why test multi-byte emojis alongside standard length limits?",
            answer:
              "A single family emoji sequence (👨‍👩‍👧‍👦) counts as 11 code units in JavaScript string.length and consumes 25 bytes in UTF-8 storage. Input fields that validate character count on the client without checking byte length can still trigger database column truncation errors on insert.",
          },
        ]}
      />
    </>
  );
}

export default memo(BoundaryPayloads);