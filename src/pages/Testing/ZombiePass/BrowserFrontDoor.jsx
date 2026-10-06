import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function BrowserFrontDoor() {
  const frontDoorColumns = [
    {
      title: "The Browser Window (What You See)",
      colorClass: "red-c",
      content: (
        <ul>
          <li><strong>Cosmetic Rendering:</strong> Pure HTML elements, CSS layouts, and JavaScript state toggling in memory.</li>
          <li><strong>Client-Side Assumptions:</strong> A form field cleared by local state behaves like it cleared the database table.</li>
          <li><strong>Premature Green Alerts:</strong> A toast message reading "Profile Updated" flashes before the server even answers.</li>
          <li><strong>Masked Errors:</strong> `try/catch` wrappers that eat exceptions and keep the screen pleasant and calm.</li>
        </ul>
      ),
    },
    {
      title: "System Reality (What Actually Happened)",
      colorClass: "green-c",
      content: (
        <ul>
          <li><strong>Network Seam:</strong> An outgoing HTTP POST serialized payload, headers, cookies, and reverse proxy timeouts.</li>
          <li><strong>Server Logic:</strong> Microservices parsing JSON, validating schemas, handling race conditions, and returning status codes.</li>
          <li><strong>Database Persistence:</strong> Relational rows, foreign keys, transaction locks, and actual disk storage.</li>
          <li><strong>Background Workers:</strong> Redis message queues, email delivery pipelines, and decoupled batch events.</li>
        </ul>
      ),
    },
  ];

  return (
    <>
      <CourseContent
        heading="The Browser is Only the Front Door"
        headingLevel="h2"
        colorClass="lite-blue-r"
        id="browser-front-door"
        imageSrc="images/why/redGreen.png"
        imagePosition="right"
        imageAlt="Looking past the browser window into backend system reality"
      >
        <p>
          Most software verification stops at the glass of the computer monitor. A tester fills in four fields, clicks a blue button, watches a green banner pop up, and marks the Jira ticket passed.
        </p>
        <p>
          That is not testing. That is looking at the front door of a bank, seeing that the brass handle is polished, and declaring that the vault inside is secure. The browser window is only a presentation layer—a thin, untrusted slice of client-side code running inside an unpredictable customer environment.
        </p>
        <p>
          Modern web applications are distributed systems. What you see on your screen is an artistic interpretation of state maintained by JavaScript. The minute you click an action, that state has to travel through network gateways, survive microservice routers, pass database constraints, and trigger background queues. 
        </p>
      </CourseContent>

      <Columns columns={frontDoorColumns} />

      <Callout variant="warning">
        <strong>The Front-Door Illusion:</strong> If your testing checklist starts and ends with "I clicked the button and saw the success message," you are certifying user interface makeup, not working software. Real failures hide right beneath the floorboards.
      </Callout>

      <PrsnUttar
        heading="Real Talk: The Browser Front Door"
        id="prsn-browser-front-door"
        qaPairs={[
          {
            question: "If the screen shows a green success banner, why should I care what happened in the background?",
            answer:
              "Because modern frontend frameworks update visual state independently of network calls. A React or Vue component will happily show 'Saved' simply because the form submitted, while the background network request timed out or returned a 500 Internal Server Error.",
          },
          {
            question: "Doesn't automated Playwright or Cypress testing catch this?",
            answer:
              "Only if you explicitly program assertions for network traffic and database tables. Most automated tests write assertions like `expect(page.getByText('Saved')).toBeVisible()`. That test turns green on a broken system every single day.",
          },
        ]}
      />
    </>
  );
}

export default memo(BrowserFrontDoor);