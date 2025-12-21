// src/pages/CheckCase/sections/NamingAndOrganizing.jsx
import CourseContent from "@hero/CourseContent";

export default function NamingAndOrganizing() {
  return (
    <CourseContent
      imageSrc=""
      imagePosition="left"
      colorClass="lite-blue-r"
      heading="Naming & Organizing Check Cases"
      headingLevel="h2"
      id="naming"
    >
      <ul>
        <li>
          Use <strong>Product.Module.Feature.Function</strong> (e.g.,{" "}
          <code>Mail.Login.Submit.Success</code>)
        </li>
        <li>Organize by modules/components/flows, not requirements.</li>
        <li>Keep reusable pilots in dedicated check sets to reduce redundancy.</li>
      </ul>
    </CourseContent>
  );
}
