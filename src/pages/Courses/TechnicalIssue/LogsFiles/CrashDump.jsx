import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import IssueExample from "@/components/Course/IssueExample";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function CrashDumps() {
  return (
    <>
      <hr />
      <CourseContent
        imageSrc={`images/lms/issue/fileslogs/Crash-Dump.png`}
        imagePosition="right"
        colorClass="lite-blue-r"
        imageAlt="Crash dumps for low-level crash analysis"
        heading="Crash Dumps: Low-Level Crash Analysis"
        headingLevel="h2"
        id="crash-dumps"
      >
        <p>
          When applications <strong>crash unexpectedly</strong>, a{" "}
          <em>crash dump</em> provides a snapshot of program state at the moment
          of failure. Dumps contain memory, stack traces, and system details
          that enable deep analysis beyond UI errors.
        </p>

        <h4>Why Crash Dumps Matter</h4>
        <ul>
          <li>Capture exact code path and memory state at failure.</li>
          <li>Enable native/mobile/desktop crash debugging.</li>
          <li>Reveal null pointers, leaks, access violations.</li>
          <li>Provide clues for intermittent, hard-to-trace crashes.</li>
        </ul>

        <h4>Attach Crash Dumps When…</h4>
        <ul>
          <li>App shuts down without clear logs.</li>
          <li>Intermittent crashes that are hard to reproduce.</li>
          <li>System-level errors (ANR, kernel panic, access violation).</li>
          <li>Dev needs low-level evidence to debug native code.</li>
        </ul>

        <IssueExample
          heading="Example Scenario 1 — Mobile App Crash on File Upload"
          headingLevel="h4"
          labels={{ evidence: "Crash Dump:", why: "Why It Matters:" }}
          symptom={<>iOS app crashes instantly when uploading large files.</>}
          evidence={
            <>
              EXC_BAD_ACCESS at <code>Uploader.m:120</code>, memory allocation
              failure.
            </>
          }
          why={<>Pinpoints memory handling issue in uploader.</>}
          attach={
            <>
              iOS <code>.crash</code> file exported from device logs.
            </>
          }
          issueTitle={
            <>
              “App crashes on large file upload due to memory access violation.”
            </>
          }
        />

        <IssueExample
          heading="Example Scenario 2 — Windows App Access Violation"
          headingLevel="h4"
          labels={{ evidence: "Crash Dump:", why: "Why It Matters:" }}
          symptom={<>Desktop client crashes when saving a report.</>}
          evidence={
            <>
              Windows <code>.dmp</code> reveals{" "}
              <code>NullReferenceException</code> in{" "}
              <code>ReportGenerator.dll</code>.
            </>
          }
          impact={<>Confirms failure in report module, enabling direct fix.</>}
          why={<>Rules out OS/driver issues; focuses on module.</>}
          attach={
            <>
              <code>report_save.dmp</code> with crash timestamp.
            </>
          }
          issueTitle={
            <>
              “Report save crash caused by null reference in
              ReportGenerator.dll.”
            </>
          }
        />

        <Callout
          type="tip"
          title="Best Practices for Crash Dumps"
          listItems={[
            "Always include timestamp + app version with the dump.",
            "Pair crash dump with steps to reproduce.",
            "Compress dump files before attaching.",
            "Restrict sharing if dumps contain sensitive memory data.",
            "Use Xcode Organizer / Android Studio Logcat / OS tools to extract dumps.",
          ]}
        />

        <p>
          Crash dumps act as a <strong>black box recorder</strong> for apps.
        </p>
      </CourseContent>
      <HeroTable
        heading="Crash Symptoms vs Crash Dump Evidence"
        id="crash-dumps-quick-ref"
        colorClass="lite-blue-r"
        headers={["Crash Symptom", "Crash Dump Evidence", "Why It Matters"]}
        accessors={["col1", "col2", "col3"]}
        rows={[
          {
            col1: "Mobile app closes during large upload",
            col2: "EXC_BAD_ACCESS at Uploader.m:120",
            col3: "Proves memory handling root cause",
          },
          {
            col1: "Desktop app crashes on save",
            col2: "NullReference in ReportGenerator.dll",
            col3: "Pinpoints module causing crash",
          },
          {
            col1: "Android app freezes (ANR) on login",
            col2: "Deadlock between AuthService and SessionManager",
            col3: "Shows concurrency issue",
          },
          {
            col1: "Mac client crashes after ~15 min",
            col2: "Leak until out-of-memory at CoreEngine.cpp",
            col3: "Confirms time-based memory leak",
          },
        ]}
      />
      // …after the HeroTable
      <PrsnUttar
        heading="Attaching Files and Logs to Issues"
        id="qa-crash-dumps"
        qaPairs={[
          {
            question: "When should I attach a crash dump versus regular logs?",
            answer:
              "When the app terminates unexpectedly or shows native-level faults (EXC_BAD_ACCESS, access violations, ANR). Dumps capture the exact state at failure and enable deep analysis that normal logs may miss.",
          },
          {
            question: "What’s the minimum bundle for a crash report?",
            answer:
              "Timestamped crash dump + steps to reproduce + app version/build + environment. If available, include the last few seconds of logs or a small screen recording to show the trigger action.",
          },
          {
            question: "How do I keep crash dumps safe to share?",
            answer:
              "Compress them, share via the approved secure location, and restrict access if the dump may contain sensitive memory. Never paste raw secrets; reference them via redacted notes if needed.",
          },
          {
            question: "Why pair dumps with steps and timestamps?",
            answer:
              "Engineers need to correlate the dump with code, symbols, and logs. Steps explain the trigger; timestamps align with backend traces and previous app logs for a complete picture.",
          },
          {
            question: "What if I can’t reproduce the crash reliably?",
            answer:
              "Capture multiple dumps if possible and note frequency (e.g., 2 of 5 attempts). Include device/OS details and any toggles/flags. Intermittent evidence still narrows the search quickly.",
          },
        ]}
      />
    </>
  );
}

export default memo(CrashDumps);
