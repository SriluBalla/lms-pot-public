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

const Accessibility = lazy(() => import("./Accessibility"));
const APIssues = lazy(() => import("./APIssues"));
const Authentication = lazy(() => import("./Authentication"));
const DataFailures = lazy(() => import("./DataFailures"));
const EmailNotification = lazy(() => import("./EmailNotification")); // --- IGNORE ---

export const HowToTestAllFiles = [
  
  wrap(Accessibility), 
  wrap(APIssues), 
  wrap(Authentication),
  wrap(DataFailures),
  wrap(EmailNotification),
];
