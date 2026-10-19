import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";

function StoryWarehouseScanner() {
  return (
    <article className="story-module" id="story-warehouse-scanner">
      <Heading
        heading="Apex Logistics: Warehouse System: Laser Scanner: Input Truncation"
        headingLevel="h2"
        id="warehouse-scanner-heading"
      />

      <CourseContent
        imageSrc="images/story/ApexScanner.png"
        imagePosition="right"
        colorClass="purple-r"
        imageAlt="Ruggedized warehouse handheld scanner dropping barcode data"
      >
        <p>
          The logistics team rolled out a clean web portal for warehouse inventory tracking. 
          The Jira ticket was simple enough: <em>"Allow floor operators to scan or type a barcode into 
          the receiving SKU field and press enter to book stock."</em>
        </p>
        <p>
          In the staging environment, the tester validated the screen on desktop Chrome. They copied a 
          12-digit barcode string (<code>001824902144</code>), pasted it into the input box, pressed Enter, 
          and watched the inventory card populate right on cue. Automated Playwright checks ran overnight, 
          typing the digits one by one at normal human pacing. Every check passed, the ticket was signed off, 
          and the build was deployed to the regional distribution hub.
        </p>
        <p>
          On day one in the warehouse, receiving lines ground to a halt.
        </p>
        <p>
          Warehouse workers were not sitting at desks with mice and keyboards. They were walking the floor 
          with ruggedized Zebra Android handhelds equipped with built-in laser scan engines. A physical laser 
          does not type like a human, and it does not wait like an automated script. The moment the operator 
          pulled the trigger, the hardware laser engine dumped all 12 characters into the browser DOM in under 
          two milliseconds, followed immediately by a hardware carriage return (Enter).
        </p>
        <p>
          The frontend used a standard 300-millisecond debounce hook to format the input. Because the hardware 
          Enter event arrived before the asynchronous state update finished processing, the form fired an incomplete 
          payload to the backend API. To make matters worse, client-side parsing coerced the quick string into a 
          number, stripping the leading zeros. The system booked thousands of arriving crates under completely 
          wrong product categories.
        </p>
      </CourseContent>

      <Callout type="danger" compact>
        <p>
          <strong>Root Cause:</strong> Handheld laser engines dump characters in under 2ms with an instant hardware 
          carriage return, outrunning frontend asynchronous debounce hooks and triggering incomplete form submissions.
        </p>
      </Callout>

      <Callout type="warning" compact>
        <p>
          <strong>Missed Opportunity:</strong> Testing only on desktop Chrome with copy-pasted text and synthetic scripts 
          instead of testing the live application on actual warehouse handhelds with real laser engines.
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
              <><strong>Desktop Pacing:</strong> Tested by typing on a regular keyboard or copy-pasting strings into a desktop browser.</>,
              <><strong>Synthetic Automation:</strong> Scripts simulated keystrokes with artificial pauses between characters, masking timing flaws.</>,
              <><strong>Ticket Silo:</strong> The ticket never specified hardware baud rates or laser input speeds, so QA treated them as out of scope.</>,
            ],
          },
          {
            title: "POT Testing 360°",
            colorClass: "green-c",
            itemsAs: "ul",
            items: [
              <><strong>The Settled Threshold:</strong> Testing starts when the web client runs on actual floor terminals with physical laser engines active.</>,
              <><strong>Hardware Timing Audit:</strong> Probes sub-millisecond input bursts, unbuffered keycodes, and instant Enter interrupts.</>,
              <><strong>The Release Demo:</strong> Demonstrates real barcode scans on floor terminals in front of stakeholders, catching the dropped payload immediately.</>,
            ],
          },
        ]}
      />

      <PrsnUttar
        id="prsn-warehouse-scanner"
        heading="Apex Hardware Input Blast"
        colorClass="prsn"
        qaPairs={[
          {
            question: "Why didn't automated checks catch the missing characters if they were typing the exact same barcode?",
            answer:
              "Automated scripts simulate human typing or invoke synthetic DOM events with built-in pauses between characters. A physical laser scanner does not type it dumps an entire stream of characters straight from hardware into the input buffer in two milliseconds, immediately followed by an Enter key. The automated check was green because it moved at an artificial, polite pace that never stressed the frontend debounce logic.",
          },
          {
            question: "Why did stripping the leading zeros cause such a massive failure in the warehouse?",
            answer:
              "In inventory systems, barcodes are alphanumeric identification strings, not math values. When the frontend parsed the input as an integer instead of a raw text string, '001824' became '1824'. Stripping those leading zeros pointed the request to an entirely different item record in the database, filing expensive pallets under cheap replacement bolts.",
          },
          {
            question: "What does this teach us about testing applications that interact with physical peripherals?",
            answer:
              "You cannot verify software truth inside a clean desktop browser when the real user is holding a ruggedized scanner, a card reader, or a receipt printer. External hardware brings its own speeds, event sequences, and buffer behaviors. A POT tests the fully assembled application on actual production hardware at the Settled Threshold to see how code survives the physical world.",
          },
        ]}
      />
    </article>
  );
}

export default memo(StoryWarehouseScanner);