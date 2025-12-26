import ProtectedRoute from "./BackendCalc/SQL_Role_Assignment.jsx";

// 🌐 Public Pages
import Home from "../pages/Public/Index.jsx";
import NotFound from "../pages/Public/NotFound.jsx";
import PotManifesto from "../pages/Public/Pot-Manifesto.jsx";
import ChapterQuizPractice from "../pages/Public/PracticeChapter.jsx";
import QAtoPot from "../pages/Public/QAtoPot.jsx";
import Why from "../pages/Public/Why.jsx";

// 🏫 Knowledge Blocks
import POTCourses from "../pages/Courses/POTCourses.jsx";
import QCHistory from "../pages/Courses/QaQcHistory/01_QC-History.jsx";
import SampleCourse from "../pages/Courses/Sample/01_Sample.jsx";

// 🏫 Knowledge Blocks > Other Topics
import AgileSdlc from "../pages/Courses/OtherTopics/AgileSdlc/01_AgileSdlc.jsx";
import AgileStories from "../pages/Courses/OtherTopics/AgileStories/01_AgileStories.jsx";
import SDLC from "../pages/Courses/OtherTopics/SDLC/01_SDLC.jsx";

// 🏫 Knowledge Blocks > Technical Issue Reporting
import TechnicalIssueKB from "@/pages/Courses/TechnicalIssue/TechnicalIssueKB.jsx";
import DataPreReq from "../pages/Courses/TechnicalIssue/DataPreReq/01_DataPreReq.jsx";
import ElementsOfIssue from "../pages/Courses/TechnicalIssue/Elements/01_ElementsIssue.jsx";
import IssueLifeCycle from "../pages/Courses/TechnicalIssue/LifeCycle/01_LifeCycle.jsx";
import AttachLogFiles from "../pages/Courses/TechnicalIssue/LogsFiles/01_LogFiles.jsx";
import IPMatrix from "../pages/Courses/TechnicalIssue/PIMatrix/01_IPMatrix.jsx";
import RetestReport from "../pages/Courses/TechnicalIssue/ReTest/01_Retest.jsx";
import ScreenShot from "../pages/Courses/TechnicalIssue/ScreenShots/01_ScreenShots.jsx";
import ScreenShotAdvanced from "../pages/Courses/TechnicalIssue/ScreenShotsAdvanced/01_SSAdvanced.jsx";
import TestSearch from "../pages/Courses/TechnicalIssue/TestSearch/01_TestSearch.jsx";
import IssueVideos from "../pages/Courses/TechnicalIssue/Video/01_IssueVideos.jsx";

// 🏫 Knowledge Blocks > Technical Issue Reporting
import CoreResponsibilities from "../pages/Courses/ProductOwnerInTest/CoreResponsibilities/01_CoreResponsibilities.jsx";
import DefiningPot from "../pages/Courses/ProductOwnerInTest/DefiningPOT/01_DefiningPOT.jsx";
import ScopeSkillsScaling from "../pages/Courses/ProductOwnerInTest/ScopeSkillsScaling/01_ScopeSkillsScaling.jsx";

// 🏫 Knowledge Blocks > Helpers
import HelperKB from "../pages/Courses/Helpers/HelperKB.jsx";
import APIcurl from "../pages/Courses/Helpers/APICurl/01_APIcurl.jsx";
import BrowserJS from "../pages/Courses/Helpers/BrowserJs/01_BrowserJS.jsx";
import SqlQueries from "../pages/Courses/Helpers/SqlQueries/01_SqlQueries.jsx";


// 🔐 Auth Pages
import Register from "../pages/Auth/Register.jsx";
import SignUpIn from "../pages/Auth/SignUpIn.jsx";

// 👤 User Pages
import ApprovedCheckCases from "../pages/User/ApprovedCheckCases.jsx";
import ApprovedIssues from "../pages/User/ApprovedIssues.jsx";
import MemberProfiles from "../pages/User/MemberProfiles.jsx";
import PotRoadMapPage from "../pages/User/POT-RoadMap.jsx";
import Profile from "../pages/User/Profile.jsx";

