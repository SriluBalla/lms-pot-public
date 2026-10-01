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

const AuthIntro = lazy(() => import("./AuthIntro"));
const AuthCore = lazy(() => import("./AuthCore"));

export const AuthAllFiles = [
  
  wrap(AuthIntro), 
  wrap(AuthCore), 
];
