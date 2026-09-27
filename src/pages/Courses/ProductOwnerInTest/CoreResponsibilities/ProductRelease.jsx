import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import { memo } from "react";
const BASE = import.meta.env.BASE_URL;

function ProductRelease() {
    return (
        <>
            <CourseContent
                heading="POT and Product Release"
                headingLevel="h1"
                id="product-release-intro"
            >
                <section
                    aria-labelledby="product-release-intro"
                    data-testid="section--product-release-intro"
                >
                    <p>
                        Once testing is completed and features have been signed off, products are ready for promotion to higher environments. The POT's role here is to provide valuable feedback and insights to help the team make informed Go/No-Go decisions, without being a gatekeeper.
                    </p>
                </section>
            </CourseContent>

            <CourseContent
                heading="Release Preparation and Final Check"
                headingLevel="h2"
                id="release-preparation"
            >
                <section aria-labelledby="release-preparation">
                    <ul>
                        <li>
                            <strong>Advance Notification:</strong> The POT ensures that all stakeholders are notified in advance of the release dates and the features targeted for deployment.
                        </li>
                        <li>
                            <strong>Comprehensive Product Check:</strong> The POT conducts a final, holistic product check before release to ensure all aspects are covered and the product is ready for deployment.
                        </li>
                        <li>
                            <strong>Documentation and Demonstration:</strong> The POT documents final findings and demonstrates the product's health to the team to assist in making a Go/No-Go decision.
                        </li>
                    </ul>
                </section>
            </CourseContent>

            <HeroTable
                heading="The Go/No-Go Advisory Role"
                id="gonogo-advisory"
                colorClass="lite-blue-r"
                headers={["Role Aspect", "POT Action", "What the POT is NOT"]}
                accessors={["aspect", "pot-action", "not-pot"]}
                rows={[
                    {
                        aspect: "Decision Authority",
                        'pot-action': "Provides valuable feedback and highlights potential risks or issues based on testing data.",
                        'not-pot': "A gatekeeper who has the authority to block or approve releases single-handedly.",
                    },
                    {
                        aspect: "Final Decision",
                        'pot-action': "Assists the team in a Go/No-go decision, providing data transparency.",
                        'not-pot': "The decision maker of the product. The final decision rests collectively with the Product Owner, Scrum team, and stakeholders.",
                    },
                ]}
            />

            <CourseContent
                heading="Production Verification"
                headingLevel="h2"
                id="production-verification"
            >
                <section aria-labelledby="production-verification">
                    <p>
                        Post-deployment, the POT ensures the system is stable and safe.
                    </p>
                    <ul>
                        <li>
                            <strong>Assisting in Verification:</strong> The POT assists in verifying the product in the production environment, typically by executing a small set of critical health checks.
                        </li>
                        <li>
                            <strong>Data Integrity Enforcement:</strong> The POT ensures strict compliance that **no customer production data is used** during verification testing without explicit, documented consent.
                        </li>
                    </ul>
                </section>
            </CourseContent>

            <Callout type="tip" title="Decoupling Quality Assessment from Release Control" compact>
                The POT's primary value is the quality assessment, which should remain unbiased. If the POT also held the veto power, there would be organizational pressure to soften their assessment to avoid being seen as the constant bottleneck.
            </Callout>
        </>
    );
}

export default memo(ProductRelease);