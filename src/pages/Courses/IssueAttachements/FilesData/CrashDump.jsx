import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import IssueExample from "@/components/Course/IssueExample";
import PrsnUttar from "@/components/Course/PrsnUttar";
import Table from "@/components/Course/Table";
import { memo } from "react";

function CrashDumps() {
  const tableHeaders = ["Crash Symptom", "Crash Dump Artifact Finding", "Diagnostic Impact"];
  const tableAccessors = ["symptom", "finding", "impact"];
  const tableRows = [
    {
      symptom: "Mobile application abruptly terminates during file upload",
      finding: "EXC_BAD_ACCESS at Uploader.m:120 resulting from memory allocation failure",
      impact: "Pinpoints unmanaged buffer allocation in upload routine without speculative UI testing",
    },
    {
      symptom: "Desktop application aborts when generating a PDF export",
      finding: "Windows .dmp reveals NullReferenceException inside ReportGenerator.dll",
      impact: "Isolates the fault to the reporting binary and eliminates operating system environment variables",
    },
    {
      symptom: "Android client freezes indefinitely upon credential submission",
      finding: "Thread dump reveals mutual thread lock between AuthService and SessionManager",
      impact: "Exposes concurrent synchronization bottleneck across background services",
    },
    {
      symptom: "Desktop workstation client crashes after extended background execution",
      finding: "Progressive heap exhaustion culminating in out-of-memory abort in CoreEngine.cpp",
      impact: "Validates temporal memory leak occurring across long-running worker loops",
    },
  ];

  const qaPairs = [
    {
      question: "When should a crash dump be captured instead of relying on standard console logs?",
      answer: "A crash dump is necessary whenever an application terminates abruptly at the process level or encounters unhandled native exceptions such as memory segmentation faults, invalid memory addresses, or system access violations. Standard application logs often fail to flush to disk during sudden process termination, whereas a crash dump preserves the CPU instruction pointer, thread registers, and heap state at the exact moment of failure.",
    },
    {
      question: "What comprises the minimum evidence bundle for an application crash report?",
      answer: "A complete crash report requires the compressed crash dump file, the synchronized execution timestamp with time zone offset, the exact application build or commit SHA, operating system version, and the preceding atomic user actions required to trigger the failure.",
    },
    {
      question: "How should sensitive user data and credentials contained within memory dumps be managed?",
      answer: "Memory dumps capture raw stack and heap memory, which may contain runtime credentials or private data. Dump files should be compressed, archived in secured repositories with restricted access controls, and transmitted through designated internal artifact storage rather than pasted into open comment fields.",
    },
    {
      question: "Why must crash dumps be coupled with exact build identifiers and symbols?",
      answer: "A crash dump provides raw hexadecimal memory addresses. To translate those addresses into human-readable source code files and line numbers, engineering symbolication pipelines require the exact symbol files (such as dSYMs or PDBs) generated during the specific release build compilation.",
    },
    {
      question: "How should non-deterministic or intermittent application crashes be documented?",
      answer: "Capture crash dumps from multiple reproduction occurrences, record the exact frequency ratio (for instance, 2 occurrences across 5 attempts), and document background system state including memory pressure, active process counts, and hardware specifications.",
    },
  ];

  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        heading="Crash Dumps"
        headingLevel="h2"
        id="crash-dumps-heading"
      />

      {/* 2. Primary Educational Content — First CC (lite-blue-r, image on right) */}
      <CourseContent
        imageSrc="images/lms/issue/fileslogs/Crash-Dump.png"
        colorClass="lite-blue-r"
        imageAlt="Crash dumps for low-level crash analysis"
        heading="Low-Level Process State at Failure"
        id="crash-dumps"
      >
        <section aria-labelledby="crash-dumps">
          <p>
            When an application terminates abruptly, front-end logs and visual captures rarely
            expose the root cause. A crash dump captures the operating system process state at the
            exact moment of failure, preserving thread register contents, active call stacks, and
            allocated memory boundaries.
          </p>

          <p>
            Attaching native core files and crash dumps bypasses surface-level speculation. These
            artifacts provide systems engineers with the diagnostic telemetry necessary to inspect
            unhandled null pointers, segmentation faults, and thread deadlocks directly in source
            debugging environments.
          </p>
        </section>
      </CourseContent>

      {/* 3. Standalone Verification Matrix Table */}
      <Table
        id="crash-dumps-quick-ref"
        heading="Crash Symptoms vs. Process Dump Telemetry"
        colorClass="lite-blue"
        headers={tableHeaders}
        accessors={tableAccessors}
        rows={tableRows}
      />

      {/* 4. Production Scenarios */}
      <IssueExample
        heading="Production Scenario: Mobile Process Termination on Payload Upload"
        headingLevel="h3"
        labels={{ evidence: "Crash Dump Finding:", why: "Diagnostic Insight:" }}
        symptom={<>iOS application terminates abruptly during large file upload selection.</>}
        evidence={
          <>
            Thread 4 crashed with <code>EXC_BAD_ACCESS (SIGSEGV)</code> at <code>Uploader.m:120</code> due to memory allocation failure.
          </>
        }
        why={<>Isolates the defect to buffer exhaustion in the native upload library, disproving network gateway timeout theories.</>}
        attach={<><code>ios_uploader_crash.crash</code> + <code>upload_trigger_steps.txt</code></>}
        issueTitle={<>Mobile: Upload Service: Native client aborts with EXC_BAD_ACCESS during 50MB payload allocation</>}
        expectedActual={{
          expected: <>File upload displays background progress indicator with memory usage capped within allocated limits.</>,
          actual: <>Application process exits immediately without front-end error messaging or warning modals.</>,
        }}
      />

      <IssueExample
        heading="Production Scenario: Desktop Client Access Violation During File Generation"
        headingLevel="h3"
        labels={{ evidence: "Crash Dump Finding:", why: "Diagnostic Insight:" }}
        symptom={<>Desktop management console crashes to desktop when generating billing statements.</>}
        evidence={
          <>
            Windows minidump reveals an unhandled <code>System.NullReferenceException</code> in <code>ReportGenerator.dll</code> on thread ID 1042.
          </>
        }
        why={<>Rules out hardware and operating system driver faults, focusing investigation directly on the unhandled null object reference in the reporting module.</>}
        attach={<><code>billing_report_crash.dmp</code> + <code>app_version_manifest.json</code></>}
        issueTitle={<>Desktop: Billing Module: Application terminates with NullReferenceException in ReportGenerator.dll during report compilation</>}
        expectedActual={{
          expected: <>Report compilation completes and prompts the user with the destination file save dialogue.</>,
          actual: <>Application closes immediately upon clicking Save; Windows event viewer records process crash.</>,
        }}
      />

      {/* 5. Educational Content — Second CC (Alternates to lite-blue, image on left) */}
      <CourseContent
        imageSrc="images/lms/issue/fileslogs/E-Golden.png"
        colorClass="lite-blue-r"
        imageAlt="Diagnostic extraction protocols for system crashes"
        heading="Diagnostic Standards for System Crash Telemetry"
        id="crash-dump-standards"
      >
        <section aria-labelledby="crash-dump-standards">
          <p>
            Effective crash investigation requires correlating low-level process memory with the
            execution context preceding the abort. Submitting a dump file in isolation without
            environmental metadata impedes symbolication and delay-free triage.
          </p>

          <ul>
            <li>
              <strong>Synchronized Execution Timestamps:</strong> Note the local time down to the
              second, including UTC offset, to align native crashes with API gateway activity.
            </li>
            <li>
              <strong>Precise Binary Provenance:</strong> Record the application build number, git
              commit SHA, and compilation architecture (x86, ARM64) to ensure matching debug symbol
              resolution.
            </li>
            <li>
              <strong>Pre-Crash Interaction Trace:</strong> Outline the atomic steps and inputs
              executed immediately before the process exit to distinguish spontaneous background
              leaks from input-driven memory faults.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* 6. Best Practices Callout */}
      <Callout
        type="tip"
        title="Standards for Managing Crash Evidence"
        colorClass="green"
        listItems={[
          "Preserve build and symbol alignment: Record the exact application version and build number to enable debug symbol lookup.",
          "Document execution sequence: Pair the dump file with the preceding sequence of actions to isolate the triggering state.",
          "Compress binary dump files: Package raw .dmp and core files into compressed archives before uploading to ticket attachments.",
          "Maintain secure handling: Restrict access to memory dump files containing raw stack strings and potential session data.",
          "Utilize official diagnostic tooling: Extract structured traces using Xcode Organizer, Android Studio Logcat, or native OS debuggers.",
        ]}
      />

      {/* 7. Practitioner Inquiry Dialogue */}
      <PrsnUttar
        heading="Crash Dumps & Crash Analysis"
        id="qa-crash-dumps"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(CrashDumps);