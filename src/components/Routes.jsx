import ProtectedRoute from "./BackendCalc/SQL_Role_Assignment.jsx";

// 🌐 Public Pages
import Home from "../pages/Public/Index.jsx";
import NotFound from "../pages/Public/NotFound.jsx";
import PotManifesto from "../pages/Public/Pot-Manifesto.jsx";
import ChapterQuizPractice from "../pages/Public/PracticeChapter.jsx";
import QAtoPot from "../pages/Public/QAtoPot.jsx";
import Why from "../pages/Public/Why.jsx";

// 🏫 Knowledge Blocks
import POTCourses from "../pages/Public/Courses/POTCourses.jsx";
import QCHistory from "../pages/Public/Courses/QaQcHistory/01_QC-History.jsx";
import SampleCourse from "../pages/Public/Courses/Sample/01_Sample.jsx";

// 🏫 Knowledge Blocks > Other Topics
import AgileSdlc from "../pages/Public/Courses/OtherTopics/AgileSdlc/01_AgileSdlc.jsx";
import AgileStories from "../pages/Public/Courses/OtherTopics/AgileStories/01_AgileStories.jsx";
import SDLC from "../pages/Public/Courses/OtherTopics/SDLC/01_SDLC.jsx";

// 🏫 Knowledge Blocks > Technical Issue Reporting
import DataPreReq from "../pages/Public/Courses/TechnicalIssue/DataPreReq/01_DataPreReq.jsx";
import ElementsOfIssue from "../pages/Public/Courses/TechnicalIssue/Elements/01_ElementsIssue.jsx";
import IssueLifeCycle from "../pages/Public/Courses/TechnicalIssue/LifeCycle/01_LifeCycle.jsx";
import AttachLogFiles from "../pages/Public/Courses/TechnicalIssue/LogsFiles/01_LogFiles.jsx";
import IPMatrix from "../pages/Public/Courses/TechnicalIssue/PIMatrix/01_IPMatrix.jsx";
import RetestReport from "../pages/Public/Courses/TechnicalIssue/ReTest/01_Retest.jsx";
import ScreenShot from "../pages/Public/Courses/TechnicalIssue/ScreenShots/01_ScreenShots.jsx";
import ScreenShotAdvanced from "../pages/Public/Courses/TechnicalIssue/ScreenShotsAdvanced/01_SSAdvanced.jsx";
import TestSearch from "../pages/Public/Courses/TechnicalIssue/TestSearch/01_TestSearch.jsx";
import IssueVideos from "../pages/Public/Courses/TechnicalIssue/Video/01_IssueVideos.jsx";

// 🏫 Knowledge Blocks > Technical Issue Reporting
import CoreResponsibilities from "../pages/Public/Courses/ProductOwnerInTest/CoreResponsibilities/01_CoreResponsibilities.jsx";
import DefiningPot from "../pages/Public/Courses/ProductOwnerInTest/DefiningPOT/01_DefiningPOT.jsx";
import ScopeSkillsScaling from "../pages/Public/Courses/ProductOwnerInTest/ScopeSkillsScaling/01_ScopeSkillsScaling.jsx";

// 🏫 Knowledge Blocks > Helpers
import APIcurl from "../pages/Public/Courses/Helpers/APICurl/01_APIcurl.jsx";
import BrowserJS from "../pages/Public/Courses/Helpers/BrowserJs/01_BrowserJS.jsx";
import SqlQueries from "../pages/Public/Courses/Helpers/SqlQueries/01_SqlQueries.jsx";


// 🔐 Auth Pages
import Register from "../pages/Auth/Register.jsx";
import SignIn from "../pages/Auth/SignIn.jsx";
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

// 🧑‍🏫 Leader Pages
import GradeCheckCasesPage from "../pages/Leader/GradeCheckCases.jsx";
import GradeIssuesPage from "../pages/Leader/GradeIssues.jsx";
import GradeQuestions from "../pages/Leader/GradeQuestions.jsx";

// 🛠 Admin Pages > Question Management
import AddQuestions from "../pages/Admin/QuestionManagement/AddQuestions.jsx";
import EditQuestions from "../pages/Admin/QuestionManagement/EditQuestions.jsx";

