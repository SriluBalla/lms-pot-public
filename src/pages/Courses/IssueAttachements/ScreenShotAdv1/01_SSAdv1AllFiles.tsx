import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (C: LazyExoticComponent<ComponentType>) =>
  function Wrapped(): React.ReactElement {
    return (
      <Suspense fallback={<div role="status">Loading…</div>}>
        <C />
      </Suspense>
    );
  };


// Foundations
const SSAdvancedIntro = lazy(() => import("./SSAdvIntro"));
const SSPage = lazy(() => import("./SSPage"));
const SSWorkflows = lazy(() => import("./SSWorkflows"));
const SSMultiApp = lazy(() => import("./SSMultiApp"));
const UiUxDiscrepancies = lazy(() => import("./SSUiUx"));
const ErrorMessages = lazy(() => import("./ErrorMessages"));
const SSBest = lazy(() => import("./SSBest"));
const SSAdv1CheatSheet = lazy(() => import("./SSAdv1CheatSheet"))



// Optional: grouped exports for sectioned rendering or a sidebar TOC
export const SSAdv1AllFiles = [

  wrap(SSAdvancedIntro), // Done
  wrap(SSWorkflows), // Done
  wrap(SSPage), // Done
  wrap(SSMultiApp), // Done
  wrap(UiUxDiscrepancies), // Done  
  wrap(ErrorMessages),
  wrap(SSBest),
  wrap(SSAdv1CheatSheet),

];

