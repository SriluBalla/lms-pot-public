import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function SilentStandup() {
  return (
    <>
      <CourseContent
        heading="The Silent Stand-up"
        id="silent-standup"
      >
        <section aria-labelledby="silent-standup">
          <h3>The Agile Concept: The Daily Scrum (Stand-up)</h3>
          <p>
            The <strong>Daily Scrum</strong> is a 15-minute time-boxed event for the Developers to inspect progress toward the Sprint Goal and adapt the Sprint Backlog as necessary. It is designed to be a quick, synchronization meeting where the team collaboratively determines the best plan for the next 24 hours.
          </p>
          <p>
            <strong>What Agile Intended:</strong> The Daily Scrum's primary goal is to <strong>identify impediments and blockers</strong> as soon as they arise so they can be addressed immediately after the meeting. The 15-minute timebox is a guide to keep the discussion focused on identifying the issues, not solving them. The actual problem-solving (the "technical discussion") is supposed to happen right away in a quick follow-up meeting involving only the necessary parties.
          </p>

          </section>
      </CourseContent>

      <CourseContent
       imageSrc={`images/lms/other-topics/agile-stories/CC-SilentStandup.png`}
        imageAlt="Team standing in a silent circle during a daily stand-up meeting"
        heading="The Anti-Pattern: The Ritualistic Stand-up"
        colorClass="purple"
        id="ritualistic-standup"
      >
        <section aria-labelledby="ritualistic-standup">

          <h3>The Anti-Pattern: The Ritualistic Stand-up</h3>
          <p>
             Ben (Scrum Master) rigidly enforces the 15-minute timebox as a law, often cutting people off mid-sentence to keep the meeting brief. When Jeff mentions a critical <strong>API integration blocker</strong> with a system owned by a colleague from another team, Ben quickly interjects: "<strong>That's a technical discussion, take it offline!</strong>"
          </p>
          <p>
            Following the interjection, Jeff tries to schedule a quick sidebar with the responsible colleague, but the colleague has already rushed off to another mandatory meeting. Since the issue was critical and no immediate follow-up was possible, the integration problem lingered unresolved.
          </p>
          <p>
            The critical blocker was not resolved until two days later when Jeff finally tracked down the necessary person. This unnecessary delay frustrated the team's natural problem-solving ability and wasted valuable sprint time.
          </p>

          <Callout type="info" title="The Failure and Principles Betrayed">
            This scenario prioritizes the ritual over the goal:
            <ul>
              <li>
                <strong>Principle Betrayed:</strong> The principle "The most efficient and effective method of conveying information to and within a development team is face-to-face conversation" is misinterpreted.
              </li>
              <li>
                <strong>The Goal Lost:</strong> The stand-up is treated as a mechanical status report for the Scrum Master, rather than a collaborative planning session to synchronize efforts and remove blockers.
              </li>
            </ul>
            Ben focused on <strong>process perfection</strong> (the 15-minute rule) instead of <strong>delivering value</strong> (removing the blocker), creating unnecessary delays.
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Q&A: Misusing the Daily Scrum"
        id="silent-standup-qacontent"
        qaPairs={[
          {
            question: "What is the *true* purpose of the Daily Scrum's 15-minute timebox?",
            answer:
              "It's not a deadline for reporting status; it's a guide to keep the discussion focused on identifying and synchronizing the plan for the day, not solving complex problems. The timebox ensures the meeting is efficient.",
          },
          {
            question: "What should Ben (the Scrum Master) have done when Jeff raised the blocker?",
            answer:
              "Ben should have acknowledged the blocker and asked Jeff who needed to be involved. He should then have facilitated a commitment for those specific individuals to meet immediately after the stand-up to solve the issue.",
          },
          {
            question: "Which core Agile value does this failure undermine?",
            answer:
              <><strong>The value of Individuals and Interactions over Processes and Tools.</strong> The rigid process (the 15-minute rule) was allowed to stifle critical human interaction and problem-solving, causing the delay.</>,
          },
          {
            question: "What is the primary suffering caused by the Silent Stand-up?",
            answer:
              "The team suffers unnecessary delays, as critical impediments are not resolved quickly. This reduces the team's flow, frustrates motivated individuals, and threatens the Sprint Goal.",
          },
        ]}
      />
    </>
  );
}

export default memo(SilentStandup);