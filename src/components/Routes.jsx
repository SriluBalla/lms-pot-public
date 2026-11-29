// =========================================================================
// 🌐 1. PUBLIC, BRAND & ABOUT PAGES
// =========================================================================
import Home from "@pages/Home/Index.jsx";
import NotFound from "@pages/Home/NotFound.jsx";
import PotManifesto from "@pages/About/Pot-Manifesto.jsx";
import QAtoPot from "@pages/About/QAtoPot.jsx";
import Why from "@pages/About/Why.jsx";
import OurStory from "@pages/About/OurStory.jsx";
import AdvisoryCouncil from "@pages/About/AdvisoryCouncil.jsx";
import BoardOfMembers from "@pages/About/BoardOfMembers.jsx";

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
// 💼 2. CONSULTING & ADVISORY
// =========================================================================
import Consulting from "@pages/Consulting/Consulting.jsx";
import Anveshana from "@pages/Consulting/Anveshana.jsx";
import Anupalana from "@pages/Consulting/Anupalana.jsx";
import ProjectAssessment from "@pages/Consulting/ProjectAssessment/01_ProjectAssessment.jsx";

// =========================================================================
// 🛠️ 3. HELPERS & DEVELOPER TOOLKITS
// =========================================================================
import HelperKB from "@courses/Helpers/HelperKB.jsx";
import SqlQueries from "@courses/Helpers/SqlQueries/01_SqlQueries.jsx";
import BrowserJS from "@courses/Helpers/BrowserJs/01_BrowserJS.jsx";
import APIcurl from "@courses/Helpers/APICurl/01_APIcurl.jsx";
import Payments from "@courses/Helpers/Payments/01_Payments.jsx";
import PersonalData from "@courses/Helpers/PersonalData/01_PersonalData.jsx";
import BoundaryPayloads from "@courses/Helpers/BoundaryPayloads/01_BoundaryPayloads.jsx";

// =========================================================================
// 🏫 4.1 KNOWLEDGE BLOCKS: TECHNICAL ISSUE REPORTING (BASIC)
// =========================================================================
import KBIssueRequired from "@courses/IssueRequired/KB-IssueRequired.jsx";
import TestSearch from "@courses/IssueRequired/TestSearch/01_TestSearch.jsx";
import ElementsOfIssue from "@courses/IssueRequired/Elements/01_ElementsIssue.jsx";
import StepsResults from "@courses/IssueRequired/StepsResults/01_StepsResults.jsx";
import IssueLifeCycle from "@courses/IssueRequired/LifeCycle/01_LifeCycle.jsx";
import RetestReport from "@courses/IssueRequired/ReTest/01_Retest.jsx";
import IPMatrix from "@courses/IssueRequired/PIMatrix/01_IPMatrix.jsx";

// =========================================================================
// 🏫 4.2 KNOWLEDGE BLOCKS: TECHNICAL ISSUE REPORTING (ATTACHMENTS)
// =========================================================================
import KBIssueAttachments from "@courses/IssueAttachements/KB-IssueAttachements.jsx";
import ScreenShot from "@courses/IssueAttachements/ScreenShots/01_ScreenShots.jsx";
import SSAdv1 from "@courses/IssueAttachements/ScreenShotAdv1/01_SSAdv1.jsx";
import SSAdv2 from "@courses/IssueAttachements/ScreenShotAdv2/01_SSAdv2.jsx";
import IssueVideos from "@courses/IssueAttachements/Video/01_IssueVideos.jsx";
import FilesData from "@courses/IssueAttachements/FilesData/01_FilesData.jsx";
// RECOMMENDATION: Standardize alias and add extension: change "@/pages/Courses/IssueAttachements/..." to "@courses/IssueAttachements/...jsx"
import FileDesign from "@/pages/Courses/IssueAttachements/FileDesign/01_FileDesign";
import DataPreReq from "@courses/IssueAttachements/DataPreReq/01_DataPreReq.jsx";

// =========================================================================
// 🏫 5.1 KNOWLEDGE BLOCKS: PRODUCT BASED CHECK CASES
// =========================================================================
import CheckCaseKB from "@courses/CheckCase/CheckCaseKB.jsx";
import CCIntro from "@courses/CheckCase/CCIntro/01_CCIntro.jsx";
import ElementsCheckCase from "@courses/CheckCase/Elements/01_ElementsCheckCase.jsx";
import CCSteps from "@courses/CheckCase/CCSteps/01_CCSteps.jsx";
import CCData from "@courses/CheckCase/CCData/01_CCData.jsx";
import CCVisualEvidence from "@courses/CheckCase/CCVisualEvidence/01_CCVisualEvidence.jsx";

