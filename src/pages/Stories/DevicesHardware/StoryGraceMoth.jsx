import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

function StoryGraceMoth() {
  return (
    <article className="story-module" id="story-grace-moth">
      <Heading
        heading="Harvard University: Mark II Aiken Calculator: Physical Relay Contact Failure"
        headingLevel="h2"
        id="grace-moth-heading"
      />

      <CourseContent
        imageSrc="images/story/GraceBug.png"
        imagePosition="right"
        colorClass="purple-r"
        imageAlt="Grace Hopper and the 1947 Mark II relay moth"
      >
        <p>
          Before computing hid behind clean browser viewports, glass smartphone screens, and abstract 
          cloud clusters, computers were massive physical machines built out of electromechanical relays, 
          wire bundles, and glowing vacuum tubes.
        </p>
        <p>
          On September 9, 1947, at Harvard University, operators were running mathematical calculations on 
          the Mark II Aiken Relay Calculator when the machine ground to an unexpected halt. The math formulas 
          written on paper were flawless. The instruction punch tape had zero errors. Yet the hardware refused 
          to complete its calculation.
        </p>
        <p>
          Grace Hopper and her team did not sit around debating acceptance criteria on paper. They opened the 
          machine's metal cabinets and physically inspected the running hardware. Inside Panel F, wedged tightly 
          between the electrical contacts of Relay #70, they discovered a two-inch moth. The insect had acted as 
          a literal insulator, blocking an electrical circuit from completing. Hopper pulled the moth out with 
          tweezers, taped it into the daily engineering logbook, and wrote: <em>"First actual case of bug being found."</em>
        </p>
      </CourseContent>

      <Callout type="note" compact>
        <p>
          <strong>Root Cause:</strong> An external physical obstruction (a moth) blocked electrical continuity 
          in Relay #70, halting hardware instruction execution.
        </p>
      </Callout>

      <PrsnUttar
        id="prsn-grace-moth"
        heading="The Origin of the Bug"
        colorClass="prsn"
        qaPairs={[
          {
            question: "Did Grace Hopper actually coin the word 'bug' on that September afternoon in 1947?",
            answer:
              "No, not at all. Grace Hopper was making an inside joke. Look closely at what she wrote in the logbook: 'First *actual* case of bug being found.' The emphasis on 'actual' tells you the punchline: for decades, engineers had called mysterious mechanical glitches 'bugs' as a metaphor. Her team was laughing because, for the first time in computing history, the glitch was caused by an actual, biological insect.",
          },
          {
            question: "Where did the term come from if it wasn't invented for computers?",
            answer:
              "It came from 19th-century mechanical workshops, telegraph operators, and early electrical inventors. As early as 1878, Thomas Edison wrote a letter to his associate Charles Batchelor describing a snag in his quadruplex telegraph: 'You were partly right, I did find a 'bug' in my apparatus, but it was not in the telephone proper. It was of the genus 'calliope'.' In mechanical slang, a 'bug' was any invisible gremlin, hitch, or flaw that made complex machinery behave erratically.",
          },
          {
            question: "Is there an agricultural or folklore connection behind that slang?",
            answer:
              "Yes. Etymologists trace the word back to Middle English terms like 'bugge' or 'bogge' the same root as 'bogeyman' or 'bugbear' referring to a hidden, mischievous creature or invisible spirit that creates trouble in the dark. In farming and mill operations, actual crop bugs and pests were notorious for quietly invading granaries or jamming mill gears out of sight. By the time the industrial revolution hit, factory machinists naturally used 'bug' for any baffling, hidden snag.",
          },
          {
            question: "What does this tell us about investigating problems in running software today?",
            answer:
              "It reminds us that glitches rarely announce themselves on paper. Hopper’s team didn't find the defect by re-reading the math equations or checking the punch tape; they had to open the cabinet and look directly into the physical contacts of Relay #70. In modern testing, you can't assume a feature works just because the written ticket looks clean. You have to open the hood and inspect the running system the network payloads, the database records, and the actual runtime behavior.",
          },
        ]}
      />
    </article>
  );
}

export default memo(StoryGraceMoth);