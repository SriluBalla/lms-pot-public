import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function Module1PrsnUttar() {
  return (
    <div style={{ marginTop: "2rem", marginBottom: "2rem" }}>
      <PrsnUttar
        heading="Student Inquiry: Unpacking the Broken QA Landscape"
        id="module1-faq"
        qaPairs={[
          {
            question: "If manufacturing QC works so well for Toyota and Boeing, why can't we adapt it for software?",
            answer:
              "Physical manufacturing is about reproduction; software development is about continuous invention[cite: 1, 3]. When Toyota builds 10,000 cars, every part is identical and obeys immutable physical laws[cite: 1, 3]. Software is never mass-produced—it is designed once[cite: 1, 3]. Every feature interacts dynamically with different databases, browsers, user permissions, and networks[cite: 1, 3]. Applying static factory checklists to living digital products fails because you cannot inspect quality into software after it has already been architected[cite: 1, 3].",
          },
          {
            question: "Why is Acceptance Criteria checking considered insufficient for comprehensive testing?",
            answer:
              "Checking verifies whether an anticipated, pre-stated condition was coded[cite: 3, 5]. Testing explores what the software actually does across its full architecture[cite: 3, 5]. A developer can satisfy every acceptance criterion on a Jira ticket (e.g., 'display a button and show a popup') while the API silently returns a 500 error or the database record drops critical fields[cite: 4, 20]. If a testing team only validates Acceptance Criteria, large architectural gaps remain uninspected[cite: 1, 4, 26].",
          },
          {
            question: "Why shouldn't a tester get involved during early sprint grooming and code churn?",
            answer:
              "As the principle states: 'You cannot weigh a baby before it is born.'[cite: 5, 24, 26] Getting bogged down in theoretical requirement discussions during early code churn burns time on features that will change multiple times before stabilization[cite: 5, 24, 26]. The Product Owner in Test steps in once working, tangible software is deployed to a lower environment[cite: 3, 5]. Only then can you objectively observe real data flows, network payloads, and system behavior[cite: 5, 10, 24].",
          },
          {
            question: "If automated UI tests run faster than humans, why is it called an 'Automation Delusion'?",
            answer:
              "Automation does only what it is instructed to do; it cannot observe, reason, or explore[cite: 3, 30]. Automated scripts traverse known paths to verify pre-existing assertions[cite: 3, 4]. When organizations invest their entire testing budget into automating UI checks, they build a brittle suite that consumes 50% of engineering bandwidth to maintain while missing layout collisions, usability friction, and unpredicted edge cases[cite: 1, 3, 4, 19, 26].",
          },
          {
            question: "How does the POT operate in an enterprise running SAFe or Scaled Agile?",
            answer:
              "In scaled organizations, applications are divided among modular teams (e.g., Payments, Search, Core Platform)[cite: 3, 5]. A Scaled POT treats their assigned module as if it were the entire product[cite: 3, 5]. Rather than getting tangled in enterprise ceremony, the POT masters the data flow, API contracts, and user interactions of that specific module, acting as its independent guardian of software truth[cite: 3, 5, 26].",
          },
        ]}
      />
    </div>
  );
}

export default memo(Module1PrsnUttar);