// =========================================================================
// 🏫 5.2 KNOWLEDGE BLOCKS: ACTION STEPS
// =========================================================================
import KBActionSteps from "@courses/ActionSteps/KB-ActionSteps.jsx";
import AuthSession from "@courses/ActionSteps/AuthSession/01_AuthSession.jsx";
import SearchFilter from "@courses/ActionSteps/SearchFilter/01_SearchFilter.jsx";

// =========================================================================
// 🏫 6.1 KNOWLEDGE BLOCKS: POT PART 1 — THE BREAKDOWN (WHY)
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
// 🏫 6.2 KNOWLEDGE BLOCKS: POT PART 2 — ROLES & RESPONSIBILITIES
// =========================================================================
import POTKB from "@courses/ProductOwnerInTest/POT_KB.jsx";
import PotIntro from "@courses/ProductOwnerInTest/PotIntro/01_PotIntro.jsx";
import Qualifications from "@courses/ProductOwnerInTest/Qualifications/01_Qualifications.jsx";
import OrgResponsibilities from "@courses/ProductOwnerInTest/OrgResponsibilities/01_OrgResponsibilities.jsx";
import ProductResponsibilities from "@courses/ProductOwnerInTest/ProductResponsibilities/01_ProductResponsibilities.jsx";
import ToolsAccessDeliverables from "@courses/ProductOwnerInTest/ToolsAccessDeliverables/01_ToolsAccessDeliverables.jsx";
import NotPot from "@courses/ProductOwnerInTest/NotPot/01_NotPot.jsx";

// =========================================================================
// 🏫 7. KNOWLEDGE BLOCKS: TESTING 360° FORENSICS
// =========================================================================
// RECOMMENDATION: Replace legacy term 'Zombie' with 'Blind' per curriculum guidelines (e.g. BlindPass)
import ZombiePass from "@pages/Testing/ZombiePass/01_ZombiePass.jsx";
import NetworkSeam from "@pages/Testing/NetworkSeam/01_NetworkSeam.jsx";
import DatabaseReality from "@pages/Testing/DatabaseReality/01_DatabaseReality.jsx";
import IdentitySession from "@pages/Testing/IdentitySession/01_IdentitySession.jsx";


