import { memo } from "react";

import CourseContent from "@hero/CourseContent";

function StoryGrace() {
  return (
    <>
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/defect-report/Grace.png`}
        imagePosition="right"
        colorClass="purple"
        imageAlt="Grace Hopper catching the first Software bug"
        heading="🧠 The History and Evolution of the Term “Bug” in Software Development"
        headingLevel="h2"
        id="first-bug"
      >
        <p>
          The word <strong>bug</strong> often used today to describe errors or
          flaws in computer programs—has a surprisingly vivid history rooted in
          both humor and engineering lore.
        </p>
        <p>
          On September 9, 1947, at Harvard University, a team of engineers
          working on the Mark II Aiken Relay Calculator encountered a puzzling
          malfunction. Upon investigation, they found a moth lodged between the
          contacts of Relay #70 in Panel F. The engineers carefully removed the
          moth and recorded the event in their logbook as the "first actual case
          of a bug being found." While the team was joking, their note helped
          popularize the now-universal term “debugging”—a mainstay in software
          development and troubleshooting.
        </p>
        <p>
          Yet, the term <strong>bug</strong> didn’t begin there.
        </p>
        <p>
          Even before that literal moth incident, engineers had long used the
          term <strong>bug</strong> to describe mechanical glitches or system
          malfunctions. This usage dates back decades and was commonly found in
          engineering circles well before computers existed. Although the exact
          origin of the term remains unclear, it likely arose from the
          unpredictable, often tiny faults in early electrical and mechanical
          systems—problems that could easily disrupt larger operations.
        </p>
        <p>The 1947 moth was merely the most famous bug. </p>
        <p>
          The term itself had already found a home in the language of
          problem-solving.
        </p>
      </CourseContent>
    </>
  );
}

export default memo(StoryGrace);
