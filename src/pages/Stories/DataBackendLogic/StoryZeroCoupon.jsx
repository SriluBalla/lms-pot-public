import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";

function StoryZeroCoupon() {
  return (
    <article className="story-module" id="story-zero-coupon">
      <Heading
        heading="CartFlow : Payment Gateway Adapter : Zero-Dollar Order Trapped in Settlement Limbo"
        headingLevel="h2"
        id="zero-coupon-heading"
      />

      <CourseContent
        imageSrc="images/story/ZeroCoupon.png"
        imagePosition="right"
        colorClass="purple-c"
        imageAlt="Shopping cart showing 100 percent discount trapped at payment gateway"
      >
        <p>
          Marketing launched a promotional campaign offering a 100% discount code (<code>WELCOME100</code>) for a 
          free promotional item. The ticket requirement was clean: <em>"Allow promotional codes to reduce cart subtotal 
          to $0.00 and allow order completion."</em>
        </p>
        <p>
          The feature passed in the staging environment. The tester applied the coupon to a $20 product, verified 
          the total recalculated to $0.00, and clicked "Place Order." The browser showed the green "Order Placed 
          Successfully" banner and redirected the user to <code>/order-confirmation</code>. Acceptance criteria verified.
        </p>
        <p>
          Under the hood, however, the checkout service dispatched an authorization request to the Stripe payment API 
          with <code>amount: 0</code>. Payment processor APIs strictly enforce minimum transaction thresholds (e.g., $0.50), 
          and Stripe returned a <code>400 Bad Request: Invalid integer amount</code>.
        </p>
        <p>
          The developer had wrapped the payment call in a broad <code>try/catch</code> block that caught the 400 error, 
          logged it as an unhandled warning, and allowed client execution to fall straight through to the success route. 
          The customer walked away believing their free item was on its way, but the order was never committed to the 
          database or transmitted to the distribution warehouse.
        </p>
      </CourseContent>

      <Callout type="danger" compact>
        <p>
          <strong>Root Cause:</strong> Blanket <code>try/catch</code> error swallowing in the checkout API allowed 
          rejected zero-dollar payment processor payloads to fake client-side success while aborting order persistence.
        </p>
      </Callout>

      <Callout type="warning" compact>
        <p>
          <strong>Missed Opportunity:</strong> Validating only the visual confirmation banner while failing to audit 
          the outbound gateway API response and the transactional row state in the fulfillment database.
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
              <><strong>UI Banner Verification:</strong> Verified the order confirmation screen rendered without checking the network payload or database.</>,
              <><strong>Happy-Path Checking:</strong> Assumed frontend recalculation to $0.00 automatically satisfied payment gateway contracts.</>,
              <><strong>Fulfillment Blindness:</strong> Closed the ticket without asserting that an actual order row was committed to the database.</>,
            ],
          },
          {
            title: "POT Testing 360°",
            colorClass: "green-c",
            itemsAs: "ul",
            items: [
              <><strong>The Settled Threshold:</strong> Validates transactions across the complete triangle: UI state, API gateway response, and database tables.</>,
              <><strong>Boundary Contract Audit:</strong> Confirms zero-dollar orders bypass the third-party payment gateway entirely and route directly into an internal zero-settlement service.</>,
              <><strong>The Release Demo:</strong> Demonstrates a live $0.00 purchase while presenting terminal database logs confirming the row is queued for warehouse shipping.</>,
            ],
          },
        ]}
      />

      <PrsnUttar
        id="prsn-zero-coupon"
        heading="The Zero-Dollar Illusion"
        colorClass="prsn"
        qaPairs={[
          {
            question: "Why would a developer let a 400 API error fall through to a success screen?",
            answer:
              "It usually happens through defensive error handling gone wrong. A developer wraps downstream API calls in a general try/catch block so the application doesn't crash with a blank white screen. If the error block fails to explicitly halt execution or re-throw the rejection, execution continues down the line, ultimately executing the redirect to the success screen.",
          },
          {
            question: "What is the 360° lesson here for verifying payment workflows?",
            answer:
              "A green success banner in the browser means nothing on its own. A POT does not consider a checkout verified until they inspect the network response code (did the gateway return 200 or 400?) and run a direct SQL query against the orders table to verify the record was inserted with an approved status.",
          },
        ]}
      />
    </article>
  );
}

export default memo(StoryZeroCoupon);