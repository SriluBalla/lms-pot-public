import HeroSimple from "@/components/Course/HeroSimple";
import Layout from "@components/Layout/Layout";
import HeroHeading from "@/components/Course/Heading";
import Callout from "@components/Course/Callout";
import { useNavigate } from "react-router-dom";

const KBActionSteps = () => {
  const navigate = useNavigate();

  const handleClick = (path, disabled = false) => {
    if (!disabled && path) {
      navigate(path);
    }
  };

  return (
    <Layout
      title="Check Case Action Steps by Feature | POT™ Academy"
      heading="Check Case Action Steps by Feature"
      description="Feature-by-feature blueprints for writing atomic Check Case Action Steps, Expected Results, SQL data queries, and Golden State visual anchors."
      keywords={[
        "Check Case Action Steps",
        "Product Owner in Test",
        "Feature Check Cases",
        "Authentication Check Cases",
        "Search Check Cases",
        "Type-First Actions",
        "Product Map",
      ]}
    >
      <div
        className="body__outline"
        id="courses-home"
        aria-label="Courses Home"
        data-testid="courses-home"
      >
        <div
          className="main-body"
          role="main"
          aria-labelledby="knowledge-paths"
        >
          <HeroHeading
            heading="Check Case Action Steps: Feature Blueprints"
            id="cc-action-steps-kb"
            dataTestId="heading-cc-action-steps-kb"
          />

          <Callout type="tip">
            <strong>The Product Map Standard:</strong> Every Check Case Name
            acts as an exact coordinate on the product map. Each chapter below
            breaks down a distinct software function type—showing how atomic
            Action Steps, 360° Expected Results, SQL queries, and Golden State
            visuals fit together without redundant prose.
          </Callout>

          {/* Chapter 1: Authentication & Session Contracts */}
          <HeroSimple
            heading="Authentication & Session Contracts"
            imageHref="/action-steps/auth-session"
            dataTestId="cc-actions-auth-session"
            imageSrc="images/lms/checkcase/kb/CCActionsAuth.png"
            imgAlt="Authentication and Session Check Cases"
            colorClass="check-course"
            onClick={() => handleClick("/action-steps/auth-session")}
          >
            <p>
              Covers the complete identity perimeter from unauthenticated page
              rendering and client-side blank field guardrails to unauthorized
              audit logging, valid token issuance, database session timestamps,
              and back-button cache protection upon logout.
            </p>
          </HeroSimple>

          {/* Chapter 2: Search, Filtering & Auto-Suggest */}
          <HeroSimple
            heading="Search, Filtering & Auto-Suggest"
            imageHref="/action-steps/search-filter"
            dataTestId="cc-actions-search"
            imageSrc="images/lms/checkcase/kb/CCActionsSearch.png"
            imgAlt="Search and Auto-Suggest Check Cases"
            colorClass="check-course"
            onClick={() => handleClick("/action-steps/search-filter")}
          >
            <p>
              Demonstrates data-sheet-driven Check Cases for typeahead
              suggestions, zero-result boundaries, SQL result count matching,
              pagination controls, and multi-facet filtering.
            </p>
          </HeroSimple>

          {/* Chapter 3: Forms, Inputs & Boundary Rules */}
          <HeroSimple
            heading="Forms, Inputs & Boundary Rules"
            imageHref="/action-steps/forms"
            dataTestId="cc-actions-forms"
            imageSrc="images/lms/checkcase/kb/CCActionsForms.png"
            imgAlt="Forms and Validation Check Cases"
            colorClass="check-course"
            onClick={() => handleClick("/action-steps/forms")}
          >
            <p>
              Maps field-level character limits, dropdown dependencies, radio
              toggles, inline validation triggers, and database column
              persistence across create and edit flows.
            </p>
          </HeroSimple>

          {/* Chapter 4: Menus, Toolbars & Canvas Actions */}
          <HeroSimple
            heading="Menus, Toolbars & Canvas Actions"
            imageHref="/action-steps/menus-toolbars"
            dataTestId="cc-actions-menus-toolbars"
            imageSrc="images/lms/checkcase/kb/CCActionsMenus.png"
            imgAlt="Menus and Toolbar Check Cases"
            colorClass="check-course"
            onClick={() => handleClick("/action-steps/menus-toolbars")}
          >
            <p>
              Breaks down hierarchical ribbon menus, icon actions, modal dialogs,
              clipboard operations, and state transitions in high-density user
              interfaces.
            </p>
          </HeroSimple>

          {/* Chapter 5: File Uploads, Exports & Attachments */}
          <HeroSimple
            heading="File Uploads, Exports & Attachments"
            imageHref="/action-steps/files-attachments"
            dataTestId="cc-actions-files-attachments"
            imageSrc="images/lms/checkcase/kb/CCActionsFiles.png"
            imgAlt="Files and Attachments Check Cases"
            colorClass="check-course"
            onClick={() => handleClick("/action-steps/files-attachments")}
          >
            <p>
              Covers MIME type restrictions, file size thresholds, storage
              bucket verification, preview rendering, and exported CSV/PDF
              integrity checks.
            </p>
          </HeroSimple>

          {/* Chapter 6: Multi-System & Cross-Portal Workflows */}
          <HeroSimple
            heading="Multi-System & Cross-Portal Workflows"
            imageHref="/action-steps/multi-system"
            dataTestId="cc-actions-multi-system"
            imageSrc="images/lms/checkcase/kb/CCActionsMultiSystem.png"
            imgAlt="Multi-System Workflow Check Cases"
            colorClass="check-course"
            onClick={() => handleClick("/action-steps/multi-system")}
          >
            <p>
              Traces end-to-end state propagation across Admin configuration
              portals, asynchronous background jobs, database mutations, and
              customer-facing views.
            </p>
          </HeroSimple>
        </div>
      </div>
    </Layout>
  );
};

export default KBActionSteps;