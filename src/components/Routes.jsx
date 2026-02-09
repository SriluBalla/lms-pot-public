import ProtectedRoute from "./BackendCalc/SQL_Role_Assignment.jsx";

// 🌐 Public Pages
import Home from "@pages/Public/Index.jsx";
import NotFound from "@pages/Public/NotFound.jsx";
import PotManifesto from "@pages/Public/Pot-Manifesto.jsx";
import ChapterQuizPractice from "@pages/Public/PracticeChapter.jsx";
import QAtoPot from "@pages/Public/QAtoPot.jsx";
import Why from "@pages/Public/Why.jsx";

// 🏫 Knowledge Blocks
import POTCourses from "@courses/POTCourses.jsx";
import SampleCourse from "@courses/Sample/01_Sample.jsx";

// 🏫 Knowledge Blocks > Product Owner in Test
import CoreResponsibilities from "@courses/ProductOwnerInTest/CoreResponsibilities/01_CoreResponsibilities.jsx";
import DefiningPot from "@courses/ProductOwnerInTest/DefiningPOT/01_DefiningPOT.jsx";
import ScopeSkillsScaling from "@courses/ProductOwnerInTest/ScopeSkillsScaling/01_ScopeSkillsScaling.jsx";
import ProductLifeCycle from "@courses/ProductOwnerInTest/ProductLifeCycle/01_ProductLife.jsx";
import QCHistory from "@courses/ProductOwnerInTest/QaQcHistory/01_QC-History.jsx";

// 🏫 Knowledge Blocks > Other Topics
import AgileSdlc from "@courses/OtherTopics/AgileSdlc/01_AgileSdlc.jsx";
import AgileStories from "@courses/OtherTopics/AgileStories/01_AgileStories.jsx";
import SDLC from "@courses/OtherTopics/SDLC/01_SDLC.jsx";

// 🏫 Knowledge Blocks > Technical Issue Reporting
import TechnicalIssueKB from "@courses/TechnicalIssue/TechnicalIssueKB.jsx";
import DataPreReq from "@courses/TechnicalIssue/DataPreReq/01_DataPreReq.jsx";
import ElementsOfIssue from "@courses/TechnicalIssue/Elements/01_ElementsIssue.jsx";
import IssueLifeCycle from "@courses/TechnicalIssue/LifeCycle/01_LifeCycle.jsx";
import AttachLogFiles from "@courses/TechnicalIssue/LogsFiles/01_LogFiles.jsx";
import IPMatrix from "@courses/TechnicalIssue/PIMatrix/01_IPMatrix.jsx";
import RetestReport from "@courses/TechnicalIssue/ReTest/01_Retest.jsx";
import ScreenShot from "@courses/TechnicalIssue/ScreenShots/01_ScreenShots.jsx";
import ScreenShotAdvanced from "@courses/TechnicalIssue/ScreenShotsAdvanced/01_SSAdvanced.jsx";
import TestSearch from "@courses/TechnicalIssue/TestSearch/01_TestSearch.jsx";
import IssueVideos from "@courses/TechnicalIssue/Video/01_IssueVideos.jsx";

// 🏫 Knowledge Blocks > Product Based Check Cases
import CheckCaseKB from "@courses/CheckCase/CheckCaseKB.jsx";
import CCIntro from "@courses/CheckCase/CCIntro/01_CCIntro.jsx";
import ElementsCheckCase from "@courses/CheckCase/Elements/01_ElementsCheckCase.jsx";
import CCSteps from "@courses/CheckCase/CCSteps/01_CCSteps.jsx";
import CCData from "@courses/CheckCase/CCData/01_CCData.jsx";
import CCVisualEvidence from "@courses/CheckCase/CCVisualEvidence/01_CCVisualEvidence.jsx";

//Knwoledge Block How to Test (Hidden via URL access only)
import HowToTest from "@courses/HowToTest/01_HowToTest.jsx";
// 🏫 Knowledge Blocks > Testing - Authentication 
import IdentityAccessKB from "@courses/Test_IdentityAccess/IdentityAccessKB.jsx";
import Authentication from "@courses/Test_IdentityAccess/Authentication/01_Authentication.jsx";

// 🏫 Knowledge Blocks > Helpers - Copy Paste - SQL, etc.
import HelperKB from "@courses/Helpers/HelperKB.jsx";
import APIcurl from "@courses/Helpers/APICurl/01_APIcurl.jsx";
import BrowserJS from "@courses/Helpers/BrowserJs/01_BrowserJS.jsx";
import SqlQueries from "@courses/Helpers/SqlQueries/01_SqlQueries.jsx";

// 🔐 Auth Pages
import Register from "@pages/Auth/Register.jsx";
import SignUpIn from "@pages/Auth/SignUpIn.jsx";

