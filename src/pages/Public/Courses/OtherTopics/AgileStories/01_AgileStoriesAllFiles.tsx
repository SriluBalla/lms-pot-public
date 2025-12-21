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
const AgileStories = lazy(() => import("./AgileStories"));
const WeaponizedVelocity = lazy(() => import("./WeaponizedVelocity"));
const SilentStandup = lazy(() => import("./SilentStandup"));
const RetrospectiveGraveyard = lazy(() => import("./RetrospectiveGraveyard"));
const HardeningSprintDeathTrap = lazy(() => import("./HardeningSprintDeathTrap"));
const PhantomDefinitionOfDone = lazy(() => import("./PhantomDefinitionOfDone"));
const CommunicationFilter = lazy(() => import("./CommunicationFilter"));
const IsolatedDecisionMaker = lazy(() => import("./IsolatedDecisionMaker"));
const FixedScope = lazy(() => import("./FixedScope"));
const AnnualPlanningPrison = lazy(() => import("./AnnualPlanningPrison"));
const MultiHomingDeveloper = lazy(() => import("./MultiHomingDeveloper"));
const TimeBoxedDecisionVacuum = lazy(() => import("./TimeBoxedDecisionVacuum"));
const UncheckedScopeCreep = lazy(() => import("./UncheckedScopeCreep"));
const ForcedEstimates = lazy(() => import("./ForcedEstimates"));
const AbsentStakeholder = lazy(() => import("./AbsentStakeholder"));
const ScalingSDLCGovernance = lazy(() => import("./ScalingSDLCGovernance"));
// const WeaponizedVelocity = lazy(() => import("./WeaponizedVelocity"));


export const AgileStoriesAllFiles = [
  wrap(AgileStories),
  wrap(WeaponizedVelocity),
  wrap(SilentStandup),
  wrap(RetrospectiveGraveyard),
  wrap(HardeningSprintDeathTrap),
  wrap(PhantomDefinitionOfDone),
  wrap(CommunicationFilter),
  wrap(IsolatedDecisionMaker),
  wrap(FixedScope),
  wrap(AnnualPlanningPrison),
  wrap(MultiHomingDeveloper),
  wrap(TimeBoxedDecisionVacuum),
  wrap(UncheckedScopeCreep),
  wrap(ForcedEstimates),
  wrap(AbsentStakeholder),
  wrap(ScalingSDLCGovernance),

];
