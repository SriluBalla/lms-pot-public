// src/pages/CheckCase/sections/TraditionalVsProduct.jsx
import HeroColumn from "@components/Hero/HeroColumn";

export default function TraditionalVsProduct() {
  return (
    <HeroColumn
      colorClass="lite-blue-r"
      id="traditional-vs-product"
      columns={[
        {
          className: "qa",
          content: (
            <>
              <h2>Why Requirement-Based Cases Fail (Manufacturing Thinking)</h2>
              <ul>
                <li>
                  <strong>Linear & static</strong>: assumes fixed inputs/outputs and stable specs.
                </li>
                <li>
                  <strong>Vague steps</strong>: “use valid data”, “login successfully” → not testable.
                </li>
                <li>
                  <strong>Traceability ≠ coverage</strong>: checking a requirement doesn’t ensure
                  the product is consistent or usable.
                </li>
                <li>
                  <strong>Redundancy</strong>: bloated counts, little added value.
                </li>
              </ul>
              <p className="caption">
                This approach was borrowed from manufacturing QC; software is interactive, stateful,
                and evolves continuously.
              </p>
            </>
          ),
        },
        {
          className: "pot",
          content: (
            <>
              <h2>Product-Based Check Cases (Your Method)</h2>
              <ul>
                <li>
                  Written <strong>after</strong> exploring the real product (UI, data, flows).
                </li>
                <li>
                  <strong>Precise Action Steps</strong> + <strong>verifiable Expected Results</strong>.
                </li>
                <li>
                  Organized by <strong>product modules/components</strong>, not requirements.
                </li>
                <li>
                  <strong>Pilot steps</strong> only for navigation; checks assert tangible outcomes.
                </li>
              </ul>
              <p className="caption">
                Goal: robust, reusable, automation-ready Check Cases that reflect the actual product.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