// 👥 Admin Pages > User Management
import AdminExamLinks from "../pages/Admin/UserManagement/AdminExamLinks.jsx";
import AssignRolesPage from "../pages/Admin/UserManagement/AssignRolesPage.jsx";
import ReviewUserPage from "../pages/Admin/UserManagement/ReviewUserPage.jsx";

// 👥 Admin Pages > Exam Config Pages
import FinalExamConfigPage from "../pages/FinalExam/Configure/FinalExamConfigPage.jsx";
import AdminPracticeConfigPage from "../pages/FinalExam/Configure/PracticeQuizConfigPage.jsx";

// 👥 Admin Pages > Exam Config Pages
import AdminFinalExam from "../pages/FinalExam/Exam/AdminExamPage.jsx";
import AdminExamResults from "../pages/FinalExam/Exam/AdminExamResults.jsx";
import AdminGenerateExamAccess from "../pages/FinalExam/Exam/AdminGenerateExamAccess.jsx";

const routes = [
  // 🌐 Public
  { path: "/", element: <Home /> },
  { path: "/signin", element: <SignIn /> },
  { path: "/signup-signin", element: <SignUpIn /> },
  { path: "/register", element: <Register /> },
  { path: "/qa-to-pot/*", element: <QAtoPot /> },
  { path: "/why/*", element: <Why /> },
  { path: "/practice-chapter-quiz", element: <ChapterQuizPractice /> },
  { path: "/pot-manifesto", element: <PotManifesto /> },
  { path: "/*", element: <NotFound /> },

  // 🏫 Knowledge Blocks
  { path: "/knowledge-paths", element: <POTCourses /> },
  { path: "/pot-roadmap", element: <PotRoadMapPage /> },
  { path: "/sample-course", element: <SampleCourse /> },
  { path: "/qc-history", element: <QCHistory /> },
  
  // 🏫 Knowledge Blocks > Other Topics
{ path: "/other-topics-sdlc", element: <SDLC /> },
{ path: "/other-topics-sdlc-agile", element: <AgileSdlc /> },
{ path: "/other-topics-agile-disaster-stories", element: <AgileStories /> },

  // 🏫 Knowledge Blocks > Technical Issue Reporting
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

  // 🏫 Knowledge Blocks > Product Owner in Test
  { path: "/defining-pot", element: <DefiningPot /> },
  { path: "/core-responsibilities", element: <CoreResponsibilities /> },
  { path: "/scope-skills-scaling", element: <ScopeSkillsScaling /> },

  // 🏫 Knowledge Blocks > SQL Queries
  { path: "/course-sql-queries", element: <SqlQueries /> },
  { path: "/course-browser-console", element: <BrowserJS /> },
  { path: "/course-api-curl", element: <APIcurl /> },



  // 👤 User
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

  // 👤 Member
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

  // 🧑‍🏫 Leader
  ...[
    ["/admin-grade-issues", <GradeIssuesPage />],
    ["/admin-grade-checkcases", <GradeCheckCasesPage />],
    ["/admin-grade-questions", <GradeQuestions />],
  ].map(([path, element]) => ({
    path,
    element: (
      <ProtectedRoute allowedRoles={["superadmin", "admin", "lead"]}>
        {element}
      </ProtectedRoute>
    ),
  })),

  // 🧪 Admin-only
  ...[
    ["/admin-config-practice-quiz", <AdminPracticeConfigPage />],
    ["/admin-config-final-exam", <FinalExamConfigPage />],
    ["/admin-final-exam", <AdminFinalExam />],
    ["/admin-assign-user-role", <AssignRolesPage />],
    ["/admin-review-user-page", <ReviewUserPage />],
    ["/admin-generate-exam-access", <AdminGenerateExamAccess />],
    ["/admin-exam-links", <AdminExamLinks />],
    ["/admin-exam-result", <AdminExamResults />],
    ["/admin-add-questions", <AddQuestions />],
    ["/admin-edit-questions", <EditQuestions />],
  ].map(([path, element]) => ({
    path,
    element: (
      <ProtectedRoute allowedRoles={["superadmin", "admin"]}>
        {element}
      </ProtectedRoute>
    ),
  })),
];

export default routes;