// 👤 Member Pages
import MyCheckCases from "../pages/Member/MyCheckCases.jsx";
import MyIssues from "../pages/Member/MyIssues.jsx";
import SubmitCheckCase from "../pages/Member/SubmitCheckCase.jsx";
import SubmitIssues from "../pages/Member/SubmitIssues.jsx";

// 👤 Member Pages > Exam
import MyExamsLinks from "../pages/Member/MyExamsLinks.jsx";
import MyExamsResults from "../pages/Member/MyExamsResults.jsx";
import MyFinalExam from "../pages/Member/MyFinalExam.jsx";
import MyFinalExamResults from "../pages/Member/MyFinalExamResults.jsx";


const routes = [
  // 🌐 Public (only Home and Auth pages remain public)
  { path: "/", element: <Home /> },
  { path: "/signup-signin", element: <SignUpIn /> },
  { path: "/register", element: <Register /> },
  { path: "/qa-to-pot", element: <QAtoPot /> },
  { path: "/why/*", element: <Why /> },
  { path: "/pot-manifesto", element: <PotManifesto /> },
  { path: "/kb-technical-issue", element: <TechnicalIssueKB /> },
  { path: "/kb-helpers", element: <HelperKB /> },


  // All other Public pages require a logged-in user (wrap with ProtectedRoute)
  ...[

    ["/practice-chapter-quiz", <ChapterQuizPractice />],
    ["/*", <NotFound />],

    // Knowledge Blocks
    ["/knowledge-paths", <POTCourses />],
    ["/pot-roadmap", <PotRoadMapPage />],
    ["/sample-course", <SampleCourse />],
    ["/qc-history", <QCHistory />],

    // Other Topics
    ["/other-topics-sdlc", <SDLC />],
    ["/other-topics-sdlc-agile", <AgileSdlc />],
    ["/other-topics-agile-disaster-stories", <AgileStories />],

    // Technical Issue Reporting
    ["/issue-test-search", <TestSearch />],
    ["/issue-technical-report", <ElementsOfIssue />],
    ["/issue-screen-shots", <ScreenShot />],
    ["/issue-screen-shots-advanced", <ScreenShotAdvanced />],
    ["/issue-videos", <IssueVideos />],
    ["/issue-logs-files", <AttachLogFiles />],
    ["/issue-data-prereq", <DataPreReq />],
    ["/issue-retest-report", <RetestReport />],
    ["/issue-life-cycle", <IssueLifeCycle />],
    ["/issue-prioritization-guide", <IPMatrix />],

    // Product Owner in Test
    ["/defining-pot", <DefiningPot />],
    ["/core-responsibilities", <CoreResponsibilities />],
    ["/scope-skills-scaling", <ScopeSkillsScaling />],

    // Helpers / SQL
    ["/course-sql-queries", <SqlQueries />],
    ["/course-browser-console", <BrowserJS />],
    ["/course-api-curl", <APIcurl />],
  ].map(([path, element]) => ({
    path,
    element: (
      <ProtectedRoute
        allowedRoles={["superadmin", "admin", "lead", "member", "user"]}
      >
        {element}
      </ProtectedRoute>
    ),
  })),

  // 👤 User (existing)
  ...[
    ["/profile", <Profile />],
    ["/member-profiles", <MemberProfiles />],
    ["/approved-issues", <ApprovedIssues />],
    ["/approved-checkcases", <ApprovedCheckCases />],
  ].map(([path, element]) => ({
    path,
    element: (
      <ProtectedRoute
        allowedRoles={["superadmin", "admin", "lead", "member", "user"]}
      >
        {element}
      </ProtectedRoute>
    ),
  })),

  // 👤 Member (existing)
  ...[
    ["/submit-issues", <SubmitIssues />],
    ["/submit-checkcases", <SubmitCheckCase />],
    ["/my-issues", <MyIssues />],
    ["/my-checkcases", <MyCheckCases />],
    ["/my-exam-links", <MyExamsLinks />],
    ["/my-exams-results", <MyExamsResults />],
    ["/my-final-exam/:uuid", <MyFinalExam />],
    ["/my-final-exam-results/:uuid", <MyFinalExamResults />],
  ].map(([path, element]) => ({
    path,
    element: (
      <ProtectedRoute allowedRoles={["superadmin", "admin", "lead", "member"]}>
        {element}
      </ProtectedRoute>
    ),
  })),

];

export default routes;
