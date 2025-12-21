// src/pages/CheckCase/sections/WrapUp.jsx
import CourseContent from "@components/Hero/CourseContent";

export default function Conclusion() {
  return (
    <CourseContent
      imageSrc=""
      imagePosition="right"
      colorClass="lite-blue-r"
      heading="Wrap Up"
      headingLevel="h2"
      id="wrap-up"
    >
      <ul>
        <li>Only one Check Case type: <strong>Product-based</strong>.</li>
        <li><strong>Pilot</strong> steps are navigation only.</li>
        <li>
          Write after exploring the product; verify tangible UI/data outcomes.
        </li>
        <li>Organize by modules/components; keep data/images linked.</li>
        <li>Revise over time; remove redundancy; keep it accurate.</li>
      </ul>
    </CourseContent>
  );
}
