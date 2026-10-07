import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";

function StoryFloatingPenny() {
  return (
    <article className="story-module" id="story-floating-penny">
      <Heading
        heading="SaaSMetrics : Subscription Proration : IEEE 754 Floating-Point Fractional Cent Drift"
        headingLevel="h2"
        id="floating-penny-heading"
      />

      <CourseContent
        imageSrc="images/story/FloatingPenny.png"
        imagePosition="right"
        colorClass="purple-c"
        imageAlt="Calculator displaying recurring floating-point rounding errors in financial transactions"
      >
        <p>
          A subscription billing platform introduced mid-cycle plan upgrades with automated proration. 
          When a user upgraded their plan halfway through a 30-day month, the system calculated the unused days 
          on the old tier, credited the balance, and charged the daily fractional difference for the new tier.
        </p>
        <p>
          In test environments, QA verified clean mid-month upgrades on the 15th of the month. Upgrading from a 
          $30/month tier to a $60/month tier produced clean numbers: $15 credit, $30 charge, net due: $15.00. 
          The formula checked out, the assertions passed, and the build deployed.
        </p>
        <p>
          In live usage, customers upgraded on arbitrary calendar dates across 31-day months. A customer 
          upgrading a $29/month plan on day 11 produced daily fractions calculated in Node.js using native 
          IEEE 754 double-precision floats: <code>29 / 31 = 0.9354838709677419</code>.
        </p>
        <p>
          The math logic executed sequential additions and subtractions across multiple addons. Tiny binary 
          rounding imprecisions accumulated, yielding an unrounded payload value like <code>14.200000000000001</code>. 
          When transmitted to downstream banking gateways enforcing strict ISO 4217 two-decimal monetary schemas, 
          the payment requests failed validation. Meanwhile, invoices generated in the database drifted out of balance 
          with accounting ledgers by single pennies across thousands of customer accounts.
        </p>
      </CourseContent>

      <Callout type="danger" compact>
        <p>
          <strong>Root Cause:</strong> Performing financial arithmetic with native floating-point numbers instead of 
          using fixed-point arbitrary-precision decimals or storing currency strictly as integer cents.
        </p>
      </Callout>

      <Callout type="warning" compact>
        <p>
          <strong>Missed Opportunity:</strong> Testing currency math only with clean numbers divisible by 30 days 
          instead of probing non-terminating fractional recurring sums across irregular calendar cycles.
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
              <><strong>Round-Number Verification:</strong> Tested prorations using $30 and $60 values on mid-month dates that produced clean whole numbers.</>,
              <><strong>DOM Inspection:</strong> Verified that the frontend displayed <code>$14.20</code> via <code>.toFixed(2)</code> formatting, masking the raw backend float.</>,
              <><strong>Ledger Blindness:</strong> Never cross-checked accounting debit/credit sum balances in database rows.</>,
            ],
          },
          {
            title: "POT Testing 360°",
            colorClass: "green-c",
            itemsAs: "ul",
            items: [
              <><strong>The Settled Threshold:</strong> Evaluates arithmetic across the entire pipeline: calculation engine, serialized JSON payload, and database ledger columns.</>,
              <><strong>Fractional Stress Audit:</strong> Intentionally uses prime numbers and irregular day offsets ($17 across 31 days) to expose floating-point truncation.</>,
              <><strong>The Release Demo:</strong> Demonstrates zero-drift ledger reconciliation, proving that all currency is calculated and persisted as integer cents.</>,
            ],
          },
        ]}
      />

      <PrsnUttar
        id="prsn-floating-penny"
        heading="The Binary Penny Leak"
        colorClass="prsn"
        qaPairs={[
          {
            question: "Why does 0.1 + 0.2 equal 0.30000000000000004 in modern programming languages?",
            answer:
              "Computers run on binary (base 2), not decimal (base 10). In binary, fractions like 1/10 cannot be represented cleanly as terminating numbers—just like 1/3 cannot be written as a finite decimal in base 10. When software uses generic floating-point types for currency, it stores approximations that leak tiny fractions during every arithmetic operation.",
          },
          {
            question: "What is the architectural rule for handling currency in reliable software?",
            answer:
              "Never store currency as a float. You either use dedicated decimal libraries (like Decimal.js or BigDecimal) or you store every currency balance as an integer representing the smallest atomic currency unit (such as cents: $10.00 is stored as 1000). All division must define an explicit rounding strategy (e.g., Round Half Up).",
          },
        ]}
      />
    </article>
  );
}

export default memo(StoryFloatingPenny);