// =========================================================================
// 🗺️ ROUTE DEFINITIONS (Mirrors Import Sections 1–7)
// =========================================================================
const routes = [
  // 🌐 1. Public, Brand & About Pages
  { path: "/", element: <Home /> },
  // RECOMMENDATION: Consider prefixing with "/about/" (e.g., "/about/qa-to-pot") to match "/about/our-story"
  { path: "/qa-to-pot", element: <QAtoPot /> },
  { path: "/why-pot", element: <Why /> },
  { path: "/pot-manifesto", element: <PotManifesto /> },
  { path: "/about/our-story", element: <OurStory /> },
  { path: "/about/advisory-council", element: <AdvisoryCouncil /> },
  { path: "/about/board-of-members", element: <BoardOfMembers /> },

  // Stories
  { path: "/kb-stories", element: <KBStories /> },
  { path: "/stories-devices-hardware", element: <DevicesHardwareStories /> },
  { path: "/stories-identity-sessions-state", element: <IdentitySessionsState /> },
  { path: "/stories-architecture-integrations-deployments", element: <ArchIntDeplyStories /> },
  { path: "/stories-data-backend-logic", element: <DataBackendStories /> },

  // Legal & Support (Footer)
  { path: "/contact-us", element: <ContactUs /> },
  { path: "/privacy-policy", element: <PrivacyPolicy /> },
  { path: "/terms-conditions", element: <TermsConditions /> },
  { path: "/faq", element: <FAQ /> },

  // 💼 2. Consulting & Advisory
  { path: "/consulting/overview", element: <Consulting /> },
  { path: "/consulting/anveshana", element: <Anveshana /> },
  { path: "/consulting/anupalana", element: <Anupalana /> },
  { path: "/consulting/project-assessment", element: <ProjectAssessment /> },

  // 🛠️ 3. Helpers & Developer Toolkits
  { path: "/kb-helpers", element: <HelperKB /> },
  { path: "/helper-sql-queries", element: <SqlQueries /> },
  { path: "/helper-browser-console", element: <BrowserJS /> },
  { path: "/helper-api-curl", element: <APIcurl /> },
  { path: "/helper-payments", element: <Payments /> },
  { path: "/helper-personal-data", element: <PersonalData /> },
  { path: "/helper-boundary-payloads", element: <BoundaryPayloads /> },

  // 🏫 4.1 Technical Issue Reporting (Basic)
  { path: "/kb-technical-issue-required", element: <KBIssueRequired /> },
  { path: "/issue-test-search", element: <TestSearch /> },
  { path: "/issue-elements-name", element: <ElementsOfIssue /> },
  { path: "/issue-steps-results", element: <StepsResults /> },
  { path: "/issue-life-cycle", element: <IssueLifeCycle /> },
  { path: "/issue-retest-report", element: <RetestReport /> },
  { path: "/issue-prioritization-guide", element: <IPMatrix /> },

  // 🏫 4.2 Technical Issue Reporting (Attachments)
  { path: "/kb-technical-issue-attachments", element: <KBIssueAttachments /> },
  { path: "/issue-screen-shots", element: <ScreenShot /> },
  { path: "/issue-screen-shots-advanced-1", element: <SSAdv1 /> },
  { path: "/issue-screen-shots-advanced-2", element: <SSAdv2 /> },
  { path: "/issue-videos", element: <IssueVideos /> },
  { path: "/issue-files-data", element: <FilesData /> },
  { path: "/issue-files-design", element: <FileDesign /> },
  { path: "/issue-data-prereq", element: <DataPreReq /> },

  // 🏫 5.1 Product Based Check Cases
  { path: "/kb-check-case", element: <CheckCaseKB /> },
  { path: "/check-case-intro", element: <CCIntro /> },
  { path: "/check-case-elements", element: <ElementsCheckCase /> },
  { path: "/check-case-steps", element: <CCSteps /> },
  { path: "/check-case-data", element: <CCData /> },
  { path: "/check-case-visual-evidence", element: <CCVisualEvidence /> },

  // 🏫 5.2 Action Steps
  { path: "/kb-action-steps", element: <KBActionSteps /> },
  // RECOMMENDATION: Standardize flat hyphenated slug (e.g., "/action-steps-auth-session") to match "/check-case-*" and "/issue-*"
  { path: "/action-steps/auth-session", element: <AuthSession /> },
  { path: "/action-steps/search-filter", element: <SearchFilter /> },

  // 🏫 6.1 POT Part 1: Why
  { path: "/kb-pot-why", element: <POT1KB /> },
  { path: "/pot-manufacturing-history", element: <ManufacturingHistory /> },
  { path: "/pot-software-unique", element: <SoftwareUnique /> },
  { path: "/pot-testing-vs-checking", element: <TestingVsChecking /> },
  { path: "/pot-qa-sdet", element: <QAandSDET /> },
  { path: "/pot-testing-frameworks", element: <TestFrameworks /> },

  // 🏫 6.2 POT Part 2: Roles & Responsibilities
  { path: "/kb-product-owner-test", element: <POTKB /> },
  { path: "/pot-intro", element: <PotIntro /> },
  { path: "/pot-qualifications", element: <Qualifications /> },
  { path: "/pot-org-responsibilities", element: <OrgResponsibilities /> },
  { path: "/pot-product-responsibilities", element: <ProductResponsibilities /> },
  { path: "/pot-tools-access-deliverables", element: <ToolsAccessDeliverables /> },
  { path: "/pot-not-pot-responsibilities", element: <NotPot /> },

  // 🏫 7. Testing 360° Forensics
  // RECOMMENDATION: Consider updating path to "/testing-blind-pass" if route is renamed in tandem with component
  { path: "/testing-zombie-pass", element: <ZombiePass /> },
  { path: "/testing-network-seam", element: <NetworkSeam /> },
  { path: "/testing-database-reality", element: <DatabaseReality /> },
  { path: "/testing-identity-session", element: <IdentitySession /> },

  // ⛔ 404 Catch-All (Always keep at bottom)
  { path: "/*", element: <NotFound /> },
];

export default routes;