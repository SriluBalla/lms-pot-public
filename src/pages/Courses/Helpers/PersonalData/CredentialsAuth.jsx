import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import CourseSnippet from "@components/Course/CourseSnippet";
import PrsnUttar from "@components/Course/PrsnUttar";

function CredentialsAuth() {
  return (
    <>
      <Heading
        heading="Credentials: Emails & Passwords"
        headingLevel="h2"
        id="pd-credentials-module"
      />

      <CourseContent
        colorClass="lite-blue-r"
        id="credentials-intro"
      >
        <p>
          Standard ASCII email and password patterns verify baseline validation across English and global applications. Overly rigid regex rules frequently reject legitimate multi-dot local parts, plus-aliases, government or country-code TLDs, and internationalized UTF-8 characters—while weak patterns permit protocol prefixes, unstripped whitespace, and silent database truncation.
        </p>
        <p>
          The sets below isolate standard valid formats, malformed rejections, password boundary lengths, and a dedicated international UTF-8 section so practitioners can test each layer deliberately without confusion.
        </p>
      </CourseContent>

      <Callout
        type="tip"
        title="Length-Marker Convention for Overflow Payloads"
        colorClass="green"
        id="credentials-callout"
      >
        All domains below use reserved RFC 2606 domains (<code>@example.com</code>, <code>@example.org</code>, <code>@example.gov</code>). Long boundary payloads end with explicit markers (<code>END064</code>, <code>END072</code>, <code>END260</code>) so a quick database <code>SELECT</code> immediately exposes silent column clipping.
      </Callout>

      {/* 1. VALID EMAILS */}
      <CourseSnippet
        heading="Email — Valid Formats (TLDs, Dots, Plus-Aliases & Boundaries)"
        headingLevel="h3"
        commentExplanation="Verifies acceptance of legitimate RFC 5322 email structures across diverse TLDs (.com, .org, .gov, .edu, .io, .co.uk), dot-separated local parts, plus-aliases, and 64-character local-part boundaries."
        id="snippet-email-valid"
        snippets={[
          { label: "Standard (.com)", value: "arjun.mehta@example.com" },
          { label: "Multi-Dot Local Part", value: "first.middle.last@example.com" },
          { label: "Organization TLD (.org)", value: "director.quality@example.org" },
          { label: "Government TLD (.gov)", value: "inspector.audit@agency.example.gov" },
          { label: "Education TLD (.edu)", value: "research.lab@university.example.edu" },
          { label: "Tech / Startup TLD (.io)", value: "release.engineer@platform.example.io" },
          { label: "Country Second-Level (.co.uk)", value: "compliance.lead@enterprise.example.co.uk" },
          { label: "Plus-Tag Alias (Run 01)", value: "arjun.mehta+pot01@example.com" },
          { label: "Plus-Tag Alias with Hyphen", value: "arjun.mehta+checkout-test@example.com" },
          { label: "Underscore & Numeric Local", value: "pot_user_2026@example.com" },
          { label: "Hyphenated Subdomain", value: "ops-team@us-east-1.example.com" },
          { label: "Short Local & Domain", value: "a@b.co" },
          {
            label: "Long Valid (64-Char Local Boundary)",
            value: "pot.boundary.localpart.verification.string.padding.check.0064@example.com",
          },
        ]}
      />

      {/* 2. INVALID EMAILS */}
      <CourseSnippet
        heading="Email — Invalid, Malformed & Edge-Case Rejections"
        headingLevel="h3"
        commentExplanation="Tests rejection of URL prefixes (https.), missing @ symbols, nonsense or numeric TLDs, consecutive dots, multiple @ symbols, unstripped spaces, and 260-character schema overflows."
        id="snippet-email-invalid"
        snippets={[
          { label: "URL Protocol Prefix (https.)", value: "https.email@example.com" },
          { label: "Full URL Instead of Email", value: "https://email@example.com" },
          { label: "Missing @ Symbol (Dot Only)", value: "email.email.com" },
          { label: "Plain Word Without Domain", value: "arjunmehta" },
          { label: "Oversized / Nonsense TLD", value: "email@example.emaillllll" },
          { label: "Numeric-Only TLD", value: "email@example.12345" },
          { label: "Single-Char TLD (.c)", value: "email@example.c" },
          { label: "Missing Top-Level Domain", value: "email@localhost" },
          { label: "Missing Local Part (@domain)", value: "@example.com" },
          { label: "Missing Domain (user@)", value: "arjun.mehta@" },
          { label: "Multiple @ Symbols", value: "arjun@mehta@example.com" },
          { label: "Consecutive Dots in Local", value: "email..test@example.com" },
          { label: "Consecutive Dots in Domain", value: "email@example..com" },
          { label: "Leading Dot in Local Part", value: ".arjun@example.com" },
          { label: "Trailing Dot Before @", value: "arjun.@example.com" },
          { label: "Leading & Trailing Whitespace", value: "  arjun.mehta@example.com  " },
          { label: "Embedded Space in Address", value: "arjun mehta@example.com" },
          { label: "Illegal Special Characters", value: "arjun()<>[]:;@example.com" },
          {
            label: "Oversized Overflow (260 Chars)",
            value:
              "overflow.email.localpart.exceeding.standard.rfc.limits.by.repeating.characters.until.database.varchar.columns.break.or.truncate.payloads.cleanly.beyond.two.hundred.fifty.four.characters.total.length.check.for.api.validation.and.schema.safety.END260@example.com",
          },
        ]}
      />

      {/* 3. VALID PASSWORDS */}
      <CourseSnippet
        heading="Password — Valid Short, Complex & Long Payloads"
        headingLevel="h3"
        commentExplanation="Covers exact 8-character and 12-character policy minimums, punctuation sets, and 64-to-72-character long strings to verify bcrypt hashing boundaries."
        id="snippet-password-valid"
        snippets={[
          { label: "Valid Minimum (8 Chars)", value: "Pot#2026" },
          { label: "Valid Enterprise Min (12 Chars)", value: "PotAudit#26!" },
          { label: "Valid Standard (16 Chars)", value: "TrutH#360!Audit9" },
          { label: "Extended Punctuation Mix", value: "P@ss_w0rd$360~Check^&*" },
          { label: "Quoted & Bracket Symbols", value: "Pot[2026]{Audit}'360'!" },
          {
            label: "Valid Long (64 Chars)",
            value: "Pot360#ValidLongBoundaryPasswordStringForAuthTestingCheck_END064!",
          },
          {
            label: "Bcrypt 72-Byte Edge Boundary",
            value: "Pot360#ExactSeventyTwoCharacterPasswordBoundaryCheckForBcryptHash_END072!",
          },
        ]}
      />

      {/* 4. INVALID PASSWORDS */}
      <CourseSnippet
        heading="Password — Invalid, Weak & Overflow Payloads"
        headingLevel="h3"
        commentExplanation="Verifies rejection of sub-minimum lengths, missing complexity classes, whitespace-only entries, and oversized credential buffers."
        id="snippet-password-invalid"
        snippets={[
          { label: "Too Short (4 Chars)", value: "Ab1!" },
          { label: "Just Under 8-Char Min (7 Chars)", value: "Pot#202" },
          { label: "Lowercase Only", value: "alllowercasepassword" },
          { label: "Uppercase Only", value: "ALLUPPERCASEPASSWORD" },
          { label: "Digits Only", value: "123456789012" },
          { label: "Missing Special Symbol", value: "PotAudit2026" },
          { label: "Missing Number", value: "PotAudit#Pass!" },
          { label: "Whitespace Only (10 Spaces)", value: "          " },
          { label: "Leading & Trailing Spaces", value: " TrutH#360!Audit9 " },
          {
            label: "Oversized Overflow (160 Chars)",
            value:
              "OverflowPassword#2026!ExceedingTypicalMaxLengthPoliciesToVerifyWhetherAuthEndpointsRejectOrSilentlyTruncateLongCredentialInputsAtTheHashingLayer_Boundary_END160!",
          },
        ]}
      />

      {/* 5. MULTILINGUAL & INTERNATIONALIZED UTF-8 CREDENTIALS */}
      <CourseSnippet
        heading="International & Multilingual Credentials (UTF-8 / EAI)"
        headingLevel="h3"
        commentExplanation="Dedicated non-ASCII email and password samples (German, French, Spanish, Japanese) for testing SMTPUTF8 / Email Address Internationalization (EAI) and Unicode password hashing."
        id="snippet-multilingual-credentials"
        snippets={[
          { label: "German Umlaut Email", value: "jürgen.müller@beispiel.example.de" },
          { label: "French Accent Email", value: "élodie.lefevre@société.example.fr" },
          { label: "Spanish Tilde Email", value: "carlos.peña@compañía.example.es" },
          { label: "Japanese Local Part Email", value: "テスト太郎@example.jp" },
          { label: "German / French UTF-8 Password", value: "Sicherheit#2026_Ümlaut!" },
          { label: "Spanish / Japanese UTF-8 Password", value: "Contraseña#360_検証!" },
        ]}
      />

      <PrsnUttar
        id="prsn-credentials-auth"
        heading="Credentials: Emails & Passwords"
        qaPairs={[
          {
            question:
              "Why keep multilingual UTF-8 emails and passwords in a separate card from standard ASCII payloads?",
            answer:
              "Many legacy mail servers and identity providers intentionally restrict email local parts to ASCII characters under older RFC rules. Separating UTF-8 / EAI samples prevents false failures during baseline ASCII smoke checks while giving practitioners ready-made probes when auditing internationalized sign-up flows.",
          },
          {
            question:
              "Why test malformed email formats like https.email@example.com or email@example.emaillllll?",
            answer:
              "Basic client-side masks frequently check only for an '@' and a dot—letting URL prefixes or 10-character nonsense TLDs pass through to the backend where transactional mailers reject them with unhandled 400 or 500 errors.",
          },
        ]}
      />
    </>
  );
}

export default memo(CredentialsAuth);