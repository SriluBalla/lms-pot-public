// src/pages/Consulting/ProjectAssessment/DeliveryCadence.jsx
import React, { memo, useState, useEffect } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import ViewRadioButton from "@components/QuestionTypes/View_Radiobutton";
import ViewTrueFalse from "@components/QuestionTypes/View_TrueFalse";
import { INTAKE_QUESTIONS } from "./intakeQuestions";

const SECTION_TITLE = "Product Lifecycle Stage & Delivery Cadence";

function QuestDelivery() {
  const [answers, setAnswers] = useState(() => {
    try {
      const saved = sessionStorage.getItem("pot_intake_answers");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    const handleSync = (e) => setAnswers(e.detail || {});
    window.addEventListener("pot:answers-updated", handleSync);
    return () => window.removeEventListener("pot:answers-updated", handleSync);
  }, []);

  const handleAnswerChange = (questionId, value) => {
    setAnswers((prev) => {
      const next = { ...prev, [questionId]: value };
      sessionStorage.setItem("pot_intake_answers", JSON.stringify(next));
      window.dispatchEvent(new CustomEvent("pot:answers-updated", { detail: next }));
      return next;
    });
  };

  const sectionQuestions = INTAKE_QUESTIONS.filter((q) => q.section === SECTION_TITLE);

  return (
    <section className="intake-section-module" id="delivery-cadence" style={{ marginTop: "2rem" }}>
      <Heading
        id="heading-delivery-cadence"
        heading="Product Lifecycle Stage"
        headingLevel="h3"
      />

      {/* <CourseContent
        id="delivery-cadence-narrative"
        colorClass="yellow-r"
      >
        <p>
          Testing reality shifts dramatically depending on where an application sits in its
          lifecycle. Exploring pre-launch software requires mapping baseline dark spots, whereas
          high-velocity continuous release environments require whole-product regression shielding
          and test data hygiene.
        </p>
      </CourseContent> */}

      <Callout variant="tip">
        <strong>Session Memory:</strong> All selections remain in local browser memory until
        explicitly submitted on the final contact brief.
      </Callout>

      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", marginTop: "1.25rem" }}>
        {sectionQuestions.map((q) => {
          if (q.type === "radio") {
            return (
              <ViewRadioButton
                key={q.id}
                question={{
                  id: q.id,
                  question_text: q.question_text,
                  help_text: q.help_text,
                  options: q.options.map((opt) => ({
                    id: opt.id,
                    text: opt.label,
                    value: opt.id,
                  })),
                }}
                selectedValue={answers[q.id] || ""}
                onChange={handleAnswerChange}
                colorClass="yellow"
              />
            );
          }

          if (q.type === "true_false") {
            return (
              <ViewTrueFalse
                key={q.id}
                question={{
                  id: q.id,
                  question_text: q.question_text,
                  help_text: q.help_text,
                  true_label: q.true_label,
                  false_label: q.false_label,
                }}
                selectedValue={answers[q.id]}
                onChange={handleAnswerChange}
                colorClass="yellow"
              />
            );
          }

          return null;
        })}
      </div>
    </section>
  );
}

export default memo(QuestDelivery);