import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (
  C: LazyExoticComponent<ComponentType>
) => function Wrapped(): React.ReactElement {
  return (
    <Suspense fallback={<div role="status">Loading…</div>}>
      <C />
    </Suspense>
  );
};

const SignatureMindset = lazy(() => import("./SignatureMindset"));
const RevisitTicket = lazy(() => import("./RevisitTicket"));
const FixScope = lazy(() => import("./FixScope"));
const RefreshMemory = lazy(() => import("./RefreshMemory"));
const SetUpEnv = lazy(() => import("./SetUpEnv"));
const PrepareTestData = lazy(() => import("./PrepareTestData"));
const RetestFix = lazy(() => import("./RetestFix"));
const BlastRadiusDependencies = lazy(() => import("./BlastRadius"));
const NonFunctionalQuickPass = lazy(() => import("./NFQuickPass"));
const DocumentMeticulously = lazy(() => import("./Document"));
const NonReporter = lazy(() => import("./NonReporter"));
const SegragatedTeams = lazy(() => import("./SegragatedTeams"));
const SetTicketStatus = lazy(() => import("./SetTicketStatus"));
const SetTicketStatus2 = lazy(() => import("./SetTicketStatus2"));
const SetTicketStatus3 = lazy(() => import("./SetTicketStatus3"));
const RetestCheatSheet = lazy(() => import("./01_RetestCheatSheet"));


export const RetestAllFiles = [
  
  wrap(SignatureMindset), 
  wrap(RevisitTicket), 
  wrap(FixScope),
  wrap(RefreshMemory),
  wrap(SetUpEnv),
  wrap(PrepareTestData),
  wrap(RetestFix),
  wrap(BlastRadiusDependencies),
  wrap(NonFunctionalQuickPass),
  wrap(DocumentMeticulously),
  wrap(NonReporter),
  wrap(SegragatedTeams),
  wrap(SetTicketStatus),
  wrap(SetTicketStatus2),
  wrap(SetTicketStatus3),
  wrap(RetestCheatSheet),
];
