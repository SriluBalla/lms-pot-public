import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function AnatomyZombiePass() {
  const tableHeaders = ["Failure Seam", "Observed Behavior", "Underlying Technical Reality", "Business Impact"];
  const tableRows = [
    [
      "The Swallowed 500",
      "Green toast: 'Preferences Updated'",
      "API returned HTTP 500; frontend catch-block defaulted to rendering the success toast",
      "Customer refreshes page; changes vanish instantly",
    ],
    [
      "The Truncated Insert",
      "UI displays 100-character address",
      "Database column defined as VARCHAR(30); SQL truncated address without throwing an alert",
      "Physical orders ship to incomplete shipping addresses",
    ],
    [
      "The Dropped Tenant ID",
      "User sees 'Record Created'",
      "API payload missing company_id; row inserted into default null tenant pool",
      "Customer cannot see their records upon logging in tomorrow",
    ],
    [
      "The Unfired Webhook",
      "Payment form displays 'Order Placed'",
      "Payment gateway captured funds, but async webhook failed signature validation",
      "Customer gets billed, but fulfillment warehouse receives zero order alerts",
    ],
  ];

  return (
    <>
      <CourseContent
        heading="Anatomy of a Zombie Pass"
        headingLevel="h2"
        colorClass="blue"
        id="anatomy-zombie-pass"
        imageSrc="images/why/bomb.png"
        imagePosition="left"
        imageAlt="The Zombie Pass: Green UI hiding server failure"
      >
        <p>
          A <strong>Zombie Pass</strong> is a test case that passes completely on paper while the software fails in reality. It is dead on arrival, yet walking through your sprint boards looking perfectly alive.
        </p>
        <p>
          This happens because developers wrap asynchronous API calls in generic catch blocks to keep screens from crashing. When the backend fails, the frontend swallows the error, displays an optimistic confirmation badge, and moves on. The tester sees green, the automated pipeline stays green, and the broken code heads straight into production.
        </p>
        <p>
          In a true 360° audit, an action is only successful when all three components align: the UI reflects the change, the network payload returns a valid status, and the database row accurately stores the record.
        </p>
      </CourseContent>

      <Table
        headers={tableHeaders}
        rows={tableRows}
        caption="Classic Zombie Pass Scenarios Uncovered in the Field"
      />

      <Callout variant="danger">
        <strong>The Definition of a Zombie Pass:</strong> Any workflow where the user interface declares victory, but the underlying persistence layer, network contract, or message broker dropped, truncated, or rejected the data.
      </Callout>

      <PrsnUttar
        heading="Real Talk: Diagnosing the Zombie"
        id="prsn-zombie-pass"
        qaPairs={[
          {
            question: "Why do developers write code that hides backend failures on the screen?",
            answer:
              "It is rarely intentional. Often, a component library or legacy utility handler catches all unhandled promises and shows a generic alert, or an optimistic UI update triggers before the server promise settles. Without direct network and DB audits, developers assume the flow works as designed.",
          },
          {
            question: "How does a Product Owner in Test prevent a Zombie Pass?",
            answer:
              "By linking every check to observable system truth. A POT does not write 'Verify user is created.' A POT writes: 'Click Save => UI shows Active badge, POST /api/users returns 201 Created, and SQL query confirms user row exists with status = 1.'",
          },
        ]}
      />
    </>
  );
}

export default memo(AnatomyZombiePass);