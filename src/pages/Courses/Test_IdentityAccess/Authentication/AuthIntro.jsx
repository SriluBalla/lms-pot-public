import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import IssueExample from "@/components/Course/IssueExample";
import HeroColumn from "@/components/Course/Columns";
import HeroTable from "@/components/Course/HeroTable";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;


function AuthIntro() {
  return (
    <>

      <CourseContent
        imageSrc={`images/lms/qc/Manufacturing_QC.png`}
        imageAlt="Sample image"
        id="manufacturing-qc"
        heading="The Lock, The Key, and The Bouncer."
      >

        <p>Authentication is the perimeter defense of your application. It is the first line of code that interacts with the outside world, responsible for distinguishing between valid users, confused customers, and malicious bots.</p>

        <p>In this module, we abandon the simplistic view of "Happy Path" testing. Instead, we analyze the authentication mechanism as a complete system of logic gates and parsers. We will not just verify that a user <em>can</em> log in; we will certify that the system is resilient enough to handle whatever knocks on the door.</p>

        <p><strong>What we will cover:</strong></p>
        <ul>
          <li><strong>Core Access Verification:</strong> Validating the mathematical "Accept Criteria" that grants entry (Standard Login, SSO, MFA).</li>
          <li><strong>Security Enforcement:</strong> Testing the "Reject Criteria" to ensure the system blocks unauthorized access and throttles abuse without leaking intelligence.</li>
          <li><strong>Input Resilience:</strong> Stress-testing the input parsers with injection payloads, buffer overflows, and encoding edge cases.</li>
          <li><strong>State Synchronization:</strong> Ensuring the user's identity is consistent across tabs, windows, and caches.</li>
          <li><strong>Interface Hygiene:</strong> Verifying the privacy and usability standards of the login UI (masking, clipboard security).</li>
        </ul>
      </CourseContent>          

    </>
  );
}

export default memo(AuthIntro);
