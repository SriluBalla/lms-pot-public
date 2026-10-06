import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";

function StoryPatriotMissile() {
  return (
    <article className="story-module" id="story-patriot-missile">
      <Heading
        heading="US Army: Patriot Radar System: Clock Drift"
        headingLevel="h2"
        id="patriot-missile-heading"
      />

      <CourseContent
        imageSrc="images/story/PatriotMissile.png"
        imagePosition="right"
        colorClass="purple-r"
        imageAlt="Patriot missile battery radar tracking display showing spatial drift"
      >
        <p>
          Picture this: It is February 25, 1991, in Dhahran, Saudi Arabia during the Gulf War.
          An Iraqi Scud missile streaks through the desert night toward an American military barracks.
          The Patriot missile defense battery has one explicit job: calculate where that Scud will be a fraction
          of a second into the future, launch an interceptor, and destroy it in midair.
        </p>
        <p>
          On paper, every mathematical verification passed. In development sandboxes and short tactical drills,
          the radar tracking routines worked cleanly. Yet when the Scud arrived, the Patriot battery sat dead silent.
          It never engaged. It never fired. The Scud slammed directly into the barracks, killing 28 soldiers.
        </p>
        <p>
          To understand why, you have to look at how computers count time. The Patriot system did not have a real-time
          calendar clock. Instead, an internal quartz crystal ticked once every 100 milliseconds (one-tenth of a second).
          To figure out elapsed real-time for velocity calculations, the computer multiplied those tick counts by
          0.1 using a 24-bit fixed-point register.
        </p>
        <p>
          Here is the trap: you can write the decimal number <code>0.1</code> ($1/10$) effortlessly with a pencil,
          but in binary base-2, $1/10$ is a repeating fraction that never ends:
          <code>0.000110011001100110011...</code>.
          Because the 24-bit register ran out of space, the hardware chopped off everything past the 24th bit.
          That tiny truncation introduced a microscopic error: roughly <strong>0.000000095 seconds</strong> per clock tick.
        </p>
        <p>
          If you boot the system up, run a missile drill for two hours, and turn it off, that microscopic rounding
          amounts to barely a millisecond. In a lab, it looks like a green checkmark.
        </p>
        <p>
          In Dhahran, however, the battery had been left powered on and running continuously for over 100 hours.
          Every second, ten clock ticks accumulated that tiny truncation error. Over 100 hours, that microscopic
          chop compounded tick by tick into a massive <strong>0.34-second drift</strong>.
        </p>
        <p>
          A third of a second does not sound like much when you are browsing a website. But an incoming Scud travels
          at Mach 5—roughly 1,676 meters every single second. In 0.34 seconds, the missile travels more than
          <strong>570 meters</strong> (over a third of a mile).
        </p>
        <p>
          When the radar saw the Scud, it opened its mathematical "range gate"—the precise slice of sky where it
          expected the missile to be next. Because the radar’s internal clock was lagging by a third of a second,
          it aimed the tracking gate more than half a kilometer behind the incoming missile. It looked into empty air,
          saw nothing, concluded the initial radar reflection was an anomalous cloud or sensor noise, and discarded the target.
        </p>
      </CourseContent>

      <Callout type="danger" compact>
        <p>
          <strong>Root Cause:</strong> Fixed-point 24-bit binary truncation of the decimal 0.1 introduced a microsecond
          rounding error that accumulated linearly with continuous system uptime.
        </p>
      </Callout>

      <Callout type="warning" compact>
        <p>
          <strong>Missed Opportunity:</strong> Testing only in short, freshly rebooted lab runs.
          The team verified that the math worked for two hours, but never checked what happens
          when real hardware runs continuously for four straight days.
        </p>
      </Callout>

      <Columns
        heading="The Forensic Divergence"
        headingLevel="h3"
        columns={[
          {
            title: "QA Checking ",
            colorClass: "red-c",
            itemsAs: "ul",
            items: [
              <><strong>Acceptance Checklist:</strong> "Radar clock converts tick pulses to seconds within specified register tolerance."</>,
              <><strong>Sterile Test Windows:</strong> QA executes brief, isolated scenarios that reboot the system between checks.</>,
              <><strong>Snapshot Verification:</strong> Confirms arithmetic precision at a single point in time without auditing long-term operational duration.</>,
            ],
          },
          {
            title: "POT Testing 360°",
            colorClass: "green-c",
            itemsAs: "ul",
            items: [
              <><strong>The Settled Threshold:</strong> Testing starts when physical radar antennas, digital timers, and guidance software run together.</>,
              <><strong>Operational Soak Testing:</strong> Audits register precision and internal clock alignment across continuous 24-to-100-hour soak runs.</>,
              <><strong>The Release Demo:</strong> Demonstrates real target gate acquisition after prolonged continuous uptime, exposing the 500-meter drift before deployment.</>,
            ],
          },
        ]}
      />

      <PrsnUttar
        id="prsn-patriot-missile"
        heading="The 100-Hour Drift"
        colorClass="prsn"
        qaPairs={[
          {
            question: "Why couldn't a 24-bit computer represent something as simple as one-tenth (0.1)?",
            answer:
              "Think of it like dividing 1 by 3 in our base-10 decimal system. You get 0.33333... it never ends. If you only have space to write three digits, you write 0.333 and chop off the rest. Computers count in base-2 (powers of 1/2, 1/4, 1/8, 1/16). In base-2, the decimal fraction 0.1 cannot be represented cleanly; it is an infinite repeating pattern (0.0001100110011...). The 24-bit register simply ran out of room and dropped the rest of the bits, losing 0.000000095 seconds on every single tick.",
          },
          {
            question: "If the developers knew about the rounding error, why didn't their tests catch it?",
            answer:
              "Because they tested against short, isolated scenarios. During verification, a test battery was booted, run through a tactical scenario for an hour or two, and shut down. Over two hours, the clock drift is only about 0.007 seconds—well within the radar's tracking gate tolerance. The automated and manual checks passed every single time because the test environment never mirrored the brutal operational reality of wartime uptime.",
          },
          {
            question: "Did anyone realize the system drifted before the tragedy occurred?",
            answer:
              "Yes, Israeli military forces using the exact same Patriot system noticed the drift nearly two weeks earlier. They discovered that running the system for more than 8 hours degraded radar tracking. They warned the US Army project office and instituted a simple operational workaround: reboot the batteries every few hours to clear the accumulated register drift. The software patch was shipped to Dhahran, but arrived on February 26—the day after the Scud hit the barracks.",
          },
          {
            question: "What is the core lesson here for a tester evaluating live software?",
            answer:
              "A green test case on a fresh system proves nothing about a system under prolonged runtime soak. Traditional QA checks an isolated moment in time: boot the app, click the button, check the result, close the runner. But software lives in continuous time. Timers drift, memory leaks accumulate, connection pools starve, and queues back up. You have to test how the assembled product behaves after running continuously in its actual environment.",
          },
        ]}
      />
    </article>
  );
}

export default memo(StoryPatriotMissile);