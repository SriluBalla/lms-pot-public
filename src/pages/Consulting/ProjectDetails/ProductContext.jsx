// src/pages/Consulting/ProjectDetails/ProductContext.jsx
import React, { memo, useState, useEffect } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import ViewRadioButton from "@components/QuestionTypes/View_Radiobutton";
import ViewCheckbox from "@components/QuestionTypes/View_Checkbox";
import ViewShortAnswer from "@components/QuestionTypes/View_ShortAnswer";

function ProductContext() {
  const [answers, setAnswers] = useState(() => {
    try {
      const saved = sessionStorage.getItem("pot_intake_answers");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const handleAnswerChange = (questionId, value) => {
    setAnswers((prev) => {
      const next = { ...prev, [questionId]: value };
      sessionStorage.setItem("pot_intake_answers", JSON.stringify(next));
      window.dispatchEvent(new CustomEvent("pot:answers-updated", { detail: next }));
      return next;
    });
  };

  return (
    <>
      <Heading
        id="product-context-heading"
        heading="Product &amp; System Footprint"
        headingLevel="h2"
      />

      <CourseContent
        id="product-footprint-scope"
        heading="System Boundaries &amp; Delivery Realities"
        headingLevel="h3"
        colorClass="lite-blue-r"
      >
        <p>
          Technical evaluation begins with empirical system boundaries rather than ticket 
          specifications. Answer what applies to the running system. Required questions 
          determine the diagnostic engagement tier: Anveṣaṇa (4-week audit) or Anupālana 
          (multi-month fractional retainer).
        </p>
      </CourseContent>

      <Callout variant="tip">
        <strong>Zero Data Retention:</strong> Exploratory responses remain strictly in 
        session memory until explicitly submitted with organization contact details.
      </Callout>

      <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", marginTop: "1rem" }}>
        {/* Scored Anchor 1 */}
        <ViewRadioButton
          question={{
            id: "product_footprint",
            question_text: "What is the physical footprint of this product? *",
            help_text: "Required anchor: Single focused application vs. distributed services.",
            options: [
              { id: "single_app", text: "Single Core Application (Monolith, SPA + unified backend API)", value: "single_app" },
              { id: "multi_service", text: "Multi-Service / Distributed (Microservices, multiple apps, background queues)", value: "multi_service" },
            ],
          }}
          selectedValue={answers["product_footprint"] || ""}
          onChange={handleAnswerChange}
          colorClass="yellow"
        />

        {/* Scored Anchor 2 */}
        <ViewRadioButton
          question={{
            id: "primary_catalyst",
            question_text: "What is the primary operational catalyst? *",
            help_text: "Required anchor: Immediate launch milestone vs. continuous sprint churn.",
            options: [
              { id: "upcoming_milestone", text: "Upcoming milestone / release / investor demo (Dark spot discovery needed)", value: "upcoming_milestone" },
              { id: "active_churn", text: "Active continuous sprints with recurring cross-feature regressions", value: "active_churn" },
            ],
          }}
          selectedValue={answers["primary_catalyst"] || ""}
          onChange={handleAnswerChange}
          colorClass="yellow"
        />

        {/* Optional Multi-Select */}
        <ViewCheckbox
          question={{
            id: "client_surfaces",
            question_text: "Which client surfaces are currently in active use? (Optional)",
            checkbox_options: [
              { id: "web_desktop", option_text: "Responsive Web / Desktop Browser" },
              { id: "mobile_native", option_text: "Native Mobile (iOS / Android)" },
              { id: "hardware_iot", option_text: "Hardware / Scanners / Embedded IoT" },
            ],
          }}
          selectedValues={answers["client_surfaces"] || []}
          onChange={handleAnswerChange}
          colorClass="lite-blue"
        />

        {/* Optional Qualitative Field Notes */}
        <ViewShortAnswer
          question={{
            id: "product_mission",
            question_text: "In 1–2 sentences, what core transaction does the system execute? (Optional)",
            help_text: "Example: 'Processes point-of-sale transactions and issues inventory alerts.'",
          }}
          value={answers["product_mission"] || ""}
          onChange={handleAnswerChange}
          colorClass="purple"
        />
      </div>
    </>
  );
}

export default memo(ProductContext);