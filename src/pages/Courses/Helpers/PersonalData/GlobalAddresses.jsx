import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import CourseSnippet from "@components/Course/CourseSnippet";
import PrsnUttar from "@components/Course/PrsnUttar";

function GlobalAddresses() {
  return (
    <>
      <Heading
        heading="Global Addresses & Postal Formats by Country"
        headingLevel="h2"
        id="pd-global-addresses-module"
      />

      <CourseContent
        heading="Country-Specific Address & Postal Structure"
        headingLevel="h3"
        colorClass="lite-blue"
        id="global-addresses-intro"
      >
        <p>
          Address forms break most often when an application assumes United States formatting globally—forcing 5-digit numeric ZIP codes on Canadian or UK users, requiring state dropdowns for countries without states, or clipping apartment and district lines.
        </p>
        <p>
          Each country block below provides complete, structurally valid street, city, region, and postal coordinates ready for checkout, tax calculation, and shipping rate verification.
        </p>
      </CourseContent>

      <Callout
        type="tip"
        title="The Copy & Mutate Strategy for Negative Address Testing"
        colorClass="green"
        id="addresses-mutate-callout"
      >
        Rather than maintaining dozens of broken address rows per country, copy a valid country address below, paste it into the form, and deliberately mutate one field at a time: drop a character from the postal code, mismatch the state/province with the postal prefix, inject special characters into the street line, or duplicate the street string to test max-length clipping.
      </Callout>

      {/* 1. UNITED STATES */}
      <CourseSnippet
        heading="United States — Valid Street, ZIP & ZIP+4"
        headingLevel="h3"
        commentExplanation="Covers standard 5-digit ZIP, leading-zero Northeast ZIP codes (which break when stored as integers), and ZIP+4 hyphenated formatting."
        id="snippet-addr-us"
        snippets={[
          { label: "Street Address (Line 1)", value: "742 Evergreen Terrace" },
          { label: "Apartment / Suite (Line 2)", value: "Apt 4B" },
          { label: "City", value: "Charlotte" },
          { label: "State", value: "NC" },
          { label: "5-Digit ZIP", value: "28202" },
          { label: "ZIP+4 Format", value: "28202-4510" },
          { label: "Leading-Zero ZIP (Boston, MA)", value: "02115" },
        ]}
      />

      {/* 2. CANADA */}
      <CourseSnippet
        heading="Canada — Valid Province & Alphanumeric Postal Code"
        headingLevel="h3"
        commentExplanation="Tests alternating letter-digit-letter space digit-letter-digit postal masks (A1A 1A1) and two-letter province codes."
        id="snippet-addr-ca"
        snippets={[
          { label: "Street Address", value: "290 Bremner Blvd, Suite 300" },
          { label: "City", value: "Toronto" },
          { label: "Province", value: "ON" },
          { label: "Postal Code (Spaced)", value: "M5V 3L9" },
          { label: "Postal Code (Unspaced)", value: "M5V3L9" },
        ]}
      />

      {/* 3. UNITED KINGDOM */}
      <CourseSnippet
        heading="United Kingdom — Valid Outward/Inward Postcodes"
        headingLevel="h3"
        commentExplanation="Verifies variable-length UK alphanumeric postcodes (5 to 7 characters plus space) where County/Region is optional."
        id="snippet-addr-uk"
        snippets={[
          { label: "Street Address", value: "221B Baker Street, Marylebone" },
          { label: "City / Post Town", value: "London" },
          { label: "Postcode (Standard)", value: "NW1 6XE" },
          { label: "Postcode (Short Outward)", value: "M1 1AE" },
        ]}
      />

      {/* 4. GERMANY */}
      <CourseSnippet
        heading="Germany — Valid Street-Number-After-Name & 5-Digit PLZ"
        headingLevel="h3"
        commentExplanation="Tests European street formatting where house numbers follow the street name alongside 5-digit Postleitzahl (PLZ) codes."
        id="snippet-addr-de"
        snippets={[
          { label: "Street & House Number", value: "Friedrichstraße 176" },
          { label: "City", value: "Berlin" },
          { label: "State (Bundesland)", value: "Berlin" },
          { label: "Postal Code (PLZ)", value: "10117" },
        ]}
      />

      {/* 5. INDIA */}
      <CourseSnippet
        heading="India — Valid Locality, State & 6-Digit PIN Code"
        headingLevel="h3"
        commentExplanation="Verifies multi-line locality/landmark fields and 6-digit numeric Postal Index Numbers (PIN)."
        id="snippet-addr-in"
        snippets={[
          { label: "Street / Building", value: "Plot 42, HITEC City Main Road" },
          { label: "Locality / Landmark", value: "Madhapur" },
          { label: "City", value: "Hyderabad" },
          { label: "State", value: "Telangana" },
          { label: "6-Digit PIN Code", value: "500081" },
        ]}
      />

      {/* 6. AUSTRALIA & JAPAN */}
      <CourseSnippet
        heading="Australia & Japan — Valid Postcode Formats"
        headingLevel="h3"
        commentExplanation="Tests 4-digit Australian postcodes and 7-digit hyphenated Japanese postal codes."
        id="snippet-addr-au-jp"
        snippets={[
          { label: "Australia Street", value: "100 George Street, The Rocks" },
          { label: "Australia City / State", value: "Sydney, NSW" },
          { label: "Australia Postcode (4 Digits)", value: "2000" },
          { label: "Japan Street / Ward", value: "1-1 Chiyoda, Chiyoda-ku" },
          { label: "Japan Prefecture / City", value: "Tokyo" },
          { label: "Japan Postal Code (7 Digits)", value: "100-0001" },
        ]}
      />

      <PrsnUttar
        id="prsn-global-addresses"
        heading="Global Addresses & Postal Formats by Country"
        qaPairs={[
          {
            question:
              "Why include a leading-zero ZIP code like 02115 in the US address section?",
            answer:
              "When backend schemas or CSV import pipelines store postal codes as integers instead of strings, leading zeros are silently stripped—turning 02115 into 2115 and breaking tax calculation, shipping label generation, and AVS billing checks.",
          },
          {
            question:
              "Why copy valid country data and mutate it manually instead of maintaining separate invalid lists per country?",
            answer:
              "Every country enforces distinct postal lengths and alphanumeric rules. Starting from a verified valid address and altering a single field isolates the exact validation rule being tested without maintaining hundreds of redundant rows.",
          },
        ]}
      />
    </>
  );
}

export default memo(GlobalAddresses);