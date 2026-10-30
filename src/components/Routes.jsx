// =========================================================================
// 🌐 1. PUBLIC & BRAND PAGES
// =========================================================================
import Home from "@pages/Home/Index.jsx";
import NotFound from "@pages/Home/NotFound.jsx";
import PotManifesto from "@pages/About/Pot-Manifesto.jsx";
import QAtoPot from "@pages/About/QAtoPot.jsx";
import Why from "@pages/About/Why.jsx";

// Stories
import KBStories from "@pages/Stories/KB-Stories.jsx";
import DevicesHardwareStories from "@pages/Stories/DevicesHardware/01_DevicesHardwareStories.jsx";
import IdentitySessionsState from "@pages/Stories/IdentitySessionsState/01_IdentitySessionsStateStories.jsx";
import ArchIntDeplyStories from "@pages/Stories/ArchIntDeply/01_ArchIntDeplyStories.jsx";
import DataBackendStories from "@pages/Stories/DataBackendLogic/01_DataBackendStories.jsx";

// Legal & Support (Footer)
import PrivacyPolicy from "@pages/Home/Footer/PrivacyPolicy.jsx";
import TermsConditions from "@pages/Home/Footer/TermsConditions.jsx";
import FAQ from "@pages/Home/Footer/FAQ.jsx";
import ContactUs from "@pages/Home/Footer/ContactUs.jsx";

// =========================================================================
// 🛠️ 2. HELPERS & DEVELOPER TOOLKITS
// =========================================================================
import HelperKB from "@courses/Helpers/HelperKB.jsx";
import SqlQueries from "@courses/Helpers/SqlQueries/01_SqlQueries.jsx";
import BrowserJS from "@courses/Helpers/BrowserJs/01_BrowserJS.jsx";
import APIcurl from "@courses/Helpers/APICurl/01_APIcurl.jsx";

// =========================================================================
// 🏫 3. KNOWLEDGE BLOCKS: TECHNICAL ISSUE REPORTING
// =========================================================================
import TechnicalIssueKB from "@courses/TechnicalIssue/TechnicalIssueKB.jsx";
import TestSearch from "@courses/TechnicalIssue/TestSearch/01_TestSearch.jsx";
import ElementsOfIssue from "@courses/TechnicalIssue/Elements/01_ElementsIssue.jsx";
import ScreenShot from "@courses/TechnicalIssue/ScreenShots/01_ScreenShots.jsx";
import ScreenShotAdvanced from "@courses/TechnicalIssue/ScreenShotsAdvanced/01_SSAdvanced.jsx";
import IssueVideos from "@courses/TechnicalIssue/Video/01_IssueVideos.jsx";
import AttachLogFiles from "@courses/TechnicalIssue/LogsFiles/01_LogFiles.jsx";
import DataPreReq from "@courses/TechnicalIssue/DataPreReq/01_DataPreReq.jsx";
import RetestReport from "@courses/TechnicalIssue/ReTest/01_Retest.jsx";
import IssueLifeCycle from "@courses/TechnicalIssue/LifeCycle/01_LifeCycle.jsx";
import IPMatrix from "@courses/TechnicalIssue/PIMatrix/01_IPMatrix.jsx";

// =========================================================================
// 🏫 4. KNOWLEDGE BLOCKS: PRODUCT BASED CHECK CASES
// =========================================================================
import CheckCaseKB from "@courses/CheckCase/CheckCaseKB.jsx";
import CCIntro from "@courses/CheckCase/CCIntro/01_CCIntro.jsx";
import ElementsCheckCase from "@courses/CheckCase/Elements/01_ElementsCheckCase.jsx";
import CCSteps from "@courses/CheckCase/CCSteps/01_CCSteps.jsx";
import CCData from "@courses/CheckCase/CCData/01_CCData.jsx";
import CCVisualEvidence from "@courses/CheckCase/CCVisualEvidence/01_CCVisualEvidence.jsx";

