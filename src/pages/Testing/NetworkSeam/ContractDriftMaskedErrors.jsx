import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function ContractDriftMaskedErrors() {
  const statusHeaders = ["HTTP Status", "Contract Meaning", "Frontend Trick / Lie", "Real System Risk"];
  const statusRows = [
    [
      "200 OK",
      "Request succeeded",
      "UI displays 'Success' even though response body contains `{ success: false, err: 'DB Lock' }`",
      "The Zombie 200: Systems downstream assume success while data writes completely fail",
    ],
    [
      "201 Created",
      "New resource created",
      "UI redirects to listing page, but response payload omitted newly assigned record ID",
      "Subsequent edits fail because client-side state lacks the primary key",
    ],
    [
      "400 / 422",
      "Client validation failed",
      "UI displays a generic 'Something went wrong' banner instead of highlighting invalid fields",
      "Users cannot correct their inputs; tickets flood customer support desks",
    ],
    [
      "500 Server Error",
      "Unhandled server exception",
      "Frontend catch block swallows error and quietly clears form inputs",
      "User believes data was submitted; data vanished into unlogged application exceptions",
    ],
  ];

  return (
    <>
      <CourseContent
        heading="Contract Drift & Masked Errors: Why UI Toasts Lie"
        headingLevel="h2"
        colorClass="blue"
        id="contract-drift-masked-errors"
        imageSrc="images/why/bomb.png"
        imagePosition="left"
        imageAlt="API contract drift and masked server errors behind UI alerts"
      >
        <p>
          Frontend interfaces are built to keep customers calm. When an unexpected error occurs, modern UI frameworks are designed to prevent the screen from crashing into a blank white screen. 
        </p>
        <p>
          While good for consumers, this design philosophy is treacherous for quality verification. Developers frequently write umbrella `try/catch` handlers that display polite notifications like <em>&quot;Changes Saved&quot;</em> or vague alerts like <em>&quot;Please try again later,&quot;</em> completely masking catastrophic backend failures.
        </p>
        <p>
          Even more dangerous is <strong>Contract Drift</strong>. This occurs when backend developers modify JSON response keys (e.g., renaming `user_id` to `userId` or changing an array to an object) without updating the API documentation or coordinating with consumers. The API returns HTTP 200, but the frontend quietly fails to parse the new structure, leaving features broken while automated checks remain green.
        </p>
      </CourseContent>

      <Table
        headers={statusHeaders}
        rows={statusRows}
        caption="Dissecting HTTP Status Codes vs. Frontend Representations"
      />

      <Callout variant="danger">
        <strong>The &quot;False 200 OK&quot; Trap:</strong> An HTTP 200 status code only means the web server answered the door. It does not mean your business operation succeeded. Always inspect the response JSON body to confirm the expected entity data returned intact.
      </Callout>

      <PrsnUttar
        heading="Real Talk: Unmasking the Seam"
        id="prsn-contract-drift"
        qaPairs={[
          {
            question: "How do I know if an API change introduced contract drift?",
            answer:
              "Compare the live response payload in your Network tab against the OpenAPI/Swagger documentation or your team's baseline Check Case. If key names changed casing, if types changed from numbers to strings, or if required root objects moved into nested metadata, the contract drifted.",
          },
          {
            question: "What should I do when I see an HTTP 200 containing `{ error: true }`?",
            answer:
              "Flag it as an architectural inconsistency. APIs should use proper HTTP semantics (e.g., 400 for bad input, 401 for unauthorized, 422 for unprocessable entity). Masking application errors inside 200 OK responses breaks standard API gateways, logging monitors, and automated retry mechanisms.",
          },
        ]}
      />
    </>
  );
}

export default memo(ContractDriftMaskedErrors);