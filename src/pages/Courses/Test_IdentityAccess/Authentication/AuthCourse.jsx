import PrintButton from "@components/LMS/PrintButton";
import Callout from "@hero/Callout";
import CourseContent from "@hero/CourseContent";
import HeroColumn from "@hero/HeroColumn";
import HeroTable from "@hero/HeroTable";
import PrsnUttar from "@hero/PrsnUttar";
import { memo } from "react";
const BASE = import.meta.env.BASE_URL;

function AuthCourse() {
  return (
    <>

      <CourseContent
        imageSrc={`images/lms/qc/Manufacturing_QC.png`}
        imageAlt="Sample image"
        id="manufacturing-qc"
      >
        <p>Authentication is the digital front door of your application. It is the first line of defense, responsible for verifying that a user is exactly who they claim to be. In this module, we move beyond simple "pass/fail" login tests to explore the complete validation of your system's entry points.</p>

        <p>Dissect the authentication process into three critical layers:</p>
        <ul>
          <li><strong>The Happy Path:</strong> Verifying that valid users can enter seamlessly through standard forms, SSO, and recovery flows.</li>
          <li><strong>The Negative Path:</strong> Ensuring the system rigorously rejects invalid credentials without leaking sensitive account information.</li>
          <li><strong>Defensive Security:</strong> Testing the shield against malicious intent, including account lockouts, brute-force throttling, and input injection handling.</li>
        </ul>

        <p>By the end of this module, you will have a comprehensive strategy to certify that your gatekeeper is not just functional, but secure and resilient.</p>
      </CourseContent>

     
    </>
  );
}

export default memo(AuthCourse);
