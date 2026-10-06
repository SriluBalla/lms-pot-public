import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";

function StorySoftKeyboard() {
  return (
    <article className="story-module" id="story-soft-keyboard-trap">
      <Heading
        heading="SwiftPay: Mobile Checkout: Soft Keyboard Traps Action Button"
        headingLevel="h2"
        id="soft-keyboard-heading"
      />

      <CourseContent
        imageSrc="images/story/MobileKeyboard.png"
        imagePosition="right"
        colorClass="purple-r"
        imageAlt="Mobile smartphone software keyboard pushing payment button off-screen"
      >
        <p>
          A payments engineering team rolled out a redesigned modal checkout for mobile web users. 
          The Jira ticket was straightforward: <em>&quot;Responsive checkout modal must render cleanly across 
          mobile screen widths down to 375px.&quot;</em>
        </p>
        <p>
          In the delivery pipeline, everything looked clean. Automated component tests verified that the input fields, 
          labels, and the &quot;Pay Now&quot; button rendered in the DOM. Playwright scripts resized a desktop Chrome 
          browser to 375x667 resolution, confirmed every button was clickable, and marked the build green. The ticket 
          was closed and deployed.
        </p>
        <p>
          On real smartphones, customers hit a wall.
        </p>
        <p>
          When a customer tapped the &quot;Card Number&quot; input on an iPhone, the mobile operating system slid up the 
          native software keyboard, instantly covering the bottom 50% of the screen. Because the developer styled the modal 
          container with fixed pixel positioning and CSS <code>overflow: hidden</code>, the keyboard pushed the &quot;Pay Now&quot; 
          button completely below the visible screen fold.
        </p>
        <p>
          There was no scroll physics enabled on the modal, and tapping outside the input did not dismiss the keyboard. 
          The customer could type their card digits, but they could neither reach the payment button nor dismiss the keyboard 
          to find it. They were trapped inside a locked viewport, leaving cart abandonment to spike immediately after launch.
        </p>
      </CourseContent>

      <Callout type="danger" compact>
        <p>
          <strong>Root Cause:</strong> Fixed-position modal containers with <code>overflow: hidden</code> failed to adapt 
          or scroll when mobile operating systems dispatched native software keyboard viewport resize events.
        </p>
      </Callout>

      <Callout type="warning" compact>
        <p>
          <strong>Missed Opportunity:</strong> Testing only by resizing desktop browser windows instead of exploring the live 
          checkout flow on physical mobile devices with native software keyboards.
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
              <><strong>Headless Emulators:</strong> Resized Chrome DevTools to 375px width, which never triggers native mobile OS keyboards.</>,
              <><strong>DOM Tree Verification:</strong> Confirmed the button was present and clickable in HTML, blind to viewport overlays.</>,
              <><strong>Ticket Silo:</strong> Verified the responsive breakpoint criteria without evaluating physical ergonomics or touch scroll physics.</>,
            ],
          },
          {
            title: "POT Testing 360°",
            colorClass: "green-c",
            itemsAs: "ul",
            items: [
              <><strong>The Settled Threshold:</strong> Testing starts when the assembled web client is loaded onto physical iOS and Android devices.</>,
              <><strong>Physical Ergonomics:</strong> Probes real touch interactions, keyboard popups, single-handed reach, and background tap-to-dismiss behaviors.</>,
              <><strong>The Release Demo:</strong> Demonstrates the end-to-end payment flow live on actual smartphones, catching the viewport obstruction before release.</>,
            ],
          },
        ]}
      />

      <PrsnUttar
        id="prsn-soft-keyboard-trap"
        heading="The Mobile Viewport Trap"
        colorClass="prsn"
        qaPairs={[
          {
            question: "Why don't responsive desktop browser emulators catch mobile keyboard bugs?",
            answer:
              "Resizing a desktop browser window only alters pixel width and height. It does not spawn a native operating system software keyboard, change touch target physics, or alter window scroll behavior. In desktop DevTools, the page has plenty of vertical space. On a real phone, the keyboard consumes half the screen and drastically shifts the usable viewport.",
          },
          {
            question: "If automated checks can test mobile screen dimensions, why is a physical phone required?",
            answer:
              "Automated runners check DOM properties; they do not experience human ergonomics. A script can trigger a click on an element that is technically in the HTML tree even if a native operating system banner or keyboard is sitting directly on top of it. Physical devices reveal real-world constraints like keyboard slide-ins, screen notches, thumb reach zones, and hardware gesture collisions.",
          },
          {
            question: "How does the POT approach prevent this from reaching production?",
            answer:
              "A POT does not rely on synthetic viewport checks alone. Once the software reaches the Settled Threshold, the POT explores the integrated feature across real physical hardware. In the Release Demo, the flow is demonstrated on an actual phone, ensuring that layout containers, keyboards, and buttons function smoothly together before real users ever see them.",
          },
        ]}
      />
    </article>
  );
}

export default memo(StorySoftKeyboard);