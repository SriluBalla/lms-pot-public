import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function FixedScope() {
  return (
    <>
      <CourseContent
        heading="The Fixed-Scope Agile Contract"
        id="fixed-scope-agile-contract"
      >
        <section aria-labelledby="fixed-scope-agile-contract">
          <h3>The Agile Concept: Value-Driven Agreements</h3>
          <p>
            Agile shifts the focus of project agreements from rigid, upfront specifications to continuous collaboration. Contracts should be structured to allow for scope flexibility in favor of maximizing <strong>delivered value</strong>.
          </p>
          <p>
            <strong>What Agile Intended:</strong> The core value is <strong>Responding to Change over Following a Plan</strong>. A true Agile agreement acknowledges that the client's needs will change and builds in mechanisms (like fixed time/money with flexible scope) to incorporate new, more valuable requirements. This avoids the high cost of delivering an obsolete product.
          </p>
        </section>
      </CourseContent>

      <CourseContent
        imageSrc={`images/lms/other-topics/agile-stories/CC-FixedScopeContract.png`}
        imageAlt="Rigid contract document shackling a flexible scrum board"
        heading="The Anti-Pattern: Contract Negotiation Dictatorship"
        colorClass="purple"
        id="contract-negotiation-dictatorship"
      >
        <section aria-labelledby="contract-negotiation-dictatorship">
          <h3>The Anti-Pattern: Contract Negotiation Dictatorship</h3>
          <p>
            Apex Solutions contracts with an outsourcing firm on a <strong>"Fixed Scope, Fixed Price"</strong> project, but mandates that the vendor use the Scrum framework.
          </p>
          <p>
            Three sprints into the project, the client's needs drastically change due to a major competitor launch, making a new requirement <strong>10x more valuable</strong> than the original scope. The vendor, legally bound by the fixed-scope contract, <strong>refuses to adjust any feature</strong> or deliver the new requirement, citing the contract's terms.
          </p>
          <p>
            The vendor successfully delivers the entire original scope on time, but the client receives a technically complete product that is <strong>commercially irrelevant</strong> to the current market.
          </p>

          <Callout type="warning" title="The Failure and Principles Betrayed">
            This scenario prioritizes legal formality over business outcome:
            <ul>
              <li>
                <strong>Value Betrayed:</strong> The core value of <strong>Responding to Change over Following a Plan</strong> is betrayed by the <strong>Contract Negotiation</strong> structure.
              </li>
              <li>
                <strong>The Goal Lost:</strong> The company uses the Agile process (Scrum) purely as an execution mechanism to extract the most output for the least money under the *old* contract structure, rather than as a collaborative method to achieve the <strong>best business outcome</strong>.
              </li>
            </ul>
            Mandating an Agile process while enforcing a fixed-scope contract creates "Agile in Name Only," where the team is flexible, but the organization is locked into obsolescence.
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Q&A: The Fixed-Scope Contract"
        id="fixed-scope-contract-qacontent"
        qaPairs={[
          {
            question: "What is the inherent conflict between Fixed-Scope contracts and Agile?",
            answer: <>
              "Fixed-Scope requires certainty (all three variables: Scope, Time, and Cost are fixed), while Agile requires <strong>Scope to be flexible</strong> in order to deliver the highest value for a fixed Time and Cost (Timebox).</>,
          },
          {
            question: "How should an Agile contract ideally be structured?",
            answer: <>
              "The contract should fix <strong>Time and Cost</strong> (e.g., funding a dedicated team for six months) while allowing the <strong>Scope</strong> (the specific features to be delivered) to change based on learning and market feedback.</>,
          },
          {
            question: "What is the primary commercial suffering in this scenario?",
            answer:
              "The client receives a product that is perfectly executed but irrelevant to the current market (a loss of opportunity), proving that delivering the *wrong* thing quickly is a waste.",
          },
          {
            question: "What is the contract anti-pattern called when scope is strictly fixed?",
            answer: <>
              "It is often called <strong>Fixed-Price, Fixed-Scope</strong> which forces the vendor to prioritize contract adherence over maximizing the client's commercial return."
            </>,
          },
        ]}
      />
    </>
  );
}

export default memo(FixedScope);