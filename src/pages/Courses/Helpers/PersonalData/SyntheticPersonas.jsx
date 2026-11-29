import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import CourseSnippet from "@components/Course/CourseSnippet";
import PrsnUttar from "@components/Course/PrsnUttar";

function SyntheticPersonas() {
  return (
    <>
      <Heading
        heading="Synthetic Personas & Inbox Plus-Aliasing Recipes"
        headingLevel="h2"
        id="pd-synthetic-personas-module"
      />

      <CourseContent
        colorClass="lite-blue-r"
        id="personas-intro"
      >
        <p>
          End-to-end registration, KYC, tax, and checkout flows require cohesive identities where name, phone number, birth date, state/region, and postal code align. Using real customer or employee PII in test environments violates data privacy boundaries and risks accidental email or SMS dispatches.
        </p>
        <p>
          The persona bundles below pair ready-to-copy regional identities with Gmail/Workspace plus-aliasing patterns so every test run generates a unique database record while routing all verification codes and receipts into one controlled test inbox.
        </p>
      </CourseContent>

      <Callout
        type="tip"
        title="Inbox-Verifiable Plus-Aliasing Cookbook (yourname+tag@gmail.com)"
        colorClass="green"
        id="personas-aliasing-callout"
      >
        Most modern email providers (Gmail, Google Workspace, Outlook/Microsoft 365, Fastmail) ignore everything after a <code>+</code> sign in the local part and deliver mail directly to the base inbox. Combine any persona below with a structured tag—such as <code>base+nc-adult01@gmail.com</code>, <code>base+ca-tax02@gmail.com</code>, or <code>base+rbac-admin@gmail.com</code>—to receive real OTPs and activation links while keeping every test user isolated in the database.
      </Callout>

      {/* PLUS-ALIASING RECIPES */}
      <CourseSnippet
        heading="Creative Plus-Aliasing Patterns for Real Inbox Verification"
        headingLevel="h3"
        commentExplanation="Replace 'tester' with an active test mailbox prefix to generate traceable, self-documenting user accounts per scenario."
        id="snippet-plus-aliasing"
        snippets={[
          { label: "Persona + Region Tag", value: "tester+us-nc-01@gmail.com" },
          { label: "Role / RBAC Permission Tag", value: "tester+role-admin@gmail.com" },
          { label: "Feature / Sprint Audit Tag", value: "tester+checkout-3ds@gmail.com" },
          { label: "Date + Run Counter Tag", value: "tester+20261129-run1@gmail.com" },
          { label: "Vendor / Third-Party Build Tag", value: "tester+vendor-audit@gmail.com" },
        ]}
      />

      {/* PERSONA 01: US EAST COAST (NC) */}
      <CourseSnippet
        heading="Persona 01 — US Standard Adult (North Carolina)"
        headingLevel="h3"
        commentExplanation="Complete US East Coast identity with reserved 555-01xx phone exchange for standard registration, billing, and shipping workflows."
        id="snippet-persona-us-nc"
        snippets={[
          { label: "Full Name", value: "Maya Linwood" },
          { label: "Email (Template)", value: "maya.linwood+us-nc01@example.com" },
          { label: "Phone (US)", value: "+1-704-555-0142" },
          { label: "Date of Birth (Adult)", value: "1991-06-15" },
          { label: "Street Address", value: "742 Evergreen Terrace, Apt 4B" },
          { label: "City", value: "Charlotte" },
          { label: "State", value: "NC" },
          { label: "Postal Code", value: "28202" },
        ]}
      />

      {/* PERSONA 02: US WEST COAST (CA - CCPA / HIGH TAX) */}
      <CourseSnippet
        heading="Persona 02 — US West Coast Adult (California / CCPA)"
        headingLevel="h3"
        commentExplanation="California persona for testing state-level privacy flags (CCPA/CPRA), Pacific timezone scheduling, and state sales tax rules."
        id="snippet-persona-us-ca"
        snippets={[
          { label: "Full Name", value: "Devon Vance-Kowalski" },
          { label: "Email (Template)", value: "devon.vk+us-ca02@example.com" },
          { label: "Phone (US)", value: "+1-415-555-0198" },
          { label: "Date of Birth (Adult)", value: "1986-11-03" },
          { label: "Street Address", value: "1455 Market Street, Floor 8" },
          { label: "City", value: "San Francisco" },
          { label: "State", value: "CA" },
          { label: "Postal Code", value: "94103" },
        ]}
      />

      {/* PERSONA 03: US NORTHEAST (NY - LEADING ZERO / AGE-GATE MINOR) */}
      <CourseSnippet
        heading="Persona 03 — US Minor / Age-Gate Boundary (New York)"
        headingLevel="h3"
        commentExplanation="Under-18 synthetic profile for auditing COPPA/age-restriction gates, parental consent flows, and New York tax/billing rules."
        id="snippet-persona-us-ny-minor"
        snippets={[
          { label: "Full Name", value: "Liam O'Connor" },
          { label: "Email (Template)", value: "liam.oconnor+us-ny-minor@example.com" },
          { label: "Phone (US)", value: "+1-212-555-0174" },
          { label: "Date of Birth (Under-18)", value: "2013-08-22" },
          { label: "Street Address", value: "350 Fifth Avenue, Suite 2100" },
          { label: "City", value: "New York" },
          { label: "State", value: "NY" },
          { label: "Postal Code", value: "10118" },
        ]}
      />

      {/* PERSONA 04: CANADA (ONTARIO) */}
      <CourseSnippet
        heading="Persona 04 — Canadian Adult Profile (Ontario)"
        headingLevel="h3"
        commentExplanation="North American cross-border persona for testing CAD currency switching, HST tax calculation, and alphanumeric postal codes."
        id="snippet-persona-ca"
        snippets={[
          { label: "Full Name", value: "Claire Tremblay" },
          { label: "Email (Template)", value: "claire.tremblay+ca-on04@example.ca" },
          { label: "Phone (Canada)", value: "+1-416-555-0163" },
          { label: "Date of Birth (Adult)", value: "1993-04-19" },
          { label: "Street Address", value: "290 Bremner Blvd, Suite 300" },
          { label: "City", value: "Toronto" },
          { label: "Province", value: "ON" },
          { label: "Postal Code", value: "M5V 3L9" },
        ]}
      />

      {/* PERSONA 05: UNITED KINGDOM (GDPR / LEAP DAY) */}
      <CourseSnippet
        heading="Persona 05 — United Kingdom Adult (GDPR & Leap-Day DOB)"
        headingLevel="h3"
        commentExplanation="UK persona combining GDPR consent prompts, GBP currency formatting, UK postcode syntax, and a February 29 leap-day birth date."
        id="snippet-persona-uk"
        snippets={[
          { label: "Full Name", value: "Sébastien Lindqvist-O'Malley" },
          { label: "Email (Template)", value: "sebastien.lo+uk-lon05@example.co.uk" },
          { label: "Phone (UK E.164)", value: "+442079460192" },
          { label: "Date of Birth (Leap Day)", value: "1996-02-29" },
          { label: "Street Address", value: "221B Baker Street, Marylebone" },
          { label: "City", value: "London" },
          { label: "Postal Code", value: "NW1 6XE" },
        ]}
      />

      {/* PERSONA 06: INDIA (BENGALURU / HYDERABAD) */}
      <CourseSnippet
        heading="Persona 06 — India Adult Profile (Telangana)"
        headingLevel="h3"
        commentExplanation="APAC regional persona for testing +91 E.164 phone validation, INR currency formatting, and 6-digit PIN code lookups."
        id="snippet-persona-in"
        snippets={[
          { label: "Full Name", value: "Ananya Deshmukh" },
          { label: "Email (Template)", value: "ananya.deshmukh+in-tg06@example.in" },
          { label: "Phone (India E.164)", value: "+919876543210" },
          { label: "Date of Birth (Adult)", value: "1994-10-08" },
          { label: "Street Address", value: "Plot 42, HITEC City Main Road, Madhapur" },
          { label: "City", value: "Hyderabad" },
          { label: "State", value: "Telangana" },
          { label: "Postal Code (PIN)", value: "500081" },
        ]}
      />

      {/* DIVERSE VALID NAME PROBES */}
      <CourseSnippet
        heading="Diverse Valid Name & Boundary Probes"
        headingLevel="h3"
        commentExplanation="Standalone name edge cases (single-character initials, two-letter surnames, non-Latin scripts, and length markers) to swap into any persona above."
        id="snippet-diverse-names"
        snippets={[
          { label: "Single-Character Initial", value: "K" },
          { label: "Two-Character Surname", value: "Li" },
          { label: "Multi-Part Space Surname", value: "De La Cruz" },
          { label: "Japanese Kanji Name", value: "佐藤 健太" },
          { label: "Arabic RTL Script Name", value: "ليلى المنصور" },
          { label: "Whitespace-Only Probe", value: "     " },
          {
            label: "Long Truncation Probe (120 Chars)",
            value:
              "Maximilian Bartholomew Constantinos Alexandros Nathaniel Montgomery-Fitzgerald-Worthington-Kensington-Smythe_END120",
          },
        ]}
      />

      <PrsnUttar
        id="prsn-synthetic-personas"
        heading="Synthetic Personas & Inbox Plus-Aliasing Recipes"
        qaPairs={[
          {
            question:
              "How do plus-aliased emails help trace database records during multi-user testing?",
            answer:
              "Encoding the test persona and scenario directly into the tag (for example, tester+us-ca02@gmail.com) makes every row in the users and audit_logs tables self-identifying while routing all OTP codes and confirmation emails to a single monitored inbox.",
          },
          {
            question:
              "Why pair a specific state or country with a matching postal code and phone format in each persona?",
            answer:
              "Checkout and tax APIs cross-validate state/province, postal prefix, and country code together. Using coherent regional personas prevents false address-verification rejections while testing regional tax rules, currency formatting, and privacy consent banners.",
          },
        ]}
      />
    </>
  );
}

export default memo(SyntheticPersonas);