// =========================================================================
// 🏫 5. KNOWLEDGE BLOCKS: POT PART 1 — THE BREAKDOWN (WHY)
// =========================================================================
import POT1KB from "@courses/PotWhy/POT1_KB.jsx";
import ManufacturingHistory from "@courses/PotWhy/ManufacturingHistory/01_ManufacturingHistory.jsx";
import SoftwareUnique from "@courses/PotWhy/SoftwareUnique/01_SoftwareUnique.jsx";
import TestingVsChecking from "@courses/PotWhy/TestingVsChecking/01_TestingVsChecking.jsx";
// RECOMMENDATION: Standardize alias and add extension: change "@/pages/Courses/PotWhy/..." to "@courses/PotWhy/...jsx"
import QAandSDET from "@/pages/Courses/PotWhy/QAandSDET/01_QAandSDET";
// RECOMMENDATION: Standardize alias and add extension: change "@/pages/Courses/PotWhy/..." to "@courses/PotWhy/...jsx"
import TestFrameworks from "@/pages/Courses/PotWhy/TestFrameworks/01_TestFrameworks";

// =========================================================================
// 🏫 6. KNOWLEDGE BLOCKS: POT PART 2 — ROLES & RESPONSIBILITIES
// =========================================================================
import POTKB from "@courses/ProductOwnerInTest/POT_KB.jsx";
import PotIntro from "@courses/ProductOwnerInTest/PotIntro/01_PotIntro.jsx";
import Qualifications from "@courses/ProductOwnerInTest/Qualifications/01_Qualifications.jsx";
import OrgResponsibilities from "@courses/ProductOwnerInTest/OrgResponsibilities/01_OrgResponsibilities.jsx";
import ProductResponsibilities from "@courses/ProductOwnerInTest/ProductResponsibilities/01_ProductResponsibilities.jsx";
import ToolsAccessDeliverables from "@courses/ProductOwnerInTest/ToolsAccessDeliverables/01_ToolsAccessDeliverables.jsx";
import NotPot from "@courses/ProductOwnerInTest/NotPot/01_NotPot.jsx";

// =========================================================================
// 🏫 7. KNOWLEDGE BLOCKS: TESTING 360°
// =========================================================================
// RECOMMENDATION: Replace legacy term 'Zombie' with 'Blind' per curriculum guidelines (e.g. BlindPass)
import ZombiePass from "@pages/Testing/ZombiePass/01_ZombiePass.jsx";
import NetworkSeam from "@pages/Testing/NetworkSeam/01_NetworkSeam.jsx";
import DatabaseReality from "@pages/Testing/DatabaseReality/01_DatabaseReality.jsx";
import IdentitySession from "@pages/Testing/IdentitySession/01_IdentitySession.jsx";

// =========================================================================
// 💼 8. CONSULTING & ADVISORY
// =========================================================================
import Consulting from "@pages/Consulting/Consulting.jsx";
import ProjectAssessment from "@pages/Consulting/ProjectAssessment/01_ProjectAssessment.jsx";
// import TierOneSingleApp from "@pages/Consulting/TierOneSingleApp.jsx";
// import TierTwoRetainer from "@pages/Consulting/TierTwoRetainer.jsx";
// import TierThreeOrgTransition from "@pages/Consulting/TierThreeOrgTransition.jsx";