// 👤 User Pages
import ApprovedCheckCases from "@pages/User/ApprovedCheckCases.jsx";
import ApprovedIssues from "@pages/User/ApprovedIssues.jsx";
import MemberProfiles from "@pages/User/MemberProfiles.jsx";
import PotRoadMapPage from "@pages/User/POT-RoadMap.jsx";
import Profile from "@pages/User/Profile.jsx";

// 👤 Member Pages
import MyCheckCases from "@pages/Member/MyCheckCases.jsx";
import MyIssues from "@pages/Member/MyIssues.jsx";
import SubmitCheckCase from "@pages/Member/SubmitCheckCase.jsx";
import SubmitIssues from "@pages/Member/SubmitIssues.jsx";

// 👤 Member Pages > Exam
import MyExamsLinks from "@pages/Member/MyExamsLinks.jsx";
import MyExamsResults from "@pages/Member/MyExamsResults.jsx";
import MyFinalExam from "@pages/Member/MyFinalExam.jsx";
import MyFinalExamResults from "@pages/Member/MyFinalExamResults.jsx";

const wrapProtected = (routes, roles) =>
  routes.map(({ path, element }) => ({
    path,
    element: <ProtectedRoute allowedRoles={roles}>{element}</ProtectedRoute>
  }));

// 2. DEFINE GROUPS
const ALL_AUTHENTICATED = ["superadmin", "admin", "lead", "member", "user"];
const MEMBERS_ONLY = ["superadmin", "admin", "lead", "member"];

const publicRoutes = [
  // Core Public
  { path: "/", element: <Home /> },
  { path: "/signup-signin", element: <SignUpIn /> },
  { path: "/register", element: <Register /> },
  { path: "/qa-to-pot", element: <QAtoPot /> },
  { path: "/why/*", element: <Why /> },
  { path: "/pot-manifesto", element: <PotManifesto /> },

  // Helpers / SQL (Now Public)
  { path: "/kb-helpers", element: <HelperKB /> },
  { path: "/course-sql-queries", element: <SqlQueries /> },
  { path: "/course-browser-console", element: <BrowserJS /> },
  { path: "/course-api-curl", element: <APIcurl /> },

  // Technical Issue Reporting (Public)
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

  // Product based Check Case Design (Public)
  { path: "/kb-check-case", element: <CheckCaseKB /> },
  { path: "/check-case-product-life-cycle", element: <ProductLifeCycle /> },
  { path: "/check-case-qc-history", element: <QCHistory /> },
  { path: "/check-case-intro", element: <CCIntro /> },
  { path: "/check-case-elements", element: <ElementsCheckCase /> },
  { path: "/check-case-steps", element: <CCSteps /> },
  { path: "/check-case-data", element: <CCData /> },
  { path: "/check-case-visual-evidence", element: <CCVisualEvidence /> },
  { path: "/kb-identity-access", element: <IdentityAccessKB /> },


  //How to Test (Hidden via URL access only)
  { path: "/how-to-test", element: <HowToTest /> },
];

const authenticatedRoutes = wrapProtected([
  { path: "/practice-chapter-quiz", element: <ChapterQuizPractice /> },
  { path: "/knowledge-paths", element: <POTCourses /> },
  { path: "/pot-roadmap", element: <PotRoadMapPage /> },
  { path: "/sample-course", element: <SampleCourse /> },
  { path: "/other-topics-sdlc", element: <SDLC /> },
  { path: "/other-topics-sdlc-agile", element: <AgileSdlc /> },
  { path: "/other-topics-agile-disaster-stories", element: <AgileStories /> },
  { path: "/auth-authentication", element: <Authentication /> },
  { path: "/defining-pot", element: <DefiningPot /> },
  { path: "/core-responsibilities", element: <CoreResponsibilities /> },
  { path: "/scope-skills-scaling", element: <ScopeSkillsScaling /> },
  { path: "/profile", element: <Profile /> },
  { path: "/member-profiles", element: <MemberProfiles /> },
  { path: "/approved-issues", element: <ApprovedIssues /> },
  { path: "/approved-checkcases", element: <ApprovedCheckCases /> },
], ALL_AUTHENTICATED);

const memberRoutes = wrapProtected([
  { path: "/submit-issues", element: <SubmitIssues /> },
  { path: "/submit-checkcases", element: <SubmitCheckCase /> },
  { path: "/my-issues", element: <MyIssues /> },
  { path: "/my-checkcases", element: <MyCheckCases /> },
  { path: "/my-exam-links", element: <MyExamsLinks /> },
  { path: "/my-exams-results", element: <MyExamsResults /> },
  { path: "/my-final-exam/:uuid", element: <MyFinalExam /> },
  { path: "/my-final-exam-results/:uuid", element: <MyFinalExamResults /> },
], MEMBERS_ONLY);

// 3. COMBINE ALL
const routes = [
  ...publicRoutes,
  ...authenticatedRoutes,
  ...memberRoutes,
  { path: "/*", element: <NotFound /> }, // Catch-all at the very end
];

export default routes;
