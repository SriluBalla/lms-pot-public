import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";

function StoryTeslaAutopilot() {
  return (
    <article className="story-module" id="story-tesla-autopilot">
      <Heading
        heading="Tesla: Model S Autopilot: Camera Glare Blinds Emergency Braking"
        headingLevel="h2"
        id="tesla-autopilot-heading"
      />

      <CourseContent
        imageSrc="images/story/TeslaSensor.png"
        imagePosition="right"
        colorClass="purple-r"
        imageAlt="Tesla Model S forward camera perception blinded by bright sky glare against a white trailer"
      >
        <p>
          On a bright afternoon on May 7, 2016, near Williston, Florida, a Tesla Model S was cruising 
          down a divided highway with Autopilot engaged. Ahead of the car, an 18-wheel tractor-trailer 
          with stark white side panels began making a slow left-hand turn across the highway, stretching 
          directly across the Tesla's lane.
        </p>
        <p>
          Neither the car's automated braking system nor the driver touched the brakes. The vehicle 
          never slowed down. Traveling at full highway speed, it drove directly underneath the trailer, 
          shearing off the roof and fatally injuring the driver.
        </p>
        <p>
          On paper, the vision software passed every benchmark test with flying colors. The cameras were 
          trained to spot passenger cars, box trucks, tail lights, and rear bumpers against standard asphalt 
          horizons. In synthetic test sets, the obstacle detection algorithms reliably scored high marks.
        </p>
        <p>
          The failure happened when software ran into unfiltered sunlight. The broad, flat side of the 
          white trailer was framed against a washed-out, brightly lit Florida sky. The optical camera’s 
          contrast detection algorithm couldn't find an edge—the white trailer and the sunlit sky had the 
          exact same high-luminosity pixel values. The vision system concluded the road ahead was wide-open air.
        </p>
        <p>
          Meanwhile, the vehicle's forward radar sensor actually bounced a return off the trailer. But the 
          radar software heuristics were tuned to discard overhead reflections—like metal highway signs or 
          overpasses—to prevent false braking panics on empty roads. Because the camera saw clear sky, the 
          fusion software assumed the radar return was just an overhead sign and discarded the signal.
        </p>
      </CourseContent>

      <Callout type="danger" compact>
        <p>
          <strong>Root Cause:</strong> Machine vision contrast detection failed to separate a reflective 
          white trailer from high-glare midday sky, while sensor fusion logic discarded radar returns as 
          overhead road signs.
        </p>
      </Callout>

      <Callout type="warning" compact>
        <p>
          <strong>Missed Opportunity:</strong> Testing vision algorithms exclusively against clean, 
          high-contrast benchmark datasets instead of stress-testing physical cameras under washed-out 
          natural sunlight and ambient glare.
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
              <><strong>Curated Benchmark Sets:</strong> Verified object detection against pre-selected video clips with clear vehicle silhouettes and high contrast.</>,
              <><strong>Isolated Pipeline Checks:</strong> Confirmed camera and radar outputs in separate unit tests without observing how the fusion layer arbitrated contradictions.</>,
              <><strong>Synthetic Sunsets:</strong> Simulated road conditions in lab software rather than driving under blinding physical sun angles.</>,
            ],
          },
          {
            title: "POT Testing 360°",
            colorClass: "green-c",
            itemsAs: "ul",
            items: [
              <><strong>The Settled Threshold:</strong> Tests begin when the vehicle, cameras, radar, and physical braking actuators run together on live tarmac.</>,
              <><strong>Environmental Stressing:</strong> Intentionally probes sensor saturation limits: blinding midday sun, high glare, and washed-out silhouettes.</>,
              <><strong>The Release Demo:</strong> Demonstrates real sensor arbitration in complex physical environments, auditing conflicting camera and radar telemetry before production release.</>,
            ],
          },
        ]}
      />

      <PrsnUttar
        id="prsn-tesla-autopilot"
        heading="Tesla Auto Glare Blindspot"
        colorClass="prsn"
        qaPairs={[
          {
            question: "If the car had both a camera and a radar, why didn't the radar trigger emergency braking?",
            answer:
              "That is the tragic reality of sensor fusion. Radar doesn't see clean pictures; it bounces radio waves and sees metallic blobs. On highways, radar bounces off overhead road signs, bridges, and metal debris all the time. To stop cars from slamming on the brakes every time they pass under a bridge, the radar software is tuned to consult the camera. If the camera reports 'open sky,' the fusion logic assumes the radar blip is just an overhead sign. Because the camera was blinded by glare, the car decided the road was clear.",
          },
          {
            question: "Why do clean computer vision benchmark tests miss this kind of failure?",
            answer:
              "Because benchmark datasets are clean and curated. Engineers train and check algorithms on thousands of photos of cars: bumpers, brake lights, tires, and distinct shadows against pavement. An 18-wheel trailer crossing broadside doesn't look like the back of a car; it looks like a flat, featureless wall. Against a glaring midday sky, the pixel contrast drops to zero. Benchmark checks verify what the computer was already taught to recognize; they don't probe where physical sensors get saturated by the real world.",
          },
          {
            question: "How does this apply to standard software testing outside of autonomous vehicles?",
            answer:
              "It is the exact same problem as running automated checks on pristine staging data. If you only test an e-commerce checkout with a clean test credit card and round numbers, you're running a benchmark test. When real users hit the live system with erratic inputs, spotty cellular networks, and competing browser tabs, the software collapses. You cannot verify product truth inside a clean, sterile lab—you have to explore the edges where live systems collide with reality.",
          },
        ]}
      />
    </article>
  );
}

export default memo(StoryTeslaAutopilot);