// =========================================================================
// 🗺️ ROUTE DEFINITIONS
// =========================================================================
const routes = [
  // 🌐 Public & Brand Pages
  { path: "/", element: <Home /> },
  { path: "/qa-to-pot", element: <QAtoPot /> },
  { path: "/why/*", element: <Why /> },
  { path: "/pot-manifesto", element: <PotManifesto /> },

  // Stories Pages
  { path: "/kb-stories", element: <KBStories /> },
  { path: "/stories-devices-hardware", element: <DevicesHardwareStories /> },
  { path: "/stories-identity-sessions-state", element: <IdentitySessionsState /> },
  { path: "/stories-architecture-integrations-deployments", element: <ArchIntDeplyStories /> },
  { path: "/stories-data-backend-logic", element: <DataBackendStories /> },

  // Footer & Legal
  { path: "/contact-us", element: <ContactUs /> },
  { path: "/privacy-policy", element: <PrivacyPolicy /> },
  { path: "/terms-conditions", element: <TermsConditions /> },
  { path: "/faq", element: <FAQ /> },

  // 🛠️ Helpers / Reference
  { path: "/kb-helpers", element: <HelperKB /> },
  { path: "/helper-sql-queries", element: <SqlQueries /> },
  { path: "/helper-browser-console", element: <BrowserJS /> },
  { path: "/helper-api-curl", element: <APIcurl /> },

  // 🏫 Technical Issue Reporting
  { path: "/kb-technical-issue", element: <TechnicalIssueKB /> },
  { path: "/issue-test-search", element: <TestSearch /> },
  { path: "/issue-technical-report", element: <ElementsOfIssue /> },
  { path: "/issue-screen-shots", element: <ScreenShot /> },
  { path: "/issue-screen-shots-advanced", element: <ScreenShotAdvanced /> },
  { path: "/issue-videos", element: <IssueVideos /> },
  { path: "/issue-logs-files", element: <AttachLogFiles /> },
  { path: "/issue-data-prereq", element: <DataPreReq /> },
  { path: "/issue-retest-report", element: <RetestReport /> },
  { path: "/issue-life-cycle", element: <IssueLifeCycle /> },
  { path: "/issue-prioritization-guide", element: <IPMatrix /> },

  // 🏫  Product Based Check Case Design
  { path: "/kb-check-case", element: <CheckCaseKB /> },
  { path: "/check-case-intro", element: <CCIntro /> },
  { path: "/check-case-elements", element: <ElementsCheckCase /> },
  { path: "/check-case-steps", element: <CCSteps /> },
  { path: "/check-case-data", element: <CCData /> },
  { path: "/check-case-visual-evidence", element: <CCVisualEvidence /> },

  // 🏫  Product Owner in Test Part 1: Why
  { path: "/kb-pot-why", element: <POT1KB /> },
  { path: "/pot-manufacturing-history", element: <ManufacturingHistory /> },
  { path: "/pot-software-unique", element: <SoftwareUnique /> },
  { path: "/pot-testing-vs-checking", element: <TestingVsChecking /> },
  { path: "/pot-qa-sdet", element: <QAandSDET /> },
  { path: "/pot-testing-frameworks", element: <TestFrameworks /> },

  // 🏫  Product Owner in Test Part 2: Roles and Responsibilities
  { path: "/kb-product-owner-test", element: <POTKB /> },
  { path: "/pot-intro", element: <PotIntro /> },
  { path: "/pot-qualifications", element: <Qualifications /> },
  { path: "/pot-org-responsibilities", element: <OrgResponsibilities /> },
  { path: "/pot-product-responsibilities", element: <ProductResponsibilities /> },
  { path: "/pot-tools-access-deliverables", element: <ToolsAccessDeliverables /> },
  { path: "/pot-not-pot-responsibilities", element: <NotPot /> },

  // 🏫  Testing 360° Forensics
  // RECOMMENDATION: Consider updating path to "/testing-blind-pass" if route is renamed in tandem with component
  { path: "/testing-zombie-pass", element: <ZombiePass /> },
  { path: "/testing-network-seam", element: <NetworkSeam /> },
  { path: "/testing-database-reality", element: <DatabaseReality /> },
  { path: "/testing-identity-session", element: <IdentitySession /> },

  // 💼  Consulting Pages
  { path: "/consulting/overview", element: <Consulting /> },
  { path: "/consulting/project-assessment", element: <ProjectAssessment /> },

  // ⛔  404 Catch-All (Always keep at bottom)
  { path: "/*", element: <NotFound /> },
];

export default routes;