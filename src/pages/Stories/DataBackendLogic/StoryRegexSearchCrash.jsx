import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";

function StoryRegexSearchCrash() {
  return (
    <article className="story-module" id="story-regex-search">
      <Heading
        heading="HelpDesk Pro : Global Knowledge Base : Catastrophic Regex Backtracking Locks Event Loop"
        headingLevel="h2"
        id="regex-search-heading"
      />

      <CourseContent
        imageSrc="images/story/RegexCrash.png"
        imagePosition="right"
        colorClass="purple-r"
        imageAlt="Server CPU graph spiking to 100 percent due to regular expression backtracking"
      >
        <p>
          A customer support ticketing portal included a global search bar to locate articles, client tickets, 
          and incident logs. The user story read: <em>"Allow agents to perform fuzzy pattern searches across tickets 
          by entering keyword patterns into the search box."</em>
        </p>
        <p>
          In test environments, QA entered realistic queries: "reset password", "billing failure", and "error 404". 
          The search returned relevant tickets in milliseconds, the user interface filtered accurately, and the 
          feature passed inspection.
        </p>
        <p>
          To enable flexible token matching, the developer constructed a dynamic server-side regular expression containing 
          nested quantifiers: <code>([a-zA-Z0-9]+)*$</code>.
        </p>
        <p>
          In production, a frustrated agent copied an entire raw Java stack trace containing 800 characters and pasted 
          it into the search bar. The unanchored, nested regular expression encountered non-matching punctuation at the 
          tail end of the input, triggering catastrophic backtracking ($O(2^n)$ complexity). The regex engine attempted 
          billions of branch permutations, pegging the single-threaded CPU at 100%. The Node.js event loop froze solid, 
          halting API request handling across the entire support platform.
        </p>
      </CourseContent>

      <Callout type="danger" compact>
        <p>
          <strong>Root Cause:</strong> Unsanitized user search strings evaluated against an unanchored regular expression 
          with nested quantifiers, causing exponential algorithmic complexity (Catastrophic Backtracking / ReDoS).
        </p>
      </Callout>

      <Callout type="warning" compact>
        <p>
          <strong>Missed Opportunity:</strong> Checking short, tidy search terms instead of testing parser boundary limits 
          with unformatted blobs, multi-byte sequences, and symbol-heavy strings.
        </p>
      </Callout>

      <Columns
        heading="The Forensic Divergence"
        headingLevel="h3"
        columns={[
          {
            title: "QA Checking",
            colorClass: "red-c",
            itemsAs: "ul",
            items: [
              <><strong>Polite Input Checks:</strong> Tested only short, clean words that humans type when calm.</>,
              <><strong>Functional Scope:</strong> Verified that matching tickets appeared without measuring search thread latency.</>,
              <><strong>Format Bias:</strong> Assumed search boxes only ever receive alphanumeric keywords.</>,
            ],
          },
          {
            title: "POT Testing 360°",
            colorClass: "green-c",
            itemsAs: "ul",
            items: [
              <><strong>The Settled Threshold:</strong> Evaluates parser performance when the frontend input sends raw inputs to live backend parsing engines.</>,
              <><strong>Parser Stress Audit:</strong> Injects messy, nested, and boundary strings (stack traces, JSON blobs, regex metacharacters) to evaluate complexity limits.</>,
              <><strong>The Release Demo:</strong> Demonstrates search timeouts and query execution caps live, proving that complex inputs cannot lock the event loop.</>,
            ],
          },
        ]}
      />

      <PrsnUttar
        id="prsn-regex-search"
        heading="The Input Complexity Trap"
        colorClass="prsn"
        qaPairs={[
          {
            question: "What is Regular Expression Denial of Service (ReDoS)?",
            answer:
              "ReDoS happens when a regular expression with nested quantifiers (like `(a+)+`) attempts to match a string that almost matches, but fails at the very end. The regex engine backtracks through every possible combination of splits to find a match. With an 80-character string, this can require quintillions of calculations, pinning the CPU at 100% and freezing the server.",
          },
          {
            question: "How do you prevent catastrophic backtracking in search fields?",
            answer:
              "Never evaluate raw user input directly inside complex regex patterns. Production search engines use specialized full-text indexing (such as PostgreSQL tsvector or Elasticsearch), enforce strict input length boundaries, and run pattern evaluations inside execution workers equipped with microsecond timeout caps.",
          },
        ]}
      />
    </article>
  );
}

export default memo(StoryRegexSearchCrash);